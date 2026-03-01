import ScreenPlaceholder from "@/components/ScreenPlaceholder";
import { Camera } from "lucide-react";

export default function Upload() {
  return (
    <ScreenPlaceholder
      title="Upload Clothes"
      description="Sell your items by uploading photos, selecting categories, setting prices, and watching your eco impact grow."
      icon={<Camera className="w-8 h-8 text-primary" />}
    />
  );
}
