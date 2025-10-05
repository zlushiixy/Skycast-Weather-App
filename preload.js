const { contextBridge } = require('electron');

const API_KEY = 'RH9EMP8WFVZZU2V2HSN8C2HN3';

contextBridge.exposeInMainWorld('weatherAPI', {
  getWeatherData: async (location = 'dubai,ae') => {
    try {
      const url = new URL('https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/');
      url.pathname += encodeURIComponent(location);
      url.search = new URLSearchParams({
        unitGroup: 'metric',
        key: API_KEY,
        contentType: 'json',
        include: 'current,daily'
      }).toString();

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (err) {
      console.error('Weather API Error:', err);
      throw err;
    }
  }
});