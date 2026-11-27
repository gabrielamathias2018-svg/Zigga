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
  const isUnavailable = product.availability === 'esgotado';
  const metaItems = [
    product.brand ? `Marca: ${product.brand}` : null,
    product.size ? `Tam. ${product.size}` : null,
  ].filter(Boolean) as string[];

  return (
    <article className="group flex flex-col bg-white dark:bg-[#191E1A] border border-black/8 dark:border-white/10 rounded-lg overflow-hidden transition-transform duration-150 ease-out hover:-translate-y-0.5">
      {/* Reserved 4:3 Image Slot */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`Ver detalhes de ${product.name}`}
        className="relative aspect-[4/3] w-full bg-[#EFEFED] dark:bg-[#222823] border-b border-black/6 dark:border-white/8 overflow-hidden block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5]"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 sm:gap-2 text-[#666660] dark:text-[#A6B0A8] p-3 sm:p-6">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-md border border-dashed border-black/18 dark:border-white/18 flex items-center justify-center bg-white/60 dark:bg-white/5">
              <ImagePlus
                className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]"
                aria-hidden="true"
              />
            </div>
            <span className="text-[11px] sm:text-xs font-medium tracking-tight">
              Adicionar foto
            </span>
          </div>
        )}
      </button>

      {/* Card Body: Name, Brand & Size only */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 gap-3 sm:gap-4">
        <div className="space-y-1.5">
          <h3 className="text-sm sm:text-base font-semibold text-[#141413] dark:text-[#F2F4F2] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-[#2D3E30] dark:hover:text-[#9FC0A5] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          {metaItems.length > 0 && (
            <p className="text-xs text-[#666660] dark:text-[#A6B0A8] leading-snug">
              {metaItems.join(' · ')}
            </p>
          )}
        </div>

        {/* Footer: Price & Actions */}
        <div className="pt-2.5 sm:pt-3 border-t border-black/6 dark:border-white/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-sm sm:text-[15px] font-semibold text-[#141413] dark:text-[#F2F4F2] tabular-nums truncate">
              {product.price !== null
                ? formatBRL(product.price)
                : 'A consultar'}
            </p>
            {product.availability !== 'nao_definido' && (
              <p className="text-[11px] text-[#666660] dark:text-[#A6B0A8] tabular-nums truncate">
                {AVAILABILITY_LABELS[product.availability]}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="order-2 sm:order-1 px-2.5 sm:px-3 py-1.5 sm:py-2 min-h-[36px] sm:min-h-[38px] text-xs font-medium text-[#52524E] dark:text-[#B3BEB5] hover:text-[#141413] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
            >
              Ver detalhes
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              disabled={inCart || isUnavailable}
              className={`order-1 sm:order-2 inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 min-h-[38px] rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5] ${
                inCart
                  ? 'bg-[#ECECE8] dark:bg-[#252B26] text-[#141413] dark:text-[#D5DDD6] cursor-default'
                  : isUnavailable
                    ? 'bg-[#ECECE8] dark:bg-[#252B26] text-[#8E8E87] dark:text-[#6E7770] cursor-not-allowed'
                    : 'bg-[#141413] dark:bg-[#3A523E] text-white hover:bg-[#2D3E30] dark:hover:bg-[#4B6850]'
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
