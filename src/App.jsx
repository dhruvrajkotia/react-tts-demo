// src/App.jsx
import CartesiaTTSPlayer from "./CartesiaTTSPlayer";

function App() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>Cartesia TTS Demo</h1>
      <p>Click the button below to play TTS audio.</p>

      <CartesiaTTSPlayer />   {/* 👈 THIS is the important part */}
    </div>
  );
}

export default App;
