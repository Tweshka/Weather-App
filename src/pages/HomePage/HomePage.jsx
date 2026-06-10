import { useWeather } from '../../hooks/useWeather';
import SearchBar from '../../components/SearchBar/SearchBar';
import WeatherCard from '../../components/WeatherCard/WeatherCard';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import styles from './HomePage.module.css';

const HomePage = () => {
  const { weather, loading, error, getWeather } = useWeather();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Погода сейчас</h1>
      <SearchBar onSearch={getWeather} />
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {weather && !loading && !error && <WeatherCard data={weather} />}
    </div>
  );
};

export default HomePage;