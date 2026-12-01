import {useMemo, useState} from 'react';
import {IceCreamCone, Menu, Printer, Search, ShoppingBag, X} from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  serving?: string;
  highlight?: string;
}

interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
}

type IceCreamSize = '100 ml' | '250 ml' | '500 ml' | '1000 ml';

interface IceCreamFlavor {
  id: string;
  name: string;
  swatch: string;
  note: string;
  prices: Record<IceCreamSize, number>;
}

interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  quantity: number;
}

const IMAGES = {
  dessertSpread: '/src/assets/images/jk_dessert_spread_1796112665478.jpg',
  fruitSalad: '/src/assets/images/menu_fruit_salad_1796112668137.jpg',
  badamShake: '/src/assets/images/rabdi_badam_shake_1796112666881.jpg',
  specialLassi: '/src/assets/images/menu_special_lassi_1796112666294.jpg',
  coldCoffee: '/src/assets/images/cold_coco_coffee_1796112667017.jpg',
  specialFalooda: '/src/assets/images/menu_special_falooda_1796112667445.jpg',
};

const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'fruit-salad',
    title: 'Fruit Salad',
    subtitle: 'Chilled seasonal fruits folded in sweet cream',
    image: IMAGES.fruitSalad,
    imageAlt: 'Fruit Salad topped with vanilla ice cream, pomegranate, mango and dry fruits',
    items: [
      {id: 'fs-full-glass', name: 'Fruit Salad (Full Glass)', price: 50, serving: 'Full Glass'},
      {
        id: 'fs-with-ice-cream',
        name: 'Fruit Salad with Ice Cream',
        price: 60,
        serving: 'Full Glass + Scoop',
        highlight: 'Popular',
      },
    ],
  },
  {
    id: 'premium-badam-shake',
    title: 'Premium Badam Shake',
    subtitle: 'Thick almond milk infused with cardamom & saffron',
    image: IMAGES.badamShake,
    imageAlt: 'Chilled golden saffron Premium Badam Shake garnished with almonds and pistachios',
    items: [
      {id: 'pbs-full-glass', name: 'Premium Badam Shake (Full Glass)', price: 60, serving: 'Full Glass'},
      {
        id: 'pbs-with-ice-cream',
        name: 'Premium Badam Shake with Ice Cream',
        price: 70,
        serving: 'Full Glass + Scoop',
        highlight: 'House Favourite',
      },
    ],
  },
  {
    id: 'rabdi-badam-shake',
    title: 'Rabdi Badam Shake',
    subtitle: 'Layered with rich slow-reduced rabdi and toasted almonds',
    image: IMAGES.badamShake,
    imageAlt: 'Thick layered Rabdi Badam Shake with saffron, dry fruits and ice cream scoop',
    items: [
      {id: 'rbs-full-glass', name: 'Rabdi Badam Shake (Full Glass)', price: 70, serving: 'Full Glass'},
      {
        id: 'rbs-with-ice-cream',
        name: 'Rabdi Badam Shake with Ice Cream',
        price: 80,
        serving: 'Full Glass + Scoop',
      },
      {
        id: 'rbs-dry-fruit',
        name: 'Dry Fruit Shake',
        price: 90,
        serving: 'Loaded Dry Fruits',
        highlight: 'Rich Blend',
      },
    ],
  },
  {
    id: 'special-rabdi',
    title: 'Special Rabdi with Ice Cream',
    subtitle: 'Traditional condensed milk rabdi paired with velvety ice cream',
    image: IMAGES.dessertSpread,
    imageAlt: 'Special Kesar Dry Fruit Rabdi with Ice Cream served in a traditional chilled bowl',
    items: [
      {id: 'sr-rose', name: 'Rose Rabdi', price: 100, serving: 'With Ice Cream'},
      {id: 'sr-mango', name: 'Mango Rabdi', price: 100, serving: 'With Ice Cream'},
      {id: 'sr-kesar', name: 'Kesar Rabdi', price: 100, serving: 'With Ice Cream', highlight: 'Classic'},
      {id: 'sr-chocolate', name: 'Chocolate Rabdi', price: 100, serving: 'With Ice Cream'},
      {
        id: 'sr-dry-fruit',
        name: 'Dry Fruit Rabdi',
        price: 120,
        serving: 'With Ice Cream & Nuts',
        highlight: 'Signature',
      },
    ],
  },
  {
    id: 'special-lassi',
    title: 'Special Lassi with Ice Cream',
    subtitle: 'Thick churned sweet curd crowned with an artisanal scoop',
    image: IMAGES.specialLassi,
    imageAlt: 'Special Lassi crowned with Rajbhog saffron ice cream scoop, almonds and pistachios',
    items: [
      {id: 'sl-lassi', name: 'Lassi', price: 60, serving: 'With Ice Cream'},
      {id: 'sl-rose', name: 'Rose Lassi', price: 70, serving: 'With Ice Cream'},
      {id: 'sl-kesar', name: 'Kesar Lassi', price: 70, serving: 'With Ice Cream'},
      {id: 'sl-mango', name: 'Mango Lassi', price: 70, serving: 'With Ice Cream'},
      {id: 'sl-rajbhog', name: 'Rajbhog Lassi', price: 70, serving: 'With Ice Cream', highlight: 'Popular'},
      {id: 'sl-chocolate', name: 'Chocolate Lassi', price: 70, serving: 'With Ice Cream'},
      {
        id: 'sl-dry-fruit',
        name: 'Dry Fruit Lassi',
        price: 80,
        serving: 'With Ice Cream & Nuts',
        highlight: 'Loaded',
      },
    ],
  },
  {
    id: 'cold-coffee',
    title: 'Cold Coffee',
    subtitle: 'Chilled Cold Coco & Chocolate Blends · 250 ml',
    image: IMAGES.coldCoffee,
    imageAlt: 'Chilled Cold Coco and Cold Coffee topped with Oreo cookies and KitKat',
    items: [
      {id: 'cc-cold-coco', name: 'Cold Coco', price: 70, serving: '250 ml'},
      {id: 'cc-oreo', name: 'Oreo Cold Coco', price: 100, serving: '250 ml', highlight: 'Crowd Favourite'},
      {id: 'cc-kitkat', name: 'KitKat Cold Coco', price: 120, serving: '250 ml', highlight: 'Special'},
    ],
  },
  {
    id: 'special-falooda',
    title: 'Special Falooda',
    subtitle: 'Layered sabja seeds, falooda sev, chilled milk & ice cream',
    image: IMAGES.specialFalooda,
    imageAlt: 'Special Falooda glass layered with rose syrup, sabja seeds, sev, rabdi and ice cream',
    items: [
      {id: 'sf-rose', name: 'Rose Falooda', price: 100, serving: 'Tall Glass', highlight: 'Classic'},
      {id: 'sf-mango', name: 'Mango Falooda', price: 100, serving: 'Tall Glass'},
      {id: 'sf-pineapple', name: 'Pineapple Falooda', price: 100, serving: 'Tall Glass'},
      {id: 'sf-kesar', name: 'Kesar Falooda', price: 100, serving: 'Tall Glass'},
      {id: 'sf-chocolate', name: 'Chocolate Falooda', price: 100, serving: 'Tall Glass'},
      {id: 'sf-rajbhog', name: 'Rajbhog Falooda', price: 100, serving: 'Tall Glass'},
      {id: 'sf-dry-fruit', name: 'Dry Fruit Falooda', price: 100, serving: 'Tall Glass'},
      {
        id: 'sf-rabdi',
        name: 'Rabdi Falooda',
        price: 130,
        serving: 'Rich Rabdi Layer',
        highlight: 'Chef Special',
      },
    ],
  },
];

const ICE_CREAM_SIZES: IceCreamSize[] = ['100 ml', '250 ml', '500 ml', '1000 ml'];

const ICE_CREAM_FLAVORS: IceCreamFlavor[] = [
  {id: 'ic-vanilla', name: 'Vanilla', swatch: '#F5E6C8', note: 'Classic Creamy', prices: {'100 ml': 30, '250 ml': 75, '500 ml': 150, '1000 ml': 300}},
  {id: 'ic-mix-cassata', name: 'Mix Cassata', swatch: '#EC4899', note: 'Layered Trio', prices: {'100 ml': 40, '250 ml': 100, '500 ml': 200, '1000 ml': 400}},
  {id: 'ic-mango', name: 'Mango', swatch: '#F59E0B', note: 'Alphonso Rich', prices: {'100 ml': 40, '250 ml': 100, '500 ml': 200, '1000 ml': 400}},
  {id: 'ic-rose', name: 'Rose', swatch: '#F43F5E', note: 'Floral Gulkand', prices: {'100 ml': 40, '250 ml': 100, '500 ml': 200, '1000 ml': 400}},
  {id: 'ic-mava-malai', name: 'Mava Malai', swatch: '#FDE68A', note: 'Slow-Simmered Khoya', prices: {'100 ml': 40, '250 ml': 100, '500 ml': 200, '1000 ml': 400}},
  {id: 'ic-black-currant', name: 'Black Currant', swatch: '#7C3AED', note: 'Berry Tang', prices: {'100 ml': 40, '250 ml': 100, '500 ml': 200, '1000 ml': 400}},
  {id: 'ic-chocolate', name: 'Chocolate', swatch: '#78350F', note: 'Belgian Cocoa', prices: {'100 ml': 40, '250 ml': 100, '500 ml': 200, '1000 ml': 400}},
  {id: 'ic-oreo', name: 'Oreo', swatch: '#3F3F46', note: 'Cookie Crunch', prices: {'100 ml': 40, '250 ml': 100, '500 ml': 200, '1000 ml': 400}},
  {id: 'ic-kesar-pista', name: 'Kesar Pista', swatch: '#D97706', note: 'Saffron & Pistachio', prices: {'100 ml': 50, '250 ml': 125, '500 ml': 250, '1000 ml': 500}},
  {id: 'ic-pan-masala', name: 'Pan Masala', swatch: '#10B981', note: 'Calcutta Paan', prices: {'100 ml': 50, '250 ml': 125, '500 ml': 250, '1000 ml': 500}},
  {id: 'ic-kaju-draksh', name: 'Kaju Draksh', swatch: '#EAB308', note: 'Cashew & Raisin', prices: {'100 ml': 50, '250 ml': 125, '500 ml': 250, '1000 ml': 500}},
  {id: 'ic-rajbhog', name: 'Rajbhog', swatch: '#EA580C', note: 'Royal Saffron Nut', prices: {'100 ml': 50, '250 ml': 125, '500 ml': 250, '1000 ml': 500}},
  {id: 'ic-american-dry-fruit', name: 'American Dry Fruit', swatch: '#B45309', note: 'Roasted Nut Medley', prices: {'100 ml': 50, '250 ml': 125, '500 ml': 250, '1000 ml': 500}},
  {id: 'ic-hiramoti', name: 'Hiramoti', swatch: '#D4AF37', note: 'Signature Reserve', prices: {'100 ml': 60, '250 ml': 150, '500 ml': 300, '1000 ml': 600}},
];

function MenuImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1917] via-[#141417] to-[#0B0B0D] text-amber-400/70 p-6 text-center ${className}`}
      >
        <IceCreamCone className="w-10 h-10 mb-2" />
        <span className="text-xs font-medium text-zinc-400 max-w-[20ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function JkLogoSmall() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#DC2626" stroke="#D4AF37" strokeWidth="1.5" />
      <path
        d="M14.5 11.5 L17 13.5 L17 22.5 C17 25.5 14.8 27.5 11.8 27.5 C9.5 27.5 8 26 7.8 24 L10.5 23.6 C10.6 24.5 11.1 25 12 25 C13.3 25 14.2 24.2 14.2 22.3 L14.2 11.5 Z"
        fill="#FFFFFF"
      />
      <rect x="19" y="16.5" width="3" height="10.5" rx="0.6" fill="#FFFFFF" />
      <path
        d="M22.5 21.3 L28.5 16.5 L32.2 16.5 L25.5 21.5 L32.5 27 L28.6 27 L22.5 21.8 Z"
        fill="#FFFFFF"
      />
      <circle cx="20.5" cy="13" r="2" fill="#FACC15" />
      <circle cx="24" cy="9.8" r="1.6" fill="#2563EB" />
    </svg>
  );
}

function JkLogoLarge({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="JK Premium Ice Cream Since 1990 Logo"
    >
      <defs>
        <radialGradient id="jk-red-grad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="65%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </radialGradient>
        <linearGradient id="jk-gold-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="115" fill="none" stroke="url(#jk-gold-ring)" strokeWidth="2.5" opacity="0.85" />
      <circle cx="120" cy="120" r="109" fill="url(#jk-red-grad)" />
      <circle cx="120" cy="120" r="103" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
      <text x="120" y="46" textAnchor="middle" fill="#FFFBEB" fontSize="12" fontWeight="700" letterSpacing="2.4">
        SINCE - 1990
      </text>
      <path
        d="M84 72 L99 84 L99 125 C99 144 86 154 68 154 C54 154 45 146 44 134 L60 132 C61 138 64 140 69 140 C77 140 82 135 82 124 L82 72 Z"
        fill="#FFFFFF"
      />
      <rect x="108" y="96" width="16" height="56" rx="2" fill="#FFFFFF" />
      <path
        d="M126 122 L159 95 L182 95 L143 123 L184 152 L160 152 L126 125 Z"
        fill="#FFFFFF"
      />
      <circle cx="116" cy="80" r="10.5" fill="#FACC15" />
      <circle cx="134" cy="63" r="8.5" fill="#2563EB" />
      <text x="120" y="179" textAnchor="middle" fill="#FFFFFF" fontSize="15.5" fontWeight="800" letterSpacing="1.2">
        PREMIUM ICE CREAM
      </text>
      <line
        x1="66"
        y1="190"
        x2="174"
        y2="190"
        stroke="#FDE68A"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

function UpiQrCard() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="bg-white rounded-2xl p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] border-2 border-amber-400/50 max-w-[270px] w-full text-center text-zinc-900">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-900">
        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-zinc-300 text-xs">
            <span className="font-semibold text-amber-400">BHIM UPI</span>
            <span className="mt-1">JK Premium Ice Cream</span>
          </div>
        ) : (
          <img
            src="/assets/aistudio/1000198277_3f4b683c.jpg"
            alt="Official JK Premium Ice Cream BHIM UPI Scan and Pay QR Code"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="absolute top-0 left-0 w-[275%] max-w-none h-auto -translate-x-[27.8%] -translate-y-[36.8%]"
          />
        )}
      </div>
      <p className="mt-3 text-xs font-bold text-zinc-900">JK Premium Ice Cream</p>
      <p className="text-[11px] text-zinc-500">GPay · PhonePe · Paytm · BHIM</p>
    </div>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [iceCreamSize, setIceCreamSize] = useState<IceCreamSize>('100 ml');
  const [iceCreamView, setIceCreamView] = useState<'cards' | 'table'>('cards');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const heroShowcase = [
    {
      id: 'premium-ice-cream',
      label: 'Premium Ice Cream',
      detail: '14 Flavours · 100 ml to 1000 ml',
      img: IMAGES.dessertSpread,
    },
    {
      id: 'special-falooda',
      label: 'Special Falooda',
      detail: '8 Royal Flavours · From ₹100',
      img: IMAGES.specialFalooda,
    },
    {
      id: 'rabdi-badam-shake',
      label: 'Badam & Rabdi Shakes',
      detail: 'With Ice Cream · From ₹60',
      img: IMAGES.badamShake,
    },
    {
      id: 'cold-coffee',
      label: 'Cold Coffee & Cold Coco',
      detail: 'Chilled 250 ml · From ₹70',
      img: IMAGES.coldCoffee,
    },
  ];

  const categoryTabs = [
    {id: 'all', label: 'All Categories'},
    ...MENU_CATEGORIES.map((c) => ({id: c.id, label: c.title})),
    {id: 'premium-ice-cream', label: 'Premium Ice Cream'},
  ];

  const normalizedQuery = search.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return MENU_CATEGORIES.filter((cat) => {
      if (selectedCategory !== 'all' && selectedCategory !== cat.id) return false;
      if (!normalizedQuery) return true;
      return (
        cat.title.toLowerCase().includes(normalizedQuery) ||
        cat.subtitle.toLowerCase().includes(normalizedQuery) ||
        cat.items.some((i) => i.name.toLowerCase().includes(normalizedQuery))
      );
    }).map((cat) => ({
      ...cat,
      items: normalizedQuery
        ? cat.items.filter(
            (i) =>
              i.name.toLowerCase().includes(normalizedQuery) ||
              cat.title.toLowerCase().includes(normalizedQuery)
          )
        : cat.items,
    }));
  }, [selectedCategory, normalizedQuery]);

  const showIceCreamSection =
    selectedCategory === 'all' || selectedCategory === 'premium-ice-cream';

  const filteredFlavors = useMemo(() => {
    if (!normalizedQuery || 'premium ice cream'.includes(normalizedQuery)) {
      return ICE_CREAM_FLAVORS;
    }
    return ICE_CREAM_FLAVORS.filter(
      (f) =>
        f.name.toLowerCase().includes(normalizedQuery) ||
        f.note.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const hasAnyResults =
    filteredCategories.length > 0 || (showIceCreamSection && filteredFlavors.length > 0);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const whatsappOrderText = useMemo(() => {
    if (cart.length === 0) {
      return 'Hello JK Premium Ice Cream! I would like to place an order.';
    }
    const lines = cart.map(
      (i) =>
        `• ${i.name}${i.variant ? ` (${i.variant})` : ''} × ${i.quantity} = ₹${i.price * i.quantity}`
    );
    return `Hello JK Premium Ice Cream! I would like to order:\n${lines.join('\n')}\n\nTotal: ₹${totalAmount}`;
  }, [cart, totalAmount]);

  function addToCart(id: string, name: string, variant: string, price: number) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => (i.id === id ? {...i, quantity: i.quantity + 1} : i));
      }
      return [...prev, {id, name, variant, price, quantity: 1}];
    });
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? {...i, quantity: i.quantity + delta} : i))
        .filter((i) => i.quantity > 0)
    );
  }

  function jumpToCategory(catId: string) {
    setSelectedCategory(catId);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full bg-[#0B0B0D]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="flex items-center gap-2.5 text-white font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            <JkLogoSmall />
            <span>JK Premium Ice Cream</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300" aria-label="Primary">
            <a href="#home" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-orange-500">
              Home
            </a>
            <a href="#menu" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-orange-500">
              Menu
            </a>
            <a href="#scan-pay" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-orange-500">
              Scan &amp; Pay
            </a>
            <a href="#location" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-orange-500">
              Location
            </a>
            <a href="#contact" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-orange-500">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{totalCount > 0 ? `Order (${totalCount})` : 'Order Now'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <nav className="md:hidden border-t border-white/10 bg-[#121215] px-4 py-4 flex flex-col gap-1">
            {[
              {href: '#home', label: 'Home'},
              {href: '#menu', label: 'Menu'},
              {href: '#scan-pay', label: 'Scan & Pay'},
              {href: '#location', label: 'Location'},
              {href: '#contact', label: 'Contact'},
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-zinc-200 hover:bg-white/5 hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* HOME / COVER SECTION */}
        <section id="home" className="relative overflow-hidden bg-[#0B0B0D] border-b border-white/10">
          <div
            className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
            style={{background: 'radial-gradient(circle, #EA580C 0%, transparent 70%)'}}
          />
          <div
            className="pointer-events-none absolute top-20 right-0 w-[440px] h-[440px] rounded-full opacity-15 blur-3xl"
            style={{background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)'}}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium tracking-wide text-amber-400 mb-6">
                    <span>Since 1990</span>
                    <span className="text-zinc-500">·</span>
                    <span>Manavadar, Gujarat, India</span>
                    <span className="text-zinc-500">·</span>
                    <span className="text-zinc-300">Digital Menu</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-7">
                    <JkLogoLarge className="w-44 h-44 sm:w-52 sm:h-52 shrink-0 drop-shadow-[0_12px_32px_rgba(220,38,38,0.32)]" />
                    <div>
                      <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                        JK Premium Ice Cream
                      </h1>
                      <p className="mt-3 text-lg sm:text-xl font-medium text-amber-300 italic font-display">
                        &ldquo;Sweet Moments, Premium Taste&rdquo;
                      </p>
                    </div>
                  </div>

                  <p className="text-base text-zinc-300 leading-relaxed max-w-xl">
                    Handcrafted ice creams, rich slow-reduced Kesar Rabdi, chilled Badam Shakes,
                    Special Falooda, Lassi, Fruit Salad, and Cold Coco served fresh in Manavadar for
                    over three decades.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                  <a
                    href="#menu"
                    onClick={() => setSelectedCategory('all')}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold text-base transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                  >
                    <span>View Menu</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/5 hover:bg-white/10 border border-amber-400/40 text-amber-300 font-semibold text-base transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Order Now</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#141417] hover:bg-white/10 border border-white/15 text-zinc-200 hover:text-white font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Menu</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:h-full rounded-2xl overflow-hidden border border-white/10 bg-[#141417]">
                  <MenuImage
                    src={IMAGES.dessertSpread}
                    alt="JK Premium Ice Cream signature spread with Kesar Pista, Mango, Rose, Chocolate and Special Rabdi"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-medium tracking-wide text-amber-400 mb-1">
                      Falooda · Rabdi · Badam Shake · Ice Cream
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-semibold text-white">
                      Signature Artisanal Spread
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Category Showcase */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {heroShowcase.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => jumpToCategory(card.id)}
                  className="group text-left rounded-xl overflow-hidden bg-[#141417] border border-white/10 hover:border-orange-500/60 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    <MenuImage
                      src={card.img}
                      alt={card.label}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-amber-400 font-medium">{card.detail}</p>
                    <p className="mt-0.5 text-base font-semibold text-white group-hover:text-orange-400">
                      {card.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* COMPLETE MENU SECTION */}
        <section id="menu" className="py-16 lg:py-20 bg-[#0B0B0D]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <p className="text-sm font-medium text-amber-400 tracking-wide mb-2">
                  Complete Digital Menu · Prices in INR (₹)
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                  Crafted Fresh, Served Chilled
                </h2>
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="menu-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search falooda, rabdi, mango..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#141417] border border-white/15 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
              {categoryTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    selectedCategory === tab.id
                      ? 'bg-orange-600 text-white'
                      : 'bg-[#141417] text-zinc-300 border border-white/10 hover:border-amber-400/50 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {!hasAnyResults ? (
              <div className="mt-12 rounded-2xl bg-[#141417] border border-white/10 p-10 text-center">
                <p className="text-lg font-semibold text-white">No menu items matched &ldquo;{search}&rdquo;</p>
                <p className="mt-2 text-sm text-zinc-400">
                  Try searching for Falooda, Rabdi, Badam Shake, Lassi, Cold Coco, or Mango.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setSelectedCategory('all');
                  }}
                  className="mt-5 px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold cursor-pointer"
                >
                  Show Full Menu
                </button>
              </div>
            ) : (
              <>
                <div className="mt-10 space-y-14">
                  {filteredCategories.map((cat) => (
                    <div key={cat.id} id={cat.id} className="scroll-mt-24">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        <div className="lg:col-span-4 rounded-2xl overflow-hidden bg-[#141417] border border-white/10">
                          <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                            <MenuImage
                              src={cat.image}
                              alt={cat.imageAlt}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                          </div>
                          <div className="p-5">
                            <h3 className="font-display text-2xl font-bold text-white">{cat.title}</h3>
                            <p className="mt-1.5 text-sm text-zinc-400">{cat.subtitle}</p>
                          </div>
                        </div>

                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {cat.items.map((item) => (
                            <div
                              key={item.id}
                              className="group rounded-xl bg-[#141417] border border-white/10 hover:border-orange-500/60 p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-xs text-zinc-400">
                                    {cat.title}
                                    {item.serving ? ` · ${item.serving}` : ''}
                                    {item.highlight ? ` · ${item.highlight}` : ''}
                                  </p>
                                  <h4 className="mt-1 text-base font-semibold text-white group-hover:text-amber-300">
                                    {item.name}
                                  </h4>
                                </div>
                                <span className="font-mono tabular-nums text-lg font-semibold text-amber-400 shrink-0">
                                  ₹{item.price}
                                </span>
                              </div>
                              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                                <span className="text-xs text-zinc-500">Freshly prepared</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    addToCart(item.id, item.name, item.serving || '', item.price)
                                  }
                                  className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-orange-600 text-white cursor-pointer transition-colors whitespace-nowrap shrink-0"
                                >
                                  + Add to Order
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* PREMIUM ICE CREAM SECTION */}
                {showIceCreamSection && filteredFlavors.length > 0 && (
                  <div id="premium-ice-cream" className="mt-16 pt-14 border-t border-white/10 scroll-mt-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-10">
                      <div className="lg:col-span-4 rounded-2xl overflow-hidden bg-[#141417] border border-white/10">
                        <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                          <MenuImage
                            src={IMAGES.dessertSpread}
                            alt="Premium Ice Cream scoops in Kesar Pista, Mango, Rose, Chocolate and Rajbhog flavours"
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                        <div className="p-5">
                          <h3 className="font-display text-2xl font-bold text-white">Premium Ice Cream</h3>
                          <p className="mt-1.5 text-sm text-zinc-400">
                            14 signature flavours churned fresh · 100 ml to 1000 ml tubs
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                        <div>
                          <p className="text-sm font-medium text-amber-400 tracking-wide mb-2">
                            14 Signature Flavours · Available in 4 Pack Sizes
                          </p>
                          <h3 className="font-display text-3xl font-bold text-white">
                            Choose Your Pack Size &amp; Flavour
                          </h3>
                          <p className="mt-2 text-sm text-zinc-400 max-w-2xl">
                            Select from single-serve 100 ml cups up to family 1000 ml party packs
                            across classic vanilla, seasonal Alphonso mango, Kesar Pista, and royal
                            Hiramoti.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <div className="inline-flex items-center p-1 rounded-lg bg-[#141417] border border-white/10">
                            {ICE_CREAM_SIZES.map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setIceCreamSize(sz)}
                                className={`px-3 py-1.5 rounded-md font-mono tabular-nums text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                                  iceCreamSize === sz
                                    ? 'bg-orange-600 text-white'
                                    : 'text-zinc-300 hover:text-white'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                          <div className="inline-flex items-center p-1 rounded-lg bg-[#141417] border border-white/10">
                            <button
                              type="button"
                              onClick={() => setIceCreamView('cards')}
                              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                                iceCreamView === 'cards' ? 'bg-white text-black' : 'text-zinc-300'
                              }`}
                            >
                              Cards
                            </button>
                            <button
                              type="button"
                              onClick={() => setIceCreamView('table')}
                              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                                iceCreamView === 'table' ? 'bg-white text-black' : 'text-zinc-300'
                              }`}
                            >
                              All Sizes Table
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {iceCreamView === 'cards' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {filteredFlavors.map((f) => (
                          <div
                            key={f.id}
                            className="group rounded-xl bg-[#141417] border border-white/10 hover:border-orange-500/60 p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                  <span
                                    className="w-9 h-9 rounded-full shrink-0 border border-white/20"
                                    style={{backgroundColor: f.swatch}}
                                  />
                                  <div className="min-w-0">
                                    <p className="text-xs text-zinc-400 truncate">{f.note}</p>
                                    <h4 className="text-base font-semibold text-white truncate">
                                      {f.name}
                                    </h4>
                                  </div>
                                </div>
                                <span className="font-mono tabular-nums text-lg font-semibold text-amber-400 shrink-0">
                                  ₹{f.prices[iceCreamSize]}
                                </span>
                              </div>

                              <div className="mt-4 grid grid-cols-4 gap-1.5 pt-3 border-t border-white/5 text-center">
                                {ICE_CREAM_SIZES.map((sz) => (
                                  <button
                                    key={sz}
                                    type="button"
                                    onClick={() => setIceCreamSize(sz)}
                                    className={`py-1.5 px-1 rounded-md cursor-pointer ${
                                      sz === iceCreamSize
                                        ? 'bg-orange-600/25 border border-orange-500/60 text-white'
                                        : 'bg-white/[0.03] text-zinc-400'
                                    }`}
                                  >
                                    <span className="block text-[10px]">{sz}</span>
                                    <span className="block font-mono tabular-nums text-xs font-semibold text-amber-300">
                                      ₹{f.prices[sz]}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                addToCart(
                                  `${f.id}-${iceCreamSize}`,
                                  `${f.name} Ice Cream`,
                                  iceCreamSize,
                                  f.prices[iceCreamSize]
                                )
                              }
                              className="w-full px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-orange-600 text-white cursor-pointer transition-colors"
                            >
                              + Add {iceCreamSize}
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-2xl overflow-hidden bg-[#141417] border border-white/15 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-orange-600 text-white">
                              <th className="py-3.5 px-5 text-sm font-semibold">Flavour</th>
                              {ICE_CREAM_SIZES.map((sz) => (
                                <th
                                  key={sz}
                                  className="py-3.5 px-4 text-sm font-semibold text-right font-mono tabular-nums"
                                >
                                  {sz}
                                </th>
                              ))}
                              <th className="py-3.5 px-5 text-sm font-semibold text-right">
                                Quick Add ({iceCreamSize})
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {filteredFlavors.map((f) => (
                              <tr key={f.id} className="hover:bg-white/[0.03]">
                                <td className="py-3.5 px-5 font-medium text-white">{f.name}</td>
                                {ICE_CREAM_SIZES.map((sz) => (
                                  <td
                                    key={sz}
                                    className={`py-3.5 px-4 text-right font-mono tabular-nums text-sm ${
                                      sz === iceCreamSize
                                        ? 'text-amber-300 font-semibold'
                                        : 'text-zinc-300'
                                    }`}
                                  >
                                    ₹{f.prices[sz]}
                                  </td>
                                ))}
                                <td className="py-3.5 px-5 text-right">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      addToCart(
                                        `${f.id}-${iceCreamSize}`,
                                        `${f.name} Ice Cream`,
                                        iceCreamSize,
                                        f.prices[iceCreamSize]
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-md text-xs font-semibold bg-white/10 hover:bg-orange-600 text-white cursor-pointer"
                                  >
                                    + Add
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* SCAN & PAY + GOOGLE MAPS */}
        <section className="py-16 lg:py-20 bg-[#111114] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div
                id="scan-pay"
                className="lg:col-span-5 scroll-mt-24 rounded-2xl bg-[#18181C] border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-amber-400 tracking-wide mb-2">
                    Instant UPI Payment · BHIM UPI
                  </p>
                  <h2 className="font-display text-3xl font-bold text-white tracking-tight">
                    Scan &amp; Pay
                  </h2>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                    Scan the official JK Premium Ice Cream UPI QR code using PhonePe, Google Pay,
                    Paytm, or BHIM.
                  </p>
                </div>

                <div className="my-7 flex justify-center">
                  <UpiQrCard />
                </div>

                <div className="pt-4 border-t border-white/10 text-xs text-zinc-400">
                  Orders accepted for weddings, parties &amp; auspicious occasions.
                </div>
              </div>

              <div
                id="location"
                className="lg:col-span-7 scroll-mt-24 rounded-2xl bg-[#18181C] border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs font-medium text-amber-400 tracking-wide mb-2">
                      Visit Our Parlour
                    </p>
                    <h2 className="font-display text-3xl font-bold text-white">
                      Find Us in Manavadar
                    </h2>
                    <p className="mt-1.5 text-sm text-zinc-300">
                      JK Premium Ice Cream · Manavadar, Gujarat, India
                    </p>
                  </div>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=JK+Premium+Ice+Cream+Manavadar+Gujarat+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Get Directions</span>
                  </a>
                </div>

                <div className="relative w-full min-h-[300px] sm:min-h-[340px] flex-1 rounded-xl overflow-hidden border border-white/10 bg-zinc-900">
                  <iframe
                    title="JK Premium Ice Cream Manavadar Map"
                    src="https://maps.google.com/maps?q=JK%20Premium%20Ice%20Cream%20Manavadar%20Gujarat%20India&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full min-h-[300px] sm:min-h-[340px] border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-16 lg:py-20 bg-[#0B0B0D] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#141417] border border-white/10 p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <p className="text-sm font-medium text-amber-400 tracking-wide mb-2">
                    Contact &amp; Party Orders · Since 1990
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    Order Fresh From JK Premium Ice Cream
                  </h2>
                  <p className="mt-3 text-base text-zinc-300 leading-relaxed max-w-xl">
                    Orders accepted for weddings, parties &amp; auspicious occasions. Reach us
                    directly by phone, WhatsApp, or Instagram.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Order Now</span>
                    </button>
                    <a
                      href="https://wa.me/919016810468?text=Hello%20JK%20Premium%20Ice%20Cream!%20I%20would%20like%20to%20place%20an%20order."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1E1E24] hover:bg-[#26262E] border border-white/15 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>WhatsApp Order</span>
                    </a>
                    <a
                      href="https://www.instagram.com/jk_icecream_manavadar/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1E1E24] hover:bg-[#26262E] border border-white/15 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>@JK_ICECREAM_MANAVADAR</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="tel:+919016810468"
                    className="rounded-xl bg-[#0B0B0D] border border-white/10 hover:border-orange-500/60 p-5 transition-all block"
                  >
                    <span className="text-xs font-medium text-amber-400">Primary Contact</span>
                    <p className="mt-2 text-lg font-bold text-white">Jayesh</p>
                    <p className="mt-1 font-mono tabular-nums text-base font-semibold text-amber-300">
                      +91 90168 10468
                    </p>
                    <p className="mt-2 text-xs text-zinc-400">
                      Tap to call or message on WhatsApp
                    </p>
                  </a>
                  <div className="rounded-xl bg-[#0B0B0D] border border-white/10 p-5">
                    <span className="text-xs font-medium text-zinc-400">Cover Card Contact</span>
                    <p className="mt-2 text-lg font-bold text-white">Rambhai</p>
                    <p className="mt-1 font-mono tabular-nums text-base font-semibold text-zinc-200">
                      +91 94276 359••
                    </p>
                    <p className="mt-2 text-xs text-zinc-500">
                      Manavadar Parlour Inquiries
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#070709] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <JkLogoLarge className="w-12 h-12 shrink-0" />
              <div>
                <p className="font-display text-lg font-bold text-white">JK Premium Ice Cream</p>
                <p className="text-xs text-zinc-400">Since 1990 · Manavadar, Gujarat, India</p>
              </div>
            </div>

            <p className="font-display text-xl sm:text-2xl font-semibold text-amber-400 italic text-center">
              &ldquo;Thank You for Visiting!&rdquo;
            </p>

            <div className="flex items-center gap-5 text-sm font-medium">
              <a
                href="https://www.google.com/maps/search/?api=1&query=JK+Premium+Ice+Cream+Manavadar+Gujarat+India"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 hover:text-orange-400"
              >
                Google Maps
              </a>
              <a
                href="https://www.instagram.com/jk_icecream_manavadar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 hover:text-orange-400"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ORDER DRAWER */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
          <div className="absolute inset-0" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-full max-w-md bg-[#141417] border-l border-white/15 h-full flex flex-col justify-between shadow-2xl">
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-white">Your Order Tray</h2>
                <p className="text-xs text-zinc-400">JK Premium Ice Cream · Manavadar</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 rounded-lg text-zinc-300 hover:bg-white/10 hover:text-white flex items-center justify-center cursor-pointer"
                aria-label="Close order drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-base font-semibold text-white">Your order tray is empty</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Tap &ldquo;+ Add to Order&rdquo; on any item to build your order.
                  </p>
                </div>
              ) : (
                cart.map((i) => (
                  <div
                    key={i.id}
                    className="rounded-xl bg-[#0B0B0D] border border-white/10 p-4 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{i.name}</p>
                      {i.variant && <p className="text-xs text-zinc-400">{i.variant}</p>}
                      <p className="mt-1 font-mono tabular-nums text-xs text-amber-400">
                        ₹{i.price} each
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(i.id, -1)}
                        className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                        aria-label={`Decrease quantity of ${i.name}`}
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-mono tabular-nums text-sm font-semibold text-white">
                        {i.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(i.id, 1)}
                        className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                        aria-label={`Increase quantity of ${i.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-6 py-5 border-t border-white/10 bg-[#0F0F12] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-300">Estimated Total</span>
                <span className="font-mono tabular-nums text-2xl font-bold text-amber-400">
                  ₹{totalAmount}
                </span>
              </div>
              <a
                href={`https://wa.me/919016810468?text=${encodeURIComponent(whatsappOrderText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold"
              >
                Order via WhatsApp (+91 90168 10468)
              </a>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    document.getElementById('scan-pay')?.scrollIntoView({behavior: 'smooth'});
                  }}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
                >
                  Scan &amp; Pay QR
                </button>
                <button
                  type="button"
                  onClick={() => setCart([])}
                  className="px-4 py-2.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-zinc-300 text-xs font-medium cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
