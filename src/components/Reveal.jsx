import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, animation = "slide-left", delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // This will trigger every time it enters or leaves the viewport
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.15 } // Triggers when 15% of the element is visible
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`reveal-wrapper ${isVisible ? "is-visible" : ""} ${animation}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }} // Delay applies only when entering
    >
      {children}
    </div>
  );
}