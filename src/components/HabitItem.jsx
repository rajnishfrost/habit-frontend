import { useState } from 'react';

// Get the most recent note on or before the given date (notes carry forward)
const getNotesForDate = (notes, dateKey) => {
  if (!notes) return '';
  if (notes[dateKey]) return notes[dateKey];
  const pastDates = Object.keys(notes).filter(d => d <= dateKey).sort();
  return pastDates.length > 0 ? notes[pastDates[pastDates.length - 1]] : '';
};

function HabitItem({ habit, isCompleted, onToggle, onDelete, onEdit, dragHandleProps, isDragging, isPastDate, dateKey }) {
  const [showDetails, setShowDetails] = useState(false);

  const hasTimeRange = habit.timeRange?.start || habit.timeRange?.end;
  // Get notes for this date (carries forward from most recent note date)
  const currentNotes = getNotesForDate(habit.notes, dateKey);
  const hasNotes = currentNotes && currentNotes.trim().length > 0;
  const hasDetails = hasTimeRange || hasNotes;

  return (
    <div className={`habit-item-wrapper ${isDragging ? 'dragging' : ''}`}>
      <div className={`habit-item ${isCompleted ? 'completed' : ''}`}>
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
              {showDetails ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
              )}
            </button>
          )}
          <button
            className="edit-btn"
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            title="Edit habit"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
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
      {showDetails && (
        <div className="habit-details">
          <hr className="habit-divider" />
          {hasTimeRange && (
            <div className="habit-detail-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>Time: {habit.timeRange.start} - {habit.timeRange.end}</span>
            </div>
          )}
          {hasNotes && (
            <div className="habit-detail-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
                <span>Notes:</span>
              </div>
              <span style={{ whiteSpace: 'pre-line', paddingLeft: '22px' }}>{currentNotes}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default HabitItem;
