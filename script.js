const locations = {
    bacalan: { name: "Bacalan", latitude: 7.8342, longitude: 122.6472 },
    bangkerohan: { name: "Bangkerohan", latitude: 7.7750, longitude: 122.5898 },
    "bulu-an": { name: "Bulu-an", latitude: 7.7137, longitude: 122.5262 },
    caparan: { name: "Caparan", latitude: 7.7441, longitude: 122.5390 },
    domandan: { name: "Domandan", latitude: 7.8511, longitude: 122.6499 },
    "don-andres": { name: "Don Andres", latitude: 7.7756, longitude: 122.5818 },
    "dona-josefa": { name: "Doña Josefa", latitude: 7.7504, longitude: 122.5149 },
    guituan: { name: "Guituan", latitude: 7.8158, longitude: 122.6097 },
    "ipil-heights": { name: "Ipil Heights", latitude: 7.7865, longitude: 122.5818 },
    labi: { name: "Labi", latitude: 7.7558, longitude: 122.5273 },
    logan: { name: "Logan", latitude: 7.8479, longitude: 122.6352 },
    "lower-ipil-heights": { name: "Lower Ipil Heights", latitude: 7.7858, longitude: 122.5844 },
    "lower-taway": { name: "Lower Taway", latitude: 7.7886, longitude: 122.5875 },
    lumbia: { name: "Lumbia", latitude: 7.7915, longitude: 122.5479 },
    maasin: { name: "Maasin", latitude: 7.7706, longitude: 122.5178 },
    magdaup: { name: "Magdaup", latitude: 7.7486, longitude: 122.5808 },
    makilas: { name: "Makilas", latitude: 7.7298, longitude: 122.5330 },
    pangi: { name: "Pangi", latitude: 7.8003, longitude: 122.6127 },
    poblacion: { name: "Poblacion", latitude: 7.7822, longitude: 122.5868 },
    sanito: { name: "Sanito", latitude: 7.7912, longitude: 122.5991 },
    suclema: { name: "Suclema", latitude: 7.8096, longitude: 122.5609 },
    taway: { name: "Taway", latitude: 7.8065, longitude: 122.5865 },
    tenan: { name: "Tenan", latitude: 7.8148, longitude: 122.6421 },
    tiayon: { name: "Tiayon", latitude: 7.7671, longitude: 122.5542 },
    timalang: { name: "Timalang", latitude: 7.7917, longitude: 122.5184 },
    tomitom: { name: "Tomitom", latitude: 7.7290, longitude: 122.5095 },
    "upper-pangi": { name: "Upper Pangi", latitude: 7.8077, longitude: 122.6289 },
    "veterans-village": { name: "Veteran's Village", latitude: 7.7753, longitude: 122.5760 }
};

const charts = {};
const PHILIPPINES_UTC_OFFSET_MS = 8 * 60 * 60 * 1000;
const locationSelect = document.getElementById("locationSelect");
const locationPicker = document.getElementById("locationPicker");
const locationDropdownButton = document.getElementById("locationDropdownButton");
const locationDropdown = document.getElementById("locationDropdown");
const locationSearch = document.getElementById("locationSearch");
const locationOptions = document.getElementById("locationOptions");
const locationSearchEmpty = document.getElementById("locationSearchEmpty");
const locationOptionTemplate = document.getElementById("locationOptionTemplate");
const selectedLocationName = document.getElementById("selectedLocationName");
const locationName = document.getElementById("locationName");
const weatherCurrentTemperature = document.getElementById("weatherCurrentTemperature");
const weatherTemperatureNote = document.getElementById("weatherTemperatureNote");
const weatherRainfallTotal = document.getElementById("weatherRainfallTotal");
const weatherWindSpeed = document.getElementById("weatherWindSpeed");
const earthquakeViewEventCount = document.getElementById("earthquakeViewEventCount");
const earthquakeViewDateRange = document.getElementById("earthquakeViewDateRange");
const earthquakeViewLargestMagnitude = document.getElementById("earthquakeViewLargestMagnitude");
const dashboardWeatherSummary = document.getElementById("dashboardWeatherSummary");
const dashboardEarthquakeSummary = document.getElementById("dashboardEarthquakeSummary");
const lastUpdated = document.getElementById("lastUpdatedText");
const systemStatus = document.getElementById("systemStatus");
const systemStatusText = document.getElementById("systemStatusText");
const errorMessage = document.getElementById("errorMessage");
const earthquakeEmpty = document.getElementById("earthquakeEmpty");
const temperatureEmpty = document.getElementById("temperatureEmpty");
const rainfallEmpty = document.getElementById("rainfallEmpty");
const dashboard = document.getElementById("dashboardMain");
const statEarthquakeCount = document.getElementById("statEarthquakeCount");
const statRainfallTotal = document.getElementById("statRainfallTotal");
const statCurrentTemperature = document.getElementById("statCurrentTemperature");
const statTemperatureNote = document.getElementById("statTemperatureNote");
const statWindSpeed = document.getElementById("statWindSpeed");
const statEarthquakePeriod = document.getElementById("statEarthquakePeriod");
const earthquakeStartDate = document.getElementById("earthquakeStartDate");
const earthquakeEndDate = document.getElementById("earthquakeEndDate");
const earthquakeDescription = document.getElementById("earthquakeDescription");
const earthquakeEventPreview = document.getElementById("earthquakeEventPreview");
const allEarthquakeEventRows = document.getElementById("allEarthquakeEventRows");
const eventCountLabel = document.getElementById("eventCountLabel");
const viewAllEventsButton = document.getElementById("viewAllEventsButton");
const eventsDialog = document.getElementById("earthquakeEventsDialog");
const closeEventsDialog = document.getElementById("closeEventsDialog");
const dialogEventCount = document.getElementById("dialogEventCount");
const precipitationProbabilities = document.getElementById("precipitationProbabilities");
const weatherWindSummary = document.getElementById("weatherWindSummary");
const refreshButton = document.getElementById("refreshButton");
const navToggleButton = document.getElementById("navToggleButton");
const sidebar = document.querySelector(".sidebar");
const navigationLinks = document.querySelectorAll(".nav-link");
const viewPanels = document.querySelectorAll("[data-view-panel]");
const viewLinks = document.querySelectorAll("[data-view-target]");

let activeRequestController;
let requestNumber = 0;

function normalizeLocationName(name) {
    return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function filterLocationOptions() {
    const searchText = normalizeLocationName(locationSearch.value.trim());
    let visibleCount = 0;

    locationOptions.querySelectorAll(".location-option").forEach(option => {
        option.hidden = !option.dataset.name.includes(searchText);
        if (!option.hidden) visibleCount++;
    });

    locationSearchEmpty.hidden = visibleCount > 0;
}

function openLocationDropdown() {
    locationDropdown.classList.remove("is-closing");
    locationDropdown.hidden = false;
    locationDropdownButton.setAttribute("aria-expanded", "true");
    locationSearch.value = "";
    filterLocationOptions();
    locationSearch.focus();
}

function closeLocationDropdown(returnFocus = false) {
    if (locationDropdown.hidden || locationDropdown.classList.contains("is-closing")) return;

    locationDropdown.classList.add("is-closing");
    locationDropdownButton.setAttribute("aria-expanded", "false");
    locationDropdown.addEventListener("animationend", () => {
        if (locationDropdown.classList.contains("is-closing")) {
            locationDropdown.hidden = true;
            locationDropdown.classList.remove("is-closing");
        }
    }, { once: true });

    if (returnFocus) locationDropdownButton.focus();
}

function mountContentViews() {
    const source = document.getElementById("legacyDashboardContent");
    const welcomeCopy = document.querySelector(".welcome-copy");
    const pageFooter = document.getElementById("about-section");

    document.getElementById("dashboardHeadingSlot").append(welcomeCopy);
    document.getElementById("dashboardStatsSlot").append(source.querySelector(".stats-grid"));
    document.getElementById("errorMessageSlot").append(source.querySelector("#errorMessage"));

    const weatherPanel = source.querySelector("#weather-section");
    const rainfallPanel = source.querySelector(".rainfall-panel");
    const earthquakePanel = source.querySelector("#earthquake-section");
    const magnitudePanel = source.querySelector(".magnitude-panel");
    const recentEventsPanel = source.querySelector(".recent-events-panel");

    document.getElementById("weatherChartSlot").append(weatherPanel, rainfallPanel);
    document.getElementById("earthquakeChartSlot").append(earthquakePanel, magnitudePanel);
    document.getElementById("earthquakeEventsSlot").append(recentEventsPanel);
    document.getElementById("aboutSourcesSlot").append(pageFooter);
    pageFooter.hidden = false;

    document.querySelector(".hero-art").remove();
    source.remove();
}

function getPhilippinesDate(daysAgo = 0) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Manila",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    const date = new Date(Date.UTC(
        Number(values.year),
        Number(values.month) - 1,
        Number(values.day) - daysAgo
    ));
    return date.toISOString().slice(0, 10);
}

function getDateRange() {
    const startDate = earthquakeStartDate.value;
    const endDate = earthquakeEndDate.value;
    const startTime = Date.parse(`${startDate}T00:00:00Z`);
    const endTime = Date.parse(`${endDate}T00:00:00Z`);

    if (!startDate || !endDate || !Number.isFinite(startTime) || !Number.isFinite(endTime)) {
        return { error: "Select both a start date and an end date for earthquake data." };
    }
    if (startDate > endDate) {
        return { error: "The earthquake start date must be on or before the end date." };
    }
    if (endDate > getPhilippinesDate()) {
        return { error: "The earthquake end date cannot be in the future." };
    }

    const endOfSelectedDate = new Date(`${endDate}T23:59:59.999+08:00`);
    const endTimeForRequest = endDate === getPhilippinesDate() &&
        endOfSelectedDate > new Date()
        ? new Date()
        : endOfSelectedDate;

    return {
        startDate,
        endDate,
        startTime: new Date(`${startDate}T00:00:00+08:00`).toISOString(),
        endTime: endTimeForRequest.toISOString(),
        dayCount: Math.floor((endTime - startTime) / 86400000) + 1
    };
}

function initializeDateRange() {
    const today = getPhilippinesDate();
    earthquakeStartDate.value = getPhilippinesDate(29);
    earthquakeEndDate.value = today;
    earthquakeStartDate.max = today;
    earthquakeEndDate.max = today;
}

function setLoading(isLoading, message) {
    refreshButton.disabled = isLoading;
    dashboard.setAttribute("aria-busy", String(isLoading));
    document.body.classList.toggle("is-loading", isLoading);
    systemStatus.dataset.state = isLoading ? "loading" : "online";
    systemStatusText.textContent = isLoading ? message : "System Online";
}

function updateLocationLabels(location) {
    selectedLocationName.textContent = location.name;
    locationOptions.querySelectorAll(".location-option").forEach(option => {
        const isSelected = option.dataset.location === locationSelect.value;
        option.classList.toggle("selected", isSelected);
        option.setAttribute("aria-selected", String(isSelected));
    });
    locationName.textContent =
        `Approximate reference coordinates · ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
    document.querySelectorAll(".view-location-name").forEach(element => {
        element.textContent = location.name;
    });
}

function resetStats(location) {
    statEarthquakeCount.textContent = "—";
    statRainfallTotal.textContent = "—";
    statCurrentTemperature.textContent = "—";
    statTemperatureNote.textContent = "Current conditions from Open-Meteo";
    statWindSpeed.textContent = "—";
    weatherCurrentTemperature.textContent = "—";
    weatherTemperatureNote.textContent = "From Open-Meteo current conditions";
    weatherRainfallTotal.textContent = "—";
    weatherWindSpeed.textContent = "—";
    earthquakeViewEventCount.textContent = "—";
    earthquakeViewDateRange.textContent = "Selected date range";
    earthquakeViewLargestMagnitude.textContent = "—";
    if (location) {
        updateLocationLabels(location);
    }
    statEarthquakePeriod.textContent = "DATE RANGE";
}

function updateStats(features, daily, current, dateRange) {
    const eventCount = features.length.toLocaleString();
    const validMagnitudes = features
        .map(feature => feature && feature.properties && feature.properties.mag)
        .filter(Number.isFinite);
    const largestMagnitude = validMagnitudes.length > 0
        ? Math.max(...validMagnitudes).toFixed(1)
        : "Not reported";

    statEarthquakeCount.textContent = eventCount;
    earthquakeViewEventCount.textContent = eventCount;
    statEarthquakePeriod.textContent = `${dateRange.dayCount}-DAY RANGE`;
    earthquakeViewDateRange.textContent = `${dateRange.dayCount}-day selected range`;
    earthquakeViewLargestMagnitude.textContent = largestMagnitude;
    dashboardEarthquakeSummary.textContent =
        `${eventCount} matching event${features.length === 1 ? "" : "s"} · largest magnitude ${largestMagnitude}`;

    const rainfall = daily.precipitation_sum.filter(Number.isFinite);
    if (rainfall.length > 0) {
        const total = rainfall.reduce((sum, amount) => sum + amount, 0);
        const rainfallText = `${total.toFixed(1)} mm`;
        statRainfallTotal.textContent = rainfallText;
        weatherRainfallTotal.textContent = rainfallText;
    } else {
        statRainfallTotal.textContent = "Not available";
        weatherRainfallTotal.textContent = "Not available";
    }

    if (current && Number.isFinite(current.temperature_2m)) {
        const temperatureText = `${current.temperature_2m.toFixed(1)}°C`;
        statCurrentTemperature.textContent = temperatureText;
        weatherCurrentTemperature.textContent = temperatureText;
        if (Number.isFinite(current.apparent_temperature)) {
            const feelsLike = `Feels like ${current.apparent_temperature.toFixed(1)}°C`;
            statTemperatureNote.textContent = feelsLike;
            weatherTemperatureNote.textContent = feelsLike;
        }
    } else {
        statCurrentTemperature.textContent = "Not available";
        statTemperatureNote.textContent = "Current temperature not reported";
        weatherCurrentTemperature.textContent = "Not available";
        weatherTemperatureNote.textContent = "Current temperature not reported";
    }

    const windSpeeds = daily.wind_speed_10m_max.filter(Number.isFinite);
    if (windSpeeds.length > 0) {
        const windText = `${Math.max(...windSpeeds).toFixed(1)} km/h`;
        statWindSpeed.textContent = windText;
        weatherWindSpeed.textContent = windText;
    } else {
        statWindSpeed.textContent = "Not available";
        weatherWindSpeed.textContent = "Not available";
    }

    dashboardWeatherSummary.textContent =
        `${statCurrentTemperature.textContent} current temperature · ${statRainfallTotal.textContent} forecast rainfall`;
}

function resetEarthquakeEvents(message = "No matching earthquake events were returned for this date range.") {
    earthquakeEventPreview.replaceChildren();
    allEarthquakeEventRows.replaceChildren();
    eventCountLabel.textContent = message;
    dialogEventCount.textContent = message;
    viewAllEventsButton.disabled = true;
}

function setWeatherInsightsMessage(message) {
    precipitationProbabilities.replaceChildren();
    const placeholder = document.createElement("span");
    placeholder.className = "probability-placeholder";
    placeholder.textContent = message;
    precipitationProbabilities.append(placeholder);
    weatherWindSummary.textContent = message;
}

function destroyCharts() {
    Object.keys(charts).forEach(id => {
        charts[id].destroy();
        delete charts[id];
    });
}

function clearEmptyMessages() {
    earthquakeEmpty.hidden = true;
    temperatureEmpty.hidden = true;
    rainfallEmpty.hidden = true;
    earthquakeEmpty.textContent = "";
    temperatureEmpty.textContent = "";
    rainfallEmpty.textContent = "";
}

function validateWeatherData(daily) {
    const requiredFields = [
        "time",
        "temperature_2m_max",
        "temperature_2m_min",
        "precipitation_sum",
        "wind_speed_10m_max"
    ];

    if (!daily || requiredFields.some(field => !Array.isArray(daily[field]))) {
        throw new Error("Open-Meteo returned an incomplete daily forecast.");
    }

    const dayCount = daily.time.length;
    if (requiredFields.some(field => daily[field].length !== dayCount)) {
        throw new Error("Open-Meteo returned inconsistent daily forecast data.");
    }

    return daily;
}

async function loadDashboard(locationKey) {
    const location = locations[locationKey];
    const currentRequest = ++requestNumber;

    if (activeRequestController) {
        activeRequestController.abort();
    }

    if (!location) {
        resetStats(null);
        destroyCharts();
        resetEarthquakeEvents("Location unavailable");
        errorMessage.textContent = "The selected barangay does not have a configured reference location.";
        errorMessage.hidden = false;
        lastUpdated.textContent = "Data could not be loaded.";
        setLoading(false, "Unable to load dashboard data.");
        systemStatus.dataset.state = "error";
        systemStatusText.textContent = "Location unavailable";
        return;
    }

    updateLocationLabels(location);
    const dateRange = getDateRange();
    if (dateRange.error) {
        errorMessage.textContent = dateRange.error;
        errorMessage.hidden = false;
        setLoading(false, "System Online");
        return;
    }

    resetStats(location);
    activeRequestController = new AbortController();
    const { signal } = activeRequestController;

    errorMessage.hidden = true;
    errorMessage.textContent = "";
    clearEmptyMessages();
    resetEarthquakeEvents("Loading matching events…");
    setWeatherInsightsMessage("Loading forecast insights…");
    destroyCharts();
    setLoading(true, `Loading data for ${location.name}…`);
    lastUpdated.textContent = "Updating data…";
    earthquakeDescription.textContent =
        `Events from ${dateRange.startDate} through ${dateRange.endDate} · magnitude 2.5+ within 200 km.`;
    const earthquakeParameters = new URLSearchParams({
        format: "geojson",
        latitude: location.latitude,
        longitude: location.longitude,
        maxradiuskm: "200",
        starttime: dateRange.startTime,
        endtime: dateRange.endTime,
        minmagnitude: "2.5",
        orderby: "time"
    });
    const weatherParameters = new URLSearchParams({
        latitude: location.latitude,
        longitude: location.longitude,
        current: "temperature_2m,apparent_temperature",
        daily: "temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max",
        wind_speed_unit: "kmh",
        timezone: "Asia/Manila",
        forecast_days: "7"
    });

    const earthquakeUrl =
        `https://earthquake.usgs.gov/fdsnws/event/1/query?${earthquakeParameters}`;
    const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?${weatherParameters}`;

    try {
        const [earthquakeResponse, weatherResponse] = await Promise.all([
            fetch(earthquakeUrl, { signal }),
            fetch(weatherUrl, { signal })
        ]);

        if (!earthquakeResponse.ok) {
            throw new Error(`USGS earthquake request failed (HTTP ${earthquakeResponse.status}).`);
        }
        if (!weatherResponse.ok) {
            throw new Error(`Open-Meteo forecast request failed (HTTP ${weatherResponse.status}).`);
        }

        const [earthquakeData, weatherData] = await Promise.all([
            earthquakeResponse.json(),
            weatherResponse.json()
        ]);

        if (currentRequest !== requestNumber) return;
        if (!earthquakeData || !Array.isArray(earthquakeData.features)) {
            throw new Error("USGS returned an invalid earthquake catalog response.");
        }

        const daily = validateWeatherData(weatherData.daily);
        const current = weatherData.current;
        displayEarthquakeFrequency(earthquakeData.features, dateRange);
        displayMagnitudeDistribution(earthquakeData.features);
        displayEarthquakeEvents(earthquakeData.features);
        displayTemperature(daily);
        displayRainfall(daily);
        displayWeatherInsights(daily);
        displayEmptyDataMessages(earthquakeData.features, daily, dateRange);
        updateStats(earthquakeData.features, daily, current, dateRange);

        lastUpdated.textContent =
            `Last Updated: ${new Date().toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}`;
        setLoading(false, "Dashboard data loaded.");
    } catch (error) {
        if (currentRequest !== requestNumber || error.name === "AbortError") return;

        console.error("IpilWatch data request failed:", error);
        destroyCharts();
        resetEarthquakeEvents("Event details unavailable");
        setWeatherInsightsMessage("Forecast insights unavailable.");
        errorMessage.textContent =
            `${error.message} Check your connection and try again.`;
        errorMessage.hidden = false;
        lastUpdated.textContent = "Data could not be refreshed.";
        setLoading(false, "System Offline");
        systemStatus.dataset.state = "error";
        systemStatusText.textContent = "Data unavailable";
    }
}

function displayEmptyDataMessages(features, daily, dateRange) {
    if (features.length === 0) {
        earthquakeEmpty.textContent =
            `No catalog earthquakes of magnitude 2.5 or greater were returned within 200 km from ${dateRange.startDate} through ${dateRange.endDate}.`;
        earthquakeEmpty.hidden = false;
    }

    if (daily.time.length === 0) {
        temperatureEmpty.textContent = "No daily forecast data was returned for this location.";
        temperatureEmpty.hidden = false;
        rainfallEmpty.textContent = "No daily forecast data was returned for this location.";
        rainfallEmpty.hidden = false;
    }
}

function displayEarthquakeEvents(features) {
    const mostRecentEvents = features
        .slice()
        .sort((first, second) => {
            const firstTime = first && first.properties && first.properties.time;
            const secondTime = second && second.properties && second.properties.time;
            if (!Number.isFinite(firstTime)) return Number.isFinite(secondTime) ? 1 : 0;
            if (!Number.isFinite(secondTime)) return -1;
            return secondTime - firstTime;
        });

    earthquakeEventPreview.replaceChildren();
    allEarthquakeEventRows.replaceChildren();
    mostRecentEvents.slice(0, 3).forEach(feature => {
        const properties = feature && feature.properties ? feature.properties : {};
        const coordinates = feature && feature.geometry && feature.geometry.coordinates;
        const preview = document.createElement("article");
        const magnitude = document.createElement("strong");
        const copy = document.createElement("div");
        const place = document.createElement("div");
        const metadata = document.createElement("div");
        const magnitudeText = Number.isFinite(properties.mag)
            ? properties.mag.toFixed(1)
            : "N/A";
        const placeText =
            typeof properties.place === "string" && properties.place.trim()
                ? properties.place
                : "Location not reported";
        const eventDate = Number.isFinite(properties.time) ? new Date(properties.time) : null;
        const timeText = eventDate && Number.isFinite(eventDate.getTime())
            ? eventDate.toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "Asia/Manila"
            })
            : "Time not reported";
        const depthText =
            Array.isArray(coordinates) && Number.isFinite(coordinates[2])
                ? `${coordinates[2].toFixed(1)} km`
                : "Depth not reported";

        preview.className = "event-preview-item";
        magnitude.className = "event-magnitude-badge";
        magnitude.textContent = magnitudeText;
        copy.className = "event-preview-copy";
        place.className = "event-preview-place";
        place.textContent = placeText;
        metadata.className = "event-preview-meta";
        metadata.textContent = `${timeText} · ${depthText}`;
        copy.append(place, metadata);
        preview.append(magnitude, copy);
        earthquakeEventPreview.append(preview);
    });

    mostRecentEvents.forEach(feature => {
        const properties = feature && feature.properties ? feature.properties : {};
        const coordinates = feature && feature.geometry && feature.geometry.coordinates;
        const cells = [
            Number.isFinite(properties.mag) ? properties.mag.toFixed(1) : "Not reported",
            typeof properties.place === "string" && properties.place.trim()
                ? properties.place
                : "Location not reported",
            formatEventTime(properties.time),
            Array.isArray(coordinates) && Number.isFinite(coordinates[2])
                ? `${coordinates[2].toFixed(1)} km`
                : "Not reported"
        ];
        const row = document.createElement("tr");
        cells.forEach((value, index) => {
            const cell = document.createElement("td");
            if (index === 0) cell.className = "event-magnitude";
            cell.textContent = value;
            row.append(cell);
        });
        allEarthquakeEventRows.append(row);
    });

    if (features.length === 0) {
        const empty = document.createElement("p");
        empty.className = "event-empty";
        empty.textContent = "No earthquake events are available for this date range.";
        earthquakeEventPreview.append(empty);
    }

    const countText = `${features.length} matching event${features.length === 1 ? "" : "s"}`;
    eventCountLabel.textContent = features.length > 3
        ? `Showing 3 of ${features.length}`
        : countText;
    dialogEventCount.textContent = countText;
    viewAllEventsButton.disabled = features.length === 0;
}

function formatEventTime(timestamp) {
    if (!Number.isFinite(timestamp)) return "Time not reported";
    const eventDate = new Date(timestamp);
    if (!Number.isFinite(eventDate.getTime())) return "Time not reported";
    return eventDate.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Manila"
    });
}

function displayWeatherInsights(daily) {
    precipitationProbabilities.replaceChildren();
    const probabilities = daily.precipitation_probability_max;

    if (!Array.isArray(probabilities) || probabilities.length !== daily.time.length ||
        !probabilities.some(Number.isFinite)) {
        const unavailable = document.createElement("span");
        unavailable.className = "probability-placeholder";
        unavailable.textContent = "Precipitation probability data is not available for this forecast.";
        precipitationProbabilities.append(unavailable);
    } else {
        daily.time.forEach((date, index) => {
            const item = document.createElement("div");
            const dateLabel = document.createElement("span");
            const valueLabel = document.createElement("strong");
            item.className = "probability-item";
            dateLabel.textContent = formatDateLabel(date);
            valueLabel.textContent = Number.isFinite(probabilities[index])
                ? `${probabilities[index]}%`
                : "Not available";
            item.append(dateLabel, valueLabel);
            precipitationProbabilities.append(item);
        });
    }

    const windSpeeds = daily.wind_speed_10m_max;
    const validWindSpeeds = windSpeeds
        .map((speed, index) => ({ speed, index }))
        .filter(item => Number.isFinite(item.speed));

    if (validWindSpeeds.length === 0) {
        weatherWindSummary.textContent = "Maximum wind forecast not available.";
        return;
    }

    const peakWind = validWindSpeeds.reduce((peak, item) =>
        item.speed > peak.speed ? item : peak
    );
    weatherWindSummary.textContent =
        `Peak wind: ${peakWind.speed.toFixed(1)} km/h on ${formatDateLabel(daily.time[peakWind.index])}`;
}

function createChart(id, type, labels, datasets, xAxisTitle, yAxisTitle, beginAtZero = true) {
    const canvas = document.getElementById(id);
    charts[id] = new Chart(canvas, {
        type,
        data: { labels, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            font: {
                family: 'Inter, "Segoe UI", Arial, sans-serif'
            },
            interaction: {
                intersect: false,
                mode: "index"
            },
            animation: {
                duration: 750,
                easing: "easeOutQuart"
            },
            plugins: {
                legend: {
                    display: true,
                    position: "top",
                    labels: {
                        color: "#68788b",
                        usePointStyle: true,
                        pointStyle: "circle",
                        boxWidth: 7,
                        boxHeight: 7,
                        padding: 16,
                        font: {
                            size: 10,
                            weight: "600"
                        }
                    }
                },
                tooltip: {
                    backgroundColor: "#172638",
                    titleColor: "#ffffff",
                    bodyColor: "#ffffff",
                    padding: 10,
                    cornerRadius: 7,
                    displayColors: true
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: xAxisTitle,
                        color: "#788797",
                        font: {
                            size: 10,
                            weight: "600"
                        }
                    },
                    grid: {
                        display: false
                    },
                    border: {
                        display: false
                    },
                    ticks: {
                        color: "#788797",
                        maxRotation: 0,
                        autoSkip: true,
                        font: {
                            size: 10
                        }
                    }
                },
                y: {
                    beginAtZero,
                    title: {
                        display: true,
                        text: yAxisTitle,
                        color: "#788797",
                        font: {
                            size: 10,
                            weight: "600"
                        }
                    },
                    grid: {
                        color: "rgba(57, 78, 101, 0.1)"
                    },
                    border: {
                        display: false
                    },
                    ticks: {
                        color: "#788797",
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

function formatDateLabel(dateString) {
    const date = new Date(`${dateString}T00:00:00Z`);
    return date.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        timeZone: "UTC"
    });
}

function displayEarthquakeFrequency(features, dateRange) {
    const startTime = Date.parse(`${dateRange.startDate}T00:00:00Z`);
    const dates = Array.from({ length: dateRange.dayCount }, (_, index) =>
        new Date(startTime + index * 86400000).toISOString().slice(0, 10)
    );
    const dailyCounts = new Map(dates.map(date => [date, 0]));
    features.forEach(feature => {
        const timestamp = feature && feature.properties && feature.properties.time;
        if (!Number.isFinite(timestamp)) return;

        const eventDate = new Date(timestamp + PHILIPPINES_UTC_OFFSET_MS)
            .toISOString()
            .slice(0, 10);
        if (dailyCounts.has(eventDate)) {
            dailyCounts.set(eventDate, dailyCounts.get(eventDate) + 1);
        }
    });

    createChart(
        "earthquakeFrequencyChart",
        "bar",
        dates.map(formatDateLabel),
        [{
            label: "Earthquakes (magnitude 2.5+)",
            data: dates.map(date => dailyCounts.get(date)),
            backgroundColor: "rgba(242, 140, 56, 0.82)",
            borderColor: "#f28c38",
            borderRadius: 5
        }],
        "Day",
        "Number of earthquakes"
    );
}

function displayMagnitudeDistribution(features) {
    const categories = ["2.5–2.9", "3.0–3.9", "4.0–4.9", "5.0–5.9", "6.0+"];
    const counts = [0, 0, 0, 0, 0];

    features.forEach(feature => {
        const magnitude = feature && feature.properties && feature.properties.mag;
        if (!Number.isFinite(magnitude) || magnitude < 2.5) return;

        if (magnitude < 3) counts[0]++;
        else if (magnitude < 4) counts[1]++;
        else if (magnitude < 5) counts[2]++;
        else if (magnitude < 6) counts[3]++;
        else counts[4]++;
    });

    createChart(
        "earthquakeMagnitudeChart",
        "bar",
        categories,
        [{
            label: "Earthquakes",
            data: counts,
            backgroundColor: "rgba(255, 173, 101, 0.9)",
            borderColor: "#f28c38",
            borderRadius: 5
        }],
        "Magnitude (Mw)",
        "Number of earthquakes"
    );
}

function displayTemperature(daily) {
    const labels = daily.time.map(formatDateLabel);
    createChart(
        "temperatureChart",
        "line",
        labels,
        [
            {
                label: "Maximum temperature",
                data: daily.temperature_2m_max,
                borderColor: "#42a9e5",
                backgroundColor: "rgba(66, 169, 229, 0.08)",
                pointBackgroundColor: "#42a9e5",
                pointBorderColor: "#ffffff",
                pointBorderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 5,
                borderWidth: 2,
                tension: 0.3
            },
            {
                label: "Minimum temperature",
                data: daily.temperature_2m_min,
                borderColor: "#299b75",
                backgroundColor: "rgba(41, 155, 117, 0.05)",
                pointBackgroundColor: "#299b75",
                pointBorderColor: "#ffffff",
                pointBorderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 5,
                borderWidth: 2,
                tension: 0.3
            }
        ],
        "Day",
        "Temperature (°C)",
        false
    );
}

function displayRainfall(daily) {
    createChart(
        "rainfallChart",
        "bar",
        daily.time.map(formatDateLabel),
        [{
            label: "Precipitation",
            data: daily.precipitation_sum,
            backgroundColor: "rgba(41, 155, 117, 0.78)",
            borderColor: "#299b75",
            borderRadius: 5
        }],
        "Day",
        "Precipitation (mm)"
    );
}

locationDropdownButton.addEventListener("click", () => {
    if (locationDropdown.hidden) {
        openLocationDropdown();
    } else {
        closeLocationDropdown();
    }
});

locationDropdownButton.addEventListener("keydown", event => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    event.preventDefault();
    openLocationDropdown();
    const selectedOption = locationOptions.querySelector(".location-option.selected:not([hidden])");
    (selectedOption || locationOptions.querySelector(".location-option:not([hidden])"))?.focus();
});

locationSearch.addEventListener("input", filterLocationOptions);
locationSearch.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        event.preventDefault();
        closeLocationDropdown(true);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const visibleOptions = locationOptions.querySelectorAll(".location-option:not([hidden])");
        const target = event.key === "ArrowDown"
            ? visibleOptions[0]
            : visibleOptions[visibleOptions.length - 1];
        target?.focus();
    }
});

locationOptions.addEventListener("click", event => {
    const option = event.target.closest(".location-option");
    if (!option) return;

    locationSelect.value = option.dataset.location;
    locationSelect.dispatchEvent(new Event("change", { bubbles: true }));
    closeLocationDropdown(true);
});

locationOptions.addEventListener("keydown", event => {
    const currentOption = event.target.closest(".location-option");
    if (!currentOption) return;
    if (event.key === "Escape") {
        event.preventDefault();
        closeLocationDropdown(true);
        return;
    }

    const visibleOptions = Array.from(
        locationOptions.querySelectorAll(".location-option:not([hidden])")
    );
    const currentIndex = visibleOptions.indexOf(currentOption);
    let targetIndex = currentIndex;

    if (event.key === "ArrowDown") targetIndex = Math.min(currentIndex + 1, visibleOptions.length - 1);
    if (event.key === "ArrowUp") targetIndex = Math.max(currentIndex - 1, 0);
    if (event.key === "Home") targetIndex = 0;
    if (event.key === "End") targetIndex = visibleOptions.length - 1;

    if (targetIndex !== currentIndex) {
        event.preventDefault();
        visibleOptions[targetIndex].focus();
    }
});

document.addEventListener("pointerdown", event => {
    if (!locationPicker.contains(event.target)) closeLocationDropdown();
});

locationPicker.addEventListener("focusout", event => {
    if (!locationPicker.contains(event.relatedTarget)) closeLocationDropdown();
});

locationSelect.addEventListener("change", () => {
    loadDashboard(locationSelect.value);
});

earthquakeStartDate.addEventListener("change", () => {
    loadDashboard(locationSelect.value);
});

earthquakeEndDate.addEventListener("change", () => {
    loadDashboard(locationSelect.value);
});

refreshButton.addEventListener("click", () => {
    loadDashboard(locationSelect.value);
});

viewAllEventsButton.addEventListener("click", () => {
    if (!viewAllEventsButton.disabled) {
        eventsDialog.showModal();
    }
});

closeEventsDialog.addEventListener("click", () => {
    eventsDialog.close();
});

eventsDialog.addEventListener("click", event => {
    if (event.target === eventsDialog) {
        eventsDialog.close();
    }
});

navToggleButton.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("nav-open");
    navToggleButton.setAttribute("aria-expanded", String(isOpen));
    navToggleButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

function setActiveNavigation(activeView) {
    navigationLinks.forEach(link => {
        const isActive = link.dataset.viewTarget === activeView;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function showView(viewName, updateHistory = true) {
    const activePanel = document.querySelector(`[data-view-panel="${viewName}"]`);
    if (!activePanel) return false;

    viewPanels.forEach(panel => {
        panel.hidden = panel !== activePanel;
        if (panel !== activePanel) panel.classList.remove("view-enter");
    });
    activePanel.classList.remove("view-enter");
    void activePanel.offsetWidth;
    activePanel.classList.add("view-enter");

    setActiveNavigation(viewName);
    sidebar.classList.remove("nav-open");
    navToggleButton.setAttribute("aria-expanded", "false");
    navToggleButton.setAttribute("aria-label", "Open navigation menu");

    const viewTitles = {
        dashboard: "Executive Overview",
        weather: "Weather Analytics",
        earthquake: "Earthquake Analytics",
        about: "About IpilWatch"
    };
    document.title = `IpilWatch | ${viewTitles[viewName]}`;

    if (updateHistory && window.location.hash !== `#${activePanel.id}`) {
        window.history.pushState({ view: viewName }, "", `#${activePanel.id}`);
    }

    window.requestAnimationFrame(() => {
        Object.values(charts).forEach(chart => chart.resize());
    });
    return true;
}

function getViewFromLocation() {
    const viewName = window.location.hash.replace("#view-", "");
    return document.querySelector(`[data-view-panel="${viewName}"]`)
        ? viewName
        : "dashboard";
}

viewLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showView(link.dataset.viewTarget);
    });
});

window.addEventListener("popstate", () => showView(getViewFromLocation(), false));

Object.entries(locations).forEach(([key, location]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = location.name;
    locationSelect.append(option);

    const optionButton = locationOptionTemplate.content.firstElementChild.cloneNode(true);
    optionButton.dataset.location = key;
    optionButton.dataset.name = normalizeLocationName(location.name);
    optionButton.querySelector(".location-option-name").textContent = location.name;
    locationOptions.append(optionButton);
});
locationSelect.value = "dona-josefa";
updateLocationLabels(locations[locationSelect.value]);

mountContentViews();
initializeDateRange();
const initialView = getViewFromLocation();
showView(initialView, false);
if (window.location.hash !== `#view-${initialView}`) {
    window.history.replaceState({ view: initialView }, "", `#view-${initialView}`);
}
loadDashboard(locationSelect.value);
