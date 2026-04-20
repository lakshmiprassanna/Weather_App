const apiKey = "b3ecc513ca49527837a14f8d5753bb38";
let chart;

const getWeather = async () => {
  const city = document.getElementById("city").value.trim();
  const status = document.getElementById("status");

  status.innerText = "";
  document.getElementById("weatherData").style.display = "none";
  document.getElementById("chartBox").style.display = "none";

  if (!city) {
    showStatus("Enter a city", "error");
    return;
  }

  try {
    showStatus("Loading...", "loading");

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    if (data.cod != 200) {
      showStatus(data.message, "error");
      return;
    }

    showStatus("", "");

    document.getElementById("weatherData").style.display = "grid";
    document.getElementById("chartBox").style.display = "block";

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + " °C";
    document.getElementById("humidity").innerText = data.main.humidity + " %";
    document.getElementById("wind").innerText = data.wind.speed + " m/s";

    drawChart(data);

  } catch (err) {
    showStatus("Error fetching data", "error");
  }
};

/* 🔥 LINE GRAPH */
const drawChart = (data) => {
  const ctx = document.getElementById("chart").getContext("2d");

  if (chart) chart.destroy();

  const gradient = ctx.createLinearGradient(0, 0, 0, 300);
  gradient.addColorStop(0, "rgba(255,255,255,0.6)");
  gradient.addColorStop(1, "rgba(255,255,255,0.05)");

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Temperature", "Humidity", "Wind"],
      datasets: [{
        label: "Weather Trend",
        data: [
          data.main.temp,
          data.main.humidity,
          data.wind.speed
        ],
        borderColor: "#ffffff",
        backgroundColor: gradient,
        borderWidth: 3,
        pointBackgroundColor: "#ffcc00",
        pointRadius: 6,
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            color: "#fff",
            font: { size: 16 }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" }
        },
        y: {
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" }
        }
      }
    }
  });
};

const showStatus = (msg, type) => {
  const status = document.getElementById("status");
  status.innerText = msg;
  status.className = "status";

  if (type === "error") status.classList.add("error");
  if (type === "loading") status.classList.add("loading");
};

/* Enter key */
document.getElementById("city").addEventListener("keypress", function(e) {
  if (e.key === "Enter") getWeather();
});