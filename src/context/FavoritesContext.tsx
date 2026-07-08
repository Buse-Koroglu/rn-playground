import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

const FavoriteContext = createContext<FavoriteContextType | null>(null);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [favorites, setFavorites] = useState<NewsItem[]>([]);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const storedFavorites = await AsyncStorage.getItem("@my_favorites");
        if (storedFavorites) {
          setFavorites(JSON.parse(storedFavorites));
        }
      } catch (error) {
        console.error("Error loading favorites:", error);
      }
    };

    loadFavorites();
  }, []);

  const saveToDisk = async (newFavorites: NewsItem[]) => {
    try {
      await AsyncStorage.setItem("@my_favorites", JSON.stringify(newFavorites));
    } catch (error) {
      console.error("Error saving favorites:", error);
    }
  };

  const toggleFavorite = (post: NewsItem) => {
    const exists = favorites.some((fav) => fav.id === post.id);
    let updatedFavorites: NewsItem[];
    if (exists) {
      // Varsa listeden çıkar
      updatedFavorites = favorites.filter((fav) => fav.id !== post.id);
    } else {
      // Yoksa listeye ekle
      updatedFavorites = [...favorites, post];
    }

    setFavorites(updatedFavorites);
    saveToDisk(updatedFavorites);
  };

  const isFavorite = (id: string) => favorites.some((fav) => fav.id === id);

  return (
    <FavoriteContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error(
      "useFavorites mutlaka FavoritesProvider içinde kullanılmalıdır.",
    );
  }
  return context;
};
