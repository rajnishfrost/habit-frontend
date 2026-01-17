function Header({ totalHabits, progress }) {
  return (
    <header className="header">
      <h1>My Habits</h1>
      <div className="stats">
        <div className="stat-box">
          <span className="stat-label">Total Habits</span>
          <span className="stat-value">{totalHabits}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Today's Progress</span>
          <span className="stat-value">{progress}%</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
