// Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    const data = window.forestData;
    if (!data) return;

    const tableBody = document.getElementById('tableBody');
    const stateSearch = document.getElementById('stateSearch');
    const topStatesList = document.getElementById('top-states-list');
    const canvas = document.getElementById('forestChart');
    
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const sortedByArea = [...data].sort((a, b) => b.forestArea - a.forestArea);
    const top5Percent = [...data].sort((a, b) => b.percentage - a.percentage).slice(0, 5);

    let forestChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedByArea.slice(0, 10).map(d => d.state),
            datasets: [{
                label: 'Forest Area (sq km)',
                data: sortedByArea.slice(0, 10).map(d => d.forestArea),
                backgroundColor: 'rgba(39, 174, 96, 0.6)',
                borderColor: 'rgba(39, 174, 96, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    const renderTable = (filteredData) => {
        if (!tableBody) return;
        tableBody.innerHTML = '';
        filteredData.forEach(item => {
            const row = document.createElement('tr');
            let category = item.percentage > 70 ? 'Very High 🌳' : (item.percentage < 10 ? 'Low ⚠️' : 'Normal');
            
            row.innerHTML = `
                <td>${item.state}</td>
                <td>${item.forestArea.toLocaleString()}</td>
                <td>${item.percentage}%</td>
                <td><span style="padding: 4px 10px; border-radius: 12px; font-size: 0.8rem; background: #27ae6022; color: #27ae60;">${category}</span></td>
            `;
            tableBody.appendChild(row);
        });
    };

    if (topStatesList) {
        topStatesList.innerHTML = top5Percent.map((state, idx) => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.8rem; padding: 0.6rem; background: var(--bg-color); border-radius: 8px; border: 1px solid var(--border-color);">
                <span>${idx + 1}. ${state.state}</span>
                <span style="color: var(--primary-color); font-weight: 700;">${state.percentage}%</span>
            </div>
        `).join('');
    }

    if (stateSearch) {
        stateSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = data.filter(d => d.state.toLowerCase().includes(query));
            renderTable(filtered);
        });
    }

    renderTable(data);
});
