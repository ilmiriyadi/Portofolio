import { Lang } from './i18n';

export interface Project {
  id: string;
  badge: { en: string; id: string };
  badgeColor: string;
  title: { en: string; id: string };
  summary: { en: string; id: string };
  role: { en: string; id: string };
  context: { en: string; id: string };
  timeline: { en: string; id: string };
  stack: string[];
  metrics: { label: { en: string; id: string }; value: string; hint: { en: string; id: string } }[];
  problem: { en: string; id: string };
  solution: { en: string; id: string };
  architecture: { step: string; title: { en: string; id: string }; detail: { en: string; id: string } }[];
  images: { url: string; caption: { en: string; id: string }; alt: string }[];
  externalUrl?: string;
  externalLabel?: { en: string; id: string };
  interactiveKind: 'dprd' | 'rice' | 'kkpr' | 'facecheck' | 'poline';
}

export interface Achievement {
  id: string;
  title: { en: string; id: string };
  issuer: string;
  date: string;
  badge: { en: string; id: string };
  badgeColor: string;
  summary: { en: string; id: string };
  scoreOrId?: string;
  iconKind: 'security' | 'ai' | 'language' | 'cloud' | 'backend';
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'bnsp-cybersec',
    title: {
      en: 'Junior Cyber Security Competency',
      id: 'Sertifikasi Kompetensi Junior Cyber Security'
    },
    issuer: 'BNSP (Badan Nasional Sertifikasi Profesi) & VSGA',
    date: '2024',
    badge: {
      en: 'National Certification',
      id: 'Sertifikasi Nasional'
    },
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    summary: {
      en: 'Officially certified in defensive vulnerability assessment, system access control, cryptographic key management, and endpoint hardening.',
      id: 'Tersertifikasi resmi dalam asesmen kerentanan defensif, kontrol akses sistem, manajemen kunci kriptografi, dan hardening endpoint sistem.'
    },
    scoreOrId: 'Reg. BNSP Verified',
    iconKind: 'security'
  },
  {
    id: 'tsa-ai',
    title: {
      en: 'Artificial Intelligence Specialist',
      id: 'Spesialis Kecerdasan Buatan (AI)'
    },
    issuer: 'Talent Scouting Academy (TSA) / Kominfo',
    date: '2024',
    badge: {
      en: 'State Certified',
      id: 'Sertifikasi Negara'
    },
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    summary: {
      en: 'Rigorous training covering Deep Learning architectures, Convolutional Neural Networks, Computer Vision inference, and ethical AI deployment.',
      id: 'Pelatihan intensif arsitektur Deep Learning, Convolutional Neural Networks (CNN), inferensi Computer Vision, dan etika implementasi AI.'
    },
    scoreOrId: 'TSA Graduate with Distinction',
    iconKind: 'ai'
  },
  {
    id: 'toeic-official',
    title: {
      en: 'TOEIC Official International Score: 920',
      id: 'Skor Resmi Internasional TOEIC: 920'
    },
    issuer: 'ETS (Educational Testing Service)',
    date: '2026',
    badge: {
      en: 'International Standard',
      id: 'Standar Internasional'
    },
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    summary: {
      en: 'Professional Working English proficiency for international engineering teams, technical documentation, and cross-border research collaborations.',
      id: 'Tingkat kemahiran Bahasa Inggris profesional untuk tim rekayasa global, dokumentasi teknis mendalam, dan riset kolaboratif lintas batas.'
    },
    scoreOrId: 'Score 920 / 990 (C1 Equivalent)',
    iconKind: 'language'
  },
  {
    id: 'alibaba-genai',
    title: {
      en: 'GenAI Pre-Hackathon Cohort',
      id: 'Kohort GenAI Pre-Hackathon'
    },
    issuer: 'Alibaba Cloud Indonesia',
    date: '2025',
    badge: {
      en: 'Cloud & AI Innovation',
      id: 'Inovasi Cloud & AI'
    },
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    summary: {
      en: 'Evaluated LLM applications, serverless cloud databases, and scalable AI infrastructure architectures under real-time problem-solving sprints.',
      id: 'Mengevaluasi aplikasi LLM, basis data serverless cloud, dan arsitektur infrastruktur AI yang skalabel di bawah sprint pemecahan masalah nyata.'
    },
    scoreOrId: 'Certified Participant',
    iconKind: 'cloud'
  },
  {
    id: 'backend-recognition',
    title: {
      en: 'Backend Programmer Recognition',
      id: 'Penghargaan Backend Programmer'
    },
    issuer: 'Project-Based Learning Program',
    date: '2025',
    badge: {
      en: 'Program Recognition',
      id: 'Penghargaan Program'
    },
    badgeColor: 'bg-violet-50 text-violet-700 border-violet-200',
    summary: {
      en: 'Recognized for backend engineering contributions: REST API design, relational database modeling, and spatial data pipelines.',
      id: 'Diapresiasi atas kontribusi rekayasa backend: desain REST API, pemodelan database relasional, dan pipeline data spasial.'
    },
    scoreOrId: 'Program Recognition',
    iconKind: 'backend'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'dprd-archive',
    badge: {
      en: 'Production Web System',
      id: 'Sistem Web Produksi'
    },
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    title: {
      en: 'DPRD Digital Archive & Correspondence Vault',
      id: 'Sistem Arsip & Tata Kelola Surat DPRD Kalsel'
    },
    summary: {
      en: 'A unified legislative correspondence archive replacing manual paper routing with secure disposition tracking, digital registries, and immutable audit trails.',
      id: 'Arsip korespondensi legislatif terpadu menggantikan disposisi kertas manual dengan pelacakan berkas real-time, buku tamu digital, dan jejak audit yang ketat.'
    },
    role: {
      en: 'Full-Stack Developer Intern',
      id: 'Full-Stack Developer Magang'
    },
    context: {
      en: 'Secretariat of South Kalimantan Provincial DPRD',
      id: 'Sekretariat DPRD Provinsi Kalimantan Selatan'
    },
    timeline: {
      en: 'Sep 2025 – Jan 2026',
      id: 'Sep 2025 – Jan 2026'
    },
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth', 'Zod', 'TailwindCSS'],
    metrics: [
      {
        value: '4 Roles',
        label: { en: 'Access Control', id: 'Kontrol Akses' },
        hint: { en: 'Admin, Staff, Archiving Specialist, Guest', id: 'Admin, Staf, Petugas Arsip, Tamu' }
      },
      {
        value: '6 Tables',
        label: { en: 'Relational DB', id: 'Relasi Database' },
        hint: { en: 'Normalized foreign-key indexed schema', id: 'Skema ternormalisasi berindeks foreign-key' }
      },
      {
        value: '100%',
        label: { en: 'Audit Trail', id: 'Jejak Audit' },
        hint: { en: 'Immutable state transition records', id: 'Catatan log mutasi data tak terhapus' }
      },
      {
        value: '<200ms',
        label: { en: 'Query Speed', id: 'Kecepatan Kueri' },
        hint: { en: 'Indexed full-text correspondence lookup', id: 'Pencarian surat terindeks full-text' }
      }
    ],
    problem: {
      en: 'Manual paper-based mail routing caused lost reference numbers, untracked official dispositions, and delayed citizen petition processing across legislative departments.',
      id: 'Alur persuratan berbasis kertas manual menyebabkan nomor surat ganda, disposisi dinas tidak terlacak, dan keterlambatan penanganan aspirasi masyarakat di dinas.'
    },
    solution: {
      en: 'Designed and deployed an integrated correspondence system featuring role-based dashboards, automated tracking numbers, stateful disposition handoffs, and digital guest registries.',
      id: 'Merancang dan merilis aplikasi persuratan terpadu dengan dashboard berbasis peran, penomoran otomatis, alur disposisi status berkas, dan buku tamu digital.'
    },
    architecture: [
      {
        step: '01',
        title: { en: 'Intake & Validation', id: 'Penerimaan & Validasi' },
        detail: {
          en: 'Incoming letter metadata and scanned attachments validated via Zod schemas with rate-limiting.',
          id: 'Metadata surat masuk dan lampiran dipindai serta divalidasi via skema Zod berpelindung laju request.'
        }
      },
      {
        step: '02',
        title: { en: 'RBAC Authorization', id: 'Otorisasi RBAC' },
        detail: {
          en: 'Session tokens checked against 4-tier clearance policies before exposing correspondence files.',
          id: 'Token sesi diperiksa terhadap 4 tingkat hak akses sebelum membuka berkas naskah dinas.'
        }
      },
      {
        step: '03',
        title: { en: 'Disposition Engine', id: 'Mesin Disposisi' },
        detail: {
          en: 'State machine routes documents from Secretariat to Commission chairs with required deadline flags.',
          id: 'State machine mengalirkan surat dari Sekretariat ke ketua komisi lengkap dengan target batas waktu.'
        }
      },
      {
        step: '04',
        title: { en: 'Encrypted Vault & Logs', id: 'Brankas Data & Log' },
        detail: {
          en: 'Documents safely indexed in PostgreSQL with irreversible audit logging on every view or update.',
          id: 'Arsip tersimpan aman di PostgreSQL dengan pencatatan audit log otomatis di setiap aksi pengguna.'
        }
      }
    ],
    images: [
      {
        url: 'assets/dprd-landing.png',
        caption: {
          en: 'Public Portal & Citizen Service Gateway · Live Production',
          id: 'Portal Publik & Layanan Tamu Kedewanan · Produksi Aktif'
        },
        alt: 'Public portal of DPRD South Kalimantan correspondence archive'
      },
      {
        url: 'assets/dprd-dashboard.png',
        caption: {
          en: 'Role-Protected Legislative Admin Management Console',
          id: 'Konsol Manajemen Arsip & Disposisi Terlindungi Peran'
        },
        alt: 'Admin dashboard showing correspondence stats and disposition queue'
      }
    ],
    interactiveKind: 'dprd'
  },
  {
    id: 'rice-leaf-ai',
    badge: {
      en: 'Final Project • Edge AI & Hardware',
      id: 'Tugas Akhir • Edge AI & Hardware'
    },
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    title: {
      en: 'Rice Leaf Nutrient Deficiency Detection System',
      id: 'Sistem Deteksi Defisiensi Unsur Hara Daun Padi'
    },
    summary: {
      en: 'A portable field diagnostic unit running dual-stage computer vision on Raspberry Pi to isolate leaf contours and classify N-P-K nutrient deficiencies offline.',
      id: 'Perangkat diagnostik portabel berbasis Raspberry Pi dengan Computer Vision dua tahap untuk segmentasi daun dan klasifikasi defisiensi unsur hara N-P-K secara offline.'
    },
    role: {
      en: 'Lead AI, Backend & Hardware Engineer',
      id: 'Lead AI, Backend & Hardware Engineer'
    },
    context: {
      en: 'Politeknik Negeri Banjarmasin (Final Capstone)',
      id: 'Politeknik Negeri Banjarmasin (Tugas Akhir)'
    },
    timeline: {
      en: 'Feb 2026 – Jul 2026',
      id: 'Feb 2026 – Jul 2026'
    },
    stack: ['Python 3.11', 'YOLOv11n-seg', 'OpenCV', 'PyTorch / ONNX', 'Raspberry Pi', 'Autodesk Fusion 360'],
    metrics: [
      {
        value: 'YOLOv11n',
        label: { en: 'Segmentation', id: 'Segmentasi' },
        hint: { en: 'Extracts leaf ROI and strips field clutter', id: 'Isolasi daun dan pembersihan latar lahan' }
      },
      {
        value: 'N-P-K',
        label: { en: 'Nutrient Range', id: 'Spektrum Hara' },
        hint: { en: 'Nitrogen, Phosphorus, Potassium diagnosis', id: 'Diagnosis defisiensi Nitrogen, Fosfor, Kalium' }
      },
      {
        value: 'Offline',
        label: { en: 'Edge Compute', id: 'Komputasi Edge' },
        hint: { en: 'Runs 100% on Raspberry Pi in remote paddies', id: 'Berjalan 100% di Raspberry Pi tanpa sinyal' }
      },
      {
        value: '3D Enclosure',
        label: { en: 'Custom CAD', id: 'Desain CAD Khusus' },
        hint: { en: 'Custom molded ergonomic chassis with screen', id: 'Sasis ergonomis cetak 3D dengan layar terintegrasi' }
      }
    ],
    problem: {
      en: 'Field agronomists and farmers frequently mistake nutrient starvation symptoms (N, P, K) for pest blight, leading to incorrect pesticide usage and degraded crop yields.',
      id: 'Petani dan petugas lapangan kerap salah mengira gejala defisiensi hara (N, P, K) sebagai serangan hama, mengakibatkan pemborosan pestisida dan kegagalan panen.'
    },
    solution: {
      en: 'Engineered an offline handheld field unit pairing YOLOv11n instance segmentation with an optimized CNN classifier, housed in a custom 3D-modeled ergonomic enclosure.',
      id: 'Membangun perangkat genggam portabel yang memadukan segmentasi YOLOv11n dengan klasifikasi CNN terkuantisasi di dalam sasis 3D modeling ergonomis.'
    },
    architecture: [
      {
        step: '01',
        title: { en: 'Hardware Capture', id: 'Pengambilan Citra' },
        detail: {
          en: 'V4L2 camera module takes macro leaf photos under controlled illumination.',
          id: 'Modul kamera V4L2 menangkap foto makro daun padi di bawah pencahayaan terkontrol.'
        }
      },
      {
        step: '02',
        title: { en: 'Instance Segmentation', id: 'Segmentasi Poligon' },
        detail: {
          en: 'YOLOv11n-seg isolates the leaf polygon and discards soil, hands, and background weeds.',
          id: 'YOLOv11n-seg memisahkan objek daun dari latar tanah, gulma, maupun jari tangan.'
        }
      },
      {
        step: '03',
        title: { en: 'Neural Classification', id: 'Klasifikasi Neural' },
        detail: {
          en: 'MobileNetV2 CNN calculates deficiency probabilities across N, P, and K spectra.',
          id: 'Model CNN MobileNetV2 menghitung probabilitas kekurangan unsur Nitrogen, Fosfor, dan Kalium.'
        }
      },
      {
        step: '04',
        title: { en: 'Remediation Display', id: 'Tampilan Solusi' },
        detail: {
          en: 'Renders diagnosis percentage and tailored fertilizer dosage instructions on integrated LCD.',
          id: 'Menampilkan persentase akurasi diagnosis serta rekomendasi takaran pemupukan di layar LCD.'
        }
      }
    ],
    images: [
      {
        url: 'assets/rice-hardware.jpg',
        caption: {
          en: 'Physical Handheld Device Prototype with 3D-Printed Enclosure',
          id: 'Prototipe Perangkat Genggam dengan Sasis Cetak 3D Khusus'
        },
        alt: 'Orange 3D-printed enclosure housing Raspberry Pi, camera, and display'
      },
      {
        url: 'assets/rice-device.jpg',
        caption: {
          en: 'Leaf Segmentation & Deficiency Diagnostic Screen Output',
          id: 'Tampilan Layar Hasil Segmentasi & Diagnosis Defisiensi Hara'
        },
        alt: 'Diagnostic UI showing segmentation contour and nutrient deficiency prediction'
      },
      {
        url: 'assets/rice-dashboard.jpg',
        caption: {
          en: 'Agronomic Machine Learning Model Validation Dashboard',
          id: 'Dashboard Validasi Metrik & Evaluasi Model Machine Learning'
        },
        alt: 'Web platform explaining CNN model architecture and dataset metrics'
      }
    ],
    interactiveKind: 'rice'
  },
  {
    id: 'kkpr-spatial',
    badge: {
      en: 'Geospatial Backend',
      id: 'Backend Geospasial'
    },
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    title: {
      en: 'KKPR Spatial Land-Use Processing Engine',
      id: 'Mesin Pemrosesan Kesesuaian Tata Ruang KKPR'
    },
    summary: {
      en: 'A resilient Laravel REST API that parses bulk tabular polygon coordinates into validated spatial data structures for municipal land-use suitability reviews.',
      id: 'REST API Laravel tangguh untuk parsing ribuan baris koordinat poligon menjadi struktur spasial terindeks dalam verifikasi perizinan tata ruang (KKPR).'
    },
    role: {
      en: 'Backend Developer',
      id: 'Backend Developer'
    },
    context: {
      en: 'Project-Based Learning Initiative',
      id: 'Inisiatif Project-Based Learning'
    },
    timeline: {
      en: 'Feb 2025 – Jul 2025',
      id: 'Feb 2025 – Jul 2025'
    },
    stack: ['Laravel 12', 'PHP 8.3', 'MySQL Spatial', 'Leaflet.js', 'GeoJSON', 'REST API'],
    metrics: [
      {
        value: 'Bulk CSV',
        label: { en: 'Instant Parse', id: 'Parsing Cepat' },
        hint: { en: 'Cleans thousands of coordinate rows per batch', id: 'Memproses ribuan baris koordinat per batch' }
      },
      {
        value: '100%',
        label: { en: 'Geometry Guard', id: 'Integritas Geometri' },
        hint: { en: 'Filters out-of-bounds & malformed WKT shapes', id: 'Menyaring poligon rusak dan koordinat anomali' }
      },
      {
        value: 'GeoJSON',
        label: { en: 'Standardized', id: 'Standarisasi' },
        hint: { en: 'Dynamic layers served to interactive maps', id: 'Layer dinamis terstandar untuk peta interaktif' }
      },
      {
        value: 'REST API',
        label: { en: 'Clean Contract', id: 'Kontrak API' },
        hint: { en: 'Documented endpoints for spatial consumers', id: 'Endpoint terdokumentasi rapi untuk tim frontend' }
      }
    ],
    problem: {
      en: 'Zoning suitability reviews required administrative officers to manually plot coordinate spreadsheets, causing extensive delays in regional land-use permit issuances.',
      id: 'Verifikasi izin tata ruang mengharuskan staf memetakan koordinat tabular secara manual satu per satu, memperlambat proses persetujuan kegiatan pemanfaatan ruang.'
    },
    solution: {
      en: 'Built a streaming CSV import pipeline with coordinate winding validation, spatial indexing in MySQL, and an interactive vector overlay map for rapid permit verification.',
      id: 'Membangun pipeline import CSV terisolasi dengan validasi arah poligon, indeks spasial MySQL R-Tree, dan visualisasi overlay interaktif Leaflet.js.'
    },
    architecture: [
      {
        step: '01',
        title: { en: 'Async CSV Ingest', id: 'Ingest CSV Asinkron' },
        detail: {
          en: 'Streams large coordinate tables with chunked processing to prevent memory saturation.',
          id: 'Streaming data koordinat berskala besar secara berkala mencegah lonjakan memori server.'
        }
      },
      {
        step: '02',
        title: { en: 'Topology Validation', id: 'Validasi Topologi' },
        detail: {
          en: 'Validates coordinate bounds, self-intersection, and projection datum alignment.',
          id: 'Memvalidasi batas koordinat, self-intersection, dan proyeksi koordinat datum spasial.'
        }
      },
      {
        step: '03',
        title: { en: 'Spatial Storage', id: 'Penyimpanan Spasial' },
        detail: {
          en: 'Persists normalized geometry objects with bounding-box R-Tree spatial indexes.',
          id: 'Menyimpan objek geometri ternormalisasi lengkap dengan spatial indexing bounding-box.'
        }
      },
      {
        step: '04',
        title: { en: 'Vector Map Tiles', id: 'Layer Peta Vektor' },
        detail: {
          en: 'Delivers dynamic GeoJSON feature collections to client-side Leaflet visualization.',
          id: 'Menyuplai GeoJSON dinamis ke komponen peta Leaflet di sisi pengguna.'
        }
      }
    ],
    images: [],
    interactiveKind: 'kkpr'
  },
  {
    id: 'facecheck-ai',
    badge: {
      en: 'Client-Side Biometrics',
      id: 'Biometrik di Sisi Klien'
    },
    badgeColor: 'bg-violet-50 text-violet-700 border-violet-200',
    title: {
      en: 'FaceCheck Private Biometric Attendance',
      id: 'FaceCheck Presensi Biometrik Berorientasi Privasi'
    },
    summary: {
      en: 'A privacy-first biometric attendance system computing 128-dimensional face embedding vectors directly in the browser with zero cloud image transmission.',
      id: 'Sistem presensi biometrik berbasis privasi yang menghitung vektor embedding wajah 128-dimensi langsung di browser tanpa mentransmisikan foto ke cloud.'
    },
    role: {
      en: 'AI Web Developer',
      id: 'Pengembang Web AI'
    },
    context: {
      en: 'Workplace Biometrics Lab',
      id: 'Lab Biometrik & Keamanan'
    },
    timeline: {
      en: '2025',
      id: '2025'
    },
    stack: ['Human.js', 'TensorFlow.js', 'TypeScript', 'Supabase', 'Camera API', 'JSZip'],
    metrics: [
      {
        value: '<250ms',
        label: { en: 'Match Speed', id: 'Kecepatan Verifikasi' },
        hint: { en: 'Browser-side tensor cosine similarity', id: 'Cosine similarity tensor di browser' }
      },
      {
        value: 'Zero Raw Upload',
        label: { en: 'Privacy', id: 'Privasi Terjaga' },
        hint: { en: 'Only encrypted vector embeddings stored', id: 'Hanya vektor embedding terenkripsi yang disimpan' }
      },
      {
        value: '5 Angles',
        label: { en: 'Reference Set', id: 'Sampel Sudut' },
        hint: { en: 'Multi-angle facial landmark averaging', id: 'Rata-rata landmark wajah multi-sudut' }
      },
      {
        value: 'Offline-Ready',
        label: { en: 'Local Store', id: 'Toleran Offline' },
        hint: { en: 'Check-ins logged locally if network drops', id: 'Log absensi tersimpan lokal saat koneksi putus' }
      }
    ],
    problem: {
      en: 'Standard attendance platforms rely on slow server-side facial matching and expose sensitive facial photos to central database privacy breaches.',
      id: 'Sistem presensi konvensional mengunggah foto wajah mentah ke server, memperlambat proses dan rawan kebocoran data biometrik sensitif.'
    },
    solution: {
      en: 'Created an in-browser neural verification engine that generates 128D mathematical embeddings via WebGL, matches them locally against registered vectors, and logs check-ins securely.',
      id: 'Merancang mesin verifikasi neural di browser via akselerasi WebGL, membandingkan embedding secara lokal, dan mencatat absensi ke Supabase.'
    },
    architecture: [
      {
        step: '01',
        title: { en: 'Camera & Liveness', id: 'Kamera & Liveness' },
        detail: {
          en: 'Captures HD video stream and detects eye-blink / head movement to prevent photo spoofing.',
          id: 'Menangkap feed video dan mendeteksi kedipan/gerakan kepala guna mencegah spoofing foto.'
        }
      },
      {
        step: '02',
        title: { en: 'Feature Extraction', id: 'Ekstraksi Fitur' },
        detail: {
          en: 'Human.js detects facial landmarks and compiles a normalized 128-dimensional float array.',
          id: 'Human.js mendeteksi landmark wajah dan membentuk array float 128-dimensi ternormalisasi.'
        }
      },
      {
        step: '03',
        title: { en: 'Cosine Distance Match', id: 'Pencocokan Kosinus' },
        detail: {
          en: 'Compares vector against registered employee profile embeddings using tensor math.',
          id: 'Membandingkan jarak vektor terhadap database profil karyawan via operasi tensor lokal.'
        }
      },
      {
        step: '04',
        title: { en: 'Duplicate Guard Commit', id: 'Pencegahan Duplikasi' },
        detail: {
          en: 'Enforces single daily check-in policy and commits timestamped record to Supabase.',
          id: 'Menerapkan kebijakan satu absensi per hari dan menyimpan log terverifikasi ke Supabase.'
        }
      }
    ],
    images: [
      {
        url: 'assets/facecheck-landing.png',
        caption: {
          en: 'FaceCheck On-Device Biometric Verification Portal',
          id: 'Portal Verifikasi Biometrik On-Device FaceCheck'
        },
        alt: 'Browser-based face recognition check-in interface'
      }
    ],
    interactiveKind: 'facecheck'
  },
  {
    id: 'poline-agent',
    badge: {
      en: 'Serverless Edge Agent',
      id: 'Agen Otonom Serverless'
    },
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    title: {
      en: 'Poline Autonomous Assistant',
      id: 'Asisten Otonom Poline'
    },
    summary: {
      en: 'A Telegram-native autonomous assistant running on Cloudflare Workers with D1 long-term memory, live web extraction, and OAuth 2.0 Google Workspace automation.',
      id: 'Asisten otonom terintegrasi Telegram yang berjalan di Cloudflare Workers dengan memori jangka panjang D1 SQL, ekstraksi web live, dan otomatisasi Google Workspace via OAuth 2.0.'
    },
    role: {
      en: 'AI System Architect',
      id: 'Arsitek Sistem AI'
    },
    context: {
      en: 'Autonomous Agent Project',
      id: 'Proyek Agen Cerdas Mandiri'
    },
    timeline: {
      en: '2025 – Present',
      id: '2025 – Sekarang'
    },
    stack: ['Cloudflare Workers', 'Cloudflare D1', 'Telegram Bot API', 'Google APIs', 'OAuth 2.0', '9Router'],
    metrics: [
      {
        value: '0ms Cold Start',
        label: { en: 'Edge Compute', id: 'Komputasi Edge' },
        hint: { en: 'Instant global response on Cloudflare edge', id: 'Respon instan global di jaringan Cloudflare Edge' }
      },
      {
        value: 'D1 SQL',
        label: { en: 'Persistent Memory', id: 'Memori Jangka Panjang' },
        hint: { en: 'Stores dialogue context, reminders & habits', id: 'Menyimpan riwayat konteks, pengingat & preferensi' }
      },
      {
        value: 'OAuth 2.0',
        label: { en: 'Workspace Tools', id: 'Alat Produktivitas' },
        hint: { en: 'Directly manages Gmail, Calendar & Tasks', id: 'Mengelola pesan Gmail, jadwal Calendar & Tasks' }
      },
      {
        value: 'Live Tools',
        label: { en: 'Web & Document AI', id: 'Web & Dokumen AI' },
        hint: { en: 'Crawls URLs, parses PDFs & summarizes images', id: 'Membaca URL web live, parsing PDF & rangkuman foto' }
      }
    ],
    problem: {
      en: 'Most AI assistants lack long-term persistent memory, cannot verify current live web facts, and are unable to execute real actions inside personal productivity workspaces.',
      id: 'Sebagian besar asisten AI tidak memiliki memori riwayat jangka panjang, tidak dapat memeriksa fakta web terkini, dan tidak bisa mengeksekusi aksi di alat produktivitas kerja.'
    },
    solution: {
      en: 'Architected a serverless agent on Cloudflare Workers backed by D1 SQLite memory, autonomous tool calling, multi-modal file parsing, and human-confirmed Google Workspace actions.',
      id: 'Merancang agen AI serverless di Cloudflare Workers dengan database D1 SQLite, pemanggilan tool otonom, pembacaan multi-modal, dan konfirmasi aksi interaktif.'
    },
    architecture: [
      {
        step: '01',
        title: { en: 'Telegram Webhook', id: 'Webhook Telegram' },
        detail: {
          en: 'Receives user messages, voice notes, photos, or documents instantly at edge points.',
          id: 'Menerima pesan, rekaman suara, foto, atau dokumen secara instan di titik edge terdekat.'
        }
      },
      {
        step: '02',
        title: { en: 'Memory Hydration', id: 'Hidrasi Memori' },
        detail: {
          en: 'Retrieves user facts, active tasks, and context history from Cloudflare D1 SQL.',
          id: 'Mengambil riwayat fakta pengguna, tugas aktif, dan konteks dari database Cloudflare D1.'
        }
      },
      {
        step: '03',
        title: { en: 'Tool Execution Loop', id: 'Siklus Eksekusi Tool' },
        detail: {
          en: 'Model autonomously calls search engines, document readers, or Google Workspace APIs.',
          id: 'Model secara mandiri memanggil mesin pencari, pembaca berkas, atau API Google Workspace.'
        }
      },
      {
        step: '04',
        title: { en: 'Interactive Confirmation', id: 'Konfirmasi Interaktif' },
        detail: {
          en: 'Dispatches inline action buttons before executing emails or calendar mutations.',
          id: 'Mengirimkan tombol konfirmasi sebelum membuat draf email atau mengubah jadwal kalender.'
        }
      }
    ],
    images: [],
    externalUrl: 'https://t.me/PolineBot',
    externalLabel: {
      en: 'Test Live on Telegram',
      id: 'Uji Coba di Telegram'
    },
    interactiveKind: 'poline'
  }
];

export const CAPABILITIES = [
  {
    group: {
      en: 'Software & Backend Development',
      id: 'Pengembangan Backend & Software'
    },
    items: [
      {
        name: 'TypeScript, JavaScript, Python & PHP',
        desc: {
          en: 'Idiomatic asynchronous code, OOP, strict data types & runtime contracts',
          id: 'Kode asinkron bersih, OOP, tipe data ketat & kontrak runtime data'
        }
      },
      {
        name: 'Next.js 15 (App Router) & React 19',
        desc: {
          en: 'Server components, streaming SSR, actions, state hydration & responsive UI',
          id: 'Server components, streaming SSR, server actions & antarmuka responsif'
        }
      },
      {
        name: 'Laravel 11 & Express.js REST APIs',
        desc: {
          en: 'RESTful endpoint design, middleware, RBAC authorization & pagination',
          id: 'Desain REST API standar industri, middleware, otorisasi RBAC & paginasi'
        }
      },
      {
        name: 'PostgreSQL, Prisma ORM & MySQL Spatial',
        desc: {
          en: 'Normalized schema modeling, R-Tree indexing & audit trail guarantees',
          id: 'Pemodelan skema ternormalisasi, indeks spasial R-Tree & jaminan audit log'
        }
      }
    ]
  },
  {
    group: {
      en: 'Applied AI & Computer Vision',
      id: 'Kecerdasan Buatan Terapan & Vision'
    },
    items: [
      {
        name: 'YOLOv11 & Instance Segmentation',
        desc: {
          en: 'Custom bounding box & polygon segmentation training for edge defect diagnosis',
          id: 'Pelatihan segmentasi poligon kustom untuk deteksi defisiensi daun di lapangan'
        }
      },
      {
        name: 'In-Browser Machine Learning (Human.js)',
        desc: {
          en: 'WebGL tensor pipelines, 128D facial embeddings & zero-cloud transmission',
          id: 'Komputasi tensor WebGL di browser, vektor embedding 128D & nol transmisi foto cloud'
        }
      },
      {
        name: 'Edge AI Quantization (ONNX Runtime)',
        desc: {
          en: 'INT8 quantization & latency optimization for Raspberry Pi / ARM chips',
          id: 'Kuantisasi INT8 & optimasi latensi eksekusi untuk Raspberry Pi / prosesor ARM'
        }
      },
      {
        name: 'Autonomous Serverless Agents',
        desc: {
          en: 'Cloudflare Workers, D1 SQLite memory & multi-modal tool calling loops',
          id: 'Agen otonom di Cloudflare Workers, memori D1 SQL & pemanggilan tool multi-modal'
        }
      }
    ]
  },
  {
    group: {
      en: 'Hardware & Systems Engineering',
      id: 'Rekayasa Perangkat Keras & Sistem'
    },
    items: [
      {
        name: 'Raspberry Pi & Linux Systems',
        desc: {
          en: 'Debian/Ubuntu, V4L2 camera calibration, systemd daemons & headless setup',
          id: 'Linux Debian/Ubuntu, kalibrasi kamera V4L2, daemon systemd & konfigurasi headless'
        }
      },
      {
        name: '3D CAD Mechanical Prototyping',
        desc: {
          en: 'Autodesk Fusion 360 parametric enclosure design & FDM 3D printing tolerances',
          id: 'Pemodelan parametrik Autodesk Fusion 360 & manufaktur cetak 3D FDM presisi'
        }
      },
      {
        name: 'Cloud Infrastructure & Deployments',
        desc: {
          en: 'Vercel, Neon DB, Supabase, Cloudflare Edge & Git CI/CD workflows',
          id: 'Deployment Vercel, Neon DB, Supabase, Cloudflare Edge & alur kerja Git'
        }
      },
      {
        name: 'Defensive Security & Access Control',
        desc: {
          en: 'BNSP Junior Cyber Security certified, rate-limiting, CORS & token validation',
          id: 'Sertifikasi BNSP Cyber Security, perlindungan rate-limiting, CORS & validasi token'
        }
      }
    ]
  }
];

export const TIMELINE = [
  {
    period: {
      en: 'Feb 2026 – Jul 2026',
      id: 'Feb 2026 – Jul 2026'
    },
    role: {
      en: 'Lead AI, Backend & Hardware Engineer (Capstone)',
      id: 'Lead AI, Backend & Hardware Engineer (Tugas Akhir)'
    },
    org: 'Politeknik Negeri Banjarmasin',
    highlight: {
      en: 'Engineered portable rice leaf deficiency diagnostic hardware combining YOLOv11n-seg, Raspberry Pi, and custom 3D enclosure.',
      id: 'Merancang perangkat diagnostik portabel defisiensi daun padi memadukan YOLOv11n-seg, Raspberry Pi, dan sasis ergonomis cetak 3D.'
    }
  },
  {
    period: {
      en: 'Sep 2025 – Jan 2026',
      id: 'Sep 2025 – Jan 2026'
    },
    role: {
      en: 'Full-Stack Developer Intern',
      id: 'Full-Stack Developer Magang'
    },
    org: {
      en: 'Secretariat of South Kalimantan Provincial DPRD',
      id: 'Sekretariat DPRD Provinsi Kalimantan Selatan'
    },
    highlight: {
      en: 'Shipped official legislative correspondence and digital archive platform with Next.js 15, PostgreSQL, and strict RBAC audit trails.',
      id: 'Membangun dan merilis platform arsip dan tata kelola surat legislatif dengan Next.js 15, PostgreSQL, dan audit-trail RBAC ketat.'
    }
  },
  {
    period: {
      en: 'Feb 2025 – Jul 2025',
      id: 'Feb 2025 – Jul 2025'
    },
    role: {
      en: 'Backend Developer (Project-Based Learning)',
      id: 'Backend Developer (Project-Based Learning)'
    },
    org: {
      en: 'Spatial Land-Use Automation Initiative',
      id: 'Inisiatif Otomasi Kesesuaian Tata Ruang (KKPR)'
    },
    highlight: {
      en: 'Architected Laravel REST API with MySQL Spatial WKT geometry ingestion and interactive Leaflet map layers.',
      id: 'Membangun REST API Laravel dengan parsing geometri spasial MySQL WKT dan visualisasi layer peta Leaflet interaktif.'
    }
  },
  {
    period: {
      en: 'Sep 2023 – Aug 2026',
      id: 'Sep 2023 – Agu 2026'
    },
    role: {
      en: 'Associate Degree in Information Technology',
      id: 'Diploma III Teknik Informatika'
    },
    org: 'Politeknik Negeri Banjarmasin',
    highlight: {
      en: 'Information Technology graduate • GPA 3.87 / 4.00 • TOEIC Official 920 (Professional English Proficiency).',
      id: 'Lulusan Teknik Informatika • IPK 3.87 / 4.00 • Skor Resmi TOEIC 920 (Kemahiran Bahasa Inggris Profesional).'
    }
  }
];
