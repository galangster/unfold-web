import Image from "next/image";
import { APP_STORE_URL } from "@/lib/site";

export function StoreBadge() {
  return (
    <a href={APP_STORE_URL} className="store-badge">
      <Image src="/app-store-badge.svg" alt="Download Unfold on the App Store" width={180} height={60} />
    </a>
  );
}
