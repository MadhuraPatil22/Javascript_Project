// Global Theme & Storage Logic
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        themeToggle.innerHTML = currentTheme === 'dark' ? '🌞' : '🌙';
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '🌞';
        }
    });
}

// Storage Functions
const getPlantations = () => {
    const records = localStorage.getItem('plantations');
    return records ? JSON.parse(records) : [];
};

const savePlantation = (data) => {
    const records = getPlantations();
    records.push(data);
    localStorage.setItem('plantations', JSON.stringify(records));
};

const deletePlantation = (index) => {
    const records = getPlantations();
    records.splice(index, 1);
    localStorage.setItem('plantations', JSON.stringify(records));
};

const updateTotalTrees = () => {
    const records = getPlantations();
    const total = records.reduce((sum, item) => sum + parseInt(item.count || 0), 0);
    const progressFill = document.querySelector('.progress-bar');
    const progressText = document.getElementById('total-trees-count');
    
    if (progressText) progressText.innerText = total;
    if (progressFill) {
        const percentage = Math.min((total / 1000) * 100, 100);
        progressFill.style.width = percentage + '%';
    }
};

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateTotalTrees();
});

// Register functions globally
window.GreenIndia = {
    getPlantations,
    savePlantation,
    deletePlantation,
    updateTotalTrees
};
