import ProductCard from "./ProductCard";
// import { products } from "@/utils/ProductData";
import { Product } from "@/utils/ProductData";
import { getProducts } from "@/app/lib/db";

async function getFeaturedProducts(): Promise<Product[]> {
  const featuredProducts = await getProducts();
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return featuredProducts;
}

export default async function FeaturedProductsList() {
  const featuredProducts = await getFeaturedProducts();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {featuredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
