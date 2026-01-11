export interface ListingItem {
  listing_id: number;
  url: string;
  MainImage: {
    url_570xN: string;
  } | null;
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}