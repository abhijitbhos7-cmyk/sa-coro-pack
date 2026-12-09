import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { productsData } from "@/data/productsData";
import QuoteForm from "@/components/forms/QuoteForm";

export async function generateStaticParams() {
  return productsData.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found | SA Coro Pack" };
  return {
    title: `${product.name} | SA Coro Pack`,
    description: product.shortDesc,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-brand-red">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-brand-red">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-brand-charcoal">{product.name}</span>
        </nav>

        {/* Product Overview */}
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-full max-h-[460px] w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-block rounded bg-red-50 px-3 py-1 text-xs font-bold text-brand-red uppercase">
              {product.category}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-brand-charcoal sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              {product.shortDesc}
            </p>

            {/* Key Features */}
            <div className="mt-6">
              <h2 className="text-sm font-bold tracking-wider text-brand-charcoal uppercase">
                Key Features
              </h2>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-neutral-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Table */}
            <div className="mt-8 overflow-hidden rounded-lg border border-neutral-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-neutral-200">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <tr key={key}>
                      <th className="w-1/3 bg-brand-gray px-4 py-3 font-semibold text-brand-charcoal">
                        {key}
                      </th>
                      <td className="px-4 py-3 text-neutral-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Direct Inquiry Form */}
        <div className="mt-16 rounded-lg border border-neutral-200 bg-brand-gray p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-brand-charcoal">
            Request a Quote for {product.name}
          </h2>
          <p className="mt-1 mb-6 text-sm text-neutral-600">
            Tell us your required size, ply/thickness, and order quantity for a fast quote.
          </p>
          <QuoteForm defaultProduct={product.name} />
        </div>
      </div>
    </div>
  );
}