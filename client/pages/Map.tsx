import ScreenPlaceholder from "@/components/ScreenPlaceholder";
import { MapPin } from "lucide-react";

export default function Map() {
  return (
    <ScreenPlaceholder
      title="Thrift Store Map"
      description="Find nearby stores, get directions, and filter by distance to discover new thrift shops in your area."
      icon={<MapPin className="w-8 h-8 text-primary" />}
    />
  );
}
