IpilWatch – Earthquake & Weather Monitoring Dashboard

Project Overview
IpilWatch is a web-based dashboard that helps residents of Ipil, Zamboanga Sibugay monitor recent earthquake activity near their area and check upcoming weather conditions.

Project Question
How can residents of Ipil monitor recent earthquake activity near their area and check upcoming weather conditions to stay informed and prepared?

APIs Used

1. USGS Earthquake Catalog API
- Purpose: Provides earthquake information, including magnitude, date, time, and location.
- API Key: Not required.
- Example Request URL:

https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&latitude=7.7504&longitude=122.5149&maxradiuskm=200&starttime=2026-11-04&endtime=2026-12-04&minmagnitude=2.5&orderby=time

2. Open-Meteo Forecast API
- Purpose: Provides current weather conditions and a 7-day forecast, including temperature, precipitation, and wind speed.
- API Key: Not required.
- Example Request URL:

https://api.open-meteo.com/v1/forecast?latitude=7.768014&longitude=122.504265&current=temperature_2m,apparent_temperature&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&wind_speed_unit=kmh&timezone=Asia%2FManila&forecast_days=7

Main Features
- Barangay dropdown selector with Doña Josefa as the default selection.
- Recent earthquake monitoring within a 200-kilometer radius.
- Earthquake date range filter.
- Current weather information.
- 7-day weather forecast.
- Four data visualizations using Chart.js.
- Refresh button to reload API data.

Technologies Used
- HTML
- CSS
- JavaScript
- Chart.js
- USGS Earthquake Catalog API
- Open-Meteo Forecast API

Live Application
https://ipilwatch.vercel.app/

GitHub Repository
https://github.com/charitycabalidaalmencion/ipilwatch