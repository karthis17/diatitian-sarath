import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ServiceTone } from "@/lib/services";

export interface ServiceCardProps {
  image: StaticImageData | string;
  imageAlt?: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  tone?: ServiceTone;
}

export function ServiceCard({
  image,
  imageAlt,
  title,
  subtitle,
  cta,
  href,
  tone = "mint",
}: ServiceCardProps) {
  const isStatic = typeof image !== "string";

  return (
    <Link className={`prog prog--${tone}`} href={href}>
      <div className="service-card-media">
        <Image
          src={image}
          alt={imageAlt ?? `${title} nutrition program`}
          fill
          loading="lazy"
          placeholder={isStatic ? "blur" : "empty"}
          className="service-card-img"
          sizes="(max-width: 559px) 92vw, (max-width: 1023px) 46vw, 270px"
        />
      </div>
      <div className="service-card-body">
        <h3>{title}</h3>
        <p>{subtitle}</p>
        <span className="prog-cta">
          <span>{cta}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
