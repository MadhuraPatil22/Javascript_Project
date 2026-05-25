// Records Page Logic
document.addEventListener('DOMContentLoaded', () => {
    const utils = window.GreenIndia;
    const recordsBody = document.getElementById('recordsBody');
    const noRecords = document.getElementById('no-records');
    const tableContainer = document.getElementById('records-table-container');

    if (!recordsBody) return;

    const render = () => {
        const records = utils.getPlantations();
        
        if (records.length === 0) {
            if (noRecords) noRecords.style.display = 'block';
            if (tableContainer) tableContainer.style.display = 'none';
            return;
        }

        if (noRecords) noRecords.style.display = 'none';
        if (tableContainer) tableContainer.style.display = 'block';
        recordsBody.innerHTML = '';

        records.forEach((record, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${record.name}</td>
                <td>${record.state}</td>
                <td><span style="font-weight: 700; color: #27ae60;">${record.count}</span></td>
                <td>${record.date}</td>
                <td>
                    <button class="delete-btn" data-index="${index}" style="background: #ff7675; color: white; border: none; padding: 5px 12px; border-radius: 4px; cursor: pointer;">
                        Delete
                    </button>
                </td>
            `;
            recordsBody.appendChild(row);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (confirm('Delete this record?')) {
                    utils.deletePlantation(e.target.dataset.index);
                    render();
                    utils.updateTotalTrees();
                }
            });
        });
    };

    render();
});
