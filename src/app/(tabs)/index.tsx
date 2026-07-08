import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/flatlist",
            })
          }
        >
          <Text>FlatList</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/details/[id]",
              params: { id: "1", details: "Egzersiz 1" },
            })
          }
        >
          <Text>Details</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/api",
            })
          }
        >
          <Text>API</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/webview",
            })
          }
        >
          <Text>WebView</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/share",
            })
          }
        >
          <Text>Share</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/storage",
            })
          }
        >
          <Text>Storage</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: "/keyboard",
            })
          }
        >
          <Text>Keyboard</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "lightgray",
    width: 200,
    alignItems: "center",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
});
