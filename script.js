let gaugeChart = null;

// Inicializa o Painel ao carregar o site
document.addEventListener("DOMContentLoaded", function () {
    calculateRisk(32, 25, 40); // Valores padrão iniciais
});

// Captura alteração no simulador de clima
document.getElementById('riskForm').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const temp = parseFloat(document.getElementById('temp').value);
    const humidity = parseFloat(document.getElementById('humidity').value);
    const wind = parseFloat(document.getElementById('wind').value);
    
    calculateRisk(temp, humidity, wind);
});

// Lógica de cálculo simplificado do índice de perigo de incêndio
function calculateRisk(temp, humidity, wind) {
    // Fatores de risco ponderados
    let riskScore = 0;
    
    // Temperatura: mais quente = mais risco
    riskScore += (temp * 1.2);
    
    // Umidade: mais seco = muito mais risco
    riskScore += ((100 - humidity) * 1.5);
    
    // Vento: mais forte = propaga mais rápido
    riskScore += (wind * 0.8);

    // Normalizando pontuação máxima para 100
    let finalPercentage = Math.min(Math.round((riskScore / 250) * 100), 100);
    
    updateGauge(finalPercentage);
    updateRiskBadge(finalPercentage);
}

// Atualiza o gráfico do Chart.js
function updateGauge(score) {
    const ctx = document.getElementById('gaugeChart').getContext('2d');
    const remaining = 100 - score;

    // Determina a cor dinamicamente com base no perigo
    let color = '#2f855a'; // Verde (Baixo)
    if (score > 40 && score <= 70) color = '#dd6b20'; // Laranja (Moderado)
    if (score > 70) color = '#e53e3e'; // Vermelho (Crítico)

    if (gaugeChart) {
        gaugeChart.destroy();
    }

    gaugeChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Risco Calculado', 'Seguro'],
            datasets: [{
                data: [score, remaining],
                backgroundColor: [color, '#e2e8f0'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Atualiza o texto explicativo do alerta do medidor
function updateRiskBadge(score) {
    const badge = document.getElementById('riskBadge');
    badge.className = 'risk-badge'; // reseta classes

    if (score <= 40) {
        badge.innerText = `Risco Baixo (${score}%) - Bioma Seguro`;
        badge.classList.add('status-low');
    } else if (score > 40 && score <= 70) {
        badge.innerText = `Risco Moderado (${score}%) - Redobrar Atenção`;
        badge.classList.add('status-mod');
    } else {
        badge.innerText = `Risco Crítico (${score}%) - Alerta de Evacuação/Combate`;
        badge.classList.add('status-high');
    }
}

// Simulação de adição de ocorrências em tempo real no feed
document.getElementById('reportForm').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const producer = document.getElementById('producer').value;
    const typeText = document.getElementById('type').options[document.getElementById('type').selectedIndex].text;
    const location = document.getElementById('coordinates').value;
    
    const feed = document.getElementById('alertFeed');
    const newAlert = document.createElement('li');
    
    // Formata o horário atual para simular o log instantâneo
    const now = new Date();
    const timeString = `[${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}]`;
    
    newAlert.innerHTML = `<span class="feed-time" style="color:#f56565;">${timeString} CRÍTICO:</span> ${producer} reportou "${typeText}" em (${location}). Vizinhos notificados!`;
    
    // Insere no topo da lista
    feed.insertBefore(newAlert, feed.firstChild);
    
    // Limpa os campos do form após o disparo simulado
    document.getElementById('reportForm').reset();
    alert("Alerta Simulado! No sistema real, mensagens SMS em cascata seriam disparadas para os produtores em um raio de 10km.");
});