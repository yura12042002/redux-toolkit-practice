import React from "react";
import CounterPanel from "./CounterPanel.jsx";

const App = () => (
  <div style={{ fontFamily: "sans-serif", padding: 16, maxWidth: 520 }}>
    <h1>RTK Counter</h1>
    <p style={{ marginTop: 4, opacity: 0.8 }}>
      Задание 3: slice + store + Provider. UI уже готов.
    </p>
    <CounterPanel />
  </div>
);

export default App;
