export const tabs: AppTab[] = [
  { name: "index", title: "Home" },
  { name: "tabA", title: "Tab A" },
  { name: "tabB", title: "Tab B" },
];

export enum Category {
  All = "Tümü",
  TECHNOLOGY = "Teknoloji",
  SPORTS = "Spor",
  BUSINESS = "İş Dünyası",
  ENTERTAINMENT = "Eğlence",
  HEALTH = "Sağlık",
  SCIENCE = "Bilim",
  WORLD = "Dünya",
  ENVIRONMENT = "Çevre",
}

export const CategoryList: AppTab[] = [
  { name: "All", title: "Tümü" },
  { name: "Technology", title: "Teknoloji" },
  { name: "Sports", title: "Spor" },
  { name: "Business", title: "İş Dünyası" },
  { name: "Entertainment", title: "Eğlence" },
  { name: "Health", title: "Sağlık" },
  { name: "Science", title: "Bilim" },
  { name: "World", title: "Dünya" },
  { name: "Environment", title: "Çevre" },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: "1",
    title: "Yapay Zeka Teknolojilerinde Yeni Dönem: GPT-5 Tanıtıldı",
    date: "02 Mayıs 2026",
    imageURL: "https://picsum.photos/id/0/600/400",
    category: Category.TECHNOLOGY,
  },
  {
    id: "2",
    title:
      "Uzay Turizminde Çığır Açan Gelişme: İlk Ticari Otel Yörüngeye Yerleşti",
    date: "05 Mayıs 2026",
    imageURL:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
    category: Category.SCIENCE,
  },
  {
    id: "3",
    title: "Akıllı Telefonlarda Batarya Devrimi: Tek Şarjla 1 Hafta Kullanım",
    date: "01 Haziran 2026",
    imageURL:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop",
    category: Category.TECHNOLOGY,
  },
  {
    id: "4",
    title:
      "Otomotiv Devleri Açıkladı: 2030'dan İtibaren Sadece Elektrikli Araç Üretilecek",
    date: "12 Haziran 2026",
    imageURL:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop",
    category: Category.BUSINESS,
  },
  {
    id: "5",
    title:
      "Küresel Isınmaya Karşı Dev Adım: Okyanus Temizleme Robotları Göreve Başladı",
    date: "24 Haziran 2026",
    imageURL:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
    category: Category.ENVIRONMENT,
  },
  {
    id: "6",
    title:
      "Sanal Gerçeklik Dünyasında Devrim: Dokunma Hissini %100 İleten Eldivenler Satışta",
    date: "25 Haziran 2026",
    imageURL: "https://picsum.photos/id/96/600/400",
    category: Category.TECHNOLOGY,
  },
  {
    id: "7",
    title:
      "Geleceğin Mimarisi: Tamamen Geri Dönüştürülmüş Malzemeden İlk Gökdelen Yapıldı",
    date: "26 Haziran 2026",
    imageURL: "https://picsum.photos/id/60/600/400",
    category: Category.WORLD,
  },
  {
    id: "8",
    title:
      "Biyoteknolojide Büyük Başarı: Laboratuvarda Üretilen İlk Yapay Kalp Hastaya Nakledildi",
    date: "28 Haziran 2026",
    imageURL: "https://picsum.photos/id/219/600/400",
    category: Category.HEALTH,
  },
  {
    id: "9",
    title:
      "Kripto Para Piyasalarında Yeni Rekor: Bitcoin Tarihi Zirvesini Yeniledi",
    date: "05 Temmuz 2026",
    imageURL: "https://picsum.photos/id/180/600/400",
    category: Category.BUSINESS,
  },
  {
    id: "10",
    title:
      "Yenilenebilir Enerjide Rekor: Bir Ülke Tüm Elektrik İhtiyacını Sadece Rüzgardan Karşıladı",
    date: "07 Temmuz 2026",
    imageURL: "https://picsum.photos/id/413/600/400",
    category: Category.ENVIRONMENT,
  },
];
