import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scissors, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin, 
  Star,
  Camera,
  Heart,
  User,
  Menu as MenuIcon,
  X,
  Phone,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Info
} from 'lucide-react';

type Tab = 'home' | 'services' | 'booking' | 'gallery' | 'about';

interface Service {
  id: number;
  name: string;
  price: string;
  desc: string;
  duration: string;
  category: 'Hair' | 'Nails' | 'Skin';
}

const SERVICES: Service[] = [
  { id: 1, name: 'Střih & Styling', price: '850 Kč', desc: 'Klasický střih, mytí và konečný styling.', duration: '60 min', category: 'Hair' },
  { id: 2, name: 'Barvení Balayage', price: '2400 Kč', desc: 'Moderní technika barvení pro přirozený vzhled.', duration: '180 min', category: 'Hair' },
  { id: 3, name: 'Pánský FADE', price: '650 Kč', desc: 'Precizní přechody và úprava vousů.', duration: '45 min', category: 'Hair' },
  { id: 4, name: 'Nová Sada Nehtů', price: '1100 Kč', desc: 'Gelová modeláž s designem na přání.', duration: '90 min', category: 'Nails' },
  { id: 5, name: 'Doplnění Gel', price: '850 Kč', desc: 'Úprava và zpevnění stávajících nehtů.', duration: '60 min', category: 'Nails' },
  { id: 6, name: 'Hydratace Pleti', price: '1250 Kč', desc: 'Hloubkové čištění và hydratační maska.', duration: '75 min', category: 'Skin' },
];

export function SalonDemo() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const menuItems = [
    { id: 'home', label: 'Domů', icon: <Scissors className="w-4 h-4" /> },
    { id: 'services', label: 'Služby', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'booking', label: 'Rezervace', icon: <Calendar className="w-4 h-4" /> },
    { id: 'gallery', label: 'Galerie', icon: <Camera className="w-4 h-4" /> },
    { id: 'about', label: 'O nás', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full h-full bg-[#faf9f6] text-[#1a1a1a] flex flex-col font-sans overflow-hidden border border-black/5 rounded-2xl shadow-2xl relative">
      {/* Mini Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-black/5 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-pink-200">
             <Scissors className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-widest leading-none">ELITE SALON</span>
            <span className="text-[8px] font-bold text-pink-500 uppercase tracking-tighter">Luxury & Wellness</span>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`text-[10px] font-bold uppercase tracking-widest transition-all relative py-1 ${
                activeTab === item.id ? 'text-pink-500' : 'text-gray-400 hover:text-black'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div layoutId="salon-active" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-pink-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        <button className="sm:hidden text-black p-1">
          <MenuIcon className="w-5 h-5" />
        </button>
      </nav>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar-light relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="p-6 pb-24"
          >
            {activeTab === 'home' && <HomeView onNavigate={setActiveTab} />}
            {activeTab === 'services' && <ServicesView onSelect={(s) => { setSelectedService(s); setActiveTab('booking'); }} />}
            {activeTab === 'booking' && <BookingView selectedService={selectedService} onClear={() => setSelectedService(null)} />}
            {activeTab === 'gallery' && <GalleryView />}
            {activeTab === 'about' && <AboutView />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Aesthetic Decor */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-pink-200/20 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100/30 rounded-full blur-[100px] -z-10 pointer-events-none" />
    </div>
  );
}

function HomeView({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative aspect-[16/9] rounded-[3rem] overflow-hidden group shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" 
          alt="Salon Interior"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
               <span className="px-2 py-0.5 bg-pink-500 rounded-full text-[8px] font-black text-white uppercase tracking-widest">Premium Salon</span>
               <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 text-pink-400 fill-pink-400" />)}
               </div>
            </div>
            <h2 className="text-4xl font-black text-white leading-tight uppercase italic tracking-tighter">ZAŽIJTE<br /><span className="text-pink-400">DOKONALOST</span></h2>
            <p className="text-xs text-white/70 max-w-xs font-medium uppercase tracking-widest leading-relaxed">Kombinace precizní techniky và nejluxusnější kosmetiky pro vaši krásu.</p>
            <button 
              onClick={() => onNavigate('booking')}
              className="px-8 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-pink-500 hover:text-white transition-all shadow-xl"
            >
               Rezervovat Termín
            </button>
          </motion.div>
        </div>
      </div>

      {/* Short Services Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 bg-white border border-black/5 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow">
          <Scissors className="w-7 h-7 text-pink-500 mb-4" />
          <h3 className="text-sm font-black uppercase tracking-widest mb-2">Hair Studio</h3>
          <p className="text-[9px] text-gray-500 leading-relaxed uppercase">Střihy, barvení và péče o vlasy světové úrovně.</p>
        </div>
        <div className="p-6 bg-pink-50 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow">
          <Sparkles className="w-7 h-7 text-pink-600 mb-4" />
          <h3 className="text-sm font-black uppercase tracking-widest mb-2">Skin Care</h3>
          <p className="text-[9px] text-pink-900/60 leading-relaxed uppercase">Kosmetika pleti, masáže và hydratační kůry.</p>
        </div>
      </div>

      {/* Testimonials Banner */}
      <div className="p-8 bg-white border border-black/5 rounded-[3rem] flex items-center justify-between shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50 rounded-full blur-3xl opacity-50" />
        <div className="space-y-4 relative">
           <div className="flex -space-x-3">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-lg transform hover:-translate-y-1 transition-transform cursor-pointer">
                  <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="client" className="w-full h-full object-cover" />
                </div>
              ))}
           </div>
           <div>
              <p className="text-[11px] font-black uppercase tracking-tight text-[#1a1a1a]">Více než 2500 spokojených klientů</p>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1 italic">Děkujeme za vaši důvěru v METAWEB giải pháp.</p>
           </div>
        </div>
        <div className="flex flex-col items-end gap-2">
           <div className="flex gap-0.5">
             {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />)}
           </div>
           <span className="text-2xl font-black text-[#1a1a1a]">4.9</span>
        </div>
      </div>
    </div>
  );
}

function ServicesView({ onSelect }: { onSelect: (s: Service) => void }) {
  const [activeCat, setActiveCat] = useState<'All' | 'Hair' | 'Nails' | 'Skin'>('All');
  const filtered = activeCat === 'All' ? SERVICES : SERVICES.filter(s => s.category === activeCat);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          <span className="text-pink-500 font-black text-[10px] uppercase tracking-[0.4em] mb-1 block italic underline decoration-2 underline-offset-4">Ceník_v2.0</span>
          <h2 className="text-5xl font-black text-[#1a1a1a] tracking-tighter leading-none">NAŠE PÉČE</h2>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-hide">
          {['All', 'Hair', 'Nails', 'Skin'].map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCat(cat as any)}
              className={`px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                activeCat === cat ? 'bg-pink-500 text-white shadow-lg shadow-pink-200' : 'bg-white text-gray-400 border border-black/5 hover:border-pink-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((service, i) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-6 bg-white border border-black/5 rounded-[2.5rem] hover:border-pink-300 transition-all group flex items-center justify-between shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-all transform group-hover:rotate-6 shadow-sm">
                {service.category === 'Hair' ? <Scissors className="w-6 h-6" /> : service.category === 'Nails' ? <Sparkles className="w-6 h-6" /> : <Heart className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-[#1a1a1a]">{service.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                   <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tight">{service.duration}</p>
                   <div className="w-1 h-1 bg-gray-300 rounded-full" />
                   <p className="text-[9px] text-pink-500 font-black uppercase tracking-widest">{service.category}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-3">
              <span className="text-sm font-black text-[#1a1a1a]">{service.price}</span>
              <button 
                onClick={() => onSelect(service)}
                className="px-4 py-2 bg-[#1a1a1a] text-white text-[8px] font-black uppercase tracking-widest rounded-xl hover:bg-pink-500 transition-all opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0"
              >
                Rezervovat
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-10 bg-[#1a1a1a] rounded-[3rem] text-center space-y-4 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-500/10 to-transparent pointer-events-none" />
         <h3 className="text-xl font-black text-white italic tracking-tight uppercase">Nevíte si rady?</h3>
         <p className="text-[10px] text-white/50 uppercase tracking-widest leading-relaxed max-w-xs mx-auto">Náš tým expertů vám rád poradí s výběrem té nejlepší péče přímo pro vás.</p>
         <button className="px-8 py-3 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-full hover:bg-pink-500 hover:text-white transition-all">Napište nám</button>
      </div>
    </div>
  );
}

function BookingView({ selectedService, onClear }: { selectedService: Service | null, onClear: () => void }) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-10 space-y-6">
         <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
         </motion.div>
         <div className="space-y-2">
            <h2 className="text-3xl font-black italic tracking-tight uppercase">Rezervováno!</h2>
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-relaxed">Potvrzení vám bylo odesláno do SMS.<br />Těšíme se na vaši návštěvu.</p>
         </div>
         <button onClick={() => { setIsSubmitted(false); setStep(1); onClear(); }} className="px-8 py-3 bg-[#1a1a1a] text-white text-[9px] font-black uppercase tracking-widest rounded-2xl">Zpět na úvod</button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-black text-[#1a1a1a] tracking-tight leading-none uppercase">REZERVACE</h2>
        <div className="flex gap-1">
           {[1,2,3].map(i => <div key={i} className={`w-8 h-1 rounded-full ${step >= i ? 'bg-pink-500' : 'bg-gray-200'}`} />)}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
             {selectedService ? (
               <div className="p-6 bg-pink-500 rounded-[2.5rem] text-white flex justify-between items-center shadow-lg shadow-pink-200">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest opacity-80 mb-1">Vybraná služba</p>
                    <h4 className="text-lg font-black uppercase italic">{selectedService.name}</h4>
                  </div>
                  <button onClick={onClear} className="p-2 hover:bg-white/20 rounded-full transition-colors"><X className="w-4 h-4" /></button>
               </div>
             ) : (
               <div className="p-8 bg-white border border-dashed border-gray-300 rounded-[2.5rem] text-center space-y-4">
                  <Info className="w-8 h-8 text-gray-300 mx-auto" />
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Nejprve si vyberte službu v ceníku</p>
               </div>
             )}
             
             <div className="grid grid-cols-2 gap-4">
               {['Dnes, 18. Duben', 'Zítra, 19. Duben'].map(d => (
                 <button key={d} className="p-5 bg-white border border-black/5 rounded-[2rem] text-[10px] font-black uppercase text-center hover:border-pink-500 transition-colors">{d}</button>
               ))}
             </div>
             
             <button onClick={() => setStep(2)} className="w-full py-5 bg-[#1a1a1a] text-white font-black uppercase text-xs tracking-widest rounded-[2rem] shadow-xl hover:bg-black transition-all">Dále</button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
             <div className="grid grid-cols-3 gap-3">
               {['10:00', '12:30', '14:00', '16:30', '18:00', '20:30'].map(t => (
                 <button key={t} className="py-4 bg-white border border-black/5 rounded-2xl text-[10px] font-black uppercase text-center hover:bg-pink-500 hover:text-white transition-all shadow-sm">
                    {t}
                 </button>
               ))}
             </div>
             <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="p-5 bg-white border border-black/5 rounded-2xl"><ChevronLeft className="w-5 h-5" /></button>
                <button onClick={() => setStep(3)} className="flex-1 py-5 bg-[#1a1a1a] text-white font-black uppercase text-xs tracking-widest rounded-2xl">Vybrat Čas</button>
             </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
             <div className="space-y-3">
               <input type="text" placeholder="Vaše Cele Jméno..." className="w-full p-5 bg-white border border-black/10 rounded-2xl text-xs font-bold focus:border-pink-500 focus:outline-none" />
               <input type="tel" placeholder="+420..." className="w-full p-5 bg-white border border-black/10 rounded-2xl text-xs font-bold focus:border-pink-500 focus:outline-none" />
             </div>
             <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="p-5 bg-white border border-black/5 rounded-2xl"><ChevronLeft className="w-5 h-5" /></button>
                <button onClick={() => setIsSubmitted(true)} className="flex-1 py-5 bg-pink-500 text-white font-black uppercase text-xs tracking-widest rounded-2xl shadow-xl shadow-pink-200">Dokončit Rezervaci</button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-6 bg-[#1a1a1a] border border-white/5 rounded-[2.5rem] flex items-start gap-4 shadow-xl">
        <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center flex-shrink-0">
          <Clock className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest leading-none text-white">Smart Booking Engine</p>
          <p className="text-[9px] text-gray-500 mt-2 uppercase tracking-tighter leading-relaxed">
            Hệ thống quản lý lịch hẹn thông minh của METAWEB. Tự động nhắc lịch qua SMS và đồng bộ với Google Calendar của kỹ thuật viên.
          </p>
        </div>
      </div>
    </div>
  );
}

function GalleryView() {
  const artworks = [
    { url: 'https://images.unsplash.com/photo-1522337360788-8b13df772650?auto=format&fit=crop&q=80&w=600', cat: 'Hair' },
    { url: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=600', cat: 'Interier' },
    { url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600', cat: 'Style' },
    { url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600', cat: 'Nails' },
    { url: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=600', cat: 'Skin' },
    { url: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=600', cat: 'Details' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <span className="text-pink-500 font-black text-[10px] uppercase tracking-[0.4em] mb-1 block italic underline decoration-2 underline-offset-4">Portfolio_v1.8</span>
        <h2 className="text-5xl font-black text-[#1a1a1a] tracking-tighter leading-none">NAŠE PRÁCE</h2>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {artworks.map((art, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="group relative aspect-square rounded-[2rem] overflow-hidden shadow-xl"
          >
            <img src={art.url} alt="work" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
               <span className="text-[10px] font-black uppercase text-white tracking-widest">{art.cat}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AboutView() {
  const cleanPhone = '420722636888';

  return (
    <div className="space-y-10 pb-10">
      <div>
        <span className="text-pink-500 font-black text-[10px] uppercase tracking-[0.4em] mb-1 block italic underline decoration-2 underline-offset-4">Identity_Brand</span>
        <h2 className="text-5xl font-black text-[#1a1a1a] tracking-tighter leading-none">O NÁS</h2>
      </div>
      
      <div className="space-y-8">
        <p className="text-sm text-gray-500 leading-relaxed font-medium">
          Jsme prémiový salon v srdci Prahy, kde se snoubí nghệ thuật làm đẹp với đẳng cấp phục vụ. Náš tým tvoří špičkoví stylisté và kosmetičky s mezinárodními zkušenostmi. Každý klient je pro nás jedinečnou výzvou.
        </p>

        <div className="grid grid-cols-1 gap-4">
           <div className="flex items-center gap-5 p-6 bg-white border border-black/5 rounded-[2.5rem] shadow-sm">
              <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-[#1a1a1a] tracking-widest">Pařížská 1, Praha 1</p>
                <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Srdce luxusu v Praze</p>
              </div>
           </div>
           <div className="flex items-center gap-5 p-6 bg-white border border-black/5 rounded-[2.5rem] shadow-sm">
              <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase text-[#1a1a1a] tracking-widest">+420 722 636 888</p>
                <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Zavolejte nám kdykoliv</p>
              </div>
           </div>
        </div>

        {/* Messaging Links */}
        <div className="grid grid-cols-2 gap-4">
           <a 
            href={`https://wa.me/${cleanPhone}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-3 py-10 bg-[#25D366]/5 border border-[#25D366]/20 rounded-[3rem] hover:bg-[#25D366]/10 transition-all group shadow-sm"
           >
              <span className="text-[11px] font-black uppercase text-[#25D366] tracking-widest italic leading-none">WhatsApp</span>
              <p className="text-[8px] text-gray-400 font-bold uppercase">Chatujte s námi</p>
           </a>
           <a 
            href={`viber://chat?number=${cleanPhone}`}
            className="flex flex-col items-center justify-center gap-3 py-10 bg-[#7360F2]/5 border border-[#7360F2]/20 rounded-[3rem] hover:bg-[#7360F2]/10 transition-all group shadow-sm"
           >
              <span className="text-[11px] font-black uppercase text-[#7360F2] tracking-widest italic leading-none">Viber</span>
              <p className="text-[8px] text-gray-400 font-bold uppercase">Spojte se hned</p>
           </a>
        </div>

        <div className="p-10 bg-[#1a1a1a] rounded-[3.5rem] text-center space-y-3 shadow-2xl">
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-500">Otevírací doba</p>
           <div className="space-y-1">
              <p className="text-2xl font-black text-white uppercase italic">PO - SO: 9:00 - 21:00</p>
              <p className="text-sm font-bold text-gray-500 uppercase">Neděle: Na vyžádání</p>
           </div>
        </div>
      </div>
    </div>
  );
}
