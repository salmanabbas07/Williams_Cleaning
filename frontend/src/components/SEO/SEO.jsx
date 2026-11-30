import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_OG_IMAGE = 'https://www.williamscleaning.si/og-image.jpg';
const DEFAULT_OG_IMAGE_ALT = 'Claviro Cleaning — Hotelsko gospodinjstvo, čiščenje hotelov in poslovnih prostorov po vsej Sloveniji';

/**
 * Reusable SEO Component
 * Dynamically updates document head tags (title, description, robots, canonical, OG, Twitter, JSON-LD)
 * for client-side route transitions without external library dependencies.
 */
export default function SEO({
  title = 'Claviro Cleaning | Čiščenje hotelov in poslovnih prostorov v Sloveniji',
  description = 'Claviro Cleaning zagotavlja profesionalno čiščenje hotelov, sobarice za hotele, podizvajalske storitve čiščenja in čiščenje poslovnih prostorov po vsej Sloveniji.',
  canonical = null,
  robots = 'index, follow',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  schemaJson = null
}) {
  const location = useLocation();
  const normalizedPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
  const currentUrl = canonical || `https://www.williamscleaning.si${normalizedPath}`;

  useLayoutEffect(() => {
    // 1. Title
    if (title) {
      document.title = title;
    }

    // Helper function for meta tags
    const setMetaTag = (attributeName, attributeValue, contentValue) => {
      if (!contentValue) return;
      let el = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attributeName, attributeValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', contentValue);
    };

    // 2. Meta description & robots
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', robots);

    // 3. Canonical Link - ensure exactly one canonical link exists and points to preferred URL
    const existingCanonicals = document.querySelectorAll('link[rel="canonical"]');
    if (existingCanonicals.length > 1) {
      for (let i = 1; i < existingCanonicals.length; i++) {
        existingCanonicals[i].remove();
      }
    }
    let canonicalLink = existingCanonicals[0];
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    // 4. Open Graph Tags
    setMetaTag('property', 'og:site_name', 'Claviro Cleaning');
    setMetaTag('property', 'og:locale', 'sl_SI');
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:image:alt', ogImageAlt);
    if (ogImage === DEFAULT_OG_IMAGE) {
      setMetaTag('property', 'og:image:width', '2848');
      setMetaTag('property', 'og:image:height', '1504');
    }

    // 5. Twitter / X Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:url', currentUrl);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);
    setMetaTag('name', 'twitter:image:alt', ogImageAlt);

    // 6. Dynamic JSON-LD Schema (if provided for this page)
    let dynamicScript = document.getElementById('dynamic-page-schema');
    if (schemaJson) {
      if (!dynamicScript) {
        dynamicScript = document.createElement('script');
        dynamicScript.id = 'dynamic-page-schema';
        dynamicScript.type = 'application/ld+json';
        document.head.appendChild(dynamicScript);
      }
      dynamicScript.textContent = JSON.stringify(schemaJson);
    } else if (dynamicScript) {
      dynamicScript.remove();
    }
  }, [title, description, robots, currentUrl, ogType, ogImage, ogImageAlt, schemaJson]);

  return null;
}
