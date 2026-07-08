import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const Details = () => {
  const { id, details } = useLocalSearchParams<{
    id: string;
    details: string;
  }>();
  return (
    <View>
      <Text>Details Page: {id}</Text>
      <Text>Details: {details}</Text>
    </View>
  );
};

export default Details;
