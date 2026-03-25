import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from './context/AuthContext';
import { habitAPI } from './services/api';
import './App.css';
import HabitList from './components/HabitList';
import Header from './components/Header';
import DateSelector from './components/DateSelector';
import AddHabitModal from './components/AddHabitModal';
import EditHabitModal from './components/EditHabitModal';
import WeeklyView from './components/WeeklyView';
import Charts from './components/Charts';
import Notes from './components/Notes';
import ConfirmModal from './components/ConfirmModal';
import ProfileMenu from './components/ProfileMenu';
import ProfileModal from './components/ProfileModal';
import ThemeSelector from './components/ThemeSelector';

function App() {
  const [habits, setHabits] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [showWeeklyModal, setShowWeeklyModal] = useState(false);
  const [showChartsModal, setShowChartsModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [confirmModal, setConfirmModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Load habits from backend when selected date changes
  useEffect(() => {
    loadHabits();
  }, [selectedDate]);

  const loadHabits = async () => {
    try {
      const dateKey = getDateKey(selectedDate);
      const response = await habitAPI.getAll(dateKey);
      const fetchedHabits = response.data.data.map(habit => ({
        ...habit,
        id: habit._id,
        completions: habit.completions instanceof Map ?
          Object.fromEntries(habit.completions) : habit.completions
      }));
      setHabits(fetchedHabits);
    } catch (error) {
      console.error('Error loading habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const toggleHabit = async (habitId) => {
    const dateKey = getDateKey(selectedDate);

    // Check if trying to mark future date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selected = new Date(selectedDate);
    selected.setHours(0, 0, 0, 0);

    if (selected > today) {
      setConfirmModal({
        title: 'Future Date',
        message: 'Cannot mark habits for future dates. Please select today or a past date.',
        onConfirm: () => setConfirmModal(null),
        confirmText: 'OK',
        showCancel: false
      });
      return;
    }

    // Optimistic update
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const newCompletions = { ...habit.completions };
        newCompletions[dateKey] = !newCompletions[dateKey];
        return { ...habit, completions: newCompletions };
      }
      return habit;
    }));

    try {
      await habitAPI.toggle(habitId, dateKey);
    } catch (error) {
      console.error('Error toggling habit:', error);
      setConfirmModal({
        title: 'Error',
        message: error.response?.data?.message || 'Error toggling habit. Please try again.',
        onConfirm: () => {
          setConfirmModal(null);
          loadHabits();
        },
        confirmText: 'OK',
        showCancel: false
      });
    }
  };

  const addHabit = async (habitData) => {
    try {
      // Add current selected date as startDate
      const dateKey = getDateKey(selectedDate);
      const dataWithStartDate = {
        ...habitData,
        startDate: dateKey,
        currentDate: dateKey
      };

      const response = await habitAPI.create(dataWithStartDate);
      const newHabit = {
        ...response.data.data,
        id: response.data.data._id,
        completions: {}
      };
      setHabits([...habits, newHabit]);
      setShowAddModal(false);
    } catch (error) {
      console.error('Error adding habit:', error);
    }
  };

  // Get the most recent note on or before the given date (notes carry forward)
  const getNotesForDate = (notes, dateKey) => {
    if (!notes) return '';
    if (notes[dateKey]) return notes[dateKey];
    const pastDates = Object.keys(notes).filter(d => d <= dateKey).sort();
    return pastDates.length > 0 ? notes[pastDates[pastDates.length - 1]] : '';
  };

  const handleEditHabit = (habitId) => {
    const habit = habits.find(h => h.id === habitId);
    const dateKey = getDateKey(selectedDate);
    // Pass habit with carried-forward notes for this date
    const habitWithDateNotes = {
      ...habit,
      notes: getNotesForDate(habit.notes, dateKey)
    };
    setEditingHabit(habitWithDateNotes);
    setShowEditModal(true);
  };

  const editHabit = async (habitData) => {
    try {
      const dateKey = getDateKey(selectedDate);

      // Send update request with currentDate for date-specific notes
      await habitAPI.update(habitData.id, {
        name: habitData.name,
        emoji: habitData.emoji,
        timeRange: habitData.timeRange,
        notes: habitData.notes,
        currentDate: dateKey
      });

      // Reload habits to get the updated data from server
      await loadHabits();

      setShowEditModal(false);
      setEditingHabit(null);
    } catch (error) {
      console.error('Error editing habit:', error);
      setConfirmModal({
        title: 'Error',
        message: error.response?.data?.message || 'Failed to update habit. Please try again.',
        onConfirm: () => setConfirmModal(null),
        confirmText: 'OK',
        showCancel: false
      });
    }
  };

  const handleDeleteHabit = (habitId) => {
    const habit = habits.find(h => h.id === habitId);
    const dateKey = getDateKey(selectedDate);

    setConfirmModal({
      title: 'Delete Habit',
      message: `Delete "${habit.name}"? It will be removed from today onwards but past history will be preserved.`,
      onConfirm: async () => {
        try {
          await habitAPI.delete(habitId, dateKey);
          loadHabits();
          setConfirmModal(null);
        } catch (error) {
          console.error('Error deleting habit:', error);
          setConfirmModal({
            title: 'Error',
            message: 'Failed to delete habit. Please try again.',
            onConfirm: () => setConfirmModal(null),
            confirmText: 'OK',
            showCancel: false
          });
        }
      },
      onCancel: () => setConfirmModal(null),
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });
  };

  const calculateProgress = () => {
    const dateKey = getDateKey(selectedDate);
    const completed = habits.filter(habit => habit.completions[dateKey]).length;
    return habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;
  };

  const changeDate = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  const handleReorder = async (newHabits, dateKey) => {
    // Ensure we have a valid dateKey - calculate it if not provided
    const finalDateKey = dateKey || getDateKey(selectedDate);

    console.log('handleReorder called - dateKey:', dateKey, 'finalDateKey:', finalDateKey);

    // Check if trying to reorder past date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selected = new Date(selectedDate);
    selected.setHours(0, 0, 0, 0);

    if (selected < today) {
      setConfirmModal({
        title: 'Past Date',
        message: 'Cannot reorder habits for past dates. The order is locked to preserve historical records.',
        onConfirm: () => setConfirmModal(null),
        confirmText: 'OK',
        showCancel: false
      });
      return;
    }

    // Optimistically update UI
    setHabits(newHabits);

    try {
      // Create array of { id, order } objects
      const habitOrders = newHabits.map((habit, index) => ({
        id: habit.id,
        order: index
      }));

      console.log('Reordering habits:', { habitOrders, date: finalDateKey });
      console.log('About to call API with:', habitOrders, finalDateKey);
      const response = await habitAPI.reorder(habitOrders, finalDateKey);
      console.log('Reorder successful, response:', response);
    } catch (error) {
      console.error('Error reordering habits:', error);
      // Reload habits to restore correct order if API call fails
      loadHabits();
      setConfirmModal({
        title: 'Error',
        message: error.response?.data?.message || 'Failed to save new order. Please try again.',
        onConfirm: () => setConfirmModal(null),
        confirmText: 'OK',
        showCancel: false
      });
    }
  };

  if (loading) {
    return (
      <div className="app loading-container">
        <div className="loader"></div>
        <p>Loading your habits...</p>
      </div>
    );
  }

  const handleShowInstallPrompt = () => {
    // Trigger the install prompt
    if (window.resetInstallPrompt) {
      window.resetInstallPrompt();
    } else {
      // Show manual instructions
      alert('To install this app:\n\niPhone/iPad: Tap the Share button and select "Add to Home Screen"\n\nAndroid: Tap the menu (⋮) and select "Add to Home screen" or "Install app"');
    }
  };

  return (
    <div className="app">
      <Helmet>
        <title>Habit Tracker - Build Better Habits Daily</title>
        <meta name="description" content="Track your daily habits, view weekly progress, and achieve your goals. Free habit tracking app with analytics and insights." />
        <link rel="canonical" href="https://myhabits.lackoff.com/" />
        <meta property="og:url" content="https://myhabits.lackoff.com/" />
      </Helmet>
      <div className="app-header-bar">
        <div className="user-info">
          <span className="user-greeting">Hi, {user?.name}!</span>
        </div>
        <ProfileMenu
          onShowProfile={() => setShowProfileModal(true)}
          onShowInstallPrompt={handleShowInstallPrompt}
          onShowThemes={() => setShowThemeSelector(true)}
        />
      </div>

      <Header
        totalHabits={habits.length}
        progress={calculateProgress()}
      />

      <DateSelector
        selectedDate={selectedDate}
        onPrevious={() => changeDate(-1)}
        onNext={() => changeDate(1)}
        onToday={goToToday}
        onSelectDate={setSelectedDate}
      />

      <div className="progress-container">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${calculateProgress()}%` }}
          />
        </div>
        <span className="progress-text">{calculateProgress()}%</span>
      </div>

      <HabitList
        habits={habits}
        selectedDate={selectedDate}
        onToggle={toggleHabit}
        onDelete={handleDeleteHabit}
        onEdit={handleEditHabit}
        onReorder={handleReorder}
      />

      <div className="action-buttons">
        <button
          className="action-btn add-habit-btn"
          onClick={() => setShowAddModal(true)}
        >
          + Add New Habit
        </button>

        <button
          className="action-btn weekly-btn"
          onClick={() => setShowWeeklyModal(true)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          Weekly View
        </button>

        <button
          className="action-btn charts-btn"
          onClick={() => setShowChartsModal(true)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          Analytics
        </button>

        <button
          className="action-btn notes-btn"
          onClick={() => setShowNotesModal(true)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          My Notes
        </button>
      </div>

      {showAddModal && (
        <AddHabitModal
          onClose={() => setShowAddModal(false)}
          onAdd={addHabit}
        />
      )}

      {showEditModal && editingHabit && (
        <EditHabitModal
          habit={editingHabit}
          onClose={() => {
            setShowEditModal(false);
            setEditingHabit(null);
          }}
          onEdit={editHabit}
        />
      )}

      {showWeeklyModal && (
        <WeeklyView
          habits={habits}
          onClose={() => setShowWeeklyModal(false)}
        />
      )}

      {showChartsModal && (
        <Charts
          habits={habits}
          onClose={() => setShowChartsModal(false)}
        />
      )}

      {showNotesModal && (
        <Notes
          onClose={() => setShowNotesModal(false)}
        />
      )}

      {showProfileModal && (
        <ProfileModal
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {showThemeSelector && (
        <ThemeSelector
          onClose={() => setShowThemeSelector(false)}
        />
      )}

      {confirmModal && (
        <ConfirmModal
          title={confirmModal.title}
          message={confirmModal.message}
          onConfirm={confirmModal.onConfirm}
          onCancel={confirmModal.onCancel || (() => setConfirmModal(null))}
          confirmText={confirmModal.confirmText}
          cancelText={confirmModal.cancelText}
          confirmStyle={confirmModal.confirmStyle || 'danger'}
        />
      )}
    </div>
  );
}

export default App;
