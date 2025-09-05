import React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'warning' | 'gradient';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'md', 
    isLoading = false,
    leftIcon,
    rightIcon,
    rounded = 'md',
    shadow = 'md',
    children, 
    disabled,
    ...props 
  }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]';
    
    const variants = {
      primary: 'text-white shadow-lg hover:shadow-xl focus:ring-2 focus:ring-yellow-400 border-0',
      secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-800 shadow-md hover:shadow-lg focus:ring-gray-500 border border-gray-200',
      outline: 'border-2 text-yellow-600 hover:bg-yellow-50 focus:ring-yellow-500 bg-white',
      ghost: 'text-yellow-600 hover:bg-yellow-50 hover:text-yellow-700 focus:ring-yellow-500',
      danger: 'bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl focus:ring-red-500 border border-red-500',
      success: 'bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl focus:ring-green-500 border border-green-500',
      warning: 'bg-yellow-500 hover:bg-yellow-600 text-white shadow-lg hover:shadow-xl focus:ring-yellow-500 border border-yellow-500',
      gradient: 'text-white shadow-lg hover:shadow-xl focus:ring-2 focus:ring-yellow-400 border-0',
    };
    
    const sizes = {
      xs: 'px-2 py-1 text-xs gap-1',
      sm: 'px-3 py-2 text-sm gap-2',
      md: 'px-6 py-3 text-base gap-2',
      lg: 'px-8 py-4 text-lg gap-3',
      xl: 'px-10 py-5 text-xl gap-4',
    };
    
    const roundedStyles = {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-lg',
      lg: 'rounded-xl',
      full: 'rounded-full',
    };
    
    const shadowStyles = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
    };

    const getButtonStyle = () => {
      const baseStyle: React.CSSProperties = {};
      
      if (variant === 'primary') {
        return {
          background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)',
          transition: 'all 0.3s ease',
        };
      }
      
      if (variant === 'gradient') {
        return {
          background: 'linear-gradient(90deg, #F2DB96 0%, #CC990C 100%)',
          transition: 'all 0.3s ease',
        };
      }
      
      if (variant === 'outline') {
        return {
          borderColor: '#CC990C',
          borderWidth: '2px',
        };
      }
      
      return baseStyle;
    };
    
    return (
      <button
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          roundedStyles[rounded],
          shadowStyles[shadow],
          className
        )}
        style={{
          ...getButtonStyle(),
          ...(props.style || {})
        }}
        onMouseEnter={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.background = 'linear-gradient(135deg, #E2D3B4 0%, #AC8F6D 100%)';
          } else if (variant === 'gradient') {
            e.currentTarget.style.background = 'linear-gradient(90deg, #CC990C 0%, #F2DB96 100%)';
          }
          props.onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.background = 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)';
          } else if (variant === 'gradient') {
            e.currentTarget.style.background = 'linear-gradient(90deg, #F2DB96 0%, #CC990C 100%)';
          }
          props.onMouseLeave?.(e);
        }}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Carregando...
          </>
        ) : (
          <>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;