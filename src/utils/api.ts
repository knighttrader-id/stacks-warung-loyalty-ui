// API utility functions for better error handling

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export const safeApiCall = async <T = unknown>(
  url: string,
  options?: RequestInit
): Promise<ApiResponse<T>> => {
  try {
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log('Making API call to:', url);
    }
    
    const response = await fetch(url, options);
    
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log('API Response status:', response.status, response.statusText);
    }
    
    if (!response.ok) {
      const errorText = await response.text();
      if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
        console.warn('API Error Response:', errorText);
      }
      
      return {
        success: false,
        error: `API Error: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ''}`
      };
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const textResponse = await response.text();
      if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
        console.warn('Non-JSON response:', textResponse);
      }
      
      return {
        success: false,
        error: 'API returned non-JSON response'
      };
    }

    const data = await response.json();
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log('API Success Response:', data);
    }
    
    return {
      success: true,
      data
    };
  } catch (error) {
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.warn('API Call Error:', error);
    }
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown API error'
    };
  }
};

export const parseContractResponse = (response: unknown) => {
  if (!response || typeof response !== 'object' || !('result' in response)) {
    return null;
  }

  const responseObj = response as { result?: { type?: string; value?: unknown } };
  
  if (!responseObj.result) {
    return null;
  }

  // Handle different response types
  if (responseObj.result.type === 'ok') {
    return responseObj.result.value;
  }

  if (responseObj.result.type === 'error') {
    throw new Error(`Contract error: ${responseObj.result.value}`);
  }

  return responseObj.result;
};
