"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/atoms/Badge";
import { Typography } from "@/components/atoms/Typography";
import { SearchBar } from "@/components/molecules/SearchBar";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import { DashboardLayout } from "@/components/templates/DashboardLayout";
import { products } from "@/data/products";

export function DashboardPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => `${product.name} ${product.category} ${product.id}`.toLowerCase().includes(query.toLowerCase().trim())), [query]);
  const inStock = products.filter((product) => product.stock > 0).length;

  return <DashboardLayout><div className="page-heading"><div><Badge>OVERVIEW</Badge><Typography as="h1">Good morning, Alex <span className="wave">✳</span></Typography><Typography tone="muted">Here is what is happening in your store today.</Typography></div><div className="date-chip">Your workspace</div></div><section className="stats" aria-label="Store summary"><div className="stat-card"><span>Total products</span><strong>{products.length}</strong><small>Across your catalog</small></div><div className="stat-card"><span>Available now</span><strong>{inStock}</strong><small>Ready to ship</small></div><div className="stat-card"><span>Inventory units</span><strong>{products.reduce((sum, product) => sum + product.stock, 0)}</strong><small>All products combined</small></div></section><section id="products" className="products-section"><div className="section-header"><div><Typography as="h2">Products</Typography><Typography tone="muted">Manage and explore your catalog.</Typography></div><SearchBar value={query} onChange={setQuery} /></div><ProductGrid products={filtered} /><p className="results-count">Showing {filtered.length} of {products.length} products</p></section></DashboardLayout>;
}
