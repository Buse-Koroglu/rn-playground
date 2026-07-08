import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const api = () => {
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }
      const data: Post[] = await response.json();
      setAllPosts(data);
      setFilteredPosts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery.trim() === "") {
        setFilteredPosts(allPosts);
      } else {
        const filtered = allPosts.filter((post) =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()),
        );
        setFilteredPosts(filtered);
      }
      console.log("Debounce tetiklendi");
    }, 500); // Debounce time of 500ms

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, allPosts]);

  return (
    <SafeAreaView>
      <View>
        <TextInput
          style={styles.input}
          placeholder="Search posts..."
          value={searchQuery}
          onChangeText={(text) => setSearchQuery(text)}
          clearButtonMode="while-editing"
        />
      </View>

      <View>
        {isLoading ? (
          <View>
            <ActivityIndicator size="large" color="#2121c4" />
          </View>
        ) : error ? (
          <View>
            <Text>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchPosts}>
              <Text style={styles.retryButtonText}>Tekrar Dene</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={filteredPosts}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardBody} numberOfLines={2}>
                  {item.body}
                </Text>
              </View>
            )}
            ListEmptyComponent={() => (
              <View style={styles.center}>
                <Text style={styles.emptyText}>
                  Aradığınız kriterde bir sonuç bulunamadı.
                </Text>
              </View>
            )}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  searchContainer: {
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  input: {
    height: 45,
    backgroundColor: "#f1f3f5",
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#212529",
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e9ecef",
    elevation: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#343a40",
    marginBottom: 6,
    textTransform: "capitalize",
  },
  cardBody: {
    fontSize: 14,
    color: "#6c757d",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  loadingText: {
    marginTop: 12,
    color: "#495057",
    fontSize: 15,
  },
  errorText: {
    color: "#dc3545",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "500",
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  retryButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  emptyText: {
    color: "#868e96",
    fontSize: 15,
  },
});

export default api;
