import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import HabitItem from './HabitItem';

function SortableHabitItem({ habit, isCompleted, onToggle, onDelete, onEdit, isPastDate, dateKey }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: habit.id, disabled: isPastDate });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <HabitItem
        habit={habit}
        isCompleted={isCompleted}
        onToggle={onToggle}
        onDelete={onDelete}
        onEdit={onEdit}
        dragHandleProps={isPastDate ? {} : { ...attributes, ...listeners }}
        isDragging={isDragging}
        isPastDate={isPastDate}
        dateKey={dateKey}
      />
    </div>
  );
}

function HabitList({ habits, selectedDate, onToggle, onDelete, onEdit, onReorder }) {
  const getDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const dateKey = getDateKey(selectedDate);

  // Check if selected date is in the past
  const isPastDate = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selected = new Date(selectedDate);
    selected.setHours(0, 0, 0, 0);
    return selected < today;
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = habits.findIndex((h) => h.id === active.id);
      const newIndex = habits.findIndex((h) => h.id === over.id);

      const newHabits = arrayMove(habits, oldIndex, newIndex);

      console.log('handleDragEnd - dateKey:', dateKey);

      // Call onReorder with the new order and date
      onReorder(newHabits, dateKey);
    }
  };

  return (
    <div className="habits-list">
      {habits.length === 0 ? (
        <div className="empty-state">
          <p>No habits yet. Add your first habit!</p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={habits.map((h) => h.id)}
            strategy={verticalListSortingStrategy}
          >
            {habits.map((habit) => (
              <SortableHabitItem
                key={habit.id}
                habit={habit}
                isCompleted={habit.completions[dateKey] || false}
                onToggle={() => onToggle(habit.id)}
                onDelete={() => onDelete(habit.id)}
                onEdit={() => onEdit(habit.id)}
                isPastDate={isPastDate()}
                dateKey={dateKey}
              />
            ))}
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}

export default HabitList;
