import React, { useEffect, useRef, useState } from 'react';

/**
 * RevealOnScroll Component
 * Provides lazy loading and silky smooth entrance slide/fade effects on scroll using IntersectionObserver.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'fade' | 'zoom'} [props.effect='slide-up']
 * @param {number} [props.delay=0] Delay in milliseconds
 * @param {number} [props.duration=700] Animation duration in milliseconds
 * @param {string} [props.className=''] Extra CSS classes
 * @param {number} [props.threshold=0.15] Intersection observer threshold
 * @param {boolean} [props.lazyMount=false] Whether to only mount children once in viewport
 */
export default function RevealOnScroll({
  children,
  effect = 'slide-up',
  delay = 0,
  duration = 750,
  className = '',
  threshold = 0.12,
  lazyMount = false,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasMounted, setHasMounted] = useState(!lazyMount);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasMounted(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const currentElem = domRef.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      if (currentElem) {
        observer.unobserve(currentElem);
      }
    };
  }, [threshold]);

  const getEffectStyles = () => {
    const baseTransition = `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;

    if (!isVisible) {
      switch (effect) {
        case 'slide-up':
          return {
            opacity: 0,
            transform: 'translate3d(0, 48px, 0)',
            transition: baseTransition,
          };
        case 'slide-down':
          return {
            opacity: 0,
            transform: 'translate3d(0, -48px, 0)',
            transition: baseTransition,
          };
        case 'slide-left':
          return {
            opacity: 0,
            transform: 'translate3d(-48px, 0, 0)',
            transition: baseTransition,
          };
        case 'slide-right':
          return {
            opacity: 0,
            transform: 'translate3d(48px, 0, 0)',
            transition: baseTransition,
          };
        case 'zoom':
          return {
            opacity: 0,
            transform: 'scale(0.92)',
            transition: baseTransition,
          };
        case 'fade':
        default:
          return {
            opacity: 0,
            transform: 'none',
            transition: baseTransition,
          };
      }
    }

    return {
      opacity: 1,
      transform: 'translate3d(0, 0, 0) scale(1)',
      transition: baseTransition,
    };
  };

  return (
    <div
      ref={domRef}
      className={`reveal-container ${className}`}
      style={getEffectStyles()}
    >
      {hasMounted ? children : <div className="min-h-[100px] w-full" />}
    </div>
  );
}
