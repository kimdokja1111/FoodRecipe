import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function Recipes({ foods }) {
  const navigation = useNavigation();

  function RecipeCard({ item, index }) {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate("RecipeDetail", item)}
        style={styles.card}
      >
        <Image
          source={{ uri: item.recipeImage }}
          style={[
            styles.image,
            { height: index % 2 === 0 ? hp("18%") : hp("22%") },
          ]}
        />
        <Text style={styles.name} numberOfLines={1}>
          {item.recipeName}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.difficulty} • {item.mins} mins • {item.calories} cal
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={{ paddingHorizontal: wp("4%") }}>
      <FlatList
        data={foods}
        keyExtractor={(item) => String(item.idFood)}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item, index }) => (
          <RecipeCard item={item} index={index} />
        )}
        ListEmptyComponent={
          <View style={{ paddingVertical: hp("3%") }}>
            <Text style={{ color: "#6B7280" }}>
              Pick a category to see recipes.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    marginBottom: hp("2%"),
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  image: {
    width: "100%",
  },
  name: {
    paddingHorizontal: wp("3%"),
    paddingTop: hp("1%"),
    fontWeight: "700",
    color: "#111827",
  },
  desc: {
    paddingHorizontal: wp("3%"),
    paddingBottom: hp("1.2%"),
    color: "#6B7280",
    fontSize: wp("3%"),
  },
});
