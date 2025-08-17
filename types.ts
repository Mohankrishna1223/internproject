
export interface DelayData {
  weather: string;
  delay: number;
  isCurrent?: boolean;
}

export interface CongestionData {
  hour: number;
  Clear: number;
  Clouds: number;
  Rain: number;
  Snow: number;
}

export interface AccidentData {
  weather: string;
  accidents: number;
}

export interface PredictionInput {
  city: string;
  time: string;
  weather: string;
}

export interface PredictionResult {
    delay: number;
    risk: 'Low' | 'Moderate' | 'High' | 'Very High';
}

export interface WeatherResult {
    weather: string;
    delay: number;
    risk: 'Low' | 'Moderate' | 'High' | 'Very High';
}
