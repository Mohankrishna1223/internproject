const BASE_URL = 'https://api.weatherbit.io/v2.0/current';
const API_KEY = import.meta.env.VITE_WEATHERBIT_API_KEY;

// Default coordinates for Indian districts that might not be found directly
const districtCoordinates: { [key: string]: { lat: number; lon: number } } = {
  // Andhra Pradesh Districts
  "Alluri Sitharama Raju": { lat: 17.9339, lon: 82.7500 },
  "Anakapalli": { lat: 17.6900, lon: 83.0050 },
  "Parvathipuram Manyam": { lat: 18.7837, lon: 83.4250 },
  "Dr. B. R. Ambedkar Konaseema": { lat: 16.5833, lon: 82.0000 },
  "East Godavari": { lat: 16.9891, lon: 82.2475 },
  "Eluru": { lat: 16.7107, lon: 81.0952 },
  "Guntur": { lat: 16.3067, lon: 80.4365 },
  "Kakinada": { lat: 16.9891, lon: 82.2475 },
  "Krishna": { lat: 16.6100, lon: 80.7214 },
  "NTR": { lat: 16.5062, lon: 80.6480 },
  "Palnadu": { lat: 16.3655, lon: 79.9946 },
  "Prakasam": { lat: 15.5057, lon: 79.5037 },
  "Sri Potti Sriramulu Nellore": { lat: 14.4426, lon: 79.9865 },
  "West Godavari": { lat: 16.9174, lon: 81.3399 },
  "Ananthapuramu": { lat: 14.6819, lon: 77.6006 },
  "Annamayya": { lat: 14.4673, lon: 78.4837 },
  "Chittoor": { lat: 13.2172, lon: 79.1003 },
  "YSR Kadapa": { lat: 14.4673, lon: 78.8242 },
  "Kurnool": { lat: 15.8281, lon: 78.0373 },
  "Nandyal": { lat: 15.4777, lon: 78.4837 },
  "Sri Sathya Sai": { lat: 14.1707, lon: 77.7707 },
  "Tirupati": { lat: 13.6288, lon: 79.4192 },
  "Srikakulam": { lat: 18.2949, lon: 83.8938 },
  "Visakhapatnam": { lat: 17.6868, lon: 83.2185 },
  "Vizianagaram": { lat: 18.1067, lon: 83.3975 }
};

interface WeatherResponse {
  data: Array<{
    city_name: string;
    weather: {
      description: string;
      code: number;
    };
    temp: number;
    rh: number; // relative humidity
    wind_spd: number;
  }>;
}

export const getWeatherData = async (district: string): Promise<WeatherResponse> => {
  try {
    if (!API_KEY) {
      throw new Error('Weather API key is not configured');
    }

    console.log('Fetching weather for:', district);

    // Always use coordinates if available
    if (districtCoordinates[district]) {
      const { lat, lon } = districtCoordinates[district];
      const url = `${BASE_URL}?lat=${lat}&lon=${lon}&key=${API_KEY}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data for the district');
      }

      const data = await response.json();
      console.log('Weather data received:', data);
      return data;
    }

    // Try with district name if no coordinates are found
    const url = `${BASE_URL}?city=${encodeURIComponent(district)}&key=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      // If district not found, use nearest major city's coordinates
      const nearestCity = {
        lat: 17.6868,
        lon: 83.2185, // Visakhapatnam coordinates as default
      };

      const fallbackUrl = `${BASE_URL}?lat=${nearestCity.lat}&lon=${nearestCity.lon}&key=${API_KEY}`;
      const fallbackResponse = await fetch(fallbackUrl);

      if (!fallbackResponse.ok) {
        throw new Error('Failed to fetch weather data');
      }

      const data = await fallbackResponse.json();
      console.log('Weather data received from nearest city:', data);
      return data;
    }

    const data = await response.json();
    console.log('Weather data received:', data);
    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};