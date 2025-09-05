import React, { useEffect } from 'react';
import { cn } from '../../utils/cn';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  className?: string;
  overlayClassName?: string;
  centered?: boolean;
  scrollBehavior?: 'inside' | 'outside';
  variant?: 'default' | 'blur' | 'dark';
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  className,
  overlayClassName,
  centered = true,
  scrollBehavior = 'inside',
  variant = 'default',
}) => {
  // Fechar modal com ESC
  useEffect(() => {
    if (!closeOnEscape) return;
    
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose, closeOnEscape]);
  
  // Prevenir scroll do body quando modal está aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  const sizes = {
    xs: 'max-w-xs',
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    '2xl': 'max-w-6xl',
    full: 'max-w-full mx-4',
  };
  
  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose();
    }
  };
  
  const overlayVariants = {
    default: 'bg-black/50',
    blur: 'bg-black/30 backdrop-blur-sm',
    dark: 'bg-black/70',
  };
  
  const modalVariants = {
    default: 'bg-white border border-gray-200',
    blur: 'bg-white/95 backdrop-blur-md border border-white/20',
    dark: 'bg-gray-900 border border-gray-700 text-white',
  };
  
  const centeringClass = centered ? 'items-center justify-center' : 'items-start justify-center pt-16';
  const scrollClass = scrollBehavior === 'outside' ? 'overflow-y-auto' : '';

  return (
    <div className={cn('fixed inset-0 z-50 flex', centeringClass, scrollClass)}>
      {/* Overlay */}
      <div 
        className={cn(
          'fixed inset-0 transition-all duration-300',
          overlayVariants[variant],
          overlayClassName
        )}
        onClick={handleOverlayClick}
        aria-hidden="true"
      />
      
      {/* Modal Content */}
      <div 
        className={cn(
          'relative rounded-2xl shadow-2xl transition-all duration-300 transform',
          scrollBehavior === 'inside' ? 'max-h-[90vh] overflow-hidden' : 'my-8',
          sizes[size],
          modalVariants[variant],
          'animate-in fade-in-0 zoom-in-95 duration-300',
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Header */}
        {(title || subtitle || showCloseButton) && (
          <div className={cn(
            'flex items-start justify-between p-6',
            variant === 'dark' ? 'border-b border-gray-700' : 'border-b border-gray-200'
          )}>
            <div className="flex-1 pr-4">
              {title && (
                <h2 id="modal-title" className={cn(
                  'text-2xl font-bold leading-tight',
                  variant === 'dark' ? 'text-white' : 'text-gray-900'
                )}>
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className={cn(
                  'mt-2 text-sm font-medium',
                  variant === 'dark' ? 'text-gray-300' : 'text-gray-600'
                )}>
                  {subtitle}
                </p>
              )}
            </div>
            
            {showCloseButton && (
              <button
                onClick={onClose}
                className={cn(
                  'flex-shrink-0 p-2 rounded-lg transition-all duration-200 hover:scale-105',
                  variant === 'dark' 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                )}
                aria-label="Fechar modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
        
        {/* Body */}
        <div className={cn(
          'p-6',
          scrollBehavior === 'inside' ? 'overflow-y-auto max-h-[calc(90vh-120px)]' : '',
          variant === 'dark' ? 'text-gray-100' : 'text-gray-700'
        )}>
          {children}
        </div>
      </div>
    </div>
  );
};

// Subcomponentes do Modal
export interface ModalHeaderProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'dark';
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({ children, className, variant = 'default' }) => {
  return (
    <div className={cn(
      'pb-6 border-b',
      variant === 'dark' ? 'border-gray-700' : 'border-gray-200',
      className
    )}>
      {children}
    </div>
  );
};

export interface ModalBodyProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'dark';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
}

export const ModalBody: React.FC<ModalBodyProps> = ({ children, className, variant = 'default', spacing = 'md' }) => {
  const spacingClasses = {
    none: '',
    sm: 'py-3',
    md: 'py-6',
    lg: 'py-8',
  };
  
  return (
    <div className={cn(
      spacingClasses[spacing],
      variant === 'dark' ? 'text-gray-100' : 'text-gray-700',
      className
    )}>
      {children}
    </div>
  );
};

export interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'dark';
  justify?: 'start' | 'center' | 'end' | 'between';
}

export const ModalFooter: React.FC<ModalFooterProps> = ({ children, className, variant = 'default', justify = 'end' }) => {
  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  };
  
  return (
    <div className={cn(
      'pt-6 border-t flex items-center gap-4',
      variant === 'dark' ? 'border-gray-700' : 'border-gray-200',
      justifyClasses[justify],
      className
    )}>
      {children}
    </div>
  );
};

export default Modal;