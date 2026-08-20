import { ShoppingCart } from 'lucide-react';

type Product = {
  id: number;
  titulo: string;
  descripcion_corta: string;
  imagen_principal: string | null;
  precio_usd: number;
  es_oficial_a2: boolean;
};

export default function ProductCard({ prod }: { prod: Product }) {
  return (
    <article className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl">
      <div className="relative flex h-52 items-center justify-center bg-gradient-to-b from-white/[0.03] to-transparent p-6">
        {prod.imagen_principal ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={prod.imagen_principal}
            alt={prod.titulo}
            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5 text-muted">
            <ShoppingCart className="h-8 w-8 opacity-30" />
          </div>
        )}
        {prod.es_oficial_a2 && (
          <span className="absolute right-4 top-4 rounded-full bg-a2red px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-a2red/30">
            Oficial a2
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="mb-2 text-lg font-bold leading-snug text-white">{prod.titulo}</h2>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
          {prod.descripcion_corta}
        </p>

        <div className="flex items-end justify-between border-t border-white/5 pt-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted/70">
              Precio
            </p>
            <p className="text-2xl font-black text-white">
              {prod.precio_usd > 0 ? (
                <>
                  <span className="text-base font-bold text-muted">$</span>
                  {Number(prod.precio_usd).toFixed(2)}
                </>
              ) : (
                <span className="text-lg">Consultar</span>
              )}
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-a2red hover:shadow-lg hover:shadow-a2red/25"
          >
            <ShoppingCart className="h-4 w-4" />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
