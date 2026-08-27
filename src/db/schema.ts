import {
  pgTable,
  serial,
  text,
  varchar,
  integer,
  numeric,
  boolean,
  timestamp,
  jsonb,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// ---------- Categories ----------
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  description: text("description").notNull().default(""),
  image: text("image").notNull(),
  icon: varchar("icon", { length: 40 }).notNull().default("paw"),
  sortOrder: integer("sort_order").notNull().default(0),
});

// ---------- Breeds ----------
export const breeds = pgTable("breeds", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  species: varchar("species", { length: 10 }).notNull(), // dog | cat
  image: text("image").notNull(),
  tagline: varchar("tagline", { length: 200 }).notNull(),
  size: varchar("size", { length: 30 }).notNull().default("Medium"),
  coat: varchar("coat", { length: 40 }).notNull().default("Short"),
  description: text("description").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

// ---------- Products ----------
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  name: varchar("name", { length: 200 }).notNull(),
  brand: varchar("brand", { length: 100 }).notNull().default("PetNest"),
  categoryId: integer("category_id").notNull().references(() => categories.id),
  species: varchar("species", { length: 10 }).notNull().default("dog"), // dog | cat | both
  breedSlugs: jsonb("breed_slugs").$type<string[]>().notNull().default([]),
  shortDescription: varchar("short_description", { length: 280 }).notNull().default(""),
  description: text("description").notNull().default(""),
  specs: jsonb("specs").$type<{ label: string; value: string }[]>().notNull().default([]),
  sizeChart: jsonb("size_chart").$type<{ size: string; weight: string; length: string }[]>().notNull().default([]),
  images: jsonb("images").$type<string[]>().notNull().default([]),
  mrp: numeric("mrp", { precision: 10, scale: 2 }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  rating: numeric("rating", { precision: 2, scale: 1 }).notNull().default("4.5"),
  reviewCount: integer("review_count").notNull().default(0),
  stock: integer("stock").notNull().default(50),
  tags: jsonb("tags").$type<string[]>().notNull().default([]), // bestseller, new, deal
  variantLabel: varchar("variant_label", { length: 40 }).notNull().default("Pack Size"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const productVariants = pgTable("product_variants", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 80 }).notNull(),
  priceDelta: numeric("price_delta", { precision: 10, scale: 2 }).notNull().default("0"),
  stock: integer("stock").notNull().default(20),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  userName: varchar("user_name", { length: 100 }).notNull(),
  rating: integer("rating").notNull(),
  title: varchar("title", { length: 150 }).notNull().default(""),
  comment: text("comment").notNull().default(""),
  verified: boolean("verified").notNull().default(true),
  images: jsonb("images").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ---------- Coupons ----------
export const coupons = pgTable("coupons", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 40 }).notNull().unique(),
  description: varchar("description", { length: 200 }).notNull().default(""),
  discountType: varchar("discount_type", { length: 10 }).notNull(), // percent | flat
  discountValue: numeric("discount_value", { precision: 10, scale: 2 }).notNull(),
  minOrderValue: numeric("min_order_value", { precision: 10, scale: 2 }).notNull().default("0"),
  active: boolean("active").notNull().default(true),
});

// ---------- Users & Auth ----------
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 160 }).notNull().unique(),
  phone: varchar("phone", { length: 20 }),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const otpCodes = pgTable("otp_codes", {
  id: serial("id").primaryKey(),
  phone: varchar("phone", { length: 20 }).notNull(),
  code: varchar("code", { length: 6 }).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const addresses = pgTable("addresses", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  line1: varchar("line1", { length: 200 }).notNull(),
  line2: varchar("line2", { length: 200 }).notNull().default(""),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 100 }).notNull(),
  pincode: varchar("pincode", { length: 10 }).notNull(),
  isDefault: boolean("is_default").notNull().default(false),
});

export const petProfiles = pgTable("pet_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 80 }).notNull(),
  species: varchar("species", { length: 10 }).notNull().default("dog"),
  breed: varchar("breed", { length: 100 }).notNull().default(""),
  ageYears: integer("age_years").notNull().default(1),
});

// ---------- Orders ----------
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: varchar("order_number", { length: 30 }).notNull().unique(),
  userId: integer("user_id").references(() => users.id),
  status: varchar("status", { length: 20 }).notNull().default("placed"), // placed, packed, shipped, delivered, cancelled
  subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull(),
  discount: numeric("discount", { precision: 10, scale: 2 }).notNull().default("0"),
  shipping: numeric("shipping", { precision: 10, scale: 2 }).notNull().default("0"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  couponCode: varchar("coupon_code", { length: 40 }),
  paymentMethod: varchar("payment_method", { length: 20 }).notNull().default("cod"),
  customerName: varchar("customer_name", { length: 120 }).notNull(),
  customerEmail: varchar("customer_email", { length: 160 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 20 }).notNull(),
  shippingAddress: jsonb("shipping_address").$type<{
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  }>().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  image: text("image").notNull(),
  variant: varchar("variant", { length: 80 }).notNull().default(""),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  quantity: integer("quantity").notNull(),
});

// ---------- Wishlist (account-based persistence) ----------
export const wishlistItems = pgTable(
  "wishlist_items",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [uniqueIndex("wishlist_user_product_idx").on(table.userId, table.productId)],
);

// ---------- Newsletter & Stock alerts ----------
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 160 }).notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const stockAlerts = pgTable("stock_alerts", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  email: varchar("email", { length: 160 }).notNull(),
  notified: boolean("notified").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ---------- Blog ----------
export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  excerpt: varchar("excerpt", { length: 300 }).notNull().default(""),
  content: text("content").notNull().default(""),
  coverImage: text("cover_image").notNull(),
  category: varchar("category", { length: 60 }).notNull().default("Pet Care"),
  author: varchar("author", { length: 80 }).notNull().default("PetNest Team"),
  readMinutes: integer("read_minutes").notNull().default(4),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
