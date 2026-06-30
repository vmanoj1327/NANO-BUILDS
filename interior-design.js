// Interior Design Script
document.addEventListener('DOMContentLoaded', function() {
    const interiorForm = document.getElementById('interiorForm');
    
    interiorForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const roomType = document.getElementById('roomType').value;
        const prompt = document.getElementById('interiorPrompt').value;
        const colorScheme = document.getElementById('colorScheme').value;
        const roomSize = document.getElementById('roomSize').value;
        
        // Show loading
        const resultContainer = document.getElementById('interiorResults');
        resultContainer.classList.remove('hidden');
        resultContainer.innerHTML = '<div class="loader"></div><p style="text-align: center; margin-top: 20px;">Generating interior design... This may take a few moments.</p>';
        
        // Simulate generation
        setTimeout(() => {
            generateInterior(roomType, prompt, colorScheme, roomSize);
        }, 2000);
    });
});

function generateInterior(roomType, prompt, colorScheme, roomSize) {
    const resultContainer = document.getElementById('interiorResults');
    
    // Generate realistic interior design
    let designImage;
    if (typeof generateInteriorDesign === 'function') {
        designImage = generateInteriorDesign(roomType, colorScheme, 1200, 800);
    } else {
        designImage = generatePlaceholderImage(800, 600, `${roomType} - ${colorScheme} theme`);
    }
    
    resultContainer.innerHTML = `
        <h2 style="margin-bottom: 20px;"><i class="fas fa-check-circle"></i> Interior Design Result</h2>
        <img id="interiorDesignImage" class="result-image" src="${designImage}" alt="Interior Design">
        <div class="download-buttons">
            <button class="btn btn-download" onclick="downloadInterior()">
                <i class="fas fa-download"></i> Download Interior Design
            </button>
        </div>
    `;
    
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

function addObjects() {
    const furniture = Array.from(document.getElementById('furnitureSelect').selectedOptions).map(o => o.value);
    const doorsWindows = Array.from(document.getElementById('doorsWindowsSelect').selectedOptions).map(o => o.value);
    const lighting = Array.from(document.getElementById('lightingSelect').selectedOptions).map(o => o.value);
    const material = document.getElementById('materialType').value;
    const size = document.getElementById('objectSize').value;
    
    if (furniture.length === 0 && doorsWindows.length === 0 && lighting.length === 0) {
        alert('Please select at least one object to add.');
        return;
    }
    
    alert(`Objects added: ${[...furniture, ...doorsWindows, ...lighting].join(', ')}\nMaterial: ${material}, Size: ${size}`);
}

function downloadInterior() {
    const img = document.getElementById('interiorDesignImage');
    if (img && img.src) {
        downloadImage(img.src, `interior-design-${Date.now()}.jpg`);
    }
}
