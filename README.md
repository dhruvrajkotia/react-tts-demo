# 🎧 Cartesia TTS React + Node Demo

A full-stack example demonstrating how to integrate Cartesia's `/tts/bytes` API in a React application with a secure Node.js backend proxy.

## ✨ Features

- 🔊 **Play Cartesia TTS audio directly in browser** - Real-time text-to-speech playback
- 🎚 **Raw PCM conversion** - Converts PCM S16LE bytes to Float32 audio buffers for Web Audio API
- 🔐 **Secure backend proxy** - Keeps API keys hidden from the frontend
- ⚡ **Fast development** - Vite-based React setup with hot module replacement
- 🧩 **Easy integration** - Reusable React component ready to drop into your project

## 📦 Project Structure

```
cartesia-tts-demo/
│
├── src/
│   ├── App.jsx                 # Main React app component
│   ├── CartesiaTTSPlayer.jsx   # Reusable TTS player component
│   ├── main.jsx                # React entry point
│   ├── App.css                 # App styles
│   └── index.css               # Global styles
│
├── public/                     # Static assets
├── server.js                   # Express backend proxy server
├── package.json                # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- A Cartesia API key ([get one here](https://cartesia.ai))

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd cartesia-tts-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   CARTESIA_API_KEY=sk_car_XXXXXXXXXXXXXXXXXXXX
   PORT=4000
   ```

### Running the Application

This project requires both the backend server and frontend dev server to run simultaneously.

**Terminal 1 - Start the backend server:**
```bash
node server.js
```

The backend will start on `http://localhost:4000`

**Terminal 2 - Start the frontend dev server:**
```bash
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

**Open your browser:**
Navigate to `http://localhost:5173` and click the "Play Cartesia TTS" button to test the integration.

## 🏗️ How It Works

### Backend (`server.js`)

The Express server acts as a secure proxy between your React app and Cartesia's API:

1. Receives TTS requests from the frontend
2. Adds your Cartesia API key to the request headers
3. Forwards the request to Cartesia's `/tts/bytes` endpoint
4. Returns the raw PCM audio bytes to the frontend

**Key security features:**
- API key is never exposed to the browser
- CORS enabled for local development
- Error handling and logging

### Frontend (`CartesiaTTSPlayer.jsx`)

The React component handles the audio playback:

1. Sends TTS request to your backend proxy
2. Receives raw PCM S16LE audio bytes
3. Converts bytes to Float32Array (normalized to -1.0 to 1.0 range)
4. Creates an AudioBuffer using Web Audio API
5. Plays the audio through the browser's audio context

## 🔧 Configuration

### Customizing the TTS Request

Edit the `payload` object in `src/CartesiaTTSPlayer.jsx`:

```javascript
const payload = {
  model_id: "sonic-3",              // TTS model
  transcript: "Your text here",      // Text to convert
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
```

### Changing the Backend Port

Update the `PORT` variable in `server.js` and the fetch URL in `CartesiaTTSPlayer.jsx`:

```javascript
// server.js
const PORT = 4000; // Change this

// CartesiaTTSPlayer.jsx
const response = await fetch("http://localhost:4000/api/cartesia-tts", {
  // Update port here too
});
```

## 🔐 Security Best Practices

- ✅ **Never put your Cartesia API key in React code** - Always use a backend proxy
- ✅ **Use environment variables** - Store secrets in `.env` files (and add `.env` to `.gitignore`)
- ✅ **Use HTTPS in production** - Never send API keys over unencrypted connections
- ✅ **Validate input** - Add input validation on the backend before forwarding requests
- ✅ **Rate limiting** - Consider adding rate limiting to prevent abuse

## 📚 API Reference

### Backend Endpoint

**POST** `/api/cartesia-tts`

**Request Body:**
```json
{
  "model_id": "sonic-3",
  "transcript": "Hello, world!",
  "voice": {
    "id": "voice-id-here",
    "mode": "id"
  },
  "output_format": {
    "container": "raw",
    "encoding": "pcm_s16le",
    "sample_rate": 44100
  },
  "language": "en",
  "save": false
}
```

**Response:**
- Content-Type: `application/octet-stream`
- Body: Raw PCM audio bytes

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory. Make sure to:
1. Set up your backend server in production
2. Update the API endpoint URL in your production build
3. Use environment variables for configuration
4. Enable HTTPS

## 🤝 Contributing

Feel free to submit issues or pull requests if you find bugs or have suggestions for improvements!

## 📄 License

ISC
