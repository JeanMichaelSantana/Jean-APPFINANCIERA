// main.js - Finanzas DOP Cyberpunk
const API_KEY = "f6edf36d40b8acc4aadb8334";   // ←←← REEMPLAZA CON TU CLAVE DE exchangerate-api.com

const currencies = [
    {code:"USD", name:"Dólar EE.UU.", flag:"🇺🇸"},
    {code:"EUR", name:"Euro", flag:"🇪🇺"},
    {code:"GBP", name:"Libra Esterlina", flag:"🇬🇧"},
    {code:"JPY", name:"Yen Japonés", flag:"🇯🇵"},
    {code:"CNY", name:"Yuan Chino", flag:"🇨🇳"},
    {code:"CAD", name:"Dólar Canadiense", flag:"🇨🇦"},
    {code:"AUD", name:"Dólar Australiano", flag:"🇦🇺"},
    {code:"CHF", name:"Franco Suizo", flag:"🇨🇭"},
    {code:"MXN", name:"Peso Mexicano", flag:"🇲🇽"},
    {code:"BRL", name:"Real Brasileño", flag:"🇧🇷"},
    {code:"INR", name:"Rupia India", flag:"🇮🇳"},
    {code:"RUB", name:"Rublo Ruso", flag:"🇷🇺"}
];

let ratesData = {};
let charts = {};

// Cargar tasas
async function loadRates() {
    const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/DOP`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.result !== "success") throw new Error("API Error");
        ratesData = data.conversion_rates;
        renderCards();
    } catch (e) {
        alert("Error al cargar tasas. Verifica tu API Key.");
        console.error(e);
    }
}

// Renderizar tarjetas
function renderCards() {
    const container = document.getElementById("cardsContainer");
    container.innerHTML = "";

    currencies.forEach((cur, index) => {
        const rate = ratesData[cur.code] || 0; // tasa: 1 DOP = X foreign
        const foreignAmount = (1000 / rate).toFixed(2); // ejemplo con 1000 DOP

        const cardHTML = `
            <div class="col-lg-4 col-md-6 col-12">
                <div class="card-cyber p-4 text-center h-100">
                    <div class="display-1 mb-3">${cur.flag}</div>
                    <h5 class="text-light">${cur.name} (${cur.code})</h5>
                    <h2 class="text-neon mb-1">${parseFloat(rate).toFixed(4)}</h2>
                    <p class="text-cyan small">1 DOP = ${rate.toFixed(4)} ${cur.code}</p>
                    
                    <div id="chart-${cur.code}" style="height: 140px;"></div>
                    
                    <div class="mt-3 fw-bold text-warning" id="calc-${cur.code}">
                        1000 DOP = ${(1000 / rate).toFixed(2)} ${cur.code}
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;

        // Gráfico de tendencia (datos simulados últimos 6 meses)
        setTimeout(() => {
            const options = {
                chart: { type: 'line', height: 140, toolbar: { show: false } },
                series: [{ name: cur.code, data: [1.1, 1.05, 1.08, 1.12, 1.09, 1.15] }],
                xaxis: { categories: ['Ene','Feb','Mar','Abr','May','Jun'], labels: { style: { colors: '#00ffff' } } },
                yaxis: { labels: { style: { colors: '#00ffff' } } },
                stroke: { curve: 'smooth', width: 3, colors: ['#00ffff'] },
                grid: { borderColor: '#222' }
            };
            charts[cur.code] = new ApexCharts(document.getElementById(`chart-${cur.code}`), options);
            charts[cur.code].render();
        }, index * 50);
    });
}

// Actualizar calculador en todas las tarjetas
window.updateAllCards = function() {
    const amount = parseFloat(document.getElementById("amountInput").value) || 0;
    currencies.forEach(cur => {
        const rate = ratesData[cur.code] || 0;
        const result = rate ? (amount / rate).toFixed(2) : "0.00";
        const el = document.getElementById(`calc-${cur.code}`);
        if (el) el.textContent = `${amount} DOP = ${result} ${cur.code}`;
    });
};

// Mostrar modal
window.showProfileModal = function() {
    new bootstrap.Modal(document.getElementById('profileModal')).show();
};

// Iniciar
window.addEventListener('load', () => {
    if (!API_KEY || API_KEY.includes("PEGA_AQUÍ")) {
        alert("⚠️ Reemplaza la API Key en main.js con tu clave real de exchangerate-api.com");
    }
    loadRates();
});