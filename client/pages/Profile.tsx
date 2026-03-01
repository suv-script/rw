import ScreenPlaceholder from "@/components/ScreenPlaceholder";
import { User } from "lucide-react";

export default function Profile() {
  return (
    <ScreenPlaceholder
      title="Your Profile"
      description="View your wardrobe, track your eco score, manage swap requests, and browse your order history."
      icon={<User className="w-8 h-8 text-primary" />}
    />
  );
}
