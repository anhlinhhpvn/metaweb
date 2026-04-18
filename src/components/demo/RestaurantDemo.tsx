import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Utensils, 
  ShoppingBag, 
  Calendar, 
  Users, 
  Clock, 
  MapPin, 
  ChevronRight,
  Menu as MenuIcon,
  X,
  Star,
  Info,
  Plus,
  Minus,
  Trash2,
  CheckCircle2
} from 'lucide-react';

type Tab = 'home' | 'order' | 'reservation' | 'menu' | 'about';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  img: string;
  desc: string;
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Hovězí Steak Fillet', price: 620, category: 'Hlavní chody', img: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&q=80&w=400', desc: 'Prémiová svíčková, pepřová demi-glace, lanýžová kaše.' },
  { id: 2, name: 'Krémová Dýňová', price: 145, category: 'Polévky', img: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&q=80&w=400', desc: 'Hokkaido krém, opražená semínka, dýňový olej.' },
  { id: 3, name: 'Tagliatelle Truffle', price: 380, category: 'Těstoviny', img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=400', desc: 'Čerstvé těstoviny, černý lanýž, parmazán Reggiano.' },
  { id: 4, name: 'Pistáciový Fondán', price: 210, category: 'Dezerty', img: 'https://images.unsplash.com/photo-1541919329513-35f7af297129?auto=format&fit=crop&q=80&w=400', desc: 'Teplý střed, pistáciová zmrzlina, malinový prach.' },
  { id: 5, name: 'Domácí Limonáda Malina', price: 95, category: 'Nápoje', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400', desc: 'Čerstvé maliny, bio sirup, máta, soda.' },
  { id: 6, name: 'Ryzlink Rýnský 2021', price: 580, category: 'Vína', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400', desc: 'Vinařství Sonberk, VOC Pálava, suché.' },
  { id: 7, name: 'Kulajda s Hříbky', price: 135, category: 'Polévky', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400', desc: 'Tradiční jihočeská, zastřené vejce, kopr.' },
  { id: 8, name: 'Kachní Prso Sous-vide', price: 450, category: 'Hlavní chody', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400', desc: 'Červené zelí s badyánem, bramborové lokše.' },
];

export function RestaurantDemo() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const menuItems = [
    { id: 'home', label: 'Domů', icon: <Utensils className="w-4 h-4" /> },
    { id: 'order', label: 'Objednávka online', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'reservation', label: 'Rezervace', icon: <Calendar className="w-4 h-4" /> },
    { id: 'menu', label: 'Jídelní lístek', icon: <MenuIcon className="w-4 h-4" /> },
    { id: 'about', label: 'O nás', icon: <Info className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full h-full bg-[#0a0a0a] text-white flex flex-col font-sans overflow-hidden border border-white/10 rounded-2xl shadow-2xl relative">
      {/* Mini Navbar */}
      <nav className="flex items-center justify-between px-4 py-3 bg-black/40 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-orange-500 rounded-md flex items-center justify-center">
             <Utensils className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-xs font-black tracking-tighter">LUXOR RESTAURANT</span>
        </div>
        
        <div className="hidden sm:flex items-center gap-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors relative py-1 ${
                activeTab === item.id ? 'text-orange-500' : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div layoutId="nav-glow" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,1)]" />
              )}
            </button>
          ))}
        </div>

        <button className="sm:hidden text-white p-1">
          <MenuIcon className="w-4 h-4" />
        </button>
      </nav>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
            className="p-4 pb-20"
          >
            {activeTab === 'home' && <HomeView onNavigate={setActiveTab} />}
            {activeTab === 'menu' && <MenuView onAddToCart={addToCart} />}
            {activeTab === 'reservation' && <ReservationView />}
            {activeTab === 'order' && (
              <OrderView 
                cart={cart} 
                onAddToCart={addToCart} 
                onUpdateQty={updateQuantity} 
                onRemove={removeFromCart} 
              />
            )}
            {activeTab === 'about' && <AboutView />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Persistent Mini Cart Bar */}
      {cart.length > 0 && activeTab !== 'order' && (
        <motion.div 
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          className="absolute bottom-4 left-4 right-4 bg-orange-500 rounded-xl p-3 flex items-center justify-between shadow-2xl cursor-pointer hover:bg-orange-600 transition-colors z-20"
          onClick={() => setActiveTab('order')}
        >
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                 <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-white">{cart.reduce((ac, cv) => ac + cv.quantity, 0)} položek</span>
           </div>
           <div className="flex items-center gap-2">
              <span className="text-sm font-black text-white">{cart.reduce((ac, cv) => ac + (cv.price * cv.quantity), 0)} Kč</span>
              <ChevronRight className="w-4 h-4 text-white/50" />
           </div>
        </motion.div>
      )}

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-[60px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[60px] -z-10 pointer-events-none" />
    </div>
  );
}

function HomeView({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  return (
    <div className="space-y-6">
      <div className="relative aspect-video rounded-xl overflow-hidden group shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" 
          alt="Restaurant"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-black italic tracking-tighter leading-none">DEGUSTAČNÍ<br />ZÁŽITEK</h2>
            <p className="text-[10px] text-gray-300 max-w-xs font-medium uppercase tracking-widest">Moderní gastronomie v srdci Prahy s dotykem công nghệ của Metaweb.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => onNavigate('order')}
          className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group"
        >
          <Plus className="w-5 h-5 text-orange-500 mb-2 group-hover:scale-110 transition-transform" />
          <p className="text-xs font-bold uppercase tracking-widest">Objednat online</p>
          <p className="text-[8px] text-gray-500 mt-1 uppercase">S doručením až k vám</p>
        </button>
        <button 
          onClick={() => onNavigate('reservation')}
          className="p-4 bg-orange-500 rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 group"
        >
          <Calendar className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
          <p className="text-xs font-bold uppercase tracking-widest text-white">Rezervace</p>
          <p className="text-[8px] text-white/70 mt-1 uppercase">Zarezervujte si stůl</p>
        </button>
      </div>

      <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4 shadow-sm">
        <div className="flex-1">
          <div className="flex items-center gap-1 mb-1">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 text-orange-500 fill-orange-500" />)}
          </div>
          <p className="text-[9px] font-bold text-white uppercase tracking-wider">Hệ thống quản lý thông minh</p>
          <p className="text-[8px] text-gray-400 mt-0.5 uppercase tracking-tighter italic">Quản lý hiệu quả, dấn đầu xu hướng cùng Metaweb OS</p>
        </div>
        <div className="w-px h-8 bg-white/10" />
        <div className="text-center">
          <p className="text-xs font-black text-orange-500 leading-none">4.9</p>
          <p className="text-[7px] text-gray-500 font-bold uppercase mt-0.5">Rating</p>
        </div>
      </div>
    </div>
  );
}

function MenuView({ onAddToCart }: { onAddToCart: (product: Product) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">Jídelní<br />lístek</h2>
          <div className="h-1 w-8 bg-orange-500 mt-2" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-hide">
           {['Vše', 'Hlavní chody', 'Polévky', 'Těstoviny', 'Dezerty', 'Nápoje', 'Vína'].map(cat => (
             <button key={cat} className={`px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest whitespace-nowrap ${cat === 'Vše' ? 'bg-orange-500 text-white' : 'bg-white/5 text-gray-400'}`}>{cat}</button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {PRODUCTS.slice(0, 4).map((dish, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 group bg-white/2 p-3 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-all"
          >
            <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-white/5 shadow-lg">
              <img src={dish.img} alt={dish.name} className="w-full h-full object-cover transition-all group-hover:scale-110" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-[11px] font-bold uppercase tracking-wide">{dish.name}</h3>
                <span className="text-[10px] font-black text-orange-500 tracking-tighter">{dish.price} Kč</span>
              </div>
              <p className="text-[8px] text-gray-500 uppercase font-medium leading-relaxed">{dish.desc}</p>
              <button 
                onClick={() => onAddToCart(dish)}
                className="mt-2 text-[8px] font-black uppercase text-orange-500 hover:text-white transition-colors flex items-center gap-1"
              >
                <Plus className="w-2.5 h-2.5" /> Přidat
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ReservationView() {
  const phoneNumber = '+420 722 636 888';
  const cleanPhone = '420722636888';

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black italic tracking-tighter uppercase leading-none">Rezervace<br />stolu</h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[8px] font-bold uppercase tracking-widest text-gray-400 ml-1">Počet osob</label>
            <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-orange-500/50 transition-colors">
               <Users className="w-4 h-4 text-orange-500" />
               <span className="text-xs font-bold text-white">2 osoby</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[8px] font-bold uppercase tracking-widest text-gray-400 ml-1">Čas</label>
            <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-orange-500/50 transition-colors">
               <Clock className="w-4 h-4 text-orange-500" />
               <span className="text-xs font-bold text-white">19:00</span>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[8px] font-bold uppercase tracking-widest text-gray-400 ml-1">Vaše údaje</label>
          <div className="space-y-2">
            <input 
              type="text" 
              placeholder="Jméno và Příjmení..."
              className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold focus:border-orange-500 focus:outline-none transition-colors"
            />
            <input 
              type="tel" 
              placeholder="Telefonní číslo..."
              className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold focus:border-orange-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <button className="w-full py-5 bg-orange-500 text-white font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 active:scale-[0.98]">
          Potvrdit Rezervaci
        </button>
      </div>

      <div className="p-5 bg-white/5 border border-white/5 rounded-[2rem] flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest leading-none text-white">LUXOR RESTAURANT</p>
            <p className="text-[9px] text-gray-500 mt-2 uppercase tracking-tighter leading-relaxed">Václavské náměstí 1, Praha 1<br />Otevřeno denně 11:00 - 23:00</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-2">
           <a 
            href={`https://wa.me/${cleanPhone}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 bg-[#25D366]/10 border border-[#25D366]/20 rounded-xl hover:bg-[#25D366]/20 transition-all group"
           >
              <span className="text-[9px] font-black uppercase text-[#25D366] tracking-widest">WhatsApp</span>
           </a>
           <a 
            href={`viber://chat?number=${cleanPhone}`}
            className="flex items-center justify-center gap-2 py-3 bg-[#7360F2]/10 border border-[#7360F2]/20 rounded-xl hover:bg-[#7360F2]/20 transition-all group"
           >
              <span className="text-[9px] font-black uppercase text-[#7360F2] tracking-widest">Viber</span>
           </a>
        </div>
      </div>
    </div>
  );
}

function OrderView({ cart, onAddToCart, onUpdateQty, onRemove }: { 
  cart: CartItem[], 
  onAddToCart: (p: Product) => void,
  onUpdateQty: (id: number, d: number) => void,
  onRemove: (id: number) => void
}) {
  const [isOrderSubmitted, setIsOrderSubmitted] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Vše');
  const [showCheckout, setShowCheckout] = useState(false);
  
  const total = cart.reduce((ac, cv) => ac + (cv.price * cv.quantity), 0);
  const categories = ['Vše', 'Hlavní chody', 'Polévky', 'Těstoviny', 'Dezerty', 'Nápoje', 'Vína'];
  const filteredProducts = activeCategory === 'Vše' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  if (isOrderSubmitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-6">
         <motion.div 
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20"
         >
            <CheckCircle2 className="w-12 h-12 text-green-500" />
         </motion.div>
         <div className="space-y-2">
            <h2 className="text-3xl font-black italic tracking-wide">OBJEDNÁNO!</h2>
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-relaxed">
               Vaše objednávka č. #4295 byla přijata.<br />Příprava začíná právě teď.
            </p>
         </div>
         <div className="p-4 bg-white/5 rounded-2xl w-full border border-white/5 space-y-2">
            <div className="flex justify-between text-[8px] font-bold uppercase text-gray-400">
               <span>Stav</span>
               <span className="text-orange-500">Příprava</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '30%' }}
                className="h-full bg-orange-500"
               />
            </div>
         </div>
         <button onClick={() => { setIsOrderSubmitted(false); setShowCheckout(false); }} className="w-full py-4 bg-foreground text-background text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-orange-500 transition-colors">
            Nová objednávka
         </button>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="space-y-8">
         <div className="flex items-center gap-4">
            <button onClick={() => setShowCheckout(false)} className="p-2 bg-white/5 rounded-full hover:bg-white/10">
               <X className="w-4 h-4" />
            </button>
            <h2 className="text-xl font-black italic tracking-tighter uppercase">Dokončení<br />objednávky</h2>
         </div>

         <div className="space-y-6">
            <section className="space-y-3">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-orange-500">Způsob doručení</h3>
               <div className="grid grid-cols-2 gap-2">
                  <button className="py-3 bg-orange-500 rounded-xl text-[9px] font-black uppercase text-white shadow-lg shadow-orange-500/20">Doručení</button>
                  <button className="py-3 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase text-gray-400">Vyzvednutí</button>
               </div>
            </section>

            <section className="space-y-3">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-orange-500">Doručovací adresa</h3>
               <textarea 
                placeholder="Ulice, č.p., Město..."
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-medium focus:border-orange-500 focus:outline-none h-20 resize-none"
               />
            </section>

            <section className="space-y-3">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-orange-500">Platební metoda</h3>
               <div className="flex gap-2">
                  <button className="flex-1 py-3 bg-white/5 border border-white/5 rounded-xl text-[9px] font-black uppercase border-orange-500/50 text-white">Apple Pay</button>
                  <button className="flex-1 py-3 bg-white/5 border border-white/5 rounded-xl text-[9px] font-black uppercase text-gray-500">Kartou</button>
                  <button className="flex-1 py-3 bg-white/5 border border-white/5 rounded-xl text-[9px] font-black uppercase text-gray-500">Hotově</button>
               </div>
            </section>

            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-4">
               <div className="flex justify-between items-center text-white">
                  <span className="text-xs font-black uppercase tracking-widest italic">K úhradě</span>
                  <span className="text-xl font-black text-orange-500">{total} Kč</span>
               </div>
               <button 
                onClick={() => setIsOrderSubmitted(true)}
                className="w-full py-5 bg-foreground text-background font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-orange-500 hover:text-white transition-all shadow-2xl active:scale-95"
               >
                 Odeslat Objednávku
               </button>
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-black italic tracking-tighter uppercase leading-none">Smart<br />Ordering</h2>
           <p className="text-[8px] font-bold text-gray-500 uppercase mt-2 italic">Doručení do 35-45 minut</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => cart.length > 0 && setShowCheckout(true)}
            className="px-4 py-2 bg-orange-500 rounded-xl flex items-center gap-2 shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform"
           >
              <ShoppingBag className="w-4 h-4 text-white" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">{cart.length}</span>
           </button>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-hide">
         {categories.map(cat => (
           <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
               activeCategory === cat ? 'bg-orange-500 text-white' : 'bg-white/5 text-gray-500 border border-white/5'
            }`}
           >
              {cat}
           </button>
         ))}
      </nav>

      <div className="space-y-4">
         {filteredProducts.map((p, i) => (
           <motion.div 
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-4 bg-white/2 border border-white/5 rounded-3xl flex items-center gap-5 hover:bg-white/5 transition-all group relative overflow-hidden"
           >
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10 shadow-xl relative">
                 <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="flex-1 space-y-2">
                 <div className="flex justify-between items-start">
                    <h3 className="text-xs font-black uppercase tracking-tight text-white group-hover:text-orange-500 transition-colors">{p.name}</h3>
                    <span className="text-[10px] font-black text-orange-500">{p.price} Kč</span>
                 </div>
                 <p className="text-[9px] text-gray-500 font-medium leading-relaxed max-w-[140px] italic">{p.desc}</p>
                 <div className="flex items-center justify-between pt-1">
                    {cart.find(c => c.id === p.id) ? (
                       <div className="flex items-center gap-3 bg-white/5 px-2 py-1 rounded-lg border border-white/5">
                          <button onClick={() => onUpdateQty(p.id, -1)} className="p-0.5 hover:text-orange-500"><Minus className="w-3 h-3" /></button>
                          <span className="text-[10px] font-black w-4 text-center">{cart.find(c => c.id === p.id)?.quantity}</span>
                          <button onClick={() => onUpdateQty(p.id, 1)} className="p-0.5 hover:text-orange-500"><Plus className="w-3 h-3" /></button>
                       </div>
                    ) : (
                       <button 
                        onClick={() => onAddToCart(p)}
                        className="px-4 py-2 bg-foreground text-background text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-orange-500 hover:text-white transition-all flex items-center gap-2"
                       >
                          <Plus className="w-3 h-3" /> Přidat
                       </button>
                    )}
                    <button className="text-gray-700 hover:text-white transition-colors">
                       <Info className="w-3.5 h-3.5" />
                    </button>
                 </div>
              </div>
           </motion.div>
         ))}
      </div>

      <div className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-500/5 rounded-[3rem] border border-orange-500/10 relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/5 blur-2xl group-hover:bg-orange-500/10 transition-colors" />
         <p className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-2 italic">Proč Smart Ordering?</p>
         <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
            Hệ thống đặt món thông minh giúp tự động hóa quy trình từ khách hàng đến nhà bếp. Giảm thiểu sai sót, tăng tốc độ phục vụ và mang lại trải nghiệm 5 sao cho mọi thực khách.
         </p>
      </div>
    </div>
  );
}

function AboutView() {
  return (
    <div className="space-y-6 pb-6">
      <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">O nás</h2>
      
      <div className="space-y-4">
        <p className="text-[10px] text-gray-400 leading-relaxed font-medium">
          Jsme restaurace zaměřená na moderní gastronomii s využitím těch nejlepších lokálních surovin. Věříme, že jídlo je víc než jen obživa – je to zážitek. Přijďte si vychutnat náš jedinečný koncept v samém srdci Prahy.
        </p>

        <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
           <img 
            src="https://images.unsplash.com/photo-1550966841-3ee7adac1661?auto=format&fit=crop&q=80&w=1200" 
            alt="Interior" 
            className="w-full h-full object-cover contrast-110 brightness-90"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
              <p className="text-[8px] font-bold text-orange-500 uppercase tracking-widest mb-1">Otevírací doba</p>
              <p className="text-[9px] font-black text-white italic">PO - NE: 11:00 - 23:00</p>
           </div>
           <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
              <p className="text-[8px] font-bold text-orange-500 uppercase tracking-widest mb-1">Kontakt</p>
              <p className="text-[9px] font-black text-white italic">info@metaweb.cz</p>
           </div>
        </div>
      </div>
    </div>
  );
}
