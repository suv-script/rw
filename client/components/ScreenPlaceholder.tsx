import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface ScreenPlaceholderProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function ScreenPlaceholder({
  title,
  description,
  icon,
}: ScreenPlaceholderProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12 pb-24">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      {/* Content */}
      <div className="relative z-10 max-w-md w-full text-center">
        {/* Icon */}
        {icon && (
          <div className="mb-8 flex justify-center">
            <div className="w-16 h-16 bg-primary/20 rounded-3xl flex items-center justify-center">
              {icon}
            </div>
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl font-bold text-foreground mb-4">{title}</h1>

        {/* Description */}
        <p className="text-muted-foreground text-base mb-8 leading-relaxed">
          {description}
        </p>

        {/* CTA */}
        <p className="text-sm text-muted-foreground mb-6">
          This page is coming soon! Keep building by continuing to provide prompts
          to Fusion to customize this screen.
        </p>

        {/* Back Button */}
        <Link
          to="/home"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
