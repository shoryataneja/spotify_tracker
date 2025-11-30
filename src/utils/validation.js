// Input validation utilities
export const validateArtistName = (name) => {
  if (!name || typeof name !== 'string') {
    return { isValid: false, error: 'Artist name is required' };
  }

  const trimmed = name.trim();
  
  if (trimmed.length === 0) {
    return { isValid: false, error: 'Artist name cannot be empty' };
  }

  if (trimmed.length > 100) {
    return { isValid: false, error: 'Artist name is too long' };
  }

  // Check for potentially harmful characters
  const dangerousChars = /<script|javascript:|data:|vbscript:/i;
  if (dangerousChars.test(trimmed)) {
    return { isValid: false, error: 'Invalid characters in artist name' };
  }

  return { isValid: true, sanitized: trimmed };
};

export const sanitizeInput = (input) => {
  if (!input || typeof input !== 'string') return '';
  
  return input
    .trim()
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/data:/gi, '')
    .replace(/vbscript:/gi, '');
};

export const validateUrl = (url) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && 
           (parsed.hostname === 'api.spotify.com' || 
            parsed.hostname === 'accounts.spotify.com');
  } catch {
    return false;
  }
};