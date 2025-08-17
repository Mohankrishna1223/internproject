
import React, { useState, useEffect } from 'react';
import Card from './ui/Card';
import DelayByWeatherChart from './charts/DelayByWeatherChart2';
import CongestionPatternChart from './charts/CongestionPatternChart';
import AccidentFrequencyChart from './charts/AccidentFrequencyChart';
import { ChartBarIcon, ChartLineIcon, ShieldExclamationIcon } from './ui/icons';
import { getWeatherData } from '../services/weatherService';
import { getAccidentData } from '../services/accidentService';

interface PerformanceInsightsProps {
  city: string;
}

const PerformanceInsights: React.FC<PerformanceInsightsProps> = ({ city }) => {
  const [weatherData, setWeatherData] = useState<any>(null);
  const [accidentData, setAccidentData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const weather = await getWeatherData(city);
        setWeatherData(weather);
        // TomTom API expects bbox in format: minLon,minLat,maxLon,maxLat
        // The API requires at least 0.005 degrees difference between min and max
        let bbox;
        
        // Set bbox based on city
        switch(city) {
          // US Cities
          case 'New York City':
            bbox = "-74.03,40.70,-73.90,40.85"; // New York
            break;
          case 'Los Angeles':
            bbox = "-118.40,34.00,-118.20,34.10"; // Los Angeles
            break;
          case 'Chicago':
            bbox = "-87.70,41.80,-87.60,41.90"; // Chicago
            break;
          case 'Houston':
            bbox = "-95.50,29.70,-95.30,29.80"; // Houston
            break;
          case 'Phoenix':
            bbox = "-112.10,33.40,-112.00,33.50"; // Phoenix
            break;
          case 'San Francisco':
            bbox = "-122.45,37.75,-122.40,37.80"; // San Francisco
            break;
          case 'Seattle':
            bbox = "-122.35,47.60,-122.30,47.65"; // Seattle
            break;
          case 'Miami':
            bbox = "-80.25,25.75,-80.15,25.85"; // Miami
            break;
          case 'Boston':
            bbox = "-71.10,42.30,-71.00,42.40"; // Boston
            break;
          case 'Dallas':
            bbox = "-96.85,32.75,-96.75,32.85"; // Dallas
            break;
          case 'Philadelphia':
            bbox = "-75.20,39.90,-75.10,40.00"; // Philadelphia
            break;
          case 'Atlanta':
            bbox = "-84.45,33.70,-84.35,33.80"; // Atlanta
            break;
          case 'Denver':
            bbox = "-105.05,39.70,-104.95,39.80"; // Denver
            break;
          
          // Indian Cities
          case 'Mumbai':
            bbox = "72.80,18.90,72.90,19.00"; // Mumbai
            break;
          case 'Delhi':
            bbox = "77.10,28.60,77.20,28.70"; // Delhi
            break;
          case 'Bengaluru':
            bbox = "77.55,12.95,77.65,13.05"; // Bengaluru
            break;
          case 'Hyderabad':
            bbox = "78.40,17.35,78.50,17.45"; // Hyderabad
            break;
          case 'Chennai':
            bbox = "80.20,13.00,80.30,13.10"; // Chennai
            break;
          case 'Kolkata':
            bbox = "88.30,22.50,88.40,22.60"; // Kolkata
            break;
          case 'Pune':
            bbox = "73.80,18.50,73.90,18.60"; // Pune
            break;
          
          default:
            bbox = "-122.45,37.75,-122.40,37.80"; // Default to San Francisco
        }
        const accidents = await getAccidentData(bbox);
        setAccidentData(accidents);
      } catch (error) {
        console.error("Failed to fetch performance data", error);
      }
    };

    fetchData();
  }, [city]);

  return (
    <section>
      <h2 style={{fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center', color: '#e2e8f0'}}>Historical Performance Insights for {city}</h2>
      <div className="grid">
      
        <Card>
          <h3 style={{fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}><ChartBarIcon style={{width: '1.5rem', height: '1.5rem', color: '#22d3ee'}} />Average Transport Delay by Weather</h3>
          <div style={{height: '18rem'}}>
            {weatherData && <DelayByWeatherChart weatherData={weatherData} />}
          </div>
        </Card>
        <Card>
          <h3 style={{fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}><ShieldExclamationIcon style={{width: '1.5rem', height: '1.5rem', color: '#22d3ee'}} />Accident Frequency by Weather</h3>
          <div style={{height: '18rem'}}>
            <AccidentFrequencyChart data={accidentData} />
          </div>
        </Card>
        <Card className="lg:col-span-2">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><ChartLineIcon className="w-6 h-6 text-cyan-400" />Traffic Congestion Patterns by Weather</h3>
          <p className="text-sm text-gray-400 mb-4">Congestion is shown as a multiplier of free-flow travel time.</p>
          <div className="h-80">
            <CongestionPatternChart data={weatherData} />
          </div>
        </Card>
      </div>
    </section>
  );
};

export default PerformanceInsights;