import { useState } from 'react';

function EditHabitModal({ habit, onClose, onEdit }) {
  const [name, setName] = useState(habit.name);
  const [emoji, setEmoji] = useState(habit.emoji);
  const [timeStart, setTimeStart] = useState(habit.timeRange?.start || '');
  const [timeEnd, setTimeEnd] = useState(habit.timeRange?.end || '');
  const [notes, setNotes] = useState(habit.notes || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onEdit({
      ...habit,
      name: name.trim(),
      emoji: emoji || '✅',
      timeRange: {
        start: timeStart || null,
        end: timeEnd || null
      },
      notes: notes.trim()
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Habit</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="habitName">Habit Name</label>
            <input
              type="text"
              id="habitName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Morning Exercise"
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label htmlFor="habitEmoji">Emoji (optional)</label>
            <input
              type="text"
              id="habitEmoji"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              placeholder="⭐"
              maxLength="2"
            />
          </div>
          <div className="form-group">
            <label>Time Range (optional)</label>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input
                type="time"
                id="timeStart"
                value={timeStart}
                onChange={(e) => setTimeStart(e.target.value)}
                placeholder="Start time"
              />
              <span>to</span>
              <input
                type="time"
                id="timeEnd"
                value={timeEnd}
                onChange={(e) => setTimeEnd(e.target.value)}
                placeholder="End time"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="habitNotes">Notes (optional)</label>
            <textarea
              id="habitNotes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes about this habit..."
              maxLength="500"
              rows="3"
              style={{ resize: 'vertical' }}
            />
            <small style={{ color: '#888', fontSize: '0.85rem' }}>
              {notes.length}/500 characters
            </small>
          </div>
          <button type="submit" className="submit-btn">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default EditHabitModal;
