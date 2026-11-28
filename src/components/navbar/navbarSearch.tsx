"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";

type NavbarSearchProps = {
  className?: string;
};

export function NavbarSearch({ className = "" }: NavbarSearchProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/products?keyword=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex h-11 w-full items-center rounded-full border border-slate-200 bg-slate-50 pl-4 pr-1.5 focus-within:border-emerald-600 ${className}`}
    >
      <Input
        type="search"
        name="q"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search products, brands and more"
        placeholder="Search for products, brands and more..."
        className="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-700 shadow-none outline-none placeholder:text-slate-400 focus-visible:border-0 focus-visible:ring-0"
      />

      <Button
        type="submit"
        size="icon"
        aria-label="Search"
        className="size-8 cursor-pointer rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
      >
        <Search className="size-4" />
      </Button>
    </form>
  );
}
