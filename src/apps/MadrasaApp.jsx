import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  CalendarOff,
  Mic,
  Play,
  Send,
  BookOpen,
  Award,
  Bell,
  Clock,
  Users,
  Sparkles,
  FileText,
  ChevronRight,
} from 'lucide-react';
import {
  MADRASA_CLASSES,
  MADRASA_STUDENTS,
  VOICE_DIARY_ENTRIES,
  MOSQUE_ANNOUNCEMENTS,
  ALIM_QA_LIST,
} from '../data/mockData';

export default function MadrasaApp({ activeTab, onSelectTab }) {
  const [selectedClass, setSelectedClass] = useState(MADRASA_CLASSES[0].id);
  const [attendance, setAttendance] = useState(() =>
    Object.fromEntries(MADRASA_STUDENTS.map((s) => [s.id, s.status]))
  );
  const [alertsSent, setAlertsSent] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [playingId, setPlayingId] = useState(null);
  const [hwType, setHwType] = useState('Quran Reading');
  const [hwSent, setHwSent] = useState(false);

  const presentCount = Object.values(attendance).filter((v) => v === 'present').length;
  const absentCount = Object.values(attendance).filter((v) => v === 'absent').length;

  const setStudentStatus = (id, status) => {
    setAttendance((prev) => ({ ...prev, [id]: status }));
    setAlertsSent(false);
  };

  if (activeTab === 'home') {
    return (
      <>
        {/* Greeting Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0B4F3C] to-[#116E54] text-white p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-medium text-emerald-200 uppercase tracking-wider">
                Assalamu Alaikum
              </p>
              <h2 className="text-lg font-bold mt-0.5">Ustadh Maulana Ibrahim</h2>
              <p className="text-xs text-emerald-100 mt-0.5">
                3 Batches Today • 52 Total Students
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center">
              <Users className="w-5 h-5 text-amber-300" />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-emerald-100">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              Next: Nazira Batch A (5:00 PM)
            </span>
            <button
              type="button"
              onClick={() => onSelectTab('attendance')}
              className="px-3 py-1 rounded-full bg-amber-400 text-[#0B4F3C] font-bold text-[11px] cursor-pointer"
            >
              Take Attendance
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2.5 px-1">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onSelectTab('attendance')}
              className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left hover:border-emerald-300 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2.5">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-stone-800">5-Sec Attendance</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Auto-alert parents</p>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('voice')}
              className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left hover:border-emerald-300 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2.5">
                <Mic className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-stone-800">Voice Diary</p>
              <p className="text-[11px] text-stone-500 mt-0.5">15-sec Tamil note</p>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('updates')}
              className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left hover:border-emerald-300 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-2.5">
                <BookOpen className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-stone-800">Homework</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Quran & short quiz</p>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('voice')}
              className="bg-white rounded-2xl p-3.5 border border-stone-200/80 text-left hover:border-emerald-300 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-2.5">
                <Award className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-stone-800">Report Cards</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Auto monthly card</p>
            </button>
          </div>
        </div>

        {/* Today's Class Schedule */}
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-stone-800">Today&apos;s Batches</h3>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              Active
            </span>
          </div>
          <div className="space-y-2.5">
            {MADRASA_CLASSES.map((cls) => (
              <button
                key={cls.id}
                type="button"
                onClick={() => {
                  setSelectedClass(cls.id);
                  onSelectTab('attendance');
                }}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-100 hover:border-emerald-300 transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-xs font-bold text-stone-800">{cls.name}</p>
                  <p className="text-[11px] text-stone-500">{cls.timing}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-stone-600">
                    {cls.count} students
                  </span>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Absent Catch-Up Summary */}
        <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3.5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-amber-900">1 Absent Student Catch-Up</p>
            <p className="text-[11px] text-amber-800 mt-0.5">
              Bilal Siddiq • Auto-quiz & audio ready
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('attendance')}
            className="px-3 py-1.5 rounded-xl bg-amber-600 text-white text-[11px] font-bold cursor-pointer"
          >
            Share
          </button>
        </div>
      </>
    );
  }

  if (activeTab === 'attendance') {
    return (
      <>
        {/* Batch Selector */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {MADRASA_CLASSES.map((cls) => (
            <button
              key={cls.id}
              type="button"
              onClick={() => setSelectedClass(cls.id)}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedClass === cls.id
                  ? 'bg-[#0B4F3C] text-white shadow-sm'
                  : 'bg-white text-stone-600 border border-stone-200'
              }`}
            >
              {cls.name}
            </button>
          ))}
        </div>

        {/* Summary Bar */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5 text-center">
            <p className="text-lg font-extrabold text-emerald-800">{presentCount}</p>
            <p className="text-[10px] font-semibold text-emerald-700 uppercase">Present</p>
          </div>
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-2.5 text-center">
            <p className="text-lg font-extrabold text-rose-800">{absentCount}</p>
            <p className="text-[10px] font-semibold text-rose-700 uppercase">Absent</p>
          </div>
          <div className="bg-white border border-stone-200 rounded-2xl p-2.5 text-center">
            <p className="text-lg font-extrabold text-stone-800">{MADRASA_STUDENTS.length}</p>
            <p className="text-[10px] font-semibold text-stone-500 uppercase">Total</p>
          </div>
        </div>

        {/* Student List */}
        <div className="space-y-2">
          {MADRASA_STUDENTS.map((student) => {
            const status = attendance[student.id];
            return (
              <div
                key={student.id}
                className="bg-white rounded-2xl p-3 border border-stone-200/80 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-stone-800 truncate">{student.name}</p>
                  <p className="text-[11px] text-stone-500 truncate">
                    {student.roll} • {student.lastSurah}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setStudentStatus(student.id, 'present')}
                    className={`p-2 rounded-xl transition-all cursor-pointer ${
                      status === 'present'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-stone-100 text-stone-400'
                    }`}
                    aria-label="Present"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudentStatus(student.id, 'absent')}
                    className={`p-2 rounded-xl transition-all cursor-pointer ${
                      status === 'absent'
                        ? 'bg-rose-600 text-white shadow-sm'
                        : 'bg-stone-100 text-stone-400'
                    }`}
                    aria-label="Absent"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudentStatus(student.id, 'holiday')}
                    className={`p-2 rounded-xl transition-all cursor-pointer ${
                      status === 'holiday'
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'bg-stone-100 text-stone-400'
                    }`}
                    aria-label="Holiday"
                  >
                    <CalendarOff className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Send Parent Alerts */}
        <button
          type="button"
          onClick={() => setAlertsSent(true)}
          className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            alertsSent
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : 'bg-[#0B4F3C] text-white shadow-md active:scale-[0.99]'
          }`}
        >
          <Send className="w-4 h-4" />
          {alertsSent ? 'Parent Safety Alerts Sent!' : 'Save & Send Parent Alerts'}
        </button>
      </>
    );
  }

  if (activeTab === 'voice') {
    return (
      <>
        {/* 15-Sec Voice Diary Recorder */}
        <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-sm text-center">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
            <Sparkles className="w-3 h-3" /> Zero Typing Required
          </span>
          <h3 className="text-base font-bold text-stone-800 mt-2">Tamil Voice Diary</h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Tap to record today&apos;s lesson &amp; reminder for parents
          </p>

          <button
            type="button"
            onClick={() => setIsRecording((r) => !r)}
            className={`mt-4 w-16 h-16 rounded-full mx-auto flex items-center justify-center transition-all cursor-pointer ${
              isRecording
                ? 'bg-rose-600 text-white ring-8 ring-rose-100 animate-pulse'
                : 'bg-[#0B4F3C] text-white shadow-md hover:bg-[#093e2f]'
            }`}
          >
            <Mic className="w-7 h-7" />
          </button>
          <p className="text-xs font-semibold text-stone-600 mt-2.5">
            {isRecording ? 'Recording... 0:08 (Tap to stop)' : 'Tap to Record (15 sec)'}
          </p>
        </div>

        {/* Saved Calendar Notes */}
        <div>
          <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1">
            Recent Voice Notes
          </h3>
          <div className="space-y-2.5">
            {VOICE_DIARY_ENTRIES.map((entry) => {
              const isPlaying = playingId === entry.id;
              return (
                <div
                  key={entry.id}
                  className="bg-white rounded-2xl p-3.5 border border-stone-200/80 flex items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => setPlayingId(isPlaying ? null : entry.id)}
                    className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center cursor-pointer ${
                      isPlaying
                        ? 'bg-amber-500 text-white'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-stone-800 truncate">{entry.title}</p>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      {entry.batch} • {entry.date}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-stone-600 bg-stone-100 px-2 py-1 rounded-lg">
                    {entry.duration}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Auto Monthly Progress Card Preview */}
        <div className="bg-gradient-to-br from-amber-50 to-white rounded-3xl p-4 border border-amber-200/80">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Auto Monthly Progress Card
              </p>
              <h4 className="text-sm font-bold text-stone-800">Zayd Ahmed • December</h4>
            </div>
            <span className="w-9 h-9 rounded-xl bg-amber-500 text-white font-extrabold text-sm flex items-center justify-center">
              A+
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white rounded-xl p-2 border border-amber-100">
              <p className="text-xs font-extrabold text-stone-800">96%</p>
              <p className="text-[10px] text-stone-500">Attendance</p>
            </div>
            <div className="bg-white rounded-xl p-2 border border-amber-100">
              <p className="text-xs font-extrabold text-stone-800">18/20</p>
              <p className="text-[10px] text-stone-500">Tajweed</p>
            </div>
            <div className="bg-white rounded-xl p-2 border border-amber-100">
              <p className="text-xs font-extrabold text-stone-800">Excellent</p>
              <p className="text-[10px] text-stone-500">Adab</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Homework Manager */}
      <div className="bg-white rounded-3xl p-4 border border-stone-200/80">
        <h3 className="text-sm font-bold text-stone-800 mb-2.5 flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-700" />
          Assign Homework
        </h3>
        <div className="flex gap-1.5 mb-3">
          {['Quran Reading', 'Short Quiz', 'Written Dua'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setHwType(t);
                setHwSent(false);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer ${
                hwType === t
                  ? 'bg-[#0B4F3C] text-white'
                  : 'bg-stone-100 text-stone-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="bg-stone-50 rounded-2xl p-3 border border-stone-200/70 text-xs text-stone-700">
          {hwType === 'Quran Reading' && 'Read Surah Al-Mulk Verses 16–22 from printed Quran (5 mins).'}
          {hwType === 'Short Quiz' && '4-question audio quiz on Evening Adhkar & Wudu steps.'}
          {hwType === 'Written Dua' && 'Practice writing Dua Before Sleeping in notebook.'}
        </div>
        <button
          type="button"
          onClick={() => setHwSent(true)}
          className={`mt-3 w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
            hwSent
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : 'bg-emerald-700 text-white hover:bg-emerald-800'
          }`}
        >
          {hwSent ? 'Homework Sent to 18 Parents!' : 'Send to Nazira Batch A Parents'}
        </button>
      </div>

      {/* Mosque & Madrasa Updates */}
      <div>
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 px-1 flex items-center gap-1.5">
          <Bell className="w-3.5 h-3.5" /> Madrasa &amp; Mosque Notices
        </h3>
        <div className="space-y-2.5">
          {MOSQUE_ANNOUNCEMENTS.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-3.5 border border-stone-200/80">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  {item.audience}
                </span>
                <span className="text-[11px] text-stone-400">{item.time}</span>
              </div>
              <p className="text-xs font-bold text-stone-800 mt-1.5">{item.title}</p>
              <p className="text-[11px] text-stone-500 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scholar Q&A */}
      <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80">
        <p className="text-xs font-bold text-stone-800 mb-2">Recent Ask Your Alim Replies</p>
        <p className="text-[11px] text-stone-600">{ALIM_QA_LIST[0].question}</p>
        <p className="text-[11px] text-emerald-700 font-semibold mt-1">
          Answered by {ALIM_QA_LIST[0].scholar}
        </p>
      </div>
    </>
  );
}
