import { useState } from 'react';
import './App.css';

interface CulturalItem {
  id: number;
  name?: string;
  title?: string;
  artist?: string;
  year?: string;
  medium?: string;
  culture: 'First Nations' | 'Inuit' | 'Métis';
  imageUrl: string;
  imageCaption?: string;
  imageSource?: string;
  imageSourceUrl: string;
  description: string;
  significance: string;
}

function App() {
  const [currentItem, setCurrentItem] = useState<CulturalItem | null>(null);
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAskingQuestion, setIsAskingQuestion] = useState(false);
  const [geminiEnabled, setGeminiEnabled] = useState<boolean>(false);

  const fetchRandomItem = async () => {
    setIsLoading(true);
    setAnswer(''); // Clear previous answer when getting new item
    try {
      const response = await fetch('http://localhost:3001/api/random-item');
      const data = await response.json();
      setCurrentItem(data);
    } catch (error) {
      console.error('Error fetching random item:', error);
      alert('Failed to fetch cultural item. Make sure the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  // Check if Gemini API is configured on backend
  const checkGeminiStatus = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/ask-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: 'test',
          itemContext: { name: 'test' }
        }),
      });
      const data = await response.json();
      if (data.error && data.error.includes('not configured')) {
        setGeminiEnabled(false);
      } else {
        setGeminiEnabled(true);
      }
    } catch (error) {
      setGeminiEnabled(false);
    }
  };

  const askQuestion = async () => {
    if (!question.trim()) {
      alert('Please enter a question.');
      return;
    }
    if (!currentItem) {
      alert('Please display a cultural item first.');
      return;
    }

    setIsAskingQuestion(true);
    try {
      const response = await fetch('http://localhost:3001/api/ask-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question,
          itemContext: currentItem,
        }),
      });

      const data = await response.json();
      if (data.error) {
        alert(data.error);
      } else {
        setAnswer(data.answer);
      }
    } catch (error) {
      console.error('Error asking question:', error);
      alert('Failed to get answer. Make sure the backend has a valid Gemini API key configured.');
    } finally {
      setIsAskingQuestion(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Indigenous Canada Cultural Explorer</h1>
        <p className="subtitle">Discover First Nations, Inuit, and Métis Heritage</p>
      </header>

      <main className="main-content">
        <button
          onClick={fetchRandomItem}
          disabled={isLoading}
          className="random-button"
        >
          {isLoading ? 'Loading...' : 'Show Random Cultural Item'}
        </button>

        {currentItem && (
          <div className="item-card">
            <div className="item-header">
              <h2>{currentItem.title || currentItem.name}</h2>
              {currentItem.artist && <p className="artist-name">By {currentItem.artist}</p>}
              <span className="culture-badge">{currentItem.culture}</span>
              {currentItem.year && <span className="year-badge">{currentItem.year}</span>}
              {currentItem.medium && <p className="medium">{currentItem.medium}</p>}
            </div>

            <div className="image-container">
              <img
                src={currentItem.imageUrl?.startsWith('http') ? currentItem.imageUrl : `http://localhost:3001${currentItem.imageUrl}`}
                alt={currentItem.title || currentItem.name}
                className="item-image"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Image+Not+Available';
                }}
              />
              {currentItem.imageSourceUrl && (
                <a
                  href={currentItem.imageSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-artwork-button"
                >
                  View Actual Artwork Online →
                </a>
              )}
              {currentItem.imageCaption && (
                <div className="ai-caption">
                  <strong>AI Description:</strong>
                  <p>{currentItem.imageCaption}</p>
                </div>
              )}
              {currentItem.imageSource && currentItem.imageSource !== 'Placeholder' && !currentItem.imageSourceUrl && (
                <p className="image-source">
                  Image Source: {currentItem.imageSource}
                </p>
              )}
            </div>

            <div className="item-details">
              <div className="detail-section">
                <h3>Description</h3>
                <p>{currentItem.description}</p>
              </div>

              <div className="detail-section">
                <h3>Cultural Significance</h3>
                <p>{currentItem.significance}</p>
              </div>
            </div>

            <div className="question-section">
                <h3>Ask a Question</h3>
                <div className="question-input-group">
                  <input
                    type="text"
                    placeholder="e.g., How was this traditionally made?"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && askQuestion()}
                    className="question-input"
                  />
                  <button
                    onClick={askQuestion}
                    disabled={isAskingQuestion}
                    className="ask-button"
                  >
                    {isAskingQuestion ? 'Asking...' : 'Ask'}
                  </button>
                </div>

                {answer && (
                  <div className="answer-box">
                    <h4>Answer:</h4>
                    <p>{answer}</p>
                  </div>
                )}
              </div>

          </div>
        )}

        {!currentItem && !isLoading && (
          <div className="welcome-message">
            <p>Click the button above to discover Indigenous Canadian cultural items!</p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Educational project exploring the rich cultural heritage of Indigenous peoples of Canada</p>
      </footer>
    </div>
  );
}

export default App;
