import { LinkButton } from "@/components/LinkButton";

const AcaciasRealLuxury = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 🌟 ULTRA MEGA PREMIUM BACKGROUND 🌟 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-brand-primary/20 via-brand-gold/15 to-brand-fire/10 rounded-full blur-3xl animate-ultra-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-brand-secondary/20 via-brand-emerald/15 to-brand-secondary/10 rounded-full blur-3xl animate-ultra-float animation-delay-1000"></div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 py-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-mega-entrance">
          <div className="w-32 h-32 mx-auto rounded-full glass-ultra p-3 animate-ultra-float relative z-10 mb-8">
            <div className="w-full h-full bg-gradient-to-r from-brand-primary to-brand-gold rounded-full flex items-center justify-center text-6xl">
              🌳
            </div>
          </div>
          
          <h1 className="text-5xl font-black animate-rainbow-text mb-4 tracking-wider text-shadow-mega">
            🌳 ACACIAS REAL LUXURY
          </h1>
          <p className="text-2xl font-bold animate-gold-shimmer mb-6 text-shadow-ultra">
            💎 La Floresta - Terrenos 7x14 desde $10 millones 💎
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-brand-primary via-brand-gold to-brand-secondary rounded-full mx-auto animate-nuclear-glow"></div>
        </div>

        {/* Información de Precios y Financiación */}
        <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 mb-8 animate-mega-entrance">
          <h2 className="text-4xl font-black animate-rainbow-text mb-8 text-center text-shadow-mega">
            💰 FINANCIACIÓN LA FLORESTA
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">💵</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">INICIAL</h3>
              <p className="text-xl font-bold">20% del valor</p>
              <p className="text-sm opacity-80">Desde $2 millones</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">PLAZO</h3>
              <p className="text-xl font-bold">18 meses</p>
              <p className="text-sm opacity-80">Cuotas fijas</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">UBICACIÓN</h3>
              <p className="text-xl font-bold">18 minutos</p>
              <p className="text-sm opacity-80">de Acacías</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">RESERVA</h3>
              <p className="text-xl font-bold">$20 mil</p>
              <p className="text-sm opacity-80">por 20 días</p>
            </div>
          </div>
        </div>

        {/* Información Principal */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🏞️ CARACTERÍSTICAS PREMIUM
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center">
                  📏
                </div>
                <span className="text-lg font-bold">Terrenos 7x14 metros</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-secondary rounded-full flex items-center justify-center">
                  🚪
                </div>
                <span className="text-lg font-bold">Hermosa portería bidireccional</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-primary to-brand-gold rounded-full flex items-center justify-center">
                  🛣️
                </div>
                <span className="text-lg font-bold">Vías embalastradas</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-fire to-brand-primary rounded-full flex items-center justify-center">
                  💡
                </div>
                <span className="text-lg font-bold">Luz y agua sobre las vías</span>
              </div>
            </div>
          </div>

          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance stagger-delay-1">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🎯 AMENIDADES COMPLETAS
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center">
                  🎮
                </div>
                <span className="text-lg font-bold">Parques infantiles</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-secondary rounded-full flex items-center justify-center">
                  ⚽
                </div>
                <span className="text-lg font-bold">Canchas múltiples</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-primary to-brand-gold rounded-full flex items-center justify-center">
                  🍖
                </div>
                <span className="text-lg font-bold">Zona BBQ y kiosco</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-fire to-brand-primary rounded-full flex items-center justify-center">
                  🚗
                </div>
                <span className="text-lg font-bold">Parqueo para visitantes</span>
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
              <span className="text-2xl">🌳</span> <strong>La Floresta</strong> ofrece terrenos de 7x14 metros desde $10 millones, ubicado a solo 18 minutos de Acacías en la vereda Montelibano (8 km de distancia).
            </p>
            <p>
              <span className="text-2xl">🏗️</span> El proyecto será entregado con una hermosa portería bidireccional, vías embalastradas, luz y agua sobre las vías, garantizando infraestructura completa desde el inicio.
            </p>
            <p>
              <span className="text-2xl">🎯</span> Incluye zonas sociales como parques infantiles, canchas múltiples, zona BBQ, kiosco y parqueo para visitantes, con diseño de construcción libre.
            </p>
            <p>
              <span className="text-2xl">📋</span> Al financiar se realiza promesa de compra y venta con firmas autenticadas ante notaría. Al culminar el pago se gestiona escritura pública. Puedes apartar tu terreno favorito por solo $20,000 por máximo 20 días.
            </p>
          </div>
        </div>

        {/* Botones de Contacto */}
        <div className="space-y-6 animate-mega-entrance stagger-delay-3">
          <LinkButton
            href="https://wa.me/573132574573?text=Hola, estoy interesado en La Floresta - Terrenos 7x14 desde $10 millones"
            variant="whatsapp"
            className="h-20 text-lg font-bold rounded-3xl w-full"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="text-3xl">📞</span>
              <div className="text-center">
                <div className="font-black text-xl">CONTACTAR AHORA</div>
                <div className="text-sm opacity-90">Asesoría personalizada inmediata</div>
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

export default AcaciasRealLuxury;