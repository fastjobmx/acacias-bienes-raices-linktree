import { LinkButton } from "@/components/LinkButton";

const ReservasDelEden = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 🌟 ULTRA MEGA PREMIUM BACKGROUND 🌟 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-brand-fire/20 via-brand-gold/15 to-brand-primary/10 rounded-full blur-3xl animate-ultra-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-brand-secondary/20 via-brand-emerald/15 to-brand-fire/10 rounded-full blur-3xl animate-ultra-float animation-delay-1000"></div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 py-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-mega-entrance">
          <div className="w-32 h-32 mx-auto rounded-full glass-ultra p-3 animate-ultra-float relative z-10 mb-8">
            <div className="w-full h-full bg-gradient-to-r from-brand-fire to-brand-gold rounded-full flex items-center justify-center text-6xl">
              🦚
            </div>
          </div>
          
          <h1 className="text-5xl font-black animate-rainbow-text mb-4 tracking-wider text-shadow-mega">
            🏞️ RESERVAS DEL EDÉN
          </h1>
          <p className="text-2xl font-bold animate-gold-shimmer mb-6 text-shadow-ultra">
            🌺 Terrenos 6x12 desde $51 millones - Zona alta de Acacías 🌺
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-brand-fire via-brand-gold to-brand-secondary rounded-full mx-auto animate-nuclear-glow"></div>
        </div>

        {/* Información de Precios y Financiación */}
        <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 mb-8 animate-mega-entrance">
          <h2 className="text-4xl font-black animate-rainbow-text mb-8 text-center text-shadow-mega">
            💰 FINANCIACIÓN URBANA PREMIUM
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">💵</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">INICIAL</h3>
              <p className="text-xl font-bold">$5 millones</p>
              <p className="text-sm opacity-80">Cuota inicial fija</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">PLAZO</h3>
              <p className="text-xl font-bold">5 años</p>
              <p className="text-sm opacity-80">Cuotas mensuales</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">INTERÉS</h3>
              <p className="text-xl font-bold">0% Tasa</p>
              <p className="text-sm opacity-80">Sin intereses</p>
            </div>
          </div>
        </div>

        {/* Información Principal */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🏙️ PROYECTO URBANO
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-fire to-brand-gold rounded-full flex items-center justify-center">
                  🏔️
                </div>
                <span className="text-lg font-bold">Parte alta de Acacías</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-secondary rounded-full flex items-center justify-center">
                  📐
                </div>
                <span className="text-lg font-bold">Terrenos 6x12 metros</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-secondary to-brand-emerald rounded-full flex items-center justify-center">
                  🛣️
                </div>
                <span className="text-lg font-bold">Vías pavimentadas</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-primary rounded-full flex items-center justify-center">
                  🏗️
                </div>
                <span className="text-lg font-bold">Construcción libre</span>
              </div>
            </div>
          </div>

          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance stagger-delay-1">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🏢 SERVICIOS URBANOS
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-fire to-brand-gold rounded-full flex items-center justify-center">
                  🔥
                </div>
                <span className="text-lg font-bold">Gas natural</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-secondary rounded-full flex items-center justify-center">
                  🚰
                </div>
                <span className="text-lg font-bold">Agua de acueducto veredal</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-secondary to-brand-emerald rounded-full flex items-center justify-center">
                  🚽
                </div>
                <span className="text-lg font-bold">Alcantarillado</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-primary rounded-full flex items-center justify-center">
                  📋
                </div>
                <span className="text-lg font-bold">Escrituras públicas individuales</span>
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
              <span className="text-2xl">🏞️</span> <strong>Reservas del Edén</strong> es un proyecto urbano ubicado en la parte alta de Acacías, con terrenos de 6x12 metros desde $51 millones, con inicial de $5 millones y saldo a 5 años en cuotas mensuales.
            </p>
            <p>
              <span className="text-2xl">🏙️</span> Este desarrollo premium será entregado completamente urbanizado con vías pavimentadas, gas natural, alcantarillado y agua de acueducto veredal, garantizando todos los servicios urbanos modernos.
            </p>
            <p>
              <span className="text-2xl">🏗️</span> Ofrece total libertad de construcción y cada lote incluye escrituras públicas individuales, brindando máxima seguridad jurídica en tu inversión.
            </p>
            <p>
              <span className="text-2xl">💎</span> Con 0% tasa de interés, es la oportunidad perfecta para adquirir tu lote urbano en una de las zonas más valorizada de Acacías, ideal para vivienda o inversión comercial.
            </p>
          </div>
        </div>

        {/* Botones de Contacto */}
        <div className="space-y-6 animate-mega-entrance stagger-delay-3">
          <LinkButton
            href="https://wa.me/573132574573?text=Hola, estoy interesado en Reservas del Edén - Terrenos urbanos 6x12 desde $51 millones"
            variant="whatsapp"
            className="h-20 text-lg font-bold rounded-3xl w-full"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="text-3xl">📞</span>
              <div className="text-center">
                <div className="font-black text-xl">CONTACTAR AHORA</div>
                <div className="text-sm opacity-90">Asesoría urbana especializada</div>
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

export default ReservasDelEden;