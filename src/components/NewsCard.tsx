import { Image, Text, View } from "react-native";

const NewsCard = ({
  title,
  date,
  imageURL,
}: {
  title: string;
  date: string;
  imageURL: string;
}) => {
  return (
    <View
      style={{
        padding: 16,
        backgroundColor: "#d49696",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#a14545",
      }}
    >
      <Text>{title}</Text>
      <Text>{date}</Text>
      <Image
        source={{ uri: imageURL }}
        style={{ width: "100%", height: 200 }}
      />
    </View>
  );
};

export default NewsCard;
