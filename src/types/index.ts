export type ProductVariant = {
  id: number;
  name: string;
  priceDelta: number;
  stock: number;
};

export type ProductSummary = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  categoryId: number;
  categorySlug?: string;
  species: string;
  breedSlugs: string[];
  shortDescription: string;
  images: string[];
  mrp: number;
  price: number;
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
};

export type ProductDetail = ProductSummary & {
  description: string;
  specs: { label: string; value: string }[];
  sizeChart: { size: string; weight: string; length: string }[];
  variantLabel: string;
  variants: ProductVariant[];
};

export type Review = {
  id: number;
  productId: number;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  images: string[];
  createdAt: string;
};

export type Category = {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  icon: string;
};

export type Breed = {
  id: number;
  slug: string;
  name: string;
  species: string;
  image: string;
  tagline: string;
  size: string;
  coat: string;
  description: string;
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  author: string;
  readMinutes: number;
  createdAt: string;
};

export type CartLine = {
  key: string;
  productId: number;
  slug: string;
  name: string;
  image: string;
  variantId: number | null;
  variantName: string | null;
  price: number;
  quantity: number;
  maxStock: number;
};
