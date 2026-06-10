import { useState } from 'react';
import { useWeather } from '../../hooks/useWeather';
import SearchBar from '../../components/SearchBar/SearchBar';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './ForecastPage.module.css';

const ForecastPage = () => {
  const { forecast, loading, error, getForecast } = useWeather();
  const [city, setCity] = useState('');

  const handleSearch = (searchCity) => {
    setCity(searchCity);
    getForecast(searchCity);
  };

  const getDailyForecast = () => {
    if (!forecast) return [];
    const daily = {};
    forecast.list.forEach(item => {
      const date = item.dt_txt.split(' ')[0];
      if (!daily[date]) {
        daily[date] = item;
      }
    });
    return Object.values(daily).slice(0, 5);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Прогноз на 5 дней</h1>
      <SearchBar onSearch={handleSearch} />
      {city && <h2 className={styles.cityTitle}>{city}</h2>}
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {forecast && !loading && !error && (
        <div className={styles.forecastGrid}>
          {getDailyForecast().map((day, index) => (
            <div key={index} className={styles.forecastCard}>
              <p className={styles.date}>
                {new Date(day.dt_txt).toLocaleDateString('ru-RU', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short'
                })}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt={day.weather[0].description}
                className={styles.icon}
              />
              <p className={styles.temp}>{Math.round(day.main.temp)}°C</p>
              <p className={styles.desc}>{day.weather[0].description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ForecastPage;