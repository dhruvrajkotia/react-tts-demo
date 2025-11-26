// src/CartesiaTTSPlayer.jsx
import React, { useRef, useState } from "react";

const CartesiaTTSPlayer = () => {
  const audioContextRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);

  const playTTS = async () => {
    try {
      setIsLoading(true);

      // 1. Create or reuse AudioContext
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioContextRef.current = new AudioCtx({ sampleRate: 44100 });
      }
      const audioCtx = audioContextRef.current;

      if (audioCtx.state === "suspended") {
        await audioCtx.resume();
      }

      // 2. Prepare payload
      const payload = {
        model_id: "sonic-3",
        transcript: "It's nice to meet you. Hope you're having a great day.",
        voice: {
          id: "e8e5fffb-252c-436d-b842-8879b84445b6",
          mode: "id",
        },
        output_format: {
          container: "raw",
          encoding: "pcm_s16le",
          sample_rate: 44100,
        },
        language: "en",
        save: false,
      };

      // 3. Call Cartesia TTS API
      const response = await fetch("http://localhost:4000/api/cartesia-tts", {
               method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
              });
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Cartesia TTS error:", errorText);
        alert("TTS error: " + errorText);
        return;
      }

      // 4. Get raw bytes
      const arrayBuffer = await response.arrayBuffer();
      console.log("Received bytes:", arrayBuffer.byteLength);

      // 5. Convert PCM S16LE → Float32
      const pcm16 = new Int16Array(arrayBuffer);
      const float32Array = new Float32Array(pcm16.length);

      for (let i = 0; i < pcm16.length; i++) {
        float32Array[i] = pcm16[i] / 32768; // scale -32768..32767 → -1..1
      }

      // 6. Create AudioBuffer (mono)
      const sampleRate = 44100;
      const audioBuffer = audioCtx.createBuffer(
        1,
        float32Array.length,
        sampleRate
      );
      audioBuffer.getChannelData(0).set(float32Array);

      // 7. Play sound
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.start();

      console.log("Playing audio...");
    } catch (err) {
      console.error("Error playing TTS:", err);
      alert("Error: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "16px" }}>
      <button onClick={playTTS} disabled={isLoading}>
        {isLoading ? "Generating..." : "Play Cartesia TTS"}
      </button>
    </div>
  );
};

export default CartesiaTTSPlayer;
