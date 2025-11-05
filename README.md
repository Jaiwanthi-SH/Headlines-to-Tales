# HETA - Headlines to Tales

Transform news articles into spoken stories using AI.

# Features
- URL-based news extraction
- AI story generation (Groq Llama-3.1-70B)
- Adjustable tone (formal / casual / enthusiastic)
- Adjustable length (short / medium / long)
- Voice narration using gTTS
- 4 voice accents (Indian, British, US, Australian)
- Story history saved in DB
- Beautiful responsive UI
- Downloadable audio file

# Tech Stack

## Backend
- Python (Flask)
- SQLAlchemy (SQLite)
- Groq API (Llama-3.1-70B)
- gTTS (Google Text-to-Speech)
- Newspaper3k + BeautifulSoup (scraping)

## Frontend
- React + Vite
- Tailwind CSS
- Axios
- Lucide-React Icons

## Database
- SQLite (can switch to PostgreSQL)

# Prerequisites
- macOS / Windows / Linux
- Python 3.10+
- Node 18+
- Git
- Groq API key
- Internet connection

# Installation

## Clone project
git clone https://github.com/yourusername/headlines-to-tales.git
cd headlines-to-tales

## Backend setup
cd backend
python3 -m venv venv
source venv/bin/activate   (Windows: venv\Scripts\activate)
pip install -r requirements.txt

## Frontend setup
cd ../frontend
npm install

# Configuration

## Backend .env file
Create backend/.env

GROQ_API_KEY=your_groq_key_here
FLASK_SECRET_KEY=your_secret_key_here

## gTTS Voice accents

| Accent | Language Code |
|-------|---------------|
| Indian English | en-IN |
| British English | en-UK |
| American English | en-US |
| Australian English | en-AU |

# Running the Project

## Start Backend
cd backend
source venv/bin/activate
python app.py

App runs on:
http://127.0.0.1:5000

## Start Frontend
cd frontend
npm start

Runs on:
http://localhost:5173

# Using the Application
1. Enter a news article URL
2. Select tone & length
3. Click "Generate"
4. Listen / Download story audio
5. Access past stories in history tab

# API Reference

## POST /generate-story
Request:
{
 "url": "...",
 "tone": "formal/casual/enthusiastic",
 "length": "short/medium/long"
}

Response:
{
 "story": "Generated story text...",
 "audio_url": "/static/audio/filename.mp3"
}

# Project Structure

backend/
 ├── app.py
 ├── ai_processor.py
 ├── story_audio.py
 ├── scraper.py
 ├── models.py
 ├── database.db
 ├── static/audio/
 └── .env

frontend/
 ├── src/
 ├── public/
 └── vite.config.js

# Troubleshooting

| Issue | Fix |
|------|-----|
newspaper3k error | pip install newspaper3k lxml
CORS error | Enable CORS in Flask
Audio not playing | Check ffmpeg + gTTS install
Groq key error | Verify .env key

# Deployment
- Frontend: Vercel / Netlify
- Backend: Render / Railway
- DB: SQLite (dev) → Postgres (prod)

# Future Enhancements
- Multi-language support
- Podcasts feed generation
- Background music auto-mix
- User login + cloud history sync

# License
MIT License

# Support
For issues or feedback, create a ticket on GitHub or contact the developer.
