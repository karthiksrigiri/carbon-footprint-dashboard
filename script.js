// Emissions Chart
new Chart(document.getElementById("emissionChart"), {
  type: "line",
  data: {
    labels: ["Industry 1.0", "Industry 2.0", "Industry 3.0", "Industry 4.0"],
    datasets: [{
      label: "CO₂ Emissions (Gt/year)",
      data: [5, 15, 25, 18],
      borderWidth: 2
    }]
  }
});

// Offset Chart
new Chart(document.getElementById("offsetChart"), {
  type: "bar",
  data: {
    labels: ["Industry 1.0", "Industry 2.0", "Industry 3.0", "Industry 4.0"],
    datasets: [{
      label: "Carbon Offset %",
      data: [0, 2, 10, 35]
    }]
  }
});

// Energy Mix Chart
new Chart(document.getElementById("energyChart"), {
  type: "pie",
  data: {
    labels: ["Fossil Fuels", "Renewables"],
    datasets: [{
      data: [55, 45]
    }]
  }
});
