"use client"

import { useState, useEffect } from "react"

/* ================= TYPES ================= */

type Product = {
  id: number
  name: string
  price: number
  description: string
}

/* ================= DATA ================= */

const productsData: Product[] = [
  {
    id: 1,
    name: "Burger",
    price: 8,
    description: "Juicy beef burger"
  },
  {
    id: 2,
    name: "Pizza",
    price: 12,
    description: "Cheesy pizza with toppings"
  },
  {
    id: 3,
    name: "Fries",
    price: 5,
    description: "Crispy potato fries"
  }
]

/* ================= HOOK ================= */

function useProducts() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    // simulate fetching data
    setProducts(productsData)
  }, [])

  return products
}

/* ================= PAGE ================= */

export default function ProductsPage() {
  const products = useProducts()

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow-sm"
          >
            <h2 className="text-xl font-semibold">
              {product.name}
            </h2>

            <p className="text-gray-500">
              {product.description}
            </p>

            <p className="font-bold mt-2">
              ${product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}