import { LinkButton } from "@/components/LinkButton";

const SabanaRealLuxury = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 🌟 ULTRA MEGA PREMIUM BACKGROUND 🌟 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-brand-gold/20 via-brand-fire/15 to-brand-secondary/10 rounded-full blur-3xl animate-ultra-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-brand-primary/20 via-brand-emerald/15 to-brand-gold/10 rounded-full blur-3xl animate-ultra-float animation-delay-1000"></div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 py-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-mega-entrance">
          <div className="w-32 h-32 mx-auto rounded-full glass-ultra p-3 animate-ultra-float relative z-10 mb-8">
            <div className="w-full h-full bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center text-6xl">
              🦌
            </div>
          </div>
          
          <h1 className="text-5xl font-black animate-rainbow-text mb-4 tracking-wider text-shadow-mega">
            🌾 SÁBANA REAL LUXURY
          </h1>
          <p className="text-2xl font-bold animate-gold-shimmer mb-6 text-shadow-ultra">
            🌅 Vereda Montelibano - Terrenos 7x14 desde $14 millones 🌅
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-brand-gold via-brand-fire to-brand-primary rounded-full mx-auto animate-nuclear-glow"></div>
        </div>

        {/* Información de Precios y Financiación */}
        <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 mb-8 animate-mega-entrance">
          <h2 className="text-4xl font-black animate-rainbow-text mb-8 text-center text-shadow-mega">
            💰 FINANCIACIÓN SIN INTERESES
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">💵</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">INICIAL</h3>
              <p className="text-xl font-bold">20% del valor</p>
              <p className="text-sm opacity-80">Desde $2.8 millones</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">PLAZO</h3>
              <p className="text-xl font-bold">24 meses</p>
              <p className="text-sm opacity-80">Cuotas cómodas</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">INTERÉS</h3>
              <p className="text-xl font-bold">0% Tasa</p>
              <p className="text-sm opacity-80">Sin intereses</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">RESERVA</h3>
              <p className="text-xl font-bold">$500 mil</p>
              <p className="text-sm opacity-80">por 20 días</p>
            </div>
          </div>
        </div>

        {/* Información Principal */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🌾 UBICACIÓN ESTRATÉGICA
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center">
                  📍
                </div>
                <span className="text-lg font-bold">Vereda Montelibano</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-fire to-brand-secondary rounded-full flex items-center justify-center">
                  🚗
                </div>
                <span className="text-lg font-bold">7 km del parque principal</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-secondary to-brand-emerald rounded-full flex items-center justify-center">
                  📐
                </div>
                <span className="text-lg font-bold">Terrenos 7x14 metros</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-primary rounded-full flex items-center justify-center">
                  📋
                </div>
                <span className="text-lg font-bold">Documentos por subdivisión</span>
              </div>
            </div>
          </div>

          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance stagger-delay-1">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🏇 AMENIDADES CAMPESTRES
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center">
                  🚪
                </div>
                <span className="text-lg font-bold">Hermosa portería</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-fire to-brand-secondary rounded-full flex items-center justify-center">
                  🛣️
                </div>
                <span className="text-lg font-bold">Vías embalastradas</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-secondary to-brand-emerald rounded-full flex items-center justify-center">
                  ⚽
                </div>
                <span className="text-lg font-bold">Parques y canchas múltiples</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-primary rounded-full flex items-center justify-center">
                  🍖
                </div>
                <span className="text-lg font-bold">Zona BBQ y kiosco</span>
              </div>
            </div>
          </div>
        </div>

        {/* Descripción Detallada */}
        <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 mb-16 animate-mega-entrance stagger-delay-2">
          <h2 className="text-4xl font-black animate-rainbow-text mb-8 text-center text-shadow-mega">
            🌟 DESCRIPCIÓN COMPLETA
          </h2>
          <div className="text-lg leading-relaxed space-y-6">
            <p className="font-semibold">
              <span className="text-2xl">🌾</span> <strong>Sábana Real</strong> está ubicado en la vereda Montelibano a 7 km del parque principal de Acacías, con terrenos de 7x14 metros desde $14 millones.
            </p>
            <p>
              <span className="text-2xl">💰</span> Financiación sin intereses: inicial del 20% del valor y el 80% restante para pagarse en cómodas cuotas de 24 meses sin ningún tipo de interés.
            </p>
            <p>
              <span className="text-2xl">🏗️</span> Se entrega con hermosa portería, vías embalastradas, parques y canchas múltiples, zona BBQ, kiosco y zonas verdes. Diseño de construcción libre.
            </p>
            <p>
              <span className="text-2xl">📋</span> Cuenta con documentos por subdivisión por cuadras. Para financiar se gestiona promesa de compra y venta con firmas autenticadas ante notaría. Requiere pozo séptico industrial certificado. Puedes apartar el lote que más te guste con $500,000 por 20 días.
            </p>
          </div>
        </div>

        {/* Botones de Contacto */}
        <div className="space-y-6 animate-mega-entrance stagger-delay-3">
          <LinkButton
            href="https://wa.me/573132574573?text=Hola, estoy interesado en Sábana Real - Terrenos 7x14 desde $14 millones"
            variant="whatsapp"
            className="h-20 text-lg font-bold rounded-3xl w-full"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="text-3xl">📞</span>
              <div className="text-center">
                <div className="font-black text-xl">CONTACTAR AHORA</div>
                <div className="text-sm opacity-90">Asesoría campestre especializada</div>
              </div>
            </div>
          </LinkButton>

          <LinkButton
            href="/"
            variant="secondary"
            className="h-16 text-lg font-bold rounded-3xl w-full"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="text-2xl">🏠</span>
              <span>VOLVER AL INICIO</span>
            </div>
          </LinkButton>
        </div>
      </div>
    </div>
  );
};

export default SabanaRealLuxury;