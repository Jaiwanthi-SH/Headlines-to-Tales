from newspaper import Article
from bs4 import BeautifulSoup
import requests

class ArticleScraper:
    @staticmethod
    def scrape_article(url):
        """
        Scrape article content from URL
        Returns: dict with title, text, authors, publish_date
        """
        try:
            # Try newspaper3k first
            article = Article(url)
            article.download()
            article.parse()
            
            return {
                'success': True,
                'title': article.title,
                'text': article.text,
                'authors': article.authors,
                'publish_date': str(article.publish_date) if article.publish_date else None,
                'url': url
            }
        except Exception as e:
            # Fallback to BeautifulSoup
            try:
                response = requests.get(url, headers={
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                })
                soup = BeautifulSoup(response.content, 'html.parser')
                
                # Try to find title
                title = soup.find('h1')
                title_text = title.get_text().strip() if title else 'Unknown Title'
                
                # Try to find article content
                paragraphs = soup.find_all('p')
                text = '\n'.join([p.get_text().strip() for p in paragraphs if len(p.get_text().strip()) > 50])
                
                if not text:
                    return {
                        'success': False,
                        'error': 'Could not extract article content'
                    }
                
                return {
                    'success': True,
                    'title': title_text,
                    'text': text,
                    'authors': [],
                    'publish_date': None,
                    'url': url
                }
            except Exception as fallback_error:
                return {
                    'success': False,
                    'error': f'Failed to scrape article: {str(fallback_error)}'
                }