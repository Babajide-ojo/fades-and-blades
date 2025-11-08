/**
 * Handles API errors and provides user-friendly error messages
 * @param {Error} error - The error object from a failed API request
 * @returns {string} - User-friendly error message
 */
export const handleApiError = (error) => {
  // Check if error is a response error (from fetch/axios)
  if (error.response || error.message) {
    const errorMessage = error.response?.data?.message || error.message || 'An unexpected error occurred';
    
    // Handle Redis OOM errors
    if (errorMessage.includes('OOM') || errorMessage.includes('maxmemory')) {
      return 'Service temporarily unavailable. Please try again in a moment.';
    }
    
    // Handle network errors
    if (errorMessage.includes('Network') || errorMessage.includes('fetch')) {
      return 'Unable to connect to the server. Please check your internet connection.';
    }
    
    // Handle generic server errors
    if (error.response?.status >= 500) {
      return 'Server error. Please try again later.';
    }
    
    // Return the error message for other cases
    return errorMessage;
  }
  
  return 'An unexpected error occurred. Please try again.';
};

/**
 * Wrapper for fetch requests with error handling
 * @param {string} url - The API endpoint URL
 * @param {object} options - Fetch options (method, headers, body, etc.)
 * @returns {Promise} - The fetch promise with error handling
 */
export const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const error = new Error(errorData.message || `HTTP error! status: ${response.status}`);
      error.response = { status: response.status, data: errorData };
      throw error;
    }
    
    return await response.json();
  } catch (error) {
    // Log the error for debugging
    console.error('API Request Error:', error);
    
    // Re-throw with handled message
    error.friendlyMessage = handleApiError(error);
    throw error;
  }
};



