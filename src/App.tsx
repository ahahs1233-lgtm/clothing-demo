import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Heart,
  Home,
  Search,
  ShoppingBag,
  Store,
  User,
} from 'lucide-react';
import { AccountScreen } from './components/AccountScreen';
import { CartScreen } from './components/CartScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { ShopScreen } from './components/ShopScreen';
import { INITIAL_DEMO_ORDERS, PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategoryKey,
  ColorOption,
  DemoOrder,
  FlyingItemState,
  Product,
  ScreenKey,
  SizeOption,
} from './types';

const STORAGE_KEYS = {
  CART: 'naseej_cart_v2',
  FAVORITES: 'naseej_favorites_v2',
  ORDERS: 'naseej_orders_v2',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('home');
  const [previousScreen, setPreviousScreen] = useState<ScreenKey>('home');
  const [activeProduct, setActiveProduct] = useState<Product>(PRODUCTS[0]);
  const [shopCategory, setShopCategory] = useState<CategoryKey>('all');
  const [onlySale, setOnlySale] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.FAVORITES, ['w-1', 'a-1'])
  );
  const [orders, setOrders] = useState<DemoOrder[]>(() =>
    readStorage<DemoOrder[]>(STORAGE_KEYS.ORDERS, INITIAL_DEMO_ORDERS)
  );

  const [flyingItems, setFlyingItems] = useState<FlyingItemState[]>([]);
  const [cartBouncing, setCartBouncing] = useState(false);
  const cartTabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch {
      // ignore quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore quota errors
    }
  }, [orders]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const navigateTo = (nextScreen: ScreenKey) => {
    setScreen((curr) => {
      if (curr !== 'product') {
        setPreviousScreen(curr);
      }
      return nextScreen;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (product: Product) => {
    setActiveProduct(product);
    navigateTo('product');
  };

  const handleSelectCategory = (category: CategoryKey, saleFilter = false) => {
    setShopCategory(category);
    setOnlySale(saleFilter);
    navigateTo('shop');
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const triggerFlyToCart = (originRect?: DOMRect, imageUrl?: string) => {
    if (!originRect || !imageUrl || !cartTabRef.current) {
      setCartBouncing(true);
      window.setTimeout(() => setCartBouncing(false), 500);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCartBouncing(true);
      window.setTimeout(() => setCartBouncing(false), 300);
      return;
    }

    const targetRect = cartTabRef.current.getBoundingClientRect();
    const id = Date.now() + Math.random();

    const flying: FlyingItemState = {
      id,
      imageUrl,
      startX: originRect.left + originRect.width / 2 - 22,
      startY: originRect.top + originRect.height / 2 - 22,
      endX: targetRect.left + targetRect.width / 2 - 14,
      endY: targetRect.top + targetRect.height / 2 - 14,
    };

    setFlyingItems((prev) => [...prev, flying]);

    window.setTimeout(() => {
      setFlyingItems((prev) => prev.filter((f) => f.id !== id));
      setCartBouncing(true);
      window.setTimeout(() => setCartBouncing(false), 480);
    }, 520);
  };

  const handleAddToCart = (
    product: Product,
    size: SizeOption,
    color: ColorOption,
    originRect?: DOMRect,
    imageUrl?: string,
    quantity = 1
  ) => {
    const key = `${product.id}__${size}__${color.name}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, productId: product.id, size, color, quantity }];
    });

    triggerFlyToCart(originRect, imageUrl);
  };

  const handleUpdateCartQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => setCart([]);

  const handlePlaceDemoOrder = (order: DemoOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  const currentTab: ScreenKey = screen === 'product' ? 'shop' : screen;

  return (
    <div className="min-h-screen bg-[#F6F1E9] text-[#111111]" dir="rtl">
      {/* Compact Sticky Top Bar (48px) */}
      <header className="sticky top-0 z-40 h-12 border-b border-[#111111]/10 bg-[#F6F1E9]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-2xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0"
          >
            نسيج
          </button>

          {/* Required Demo Badge (unboxed editorial caption) */}
          <span className="truncate text-[11px] font-medium text-[#111111]/65 sm:text-xs">
            نموذج تجريبي من أحمد ديجتل
          </span>

          {/* Single Primary Quick Action */}
          <button
            type="button"
            onClick={() => navigateTo('shop')}
            aria-label="البحث في المتجر"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#E9DFD0]"
          >
            <Search className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      {/* Main Content with Smooth Page Transitions */}
      <main className="min-h-[calc(100vh-140px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${screen}-${screen === 'product' ? activeProduct.id : ''}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {screen === 'home' && (
              <HomeScreen
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onOpenProduct={handleOpenProduct}
                onSelectCategory={handleSelectCategory}
                onAddToCart={(p, s, c, rect, url) => handleAddToCart(p, s, c, rect, url, 1)}
              />
            )}

            {screen === 'shop' && (
              <ShopScreen
                selectedCategory={shopCategory}
                onChangeCategory={setShopCategory}
                onlySale={onlySale}
                onChangeOnlySale={setOnlySale}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onOpenProduct={handleOpenProduct}
                onAddToCart={(p, s, c, rect, url) => handleAddToCart(p, s, c, rect, url, 1)}
              />
            )}

            {screen === 'product' && (
              <ProductDetailScreen
                product={activeProduct}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onBack={() => navigateTo(previousScreen)}
                onOpenProduct={handleOpenProduct}
                onAddToCart={handleAddToCart}
              />
            )}

            {screen === 'cart' && (
              <CartScreen
                cart={cart}
                onUpdateQuantity={handleUpdateCartQuantity}
                onRemoveItem={handleRemoveCartItem}
                onClearCart={handleClearCart}
                onOpenProduct={handleOpenProduct}
                onGoShop={() => navigateTo('shop')}
                onGoOrders={() => navigateTo('account')}
                onPlaceDemoOrder={handlePlaceDemoOrder}
              />
            )}

            {screen === 'favorites' && (
              <FavoritesScreen
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onOpenProduct={handleOpenProduct}
                onAddToCart={(p, s, c, rect, url) => handleAddToCart(p, s, c, rect, url, 1)}
                onGoShop={() => navigateTo('shop')}
              />
            )}

            {screen === 'account' && (
              <AccountScreen
                orders={orders}
                favoritesCount={favorites.length}
                cartCount={cartCount}
                onGoShop={() => navigateTo('shop')}
                onGoFavorites={() => navigateTo('favorites')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Flying Add-to-Cart Thumbnails */}
      {flyingItems.map((fly) => (
        <motion.div
          key={fly.id}
          initial={{
            position: 'fixed',
            left: fly.startX,
            top: fly.startY,
            width: 44,
            height: 44,
            scale: 1,
            opacity: 1,
            zIndex: 60,
          }}
          animate={{
            left: fly.endX,
            top: fly.endY,
            width: 28,
            height: 28,
            scale: 0.45,
            opacity: 0.85,
          }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none overflow-hidden rounded-full border-2 border-[#E4472B] bg-[#F6F1E9] shadow-lg"
        >
          <img
            src={fly.imageUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </motion.div>
      ))}

      {/* Fixed Bottom Tab Bar (60px height, responsive floating dock on desktop) */}
      <nav
        aria-label="التنقل الرئيسي"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#111111]/12 bg-[#F6F1E9]/92 backdrop-blur-md md:inset-x-auto md:bottom-4 md:left-1/2 md:w-full md:max-w-lg md:-translate-x-1/2 md:rounded-[24px] md:border md:shadow-[0_18px_40px_-14px_rgba(17,17,17,0.22)]"
      >
        <div className="grid h-[60px] grid-cols-5 items-center px-1">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'home' ? 'text-[#E4472B]' : 'text-[#111111]/70 hover:text-[#111111]'
            }`}
          >
            <Home className="h-5 w-5" strokeWidth={currentTab === 'home' ? 2.4 : 1.8} />
            <span className="text-[10px] font-bold">الرئيسية</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('shop')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'shop' ? 'text-[#E4472B]' : 'text-[#111111]/70 hover:text-[#111111]'
            }`}
          >
            <Store className="h-5 w-5" strokeWidth={currentTab === 'shop' ? 2.4 : 1.8} />
            <span className="text-[10px] font-bold">المتجر</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('favorites')}
            className={`relative flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'favorites'
                ? 'text-[#E4472B]'
                : 'text-[#111111]/70 hover:text-[#111111]'
            }`}
          >
            <div className="relative">
              <Heart
                className="h-5 w-5"
                strokeWidth={currentTab === 'favorites' ? 2.4 : 1.8}
              />
              {favorites.length > 0 && (
                <span className="absolute -top-1.5 -left-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#111111] px-1 text-[9px] font-extrabold text-[#F6F1E9] tabular-nums">
                  {favorites.length}
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold">المفضلة</span>
          </button>

          <button
            ref={cartTabRef}
            type="button"
            onClick={() => navigateTo('cart')}
            className={`relative flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'cart' ? 'text-[#E4472B]' : 'text-[#111111]/70 hover:text-[#111111]'
            }`}
          >
            <div
              className={`relative ${
                cartBouncing
                  ? 'animate-cart-bounce'
                  : cartCount > 0
                  ? 'animate-cart-breathe'
                  : ''
              }`}
            >
              <ShoppingBag
                className="h-5 w-5"
                strokeWidth={currentTab === 'cart' ? 2.4 : 1.8}
              />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -left-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E4472B] px-1 text-[9px] font-extrabold text-white tabular-nums">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold">السلة</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('account')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
              currentTab === 'account'
                ? 'text-[#E4472B]'
                : 'text-[#111111]/70 hover:text-[#111111]'
            }`}
          >
            <User className="h-5 w-5" strokeWidth={currentTab === 'account' ? 2.4 : 1.8} />
            <span className="text-[10px] font-bold">حسابي</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
