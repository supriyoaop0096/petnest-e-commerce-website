import { getAllBreeds } from "@/lib/queries";
import BreedCard from "@/components/BreedCard";
import RevealSection from "@/components/RevealSection";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shop by Breed — PetNest",
  description: "Curated pet essentials for popular dog and cat breeds across India.",
};

export default async function BreedsPage() {
  const breeds = await getAllBreeds();
  const dogs = breeds.filter((b) => b.species === "dog");
  const cats = breeds.filter((b) => b.species === "cat");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-serif-display text-4xl text-forest">Shop by Breed</h1>
        <p className="mt-3 text-charcoal/60">
          Every breed has unique needs. Explore curated essentials tailored to your pet&apos;s size, coat and
          temperament.
        </p>
      </div>

      <RevealSection>
        <h2 className="font-serif-display text-2xl text-forest mb-5">🐕 Dog Breeds</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {dogs.map((breed) => (
            <BreedCard key={breed.id} breed={breed} />
          ))}
        </div>
      </RevealSection>

      <RevealSection className="mt-14">
        <h2 className="font-serif-display text-2xl text-forest mb-5">🐈 Cat Breeds</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {cats.map((breed) => (
            <BreedCard key={breed.id} breed={breed} />
          ))}
        </div>
      </RevealSection>
    </div>
  );
}
