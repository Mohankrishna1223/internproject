import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, Legend } from 'recharts';
import { DELAY_DATA } from '../../constants';
import { DelayData } from '../../types';

interface WeatherDataObject {
  data: {
    weather: {
      description: string;
    };
  }[];
}

interface DelayByWeatherChartProps {
  weatherData?: WeatherDataObject | null;
}

const DelayByWeatherChart: React.FC<DelayByWeatherChartProps> = ({ weatherData }) => {
  const chartData = useMemo(() => {
    const baseData = [...DELAY_DATA];
    console.log('Base data:', baseData);
    console.log('Weather data received:', weatherData);
    
    if (weatherData?.data?.[0]?.weather?.description) {
      const weatherCondition = weatherData.data[0].weather.description.toLowerCase();
      console.log('Current weather condition:', weatherCondition);
      
      // Map the current weather condition to one of our predefined categories
      let currentWeather = 'Clear';
      if (weatherCondition.includes('cloud')) {
        currentWeather = 'Clouds';
      } else if (weatherCondition.includes('rain')) {
        currentWeather = 'Rain';
      } else if (weatherCondition.includes('drizzle')) {
        currentWeather = 'Drizzle';
      } else if (weatherCondition.includes('fog') || weatherCondition.includes('mist')) {
        currentWeather = 'Fog';
      } else if (weatherCondition.includes('snow')) {
        currentWeather = 'Snow';
      } else if (weatherCondition.includes('thunder') || weatherCondition.includes('storm')) {
        currentWeather = 'Thunderstorm';
      } else if (weatherCondition.includes('clear') || weatherCondition.includes('sun')) {
        currentWeather = 'Clear';
      }
      
      const processedData = baseData.map(item => ({
        ...item,
        isCurrent: item.weather === currentWeather
      }));
      
      console.log('Processed chart data:', processedData);
      return processedData;
    }

    return baseData;
  }, [weatherData]);

  return (
    <ResponsiveContainer width="100%" height="100%" debounce={1}>
      <BarChart 
        data={chartData} 
        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        barSize={40}
        className="bg-gray-900/50"
      >
        <CartesianGrid 
          strokeDasharray="3 3" 
          stroke="#4A5568" 
          vertical={false}
        />
        <XAxis 
          dataKey="weather" 
          tick={{ fill: '#A0AEC0' }} 
          fontSize={12}
          angle={-45}
          textAnchor="end"
          interval={0}
          height={60}
        />
        <YAxis 
          label={{ 
            value: 'Average Delay (minutes)', 
            angle: -90, 
            position: 'insideLeft', 
            fill: '#A0AEC0',
            offset: 10
          }} 
          tick={{ fill: '#A0AEC0' }}
        />
        <Tooltip
          cursor={false}
          contentStyle={{ 
            backgroundColor: '#1A202C', 
            border: '1px solid #4A5568', 
            color: '#E2E8F0',
            borderRadius: '4px',
            padding: '8px'
          }}
          formatter={(value: number) => {
            // Convert minutes to hours and minutes in 12-hour format
            const hours = Math.floor(value / 60);
            const minutes = value % 60;
            const period = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12; // Convert 0 to 12
            const timeString = `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
            return [timeString, 'Average Delay'];
          }}
        />
        <Bar 
          dataKey="delay" 
          name="Average Delay"
        >
          {chartData.map((entry, index) => (
            <Cell 
              key={`cell-${index}`}
              fill={entry.isCurrent ? '#f87171' : '#22d3ee'}
              stroke={entry.isCurrent ? '#ef4444' : '#0891b2'}
              strokeWidth={entry.isCurrent ? 2 : 1}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default DelayByWeatherChart;
