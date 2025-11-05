from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
from config import Config

Base = declarative_base()

class Story(Base):
    __tablename__ = 'stories'
    
    id = Column(Integer, primary_key=True)
    article_url = Column(String(500), nullable=False)
    original_title = Column(String(300))
    story_text = Column(Text, nullable=False)
    tone = Column(String(50))
    length = Column(String(50))
    voice = Column(String(50))
    audio_path = Column(String(300))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'article_url': self.article_url,
            'original_title': self.original_title,
            'story_text': self.story_text,
            'tone': self.tone,
            'length': self.length,
            'voice': self.voice,
            'audio_path': self.audio_path,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

# Create engine and session
engine = create_engine(Config.DATABASE_URL, connect_args={'check_same_thread': False} if 'sqlite' in Config.DATABASE_URL else {})
SessionLocal = sessionmaker(bind=engine)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        return db
    finally:
        pass