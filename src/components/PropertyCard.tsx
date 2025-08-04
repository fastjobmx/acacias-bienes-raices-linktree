import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  name: string;
  href: string;
  className?: string;
}

export const PropertyCard = ({ name, href, className }: PropertyCardProps) => {
  const handleClick = () => {
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card
      onClick={handleClick}
      className={cn(
        "p-6 cursor-pointer transition-all duration-500 hover:scale-102",
        "bg-white/95 border border-brand-primary/15",
        "hover:shadow-premium hover:shadow-gold",
        "glass-strong relative overflow-hidden group shadow-soft",
        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-brand-primary/8 before:to-transparent",
        "before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700",
        "after:absolute after:top-0 after:left-0 after:w-full after:h-1 after:bg-gradient-to-r after:from-brand-primary after:via-brand-gold after:to-brand-secondary",
        "after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500 after:origin-left",
        "active:scale-95 transform-gpu",
        "hover:rotate-1 hover:-translate-y-2",
        "rounded-2xl",
        className
      )}
    >
      {/* Ultra Premium Background Decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-brand-primary/12 via-brand-gold/8 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-125 transition-transform duration-500"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-brand-secondary/10 via-brand-green-light/6 to-transparent rounded-full translate-y-12 -translate-x-12 group-hover:scale-110 transition-transform duration-500"></div>
      
      <div className="flex items-center justify-between relative z-10">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-brand-accent mb-2 group-hover:text-gradient-gold transition-all duration-300 tracking-wide">
            {name}
          </h3>
          <p className="text-sm text-brand-accent/70 group-hover:text-brand-primary transition-colors duration-300 font-medium">
            📍 Ver detalles del lote premium
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs text-brand-accent/50 group-hover:text-brand-secondary transition-colors duration-300">
            <span className="w-2 h-2 bg-brand-secondary rounded-full animate-pulse"></span>
            <span className="font-semibold">Disponible ahora</span>
          </div>
        </div>
        <div className="text-4xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 filter group-hover:drop-shadow-lg ml-4">
          🏡
        </div>
      </div>
      
      {/* Premium Floating Particles */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute top-4 left-8 w-1.5 h-1.5 bg-brand-primary/50 rounded-full animate-ping"></div>
        <div className="absolute bottom-6 right-12 w-1 h-1 bg-brand-secondary/40 rounded-full animate-ping animation-delay-300"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-brand-gold/40 rounded-full animate-ping animation-delay-500"></div>
      </div>

      {/* Premium Shine Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 via-transparent to-brand-primary/5 rounded-2xl"></div>
      </div>
    </Card>
  );
};