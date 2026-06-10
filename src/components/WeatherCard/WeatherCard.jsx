import styles from './WeatherCard.module.css';

const WeatherCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.city}>{data.name}</h2>
        <p className={styles.country}>{data.sys.country}</p>
      </div>
      <div className={styles.main}>
        <div className={styles.tempSection}>
          <img
            className={styles.icon}
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt={data.weather[0].description}
          />
          <span className={styles.temp}>{Math.round(data.main.temp)}°C</span>
        </div>
        <p className={styles.description}>{data.weather[0].description}</p>
      </div>
      <div className={styles.details}>
        <div className={styles.detailItem}>
          <span className={styles.label}>Ощущается как</span>
          <span className={styles.value}>{Math.round(data.main.feels_like)}°C</span>
        </div>
        <div className={styles.detailItem}>
          <span className={styles.label}>Влажность</span>
          <span className={styles.value}>{data.main.humidity}%</span>
        </div>
        <div className={styles.detailItem}>
          <span className={styles.label}>Ветер</span>
          <span className={styles.value}>{data.wind.speed} м/с</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;