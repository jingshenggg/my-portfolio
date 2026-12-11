import { useEffect, useRef, useState } from "react";

/**
 * Returns [ref, isVisible]. Attach `ref` to an element; `isVisible` flips to
 * true (once) when it scrolls into view. Replaces the copy-pasted
 * IntersectionObserver blocks in each section.
 *
 * `threshold` is kept low on purpose: with a tall section (e.g. About on a
 * phone) a high threshold can never be reached, which would leave the section
 * invisible forever.
 */
export default function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    // Older browsers / test environments without IntersectionObserver:
    // just show the content rather than hiding it forever.
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}
