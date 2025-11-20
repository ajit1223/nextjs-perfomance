import { addProducts } from "../action";

export default function AdminPage() {
  return (
    <div className="p-24">
      <h1 className="text-3xl font-bold mb-8">Add New Product</h1>

      <form action={addProducts} className="flex flex-col gap-4 max-w-md">
        {/* 1. Product Name */}
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="border p-2 rounded"
        />
        {/* 2. Product Image */}
        <input
          type="text"
          name="imageUrl"
          placeholder="Image URL (e.g. https://placehold.co/300x200.png)"
          className="border p-2 rounded"
        />

        {/* 3. Product Price */}
        <input
          type="number"
          step="any"
          name="price"
          placeholder="Product Price"
          className="border p-2 rounded"
        />

        {/* 4. Product description */}
        <textarea
          name="description"
          placeholder="Description"
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:cursor-pointer hover:bg-blue-400"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
