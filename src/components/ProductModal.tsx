import { useEffect } from 'react';
import { Check, ImagePlus, MessageCircle, X } from 'lucide-react';
import {
  AVAILABILITY_LABELS,
  buildWhatsAppLink,
  formatBRL,
  Product,
} from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  inCart: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({
  product,
  inCart,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const priceText =
    product.price !== null ? formatBRL(product.price) : 'Preço a consultar';

  const singlePieceWhatsAppUrl = buildWhatsAppLink(
    `Olá, Brechó Zigga! Tenho interesse na peça *${product.code}. ${product.name}*${
      product.size ? ` (Tam. ${product.size})` : ''
    } — ${priceText}. Ela está disponível?`
  );

  const specs: { label: string; value?: string }[] = [
    { label: 'Marca', value: product.brand },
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F7F7F5] border border-black/10 rounded-xl overflow-hidden max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes da peça"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/90 text-[#141413] border border-black/10 hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product photograph or reserved empty placeholder */}
        <div className="bg-[#EFEFED] aspect-[4/3] md:aspect-auto md:h-full flex items-center justify-center">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center gap-2 text-[#666660] p-8">
              <div className="w-12 h-12 rounded-md border border-dashed border-black/18 flex items-center justify-center bg-white/60">
                <ImagePlus className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium">Adicionar foto</span>
            </div>
          )}
        </div>

        {/* Right: Customer purchase module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#666660]">
              <span className="tabular-nums">{product.code}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
              {product.brand && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{product.brand}</span>
                </>
              )}
            </div>

            <h2
              id="modal-product-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] leading-tight"
            >
              {product.name}
            </h2>

            <div className="flex items-baseline justify-between gap-3">
              <p className="text-2xl font-semibold text-[#141413] tabular-nums">
                {product.price !== null
                  ? formatBRL(product.price)
                  : 'Preço a consultar'}
              </p>
              {product.availability !== 'nao_definido' && (
                <span className="text-xs text-[#666660] tabular-nums">
                  {AVAILABILITY_LABELS[product.availability]}
                  {product.stockQuantity !== null
                    ? ` · ${product.stockQuantity} un.`
                    : ''}
                </span>
              )}
            </div>

            {specs.length > 0 && (
              <dl className="pt-4 border-t border-black/8 space-y-2 text-sm">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex gap-2">
                    <dt className="text-[#666660] shrink-0">{spec.label}:</dt>
                    <dd className="font-medium text-[#141413]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="pt-4 border-t border-black/8 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              disabled={inCart || isUnavailable}
              className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3E30] ${
                inCart
                  ? 'bg-[#ECECE8] text-[#141413] cursor-default'
                  : isUnavailable
                    ? 'bg-[#ECECE8] text-[#8E8E87] cursor-not-allowed'
                    : 'bg-[#141413] text-white hover:bg-[#2D3E30]'
              }`}
            >
              {inCart ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Na sua sacola</span>
                </>
              ) : isUnavailable ? (
                <span>Peça esgotada</span>
              ) : (
                <span>Adicionar à sacola</span>
              )}
            </button>

            <a
              href={singlePieceWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md border border-black/15 bg-white text-sm font-medium text-[#141413] hover:bg-[#EFEFED] transition-colors whitespace-nowrap"
            >
              <MessageCircle
                className="w-4 h-4 text-[#2D3E30]"
                aria-hidden="true"
              />
              <span>Pedir esta peça no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
