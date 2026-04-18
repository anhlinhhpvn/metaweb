import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Settings, 
  Package, 
  Bell, 
  Search,
  TrendingUp,
  Activity,
  Layers,
  ArrowUpRight,
  MonitorDot,
  CheckCircle2,
  AlertTriangle,
  History,
  ShieldCheck,
  Cpu,
  Globe
} from 'lucide-react';

type Tab = 'dashboard' | 'reports' | 'staff' | 'inventory' | 'settings';

export function EnterpriseDemo() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'staff', label: 'Staff', icon: <Users className="w-4 h-4" /> },
    { id: 'inventory', label: 'Inventory', icon: <Package className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full h-full bg-[#050505] text-white flex font-sans overflow-hidden border border-white/5 rounded-2xl shadow-2xl relative">
      {/* Sidebar */}
      <aside className="w-16 sm:w-48 bg-[#0a0a0a] border-r border-white/5 flex flex-col pt-6 z-20">
        <div className="px-5 mb-10 flex items-center gap-3">
           <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 transform hover:rotate-12 transition-transform">
              <MonitorDot className="w-5 h-5 text-white" />
           </div>
           <div className="hidden sm:block">
              <span className="text-[10px] font-black tracking-widest text-blue-500 uppercase leading-none">METAWEB_OS</span>
              <p className="text-[7px] text-gray-500 font-bold uppercase mt-1">Enterprise v4.2</p>
           </div>
        </div>

        <nav className="flex-1 px-3 space-y-2">
           {menuItems.map(item => (
             <button
               key={item.id}
               onClick={() => setActiveTab(item.id as Tab)}
               className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all relative group ${
                 activeTab === item.id ? 'bg-blue-600/10 text-blue-500 border border-blue-600/20' : 'text-gray-500 hover:text-white hover:bg-white/5'
               }`}
             >
               <span className="relative z-10">{item.icon}</span>
               <span className="hidden sm:block text-[10px] font-black uppercase tracking-widest relative z-10">{item.label}</span>
               {activeTab === item.id && (
                  <motion.div layoutId="side-glow" className="absolute inset-0 bg-blue-600/5 blur-md rounded-2xl" />
               )}
             </button>
           ))}
        </nav>

        <div className="p-4 border-t border-white/5 mt-auto">
           <div className="w-full aspect-square bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl flex items-center justify-center border border-white/5">
              <ShieldCheck className="w-5 h-5 text-blue-500/50" />
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 px-8 border-b border-white/5 flex items-center justify-between bg-black/40 backdrop-blur-3xl z-10">
           <div className="flex items-center gap-6 flex-1">
              <div className="relative flex-1 max-w-sm">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                 <input 
                  type="text" 
                  disabled
                  placeholder="Hledat v systému..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-12 pr-4 text-[11px] focus:outline-none placeholder:text-gray-600 italic"
                 />
              </div>
           </div>
           <div className="flex items-center gap-6">
              <div className="flex flex-col items-end hidden md:block">
                 <span className="text-[10px] font-black text-white uppercase tracking-widest">Administrator</span>
                 <span className="text-[8px] text-green-500 uppercase font-bold tracking-tighter">Online - Session Active</span>
              </div>
              <div className="relative">
                 <Bell className="w-5 h-5 text-gray-400" />
                 <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-black" />
              </div>
              <div className="w-10 h-10 rounded-xl border border-white/10 overflow-hidden shadow-2xl">
                 <img src="https://i.pravatar.cc/100?img=33" alt="Admin" className="w-full h-full object-cover" />
              </div>
           </div>
        </header>

        {/* Dynamic View */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
           <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {activeTab === 'dashboard' && <DashboardView />}
                {activeTab === 'reports' && <ReportsView />}
                {activeTab === 'staff' && <StaffView />}
                {activeTab === 'inventory' && <InventoryView />}
                {activeTab === 'settings' && <SettingsView />}
              </motion.div>
           </AnimatePresence>
        </div>

        {/* Ambient Lights */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      </main>
    </div>
  );
}

function DashboardView() {
  const stats = [
    { label: 'Obrat Dnes', value: '42,500 Kč', trend: '+12.5%', color: 'text-blue-500', icon: <TrendingUp className="w-4 h-4" /> },
    { label: 'Návštěvnost', value: '1,284', trend: '+5.2%', color: 'text-purple-500', icon: <Users className="w-4 h-4" /> },
    { label: 'Využití Kapacity', value: '82%', trend: '-2.1%', color: 'text-green-500', icon: <Activity className="w-4 h-4" /> },
    { label: 'Systémový Uptime', value: '99.99%', trend: 'Optimum', color: 'text-blue-400', icon: <Cpu className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-8">
       <div className="flex justify-between items-end">
          <div>
             <h1 className="text-3xl font-black tracking-tight text-white uppercase italic leading-none">Control_Panel</h1>
             <p className="text-[11px] font-mono text-gray-500 uppercase tracking-widest mt-2 border-l border-blue-600 pl-3">Live Environment: METAWEB-NODE-PROD-01</p>
          </div>
          <div className="flex gap-3">
             <button className="px-5 py-2.5 bg-white/5 border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all">
                System Logs
             </button>
             <button className="px-5 py-2.5 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20">
                Generate Analytics
             </button>
          </div>
       </div>

       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
             <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/[0.08] transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-600/10 to-transparent -mr-8 -mt-8 rounded-full blur-xl group-hover:bg-blue-600/20 transition-all" />
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center border border-white/5">
                      {stat.icon}
                   </div>
                   <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest group-hover:text-blue-400 transition-colors">{stat.label}</p>
                </div>
                <div className="flex items-end justify-between">
                   <h3 className="text-2xl font-black text-white tracking-tighter">{stat.value}</h3>
                   <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${stat.trend.startsWith('+') ? 'bg-green-500/10 text-green-500' : stat.trend.startsWith('-') ? 'bg-red-500/10 text-red-500' : 'bg-gray-500/10 text-gray-400'}`}>
                      {stat.trend}
                   </span>
                </div>
             </div>
          ))}
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 p-8 bg-black/20 border border-white/5 rounded-[2.5rem] relative overflow-hidden group">
             <div className="flex items-center justify-between mb-10">
                <div className="space-y-1">
                   <h3 className="text-[11px] font-black uppercase tracking-widest italic flex items-center gap-2">
                       <TrendingUp className="w-3.5 h-3.5 text-blue-500" /> Performance_Matrix
                   </h3>
                   <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Obrat vs Náklady - Posledních 12 měsíců</p>
                </div>
                <div className="flex gap-2">
                   <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500" /> <span className="text-[8px] font-black uppercase text-gray-500">Revenue</span></div>
                   <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-500" /> <span className="text-[8px] font-black uppercase text-gray-500">Cost</span></div>
                </div>
             </div>
             
             {/* Enhanced Simulated Bar Chart */}
             <div className="h-48 flex items-end gap-3 group-hover:opacity-100 opacity-80 transition-opacity">
                {[40, 65, 45, 90, 65, 80, 55, 70, 95, 60, 85, 45].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.05, duration: 1 }}
                    className="flex-1 flex flex-col items-center gap-1 relative group/bar"
                  >
                     <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-blue-600 text-[8px] font-black px-1.5 py-0.5 rounded opacity-0 group-hover/bar:opacity-100 transition-all">
                        {h}k
                     </div>
                     <div className="w-full h-full bg-blue-600/40 rounded-t-xl relative overflow-hidden">
                        <motion.div 
                           initial={{ height: 0 }}
                           animate={{ height: '70%' }}
                           className="w-full bg-blue-500/80 rounded-t-xl"
                        />
                     </div>
                  </motion.div>
                ))}
             </div>
             <div className="flex justify-between mt-6 px-2">
                {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].map(m => (
                  <span key={m} className="text-[8px] font-mono text-gray-600 font-black">{m}</span>
                ))}
             </div>
          </div>

          <div className="p-8 bg-black/20 border border-white/5 rounded-[2.5rem] flex flex-col">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-[11px] font-black uppercase tracking-widest italic flex items-center gap-2">
                   <Activity className="w-3.5 h-3.5 text-purple-500" /> Live_Sync
                </h3>
                <span className="text-[9px] font-mono text-blue-500 animate-pulse">CONNECTING...</span>
             </div>
             <div className="space-y-5 flex-1">
                {[
                  { name: 'POS Terminals', status: 'Online', val: '12/12' },
                  { name: 'Kitchen Displays', status: 'Online', val: '4/4' },
                  { name: 'Mobile App Node', status: 'High Load', val: '28ms' },
                  { name: 'Inventory Sync', status: 'Syncing', val: '98%' },
                  { name: 'Security Protocol', status: 'Secure', val: 'v4.0' },
                ].map((node, i) => (
                  <div key={i} className="flex items-center justify-between group">
                     <div className="flex items-center gap-4">
                        <div className={`w-2 h-2 rounded-full ${node.status === 'Online' || node.status === 'Secure' ? 'bg-green-500' : node.status === 'High Load' ? 'bg-orange-500' : 'bg-blue-500'} animate-pulse shadow-lg`} />
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black text-gray-300 group-hover:text-white transition-colors uppercase tracking-widest">{node.name}</span>
                           <span className={`text-[8px] font-bold uppercase ${node.status === 'High Load' ? 'text-orange-500' : 'text-gray-500'}`}>{node.status}</span>
                        </div>
                     </div>
                     <span className="text-[10px] font-mono text-gray-400 font-black tracking-tighter">{node.val}</span>
                  </div>
                ))}
             </div>
             <button className="w-full mt-10 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all">
                Full System Audit
             </button>
          </div>
       </div>
    </div>
  );
}

function StaffView() {
  const staff = [
    { name: 'Karel Novák', role: 'Head Manager', status: 'On Shift', sales: '82,400 Kč', img: 'https://i.pravatar.cc/100?img=11' },
    { name: 'Anna Bílá', role: 'Senior Stylist', status: 'On Shift', sales: '34,200 Kč', img: 'https://i.pravatar.cc/100?img=45' },
    { name: 'Jan Mareš', role: 'Kitchen Lead', status: 'Break', sales: '12,000 Kč', img: 'https://i.pravatar.cc/100?img=12' },
    { name: 'Lucie Černá', role: 'Barista', status: 'On Shift', sales: '9,500 Kč', img: 'https://i.pravatar.cc/100?img=41' },
  ];

  return (
    <div className="space-y-8">
       <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">Team_Management</h1>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="p-6 bg-white/5 border border-white/5 rounded-3xl flex items-center justify-between group hover:bg-white/10 transition-all">
               <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/10">
                     <img src={s.img} alt={s.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <h4 className="text-sm font-black text-white uppercase tracking-tight">{s.name}</h4>
                     <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{s.role}</p>
                     <div className="flex items-center gap-2 mt-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${s.status === 'On Shift' ? 'bg-green-500' : 'bg-orange-500'}`} />
                        <span className="text-[9px] font-black uppercase text-gray-400">{s.status}</span>
                     </div>
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Dnes Vygenerováno</p>
                  <p className="text-lg font-black text-blue-500 tracking-tighter">{s.sales}</p>
               </div>
            </motion.div>
          ))}
       </div>
    </div>
  );
}

function InventoryView() {
  const items = [
    { name: 'Wagyu Beef', stock: '12.4 kg', status: 'Healthy', min: '5.0 kg' },
    { name: 'Arabica Beans', stock: '2.1 kg', status: 'Low Stock', min: '10.0 kg' },
    { name: 'Salon Gel Set', stock: '45 units', status: 'Healthy', min: '20 units' },
    { name: 'Organic Shampoo', stock: '8 units', status: 'Critical', min: '15 units' },
  ];

  return (
    <div className="space-y-8">
       <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">Inventory_Control</h1>
       <div className="bg-white/5 border border-white/5 rounded-[2.5rem] overflow-hidden">
          <table className="w-full text-left">
             <thead className="bg-white/5 border-b border-white/10">
                <tr>
                   <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Položka</th>
                   <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Stav Zásob</th>
                   <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Status</th>
                   <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Akce</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
                {items.map((item, i) => (
                  <tr key={i} className="hover:bg-white/2 transition-colors">
                     <td className="px-8 py-5">
                        <p className="text-xs font-black text-white uppercase tracking-tight">{item.name}</p>
                        <p className="text-[9px] text-gray-500 font-bold uppercase mt-1">Min: {item.min}</p>
                     </td>
                     <td className="px-8 py-5 text-sm font-black font-mono">{item.stock}</td>
                     <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                           {item.status === 'Healthy' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <AlertTriangle className="w-4 h-4 text-red-500" />}
                           <span className={`text-[10px] font-black uppercase underline decoration-2 underline-offset-4 ${item.status === 'Healthy' ? 'text-green-500' : 'text-red-500'}`}>
                              {item.status}
                           </span>
                        </div>
                     </td>
                     <td className="px-8 py-5">
                        <button className="text-[9px] font-black uppercase text-blue-500 hover:text-white transition-colors">Doobjednat</button>
                     </td>
                  </tr>
                ))}
             </tbody>
          </table>
       </div>
    </div>
  );
}

function SettingsView() {
  const settings = [
    { label: 'Cloud Data Sync', desc: 'Sychronizace dat v reálném čase napříč všemi pobočkami.', active: true },
    { label: 'AI Optimization', desc: 'Využití neuronových sítí k predikci vytíženosti và doobjednávání zásob.', active: true },
    { label: 'End-to-End Encryption', desc: 'Zabezpečení veškeré komunikace s klienty và dat o prodejích.', active: true },
    { label: 'Auto Pilot Reporting', desc: 'Automatické generování và odesílání reportů na mail managementu.', active: false },
  ];

  return (
    <div className="space-y-8">
       <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">System_Core</h1>
       <div className="grid grid-cols-1 gap-4">
          {settings.map((s, i) => (
            <div key={i} className="p-8 bg-white/5 border border-white/5 rounded-[2.5rem] flex items-center justify-between group">
               <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all ${s.active ? 'bg-blue-600/10 border-blue-600/30' : 'bg-white/5 border-white/10 opacity-40'}`}>
                     <Settings className={`w-6 h-6 ${s.active ? 'text-blue-500' : 'text-gray-500'}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-tight">{s.label}</h4>
                    <p className="text-[10px] text-gray-500 font-medium leading-relaxed max-w-sm uppercase italic mt-1">{s.desc}</p>
                  </div>
               </div>
               <div className={`w-14 h-8 rounded-full p-1 transition-all flex border ${s.active ? 'bg-blue-600 border-blue-600' : 'bg-black/40 border-white/10'}`}>
                  <div className={`w-6 h-6 rounded-full bg-white shadow-xl transform transition-transform ${s.active ? 'translate-x-6' : 'translate-x-0'}`} />
               </div>
            </div>
          ))}
       </div>
    </div>
  );
}

function ReportsView() {
  return (
    <div className="space-y-8">
       <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">Analytics_Reports</h1>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-12 bg-black/40 border border-white/5 rounded-[3rem] items-center justify-center text-center space-y-6 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 blur-3xl rounded-full" />
             <BarChart3 className="w-16 h-16 text-blue-500 mx-auto opacity-70 group-hover:scale-110 transition-transform duration-700" />
             <div>
                <p className="text-sm font-black text-white uppercase tracking-widest leading-none mb-1">Monthly Growth Matrix</p>
                <p className="text-[10px] text-gray-500 uppercase font-black italic">Next delivery: TOMORROW, 08:00 AM</p>
             </div>
             <button className="px-10 py-4 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20">
                Live Data Visualization
             </button>
          </div>

          <div className="p-12 bg-black/40 border border-white/5 rounded-[3rem] space-y-8">
             <div className="flex items-center gap-4">
                <History className="w-6 h-6 text-purple-500" />
                <h3 className="text-sm font-black text-white uppercase italic tracking-widest">Recent Exports</h3>
             </div>
             <div className="space-y-4">
                {['Q1_Fiscal_Report.pdf', 'Inventory_Audit_Mar.csv', 'Staff_Performance_v2.xls'].map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-purple-500 transition-all cursor-pointer">
                     <span className="text-[11px] font-black text-gray-300 uppercase italic">{f}</span>
                     <ArrowUpRight className="w-4 h-4 text-purple-500" />
                  </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
}
