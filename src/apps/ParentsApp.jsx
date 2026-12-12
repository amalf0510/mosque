import React, { useState } from 'react';
import {
  ShieldCheck,
  Volume2,
  BookOpenCheck,
  Download,
  MessageCircleQuestion,
  Mic,
  Send,
  CheckCircle2,
  HeartHandshake,
  Bell,
  WifiOff,
  Award,
  Play,
  Pause,
} from 'lucide-react';
import {
  PARENT_CHILDREN,
  SUNDAY_ACTIVITIES,
  ALIM_QA_LIST,
  MICRO_NEEDS,
  MOSQUE_ANNOUNCEMENTS,
} from '../data/mockData';

export default function ParentsApp({ activeTab, onSelectTab }) {
  const [selectedChildId, setSelectedChildId] = useState(PARENT_CHILDREN[0].id);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [offlineTamil, setOfflineTamil] = useState(true);
  const [questionText, setQuestionText] = useState('');
  const [submittedQ, setSubmittedQ] = useState(false);
  const [isRecordingQ, setIsRecordingQ] = useState(false);
  const [downloadedIds, setDownloadedIds] = useState({});
  const [contributedId, setContributedId] = useState(null);

  const child = PARENT_CHILDREN.find((c) => c.id === selectedChildId) || PARENT_CHILDREN[0];

  if (activeTab === 'home') {
    return (
      <>
        {/* Child Switcher */}
        <div className="flex gap-2">
          {PARENT_CHILDREN.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedChildId(c.id)}
              className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                c.id === selectedChildId
                  ? 'bg-[#854D0E] text-white shadow-sm'
                  : 'bg-white text-stone-600 border border-stone-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Safe Arrival Card */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-emerald-900">
              Safe Arrival Confirmed • {child.arrivedAt}
            </p>
            <p className="text-[11px] text-emerald-700 mt-0.5 truncate">
              {child.batch} • {child.teacher}
            </p>
          </div>
          <span className="text-[10px] font-bold uppercase px-2 py-1 rounded-full bg-white text-emerald-700 border border-emerald-200">
            Present
          </span>
        </div>

        {/* 5-Min Screen-Free Home Study */}
        <div className="bg-gradient-to-br from-[#854D0E] to-[#A16207] text-white rounded-3xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-amber-100">
              5-Min Screen-Free Study
            </span>
            <Volume2 className="w-5 h-5 text-amber-200" />
          </div>
          <h3 className="text-base font-bold mt-2.5">Today&apos;s Home Revision</h3>
          <p className="text-xs text-amber-100 mt-1 leading-relaxed">
            Place phone face-down on speaker while {child.name.split(' ')[0]} reads{' '}
            <span className="font-bold text-white">{child.currentSurah}</span> from their printed Quran.
          </p>

          <div className="mt-3.5 flex items-center gap-2.5 bg-black/20 rounded-2xl p-2.5">
            <button
              type="button"
              onClick={() => setIsPlayingVoice((p) => !p)}
              className="w-10 h-10 rounded-xl bg-white text-[#854D0E] flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isPlayingVoice ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold truncate">Ustadh&apos;s 15-Sec Tamil Guide</p>
              <p className="text-[11px] text-amber-100/90">
                {isPlayingVoice ? 'Playing on speaker...' : 'Tap to listen with child'}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSelectTab('progress')}
            className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
              <Award className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-stone-800">Report Card</p>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Grade {child.monthlyGrade} • {child.attendanceRate}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('ask')}
            className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
              <MessageCircleQuestion className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-stone-800">Ask Our Hazrat</p>
            <p className="text-[11px] text-stone-500 mt-0.5">Real Mosque Alim</p>
          </button>
        </div>

        {/* Latest Mosque Update */}
        <button
          type="button"
          onClick={() => onSelectTab('mosque')}
          className="w-full text-left bg-white rounded-2xl p-3.5 border border-stone-200/80 hover:border-amber-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold uppercase text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              Mosque Notice
            </span>
            <span className="text-[11px] text-stone-400">{MOSQUE_ANNOUNCEMENTS[1].time}</span>
          </div>
          <p className="text-xs font-bold text-stone-800">{MOSQUE_ANNOUNCEMENTS[1].title}</p>
          <p className="text-[11px] text-stone-500 mt-0.5">{MOSQUE_ANNOUNCEMENTS[1].detail}</p>
        </button>
      </>
    );
  }

  if (activeTab === 'progress') {
    return (
      <>
        {/* Student Progress Card */}
        <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Monthly Progress Card
              </p>
              <h3 className="text-base font-bold text-stone-800">{child.name}</h3>
            </div>
            <span className="w-10 h-10 rounded-2xl bg-amber-500 text-white font-extrabold text-sm flex items-center justify-center">
              {child.monthlyGrade}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center mb-3">
            <div className="bg-stone-50 rounded-xl p-2.5">
              <p className="text-sm font-extrabold text-stone-800">{child.attendanceRate}</p>
              <p className="text-[10px] text-stone-500">Attendance</p>
            </div>
            <div className="bg-stone-50 rounded-xl p-2.5">
              <p className="text-sm font-extrabold text-emerald-700">On Track</p>
              <p className="text-[10px] text-stone-500">Tajweed</p>
            </div>
            <div className="bg-stone-50 rounded-xl p-2.5">
              <p className="text-sm font-extrabold text-stone-800">5/5</p>
              <p className="text-[10px] text-stone-500">Homework</p>
            </div>
          </div>

          <div className="bg-amber-50/70 rounded-2xl p-3 border border-amber-100">
            <p className="text-[11px] font-bold text-amber-900 flex items-center gap-1.5">
              <BookOpenCheck className="w-3.5 h-3.5" /> Next Lesson Plan
            </p>
            <p className="text-xs text-stone-700 mt-0.5">
              {child.currentSurah} — {child.nextLesson}
            </p>
          </div>
        </div>

        {/* Offline Tamil Helper Toggle */}
        <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center">
              <WifiOff className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-stone-800">Offline Tamil Helper</p>
              <p className="text-[11px] text-stone-500">Saved study packs on phone</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOfflineTamil((v) => !v)}
            className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
              offlineTamil ? 'bg-emerald-600' : 'bg-stone-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                offlineTamil ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Sunday Family Activities */}
        <div>
          <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1">
            Sunday Printable Activities
          </h3>
          <div className="space-y-2">
            {SUNDAY_ACTIVITIES.map((act) => (
              <div
                key={act.id}
                className="bg-white rounded-2xl p-3.5 border border-stone-200/80 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-stone-800 truncate">{act.title}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {act.type} • {act.size}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDownloadedIds((prev) => ({ ...prev, [act.id]: true }))
                  }
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer transition-colors ${
                    downloadedIds[act.id]
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                  }`}
                >
                  {downloadedIds[act.id] ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Saved
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" /> PDF
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  if (activeTab === 'ask') {
    return (
      <>
        {/* Real Human Scholar Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" /> Real Human Scholar Only
          </div>
          <h3 className="text-base font-bold mt-1.5">Ask Our Hazrat</h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Your question goes directly to Masjid-e-Noor&apos;s appointed Alim. No automated or AI religious rulings are ever issued here.
          </p>
        </div>

        {/* Ask Form */}
        <div className="bg-white rounded-3xl p-4 border border-stone-200/80">
          <textarea
            rows={3}
            value={questionText}
            onChange={(e) => {
              setQuestionText(e.target.value);
              setSubmittedQ(false);
            }}
            placeholder="Write your religious or family question in Tamil or English..."
            className="w-full rounded-2xl bg-stone-50 border border-stone-200 p-3 text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-amber-500 resize-none"
          />
          <div className="flex items-center justify-between mt-2.5">
            <button
              type="button"
              onClick={() => setIsRecordingQ((r) => !r)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                isRecordingQ
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <Mic className={`w-4 h-4 ${isRecordingQ ? 'text-white' : 'text-amber-700'}`} />
              {isRecordingQ ? 'Recording...' : 'Voice Question'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (questionText.trim()) {
                  setSubmittedQ(true);
                  setQuestionText('');
                }
              }}
              className="px-4 py-2 rounded-xl bg-[#854D0E] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Send to Alim
            </button>
          </div>
          {submittedQ && (
            <p className="text-[11px] font-semibold text-emerald-700 mt-2">
              Sent privately to Mufti Abdul Rahman. You will be notified when answered.
            </p>
          )}
        </div>

        {/* Answered Questions */}
        <div>
          <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1">
            Scholar Replies
          </h3>
          <div className="space-y-2.5">
            {ALIM_QA_LIST.map((qa) => (
              <div key={qa.id} className="bg-white rounded-2xl p-3.5 border border-stone-200/80">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {qa.status}
                  </span>
                  <span className="text-[10px] text-stone-400">{qa.time}</span>
                </div>
                <p className="text-xs font-bold text-stone-800">{qa.question}</p>
                <div className="mt-2.5 pt-2.5 border-t border-stone-100">
                  <p className="text-[11px] font-bold text-[#854D0E]">{qa.scholar}</p>
                  <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">{qa.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Clear Micro-Needs Support */}
      <div>
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1 flex items-center gap-1.5">
          <HeartHandshake className="w-3.5 h-3.5" /> Clear Micro-Needs Support
        </h3>
        <div className="space-y-3">
          {MICRO_NEEDS.map((need) => {
            const pct = Math.round((need.raised / need.goal) * 100);
            const isSupported = contributedId === need.id;
            return (
              <div key={need.id} className="bg-white rounded-3xl p-4 border border-stone-200/80">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {need.verifiedBy}
                </span>
                <h4 className="text-sm font-bold text-stone-800 mt-2">{need.title}</h4>
                <div className="mt-2.5 w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-stone-600 mt-1.5">
                  <span className="font-bold text-stone-800">₹{need.raised.toLocaleString()} raised</span>
                  <span>Goal ₹{need.goal.toLocaleString()} • {need.supporters} families</span>
                </div>
                <button
                  type="button"
                  onClick={() => setContributedId(need.id)}
                  className={`mt-3 w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    isSupported
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-[#854D0E] text-white'
                  }`}
                >
                  {isSupported ? 'Official Receipt Recorded' : 'Contribute with Clear Record'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Local Mosque Bridge */}
      <div>
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1 flex items-center gap-1.5">
          <Bell className="w-3.5 h-3.5" /> Local Mosque Bridge
        </h3>
        <div className="space-y-2">
          {MOSQUE_ANNOUNCEMENTS.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-3.5 border border-stone-200/80">
              <p className="text-xs font-bold text-stone-800">{item.title}</p>
              <p className="text-[11px] text-amber-700 font-semibold mt-0.5">{item.time}</p>
              <p className="text-[11px] text-stone-500 mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
