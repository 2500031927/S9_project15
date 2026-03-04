import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function UserId({ setRole }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const API_URL =
    "https://api.open-meteo.com/v1/forecast?latitude=17.9&longitude=79.6&current_weather=true";

  const fetchWeather = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setWeather(data.current_weather);
    } catch (error) {
      console.error("Failed to fetch weather:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const logout = () => {
    localStorage.removeItem("role");
    if (setRole) setRole(null);
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #D2B48C, #8B5E3C)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold mb-0" style={{ color: "#6B4226" }}>
                User Dashboard
              </h2>
              <button
                className="btn btn-light"
                style={{ borderRadius: "8px" }}
                onClick={logout}
              >
                Logout
              </button>
            </div>

            {/* Weather Card */}
            <div
              className="card shadow-lg"
              style={{
                borderRadius: "20px",
                backgroundColor: "#F5E6D3",
                boxShadow: "0 15px 40px rgba(107,66,38,0.25)",
                border: "none",
              }}
            >
              <div className="card-body text-center p-5">
                <h4 className="mb-4" style={{ color: "#8B5E3C" }}>
                  Current Weather
                </h4>

                {loading ? (
                  <div
                    className="spinner-border"
                    style={{ color: "#6B4226" }}
                    role="status"
                  ></div>
                ) : weather ? (
                  <>
                    <h1 className="display-1 fw-bold mb-0">
                      {weather.temperature}°C
                    </h1>

                    <p className="lead mb-4">
                      Wind: {weather.windspeed} km/h
                    </p>

                    <button
                      className="btn text-white"
                      style={{
                        backgroundColor: "#6B4226",
                        borderRadius: "8px",
                      }}
                      onClick={fetchWeather}
                    >
                      Refresh Data
                    </button>
                  </>
                ) : (
                  <p className="text-danger">
                    Unable to load weather data.
                  </p>
                )}
              </div>

              <div className="card-footer text-center small">
                Location: 17.9°N, 79.6°E
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default UserId;