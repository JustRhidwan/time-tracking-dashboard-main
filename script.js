fetch("data.json")
  .then(response => response.json())
  .then(data => {
    function updateTimeframe(timeframe) {
      data.forEach(activity => {
        const key = activity.title.toLowerCase().replace("-", "");
        document.querySelector(`.${key}-current`).textContent = activity.timeframes[timeframe].current + "hrs";
        document.querySelector(`.${key}-previous`).textContent = "Last " + timeframe.charAt(0).toUpperCase() + timeframe.slice(1) + " - " + activity.timeframes[timeframe].previous + "hrs";
      });
    }

    document.getElementById("daily").addEventListener("click", () => updateTimeframe("daily"));
    document.getElementById("weekly").addEventListener("click", () => updateTimeframe("weekly"));
    document.getElementById("monthly").addEventListener("click", () => updateTimeframe("monthly"));

    // Set default view
    updateTimeframe("daily");
  });

