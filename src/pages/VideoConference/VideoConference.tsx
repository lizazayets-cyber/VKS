import { useState, useEffect, useCallback } from 'react';
import s from './VideoConference.module.scss';

// ── Notification Sound ──
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext();
  return audioCtx;
}

async function playNotificationSound() {
  try {
    const ctx = getAudioContext();
    // Resume if suspended (browser autoplay policy)
    if (ctx.state === 'suspended') await ctx.resume();

    const now = ctx.currentTime;

    // First tone: C5
    const o1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    o1.type = 'sine';
    o1.frequency.value = 523.25;
    g1.gain.setValueAtTime(0.35, now);
    g1.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    o1.connect(g1).connect(ctx.destination);
    o1.start(now);
    o1.stop(now + 0.25);

    // Second tone: E5 (slightly delayed)
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    o2.type = 'sine';
    o2.frequency.value = 659.25;
    g2.gain.setValueAtTime(0.35, now + 0.15);
    g2.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
    o2.connect(g2).connect(ctx.destination);
    o2.start(now + 0.15);
    o2.stop(now + 0.5);
  } catch {
    // Silently fail if audio is blocked
  }
}

// ── Figma image assets ──
const images = {
  victorPetrov: 'https://www.figma.com/api/mcp/asset/ea216eeb-add7-480d-b23a-ec9c80a04bdc',
  andreyRezantsev: 'https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3',
  egorIvanovAvatar: 'https://www.figma.com/api/mcp/asset/0cbf5732-c480-4068-adf5-7bc6265ed7b5',
  ivanPetrov: 'https://www.figma.com/api/mcp/asset/d924c602-8a75-4703-afc0-e90b3aacc6a1',
  anastasiaSmirnovа: 'https://www.figma.com/api/mcp/asset/6ad23f20-73aa-4af1-8068-ee4d899a843a',
  viktoriaRezina: 'https://www.figma.com/api/mcp/asset/3bf54c9d-ac4c-48d8-9a4e-62334ad89864',
  elenaDemyankova: 'https://www.figma.com/api/mcp/asset/559b5bd4-362a-4fe8-96d6-0f6f479c7b5b',
};

// ── SVG Icons ──
function IconMicOff() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 5 0v-4A2.5 2.5 0 0 0 8 1Z" fill="currentColor" opacity="0.5" />
      <path d="M3.5 7a.5.5 0 0 1 .5.5A4 4 0 0 0 12 7.5a.5.5 0 0 1 1 0 5 5 0 0 1-4.5 4.975V14a.5.5 0 0 1-1 0v-1.525A5 5 0 0 1 3 7.5a.5.5 0 0 1 .5-.5Z" fill="currentColor" opacity="0.5" />
      <line x1="2.5" y1="2.5" x2="13.5" y2="13.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconModerator() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1l2 2.5H14l-1.5 3L14 9.5H10L8 12 6 9.5H2L3.5 6.5 2 3.5h4L8 1Z" fill="#f0c040" stroke="#f0c040" strokeWidth="0.5" strokeLinejoin="round" />
    </svg>
  );
}

function IconMic() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="currentColor" />
      <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="currentColor" />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="5" width="15" height="14" rx="2" fill="currentColor" />
      <path d="M17 9.5l5-3v11l-5-3v-5Z" fill="currentColor" />
    </svg>
  );
}

function IconEmoji() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="10.5" r="1.25" fill="currentColor" />
      <circle cx="15" cy="10.5" r="1.25" fill="currentColor" />
      <path d="M8.5 14.5a4 4 0 0 0 7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconScreenShare() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 10v7M9 12l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 21h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconRaiseHand() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 11V3.5a1.5 1.5 0 0 1 3 0V11M14 11V5.5a1.5 1.5 0 0 1 3 0v6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17 11.5V10a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7v-2.5a1.5 1.5 0 0 1 3 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconRecord() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5" fill="currentColor" />
    </svg>
  );
}

function IconEndCall() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6.62 10.79a14.6 14.6 0 0 1 10.76 0l1.06-1.07a1.5 1.5 0 0 1 2.12 0l.71.7a1.5 1.5 0 0 1 0 2.13l-1.77 1.77a1.5 1.5 0 0 1-2.12 0l-.71-.71c-.45-.45-.56-1.12-.34-1.7a12.6 12.6 0 0 0-7.42 0c.22.58.11 1.25-.34 1.7l-.7.71a1.5 1.5 0 0 1-2.13 0l-1.77-1.77a1.5 1.5 0 0 1 0-2.12l.71-.71a1.5 1.5 0 0 1 2.12 0l1.06 1.07Z" fill="white" />
    </svg>
  );
}

function IconChevronDown() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChevronUp() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
      <path d="M1 5l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconAiNotes() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M9 2l1.5 3L9 8l1.5-1.5L12 8l-1.5-3L12 2l-1.5 1.5L9 2Z" fill="currentColor" />
      <path d="M13 7h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12h8M8 15.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconGridView() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconChat() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M21 12a9 9 0 0 1-9 9h-1.5L6 22.5 7.5 19A9 9 0 1 1 21 12Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 10.5h8M8 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconParticipants() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 19.5c0-3.04 2.46-5.5 5.5-5.5h3c3.04 0 5.5 2.46 5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="17.5" cy="8.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M18 14c2.21 0 4 1.79 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconDots() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="3.5" r="1.5" fill="currentColor" />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" />
      <circle cx="8" cy="12.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconSettings() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconBackground() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 16l5-5 4 4 3-3 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8.5" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconInfo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 16v-4M12 8h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconCopy() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

// ── Types ──
interface Participant {
  id: string;
  name: string;
  isYou?: boolean;
  isModerator?: boolean;
  isMicOff?: boolean;
  isActiveSpeaker?: boolean;
  videoSrc?: string;
  avatarInitials?: string;
  avatarColor?: 'blue' | 'orange' | 'green' | 'purple' | 'red' | 'teal';
  avatarPhotoSrc?: string;
}

interface WaitingPerson {
  id: string;
  name: string;
  role?: string;
}

// ── Data ──
const initialParticipants: Participant[] = [
  { id: '1', name: 'Виктор Петров', isYou: true, isModerator: true, isMicOff: true, videoSrc: images.victorPetrov },
  { id: '2', name: 'Андрей Резанцев', isActiveSpeaker: true, videoSrc: images.andreyRezantsev },
  { id: '3', name: 'Петр Ниничук', avatarInitials: 'ПН', avatarColor: 'blue' },
  { id: '4', name: 'Мария Попкова', isMicOff: true, avatarInitials: 'МП', avatarColor: 'orange' },
  { id: '5', name: 'Егор Иванов', isMicOff: true, avatarPhotoSrc: images.egorIvanovAvatar },
  { id: '6', name: 'Иван Петров', videoSrc: images.ivanPetrov },
  { id: '7', name: 'Анастасия Смирнова', videoSrc: images.anastasiaSmirnovа },
  { id: '8', name: 'Виктория Резина', isMicOff: true, videoSrc: images.viktoriaRezina },
  { id: '9', name: 'Елена Демянкова', videoSrc: images.elenaDemyankova },
];

const extraParticipants: Participant[] = [
  { id: '10', name: 'Андрей Захаров', avatarInitials: 'АЗ', avatarColor: 'green' },
  { id: '11', name: 'Алексей Соколов', isMicOff: true, avatarInitials: 'АС', avatarColor: 'purple' },
  { id: '12', name: 'Дмитрий Орлов', isMicOff: true, avatarInitials: 'ДО', avatarColor: 'teal' },
  { id: '13', name: 'Анна Морозова', avatarInitials: 'АМ', avatarColor: 'red' },
  { id: '14', name: 'Елена Волкова', avatarInitials: 'ЕВ', avatarColor: 'blue' },
  { id: '15', name: 'Сергей Никитин', isMicOff: true, avatarInitials: 'СН', avatarColor: 'orange' },
  { id: '16', name: 'Виктория Федорова', avatarInitials: 'ВФ', avatarColor: 'green' },
  { id: '17', name: 'Наталья Громова', isMicOff: true, avatarInitials: 'НГ', avatarColor: 'purple' },
  { id: '18', name: 'Михаил Ковалёв', avatarInitials: 'МК', avatarColor: 'teal' },
  { id: '19', name: 'Екатерина Сидорова', avatarInitials: 'ЕС', avatarColor: 'red' },
];

const initialWaiting: WaitingPerson[] = [
  { id: 'w1', name: 'Иван Петров', role: 'Гость' },
  { id: 'w2', name: 'Кузнецова Анастасия' },
  { id: 'w3', name: 'Соколов Дмитрий' },
  { id: 'w4', name: 'Волкова Елена' },
  { id: 'w5', name: 'Лебедев Сергей' },
  { id: 'w6', name: 'Васильева Наталья' },
  { id: 'w7', name: 'Петрова Мария' },
];

// ── Helpers ──
function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function getColCount(total: number): number {
  if (total <= 4) return 2;
  if (total <= 9) return 3;
  return 5;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
}

// ── Component ──
export default function VideoConference() {
  const [activeParticipants, setActiveParticipants] = useState<Participant[]>(initialParticipants);
  const [waitingList, setWaitingList] = useState<WaitingPerson[]>(initialWaiting);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationKey, setNotificationKey] = useState(0);
  const [showSidebar, setShowSidebar] = useState(false);
  const [waitingExpanded, setWaitingExpanded] = useState(true);
  const [showDotsMenu, setShowDotsMenu] = useState(false);
  const [showCallSettings, setShowCallSettings] = useState(false);
  const [accessMode, setAccessMode] = useState<'all' | 'guests_permission' | 'all_permission'>('all_permission');
  const [moderatorsCanApprove, setModeratorsCanApprove] = useState(true);
  const [soundSignalEnabled, setSoundSignalEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Show notification after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
      playNotificationSound();
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = useCallback(() => {
    setActiveParticipants((prev) => [...prev, ...extraParticipants]);
    setShowNotification(false);
    setWaitingList([]);
  }, []);

  const handleView = useCallback(() => {
    setShowSidebar(true);
    setShowNotification(false);
  }, []);

  const handleAcceptOne = useCallback((id: string) => {
    setWaitingList((prev) => {
      const person = prev.find((p) => p.id === id);
      if (person) {
        const colors: Participant['avatarColor'][] = ['blue', 'orange', 'green', 'purple', 'red', 'teal'];
        const newParticipant: Participant = {
          id: `accepted-${id}`,
          name: person.name,
          avatarInitials: getInitials(person.name),
          avatarColor: colors[Math.floor(Math.random() * colors.length)],
          isMicOff: true,
        };
        setActiveParticipants((p) => [...p, newParticipant]);
      }
      const next = prev.filter((p) => p.id !== id);
      if (next.length === 0) setShowNotification(false);
      return next;
    });
  }, []);

  const handleRejectOne = useCallback((id: string) => {
    setWaitingList((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (next.length === 0) setShowNotification(false);
      return next;
    });
  }, []);

  const handleAcceptAll = useCallback(() => {
    const colors: Participant['avatarColor'][] = ['blue', 'orange', 'green', 'purple', 'red', 'teal'];
    const newParticipants: Participant[] = waitingList.map((person) => ({
      id: `accepted-${person.id}`,
      name: person.name,
      avatarInitials: getInitials(person.name),
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
      isMicOff: true,
    }));
    setActiveParticipants((prev) => [...prev, ...newParticipants]);
    setWaitingList([]);
    setShowNotification(false);
  }, [waitingList]);

  // Re-trigger notification with sound
  const triggerNotification = useCallback(() => {
    setNotificationKey((k) => k + 1);
    setShowNotification(true);
    playNotificationSound();
  }, []);

  // Simulate periodic join requests
  useEffect(() => {
    if (waitingList.length > 0 && !showNotification && !showSidebar) {
      const timer = setTimeout(triggerNotification, 5000);
      return () => clearTimeout(timer);
    }
  }, [waitingList.length, showNotification, showSidebar, triggerNotification]);

  const cols = getColCount(activeParticipants.length);
  const rows = chunkArray(activeParticipants, cols);
  const totalMembers = activeParticipants.length;

  return (
    <div className={s.page}>
      {/* Main video area */}
      <div className={s.mainArea}>
        {/* Notification Banner */}
        {showNotification && waitingList.length > 0 && (
          <div className={s.notification} key={notificationKey}>
            <span className={s.notificationText}>
              {waitingList[0].name} ожидает подключения
            </span>
            <button className={s.notificationAccept} onClick={handleAccept}>
              Принять
            </button>
            <button className={s.notificationView} onClick={handleView}>
              Посмотреть
            </button>
            <button className={s.notificationClose} onClick={() => setShowNotification(false)}>
              &times;
            </button>
          </div>
        )}

        {/* Video Grid */}
        <div className={s.videoGrid}>
          {rows.map((row, rowIdx) => (
            <div key={rowIdx} className={s.videoRow}>
              {row.map((p) => (
                <div
                  key={p.id}
                  className={`${s.videoTile} ${p.videoSrc ? s.hasVideo : ''} ${p.isActiveSpeaker ? s.activeSpeaker : ''}`}
                >
                  {p.videoSrc && (
                    <img className={s.videoImage} src={p.videoSrc} alt={p.name} />
                  )}

                  {!p.videoSrc && (
                    <div className={s.avatarContainer}>
                      {p.avatarPhotoSrc ? (
                        <img className={s.avatarPhoto} src={p.avatarPhotoSrc} alt={p.name} />
                      ) : (
                        <div className={`${s.avatar} ${p.avatarColor ? s[p.avatarColor] : ''}`}>
                          {p.avatarInitials}
                        </div>
                      )}
                    </div>
                  )}

                  <div className={s.participantName}>
                    {p.isModerator && <span className={s.nameIcon}><IconModerator /></span>}
                    {p.isMicOff && <span className={s.nameIcon}><IconMicOff /></span>}
                    <span className={s.nameText}>
                      {p.name}{p.isYou ? '  (Вы)' : ''}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className={s.bottomBar}>
          <span className={s.logo}>Frisbee Meet</span>

          <div className={s.centerControls}>
            <button className={s.controlBtn}>
              <IconMic />
              <span className={s.separator} />
              <span className={s.chevron}><IconChevronDown /></span>
            </button>
            <button className={s.controlBtn}>
              <IconCamera />
              <span className={s.separator} />
              <span className={s.chevron}><IconChevronDown /></span>
            </button>
            <button className={s.controlBtnIcon}><IconEmoji /></button>
            <button className={s.controlBtnIcon}><IconScreenShare /></button>
            <button className={s.controlBtnIcon}><IconRaiseHand /></button>
            <button className={s.controlBtnIcon}><IconRecord /></button>
            <div className={s.dotsWrapper}>
              <button className={s.dotsBtn} onClick={() => setShowDotsMenu(!showDotsMenu)}>
                <IconDots />
              </button>
              {showDotsMenu && (
                <div className={s.dotsMenu}>
                  <button className={s.dotsMenuItem} onClick={() => { setShowCallSettings(true); setShowSidebar(false); setShowDotsMenu(false); }}>
                    <IconSettings />
                    <span>Настройки звонка</span>
                  </button>
                  <button className={s.dotsMenuItem}>
                    <IconBackground />
                    <span>Выбор фона</span>
                  </button>
                  <button className={s.dotsMenuItem}>
                    <IconInfo />
                    <span>Информация о звонке</span>
                  </button>
                </div>
              )}
            </div>
            <button className={s.controlBtnEnd}><IconEndCall /></button>
          </div>

          <div className={s.rightControls}>
            <button className={s.rightBtn}><IconAiNotes /></button>
            <button className={s.rightBtn}><IconGridView /></button>
            <button className={s.rightBtn}>
              <IconChat />
              <span className={s.badge} />
            </button>
            <button className={s.rightBtnWithText} onClick={() => { setShowSidebar(!showSidebar); setShowCallSettings(false); }}>
              <IconParticipants />
              <span className={s.badgeText}>{totalMembers}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dots menu overlay */}
      {showDotsMenu && (
        <div className={s.menuOverlay} onClick={() => setShowDotsMenu(false)} />
      )}

      {/* Call Settings Sidebar */}
      {showCallSettings && (
        <div className={s.sidebar}>
          <div className={s.sidebarHeader}>
            <span className={s.sidebarTitle}>Настройки звонка</span>
            <button className={s.sidebarClose} onClick={() => setShowCallSettings(false)}>
              &times;
            </button>
          </div>

          <div className={s.sidebarContent}>
            {/* Section 1: Access mode */}
            <div className={s.csSection}>
              <div className={s.csSectionLabel}>Подключение к звонку доступно:</div>
              <div className={s.radioGroup}>
                <label className={s.radioOption} onClick={() => setAccessMode('all')}>
                  <span className={`${s.radioCircle} ${accessMode === 'all' ? s.radioActive : ''}`}>
                    {accessMode === 'all' && <span className={s.radioDot} />}
                  </span>
                  <span className={s.radioText}>Всем</span>
                </label>
                <label className={s.radioOption} onClick={() => setAccessMode('guests_permission')}>
                  <span className={`${s.radioCircle} ${accessMode === 'guests_permission' ? s.radioActive : ''}`}>
                    {accessMode === 'guests_permission' && <span className={s.radioDot} />}
                  </span>
                  <span className={s.radioText}>Гостям с разрешения</span>
                </label>
                <label className={s.radioOption} onClick={() => setAccessMode('all_permission')}>
                  <span className={`${s.radioCircle} ${accessMode === 'all_permission' ? s.radioActive : ''}`}>
                    {accessMode === 'all_permission' && <span className={s.radioDot} />}
                  </span>
                  <span className={s.radioText}>Всем с разрешения</span>
                </label>
              </div>
            </div>

            <div className={s.csDivider} />

            {/* Section 2: Who approves */}
            <div className={`${s.csSection} ${accessMode === 'all' ? s.csDisabled : ''}`}>
              <div className={s.csSectionLabel}>Подключение разрешают:</div>
              <div className={s.csToggleRow}>
                <span className={s.csToggleText}>Модераторы и пользователи приложения</span>
                <button
                  className={`${s.toggle} ${moderatorsCanApprove && accessMode !== 'all' ? s.toggleOn : ''} ${accessMode === 'all' ? s.toggleDisabled : ''}`}
                  onClick={() => accessMode !== 'all' && setModeratorsCanApprove(!moderatorsCanApprove)}
                  disabled={accessMode === 'all'}
                >
                  <span className={s.toggleThumb} />
                </button>
              </div>
              <span className={s.csHint}>При отключении функции — только модераторы</span>
            </div>

            <div className={s.csDivider} />

            {/* Section 3: Sound & notifications */}
            <div className={s.csSection}>
              <div className={s.csSectionLabel}>Звук и уведомление о запросах на подключение</div>

              <div className={`${s.csToggleBlock} ${accessMode === 'all' ? s.csDisabled : ''}`}>
                <div className={s.csToggleRow}>
                  <span className={s.csToggleText}>Звуковой сигнал</span>
                  <button
                    className={`${s.toggle} ${soundSignalEnabled && accessMode !== 'all' ? s.toggleOn : ''} ${accessMode === 'all' ? s.toggleDisabled : ''}`}
                    onClick={() => accessMode !== 'all' && setSoundSignalEnabled(!soundSignalEnabled)}
                    disabled={accessMode === 'all'}
                  >
                    <span className={s.toggleThumb} />
                  </button>
                </div>
                <span className={s.csHint}>Звуковой сигнал о пользователях, ожидающих разрешения на подключение</span>
              </div>

              <div className={`${s.csToggleBlock} ${accessMode === 'all' ? s.csDisabled : ''}`}>
                <div className={s.csToggleRow}>
                  <span className={s.csToggleText}>Уведомления</span>
                  <button
                    className={`${s.toggle} ${notificationsEnabled && accessMode !== 'all' ? s.toggleOn : ''} ${accessMode === 'all' ? s.toggleDisabled : ''}`}
                    onClick={() => accessMode !== 'all' && setNotificationsEnabled(!notificationsEnabled)}
                    disabled={accessMode === 'all'}
                  >
                    <span className={s.toggleThumb} />
                  </button>
                </div>
                <span className={s.csHint}>Уведомление о пользователях, ожидающих разрешения на подключение</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Participants Sidebar */}
      {showSidebar && (
        <div className={s.sidebar}>
          <div className={s.sidebarHeader}>
            <span className={s.sidebarTitle}>Участники</span>
            <button className={s.sidebarClose} onClick={() => setShowSidebar(false)}>
              &times;
            </button>
          </div>

          <div className={s.sidebarContent}>
            {/* Waiting Section */}
            {waitingList.length > 0 && (
              <div className={s.waitingSection}>
                <div className={s.waitingSectionHeader} onClick={() => setWaitingExpanded(!waitingExpanded)}>
                  <span className={s.waitingSectionTitle}>
                    Ожидают подключения ({waitingList.length})
                  </span>
                  <span className={`${s.waitingChevron} ${!waitingExpanded ? s.collapsed : ''}`}>
                    <IconChevronUp />
                  </span>
                </div>

                {waitingExpanded && (
                  <>
                    <button className={s.acceptAllBtn} onClick={handleAcceptAll}>
                      Разрешить подключение всем
                    </button>

                    {waitingList.map((person) => (
                      <div key={person.id} className={s.waitingRow}>
                        <div className={s.waitingName}>
                          <div className={s.waitingNameText}>{person.name}</div>
                          {person.role && <div className={s.waitingRole}>{person.role}</div>}
                        </div>
                        <button
                          className={`${s.waitingAction} ${s.acceptIcon}`}
                          onClick={() => handleAcceptOne(person.id)}
                        >
                          <IconCheck />
                        </button>
                        <button
                          className={`${s.waitingAction} ${s.rejectIcon}`}
                          onClick={() => handleRejectOne(person.id)}
                        >
                          <IconClose />
                        </button>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}

            {/* Members Section */}
            <div>
              <div className={s.membersHeader}>
                <span className={s.membersTitle}>Участники ({totalMembers})</span>
                <span className={s.waitingChevron}>
                  <IconChevronUp />
                </span>
              </div>

              {activeParticipants.map((p) => (
                <div key={p.id} className={s.memberRow}>
                  <div className={s.memberAvatar}>
                    {p.avatarInitials || getInitials(p.name)}
                  </div>
                  <span className={s.memberName}>{p.name}</span>
                  {p.isModerator && (
                    <span className={s.memberIcon}><IconModerator /></span>
                  )}
                  {p.isMicOff && (
                    <span className={s.memberIcon}><IconMicOff /></span>
                  )}
                  <span className={s.memberDots}><IconDots /></span>
                </div>
              ))}
            </div>
          </div>

          {/* Meeting Link */}
          <div className={s.meetingLink}>
            <div className={s.meetingLinkLabel}>Ссылка на встречу</div>
            <div className={s.meetingLinkRow}>
              <span className={s.meetingLinkText}>
                https://web.tdm.mos.ru/call/56...
              </span>
              <button className={s.meetingLinkCopy}><IconCopy /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
