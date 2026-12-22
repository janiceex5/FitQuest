
import { Link } from "react-router-dom";
import {
  Dumbbell,
  ChartNoAxesCombined,
  Bot,
  ArrowRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import heroImage from "../assets/hero.png";
const currentYear = new Date().getFullYear();

export default function Home() {
  const features = [
    {
      icon: Dumbbell,
      title: "Workout Tracker",
      description:
        "Easily log your workouts, monitor your activities and stay consistent with your fitness routine.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Track Your Progress",
      description:
        "Visualize your achievements and celebrate every milestone along your fitness journey.",
    },
    {
      icon: Bot,
      title: "AI Fitness Coach",
      description:
        "Get personalized fitness guidance, motivation and support whenever you need it.",
    },
  ];

  return (
    <div className="home-page">
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <span className="hero-label">
                YOUR PERSONAL FITNESS COMPANION
              </span>

              <h1>
                Small steps.
                <br />
                <span>Stronger you.</span>
              </h1>

              <p>
                Build healthier habits, track your workouts
                and achieve your fitness goals with your
                personal AI fitness coach.
              </p>

              <div className="hero-buttons">
                <Link to="/register" className="btn-primary">
                  Start Your Journey
                  <ArrowRight size={19} />
                </Link>

                <a href="#features" className="btn-secondary">
                  Explore Features
                </a>
              </div>
            </div>

            <div className="hero-image">
              <img
                src={heroImage}
                alt="FitQuest fitness journey"
              />
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span className="hero-label">WHY FITQUEST?</span>

            <h2>Everything you need to stay on track</h2>

            <p>Your fitness journey, made simpler.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className="feature-card"
                  key={feature.title}
                >
                  <div className="feature-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="cta-section">
          <h2>Ready to become a stronger you?</h2>

          <p>
            Take the first step towards a healthier lifestyle
            with FitQuest.
          </p>

          <Link to="/register" className="btn-primary">
            Create Your Free Account
            <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {currentYear} FitQuest.
          Your journey to a healthier you.
        </p>
      </footer>
    </div>
  );
}
