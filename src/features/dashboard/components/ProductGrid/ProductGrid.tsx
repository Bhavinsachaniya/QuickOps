import { Badge } from "@/components/atoms/Badge";
import { Typography } from "@/components/atoms/Typography";
import type { Product } from "../../data/products";
import styles from "./ProductGrid.module.css";

export type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return <div className={styles.emptyState}>No products match your search.</div>;
  }

  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <article className={styles.productCard} key={product.id}>
          <div className={`${styles.productArt} ${styles[product.accent]}`}>
            <span>{product.name.charAt(0)}</span>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.cardTop}>
              <span>{product.category}</span>
              <Badge tone={product.stock === 0 ? "warning" : "success"}>
                {product.stock === 0 ? "Out of stock" : "In stock"}
              </Badge>
            </div>
            <Typography as="h3">{product.name}</Typography>
            <div className={styles.cardBottom}>
              <strong>${product.price.toFixed(2)}</strong>
              <small>{product.id}</small>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

