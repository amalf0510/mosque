export const MOSQUE_INFO = {
  name: 'Masjid-e-Noor',
  location: 'Erode, Tamil Nadu',
  prayerTimes: [
    { name: 'Fajr', time: '5:12 AM', active: false },
    { name: 'Dhuhr', time: '12:25 PM', active: false },
    { name: 'Asr', time: '3:48 PM', active: false },
    { name: 'Maghrib', time: '6:04 PM', active: true },
    { name: 'Isha', time: '7:22 PM', active: false },
  ],
};

export const MADRASA_CLASSES = [
  { id: 'nazira-a', name: 'Nazira Batch A', timing: '5:00 PM – 6:00 PM', count: 18 },
  { id: 'hifz-1', name: 'Hifz Morning', timing: '6:00 AM – 7:30 AM', count: 12 },
  { id: 'fiqh-b', name: 'Fiqh & Dua', timing: '6:15 PM – 7:00 PM', count: 22 },
];

export const MADRASA_STUDENTS = [
  { id: 1, name: 'Zayd Ahmed', roll: 'MN-101', status: 'present', parent: 'Imran Ahmed', lastSurah: 'Surah Al-Mulk (1-15)' },
  { id: 2, name: 'Amina Fathima', roll: 'MN-102', status: 'present', parent: 'Yusuf Ali', lastSurah: 'Surah Al-Mulk (1-18)' },
  { id: 3, name: 'Bilal Siddiq', roll: 'MN-103', status: 'absent', parent: 'Farooq Basha', lastSurah: 'Surah Yaseen (1-12)' },
  { id: 4, name: 'Hafsa Mariyam', roll: 'MN-104', status: 'present', parent: 'Nasser Khan', lastSurah: 'Surah Al-Mulk (1-20)' },
  { id: 5, name: 'Umar Farooq', roll: 'MN-105', status: 'present', parent: 'Salim Raja', lastSurah: 'Surah Ar-Rahman (1-16)' },
  { id: 6, name: 'Zainab Begum', roll: 'MN-106', status: 'present', parent: 'Hameedulla', lastSurah: 'Surah Al-Mulk (1-12)' },
];

export const VOICE_DIARY_ENTRIES = [
  {
    id: 1,
    date: 'Today, 6:30 PM',
    duration: '0:15',
    title: 'Surah Al-Mulk Verses 16–22 Revision',
    tag: 'Tamil Voice Note',
    batch: 'Nazira Batch A',
  },
  {
    id: 2,
    date: 'Yesterday, 6:25 PM',
    duration: '0:22',
    title: 'Wudu Sunnah Steps & Evening Dua',
    tag: 'Tamil Voice Note',
    batch: 'Fiqh & Dua',
  },
  {
    id: 3,
    date: '10 Dec, 6:15 PM',
    duration: '0:18',
    title: 'Makharij Practice: Letters Qaf & Kaf',
    tag: 'Tajweed Note',
    batch: 'Nazira Batch A',
  },
];

export const PARENT_CHILDREN = [
  {
    id: 'zayd',
    name: 'Zayd Ahmed',
    batch: 'Nazira Batch A',
    teacher: 'Ustadh Maulana Ibrahim',
    arrivedAt: '5:10 PM',
    attendanceRate: '96%',
    monthlyGrade: 'A+',
    currentSurah: 'Surah Al-Mulk',
    nextLesson: 'Verses 16–22 (Makharij focus)',
  },
  {
    id: 'sara',
    name: 'Sara Fathima',
    batch: 'Fiqh & Dua',
    teacher: 'Ustadha Ayesha',
    arrivedAt: '6:12 PM',
    attendanceRate: '92%',
    monthlyGrade: 'A',
    currentSurah: 'Amma Para (Surah An-Naba)',
    nextLesson: 'Morning Adhkar memorization',
  },
];

export const SUNDAY_ACTIVITIES = [
  { id: 1, title: 'Dua Before Sleeping — Tracing Sheet', type: 'Printable PDF', size: '420 KB', offline: true },
  { id: 2, title: 'Surah Al-Fil Coloring & Meaning', type: 'Coloring Sheet', size: '680 KB', offline: true },
  { id: 3, title: '99 Names of Allah — Week 3 Worksheet', type: 'Printable PDF', size: '510 KB', offline: false },
];

export const ALIM_QA_LIST = [
  {
    id: 1,
    question: 'If a child misses Maghrib Jamaat due to Madrasa dismissal, can we pray together at home?',
    askedBy: 'Parent • Zayd Ahmed',
    time: '2 hours ago',
    status: 'Answered',
    scholar: 'Mufti Abdul Rahman (Mosque Alim)',
    answer: 'Yes, praying Maghrib in congregation at home with your family is valid and rewarded if you reached home after the mosque Jamaat concluded.',
  },
  {
    id: 2,
    question: 'What is the best time to teach kids the evening Adhkar during school days?',
    askedBy: 'Parent • Sara Fathima',
    time: 'Yesterday',
    status: 'Answered',
    scholar: 'Mufti Abdul Rahman (Mosque Alim)',
    answer: 'Right after Asr or immediately after Maghrib is ideal. Even 3 minutes of reciting Ayat al-Kursi and the 3 Quls together builds a lifelong habit.',
  },
];

export const MICRO_NEEDS = [
  {
    id: 1,
    title: '20 Printed Tajweed Qurans for New Batch',
    raised: 4200,
    goal: 6000,
    supporters: 14,
    verifiedBy: 'Masjid-e-Noor Committee',
  },
  {
    id: 2,
    title: 'Madrasa Drinking Water Filter Cartridge',
    raised: 1800,
    goal: 2500,
    supporters: 9,
    verifiedBy: 'Masjid-e-Noor Committee',
  },
];

export const MOSQUE_ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'Jumuah Khutbah & Special Bayan',
    time: 'Friday • 1:00 PM',
    detail: 'Topic: Raising Righteous Children in the Digital Age by Maulana Ibrahim.',
    audience: 'All Community',
  },
  {
    id: 2,
    title: 'Monthly Madrasa Parent-Teacher Meet',
    time: 'Sunday • 10:30 AM',
    detail: 'Review monthly progress cards and collect next month’s Sunday Dua sheets.',
    audience: 'Parents & Teachers',
  },
  {
    id: 3,
    title: 'Ramadan Hifz & Nazira Timing Update',
    time: 'Notice',
    detail: 'Morning batches shift to 6:30 AM; evening revision classes remain after Asr.',
    audience: 'Madrasa',
  },
];

export const ELDER_AUDIO_LIST = [
  {
    id: 'yaseen',
    surahNo: 36,
    title: 'Surah Yaseen',
    subtitle: 'சூரா யாசீன் • 83 Ayahs',
    arabic: 'يس',
    reciter: 'Mishary Rashid Alafasy',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/36.mp3',
  },
  {
    id: 'mulk',
    surahNo: 67,
    title: 'Surah Al-Mulk',
    subtitle: 'சூரா அல்-முல்க் • 30 Ayahs',
    arabic: 'الملك',
    reciter: 'Mishary Rashid Alafasy',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/67.mp3',
  },
  {
    id: 'kahf',
    surahNo: 18,
    title: 'Surah Al-Kahf',
    subtitle: 'சூரா அல்-கஹ்ஃப் • 110 Ayahs',
    arabic: 'الكهف',
    reciter: 'Mishary Rashid Alafasy',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/18.mp3',
  },
  {
    id: 'rahman',
    surahNo: 55,
    title: 'Surah Ar-Rahman',
    subtitle: 'சூரா அர்-ரஹ்மான் • 78 Ayahs',
    arabic: 'الرحمن',
    reciter: 'Mishary Rashid Alafasy',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/55.mp3',
  },
  {
    id: 'fatihah',
    surahNo: 1,
    title: 'Surah Al-Fatihah',
    subtitle: 'சூரா அல்-ஃபாத்திஹா • 7 Ayahs',
    arabic: 'الفاتحة',
    reciter: 'Mishary Rashid Alafasy',
    audioUrl: 'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/1.mp3',
  },
];

export const BEDTIME_STORIES = [
  { id: 1, title: 'The Boy Who Loved Truth', duration: '5 min', category: 'Prophetic Character' },
  { id: 2, title: 'Bilal (RA) and the Call to Prayer', duration: '4 min', category: 'Sahaba Stories' },
  { id: 3, title: 'Kindness to a Thirsty Dog', duration: '5 min', category: 'Mercy in Islam' },
];

export const SHORT_CLIPS = [
  { id: 1, title: '3 Sunnahs Before Sleeping', duration: '0:45', views: '1.2k' },
  { id: 2, title: 'Meaning of Bismillah in Daily Life', duration: '0:58', views: '940' },
  { id: 3, title: 'Virtue of Sending Salawat on Friday', duration: '0:52', views: '2.1k' },
];

export const LOCAL_BUSINESSES = [
  { id: 1, name: 'Al-Barakah Halal Meats & Mart', category: 'Groceries', area: 'Brough Road, Erode', verified: true },
  { id: 2, name: 'Darussalam Islamic Books', category: 'Bookstore', area: 'Periyar Nagar, Erode', verified: true },
  { id: 3, name: 'Madina Tailors & Jubba House', category: 'Apparel', area: 'Gandhiji Road, Erode', verified: true },
  { id: 4, name: 'Shifa Unani & Pharmacy', category: 'Health', area: 'Mettur Road, Erode', verified: true },
];
