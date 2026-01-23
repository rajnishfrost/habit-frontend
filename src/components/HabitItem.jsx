import { useState } from 'react';

function HabitItem({ habit, isCompleted, onToggle, onDelete, dragHandleProps, isDragging, isPastDate }) {
  const [showDetails, setShowDetails] = useState(false);

  const hasTimeRange = habit.timeRange?.start || habit.timeRange?.end;
  const hasNotes = habit.notes && habit.notes.trim().length > 0;
  const hasDetails = hasTimeRange || hasNotes;

  return (
    <div className={`habit-item ${isCompleted ? 'completed' : ''} ${isDragging ? 'dragging' : ''}`}>
      <button
        className={`drag-handle ${isPastDate ? 'disabled' : ''}`}
        {...dragHandleProps}
        title={isPastDate ? "Cannot reorder past dates" : "Drag to reorder"}
        disabled={isPastDate}
      >
        <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
          <circle cx="7" cy="5" r="1.5"/>
          <circle cx="13" cy="5" r="1.5"/>
          <circle cx="7" cy="10" r="1.5"/>
          <circle cx="13" cy="10" r="1.5"/>
          <circle cx="7" cy="15" r="1.5"/>
          <circle cx="13" cy="15" r="1.5"/>
        </svg>
      </button>
      <div className="habit-main" onClick={onToggle}>
        <div className="habit-checkbox">
          {isCompleted && <span className="checkmark">✓</span>}
        </div>
        <span className="habit-emoji">{habit.emoji}</span>
        <div className="habit-info">
          <span className="habit-name">{habit.name}</span>
          {hasTimeRange && (
            <span className="habit-time">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}>
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              {habit.timeRange.start} - {habit.timeRange.end}
            </span>
          )}
          {hasNotes && showDetails && (
            <span className="habit-notes">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
              {habit.notes}
            </span>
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
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default HabitItem;
