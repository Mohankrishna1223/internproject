
import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { CONGESTION_DATA } from '../../constants';
import { CongestionData } from '../../types';

interface CongestionPatternChartProps {
  data: any;
}

const CongestionPatternChart: React.FC<CongestionPatternChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={processWeatherData(data) || CONGESTION_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
        <XAxis dataKey="hour" unit=":00" tick={{ fill: '#A0AEC0' }} fontSize={12} />
        <YAxis label={{ value: 'Congestion Multiplier', angle: -90, position: 'insideLeft', fill: '#A0AEC0' }} tick={{ fill: '#A0AEC0' }} />
        <Tooltip
          cursor={{ stroke: '#4A5568', strokeWidth: 1 }}
          contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }}
        />
        <Legend wrapperStyle={{ color: '#E2E8F0' }}/>
        <Line type="monotone" dataKey="Clear" stroke="#34d399" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Clouds" stroke="#fbbf24" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Rain" stroke="#60a5fa" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Snow" stroke="#f8fafc" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
};

// Process weather data from API to match the expected format for the chart
const processWeatherData = (weatherData: any): CongestionData[] | null => {
  if (!weatherData || !weatherData.data || !weatherData.data.length) {
    return null;
  }
  
  // In a real app, you would process the actual weather data
  // For now, we'll just return the mock data
  return CONGESTION_DATA;
};

export default CongestionPatternChart;
