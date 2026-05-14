# AI Text Summarizer

## Project Overview

AI Text Summarizer is a React + Vite web application that allows users to paste or enter text, generate a concise AI-based summary, view word and sentence counts, and copy the result to the clipboard. The app also stores submitted text-summary pairs on a backend Express server connected to MongoDB.

## Key Features

- Paste text from clipboard into the input field
- Generate a concise summary using Google Gemini AI
- Display live word and sentence counts for both original text and summary
- Copy summary to clipboard with a confirmation state
- Save summaries to a backend database for persistence
- Responsive card-based UI using Tailwind CSS + DaisyUI

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 19 | UI rendering and state management |
| Build Tool | Vite | Fast development server and build process |
| State Management | Redux Toolkit | Centralized application state |
| AI Integration | @google/genai | Gemini API calls for text summarization |
| Styling | Tailwind CSS, DaisyUI | Utility-first styling and component layout |
| Backend | Express.js | HTTP API server |
| Database | MongoDB / Mongoose | Persistent storage for summaries |
| Utilities | pluralize, react-icons | Word pluralization, icon UI elements |

## Application Architecture

The app is structured into two main parts:

1. **Client application (`src/`)**
   - `App.jsx` handles user interactions, summary generation, and rendering.
   - `src/store/summarizerSlice.js` defines Redux state and actions.
   - `src/store/store.js` configures the Redux store.
   - `src/main.jsx` initializes React and provides the Redux store.

2. **Server application (`server/`)**
   - `server/index.js` exposes API endpoints and connects to MongoDB.
   - Saves text-summary records using a Mongoose schema.

## File Structure

```
CT-23024/
├─ src/
│  ├─ App.jsx
│  ├─ main.jsx
│  ├─ index.css
│  └─ store/
│     ├─ store.js
│     └─ summarizerSlice.js
├─ server/
│  ├─ index.js
│  └─ package.json
├─ package.json
├─ vite.config.js
└─ README.md
```

## Detailed Component Explanations

### `src/App.jsx`

This is the main user interface:

- `countWords()` and `countSentences()` compute text metrics.
- `pasteText()` reads from the clipboard to prefill the input.
- `summarizeText()` sends the user text to Gemini AI and updates Redux state.
- `copyToClipboard()` writes the generated summary back to the clipboard.
- The UI shows summary results only when available and handles loading/error states.

### `src/store/summarizerSlice.js`

Redux slice for summary state:

- `text`: user-entered content.
- `summary`: generated summary result.
- `loading`: active network request state.
- `error`: error message when the summarization process fails.
- `copied`: copy-to-clipboard success indicator.

Reducers:

- `setText`
- `setSummary`
- `setLoading`
- `setError`
- `setCopied`
- `clearAll`

### `src/store/store.js`

Configures the Redux store with a single reducer:

- `summarizer`

### `src/main.jsx`

Bootstrap file:

- Wraps `App` with `React.StrictMode`
- Provides Redux `Provider` to the component tree

### `server/index.js`

Backend server implementation:

- Uses `express` and `cors`
- Parses JSON request bodies
- Connects to MongoDB via Mongoose
- Defines a `Summary` schema for stored records
- Provides two endpoints: `POST /save` and `GET /summaries`

## API Endpoints

| HTTP | Endpoint | Description |
|---|---|---|
| POST | `/save` | Save a text-summary record to MongoDB |
| GET | `/summaries` | Retrieve all saved summaries, newest first |

### Request Example

```json
POST http://localhost:5000/save
Content-Type: application/json

{
  "text": "This is the original text.",
  "summary": "This is the generated summary."
}
```

### Response Example

```json
{
  "_id": "643b2e...",
  "text": "This is the original text.",
  "summary": "This is the generated summary.",
  "createdAt": "2026-05-10T10:00:00.000Z",
  "__v": 0
}
```

## Setup and Installation

### Prerequisites

- Node.js 18+ installed
- npm available
- MongoDB access or a MongoDB Atlas connection string
- Google Gemini API key for `@google/genai`

### Frontend Setup

1. Install root dependencies:

```bash
cd CT-23024
npm install
```

2. Create a `.env` file in the root if not already present.

3. Add the Gemini API key to `.env`:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

4. Start the frontend development server:

```bash
npm run dev
```

### Backend Setup

1. Install server dependencies:

```bash
cd CT-23024/server
npm install
```

2. If you need to override the MongoDB connection, update `server/index.js` or use environment variables.

3. Start the server:

```bash
node server/index.js
```

> The frontend calls `http://localhost:5000/save` directly, so the backend server must be running on port `5000`.

## Usage Instructions

1. Open the web app in the browser at the Vite dev URL.
2. Paste or type text into the input area.
3. Click `Summarize` to generate an AI summary.
4. Review the summary and copy it with the `Copy` button.
5. Use `Clear` to reset the input and summary.

## Supporting Material

### Data Flow

- User enters or pastes text.
- The app sends the text to Google Gemini using `@google/genai`.
- Gemini returns the summary text.
- The summary is displayed and stored in Redux state.
- The app sends the original text and summary to the backend via `POST /save`.
- MongoDB stores the record for later retrieval.

### UI Behavior

- Word and sentence counts update live while typing.
- `Summarize` button disables during the request.
- Errors from clipboard or AI calls are shown in an alert.
- Copy success is displayed with the `Copied!` button state.

### Notable Dependencies

| Package | Role |
|---|---|
| `@google/genai` | Connects to Google Gemini AI for text summarization |
| `react-redux` | Connects React UI to Redux state |
| `@reduxjs/toolkit` | Simplifies Redux store and slice creation |
| `tailwindcss` | Provides utility styling classes |
| `daisyui` | Offers reusable UI component classes |
| `mongoose` | Models and saves data in MongoDB |
| `express` | Creates the backend REST API |

## Future Improvements

- Add authentication for saved summaries
- Display a history view with `GET /summaries`
- Add input validation and limits
- Support offline storage or local history
- Improve prompt engineering for more accurate summaries

## Authors

- CT-23005 Rania Imran
- CT-23007 Javeria Ziad
- CT-23024 Fatima Khan

---

### Notes

- The current backend connection string is embedded in `server/index.js`; for production, move it to environment variables.
- The Gemini API key must be stored securely and never committed to version control.
