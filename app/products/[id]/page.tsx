import { timeStamp } from "console";

// 1. Tell Next.js which pages to build at compile time (SSG)
export async function generateStaticParams() {
  // In a real app, this would query your DB for ALL product IDs
  const products = [{ id: "1" }, { id: "2" }, { id: "3" }];

  return products.map((product) => ({
    id: product.id,
  }));
}

// 2. Data fetching function with ISR (simulated)
async function getProduct(id: string) {
  // 🚨 KEY ISR STEP:
  // In a real app, we'd use fetch:

  // This tells Next.js: "Cache this data for 120 seconds."
  // const res = await fetch(`.../products/${id} `, { next: { revalidate: 120 } });

  // Simulating the data we'd get back, including a timestamp
  return {
    id,
    name: `Product${id}`,
    price: Math.floor(Math.random() * 100) + 20, //random price
    timeStamp: new Date().toLocaleTimeString(),
  };
}

// 3. The Page Component
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
      <p className="text-2xl text-green-600">${product.price}</p>
      <p className="mt-8 text-sm text-gray-500">
        (Data last fetched/validated: {product.timeStamp})
      </p>
      <p className="mt-2 text-xs text-gray-400">
        (Price will update after 120 seconds for the next visitor)
      </p>
    </main>
  );
}
