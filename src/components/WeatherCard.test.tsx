import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { WeatherData } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

const weather: WeatherData = {
  location: {
    id: 1,
    name: "São Paulo",
    latitude: -23.55,
    longitude: -46.63,
    country: "Brasil",
    country_code: "BR",
    admin1: "São Paulo",
  },
  current: {
    temperature_2m: 24,
    apparent_temperature: 25,
    weather_code: 1,
    wind_speed_10m: 10,
    relative_humidity_2m: 62,
  },
  daily: {
    time: [
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
    ],
    temperature_2m_max: [30, 29, 28, 27, 26, 25, 24],
    temperature_2m_min: [20, 19, 18, 17, 16, 15, 14],
    weather_code: [0, 1, 2, 3, 61, 80, 95],
  },
};

describe("WeatherCard", () => {
  it("CA2.1-CA2.4: apresenta os dados observáveis do clima atual", () => {
    render(<WeatherCard data={weather} />);

    const card = screen.getByLabelText("Clima atual para São Paulo");
    expect(card).toHaveTextContent("24°C");
    expect(card).toHaveTextContent("Sensação: 25°C");
    expect(card).toHaveTextContent("Principalmente limpo");
    expect(card).toHaveTextContent("Vento: 10 km/h");
    expect(card).toHaveTextContent("Umidade: 62%");
  });

  it("CA5.1: apresenta exatamente sete dias na região de previsão", () => {
    render(<WeatherCard data={weather} />);

    const region = screen.getByRole("region", {
      name: "Previsão de 7 dias para São Paulo",
    });
    expect(within(region).getAllByRole("listitem")).toHaveLength(7);
  });

  it("CA5.2: associa máxima e mínima ao mesmo dia", () => {
    render(<WeatherCard data={weather} />);

    const region = screen.getByRole("region", {
      name: "Previsão de 7 dias para São Paulo",
    });
    const days = within(region).getAllByRole("listitem");
    expect(days[0]).toHaveTextContent("Máx 30°C");
    expect(days[0]).toHaveTextContent("Mín 20°C");
    expect(days[6]).toHaveTextContent("Máx 24°C");
    expect(days[6]).toHaveTextContent("Mín 14°C");
  });

  it("CA5.3: apresenta a condição WMO de cada dia", () => {
    render(<WeatherCard data={weather} />);

    const region = screen.getByRole("region", {
      name: "Previsão de 7 dias para São Paulo",
    });
    const days = within(region).getAllByRole("listitem");
    expect(
      within(days[0]).getByRole("img", { name: "Céu limpo" }),
    ).toBeInTheDocument();
    expect(
      within(days[4]).getByRole("img", { name: "Chuva fraca" }),
    ).toBeInTheDocument();
    expect(
      within(days[6]).getByRole("img", { name: "Tempestade" }),
    ).toBeInTheDocument();
  });
});
