import React, { useState } from 'react';
import { Scale } from 'lucide-react';
import { MathDiagramType } from '../types';

interface QuestionImageProps {
  src?: string;
  diagramType?: MathDiagramType;
  caption?: string;
  alt: string;
  compact?: boolean;
}

const renderPpDiagram = (type: MathDiagramType) => {
  switch (type) {
    case 'aturan_tertulis_tidak_tertulis':
      return (
        <svg viewBox="0 0 420 225" className="w-full h-full" role="img" aria-label="Bagan Perbandingan Aturan Tertulis dan Aturan Tidak Tertulis">
          <rect width="420" height="225" fill="#f8fafc" />
          <rect x="16" y="10" width="388" height="28" rx="6" fill="#1e3a8a" />
          <text x="210" y="29" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            BAGAN JENIS ATURAN DI LINGKUNGAN SEKITAR
          </text>

          {/* Kartu Kiri: Aturan Tertulis */}
          <rect x="20" y="50" width="180" height="160" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
          <rect x="20" y="50" width="180" height="30" rx="10" fill="#2563eb" />
          <rect x="20" y="68" width="180" height="12" fill="#2563eb" />
          <text x="110" y="70" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            1. ATURAN TERTULIS
          </text>
          <text x="32" y="100" fill="#1e3a8a" fontSize="9.8" fontWeight="bold" fontFamily="sans-serif">
            Ciri: Dibuat resmi &amp; dicatat
          </text>
          <text x="32" y="122" fill="#334155" fontSize="9.5" fontFamily="sans-serif">
            • Tata tertib kelas &amp; sekolah
          </text>
          <text x="32" y="140" fill="#334155" fontSize="9.5" fontFamily="sans-serif">
            • Undang-Undang lalu lintas
          </text>
          <text x="32" y="158" fill="#334155" fontSize="9.5" fontFamily="sans-serif">
            • Jadwal piket kebersihan kelas
          </text>
          <rect x="32" y="174" width="156" height="24" rx="6" fill="#dbeafe" />
          <text x="110" y="190" textAnchor="middle" fill="#1d4ed8" fontSize="9.2" fontWeight="bold" fontFamily="sans-serif">
            Sanksi: Teguran / Poin / Denda
          </text>

          {/* Kartu Kanan: Aturan Tidak Tertulis */}
          <rect x="220" y="50" width="180" height="160" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
          <rect x="220" y="50" width="180" height="30" rx="10" fill="#059669" />
          <rect x="220" y="68" width="180" height="12" fill="#059669" />
          <text x="310" y="70" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            2. ATURAN TIDAK TERTULIS
          </text>
          <text x="232" y="100" fill="#065f46" fontSize="9.8" fontWeight="bold" fontFamily="sans-serif">
            Ciri: Kebiasaan / Adat Sopan Santun
          </text>
          <text x="232" y="122" fill="#334155" fontSize="9.5" fontFamily="sans-serif">
            • Mengucap salam saat masuk rumah
          </text>
          <text x="232" y="140" fill="#334155" fontSize="9.5" fontFamily="sans-serif">
            • Menghormati orang yang lebih tua
          </text>
          <text x="232" y="158" fill="#334155" fontSize="9.5" fontFamily="sans-serif">
            • Mengetuk pintu sebelum bertamu
          </text>
          <rect x="232" y="174" width="156" height="24" rx="6" fill="#d1fae5" />
          <text x="310" y="190" textAnchor="middle" fill="#047857" fontSize="9.2" fontWeight="bold" fontFamily="sans-serif">
            Sanksi: Malu / Teguran Sosial
          </text>
        </svg>
      );

    case 'keseimbangan_hak_kewajiban':
      return (
        <svg viewBox="0 0 420 225" className="w-full h-full" role="img" aria-label="Bagan Neraca Keseimbangan Hak dan Kewajiban">
          <rect width="420" height="225" fill="#ffffff" />
          <rect x="16" y="10" width="388" height="28" rx="6" fill="#0f172a" />
          <text x="210" y="29" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            PRINSIP KESEIMBANGAN HAK DAN KEWAJIBAN
          </text>

          {/* Tiang Neraca Seimbang */}
          <rect x="165" y="186" width="90" height="14" rx="4" fill="#334155" />
          <rect x="203" y="88" width="14" height="100" rx="3" fill="#475569" />
          <polygon points="210,74 198,92 222,92" fill="#1e293b" />
          <line x1="88" y1="84" x2="332" y2="84" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="210" cy="84" r="6" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />

          {/* Sisi Kiri: KEWAJIBAN */}
          <line x1="88" y1="84" x2="54" y2="120" stroke="#64748b" strokeWidth="1.5" />
          <line x1="88" y1="84" x2="122" y2="120" stroke="#64748b" strokeWidth="1.5" />
          <rect x="28" y="120" width="120" height="54" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="88" y="139" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
            KEWAJIBAN
          </text>
          <text x="88" y="154" textAnchor="middle" fill="#78350f" fontSize="9" fontFamily="sans-serif">
            Sesuatu yang harus
          </text>
          <text x="88" y="166" textAnchor="middle" fill="#78350f" fontSize="9" fontFamily="sans-serif">
            dilakukan terlebih dahulu
          </text>

          {/* Sisi Kanan: HAK */}
          <line x1="332" y1="84" x2="298" y2="120" stroke="#64748b" strokeWidth="1.5" />
          <line x1="332" y1="84" x2="366" y2="120" stroke="#64748b" strokeWidth="1.5" />
          <rect x="272" y="120" width="120" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
          <text x="332" y="139" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
            HAK
          </text>
          <text x="332" y="154" textAnchor="middle" fill="#1e3a8a" fontSize="9" fontFamily="sans-serif">
            Sesuatu yang pantas
          </text>
          <text x="332" y="166" textAnchor="middle" fill="#1e3a8a" fontSize="9" fontFamily="sans-serif">
            diterima setelah kewajiban
          </text>

          {/* Panah Keterangan Bawah */}
          <rect x="44" y="204" width="332" height="16" rx="4" fill="#f1f5f9" />
          <text x="210" y="215" textAnchor="middle" fill="#0f172a" fontSize="9.2" fontWeight="bold" fontFamily="sans-serif">
            Dahulukan Kewajiban → Dapatkan Hak Secara Adil &amp; Seimbang
          </text>
        </svg>
      );

    case 'rambu_tata_tertib':
      return (
        <svg viewBox="0 0 420 215" className="w-full h-full" role="img" aria-label="Tiga Simbol Rambu dan Aturan di Tempat Umum">
          <rect width="420" height="215" fill="#f8fafc" />
          <rect x="16" y="10" width="388" height="28" rx="6" fill="#0369a1" />
          <text x="210" y="29" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold" fontFamily="sans-serif">
            SIMBOL ATURAN DI TEMPAT UMUM &amp; LINGKUNGAN SEKOLAH
          </text>

          {/* Simbol 1: Buang Sampah Pada Tempatnya */}
          <g transform="translate(26, 54)">
            <rect x="0" y="0" width="110" height="142" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="55" cy="52" r="32" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
            {/* Ikon Tong Sampah */}
            <rect x="43" y="42" width="24" height="26" rx="3" fill="#15803d" />
            <rect x="39" y="36" width="32" height="5" rx="2" fill="#166534" />
            <line x1="49" y1="47" x2="49" y2="63" stroke="#dcfce7" strokeWidth="2" />
            <line x1="55" y1="47" x2="55" y2="63" stroke="#dcfce7" strokeWidth="2" />
            <line x1="61" y1="47" x2="61" y2="63" stroke="#dcfce7" strokeWidth="2" />
            <text x="55" y="104" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
              Simbol [A]
            </text>
            <text x="55" y="120" textAnchor="middle" fill="#15803d" fontSize="9" fontFamily="sans-serif">
              Jaga Kebersihan
            </text>
            <text x="55" y="132" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="sans-serif">
              Buang di Tong Sampah
            </text>
          </g>

          {/* Simbol 2: Dilarang Berisik (Perpustakaan) */}
          <g transform="translate(155, 54)">
            <rect x="0" y="0" width="110" height="142" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="55" cy="52" r="32" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
            <text x="55" y="57" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
              TENANG
            </text>
            <line x1="33" y1="30" x2="77" y2="74" stroke="#dc2626" strokeWidth="3.5" />
            <text x="55" y="104" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
              Simbol [B]
            </text>
            <text x="55" y="120" textAnchor="middle" fill="#b91c1c" fontSize="9" fontFamily="sans-serif">
              Dilarang Berisik
            </text>
            <text x="55" y="132" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="sans-serif">
              Di Ruang Perpustakaan
            </text>
          </g>

          {/* Simbol 3: Lampu Merah Berhenti */}
          <g transform="translate(284, 54)">
            <rect x="0" y="0" width="110" height="142" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="38" y="18" width="34" height="68" rx="6" fill="#1e293b" />
            <circle cx="55" cy="33" r="8" fill="#ef4444" />
            <circle cx="55" cy="52" r="8" fill="#475569" />
            <circle cx="55" cy="71" r="8" fill="#475569" />
            <text x="55" y="104" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
              Simbol [C]
            </text>
            <text x="55" y="120" textAnchor="middle" fill="#b91c1c" fontSize="9" fontFamily="sans-serif">
              Lampu Lalu Lintas
            </text>
            <text x="55" y="132" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="sans-serif">
              Merah = Wajib Berhenti
            </text>
          </g>
        </svg>
      );
  }
};

export const QuestionImage: React.FC<QuestionImageProps> = ({
  src,
  diagramType,
  caption,
  alt,
  compact = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src && !diagramType) return null;

  return (
    <figure
      className={`mb-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${
        compact ? 'max-w-xs' : 'max-w-md'
      }`}
    >
      {diagramType ? (
        <div className="w-full bg-white flex items-center justify-center overflow-hidden p-2">
          {renderPpDiagram(diagramType)}
        </div>
      ) : !hasError && src ? (
        <div className="aspect-[4/3] w-full bg-white flex items-center justify-center overflow-hidden">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <div className="aspect-[4/3] w-full bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col items-center justify-center p-4 text-center gap-2 text-slate-600">
          <Scale className="w-8 h-8 text-blue-600" />
          <span className="text-xs font-semibold">{alt}</span>
        </div>
      )}
      {caption && (
        <figcaption className="px-3 py-2 text-[11px] text-slate-600 bg-slate-50 border-t border-slate-200 font-medium">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
