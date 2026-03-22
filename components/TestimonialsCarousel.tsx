"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Sophie Martin",
    role: "Directrice",
    company: "Agence Immo SM",
    text: "Livraison en 10 jours comme promis. Le design est incroyable et nous avons déjà reçu 3 demandes d'estimation via le nouveau site. Je recommande à 100%.",
    image: "S",
  },
  {
    name: "Jean-Laurent Morel",
    role: "Artisan Menuisier",
    company: "Menuiserie Morel",
    text: "Je ne suis pas informaticien, ils ont tout géré de A à Z. Maintenant j'ai un site pro qui reflète vraiment la qualité de mon travail. Un investissement très vite rentabilisé.",
    image: "J",
  },
  {
    name: "Camille Rousseau",
    role: "Gérante",
    company: "Boulangerie du Centre",
    text: "Notre e-commerce génère 40% de notre CA aujourd'hui. L'équipe Altéra a été d'un professionnalisme exemplaire, de la conception à la mise en ligne.",
    image: "C",
  },
];

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <div className="flex gap-1 text-altera-cyan">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            
            <p className="text-xl md:text-2xl text-white italic leading-relaxed font-medium">
              "{testimonials[currentIndex].text}"
            </p>
            
            <div className="flex items-center gap-4 mt-4">
              <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
                {testimonials[currentIndex].image}
              </div>
              <div className="flex flex-col">
                <h4 className="text-white font-bold text-lg">{testimonials[currentIndex].name}</h4>
                <p className="text-altera-muted text-sm">{testimonials[currentIndex].role}, {testimonials[currentIndex].company}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-8 right-8 flex gap-3">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            aria-label="Témoignage précédent"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            aria-label="Témoignage suivant"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === i ? "w-8 bg-altera-violet" : "w-2 bg-white/20"
            }`}
            aria-label={`Aller au témoignage ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
