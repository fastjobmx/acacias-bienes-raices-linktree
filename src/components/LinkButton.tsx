import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "whatsapp" | "social" | "tiktok";
  className?: string;
  disabled?: boolean;
}

export const LinkButton = ({ 
  href, 
  children, 
  icon, 
  variant = "primary",
  className,
  disabled = false
}: LinkButtonProps) => {
  const handleClick = () => {
    if (!disabled) {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-gradient-to-r from-brand-fire via-brand-primary to-brand-gold text-white border-2 border-brand-gold/40 shadow-nuclear hover:shadow-mega animate-nuclear-glow";
      case "secondary":
        return "bg-gradient-to-r from-brand-emerald via-brand-secondary to-brand-emerald text-white border-2 border-brand-emerald/40 shadow-ultra hover:shadow-emerald animate-nuclear-glow";
      case "whatsapp":
        return "bg-gradient-to-r from-green-500 via-green-400 to-emerald-500 text-white border-2 border-green-300/40 shadow-emerald hover:shadow-whatsapp relative before:absolute before:inset-0 before:bg-gradient-to-r before:from-green-400/20 before:via-emerald-300/15 before:to-green-500/20 before:rounded-3xl before:blur-sm hover:before:opacity-100 before:opacity-0 before:transition-opacity before:duration-500";
      case "social":
        return "bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white border-2 border-blue-400/40 shadow-premium hover:shadow-mega animate-nuclear-glow";
      case "tiktok":
        return "bg-gradient-to-r from-black via-gray-900 to-black text-white border-2 border-pink-500/60 shadow-fire hover:shadow-nuclear animate-nuclear-glow relative before:absolute before:inset-0 before:bg-gradient-to-r before:from-pink-500/20 before:via-purple-500/20 before:to-cyan-500/20 before:rounded-3xl before:blur-sm";
      default:
        return "bg-gradient-to-r from-brand-primary to-brand-gold text-white shadow-premium";
    }
  };

  return (
    <Button
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        "w-full h-20 text-sm font-bold rounded-3xl transition-all duration-700",
        "flex items-center justify-center gap-4",
        "relative overflow-hidden group transform-gpu",
        "hover:scale-105 hover:rotate-1 hover:-translate-y-2 active:scale-95",
        "backdrop-blur-sm hover:backdrop-blur-md",
        // Ultra premium shimmer effects
        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent",
        "before:translate-x-[-200%] hover:before:translate-x-[200%] before:transition-transform before:duration-1000",
        "after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/10 after:to-transparent",
        "after:translate-x-[200%] hover:after:translate-x-[-200%] after:transition-transform after:duration-1000 after:delay-300",
        getVariantStyles(),
        disabled && "opacity-60 cursor-not-allowed hover:scale-100 hover:rotate-0 hover:translate-y-0",
        className
      )}
    >
      {icon && (
        <span className="text-3xl transition-all duration-700 group-hover:scale-150 group-hover:rotate-12 filter group-hover:drop-shadow-2xl animate-particle-explosion">
          {icon}
        </span>
      )}
      
      <span className="relative z-10 text-center leading-tight font-black tracking-wide text-shadow-ultra">
        {children}
      </span>

      {/* 🎆 ULTRA MEGA PREMIUM PARTICLE EFFECTS 🎆 */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
        {/* Floating particles */}
        <div className="absolute top-4 left-8 w-3 h-3 bg-white/70 rounded-full animate-ping"></div>
        <div className="absolute bottom-6 right-12 w-2.5 h-2.5 bg-white/60 rounded-full animate-ping animation-delay-200"></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-white/50 rounded-full animate-ping animation-delay-400"></div>
        <div className="absolute bottom-4 left-1/4 w-1.5 h-1.5 bg-white/40 rounded-full animate-ping animation-delay-600"></div>
        <div className="absolute top-6 right-8 w-1 h-1 bg-white/30 rounded-full animate-ping animation-delay-800"></div>
        
        {/* WhatsApp special effects - REDUCIDOS */}
        {variant === "whatsapp" && (
          <>
            <div className="absolute top-3 left-6 w-1.5 h-1.5 bg-green-200/60 rounded-full animate-ping"></div>
            <div className="absolute bottom-4 right-8 w-1 h-1 bg-emerald-200/50 rounded-full animate-ping animation-delay-300"></div>
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-green-100/40 rounded-full animate-ping animation-delay-500"></div>
          </>
        )}
        
        {/* TikTok special effects */}
        {variant === "tiktok" && (
          <>
            <div className="absolute top-2 left-4 w-2 h-2 bg-pink-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-3 right-6 w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping animation-delay-300"></div>
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-cyan-400 rounded-full animate-ping animation-delay-500"></div>
          </>
        )}
      </div>

      {/* Ultra premium glow overlay */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm"></div>
      
      {/* Nuclear glow border */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 border-2 border-white/50 animate-nuclear-glow"></div>
      
      {/* WhatsApp special glow - REDUCIDO */}
      {variant === "whatsapp" && (
        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 border-2 border-green-300/50"></div>
      )}
      
      {/* TikTok special glow */}
      {variant === "tiktok" && (
        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 border-2 border-pink-500/70 animate-nuclear-glow"></div>
      )}
    </Button>
  );
};