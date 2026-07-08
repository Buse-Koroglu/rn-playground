declare global {
  interface AppTab {
    name: string;
    title: string;
  }

  interface TabIconProps {
    focused: boolean;
    icon: ImageSourcePropType;
  }

  interface NewsItem {
    id: string;
    title: string;
    date: string;
    imageURL: string;
    category?: string;
  }

  interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
  }
  interface FavoriteContextType {
    favorites: NewsItem[];
    toggleFavorite: (newsItem: NewsItem) => void;
    isFavorite: (id: string) => boolean;
  }
}

export {};
