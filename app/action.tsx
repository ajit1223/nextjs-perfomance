"use server";

import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
// import { products } from "@/utils/ProductData";
import { saveProduct } from "./lib/db";

export async function addProducts(formData: FormData) {
  // Extracting data from the form
  const id = crypto.randomUUID() as string;
  const name = formData.get("name") as string;
  const price = formData.get("price") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const description = formData.get("description") as string;

  const newProduct = { id, name, price, imageUrl, description };

//   products.push(newProduct);
  await saveProduct(newProduct);

  // here we could save the DB
  console.log("creating price", name, price, imageUrl, description);

  //   Trigger on-Demand revalidation
  revalidateTag("products", "max");
  console.log(revalidateTag);

  // 4. Redirect back to homepage
  redirect("/");
}
