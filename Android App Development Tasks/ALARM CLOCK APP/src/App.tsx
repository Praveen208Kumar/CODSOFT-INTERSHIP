import { useState, useEffect, useRef } from 'react';

interface Alarm {
  id: string;
  time: string;
  tone: string;
  isActive: boolean;
  isRinging: boolean;
}

const TONES = [
  { name: 'Classic Beep', url: 'https:
  { name: 'Digital', url: 'https:
  { name: 'Bugle', url: 'https:
];

export default function App() {
  const [time, setTime] = useState(new Date());
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [newTime, setNewTime] = useState('');
  const [newTone, setNewTone] = useState(TONES[0].url);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);
      checkAlarms(now);
    }, 1000);
    return () => clearInterval(timer);
  }, [alarms]);

  const checkAlarms = (now: Date) => {
    const currentStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    
    setAlarms(prev => {
      let changed = false;
      const updated = prev.map(a => {
        if (a.isActive && !a.isRinging && a.time === currentStr) {
          changed = true;
          return { ...a, isRinging: true };
        }
        return a;
      });
      return changed ? updated : prev;
    });
  };

  const ringingAlarm = alarms.find(a => a.isRinging);

  useEffect(() => {
    if (ringingAlarm) {
      if (!audioRef.current) {
        audioRef.current = new Audio(ringingAlarm.tone);
        audioRef.current.loop = true;
        audioRef.current.play().catch(() => {});
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    }
  }, [ringingAlarm]);

  const addAlarm = () => {
    if (!newTime) return;
    const alarm: Alarm = {
      id: crypto.randomUUID(),
      time: newTime,
      tone: newTone,
      isActive: true,
      isRinging: false
    };
    setAlarms([...alarms, alarm]);
    setNewTime('');
  };

  const toggleAlarm = (id: string) => {
    setAlarms(alarms.map(a => a.id === id ? { ...a, isActive: !a.isActive, isRinging: false } : a));
  };

  const deleteAlarm = (id: string) => {
    setAlarms(alarms.filter(a => a.id !== id));
  };

  const dismiss = () => {
    setAlarms(alarms.map(a => a.isRinging ? { ...a, isRinging: false, isActive: false } : a));
  };

  const snooze = () => {
    setAlarms(alarms.map(a => {
      if (a.isRinging) {
        const [h, m] = a.time.split(':').map(Number);
        const date = new Date();
        date.setHours(h, m + 5);
        const snoozeTime = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        return { ...a, time: snoozeTime, isRinging: false };
      }
      return a;
    }));
  };

  return (
    <div className="container">
      <div className="clock-section">
        <div className="time-display">
          {time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
        <div className="date-display">
          {time.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>

      <div className="alarm-form">
        <div className="form-row">
          <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)} />
          <select value={newTone} onChange={e => setNewTone(e.target.value)}>
            {TONES.map(t => <option key={t.url} value={t.url}>{t.name}</option>)}
          </select>
        </div>
        <button className="add-btn" onClick={addAlarm}>Set Alarm</button>
      </div>

      <div className="alarm-list">
        {alarms.map(alarm => (
          <div key={alarm.id} className="alarm-item">
            <div className="alarm-info">
              <span className="alarm-time">{alarm.time}</span>
              <span className="alarm-tone-name">
                {TONES.find(t => t.url === alarm.tone)?.name}
              </span>
            </div>
            <div className="alarm-controls">
              <div 
                className={`toggle ${alarm.isActive ? 'active' : ''}`}
                onClick={() => toggleAlarm(alarm.id)}
              >
                <div className="toggle-circle" />
              </div>
              <button className="delete-btn" onClick={() => deleteAlarm(alarm.id)}>×</button>
            </div>
          </div>
        ))}
      </div>

      {ringingAlarm && (
        <div className="overlay">
          <h2>Alarm Ringing!</h2>
          <div className="overlay-btns">
            <button className="overlay-btn snooze-btn" onClick={snooze}>Snooze (5m)</button>
            <button className="overlay-btn dismiss-btn" onClick={dismiss}>Dismiss</button>
          </div>
        </div>
      )}
    </div>
  );
}
