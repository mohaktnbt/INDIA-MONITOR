import type { IndianState } from '../types';

export const INDIA_CENTER: [number, number] = [78.9629, 20.5937]; // [lng, lat]
export const INDIA_CENTER_LAT = 20.5937;
export const INDIA_CENTER_LNG = 78.9629;

export const INDIA_BBOX = {
  west: 68.1766,
  south: 6.5546,
  east: 97.4025,
  north: 35.6745,
} as const;

export const INDIA_TIMEZONE = 'Asia/Kolkata';
export const IST_OFFSET_HOURS = 5.5;
export const CURRENCY_SYMBOL = '₹';

export const INDIAN_STATES: IndianState[] = [
  { code: 'AP', name: 'Andhra Pradesh', nameHindi: 'आंध्र प्रदेश', capital: 'Amaravati', type: 'state', lat: 15.9129, lng: 79.7400 },
  { code: 'AR', name: 'Arunachal Pradesh', nameHindi: 'अरुणाचल प्रदेश', capital: 'Itanagar', type: 'state', lat: 28.2180, lng: 94.7278 },
  { code: 'AS', name: 'Assam', nameHindi: 'असम', capital: 'Dispur', type: 'state', lat: 26.2006, lng: 92.9376 },
  { code: 'BR', name: 'Bihar', nameHindi: 'बिहार', capital: 'Patna', type: 'state', lat: 25.0961, lng: 85.3131 },
  { code: 'CT', name: 'Chhattisgarh', nameHindi: 'छत्तीसगढ़', capital: 'Raipur', type: 'state', lat: 21.2787, lng: 81.8661 },
  { code: 'GA', name: 'Goa', nameHindi: 'गोवा', capital: 'Panaji', type: 'state', lat: 15.2993, lng: 74.1240 },
  { code: 'GJ', name: 'Gujarat', nameHindi: 'गुजरात', capital: 'Gandhinagar', type: 'state', lat: 22.2587, lng: 71.1924 },
  { code: 'HR', name: 'Haryana', nameHindi: 'हरियाणा', capital: 'Chandigarh', type: 'state', lat: 29.0588, lng: 76.0856 },
  { code: 'HP', name: 'Himachal Pradesh', nameHindi: 'हिमाचल प्रदेश', capital: 'Shimla', type: 'state', lat: 31.1048, lng: 77.1734 },
  { code: 'JH', name: 'Jharkhand', nameHindi: 'झारखंड', capital: 'Ranchi', type: 'state', lat: 23.6102, lng: 85.2799 },
  { code: 'KA', name: 'Karnataka', nameHindi: 'कर्नाटक', capital: 'Bengaluru', type: 'state', lat: 15.3173, lng: 75.7139 },
  { code: 'KL', name: 'Kerala', nameHindi: 'केरल', capital: 'Thiruvananthapuram', type: 'state', lat: 10.8505, lng: 76.2711 },
  { code: 'MP', name: 'Madhya Pradesh', nameHindi: 'मध्य प्रदेश', capital: 'Bhopal', type: 'state', lat: 22.9734, lng: 78.6569 },
  { code: 'MH', name: 'Maharashtra', nameHindi: 'महाराष्ट्र', capital: 'Mumbai', type: 'state', lat: 19.7515, lng: 75.7139 },
  { code: 'MN', name: 'Manipur', nameHindi: 'मणिपुर', capital: 'Imphal', type: 'state', lat: 24.6637, lng: 93.9063 },
  { code: 'ML', name: 'Meghalaya', nameHindi: 'मेघालय', capital: 'Shillong', type: 'state', lat: 25.4670, lng: 91.3662 },
  { code: 'MZ', name: 'Mizoram', nameHindi: 'मिज़ोरम', capital: 'Aizawl', type: 'state', lat: 23.1645, lng: 92.9376 },
  { code: 'NL', name: 'Nagaland', nameHindi: 'नागालैंड', capital: 'Kohima', type: 'state', lat: 26.1584, lng: 94.5624 },
  { code: 'OR', name: 'Odisha', nameHindi: 'ओडिशा', capital: 'Bhubaneswar', type: 'state', lat: 20.9517, lng: 85.0985 },
  { code: 'PB', name: 'Punjab', nameHindi: 'पंजाब', capital: 'Chandigarh', type: 'state', lat: 31.1471, lng: 75.3412 },
  { code: 'RJ', name: 'Rajasthan', nameHindi: 'राजस्थान', capital: 'Jaipur', type: 'state', lat: 27.0238, lng: 74.2179 },
  { code: 'SK', name: 'Sikkim', nameHindi: 'सिक्किम', capital: 'Gangtok', type: 'state', lat: 27.5330, lng: 88.5122 },
  { code: 'TN', name: 'Tamil Nadu', nameHindi: 'तमिल नाडु', capital: 'Chennai', type: 'state', lat: 11.1271, lng: 78.6569 },
  { code: 'TG', name: 'Telangana', nameHindi: 'तेलंगाना', capital: 'Hyderabad', type: 'state', lat: 18.1124, lng: 79.0193 },
  { code: 'TR', name: 'Tripura', nameHindi: 'त्रिपुरा', capital: 'Agartala', type: 'state', lat: 23.9408, lng: 91.9882 },
  { code: 'UP', name: 'Uttar Pradesh', nameHindi: 'उत्तर प्रदेश', capital: 'Lucknow', type: 'state', lat: 26.8467, lng: 80.9462 },
  { code: 'UK', name: 'Uttarakhand', nameHindi: 'उत्तराखंड', capital: 'Dehradun', type: 'state', lat: 30.0668, lng: 79.0193 },
  { code: 'WB', name: 'West Bengal', nameHindi: 'पश्चिम बंगाल', capital: 'Kolkata', type: 'state', lat: 22.9868, lng: 87.8550 },
  // Union Territories
  { code: 'AN', name: 'Andaman & Nicobar Islands', nameHindi: 'अंडमान और निकोबार द्वीपसमूह', capital: 'Port Blair', type: 'ut', lat: 11.7401, lng: 92.6586 },
  { code: 'CH', name: 'Chandigarh', nameHindi: 'चंडीगढ़', capital: 'Chandigarh', type: 'ut', lat: 30.7333, lng: 76.7794 },
  { code: 'DN', name: 'Dadra & Nagar Haveli and Daman & Diu', nameHindi: 'दादरा और नगर हवेली और दमन और दीव', capital: 'Daman', type: 'ut', lat: 20.4283, lng: 72.8397 },
  { code: 'DL', name: 'Delhi', nameHindi: 'दिल्ली', capital: 'New Delhi', type: 'ut', lat: 28.7041, lng: 77.1025 },
  { code: 'JK', name: 'Jammu & Kashmir', nameHindi: 'जम्मू और कश्मीर', capital: 'Srinagar', type: 'ut', lat: 33.7782, lng: 76.5762 },
  { code: 'LA', name: 'Ladakh', nameHindi: 'लद्दाख', capital: 'Leh', type: 'ut', lat: 34.1526, lng: 77.5771 },
  { code: 'LD', name: 'Lakshadweep', nameHindi: 'लक्षद्वीप', capital: 'Kavaratti', type: 'ut', lat: 10.5667, lng: 72.6417 },
  { code: 'PY', name: 'Puducherry', nameHindi: 'पुडुचेरी', capital: 'Puducherry', type: 'ut', lat: 11.9416, lng: 79.8083 },
];

export const MAJOR_CITIES = [
  { name: 'Mumbai', state: 'MH', lat: 19.0760, lng: 72.8777, pop: 20411000 },
  { name: 'Delhi', state: 'DL', lat: 28.7041, lng: 77.1025, pop: 16787941 },
  { name: 'Bengaluru', state: 'KA', lat: 12.9716, lng: 77.5946, pop: 8443675 },
  { name: 'Hyderabad', state: 'TG', lat: 17.3850, lng: 78.4867, pop: 6809970 },
  { name: 'Ahmedabad', state: 'GJ', lat: 23.0225, lng: 72.5714, pop: 5570585 },
  { name: 'Chennai', state: 'TN', lat: 13.0827, lng: 80.2707, pop: 4681087 },
  { name: 'Kolkata', state: 'WB', lat: 22.5726, lng: 88.3639, pop: 4486679 },
  { name: 'Pune', state: 'MH', lat: 18.5204, lng: 73.8567, pop: 3124458 },
  { name: 'Jaipur', state: 'RJ', lat: 26.9124, lng: 75.7873, pop: 3073350 },
  { name: 'Lucknow', state: 'UP', lat: 26.8467, lng: 80.9462, pop: 2815601 },
  { name: 'Kanpur', state: 'UP', lat: 26.4499, lng: 80.3319, pop: 2767031 },
  { name: 'Nagpur', state: 'MH', lat: 21.1458, lng: 79.0882, pop: 2405421 },
  { name: 'Indore', state: 'MP', lat: 22.7196, lng: 75.8577, pop: 1994397 },
  { name: 'Thane', state: 'MH', lat: 19.2183, lng: 72.9781, pop: 1841488 },
  { name: 'Bhopal', state: 'MP', lat: 23.2599, lng: 77.4126, pop: 1798218 },
  { name: 'Visakhapatnam', state: 'AP', lat: 17.6868, lng: 83.2185, pop: 1730320 },
  { name: 'Patna', state: 'BR', lat: 25.6093, lng: 85.1376, pop: 1684222 },
  { name: 'Vadodara', state: 'GJ', lat: 22.3072, lng: 73.1812, pop: 1670806 },
  { name: 'Ghaziabad', state: 'UP', lat: 28.6692, lng: 77.4538, pop: 1648643 },
  { name: 'Ludhiana', state: 'PB', lat: 30.9010, lng: 75.8573, pop: 1618879 },
  { name: 'Coimbatore', state: 'TN', lat: 11.0168, lng: 76.9558, pop: 1601438 },
  { name: 'Agra', state: 'UP', lat: 27.1767, lng: 78.0081, pop: 1585704 },
  { name: 'Kochi', state: 'KL', lat: 9.9312, lng: 76.2673, pop: 602046 },
  { name: 'Surat', state: 'GJ', lat: 21.1702, lng: 72.8311, pop: 4467797 },
  { name: 'Chandigarh', state: 'CH', lat: 30.7333, lng: 76.7794, pop: 1055450 },
];

export const NSE_MARKET_HOURS = {
  preOpen: { start: '09:00', end: '09:15' },
  trading: { start: '09:15', end: '15:30' },
  postClose: { start: '15:30', end: '16:00' },
} as const;
