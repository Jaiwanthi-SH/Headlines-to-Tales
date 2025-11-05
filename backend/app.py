from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from database import init_db, get_db, Story
from scraper import ArticleScraper
from ai_processor import AIProcessor
from models import VoiceGenerator
import os

app = Flask(__name__)
CORS(app)

# Initialize database
init_db()

@app.route('/api/health', methods=['GET'])
def health_check():
    # Test Groq connection
    groq_test = AIProcessor.test_connection()
    
    return jsonify({
        'status': 'healthy', 
        'message': 'HETA Backend is running with Groq + gTTS',
        'groq_status': 'connected' if groq_test['success'] else 'error',
        'groq_message': groq_test.get('message', groq_test.get('error')),
        'voice_provider': 'Google TTS (Free)'
    })

@app.route('/api/scrape', methods=['POST'])
def scrape_article():
    """Scrape article from URL"""
    data = request.json
    url = data.get('url')
    
    if not url:
        return jsonify({'error': 'URL is required'}), 400
    
    result = ArticleScraper.scrape_article(url)
    return jsonify(result)

@app.route('/api/generate-story', methods=['POST'])
def generate_story():
    """Generate story from article"""
    data = request.json
    
    article_url = data.get('url')
    tone = data.get('tone', 'casual')
    length = data.get('length', 'medium')
    voice = data.get('voice', 'Sarah')
    
    if not article_url:
        return jsonify({'error': 'Article URL is required'}), 400
    
    try:
        # Step 1: Scrape article
        print(f"Scraping article from: {article_url}")
        scrape_result = ArticleScraper.scrape_article(article_url)
        if not scrape_result['success']:
            return jsonify({'error': scrape_result['error']}), 400
        
        print(f"Article scraped: {scrape_result['title']}")
        
        # Step 2: Generate story with Groq AI
        print(f"Generating story with Groq (tone: {tone}, length: {length})...")
        story_result = AIProcessor.generate_story(
            scrape_result['text'],
            scrape_result['title'],
            tone,
            length
        )
        
        if not story_result['success']:
            return jsonify({'error': story_result['error']}), 500
        
        print(f"Story generated successfully ({len(story_result['story'])} characters)")
        
        # Step 3: Generate audio with gTTS
        print(f"Generating audio with Google TTS (voice: {voice})...")
        audio_result = VoiceGenerator.text_to_speech(story_result['story'], voice)
        
        if not audio_result['success']:
            print(f"Audio generation failed: {audio_result['error']}")
            # Continue without audio - save story anyway
            audio_filename = None
        else:
            audio_filename = audio_result['filename']
            print(f"Audio generated: {audio_filename}")
        
        # Step 4: Save to database
        print("Saving to database...")
        db = get_db()
        try:
            new_story = Story(
                article_url=article_url,
                original_title=scrape_result['title'],
                story_text=story_result['story'],
                tone=tone,
                length=length,
                voice=voice,
                audio_path=audio_filename
            )
            db.add(new_story)
            db.commit()
            db.refresh(new_story)
            
            print(f"Story saved with ID: {new_story.id}")
            
            return jsonify({
                'success': True,
                'story': new_story.to_dict(),
                'audio_available': audio_filename is not None
            })
        except Exception as e:
            db.rollback()
            print(f"Database error: {str(e)}")
            return jsonify({'error': f'Database error: {str(e)}'}), 500
        finally:
            db.close()
    
    except Exception as e:
        print(f"Unexpected error: {str(e)}")
        return jsonify({'error': f'Unexpected error: {str(e)}'}), 500

@app.route('/api/stories', methods=['GET'])
def get_stories():
    """Get all stories"""
    db = get_db()
    try:
        stories = db.query(Story).order_by(Story.created_at.desc()).limit(20).all()
        return jsonify({
            'success': True,
            'stories': [story.to_dict() for story in stories]
        })
    finally:
        db.close()

@app.route('/api/stories/<int:story_id>', methods=['GET'])
def get_story(story_id):
    """Get specific story"""
    db = get_db()
    try:
        story = db.query(Story).filter(Story.id == story_id).first()
        if not story:
            return jsonify({'error': 'Story not found'}), 404
        return jsonify(story.to_dict())
    finally:
        db.close()

@app.route('/api/audio/<filename>', methods=['GET'])
def get_audio(filename):
    """Serve audio file"""
    if filename == 'null' or not filename:
        return jsonify({'error': 'No audio file available'}), 404
        
    audio_path = os.path.join(os.path.dirname(__file__), 'audio', filename)
    if os.path.exists(audio_path):
        return send_file(audio_path, mimetype='audio/mpeg')
    return jsonify({'error': 'Audio file not found'}), 404

@app.route('/api/voices', methods=['GET'])
def get_voices():
    """Get available voices"""
    result = VoiceGenerator.get_available_voices()
    return jsonify(result)

if __name__ == '__main__':
    print("Starting HETA Backend...")
    print("Backend running on http://localhost:5000")
    print("AI Provider: Groq (Free)")
    print("Voice Provider: Google TTS (Free)")
    app.run(debug=True, port=5000)