import { notFound } from "next/navigation";
import { productsData } from "@/data/productsData";
import ProductDetailClient from "@/components/products/ProductDetailClient";

export async function generateStaticParams() {
  return productsData.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.shortDesc,
    openGraph: {
      title: `${product.name} | SA Coro Pack`,
      description: product.shortDesc,
      images: product.image ? [{ url: product.image, alt: product.name }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = productsData.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const sameCategory = productsData.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const otherCategory = productsData.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  const relatedProducts = [...sameCategory, ...otherCategory].slice(0, 4);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}