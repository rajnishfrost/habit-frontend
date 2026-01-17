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
          <span className="calendar-icon">📅</span>
        </div>
        <button onClick={onNext} className="date-btn">▶</button>
        {!isToday() && (
          <button onClick={onToday} className="today-btn">Today</button>
        )}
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
