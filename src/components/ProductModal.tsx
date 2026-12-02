import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  MessageCircle,
  X,
} from 'lucide-react';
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
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    setPhotoIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];
  const currentImage = gallery[photoIndex] ?? null;
  const hasMultiplePhotos = gallery.length > 1;

  const priceText =
    product.price !== null ? formatBRL(product.price) : 'Preço a consultar';

  const singlePieceWhatsAppUrl = buildWhatsAppLink(
    `Olá, Brechó Zigga! Tenho interesse na peça *${product.code}. ${product.name}*${
      product.size ? ` (Tam. ${product.size})` : ''
    } — ${priceText}${product.price !== null ? ' (+ consultar frete)' : ''}. Ela está disponível?`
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F7F7F5] dark:bg-[#151A16] border border-black/10 dark:border-white/12 rounded-xl overflow-hidden max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes da peça"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/90 dark:bg-[#1E241F]/90 text-[#141413] dark:text-[#F2F4F2] border border-black/10 dark:border-white/12 hover:bg-white dark:hover:bg-[#262E28] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product photograph gallery or reserved empty placeholder */}
        <div
          className={`flex flex-col ${
            currentImage
              ? product.imageBgClasses?.[photoIndex] ??
                product.imageBgClass ??
                'bg-white'
              : 'bg-[#EFEFED] dark:bg-[#222823]'
          }`}
        >
          <div className="relative aspect-[4/3] md:flex-1 w-full overflow-hidden flex items-center justify-center">
            {currentImage ? (
              <img
                src={currentImage}
                alt={`${product.name}${hasMultiplePhotos ? ` — foto ${photoIndex + 1}` : ''}`}
                referrerPolicy="no-referrer"
                className={
                  product.imageRotate === 90
                    ? 'w-[75%] h-[133.333%] object-contain rotate-90'
                    : product.imageFit === 'cover'
                      ? 'w-full h-full object-cover'
                      : 'w-full h-full object-contain'
                }
              />
            ) : (
              <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center gap-2 text-[#666660] dark:text-[#A6B0A8] p-8">
                <div className="w-12 h-12 rounded-md border border-dashed border-black/18 dark:border-white/18 flex items-center justify-center bg-white/60 dark:bg-white/5">
                  <ImagePlus
                    className="w-5 h-5 stroke-[1.5]"
                    aria-hidden="true"
                  />
                </div>
                <span className="text-xs font-medium">Adicionar foto</span>
              </div>
            )}

            {hasMultiplePhotos && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setPhotoIndex(
                      (prev) => (prev - 1 + gallery.length) % gallery.length
                    )
                  }
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#141413] border border-black/10 flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPhotoIndex((prev) => (prev + 1) % gallery.length)
                  }
                  aria-label="Próxima foto"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#141413] border border-black/10 flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {hasMultiplePhotos && (
            <div className="flex items-center justify-center gap-2 p-3 border-t border-black/8 bg-[#F7F7F5] dark:bg-[#191E1A]">
              {gallery.map((imgSrc, idx) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setPhotoIndex(idx)}
                  aria-label={`Ver foto ${idx + 1}`}
                  className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer ${
                    photoIndex === idx
                      ? 'bg-[#141413] dark:bg-[#3A523E] text-white border-transparent'
                      : 'bg-white dark:bg-[#222823] text-[#52524E] dark:text-[#B3BEB5] border-black/10 dark:border-white/10 hover:text-[#141413] dark:hover:text-white'
                  }`}
                >
                  {product.imageLabels?.[idx] ??
                    (idx === 0
                      ? 'Frente'
                      : idx === 1
                        ? 'Costas'
                        : `Foto ${idx + 1}`)}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Customer purchase module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#666660] dark:text-[#A6B0A8]">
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
              className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] dark:text-[#F2F4F2] leading-tight"
            >
              {product.name}
            </h2>

            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-2xl font-semibold text-[#141413] dark:text-[#F2F4F2] tabular-nums">
                  {product.price !== null
                    ? formatBRL(product.price)
                    : 'Preço a consultar'}
                </p>
                {product.price !== null && (
                  <p className="text-xs text-[#666660] dark:text-[#A6B0A8] mt-0.5">
                    Consultar frete
                  </p>
                )}
              </div>
              {product.availability !== 'nao_definido' && (
                <span className="text-xs text-[#666660] dark:text-[#A6B0A8] tabular-nums">
                  {AVAILABILITY_LABELS[product.availability]}
                  {product.stockQuantity !== null
                    ? ` · ${product.stockQuantity} un.`
                    : ''}
                </span>
              )}
            </div>

            {specs.length > 0 && (
              <dl className="pt-4 border-t border-black/8 dark:border-white/10 space-y-2 text-sm">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex gap-2">
                    <dt className="text-[#666660] dark:text-[#A6B0A8] shrink-0">
                      {spec.label}:
                    </dt>
                    <dd className="font-medium text-[#141413] dark:text-[#F2F4F2]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="pt-4 border-t border-black/8 dark:border-white/10 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              disabled={inCart || isUnavailable}
              className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5] ${
                inCart
                  ? 'bg-[#ECECE8] dark:bg-[#252B26] text-[#141413] dark:text-[#D5DDD6] cursor-default'
                  : isUnavailable
                    ? 'bg-[#ECECE8] dark:bg-[#252B26] text-[#8E8E87] dark:text-[#6E7770] cursor-not-allowed'
                    : 'bg-[#141413] dark:bg-[#3A523E] text-white hover:bg-[#2D3E30] dark:hover:bg-[#4B6850]'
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
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#191E1A] text-sm font-medium text-[#141413] dark:text-[#F2F4F2] hover:bg-[#EFEFED] dark:hover:bg-[#222823] transition-colors whitespace-nowrap"
            >
              <MessageCircle
                className="w-4 h-4 text-[#2D3E30] dark:text-[#9FC0A5]"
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
