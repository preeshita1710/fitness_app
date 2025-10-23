import React, { useEffect, useState } from "react";
import axios from "../api/api";
import "./Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    workouts: 0,
    calories: 0,
    activeTime: "0h 0m",
    consultations: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const workouts = await axios.get("/api/workouts");
        const consultations = await axios.get("/api/consultations");

        const totalWorkouts = workouts.data.length;
        const totalConsultations = consultations.data.length;
        const totalCalories = workouts.data.reduce(
          (sum, w) => sum + (w.calories_burned || 0),
          0
        );

        setStats({
          workouts: totalWorkouts,
          calories: totalCalories,
          activeTime: `${(totalWorkouts * 45) / 60}h`,
          consultations: totalConsultations,
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h1>💪 FitTrack Dashboard</h1>
        <p>Empower your journey. Progress never sleeps.</p>
      </header>

      <main className="dashboard-content">
        <section className="stats-grid">
          <div className="stat-card">
            <h2>Workouts</h2>
            <p>{stats.workouts}</p>
          </div>
          <div className="stat-card">
            <h2>Calories Burned</h2>
            <p>{stats.calories} kcal</p>
          </div>
          <div className="stat-card">
            <h2>Active Time</h2>
            <p>{stats.activeTime}</p>
          </div>
          <div className="stat-card">
            <h2>Consultations</h2>
            <p>{stats.consultations}</p>
          </div>
        </section>

        <section className="next-steps">
          <h2>Next Steps</h2>
          <ul>
            <li>🔥 Start your next workout</li>
            <li>🥗 Log your meals</li>
            <li>🧠 Schedule a consultation</li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
