import React from 'react';
import {ArrowRight} from 'lucide-react';

interface BorderlessCtaProps {
  label: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  tone?: 'navy' | 'white' | 'royal' | 'copper';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<BorderlessCtaProps['tone']>, string> = {
  navy: 'text-[#183B59] hover:text-[#246DB0]',
  white: 'text-white hover:text-[#EAF4F9]',
  royal: 'text-[#246DB0] hover:text-[#183B59]',
  copper: 'text-[#C48657] hover:text-[#183B59]',
};

const SIZE_CLASSES: Record<NonNullable<BorderlessCtaProps['size']>, string> = {
  sm: 'text-xs sm:text-sm',
  md: 'text-sm sm:text-base',
  lg: 'text-base sm:text-lg',
};

export const BorderlessCta: React.FC<BorderlessCtaProps> = ({
  label,
  onClick,
  href,
  type = 'button',
  disabled = false,
  tone = 'navy',
  size = 'md',
  className = '',
}) => {
  const classes = `cta-borderless whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#29B9C8] ${TONE_CLASSES[tone]} ${SIZE_CLASSES[size]} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick && !isExternal && !href.startsWith('tel:')) {
            e.preventDefault();
            onClick();
          }
        }}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        <span>{label}</span>
        <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      <span>{label}</span>
      <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
    </button>
  );
};
