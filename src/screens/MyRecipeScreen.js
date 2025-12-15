import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const STORAGE_KEY = "customrecipes";

export default function MyRecipeScreen() {
  const navigation = useNavigation();
  const [recipes, setRecipes] = useState([]);

  const loadRecipes = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      setRecipes(Array.isArray(list) ? list : []);
    } catch (e) {
      setRecipes([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRecipes();
    }, [])
  );

  const onAdd = () => {
    navigation.navigate("RecipesFormScreen", { mode: "add" });
  };

  const onEdit = (item) => {
    navigation.navigate("RecipesFormScreen", { mode: "edit", recipe: item });
  };

  const onDelete = (id) => {
    Alert.alert("Delete recipe?", "This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const newList = recipes.filter((r) => r.id !== id);
          setRecipes(newList);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
        },
      },
    ]);
  };

  const openDetails = (item) => {
    navigation.navigate("RecipeDetail", item);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => openDetails(item)} style={styles.row}>
        <Image source={{ uri: item.recipeImage }} style={styles.image} />

        {/* ✅ هذا الـ View كان ناقص إغلاق */}
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={1}>
            {item.recipeName}
          </Text>
          <Text style={styles.sub} numberOfLines={2}>
            {item.difficulty} • {item.mins} mins • {item.calories} cal
          </Text>
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(item)} style={styles.btn}>
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onDelete(item.id)}
          style={[styles.btn, styles.deleteBtn]}
        >
          <Text style={[styles.btnText, { color: "white" }]}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onAdd} style={styles.addBtn}>
          <Text style={styles.addBtnText}>Add New recipe</Text>
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: wp("5%"), paddingTop: hp("1%") }}>
        <Text style={styles.heading}>My Recipes</Text>
      </View>

      <FlatList
        contentContainerStyle={{ padding: wp("5%"), paddingBottom: hp("6%") }}
        data={recipes}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={{ marginTop: hp("3%") }}>
            <Text style={styles.empty}>
              No recipes yet. Tap “Add New recipe”.
            </Text>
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

  addBtn: {
    backgroundColor: "#2563EB",
    paddingHorizontal: wp("6%"),
    paddingVertical: hp("1.1%"),
    borderRadius: 12,
  },
  addBtnText: { color: "white", fontWeight: "800" },

  heading: {
    fontSize: wp("6%"),
    fontWeight: "900",
    color: "#111827",
    marginTop: hp("1%"),
  },

  card: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: wp("4%"),
    marginBottom: hp("1.5%"),
  },
  row: { flexDirection: "row", gap: wp("3%"), alignItems: "center" },
  image: { width: wp("18%"), height: wp("18%"), borderRadius: 12 },
  title: { fontWeight: "900", color: "#111827", fontSize: wp("4.2%") },
  sub: { marginTop: hp("0.3%"), color: "#6B7280" },

  actions: {
    flexDirection: "row",
    gap: wp("3%"),
    marginTop: hp("1.2%"),
  },
  btn: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: hp("0.9%"),
    paddingHorizontal: wp("5%"),
    borderRadius: 12,
  },
  btnText: { fontWeight: "800", color: "#111827" },
  deleteBtn: { backgroundColor: "#EF4444", borderColor: "#EF4444" },

  empty: { color: "#6B7280" },
});
