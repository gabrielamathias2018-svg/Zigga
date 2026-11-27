import { Check, ImagePlus, Plus } from 'lucide-react';
import { AVAILABILITY_LABELS, formatBRL, Product } from '../data/catalog';

interface ProductCardProps {
  product: Product;
  inCart: boolean;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  inCart,
  onSelect,
  onAddToCart,
}: ProductCardProps) {
  const specs: { label: string; value?: string }[] = [
    { label: 'Tamanho', value: product.size },
    { label: 'Caimento', value: product.fit },
    { label: 'Cor', value: product.color },
    { label: 'Estampa', value: product.pattern },
    { label: 'Tecido', value: product.fabric },
    { label: 'Peças', value: product.pieces },
    { label: 'Estilo', value: product.style },
    { label: 'Composição', value: product.composition },
    { label: 'Sugestão de uso', value: product.usageSuggestion },
    { label: 'Detalhes', value: product.details },
  ].filter((spec) => Boolean(spec.value));

  const isUnavailable = product.availability === 'esgotado';

  return (
    <article className="group flex flex-col bg-white border border-black/8 rounded-lg overflow-hidden transition-transform duration-150 ease-out hover:-translate-y-0.5">
      {/* Reserved 4:3 Image Slot */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`Ver detalhes de ${product.name}`}
        className="relative aspect-[4/3] w-full bg-[#EFEFED] border-b border-black/6 overflow-hidden block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2D3E30]"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#666660] p-6">
            <div className="w-11 h-11 rounded-md border border-dashed border-black/18 flex items-center justify-center bg-white/60">
              <ImagePlus className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium tracking-tight">
              Adicionar foto
            </span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 gap-4">
        <div className="space-y-3">
          {/* Quiet unboxed metadata line */}
          <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#666660] truncate">
            <span className="tabular-nums">{product.code}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.category}</span>
            {product.brand && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.brand}</span>
              </>
            )}
          </div>

          <h3 className="text-base font-semibold text-[#141413] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#2D3E30] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          {specs.length > 0 && (
            <dl className="space-y-1 text-xs text-[#52524E]">
              {specs.map((spec) => (
                <div key={spec.label} className="flex gap-1.5 leading-relaxed">
                  <dt className="text-[#787872] shrink-0">{spec.label}:</dt>
                  <dd className="text-[#141413] font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Public Storefront Footer */}
        <div className="pt-3 border-t border-black/6 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-[#141413] tabular-nums truncate">
              {product.price !== null
                ? formatBRL(product.price)
                : 'A consultar'}
            </p>
            {product.availability !== 'nao_definido' && (
              <p className="text-[11px] text-[#666660] tabular-nums">
                {AVAILABILITY_LABELS[product.availability]}
                {product.stockQuantity !== null
                  ? ` · ${product.stockQuantity} un.`
                  : ''}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="px-3 py-2 min-h-[38px] text-xs font-medium text-[#52524E] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Detalhes
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              disabled={inCart || isUnavailable}
              className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3E30] ${
                inCart
                  ? 'bg-[#ECECE8] text-[#141413] cursor-default'
                  : isUnavailable
                    ? 'bg-[#ECECE8] text-[#8E8E87] cursor-not-allowed'
                    : 'bg-[#141413] text-white hover:bg-[#2D3E30]'
              }`}
            >
              {inCart ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Na sacola</span>
                </>
              ) : isUnavailable ? (
                <span>Esgotado</span>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Adicionar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
