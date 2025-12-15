import React, { useMemo, useState } from "react";
import { View, Text, ScrollView, Image, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

// ✅ Correct import for this library/version
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import Categories from "../components/categories";
import Recipes from "../components/recipes";

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState("Chicken");

  const categories = useMemo(
    () => [
      {
        idCategory: "my_food",
        strCategory: "My Food",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "my_favorites",
        strCategory: "My Favorites",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "1",
        strCategory: "Chicken",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "2",
        strCategory: "Beef",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "3",
        strCategory: "Dessert",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "4",
        strCategory: "Lamb",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1604908554162-7cfb3e76e95c?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "5",
        strCategory: "Pasta",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "6",
        strCategory: "Seafood",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1553621042-f6e147245754?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "7",
        strCategory: "Salad",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "8",
        strCategory: "Vegetarian",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "9",
        strCategory: "Breakfast",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=200&q=80&auto=format&fit=crop",
      },
      {
        idCategory: "10",
        strCategory: "Drinks",
        strCategoryThumb:
          "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&q=80&auto=format&fit=crop",
      },
    ],
    []
  );

  const allFood = useMemo(
    () => [
      {
        idFood: "c1",
        recipeName: "Chicken Caesar Salad",
        recipeCategory: "Chicken",
        recipeImage:
          "https://images.unsplash.com/photo-1551892374-ecf8754cf8f5?w=900&q=80&auto=format&fit=crop",
        mins: 35,
        servings: 3,
        calories: 420,
        difficulty: "Easy",
        ingredients: [
          { ingredient: "Chicken breast", measure: "200g" },
          { ingredient: "Romaine lettuce", measure: "2 cups" },
          { ingredient: "Parmesan", measure: "2 tbsp" },
          { ingredient: "Croutons", measure: "1/2 cup" },
          { ingredient: "Caesar dressing", measure: "3 tbsp" },
        ],
        recipeInstructions:
          "Grill chicken until cooked. Chop lettuce, add croutons and parmesan. Slice chicken and toss everything with dressing. Serve chilled.",
      },
      {
        idFood: "c2",
        recipeName: "Spicy Chicken Wrap",
        recipeCategory: "Chicken",
        recipeImage:
          "https://images.unsplash.com/photo-1528731708534-816fe59f90cb?w=900&q=80&auto=format&fit=crop",
        mins: 25,
        servings: 2,
        calories: 510,
        difficulty: "Medium",
        ingredients: [
          { ingredient: "Tortilla", measure: "2 pcs" },
          { ingredient: "Chicken strips", measure: "200g" },
          { ingredient: "Hot sauce", measure: "1 tbsp" },
          { ingredient: "Lettuce", measure: "1 cup" },
          { ingredient: "Yogurt sauce", measure: "2 tbsp" },
        ],
        recipeInstructions:
          "Cook chicken strips with spices. Warm tortillas. Add lettuce, chicken, sauces. Wrap tightly and serve.",
      },
      {
        idFood: "b1",
        recipeName: "Beef Burger",
        recipeCategory: "Beef",
        recipeImage:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=80&auto=format&fit=crop",
        mins: 30,
        servings: 2,
        calories: 680,
        difficulty: "Easy",
        ingredients: [
          { ingredient: "Ground beef", measure: "300g" },
          { ingredient: "Burger buns", measure: "2" },
          { ingredient: "Cheese", measure: "2 slices" },
          { ingredient: "Onion", measure: "1/2" },
          { ingredient: "Pickles", measure: "4 slices" },
        ],
        recipeInstructions:
          "Form patties, season well, grill 3–4 minutes per side. Toast buns, assemble with cheese and toppings.",
      },
      {
        idFood: "d1",
        recipeName: "Lemon Pie",
        recipeCategory: "Dessert",
        recipeImage:
          "https://images.unsplash.com/photo-1519869325930-281384150729?w=900&q=80&auto=format&fit=crop",
        mins: 50,
        servings: 6,
        calories: 390,
        difficulty: "Hard",
        ingredients: [
          { ingredient: "Graham crackers", measure: "1 cup" },
          { ingredient: "Butter", measure: "1/4 cup" },
          { ingredient: "Condensed milk", measure: "1 can" },
          { ingredient: "Lemon juice", measure: "1/2 cup" },
          { ingredient: "Egg yolks", measure: "3" },
        ],
        recipeInstructions:
          "Mix crumbs + butter, press into pan and bake. Whisk filling and pour into crust. Bake until set. Chill before serving.",
      },
    ],
    []
  );

  const handleChangeCategory = (categoryName) => {
    setActiveCategory(categoryName);
  };

  const filteredfoods = useMemo(() => {
    if (activeCategory === "My Food" || activeCategory === "My Favorites") return [];
    return allFood.filter((f) => f.recipeCategory === activeCategory);
  }, [activeCategory, allFood]);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView testID="scrollContainer" showsVerticalScrollIndicator={false}>
        <View testID="headerContainer" style={styles.header}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.avatar}
          />
          <View style={{ flex: 1 }} />
          <View style={styles.helloPill}>
            <Text style={styles.helloText}>Hello, User!</Text>
          </View>
        </View>

        <View testID="titleContainer" style={styles.titleWrap}>
          <Text style={styles.titleText}>Make your own food,</Text>
          <Text style={styles.titleText}>
            stay at <Text style={styles.titleAccent}>home</Text>
          </Text>
        </View>

        <View testID="categoryList" style={{ marginTop: hp("2%") }}>
          <Categories
            categories={categories}
            activeCategory={activeCategory}
            handleChangeCategory={handleChangeCategory}
          />
        </View>

        <View testID="foodList" style={{ marginTop: hp("2%"), paddingBottom: hp("4%") }}>
          <Recipes foods={filteredfoods} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: {
    paddingHorizontal: wp("5%"),
    paddingTop: hp("2%"),
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: { width: wp("9%"), height: wp("9%"), borderRadius: wp("9%") },
  helloPill: {
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("0.7%"),
    backgroundColor: "#F3F4F6",
    borderRadius: 999,
  },
  helloText: { fontSize: wp("3.2%"), color: "#111827" },
  titleWrap: { paddingHorizontal: wp("5%"), marginTop: hp("2%") },
  titleText: { fontSize: wp("7%"), fontWeight: "700", color: "#111827" },
  titleAccent: { color: "#F59E0B" },
});
