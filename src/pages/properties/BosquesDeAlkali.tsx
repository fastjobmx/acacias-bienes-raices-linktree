import { LinkButton } from "@/components/LinkButton";

const BosquesDeAlkali = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 🌟 ULTRA MEGA PREMIUM BACKGROUND 🌟 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-brand-emerald/20 via-brand-secondary/15 to-brand-primary/10 rounded-full blur-3xl animate-ultra-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-brand-gold/20 via-brand-fire/15 to-brand-emerald/10 rounded-full blur-3xl animate-ultra-float animation-delay-1000"></div>
      </div>

      <div className="container max-w-4xl mx-auto px-6 py-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-mega-entrance">
          <div className="w-32 h-32 mx-auto rounded-full glass-ultra p-3 animate-ultra-float relative z-10 mb-8">
            <div className="w-full h-full bg-gradient-to-r from-brand-emerald to-brand-secondary rounded-full flex items-center justify-center text-6xl">
              🦋
            </div>
          </div>
          
          <h1 className="text-5xl font-black animate-rainbow-text mb-4 tracking-wider text-shadow-mega">
            🌿 BOSQUES DE ALKALÍ
          </h1>
          <p className="text-2xl font-bold animate-gold-shimmer mb-6 text-shadow-ultra">
            🍃 A 800m de Acacías - Terrenos desde $30 millones 🍃
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-brand-emerald via-brand-secondary to-brand-gold rounded-full mx-auto animate-nuclear-glow"></div>
        </div>

        {/* Información de Precios y Financiación */}
        <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 mb-8 animate-mega-entrance">
          <h2 className="text-4xl font-black animate-rainbow-text mb-8 text-center text-shadow-mega">
            💰 OPCIONES DE TERRENOS
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">🌳</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">OPCIÓN 1</h3>
              <p className="text-xl font-bold">7x15 metros</p>
              <p className="text-lg">Desde $30 millones</p>
              <p className="text-sm opacity-80">Inicial 40% - Saldo 14 meses</p>
            </div>
            <div className="text-center p-6 glass-ultra rounded-2xl">
              <div className="text-4xl mb-4">🌲</div>
              <h3 className="text-2xl font-black animate-gold-shimmer mb-2">OPCIÓN 2</h3>
              <p className="text-xl font-bold">10x15 metros</p>
              <p className="text-lg">Desde $36 millones</p>
              <p className="text-sm opacity-80">Inicial 40% - Saldo 14 meses</p>
            </div>
          </div>
          <div className="text-center mt-6 p-4 glass-ultra rounded-xl">
            <p className="text-lg font-bold">🎯 <strong>Reserva tu lote:</strong> $1 millón por máximo 1 mes</p>
          </div>
        </div>

        {/* Información Principal */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🌲 UBICACIÓN PRIVILEGIADA
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-secondary rounded-full flex items-center justify-center">
                  📍
                </div>
                <span className="text-lg font-bold">A 800 metros de zona urbana</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center">
                  💧
                </div>
                <span className="text-lg font-bold">Agua y luz disponibles</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-primary to-brand-emerald rounded-full flex items-center justify-center">
                  🛣️
                </div>
                <span className="text-lg font-bold">Vías embalastradas</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-secondary to-brand-gold rounded-full flex items-center justify-center">
                  🏗️
                </div>
                <span className="text-lg font-bold">Financiación directa</span>
              </div>
            </div>
          </div>

          <div className="glass-mega p-8 rounded-3xl border-2 border-white/30 animate-mega-entrance stagger-delay-1">
            <h2 className="text-3xl font-black animate-rainbow-text mb-6 text-shadow-mega">
              🏡 AMENIDADES Y SERVICIOS
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-emerald to-brand-secondary rounded-full flex items-center justify-center">
                  🌳
                </div>
                <span className="text-lg font-bold">Parques naturales</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-gold to-brand-fire rounded-full flex items-center justify-center">
                  🍖
                </div>
                <span className="text-lg font-bold">Zona BBQ</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-primary to-brand-emerald rounded-full flex items-center justify-center">
                  🏢
                </div>
                <span className="text-lg font-bold">Salón comunal en construcción</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-gradient-to-r from-brand-secondary to-brand-gold rounded-full flex items-center justify-center">
                  🚽
                </div>
                <span className="text-lg font-bold">Pozo séptico industrial certificado</span>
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
              <span className="text-2xl">🌿</span> <strong>Bosques de Alkalí</strong> está ubicado a solo 800 metros de la zona urbana de Acacías, ofreciendo terrenos de 7x15 desde $30 millones y de 10x15 desde $36 millones.
            </p>
            <p>
              <span className="text-2xl">💰</span> Con inicial del 40% del valor y saldo restante a diferir en 14 meses con cuotas fijas, financiación directa sin intermediarios para mayor comodidad.
            </p>
            <p>
              <span className="text-2xl">🏗️</span> Ya cuenta con agua, luz, vías embalastradas, parques, zona BBQ y salón comunal en desarrollo de construcción. Requiere instalación de pozo séptico industrial certificado.
            </p>
            <p>
              <span className="text-2xl">📋</span> Se gestiona promesa de compra y venta al momento de financiar. Para pago total se gestiona escritura pública pasada por notaría y registro porcentual. Puedes apartar el terreno con $1 millón por máximo un mes.
            </p>
          </div>
        </div>

        {/* Botones de Contacto */}
        <div className="space-y-6 animate-mega-entrance stagger-delay-3">
          <LinkButton
            href="https://wa.me/573132574573?text=Hola, estoy interesado en Bosques de Alkalí - Terrenos desde $30 millones"
            variant="whatsapp"
            className="h-20 text-lg font-bold rounded-3xl w-full"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="text-3xl">📞</span>
              <div className="text-center">
                <div className="font-black text-xl">CONTACTAR AHORA</div>
                <div className="text-sm opacity-90">Asesoría ecológica especializada</div>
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

export default BosquesDeAlkali;