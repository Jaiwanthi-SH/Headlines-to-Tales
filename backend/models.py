from gtts import gTTS
from config import Config
import os
import hashlib

class VoiceGenerator:
    @staticmethod
    def text_to_speech(text, voice_name='Sarah'):
        """
        Convert text to speech using Google Text-to-Speech (gTTS)
        Returns: audio file path
        """
        try:
            # Get voice settings from config
            voice_settings = Config.VOICES.get(voice_name, Config.VOICES['Sarah'])
            
            print(f"Generating audio with gTTS (voice: {voice_name}, lang: {voice_settings['lang']})...")
            
            # Create gTTS object
            tts = gTTS(
                text=text,
                lang=voice_settings['lang'],
                tld=voice_settings['tld'],
                slow=voice_settings['slow']
            )
            
            # Create audio directory if it doesn't exist
            audio_dir = os.path.join(os.path.dirname(__file__), 'audio')
            os.makedirs(audio_dir, exist_ok=True)
            
            # Generate unique filename using hash of text
            text_hash = hashlib.md5(text.encode()).hexdigest()[:10]
            filename = f"story_{text_hash}.mp3"
            filepath = os.path.join(audio_dir, filename)
            
            # Save audio file
            tts.save(filepath)
            
            print(f"Audio saved: {filename}")
            
            return {
                'success': True,
                'audio_path': filepath,
                'filename': filename
            }
        except Exception as e:
            print(f"Audio generation error: {str(e)}")
            return {
                'success': False,
                'error': f'Voice generation failed: {str(e)}'
            }
    
    @staticmethod
    def get_available_voices():
        """
        Get list of available voices
        """
        try:
            voices = []
            for voice_name, settings in Config.VOICES.items():
                voices.append({
                    'name': voice_name,
                    'language': settings['lang'],
                    'accent': settings['tld'],
                    'provider': 'Google TTS (Free)'
                })
            
            return {
                'success': True,
                'voices': voices
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }