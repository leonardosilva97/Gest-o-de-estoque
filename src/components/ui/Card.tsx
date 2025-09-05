import React from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outlined' | 'elevated' | 'gradient' | 'glass' | 'bordered';
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hover?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'md', rounded = 'lg', shadow = 'md', hover = false, children, ...props }, ref) => {
    const baseClasses = 'bg-white border transition-all duration-300';
    
    const variants = {
      default: 'border-gray-200 bg-white',
      outlined: 'border-2 border-brand-300 bg-white',
      elevated: 'border-gray-100 bg-white shadow-lg hover:shadow-xl',
      gradient: 'border-0 bg-gradient-to-br from-brand-50 to-gold-50',
      glass: 'border-white/20 bg-white/80 backdrop-blur-sm',
      bordered: 'border-2 border-gray-300 bg-white',
    };
    
    const paddings = {
      none: '',
      xs: 'p-2',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
      xl: 'p-10',
    };
    
    const roundedStyles = {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      '2xl': 'rounded-2xl',
    };
    
    const shadowStyles = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
    };
    
    const hoverEffect = hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';
    
    return (
      <div
        ref={ref}
        className={cn(
          baseClasses,
          variants[variant],
          paddings[padding],
          roundedStyles[rounded],
          shadowStyles[shadow],
          hoverEffect,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

// Subcomponentes do Card
export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, title, subtitle, icon, action, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('flex items-start justify-between pb-6 border-b border-gray-100', className)}
        {...props}
      >
        <div className="flex items-start space-x-3">
          {icon && (
            <div className="flex-shrink-0 w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600">
              {icon}
            </div>
          )}
          <div className="flex flex-col space-y-1">
            {title && (
              <h3 className="text-xl font-bold leading-tight tracking-tight text-gray-900">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm font-medium text-gray-500">
                {subtitle}
              </p>
            )}
            {children}
          </div>
        </div>
        {action && (
          <div className="flex-shrink-0">
            {action}
          </div>
        )}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: 'none' | 'sm' | 'md' | 'lg';
}

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, spacing = 'md', ...props }, ref) => {
    const spacingClasses = {
      none: '',
      sm: 'py-3',
      md: 'py-6',
      lg: 'py-8',
    };
    
    return (
      <div
        ref={ref}
        className={cn('text-gray-700 leading-relaxed', spacingClasses[spacing], className)}
        {...props}
      />
    );
  }
);

CardContent.displayName = 'CardContent';

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  border?: boolean;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, justify = 'end', border = true, ...props }, ref) => {
    const justifyClasses = {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
    };
    
    const borderClass = border ? 'border-t border-gray-100 pt-6' : 'pt-4';
    
    return (
      <div
        ref={ref}
        className={cn('flex items-center gap-3', justifyClasses[justify], borderClass, className)}
        {...props}
      />
    );
  }
);

CardFooter.displayName = 'CardFooter';

export default Card;