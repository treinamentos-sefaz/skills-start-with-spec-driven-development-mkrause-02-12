import { formatTemperature } from "../lib/temperature";
import { getWmoDescription, getWmoEmoji } from "../lib/wmo";
import type { WeatherData } from "../types/weather";

interface WeatherCardProps {
  data: WeatherData;
}

/** Converte "2026-12-01" em "ter. 01/12" sem deslocamento de fuso */
function formatForecastDay(isoDate: string): string {
  const weekday = new Date(`${isoDate}T12:00:00`).toLocaleDateString("pt-BR", {
    weekday: "short",
  });
  return `${weekday} ${isoDate.slice(8, 10)}/${isoDate.slice(5, 7)}`;
}

export function WeatherCard({ data }: WeatherCardProps) {
  const { location, current, daily } = data;
  const description = getWmoDescription(current.weather_code);

  return (
    <section
      className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
      aria-label={`Clima atual para ${location.name}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{location.name}</h2>
          <p className="text-sm text-gray-500">
            {location.admin1 ? `${location.admin1}, ` : ""}
            {location.country}
          </p>
        </div>
        <span className="text-5xl" role="img" aria-label={description}>
          {getWmoEmoji(current.weather_code)}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-6xl font-light text-gray-800">
          {formatTemperature(current.temperature_2m, "C")}
        </p>
        <p className="mt-1 text-gray-500">
          Sensação: {formatTemperature(current.apparent_temperature, "C")}
        </p>
        <p className="mt-1 text-gray-600">{description}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
        <p>
          <span className="font-medium">Vento:</span>{" "}
          {Math.round(current.wind_speed_10m)} km/h
        </p>
        <p>
          <span className="font-medium">Umidade:</span>{" "}
          {current.relative_humidity_2m}%
        </p>
      </div>

      <section
        className="mt-6 border-t border-gray-200 pt-4"
        aria-label={`Previsão de 7 dias para ${location.name}`}
      >
        <ol className="space-y-2 text-sm text-gray-700">
          {daily.time.map((day, index) => (
            <li key={day} className="flex items-center justify-between">
              <span className="w-24 font-medium">{formatForecastDay(day)}</span>
              <span
                role="img"
                aria-label={getWmoDescription(daily.weather_code[index])}
              >
                {getWmoEmoji(daily.weather_code[index])}
              </span>
              <span className="text-gray-600">
                Máx {formatTemperature(daily.temperature_2m_max[index], "C")} ·
                Mín {formatTemperature(daily.temperature_2m_min[index], "C")}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
