import { useState } from 'react';

function WeeklyView({ habits, onClose }) {
  const [weekOffset, setWeekOffset] = useState(0); // 0 = this week, -1 = last week, etc.

  const getWeekDays = (offset) => {
    const days = [];
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + (offset * 7)); // Start from Sunday

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const getDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDayShort = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
  };

  const formatWeekRange = () => {
    const days = getWeekDays(weekOffset);
    const start = days[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const end = days[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return `${start} - ${end}`;
  };

  const days = getWeekDays(weekOffset);

  const calculateDayProgress = (dateKey) => {
    const completed = habits.filter(habit => habit.completions[dateKey]).length;
    return habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content weekly-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Weekly Progress</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="week-selector">
          <button onClick={() => setWeekOffset(weekOffset - 1)} className="week-nav-btn">
            ◀ Previous Week
          </button>
          <span className="week-range">{formatWeekRange()}</span>
          <button
            onClick={() => setWeekOffset(weekOffset + 1)}
            className="week-nav-btn"
            disabled={weekOffset >= 0}
          >
            Next Week ▶
          </button>
        </div>
        <div className="weekly-view">
          <div className="weekly-grid">
            <div className="weekly-header">
              <div className="weekly-habit-name">Habit</div>
              {days.map((day, idx) => (
                <div key={idx} className="weekly-day">
                  {formatDayShort(day)}
                </div>
              ))}
            </div>
            {habits.map(habit => (
              <div key={habit.id} className="weekly-row">
                <div className="weekly-habit-name">
                  <span className="habit-emoji">{habit.emoji}</span>
                  <span className="habit-name-text">{habit.name}</span>
                </div>
                {days.map((day, idx) => {
                  const dateKey = getDateKey(day);
                  const isCompleted = habit.completions[dateKey];
                  return (
                    <div key={idx} className={`weekly-cell ${isCompleted ? 'completed' : ''}`}>
                      {isCompleted ? '✓' : ''}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="weekly-summary">
            <h3>Daily Progress</h3>
            <div className="progress-bars">
              {days.map((day, idx) => {
                const dateKey = getDateKey(day);
                const progress = calculateDayProgress(dateKey);
                return (
                  <div key={idx} className="day-progress">
                    <span className="day-label">{formatDayShort(day)}</span>
                    <div className="progress-bar-mini">
                      <div
                        className="progress-fill-mini"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="progress-percent">{progress}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeeklyView;
