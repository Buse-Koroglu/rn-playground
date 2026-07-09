import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const tabB = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          flex: 1,
          textAlign: "center",
          marginTop: 250,
          color: "#469469",
        }}
      >
        tabB
      </Text>
    </SafeAreaView>
  );
};

export default tabB;
