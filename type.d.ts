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
  }
}

export {};
