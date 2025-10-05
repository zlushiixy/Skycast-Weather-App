document.addEventListener('DOMContentLoaded', () => {
  if (!window.weatherAPI) {
    console.error('Weather API not initialized!');
    return;
  }

  testAPIConnection();
});

async function testAPIConnection() {
  const loadingElement = document.getElementById('loading');
  const errorElement = document.getElementById('error-message');
  const weatherContainer = document.getElementById('weather-container');

  if (loadingElement) loadingElement.style.display = 'block';

  try {
    console.log('Testing API connection...');
    const data = await window.weatherAPI.getWeatherData('dubai,ae');
    
    // Log the full response to inspect the data
    console.log('API Response:', {
      status: 'success',
      dataReceived: !!data,
      dataStructure: {
        conditions: data?.currentConditions,
        location: data?.resolvedAddress,
        timestamp: new Date().toISOString()
      }
    });

    // If we get here, the API is working
    console.log('✅ API is working correctly');
    
    // Update the UI with the data
    updateWeatherDisplay(data);
    
    if (loadingElement) loadingElement.style.display = 'none';
    if (weatherContainer) weatherContainer.style.display = 'block';
    
  } catch (err) {
    console.log('❌ API Error Details:', {
      message: err.message,
      status: err.status,
      timestamp: new Date().toISOString()
    });
    
    if (errorElement) {
      errorElement.style.display = 'block';
      errorElement.innerHTML = `
        <div class="alert" style="background: #fee2e2; border-left: 4px solid #ef4444; padding: 1rem; border-radius: 0.5rem;">
          <span style="font-size: 1.25rem">⚠️</span>
          <div style="color: #dc2626; margin-left: 0.5rem;">
            API Error: ${err.message}
          </div>
        </div>
      `;
    }
    if (loadingElement) loadingElement.style.display = 'none';
  }
}

function updateWeatherDisplay(data) {
  if (!data) {
    throw new Error('No weather data available');
  }
  
  try {
    // Add your UI update logic here
    const temperatureElement = document.getElementById('temperature');
    if (temperatureElement && data.currentConditions) {
      temperatureElement.textContent = `${data.currentConditions.temp}°C`;
    }
    // Add more UI updates as needed
  } catch (error) {
    console.error('Error updating weather display:', error);
    throw error;
  }
}