export interface Deal {
  dealID: string;
  title: string;
  gameID: string;
  storeID: string;
  salePrice: string;
  normalPrice: string;
  savings: string;
  thumb: string;
}


export interface Store {
  storeID: string;
  storeName: string;
  isActive: number;
}


export interface GameDeal {
  storeID: string;
  dealID: string;
  price: string;
  retailPrice: string;
  savings: string;
}

export interface GameInfo {
  info: {
    title: string;
    steamAppID: string | null;
    thumb: string;
  };
  cheapestPriceEver: {
    price: string;
    date: number;
  };
  deals: GameDeal[];
}


export interface Profile {
  name: string;
  avatar: string;
}


export interface Review {
  id: string;
  gameID: string;
  rating: number;
  text: string;
  author: string;
  createdAt: number;
}
