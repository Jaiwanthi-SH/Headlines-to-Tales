from groq import Groq
from config import Config

client = Groq(api_key=Config.GROQ_API_KEY)

class AIProcessor:
    @staticmethod
    def generate_story(article_text, title, tone='casual', length='medium'):
        """
        Convert article into a story using Groq
        """
        try:
            tone_description = Config.TONE_PROMPTS.get(tone, Config.TONE_PROMPTS['casual'])
            word_limit = Config.LENGTH_LIMITS.get(length, Config.LENGTH_LIMITS['medium'])
            
            # Truncate article if too long (Groq has context limits)
            max_article_length = 3000
            if len(article_text) > max_article_length:
                article_text = article_text[:max_article_length] + "..."
            
            prompt = f"""Transform the following news article into an engaging story.

Article Title: {title}

Article Content:
{article_text}

Instructions:
- Tone: {tone_description}
- Length: Approximately {word_limit} words
- Make it narrative and engaging, like you're telling a story to a friend
- Keep all the key facts and information
- Use storytelling techniques: set the scene, build tension, have a clear flow
- Make it suitable for audio narration
- DO NOT use markdown formatting or asterisks
- Write in plain text with natural paragraphs

Generate the story now:"""

            print(f"🔧 Using Groq model: {Config.GROQ_MODEL}")
            
            response = client.chat.completions.create(
                model=Config.GROQ_MODEL,
                messages=[
                    {
                        "role": "system", 
                        "content": "You are a professional storyteller who transforms news articles into engaging narratives suitable for audio narration. You write in plain text without any markdown formatting."
                    },
                    {
                        "role": "user", 
                        "content": prompt
                    }
                ],
                max_tokens=2000,  # Adjusted for better compatibility
                temperature=0.7,
                top_p=1,
                stream=False
            )
            
            story = response.choices[0].message.content.strip()
            
            # Clean up any markdown formatting that might slip through
            story = story.replace('**', '').replace('*', '').replace('#', '')
            
            print(f"✅ Story generated: {len(story)} characters")
            
            return {
                'success': True,
                'story': story
            }
        except Exception as e:
            error_message = str(e)
            print(f"❌ AI processing error: {error_message}")
            return {
                'success': False,
                'error': f'AI processing failed: {error_message}'
            }
    
    @staticmethod
    def test_connection():
        """
        Test if Groq API is working
        """
        try:
            response = client.chat.completions.create(
                model=Config.GROQ_MODEL,
                messages=[
                    {"role": "user", "content": "Say 'Hello from Groq!' in one sentence."}
                ],
                max_tokens=50
            )
            return {
                'success': True,
                'message': response.choices[0].message.content,
                'model': Config.GROQ_MODEL
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }
    
    @staticmethod
    def get_available_models():
        """
        List available Groq models
        """
        try:
            # These are the current supported models as of now
            models = [
                'llama-3.3-70b-versatile',  # Latest, most powerful
                'llama-3.1-8b-instant',      # Faster, good for shorter content
                'mixtral-8x7b-32768',        # Alternative option
                'gemma2-9b-it',              # Google's model
            ]
            return {
                'success': True,
                'models': models,
                'current': Config.GROQ_MODEL
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }