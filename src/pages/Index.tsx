import { LinkButton } from "@/components/LinkButton";

const Index = () => {
  const links = [
    {
      title: "🌐 SITIO WEB OFICIAL",
      href: "https://acaciasbienesraices.rapidsitepro.com/",
      variant: "primary" as const,
      description: "🚀 Descubre todas nuestras propiedades 🚀",
      emoji: "🏢"
    },
    {
      title: "🌳 ACACIAS REAL LUXURY",
      href: "/acacias-real-luxury",
      variant: "secondary" as const,
      description: "💎 Lotes de lujo en paraíso natural 💎",
      emoji: "🌳"
    },
    {
      title: "🌿 BOSQUES DE ALKALÍ",
      href: "/bosques-de-alkali",
      variant: "secondary" as const,
      description: "🍃 Naturaleza y tranquilidad infinita 🍃",
      emoji: "🦋"
    },
    {
      title: "🏞️ RESERVAS DEL EDÉN",
      href: "/reservas-del-eden",
      variant: "secondary" as const,
      description: "🌺 Tu paraíso personal te espera 🌺",
      emoji: "🦚"
    },
    {
      title: "🌾 SÁBANA REAL LUXURY",
      href: "/sabana-real-luxury",
      variant: "secondary" as const,
      description: "🌅 Amplios espacios de ensueño 🌅",
      emoji: "🦌"
    },
    {
      title: "🏰 VERSALLES EXCLUSIVE",
      href: "/versalles-exclusive",
      variant: "secondary" as const,
      description: "👑 Elegancia y distinción real 👑",
      emoji: "🏛️"
    },
    {
      title: "💬 WHATSAPP PRINCIPAL",
      href: "https://wa.me/573132574573",
      variant: "whatsapp" as const,
      description: "⚡ Contacto directo ultra rápido ⚡",
      emoji: "📞"
    },
    {
      title: "📱 WHATSAPP SECUNDARIO",
      href: "https://wa.me/573227597180",
      variant: "whatsapp" as const,
      description: "🎯 Asesoría personalizada exclusiva 🎯",
      emoji: "💼"
    },
    {
      title: "🎵 TIKTOK OFICIAL",
      href: "https://www.tiktok.com/@cancer0219?_t=ZS-8yM1Zf9ICa0&_r=1",
      variant: "tiktok" as const,
      description: "🔥 Contenido viral de propiedades 🔥",
      emoji: "🎬"
    },
    {
      title: "📘 FACEBOOK OFICIAL",
      href: "https://www.facebook.com/profile.php?id=100087360983830",
      variant: "social" as const,
      description: "👥 Únete a nuestra comunidad VIP 👥",
      emoji: "💙"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 🌟 ULTRA MEGA PREMIUM BACKGROUND 🌟 */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating mega orbs */}
        <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-brand-primary/20 via-brand-gold/15 to-brand-fire/10 rounded-full blur-3xl animate-ultra-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-brand-secondary/20 via-brand-emerald/15 to-brand-secondary/10 rounded-full blur-3xl animate-ultra-float animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-brand-gold/15 via-brand-platinum/10 to-brand-diamond/5 rounded-full blur-2xl animate-ultra-float animation-delay-2000"></div>
        
        {/* Premium light beams */}
        <div className="absolute top-0 left-1/4 w-2 h-full bg-gradient-to-b from-brand-primary/10 via-brand-gold/5 to-transparent transform rotate-12 animate-particle-explosion"></div>
        <div className="absolute top-0 right-1/4 w-2 h-full bg-gradient-to-b from-brand-secondary/10 via-brand-emerald/5 to-transparent transform rotate-[-12deg] animate-particle-explosion animation-delay-1000"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-brand-gold rounded-full animate-nuclear-glow"></div>
        <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-brand-emerald rounded-full animate-nuclear-glow animation-delay-500"></div>
        <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-brand-fire rounded-full animate-nuclear-glow animation-delay-1500"></div>
      </div>

      <div className="container max-w-md mx-auto px-6 py-16 relative z-10">
        {/* 💎 ULTRA MEGA PREMIUM PROFILE SECTION 💎 */}
        <div className="text-center mb-16 animate-mega-entrance">
          {/* Ultra Premium Profile Image */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-gold to-brand-fire rounded-full blur-2xl opacity-60 animate-nuclear-glow scale-125"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-secondary via-brand-emerald to-brand-secondary rounded-full blur-xl opacity-40 animate-nuclear-glow animation-delay-1000 scale-110"></div>
            
            <div className="w-32 h-32 mx-auto rounded-full glass-ultra p-3 animate-ultra-float relative z-10">
              <img 
                src="/lovable-uploads/e4bef0bd-01c6-4cae-b5af-c8066db30272.png" 
                alt="A.N Bienes Raíces"
                className="w-full h-full object-contain filter drop-shadow-2xl"
              />
            </div>
            
            {/* Floating premium badges */}
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center text-white text-sm font-bold animate-particle-explosion">
              ✨
            </div>
            <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-secondary rounded-full flex items-center justify-center text-white text-sm font-bold animate-particle-explosion animation-delay-500">
              💎
            </div>
          </div>
          
          {/* Ultra Premium Profile Info */}
          <h1 className="text-4xl font-black animate-rainbow-text mb-4 animate-mega-scale stagger-delay-1 tracking-wider text-shadow-mega">
            A.N BIENES RAÍCES
          </h1>
          <p className="text-xl font-bold animate-gold-shimmer mb-3 animate-mega-scale stagger-delay-2 text-shadow-ultra">
            INVERSIONES DE LOS LLANOS
          </p>
          <p className="text-lg font-semibold animate-emerald-pulse animate-mega-scale stagger-delay-3">
            🚀 TU FUTURO PREMIUM COMIENZA AQUÍ 🚀
          </p>
          
          {/* Ultra premium divider */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-brand-primary to-brand-gold rounded-full animate-nuclear-glow"></div>
            <div className="w-4 h-4 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full animate-particle-explosion"></div>
            <div className="w-16 h-1 bg-gradient-to-r from-brand-gold via-brand-secondary to-transparent rounded-full animate-nuclear-glow"></div>
          </div>
        </div>

        {/* 🔥 ULTRA MEGA PREMIUM LINKS SECTION 🔥 */}
        <div className="space-y-6">
          {links.map((link, index) => (
            <div 
              key={index} 
              className={`animate-ultra-slide stagger-delay-${Math.min(index + 1, 8)}`}
            >
              <LinkButton
                href={link.href}
                variant={link.variant}
                className="h-20 text-sm font-bold rounded-3xl hover-mega glass-ultra border-2 relative overflow-hidden group"
              >
                <div className="flex items-center justify-between w-full px-4">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl animate-particle-explosion">
                      {link.emoji}
                    </div>
                    <div className="text-left">
                      <div className="font-black text-base tracking-wide text-shadow-ultra">
                        {link.title}
                      </div>
                      <div className="text-xs opacity-90 font-semibold">
                        {link.description}
                      </div>
                    </div>
                  </div>
                  <div className="text-2xl opacity-70 group-hover:scale-125 transition-transform duration-500">
                    ➤
                  </div>
                </div>
                
                {/* Ultra premium hover particles */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute top-4 left-8 w-2 h-2 bg-white/60 rounded-full animate-ping"></div>
                  <div className="absolute bottom-6 right-12 w-1.5 h-1.5 bg-white/50 rounded-full animate-ping animation-delay-300"></div>
                  <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping animation-delay-500"></div>
                </div>
              </LinkButton>
            </div>
          ))}
        </div>

        {/* 🌟 ULTRA MEGA PREMIUM FOOTER 🌟 */}
        <div className="text-center mt-16 animate-mega-entrance stagger-delay-8">
          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 relative overflow-hidden">
            {/* Premium background pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/10 via-brand-gold/5 to-brand-secondary/10 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center animate-nuclear-glow">
                  👑
                </div>
                <p className="text-2xl font-black animate-rainbow-text tracking-wider text-shadow-mega">
                  © 2025 A.N BIENES RAÍCES
                </p>
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-secondary rounded-full flex items-center justify-center animate-nuclear-glow">
                  💎
                </div>
              </div>
              <p className="text-lg font-bold animate-gold-shimmer mb-3 text-shadow-ultra">
                INVERSIONES DE LOS LLANOS
              </p>
              <p className="text-sm font-semibold animate-emerald-pulse">
                🏆 CONSTRUYENDO EL FUTURO, LOTE POR LOTE 🏆
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
