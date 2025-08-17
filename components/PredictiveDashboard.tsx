
import React, { useState, useEffect } from 'react';
import { DELAY_DATA, indianStates } from '../constants';
import { getWeatherData } from '../services/weatherService';
import Card from './ui/Card';
import { ArrowPathIcon } from './ui/icons';
import DelayByWeatherChart from './charts/DelayByWeatherChart2';

interface PredictiveDashboardProps {
  city?: string;
}

const PredictiveDashboard: React.FC<PredictiveDashboardProps> = ({ city }) => {
  const [selectedState, setSelectedState] = useState<string>("");
  const [districtOptions, setDistrictOptions] = useState<string[]>([]);
  const [statesList, setStatesList] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('08:00');
  const [selectedPlace, setSelectedPlace] = useState<string>('');
  const [selectedResult, setSelectedResult] = useState<{
    weather: string;
    delay: number;
    risk: 'Low' | 'Moderate' | 'High' | 'Very High';
    location: {
      state: string;
      district: string;
    };
  } | null>(null);

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const state = e.target.value;
    setSelectedState(state);
    setSelectedPlace("");
    setSelectedResult(null);
    setDistrictOptions(indianStates[state] || []);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedTime(e.target.value);
  };

  const handlePlaceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPlace(e.target.value);
    setSelectedResult(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedState || !selectedPlace) {
      setError('Please select both state and district');
      return;
    }
    
    setIsSubmitting(true);
    setError('');
    
    try {
      const weatherData = await getWeatherData(selectedPlace);
      
      if (!weatherData.data?.[0]) {
        throw new Error('No weather data available for this location');
      }

      // Add location context to the error message if needed
      const actualCity = weatherData.data[0].city_name;
      const usingNearbyStation = actualCity !== selectedPlace;
      
      if (usingNearbyStation) {
        console.log(`Note: Weather data is from nearest weather station in ${actualCity}`);
      }
      
      let weatherCondition = weatherData.data[0].weather.description;
      
      // Map the API weather condition to our defined categories
      if (weatherCondition.toLowerCase().includes('cloud')) {
        weatherCondition = 'Clouds';
      } else if (weatherCondition.toLowerCase().includes('rain')) {
        weatherCondition = 'Rain';
      } else if (weatherCondition.toLowerCase().includes('drizzle')) {
        weatherCondition = 'Drizzle';
      } else if (weatherCondition.toLowerCase().includes('fog') || weatherCondition.toLowerCase().includes('mist')) {
        weatherCondition = 'Fog';
      } else if (weatherCondition.toLowerCase().includes('snow')) {
        weatherCondition = 'Snow';
      } else if (weatherCondition.toLowerCase().includes('thunder') || weatherCondition.toLowerCase().includes('storm')) {
        weatherCondition = 'Thunderstorm';
      } else {
        weatherCondition = 'Clear';
      }
      
      const baseDelay = DELAY_DATA.find(d => d.weather === weatherCondition)?.delay || 5;
      const [hours] = selectedTime.split(':').map(Number);
      
      let timeMultiplier = 1;
      if (hours >= 7 && hours <= 9) timeMultiplier = 1.5;
      if (hours >= 16 && hours <= 18) timeMultiplier = 1.4;
      
      const finalDelay = Math.round(baseDelay * timeMultiplier);
      let risk: 'Low' | 'Moderate' | 'High' | 'Very High' = 'Low';
      if (finalDelay > 40) risk = 'Very High';
      else if (finalDelay > 25) risk = 'High';
      else if (finalDelay > 10) risk = 'Moderate';
      
      setSelectedResult({
        weather: weatherCondition,
        delay: finalDelay,
        risk,
        location: {
          state: selectedState,
          district: selectedPlace
        }
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
      setError(`${errorMessage}. Please try again.`);
      console.error('Weather fetch error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    setStatesList(Object.keys(indianStates));
  }, []);
  
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center text-gray-200">Commute Delay & Weather by District</h2>
      
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <h3 className="text-xl font-semibold mb-4 text-gray-200">Predict Commute Delay</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-300 mb-1">
                Time (24-hour format)
              </label>
              <input 
                type="time" 
                id="time" 
                name="time" 
                value={selectedTime} 
                onChange={handleTimeChange} 
                className="bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 text-white p-2 w-full" 
              />
            </div>

            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-300 mb-1">
                State
              </label>
              <select 
                id="state" 
                name="state" 
                value={selectedState} 
                onChange={handleStateChange} 
                className="bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 text-white p-2 w-full"
              >
                <option value="">Select State</option>
                {statesList.map((state, idx) => (
                  <option key={state + '-' + idx} value={state}>{state}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="place" className="block text-sm font-medium text-gray-300 mb-1">
                District
              </label>
              <select 
                id="place" 
                name="place" 
                value={selectedPlace} 
                onChange={handlePlaceChange} 
                className="bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 text-white p-2 w-full" 
                disabled={!selectedState}
              >
                <option value="">Select District</option>
                {districtOptions.map((district, idx) => (
                  <option key={district + '-' + idx} value={district}>{district}</option>
                ))}
              </select>
            </div>

            <div className="mt-4 md:mt-6">
              <button
                type="submit"
                disabled={isSubmitting || !selectedState || !selectedPlace}
                className={`px-4 py-2 rounded-md text-white font-medium w-full
                  ${isSubmitting || !selectedState || !selectedPlace
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-cyan-600 hover:bg-cyan-700'
                  }`}
              >
                {isSubmitting ? (
                  <>
                    <ArrowPathIcon className="w-5 h-5 inline animate-spin mr-2" />
                    Loading...
                  </>
                ) : (
                  'Get Weather & Delay Info'
                )}
              </button>
            </div>

            {selectedResult && (
              <div className="mt-6">
                <div className="p-4 mb-6 bg-gray-800/50 rounded-lg border border-gray-700">
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">
                    Result for {selectedResult.location.state} - {selectedResult.location.district}
                    {city ? ` - ${city}` : ''}
                  </h3>
                  <p className="text-gray-300">
                    Weather: <span className="font-bold">{selectedResult.weather}</span>
                  </p>
                  <p className="text-gray-300">
                    Expected Delay: <span className="font-bold">{selectedResult.delay} minutes</span>
                  </p>
                  <p className="text-gray-300 text-sm mt-1">
                    This means your usual commute time will increase by {selectedResult.delay} minutes due to current weather conditions
                  </p>
                  <p className="text-gray-300 mt-3">
                    Commute Risk Level: <span className="font-bold">{selectedResult.risk}</span>
                  </p>
                </div>

                <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">Average Transport Delay by Weather</h3>
                  <div className="h-[400px] mt-4">
                    <DelayByWeatherChart 
                      weatherData={{ 
                        data: [{ 
                          weather: { description: selectedResult.weather }
                        }] 
                      }} 
                    />
                  </div>
                  <p className="text-sm text-gray-400 mt-4 text-center">
                    * Current weather condition ({selectedResult.weather}) highlighted in red
                  </p>
                </div>
              </div>
            )}
          </form>
        </Card>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-900/50 text-red-300 border border-red-700 rounded-md">
          {error}
        </div>
      )}
    </div>
  );
};

export default PredictiveDashboard;