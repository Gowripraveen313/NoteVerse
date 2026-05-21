import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { bentoCardVariants } from '../../lib/motion';

/**
 * BentoCard Component
 * Reusable bento-style card with optional glow, hover animation, and size variants
 */
const BentoCard = ({ 
  children, 
  className, 
  size = '1x1', 
  glowColor, 
  onClick, 
  delay = 0 
}) => {
  const sizeClasses = {
    '1x1': 'col-span-1 row-span-1',
    '2x1': 'col-span-1 md:col-span-2 row-span-1',
    '1x2': 'col-span-1 row-span-2',
    '2x2': 'col-span-1 md:col-span-2 row-span-2',
  };

  const glowStyles = glowColor ? {
    boxShadow: `0 0 0 1px rgba(255,255,255,0.05), 0 10px 40px -10px ${glowColor}20`,
  } : {};

  return (
    <motion.div
      variants={bentoCardVariants}
      initial="initial"
      animate="animate"
      whileHover={onClick ? "hover" : undefined}
      transition={{ delay }}
      onClick={onClick}
      style={glowStyles}
      className={cn(
        "glass-panel p-6 relative overflow-hidden group transition-all duration-300",
        sizeClasses[size],
        onClick && "cursor-pointer hover:border-white/20",
        className
      )}
    >
      {/* Optional ambient background glow on hover if color provided */}
      {glowColor && (
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% -20%, ${glowColor}, transparent 70%)` }}
        />
      )}
      
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
};

export default BentoCard;
