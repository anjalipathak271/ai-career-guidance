import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  padded?: boolean;
}

export default function Card({
  children,
  hover = false,
  padded = true,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      className={`card ${hover ? 'transition-all hover:shadow-cardHover hover:-translate-y-0.5' : ''} ${
        padded ? 'p-6' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
