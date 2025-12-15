import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const FAVORITES_KEY = "favoriteRecipes";

export default function FavoriteScreen() {
  const navigation = useNavigation();
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = async () => {
    try {
      const raw = await AsyncStorage.getItem(FAVORITES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      setFavorites(Array.isArray(list) ? list : []);
    } catch (e) {
      setFavorites([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const openDetails = (item) => {
    navigation.navigate("RecipeDetail", item);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Favorites</Text>

        <View style={{ width: wp("15%") }} />
      </View>

      <FlatList
        contentContainerStyle={{
          paddingHorizontal: wp("5%"),
          paddingTop: hp("2%"),
          paddingBottom: hp("6%"),
        }}
        data={favorites}
        keyExtractor={(item, idx) =>
          String(item?.idFood ?? item?.id ?? item?.recipeId ?? item?.name ?? idx)
        }
        renderItem={({ item }) => {
          const title =
            item?.recipeName ?? item?.strMeal ?? item?.title ?? "Recipe";
          const imageUrl =
            item?.recipeImage ?? item?.strMealThumb ?? item?.image ?? "";

          return (
            <TouchableOpacity
              onPress={() => openDetails(item)}
              style={styles.card}
            >
              <Image source={{ uri: imageUrl }} style={styles.image} />
              <View style={{ flex: 1 }}>
                <Text style={styles.title} numberOfLines={1}>
                  {title}
                </Text>
                <Text style={styles.sub} numberOfLines={1}>
                  Tap to view details
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <View style={{ marginTop: hp("4%"), paddingHorizontal: wp("5%") }}>
            <Text style={styles.emptyTitle}>No favorites yet</Text>
            <Text style={styles.emptySub}>
              Go back, open a recipe, and tap the ❤️ to add it here.
            </Text>

            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.goBackBtn}
            >
              <Text style={styles.goBackText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },

  topBar: {
    paddingTop: hp("2%"),
    paddingHorizontal: wp("5%"),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: { color: "#2563EB", fontWeight: "800" },
  heading: { fontSize: wp("5.5%"), fontWeight: "900", color: "#111827" },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("3%"),
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: wp("3.5%"),
    marginBottom: hp("1.3%"),
  },
  image: {
    width: wp("16%"),
    height: wp("16%"),
    borderRadius: 12,
    backgroundColor: "#EEE",
  },
  title: { fontWeight: "900", color: "#111827", fontSize: wp("4.2%") },
  sub: { marginTop: hp("0.3%"), color: "#6B7280" },

  emptyTitle: { fontSize: wp("6%"), fontWeight: "900", color: "#111827" },
  emptySub: { marginTop: hp("1%"), color: "#6B7280" },

  goBackBtn: {
    marginTop: hp("2%"),
    backgroundColor: "#2563EB",
    paddingVertical: hp("1.1%"),
    borderRadius: 12,
    alignItems: "center",
  },
  goBackText: { color: "white", fontWeight: "900" },
});
