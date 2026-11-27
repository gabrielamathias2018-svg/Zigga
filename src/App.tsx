import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, MessageCircle, Moon, Search, Sun, X } from 'lucide-react';
import {
  buildWhatsAppLink,
  CATEGORIES,
  INITIAL_PRODUCTS,
  Product,
  ProductCategory,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';

type CategoryFilter = 'Todas' | ProductCategory;

const WHATSAPP_CONTACT_URL = buildWhatsAppLink(
  'Olá, Brechó Zigga! Vim pela vitrine online e gostaria de consultar peças disponíveis.'
);

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return INITIAL_PRODUCTS.filter((item) => {
      if (selectedCategory !== 'Todas' && item.category !== selectedCategory) {
        return false;
      }
      if (query) {
        const searchable = [
          item.code,
          item.name,
          item.category,
          item.brand,
          item.size,
          item.fit,
          item.color,
          item.composition,
          item.pattern,
          item.details,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const groupedByCategory = useMemo(() => {
    const categoriesToShow =
      selectedCategory === 'Todas' ? CATEGORIES : [selectedCategory];
    return categoriesToShow
      .map((category) => ({
        category,
        items: filteredProducts.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredProducts, selectedCategory]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev;
      return [...prev, product];
    });
    setActiveProduct(null);
    showToast(`${product.name} adicionada à sacola`);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearFilters = () => {
    setSelectedCategory('Todas');
    setSearchQuery('');
  };

  const cartIds = useMemo(
    () => new Set(cartItems.map((item) => item.id)),
    [cartItems]
  );

  return (
    <div
      id="topo"
      className="min-h-screen flex flex-col bg-[#F7F7F5] dark:bg-[#111412] text-[#141413] dark:text-[#F2F4F2]"
    >
      <Navbar
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {/* Public Storefront Editorial Header */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-10 sm:pt-14 sm:pb-12 border-b border-black/10 dark:border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#52524E] dark:text-[#A6B0A8]">
                Brechó Zigga · Vitrine online
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#141413] dark:text-[#F2F4F2] leading-[1.05]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                Peças selecionadas com estilo único.
              </h1>
              <p className="text-base text-[#52524E] dark:text-[#B3BEB5] leading-relaxed">
                Navegue pelas categorias, confira tamanho, caimento e detalhes
                de cada peça e finalize sua escolha em segundos pelo WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-md bg-[#141413] dark:bg-[#3A523E] text-white text-sm font-medium hover:bg-[#2D3E30] dark:hover:bg-[#4B6850] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D3E30] dark:focus-visible:outline-[#9FC0A5]"
              >
                <span>Ver peças</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[44px] rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#191E1A] text-sm font-medium text-[#141413] dark:text-[#F2F4F2] hover:bg-[#EFEFED] dark:hover:bg-[#222823] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#2D3E30] dark:text-[#9FC0A5]"
                  aria-hidden="true"
                />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Categorized Public Catalog */}
        <section
          id="catalogo"
          className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 sm:py-12"
        >
          {/* Category & Search Toolbar */}
          <div
            id="categorias"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10 pb-6 border-b border-black/8 dark:border-white/10"
          >
            <div
              role="tablist"
              aria-label="Filtrar por categoria"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECECE8] dark:bg-[#1B201C] rounded-lg"
            >
              {(['Todas', ...CATEGORIES] as CategoryFilter[]).map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-2 min-h-[36px] rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#2A332B] text-[#141413] dark:text-white shadow-sm'
                        : 'text-[#52524E] dark:text-[#A6B0A8] hover:text-[#141413] dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="w-4 h-4 text-[#666660] dark:text-[#A6B0A8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar peça, marca ou cor..."
                  aria-label="Buscar produtos"
                  className="w-full min-h-[40px] pl-9 pr-3 rounded-md border border-black/12 dark:border-white/15 bg-white dark:bg-[#191E1A] text-sm text-[#141413] dark:text-[#F2F4F2] placeholder:text-[#8E8E87] dark:placeholder:text-[#7F8981] focus:outline-none focus:border-[#2D3E30] dark:focus:border-[#9FC0A5]"
                />
              </div>

              <span className="hidden md:inline text-xs text-[#666660] dark:text-[#A6B0A8] tabular-nums whitespace-nowrap">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'peça' : 'peças'}
              </span>
            </div>
          </div>

          {/* Categorized Product Groups */}
          {groupedByCategory.length > 0 ? (
            <div className="space-y-12 sm:space-y-14">
              {groupedByCategory.map((group) => (
                <div key={group.category} className="space-y-5 sm:space-y-6">
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/8 dark:border-white/10">
                    <h2 className="font-display text-lg sm:text-2xl font-semibold text-[#141413] dark:text-[#F2F4F2]">
                      {group.category}
                    </h2>
                    <span className="text-xs font-medium text-[#666660] dark:text-[#A6B0A8] tabular-nums">
                      {group.items.length}{' '}
                      {group.items.length === 1 ? 'peça' : 'peças'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7">
                    {group.items.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        inCart={cartIds.has(product.id)}
                        onSelect={(p) => setActiveProduct(p)}
                        onAddToCart={handleAddToCart}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-white dark:bg-[#191E1A] border border-black/8 dark:border-white/10 rounded-lg space-y-4">
              <p className="font-display text-xl font-semibold text-[#141413] dark:text-[#F2F4F2]">
                Nenhuma peça encontrada com essa busca.
              </p>
              <p className="text-sm text-[#666660] dark:text-[#A6B0A8] max-w-md mx-auto">
                Tente buscar por outro termo ou visualize todas as categorias
                disponíveis na vitrine.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-5 py-2.5 min-h-[40px] rounded-md bg-[#141413] dark:bg-[#3A523E] text-white text-sm font-medium hover:bg-[#2D3E30] dark:hover:bg-[#4B6850] transition-colors cursor-pointer"
              >
                Ver todas as peças
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#151A16]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <a
              href="#topo"
              aria-label="ZIGGA"
              className="h-7 overflow-hidden inline-flex items-center"
            >
              <img
                src="/assets/aistudio/z_162e729f.png"
                alt="ZIGGA"
                className="w-[112px] max-w-none -mx-2.5 mix-blend-multiply dark:mix-blend-screen dark:contrast-125 dark:invert dark:hue-rotate-180 dark:brightness-110"
              />
            </a>
            <p className="text-xs text-[#666660] dark:text-[#A6B0A8]">
              Vitrine online · Pedidos pelo WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52524E] dark:text-[#B3BEB5]">
            <a
              href="#topo"
              className="hover:text-[#141413] dark:hover:text-white transition-colors"
            >
              Vitrine
            </a>
            <a
              href="#catalogo"
              className="hover:text-[#141413] dark:hover:text-white transition-colors"
            >
              Catálogo
            </a>
            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#2D3E30] dark:hover:text-[#9FC0A5] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp (42) 99945-2635</span>
            </a>
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
              className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-white transition-colors cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Modo claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Modo escuro</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Non-blocking feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-4 bg-[#141413] dark:bg-[#222A24] text-white px-4 py-3 rounded-lg shadow-lg border border-transparent dark:border-white/12 text-sm"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold text-[#B8D4BE] hover:underline whitespace-nowrap cursor-pointer"
          >
            Ver sacola
          </button>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dispensar aviso"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <ProductModal
        product={activeProduct}
        inCart={activeProduct ? cartIds.has(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
