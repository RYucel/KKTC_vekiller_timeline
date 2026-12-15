
import React, { useState, useMemo, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Search, 
  Users, 
  MapPin, 
  Filter, 
  ArrowUpDown, 
  TrendingUp,
  Award, 
  Clock,
  Info,
  Activity,
  LayoutGrid,
  BarChart3
} from 'lucide-react';

// --- Configuration & Constants ---
const BASE_DATE_STR = '2026-12-06'; 
const GITHUB_REPO_URL = 'https://raw.githubusercontent.com/RYucel/kktc_vekiller/main/';

// --- Utils ---
const calculateLiveDays = (baseDays: number): number => {
  const baseDate = new Date(BASE_DATE_STR);
  const today = new Date();
  const diffTime = today.getTime() - baseDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return baseDays + (diffDays > 0 ? diffDays : 0);
};

// --- Data Types ---
interface MP {
  name: string;
  totalDays: number;
  party: 'UBP' | 'CTP' | 'TDP' | 'YDP' | 'DP' | 'Bağımsız';
  district: string;
  imageSrc: string;
}

const MP_DATA: MP[] = [
  // 6 Aralık 2026'da ilk kez seçilen milletvekilleri
  { name: "Aslı Murat", district: "Güzelyurt", party: "CTP", totalDays: 0, imageSrc: "./images/Asli-Murat.png" },
  { name: "Ayşe Öztabay", district: "Girne", party: "TDP", totalDays: 0, imageSrc: "./images/Ayse-Oztabay.jpg" },
  { name: "Eda Yenen", district: "Lefkoşa", party: "YDP", totalDays: 0, imageSrc: "./images/Eda-Yenen.jpg" },
  { name: "Emine Dizdarlı", district: "Lefkoşa", party: "CTP", totalDays: 0, imageSrc: "./images/Emine-Dizdarli.jpg" },
  { name: "Hamit Caner", district: "İskele", party: "CTP", totalDays: 0, imageSrc: "./images/Hamit-Caner.png" },
  { name: "Mehmet Kale Kişi", district: "Girne", party: "CTP", totalDays: 0, imageSrc: "./images/Mehmet-Kale-Kisi.png" },
  { name: "Mehmet Tunçtürk", district: "Girne", party: "YDP", totalDays: 0, imageSrc: "./images/Mehmet-Tuncturk.jpg" },
  { name: "Mine Karaca", district: "Mağusa", party: "CTP", totalDays: 0, imageSrc: "./images/Mine-Karaca.png" },
  { name: "Tacan Reynar", district: "Mağusa", party: "TDP", totalDays: 0, imageSrc: "./images/Tacan-Reynar.jpg" },
  { name: "Tunç Adanır", district: "Girne", party: "CTP", totalDays: 0, imageSrc: "./images/Tunc-Adanir.jpg" },

  // Devam eden ve geçmiş dönemlerden dönen milletvekilleri (06.12.2026 itibarıyla)
  { name: "Sami Özuslu", district: "Lefkoşa", party: "CTP", totalDays: 1280, imageSrc: "images/Sami-Ozuslu.jpg" },
  { name: "Aytaç Çaluda", district: "Lefke", party: "UBP", totalDays: 1477, imageSrc: "./images/Aytac-Caluda.jpg" },
  { name: "Ahmet Savaşan", district: "Lefkoşa", party: "UBP", totalDays: 1777, imageSrc: "images/Ahmet-savasan.png" },
  { name: "Alişan Şan", district: "Lefkoşa", party: "UBP", totalDays: 1777, imageSrc: "images/Alisan-San.jpg" },
  { name: "Devrim Barçın", district: "Lefkoşa", party: "CTP", totalDays: 1777, imageSrc: "images/Devrim-Barcin.png" },
  { name: "Dursun Oğuz", district: "Mağusa", party: "UBP", totalDays: 1777, imageSrc: "images/Dursun-Oguz.jpg" },
  { name: "Fide Kürşat", district: "İskele", party: "CTP", totalDays: 1777, imageSrc: "images/Fide-Kursat.png" },
  { name: "Filiz Besim", district: "Lefkoşa", party: "CTP", totalDays: 1777, imageSrc: "images/Filiz-Besim.png" },
  { name: "Hasan Küçük", district: "Girne", party: "UBP", totalDays: 1777, imageSrc: "images/Hasan-Kucuk.jpg" },
  { name: "Hasan Tosunoğlu", district: "Lefkoşa", party: "DP", totalDays: 1777, imageSrc: "images/Hasan-Tosunoglu.png" },
  { name: "Hüseyin Çavuş", district: "Mağusa", party: "UBP", totalDays: 1777, imageSrc: "images/Huseyin-Cavus.png" },
  { name: "Ongun Talat", district: "Girne", party: "CTP", totalDays: 1777, imageSrc: "images/Ongun-Talat.jpg" },
  { name: "Sadık Gardiyanoğlu", district: "Lefkoşa", party: "UBP", totalDays: 1777, imageSrc: "images/Sadik-Gardiyanoglu.png" },
  { name: "Şifa Çolakoğlu", district: "Mağusa", party: "CTP", totalDays: 1777, imageSrc: "images/Sifa-Colakoglu.png" },
  { name: "Talip Atalay", district: "Mağusa", party: "YDP", totalDays: 1777, imageSrc: "images/talip-atalay.jpg" },
  { name: "Ürün Solyalı", district: "Lefkoşa", party: "CTP", totalDays: 1777, imageSrc: "images/Urun-Solyali.png" },
  { name: "Zeki Çeler", district: "Lefkoşa", party: "TDP", totalDays: 3101, imageSrc: "./images/Zeki-Celer.jpg" },
  { name: "Ayşegül Baybars", district: "Mağusa", party: "CTP", totalDays: 3254, imageSrc: "images/Aysegul-Baybars.png" },
  { name: "Fikri Toros", district: "Girne", party: "CTP", totalDays: 3254, imageSrc: "images/Fikri-Toros.png" },
  { name: "Jale Refik Rogers", district: "Girne", party: "CTP", totalDays: 3254, imageSrc: "images/Jale-Refik-Rogers.jpg" },
  { name: "Oğuzhan Hasipoğlu", district: "Mağusa", party: "UBP", totalDays: 3254, imageSrc: "images/Oguzhan_Hasipoglu.jpg" },
  { name: "Olgun Amcaoğlu", district: "Lefkoşa", party: "UBP", totalDays: 3254, imageSrc: "images/Olgun_Amcaoglu.jpg" },
  { name: "Salahi Şahiner", district: "Lefke", party: "CTP", totalDays: 3254, imageSrc: "images/Salahi-Sahiner.jpg" },
  { name: "Sıla Usar İncirli", district: "Lefkoşa", party: "CTP", totalDays: 3254, imageSrc: "images/Sila-Usar-Incirli.png" },
  { name: "Yasemi Öztürk", district: "İskele", party: "UBP", totalDays: 3254, imageSrc: "images/Yasemi-Ozturk.jpg" },
  { name: "Ali Pilli", district: "Güzelyurt", party: "UBP", totalDays: 4878, imageSrc: "images/ali-pilli.jpg" },
  { name: "Armağan Candan", district: "Güzelyurt", party: "CTP", totalDays: 4878, imageSrc: "images/Armagan-Candan.png" },
  { name: "Asım Akansoy", district: "Mağusa", party: "CTP", totalDays: 4878, imageSrc: "images/Asim-Akansoy.png" },
  { name: "Biray Hamzaoğulları", district: "İskele", party: "CTP", totalDays: 4878, imageSrc: "images/Biray-hamzaogullari.jpg" },
  { name: "Doğuş Derya", district: "Lefkoşa", party: "CTP", totalDays: 4878, imageSrc: "images/Dogus-Derya.jpg" },
  { name: "Erkut Şahali", district: "Mağusa", party: "CTP", totalDays: 4878, imageSrc: "images/Erkut-Sahali.png" },
  { name: "Faiz Sucuoğlu", district: "Lefkoşa", party: "UBP", totalDays: 4878, imageSrc: "images/Faiz-Sucuoglu.jpg" },
  { name: "Fazilet Özdenefe", district: "Girne", party: "CTP", totalDays: 4878, imageSrc: "images/Fazilet-Ozdenefe.png" },
  { name: "Özdemir Berova", district: "Girne", party: "UBP", totalDays: 4878, imageSrc: "images/Ozdemir-Berova.jpg" },
  { name: "Kutlu Evren", district: "Girne", party: "UBP", totalDays: 5669, imageSrc: "images/Kutlu-Evren.jpg" },
  { name: "Sunat Atun", district: "Mağusa", party: "UBP", totalDays: 6439, imageSrc: "images/Sunat-Atun.jpg" },
  { name: "Teberrüken Uluçay", district: "Mağusa", party: "CTP", totalDays: 7958, imageSrc: "images/Teberruken-Ulucay.png" },
  { name: "Nazım Çavuşoğlu", district: "İskele", party: "UBP", totalDays: 8392, imageSrc: "images/Nazim-Cavusoglu.jpg" },
  { name: "Hasan Taçoy", district: "Lefkoşa", party: "UBP", totalDays: 10226, imageSrc: "images/Hasan-Tacoy.jpg" },
  { name: "Ünal Üstel", district: "Girne", party: "UBP", totalDays: 11318, imageSrc: "images/Unal-Ustel.jpg" },
];

const PARTY_COLORS = {
  UBP: { primary: '#f58220', bg: 'bg-orange-500', text: 'text-orange-500', gradient: 'from-orange-500 to-orange-600' },
  CTP: { primary: '#00a651', bg: 'bg-green-600', text: 'text-green-600', gradient: 'from-green-600 to-green-700' },
  TDP: { primary: '#2563eb', bg: 'bg-blue-600', text: 'text-blue-600', gradient: 'from-blue-600 to-blue-700' },
  YDP: { primary: '#ffcc00', bg: 'bg-yellow-400', text: 'text-yellow-600', gradient: 'from-yellow-400 to-yellow-500' },
  DP: { primary: '#e30613', bg: 'bg-red-600', text: 'text-red-600', gradient: 'from-red-600 to-red-700' },
  Bağımsız: { primary: '#64748b', bg: 'bg-slate-500', text: 'text-slate-500', gradient: 'from-slate-500 to-slate-600' }
};

// --- Components ---

const AnimatedCounter: React.FC<{ target: number; duration?: number }> = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [target, duration]);
  return <span>{count.toLocaleString()}</span>;
};

const StatCard: React.FC<{ icon: any; label: string; value: string | number; colorClass: string }> = ({ icon: Icon, label, value, colorClass }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center space-x-4 transition-all hover:shadow-md">
    <div className={`p-3.5 rounded-2xl ${colorClass} bg-opacity-10`}>
      <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-0.5">{label}</p>
      <h3 className="text-xl font-black text-slate-800 tracking-tight leading-tight">{value}</h3>
    </div>
  </div>
);

const MPCard: React.FC<{ mp: MP; maxDays: number }> = ({ mp, maxDays }) => {
  const colors = PARTY_COLORS[mp.party];
  const liveDays = mp.totalDays;
  const tenurePercentage = maxDays > 0 ? (liveDays / maxDays) * 100 : 0;
  const imageUrl =
    mp.imageSrc.startsWith('http') || mp.imageSrc.startsWith('./') || mp.imageSrc.startsWith('/')
      ? mp.imageSrc
      : `${GITHUB_REPO_URL}${mp.imageSrc}`;

  return (
    <div className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:-translate-y-2">
      <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-5 ${colors.bg}`} />
      
      <div className="p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-8">
          <div className="relative flex-shrink-0">
            <div className={`absolute -inset-3 rounded-full bg-gradient-to-br ${colors.gradient} opacity-20 blur-lg group-hover:opacity-100 transition-opacity duration-700`} />
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-slate-50 flex items-center justify-center">
              <img 
                src={imageUrl} 
                alt={mp.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!target.src.includes('ui-avatars')) {
                    target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(mp.name)}&background=${colors.primary.replace('#', '')}&color=fff&size=256&bold=true&font-size=0.35`;
                  }
                }}
              />
            </div>
          </div>

          <div className="flex-1 min-w-0 text-center sm:text-left">
            <h3 className="text-2xl font-black text-slate-900 truncate leading-none mb-2 tracking-tight">
              {mp.name}
            </h3>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-6">
              <span className={`px-3 py-1 rounded-xl text-[11px] font-black uppercase tracking-widest text-white shadow-sm transition-transform group-hover:scale-105 ${colors.bg}`}>
                {mp.party}
              </span>
              <span className="flex items-center text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5 mr-1.5 opacity-60" />
                {mp.district}
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1.5" />
                  Toplam Gün
                </span>
                <span className={`text-lg font-black ${colors.text} flex items-center tabular-nums`}>
                  <AnimatedCounter target={liveDays} />
                  <div className="ml-2 flex items-center px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100">
                     <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping mr-1.5" />
                     <span className="text-[10px] font-black tracking-tighter">LIVE</span>
                  </div>
                </span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-50 relative">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${colors.gradient} relative z-10 shadow-sm`}
                  style={{ width: `${tenurePercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BarChartView: React.FC<{ mps: MP[]; maxDays: number }> = ({ mps, maxDays }) => {
  return (
    <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-slate-100">
      <div className="space-y-6">
        {mps.map((mp, index) => {
          const colors = PARTY_COLORS[mp.party];
          const tenureWidth = (mp.totalDays / maxDays) * 100;
          return (
            <div key={mp.name} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 group">
              <div className="w-full sm:w-48 flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <span className="text-[10px] font-black text-slate-300 w-4">{index + 1}.</span>
                  <p className="text-sm font-black text-slate-800 truncate group-hover:text-slate-900 transition-colors">
                    {mp.name}
                  </p>
                </div>
                <div className="flex items-center mt-0.5 ml-7">
                  <span className={`text-[9px] font-black uppercase tracking-tighter ${colors.text}`}>{mp.party}</span>
                  <span className="text-[9px] text-slate-400 ml-2 font-bold opacity-60">{mp.district}</span>
                </div>
              </div>
              <div className="flex-1 h-8 bg-slate-50 rounded-xl overflow-hidden border border-slate-100 relative group-hover:border-slate-200 transition-all">
                <div 
                  className={`h-full bg-gradient-to-r ${colors.gradient} transition-all duration-1000 ease-out relative z-10`}
                  style={{ width: `${tenureWidth}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-end px-4 z-20">
                  <span className="text-xs font-black text-slate-900 tabular-nums bg-white/60 backdrop-blur-sm px-2 py-0.5 rounded-lg shadow-sm">
                    {mp.totalDays.toLocaleString()} GÜN
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- Main App ---

const Dashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [partyFilter, setPartyFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'days' | 'name'>('days');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'grid' | 'chart'>('grid');

  const liveMPData = useMemo(() => {
    return MP_DATA.map(mp => ({
      ...mp,
      totalDays: calculateLiveDays(mp.totalDays)
    }));
  }, []);

  const filteredAndSortedMPs = useMemo(() => {
    return liveMPData
      .filter(mp => {
        const matchesSearch = mp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             mp.district.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesParty = partyFilter === 'All' || mp.party === partyFilter;
        return matchesSearch && matchesParty;
      })
      .sort((a, b) => {
        if (sortBy === 'days') {
          return sortOrder === 'desc' ? b.totalDays - a.totalDays : a.totalDays - b.totalDays;
        } else {
          return sortOrder === 'desc' ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name);
        }
      });
  }, [searchTerm, partyFilter, sortBy, sortOrder, liveMPData]);

  // İstatistikleri seçilen filtrelere göre (filteredAndSortedMPs üzerinden) hesaplıyoruz
  const stats = useMemo(() => {
    const list = filteredAndSortedMPs;
    const total = list.length;
    
    if (total === 0) return { total: 0, avg: 0, max: 0, topName: '—' };

    const sum = list.reduce((acc, curr) => acc + curr.totalDays, 0);
    const avg = Math.round(sum / total);

    // En kıdemli vekili buluyoruz (sıralamadan bağımsız olarak kıdeme göre en büyüğü)
    const topMP = [...list].sort((a, b) => b.totalDays - a.totalDays)[0];

    return { 
      total, 
      avg, 
      max: topMP.totalDays, 
      topName: topMP.name 
    };
  }, [filteredAndSortedMPs]);

  const globalMaxDays = useMemo(() => {
    return liveMPData.length === 0 ? 0 : Math.max(...liveMPData.map(m => m.totalDays));
  }, [liveMPData]);

  const toggleSort = (type: 'days' | 'name') => {
    if (sortBy === type) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('desc');
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFDFF] pb-32 text-slate-900 selection:bg-slate-900 selection:text-white">
      <header className="bg-white/90 backdrop-blur-2xl border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center space-x-5">
              <div className="bg-slate-900 p-3 rounded-2xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                <Users className="text-white w-7 h-7" />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-tighter text-slate-900 leading-none italic">VEKİL<span className="text-slate-300">INDEX</span></h1>
                <div className="flex items-center mt-2">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse" />
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">Live Performance Monitor</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex flex-1 max-w-xl mx-16">
              <div className="relative w-full group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-slate-900 transition-colors" />
                <input 
                  type="text" 
                  placeholder="İsim veya bölgeye göre keşfet..."
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] py-3.5 pl-14 pr-6 focus:bg-white focus:border-slate-900 focus:ring-0 transition-all text-sm font-bold placeholder:text-slate-300"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center space-x-8 border-l pl-10 border-slate-100">
              <div className="hidden sm:block text-right">
                <p className="text-[10px] font-black text-slate-300 uppercase leading-none tracking-widest mb-1.5">Güncelleme Tarihi</p>
                <div className="flex items-center justify-end space-x-2.5">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  <p className="text-base font-black text-slate-900 tracking-tight">
                     {new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* İstatistikler artık 'stats' state'ini kullanıyor ve her filtrede güncelleniyor */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <StatCard icon={Users} label="Meclis Üyesi" value={stats.total} colorClass="bg-slate-900" />
          <StatCard icon={TrendingUp} label="Ortalama Kıdem" value={`${stats.avg} GÜN`} colorClass="bg-emerald-500" />
          <StatCard icon={Award} label="En Kıdemli Vekil" value={stats.topName} colorClass="bg-orange-500" />
        </div>

        <div className="bg-white p-7 rounded-[3rem] shadow-sm border border-slate-100 mb-12 flex flex-col xl:flex-row xl:items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center space-x-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-200">
              <Filter className="w-4.5 h-4.5 text-slate-400" />
              <select 
                className="bg-transparent border-none text-sm font-black focus:ring-0 cursor-pointer outline-none text-slate-700 pr-8"
                value={partyFilter}
                onChange={(e) => setPartyFilter(e.target.value)}
              >
                <option value="All">Tüm Siyasi Partiler</option>
                <option value="CTP">CTP - Cumhuriyetçi Türk Partisi</option>
                <option value="UBP">UBP - Ulusal Birlik Partisi</option>
                <option value="TDP">TDP - Toplumcu Demokrasi Partisi</option>
                <option value="YDP">YDP - Yeniden Doğuş Partisi</option>
                <option value="DP">DP - Demokrat Parti</option>
              </select>
            </div>

            <div className="flex p-1.5 bg-slate-50 rounded-[1.25rem] gap-1.5 border border-slate-100">
              <button 
                onClick={() => toggleSort('days')} 
                className={`flex items-center space-x-3 px-8 py-2.5 rounded-xl text-xs font-black transition-all ${sortBy === 'days' ? 'bg-white shadow-lg text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <ArrowUpDown className="w-4 h-4" />
                <span>SÜREYE GÖRE</span>
              </button>
              <button 
                onClick={() => toggleSort('name')} 
                className={`flex items-center space-x-3 px-8 py-2.5 rounded-xl text-xs font-black transition-all ${sortBy === 'name' ? 'bg-white shadow-lg text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <ArrowUpDown className="w-4 h-4" />
                <span>İSME GÖRE</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex p-1 bg-slate-900/5 rounded-2xl border border-slate-100">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white shadow-md text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                title="Izgara Görünümü"
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('chart')}
                className={`p-2.5 rounded-xl transition-all ${viewMode === 'chart' ? 'bg-white shadow-md text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                title="Sıralı Grafik Görünümü"
              >
                <BarChart3 className="w-5 h-5" />
              </button>
            </div>
            <div className="text-[11px] font-black text-slate-400 tracking-[0.3em] bg-slate-900 text-white px-6 py-2.5 rounded-full shadow-lg flex items-center">
              MEVCUT: <span className="text-emerald-400 ml-2">{filteredAndSortedMPs.length}</span> / {MP_DATA.length}
            </div>
          </div>
        </div>

        {filteredAndSortedMPs.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredAndSortedMPs.map((mp) => (
                <MPCard key={mp.name} mp={mp} maxDays={globalMaxDays} />
              ))}
            </div>
          ) : (
            <BarChartView mps={filteredAndSortedMPs} maxDays={globalMaxDays} />
          )
        ) : (
          <div className="flex flex-col items-center justify-center py-56 text-center">
            <div className="bg-slate-50 p-12 rounded-full mb-10 border border-slate-100">
              <Search className="w-20 h-20 text-slate-200" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Sonuç Bulunamadı</h3>
            <p className="text-slate-400 font-bold text-lg max-w-md mx-auto">Girdiğiniz kriterlere uygun bir vekil veritabanımızda bulunmuyor.</p>
          </div>
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 pt-12 border-t border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] font-black text-slate-400 tracking-widest uppercase">
          <div className="flex items-center space-x-3">
             <div className="w-3 h-3 bg-slate-900 rounded-sm" />
             <p>© {new Date().getFullYear()} VEKİL INDEX PROJESİ • 06.12.2026 SEÇİM REVİZYONU</p>
          </div>
          <div className="flex space-x-10">
            <a href="https://github.com/RYucel/kktc_vekiller" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors flex items-center">
               <Activity className="w-3.5 h-3.5 mr-2" /> GITHUB REPO
            </a>
            <a href="https://bugunkibris.com/yeni-meclisin-50-milletvekili-belli-oldu/" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">VERİ KAYNAĞI</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const globalRootKey = '__VEKIL_TRACK_ROOT__';
  let root = (window as any)[globalRootKey];
  if (!root) {
    root = createRoot(container);
    (window as any)[globalRootKey] = root;
  }
  root.render(<Dashboard />);
}
