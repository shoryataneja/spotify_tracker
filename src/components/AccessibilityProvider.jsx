import { createContext, useContext, useEffect, useState } from 'react';

const AccessibilityContext = createContext();

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};

const AccessibilityProvider = ({ children }) => {
  const [announcements, setAnnouncements] = useState([]);
  const [focusedElement, setFocusedElement] = useState(null);

  const announce = (message, priority = 'polite') => {
    const id = Date.now();
    setAnnouncements(prev => [...prev, { id, message, priority }]);
    
    // Remove announcement after it's been read
    setTimeout(() => {
      setAnnouncements(prev => prev.filter(a => a.id !== id));
    }, 1000);
  };

  const focusElement = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.focus();
      setFocusedElement(element);
    }
  };

  useEffect(() => {
    // Handle keyboard navigation
    const handleKeyDown = (e) => {
      // Skip to main content with Alt+M
      if (e.altKey && e.key === 'm') {
        e.preventDefault();
        focusElement('main');
        announce('Skipped to main content');
      }
      
      // Skip to search with Alt+S
      if (e.altKey && e.key === 's') {
        e.preventDefault();
        focusElement('input[type="text"]');
        announce('Focused on search input');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AccessibilityContext.Provider value={{ announce, focusElement }}>
      {children}
      
      {/* Screen reader announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcements
          .filter(a => a.priority === 'polite')
          .map(a => <div key={a.id}>{a.message}</div>)
        }
      </div>
      
      <div className="sr-only" aria-live="assertive" aria-atomic="true">
        {announcements
          .filter(a => a.priority === 'assertive')
          .map(a => <div key={a.id}>{a.message}</div>)
        }
      </div>
      
      {/* Skip links */}
      <div className="skip-links">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <a href="#search" className="skip-link">
          Skip to search
        </a>
      </div>
    </AccessibilityContext.Provider>
  );
};

export default AccessibilityProvider;