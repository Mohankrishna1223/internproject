const API_KEY = import.meta.env.VITE_TOMTOM_API_KEY;
const BASE_URL = 'https://api.tomtom.com/traffic/services/5/incidentDetails';

export const getAccidentData = async (bbox: string) => {
  try {
    // Check if API key is available
    if (!API_KEY) {
      console.warn('TomTom API key is not set. Using mock data.');
      return getMockAccidentData();
    }
    
    // Format for v5 API: key, bbox, fields, language parameters
    const response = await fetch(`${BASE_URL}?key=${API_KEY}&bbox=${bbox}&fields={incidents{type,geometry{type,coordinates},properties{iconCategory}}}&language=en-US`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`TomTom API error (${response.status}):`, errorText);
      throw new Error(`Failed to fetch accident data: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching accident data:', error);
    // Fallback to mock data in case of errors
    return getMockAccidentData();
  }
};

// Provide mock data for development or when API fails
const getMockAccidentData = () => {
  return {
    incidents: [
      { id: 'mock1', type: 'accident', delay: 15, location: { description: 'Main St & 1st Ave' } },
      { id: 'mock2', type: 'accident', delay: 8, location: { description: 'Highway 101 North' } },
      { id: 'mock3', type: 'accident', delay: 22, location: { description: 'Downtown Area' } }
    ]
  };
};