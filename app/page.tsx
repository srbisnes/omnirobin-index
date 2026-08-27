"use client";

import { useState } from "react";
import { ArrowUpRight, Layers, Shield, TrendingUp, Zap, Globe, Database, Link2, BarChart3, Sparkles } from "lucide-react";

const protocols = [
  {
    rank: 1,
    name: "Hyperliquid",
    token: "HYPE",
    category: "Perps / App-L1",
    tvl: "~$6.5B+",
    highlight: "Revenue líder + buybacks 97-99%",
    layer: "L1 nativo",
    color: "from-cyan-400 to-blue-500",
  },
  {
    rank: 2,
    name: "Lido",
    token: "LDO",
    category: "Liquid Staking",
    tvl: "$24.0B",
    highlight: "Base de casi todo DeFi ETH",
    layer: "Ethereum L1",
    color: "from-blue-400 to-indigo-500",
  },
  {
    rank: 3,
    name: "Aave",
    token: "AAVE",
    category: "Lending",
    tvl: "$18.1B",
    highlight: "Multichain + GHO",
    layer: "L1 + 20+ L2s",
    color: "from-purple-400 to-pink-500",
  },
  {
    rank: 4,
    name: "Morpho",
    token: "MORPHO",
    category: "Modular Lending",
    tvl: "$9.5B",
    highlight: "Permissionless + Robinhood Chain",
    layer: "Omnichaín",
    color: "from-emerald-400 to-teal-500",
  },
  {
    rank: 5,
    name: "Uniswap",
    token: "UNI",
    category: "DEX",
    tvl: "$3.5B",
    highlight: "V4 Hooks + 48 chains",
    layer: "Omnichaín",
    color: "from-pink-400 to-rose-500",
  },
  {
    rank: 6,
    name: "Sky",
    token: "SKY",
    category: "CDP / Stable",
    tvl: "$5.9B",
    highlight: "USDS + Savings Rate + RWA",
    layer: "L1 + expansión",
    color: "from-amber-400 to-orange-500",
  },
  {
    rank: 7,
    name: "Ethena",
    token: "ENA",
    category: "Synthetic Dollar",
    tvl: "$4.5B",
    highlight: "USDe yield delta-neutral",
    layer: "Ethereum + Solana",
    color: "from-sky-400 to-cyan-500",
  },
  {
    rank: 8,
    name: "Ondo",
    token: "ONDO",
    category: "RWA",
    tvl: "$3.5B",
    highlight: "Tokenized Treasuries",
    layer: "TradFi ↔ DeFi",
    color: "from-violet-400 to-purple-500",
  },
  {
    rank: 9,
    name: "ether.fi",
    token: "ETHFI",
    category: "Liquid Restaking",
    tvl: "$4.8B",
    highlight: "Staking + Restaking en un token",
    layer: "Ethereum + AVSs",
    color: "from-indigo-400 to-blue-500",
  },
  {
    rank: 10,
    name: "Chainlink",
    token: "LINK",
    category: "Oracle / Infra",
    tvl: "Infra",
    highlight: "CCIP + datos críticos",
    layer: "Layer 0",
    color: "from-blue-500 to-cyan-400",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("ranking");

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-dark-600">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/20 via-transparent to-purple-900/10" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" />

        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20">
          <div className="flex items-center gap-2 mb-6 animate-fade-in">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
              Agosto 2026 · Datos vivos
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
              MVP Funcional
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
            <span className="gradient-text">OMNIROBIN</span>
            <br />
            <span className="text-white">INDEX 2026</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Los 10 Protocolos Cripto Invertibles estilo Robinhood.
            <br />
            <span className="text-slate-300">Arquitectura Web3 Omnichaín profesional</span> para análisis institucional y hackathon.
          </p>

          <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <a
              href="https://github.com/srbisnes/omnirobin-index"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-dark-700 hover:bg-dark-600 border border-dark-600 text-sm font-medium transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
            <button
              onClick={() => setActiveTab("architecture")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium transition-all"
            >
              <Layers className="w-4 h-4" />
              Ver Arquitectura
            </button>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-0 z-20 bg-dark-900/90 backdrop-blur-md border-b border-dark-600">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-3">
            {[
              { id: "ranking", label: "Ranking", icon: BarChart3 },
              { id: "architecture", label: "Arquitectura", icon: Layers },
              { id: "methodology", label: "Metodología", icon: Shield },
              { id: "risks", label: "Riesgos", icon: Zap },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-brand-500/15 text-brand-400 border border-brand-500/30"
                    : "text-slate-400 hover:text-slate-200 hover:bg-dark-700"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Ranking Tab */}
        {activeTab === "ranking" && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Top 10 Protocolos</h2>
                <p className="text-slate-400 text-sm">Ordenados por TVL + Revenue + Value Accrual + Omnichaín</p>
              </div>
              <p className="text-xs text-slate-500">Datos al 27 Ago 2026 · No es consejo financiero</p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-dark-600 card-glow">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-dark-800 text-slate-400 text-xs uppercase tracking-wider">
                    <th className="px-5 py-4 font-medium">#</th>
                    <th className="px-5 py-4 font-medium">Protocolo</th>
                    <th className="px-5 py-4 font-medium">Token</th>
                    <th className="px-5 py-4 font-medium">Categoría</th>
                    <th className="px-5 py-4 font-medium">TVL</th>
                    <th className="px-5 py-4 font-medium">Highlight</th>
                    <th className="px-5 py-4 font-medium">Layer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-600">
                  {protocols.map((p) => (
                    <tr key={p.rank} className="table-row-hover transition-colors">
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${p.color} text-white text-sm font-bold`}>
                          {p.rank}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-white">{p.name}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 rounded-md bg-dark-700 text-brand-300 text-sm font-mono">{p.token}</span>
                      </td>
                      <td className="px-5 py-4 text-slate-300 text-sm">{p.category}</td>
                      <td className="px-5 py-4 font-medium text-emerald-400">{p.tvl}</td>
                      <td className="px-5 py-4 text-slate-400 text-sm max-w-xs">{p.highlight}</td>
                      <td className="px-5 py-4">
                        <span className="text-xs px-2 py-1 rounded-full bg-dark-700 text-slate-300">{p.layer}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cards for mobile-friendly deep dive */}
            <div className="grid md:grid-cols-2 gap-4 mt-10">
              {protocols.slice(0, 4).map((p) => (
                <div key={p.rank} className="p-5 rounded-xl bg-dark-800 border border-dark-600 hover:border-brand-500/30 transition-all card-glow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className={`w-10 h-10 rounded-lg bg-gradient-to-br ${p.color} flex items-center justify-center text-white font-bold`}>
                        {p.rank}
                      </span>
                      <div>
                        <h3 className="font-semibold text-white">{p.name}</h3>
                        <p className="text-xs text-slate-400">{p.token} · {p.category}</p>
                      </div>
                    </div>
                    <span className="text-emerald-400 font-medium text-sm">{p.tvl}</span>
                  </div>
                  <p className="text-sm text-slate-300">{p.highlight}</p>
                  <p className="text-xs text-slate-500 mt-2">{p.layer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture Tab */}
        {activeTab === "architecture" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Arquitectura Omnichaín</h2>
              <p className="text-slate-400">Stack completo Layers 0 → 3 + RWA + Yield</p>
            </div>

            <div className="grid gap-4">
              {[
                { layer: "Layer 0", title: "Chainlink", desc: "Datos + interoperabilidad (CCIP)", icon: Database, color: "border-blue-500/40 bg-blue-500/5" },
                { layer: "Layer 1", title: "Hyperliquid + Ethereum", desc: "App-chain de alto rendimiento + Settlement", icon: Zap, color: "border-cyan-500/40 bg-cyan-500/5" },
                { layer: "Layer 2", title: "Aave · Morpho · Uniswap", desc: "Base, Arbitrum, Optimism, Robinhood Chain", icon: Layers, color: "border-purple-500/40 bg-purple-500/5" },
                { layer: "Layer 3 / App", title: "Intents & App-chains", desc: "Futuros HyperEVM e intents", icon: Sparkles, color: "border-pink-500/40 bg-pink-500/5" },
                { layer: "RWA", title: "Ondo + Sky", desc: "Tokenized Treasuries & Stablecoins", icon: Globe, color: "border-amber-500/40 bg-amber-500/5" },
                { layer: "Yield", title: "Ethena + ether.fi + Lido", desc: "Synthetic + Restaking + Liquid Staking", icon: TrendingUp, color: "border-emerald-500/40 bg-emerald-500/5" },
              ].map((item) => (
                <div key={item.layer} className={`p-5 rounded-xl border ${item.color} flex items-start gap-4`}>
                  <div className="p-2.5 rounded-lg bg-dark-700">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-slate-500">{item.layer}</span>
                      <span className="font-semibold text-white">{item.title}</span>
                    </div>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-brand-900/30 to-purple-900/20 border border-brand-500/20">
              <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-brand-400" />
                Propuesta de Valor (Hackathon)
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                <strong className="text-white">OmniRobin Index</strong> — un vault o índice tokenizado que rebalancea estos 10 protocolos de forma automática,
                con AI risk engine, exposición omnichaín y distribución vía UX estilo Robinhood.
                Composable, auditado y listo para RWA collateral.
              </p>
            </div>
          </div>
        )}

        {/* Methodology Tab */}
        {activeTab === "methodology" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Metodología</h2>
              <p className="text-slate-400">Transparente y replicable</p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-dark-600">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-dark-800 text-slate-400 text-xs uppercase">
                    <th className="px-5 py-4">Criterio</th>
                    <th className="px-5 py-4">Peso</th>
                    <th className="px-5 py-4">Fuente</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-600 text-sm">
                  <tr><td className="px-5 py-3 text-white">TVL real (sin double-counting)</td><td className="px-5 py-3 text-brand-400">25%</td><td className="px-5 py-3 text-slate-400">DefiLlama</td></tr>
                  <tr><td className="px-5 py-3 text-white">Revenue / Fees retenidos</td><td className="px-5 py-3 text-brand-400">25%</td><td className="px-5 py-3 text-slate-400">Token Terminal + DefiLlama</td></tr>
                  <tr><td className="px-5 py-3 text-white">Value accrual del token</td><td className="px-5 py-3 text-brand-400">20%</td><td className="px-5 py-3 text-slate-400">Buybacks, gobernanza, staking</td></tr>
                  <tr><td className="px-5 py-3 text-white">Omnichaín + Composabilidad</td><td className="px-5 py-3 text-brand-400">15%</td><td className="px-5 py-3 text-slate-400">Deployments + bridges</td></tr>
                  <tr><td className="px-5 py-3 text-white">Accesibilidad retail + listados</td><td className="px-5 py-3 text-brand-400">15%</td><td className="px-5 py-3 text-slate-400">CEX liquidity + UX</td></tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm text-slate-400">
              Resultado: 10 protocolos que juntas forman un <span className="text-white">stack completo</span> de infraestructura financiera on-chain.
            </p>
          </div>
        )}

        {/* Risks Tab */}
        {activeTab === "risks" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Riesgos & Mitigaciones</h2>
              <p className="text-slate-400">Transparencia total</p>
            </div>

            <div className="grid gap-4">
              {[
                { risk: "Smart contract / Oracle risk", mitigation: "Protocolos con historial largo y múltiples auditorías" },
                { risk: "Regulación (RWA y perps)", mitigation: "Preferencia por partnerships institucionales" },
                { risk: "Ciclos de mercado", mitigation: "Diversificación por categoría (staking + lending + trading + RWA)" },
                { risk: "Competencia de L2s y app-chains", mitigation: "Protocolos con moats de liquidez y network effects" },
              ].map((item) => (
                <div key={item.risk} className="p-5 rounded-xl bg-dark-800 border border-dark-600">
                  <p className="font-medium text-rose-400 mb-1">{item.risk}</p>
                  <p className="text-sm text-slate-300">{item.mitigation}</p>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl border border-amber-500/30 bg-amber-500/5">
              <p className="text-sm text-amber-200">
                <strong>Disclaimer:</strong> Este documento es solo informativo. No constituye consejo de inversión.
                Crypto es volátil. DYOR y gestiona tu riesgo.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-dark-600 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-white">OMNIROBIN INDEX 2026</p>
            <p className="text-sm text-slate-500">Arquitectura Web3 Omnichaín · Estilo Robinhood</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <a href="https://github.com/srbisnes/omnirobin-index" target="_blank" rel="noopener noreferrer" className="hover:text-brand-400 transition-colors flex items-center gap-1">
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span>·</span>
            <span>Hecho para análisis profesional & hackathon</span>
          </div>
        </div>
      </footer>
    </main>
  );
}