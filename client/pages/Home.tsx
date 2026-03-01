import { Link } from "react-router-dom";
import { Search, Heart, ShoppingBag, Sparkles, MapPin, User, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import Logo from "@/components/Logo";

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  eco: number;
  liked?: boolean;
}

interface TrendingLook {
  id: string;
  title: string;
  image: string;
  items: number;
}

export default function Home() {
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const { addItem, getTotalItems } = useCart();

  const toggleLike = (id: string) => {
    const newLiked = new Set(liked);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLiked(newLiked);
  };

  const featuredItems: Product[] = [
    {
      id: "1",
      title: "Vintage Denim Jacket",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=500&fit=crop",
      eco: 92,
    },
    {
      id: "2",
      title: "Cream Knit Sweater",
      price: 28.50,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
      eco: 88,
    },
    {
      id: "3",
      title: "Black Midi Skirt",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop",
      eco: 85,
    },
    {
      id: "4",
      title: "Linen Shirt Dress",
      price: 32.00,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop",
      eco: 95,
    },
  ];

  const trendingLooks: TrendingLook[] = [
    {
      id: "1",
      title: "Minimalist Basics",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop",
      items: 12,
    },
    {
      id: "2",
      title: "Cottagecore Vibes",
      image: "https://images.unsplash.com/photo-1595521624169-c9e6f4c70d0c?w=400&h=400&fit=crop",
      items: 8,
    },
    {
      id: "3",
      title: "90s Revival",
      image: "https://images.unsplash.com/photo-1508739313332-c26b37c00d20?w=400&h=400&fit=crop",
      items: 15,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-4">
            <Logo size="md" showText={true} showTagline={true} link={true} />
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCartOpen(true)}
                className="p-2 hover:bg-muted rounded-xl transition-colors relative"
              >
                <ShoppingBag className="w-5 h-5 text-foreground" />
                {getTotalItems() > 0 && (
                  <span className="absolute top-1 right-1 bg-primary text-primary-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
              <Link
                to="/profile"
                className="p-2 hover:bg-muted rounded-xl transition-colors"
              >
                <User className="w-5 h-5 text-foreground" />
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search items, styles, trends..."
              className="w-full bg-muted text-foreground placeholder-muted-foreground pl-10 pr-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8 mb-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">
                  Discover Your Style
                </h2>
                <p className="text-muted-foreground">
                  Fresh thrift finds updated daily
                </p>
              </div>
              <Sparkles className="w-8 h-8 text-primary flex-shrink-0" />
            </div>
          </div>

          {/* Quick filters */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {["All Items", "New", "Trending", "Sale"].map((filter) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
                  filter === "All Items"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Items */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">
              Featured Items
            </h3>
            <Link
              to="/shop"
              className="text-primary hover:text-primary/80 text-sm font-semibold"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredItems.map((item) => (
              <div
                key={item.id}
                className="bg-card rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Image */}
                <div className="relative overflow-hidden bg-muted h-64 md:h-72">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={() => toggleLike(item.id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        liked.has(item.id)
                          ? "fill-red-500 text-red-500"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>

                  {/* Eco Badge */}
                  <div className="absolute bottom-3 left-3 bg-green-500/90 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                    <span>🌱</span> {item.eco}% Eco
                  </div>

                  {/* Add to Cart Button - visible on hover */}
                  <button
                    onClick={() => addItem(item)}
                    className="absolute bottom-3 right-3 bg-primary text-primary-foreground p-2 rounded-full hover:opacity-90 transition-opacity opacity-0 group-hover:opacity-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h4 className="font-semibold text-foreground text-sm mb-1 line-clamp-2">
                    {item.title}
                  </h4>
                  <div className="flex items-center justify-between">
                    <p className="text-primary font-bold">${item.price}</p>
                    <button
                      onClick={() => addItem(item)}
                      className="text-primary hover:text-primary/80 font-semibold text-xs md:hidden"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Outfit Suggestions */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-secondary/30 to-accent/30 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  AI Outfit Generator
                </h3>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">
              Mix & match from our collection and get AI-powered styling suggestions
            </p>
            <Link
              to="/ai-generator"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              Try Now
            </Link>
          </div>
        </section>

        {/* Trending Looks */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">
              Trending Looks
            </h3>
            <Link
              to="/trending"
              className="text-primary hover:text-primary/80 text-sm font-semibold"
            >
              More →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trendingLooks.map((look) => (
              <div
                key={look.id}
                className="relative rounded-2xl overflow-hidden h-48 md:h-56 cursor-pointer group"
              >
                <img
                  src={look.image}
                  alt={look.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex flex-col justify-end p-4">
                  <h4 className="text-white font-bold text-lg mb-1">
                    {look.title}
                  </h4>
                  <p className="text-white/80 text-sm">{look.items} items</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sustainability Section */}
        <section className="mb-12">
          <div className="bg-primary/10 rounded-3xl p-8 border border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Your Eco Impact This Month
            </h3>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary mb-1">12</p>
                <p className="text-xs text-muted-foreground">Items Saved</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary mb-1">85%</p>
                <p className="text-xs text-muted-foreground">Eco Score</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary mb-1">24kg</p>
                <p className="text-xs text-muted-foreground">CO₂ Saved</p>
              </div>
            </div>
            <button className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity">
              View Full Impact Report
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border">
        <div className="max-w-6xl mx-auto px-4 flex justify-around">
          <Link
            to="/home"
            className="py-3 px-4 text-primary font-semibold flex flex-col items-center gap-1 text-xs border-t-2 border-primary"
          >
            <ShoppingBag className="w-5 h-5" />
            Shop
          </Link>
          <Link
            to="/upload"
            className="py-3 px-4 text-muted-foreground hover:text-foreground flex flex-col items-center gap-1 text-xs transition-colors"
          >
            <span className="text-xl">+</span>
            Sell
          </Link>
          <Link
            to="/ai-generator"
            className="py-3 px-4 text-muted-foreground hover:text-foreground flex flex-col items-center gap-1 text-xs transition-colors"
          >
            <Sparkles className="w-5 h-5" />
            AI
          </Link>
          <Link
            to="/map"
            className="py-3 px-4 text-muted-foreground hover:text-foreground flex flex-col items-center gap-1 text-xs transition-colors"
          >
            <MapPin className="w-5 h-5" />
            Map
          </Link>
          <Link
            to="/profile"
            className="py-3 px-4 text-muted-foreground hover:text-foreground flex flex-col items-center gap-1 text-xs transition-colors"
          >
            <User className="w-5 h-5" />
            Profile
          </Link>
        </div>
      </nav>

      {/* Padding for bottom nav */}
      <div className="h-20"></div>

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
