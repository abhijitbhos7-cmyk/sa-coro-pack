import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { featuredCategoriesData, specialProductsData } from "@/data/homeData";

export default function ProductCategories() {
  return (
    <section className="overflow-x-clip bg-white py-12 sm:py-16 lg:py-20">
      <div className="w-full site-px">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <ScrollReveal direction="left" distance={56}>
            <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
              Our Products
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
              Complete Corrugated &amp; Industrial Packaging Range
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="right" distance={44} delay={0.1}>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-red transition hover:text-brand-red-dark"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-7 xl:gap-8">
          {featuredCategoriesData.map((cat, idx) => {
            const direction = idx === 0 ? "left" : idx === 2 ? "right" : "up";
            const delay = idx === 1 ? 0.14 : 0.05;
            const isThirdTabletSpan =
              featuredCategoriesData.length === 3 && idx === 2;

            return (
              <ScrollReveal
                key={cat.title}
                direction={direction}
                distance={56}
                delay={delay}
                className={`flex ${
                  isThirdTabletSpan ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="group flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/30 hover:shadow-[0_18px_42px_rgba(139,0,0,0.12)]">
                  <div
                    className={`relative w-full overflow-hidden bg-neutral-100 ${
                      isThirdTabletSpan
                        ? "aspect-[16/10] sm:aspect-[21/9] lg:aspect-[16/10]"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    <svg
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[1px] left-0 z-10 h-9 w-full sm:h-11"
                    >
                      <polygon
                        points="0,16.5 100,0 100,3.5 0,20"
                        fill="currentColor"
                        className="text-brand-red transition-colors duration-300 group-hover:text-brand-red-dark"
                      />
                      <polygon
                        points="0,19.6 100,3.1 100,21 0,21"
                        fill="#ffffff"
                      />
                    </svg>
                  </div>

                  <div className="flex flex-1 flex-col px-5 pt-4 pb-6 sm:px-6 sm:pb-7 lg:px-7">
                    <h3 className="text-lg font-extrabold text-brand-charcoal transition-colors duration-300 group-hover:text-brand-red sm:text-xl">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-600">
                      {cat.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-neutral-100 pt-4">
                      {cat.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-xs font-medium text-neutral-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-red" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/products?category=${encodeURIComponent(cat.slug)}`}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red transition hover:text-brand-red-dark"
                    >
                      Explore {cat.title}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
          {specialProductsData.map((item, idx) => (
            <ScrollReveal
              key={item.title}
              direction={idx % 2 === 0 ? "left" : "right"}
              distance={52}
              delay={idx * 0.1}
              className="flex"
            >
              <Link
                href={item.href}
                className="group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-xl border border-neutral-200/80 bg-brand-gray py-5 pr-4 pl-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:bg-white hover:shadow-md sm:py-6 sm:pr-6 sm:pl-8 lg:py-7 lg:pr-7 lg:pl-9"
              >
                <span
                  aria-hidden="true"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 55% 100%, 0 100%)",
                  }}
                  className="absolute inset-y-0 left-0 w-3 bg-brand-red transition-all duration-300 group-hover:w-4"
                />

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-brand-charcoal transition-colors group-hover:text-brand-red sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-red shadow-xs transition-all duration-300 group-hover:bg-brand-red group-hover:text-white sm:h-10 sm:w-10">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}