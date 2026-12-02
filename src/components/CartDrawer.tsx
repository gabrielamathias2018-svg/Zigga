import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ImagePlus,
  MessageCircle,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppLink, formatBRL, Product } from '../data/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  items: Product[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  note: string;
  total: number;
  hasUnpriced: boolean;
  items: Product[];
  whatsappMessage: string;
  whatsappUrl: string;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [note, setNote] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const total = items.reduce((acc, item) => acc + (item.price ?? 0), 0);
  const hasUnpriced = items.some((item) => item.price === null);

  const buildOrderPayload = () => {
    const orderNumber = `ZG-${Math.floor(1040 + Math.random() * 890)}`;
    const itemLines = items
      .map((i) => {
        const sizePart = i.size ? ` (Tam. ${i.size})` : '';
        const pricePart = i.price !== null ? formatBRL(i.price) : 'Preço a consultar';
        return `• ${i.code}. ${i.name}${sizePart} — ${pricePart}`;
      })
      .join('\n');

    const totalLine = hasUnpriced
      ? total > 0
        ? `*Subtotal das peças com preço:* ${formatBRL(total)} (+ itens a consultar)`
        : '*Valores:* A consultar disponibilidade e preço'
      : `*Total das peças:* ${formatBRL(total)}`;

    const lines = [
      `Olá, Brechó Zigga! Gostaria de consultar/comprar estas peças (#${orderNumber}):`,
      '',
      itemLines,
      '',
      totalLine,
      '*Frete:* A consultar',
      ...(customerName.trim() ? [`*Nome:* ${customerName.trim()}`] : []),
      ...(note.trim() ? [`*Observação:* ${note.trim()}`] : []),
    ];

    const whatsappMessage = lines.join('\n');
    const whatsappUrl = buildWhatsAppLink(whatsappMessage);

    return {
      orderNumber,
      whatsappMessage,
      whatsappUrl,
    };
  };

  const draftOrder = items.length > 0 ? buildOrderPayload() : null;

  const handleFinalizeToWhatsApp = () => {
    if (!draftOrder) return;
    setConfirmedOrder({
      orderNumber: draftOrder.orderNumber,
      customerName: customerName.trim(),
      note: note.trim(),
      total,
      hasUnpriced,
      items: [...items],
      whatsappMessage: draftOrder.whatsappMessage,
      whatsappUrl: draftOrder.whatsappUrl,
    });
    onClearCart();
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.whatsappMessage);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard blocked in restricted context; ignore silently
    }
  };

  const handleResetAfterOrder = () => {
    setConfirmedOrder(null);
    setCustomerName('');
    setNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#F7F7F5] dark:bg-[#151A16] h-full flex flex-col border-l border-black/10 dark:border-white/12 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-black/8 dark:border-white/10 flex items-center justify-between bg-white dark:bg-[#191E1A]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="w-4 h-4 text-[#141413] dark:text-[#F2F4F2]"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-semibold text-[#141413] dark:text-[#F2F4F2]">
              {confirmedOrder
                ? 'Pedido enviado'
                : `Sua sacola (${items.length})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#52524E] dark:text-[#B3BEB5] hover:text-[#141413] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmedOrder ? (
            <div className="space-y-6">
              <div className="bg-white dark:bg-[#191E1A] border border-black/8 dark:border-white/10 rounded-lg p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-[#141413] dark:text-[#F2F4F2]">
                  <CheckCircle2
                    className="w-5 h-5 text-[#2D3E30] dark:text-[#9FC0A5] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold">
                    Pedido #{confirmedOrder.orderNumber} pronto no WhatsApp
                  </h3>
                </div>
                <p className="text-sm text-[#52524E] dark:text-[#B3BEB5] leading-relaxed">
                  Sua conversa com o Brechó Zigga foi aberta com a lista das
                  peças escolhidas. Caso não tenha aberto automaticamente, use o
                  botão abaixo.
                </p>
              </div>

              <div className="bg-white dark:bg-[#191E1A] border border-black/8 dark:border-white/10 rounded-lg p-5 space-y-3 text-sm">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#666660] dark:text-[#A6B0A8]">
                  Peças selecionadas
                </h4>
                <ul className="divide-y divide-black/6 dark:divide-white/8">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={item.id}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <span className="text-[#141413] dark:text-[#F2F4F2] font-medium truncate">
                        {item.code}. {item.name}
                      </span>
                      <span className="tabular-nums text-[#141413] dark:text-[#F2F4F2] shrink-0">
                        {item.price !== null
                          ? formatBRL(item.price)
                          : 'A consultar'}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-black/8 dark:border-white/10 space-y-1">
                  <div className="flex justify-between font-semibold text-[#141413] dark:text-[#F2F4F2]">
                    <span>Total</span>
                    <span className="tabular-nums">
                      {confirmedOrder.hasUnpriced && confirmedOrder.total === 0
                        ? 'A consultar'
                        : formatBRL(confirmedOrder.total)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#666660] dark:text-[#A6B0A8]">
                    <span>Frete</span>
                    <span>Consultar frete</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={confirmedOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[46px] rounded-md bg-[#2D3E30] dark:bg-[#3A523E] text-white text-sm font-medium hover:bg-[#141413] dark:hover:bg-[#4B6850] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Abrir pedido no WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#191E1A] text-sm font-medium text-[#141413] dark:text-[#F2F4F2] hover:bg-[#EFEFED] dark:hover:bg-[#222823] transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {copiedSummary
                      ? 'Mensagem copiada para área de transferência'
                      : 'Copiar mensagem do pedido'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleResetAfterOrder}
                  className="w-full px-4 py-3 min-h-[44px] rounded-md bg-[#ECECE8] dark:bg-[#252B26] text-[#141413] dark:text-[#F2F4F2] text-sm font-medium hover:bg-[#E2E2DC] dark:hover:bg-[#2F3730] transition-colors cursor-pointer"
                >
                  Voltar para a vitrine
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#ECECE8] dark:bg-[#222823] mx-auto flex items-center justify-center text-[#52524E] dark:text-[#B3BEB5]">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold text-[#141413] dark:text-[#F2F4F2]">
                  Sua sacola está vazia
                </p>
                <p className="text-sm text-[#666660] dark:text-[#A6B0A8] max-w-xs mx-auto">
                  Explore a vitrine e adicione suas peças favoritas para enviar o
                  pedido pelo WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] rounded-md bg-[#141413] dark:bg-[#3A523E] text-white text-sm font-medium hover:bg-[#2D3E30] dark:hover:bg-[#4B6850] transition-colors cursor-pointer"
              >
                Ver peças disponíveis
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3.5 bg-white dark:bg-[#191E1A] border border-black/8 dark:border-white/10 rounded-lg p-3"
                  >
                    <div
                      className={`w-20 aspect-[4/3] rounded overflow-hidden shrink-0 flex items-center justify-center text-[#8E8E87] dark:text-[#7F8981] ${
                        item.image
                          ? item.imageBgClass ?? 'bg-white'
                          : 'bg-[#EFEFED] dark:bg-[#222823]'
                      }`}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className={
                            item.imageRotate === 90
                              ? 'w-[75%] h-[133.333%] object-contain rotate-90'
                              : item.imageFit === 'cover'
                                ? 'w-full h-full object-cover'
                                : 'w-full h-full object-contain'
                          }
                        />
                      ) : (
                        <ImagePlus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#141413] dark:text-[#F2F4F2] truncate">
                            {item.code}. {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remover ${item.name}`}
                            className="text-[#666660] dark:text-[#A6B0A8] hover:text-[#B91C1C] dark:hover:text-[#F87171] transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#666660] dark:text-[#A6B0A8]">
                          {item.size ? `Tam. ${item.size} · ` : ''}
                          {item.category}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#141413] dark:text-[#F2F4F2] tabular-nums">
                        {item.price !== null
                          ? formatBRL(item.price)
                          : 'A definir'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-2 border-t border-black/8 dark:border-white/10">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#141413] dark:text-[#F2F4F2]">
                  Seus dados (opcional)
                </h3>
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome"
                    aria-label="Seu nome"
                    className="w-full min-h-[42px] px-3 rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#191E1A] text-sm text-[#141413] dark:text-[#F2F4F2] placeholder:text-[#8E8E87] dark:placeholder:text-[#7F8981] focus:outline-none focus:border-[#2D3E30] dark:focus:border-[#9FC0A5]"
                  />
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Observação ou dúvida (opcional)"
                    aria-label="Observação ou dúvida"
                    className="w-full min-h-[42px] px-3 rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#191E1A] text-sm text-[#141413] dark:text-[#F2F4F2] placeholder:text-[#8E8E87] dark:placeholder:text-[#7F8981] focus:outline-none focus:border-[#2D3E30] dark:focus:border-[#9FC0A5]"
                  />
                </div>
              </div>

              <div className="bg-white dark:bg-[#191E1A] border border-black/8 dark:border-white/10 rounded-lg p-4 space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between font-semibold text-[#141413] dark:text-[#F2F4F2] text-base">
                    <span>Total</span>
                    <span className="tabular-nums">
                      {hasUnpriced && total === 0
                        ? 'A consultar'
                        : formatBRL(total)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#666660] dark:text-[#A6B0A8]">
                    <span>Frete</span>
                    <span>Consultar frete</span>
                  </div>
                </div>

                {draftOrder && (
                  <a
                    href={draftOrder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleFinalizeToWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 min-h-[46px] rounded-md bg-[#141413] dark:bg-[#3A523E] text-white text-sm font-medium hover:bg-[#2D3E30] dark:hover:bg-[#4B6850] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>
                      Finalizar no WhatsApp
                      {total > 0 ? ` · ${formatBRL(total)}` : ''}
                    </span>
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
