import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scissors, 
  MapPin, 
  Star,
  Camera,
  User,
  Menu as MenuIcon,
  X,
  Phone,
  Clock,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Calendar,
  Zap,
  Coffee,
  Disc
} from 'lucide-react';

type Tab = 'home' | 'services' | 'booking' | 'gallery' | 'about';

interface Service {
  id: number;
  name: string;
  price: string;
  desc: string;
  duration: string;
}

const SERVICES: Service[] = [
  { id: 1, name: 'The Classic Cut', price: '550 Kč', desc: 'Precizní střih nůžkami i strojkem, mytí và styling.', duration: '45 min' },
  { id: 2, name: 'Barber Beard Trim', price: '350 Kč', desc: 'Úprava vousů s napařením horkým ručníkem (Hot Towel).', duration: '30 min' },
  { id: 3, name: 'Royal Shave', price: '750 Kč', desc: 'Tradiční holení břitvou s kompletní péčí o pleť.', duration: '60 min' },
  { id: 4, name: 'The Full Package', price: '1100 Kč', desc: 'Kombinace střihu, úpravy vousů và masáže hlavy.', duration: '90 min' },
  { id: 5, name: 'Father & Son', price: '950 Kč', desc: 'Dva klasické střihy pro tátu i syna za zvýhodněnou cenu.', duration: '75 min' },
];

export function BarbershopDemo() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const menuItems = [
    { id: 'home', label: 'Home', icon: <Disc className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Scissors className="w-4 h-4" /> },
    { id: 'booking', label: 'Book Now', icon: <Calendar className="w-4 h-4" /> },
    { id: 'gallery', label: 'Portfolio', icon: <Camera className="w-4 h-4" /> },
    { id: 'about', label: 'Our Story', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full h-full bg-[#0a0a0a] text-stone-200 flex flex-col font-mono overflow-hidden border border-white/5 rounded-2xl shadow-2xl relative">
      {/* Brutalist Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 bg-stone-900 border-b-2 border-orange-500/20 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-600 rounded-sm flex items-center justify-center rotate-45 group hover:rotate-0 transition-transform duration-500">
             <Scissors className="w-6 h-6 text-black -rotate-45 group-hover:rotate-0 transition-transform" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tighter leading-none block">OLD_SCHOOL</span>
            <span className="text-[10px] font-bold text-orange-500 uppercase tracking-[0.3em]">Barber & Whiskey</span>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`text-[11px] font-black uppercase tracking-widest transition-all relative py-1 ${
                activeTab === item.id ? 'text-orange-500' : 'text-stone-500 hover:text-white'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div layoutId="barber-active" className="absolute -bottom-2 left-0 right-0 h-1 bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.5)]" />
              )}
            </button>
          ))}
        </div>

        <button className="lg:hidden text-white border border-white/10 p-2 rounded-sm active:bg-orange-600">
          <MenuIcon className="w-6 h-6" />
        </button>
      </nav>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto custom-scrollbar-dark relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="p-8 pb-32"
          >
            {activeTab === 'home' && <HomeView onNavigate={setActiveTab} />}
            {activeTab === 'services' && <ServicesView onSelect={(s) => { setSelectedService(s); setActiveTab('booking'); }} />}
            {activeTab === 'booking' && <BookingView selectedService={selectedService} onClear={() => setSelectedService(null)} />}
            {activeTab === 'gallery' && <GalleryView />}
            {activeTab === 'about' && <AboutView />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Industrial Accents */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-orange-600/5 to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-stone-900/50 rounded-full blur-[150px] -z-20 pointer-events-none" />
    </div>
  );
}

function HomeView({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative aspect-[21/9] rounded-sm overflow-hidden border-2 border-stone-800 group shadow-[20px_20px_0_rgba(120,113,108,0.1)]">
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200" 
          alt="Barbershop Atmosphere"
          className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent flex flex-col justify-center p-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
               <span className="w-12 h-[2px] bg-orange-600" />
               <span className="text-orange-500 font-black text-xs uppercase tracking-[0.5em]">Est. 1994</span>
            </div>
            <h2 className="text-6xl font-black text-white leading-none uppercase tracking-tighter">TRADICE<br /><span className="text-orange-600 italic">V KAŽDÉM</span><br />STŘIHU.</h2>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => onNavigate('booking')}
                className="px-10 py-5 bg-orange-600 text-black text-xs font-black uppercase tracking-widest hover:bg-white hover:text-orange-600 transition-all shadow-[8px_8px_0_white]"
              >
                 Book Membership
              </button>
              <button 
                onClick={() => onNavigate('services')}
                className="px-10 py-5 border-2 border-stone-700 text-white text-xs font-black uppercase tracking-widest hover:border-white transition-all"
              >
                 Our Craft
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Value Props */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: <Zap className="w-8 h-8" />, title: 'Expresní servis', desc: 'Rychlé a precizní střihy pro moderní muže.' },
          { icon: <Coffee className="w-8 h-8" />, title: 'Premium Bar', desc: 'Výběrová káva a prémiová whiskey ke každému servisu.' },
          { icon: <Star className="w-8 h-8" />, title: 'Expert tým', desc: 'Barbeři s více než 10 lety praxe v oboru.' },
        ].map((item, i) => (
          <div key={i} className="p-8 bg-stone-900 border border-stone-800 hover:border-orange-500/50 transition-colors group">
             <div className="text-orange-600 mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
             <h3 className="text-lg font-black uppercase tracking-tight mb-3 italic">{item.title}</h3>
             <p className="text-[11px] text-stone-500 leading-relaxed uppercase font-bold tracking-widest">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Review Banner */}
      <div className="p-12 bg-orange-600 text-black flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <Disc className="w-64 h-64 animate-spin-slow" />
        </div>
        <div className="space-y-4 relative z-10">
           <h3 className="text-4xl font-black uppercase tracking-tighter leading-none italic">PRVNÍ VOLBA<br />V PRAZE</h3>
           <p className="text-xs font-black uppercase tracking-widest opacity-80">Přes 5000+ pětihvězdičkových recenzí na Google.</p>
        </div>
        <div className="flex flex-col items-center md:items-end gap-3 relative z-10">
            <div className="flex gap-1">
               {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-black" />)}
            </div>
            <span className="text-6xl font-black leading-none tracking-tighter">4.9/5.0</span>
        </div>
      </div>
    </div>
  );
}

function ServicesView({ onSelect }: { onSelect: (s: Service) => void }) {
  return (
    <div className="space-y-12">
      <div className="flex items-end justify-between border-b-4 border-stone-900 pb-8">
        <div>
          <span className="text-orange-500 font-black text-xs uppercase tracking-[0.4em] mb-4 block underline decoration-4 underline-offset-8">Catalog_v4.0</span>
          <h2 className="text-7xl font-black text-white tracking-tighter leading-none uppercase italic">SLUŽBY_</h2>
        </div>
        <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest max-w-[200px] text-right">Ceny jsou konečné và zahrnují kompletní barber rituál.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {SERVICES.map((service, i) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-stone-900 border border-stone-800 hover:border-orange-600 transition-all group flex items-center justify-between shadow-lg"
          >
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tighter italic text-stone-200 group-hover:text-white transition-colors">
                {service.name}
              </h3>
              <p className="text-[11px] text-stone-500 uppercase font-black tracking-widest leading-relaxed max-w-lg group-hover:text-stone-400 transition-colors">
                {service.desc}
              </p>
              <div className="flex items-center gap-4 pt-2">
                 <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-orange-600" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-stone-600">{service.duration}</span>
                 </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-6">
              <span className="text-3xl font-black text-white tracking-tighter">{service.price}</span>
              <button 
                onClick={() => onSelect(service)}
                className="px-8 py-3 bg-stone-800 text-orange-500 text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 hover:text-black transition-all"
              >
                Rezervovat Seat
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-16 border-4 border-stone-900 bg-black text-center space-y-6 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-[2px] bg-orange-600/50" />
         <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase whitespace-normal leading-none max-w-sm mx-auto">VĚŘÍME V KVALITU, NE KVANTITU.</h3>
         <p className="text-xs text-stone-600 uppercase tracking-widest max-w-xs mx-auto leading-relaxed font-bold">Každý střih je pro nás umělecké dílo. Přijďte se přesvědčit sami.</p>
         <button className="px-12 py-5 border-2 border-stone-800 text-white text-[10px] font-black uppercase tracking-widest hover:border-orange-600 hover:text-orange-600 transition-all">
            Join The Club
         </button>
      </div>
    </div>
  );
}

function BookingView({ selectedService, onClear }: { selectedService: Service | null, onClear: () => void }) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-10">
         <motion.div initial={{ scale: 0, rotate: -200 }} animate={{ scale: 1, rotate: 0 }} className="w-24 h-24 bg-orange-600 rounded-sm flex items-center justify-center shadow-[15px_15px_0_rgba(120,113,108,0.2)]">
            <CheckCircle2 className="w-12 h-12 text-black" />
         </motion.div>
         <div className="space-y-4">
            <h2 className="text-5xl font-black italic tracking-tighter uppercase leading-none">PŘIJATO_</h2>
            <p className="text-xs text-stone-500 uppercase font-black tracking-widest leading-relaxed">Váš termín byl potvrzen. SMS na cestě. Křeslo bude připraveno.</p>
         </div>
         <button onClick={() => { setIsSubmitted(false); setStep(1); onClear(); }} className="px-12 py-5 bg-white text-black text-[11px] font-black uppercase tracking-widest shadow-[8px_8px_0_#ea580c]">Back To Main</button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between border-b-2 border-stone-900 pb-8">
        <h2 className="text-6xl font-black text-white tracking-tighter leading-none uppercase italic">TERMÍN_</h2>
        <div className="flex items-center gap-3">
           {[1,2,3].map(i => <div key={i} className={`w-12 h-1.5 rounded-full ${step >= i ? 'bg-orange-600 shadow-[0_0_8px_rgba(234,88,12,0.5)]' : 'bg-stone-900'}`} />)}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="b1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
             {selectedService ? (
               <div className="p-8 bg-orange-600 text-black flex justify-between items-center shadow-2xl relative">
                  <div className="absolute top-0 right-0 p-2 opacity-5"><Scissors className="w-20 h-20 rotate-45" /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">Vybraný servis</p>
                    <h4 className="text-2xl font-black uppercase italic tracking-tighter leading-none">{selectedService.name}</h4>
                  </div>
                  <button onClick={onClear} className="p-3 border-2 border-black/20 hover:bg-black hover:text-white transition-all"><X className="w-5 h-5" /></button>
               </div>
             ) : (
               <div className="p-12 border-4 border-dashed border-stone-800 rounded-sm text-center space-y-6">
                  <disc className="w-12 h-12 text-stone-700 mx-auto" />
                  <p className="text-[11px] font-black text-stone-600 uppercase tracking-widest">Select your weapon in services menu</p>
               </div>
             )}
             
             <div className="grid grid-cols-2 gap-4">
               {['Monday, Apr 18', 'Tuesday, Apr 19'].map(d => (
                 <button key={d} className="p-8 bg-stone-900 border-2 border-stone-800 text-[12px] font-black uppercase text-center hover:border-orange-600 transition-colors shadow-lg">{d}</button>
               ))}
             </div>
             
             <button onClick={() => setStep(2)} className="w-full py-6 bg-white text-black font-black uppercase text-sm tracking-[0.3em] shadow-[10px_10px_0_#ea580c] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">Pokračovat_</button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="b2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
             <div className="grid grid-cols-3 gap-4">
               {['10:00', '11:00', '13:30', '15:00', '17:30', '19:00'].map(t => (
                 <button key={t} className="py-6 bg-stone-900 border-2 border-stone-800 text-[11px] font-black uppercase text-center hover:bg-orange-600 hover:text-black transition-all shadow-md group">
                    <span className="opacity-50 group-hover:opacity-100">{t}</span>
                 </button>
               ))}
             </div>
             <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="p-6 border-2 border-stone-800 hover:border-white transition-all"><ChevronLeft className="w-6 h-6" /></button>
                <button onClick={() => setStep(3)} className="flex-1 py-6 bg-white text-black font-black uppercase text-sm tracking-[0.3em]">Vybrat čas_</button>
             </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="b3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
             <div className="space-y-4">
               <input type="text" placeholder="Jméno reportu..." className="w-full p-6 bg-stone-900 border-2 border-stone-800 text-sm font-black text-white placeholder:text-stone-700 focus:border-orange-600 focus:outline-none uppercase tracking-widest" />
               <input type="tel" placeholder="Telefon +420..." className="w-full p-6 bg-stone-900 border-2 border-stone-800 text-sm font-black text-white placeholder:text-stone-700 focus:border-orange-600 focus:outline-none uppercase tracking-widest" />
             </div>
             <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="p-6 border-2 border-stone-800 hover:border-white transition-all"><ChevronLeft className="w-6 h-6" /></button>
                <button onClick={() => setIsSubmitted(true)} className="flex-1 py-6 bg-orange-600 text-black font-black uppercase text-sm tracking-[0.3em] shadow-[10px_10px_0_white]">Confirm_Booking</button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GalleryView() {
  const images = [
    'https://images.unsplash.com/photo-1593702295094-ada74ce4299d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1599351431247-f5793384797d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1622286332618-f2803b11428a?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1512690118299-a9a7a9de9173?auto=format&fit=crop&q=80&w=600',
  ];

  return (
    <div className="space-y-12">
      <div className="flex items-end justify-between border-b-4 border-stone-900 pb-8">
        <div>
          <span className="text-orange-500 font-black text-xs uppercase tracking-[0.4em] mb-4 block underline decoration-4 underline-offset-8">Visuals_RAW</span>
          <h2 className="text-7xl font-black text-white tracking-tighter leading-none uppercase italic">PORTFOLIO_</h2>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((url, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, rotate: i % 2 === 0 ? 2 : -2 }}
            className="group relative aspect-[3/4] overflow-hidden border-2 border-stone-800 shadow-2xl"
          >
            <img src={url} alt="work" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AboutView() {
  const cleanPhone = '420722636888';

  return (
    <div className="space-y-16 pb-20">
      <div className="flex items-end justify-between border-b-4 border-stone-900 pb-8">
        <div>
          <span className="text-orange-500 font-black text-xs uppercase tracking-[0.4em] mb-4 block underline decoration-4 underline-offset-8">History_Core</span>
          <h2 className="text-7xl font-black text-white tracking-tighter leading-none uppercase italic">O_NÁS</h2>
        </div>
      </div>
      
      <div className="max-w-4xl space-y-12">
        <p className="text-2xl font-black text-stone-200 uppercase italic leading-tight tracking-tighter">
          Nejsme jen holičství. Jsme útočiště pro muže, kteří ocení nefalšovanou tradici, ostrou břitvu và kvalitní pití. Naše cesta začala v roce 1994 s jedním křeslem và vizí vrátit do Prahy pravý barber rituál.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="p-8 border-2 border-stone-800 space-y-4 group hover:border-orange-500 transition-colors">
              <div className="flex items-center gap-4">
                 <MapPin className="w-6 h-6 text-orange-600" />
                 <h4 className="text-lg font-black uppercase tracking-tight italic">Újezd 12, Praha 5</h4>
              </div>
              <p className="text-[11px] text-stone-500 uppercase font-black leading-relaxed tracking-widest">Přímo pod Petřínem, v srdci historické Malé Strany.</p>
           </div>
           <div className="p-8 border-2 border-stone-800 space-y-4 group hover:border-orange-500 transition-colors">
              <div className="flex items-center gap-4">
                 <Phone className="w-6 h-6 text-orange-600" />
                 <h4 className="text-lg font-black uppercase tracking-tight italic">+420 722 636 888</h4>
              </div>
              <p className="text-[11px] text-stone-500 uppercase font-black leading-relaxed tracking-widest">Linka pro urgentní rezervace và dotazy.</p>
           </div>
        </div>

        {/* Messaging Industrial Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <a 
            href={`https://wa.me/${cleanPhone}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between p-8 bg-stone-900 border-2 border-stone-800 hover:border-[#25D366] group transition-all"
           >
              <div>
                 <span className="text-xl font-black text-[#25D366] uppercase italic tracking-tighter">WhatsApp_</span>
                 <p className="text-[9px] text-stone-600 uppercase font-black tracking-widest mt-1">Direct Secure Line</p>
              </div>
              <ChevronRight className="w-6 h-6 text-stone-800 group-hover:text-[#25D366] transition-colors" />
           </a>
           <a 
            href={`viber://chat?number=${cleanPhone}`}
            className="flex items-center justify-between p-8 bg-stone-900 border-2 border-stone-800 hover:border-[#7360F2] group transition-all"
           >
              <div>
                 <span className="text-xl font-black text-[#7360F2] uppercase italic tracking-tighter">Viber_Link</span>
                 <p className="text-[9px] text-stone-600 uppercase font-black tracking-widest mt-1">Instant Connection</p>
              </div>
              <ChevronRight className="w-6 h-6 text-stone-800 group-hover:text-[#7360F2] transition-colors" />
           </a>
        </div>

        <div className="p-16 bg-orange-600 text-black text-center space-y-4 shadow-[30px_30px_0_rgba(120,113,108,0.1)]">
           <h3 className="text-6xl font-black uppercase tracking-tighter leading-none italic">NON_STOP_</h3>
           <p className="text-sm font-black uppercase tracking-[0.4em]">PO - NE: 10:00 - 22:00</p>
           <p className="text-[10px] uppercase font-black opacity-60">Příjímáme i klienty bez rezervace (Walk-ins welcome).</p>
        </div>
      </div>
    </div>
  );
}
