"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useHomeCart } from "@/components/HomeCartContext";
import { COLLECTIONS } from "@/lib/collections";

export function Navbar() {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [language, setLanguage] = React.useState<"EN" | "VI">("EN");
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const {
    items,
    totalCount,
    subtotal,
    cartOpen,
    setCartOpen,
    removeItem,
    updateQuantity,
    bumpKey,
  } = useHomeCart();

  React.useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const searchResults = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return COLLECTIONS.flatMap((collection) =>
      collection.looks
        .filter((look) => look.name.toLowerCase().includes(query))
        .map((look) => ({ ...look, collection }))
    ).slice(0, 8);
  }, [searchQuery]);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const first = searchResults[0];
    if (!first) return;
    router.push(`/collection/${first.collection.slug}`);
    closeSearch();
  };

  return (
    <header
      className={`top-0 z-50 transition-transform duration-300 ease-out text-[#0a0a0a] fixed inset-x-0 home-header ${
        searchOpen ? "is-open" : ""
      }`}
    >
      <div className="w-full px-[var(--gutter)]">
        <div className="flex items-center h-[var(--header-h)] justify-between">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Home"
            className="flex items-center space-x-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5f5f5]"
          >
            <span className="relative flex items-center">
              <Image
                src="/sabelogo.svg"
                alt="Logo"
                width={40}
                height={40}
                priority
                className="h-9 w-auto object-contain "
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8 ml-12"
          >
            <Link
              href="/"
              className="nav-link text-sm transition-colors duration-300 text-black/80 hover:text-black"
            >
              Home
            </Link>

            <span className="nav-cats">
              <span className="nav-cat nav-cat--group">
                <Link
                  href="/collection"
                  className="nav-link text-sm transition-colors duration-300 text-black/80 hover:text-black"
                >
                  Collection
                </Link>
                <div className="nav-cat__panel">
                  <div className="nav-cat__inner">
                    {COLLECTIONS.map((collection, idx) => (
                      <Link
                        key={collection.slug}
                        href={`/collection/${collection.slug}`}
                        className="nav-cat__row hover:text-black/70"
                        style={{ "--i": idx } as React.CSSProperties}
                      >
                        <em>{collection.index}</em>
                        <span>{collection.name}</span>
                      </Link>
                    ))}
                    <Link
                      href="/collection"
                      className="nav-cat__row nav-cat__row--all"
                      style={
                        { "--i": COLLECTIONS.length } as React.CSSProperties
                      }
                    >
                      View All Collection
                    </Link>
                  </div>
                </div>
              </span>
            </span>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2 ml-auto">
            {/* Search Toggle */}
            {/* <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
              className="w-11 h-11 rounded-full text-black/80 hover:bg-black/10 hover:text-black"
            >
              <Search className="size-[18px]" strokeWidth={1.6} />
            </Button> */}

            {/* Account Dropdown (Desktop) */}
            {/* <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Account"
                    className="hidden lg:inline-flex w-11 h-11 rounded-full text-black/80 hover:bg-black/10 hover:text-black"
                  />
                }
              >
                <User className="size-[18px]" strokeWidth={1.6} />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-44 rounded-none border border-black/20 bg-white p-1 text-black shadow-none"
              >
                <DropdownMenuItem className="rounded-none px-3 py-2 text-sm text-black/80 focus:bg-black/10 focus:text-black cursor-pointer">
                  Sign in
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-none px-3 py-2 text-sm text-black/80 focus:bg-black/10 focus:text-black cursor-pointer">
                  Create account
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-black/15" />
                <DropdownMenuItem className="rounded-none px-3 py-2 text-sm text-black/80 focus:bg-black/10 focus:text-black cursor-pointer">
                  Order tracking
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}

            {/* Cart Sheet */}
            {/* <Sheet open={cartOpen} onOpenChange={setCartOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Cart"
                    className="relative w-11 h-11 rounded-full text-black/80 hover:bg-black/10 hover:text-black"
                  />
                }
              >
                <ShoppingBag className="size-[18px]" strokeWidth={1.6} />
                {totalCount > 0 && (
                  <span
                    key={bumpKey}
                    className="animate-cart-bump absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center bg-[#0a0a0a] px-1 text-[10px] font-semibold text-white tabular-nums"
                  >
                    {totalCount}
                  </span>
                )}
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-md rounded-none border-l border-black/20 bg-white p-0 text-black"
              >
                <SheetHeader className="border-b border-black/15 px-6 py-5">
                  <SheetTitle className="text-sm font-medium uppercase tracking-wider text-black">
                    Cart ({totalCount})
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-1 flex-col overflow-y-auto px-6 py-4">
                  {items.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center py-16">
                      <ShoppingBag
                        className="size-8 text-black/30"
                        strokeWidth={1.2}
                      />
                      <p className="text-sm text-black/60">
                        Your bag is currently empty.
                      </p>
                      <Button
                        type="button"
                        onClick={() => setCartOpen(false)}
                        className="rounded-full bg-[#0a0a0a] px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/80"
                      >
                        Continue shopping
                      </Button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-black/15">
                      {items.map((item) => (
                        <li key={item.id} className="flex gap-4 py-4">
                          <div className="relative h-24 w-18 shrink-0 overflow-hidden bg-[#f5f5f5]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="72px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-black">
                                  {item.name}
                                </p>
                                <p className="mt-1 text-xs text-black/65 tabular-nums">
                                  {item.priceLabel}
                                </p>
                              </div>
                              <button
                                type="button"
                                aria-label={`Remove ${item.name}`}
                                onClick={() => removeItem(item.id)}
                                className="p-1 text-black/50 hover:text-black transition-colors"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-black/25 text-black hover:bg-black/10"
                              >
                                <Minus className="size-3" />
                              </button>
                              <span className="w-6 text-center text-xs tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => updateQuantity(item.id, 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-black/25 text-black hover:bg-black/10"
                              >
                                <Plus className="size-3" />
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="border-t border-black/15 p-6 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-black/70">Subtotal</span>
                      <span className="font-semibold tabular-nums">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    <Button
                      type="button"
                      className="w-full h-12 rounded-full bg-[#0a0a0a] text-sm font-semibold text-white hover:bg-black/80"
                    >
                      Proceed to checkout
                    </Button>
                  </div>
                )}
              </SheetContent>
            </Sheet> */}

            {/* Mobile Menu Sheet */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className="lg:hidden w-11 h-11 rounded-full text-black/80 hover:bg-black/10 hover:text-black"
                  />
                }
              >
                <Menu className="size-5" strokeWidth={1.6} />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-sm rounded-none border-l border-black/20 bg-white p-0 text-black"
              >
                <SheetHeader className="flex-row items-center justify-between border-b border-black/15 px-6 h-[var(--header-h)]">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLanguage("EN")}
                      aria-current={language === "EN" ? "true" : undefined}
                      className={`min-w-10 min-h-10 text-xs tracking-widest uppercase ${
                        language === "EN"
                          ? "text-black underline underline-offset-4 font-medium"
                          : "text-black/60 hover:text-black"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setLanguage("VI")}
                      aria-current={language === "VI" ? "true" : undefined}
                      className={`min-w-10 min-h-10 text-xs tracking-widest uppercase ${
                        language === "VI"
                          ? "text-black underline underline-offset-4 font-medium"
                          : "text-black/60 hover:text-black"
                      }`}
                    >
                      VI
                    </button>
                  </div>
                </SheetHeader>

                {/* Mobile Links */}
                <div className="flex flex-col py-2">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-12 items-center px-6 text-base text-black hover:bg-black/10"
                  >
                    Home
                  </Link>
                  <Link
                    href="/collection"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-12 items-center px-6 text-base font-medium text-black hover:bg-black/10"
                  >
                    Collection
                  </Link>
                  {COLLECTIONS.map((collection) => (
                    <Link
                      key={collection.slug}
                      href={`/collection/${collection.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-12 items-baseline gap-3 py-3 pl-10 pr-6 text-base text-black/80 hover:bg-black/10 hover:text-black"
                    >
                      <em className="text-[11px] not-italic tabular-nums opacity-50">
                        {collection.index}
                      </em>
                      {collection.name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {/* {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-1 h-[var(--header-h)] border-t border-black/20"
          >
            <Input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search the collection..."
              aria-label="Search the collection"
              className="flex-1 h-11 rounded-none px-0 bg-transparent border-0 border-b border-black/25 text-base text-black placeholder:text-black/50 shadow-none focus-visible:ring-0 focus-visible:border-black"
            />
            <Button
              type="submit"
              variant="ghost"
              size="icon"
              aria-label="Submit search"
              className="w-11 h-11 rounded-full text-black/80 hover:bg-black/10 hover:text-black"
            >
              <Search className="size-[18px]" strokeWidth={1.6} />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close search"
              onClick={closeSearch}
              className="w-11 h-11 rounded-full text-black/80 hover:bg-black/10 hover:text-black"
            >
              <X className="size-[18px]" strokeWidth={1.6} />
            </Button>
          </form>
        )} */}

        {/* {searchOpen && searchQuery.trim() && (
          <ul
            aria-label="Search results"
            className="max-h-[60svh] overflow-y-auto border-t border-black/15 py-2"
          >
            {searchResults.length === 0 ? (
              <li className="py-3 text-sm text-black/60">
                No results for &ldquo;{searchQuery.trim()}&rdquo;.
              </li>
            ) : (
              searchResults.map((result) => (
                <li key={`${result.collection.slug}-${result.id}`}>
                  <Link
                    href={`/collection/${result.collection.slug}`}
                    onClick={closeSearch}
                    className="flex items-center gap-4 py-2 transition-colors hover:bg-black/10"
                  >
                    <span className="relative h-14 w-11 shrink-0 overflow-hidden bg-[#f5f5f5]">
                      <Image
                        src={result.images[0]}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover object-[50%_20%]"
                      />
                    </span>
                    <span className="flex-1 text-sm font-medium uppercase tracking-wide">
                      {result.name}
                    </span>
                    <span className="text-xs text-black/55">
                      {result.collection.name}
                    </span>
                  </Link>
                </li>
              ))
            )}
          </ul>
        )} */}
      </div>
    </header>
  );
}
