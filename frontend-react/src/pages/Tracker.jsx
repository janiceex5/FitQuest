
import { useState } from "react";
import {
  Dumbbell,
  Flame,
  Clock,
  Plus,
  Trash2,
  Search,
  Footprints,
  Bike,
  Activity,
  CalendarDays,
  CheckCircle,
  Waves,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import {
  getActivities,
  saveActivities,
  getTodayDate,
} from "../utils/activityStorage";

const activityTypes = [
  "Walking",
  "Running",
  "Cycling",
  "Strength Training",
  "Yoga",
  "Swimming",
  "HIIT",
  "Other",
];

const activityIcons = {
  Walking: Footprints,
  Running: Footprints,
  Cycling: Bike,
  "Strength Training": Dumbbell,
  Yoga: Activity,
  Swimming: Waves,
  HIIT: Flame,
  Other: Activity,
};

function emptyForm() {
  return {
    type: "Walking",
    date: getTodayDate(),
    duration: "",
    calories: "",
    notes: "",
  };
}

export default function Tracker() {
  const [activities, setActivities] = useState(getActivities);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const totalMinutes = activities.reduce(
    (total, activity) => total + activity.duration,
    0
  );

  const totalCalories = activities.reduce(
    (total, activity) => total + activity.calories,
    0
  );

  const filteredActivities = activities
    .filter((activity) => {
      const matchesSearch =
        activity.type.toLowerCase().includes(
          search.toLowerCase()
        ) ||
        activity.notes.toLowerCase().includes(
          search.toLowerCase()
        );

      const matchesFilter =
        filter === "All" || activity.type === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const duration = Number(form.duration);
    const calories = Number(form.calories);

    if (
      !form.date ||
      !Number.isFinite(duration) ||
      duration <= 0 ||
      duration > 1440
    ) {
      setError("Please enter a valid date and duration.");
      return;
    }

    if (
      !Number.isFinite(calories) ||
      calories < 0
    ) {
      setError("Please enter a valid calorie amount.");
      return;
    }

    if (form.date > getTodayDate()) {
      setError("Activity date cannot be in the future.");
      return;
    }

    const newActivity = {
      id: crypto.randomUUID(),
      type: form.type,
      date: form.date,
      duration,
      calories,
      notes: form.notes.trim(),
    };

    const updatedActivities = [
      newActivity,
      ...activities,
    ];

    try {
      saveActivities(updatedActivities);
      setActivities(updatedActivities);
      setForm(emptyForm());
      setMessage("Activity saved successfully!");
    } catch {
      setError("Unable to save activity. Please try again.");
    }
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this activity?"
    );

    if (!confirmed) return;

    const updatedActivities = activities.filter(
      (activity) => activity.id !== id
    );

    try {
      saveActivities(updatedActivities);
      setActivities(updatedActivities);
      setError("");
      setMessage("Activity deleted successfully.");
    } catch {
      setMessage("");
      setError("Unable to delete activity.");
    }
  };

  const stats = [
    {
      title: "Total Workouts",
      value: activities.length,
      icon: Dumbbell,
      color: "green",
    },
    {
      title: "Active Minutes",
      value: totalMinutes,
      icon: Clock,
      color: "blue",
    },
    {
      title: "Calories Burned",
      value: totalCalories.toLocaleString(),
      icon: Flame,
      color: "orange",
    },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-eyebrow">
              YOUR FITNESS JOURNEY
            </p>

            <h1>Activity Tracker</h1>

            <p className="dashboard-subtitle">
              Every movement counts. Keep track of your
              fitness progress.
            </p>
          </div>

          <a href="#log-activity" className="btn-primary">
            <Plus size={19} />
            Log Activity
          </a>
        </header>

        <section className="stats-grid tracker-stats">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article className="stat-card" key={stat.title}>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={24} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </article>
            );
          })}
        </section>

        <section
          className="dashboard-card tracker-form-card"
          id="log-activity"
        >
          <div className="card-heading">
            <h2>Log a New Activity</h2>
            <p>
              Record your workout and celebrate your progress.
            </p>
          </div>

          {message && (
            <div className="success-message" role="status">
              <CheckCircle size={18} />
              {message}
            </div>
          )}

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form
            className="tracker-form"
            onSubmit={handleSubmit}
          >
            <div className="tracker-form-grid">
              <div className="form-group">
                <label htmlFor="activityType">
                  Activity Type
                </label>

                <select
                  id="activityType"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  {activityTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="activityDate">Date</label>

                <input
                  id="activityDate"
                  type="date"
                  name="date"
                  value={form.date}
                  max={getTodayDate()}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="duration">
                  Duration (minutes)
                </label>

                <input
                  id="duration"
                  type="number"
                  name="duration"
                  placeholder="e.g. 30"
                  min="1"
                  max="1440"
                  value={form.duration}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="calories">
                  Calories Burned (kcal)
                </label>

                <input
                  id="calories"
                  type="number"
                  name="calories"
                  placeholder="e.g. 150"
                  min="0"
                  value={form.calories}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes (optional)</label>

              <textarea
                id="notes"
                name="notes"
                rows="3"
                placeholder="How was your workout?"
                value={form.notes}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-primary">
              <Plus size={18} />
              Save Activity
            </button>
          </form>
        </section>

        <section className="dashboard-card tracker-history">
          <div className="card-heading">
            <h2>Activity History</h2>
            <p>View and manage your recorded workouts.</p>
          </div>

          <div className="tracker-filters">
            <div className="tracker-search">
              <Search size={19} />

              <input
                type="search"
                placeholder="Search activities..."
                aria-label="Search activities"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filter activity type"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Activities</option>

              {activityTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {filteredActivities.length === 0 ? (
            <div className="empty-state">
              <Dumbbell size={42} />

              <h3>No activities found</h3>

              <p>
                {activities.length === 0
                  ? "Log your first workout to start tracking your progress!"
                  : "Try changing your search or activity filter."}
              </p>
            </div>
          ) : (
            <div className="tracker-activity-list">
              {filteredActivities.map((activity) => {
                const Icon =
                  activityIcons[activity.type] || Activity;

                return (
                  <article
                    className="tracker-activity-row"
                    key={activity.id}
                  >
                    <div className="activity-icon">
                      <Icon size={23} />
                    </div>

                    <div className="tracker-activity-info">
                      <h4>{activity.type}</h4>

                      <p>
                        <CalendarDays size={14} />
                        {activity.date}
                      </p>

                      {activity.notes && (
                        <small>{activity.notes}</small>
                      )}
                    </div>

                    <div className="tracker-activity-metrics">
                      <span>
                        <Clock size={16} />
                        {activity.duration} min
                      </span>

                      <span>
                        <Flame size={16} />
                        {activity.calories} kcal
                      </span>
                    </div>

                    <button
                      type="button"
                      className="delete-activity"
                      aria-label={`Delete ${activity.type}`}
                      onClick={() => handleDelete(activity.id)}
                    >
                      <Trash2 size={19} />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
