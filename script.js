let balance = 10000;
let price = 100;
let position = null;
let entryPrice = 0;
let profitLoss = 0;

const balanceEl = document.getElementById("balance");
const priceEl = document.getElementById("price");
const positionEl = document.getElementById("position");
const plEl = document.getElementById("pl");

let prices = [price];

const ctx = document.getElementById("chart").getContext("2d");
const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: prices.map((_, i) => i),
    datasets: [{
      label: "Price",
      data: prices,
      borderColor: "lime",
      tension: 0.3
    }]
  },
  options: {
    responsive: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: { ticks: { color: "white" } }
    }
  }
});

function updateUI() {
  balanceEl.textContent = balance.toFixed(2);
  priceEl.textContent = price.toFixed(2);
  positionEl.textContent = position ?? "None";
  plEl.textContent = profitLoss.toFixed(2);
}

function updateChart() {
  prices.push(price);
  chart.data.labels.push(prices.length);
  chart.data.datasets[0].data = prices;
  chart.update();
  updateUI();
}

function priceUp() {
  price += Math.random() * 3;
  updateChart();
}

function priceDown() {
  price -= Math.random() * 3;
  updateChart();
}

function buy() {
  if (position) return;
  position = "BUY";
  entryPrice = price;
}

function sell() {
  if (!position) return;
  profitLoss = price - entryPrice;
  balance += profitLoss;
  position = null;
}
