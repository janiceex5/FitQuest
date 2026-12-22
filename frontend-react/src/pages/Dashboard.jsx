
import { Link } from "react-router-dom";
import {
  Dumbbell,
  Flame,
  Clock,
  Target,
  User,
  Footprints,
  Bike,
  Plus,
  ArrowRight,
  Activity,
  Waves,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import AICoach from "../components/AICoach";
import { getActivities } from "../utils/activityStorage";
import { useState } from "react";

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

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function Dashboard() {
  const activities = getActivities();

  // Calculate overall statistics
  const totalWorkouts = activities.length;

  const totalMinutes = activities.reduce(
    (sum, activity) => sum + activity.duration,
    0
  );

  const totalCalories = activities.reduce(
    (sum, activity) => sum + activity.calories,
    0
  );

  // Find the current week (Monday to Sunday)
const [today] = useState(() => new Date());
const monday = new Date(today);

  monday.setDate(
    today.getDate() - ((today.getDay() + 6) % 7)
  );

  const days = [
    "Mon", "Tue", "Wed", "Thu",
    "Fri", "Sat", "Sun"
  ];

  // Calculate daily workout minutes
  const weeklyActivity = days.map((day, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    const dateString = formatDate(date);

    const records = activities.filter(
      (activity) => activity.date === dateString
    );

    return {
      day,
      date: dateString,
      minutes: records.reduce(
        (sum, activity) => sum + activity.duration,
        0
      ),
    };
  });

  const weekDates = weeklyActivity.map(
    (activity) => activity.date
  );

  const weeklyRecords = activities.filter(
    (activity) => weekDates.includes(activity.date)
  );

  const weeklyWorkouts = weeklyRecords.length;

  const weeklyMinutes = weeklyRecords.reduce(
    (sum, activity) => sum + activity.duration,
    0
  );

  const weeklyCalories = weeklyRecords.reduce(
    (sum, activity) => sum + activity.calories,
    0
  );

  // Temporary weekly fitness targets
  const workoutGoal = 4;
  const minuteGoal = 150;
  const calorieGoal = 1000;

  const workoutProgress = Math.min(
    Math.round((weeklyWorkouts / workoutGoal) * 100),
    100
  );

  const minuteProgress = Math.min(
    Math.round((weeklyMinutes / minuteGoal) * 100),
    100
  );

  const calorieProgress = Math.min(
    Math.round((weeklyCalories / calorieGoal) * 100),
    100
  );

  const maxMinutes = Math.max(
    60,
    ...weeklyActivity.map((activity) => activity.minutes)
  );

  const recentActivities = [...activities]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const stats = [
    {
      title: "Total Workouts",
      value: totalWorkouts,
      icon: Dumbbell,
      color: "green",
    },
    {
      title: "Calories Burned",
      value: totalCalories.toLocaleString(),
      icon: Flame,
      color: "orange",
    },
    {
      title: "Active Minutes",
      value: totalMinutes,
      icon: Clock,
      color: "blue",
    },
    {
      title: "Weekly Goal",
      value: `${workoutProgress}%`,
      icon: Target,
      color: "purple",
    },
  ];

  const goals = [
    {
      title: "Workouts",
      current: weeklyWorkouts,
      target: workoutGoal,
      progress: workoutProgress,
    },
    {
      title: "Active Minutes",
      current: weeklyMinutes,
      target: minuteGoal,
      progress: minuteProgress,
    },
    {
      title: "Calories Burned",
      current: weeklyCalories,
      target: calorieGoal,
      progress: calorieProgress,
    },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-eyebrow">
              YOUR FITNESS OVERVIEW
            </p>

            <h1>Welcome back! 👋</h1>

            <p className="dashboard-subtitle">
              Let's make today a healthy and productive day.
            </p>
          </div>

          <div className="profile-avatar">
            <User size={24} />
          </div>
        </header>

        <section className="dashboard-banner">
          <div>
            <h2>Ready for your next workout?</h2>
            <p>
              Stay consistent and keep moving towards
              your fitness goals.
            </p>
          </div>

          <Link to="/tracker" className="btn-primary">
            <Plus size={20} />
            Log Activity
          </Link>
        </section>

        <section className="stats-grid">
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

        <section className="dashboard-grid">
          <article className="dashboard-card">
            <div className="card-heading">
              <h2>Weekly Activity</h2>
              <p>Workout minutes this week</p>
            </div>

            <div className="activity-chart">
              {weeklyActivity.map((activity) => (
                <div
                  className="chart-column"
                  key={activity.day}
                >
                  <span className="chart-value">
                    {activity.minutes}
                  </span>

                  <div className="chart-track">
                    <div
                      className="chart-bar"
                      style={{
                        height: `${
                          (activity.minutes / maxMinutes) * 100
                        }%`,
                      }}
                      title={`${activity.minutes} minutes`}
                    />
                  </div>

                  <span className="chart-label">
                    {activity.day}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="dashboard-card">
            <div className="card-heading">
              <h2>Weekly Goals</h2>
              <p>Keep working towards your targets.</p>
            </div>

            <div className="goal-list">
              {goals.map((goal) => (
                <div className="goal-item" key={goal.title}>
                  <div className="goal-heading">
                    <span>{goal.title}</span>

                    <strong>
                      {goal.current} / {goal.target}
                    </strong>
                  </div>

                  <div className="goal-track">
                    <div
                      style={{
                        width: `${goal.progress}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="goal-message">
              {workoutProgress >= 100
                ? "Amazing! You've reached your weekly workout goal!"
                : "Every small step counts. Keep going!"}
            </p>
          </article>
        </section>

        <section className="dashboard-card recent-activities">
          <div className="recent-heading">
            <div className="card-heading">
              <h2>Recent Activities</h2>
              <p>Your latest logged workouts</p>
            </div>

            <Link to="/tracker" className="view-all">
              View All
              <ArrowRight size={17} />
            </Link>
          </div>

          {recentActivities.length === 0 ? (
            <div className="empty-state">
              <Dumbbell size={42} />

              <h3>No activities yet</h3>

              <p>
                Log your first workout to start your
                fitness journey.
              </p>

              <Link
                to="/tracker"
                className="btn-primary"
                style={{ marginTop: "20px" }}
              >
                <Plus size={18} />
                Log Your First Activity
              </Link>
            </div>
          ) : (
            <div className="activity-list">
              {recentActivities.map((activity) => {
                const Icon =
                  activityIcons[activity.type] || Activity;

                return (
                  <div
                    className="activity-row"
                    key={activity.id}
                  >
                    <div className="activity-icon">
                      <Icon size={23} />
                    </div>

                    <div className="activity-info">
                      <h4>{activity.type}</h4>
                      <p>{activity.date}</p>
                    </div>

                    <span className="activity-duration">
                      {activity.duration} min
                    </span>

                    <span className="activity-calories">
                      {activity.calories} kcal
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <AICoach />
    </div>
  );
}