import { useState } from 'react';
import CalendarPicker from './CalendarPicker';

function DateSelector({ selectedDate, onPrevious, onNext, onToday, onSelectDate }) {
  const [showCalendar, setShowCalendar] = useState(false);

  const formatDate = (date) => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const isToday = () => {
    const today = new Date();
    return selectedDate.toDateString() === today.toDateString();
  };

  return (
    <>
      <div className="date-selector">
        <button onClick={onPrevious} className="date-btn">◀</button>
        <div
          className="current-date clickable"
          onClick={() => setShowCalendar(true)}
          title="Click to open calendar"
        >
          {formatDate(selectedDate)}
          <span className="calendar-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </span>
        </div>
        <button onClick={onNext} className="date-btn">▶</button>
      </div>

      {showCalendar && (
        <CalendarPicker
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
          onClose={() => setShowCalendar(false)}
        />
      )}
    </>
  );
}

export default DateSelector;
