// Land Input Script
document.addEventListener('DOMContentLoaded', function() {
    const landForm = document.getElementById('landForm');
    const landLength = document.getElementById('landLength');
    const landBreadth = document.getElementById('landBreadth');
    const totalArea = document.getElementById('totalArea');
    
    // Auto-calculate area
    function calculateArea() {
        const length = parseFloat(landLength.value) || 0;
        const breadth = parseFloat(landBreadth.value) || 0;
        if (length > 0 && breadth > 0) {
            totalArea.value = (length * breadth).toFixed(2);
        }
    }
    
    landLength.addEventListener('input', calculateArea);
    landBreadth.addEventListener('input', calculateArea);
    
    landForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const length = parseFloat(landLength.value);
        const breadth = parseFloat(landBreadth.value);
        const area = length * breadth;
        const plotType = document.getElementById('plotType').value;
        const roadFacing = document.getElementById('roadFacing').value;
        const floors = parseInt(document.getElementById('floors').value);
        
        // --- ADVANCED ARCHITECTURAL CALCULATIONS ---
        
        // 1. Built-up area calculation (Standard 70% coverage for modern builds)
        const builtUpPercentage = 0.70;
        const groundFloorArea = area * builtUpPercentage;
        const totalBuiltArea = groundFloorArea * floors;
        const openSpace = area - groundFloorArea;
        const firstFloorArea = floors > 1 ? groundFloorArea : 0;
        
        // 2. Vaastu Compliance Rating
        let vaastuRating = "Good";
        let vaastuColor = "#f59e0b"; // Warning/Orange
        
        const excellentDirs = ['north', 'east', 'northeast'];
        const goodDirs = ['west', 'northwest', 'southeast'];
        
        if (excellentDirs.includes(roadFacing)) {
            vaastuRating = "Excellent";
            vaastuColor = "#10b981"; // Success/Green
        } else if (goodDirs.includes(roadFacing)) {
            vaastuRating = "Good";
            vaastuColor = "#3b82f6"; // Primary/Blue
        } else {
            vaastuRating = "Average";
            vaastuColor = "#ef4444"; // Danger/Red
        }
        
        // 3. Green Space Index (Assuming 25% of open area is landscaped)
        const greenSpaceArea = openSpace * 0.25;
        
        // 4. FAR (Floor Area Ratio) Estimate
        const far = (totalBuiltArea / area).toFixed(2);
        
        // --- DISPLAY RESULTS ---
        
        document.getElementById('resultLength').textContent = length + ' ft';
        document.getElementById('resultBreadth').textContent = breadth + ' ft';
        document.getElementById('resultArea').textContent = area.toFixed(2) + ' sq.ft';
        document.getElementById('resultPlotType').textContent = plotType.charAt(0).toUpperCase() + plotType.slice(1);
        document.getElementById('resultRoadFacing').textContent = roadFacing.charAt(0).toUpperCase() + roadFacing.slice(1);
        
        const vaastuEl = document.getElementById('vaastuRating');
        vaastuEl.innerHTML = `<span class="badge" style="background-color: ${vaastuColor}; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px;">${vaastuRating}</span>`;
        
        document.getElementById('groundFloorArea').textContent = groundFloorArea.toFixed(2) + ' sq.ft';
        document.getElementById('firstFloorArea').textContent = firstFloorArea.toFixed(2) + ' sq.ft';
        document.getElementById('totalBuiltArea').textContent = totalBuiltArea.toFixed(2) + ' sq.ft';
        document.getElementById('openSpace').textContent = openSpace.toFixed(2) + ' sq.ft';
        document.getElementById('greenSpace').textContent = greenSpaceArea.toFixed(2) + ' sq.ft';
        document.getElementById('farEstimate').textContent = far;
        
        // Generate prompt-based realistic design preview
        let designImage;
        const designPrompt = `Optimized ${plotType} plot design ${length}ft by ${breadth}ft ${roadFacing} facing with ${vaastuRating} vaastu compliance and ${floors} floors. Professional architectural rendering.`;
        
        if (typeof generatePromptBasedHouse === 'function') {
            designImage = generatePromptBasedHouse(designPrompt, length, breadth, 1400, 900);
        } else if (typeof generateHouseExterior === 'function') {
            designImage = generateHouseExterior(designPrompt, 1200, 800);
        } else {
            designImage = generatePlaceholderImage(800, 600, `Design for ${length}×${breadth}ft Plot`);
        }
        document.getElementById('landDesignImage').src = designImage;
        
        // Show results
        document.getElementById('landResults').classList.remove('hidden');
        document.getElementById('landResults').scrollIntoView({ behavior: 'smooth' });
    });
});

function downloadLandDesign() {
    const img = document.getElementById('landDesignImage');
    if (img && img.src) {
        downloadImage(img.src, `land-design-${Date.now()}.jpg`);
    }
}
