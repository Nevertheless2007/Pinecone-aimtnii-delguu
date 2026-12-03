import Link from "next/link";
import { FILTERS, PETS } from "./component/pets";

export default async function Home({ searchParams }) {
  const { type } = await searchParams;

  const filteredPets = type ? PETS.filter((pet) => pet.type === type) : PETS;

  return (
    <main className="min-h-screen bg-[#fdfbf3] px-6 py-12 text-zinc-800">
      <div className="mx-auto max-w-3xl">
        <h1 className="flex items-center gap-3 text-3xl font-extrabold text-zinc-900 sm:text-4xl">
          <span>🐾 Амьтдын дэлгүүр</span>
        </h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            return (
              <Link
                href={filter.type ? `/?type=${filter.type}` : "/"}
                key={filter.label}
                className={`rounded-xl px-4 py-2 text-sm font-medium bg-white hover:bg-black hover:text-white`}
              >
                {filter.label}
              </Link>
            );
          })}
        </div>

        <p className="mt-7 text-sm font-medium text-zinc-500">
          {filteredPets.length} амьтан
        </p>

        <div className="mt-2 grid grid-cols-3 gap-4">
          {filteredPets.map((pet) => (
            <div
              className="rounded-2xl bg-white p-6 text-center shadow"
              key={pet.name}
            >
              <p className="text-5xl">{pet.emoji}</p>
              <p className="mt-2 font-semibold">{pet.name}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
