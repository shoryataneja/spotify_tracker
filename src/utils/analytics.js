// Simple analytics utility for tracking user interactions
class Analytics {
  constructor() {
    this.events = [];
    this.sessionId = this.generateSessionId();
    this.startTime = Date.now();
  }

  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  track(eventName, properties = {}) {
    const event = {
      name: eventName,
      properties: {
        ...properties,
        sessionId: this.sessionId,
        timestamp: Date.now(),
        url: window.location.href,
        userAgent: navigator.userAgent
      }
    };

    this.events.push(event);
    
    // Log to console in development
    if (import.meta.env.DEV) {
      console.log('Analytics Event:', event);
    }
  }

  trackPageView(pageName) {
    this.track('page_view', {
      page: pageName,
      referrer: document.referrer
    });
  }

  trackSearch(query, resultsFound) {
    this.track('search', {
      query,
      resultsFound,
      queryLength: query.length
    });
  }

  trackArtistView(artistName, artistId) {
    this.track('artist_view', {
      artistName,
      artistId
    });
  }

  trackAlbumClick(albumName, artistName) {
    this.track('album_click', {
      albumName,
      artistName
    });
  }

  trackError(errorMessage, errorCode) {
    this.track('error', {
      message: errorMessage,
      code: errorCode
    });
  }

  trackPerformance(metricName, value, unit = 'ms') {
    this.track('performance', {
      metric: metricName,
      value,
      unit
    });
  }

  trackApiCall(endpoint, duration, success) {
    this.track('api_call', {
      endpoint,
      duration,
      success
    });
  }
}

export const analytics = new Analytics();