import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt, faPaperPlane, faPlus, faChevronLeft, faShare, faFileExport, faVolumeUp, faCopy, faEllipsisV, faTimes, faSearch } from '@fortawesome/free-solid-svg-icons';
import { faImage, faFileAlt } from '@fortawesome/free-regular-svg-icons';

const renderMarkdown = (text) => {
  if (!text) return '';
  let html = text.replace(/\n/g, '<br />');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/#(.*)/g, '<h2>$1</h2>');
  return html;
};

const TableComponent = ({ content }) => {
  if (!content || !Array.isArray(content) || content.length === 0) return null;
  const headers = Object.keys(content[0]);
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y border-border">
        <thead className="bg-secondary">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-6 py-3 text-left text-xs font-medium text-secondary-foreground uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-card divide-y border-border">
          {content.map((row, index) => (
            <tr key={index}>
              {headers.map((header) => (
                <td key={header} className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {row[header]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const PointsComponent = ({ content }) => {
  if (!content || !Array.isArray(content) || content.length === 0) return null;
  return (
    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
      {content.map((point, index) => (
        <li key={index}>{point}</li>
      ))}
    </ul>
  );
};

const GraphComponent = ({ content }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <div className="w-full h-full bg-secondary rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">Graph visualization not yet implemented. Data: {JSON.stringify(content)}</p>
      </div>
    </div>
  );
};

const FilterModal = ({ isVisible, onClose }) => {
  if (!isVisible) return null;
  return (
    <div className="fixed inset-0 bg-background/75 backdrop-blur-sm flex items-center justify-center z-50 transition-smooth">
      <div className="bg-card rounded-2xl p-6 w-full max-w-md border border-border shadow-lg transition-spring">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-primary-end">Filter Options</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>
        <div className="space-y-4">
          <label className="block">
            <span className="text-foreground">Number of words:</span>
            <input type="number" className="mt-1 block w-full rounded-md bg-secondary border border-border text-foreground" />
          </label>
          <label className="block">
            <span className="text-foreground">Response type:</span>
            <select className="mt-1 block w-full rounded-md bg-secondary border border-border text-foreground">
              <option>Any</option>
              <option>Visual Content</option>
              <option>Table</option>
              <option>Graph</option>
              <option>Points</option>
              <option>Text</option>
            </select>
          </label>
        </div>
        <button onClick={onClose} className="mt-6 w-full bg-primary hover:bg-primary-end text-primary-foreground font-bold py-2 px-4 rounded-full transition-smooth">
          Apply Filters
        </button>
      </div>
    </div>
  );
};

const ChatAssist = () => {
  const [chatHistory, setChatHistory] = useState([
    { id: 1, role: 'user', content: 'Hello, what can you do?' },
    { id: 2, role: 'assistant', content: 'I am a dynamic chat assistant powered by Gemini. Ask me a question, and I will provide a multi-section dashboard with various data formats like tables, graphs, and bullet points. You can click on any card to view its full details.', title: 'Welcome to ChatAssist', brief: "A brief introduction to the application." },
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [detailedResponse, setDetailedResponse] = useState('I am a dynamic chat assistant powered by Gemini. Ask me a question, and I will provide a multi-section dashboard with various data formats like tables, graphs, and bullet points. You can click on any card to view its full details.');
  const [detailedResponseTitle, setDetailedResponseTitle] = useState('Welcome to ChatAssist');
  const [contentCards, setContentCards] = useState([]);
  const [isGridVisible, setIsGridVisible] = useState(false);
  const [isFullView, setIsFullView] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSendMessage = async () => {
    if (currentMessage.trim() !== '') {
      const newUserMessage = { id: chatHistory.length + 1, role: 'user', content: currentMessage };
      setChatHistory([...chatHistory, newUserMessage]);
      setCurrentMessage('');
      setIsLoading(true);
      setFetchError(null);
      setContentCards([]);
      setIsGridVisible(false);
      setIsFullView(false);

      try {
        const response = await fetch('http://127.0.0.1:5000/api/generate_content', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: currentMessage }),
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `Server responded with status: ${response.status}`);
        }
        const data = await response.json();
        const newAssistantMessage = {
          id: chatHistory.length + 2,
          role: 'assistant',
          content: 'I have generated new content in a grid layout.',
          title: 'New Content Generated',
          brief: `Response for: "${currentMessage}"`,
        };
        setChatHistory((prev) => [...prev, newAssistantMessage]);
        const newContentCards = Array.isArray(data.sections) ? data.sections : [];
        setContentCards(newContentCards);
        setIsGridVisible(true);
        setIsFullView(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setFetchError(error.message);
        setDetailedResponse(renderMarkdown(`## Error\n\nAn error occurred while fetching content: ${error.message}`));
        setIsGridVisible(false);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleCardClick = (card) => {
    setDetailedResponse(card);
    setDetailedResponseTitle(card.title);
    setIsFullView(true);
  };

  const handleBackToGrid = () => {
    setIsFullView(false);
  };

  const renderCardContent = (card) => {
    switch (card.dataType) {
      case 'table':
        return <TableComponent content={card.content} />;
      case 'points':
        return <PointsComponent content={card.content} />;
      case 'graph':
        return <GraphComponent content={card.content} />;
      default:
        return <p className="text-sm mt-1 text-muted-foreground">{card.brief}</p>;
    }
  };

  const renderDetailedContent = () => {
    if (!detailedResponse) return null;
    switch (detailedResponse.dataType) {
      case 'table':
        return <TableComponent content={detailedResponse.content} />;
      case 'points':
        return <PointsComponent content={detailedResponse.content} />;
      case 'graph':
        return <GraphComponent content={detailedResponse.content} />;
      default:
        return <div className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: renderMarkdown(detailedResponse.content) }} />;
    }
  };

  return (
    <>
      <style>{`
        .prose strong { color: hsl(var(--accent-end)); }
        .prose h2 { border-bottom: 1px solid hsl(var(--border)); padding-bottom: 0.5rem; color: hsl(var(--accent-end)); }
      `}</style>

      {/* Main container */}
      <div className="flex flex-col h-screen bg-background text-foreground">
        
        {/* Header Navigation Bar */}
        <header className="sticky top-0 z-50 flex items-center justify-between h-16 px-6 bg-card border-b border-border shadow-sm">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-accent">DecodeX</h1>
            </div>
            <nav className="hidden md:flex space-x-6 text-sm font-medium text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors duration-200">Home</a>
              <a href="#" className="hover:text-foreground transition-colors duration-200">View</a>
              <a href="#" className="hover:text-foreground transition-colors duration-200">Results</a>
              <a href="#" className="hover:text-foreground transition-colors duration-200">Analytics</a>
              <a href="#" className="hover:text-foreground transition-colors duration-200">Dashboard</a>
              <a href="#" className="hover:text-foreground transition-colors duration-200">About</a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-muted-foreground hover:text-foreground transition-colors duration-200">
              <FontAwesomeIcon icon={faSearch} />
            </button>
            <button className="px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary-end transition-smooth">
              Get Started
            </button>
          </div>
        </header>

        {/* Two-column layout */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden p-6 md:p-8">
          
          {/* Left Panel - Chat */}
          <div className="w-full md:w-1/3 flex flex-col p-4 animate-slide-up mb-6 md:mb-0 mr-0 md:mr-8">
            <div className="flex-1 flex flex-col min-h-0">
              <h2 className="text-lg font-semibold mb-4 text-accent border-b border-border pb-2">Chat</h2>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {chatHistory.map((message) => (
                  <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {message.role === 'assistant' ? (
                      <div className="flex items-start space-x-3 w-full animate-fade-in">
                        <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary rounded-full shadow-md animate-pulse-glow">
                          <FontAwesomeIcon icon={faBolt} className="text-primary-foreground text-sm" />
                        </div>
                        <div className="flex-1 rounded-lg bg-card shadow-sm p-3">
                          <div className="font-semibold text-sm text-accent-end">{(message).title}</div>
                          <div className="text-sm text-muted-foreground">{(message).brief}</div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-primary text-primary-foreground rounded-lg p-3 max-w-[80%] shadow-md animate-fade-in">
                        {message.content}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div className="mt-6 flex items-center bg-card rounded-full shadow-md p-2 border border-input">
              <button onClick={() => setIsModalOpen(true)} className="text-muted-foreground hover:text-foreground transition-colors duration-200 p-2 ml-1">
                <FontAwesomeIcon icon={faPlus} />
              </button>
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-foreground placeholder-muted-foreground"
              />
              <button className="text-muted-foreground hover:text-foreground transition-colors duration-200 p-2">
                <FontAwesomeIcon icon={faImage} />
              </button>
              <button className="text-muted-foreground hover:text-foreground transition-colors duration-200 p-2">
                <FontAwesomeIcon icon={faFileAlt} />
              </button>
              <button
                onClick={handleSendMessage}
                className="bg-primary hover:bg-primary-end text-primary-foreground rounded-full p-2.5 transition-smooth ml-2 animate-pulse-glow"
              >
                <FontAwesomeIcon icon={faPaperPlane} />
              </button>
            </div>
          </div>

          {/* Right Panel - Workspace */}
          <div className="w-full md:w-2/3 flex flex-col p-4 border border-border rounded-xl shadow-elegant bg-card animate-slide-up">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
              <div className="flex items-center space-x-2">
                {isFullView && (
                  <button onClick={handleBackToGrid} className="text-muted-foreground hover:text-accent transition-colors duration-200 mr-2">
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </button>
                )}
                <h2 className="text-lg font-semibold text-accent">{isFullView ? detailedResponseTitle : "Workspace"}</h2>
              </div>
              <div className="flex items-center space-x-4 text-muted-foreground">
                <button className="hover:text-accent transition-colors duration-200"><FontAwesomeIcon icon={faShare} title="Share" /></button>
                <button className="hover:text-accent transition-colors duration-200"><FontAwesomeIcon icon={faFileExport} title="Export" /></button>
                <button className="hover:text-accent transition-colors duration-200"><FontAwesomeIcon icon={faVolumeUp} title="Speaker" /></button>
                <button className="hover:text-accent transition-colors duration-200"><FontAwesomeIcon icon={faCopy} title="Copy" /></button>
                <button className="hover:text-accent transition-colors duration-200"><FontAwesomeIcon icon={faEllipsisV} title="More Options" /></button>
              </div>
            </div>
            {isLoading ? (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                <p>Loading...</p>
              </div>
            ) : isFullView ? (
              <div className="flex-1 overflow-y-auto p-4 border border-border rounded-lg bg-secondary">
                {renderDetailedContent()}
              </div>
            ) : isGridVisible ? (
              <div className="grid gap-4 auto-rows-[minmax(120px, auto)] h-full overflow-y-auto" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gridAutoFlow: 'dense' }}>
                {contentCards.map((card, index) => (
                  <div key={index} onClick={() => handleCardClick(card)} className={`bg-secondary p-4 rounded-lg shadow-md cursor-pointer hover:bg-muted transition-colors duration-200 hover-lift ${card.gridSize === 'col-span-2' ? 'md:col-span-2' : ''} ${card.gridSize === 'row-span-2' ? 'md:row-span-2' : ''} ${card.dataType === 'table' || card.dataType === 'graph' ? 'md:col-span-2' : ''}`}>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-lg text-accent-end">{card.title}</h3>
                      <FontAwesomeIcon icon={faEllipsisV} className="text-muted-foreground" />
                    </div>
                    {renderCardContent(card)}
                  </div>
                ))}
              </div>
            ) : (
              <div className="prose dark:prose-invert max-w-full text-foreground overflow-y-auto p-4 animate-fade-in">
                <h2 className="text-lg font-semibold text-accent-end mb-2">Workspace</h2>
                <div dangerouslySetInnerHTML={{ __html: renderMarkdown(detailedResponse) }} />
              </div>
            )}
          </div>
        </div>
      </div>
      <FilterModal isVisible={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default ChatAssist;