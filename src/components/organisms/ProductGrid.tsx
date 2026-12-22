import { Badge } from "@/components/atoms/Badge";
import { Typography } from "@/components/atoms/Typography";
import type { Product } from "@/data/products";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) return <div className="empty-state">No products match your search.</div>;
  return <div className="product-grid">{products.map((product) => <article className="product-card" key={product.id}><div className={`product-art product-art--${product.accent}`}><span>{product.name.charAt(0)}</span></div><div className="product-card-body"><div className="product-card-top"><span>{product.category}</span><Badge tone={product.stock === 0 ? "warning" : "success"}>{product.stock === 0 ? "Out of stock" : "In stock"}</Badge></div><Typography as="h3">{product.name}</Typography><div className="product-card-bottom"><strong>${product.price.toFixed(2)}</strong><small>{product.id}</small></div></div></article>)}</div>;
}
