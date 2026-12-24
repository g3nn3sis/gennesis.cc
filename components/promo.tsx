import type { MouseEvent } from "react";
import { CASTER_IMAGE, CASTER_URL } from "@/lib/site";
import { CasterIcon } from "./icons";

export default function Promo({ onNavigate }: { onNavigate: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <section className="promo" aria-label="Featured mod">
      <div className="promo-head">
        <CasterIcon className="btn-icon" width={14} height={14} aria-hidden />
        <span>featured mod</span>
      </div>
      <a
        className="promo-card"
        href={CASTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        aria-label="Zetori — spectating, casting and replay for Gorilla Tag, visit zetori.dev"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- official Zetori homepage preview image; next/image adds nothing in a static export */}
        <img
          className="promo-thumb"
          src={CASTER_IMAGE}
          alt="Zetori: spectating and casting for Gorilla Tag"
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
        />
        <span className="promo-body">
          <span className="promo-title">Zetori</span>
          <span className="promo-tagline">Spectate, cast and replay Gorilla Tag from your PC.</span>
          <span className="promo-cta">visit &#8594;</span>
        </span>
      </a>
    </section>
  );
}
