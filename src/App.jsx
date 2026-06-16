import React, { useMemo } from "react"

const ConversorMedidas = {
  DPI_PADRAO: 96,

  cmParaPx(cm, dpi = 96) {
    return (cm * dpi) / 2.54;
  },

  pxParaCm(px, dpi = 96) {
    return (px * 2.54) / dpi;
  }
};

const resultado = ConversorMedidas.cmParaPx() // Exemplo: converter 5 cm para pixels
console.log(`5 cm é igual a ${resultado.toFixed(2)} pixels`)


function Blade({ index, total, color, reverse = false }) {
  const angle = (360 / total) * index
  return (
    <div
      className="absolute left-1/2 top-1/2 origin-bottom"
      style={{
        transform: `translate(-50%, -100%) rotate(${angle}deg) translateY(-80px) rotate(${reverse ? -18 : 18}deg)`,
      }}
    >
      <div
        className="rounded-[40%_40%_55%_55%] shadow-[0_0_18px_rgba(255,255,255,0.12)]"
        style={{
          width: `${ConversorMedidas.cmParaPx(0.2)}px`,
          height: `${ConversorMedidas.cmParaPx(1.4)}px`,
          background: color,
          clipPath:
            "polygon(20% 0%, 80% 0%, 100% 20%, 92% 70%, 75% 100%, 25% 100%, 8% 70%, 0% 20%)",
          boxShadow:
            "inset 14px 0 18px rgba(255,255,255,0.18), inset -14px 0 18px rgba(0,0,0,0.18), 0 0 12px rgba(255,255,255,0.08)",
        }}
      />
    </div>
  )
}

function Rotor({ label, side, borderColor, glowColor, bladeColor, reverse = false, style }) {
  const blades = useMemo(() => Array.from({ length: 20 }), [])

  return (
    <div
      className={`relative rounded-full border-10 animate-spin`}
      style={{
        width: `${ConversorMedidas.cmParaPx(5)}px`,
        height: `${ConversorMedidas.cmParaPx(5)}px`,
        animationDuration: "10.8s",
        animationDirection: reverse ? "normal" : "reverse",
        borderColor,
        boxShadow: `0 0 42px ${glowColor}`,
        ...style
      }}
    >
      <div className="absolute inset-0 rounded-full bg-white/5 " />
      {blades.map((_, i) => (
        <Blade
          key={i}
          index={i}
          total={8}
          color={bladeColor}
          reverse={reverse}
        /> 
      ))}

      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-4xl font-bold border-4"
        style={{
           width: `${ConversorMedidas.cmParaPx(1)}px`,
        height: `${ConversorMedidas.cmParaPx(1)}px`,
          background: "rgba(2,6,23,0.95)",
          borderColor,
          color: borderColor,
          boxShadow: `0 0 24px ${glowColor}`,
        }}
      >
      </div>
    </div>
  )
}

export default function SimulacaoTurbinaLoop() {
  const particles = useMemo(() => Array.from({ length: 44 }), [])

  return (
    <div className="min-h-screen bg-black text-cyan-100 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.12),transparent_60%)]" />
      <div className="absolute inset-0 opacity-30 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.08)_50%,transparent_100%)] animate-[scan_5s_linear_infinite]" />

      <div className="relative flex justify-center items-center flex-col z-10 max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-5xl font-bold text-cyan-300 tracking-wide">
            Simulação Animada — Turbina de 2 Rodas
          </h1>
          <p className="mt-3 text-slate-300 max-w-3xl mx-auto text-base md:text-lg">
            Duas rodas girando em sentidos opostos com jato central em loop contínuo.
          </p>
        </div>

        <div className="relative h-[650px] w-[1000px] rounded-[36px] overflow-hidden border border-cyan-500/30 bg-slate-950 shadow-[0_0_90px_rgba(0,255,255,0.12)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_70%)]" />

          <div className="absolute left-[29.1%] top-1/2 -translate-y-1/2">
            <Rotor
              label="A"
              side="RODA A"
              borderColor="#22d3ee"
              glowColor="rgba(34,211,238,0.42)"
              bladeColor="linear-gradient(180deg, rgba(255,255,255,0.65) 0%, #9ffcff 18%, #67e8f9 50%, #0891b2 100%)"
              reverse={false}
            />
          </div>

          <div className="absolute right-[29.1%] top-1/2 -translate-y-1/2">
            <Rotor
              label="B"
              side="RODA B"
              borderColor="#4ade80"
              glowColor="rgba(74,222,128,0.42)"
              bladeColor="linear-gradient(180deg, rgba(255,255,255,0.65) 0%, #bbf7d0 18%, #6ee7b7 50%, #059669 100%)"
              reverse={true}
              style={{ animationDelay: "0.6s" }}
            />
          </div>

          <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden`} style={{ width: `${ConversorMedidas.cmParaPx(0.8)}px`, height: `80%` }}>
            <div className="absolute inset-0 bg-linear-to-b from-cyan-700/20 via-cyan-300/90 to-cyan-700/20 blur-2xl opacity-90" />
            <div className="absolute inset-0 rounded-full border border-cyan-100/20" />

            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div className="absolute inset-x-0 top-[-25%] h-[35%] bg-linear-to-b from-transparent via-white/95 to-transparent animate-[jet_1.1s_linear_infinite] skew-x-[-18deg]" />
              <div className="absolute left-[22%] top-[-20%] h-[25%] w-[6%] rounded-full bg-cyan-100/80 blur-md animate-[jetGlow_1.5s_linear_infinite]" />
              <div className="absolute right-[22%] top-[-26%] h-[30%] w-[6%] rounded-full bg-cyan-200/70 blur-md animate-[jetGlow_1.3s_linear_infinite]" />
            </div>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4.5 h-[86%] rounded-full bg-white/70 blur-sm" />
            <div className="absolute left-1/2 top-[10%] -translate-x-1/2 w-6 h-6 rounded-full bg-white/90 blur-xl animate-pulse" />
          </div>

          {particles.map((_, i) => {
            const left = 47 + (i % 6) * 1.5 + (i % 2) * 0.3
            const duration = 1.8 + (i % 5) * 0.25
            const delay = (i % 8) * 0.14
            const size = 3 + (i % 3)
            return (
              <div
                key={i}
                className="absolute top-[-10%] rounded-full bg-white"
                style={{
                  left: `${left}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  opacity: 0.12 + (i % 5) * 0.12,
                  animation: `flow ${duration}s linear ${delay}s infinite`,
                  filter: "blur(0.5px)",
                }}
              />
            )
          })}

          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center px-4">
            <div className="text-2xl md:text-3xl font-bold text-cyan-300 tracking-widest">
              JATO CENTRAL EM LOOP
            </div>
            <div className="text-sm md:text-base text-slate-300 mt-2">
              Movimento contínuo • rodas opostas • fluxo renovado sem pausa
            </div>
          </div>

          <style>{`
            @keyframes jet {
              0% { transform: translateY(360%) skewX(-18deg); opacity: 0.25; }
              50% { opacity: 1; }
              100% { transform: translateY(10%) skewX(-18deg); opacity: 0.1; }
            }

            @keyframes jetGlow {
              0% { transform: translateY(-360px) scale(0.9); opacity: 0.2; }
              50% { opacity: 1; }
              100% { transform: translateY(0px) scale(1.05); opacity: 0; }
            }

            @keyframes flow {
              0% { transform: translateY(620px) translateX(0); opacity: 0; }
              10% { opacity: 1; }
              50% { transform: translateY(280px) translateX(-8px); opacity: 0.8; }
              100% { transform: translateY(-10px) translateX(0); opacity: 0; }
            }

            @keyframes scan {
              0% { transform: translateX(-18%); }
              100% { transform: translateX(18%); }
            }
        `}</style>
        </div>
      </div>
    </div>
  )
}
