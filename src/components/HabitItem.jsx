import { useState } from 'react';

function HabitItem({ habit, isCompleted, onToggle, onDelete }) {
  const [showDetails, setShowDetails] = useState(false);

  const hasTimeRange = habit.timeRange?.start || habit.timeRange?.end;
  const hasNotes = habit.notes && habit.notes.trim().length > 0;
  const hasDetails = hasTimeRange || hasNotes;

  return (
    <div className={`habit-item ${isCompleted ? 'completed' : ''}`}>
      <div className="habit-main" onClick={onToggle}>
        <div className="habit-checkbox">
          {isCompleted && <span className="checkmark">✓</span>}
        </div>
        <span className="habit-emoji">{habit.emoji}</span>
        <div className="habit-info">
          <span className="habit-name">{habit.name}</span>
          {hasTimeRange && (
            <span className="habit-time">
              ⏰ {habit.timeRange.start} - {habit.timeRange.end}
            </span>
          )}
          {hasNotes && showDetails && (
            <span className="habit-notes">📝 {habit.notes}</span>
          )}
        </div>
      </div>
      <div className="habit-actions">
        {hasDetails && (
          <button
            className="info-btn"
            onClick={(e) => {
              e.stopPropagation();
              setShowDetails(!showDetails);
            }}
            title={showDetails ? "Hide details" : "Show details"}
          >
            {showDetails ? '▲' : 'ℹ️'}
          </button>
        )}
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          title="Delete habit"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default HabitItem;
