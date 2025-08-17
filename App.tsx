
import React, { useState } from 'react';
import Header from './components/Header';
import PerformanceInsights from './components/PerformanceInsights';
import PredictiveDashboard from './components/PredictiveDashboard';
import { indianStates, usStates } from './constants';

function App() {
  const [selectedRegion, setSelectedRegion] = useState('India');
  const [selectedState, setSelectedState] = useState(Object.keys(indianStates)[0]);
  const [selectedCity, setSelectedCity] = useState(indianStates[selectedState][0]);
  
  const states = selectedRegion === 'India' ? indianStates : usStates;

  return (
    <div style={{backgroundColor: '#1a202c', minHeight: '100vh', color: '#e2e8f0', fontFamily: 'sans-serif'}}>
      <main style={{maxWidth: '1200px', margin: '0 auto', padding: '1rem'}}>
        <Header 
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          selectedState={selectedState} 
          setSelectedState={setSelectedState} 
          selectedCity={selectedCity} 
          setSelectedCity={setSelectedCity} 
        />
        <div style={{marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '3rem'}}>
          <PerformanceInsights city={selectedCity} />
          <PredictiveDashboard city={selectedCity} />
        </div>
         <footer style={{textAlign: 'center', marginTop: '3rem', padding: '1rem 0', color: '#718096', fontSize: '0.875rem'}}>
          <p>Powered by React, Tailwind CSS, and the Weatherbit and TomTom APIs. All data is real-time.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;