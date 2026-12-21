export interface NavItem {
  id: string;
  label: string;
  footerLabel?: string;
  path: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    path: '#/',
    description: 'Welcome to Swaranjali Music School and Carnatic vocal lessons.',
  },
  {
    id: 'curriculum',
    label: 'Curriculum',
    path: '#/curriculum',
    description: 'Five progressive levels from Junior Swaras to Manodharma Sangeetham.',
  },
  {
    id: 'certification',
    label: 'Certificate Exams',
    footerLabel: 'Certification Exams',
    path: '#/certification',
    description: 'Four-level SAMPADA exams with Sri Potti Sreeramulu Telugu University credits.',
  },
  {
    id: 'tuition',
    label: 'Tuition Fees',
    path: '#/tuition',
    description: '2027–2029 monthly tuition plans and payment guidelines.',
  },
  {
    id: 'policies',
    label: 'School Policies & Holidays',
    footerLabel: 'School Policies',
    path: '#/policies',
    description: 'Holiday schedule, monthly class, make-up, and annual concert policies.',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    path: '#/gallery',
    description: 'Moments from Annual Day concerts, temple recitals, and awards.',
  },
  {
    id: 'blog',
    label: 'Blog Posts',
    path: '#/blog',
    description: 'Practice tips and Carnatic music learning insights for students.',
  },
  {
    id: 'contact',
    label: 'Contact & Location',
    footerLabel: 'Contact Us',
    path: '#/contact',
    description: 'Reach Vijaya Oruganti in Plano, TX to inquire about classes.',
  },
];

export interface CurriculumLevel {
  stage: string;
  title: string;
  tier: 'junior' | 'intermediate' | 'advanced';
  summary: string;
  topics: string[];
}

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  {
    stage: 'Stage 01',
    title: 'Junior Level',
    tier: 'junior',
    summary: 'Foundational swara alignment, rhythmic stability, and devotional repertoire.',
    topics: [
      'Sarali Swaras',
      'Janta Swaras',
      'Dhatu Swaras',
      'Hechu Sthayi Swaras',
      'Saptha Thala Alankarams',
      'Nottu Swaras',
      'Slokas',
      'Bhajans',
      'Keerthanas',
    ],
  },
  {
    stage: 'Stage 02',
    title: 'Intermediate Level',
    tier: 'intermediate',
    summary: 'Melodic phrasing, classical compositions, and voice culture through Akara Sadhana.',
    topics: [
      'Geethams',
      'Swarajathi',
      'Jathiswaram',
      'Akara Sadhana',
      'Keerthanas',
      'Dhevarnamas',
      'Divya Nama Kritis / Uthsava Sampradaya Kritis',
      'Slokas',
      'Nottuswarams',
    ],
  },
  {
    stage: 'Stage 03',
    title: 'Advanced Level 1',
    tier: 'advanced',
    summary: 'Transition into concert-grade varnams and multi-composer kriti traditions.',
    topics: [
      'Adi Tala Varnams',
      'Akara Sadhana',
      'Kritis from different composers',
      'Keerthanas',
      'Theory',
    ],
  },
  {
    stage: 'Stage 04',
    title: 'Advanced Level 2',
    tier: 'advanced',
    summary: 'Deepening expressive nuance, Pada Varnam mastery, and broader raga exploration.',
    topics: [
      'Pada Varnam',
      'Adi Tala Varnams',
      'Akara Sadhana',
      'Kritis from different composers',
      'Keerthanas',
      'Theory',
    ],
  },
  {
    stage: 'Stage 05',
    title: 'Advanced Level 3',
    tier: 'advanced',
    summary: 'Improvisational Manodharma Sangeetham, Pancharatna Kritis, and full concert forms.',
    topics: [
      "Shyama Shastri's Swara Jathi",
      'Ata Tala Varnam',
      'Introduction to Manodharma Sangeetham',
      'Kalpana Swaram',
      'Pancharatna Kritis',
      'Thillana',
      'Javali',
      'Padam',
      'Kritis from different composers',
      'Keerthanas',
      'Theory',
    ],
  },
];

export interface TuitionOption {
  optionName: string;
  frequency: string;
  sessionLength: string;
  classCount?: string;
  price: string;
}

export interface TuitionTier {
  level: string;
  subtitle: string;
  options: TuitionOption[];
}

export const TUITION_TIERS: TuitionTier[] = [
  {
    level: 'Junior Level',
    subtitle: 'Foundational vocal training',
    options: [
      {
        optionName: 'Option 1',
        frequency: 'Weekly 1 day',
        sessionLength: '1-hour session',
        classCount: '4 classes',
        price: '$60',
      },
      {
        optionName: 'Option 2',
        frequency: 'Weekly 2 days',
        sessionLength: '1-hour session',
        classCount: '8 classes',
        price: '$90',
      },
    ],
  },
  {
    level: 'Intermediate Level',
    subtitle: 'Geethams, Kritis & Akara Sadhana',
    options: [
      {
        optionName: 'Option 1',
        frequency: 'Weekly 1 day',
        sessionLength: '1-hour session',
        classCount: '4 classes',
        price: '$60',
      },
      {
        optionName: 'Option 2',
        frequency: 'Weekly 2 days',
        sessionLength: '1-hour session',
        classCount: '8 classes',
        price: '$95',
      },
      {
        optionName: 'Option 3',
        frequency: 'Weekly 1 day',
        sessionLength: '1.5-hour session',
        price: '$95',
      },
    ],
  },
  {
    level: 'Advanced Level',
    subtitle: 'Varnams, Kritis & Manodharma',
    options: [
      {
        optionName: 'Option 1',
        frequency: 'Weekly 1 day',
        sessionLength: '1-hour session',
        classCount: '4 classes',
        price: '$60',
      },
      {
        optionName: 'Option 2',
        frequency: 'Weekly 2 days',
        sessionLength: '1-hour session',
        classCount: '8 classes',
        price: '$100',
      },
      {
        optionName: 'Option 3',
        frequency: 'Weekly 1 day',
        sessionLength: '1.5-hour session',
        price: '$100',
      },
    ],
  },
];

export type GalleryCategory = 'Annual Day' | 'Temple Events' | 'Awards';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  year?: number;
  title: string;
  caption: string;
  imageSrc?: string;
  artworkVariant?: 'temple-mandapam' | 'university-honor';
  objectPosition?: 'object-top' | 'object-center' | 'object-bottom' | 'object-[50%_20%]';
  alt: string;
}

export const ANNUAL_DAY_YEARS = [2026, 2025, 2024, 2023] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'annual-2026-01',
    category: 'Annual Day',
    year: 2026,
    title: 'Grand Group Stage Performance',
    caption: 'Swaranjali students singing together on stage with live accompaniment during Annual Day 2026.',
    imageSrc: '/assets/aistudio/CAON0080V_websize_f264acb1.jpg',
    alt: 'Swaranjali Music School students performing together on stage during Annual Day 2026',
  },
  {
    id: 'annual-2026-02',
    category: 'Annual Day',
    year: 2026,
    title: 'Adult Vocal Ensemble Performance',
    caption: 'Adult students presenting devotional Carnatic repertoire with mridangam accompaniment.',
    imageSrc: '/assets/aistudio/CAON0436V_websize_706059b0.jpg',
    alt: 'Adult vocal students performing on stage at Swaranjali Annual Day 2026',
  },
  {
    id: 'annual-2026-03',
    category: 'Annual Day',
    year: 2026,
    title: 'Swaranjali 2026 Annual Recital Awards',
    caption: 'Custom Annual Recital Awards presented in recognition of dedication and excellence in music.',
    imageSrc: '/assets/aistudio/IMGL0311V_websize_798e98c2.jpg',
    alt: 'Swaranjali Music School Annual Recital Awards 2026 lined up on stage',
  },
  {
    id: 'annual-2026-04',
    category: 'Annual Day',
    year: 2026,
    title: 'Full School Group Portrait',
    caption: 'Students, instructors, and accompanists gathered together for the 2026 Annual Day stage portrait.',
    imageSrc: '/assets/aistudio/IMGL0352V_1_websize_69634a9b.jpg',
    alt: 'Full group portrait of Swaranjali Music School students and teachers at Annual Day 2026',
  },
  {
    id: 'annual-2026-05',
    category: 'Annual Day',
    year: 2026,
    title: 'Madhava Panchakam Group Performance',
    caption: 'Ensemble presentation of Madhava Panchakam accompanied by mridangam, veena, and violin.',
    imageSrc: '/assets/aistudio/IMGL0378V_websize_fb4a2eb6.jpg',
    alt: 'Madhava Panchakam group performing on stage at Annual Day 2026',
  },
  {
    id: 'annual-2026-06',
    category: 'Annual Day',
    year: 2026,
    title: 'Junior Vocal Group with Instructor',
    caption: 'Young students seated in traditional attire with Vijaya Oruganti after their recital.',
    imageSrc: '/assets/aistudio/IMGL0421V_websize_6aa9581a.jpg',
    alt: 'Junior vocal group posing on stage with instructor Vijaya Oruganti at Annual Day 2026',
  },
  {
    id: 'annual-2026-07',
    category: 'Annual Day',
    year: 2026,
    title: 'Youth Ensemble Stage Recital',
    caption: 'Students presenting classical compositions in harmony during the 2026 concert.',
    imageSrc: '/assets/aistudio/IMGL0442V_websize_89206229.jpg',
    alt: 'Youth students ensemble seated on stage with instructor during Annual Day 2026',
  },
  {
    id: 'annual-2026-08',
    category: 'Annual Day',
    year: 2026,
    title: 'Adult Students & Instructor Portrait',
    caption: 'Adult vocal students honoring their instructor on stage during Annual Day 2026.',
    imageSrc: '/assets/aistudio/IMGL0460V_websize_3b7ef95e.jpg',
    alt: 'Adult vocal students and instructor Vijaya Oruganti standing together on stage',
  },
  {
    id: 'annual-2026-09',
    category: 'Annual Day',
    year: 2026,
    title: 'Young Performers Devotional Presentation',
    caption: 'Children in colorful traditional attire singing devotional selections on stage.',
    imageSrc: '/assets/aistudio/IMGL0506V_websize_bd8bf7ca.jpg',
    alt: 'Young Swaranjali students posing with instructor in front of Goddess backdrop at Annual Day 2026',
  },
  {
    id: 'annual-2026-10',
    category: 'Annual Day',
    year: 2026,
    title: 'Intermediate Ensemble with Instructor',
    caption: 'Intermediate students gathering on stage following their Annual Day presentation.',
    imageSrc: '/assets/aistudio/IMGL0531V_websize_4aaf6b80.jpg',
    alt: 'Intermediate Carnatic vocal group with instructor at Annual Day 2026',
  },
  {
    id: 'annual-2026-11',
    category: 'Annual Day',
    year: 2026,
    title: 'Advanced Students Concert Group',
    caption: 'Senior vocal students performing and celebrating their musical milestones.',
    imageSrc: '/assets/aistudio/IMGL0546V_websize_4bb4d088.jpg',
    alt: 'Advanced vocal students seated with instructor during Annual Day 2026',
  },
  {
    id: 'annual-2026-12',
    category: 'Annual Day',
    year: 2026,
    title: 'Certification Award Recipients',
    caption: 'Students proudly displaying their certification certificates on stage during Annual Day 2026.',
    imageSrc: '/assets/aistudio/IMGL0556V_websize_9b620508.jpg',
    alt: 'Students holding framed music certificates on stage at Swaranjali Annual Day 2026',
  },
  {
    id: 'annual-2026-13',
    category: 'Annual Day',
    year: 2026,
    title: 'Devotional Keerthana Presentation',
    caption: 'Students rendering devotional compositions against the temple backdrop.',
    imageSrc: '/assets/aistudio/IMGL0571V_websize_b3999281.jpg',
    alt: 'Young students singing devotional keerthanas on stage at Annual Day 2026',
  },
  {
    id: 'annual-2026-14',
    category: 'Annual Day',
    year: 2026,
    title: 'Vocal Ensemble Group Portrait',
    caption: 'Adult vocal group seated together on stage celebrating Annual Day 2026.',
    imageSrc: '/assets/aistudio/IMGL0593V_websize_73c340a7.jpg',
    alt: 'Adult vocal ensemble posing on stage before festive backdrop at Annual Day 2026',
  },
  {
    id: 'annual-2026-15',
    category: 'Annual Day',
    year: 2026,
    title: 'Award Recognition Portrait',
    caption: 'Adult students holding their Annual Recital Awards beside Lord Ganesha.',
    imageSrc: '/assets/aistudio/IMGL0922V_websize_8a76e41c.jpg',
    alt: 'Adult students holding Annual Recital Awards beside Ganesha statue at Annual Day 2026',
  },
  {
    id: 'annual-2025-01',
    category: 'Annual Day',
    year: 2025,
    title: 'Senior Vocal Ensemble with Instructor',
    caption: 'Senior vocal students performing alongside Vijaya Oruganti with mridangam and electronic tanpura accompaniment.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_146_cafc490c.jpg',
    alt: 'Senior vocal students and instructor Vijaya Oruganti performing on stage with mridangam and tanpura at Annual Day 2025',
  },
  {
    id: 'annual-2025-02',
    category: 'Annual Day',
    year: 2025,
    title: 'Junior Girls Vocal Performance',
    caption: 'Young girls singing with tala accompaniment alongside live mridangam in front of the temple and Goddess backdrops.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_020_66171b45.jpg',
    alt: 'Junior girls vocal ensemble performing on stage with mridangam accompaniment at Annual Day 2025',
  },
  {
    id: 'annual-2025-03',
    category: 'Annual Day',
    year: 2025,
    title: 'Intermediate Group Stage Recital',
    caption: 'Intermediate students presenting Carnatic compositions on stage before the Lord Venkateswara and temple backdrops.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_035_303024d4.jpg',
    alt: 'Intermediate boys and girls vocal group singing on stage at Swaranjali Annual Day 2025',
  },
  {
    id: 'annual-2025-04',
    category: 'Annual Day',
    year: 2025,
    title: 'Young Performers Vocal Recital',
    caption: 'Junior students in traditional attire rendering devotional selections with mridangam accompaniment.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_101_7d4999bb.jpg',
    alt: 'Young children vocal group singing on stage with mridangam accompaniment at Annual Day 2025',
  },
  {
    id: 'annual-2025-05',
    category: 'Annual Day',
    year: 2025,
    title: 'Youth Ensemble with Violin & Tanpura',
    caption: 'Youth vocalists performing together with violin and electronic tanpura accompaniment during Annual Day 2025.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_045_03c8e950.jpg',
    alt: 'Youth boys and girls vocal ensemble performing with violin and electronic tanpura at Annual Day 2025',
  },
  {
    id: 'annual-2025-06',
    category: 'Annual Day',
    year: 2025,
    title: 'Kids Group Stage Presentation',
    caption: 'Boys and girls seated across the stage performing together in front of the Lord Venkateswara, temple, and Goddess backdrops.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_052_8fd7cf2b.jpg',
    alt: 'Large group of children seated on stage performing during Swaranjali Annual Day 2025',
  },
  {
    id: 'annual-2025-07',
    category: 'Annual Day',
    year: 2025,
    title: 'Adult Vocal Ensemble Performance',
    caption: 'Adult women vocal students performing on stage with Vijaya Oruganti behind the Swaranjali Music School composers banner.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_675_dd3464c1.jpg',
    alt: 'Adult women vocal ensemble performing on stage with Vijaya Oruganti at Annual Day 2025',
  },
  {
    id: 'annual-2025-08',
    category: 'Annual Day',
    year: 2025,
    title: 'Young Students Trophy Celebration',
    caption: 'Young students smiling on stage with Vijaya Oruganti as they proudly hold up their Annual Day 2025 trophies.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_979_83e3d48e.jpg',
    alt: 'Young students holding Annual Day trophies on stage with Vijaya Oruganti in 2025',
  },
  {
    id: 'annual-2025-09',
    category: 'Annual Day',
    year: 2025,
    title: 'Senior Vocal Recital with Instructor',
    caption: 'Senior vocal students singing together with Vijaya Oruganti alongside mridangam accompaniment during Annual Day 2025.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_866_69f63dc6.jpg',
    alt: 'Senior vocal students and Vijaya Oruganti singing with mridangam accompaniment at Annual Day 2025',
  },
  {
    id: 'annual-2025-10',
    category: 'Annual Day',
    year: 2025,
    title: 'Guinness World Records Certificate Holders',
    caption: 'Students, adults, and Vijaya Oruganti standing on stage proudly displaying Guinness World Records certificates and framed awards.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_391_a19a925d.jpg',
    alt: 'Students and adults holding Guinness World Records certificates on stage with Vijaya Oruganti at Annual Day 2025',
  },
  {
    id: 'annual-2025-11',
    category: 'Annual Day',
    year: 2025,
    title: 'Youth Ensemble with Mridangam',
    caption: 'Youth vocalists keeping tala together with live mridangam accompaniment in front of the temple and Goddess backdrops.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_493_87910fb2.jpg',
    alt: 'Youth vocal ensemble keeping tala with live mridangam accompaniment at Annual Day 2025',
  },
  {
    id: 'annual-2025-12',
    category: 'Annual Day',
    year: 2025,
    title: 'Intermediate Group Stage Performance',
    caption: 'Intermediate and youth vocalists performing on stage with mridangam accompaniment above the Swaranjali composers banner.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_546_8d7f11b8.jpg',
    alt: 'Intermediate and youth vocal group performing on stage above the Swaranjali composers banner at Annual Day 2025',
  },
  {
    id: 'annual-2025-13',
    category: 'Annual Day',
    year: 2025,
    title: 'Annual Day Trophy Recipients',
    caption: 'Students posing on stage holding their Annual Day trophies with Vijaya Oruganti in the center.',
    imageSrc: '/assets/aistudio/dfwStills_Photography_940_8d59b336.jpg',
    alt: 'Students holding Annual Day trophies on stage with Vijaya Oruganti in 2025',
  },
  {
    id: 'annual-2024-01',
    category: 'Annual Day',
    year: 2024,
    title: 'Annual Day 2024 Grand Ensemble',
    caption: 'All Swaranjali students gathered on stage with Vijaya Oruganti and mridangam accompaniment during Annual Day 2024.',
    imageSrc: '/assets/aistudio/6_62942dc4.png',
    alt: 'Full group of Swaranjali Music School students gathered on stage with Vijaya Oruganti at Annual Day 2024',
  },
  {
    id: 'annual-2024-02',
    category: 'Annual Day',
    year: 2024,
    title: 'Adult Vocal Ensemble Performance',
    caption: 'Adult women students and Vijaya Oruganti rendering devotional krithis with mridangam accompaniment on stage.',
    imageSrc: '/assets/aistudio/7_b1cd1dea.png',
    alt: 'Adult women vocal students performing with Vijaya Oruganti and mridangam at Annual Day 2024',
  },
  {
    id: 'annual-2024-03',
    category: 'Annual Day',
    year: 2024,
    title: 'Youth & Intermediate Vocal Recital',
    caption: 'Youth and intermediate students presenting a group recital in front of the temple backdrop with Sri Rama idols.',
    imageSrc: '/assets/aistudio/1_16d1ad1e.png',
    alt: 'Youth and intermediate vocal students singing on stage at Annual Day 2024',
  },
  {
    id: 'annual-2024-04',
    category: 'Annual Day',
    year: 2024,
    title: 'Senior Students Group Performance',
    caption: 'Senior and youth vocalists singing in harmony in traditional silk attire during Annual Day 2024.',
    imageSrc: '/assets/aistudio/4_fe2a7749.png',
    alt: 'Senior and youth vocalists performing together on stage at Annual Day 2024',
  },
  {
    id: 'annual-2024-05',
    category: 'Annual Day',
    year: 2024,
    title: 'Devotional Chorus on Stage',
    caption: 'Students singing with focus and devotion alongside the brass Sri Rama idols and lit lamps.',
    imageSrc: '/assets/aistudio/2_6bf21a91.png',
    alt: 'Close-up of students singing into microphones on stage at Annual Day 2024',
  },
  {
    id: 'annual-2024-06',
    category: 'Annual Day',
    year: 2024,
    title: 'Junior Vocalists in Performance',
    caption: 'Young Swaranjali performers sharing their enthusiasm and musical joy during the 2024 recital.',
    imageSrc: '/assets/aistudio/3_73b3aaf0.png',
    alt: 'Junior students in traditional attire singing on stage at Annual Day 2024',
  },
  {
    id: 'annual-2024-07',
    category: 'Annual Day',
    year: 2024,
    title: 'Leading the Devotional Ensemble',
    caption: 'Vijaya Oruganti guiding students through a spirited group presentation beneath the marigold temple arch.',
    imageSrc: '/assets/aistudio/5_dff81ed6.png',
    objectPosition: 'object-center',
    alt: 'Vijaya Oruganti leading a group of students singing on stage at Annual Day 2024',
  },
  {
    id: 'annual-2023-01',
    category: 'Annual Day',
    year: 2023,
    title: 'Annamayya Sankeerthanalu Group Portrait',
    caption: 'Swaranjali Music School students gathered on stage with mridangam and violin beneath the Annamayya Sankeerthanalu and Lord Venkateswara backdrops.',
    imageSrc: '/assets/aistudio/2_600c5709.png',
    alt: 'Group of Swaranjali Music School students on stage with mridangam and violin at Annual Day 2023',
  },
  {
    id: 'annual-2023-02',
    category: 'Annual Day',
    year: 2023,
    title: 'Annamayya Sankeerthanalu Stage Recital',
    caption: 'Students rendering devotional Annamayya Sankeerthanalu together with live mridangam accompaniment during the 2023 celebration.',
    imageSrc: '/assets/aistudio/7_7adc52ad.png',
    alt: 'Students singing Annamayya Sankeerthanalu on stage with mridangam accompaniment in 2023',
  },
  {
    id: 'annual-2023-03',
    category: 'Annual Day',
    year: 2023,
    title: 'Intermediate & Senior Vocal Ensemble',
    caption: 'Intermediate and senior students performing together in traditional silk attire in front of the Annamayya and Lord Venkateswara backdrops.',
    imageSrc: '/assets/aistudio/3_78b2225b.png',
    alt: 'Intermediate and senior Swaranjali students singing on stage at Annual Day 2023',
  },
  {
    id: 'annual-2023-04',
    category: 'Annual Day',
    year: 2023,
    title: 'Carnatic Vocal Duet Performance',
    caption: 'Youth vocalists presenting a devotional duet with tala before the Annamayya and Lord Venkateswara backdrop.',
    imageSrc: '/assets/aistudio/4_1743b584.png',
    alt: 'Two boys in yellow kurtas singing a Carnatic vocal duet on stage in 2023',
  },
  {
    id: 'annual-2023-05',
    category: 'Annual Day',
    year: 2023,
    title: 'Certificate of Participation Presentation',
    caption: 'Vijaya Oruganti presenting a Swaranjali Music School participation certificate to a young student on stage.',
    imageSrc: '/assets/aistudio/5_9981b783.png',
    objectPosition: 'object-[50%_20%]',
    alt: 'Vijaya Oruganti presenting a Swaranjali Music School certificate to a young girl on stage in 2023',
  },
  {
    id: 'annual-2023-06',
    category: 'Annual Day',
    year: 2023,
    title: 'Young Students & Families Gathering',
    caption: 'Smiling young students seated in traditional attire with parents and families cheering them on.',
    imageSrc: '/assets/aistudio/6_3da20fee.png',
    alt: 'Young girls smiling while seated on blue mats with families behind them at the 2023 event',
  },
  {
    id: 'annual-2023-07',
    category: 'Annual Day',
    year: 2023,
    title: 'Annual Day Audience & Community',
    caption: 'Students, parents, and community guests filling the hall to celebrate music and tradition together.',
    imageSrc: '/assets/aistudio/1_19aecccd.png',
    alt: 'Wide view of young students and families gathered inside the hall during Annual Day 2023',
  },
  {
    id: 'awards-2026-certificates',
    category: 'Awards',
    year: 2026,
    title: 'Certification Award Recipients',
    caption: 'Swaranjali students proudly displaying their framed certification certificates on stage with Vijaya Oruganti during Annual Day 2026.',
    imageSrc: '/assets/aistudio/IMGL0556V_websize_9b620508.jpg',
    alt: 'Students holding framed music certification certificates on stage at Swaranjali Annual Day 2026',
  },
];

export const CONTACT_INFO = {
  schoolName: 'Swaranjali Music School',
  contactPerson: 'Vijaya Oruganti',
  phoneRaw: '7145199125',
  phoneDisplay: '7145199125',
  email: 'srijyothi@gmail.com',
  addressLine1: '4648 Durban Park Dr,',
  addressLine2: 'Plano, TX 75024.',
  fullAddress: '4648 Durban Park Dr, Plano, TX 75024.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=4648+Durban+Park+Dr,+Plano,+TX+75024',
};

export interface SocialLink {
  id: 'facebook' | 'instagram' | 'youtube' | 'whatsapp';
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1KwmN1Fq5d/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/swaranjalimusics?lqvp=aDkzam9sZW5lbDQx',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com/@swaranjalimusicschool?si=otTthJW3YbtSgoJM',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/1${CONTACT_INFO.phoneRaw}`,
  },
];
