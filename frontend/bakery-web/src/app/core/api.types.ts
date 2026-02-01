export type Category = {
  id: number;
  name: string;
  slug: string;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  isFeatured: boolean;
  isAvailable: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
