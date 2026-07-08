import NewsCard from "@/components/NewsCard";
import NewsSortModal from "@/components/NewsSortModal";
import { useFavorites } from "@/context/FavoritesContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Category, CategoryList, MOCK_NEWS } from "../../constants/data";

const flatlist = () => {
  const [newsData, setNewsData] = useState(MOCK_NEWS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [activeSortOption, setActiveSortOption] = useState<string>("newest");
  const router = useRouter();
  const { toggleFavorite, isFavorite } = useFavorites();

  const onRefresh = () => {
    setIsRefreshing(true);

    const newNewsItem = {
      id: (newsData.length + 1).toString(),
      title:
        "Sağlıklı Tariflerin Vazgeçilmezi: Bitki Bazlı Proteinler ile Yeni Lezzetler",
      date: new Date().toLocaleDateString(),
      imageURL: "https://picsum.photos/id/999/600/400",
      body: "This is a newly added news item description.",
      category: Category.HEALTH,
    };

    setTimeout(() => {
      setNewsData([newNewsItem, ...newsData]);
      setIsRefreshing(false);
    }, 2000);
  };

  const processedNews = newsData
    .filter((item) => {
      if (selectedCategory === "All") {
        return true;
      }
      const activeCategoryObj = CategoryList.find(
        (cat) => cat.name === selectedCategory,
      );
      return item.category === activeCategoryObj?.title;
    })
    .sort((a, b) => {
      if (activeSortOption === "newest") {
        return Number(b.id) - Number(a.id);
      } else {
        return Number(a.id) - Number(b.id);
      }
    });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ flex: 1 }}>
        <View
          style={{
            width: "100%",
            padding: 16,
            alignItems: "center",
            backgroundColor: "#95c6d4",
            borderWidth: 1,
            borderColor: "#5a8b9c",
            marginBottom: 10,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>News List</Text>
        </View>
        <FlatList
          data={CategoryList}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => {
            const isSelected = selectedCategory === item.name;

            return (
              <TouchableOpacity
                onPress={() => setSelectedCategory(item.name)}
                style={{
                  padding: 10,
                  width: 100,
                  height: 50,
                  backgroundColor: isSelected ? "#886466" : "#bb9999",
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: "#9c7f7f",
                  justifyContent: "center",
                  alignItems: "center",
                  marginBottom: 15,
                }}
              >
                <Text>{item.title}</Text>
              </TouchableOpacity>
            );
          }}
        />

        <View>
          <TouchableOpacity onPress={() => setIsModalVisible(true)}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "bold",
                margin: 10,
                alignSelf: "center",
                paddingVertical: 15,
                paddingHorizontal: 55,
                backgroundColor: "#83c3d4",
                borderWidth: 1,
                borderRadius: 30,
                borderColor: "#5a8b9c",
              }}
            >
              Sırala
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={processedNews}
          renderItem={({ item }) => {
            const favoriteStatus = isFavorite(item.id);

            return (
              <View style={{ backgroundColor: "#fff", marginBottom: 4 }}>
                <TouchableOpacity
                  onPress={() => {
                    router.push({
                      pathname: "/webview",
                      params: { url: item.imageURL, title: item.title },
                    });
                  }}
                  activeOpacity={0.7}
                >
                  <NewsCard
                    title={item.title}
                    date={item.date}
                    imageURL={item.imageURL}
                  />
                </TouchableOpacity>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    paddingHorizontal: 16,
                    paddingBottom: 10,
                    backgroundColor: "#fff",
                  }}
                >
                  <TouchableOpacity
                    style={{
                      backgroundColor: favoriteStatus ? "#ffebee" : "#f0f0f0",
                      paddingVertical: 6,
                      paddingHorizontal: 12,
                      borderRadius: 6,
                      borderWidth: 1,
                      borderColor: favoriteStatus ? "#ffcdd2" : "#e0e0e0",
                    }}
                    onPress={() => {
                      toggleFavorite({
                        id: item.id,
                        title: item.title,
                        date: item.date,
                        imageURL: item.imageURL,
                      });
                    }}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "600",
                        color: favoriteStatus ? "#e74a4a" : "#7a7474",
                      }}
                    >
                      {favoriteStatus ? "Favorilerden Çıkar" : "Favoriye Ekle"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              colors={["#007AFF"]}
            />
          }
          ItemSeparatorComponent={() => (
            <View style={{ height: 10, backgroundColor: "#95c6d4" }} />
          )}
          ListEmptyComponent={() => (
            <View
              style={{
                padding: 16,
                backgroundColor: "#4f686e",
                borderWidth: 1,
                borderColor: "#5a8b9c",
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                No News Available
              </Text>
            </View>
          )}
        />

        {isModalVisible && (
          <NewsSortModal
            isVisible={isModalVisible}
            onClose={() => setIsModalVisible(false)}
            activeSortOption={activeSortOption}
            onSelectSortOption={setActiveSortOption}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default flatlist;
