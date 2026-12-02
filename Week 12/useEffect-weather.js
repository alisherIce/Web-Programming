const { useEffect, useRef, useState } = React;

const conditions = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Drizzle",
  55: "Dense drizzle", 56: "Freezing drizzle", 57: "Dense freezing drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Freezing rain",
  67: "Heavy freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow",
  77: "Snow grains", 80: "Rain showers", 81: "Rain showers", 82: "Heavy showers",
  85: "Snow showers", 86: "Heavy snow showers", 95: "Thunderstorm",
  96: "Thunderstorm with hail", 99: "Thunderstorm with heavy hail",
};

function WeatherDashboard() {
  const [mode, setMode] = useState("city");
  const [cityQuery, setCityQuery] = useState("Seongnam");
  const [latitude, setLatitude] = useState("37.44");
  const [longitude, setLongitude] = useState("127.14");
  const [location, setLocation] = useState({ type: "city", value: "Seongnam" });
  const [result, setResult] = useState({ status: "loading", city: "Seongnam" });
  const locationRequest = useRef(0);

  useEffect(() => {
    const requestId = ++locationRequest.current;
    const controller = new AbortController();
    const { signal } = controller;
    async function loadWeather() {
      setResult({ status: "loading", city: location.value || "your location" });
      try {
        let place;
        if (location.type === "city") {
          const searchUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
          searchUrl.search = new URLSearchParams({ name: location.value, count: "1", language: "en", format: "json" });
          const searchResponse = await fetch(searchUrl, { signal });
          if (!searchResponse.ok) throw new Error(`City lookup failed (${searchResponse.status}). Try again.`);
          const searchData = await searchResponse.json();
          const found = searchData.results?.[0];
          if (!found) throw new Error(`No city found for “${location.value}”. Check the spelling and try again.`);
          place = { name: found.name, admin1: found.admin1, country: found.country, latitude: found.latitude, longitude: found.longitude, timezone: found.timezone };
        } else {
          place = { name: `${location.latitude.toFixed(2)}°, ${location.longitude.toFixed(2)}°`, country: "Coordinate search", latitude: location.latitude, longitude: location.longitude, timezone: "auto" };
        }
        const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
        weatherUrl.search = new URLSearchParams({
          latitude: String(place.latitude), longitude: String(place.longitude),
          current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day",
          timezone: "auto",
        });
        const weatherResponse = await fetch(weatherUrl, { signal });
        if (!weatherResponse.ok) throw new Error(`Weather request failed (${weatherResponse.status}). Try again.`);
        const weatherData = await weatherResponse.json();
        if (!weatherData.current) throw new Error("The weather service returned no current conditions.");
        if (requestId === locationRequest.current) setResult({ status: "ready", place, current: weatherData.current, units: weatherData.current_units });
      } catch (error) {
        if (error.name === "AbortError") return;
        if (requestId === locationRequest.current) setResult({ status: "error", message: error instanceof TypeError ? "Could not reach the weather service. Check your connection and try again." : error.message });
      }
    }
    loadWeather();
    return () => controller.abort();
  }, [location]);

  function searchCity(event) {
    event.preventDefault();
    const value = cityQuery.trim();
    if (!value) return;
    locationRequest.current += 1;
    setLocation({ type: "city", value });
  }
  function searchCoordinates(event) {
    event.preventDefault();
    locationRequest.current += 1;
    const lat = Number(latitude);
    const lon = Number(longitude);
    if (latitude.trim() === "" || longitude.trim() === "" || !Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      setResult({ status: "error", message: "Enter a latitude from −90 to 90 and a longitude from −180 to 180." });
      return;
    }
    locationRequest.current += 1;
    setLocation({ type: "coordinates", latitude: lat, longitude: lon, value: `${lat}, ${lon}` });
  }
  function useCurrentLocation() {
    const requestId = ++locationRequest.current;
    if (!navigator.geolocation) {
      setResult({ status: "error", message: "This browser does not provide location access. Enter coordinates instead." });
      return;
    }
    setResult({ status: "loading", city: "your current location" });
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (requestId !== locationRequest.current) return;
      const lat = Number(coords.latitude.toFixed(4));
      const lon = Number(coords.longitude.toFixed(4));
      setLatitude(String(lat));
      setLongitude(String(lon));
      setLocation({ type: "coordinates", latitude: lat, longitude: lon, value: "your current location" });
    }, (error) => {
      if (requestId !== locationRequest.current) return;
      const message = error.code === 1 ? "Location permission was not granted. You can enter coordinates manually." : error.code === 3 ? "Location lookup timed out. Try again or enter coordinates." : "Your location is unavailable. Enter coordinates manually.";
      setResult({ status: "error", message });
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  }

  const { status } = result;
  return (
    <section className="panel weather-panel" aria-labelledby="weather-title">
      <div className="panel-heading"><div><div className="mono">CURRENT CONDITIONS</div><h2 id="weather-title">Weather at a glance</h2></div><span className={`weather-state state-${status}`}>{status === "ready" ? "LIVE" : status.toUpperCase()}</span></div>
      <div className="location-modes" role="group" aria-label="Choose a weather search method">
        <button type="button" className={`btn ${mode === "city" ? "primary" : "secondary"}`} aria-pressed={mode === "city"} onClick={() => setMode("city")}>Search by city</button>
        <button type="button" className={`btn ${mode === "coordinates" ? "primary" : "secondary"}`} aria-pressed={mode === "coordinates"} onClick={() => setMode("coordinates")}>Enter latitude &amp; longitude</button>
      </div>
      {mode === "city" ? <form className="weather-search" onSubmit={searchCity} role="search">
        <label className="sr-only" htmlFor="city-search">City name</label><input id="city-search" value={cityQuery} onChange={(event) => setCityQuery(event.target.value)} placeholder="Search a city" autoComplete="off" />
        <button className="btn primary" type="submit" disabled={!cityQuery.trim()}>Search city</button>
      </form> : <form className="weather-search coordinate-search" onSubmit={searchCoordinates}>
        <div><label htmlFor="weather-latitude">Latitude (−90 to 90)</label><input id="weather-latitude" type="number" step="any" min="-90" max="90" value={latitude} onChange={(event) => setLatitude(event.target.value)} placeholder="37.44" required /></div>
        <div><label htmlFor="weather-longitude">Longitude (−180 to 180)</label><input id="weather-longitude" type="number" step="any" min="-180" max="180" value={longitude} onChange={(event) => setLongitude(event.target.value)} placeholder="127.14" required /></div>
        <button className="btn primary" type="submit">Search coordinates</button>
      </form>}
      <button className="btn secondary location-button" type="button" onClick={useCurrentLocation}>Use my current location</button>
      {status === "loading" && <div className="weather-message" role="status"><span className="spinner" aria-hidden="true"></span><span>Finding current conditions for {result.city || "your location"}…</span></div>}
      {status === "error" && <div className="weather-message error" role="alert"><strong>Could not load weather</strong><span>{result.message}</span></div>}
      {status === "ready" && <div className="weather-result">
        <div className="weather-main"><span className="weather-icon" aria-hidden="true">{result.current.is_day ? "☀️" : "🌙"}</span><div><p className="place-name">{result.place.name}{result.place.admin1 ? `, ${result.place.admin1}` : ""}</p><p className="country">{result.place.country}</p><p className="description">{conditions[result.current.weather_code] || "Current conditions"}</p></div><div className="temperature">{Math.round(result.current.temperature_2m)}<span>{result.units.temperature_2m}</span></div></div>
        <div className="weather-metrics"><div><span>Feels like</span><strong>{Math.round(result.current.apparent_temperature)}{result.units.apparent_temperature}</strong></div><div><span>Humidity</span><strong>{result.current.relative_humidity_2m}{result.units.relative_humidity_2m}</strong></div><div><span>Wind</span><strong>{Math.round(result.current.wind_speed_10m)} {result.units.wind_speed_10m}</strong></div></div>
        <p className="updated">Coordinates: {result.place.latitude.toFixed(4)}, {result.place.longitude.toFixed(4)} · Local time zone: {result.place.timezone || "city time"}</p>
      </div>}
      <p className="attribution">Weather data from <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>. Search needs an internet connection. Location permission is requested only if you choose the location button.</p>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("weather-app")).render(<WeatherDashboard />);

function GitHubLookup() {
  const [draft, setDraft] = useState("");
  const [request, setRequest] = useState({ username: "", immediate: false, key: 0 });
  const [status, setStatus] = useState({ type: "idle" });
  useEffect(() => {
    const username = request.username.trim();
    if (!username) { setStatus({ type: "idle" }); return undefined; }
    const controller = new AbortController();
    setStatus({ type: "loading" });
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } });
        if (response.status === 404) { setStatus({ type: "not-found", message: `No GitHub account named “${username}” was found.` }); return; }
        if (response.status === 403) throw new Error("GitHub API rate limit reached. Wait a moment and try again.");
        if (!response.ok) throw new Error(`GitHub lookup failed (${response.status}). Try again.`);
        setStatus({ type: "ready", profile: await response.json() });
      } catch (error) {
        if (error.name === "AbortError") return;
        setStatus({ type: "error", message: error instanceof TypeError ? "Could not reach GitHub. Check your connection and try again." : error.message });
      }
    }, request.immediate ? 0 : 500);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [request]);
  function updateDraft(event) {
    const value = event.target.value;
    setDraft(value);
    setRequest((current) => ({ username: value.trim(), immediate: false, key: current.key + 1 }));
  }
  function search(event) {
    event.preventDefault();
    const username = draft.trim();
    setRequest((current) => ({ username, immediate: true, key: current.key + 1 }));
  }
  return <div className="panel">
    <form className="github-search" onSubmit={search}><label className="sr-only" htmlFor="github-username">GitHub username</label><input id="github-username" value={draft} onChange={updateDraft} placeholder="Try octocat" autoComplete="off"/><button className="btn primary" type="submit" disabled={!draft.trim()}>Search now</button></form>
    {status.type === "idle" && <p className="muted" role="status">Enter a username to start a 500 ms debounced search, or choose Search now.</p>}
    {status.type === "loading" && <p className="weather-message" role="status">Looking up {request.username}…</p>}
    {(status.type === "error" || status.type === "not-found") && <p className="weather-message error" role="alert">{status.message}</p>}
    {status.type === "ready" && <article className="github-card"><img src={status.profile.avatar_url} alt={`${status.profile.login} avatar`}/><div><h3>{status.profile.name || status.profile.login}</h3><p><a href={status.profile.html_url} target="_blank" rel="noopener noreferrer">@{status.profile.login} ↗</a></p>{status.profile.bio && <p>{status.profile.bio}</p>}<div className="github-stats"><span><strong>{status.profile.followers}</strong> followers</span><span><strong>{status.profile.public_repos}</strong> public repos</span></div></div></article>}
    <p className="attribution">Profile data from the public GitHub Users API. Search requires an internet connection.</p>
  </div>;
}

function EffectCard({ number, title, description, children }) {
  return <article className="practice-card effect-card"><div className="practice-number">{number}</div><h3>{title}</h3><p>{description}</p>{children}</article>;
}

function PageTitleSync() {
  const [title, setTitle] = useState("");
  useEffect(() => {
    const original = document.title;
    document.title = title.trim() ? `${title.trim()} · Week 12` : original;
    return () => { document.title = original; };
  }, [title]);
  return <EffectCard number="01" title="Sync the page title" description="Update document.title from state and restore its prior value in effect cleanup.">
    <label htmlFor="dynamic-title">New title</label><input id="dynamic-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Type a title"/><p className="practice-meta">Tab title: {title.trim() || "Week 12.02 | Weather Dashboard"}</p>
  </EffectCard>;
}

function FetchExample() {
  const [state, setState] = useState({ type: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    fetch("https://jsonplaceholder.typicode.com/users/1", { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error("User service is unavailable."); return response.json(); })
      .then((user) => setState({ type: "ready", user }))
      .catch((error) => { if (error.name !== "AbortError") setState({ type: "error", message: "Could not load the sample user." }); });
    return () => controller.abort();
  }, []);
  return <EffectCard number="02" title="Fetch once on mount" description="An empty dependency list runs this request after the component mounts.">
    {state.type === "loading" && <p className="muted" role="status">Loading sample user…</p>}
    {state.type === "error" && <p className="weather-message error" role="alert">{state.message}</p>}
    {state.type === "ready" && <div className="effect-user"><span aria-hidden="true">✉</span><span><strong>{state.user.name}</strong><br/><a href={`mailto:${state.user.email}`}>{state.user.email}</a></span></div>}
  </EffectCard>;
}

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const interval = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(interval);
  }, [running]);
  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return <EffectCard number="03" title="Stopwatch cleanup" description="Start an interval and clear it when stopped or when this component unmounts.">
    <div className="practice-controls"><output className="practice-count" aria-live="polite">{time}</output><button className="btn small" onClick={() => setRunning((value) => !value)}>{running ? "Stop" : "Start"}</button><button className="btn secondary" onClick={() => { setRunning(false); setSeconds(0); }}>Reset</button></div>
  </EffectCard>;
}

ReactDOM.createRoot(document.getElementById("github-lookup-app")).render(<GitHubLookup/>);
ReactDOM.createRoot(document.getElementById("effect-practice-app")).render(<div className="practice-grid"><PageTitleSync/><FetchExample/><Stopwatch/></div>);
