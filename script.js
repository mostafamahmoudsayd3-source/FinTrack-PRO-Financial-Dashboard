
// ================================
// FINTRACK PRO - MOCK DATA
// ================================

let assets = [
    { id: 1, name: "Bitcoin", symbol: "BTC", price: 67450.82, change: 2.45, cap: 1320000000000, volume: 28500000000, color: "#f7931a" },
    { id: 2, name: "Ethereum", symbol: "ETH", price: 3520.40, change: 1.82, cap: 420000000000, volume: 15200000000, color: "#627eea" },
    { id: 3, name: "Solana", symbol: "SOL", price: 185.20, change: -1.25, cap: 85000000000, volume: 3200000000, color: "#9945ff" },
    { id: 4, name: "BNB", symbol: "BNB", price: 610.30, change: 0.95, cap: 90000000000, volume: 1800000000, color: "#f3ba2f" },
    { id: 5, name: "XRP", symbol: "XRP", price: 0.62, change: -0.75, cap: 34000000000, volume: 1200000000, color: "#346aa9" },
    { id: 6, name: "Cardano", symbol: "ADA", price: 0.48, change: 3.15, cap: 17000000000, volume: 650000000, color: "#0033ad" },
    { id: 7, name: "Dogecoin", symbol: "DOGE", price: 0.16, change: 4.20, cap: 23000000000, volume: 980000000, color: "#c2a633" },
    { id: 8, name: "Avalanche", symbol: "AVAX", price: 38.50, change: -2.10, cap: 14000000000, volume: 450000000, color: "#e84142" }
];


// ================================
// FORMAT NUMBERS
// ================================

function formatPrice(price) {
    return "$" + price.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4
    });
}

function formatMoney(value) {
    return "$" + (value / 1e9).toFixed(2) + "B";
}


// ================================
// MARKET TABLE
// ================================

function renderTable(list = assets) {

    const table = document.getElementById("marketTable");

    table.innerHTML = list.map((coin, index) => `
        <tr>
            <td>${index + 1}</td>

            <td>
                <div class="coin-name">
                    <div style="
                        width:30px;
                        height:30px;
                        display:grid;
                        place-items:center;
                        border-radius:50%;
                        background:${coin.color}22;
                        color:${coin.color};
                        font-weight:bold;
                    ">
                        ${coin.symbol[0]}
                    </div>

                    <div>
                        <strong>${coin.name}</strong>
                        <span>${coin.symbol}</span>
                    </div>
                </div>
            </td>

            <td>${formatPrice(coin.price)}</td>

            <td class="${coin.change >= 0 ? "positive" : "negative"}">
                ${coin.change >= 0 ? "+" : ""}
                ${coin.change.toFixed(2)}%
            </td>

            <td>${formatMoney(coin.cap)}</td>

            <td>${formatMoney(coin.volume)}</td>
        </tr>
    `).join("");
}


// ================================
// MARKET SEARCH
// ================================

document.getElementById("coinSearch").addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const filtered = assets.filter(coin =>
        coin.name.toLowerCase().includes(value) ||
        coin.symbol.toLowerCase().includes(value)
    );

    renderTable(filtered);
});


// ================================
// CHART
// ================================

const labels = [];

const chartData = [];

for (let i = 0; i < 30; i++) {
    labels.push(i + " min");

    chartData.push(
        67450 + Math.random() * 500 - 250
    );
}

const ctx = document.getElementById("marketChart");

const marketChart = new Chart(ctx, {

    type: "line",

    data: {
        labels: labels,

        datasets: [{
            label: "Bitcoin Price",
            data: chartData,

            borderColor: "#3861fb",
            backgroundColor: "rgba(56,97,251,0.12)",

            borderWidth: 2,
            fill: true,
            tension: 0.4,

            pointRadius: 0
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        animation: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: "#8794a9",
                    maxTicksLimit: 8
                }
            },

            y: {
                grid: {
                    color: "#202c40"
                },
                ticks: {
                    color: "#8794a9",
                    callback: value => "$" + value.toLocaleString()
                }
            }
        }
    }
});


// ================================
// UPDATE MARKET DATA
// ================================

function updateMarket() {

    assets.forEach(coin => {

        const movement = (Math.random() - 0.5) * 0.002;

        coin.price *= (1 + movement);

        coin.change += (Math.random() - 0.5) * 0.1;

    });

    const btc = assets.find(coin => coin.symbol === "BTC");

    document.getElementById("bitcoinPrice").textContent =
        formatPrice(btc.price);

    const changeElement = document.getElementById("bitcoinChange");

    changeElement.textContent =
        (btc.change >= 0 ? "+" : "") +
        btc.change.toFixed(2) + "% Today";

    changeElement.className =
        btc.change >= 0 ? "positive" : "negative";

    marketChart.data.labels.push(
        new Date().toLocaleTimeString()
    );

    marketChart.data.datasets[0].data.push(btc.price);

    if (marketChart.data.labels.length > 30) {
        marketChart.data.labels.shift();
        marketChart.data.datasets[0].data.shift();
    }

    marketChart.update("none");

    renderTable(
        assets.filter(coin => {
            const value = document.getElementById("coinSearch").value.toLowerCase();

            return coin.name.toLowerCase().includes(value) ||
                   coin.symbol.toLowerCase().includes(value);
        })
    );
}


// ================================
// REFRESH BUTTON
// ================================

document.getElementById("refreshBtn").addEventListener("click", () => {

    updateMarket();

});


// ================================
// MOBILE SIDEBAR
// ================================

document.getElementById("menuBtn").addEventListener("click", () => {

    document.getElementById("sidebar").classList.toggle("open");

});


// ================================
// NAVIGATION
// ================================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        document.getElementById("sidebar").classList.remove("open");

    });

});


// ================================
// INITIALIZATION
// ================================

renderTable();

if (window.lucide) {
    lucide.createIcons();
}

setInterval(updateMarket, 1000);
