"use client";

import { useMemo, useState } from "react";
import { Typography } from "@/components/atoms/Typography";
import { SearchBar } from "@/components/molecules/SearchBar";
import type { Product } from "../../data/products";
import { ProductGrid } from "../ProductGrid";
import styles from "./DashboardCatalog.module.css";

export type DashboardCatalogProps = {
  products: Product[];
};

export function DashboardCatalog({ products }: DashboardCatalogProps) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      products.filter((product) =>
        `${product.name} ${product.category} ${product.id}`.toLowerCase().includes(query.toLowerCase().trim()),
      ),
    [products, query],
  );

  return (
    <section id="products">
      <div className={styles.sectionHeader}>
        <div>
          <Typography as="h2">Products</Typography>
          <Typography tone="muted">Manage and explore your catalog.</Typography>
        </div>
        <SearchBar value={query} onChange={setQuery} />
      </div>
      <ProductGrid products={filtered} />
      <p className={styles.resultsCount}>
        Showing {filtered.length} of {products.length} products
      </p>
    </section>
  );
}

