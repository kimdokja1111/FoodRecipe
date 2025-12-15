import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const FAVORITES_KEY = "favoriteRecipes";

export default function RecipeDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  // ✅ The recipe object is passed via navigation.navigate("RecipeDetail", item)
  const recipe = route?.params || {};

  const id = recipe?.idFood ?? recipe?.id ?? recipe?.recipeId ?? recipe?.name ?? "unknown";

  const title = recipe?.recipeName ?? recipe?.strMeal ?? recipe?.title ?? "Recipe";
  const imageUrl = recipe?.recipeImage ?? recipe?.strMealThumb ?? recipe?.image;

  const mins = recipe?.mins ?? recipe?.prepTime ?? recipe?.time ?? 0;
  const servings = recipe?.servings ?? recipe?.serving ?? recipe?.people ?? 0;
  const calories = recipe?.calories ?? recipe?.kcal ?? 0;
  const difficulty = recipe?.difficulty ?? recipe?.level ?? "Easy";

  // ingredients could be array of objects: [{ingredient, measure}]
  const ingredients = useMemo(() => {
    if (Array.isArray(recipe?.ingredients)) return recipe.ingredients;
    // fallback if only a string exists
    if (typeof recipe?.ingredients === "string") {
      return recipe.ingredients
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean)
        .map((x) => ({ ingredient: x, measure: "" }));
    }
    return [];
  }, [recipe]);

  const instructions = useMemo(() => {
    const v =
      recipe?.recipeInstructions ??
      recipe?.instructions ??
      recipe?.strInstructions ??
      "";
    return String(v || "").trim();
  }, [recipe]);

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(FAVORITES_KEY);
        const list = raw ? JSON.parse(raw) : [];
        const exists = Array.isArray(list)
          ? list.some((x) => (x?.idFood ?? x?.id ?? x?.recipeId ?? x?.name) === id)
          : false;
        setIsFavorite(exists);
      } catch (e) {
        // ignore
      }
    })();
  }, [id]);

  const toggleFavorite = async () => {
    try {
      const raw = await AsyncStorage.getItem(FAVORITES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const safeList = Array.isArray(list) ? list : [];

      const existsIndex = safeList.findIndex(
        (x) => (x?.idFood ?? x?.id ?? x?.recipeId ?? x?.name) === id
      );

      let newList = safeList;

      if (existsIndex >= 0) {
        newList = safeList.filter(
          (x) => (x?.idFood ?? x?.id ?? x?.recipeId ?? x?.name) !== id
        );
        setIsFavorite(false);
      } else {
        newList = [recipe, ...safeList];
        setIsFavorite(true);
      }

      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newList));
    } catch (e) {
      Alert.alert("Error", "Could not update favorites.");
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Header */}
        <View style={styles.imageWrap}>
          {imageUrl ? (
            <Image source={{ uri: imageUrl }} style={styles.image} />
          ) : (
            <View style={[styles.image, { backgroundColor: "#EEE" }]} />
          )}

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          {/* Favorite Button */}
          <TouchableOpacity onPress={toggleFavorite} style={styles.favBtn}>
            <Text style={styles.favText}>{isFavorite ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>

          {/* Info Row (Rubric fields) */}
          <View style={styles.infoRow}>
            <InfoPill label="Prep" value={`${mins} min`} />
            <InfoPill label="Servings" value={`${servings}`} />
            <InfoPill label="Calories" value={`${calories}`} />
            <InfoPill label="Level" value={`${difficulty}`} />
          </View>

          {/* Ingredients */}
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <View style={styles.card}>
            {ingredients.length === 0 ? (
              <Text style={styles.muted}>No ingredients provided.</Text>
            ) : (
              ingredients.map((it, idx) => (
                <Text key={`${idx}`} style={styles.line}>
                  • {it?.ingredient || it} {it?.measure ? `— ${it.measure}` : ""}
                </Text>
              ))
            )}
          </View>

          {/* Instructions */}
          <Text style={styles.sectionTitle}>Instructions</Text>
          <View style={styles.card}>
            {instructions ? (
              <Text style={styles.paragraph}>{instructions}</Text>
            ) : (
              <Text style={styles.muted}>No instructions provided.</Text>
            )}
          </View>

          <View style={{ height: hp("4%") }} />
        </View>
      </ScrollView>
    </View>
  );
}

function InfoPill({ label, value }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillLabel}>{label}</Text>
      <Text style={styles.pillValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },

  imageWrap: { position: "relative" },
  image: { width: "100%", height: hp("35%") },

  backBtn: {
    position: "absolute",
    top: hp("2%"),
    left: wp("4%"),
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: wp("3%"),
    paddingVertical: hp("0.7%"),
    borderRadius: 999,
  },
  backText: { fontWeight: "700", color: "#111827" },

  favBtn: {
    position: "absolute",
    top: hp("2%"),
    right: wp("4%"),
    backgroundColor: "rgba(255,255,255,0.9)",
    width: wp("12%"),
    height: wp("12%"),
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  favText: { fontSize: wp("6%") },

  content: { paddingHorizontal: wp("5%"), paddingTop: hp("2%") },
  title: { fontSize: wp("7%"), fontWeight: "800", color: "#111827" },

  infoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: wp("2%"),
    marginTop: hp("1.5%"),
    marginBottom: hp("2%"),
  },
  pill: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: wp("3%"),
    paddingVertical: hp("1%"),
    borderRadius: 14,
    minWidth: wp("22%"),
  },
  pillLabel: { fontSize: wp("3%"), color: "#6B7280" },
  pillValue: { marginTop: hp("0.2%"), fontWeight: "800", color: "#111827" },

  sectionTitle: {
    fontSize: wp("5%"),
    fontWeight: "800",
    color: "#111827",
    marginTop: hp("1.5%"),
    marginBottom: hp("1%"),
  },

  card: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: wp("4%"),
    backgroundColor: "#FFFFFF",
  },
  line: { color: "#111827", marginBottom: hp("0.6%") },
  paragraph: { color: "#111827", lineHeight: 22 },
  muted: { color: "#6B7280" },
});
