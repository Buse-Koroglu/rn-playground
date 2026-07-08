import { Alert, Share, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const share = () => {
  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
          "Bu içeriği kontrol etmek için tıklayın:\nhttps://reactnative.dev",
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          Alert.alert("Başarılı", "İçerik başarıyla paylaşıldı!");
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      Alert.alert("Bir Hata Oluştu", error.message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#d6b2b2" }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#d6b2b2",
          borderRadius: 10,
          margin: 20,
          padding: 20,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            marginBottom: 10,
            fontSize: 16,
            color: "#000",
          }}
        >
          Bu içeriği arkadaşlarınızla paylaşabilirsiniz.
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#b3766b",
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 5,
          }}
          onPress={() => {
            onShare();
          }}
          activeOpacity={0.7}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Paylaş</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default share;
