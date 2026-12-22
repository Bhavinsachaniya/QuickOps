import type { Metadata } from "next";
import { Badge } from "@/components/atoms/Badge";
import { Typography } from "@/components/atoms/Typography";
import { DashboardCatalog } from "@/features/dashboard/components/DashboardCatalog";
import { products } from "@/features/dashboard/data/products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Dashboard — QuickOps",
  description: "Overview and product catalog for QuickOps workspace.",
};

export default function DashboardPage() {
  const inStock = products.filter((product) => product.stock > 0).length;
  const totalUnits = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <>
      <div className={styles.pageHeading}>
        <div>
          <Badge>OVERVIEW</Badge>
          <Typography as="h1">
            Good morning, Alex <span className={styles.wave}>✳</span>
          </Typography>
          <Typography tone="muted">Here is what is happening in your store today.</Typography>
        </div>
        <div className={styles.dateChip}>Your workspace</div>
      </div>

      <section className={styles.stats} aria-label="Store summary">
        <div className={styles.statCard}>
          <span>Total products</span>
          <strong>{products.length}</strong>
          <small>Across your catalog</small>
        </div>
        <div className={styles.statCard}>
          <span>Available now</span>
          <strong>{inStock}</strong>
          <small>Ready to ship</small>
        </div>
        <div className={styles.statCard}>
          <span>Inventory units</span>
          <strong>{totalUnits}</strong>
          <small>All products combined</small>
        </div>
      </section>

      <DashboardCatalog products={products} />
    </>
  );
}

