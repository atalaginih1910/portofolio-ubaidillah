import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

type BracketTag = 'div' | 'article' | 'figure' | 'button';

type BracketCardProps = {
  as?: BracketTag;
  className?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, 'className'> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

export default function BracketCard({
  as = 'div',
  className = '',
  children,
  ...rest
}: BracketCardProps) {
  const Tag = as as 'div';

  return (
    <Tag className={`bracket-card ${className}`} {...rest}>
      <span aria-hidden="true" className="bracket-corner bracket-tl border-t-2 border-l-2 border-blue-400" />
      <span aria-hidden="true" className="bracket-corner bracket-tr border-t-2 border-r-2 border-blue-400" />
      <span aria-hidden="true" className="bracket-corner bracket-bl border-b-2 border-l-2 border-blue-400" />
      <span aria-hidden="true" className="bracket-corner bracket-br border-b-2 border-r-2 border-blue-400" />
      {children}
    </Tag>
  );
}
