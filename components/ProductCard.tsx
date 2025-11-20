import React from "react";
import Image from "next/image";

type Product = {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  description: string;
};

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="border rounded-lg p-4 shadow-lg">
      <Image
        src={product.imageUrl}
        alt={product.name}
        width={300}
        height={200}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
      <p className="text-lg text-gray-700">{product.price}</p>
      <p className="text-lg text-amber-50">{product.description}</p>
    </div>
  );
};

export default ProductCard;
