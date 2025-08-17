
import React from 'react';
import { CloudIcon } from './ui/icons';
import { indianStates, usStates } from '../constants';

interface HeaderProps {
  selectedState: string;
  setSelectedState: (state: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  selectedRegion?: string;
  setSelectedRegion?: (region: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  selectedState, 
  setSelectedState, 
  selectedCity, 
  setSelectedCity, 
  selectedRegion = 'India', 
  setSelectedRegion = () => {}
}) => {
  const states = selectedRegion === 'India' ? indianStates : usStates;
  
  const handleRegionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const region = event.target.value;
    setSelectedRegion(region);
    const newStates = region === 'India' ? indianStates : usStates;
    const firstState = Object.keys(newStates)[0];
    setSelectedState(firstState);
    setSelectedCity(newStates[firstState][0]);
  };
  const handleStateChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const state = event.target.value;
    setSelectedState(state);
    setSelectedCity(states[state][0]);
  };

  const handleCityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCity(event.target.value);
  };

  return (
    <header style={{textAlign: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '0.5rem'}}>
        <CloudIcon style={{width: '3rem', height: '3rem', color: '#22d3ee'}} />
        <h1 style={{fontSize: '2.25rem', fontWeight: 'bold', background: 'linear-gradient(to right, #22d3ee, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
          Commute & Productivity Analyzer
        </h1>
      </div>
      <p style={{maxWidth: '48rem', margin: '0 auto', color: '#a0aec0'}}>
        Explore historical data and get AI-powered predictions on how weather impacts your daily commute and productivity.
      </p>
      <div style={{marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '1rem'}}>
        <select
          value={selectedRegion}
          onChange={handleRegionChange}
          style={{backgroundColor: '#2d3748', border: '1px solid #4a5568', borderRadius: '0.375rem', padding: '0.5rem 0.75rem', color: 'white'}}
        >
          <option value="India">India</option>
          <option value="US">United States</option>
        </select>
        <select
          value={selectedState}
          onChange={handleStateChange}
          style={{backgroundColor: '#2d3748', border: '1px solid #4a5568', borderRadius: '0.375rem', padding: '0.5rem 0.75rem', color: 'white'}}
        >
          {Object.keys(states).map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
        <select
          value={selectedCity}
          onChange={handleCityChange}
          style={{backgroundColor: '#2d3748', border: '1px solid #4a5568', borderRadius: '0.375rem', padding: '0.5rem 0.75rem', color: 'white'}}
        >
          {states[selectedState].map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};

export default Header;