import NewsCard from "@/components/NewsCard";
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
import { MOCK_NEWS } from "../../constants/data";

const flatlist = () => {
  const [newsData, setNewsData] = useState(MOCK_NEWS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const router = useRouter();

  const onRefresh = () => {
    setIsRefreshing(true);

    const newNewsItem = {
      id: (newsData.length + 1).toString(),
      title: "Newly Added News Item",
      date: new Date().toLocaleDateString(),
      imageURL: "https://picsum.photos/id/999/600/400",
    };

    setTimeout(() => {
      setNewsData([newNewsItem, ...newsData]);
      setIsRefreshing(false);
    }, 2000);
  };
  return (
    <SafeAreaView>
      <View>
        <FlatList
          ListHeaderComponent={() => (
            <View
              style={{
                padding: 16,
                backgroundColor: "#95c6d4",
                borderWidth: 1,
                borderColor: "#5a8b9c",
                marginBottom: 10,
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                News List
              </Text>
            </View>
          )}
          data={newsData}
          renderItem={({ item }) => (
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
          )}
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
      </View>
    </SafeAreaView>
  );
};

export default flatlist;
