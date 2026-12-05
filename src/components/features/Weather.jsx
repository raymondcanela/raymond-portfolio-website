import React from 'react';
import {
  useEffect,
  useState,
} from 'react';

import Icon from '../common/Icon';

const RAIN_CODES = [
  51, 53, 55, 56, 57,
  61, 63, 65, 66, 67,
  80, 81, 82, 95, 96, 99,
];

const WEATHER_LABELS = {
  0: 'Clear sky',
  1: 'Mostly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Dense drizzle',
  56: 'Freezing drizzle',
  57: 'Freezing drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Heavy freezing rain',
  80: 'Rain showers',
  81: 'Rain showers',
  82: 'Heavy showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm',
  99: 'Severe thunderstorm',
};

const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=14.4592' +
  '&longitude=120.9555' +
  '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
  '&timezone=Asia%2FManila' +
  '&forecast_days=3';

// Fetches weather information and reports rain state to the homepage.
function Weather({
  onRainChange,
  rainEnabled,
  onRainToggle,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState(false);

  useEffect(() => {
    let cancelled = false;

    // Refreshes weather readings and handles request failures.
    const loadWeather = async () => {
      try {
        const response =
          await fetch(WEATHER_URL);

        if (!response.ok) {
          throw new Error(
            'Weather request failed'
          );
        }

        const json =
          await response.json();

        if (cancelled) return;

        setData(json);
        setError(false);

        onRainChange?.(
          RAIN_CODES.includes(
            json.current?.weather_code
          )
        );
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadWeather();

    const interval = setInterval(
      loadWeather,
      10 * 60 * 1000
    );

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [onRainChange]);

  // Converts the weather service code to a readable description.
  const getWeatherLabel = (code) =>
    WEATHER_LABELS[code] ||
    'Mixed conditions';

  return (
    <div className="weather-card">
      <div className="widget-label">
        <span>LOCAL WEATHER</span>
        <span>BACOOR · PH</span>
      </div>

      {loading && (
        <div className="weather-main">
          <div className="weather-temp">
            —°
          </div>

          <span>Loading…</span>
        </div>
      )}

      {!loading && error && (
        <div className="weather-error">
          Weather unavailable right now.
        </div>
      )}

      {!loading &&
        !error &&
        data && (
          <>
            <div className="weather-main">
              <div className="weather-icon">
                <Icon
                  name="cloud"
                  size={34}
                />
              </div>

              <div>
                <div className="weather-temp">
                  {Math.round(
                    data.current
                      .temperature_2m
                  )}
                  °C
                </div>

                <div>
                  {getWeatherLabel(
                    data.current
                      .weather_code
                  )}
                </div>
              </div>
            </div>

            <div className="weather-meta">
              <span>
                Feels{' '}
                {Math.round(
                  data.current
                    .apparent_temperature
                )}
                °
              </span>

              <span>
                Humidity{' '}
                {
                  data.current
                    .relative_humidity_2m
                }
                %
              </span>

              <span>
                Wind{' '}
                {Math.round(
                  data.current
                    .wind_speed_10m
                )}{' '}
                km/h
              </span>
            </div>

            <div className="forecast">
              {data.daily.time.map(
                (date, index) => (
                  <div key={date}>
                    <b>
                      {index === 0
                        ? 'Today'
                        : new Date(
                          `${date}T12:00:00`
                        ).toLocaleDateString(
                          undefined,
                          {
                            weekday: 'short',
                          }
                        )}
                    </b>

                    <span>
                      {Math.round(
                        data.daily
                          .temperature_2m_max[
                        index
                        ]
                      )}
                      ° /{' '}
                      {Math.round(
                        data.daily
                          .temperature_2m_min[
                        index
                        ]
                      )}
                      °
                    </span>
                  </div>
                )
              )}
            </div>
          </>
        )}

      <button
        className={`rain-toggle ${rainEnabled ? 'on' : ''
          }`}
        onClick={onRainToggle}
        aria-pressed={rainEnabled}
      >
        <span>
          <i />

          {rainEnabled
            ? 'Rain effect on'
            : 'Rain effect off'}
        </span>

        <b>
          {rainEnabled ? 'ON' : 'OFF'}
        </b>
      </button>
    </div>
  );
}

export default Weather;
