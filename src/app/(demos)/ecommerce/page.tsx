"use client";

import { useState } from "react";
import {
  StarIcon,
  ShoppingCartIcon,
  HeartIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { PageHeader } from "@/components/patterns/page-header";
import { FilterTabs } from "@/components/patterns/filter-tabs";
import { SearchInput } from "@/components/patterns/search-input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const categories = [
  { key: "all", label: "All", count: 24 },
  { key: "electronics", label: "Electronics", count: 8 },
  { key: "clothing", label: "Clothing", count: 6 },
  { key: "home", label: "Home & Living", count: 5 },
  { key: "sports", label: "Sports", count: 5 },
];

const products = [
  { name: "Wireless Headphones Pro", price: 129.99, oldPrice: 179.99, rating: 4.8, reviews: 342, image: null, badge: "Sale", category: "electronics" },
  { name: "Smart Watch Ultra", price: 299.99, oldPrice: null, rating: 4.6, reviews: 189, image: null, badge: "New", category: "electronics" },
  { name: "Merino Wool Sweater", price: 89.99, oldPrice: null, rating: 4.9, reviews: 127, image: null, badge: null, category: "clothing" },
  { name: "Ceramic Plant Pot Set", price: 45.99, oldPrice: 59.99, rating: 4.7, reviews: 85, image: null, badge: "Sale", category: "home" },
  { name: "Running Shoes X1", price: 159.99, oldPrice: null, rating: 4.5, reviews: 203, image: null, badge: null, category: "sports" },
  { name: "Bluetooth Speaker Mini", price: 49.99, oldPrice: 69.99, rating: 4.4, reviews: 451, image: null, badge: "Sale", category: "electronics" },
  { name: "Linen Throw Blanket", price: 79.99, oldPrice: null, rating: 4.8, reviews: 67, image: null, badge: null, category: "home" },
  { name: "Yoga Mat Premium", price: 34.99, oldPrice: null, rating: 4.7, reviews: 312, image: null, badge: "Best Seller", category: "sports" },
];

const cartItems = [
  { name: "Wireless Headphones Pro", qty: 1, price: 129.99 },
  { name: "Yoga Mat Premium", qty: 2, price: 34.99 },
];

export default function EcommercePage() {
  const [category, setCategory] = useState("all");

  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="app-page flex flex-col gap-6">
      <PageHeader
        title="Shop"
        subtitle="Discover our curated collection"
        actions={
          <Button variant="outline" size="sm">
            <ShoppingCartIcon className="size-4" />
            Cart ({cartItems.length})
          </Button>
        }
      />

      <div className="flex flex-col gap-4 lg:flex-row">
        {/* Main */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <SearchInput placeholder="Search products..." className="w-full sm:w-64" />
            <FilterTabs
              tabs={categories}
              active={category}
              onSelect={setCategory}
            />
            <Button variant="outline" size="icon-sm" className="ml-auto">
              <SlidersHorizontalIcon className="size-4" />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product, i) => (
              <Card key={i} size="sm" className="group/product overflow-hidden">
                {/* Image placeholder */}
                <div className="relative mx-3 mt-1 flex h-40 items-center justify-center rounded-lg bg-muted/60">
                  <span className="type-caption text-muted-foreground">
                    {product.name.charAt(0)}
                  </span>
                  {product.badge && (
                    <Badge
                      variant={product.badge === "Sale" ? "danger" : product.badge === "New" ? "info" : "success"}
                      className="absolute left-2 top-2"
                    >
                      {product.badge}
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="absolute right-2 top-2 opacity-0 transition-opacity group-hover/product:opacity-100"
                  >
                    <HeartIcon className="size-4" />
                  </Button>
                </div>
                <CardContent className="flex flex-col gap-1.5">
                  <h3 className="type-card-title text-foreground">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <StarIcon className="size-3.5 fill-[var(--status-warning)] text-[var(--status-warning)]" />
                    <span className="type-caption text-foreground">
                      {product.rating}
                    </span>
                    <span className="type-caption text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="type-card-title text-foreground">
                      ${product.price}
                    </span>
                    {product.oldPrice && (
                      <span className="type-caption text-muted-foreground line-through">
                        ${product.oldPrice}
                      </span>
                    )}
                  </div>
                  <Button variant="outline" size="sm" className="mt-1 w-full">
                    <ShoppingCartIcon className="size-3.5" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Cart sidebar */}
        <aside className="w-full shrink-0 lg:w-72">
          <Card>
            <CardContent className="flex flex-col gap-3">
              <h3 className="type-section-title text-foreground">
                Cart Summary
              </h3>
              <Separator />
              {cartItems.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="type-label text-foreground">{item.name}</p>
                    <p className="type-caption text-muted-foreground">
                      Qty: {item.qty}
                    </p>
                  </div>
                  <span className="type-label text-foreground">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
              <Separator />
              <div className="flex items-center justify-between">
                <span className="type-card-title text-foreground">Total</span>
                <span className="type-metric text-foreground">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <Button className="w-full">Checkout</Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
