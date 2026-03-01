import { Link } from "react-router-dom";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  showTagline?: boolean;
  link?: boolean;
}

export default function Logo({
  size = "md",
  showText = true,
  showTagline = false,
  link = true,
}: LogoProps) {
  const sizeMap = {
    sm: { icon: 28, text: "text-lg" },
    md: { icon: 40, text: "text-2xl" },
    lg: { icon: 56, text: "text-4xl" },
  };

  const logoContent = (
    <div className="flex items-center gap-3">
      {/* Logo Icon */}
      <div className="relative">
        <svg
          width={sizeMap[size].icon}
          height={sizeMap[size].icon}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm"
        >
          {/* Circular background */}
          <circle cx="24" cy="24" r="23" fill="url(#gradient1)" opacity="0.1" />

          {/* Leaf (top right) - eco indicator */}
          <path
            d="M 32 12 Q 36 14 36 18 Q 36 22 32 24 Q 28 22 28 18 Q 28 14 32 12"
            fill="#22c55e"
            opacity="0.9"
          />
          <path
            d="M 32 12 Q 36 14 36 18 Q 36 22 32 24 Q 28 22 28 18 Q 28 14 32 12"
            stroke="#16a34a"
            strokeWidth="1"
            fill="none"
          />

          {/* Shirt/Clothing shape */}
          <g>
            {/* Shoulders */}
            <path
              d="M 14 16 L 24 14 L 34 16"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            />

            {/* Main body */}
            <path
              d="M 16 18 L 15 32 Q 15 36 18 38 L 24 40 L 30 38 Q 33 36 33 32 L 32 18"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            />

            {/* Sleeve left */}
            <path
              d="M 16 18 L 8 22 L 10 28"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
            />

            {/* Sleeve right */}
            <path
              d="M 32 18 L 40 22 L 38 28"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
            />

            {/* Center line */}
            <line
              x1="24"
              y1="18"
              x2="24"
              y2="38"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.5"
              className="text-primary"
            />
          </g>

          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Text */}
      {showText && (
        <div>
          <div className={`font-bold text-foreground ${sizeMap[size].text}`}>
            ReWear
          </div>
          {showTagline && (
            <p className="text-xs text-muted-foreground font-medium -mt-1">
              Sustainable Fashion
            </p>
          )}
        </div>
      )}
    </div>
  );

  if (link) {
    return (
      <Link to="/" className="hover:opacity-80 transition-opacity">
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}
