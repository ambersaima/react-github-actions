
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount((previousCount) => previousCount + 1);
  };

  const handleDecrease = () => {
    setCount((previousCount) => Math.max(0, previousCount - 1));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <main className="app">
      <section className="panel">
        <p className="eyebrow">YOUR DEVELOPMENT PLAYGROUND</p>

        <h1>
          Build. Test.
          <br />
          <span>Automate.</span>
        </h1>

        <p className="intro">
          Welcome to your React + GitHub Actions lab. Explore interactive
          components while learning modern development and CI workflows.
        </p>

        <div className="counter">
          <div>
            <p className="counter-label">INTERACTIVE COUNTER</p>
            <span
              className="count"
              aria-label="Current count"
              aria-live="polite"
            >
              {count}
            </span>
          </div>

          <div className="actions">
            <button type="button" onClick={handleIncrease}>
              + Increase
            </button>

            <button
              className="secondary"
              type="button"
              onClick={handleDecrease}
              disabled={count === 0}
            >
              − Decrease
            </button>

            <button
              className="secondary"
              type="button"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="status">
          <span>All systems operational</span>
          <span className="status-tag">React App Running</span>
        </div>

        <div className="footer-note">
          <span>Made for learning</span>
          <span>•</span>
          <span>Powered by React + Vite</span>
        </div>
      </section>
    </main>
  );
}
