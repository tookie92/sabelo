"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  Globe,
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
      className={`top-0 z-50 transition-transform duration-300 ease-out text-[#f5f5f5] fixed inset-x-0 home-header ${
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
                className="h-9 w-auto object-contain invert brightness-200"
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
              className="nav-link text-sm transition-colors duration-300 text-white/80 hover:text-white"
            >
              Home
            </Link>

            <span className="nav-cats">
              <span className="nav-cat nav-cat--group">
                <Link
                  href="/collection"
                  className="nav-link text-sm transition-colors duration-300 text-white/80 hover:text-white"
                >
                  Collection
                </Link>
                <div className="nav-cat__panel">
                  <div className="nav-cat__inner">
                    {COLLECTIONS.map((collection, idx) => (
                      <Link
                        key={collection.slug}
                        href={`/collection/${collection.slug}`}
                        className="nav-cat__row hover:text-white/70"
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
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
              className="w-11 h-11 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
            >
              <Search className="size-[18px]" strokeWidth={1.6} />
            </Button>

            {/* Language Selector (Desktop) */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Language"
                    className="hidden lg:inline-flex w-11 h-11 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                  />
                }
              >
                <Globe className="size-[18px]" strokeWidth={1.6} />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-36 rounded-none border border-white/20 bg-[#0a0a0a] p-1 text-white shadow-none"
              >
                <DropdownMenuItem
                  onClick={() => setLanguage("EN")}
                  className="rounded-none px-3 py-2 text-sm text-white/80 focus:bg-white/10 focus:text-white cursor-pointer"
                >
                  English {language === "EN" ? "✓" : ""}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setLanguage("VI")}
                  className="rounded-none px-3 py-2 text-sm text-white/80 focus:bg-white/10 focus:text-white cursor-pointer"
                >
                  Tiếng Việt {language === "VI" ? "✓" : ""}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Account Dropdown (Desktop) */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Account"
                    className="hidden lg:inline-flex w-11 h-11 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                  />
                }
              >
                <User className="size-[18px]" strokeWidth={1.6} />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-44 rounded-none border border-white/20 bg-[#0a0a0a] p-1 text-white shadow-none"
              >
                <DropdownMenuItem className="rounded-none px-3 py-2 text-sm text-white/80 focus:bg-white/10 focus:text-white cursor-pointer">
                  Sign in
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-none px-3 py-2 text-sm text-white/80 focus:bg-white/10 focus:text-white cursor-pointer">
                  Create account
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/15" />
                <DropdownMenuItem className="rounded-none px-3 py-2 text-sm text-white/80 focus:bg-white/10 focus:text-white cursor-pointer">
                  Order tracking
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Cart Sheet */}
            <Sheet open={cartOpen} onOpenChange={setCartOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Cart"
                    className="relative w-11 h-11 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                  />
                }
              >
                <ShoppingBag className="size-[18px]" strokeWidth={1.6} />
                {totalCount > 0 && (
                  <span
                    key={bumpKey}
                    className="animate-cart-bump absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center bg-[#f5f5f5] px-1 text-[10px] font-semibold text-[#0a0a0a] tabular-nums"
                  >
                    {totalCount}
                  </span>
                )}
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-md rounded-none border-l border-white/20 bg-[#0a0a0a] p-0 text-white"
              >
                <SheetHeader className="border-b border-white/15 px-6 py-5">
                  <SheetTitle className="text-sm font-medium uppercase tracking-wider text-white">
                    Cart ({totalCount})
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-1 flex-col overflow-y-auto px-6 py-4">
                  {items.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center py-16">
                      <ShoppingBag
                        className="size-8 text-white/30"
                        strokeWidth={1.2}
                      />
                      <p className="text-sm text-white/60">
                        Your bag is currently empty.
                      </p>
                      <Button
                        type="button"
                        onClick={() => setCartOpen(false)}
                        className="rounded-full bg-[#f5f5f5] px-6 py-2.5 text-sm font-semibold text-[#0a0a0a] hover:bg-white"
                      >
                        Continue shopping
                      </Button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-white/15">
                      {items.map((item) => (
                        <li key={item.id} className="flex gap-4 py-4">
                          <div className="relative h-24 w-18 shrink-0 overflow-hidden bg-[#161616]">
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
                                <p className="text-xs font-medium uppercase tracking-wide text-white">
                                  {item.name}
                                </p>
                                <p className="mt-1 text-xs text-white/65 tabular-nums">
                                  {item.priceLabel}
                                </p>
                              </div>
                              <button
                                type="button"
                                aria-label={`Remove ${item.name}`}
                                onClick={() => removeItem(item.id)}
                                className="p-1 text-white/50 hover:text-white transition-colors"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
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
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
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
                  <div className="border-t border-white/15 p-6 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/70">Subtotal</span>
                      <span className="font-semibold tabular-nums">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    <Button
                      type="button"
                      className="w-full h-12 rounded-full bg-[#f5f5f5] text-sm font-semibold text-[#0a0a0a] hover:bg-white"
                    >
                      Proceed to checkout
                    </Button>
                  </div>
                )}
              </SheetContent>
            </Sheet>

            {/* Mobile Menu Sheet */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className="lg:hidden w-11 h-11 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
                  />
                }
              >
                <Menu className="size-5" strokeWidth={1.6} />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-sm rounded-none border-l border-white/20 bg-[#0a0a0a] p-0 text-white"
              >
                <SheetHeader className="flex-row items-center justify-between border-b border-white/15 px-6 h-[var(--header-h)]">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLanguage("EN")}
                      aria-current={language === "EN" ? "true" : undefined}
                      className={`min-w-10 min-h-10 text-xs tracking-widest uppercase ${
                        language === "EN"
                          ? "text-white underline underline-offset-4 font-medium"
                          : "text-white/60 hover:text-white"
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
                          ? "text-white underline underline-offset-4 font-medium"
                          : "text-white/60 hover:text-white"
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
                    className="flex min-h-12 items-center px-6 text-base text-white hover:bg-white/10"
                  >
                    Home
                  </Link>
                  <Link
                    href="/collection"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-12 items-center px-6 text-base font-medium text-white hover:bg-white/10"
                  >
                    Collection
                  </Link>
                  {COLLECTIONS.map((collection) => (
                    <Link
                      key={collection.slug}
                      href={`/collection/${collection.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-12 items-baseline gap-3 py-3 pl-10 pr-6 text-base text-white/80 hover:bg-white/10 hover:text-white"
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
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-1 h-[var(--header-h)] border-t border-white/20"
          >
            <Input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search the collection..."
              aria-label="Search the collection"
              className="flex-1 h-11 rounded-none px-0 bg-transparent border-0 border-b border-white/25 text-base text-white placeholder:text-white/50 shadow-none focus-visible:ring-0 focus-visible:border-white"
            />
            <Button
              type="submit"
              variant="ghost"
              size="icon"
              aria-label="Submit search"
              className="w-11 h-11 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
            >
              <Search className="size-[18px]" strokeWidth={1.6} />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close search"
              onClick={closeSearch}
              className="w-11 h-11 rounded-full text-white/80 hover:bg-white/10 hover:text-white"
            >
              <X className="size-[18px]" strokeWidth={1.6} />
            </Button>
          </form>
        )}

        {searchOpen && searchQuery.trim() && (
          <ul
            aria-label="Search results"
            className="max-h-[60svh] overflow-y-auto border-t border-white/15 py-2"
          >
            {searchResults.length === 0 ? (
              <li className="py-3 text-sm text-white/60">
                No results for &ldquo;{searchQuery.trim()}&rdquo;.
              </li>
            ) : (
              searchResults.map((result) => (
                <li key={`${result.collection.slug}-${result.id}`}>
                  <Link
                    href={`/collection/${result.collection.slug}`}
                    onClick={closeSearch}
                    className="flex items-center gap-4 py-2 transition-colors hover:bg-white/10"
                  >
                    <span className="relative h-14 w-11 shrink-0 overflow-hidden bg-[#161616]">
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
                    <span className="text-xs text-white/55">
                      {result.collection.name}
                    </span>
                  </Link>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </header>
  );
}
