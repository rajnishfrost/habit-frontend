import HabitItem from './HabitItem';

function HabitList({ habits, selectedDate, onToggle, onDelete }) {
  const getDateKey = (date) => {
    return date.toISOString().split('T')[0];
  };

  const dateKey = getDateKey(selectedDate);

  return (
    <div className="habits-list">
      {habits.length === 0 ? (
        <div className="empty-state">
          <p>No habits yet. Add your first habit!</p>
        </div>
      ) : (
        habits.map(habit => (
          <HabitItem
            key={habit.id}
            habit={habit}
            isCompleted={habit.completions[dateKey] || false}
            onToggle={() => onToggle(habit.id)}
            onDelete={() => onDelete(habit.id)}
          />
        ))
      )}
    </div>
  );
}

export default HabitList;
