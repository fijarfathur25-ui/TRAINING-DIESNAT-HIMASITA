import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Mic, Megaphone, DollarSign, Truck, 
  ChevronRight, ChevronLeft, Target, Calendar, 
  CheckCircle, ArrowDown, Info, X, Star, Leaf,
  History, TrendingUp, Flag, Heart, Gift, Lightbulb, Trophy, BarChart3
} from 'lucide-react';

// ==========================================
// 1. DATA MASTER
// ==========================================

const statsData = [
  { label: "Usia Organisasi", value: "1", suffix: "Tahun", icon: Calendar, color: "text-yellow-400" },
  { label: "Total Pengurus", value: "25", suffix: "Orang", icon: Users, color: "text-blue-400" },
  { label: "Program Kerja", value: "20+", suffix: "Terlaksana", icon: BarChart3, color: "text-emerald-400" },
];

const committees = [
  {
    id: 'event',
    role: 'SC Team Event',
    name: 'Fijar Muhamad Fathurohman',
    color: 'from-blue-600 to-blue-800',
    icon: Mic,
    desc: "Otak dari jalannya acara. Fokus pada konsep, rundown, dan eksekusi lapangan.",
    divisi: [
      { name: 'Divisi Sekretaris', job: 'Administrasi, surat menyurat, proposal.' },
      { name: 'Divisi Acara', job: 'Konseptor utama, rundown, talent management.' },
      { name: 'Divisi Lapangan', job: 'Keamanan, perizinan, flow mobilisasi massa.' }
    ]
  },
  {
    id: 'humed',
    role: 'SC Team Humas Media',
    name: 'Indah Lestari',
    color: 'from-pink-600 to-rose-800',
    icon: Megaphone,
    desc: "Wajah organisasi. Membangun citra dan menyebarkan informasi.",
    divisi: [
      { name: 'Humas & Publikasi (HUMPUB)', job: 'Relasi media, caption, broadcast info.' },
      { name: 'Desain, Dokum & Dekorasi (DDD)', job: 'Visual identity, dokumentasi, dekorasi venue.' }
    ]
  },
  {
    id: 'markeu',
    role: 'SC Team Markeu',
    name: 'Rafa Aida Ainur Risna',
    color: 'from-yellow-500 to-orange-600',
    icon: DollarSign,
    desc: "Penyokong finansial. Mengelola dana dan mencari pemasukan kreatif.",
    divisi: [
      { name: 'Divisi Bendahara', job: 'Arus kas (Cashflow), RAB, LPJ Keuangan.' },
      { name: 'Divisi Fundraising', job: 'Sponsorship, Danus, Paid Promote.' }
    ]
  },
  {
    id: 'logistik',
    role: 'SC Team Logistik',
    name: 'Ariqa Candra',
    color: 'from-emerald-600 to-teal-800',
    icon: Truck,
    desc: "Support system teknis. Memastikan alat dan logistik tersedia.",
    divisi: [
      { name: 'ATP (Akomodasi, Transport, Perlengkapan)', job: 'Sewa alat, transportasi panitia/tamu.' },
      { name: 'Divisi Konsumsi', job: 'Manajemen konsumsi panitia dan peserta.' }
    ]
  }
];

const timelineData = [
  { date: "2 - 6 Maret 2026", title: "ABDISITA Goes to Panti", desc: "Pengabdian masyarakat di bulan Ramadhan.", type: "social" },
  { date: "17 Maret 2026", title: "HUT HIMASITA Ke-1", desc: "Perayaan ulang tahun internal.", type: "milestone" },
  { date: "25 Mar - 9 Apr 2026", title: "Pendaftaran Crop Protection Fest (CPF) 2026", desc: "Masa pendaftaran lomba nasional.", type: "lomba" },
  { date: "10 - 15 Apr 2026", title: "Extended Pendaftaran", desc: "Perpanjangan waktu submit karya.", type: "lomba" },
  { date: "16 - 20 Apr 2026", title: "Penjurian Lomba", desc: "Seleksi karya LKTI, Essay, dan Fotografi.", type: "lomba" },
  { date: "25 - 26 Apr 2026", title: "MAIN EVENT DIES NATALIS", desc: "H1: Syukuran. H2: Seminar & Awarding Party.", type: "main" }
];

// ==========================================
// 2. KOMPONEN UI
// ==========================================

const GlassCard = ({ children, className, onClick }) => (
  <motion.div 
    whileHover={{ scale: 1.01 }} 
    whileTap={{ scale: 0.99 }}
    onClick={onClick}
    className={`bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl cursor-pointer transition-all hover:bg-white/15 ${className}`}
  >
    {children}
  </motion.div>
);

const SlideContainer = ({ children }) => (
  <div className="w-full h-full overflow-y-auto">
    <div className="min-h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-32 w-full">
      <div className="w-full max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  </div>
);

// --- SLIDE 1: INTRO ---
const SlideIntro = () => (
  <SlideContainer>
    <div className="flex flex-col items-center text-center">
      <motion.div 
        initial={{ scale: 0, rotate: -180 }} 
        animate={{ scale: 1, rotate: 0 }} 
        transition={{ duration: 0.8, type: "spring" }}
        className="w-100 h-40 md:w-56 md:h-56 flex items-center justify-center mb-8 drop-shadow-2xl bg-white/10 rounded-full backdrop-blur-md border border-white/20 overflow-hidden"
      >
        <img 
          src="/logo-himasita.png" 
          alt="Logo HIMASITA" 
          className="w-32 h-32 md:w-40 md:h-40 object-contain"
          onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }}
        />
        <span className="text-7xl md:text-9xl hidden">🌱</span>
      </motion.div>
      
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h1 className="text-5xl md:text-8xl font-black text-white mb-4 drop-shadow-lg leading-tight">
          DIES NATALIS <span className="text-yellow-400">#1</span>
        </h1>
        <h2 className="text-xl md:text-4xl font-bold text-emerald-100 tracking-[0.2em] mb-8">
          HIMASITA UNSOED
        </h2>
      </motion.div>

      <motion.div 
        initial={{ width: 0 }} animate={{ width: 200 }} transition={{ delay: 0.8, duration: 0.5 }}
        className="h-1 bg-yellow-400 rounded-full mb-8"
      />

      <motion.p 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        className="text-emerald-200 text-base md:text-2xl max-w-4xl font-light"
      >
        "Training Kepanitiaan & Grand Design: Membangun Pondasi yang Kuat untuk Satu Dekade ke Depan."
      </motion.p>
    </div>
  </SlideContainer>
);

// --- SLIDE 2: SEJARAH & STATISTIK ---
const SlideHistory = () => (
  <SlideContainer>
    <div className="text-center mb-12">
      <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Sejarah & Perjalanan</h2>
      <p className="text-emerald-200 text-lg md:text-xl">Refleksi satu tahun dedikasi Mahasiswa Proteksi Tanaman.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
      <div className="space-y-6 flex flex-col justify-center">
        <GlassCard className="bg-gradient-to-r from-emerald-900/80 to-emerald-800/80 border-l-8 border-yellow-400">
          <div className="flex items-center gap-6">
            <div className="bg-yellow-400/20 p-4 rounded-full shrink-0">
              <History className="text-yellow-400" size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">17 Maret 2025</h3>
              <p className="text-emerald-100 text-lg leading-relaxed">
                HIMASITA resmi terbentuk melalui <strong>Musyawarah Istimewa</strong>. Momen bersejarah penyatuan visi dan misi.
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="bg-gradient-to-r from-emerald-900/80 to-emerald-800/80 border-l-8 border-blue-400">
          <div className="flex items-center gap-6">
            <div className="bg-blue-400/20 p-4 rounded-full shrink-0">
              <Flag className="text-blue-400" size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">14 Juni 2025</h3>
              <p className="text-emerald-100 text-lg leading-relaxed">
                Pelantikan Pengurus Pertama. Tonggak awal berjalannya roda organisasi secara resmi.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-6 h-full">
            {statsData.map((stat, idx) => (
              <GlassCard key={idx} className="flex flex-col items-center justify-center text-center py-8">
                <stat.icon className={`mb-4 ${stat.color}`} size={48} />
                <h4 className="text-4xl md:text-6xl font-black text-white mb-2">{stat.value}</h4>
                <span className="text-sm uppercase tracking-wider text-emerald-200 font-bold">{stat.suffix}</span>
                <span className="text-xs text-white/50 mt-1">{stat.label}</span>
              </GlassCard>
            ))}
        </div>
        <GlassCard className="bg-white/5 py-8 flex items-center justify-center">
            <p className="text-emerald-100 text-xl text-center italic">"Satu tahun berkarya, selamanya menginspirasi."</p>
        </GlassCard>
      </div>
    </div>
  </SlideContainer>
);

// --- SLIDE 3: DETAIL KEGIATAN ---
const SlideEventDetails = () => {
  const [activeTab, setActiveTab] = useState('detail'); 

  return (
    <SlideContainer>
      <div className="flex justify-center gap-6 mb-12">
        <button 
          onClick={() => setActiveTab('detail')}
          className={`px-8 py-3 rounded-full text-lg font-bold transition-all ${activeTab === 'detail' ? 'bg-yellow-400 text-emerald-900 shadow-xl scale-105' : 'bg-white/10 text-emerald-200 hover:bg-white/20'}`}
        >
          Detail Rangkaian
        </button>
        <button 
          onClick={() => setActiveTab('tujuan')}
          className={`px-8 py-3 rounded-full text-lg font-bold transition-all ${activeTab === 'tujuan' ? 'bg-yellow-400 text-emerald-900 shadow-xl scale-105' : 'bg-white/10 text-emerald-200 hover:bg-white/20'}`}
        >
          Tujuan & Filosofi
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'detail' ? (
          <motion.div 
            key="detail"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {/* CPF */}
            <GlassCard className="border-t-8 border-blue-500 hover:border-blue-400 h-full flex flex-col">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 self-center">
                <Trophy className="text-blue-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Crop Protection Fest</h3>
              <p className="text-lg text-emerald-100 mb-6 leading-relaxed text-center">
                Ajang kompetisi tingkat <strong>Nasional</strong> untuk mewadahi kreativitas & intelektualitas.
              </p>
              <div className="mt-auto bg-black/20 p-6 rounded-xl">
                <ul className="text-sm text-emerald-200 space-y-3 list-disc list-inside">
                  <li>LKTI Nasional (Mahasiswa)</li>
                  <li>Essay Competition (SMA)</li>
                  <li>Fotografi (Umum/Mahasiswa)</li>
                </ul>
              </div>
            </GlassCard>

            {/* ABDISITA */}
            <GlassCard className="border-t-8 border-pink-500 hover:border-pink-400 h-full flex flex-col">
              <div className="bg-pink-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 self-center">
                <Heart className="text-pink-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">ABDISITA Goes to Panti</h3>
              <p className="text-lg text-emerald-100 mb-6 leading-relaxed text-center">
                Wujud <strong>kepedulian sosial</strong> HIMASITA yang dilaksanakan di bulan Ramadhan.
              </p>
              <div className="mt-auto bg-black/20 p-6 rounded-xl">
                <ul className="text-sm text-emerald-200 space-y-3 list-disc list-inside">
                  <li>Santunan Anak Yatim</li>
                  <li>Buka Puasa Bersama</li>
                  <li>Edukasi Pertanian Sederhana</li>
                </ul>
              </div>
            </GlassCard>

            {/* MAIN EVENT */}
            <GlassCard className="border-t-8 border-yellow-500 hover:border-yellow-400 h-full flex flex-col">
              <div className="bg-yellow-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 self-center">
                <Gift className="text-yellow-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">Main Event (Puncak)</h3>
              <p className="text-lg text-emerald-100 mb-6 leading-relaxed text-center">
                Perayaan puncak yang dibagi menjadi dua hari penuh euforia dan rasa syukur.
              </p>
              <div className="mt-auto bg-black/20 p-6 rounded-xl">
                <ul className="text-sm text-emerald-200 space-y-3 list-disc list-inside">
                  <li>H1: Ceremonial & Syukuran</li>
                  <li>H2: Seminar Nasional</li>
                  <li>Awarding Night & After Party</li>
                </ul>
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div 
            key="tujuan"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 gap-8"
          >
              <GlassCard className="bg-emerald-900/60 p-8 h-full">
                <h3 className="text-3xl font-bold text-yellow-400 mb-8 flex items-center gap-4">
                  <Target size={36} /> Tujuan Internal
                </h3>
                <ul className="space-y-6 text-lg text-emerald-50">
                  <li className="flex gap-4">
                    <CheckCircle size={28} className="text-emerald-400 shrink-0 mt-1" />
                    <span><strong>Refleksi & Apresiasi:</strong> Merayakan satu tahun perjalanan organisasi dan mengapresiasi kinerja seluruh pengurus.</span>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle size={28} className="text-emerald-400 shrink-0 mt-1" />
                    <span><strong>Solidaritas:</strong> Mempererat ikatan kekeluargaan antar anggota aktif, demisioner, dan alumni.</span>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle size={28} className="text-emerald-400 shrink-0 mt-1" />
                    <span><strong>Upgrade Softskill:</strong> Wahana pembelajaran manajemen *event* skala nasional bagi panitia muda.</span>
                  </li>
                </ul>
              </GlassCard>

              <GlassCard className="bg-emerald-900/60 p-8 h-full">
                <h3 className="text-3xl font-bold text-blue-400 mb-8 flex items-center gap-4">
                  <Lightbulb size={36} /> Tujuan Eksternal
                </h3>
                <ul className="space-y-6 text-lg text-emerald-50">
                  <li className="flex gap-4">
                    <CheckCircle size={28} className="text-blue-400 shrink-0 mt-1" />
                    <span><strong>Branding Nasional:</strong> Memperkenalkan eksistensi HIMASITA UNSOED ke seluruh universitas di Indonesia.</span>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle size={28} className="text-blue-400 shrink-0 mt-1" />
                    <span><strong>Wadah Akademik:</strong> Memfasilitasi pertukaran ide dan inovasi di bidang perlindungan tanaman.</span>
                  </li>
                  <li className="flex gap-4">
                    <CheckCircle size={28} className="text-blue-400 shrink-0 mt-1" />
                    <span><strong>Dampak Sosial:</strong> Memberikan kontribusi nyata kepada masyarakat sekitar melalui kegiatan sosial.</span>
                  </li>
                </ul>
              </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideContainer>
  );
};

// --- SLIDE 4: STRUKTUR SC ---
const SlideCommittees = () => {
  const [active, setActive] = useState(null);

  return (
    <SlideContainer>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Steering Committee</h2>
        <p className="text-emerald-200 text-xl">Klik kartu tim untuk melihat detail divisi & tugas.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {committees.map((team) => (
          <GlassCard key={team.id} className={`flex flex-col justify-between min-h-[350px] relative overflow-hidden bg-gradient-to-br ${team.color}`} onClick={() => setActive(team)}>
            <div className="absolute top-0 right-0 p-4 opacity-20"><team.icon size={150} /></div>
            <div>
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mb-8 backdrop-blur-sm">
                <team.icon className="text-white" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-white leading-tight mb-2">{team.role.replace("SC ", "")}</h3>
              <p className="text-white/90 text-sm leading-relaxed line-clamp-3">{team.desc}</p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">SC Coordinator</p>
              <p className="text-white font-bold text-xl">{team.name}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 50 }}
              className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`p-10 bg-gradient-to-r ${active.color} text-white relative`}>
                <button onClick={() => setActive(null)} className="absolute top-8 right-8 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"><X size={32} /></button>
                <div className="flex items-center gap-8">
                  <active.icon size={80} className="text-white/90" />
                  <div>
                    <h3 className="text-4xl font-bold">{active.role}</h3>
                    <p className="text-white/90 text-2xl">{active.name}</p>
                  </div>
                </div>
                <p className="mt-8 text-white/90 text-xl italic border-l-4 border-white/40 pl-6 py-2">"{active.desc}"</p>
              </div>

              <div className="p-10 bg-gray-50">
                <h4 className="text-gray-900 font-bold text-2xl mb-8 flex items-center gap-3">
                  <Users className="text-gray-500" size={32} /> Daftar Divisi & Jobdesc
                </h4>
                <div className="grid md:grid-cols-2 gap-6">
                  {active.divisi.map((div, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="font-bold text-gray-900 text-xl mb-3">{div.name}</div>
                      <div className="w-12 h-1.5 bg-gray-200 mb-4 rounded-full"></div>
                      <div className="text-base text-gray-600 leading-relaxed">{div.job}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideContainer>
  );
};

// --- SLIDE 5: ALUR KERJA ---
const SlideWorkflow = () => {
  const [activeStep, setActiveStep] = useState(null);

  const steps = [
    { 
      id: 'sc', title: 'Steering Committee (SC)', icon: Star, color: 'bg-yellow-500', 
      desc: 'PENGARAH UTAMA. Di kepanitiaan ini, SC terlibat aktif membimbing setiap divisi dalam team untuk menyusun konsep dan perencanaan agar matang.' 
    },
    { 
      id: 'po', title: 'Project Officer (PO)', icon: Target, color: 'bg-blue-600', 
      desc: 'EKSEKUTOR TERTINGGI. Bertanggung jawab langsung kepada SC. Mengkoordinir seluruh divisi agar berjalan sesuai tupoksi.' 
    },
    { 
      id: 'kadiv', title: 'Kepala Divisi (KADIV)', icon: Users, color: 'bg-emerald-600', 
      desc: 'KOORDINATOR LAPANGAN. Memimpin staf divisi. Melapor ke SC dan PO untuk setiap progress dan hambatan yang dihadapi.' 
    }
  ];

  return (
    <SlideContainer>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Alur Koordinasi</h2>
        <p className="text-emerald-200 text-xl">Hierarki Tanggung Jawab Panitia</p>
      </div>
      
      <div className="relative flex flex-col items-center gap-8 max-w-4xl mx-auto w-full">
        {/* Garis Penghubung */}
        <div className="absolute top-12 bottom-12 w-1.5 bg-white/20 -z-10 rounded-full"></div>

        {steps.map((step, idx) => (
          <motion.div
            key={step.id}
            layout
            onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
            className={`w-full cursor-pointer transition-all duration-300 ${activeStep === step.id ? 'scale-[1.02] z-20' : 'hover:scale-[1.02] z-10'}`}
          >
            <div className={`p-8 md:p-10 rounded-3xl shadow-2xl border-2 border-white/10 backdrop-blur-md flex flex-col ${activeStep === step.id ? 'bg-white text-gray-900' : 'bg-emerald-900/80 text-white'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl ${step.color} text-white shrink-0`}>
                    <step.icon size={40} />
                  </div>
                  <h3 className="font-bold text-2xl md:text-4xl">{step.title}</h3>
                </div>
                {activeStep === step.id ? <ArrowDown className="rotate-180 transition-transform" size={40} /> : <Info size={32} className="opacity-50" />}
              </div>
              
              <AnimatePresence>
                {activeStep === step.id && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                    animate={{ opacity: 1, height: 'auto', marginTop: 32 }} 
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="border-t-2 border-gray-200 pt-8"
                  >
                    <p className="text-xl leading-relaxed">{step.desc}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </SlideContainer>
  );
};

// --- SLIDE 6: JENIS RAPAT ---
const SlideMeetings = () => {
  const meetings = [
    { code: "RADIV", title: "Rapat Divisi", desc: "Rapat internal divisi membahas teknis spesifik. Wajib diketahui oleh PO dan SC masing-masing.", color: "border-blue-500" },
    { code: "RAKORBID", title: "Rakor Bidang", desc: "Rapat bersama antar divisi dalam satu Team SC Bidang masing-masing.", color: "border-pink-500" },
    { code: "RABES", title: "Rapat Besar", desc: "Rapat terjadwal seluruh kepanitiaan untuk melaporkan progress dan to-do list selanjutnya.", color: "border-yellow-500" },
    { code: "FIKSASI", title: "Rapat Fiksasi", desc: "Rapat terakhir menjelang kegiatan puncak, sekaligus simulasi teknis lapangan.", color: "border-emerald-500" },
  ];

  return (
    <SlideContainer>
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Mekanisme Rapat</h2>
        <p className="text-emerald-200 text-xl">Sistem Koordinasi Kepanitiaan</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {meetings.map((m, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}
            className={`bg-white p-10 rounded-3xl border-l-[16px] ${m.color} shadow-2xl flex flex-col h-full`}
          >
            <h3 className="text-5xl md:text-6xl font-black text-gray-200 mb-4 select-none">{m.code}</h3>
            <h4 className="text-3xl font-bold text-gray-800 -mt-10 mb-6 relative z-10">{m.title}</h4>
            <p className="text-lg text-gray-600 leading-relaxed">{m.desc}</p>
          </motion.div>
        ))}
      </div>
    </SlideContainer>
  );
};

// --- SLIDE 7: TIMELINE ---
const SlideTimeline = () => {
  return (
    <SlideContainer>
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Timeline Kegiatan</h2>
        <div className="inline-block bg-yellow-400/20 text-yellow-300 px-6 py-2 rounded-full text-lg font-bold border border-yellow-400/50">
          *Jadwal bersifat tentatif
        </div>
      </div>

      <div className="relative border-l-4 border-emerald-600/30 ml-4 md:ml-0 md:mx-auto space-y-16 pl-8 md:pl-0 w-full max-w-6xl">
        {timelineData.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`relative md:flex items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Dot */}
            <div className={`absolute -left-[43px] md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full border-[6px] border-emerald-900 z-10 
              ${item.type === 'main' ? 'bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,1)] scale-125' : 'bg-emerald-500'}`} 
            />
            
            <div className="hidden md:block w-5/12" /> {/* Spacer */}
            
            <div className="w-full md:w-5/12">
              <div className={`p-8 rounded-2xl shadow-xl backdrop-blur-sm border border-white/10 
                ${item.type === 'main' ? 'bg-gradient-to-br from-yellow-500/90 to-orange-600/90 text-white transform md:scale-105 ring-4 ring-yellow-400/30' : 'bg-white/90 text-gray-800'}`}
              >
                <div className="flex items-center text-sm font-bold uppercase tracking-wider mb-2 opacity-80">
                  <Calendar size={18} className="mr-2" /> {item.date}
                </div>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-lg opacity-90 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SlideContainer>
  );
};

// --- MAIN APP CONTROLLER ---
export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { id: 0, component: <SlideIntro />, bg: 'bg-emerald-950' },
    { id: 1, component: <SlideHistory />, bg: 'bg-emerald-900' }, 
    { id: 2, component: <SlideEventDetails />, bg: 'bg-teal-950' },
    { id: 3, component: <SlideCommittees />, bg: 'bg-emerald-950' },
    { id: 4, component: <SlideWorkflow />, bg: 'bg-cyan-950' },
    { id: 5, component: <SlideMeetings />, bg: 'bg-slate-900' },
    { id: 6, component: <SlideTimeline />, bg: 'bg-emerald-950' }
  ];

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);

  return (
    <div className={`h-[100dvh] w-full transition-colors duration-700 overflow-hidden relative font-sans text-white ${slides[currentSlide].bg}`}>
      
      {/* Dynamic Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-yellow-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Main Slide Content */}
      <div className="w-full h-full relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full"
          >
            {slides[currentSlide].component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Dock (Bottom) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 md:gap-6 bg-black/40 backdrop-blur-xl px-6 py-4 rounded-full border border-white/10 z-50 shadow-2xl max-w-[95%]">
        <button onClick={prevSlide} className="p-3 hover:bg-white/20 rounded-full transition-all text-white/70 hover:text-white shrink-0">
          <ChevronLeft size={24} />
        </button>
        
        <div className="flex gap-2 md:gap-3 overflow-x-auto no-scrollbar">
          {slides.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 shrink-0 ${currentSlide === idx ? 'w-8 md:w-16 bg-yellow-400' : 'w-2 md:w-4 bg-white/30 hover:bg-white/60'}`} 
            />
          ))}
        </div>

        <button onClick={nextSlide} className="p-3 bg-yellow-400 hover:bg-yellow-300 rounded-full text-emerald-900 shadow-lg transition-all transform hover:scale-110 shrink-0">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* CSS untuk Scrollbar & Utilities */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.4); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}