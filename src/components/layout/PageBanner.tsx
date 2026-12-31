import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  breadcrumb: string;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumb,
}: PageBannerProps) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 bg-navy-dark text-white overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/80 via-navy/85 to-navy-dark/95" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-1.5 text-xs font-nav text-sand/85 mb-5"
        >
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gold" />
          <span className="text-gold">{breadcrumb}</span>
        </nav>
        <p className="text-xs font-nav font-semibold uppercase tracking-[0.24em] text-gold-light mb-2">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-balance">
          {title}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
