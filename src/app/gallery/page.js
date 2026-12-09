"use client";

import { useState } from "react";
import { galleryData, galleryCategories } from "@/data/galleryData";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-neutral-200 bg-brand-charcoal py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-red-400 uppercase">
            Showcase
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Gallery</h1>
          <p className="mt-3 max-w-2xl text-base text-neutral-300">
            Explore our packaging craft: corrugated boxes, industrial tapes, custom prints,
            and logistics packaging in action.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="border-b border-neutral-200 bg-brand-gray py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 sm:px-6 lg:px-8">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                activeCategory === cat
                  ? "bg-brand-red text-white"
                  : "border border-neutral-300 bg-white text-neutral-700 hover:border-brand-red hover:text-brand-red"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-lg border border-neutral-200 bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <span className="text-xs font-semibold text-brand-red">
                  {item.category}
                </span>
                <h2 className="mt-0.5 text-base font-bold text-brand-charcoal">
                  {item.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}