import Image from "next/image";
import Link from "next/link";
import { type Listing } from "@/lib/listings";
import { formatPrice, formatNumber } from "@/lib/utils";

const STATUS_LABEL: Record<Listing["status"], string | null> = {
  new: "Just Listed",
  featured: "Featured",
  exclusive: "Private Exclusive",
  available: null,
  sold: "Sold",
};

export function ListingCard({
  listing,
  priority = false,
}: {
  listing: Listing;
  priority?: boolean;
}) {
  const status = STATUS_LABEL[listing.status];
  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group block"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <Image
          src={listing.hero}
          alt={listing.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
        />
        {status && (
          <span className="absolute top-4 left-4 bg-bg/95 text-ink text-[10px] uppercase tracking-[0.18em] px-3 py-1.5">
            {status}
          </span>
        )}
      </div>
      <div className="pt-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight tracking-[-0.01em]">
            {listing.title}
          </h3>
          <p className="font-display text-xl leading-tight tracking-[-0.01em] whitespace-nowrap">
            {formatPrice(listing.price)}
          </p>
        </div>
        <p className="mt-1.5 text-sm text-muted">
          {listing.city}, {listing.region}
        </p>
        <div className="mt-4 pt-4 border-t border-border flex items-center gap-5 text-[11px] uppercase tracking-[0.14em] text-muted">
          <span>{listing.beds} bd</span>
          <span className="h-1 w-1 bg-border rounded-full" />
          <span>{listing.baths} ba</span>
          <span className="h-1 w-1 bg-border rounded-full" />
          <span>{formatNumber(listing.sqft)} sqft</span>
        </div>
      </div>
    </Link>
  );
}
