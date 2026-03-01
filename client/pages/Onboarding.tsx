import { Link } from "react-router-dom";
import { Leaf, RotateCcw, Shirt } from "lucide-react";
import Logo from "@/components/Logo";

export default function Onboarding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background flex flex-col items-center justify-center px-6 py-12">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      {/* Content */}
      <div className="relative z-10 max-w-md w-full text-center">
        {/* Logo/Icon */}
        <div className="mb-8 flex justify-center">
          <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center">
            <Shirt className="w-8 h-8 text-primary" />
          </div>
        </div>

        {/* Branding */}
        <h1 className="text-4xl font-bold text-foreground mb-2">ReWear</h1>
        <p className="text-muted-foreground text-sm mb-8">
          Thrift & Outfit Resale
        </p>

        {/* Tagline */}
        <div className="mb-10">
          <p className="text-xl font-semibold text-foreground mb-6">
            Reduce. Reuse. ReWear.
          </p>
          <p className="text-foreground/70 text-sm leading-relaxed">
            Discover sustainable fashion, earn eco rewards, and swap styles with
            our vibrant community of fashion-forward thinkers.
          </p>
        </div>

        {/* Feature highlights */}
        <div className="space-y-4 mb-12">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Eco Impact</p>
              <p className="text-xs text-muted-foreground">
                Track your sustainability score
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <RotateCcw className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Swap & Sell</p>
              <p className="text-xs text-muted-foreground">
                Buy, sell, or trade quality clothing
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shirt className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                AI Styling
              </p>
              <p className="text-xs text-muted-foreground">
                Get personalized outfit suggestions
              </p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3">
          <Link
            to="/signup"
            className="w-full bg-primary text-primary-foreground py-3 rounded-2xl font-semibold hover:opacity-90 transition-opacity"
          >
            Sign Up
          </Link>
          <Link
            to="/login"
            className="w-full border-2 border-muted bg-background text-foreground py-3 rounded-2xl font-semibold hover:bg-muted/5 transition-colors"
          >
            Log In
          </Link>
        </div>

        {/* Footer text */}
        <p className="text-xs text-muted-foreground mt-8">
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
