"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function ROISimulator() {
  const [clients, setClients] = useState(50);
  const [panier, setPanier] = useState(250);
  const [ca, setCa] = useState(0);

  useEffect(() => {
    // Calcul estimatif : 5% de conversion sur les clients mensuels
    const conversionRate = 0.05;
    const monthlyRevenue = clients * conversionRate * panier;
    const yearlyRevenue = monthlyRevenue * 12;
    setCa(Math.round(yearlyRevenue));
  }, [clients, panier]);

  const sitePrice = 890;
  const roi = ca > 0 ? Math.round(ca / sitePrice) : 0;

  return (
    <div className="bg-altera-card border border-white/5 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center text-white font-medium">
              <label htmlFor="clients">Visiteurs mensuels estimés</label>
              <span className="text-altera-cyan">{clients}</span>
            </div>
            <input
              type="range"
              id="clients"
              min="10"
              max="5000"
              step="10"
              value={clients}
              onChange={(e) => setClients(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-altera-violet focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center text-white font-medium">
              <label htmlFor="panier">Panier moyen ou valeur client</label>
              <span className="text-altera-cyan">{panier} €</span>
            </div>
            <input
              type="range"
              id="panier"
              min="50"
              max="5000"
              step="50"
              value={panier}
              onChange={(e) => setPanier(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-altera-violet focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center items-center text-center p-8 bg-altera-surface rounded-xl border border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-altera-violet/10 to-transparent opacity-50" />
          
          <div className="relative z-10 flex flex-col gap-6 w-full">
            <div>
              <div className="text-altera-muted text-sm mb-2">Chiffre d'affaires potentiel</div>
              <motion.div
                key={ca}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold text-gradient"
              >
                {ca.toLocaleString("fr-FR")} €<span className="text-xl text-altera-muted font-normal">/an</span>
              </motion.div>
            </div>

            <div className="h-px w-full bg-white/10" />

            <div className="flex flex-col gap-2">
              <div className="text-altera-muted text-sm">Votre site Altéra : à partir de {sitePrice}€</div>
              <div className="text-white font-medium">
                ROI estimé : <span className="text-altera-cyan font-bold">×{roi} en 12 mois</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
