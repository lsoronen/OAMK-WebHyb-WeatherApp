// src/types/WeatherTypes.ts
export interface WeatherResponse {
    weather: {
        description: string;
        icon: string;
    }[];
    main: {
        temp: number;
    };
    wind: {
        speed: number;
        deg: number;
    };
}
