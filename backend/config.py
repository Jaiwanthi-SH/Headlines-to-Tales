import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    GROQ_API_KEY = os.getenv('GROQ_API_KEY')
    DATABASE_URL = os.getenv('DATABASE_URL', 'sqlite:///./stories.db')
    
    # Story generation settings
    TONE_PROMPTS = {
        'formal': 'Professional, objective reporting style',
        'casual': 'Conversational, accessible storytelling',
        'enthusiastic': 'Engaging, dynamic narrative style'
    }
    
    LENGTH_LIMITS = {
        'short': 150,
        'medium': 300,
        'long': 500
    }
    
    # gTTS voice settings (Free Google Text-to-Speech)
    VOICES = {
        'Sarah': {'lang': 'en', 'tld': 'us', 'slow': False},      # US English Female
        'Michael': {'lang': 'en', 'tld': 'co.uk', 'slow': False}, # UK English Male
        'Emma': {'lang': 'en', 'tld': 'com.au', 'slow': False},   # Australian English
        'James': {'lang': 'en', 'tld': 'ca', 'slow': False}       # Canadian English
    }
    
    # Groq model
    GROQ_MODEL = 'llama-3.3-70b-versatile'