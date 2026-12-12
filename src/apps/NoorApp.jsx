import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Mic,
  Volume2,
  BookOpen,
  Sparkles,
  Store,
  BadgeCheck,
  Clock,
  Moon,
  Search,
  CheckCircle2,
  Film,
  ChevronRight,
  Loader2,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import {
  MOSQUE_INFO,
  ELDER_AUDIO_LIST,
  BEDTIME_STORIES,
  SHORT_CLIPS,
  LOCAL_BUSINESSES,
  MOSQUE_ANNOUNCEMENTS,
} from '../data/mockData';

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export default function NoorApp({ activeTab, onSelectTab }) {
  const [playingAudioId, setPlayingAudioId] = useState(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [audioError, setAudioError] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const [isPracticing, setIsPracticing] = useState(false);
  const [playingStoryId, setPlayingStoryId] = useState(null);
  const [selectedClipId, setSelectedClipId] = useState(null);
  const [aiQuery, setAiQuery] = useState('');
  const [shopFilter, setShopFilter] = useState('All');

  const activeSurah = ELDER_AUDIO_LIST.find((item) => item.id === playingAudioId) || null;

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const handleToggleSurah = (item) => {
    const audio = audioRef.current;
    if (!audio) return;

    setAudioError('');

    if (playingAudioId === item.id) {
      if (audio.paused) {
        setIsBuffering(true);
        audio.play().catch(() => {
          setIsBuffering(false);
          setAudioError('Unable to play audio right now.');
        });
      } else {
        audio.pause();
      }
      return;
    }

    setPlayingAudioId(item.id);
    setCurrentTime(0);
    setDuration(0);
    setIsBuffering(true);
    audio.src = item.audioUrl;
    audio.load();
    audio.play().catch(() => {
      setIsBuffering(false);
      setIsAudioPlaying(false);
      setAudioError('Unable to stream recitation. Check internet connection.');
    });
  };

  const handleStepSurah = (dir) => {
    const idx = ELDER_AUDIO_LIST.findIndex((i) => i.id === playingAudioId);
    const nextIdx =
      idx === -1
        ? 0
        : (idx + dir + ELDER_AUDIO_LIST.length) % ELDER_AUDIO_LIST.length;
    handleToggleSurah(ELDER_AUDIO_LIST[nextIdx]);
  };

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value);
    if (audioRef.current && Number.isFinite(nextTime)) {
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const filteredShops =
    shopFilter === 'All'
      ? LOCAL_BUSINESSES
      : LOCAL_BUSINESSES.filter((b) => b.category === shopFilter);

  const audioElement = (
    <audio
      ref={audioRef}
      preload="none"
      onPlay={() => {
        setIsAudioPlaying(true);
        setIsBuffering(false);
      }}
      onPause={() => {
        setIsAudioPlaying(false);
        setIsBuffering(false);
      }}
      onWaiting={() => setIsBuffering(true)}
      onCanPlay={() => setIsBuffering(false)}
      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
      onEnded={() => {
        setIsAudioPlaying(false);
        setCurrentTime(0);
      }}
      onError={() => {
        setIsBuffering(false);
        setIsAudioPlaying(false);
        setAudioError('Audio stream unavailable. Please try again.');
      }}
    />
  );

  if (activeTab === 'home') {
    return (
      <>
        {audioElement}
        {/* Prayer Times Strip */}
        <div className="bg-white rounded-3xl p-3.5 border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-700" />
              Today&apos;s Prayer Times
            </span>
            <span className="text-[11px] font-semibold text-emerald-700">
              {MOSQUE_INFO.name}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {MOSQUE_INFO.prayerTimes.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl py-2 px-1 text-center ${
                  p.active
                    ? 'bg-[#065F46] text-white shadow-sm'
                    : 'bg-stone-50 text-stone-700'
                }`}
              >
                <p className={`text-[10px] font-semibold ${p.active ? 'text-emerald-200' : 'text-stone-400'}`}>
                  {p.name}
                </p>
                <p className="text-[10px] font-bold mt-0.5">{p.time.replace(' AM', 'a').replace(' PM', 'p')}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 70-Day Tamil Quran Track */}
        <div className="rounded-3xl bg-gradient-to-br from-[#065F46] to-[#047857] text-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-emerald-100">
              70-Day Tamil Quran
            </span>
            <span className="text-xs font-bold text-amber-300">Day 14 / 70</span>
          </div>
          <h2 className="text-base font-bold mt-2.5">Surah Al-Baqarah • Meaning &amp; Reflection</h2>
          <p className="text-xs text-emerald-100 mt-1">
            10-minute Tamil audio lesson followed by 4 quick review questions.
          </p>
          <div className="mt-3 w-full h-1.5 rounded-full bg-black/20 overflow-hidden">
            <div className="h-full bg-amber-300 rounded-full w-[20%]" />
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('audio')}
            className="mt-3.5 w-full py-2.5 rounded-2xl bg-white text-[#065F46] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Start Today&apos;s 10-Min Lesson
          </button>
        </div>

        {/* Community Feature Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSelectTab('audio')}
            className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
              <Volume2 className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-stone-800">Elder Big Audio</p>
            <p className="text-[11px] text-stone-500 mt-0.5">Yaseen, Mulk &amp; Adhkar</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('practice')}
            className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
              <Mic className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-stone-800">Quran Practice</p>
            <p className="text-[11px] text-stone-500 mt-0.5">Private recitation check</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('audio')}
            className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-2">
              <Moon className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-stone-800">Bedtime Stories</p>
            <p className="text-[11px] text-stone-500 mt-0.5">5-min calm audio</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('community')}
            className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
              <Store className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-stone-800">Local Shops</p>
            <p className="text-[11px] text-stone-500 mt-0.5">Verified Muslim businesses</p>
          </button>
        </div>

        {/* Mosque Bridge Card */}
        <button
          type="button"
          onClick={() => onSelectTab('community')}
          className="w-full text-left bg-white rounded-2xl p-3.5 border border-stone-200/80 hover:border-emerald-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              Local Mosque Bridge
            </span>
            <span className="text-[11px] text-stone-400">{MOSQUE_ANNOUNCEMENTS[0].time}</span>
          </div>
          <p className="text-xs font-bold text-stone-800 mt-1.5">{MOSQUE_ANNOUNCEMENTS[0].title}</p>
          <p className="text-[11px] text-stone-500 mt-0.5">{MOSQUE_ANNOUNCEMENTS[0].detail}</p>
        </button>
      </>
    );
  }

  if (activeTab === 'audio') {
    return (
      <>
        {audioElement}

        {/* Active Surah Player */}
        {activeSurah && (
          <div className="bg-gradient-to-br from-[#065F46] to-[#047857] text-white rounded-3xl p-4 shadow-md">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                  Surah {activeSurah.surahNo} • {activeSurah.reciter}
                </p>
                <h3 className="text-base font-extrabold truncate mt-0.5">
                  {activeSurah.title}
                </h3>
              </div>
              <span className="font-arabic text-2xl text-amber-300 shrink-0 ml-2">
                {activeSurah.arabic}
              </span>
            </div>

            <div className="mt-3">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1.5 rounded-full accent-amber-400 cursor-pointer"
                aria-label="Seek audio"
              />
              <div className="flex justify-between text-[10px] font-semibold text-emerald-100 mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleStepSurah(-1)}
                aria-label="Previous Surah"
                className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/25 cursor-pointer"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleToggleSurah(activeSurah)}
                aria-label={isAudioPlaying ? 'Pause' : 'Play'}
                className="w-12 h-12 rounded-full bg-amber-400 text-[#065F46] flex items-center justify-center shadow-sm active:scale-95 cursor-pointer"
              >
                {isBuffering ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : isAudioPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleStepSurah(1)}
                aria-label="Next Surah"
                className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/25 cursor-pointer"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {audioError && (
              <p className="text-[11px] text-amber-200 text-center mt-2">
                {audioError}
              </p>
            )}
          </div>
        )}

        {/* Elder Big-Button Audio Mode */}
        <div>
          <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2.5 px-1">
            Elder Big-Button Audio
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            {ELDER_AUDIO_LIST.map((item) => {
              const isSelected = playingAudioId === item.id;
              const isPlaying = isSelected && isAudioPlaying;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleSurah(item)}
                  className={`w-full rounded-3xl p-4 border text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#065F46] text-white border-[#065F46] shadow-md'
                      : 'bg-white text-stone-800 border-stone-200/80 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-arabic text-xl font-bold shrink-0 ${
                        isSelected ? 'bg-white/20 text-amber-300' : 'bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      {item.arabic}
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-extrabold truncate">{item.title}</p>
                      <p className={`text-xs mt-0.5 truncate ${isSelected ? 'text-emerald-100' : 'text-stone-500'}`}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ml-2 ${
                      isSelected ? 'bg-amber-400 text-[#065F46]' : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {isSelected && isBuffering ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 fill-current" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bedtime Stories */}
        <div>
          <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1">
            Calm Bedtime Stories
          </h3>
          <div className="space-y-2">
            {BEDTIME_STORIES.map((story) => (
              <div
                key={story.id}
                className="bg-white rounded-2xl p-3.5 border border-stone-200/80 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-stone-800">{story.title}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {story.category} • {story.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setPlayingStoryId((prev) => (prev === story.id ? null : story.id))
                  }
                  className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                    playingStoryId === story.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-indigo-50 text-indigo-700'
                  }`}
                >
                  {playingStoryId === story.id ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  if (activeTab === 'practice') {
    return (
      <>
        {audioElement}
        {/* Private AI Quran Pronunciation Practice */}
        <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-800">
              Private Quran Practice
            </span>
            <span className="text-[11px] font-semibold text-stone-500">Surah Al-Fatihah • 2</span>
          </div>

          <div className="bg-[#FAF8F3] rounded-2xl p-4 text-center border border-stone-200/60">
            <p className="font-arabic text-2xl text-stone-900 leading-loose" dir="rtl">
              الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Al-hamdu lillahi Rabbil &apos;alamin
            </p>
          </div>

          <div className="mt-3.5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPracticing((p) => !p)}
              className={`flex-1 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                isPracticing
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-[#065F46] text-white'
              }`}
            >
              <Mic className="w-4 h-4" />
              {isPracticing ? 'Listening Privately...' : 'Read Aloud & Check'}
            </button>
            <button
              type="button"
              onClick={() => {
                const fatihah = ELDER_AUDIO_LIST.find((i) => i.id === 'fatihah');
                if (fatihah) handleToggleSurah(fatihah);
              }}
              className="px-4 py-3 rounded-2xl bg-stone-100 text-stone-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:bg-stone-200"
            >
              {playingAudioId === 'fatihah' && isAudioPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
              {playingAudioId === 'fatihah' && isAudioPlaying ? 'Pause' : 'Replay'}
            </button>
          </div>

          <p className="text-[10px] text-stone-400 text-center mt-2.5">
            Daily practice helper only — not an official Tajweed certificate.
          </p>
        </div>

        {/* AI Knowledge Helper (Approved Books Only) */}
        <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm">
          <div className="flex items-center gap-1.5 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" /> Approved Books Only • No Fatwas
          </div>
          <h3 className="text-sm font-bold text-stone-800 mt-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            Islamic Knowledge Helper
          </h3>

          <div className="mt-2.5 flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-2xl px-3 py-2">
            <Search className="w-4 h-4 text-stone-400 shrink-0" />
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="Search Tamil, English, or Arabic..."
              className="w-full bg-transparent text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none"
            />
          </div>

          <div className="mt-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-800">
              <BookOpen className="w-3.5 h-3.5" />
              Source: Sahih Muslim (Book 1, Hadith 45) &amp; Tamil Quran Tafsir
            </div>
            <p className="text-xs text-stone-700 mt-1.5 leading-relaxed">
              &ldquo;Purity is half of faith, and Alhamdulillah fills the scales...&rdquo; Always refer personal religious rulings to your mosque&apos;s Alim.
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {audioElement}
      {/* Muslim Facts & Short Clips */}
      <div>
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1 flex items-center gap-1.5">
          <Film className="w-3.5 h-3.5" /> Short Clips (Under 1 Min)
        </h3>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {SHORT_CLIPS.map((clip) => (
            <button
              key={clip.id}
              type="button"
              onClick={() =>
                setSelectedClipId((prev) => (prev === clip.id ? null : clip.id))
              }
              className={`shrink-0 w-44 text-left bg-gradient-to-b text-white rounded-2xl p-3 flex flex-col justify-between h-28 cursor-pointer transition-all ${
                selectedClipId === clip.id
                  ? 'from-emerald-700 to-emerald-900 ring-2 ring-amber-400'
                  : 'from-slate-800 to-slate-900'
              }`}
            >
              <span className="self-end text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15">
                {selectedClipId === clip.id ? 'Playing' : clip.duration}
              </span>
              <div>
                <p className="text-xs font-bold leading-snug">{clip.title}</p>
                <p className="text-[10px] text-slate-300 mt-1">{clip.views} views</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Verified Local Muslim Business Directory */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5" /> Local Muslim Shops
          </h3>
          <span className="text-[10px] font-bold text-emerald-700">Verified</span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-2">
          {['All', 'Groceries', 'Bookstore', 'Apparel', 'Health'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setShopFilter(cat)}
              className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                shopFilter === cat
                  ? 'bg-[#065F46] text-white'
                  : 'bg-white text-stone-600 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filteredShops.map((shop) => (
            <div
              key={shop.id}
              className="bg-white rounded-2xl p-3.5 border border-stone-200/80 flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-bold text-stone-800">{shop.name}</p>
                  {shop.verified && <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  {shop.category} • {shop.area}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
