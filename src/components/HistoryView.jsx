import { useState, useEffect } from 'react';
import './HistoryView.css';

function HistoryView({ habits, onClose }) {
  const [selectedHabit, setSelectedHabit] = useState(null);
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    if (selectedHabit) {
      generateHistory(selectedHabit);
    }
  }, [selectedHabit]);

  const generateHistory = (habit) => {
    const history = [];
    const completions = habit.completions || {};
    const dates = Object.keys(completions).sort((a, b) => new Date(b) - new Date(a));

    dates.forEach(dateKey => {
      if (completions[dateKey]) {
        history.push({
          date: new Date(dateKey),
          dateKey,
          completed: true
        });
      }
    });

    setHistoryData(history);
  };

  const formatDate = (date) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const calculateStreak = (habit) => {
    if (!habit.completions) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let streak = 0;
    let currentDate = new Date(today);

    while (true) {
      const dateKey = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`;
      if (habit.completions[dateKey]) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  const getTotalCompletions = (habit) => {
    if (!habit.completions) return 0;
    return Object.values(habit.completions).filter(v => v).length;
  };

  const getCompletionRate = (habit) => {
    if (!habit.completions) return 0;
    const total = Object.keys(habit.completions).length;
    const completed = Object.values(habit.completions).filter(v => v).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="history-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }}>
              <line x1="18" y1="20" x2="18" y2="10"></line>
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <line x1="6" y1="20" x2="6" y2="14"></line>
            </svg>
            Habit History
          </h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {!selectedHabit ? (
          <div className="history-list">
            <p className="history-subtitle">Select a habit to view its history</p>
            {habits.map(habit => (
              <div
                key={habit.id}
                className="history-habit-card"
                onClick={() => setSelectedHabit(habit)}
              >
                <div className="history-habit-header">
                  <span className="habit-emoji">{habit.emoji}</span>
                  <span className="habit-name">{habit.name}</span>
                </div>
                <div className="history-stats">
                  <div className="stat-item">
                    <span className="stat-label">Streak</span>
                    <span className="stat-value">{calculateStreak(habit)} days</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Total</span>
                    <span className="stat-value">{getTotalCompletions(habit)}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Rate</span>
                    <span className="stat-value">{getCompletionRate(habit)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="history-detail">
            <button
              className="back-btn"
              onClick={() => {
                setSelectedHabit(null);
                setHistoryData([]);
              }}
            >
              ← Back to all habits
            </button>

            <div className="selected-habit-header">
              <span className="habit-emoji-large">{selectedHabit.emoji}</span>
              <div>
                <h3>{selectedHabit.name}</h3>
                {selectedHabit.timeRange?.start && (
                  <p className="habit-time">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}>
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    {selectedHabit.timeRange.start} - {selectedHabit.timeRange.end}
                  </p>
                )}
                {selectedHabit.notes && (
                  <p className="habit-notes">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                    </svg>
                    {selectedHabit.notes}
                  </p>
                )}
              </div>
            </div>

            <div className="history-summary">
              <div className="summary-card">
                <div className="summary-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                  </svg>
                </div>
                <div className="summary-content">
                  <span className="summary-value">{calculateStreak(selectedHabit)}</span>
                  <span className="summary-label">Day Streak</span>
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">✅</div>
                <div className="summary-content">
                  <span className="summary-value">{getTotalCompletions(selectedHabit)}</span>
                  <span className="summary-label">Completions</span>
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">📈</div>
                <div className="summary-content">
                  <span className="summary-value">{getCompletionRate(selectedHabit)}%</span>
                  <span className="summary-label">Success Rate</span>
                </div>
              </div>
            </div>

            <div className="history-timeline">
              <h4>Completion Timeline</h4>
              {historyData.length === 0 ? (
                <p className="no-history">No completions yet. Start your streak today!</p>
              ) : (
                <div className="timeline-list">
                  {historyData.map((entry, index) => (
                    <div key={entry.dateKey} className="timeline-item">
                      <div className="timeline-marker">✓</div>
                      <div className="timeline-content">
                        <span className="timeline-date">{formatDate(entry.date)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default HistoryView;
