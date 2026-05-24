import { useState } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const isGoal = count >= 5;

  return (
    <>

      <h1 className="page-title">REACT INTERACTIVE COUNTER &amp; TEXT APP</h1>


      <div className="app">


        <div className="label">Counter</div>
        <div className={`counter-display${isGoal ? " goal" : ""}`}>
          {count}
        </div>

        <hr className="divider" />


        <div className="btn-row">
          <button className="btn dec" onClick={() => setCount((c) => c - 1)}>
            − Decrease
          </button>
          <button className="btn reset" onClick={() => setCount(0)}>
            ↺ Reset
          </button>
          <button className="btn inc" onClick={() => setCount((c) => c + 1)}>
            + Increase
          </button>
        </div>


        {isGoal && (
          <div className="goal-banner">
            Goal Reached!
          </div>
        )}

        <hr className="divider" />

        <div className="input-section">
          <div className="label">Custom Text</div>
          <input
            className="input-field"
            type="text"
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className={`message-preview${message ? " has-text" : ""}`}>
            {message || "Your message will appear down here..."}
          </div>
        </div>

      </div>
    </>
  );
}
