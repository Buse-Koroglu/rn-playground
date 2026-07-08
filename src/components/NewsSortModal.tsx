import { Modal, Text, TouchableOpacity, View } from "react-native";

interface NewsSortModalProps {
  isVisible: boolean;
  onClose: () => void;
  activeSortOption?: string;
  onSelectSortOption?: (option: string) => void;
}

const NewsSortModal = ({
  isVisible,
  onClose,
  activeSortOption,
  onSelectSortOption,
}: NewsSortModalProps) => {
  return (
    <Modal
      visible={isVisible}
      onRequestClose={onClose}
      animationType="slide"
      transparent
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(85, 80, 80, 0.5)",
          justifyContent: "flex-end", // modalı ekranın altına yaslar
        }}
      >
        {/* Beyaz Modal Kartonu */}
        <View
          style={{
            width: "100%",
            backgroundColor: "white",
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: 24,
            paddingTop: 20,
            paddingBottom: 40,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -3 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 20,
          }}
        >
          <View
            style={{
              width: 40,
              height: 5,
              backgroundColor: "#e0e0e0",
              borderRadius: 2.5,
              alignSelf: "center",
              marginBottom: 15,
            }}
          />

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: "700", color: "#1a1a1a" }}>
              Haberleri Sırala
            </Text>

            <TouchableOpacity
              style={{
                width: 36,
                height: 36,
                backgroundColor: "#f0f2f5",
                borderRadius: 18,
                justifyContent: "center",
                alignItems: "center",
              }}
              activeOpacity={0.7}
              onPress={onClose}
            >
              <Text
                style={{ fontSize: 14, fontWeight: "bold", color: "#65676b" }}
              >
                ✕
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ width: "100%", gap: 12 }}>
            <TouchableOpacity
              onPress={() => onSelectSortOption && onSelectSortOption("newest")}
              activeOpacity={0.8}
              style={{
                width: "100%",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor:
                  activeSortOption === "newest" ? "#fdf2f2" : "#f8f9fa",
                padding: 16,
                borderRadius: 12,
                borderWidth: 1.5,
                borderColor: activeSortOption === "newest" ? "#ca7979" : "#eee",
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: activeSortOption === "newest" ? "600" : "500",
                  color: activeSortOption === "newest" ? "#ca7979" : "#333",
                }}
              >
                En Yeniden En Eskiye
              </Text>

              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor:
                    activeSortOption === "newest" ? "#ca7979" : "#ccc",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {activeSortOption === "newest" && (
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#ca7979",
                    }}
                  />
                )}
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onSelectSortOption && onSelectSortOption("oldest")}
              activeOpacity={0.8}
              style={{
                width: "100%",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor:
                  activeSortOption === "oldest" ? "#fdf2f2" : "#f8f9fa",
                padding: 16,
                borderRadius: 12,
                borderWidth: 1.5,
                borderColor: activeSortOption === "oldest" ? "#ca7979" : "#eee",
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: activeSortOption === "oldest" ? "600" : "500",
                  color: activeSortOption === "oldest" ? "#ca7979" : "#333",
                }}
              >
                En Eskiden En Yeniye
              </Text>

              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor:
                    activeSortOption === "oldest" ? "#ca7979" : "#ccc",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {activeSortOption === "oldest" && (
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#ca7979",
                    }}
                  />
                )}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: "#83c3d4",
                alignItems: "center",
                padding: 10,
                width: "50%",
                alignSelf: "center",
                borderRadius: 8,
              }}
              onPress={() => {
                onClose();
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>Sırala</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default NewsSortModal;
