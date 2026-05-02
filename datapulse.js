// datapulse.js

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Theme Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    let isDark = true;

    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        if (isDark) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
        // Update charts colors
        updateChartThemes(isDark);
    });

    // --- Sidebar Toggle for Mobile ---
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const closeSidebar = document.getElementById('closeSidebar');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.add('open');
    });

    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('open');
    });

    // --- Chart.js Configuration ---
    
    // Common Theme Variables
    const getChartColors = (dark) => ({
        gridColor: dark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        textColor: dark ? '#94a3b8' : '#64748b',
        primary: '#6366f1',
        primaryLight: dark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.4)',
        secondary: '#3b82f6',
        success: '#22c55e',
        warning: '#eab308'
    });

    let currentColors = getChartColors(isDark);

    // 1. Traffic Over Time (Line Chart)
    const ctxTraffic = document.getElementById('trafficChart').getContext('2d');
    
    // Create Gradient for Line Chart
    const gradientTraffic = ctxTraffic.createLinearGradient(0, 0, 0, 300);
    gradientTraffic.addColorStop(0, currentColors.primaryLight);
    gradientTraffic.addColorStop(1, 'rgba(99, 102, 241, 0)');

    const trafficChart = new Chart(ctxTraffic, {
        type: 'line',
        data: {
            labels: ['Jan 1', 'Jan 5', 'Jan 10', 'Jan 15', 'Jan 20', 'Jan 25', 'Jan 30'],
            datasets: [{
                label: 'Unique Visitors',
                data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
                borderColor: currentColors.primary,
                backgroundColor: gradientTraffic,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: currentColors.primary,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: currentColors.gridColor, drawBorder: false },
                    ticks: { color: currentColors.textColor, maxTicksLimit: 6 }
                },
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: { color: currentColors.textColor }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });

    // 2. Traffic Sources (Pie Chart)
    const ctxSources = document.getElementById('sourcesChart').getContext('2d');
    const sourcesChart = new Chart(ctxSources, {
        type: 'doughnut',
        data: {
            labels: ['Direct', 'Organic Search', 'Social Media', 'Referral'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: [
                    currentColors.primary,
                    currentColors.secondary,
                    currentColors.success,
                    currentColors.warning
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: currentColors.textColor,
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                }
            }
        }
    });

    // 3. User Acquisition (Bar Chart)
    const ctxAcquisition = document.getElementById('acquisitionChart').getContext('2d');
    const acquisitionChart = new Chart(ctxAcquisition, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'New Signups',
                    data: [120, 150, 180, 140, 200, 250, 220],
                    backgroundColor: currentColors.primary,
                    borderRadius: 6,
                    barThickness: 12
                },
                {
                    label: 'Active Users',
                    data: [300, 350, 320, 380, 400, 450, 420],
                    backgroundColor: currentColors.secondary,
                    borderRadius: 6,
                    barThickness: 12
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: currentColors.textColor, usePointStyle: true, boxWidth: 8 }
                }
            },
            scales: {
                y: {
                    grid: { color: currentColors.gridColor, drawBorder: false },
                    ticks: { color: currentColors.textColor, maxTicksLimit: 5 }
                },
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: { color: currentColors.textColor }
                }
            }
        }
    });

    // Function to update chart themes dynamically
    function updateChartThemes(dark) {
        const newColors = getChartColors(dark);
        
        const updateScalesAndLegend = (chart) => {
            if (chart.options.scales) {
                if (chart.options.scales.x) {
                    chart.options.scales.x.ticks.color = newColors.textColor;
                }
                if (chart.options.scales.y) {
                    chart.options.scales.y.ticks.color = newColors.textColor;
                    chart.options.scales.y.grid.color = newColors.gridColor;
                }
            }
            if (chart.options.plugins.legend && chart.options.plugins.legend.labels) {
                chart.options.plugins.legend.labels.color = newColors.textColor;
            }
            chart.update();
        };

        updateScalesAndLegend(trafficChart);
        updateScalesAndLegend(sourcesChart);
        updateScalesAndLegend(acquisitionChart);
        
        // Update gradient for line chart
        const newGradient = ctxTraffic.createLinearGradient(0, 0, 0, 300);
        newGradient.addColorStop(0, newColors.primaryLight);
        newGradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
        trafficChart.data.datasets[0].backgroundColor = newGradient;
        trafficChart.update();
    }
});
