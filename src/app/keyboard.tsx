import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const keyboard = () => {
  const [inputValue, setInputValue] = useState("");
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* SafeAreaView içeriğin çentik, ahize ve alt navigation bar'a taşmasını önler.  */}

      <StatusBar barStyle="dark-content" />
      {/* StatusBar üstteki saat, batarya ikonlarının görüntüsünü ayarlar. */}

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, width: "100%" }}
      >
        {/* KeyboardAvoidingView, klavye açıldığında içeriği yukarı kaydırır. */}

        <ScrollView
          contentContainerStyle={{ flexGrow: 1, padding: 24 }}
          keyboardShouldPersistTaps="handled" // Ekranda boş yere basınca klavyenin kapanmasına yardımcı olur
        >
          {/* ScrollView klavyeden bağımsız olarak içeriğin kaydırılmasını sağlar. */}
          <View style={{ alignItems: "center", marginTop: 40 }}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                color: "#2c3e50",
                marginBottom: 12,
              }}
            >
              Klavye Yönetimi Menüsü
            </Text>
            <Text
              style={{ fontSize: 16, color: "#34495e", textAlign: "center" }}
            >
              Bu sayfada klavye açıldığında en alttaki TextInput alanı akıllıca
              yukarı kayar ve asla ezilmez.
            </Text>
          </View>
        </ScrollView>

        <TextInput
          style={{
            height: 50,
            borderColor: "gray",
            borderWidth: 1,
            margin: 24,
          }}
          placeholder="Bir metin girin..."
          placeholderTextColor="#95a5a6"
          value={inputValue}
          onChangeText={setInputValue}
        />
        <TouchableOpacity
          style={{
            marginBottom: 24,
            alignItems: "center",
            backgroundColor: "#8cb6d3",
            width: "50%",
            alignSelf: "center",
            padding: 12,
            borderRadius: 8,
          }}
        >
          <Text style={{ fontSize: 16, color: "#000000" }}>Gönder</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default keyboard;
