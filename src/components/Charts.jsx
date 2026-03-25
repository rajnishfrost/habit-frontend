import { useState } from 'react';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Line } from 'react-chartjs-2';
import './Charts.css';

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function Charts({ habits, onClose }) {
  const [timeRange, setTimeRange] = useState('7days');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');
  const [showCustomRange, setShowCustomRange] = useState(false);

  // Get theme colors from CSS variables
  const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
  const primaryDark = getComputedStyle(document.documentElement).getPropertyValue('--primary-dark').trim();
  const borderColor = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim();
  const cardBg = getComputedStyle(document.documentElement).getPropertyValue('--card-bg').trim();

  const getDateRange = () => {
    const days = [];
    let startDate;
    const endDate = new Date();

    if (timeRange === 'custom' && customStart && customEnd) {
      startDate = new Date(customStart);
      const customEndDate = new Date(customEnd);
      const daysDiff = Math.ceil((customEndDate - startDate) / (1000 * 60 * 60 * 24));

      for (let i = 0; i <= daysDiff; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        days.push(date);
      }
    } else {
      const daysCount = {
        '7days': 7,
        '14days': 14,
        '1month': 30,
        '3months': 90,
        '6months': 180,
        '1year': 365
      }[timeRange] || 7;

      for (let i = daysCount - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date);
      }
    }

    return days;
  };

  const getDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getRangeLabel = () => {
    const labels = {
      '7days': 'Last 7 Days',
      '14days': 'Last 2 Weeks',
      '1month': 'Last Month',
      '3months': 'Last 3 Months',
      '6months': 'Last 6 Months',
      '1year': 'Last Year',
      'custom': 'Custom Range'
    };
    return labels[timeRange] || 'Last 7 Days';
  };

  const days = getDateRange();

  // Calculate completion percentage for each day
  const dailyProgress = days.map(day => {
    const dateKey = getDateKey(day);
    const completed = habits.filter(habit => {
      const completions = habit.completions instanceof Map ?
        Object.fromEntries(habit.completions) : habit.completions;
      return completions[dateKey];
    }).length;
    return habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;
  });

  // Line Chart Data
  const lineChartData = {
    labels: days.map(formatDate),
    datasets: [
      {
        label: 'Daily Progress (%)',
        data: dailyProgress,
        borderColor: primaryColor,
        backgroundColor: `${primaryColor}1a`,
        tension: 0.4,
        fill: true,
        pointRadius: days.length > 30 ? 2 : 6,
        pointHoverRadius: days.length > 30 ? 4 : 8,
        pointBackgroundColor: primaryColor,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: '#f1f5f9',
          font: {
            size: 14,
            weight: '600'
          }
        }
      },
      title: {
        display: true,
        text: `${getRangeLabel()} - Progress Trend`,
        color: primaryColor,
        font: {
          size: 18,
          weight: 'bold'
        }
      },
      tooltip: {
        backgroundColor: cardBg,
        titleColor: '#f1f5f9',
        bodyColor: '#f1f5f9',
        borderColor: primaryColor,
        borderWidth: 1,
        padding: 12,
        displayColors: false,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: '#94a3b8',
          callback: function(value) {
            return value + '%';
          }
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.1)'
        }
      },
      x: {
        ticks: {
          color: '#94a3b8',
          maxRotation: 45,
          minRotation: 0
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.1)'
        }
      }
    }
  };

  // Pie Chart Data - Today's completion
  const today = new Date();
  const todayKey = getDateKey(today);
  const todayCompleted = habits.filter(habit => {
    const completions = habit.completions instanceof Map ?
      Object.fromEntries(habit.completions) : habit.completions;
    return completions[todayKey];
  }).length;
  const todayPending = habits.length - todayCompleted;

  const pieChartData = {
    labels: ['Completed', 'Pending'],
    datasets: [
      {
        data: [todayCompleted, todayPending],
        backgroundColor: [primaryColor, borderColor],
        borderColor: [primaryDark, cardBg],
        borderWidth: 2,
      }
    ]
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#f1f5f9',
          padding: 15,
          font: {
            size: 14,
            weight: '600'
          }
        }
      },
      title: {
        display: true,
        text: "Today's Completion",
        color: primaryColor,
        font: {
          size: 18,
          weight: 'bold'
        }
      },
      tooltip: {
        backgroundColor: cardBg,
        titleColor: '#f1f5f9',
        bodyColor: '#f1f5f9',
        borderColor: primaryColor,
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = habits.length;
            const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  const handleRangeChange = (value) => {
    setTimeRange(value);
    if (value === 'custom') {
      setShowCustomRange(true);
    } else {
      setShowCustomRange(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content charts-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Progress Analytics</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="time-range-selector">
          <label htmlFor="timeRange">Time Range:</label>
          <select
            id="timeRange"
            value={timeRange}
            onChange={(e) => handleRangeChange(e.target.value)}
            className="time-range-dropdown"
          >
            <option value="7days">Last 7 Days</option>
            <option value="14days">Last 2 Weeks</option>
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
            <option value="custom">Custom Range</option>
          </select>
        </div>

        {showCustomRange && (
          <div className="custom-range-picker">
            <div className="date-input-group">
              <label htmlFor="customStart">Start Date:</label>
              <input
                type="date"
                id="customStart"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                max={customEnd || new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="date-input-group">
              <label htmlFor="customEnd">End Date:</label>
              <input
                type="date"
                id="customEnd"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                min={customStart}
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        )}

        <div className="charts-container">
          <div className="chart-box">
            <div className="chart-wrapper" style={{ height: '300px' }}>
              <Pie data={pieChartData} options={pieChartOptions} />
            </div>
          </div>

          <div className="chart-box">
            <div className="chart-wrapper" style={{ height: '300px' }}>
              <Line data={lineChartData} options={lineChartOptions} />
            </div>
          </div>

          <div className="stats-summary">
            <div className="stat-card">
              <span className="stat-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"></line>
                  <line x1="12" y1="20" x2="12" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
              </span>
              <div>
                <div className="stat-title">Average Completion</div>
                <div className="stat-number">
                  {dailyProgress.length > 0
                    ? Math.round(dailyProgress.reduce((a, b) => a + b, 0) / dailyProgress.length)
                    : 0}%
                </div>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                </svg>
              </span>
              <div>
                <div className="stat-title">Best Day</div>
                <div className="stat-number">
                  {dailyProgress.length > 0 ? Math.max(...dailyProgress) : 0}%
                </div>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M16 8l-8 8"></path>
                  <path d="M8 8h8v8"></path>
                </svg>
              </span>
              <div>
                <div className="stat-title">Total Habits</div>
                <div className="stat-number">{habits.length}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Charts;
