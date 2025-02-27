// src/api/requests.js

export const fetchRequest = async (endpoint, method = "GET", body = null, customHeaders = {}) => {
    const options = {
      method,
      credentials: "include",  // Send cookies with the request
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`,  // Add Bearer token
        ...customHeaders,  // Allow custom headers to be added if needed
      },
    };
  
    // Add body to request if provided
    if (body) options.body = JSON.stringify(body);
  
    try {
      const res = await fetch(`${API_BASE_URL}${endpoint}`, options);
      return await handleResponse(res);
    } catch (error) {
      console.error("Request failed:", error);
      throw error; // Re-throw error after logging it for debugging purposes
    }
  };
  