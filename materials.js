// Material Calculation Script
// Indian pricing (approximate rates in INR)
const materialRates = {
    low: {
        brick: 8,
        cement: 350,
        sand: 50,
        jelly: 60,
        steel: 65,
        tiles: 40,
        paint: 200,
        wood: 600
    },
    standard: {
        brick: 10,
        cement: 400,
        sand: 60,
        jelly: 70,
        steel: 70,
        tiles: 60,
        paint: 300,
        wood: 800
    },
    premium: {
        brick: 12,
        cement: 450,
        sand: 70,
        jelly: 80,
        steel: 75,
        tiles: 100,
        paint: 500,
        wood: 1200
    }
};

document.addEventListener('DOMContentLoaded', function() {
    const materialForm = document.getElementById('materialForm');
    
    materialForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const length = parseFloat(document.getElementById('matLength').value);
        const breadth = parseFloat(document.getElementById('matBreadth').value);
        const floors = parseInt(document.getElementById('matFloors').value);
        const wallThickness = parseFloat(document.getElementById('wallThickness').value);
        const constructionType = document.getElementById('constructionType').value;
        const budgetMode = document.getElementById('budgetMode').value;
        
        calculateMaterials(length, breadth, floors, wallThickness, constructionType, budgetMode);
    });
});

function calculateMaterials(length, breadth, floors, wallThickness, constructionType, budgetMode) {
    if (!length || !breadth || length <= 0 || breadth <= 0) {
        showNotification(t('materials.alert.invalid_dims'), 'error');
        return;
    }
    
    const rates = materialRates[budgetMode];
    const plotArea = length * breadth;
    const builtUpArea = plotArea * 0.70; // 70% built-up area (30% for open space)
    const totalBuiltUpArea = builtUpArea * floors;
    
    // Enhanced Wall calculations (in cubic feet)
    const wallHeight = 10; // feet per floor (standard)
    const totalWallHeight = wallHeight * floors;
    const wallPerimeter = 2 * (length + breadth);
    const wallThicknessFt = wallThickness / 12; // Convert inches to feet
    const wallVolume = wallPerimeter * totalWallHeight * wallThicknessFt;
    
    // Enhanced Material calculations with detailed formulas
    // Bricks: Standard calculation - 13.5 bricks per cubic foot for 9" wall
    const brickDensity = wallThickness === 9 ? 13.5 : 10.5; // Different for 6" wall
    const bricks = Math.ceil(wallVolume * brickDensity * 1.05); // 5% wastage
    
    // Cement: For RCC and masonry work
    const cementForMasonry = wallVolume * 0.3; // bags for masonry
    const cementForRCC = constructionType === 'rcc' ? totalBuiltUpArea * 0.4 : 0;
    const cementForPlaster = (wallPerimeter * totalWallHeight * 0.02); // 2 bags per 100 sq.ft
    const cementBags = Math.ceil(cementForMasonry + cementForRCC + cementForPlaster);
    
    // Sand: For masonry, plaster, and concrete
    const sandForMasonry = wallVolume * 0.5; // cubic feet
    const sandForConcrete = constructionType === 'rcc' ? totalBuiltUpArea * 0.3 : 0;
    const sandForPlaster = (wallPerimeter * totalWallHeight * 0.15); // cubic feet
    const sand = Math.ceil(sandForMasonry + sandForConcrete + sandForPlaster);
    
    // Jelly/Aggregate: For concrete and RCC work
    const jelly = Math.ceil(totalBuiltUpArea * (constructionType === 'rcc' ? 0.4 : 0.2));
    
    // Steel: Enhanced calculation based on construction type
    const steelPerSqft = constructionType === 'rcc' ? 0.15 : 0.08; // kg per sq.ft
    const steel = Math.ceil(totalBuiltUpArea * steelPerSqft * 1.1); // 10% wastage
    
    // Tiles: Flooring and wall tiles
    const floorTiles = Math.ceil(totalBuiltUpArea * 1.1); // 10% wastage for cutting
    const wallTiles = Math.ceil((wallPerimeter * totalWallHeight * 0.3) * 1.1); // 30% wall area tiled
    const tiles = Math.ceil(floorTiles + wallTiles);
    
    // Paint: Interior and exterior
    const paintArea = wallPerimeter * totalWallHeight * 2; // Both sides
    const paintPer100Sqft = 1.5; // liters per 100 sq.ft (2 coats)
    const paint = Math.ceil((paintArea / 100) * paintPer100Sqft);
    
    // Wood: For doors, windows, and furniture
    const woodForDoors = Math.ceil((totalBuiltUpArea / 200) * 2); // 2 cubic ft per door
    const woodForWindows = Math.ceil((totalBuiltUpArea / 200) * 1); // 1 cubic ft per window
    const wood = Math.ceil(woodForDoors + woodForWindows + (totalBuiltUpArea * 0.05));
    
    // Calculate costs
    const materials = [
        { name: t('materials.name.bricks'), qty: bricks, unit: 'Nos', price: rates.brick, total: bricks * rates.brick },
        { name: t('materials.name.cement'), qty: cementBags, unit: 'Bags', price: rates.cement, total: cementBags * rates.cement },
        { name: t('materials.name.sand'), qty: sand, unit: 'Cubic ft', price: rates.sand, total: sand * rates.sand },
        { name: t('materials.name.jelly'), qty: jelly, unit: 'Cubic ft', price: rates.jelly, total: jelly * rates.jelly },
        { name: t('materials.name.steel'), qty: steel, unit: 'Kg', price: rates.steel, total: steel * rates.steel },
        { name: t('materials.name.tiles'), qty: tiles, unit: 'Sq.ft', price: rates.tiles, total: tiles * rates.tiles },
        { name: t('materials.name.paint'), qty: paint, unit: 'Liters', price: rates.paint, total: paint * rates.paint },
        { name: t('materials.name.wood'), qty: wood, unit: 'Cubic ft', price: rates.wood, total: wood * rates.wood }
    ];
    
    // Display materials table
    const tableBody = document.getElementById('materialTableBody');
    tableBody.innerHTML = materials.map(m => `
        <tr>
            <td>${m.name}</td>
            <td>${m.qty.toLocaleString('en-IN')}</td>
            <td>${m.unit}</td>
            <td>${formatCurrency(m.price)}</td>
            <td>${formatCurrency(m.total)}</td>
        </tr>
    `).join('');
    
    // Calculate totals
    const totalMaterialCost = materials.reduce((sum, m) => sum + m.total, 0);
    const laborCost = totalMaterialCost * 0.30;
    const wasteCost = totalMaterialCost * 0.10;
    const totalCost = totalMaterialCost + laborCost + wasteCost;
    const perSqftCost = totalCost / totalBuiltUpArea;
    
    // Display cost summary
    document.getElementById('totalMaterialCost').textContent = formatCurrency(totalMaterialCost);
    document.getElementById('laborCost').textContent = formatCurrency(laborCost);
    document.getElementById('wasteCost').textContent = formatCurrency(wasteCost);
    document.getElementById('totalCost').textContent = formatCurrency(totalCost);
    document.getElementById('perSqftCost').textContent = formatCurrency(perSqftCost);
    
    // Budget breakdown percentages
    const materialPercent = ((totalMaterialCost / totalCost) * 100).toFixed(1);
    const laborPercent = ((laborCost / totalCost) * 100).toFixed(1);
    const wastePercent = ((wasteCost / totalCost) * 100).toFixed(1);
    
    document.getElementById('materialPercent').textContent = materialPercent + '%';
    document.getElementById('laborPercent').textContent = laborPercent + '%';
    document.getElementById('wastePercent').textContent = wastePercent + '%';
    
    // Show results
    document.getElementById('materialResults').classList.remove('hidden');
    document.getElementById('materialResults').scrollIntoView({ behavior: 'smooth' });
}

function downloadMaterialReport() {
    const report = `
${t('materials.report.title')}
${t('common.loading').replace('...', '')} NANO-BUILDS

${document.getElementById('materialTableBody').innerText}

${t('materials.report.total_cost')}: ${document.getElementById('totalCost').textContent}
${t('materials.report.per_sqft')}: ${document.getElementById('perSqftCost').textContent}

${t('common.loading').replace('...', '')}: ${new Date().toLocaleString()}
${t('footer.created')}
    `;
    
    downloadPDF(report, `material-report-${Date.now()}.txt`);
}
