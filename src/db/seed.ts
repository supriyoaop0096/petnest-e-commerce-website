import "dotenv/config";
import { db, pool } from "./index";
import {
  categories,
  breeds,
  products,
  productVariants,
  reviews,
  coupons,
  blogPosts,
} from "./schema";

async function main() {
  console.log("Seeding PetNest database...");

  await db.delete(reviews);
  await db.delete(productVariants);
  await db.delete(products);
  await db.delete(categories);
  await db.delete(breeds);
  await db.delete(coupons);
  await db.delete(blogPosts);

  // ---------------- Categories ----------------
  const categoryData = [
    {
      slug: "dog",
      name: "Dog",
      description: "Food, treats & essentials for every dog breed",
      image: "https://images.pexels.com/photos/33844770/pexels-photo-33844770.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      icon: "dog",
      sortOrder: 1,
    },
    {
      slug: "cat",
      name: "Cat",
      description: "Nutritious food & treats for happy, healthy cats",
      image: "https://images.pexels.com/photos/28587792/pexels-photo-28587792.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      icon: "cat",
      sortOrder: 2,
    },
    {
      slug: "grooming",
      name: "Grooming",
      description: "Shampoos, brushes & tools for a shiny, healthy coat",
      image: "https://images.pexels.com/photos/19145874/pexels-photo-19145874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      icon: "sparkles",
      sortOrder: 3,
    },
    {
      slug: "toys",
      name: "Toys",
      description: "Interactive toys to keep tails wagging",
      image: "https://images.pexels.com/photos/32070608/pexels-photo-32070608.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      icon: "toy",
      sortOrder: 4,
    },
    {
      slug: "apparel",
      name: "Apparel",
      description: "Cozy sweaters, raincoats & style for your pet",
      image: "https://images.pexels.com/photos/4597758/pexels-photo-4597758.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      icon: "shirt",
      sortOrder: 5,
    },
    {
      slug: "accessories",
      name: "Accessories",
      description: "Leashes, beds, bowls, carriers & more",
      image: "https://images.pexels.com/photos/18414753/pexels-photo-18414753.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      icon: "backpack",
      sortOrder: 6,
    },
  ];
  const insertedCategories = await db.insert(categories).values(categoryData).returning();
  const catId = (slug: string) => insertedCategories.find((c) => c.slug === slug)!.id;

  // ---------------- Breeds ----------------
  const breedData = [
    { slug: "labrador-retriever", name: "Labrador Retriever", species: "dog", image: "https://images.pexels.com/photos/33844770/pexels-photo-33844770.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Loves food — portion-control bowls recommended", size: "Large", coat: "Short", description: "Friendly, energetic and always hungry — Labradors thrive with interactive feeders and joint-support diets.", sortOrder: 1 },
    { slug: "golden-retriever", name: "Golden Retriever", species: "dog", image: "https://images.pexels.com/photos/10096129/pexels-photo-10096129.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Prone to shedding — try our deshedding brush", size: "Large", coat: "Long", description: "A golden coat needs regular brushing. Great for grooming kits and omega-rich food.", sortOrder: 2 },
    { slug: "german-shepherd", name: "German Shepherd", species: "dog", image: "https://images.pexels.com/photos/28704691/pexels-photo-28704691.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Double coat — deshedding tools are a must", size: "Large", coat: "Double", description: "Intelligent working breed that needs mental stimulation toys and strong chew-proof accessories.", sortOrder: 3 },
    { slug: "indian-pariah-dog", name: "Indian Pariah / Indie", species: "dog", image: "https://images.pexels.com/photos/11474678/pexels-photo-11474678.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Hardy desi breed — great for weather-adaptive care", size: "Medium", coat: "Short", description: "India's native breed — low grooming needs but loves durable toys and balanced home-style food.", sortOrder: 4 },
    { slug: "beagle", name: "Beagle", species: "dog", image: "https://images.pexels.com/photos/32070608/pexels-photo-32070608.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Great for grooming kits & scent-based toys", size: "Medium", coat: "Short", description: "Curious and food-motivated, Beagles love puzzle feeders and floppy-ear-friendly grooming wipes.", sortOrder: 5 },
    { slug: "pomeranian", name: "Pomeranian", species: "dog", image: "https://images.pexels.com/photos/17407385/pexels-photo-17407385.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Fluffy coat — needs frequent brushing", size: "Small", coat: "Long", description: "Tiny and fluffy, Pomeranians need soft apparel, deshedding brushes and small-breed nutrition.", sortOrder: 6 },
    { slug: "shih-tzu", name: "Shih Tzu", species: "dog", image: "https://images.pexels.com/photos/37827163/pexels-photo-37827163.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Long coat — daily brushing recommended", size: "Small", coat: "Long", description: "A companion breed with a flowing coat that benefits from tear-stain wipes and gentle shampoos.", sortOrder: 7 },
    { slug: "rottweiler", name: "Rottweiler", species: "dog", image: "https://images.pexels.com/photos/11086902/pexels-photo-11086902.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Strong jaw — needs heavy-duty chew toys", size: "Large", coat: "Short", description: "Powerful and loyal, Rottweilers need durable toys, joint supplements and strong harnesses.", sortOrder: 8 },
    { slug: "pug", name: "Pug", species: "dog", image: "https://images.pexels.com/photos/29157263/pexels-photo-29157263.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Wrinkle care & cooling accessories recommended", size: "Small", coat: "Short", description: "Playful and brachycephalic — pugs need wrinkle-cleaning wipes and breathable summer apparel.", sortOrder: 9 },
    { slug: "cocker-spaniel", name: "Cocker Spaniel", species: "dog", image: "https://images.pexels.com/photos/33110531/pexels-photo-33110531.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Silky ears — ear-cleaning kits recommended", size: "Medium", coat: "Long", description: "Affectionate and silky-coated, Cocker Spaniels need routine grooming and ear care.", sortOrder: 10 },
    { slug: "great-dane", name: "Great Dane", species: "dog", image: "https://images.pexels.com/photos/32010257/pexels-photo-32010257.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Giant breed — extra-large bedding & bowls needed", size: "Giant", coat: "Short", description: "Gentle giants that need oversized beds, joint care and large-breed nutrition.", sortOrder: 11 },
    { slug: "doberman", name: "Doberman", species: "dog", image: "https://images.pexels.com/photos/16168538/pexels-photo-16168538.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Sleek coat — light grooming, strong training toys", size: "Large", coat: "Short", description: "Athletic and alert, Dobermans thrive with structured training toys and protein-rich diets.", sortOrder: 12 },
    { slug: "persian", name: "Persian", species: "cat", image: "https://images.pexels.com/photos/28587792/pexels-photo-28587792.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Long coat — daily brushing is essential", size: "Medium", coat: "Long", description: "Persians need daily brushing, tear-stain care and gentle grooming shampoos.", sortOrder: 13 },
    { slug: "indian-domestic-shorthair", name: "Indian Domestic Shorthair", species: "cat", image: "https://images.pexels.com/photos/14971365/pexels-photo-14971365.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Low maintenance — balanced everyday nutrition", size: "Medium", coat: "Short", description: "India's most common cat breed, hardy and easygoing with minimal grooming needs.", sortOrder: 14 },
    { slug: "siamese", name: "Siamese", species: "cat", image: "https://images.pexels.com/photos/14944967/pexels-photo-14944967.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Vocal & active — needs interactive toys", size: "Medium", coat: "Short", description: "Social and vocal, Siamese cats love puzzle toys and feather wands to stay active.", sortOrder: 15 },
    { slug: "maine-coon", name: "Maine Coon", species: "cat", image: "https://images.pexels.com/photos/17006168/pexels-photo-17006168.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Large breed — needs bigger scratching posts", size: "Large", coat: "Long", description: "One of the largest cat breeds — needs sturdy scratching towers and frequent brushing.", sortOrder: 16 },
    { slug: "british-shorthair", name: "British Shorthair", species: "cat", image: "https://images.pexels.com/photos/27279130/pexels-photo-27279130.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", tagline: "Dense coat — weekly deshedding recommended", size: "Medium", coat: "Short", description: "Calm and dense-coated, British Shorthairs benefit from weekly brushing and portion control.", sortOrder: 17 },
  ];
  await db.insert(breeds).values(breedData as never);

  // ---------------- Products ----------------
  type SeedProduct = {
    slug: string;
    name: string;
    brand?: string;
    category: string;
    species: "dog" | "cat" | "both";
    breedSlugs?: string[];
    shortDescription: string;
    description: string;
    specs: { label: string; value: string }[];
    sizeChart?: { size: string; weight: string; length: string }[];
    images: string[];
    mrp: number;
    price: number;
    rating: number;
    reviewCount: number;
    stock: number;
    tags?: string[];
    variantLabel?: string;
    variants: { name: string; priceDelta: number; stock: number }[];
  };

  const P = (p: SeedProduct) => p;

  const productData: SeedProduct[] = [
    P({ slug: "royal-canin-labrador-adult-dry-food", name: "Royal Canin Labrador Retriever Adult Dry Dog Food", category: "dog", species: "dog", breedSlugs: ["labrador-retriever"], shortDescription: "Breed-specific kibble shaped for easy pick-up and joint support.", description: "Specially formulated for Labrador Retrievers over 15 months, this kibble supports weight management, joint health and a shiny coat with an exclusive croquette shape that encourages slower eating.", specs: [{ label: "Life Stage", value: "Adult (15 months+)" }, { label: "Breed Size", value: "Large" }, { label: "Key Benefit", value: "Weight & Joint Care" }], images: ["https://images.pexels.com/photos/33844770/pexels-photo-33844770.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", "https://images.pexels.com/photos/19040076/pexels-photo-19040076.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 8999, price: 7499, rating: 4.7, reviewCount: 312, stock: 40, tags: ["bestseller"], variantLabel: "Pack Size", variants: [{ name: "3 kg", priceDelta: -5300, stock: 20 }, { name: "12 kg", priceDelta: 0, stock: 20 }] }),
    P({ slug: "pedigree-adult-dog-food-chicken-rice", name: "Pedigree Adult Dog Food Chicken & Rice", category: "dog", species: "dog", shortDescription: "Everyday nutrition with real chicken and rice goodness.", description: "A complete and balanced meal for adult dogs, packed with protein, calcium and antioxidants to support daily health and a happy tail.", specs: [{ label: "Life Stage", value: "Adult" }, { label: "Flavour", value: "Chicken & Rice" }], images: ["https://images.pexels.com/photos/13581209/pexels-photo-13581209.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", "https://images.pexels.com/photos/38987918/pexels-photo-38987918.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 3200, price: 2799, rating: 4.4, reviewCount: 208, stock: 60, tags: ["bestseller"], variants: [{ name: "3 kg", priceDelta: -1900, stock: 30 }, { name: "10 kg", priceDelta: 0, stock: 30 }] }),
    P({ slug: "drools-puppy-food-real-chicken", name: "Drools Puppy Starter Real Chicken", category: "dog", species: "dog", shortDescription: "Gentle starter food for puppies aged 2-12 months.", description: "Made with real chicken and DHA for brain development, this puppy starter food supports healthy growth and digestion in the early months.", specs: [{ label: "Life Stage", value: "Puppy (2-12 months)" }], images: ["https://images.pexels.com/photos/38987918/pexels-photo-38987918.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 999, price: 849, rating: 4.3, reviewCount: 156, stock: 70, tags: ["new"], variants: [{ name: "1.2 kg", priceDelta: -450, stock: 35 }, { name: "3 kg", priceDelta: 0, stock: 35 }] }),
    P({ slug: "farmina-grain-free-dog-food", name: "Farmina N&D Grain-Free Dog Food", category: "dog", species: "dog", breedSlugs: ["golden-retriever", "german-shepherd"], shortDescription: "Ancestral, grain-free recipe with fresh boneless meat.", description: "A premium grain-free formula with fresh boneless meat and pumpkin, ideal for active large-breed dogs prone to sensitivities.", specs: [{ label: "Grain Free", value: "Yes" }, { label: "Protein Source", value: "Fresh Meat" }], images: ["https://images.pexels.com/photos/9291110/pexels-photo-9291110.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", "https://images.pexels.com/photos/10096129/pexels-photo-10096129.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 6999, price: 5999, rating: 4.6, reviewCount: 94, stock: 25, variants: [{ name: "2.5 kg", priceDelta: -3800, stock: 15 }, { name: "12 kg", priceDelta: 0, stock: 10 }] }),
    P({ slug: "dog-dental-chew-sticks", name: "Himalayan Yak Milk Dental Chew Sticks", category: "dog", species: "dog", shortDescription: "Long-lasting natural chews for dental health.", description: "Slow-dissolving yak milk chews that help reduce plaque and tartar while keeping your dog happily occupied for hours.", specs: [{ label: "Pack", value: "6 sticks" }, { label: "Natural", value: "100%" }], images: ["https://images.pexels.com/photos/27680249/pexels-photo-27680249.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 899, price: 699, rating: 4.5, reviewCount: 143, stock: 80, tags: ["deal"], variants: [{ name: "Small (Pack of 6)", priceDelta: 0, stock: 40 }, { name: "Large (Pack of 4)", priceDelta: 100, stock: 40 }] }),
    P({ slug: "indie-mixed-breed-adult-food", name: "Homegrown Indie Mix Adult Dog Food", category: "dog", species: "dog", breedSlugs: ["indian-pariah-dog"], shortDescription: "Balanced nutrition tailored for desi dogs.", description: "Crafted specifically for India's native breeds, this recipe balances local dietary habits with complete nutrition for skin, coat and immunity.", specs: [{ label: "Made For", value: "Indian / Mixed Breeds" }], images: ["https://images.pexels.com/photos/11474678/pexels-photo-11474678.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", "https://images.pexels.com/photos/14971360/pexels-photo-14971360.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 2499, price: 1999, rating: 4.6, reviewCount: 87, stock: 50, tags: ["new"], variants: [{ name: "3 kg", priceDelta: -1300, stock: 25 }, { name: "10 kg", priceDelta: 0, stock: 25 }] }),

    P({ slug: "whiskas-adult-cat-food-ocean-fish", name: "Whiskas Adult Cat Food Ocean Fish", category: "cat", species: "cat", shortDescription: "Delicious ocean fish flavour for adult cats.", description: "A tasty, complete meal with essential vitamins and minerals to keep your adult cat healthy, active and satisfied.", specs: [{ label: "Life Stage", value: "Adult" }, { label: "Flavour", value: "Ocean Fish" }], images: ["https://images.pexels.com/photos/2361952/pexels-photo-2361952.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", "https://images.pexels.com/photos/38747749/pexels-photo-38747749.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 1399, price: 1199, rating: 4.4, reviewCount: 267, stock: 90, tags: ["bestseller"], variants: [{ name: "1.2 kg", priceDelta: -700, stock: 45 }, { name: "3 kg", priceDelta: 0, stock: 45 }] }),
    P({ slug: "royal-canin-persian-adult", name: "Royal Canin Persian Adult Cat Food", category: "cat", species: "cat", breedSlugs: ["persian"], shortDescription: "Kibble shaped for Persian jaw structure.", description: "Specifically designed for Persian cats, with a unique kibble shape that's easy to pick up and supports their long, luxurious coat.", specs: [{ label: "Breed", value: "Persian" }], images: ["https://images.pexels.com/photos/28587792/pexels-photo-28587792.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", "https://images.pexels.com/photos/5748853/pexels-photo-5748853.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 2199, price: 1899, rating: 4.7, reviewCount: 121, stock: 35, variants: [{ name: "400 g", priceDelta: -1400, stock: 20 }, { name: "2 kg", priceDelta: 0, stock: 15 }] }),
    P({ slug: "me-o-kitten-food", name: "Me-O Kitten Growth Food", category: "cat", species: "cat", shortDescription: "Growth support formula for kittens up to 12 months.", description: "Packed with DHA and taurine for healthy brain and vision development in growing kittens.", specs: [{ label: "Life Stage", value: "Kitten" }], images: ["https://images.pexels.com/photos/8559941/pexels-photo-8559941.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 799, price: 649, rating: 4.3, reviewCount: 98, stock: 60, tags: ["new"], variants: [{ name: "400 g", priceDelta: -350, stock: 30 }, { name: "1.1 kg", priceDelta: 0, stock: 30 }] }),
    P({ slug: "cat-treats-tuna-flakes", name: "Purrfect Bites Tuna Flakes Cat Treats", category: "cat", species: "cat", shortDescription: "Irresistible tuna flakes for training & rewards.", description: "Soft, flaky tuna treats that make training sessions and cuddle time even more rewarding.", specs: [{ label: "Pack", value: "5 sachets" }], images: ["https://images.pexels.com/photos/9660361/pexels-photo-9660361.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 599, price: 449, rating: 4.5, reviewCount: 176, stock: 100, tags: ["deal"], variants: [{ name: "Pack of 5", priceDelta: 0, stock: 50 }, { name: "Pack of 10", priceDelta: 350, stock: 50 }] }),
    P({ slug: "indie-cat-adult-food", name: "Homegrown Adult Cat Food for Indian Shorthair", category: "cat", species: "cat", breedSlugs: ["indian-domestic-shorthair"], shortDescription: "Everyday nutrition suited for Indian shorthair cats.", description: "A balanced everyday diet designed for the metabolism and activity levels of India's most common cat breed.", specs: [{ label: "Breed", value: "Indian Shorthair" }], images: ["https://images.pexels.com/photos/14971365/pexels-photo-14971365.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 1699, price: 1399, rating: 4.5, reviewCount: 64, stock: 40, variants: [{ name: "1.5 kg", priceDelta: -700, stock: 20 }, { name: "3 kg", priceDelta: 0, stock: 20 }] }),

    P({ slug: "oatmeal-shampoo-dogs", name: "PetNest Oatmeal & Aloe Vera Shampoo", category: "grooming", species: "both", shortDescription: "Soothing, tear-free formula for sensitive skin.", description: "A gentle, soap-free shampoo with oatmeal and aloe vera to calm itchy, sensitive skin while leaving the coat soft and shiny.", specs: [{ label: "Volume", value: "500 ml" }, { label: "Suitable For", value: "All Breeds" }], images: ["https://images.pexels.com/photos/18066458/pexels-photo-18066458.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 599, price: 449, rating: 4.6, reviewCount: 233, stock: 70, tags: ["bestseller"], variants: [{ name: "250 ml", priceDelta: -180, stock: 35 }, { name: "500 ml", priceDelta: 0, stock: 35 }] }),
    P({ slug: "deshedding-brush-tool", name: "ProGroom Deshedding Brush for Double-Coat Breeds", category: "grooming", species: "dog", breedSlugs: ["german-shepherd", "golden-retriever", "pomeranian"], shortDescription: "Reduces shedding by up to 90% in weekly use.", description: "An ergonomic deshedding tool that reaches deep into the undercoat to remove loose fur without damaging the topcoat.", specs: [{ label: "Best For", value: "Double-Coat Breeds" }], images: ["https://images.pexels.com/photos/9230462/pexels-photo-9230462.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 899, price: 699, rating: 4.7, reviewCount: 189, stock: 45, tags: ["bestseller"], variants: [{ name: "Small", priceDelta: -100, stock: 20 }, { name: "Large", priceDelta: 0, stock: 25 }] }),
    P({ slug: "nail-clipper-kit", name: "Safety Nail Clipper & Filer Grooming Kit", category: "grooming", species: "both", shortDescription: "Precision blades with safety guard to avoid over-cutting.", description: "A vet-recommended nail clipper with built-in safety guard and file, perfect for dogs and cats of all sizes.", specs: [{ label: "Includes", value: "Clipper + Filer" }], images: ["https://images.pexels.com/photos/9230441/pexels-photo-9230441.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 499, price: 379, rating: 4.4, reviewCount: 145, stock: 90, variants: [{ name: "Standard", priceDelta: 0, stock: 90 }] }),
    P({ slug: "pet-hair-dryer", name: "PetNest Pro Pet Hair Dryer (Low Noise)", category: "grooming", species: "both", shortDescription: "Low-noise, adjustable heat dryer for stress-free grooming.", description: "A quiet, powerful dryer designed to reduce grooming anxiety, with adjustable heat settings safe for pets.", specs: [{ label: "Noise Level", value: "Low (<60dB)" }], images: ["https://images.pexels.com/photos/19145895/pexels-photo-19145895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"], mrp: 3499, price: 2799, rating: 4.5, reviewCount: 76, stock: 20, variants: [{ name: "Standard", priceDelta: 0, stock: 20 }] }),
    P({ slug: "grooming-kit-complete", name: "Complete Grooming Kit — Brush, Comb, Clipper, Shampoo", category: "grooming", species: "both", shortDescription: "Everything you need for a full at-home spa day.", description: "A 4-in-1 grooming bundle with a slicker brush, dematting comb, nail clipper and travel-size shampoo — perfect for at-home grooming.", specs: [{ label: "Items Included", value: "4" }], images: ["https://images.pexels.com/photos/19145874/pexels-photo-19145874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", "https://images.pexels.com/photos/19145883/pexels-photo-19145883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"], mrp: 1999, price: 1499, rating: 4.8, reviewCount: 254, stock: 30, tags: ["bestseller", "deal"], variants: [{ name: "Standard Kit", priceDelta: 0, stock: 30 }] }),
    P({ slug: "tearless-puppy-shampoo", name: "Tearless Puppy Shampoo with Neem Extract", category: "grooming", species: "dog", shortDescription: "Extra gentle formula safe for puppies from 8 weeks.", description: "A mild, tearless shampoo infused with neem extract to naturally protect delicate puppy skin from irritation.", specs: [{ label: "Volume", value: "250 ml" }, { label: "Age", value: "8 weeks+" }], images: ["https://images.pexels.com/photos/31534264/pexels-photo-31534264.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 349, price: 279, rating: 4.6, reviewCount: 112, stock: 65, tags: ["new"], variants: [{ name: "250 ml", priceDelta: 0, stock: 65 }] }),
    P({ slug: "cat-grooming-glove", name: "Silicone Grooming Massage Glove for Cats", category: "grooming", species: "cat", shortDescription: "Gentle massage glove that cats actually enjoy.", description: "Soft silicone tips gently remove loose fur while giving your cat a relaxing massage — stress-free grooming at its best.", specs: [{ label: "Material", value: "Food-grade Silicone" }], images: ["https://images.pexels.com/photos/9484964/pexels-photo-9484964.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 399, price: 299, rating: 4.5, reviewCount: 88, stock: 55, variants: [{ name: "One Size", priceDelta: 0, stock: 55 }] }),

    P({ slug: "interactive-tug-rope-toy", name: "Interactive Cotton Tug & Rope Toy", category: "toys", species: "dog", shortDescription: "Durable cotton rope for tug-of-war and dental health.", description: "Woven from strong cotton fibers, this rope toy helps clean teeth during play and stands up to enthusiastic tuggers.", specs: [{ label: "Length", value: "12 inches" }], images: ["https://images.pexels.com/photos/27680249/pexels-photo-27680249.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 499, price: 379, rating: 4.4, reviewCount: 133, stock: 80, variants: [{ name: "Small", priceDelta: -60, stock: 40 }, { name: "Large", priceDelta: 0, stock: 40 }] }),
    P({ slug: "squeaky-plush-toy-set", name: "Squeaky Plush Toy Set (Pack of 3)", category: "toys", species: "dog", shortDescription: "Soft plush toys with built-in squeakers.", description: "A set of three adorable plush toys with squeakers that keep your dog engaged and entertained for hours.", specs: [{ label: "Pack", value: "3 toys" }], images: ["https://images.pexels.com/photos/35386961/pexels-photo-35386961.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 699, price: 499, rating: 4.5, reviewCount: 167, stock: 60, tags: ["new"], variants: [{ name: "Pack of 3", priceDelta: 0, stock: 60 }] }),
    P({ slug: "puzzle-feeder-toy", name: "Smart Puzzle Feeder Treat Dispenser", category: "toys", species: "both", shortDescription: "Mentally stimulating slow-feeder puzzle toy.", description: "Slows down mealtime and keeps your pet mentally engaged by making them work for their treats and kibble.", specs: [{ label: "Difficulty", value: "Adjustable" }], images: ["https://images.pexels.com/photos/9248865/pexels-photo-9248865.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 899, price: 699, rating: 4.7, reviewCount: 201, stock: 40, tags: ["bestseller"], variants: [{ name: "Standard", priceDelta: 0, stock: 40 }] }),
    P({ slug: "feather-wand-cat-toy", name: "Feather Teaser Wand Cat Toy", category: "toys", species: "cat", shortDescription: "Interactive wand toy to spark your cat's hunting instinct.", description: "A lightweight wand with colourful feathers that entices cats to pounce, jump and stay active indoors.", specs: [{ label: "Length", value: "18 inches" }], images: ["https://images.pexels.com/photos/9484964/pexels-photo-9484964.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 299, price: 229, rating: 4.5, reviewCount: 152, stock: 90, variants: [{ name: "Standard", priceDelta: 0, stock: 90 }] }),
    P({ slug: "catnip-mice-toy-set", name: "Catnip Mice Toy Set (Pack of 6)", category: "toys", species: "cat", shortDescription: "Catnip-filled mice for solo play.", description: "Six soft mice toys infused with premium catnip to keep your cat entertained during solo playtime.", specs: [{ label: "Pack", value: "6 mice" }], images: ["https://images.pexels.com/photos/7473044/pexels-photo-7473044.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 399, price: 299, rating: 4.3, reviewCount: 97, stock: 100, tags: ["deal"], variants: [{ name: "Pack of 6", priceDelta: 0, stock: 100 }] }),
    P({ slug: "rubber-chew-ball", name: "Indestructible Rubber Chew Ball", category: "toys", species: "dog", breedSlugs: ["rottweiler", "german-shepherd", "doberman"], shortDescription: "Tough natural rubber ball for aggressive chewers.", description: "Built for power-chewers, this bouncy natural rubber ball withstands heavy biting while being gentle on teeth.", specs: [{ label: "Material", value: "Natural Rubber" }], images: ["https://images.pexels.com/photos/32070608/pexels-photo-32070608.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 599, price: 449, rating: 4.6, reviewCount: 178, stock: 55, variants: [{ name: "Medium", priceDelta: -70, stock: 25 }, { name: "Large", priceDelta: 0, stock: 30 }] }),

    P({ slug: "winter-sweater-dogs", name: "Cozy Knit Winter Sweater for Dogs", category: "apparel", species: "dog", breedSlugs: ["pomeranian", "shih-tzu", "beagle"], shortDescription: "Soft knit sweater to keep your pup warm in winter.", description: "A soft, stretchable knit sweater that keeps small and medium dogs warm during chilly mornings and winter walks.", specs: [{ label: "Material", value: "Acrylic Knit" }], sizeChart: [{ size: "S", weight: "2-4 kg", length: "25 cm" }, { size: "M", weight: "4-8 kg", length: "30 cm" }, { size: "L", weight: "8-14 kg", length: "35 cm" }], images: ["https://images.pexels.com/photos/4597758/pexels-photo-4597758.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 799, price: 599, rating: 4.5, reviewCount: 142, stock: 50, tags: ["new"], variantLabel: "Size", variants: [{ name: "S", priceDelta: 0, stock: 15 }, { name: "M", priceDelta: 50, stock: 20 }, { name: "L", priceDelta: 100, stock: 15 }] }),
    P({ slug: "waterproof-raincoat-dog", name: "Waterproof Reflective Raincoat for Dogs", category: "apparel", species: "dog", shortDescription: "Keep your dog dry with reflective safety strips.", description: "A fully waterproof raincoat with reflective strips for visibility during monsoon walks, with adjustable velcro straps.", specs: [{ label: "Material", value: "PU Coated Polyester" }], sizeChart: [{ size: "S", weight: "2-5 kg", length: "26 cm" }, { size: "M", weight: "5-10 kg", length: "32 cm" }, { size: "L", weight: "10-18 kg", length: "40 cm" }], images: ["https://images.pexels.com/photos/9382432/pexels-photo-9382432.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 999, price: 799, rating: 4.4, reviewCount: 108, stock: 40, variantLabel: "Size", variants: [{ name: "S", priceDelta: 0, stock: 12 }, { name: "M", priceDelta: 60, stock: 16 }, { name: "L", priceDelta: 120, stock: 12 }] }),
    P({ slug: "cotton-bandana-set", name: "Cotton Bandana Set for Dogs & Cats", category: "apparel", species: "both", shortDescription: "Adorable everyday bandanas, pack of 3.", description: "Breathable cotton bandanas in three fun prints, perfect for daily walks or festive photoshoots.", specs: [{ label: "Pack", value: "3 bandanas" }], images: ["https://images.pexels.com/photos/33385818/pexels-photo-33385818.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 449, price: 349, rating: 4.3, reviewCount: 74, stock: 70, variants: [{ name: "Pack of 3", priceDelta: 0, stock: 70 }] }),
    P({ slug: "fleece-hoodie-small-dogs", name: "Fleece Hoodie for Small Dog Breeds", category: "apparel", species: "dog", breedSlugs: ["pomeranian", "shih-tzu", "pug"], shortDescription: "Warm hoodie designed for toy and small breeds.", description: "An extra-cozy fleece hoodie tailored for small breed body shapes, with a snug hood for cold-weather comfort.", specs: [{ label: "Material", value: "Fleece" }], sizeChart: [{ size: "XS", weight: "1-3 kg", length: "20 cm" }, { size: "S", weight: "3-5 kg", length: "25 cm" }], images: ["https://images.pexels.com/photos/4597758/pexels-photo-4597758.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 699, price: 549, rating: 4.6, reviewCount: 91, stock: 35, variantLabel: "Size", variants: [{ name: "XS", priceDelta: 0, stock: 18 }, { name: "S", priceDelta: 40, stock: 17 }] }),

    P({ slug: "adjustable-nylon-collar", name: "Adjustable Reflective Nylon Collar", category: "accessories", species: "both", shortDescription: "Durable, adjustable collar with reflective stitching.", description: "A sturdy nylon collar with reflective stitching for night visibility and a quick-release buckle for safety.", specs: [{ label: "Material", value: "Nylon" }], images: ["https://images.pexels.com/photos/38530572/pexels-photo-38530572.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 399, price: 299, rating: 4.4, reviewCount: 165, stock: 90, variantLabel: "Size", variants: [{ name: "Small", priceDelta: 0, stock: 30 }, { name: "Medium", priceDelta: 30, stock: 30 }, { name: "Large", priceDelta: 60, stock: 30 }] }),
    P({ slug: "leather-leash-4ft", name: "Genuine Leather Leash 4ft", category: "accessories", species: "dog", shortDescription: "Premium leather leash built to last for years.", description: "Hand-stitched genuine leather leash that gets softer and better looking with age, ideal for daily walks and training.", specs: [{ label: "Length", value: "4 ft" }], images: ["https://images.pexels.com/photos/32255850/pexels-photo-32255850.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 899, price: 699, rating: 4.7, reviewCount: 132, stock: 45, tags: ["bestseller"], variants: [{ name: "4 ft", priceDelta: 0, stock: 45 }] }),
    P({ slug: "orthopedic-pet-bed", name: "Orthopedic Memory Foam Pet Bed", category: "accessories", species: "both", breedSlugs: ["great-dane", "rottweiler", "german-shepherd"], shortDescription: "Joint-friendly memory foam bed for restful sleep.", description: "Supportive memory foam relieves pressure on joints, ideal for senior pets and large breeds needing extra comfort.", specs: [{ label: "Fill", value: "Memory Foam" }], images: ["https://images.pexels.com/photos/18414753/pexels-photo-18414753.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", "https://images.pexels.com/photos/103651/pexels-photo-103651.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 2499, price: 1999, rating: 4.8, reviewCount: 219, stock: 25, tags: ["bestseller"], variantLabel: "Size", variants: [{ name: "Medium", priceDelta: 0, stock: 12 }, { name: "Large", priceDelta: 700, stock: 8 }, { name: "XL", priceDelta: 1400, stock: 5 }] }),
    P({ slug: "travel-carrier-bag", name: "Ventilated Pet Travel Carrier Bag", category: "accessories", species: "both", shortDescription: "Airline-friendly carrier with mesh ventilation.", description: "A comfortable, well-ventilated carrier bag suitable for flights, vet visits and everyday travel with your pet.", specs: [{ label: "Airline Friendly", value: "Yes" }], images: ["https://images.pexels.com/photos/2361952/pexels-photo-2361952.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 1499, price: 1199, rating: 4.5, reviewCount: 84, stock: 30, variants: [{ name: "Standard", priceDelta: 0, stock: 30 }] }),
    P({ slug: "cat-scratching-post-tower", name: "3-Tier Cat Scratching Post Tower", category: "accessories", species: "cat", breedSlugs: ["maine-coon", "persian"], shortDescription: "Sisal-wrapped tower with cozy perches.", description: "A sturdy 3-tier tower with sisal-wrapped scratching posts and plush perches — perfect for large breeds like Maine Coons.", specs: [{ label: "Height", value: "90 cm" }], images: ["https://images.pexels.com/photos/38020362/pexels-photo-38020362.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 2999, price: 2399, rating: 4.6, reviewCount: 71, stock: 18, tags: ["new"], variants: [{ name: "Standard", priceDelta: 0, stock: 18 }] }),
    P({ slug: "stainless-steel-bowl-set", name: "Stainless Steel Anti-Skid Bowl Set", category: "accessories", species: "both", shortDescription: "Rust-proof bowls with non-slip base.", description: "A set of two rust-proof stainless steel bowls with a non-slip rubber base to prevent spills during mealtime.", specs: [{ label: "Set", value: "2 bowls" }], images: ["https://images.pexels.com/photos/13581209/pexels-photo-13581209.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 499, price: 399, rating: 4.4, reviewCount: 156, stock: 100, tags: ["deal"], variants: [{ name: "Set of 2", priceDelta: 0, stock: 100 }] }),
    P({ slug: "harness-vest-medium-dogs", name: "No-Pull Harness Vest for Medium Dogs", category: "accessories", species: "dog", shortDescription: "Ergonomic harness that reduces pulling and choking.", description: "A padded, breathable harness vest designed to distribute pressure evenly across the chest, reducing pulling during walks.", specs: [{ label: "Best For", value: "Medium Breeds" }], images: ["https://images.pexels.com/photos/33385818/pexels-photo-33385818.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"], mrp: 899, price: 699, rating: 4.5, reviewCount: 118, stock: 40, variantLabel: "Size", variants: [{ name: "Medium", priceDelta: 0, stock: 20 }, { name: "Large", priceDelta: 100, stock: 20 }] }),
  ];

  const insertedProducts = [];
  for (const p of productData) {
    const [row] = await db
      .insert(products)
      .values({
        slug: p.slug,
        name: p.name,
        brand: p.brand ?? "PetNest",
        categoryId: catId(p.category),
        species: p.species,
        breedSlugs: p.breedSlugs ?? [],
        shortDescription: p.shortDescription,
        description: p.description,
        specs: p.specs,
        sizeChart: p.sizeChart ?? [],
        images: p.images,
        mrp: p.mrp.toFixed(2),
        price: p.price.toFixed(2),
        rating: p.rating.toFixed(1),
        reviewCount: p.reviewCount,
        stock: p.stock,
        tags: p.tags ?? [],
        variantLabel: p.variantLabel ?? "Pack Size",
      })
      .returning();
    insertedProducts.push(row);
    if (p.variants.length) {
      await db.insert(productVariants).values(
        p.variants.map((v, idx) => ({
          productId: row.id,
          name: v.name,
          priceDelta: v.priceDelta.toFixed(2),
          stock: v.stock,
          sortOrder: idx,
        })),
      );
    }
  }

  // ---------------- Reviews ----------------
  const sampleReviewers = [
    "Ananya Sharma", "Rohan Mehta", "Priya Nair", "Karan Kapoor", "Sneha Iyer",
    "Vikram Singh", "Isha Verma", "Arjun Reddy", "Neha Gupta", "Aditya Rao",
  ];
  const reviewTemplates = [
    { title: "My pet loves it!", comment: "Bought this last month and my furry friend can't get enough of it. Great quality and fast delivery too." },
    { title: "Worth every rupee", comment: "Was skeptical at first but this exceeded expectations. Packaging was secure and product matches the description." },
    { title: "Good but could be better", comment: "Does the job well, though I wish the size options were more accurate. Will still repurchase." },
    { title: "Highly recommend", comment: "Excellent quality for the price. My vet also approved of the ingredients. Ordering again for sure!" },
    { title: "Fast shipping, happy pup", comment: "Arrived within 2 days of ordering. My dog was obsessed from the first use." },
  ];
  const featuredSlugs = [
    "royal-canin-labrador-adult-dry-food", "pedigree-adult-dog-food-chicken-rice", "grooming-kit-complete",
    "deshedding-brush-tool", "orthopedic-pet-bed", "puzzle-feeder-toy", "oatmeal-shampoo-dogs",
    "whiskas-adult-cat-food-ocean-fish", "leather-leash-4ft", "winter-sweater-dogs",
    "royal-canin-persian-adult", "cat-treats-tuna-flakes",
  ];
  for (const slug of featuredSlugs) {
    const product = insertedProducts.find((p) => p.slug === slug);
    if (!product) continue;
    const count = 3 + Math.floor(Math.random() * 3);
    const reviewRows = Array.from({ length: count }).map((_, i) => {
      const t = reviewTemplates[(i + slug.length) % reviewTemplates.length];
      return {
        productId: product.id,
        userName: sampleReviewers[(i + slug.length) % sampleReviewers.length],
        rating: 4 + (i % 2 === 0 ? 1 : 0),
        title: t.title,
        comment: t.comment,
        verified: i % 3 !== 0,
        images: [] as string[],
      };
    });
    await db.insert(reviews).values(reviewRows);
  }

  // ---------------- Coupons ----------------
  await db.insert(coupons).values([
    { code: "SAVE100", description: "Flat ₹100 off on orders above ₹1,299", discountType: "flat", discountValue: "100", minOrderValue: "1299", active: true },
    { code: "WELCOME10", description: "10% off for new pet parents (max ₹300)", discountType: "percent", discountValue: "10", minOrderValue: "499", active: true },
    { code: "PETLOVE20", description: "20% off on orders above ₹1,999", discountType: "percent", discountValue: "20", minOrderValue: "1999", active: true },
  ]);

  // ---------------- Blog ----------------
  await db.insert(blogPosts).values([
    {
      slug: "deshedding-guide-indian-summers",
      title: "The Complete Deshedding Guide for Indian Summers",
      excerpt: "Shedding season can be overwhelming — here's how to manage your dog's coat through India's hot months.",
      content: "Indian summers can trigger heavy shedding in double-coated breeds like Golden Retrievers and German Shepherds. Start by brushing 3-4 times a week with a quality deshedding tool, and always brush before bathing, never after. Keep your pet hydrated, add omega-3 supplements to their diet, and never shave a double coat — it protects against heat, not the other way around. Regular grooming sessions of 10-15 minutes work far better than one long session and are much less stressful for your pet.",
      coverImage: "https://images.pexels.com/photos/31534264/pexels-photo-31534264.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      category: "Grooming",
      author: "Dr. Kavya Menon",
      readMinutes: 5,
    },
    {
      slug: "puppy-first-30-days-checklist",
      title: "Bringing Home a Puppy: Your First 30 Days Checklist",
      excerpt: "From vaccination schedules to potty training — everything new pet parents need in the first month.",
      content: "The first 30 days set the tone for your puppy's entire life. Schedule your first vet visit within the first week, begin crate training immediately, and stick to a consistent feeding schedule with age-appropriate puppy food. Socialization is critical between 3-14 weeks — introduce your puppy to new people, sounds and gentle experiences. Keep chew toys handy for teething, and be patient with potty training accidents; consistency and positive reinforcement work far better than scolding.",
      coverImage: "https://images.pexels.com/photos/35983414/pexels-photo-35983414.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      category: "Puppy Care",
      author: "PetNest Team",
      readMinutes: 6,
    },
    {
      slug: "best-toys-for-indie-dogs",
      title: "5 Best Toys for Indian Street Dogs (Indies)",
      excerpt: "Indies are smart and food-driven — here are the toys that keep them mentally engaged.",
      content: "Indian Pariah Dogs, or Indies, are remarkably intelligent and thrive on mental stimulation. Puzzle feeders are a great start, slowing down fast eaters while working their brains. Durable rubber chew toys withstand their strong jaws, while snuffle mats tap into their incredible scenting ability inherited from generations of foraging. Rope toys double up as dental cleaners during tug games, and treat-dispensing balls keep them occupied for hours when you're busy.",
      coverImage: "https://images.pexels.com/photos/14971360/pexels-photo-14971360.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      category: "Toys",
      author: "PetNest Team",
      readMinutes: 4,
    },
    {
      slug: "cat-grooming-101",
      title: "Cat Grooming 101: Do Cats Really Need Baths?",
      excerpt: "Cats are famously clean, but there are times when a little extra grooming help goes a long way.",
      content: "While cats groom themselves diligently, certain breeds and situations call for extra help. Long-haired breeds like Persians and Maine Coons need daily brushing to prevent painful matting. Baths are rarely needed unless your cat gets into something sticky, has skin conditions, or is a hairless breed. Always use cat-specific shampoo, never human or dog shampoo, and use lukewarm water with a calm, quiet environment to reduce stress.",
      coverImage: "https://images.pexels.com/photos/28587792/pexels-photo-28587792.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      category: "Grooming",
      author: "Dr. Kavya Menon",
      readMinutes: 5,
    },
    {
      slug: "monsoon-care-tips-for-pets",
      title: "Monsoon Care Tips: Keeping Paws Dry and Infection-Free",
      excerpt: "Monsoon season brings fungal infections and wet paws — here's how to protect your pet.",
      content: "Monsoons in India bring humidity that can lead to fungal and bacterial infections, especially between paw pads and skin folds. Dry your pet thoroughly after every walk, paying special attention to ears and paws. Waterproof raincoats and boots help minimize exposure. Check paws daily for redness or unusual odor, and keep grooming sessions frequent to catch early signs of skin issues before they worsen.",
      coverImage: "https://images.pexels.com/photos/9291130/pexels-photo-9291130.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      category: "Health",
      author: "Dr. Kavya Menon",
      readMinutes: 4,
    },
    {
      slug: "choosing-right-food-by-breed-size",
      title: "How to Choose the Right Food Based on Breed Size",
      excerpt: "A Pomeranian and a Great Dane have very different nutritional needs — here's why size matters.",
      content: "Small breeds like Pomeranians have faster metabolisms and need calorie-dense food in smaller kibble sizes, while giant breeds like Great Danes need controlled calcium and phosphorus levels to support slower, healthier bone growth. Always check the life-stage and breed-size labeling on food packaging, transition foods gradually over 7-10 days, and consult your vet before switching diets for pets with existing health conditions.",
      coverImage: "https://images.pexels.com/photos/17407385/pexels-photo-17407385.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      category: "Nutrition",
      author: "PetNest Team",
      readMinutes: 5,
    },
  ]);

  console.log(`Seeded ${insertedCategories.length} categories, ${breedData.length} breeds, ${insertedProducts.length} products.`);
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
