// Plantation Page Logic
document.addEventListener('DOMContentLoaded', () => {
    const data = window.forestData;
    const utils = window.GreenIndia;
    
    const stateSelect = document.getElementById('stateName');
    const plantationForm = document.getElementById('plantationForm');
    const message = document.getElementById('message');

    if (!stateSelect || !data) return;

    // Clear and Populate
    stateSelect.innerHTML = '<option value="" disabled selected>Select State</option>';
    const sortedStates = [...data].sort((a, b) => a.state.localeCompare(b.state));
    sortedStates.forEach(item => {
        const option = document.createElement('option');
        option.value = item.state;
        option.textContent = item.state;
        stateSelect.appendChild(option);
    });

    if (plantationForm) {
        plantationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('userName').value.trim();
            const state = document.getElementById('stateName').value;
            const count = document.getElementById('treeCount').value;
            const date = document.getElementById('datePlanted').value;

            if (!name || !state || !count || !date) {
                showMessage('Please and fill all details!', 'error');
                return;
            }

            utils.savePlantation({ name, state, count, date });
            showMessage('🎉 Plantation Recorded!', 'success');
            plantationForm.reset();

            setTimeout(() => { window.location.href = 'records.html'; }, 1000);
        });
    }

    function showMessage(text, type) {
        if (!message) return;
        message.innerText = text;
        message.style.display = 'block';
        message.style.backgroundColor = type === 'success' ? '#27ae6022' : '#e74c3c22';
        message.style.color = type === 'success' ? '#27ae60' : '#e74c3c';
        setTimeout(() => { message.style.display = 'none'; }, 3000);
    }
});
