import fs from "fs/promises";
import path from "path";

// 1. Define the path to our JSON file
const dbPath = path.join(process.cwd(), "products.json");

export async function getProducts() {
  //  read the data from file using 'fs.readFile'?
  const data = await fs.readFile(dbPath, "utf-8");
  return JSON.parse(data);
}

export async function saveProduct(newProduct: any) {
  // 1. Get current products
  const products = await getProducts();

  // 2. Add new one
  products.push(newProduct);

  // 3. Write back to file
  await fs.writeFile(dbPath, JSON.stringify(products, null, 2));
}
