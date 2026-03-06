interface TestimonialItem {
  quote: string;
  name: string;
  title: string;
}

interface InfiniteMovingCardsProps {
  items: TestimonialItem[];
  className?: string;
}

export function InfiniteMovingCards({ items, className = '' }: InfiniteMovingCardsProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="cards-track">
        {[...items, ...items].map((item, index) => (
          <article
            key={`${item.name}-${index}`}
            className="mx-3 w-[320px] shrink-0 rounded-2xl border border-[#1E1E3A] bg-[#0F0F20]/80 p-6"
          >
            <p className="text-slate-300 leading-relaxed">“{item.quote}”</p>
            <div className="mt-4 border-t border-[#1E1E3A] pt-4">
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-sm text-slate-400">{item.title}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
