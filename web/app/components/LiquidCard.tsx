'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export type LiquidCardProps = {
  href?: string;
  index?: number;
  featured?: boolean;
  /** Mono eyebrow e.g. "No. 01" or "NATIONAL" */
  eyebrow?: string;
  /** Secondary mono label e.g. date or tier */
  meta?: string;
  /** Large watermark number/glyph behind title */
  watermark?: string;
  title: string;
  description: string;
  cta?: string;
  /** Gold accent by default; pass hex for variety */
  accent?: string;
  pill?: string;
  children?: ReactNode;
  className?: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: Math.min(i * 0.045, 0.55),
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

/**
 * Liquid glass display card — grammar from Deep Philosophy portal
 * (philosophy.thearchitecturedeepdive.blog): sheen, hover lift, accent bar.
 * Brand accent defaults to Kenyan Schools gold.
 */
export default function LiquidCard({
  href,
  index = 0,
  featured = false,
  eyebrow,
  meta,
  watermark,
  title,
  description,
  cta = 'Open ▸',
  accent = '#c5a46e',
  pill,
  children,
  className = '',
}: LiquidCardProps) {
  const [hover, setHover] = useState(false);
  const ready = Boolean(href);
  const lifted = hover && ready;

  const inner = (
    <motion.article
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={() => setHover(true)}
      onTouchEnd={() => setTimeout(() => setHover(false), 180)}
      className={`liquid-card ${featured ? 'liquid-card--featured' : ''} ${className}`}
      style={
        {
          ['--liquid-accent' as string]: accent,
          transform: lifted ? 'translateY(-4px) scale(1.01)' : undefined,
          boxShadow: lifted
            ? `0 20px 50px rgba(0,0,0,0.45), 0 0 40px ${accent}22, inset 0 1px 0 rgba(255,255,255,0.18)`
            : undefined,
          cursor: ready ? 'pointer' : 'default',
        } as CSSProperties
      }
    >
      <div
        className="liquid-card__sheen"
        aria-hidden
        style={{
          background: lifted
            ? `radial-gradient(600px circle at 30% 20%, ${accent}28, transparent 55%),
               linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)`
            : `radial-gradient(500px circle at 20% 0%, ${accent}14, transparent 50%)`,
        }}
      />
      <div
        className="liquid-card__bar"
        aria-hidden
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: lifted ? 1 : 0.55,
        }}
      />

      <div className="liquid-card__body">
        <div className="liquid-card__meta-row">
          {eyebrow && (
            <span
              className="liquid-card__eyebrow"
              style={{
                color: accent,
                textShadow: lifted ? `0 0 18px ${accent}66` : 'none',
              }}
            >
              {eyebrow}
            </span>
          )}
          {meta && <span className="liquid-card__meta">{meta}</span>}
          {pill && (
            <span
              className="liquid-card__pill"
              style={{
                color: accent,
                borderColor: `${accent}44`,
                background: `${accent}12`,
              }}
            >
              {pill}
            </span>
          )}
        </div>

        {watermark && (
          <div
            className="liquid-card__watermark"
            style={{
              background: `linear-gradient(160deg, ${accent}55 0%, rgba(255,255,255,0.06) 70%)`,
            }}
          >
            {watermark}
          </div>
        )}

        <h3 className="liquid-card__title">{title}</h3>
        <p className={`liquid-card__desc ${featured ? 'liquid-card__desc--italic' : ''}`}>
          {description}
        </p>

        {children}

        {ready && (
          <div className="liquid-card__footer">
            <span
              className="liquid-card__cta"
              style={{ color: accent }}
            >
              {lifted ? (cta.includes('▸') ? cta.replace('Open', 'Enter') : `${cta}`) : cta}
            </span>
            <span
              className="liquid-card__orb"
              aria-hidden
              style={{
                borderColor: `${accent}55`,
                color: accent,
                background: lifted ? `${accent}18` : 'rgba(255,255,255,0.03)',
                boxShadow: lifted ? `0 0 20px ${accent}33` : 'none',
              }}
            >
              →
            </span>
          </div>
        )}
      </div>
    </motion.article>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="liquid-card__link">
      {inner}
    </Link>
  );
}
