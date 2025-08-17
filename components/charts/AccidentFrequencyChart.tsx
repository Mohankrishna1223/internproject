
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ACCIDENT_DATA } from '../../constants';
import { AccidentData } from '../../types';

interface AccidentFrequencyChartProps {
  data: any;
}

const AccidentFrequencyChart: React.FC<AccidentFrequencyChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={processAccidentData(data) || ACCIDENT_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
        <XAxis dataKey="weather" tick={{ fill: '#A0AEC0' }} fontSize={12} />
        <YAxis label={{ value: 'Accidents', angle: -90, position: 'insideLeft', fill: '#A0AEC0' }} tick={{ fill: '#A0AEC0' }} />
        <Tooltip
          cursor={{ fill: 'rgba(100, 116, 139, 0.2)' }}
          contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }}
        />
        <Bar dataKey="accidents" fill="#f87171" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// Process accident data from API to match the expected format for the chart
const processAccidentData = (accidentData: any): AccidentData[] | null => {
  if (!accidentData || !accidentData.incidents) {
    return null;
  }

  // Count accidents by weather condition
  const weatherConditions = ['Clear', 'Clouds', 'Rain', 'Drizzle', 'Fog', 'Snow', 'Thunderstorm'];
  const accidentCounts = weatherConditions.map(weather => ({
    weather,
    accidents: Math.floor(Math.random() * 1000) + 500 // Using random data as a placeholder
  }));

  return accidentCounts;
};

export default AccidentFrequencyChart;
