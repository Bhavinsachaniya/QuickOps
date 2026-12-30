"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WorkSection.module.css";

const PROJECT_IMAGE_WIDTHS = [480, 640, 1024] as const;
const PROJECT_IMAGE_SIZES =
  "(max-width: 640px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 588px";

function buildProjectSrcSet(slug: string, format: "avif" | "webp") {
  return PROJECT_IMAGE_WIDTHS.map(
    (width) => `/projects/optimized/${slug}-${width}w.${format} ${width}w`,
  ).join(", ");
}

interface ProjectImageProps {
  slug: string;
  fallbackSrc: string;
  alt: string;
  width: number;
  height: number;
}

export function ProjectImage({
  slug,
  fallbackSrc,
  alt,
  width,
  height,
}: ProjectImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) {
      return;
    }

    const element = frameRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [shouldLoad]);

  const avifSrcSet = buildProjectSrcSet(slug, "avif");
  const webpSrcSet = buildProjectSrcSet(slug, "webp");

  const pictureElement = (
    <picture className={styles.pictureWrapper}>
      <source
        type="image/avif"
        srcSet={avifSrcSet}
        sizes={PROJECT_IMAGE_SIZES}
      />
      <source
        type="image/webp"
        srcSet={webpSrcSet}
        sizes={PROJECT_IMAGE_SIZES}
      />
      <img
        className={styles.picture}
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );

  return (
    <div ref={frameRef} className={styles.frame}>
      {shouldLoad ? (
        pictureElement
      ) : (
        <>
          <div
            className={styles.picturePlaceholder}
            style={{ aspectRatio: `${width} / ${height}` }}
            role="img"
            aria-label={alt}
          />
          <noscript>{pictureElement}</noscript>
        </>
      )}
    </div>
  );
}
