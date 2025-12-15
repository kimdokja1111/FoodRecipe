import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const STORAGE_KEY = "customrecipes";

export default function RecipesFormScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const mode = route?.params?.mode || "add"; // "add" | "edit"
  const editingRecipe = route?.params?.recipe || null;

  const initial = useMemo(() => {
    if (mode === "edit" && editingRecipe) return editingRecipe;
    return null;
  }, [mode, editingRecipe]);

  const [recipeName, setRecipeName] = useState(initial?.recipeName || "");
  const [recipeImage, setRecipeImage] = useState(initial?.recipeImage || "");
  const [ingredientsText, setIngredientsText] = useState(
    initial?.ingredientsText || ""
  );
  const [instructions, setInstructions] = useState(
    initial?.recipeInstructions || ""
  );

  // Optional (helps detail screen + rubric)
  const [mins, setMins] = useState(String(initial?.mins ?? 20));
  const [servings, setServings] = useState(String(initial?.servings ?? 2));
  const [calories, setCalories] = useState(String(initial?.calories ?? 400));
  const [difficulty, setDifficulty] = useState(initial?.difficulty || "Easy");

  const parseIngredients = (txt) => {
    // Each line = one ingredient, optional " - " for measure
    // Example:
    // Chicken - 200g
    // Salt - 1 tsp
    return String(txt || "")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split(" - ");
        return {
          ingredient: parts[0]?.trim() || line,
          measure: (parts[1] || "").trim(),
        };
      });
  };

  const saveRecipe = async () => {
    if (!recipeName.trim()) {
      Alert.alert("Missing", "Please enter a recipe name.");
      return;
    }
    if (!recipeImage.trim()) {
      Alert.alert("Missing", "Please enter an image URL.");
      return;
    }
    if (!ingredientsText.trim()) {
      Alert.alert("Missing", "Please enter ingredients (one per line).");
      return;
    }
    if (!instructions.trim()) {
      Alert.alert("Missing", "Please enter step-by-step instructions.");
      return;
    }

    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const safeList = Array.isArray(list) ? list : [];

      const obj = {
        id: mode === "edit" && initial?.id ? initial.id : String(Date.now()),
        idFood: mode === "edit" && initial?.idFood ? initial.idFood : String(Date.now()),

        recipeName: recipeName.trim(),
        recipeImage: recipeImage.trim(),

        // For detail screen
        ingredientsText: ingredientsText.trim(),
        ingredients: parseIngredients(ingredientsText),
        recipeInstructions: instructions.trim(),

        // Rubric fields
        mins: Number(mins) || 0,
        servings: Number(servings) || 0,
        calories: Number(calories) || 0,
        difficulty: difficulty.trim() || "Easy",

        // Category (optional)
        recipeCategory: "My Food",
      };

      let newList = safeList;

      if (mode === "edit") {
        newList = safeList.map((r) => (r.id === obj.id ? obj : r));
      } else {
        newList = [obj, ...safeList];
      }

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      navigation.goBack();
    } catch (e) {
      Alert.alert("Error", "Could not save recipe.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>
          {mode === "edit" ? "Edit Recipe" : "Add New Recipe"}
        </Text>
        <View style={{ width: wp("15%") }} />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: wp("5%"),
          paddingTop: hp("2%"),
          paddingBottom: hp("6%"),
          gap: hp("1.2%"),
        }}
      >
        <Text style={styles.label}>Recipe name</Text>
        <TextInput
          value={recipeName}
          onChangeText={setRecipeName}
          placeholder="e.g., My Chicken Bowl"
          style={styles.input}
        />

        <Text style={styles.label}>Image URL</Text>
        <TextInput
          value={recipeImage}
          onChangeText={setRecipeImage}
          placeholder="https://..."
          style={styles.input}
        />

        <Text style={styles.label}>Ingredients list (one per line)</Text>
        <TextInput
          value={ingredientsText}
          onChangeText={setIngredientsText}
          placeholder={`Example:\nChicken - 200g\nSalt - 1 tsp\nLemon - 1`}
          style={[styles.input, { height: hp("18%"), textAlignVertical: "top" }]}
          multiline
        />

        <Text style={styles.label}>Step-by-step instructions</Text>
        <TextInput
          value={instructions}
          onChangeText={setInstructions}
          placeholder="Write the steps..."
          style={[styles.input, { height: hp("18%"), textAlignVertical: "top" }]}
          multiline
        />

        <Text style={styles.label}>Preparation time (mins)</Text>
        <TextInput
          value={mins}
          onChangeText={setMins}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Number of servings</Text>
        <TextInput
          value={servings}
          onChangeText={setServings}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Calories</Text>
        <TextInput
          value={calories}
          onChangeText={setCalories}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Difficulty level (Easy/Medium/Hard)</Text>
        <TextInput
          value={difficulty}
          onChangeText={setDifficulty}
          style={styles.input}
        />

        <TouchableOpacity onPress={saveRecipe} style={styles.saveBtn}>
          <Text style={styles.saveText}>Save Recipe</Text>
        </TouchableOpacity>
      </ScrollView>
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
  back: { color: "#2563EB", fontWeight: "900" },
  heading: { fontSize: wp("5%"), fontWeight: "900", color: "#111827" },

  label: { marginTop: hp("0.8%"), fontWeight: "800", color: "#111827" },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: wp("4%"),
    paddingVertical: hp("1.2%"),
    backgroundColor: "#FFFFFF",
  },
  saveBtn: {
    marginTop: hp("2%"),
    backgroundColor: "#2563EB",
    paddingVertical: hp("1.3%"),
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: { color: "white", fontWeight: "900", fontSize: wp("4.2%") },
});
