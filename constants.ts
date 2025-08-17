
import { DelayData, CongestionData, AccidentData } from './types';

export const CITIES: string[] = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'San Francisco', 'Seattle'];

export const WEATHER_CONDITIONS: string[] = ['Clear', 'Clouds', 'Rain', 'Drizzle', 'Fog', 'Snow', 'Thunderstorm'];

export const DELAY_DATA: DelayData[] = [
  { weather: 'Clear', delay: 5 },
  { weather: 'Clouds', delay: 8 },
  { weather: 'Rain', delay: 25 },
  { weather: 'Drizzle', delay: 15 },
  { weather: 'Fog', delay: 30 },
  { weather: 'Snow', delay: 45 },
  { weather: 'Thunderstorm', delay: 55 },
];

export const CONGESTION_DATA: CongestionData[] = [
    { hour: 5, Clear: 1.05, Clouds: 1.08, Rain: 1.15, Snow: 1.25 },
    { hour: 6, Clear: 1.12, Clouds: 1.18, Rain: 1.35, Snow: 1.5 },
    { hour: 7, Clear: 1.4, Clouds: 1.5, Rain: 1.8, Snow: 2.2 },
    { hour: 8, Clear: 1.5, Clouds: 1.6, Rain: 2.1, Snow: 2.6 },
    { hour: 9, Clear: 1.35, Clouds: 1.45, Rain: 1.9, Snow: 2.4 },
    { hour: 10, Clear: 1.2, Clouds: 1.25, Rain: 1.6, Snow: 2.0 },
    { hour: 14, Clear: 1.15, Clouds: 1.2, Rain: 1.5, Snow: 1.9 },
    { hour: 15, Clear: 1.25, Clouds: 1.35, Rain: 1.7, Snow: 2.1 },
    { hour: 16, Clear: 1.45, Clouds: 1.55, Rain: 2.0, Snow: 2.5 },
    { hour: 17, Clear: 1.55, Clouds: 1.65, Rain: 2.2, Snow: 2.8 },
    { hour: 18, Clear: 1.4, Clouds: 1.5, Rain: 2.0, Snow: 2.6 },
    { hour: 19, Clear: 1.25, Clouds: 1.3, Rain: 1.7, Snow: 2.2 },
];

export const indianStates = {
  "Andhra Pradesh": [
    "Alluri Sitharama Raju",
    "Anakapalli",
    "Parvathipuram Manyam",
    "Srikakulam",
    "Visakhapatnam",
    "Vizianagaram",
    "Bapatla",
    "Dr. B. R. Ambedkar Konaseema",
    "East Godavari",
    "Eluru",
    "Guntur",
    "Kakinada",
    "Krishna",
    "NTR",
    "Palnadu",
    "Prakasam",
    "Sri Potti Sriramulu Nellore",
    "West Godavari",
    "Ananthapuramu",
    "Annamayya",
    "Chittoor",
    "YSR Kadapa",
    "Kurnool",
    "Nandyal",
    "Sri Sathya Sai",
    "Tirupati"
  ],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
  "Karnataka": ["Bengaluru", "Mysuru", "Hubli"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra"],
  "Delhi": ["New Delhi"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode"],
  "West Bengal": ["Kolkata", "Siliguri", "Durgapur"],
  "Punjab": ["Chandigarh", "Amritsar", "Ludhiana"],
  "Haryana": ["Gurugram", "Faridabad", "Panipat"],
  "Bihar": ["Patna", "Gaya", "Muzaffarpur"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela"],
  "Assam": ["Guwahati", "Silchar", "Dibrugarh"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Nainital"],
  "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala"],
  "Goa": ["Panaji", "Margao", "Vasco da Gama"]
};

export const usStates = {
  "New York": ["New York City", "Buffalo", "Rochester"],
  "California": ["Los Angeles", "San Francisco", "San Diego"],
  "Illinois": ["Chicago", "Springfield", "Peoria"],
  "Texas": ["Houston", "Austin", "Dallas"],
  "Arizona": ["Phoenix", "Tucson", "Scottsdale"],
  "Washington": ["Seattle", "Spokane", "Tacoma"],
  "Florida": ["Miami", "Orlando", "Tampa"],
  "Massachusetts": ["Boston", "Cambridge", "Worcester"],
  "Pennsylvania": ["Philadelphia", "Pittsburgh", "Harrisburg"],
  "Ohio": ["Columbus", "Cleveland", "Cincinnati"],
  "Michigan": ["Detroit", "Grand Rapids", "Ann Arbor"],
  "Georgia": ["Atlanta", "Savannah", "Augusta"],
  "North Carolina": ["Charlotte", "Raleigh", "Durham"],
  "New Jersey": ["Newark", "Jersey City", "Trenton"],
  "Virginia": ["Richmond", "Virginia Beach", "Arlington"],
  "Colorado": ["Denver", "Colorado Springs", "Boulder"],
  "Oregon": ["Portland", "Eugene", "Salem"],
  "Minnesota": ["Minneapolis", "Saint Paul", "Rochester"],
  "Tennessee": ["Nashville", "Memphis", "Knoxville"],
  "Wisconsin": ["Milwaukee", "Madison", "Green Bay"]
};


export const ACCIDENT_DATA: AccidentData[] = [
  { weather: 'Clear', accidents: 1200 },
  { weather: 'Clouds', accidents: 1500 },
  { weather: 'Rain', accidents: 4500 },
  { weather: 'Drizzle', accidents: 2500 },
  { weather: 'Fog', accidents: 3800 },
  { weather: 'Snow', accidents: 6000 },
  { weather: 'Thunderstorm', accidents: 5200 },
];