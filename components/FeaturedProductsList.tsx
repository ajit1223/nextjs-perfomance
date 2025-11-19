import { features } from "process";
import ProductCard from "./ProductCard";

async function getFeaturedProducts(): Promise<Product[]> {
  const featuredProducts = [
    {
      id: "1",
      name: "Classic T-Shirt",
      price: "$25.00",
      imageUrl: "https://placehold.co/300x200.png",
    },
    {
      id: "2",
      name: "Leather Wallet",
      price: "$50.00",
      imageUrl: "https://placehold.co/300x200.png",
    },
    {
      id: "3",
      name: "Canvas Backpack",
      price: "$75.00",
      imageUrl: "https://placehold.co/300x200.png",
    },
     {
      id: "4",
      name: "Portronics mics",
      price: "$75.00",
      imageUrl: "https://placehold.co/300x200.png",
    },
  ];
  await new Promise((resolve) => setTimeout(resolve, 1000));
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
