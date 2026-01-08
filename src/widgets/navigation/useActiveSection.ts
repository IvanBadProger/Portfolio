import { useState, useEffect, useRef } from 'react';

interface UseActiveSectionProps {
  sectionIds: string[];
  rootMargin?: string;
  threshold?: number | number[];
}

export default function useActiveSection({
  sectionIds,
  rootMargin,
  threshold = 0.01
}: UseActiveSectionProps): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isInitializedRef = useRef(false);

  // fix: по поводу оптимизации посмотреть
  // fix: для анимаций можно добавлять дата атрибут и исходя из его значения запускать анимации
  useEffect(() => {
    if (!sectionIds.length || isInitializedRef.current) return;
    isInitializedRef.current = true;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        let maxRatio = -1;
        let mostVisibleId = '';

        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            mostVisibleId = `#${entry.target.id}`;
          }
        });

        if (mostVisibleId && maxRatio > 0) {
          setActiveSection(mostVisibleId);
        }
      },
      { rootMargin, threshold }
    );

    const observer = observerRef.current;

    sectionIds.forEach(hashId => {
      const elementId = hashId.startsWith('#') ? hashId.slice(1) : hashId;
      const element = document.getElementById(elementId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return activeSection;
}