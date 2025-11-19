import ProductCard from "@/components/ProductCard";
import Image from "next/image";
import { Suspense } from "react";
import FeaturedProductsList from "@/components/FeaturedProductsList";
import ProductListSkeleton from "@/components/ProductListSkeleton";
// import { featuredProducts } from "@/utils/ProductData";
const heroImg = "https://placehold.co/600x400.png";

// 2. Create a mock data-fetching function
// In a real app, this would fetch from an API or DB
// now i'm fetching this data from FeaturedProductsList
// async function getFeaturedProducts(): Promise<Product[]> {
//   const featuredProducts = [
//     {
//       id: "1",
//       name: "Classic T-Shirt",
//       price: "$25.00",
//       imageUrl: "https://placehold.co/300x200",
//     },
//     {
//       id: "2",
//       name: "Leather Wallet",
//       price: "$50.00",
//       imageUrl: "https://placehold.co/300x200",
//     },
//     {
//       id: "3",
//       name: "Canvas Backpack",
//       price: "$75.00",
//       imageUrl: "https://placehold.co/300x200",
//     },
//   ];
//   await new Promise((resolve) => setTimeout(resolve, 1000));
//   return featuredProducts;
// }

export default async function Home() {
  // const featuredProducts = await getFeaturedProducts();
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start"> */}
      {/* the main code starts from here */}
      <main className="flex min-h-screen flex-col items-center p-24">
        {/* Hero section */}
        <div className="mb-24">
          <h1 className="text-4xl font-caveat font-bold mb-12 ">
            Welcome to Our Performance Store
          </h1>
          <h2 className="font-caveat text-3xl">
            this is heading2 for font family testing
          </h2>

          {/* 2. Use the Image component */}
          <Image
            src={heroImg} // A placeholder image URL
            alt="Placeholder image of a product"
            width={600} // We must provide width and height
            height={400}
            priority // 3. Add the 'priority' prop
          />
        </div>

        {/* 3. Featured Products Section */}
        <section className="w-full max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-8">
            Featured Products
          </h2>

          {/* 3. Wrap the async component in Suspense */}
          <Suspense fallback={<ProductListSkeleton />}>
            <FeaturedProductsList />
          </Suspense>

          {/* 4. Map over the data and render a card for each product
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div> */}
        </section>
      </main>
      {/* </main> */}
    </div>
  );
}
