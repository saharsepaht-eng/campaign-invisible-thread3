import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'article';
};

export function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties;
  const classNames = `reveal ${visible ? 'is-visible' : ''} ${className}`.trim();
  const content = <>{children}</>;

  if (as === 'section') {
    return <section ref={(element) => { elementRef.current = element; }} className={classNames} style={style}>{content}</section>;
  }
  if (as === 'article') {
    return <article ref={(element) => { elementRef.current = element; }} className={classNames} style={style}>{content}</article>;
  }
  return <div ref={(element) => { elementRef.current = element; }} className={classNames} style={style}>{content}</div>;
}
