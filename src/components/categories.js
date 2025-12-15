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

export default function Categories({
  categories,
  activeCategory,
  handleChangeCategory,
}) {
  const navigation = useNavigation();

  const onPressCategory = (name) => {
    if (name === "My Food") {
      navigation.navigate("MyFood");
      return;
    }
    if (name === "My Favorites") {
      navigation.navigate("FavoriteScreen");
      return;
    }
    handleChangeCategory(name);
  };

  return (
    <View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => String(item.idCategory)}
        contentContainerStyle={{ paddingHorizontal: wp("4%") }}
        renderItem={({ item }) => {
          const isActive = activeCategory === item.strCategory;
          return (
            <TouchableOpacity
              onPress={() => onPressCategory(item.strCategory)}
              style={[
                styles.item,
                isActive && { backgroundColor: "#FEF3C7" },
              ]}
            >
              <Image
                source={{ uri: item.strCategoryThumb }}
                style={styles.thumb}
              />
              <Text
                numberOfLines={1}
                style={[
                  styles.text,
                  isActive && { fontWeight: "700" },
                ]}
              >
                {item.strCategory}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    width: wp("18%"),
    alignItems: "center",
    paddingVertical: hp("1%"),
    borderRadius: 14,
    backgroundColor: "#F9FAFB",
    marginRight: wp("3%"),
  },
  thumb: {
    width: wp("11%"),
    height: wp("11%"),
    borderRadius: 999,
  },
  text: {
    marginTop: hp("0.7%"),
    fontSize: wp("3%"),
    color: "#111827",
  },
});
