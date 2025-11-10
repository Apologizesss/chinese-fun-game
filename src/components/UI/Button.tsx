// Button Component
// คอมโพเนนต์ปุ่มที่ใช้งานง่ายและรองรับมือถือ

import React from 'react';
import { motion } from 'framer-motion';

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  animate?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  className = '',
  type = 'button',
  animate = true,
}) => {
  // Base styles - Mobile First
  const baseStyles =
    'inline-flex items-center justify-center font-thai font-semibold rounded-xl transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none select-none touch-manipulation';

  // Variant styles
  const variantStyles = {
    primary:
      'bg-gradient-chinese text-white shadow-chinese hover:shadow-xl hover:brightness-110 focus:ring-chinese-red',
    secondary:
      'bg-gradient-to-r from-gold-400 to-gold-500 text-white shadow-gold hover:shadow-xl hover:brightness-110 focus:ring-gold-400',
    success:
      'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg hover:shadow-xl hover:brightness-110 focus:ring-green-500',
    danger:
      'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg hover:shadow-xl hover:brightness-110 focus:ring-red-500',
    outline:
      'bg-white border-2 border-chinese-red text-chinese-red hover:bg-chinese-red hover:text-white focus:ring-chinese-red',
    ghost:
      'bg-transparent text-chinese-red hover:bg-chinese-red/10 focus:ring-chinese-red',
  };

  // Size styles - Mobile First (larger touch targets)
  const sizeStyles = {
    sm: 'text-sm px-4 py-2 min-h-[40px]',
    md: 'text-base px-6 py-3 min-h-[48px]',
    lg: 'text-lg px-8 py-4 min-h-[56px]',
    xl: 'text-xl px-10 py-5 min-h-[64px]',
  };

  // Width style
  const widthStyle = fullWidth ? 'w-full' : '';

  // Combined styles
  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle} ${className}`;

  // Animation variants
  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  };

  const buttonContent = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="mr-2 flex-shrink-0">{icon}</span>
      )}
      <span className="flex-1 text-center">{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="ml-2 flex-shrink-0">{icon}</span>
      )}
    </>
  );

  if (animate && !disabled) {
    return (
      <motion.button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={combinedStyles}
        variants={buttonVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        transition={{ duration: 0.2 }}
      >
        {buttonContent}
      </motion.button>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
    >
      {buttonContent}
    </button>
  );
};

export default Button;
