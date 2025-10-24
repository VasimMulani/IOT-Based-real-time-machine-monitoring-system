
let tempData = [];
let vibrationData = [];
let labels = [];
const maxDataPoints = 10;

const ctx = document.getElementById("dataChart").getContext("2d");
const chart = new Chart(ctx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [
            { label: "Temperature (°C)", data: tempData, borderColor: "red", fill: false },
            { label: "Vibration (m/s²)", data: vibrationData, borderColor: "blue", fill: false }
        ]
    },
    options: {
        responsive: true,
        scales: {
            x: { title: { display: true, text: "Time" } },
            y: { title: { display: true, text: "Data" } },
        }
    }
});


// Function to generate random sensor data
function generateSensorData() {
    const temperature = (Math.random() * 50 + 20).toFixed(2); // Temperature between 20°C and 70°C
    const vibration = (Math.random() * 5).toFixed(2); // Vibration level between 0 and 5
    const humidity = (Math.random() * 50 + 30).toFixed(2); // Humidity between 30% and 80%

    let status;
    if (temperature < 70) {
        status = "Running";
    } else if (temperature >= 70 && temperature <= 80) {
        status = "Stopped";
    }  if(temperature >= 90) {
        status = "warning";
    }
        
    
    return { temperature, vibration, humidity, status };
}

// Function to update UI with new sensor data
function updateUI(data) {
    document.getElementById("temperature").innerText = data.temperature;
    document.getElementById("vibration").innerText = data.vibration;
    document.getElementById("status").innerText = data.status;

    // Apply status-based CSS classes
    const statusElement = document.getElementById("status");
    statusElement.className = data.status === "Running" ? "status running" 
        : data.status === "Warning" ? "status warning" 
        : "status stopped";

    // Show alert if temperature > 80°C or vibration > 4.0
    document.getElementById("alert").style.display = (data.temperature > 80 || data.vibration > 4.0) ? "block" : "none";

    updateChart(data.temperature, data.vibration);
}

// Function to update the chart
function updateChart(temperature, vibration) {
    if (labels.length >= maxDataPoints) {
        labels.shift();
        tempData.shift();
        vibrationData.shift();
    }

    const timestamp = new Date().toLocaleTimeString();
    labels.push(timestamp);
    tempData.push(parseFloat(temperature));
    vibrationData.push(parseFloat(vibration));

    chart.update();
}



// Function to fetch real sensor data from API
async function fetchSensorData() {
    try {
        const response = await fetch("http://localhost:8080/api/sensors/latest");
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error("Error fetching sensor data:", error);
    }
}

// Fetch real sensor data every 2 seconds
 setInterval(fetchSensorData, 2000);


// Function to generate and display random sensor data (for simulation)
function generateAndDisplayData() {
    const sensorData = generateSensorData();
    updateUI(sensorData);
}

// Fetch real sensor data every 2 seconds
setInterval(fetchSensorData, 2000);

// Generate random data for simulation every 2 seconds
setInterval(generateAndDisplayData, 2000);

// Initial data load
fetchSensorData();
generateAndDisplayData();





