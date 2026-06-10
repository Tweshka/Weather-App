import { useState } from 'react';
import { fetchCurrentWeather, fetchForecast } from '../services/api';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await fetchCurrentWeather(city);
      setWeather(weatherData);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const getForecast = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const forecastData = await fetchForecast(city);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return { weather, forecast, loading, error, getWeather, getForecast };
};