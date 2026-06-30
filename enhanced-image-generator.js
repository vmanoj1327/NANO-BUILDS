// Enhanced Realistic Image Generator with Advanced Prompt Processing

// Extended architectural styles
const architecturalStyles = {
    modern: {
        colors: ['#ffffff', '#e0e0e0', '#4a90e2', '#2c3e50', '#f0f0f0'],
        shapes: 'rectangular',
        roof: 'flat',
        windows: 'large',
        doors: 'sliding',
        materials: 'glass, concrete, steel'
    },
    traditional: {
        colors: ['#8b7355', '#d4a574', '#654321', '#f5deb3', '#a0522d'],
        shapes: 'varied',
        roof: 'pitched',
        windows: 'medium',
        doors: 'wooden',
        materials: 'wood, brick, stone'
    },
    contemporary: {
        colors: ['#2c3e50', '#34495e', '#ecf0f1', '#3498db', '#95a5a6'],
        shapes: 'geometric',
        roof: 'mixed',
        windows: 'panoramic',
        doors: 'glass',
        materials: 'glass, metal, concrete'
    },
    indian: {
        colors: ['#d2691e', '#cd853f', '#8b4513', '#f4a460', '#daa520'],
        shapes: 'traditional',
        roof: 'tiled',
        windows: 'decorative',
        doors: 'carved',
        materials: 'wood, tile, stone'
    },
    mediterranean: {
        colors: ['#f4e4bc', '#d4a574', '#8b7355', '#fff8dc', '#deb887'],
        shapes: 'curved',
        roof: 'tiled',
        windows: 'arched',
        doors: 'ornate',
        materials: 'stucco, tile, stone'
    },
    victorian: {
        colors: ['#f5deb3', '#daa520', '#8b7355', '#fff8dc', '#cd853f'],
        shapes: 'ornate',
        roof: 'steep',
        windows: 'bay',
        doors: 'paneled',
        materials: 'wood, brick, ornate details'
    },
    minimalist: {
        colors: ['#ffffff', '#f5f5f5', '#e0e0e0', '#2c3e50', '#cccccc'],
        shapes: 'simple',
        roof: 'flat',
        windows: 'minimal',
        doors: 'hidden',
        materials: 'concrete, glass, minimal'
    },
    colonial: {
        colors: ['#f5deb3', '#d2b48c', '#8b7355', '#fff8dc', '#daa520'],
        shapes: 'symmetrical',
        roof: 'gabled',
        windows: 'sash',
        doors: 'paneled',
        materials: 'wood, brick, columns'
    },
    scandinavian: {
        colors: ['#ffffff', '#f0f0f0', '#e8e8e8', '#2c3e50', '#d3d3d3'],
        shapes: 'clean',
        roof: 'pitched',
        windows: 'large',
        doors: 'simple',
        materials: 'wood, white paint, natural'
    },
    japanese: {
        colors: ['#f5f5dc', '#d2b48c', '#8b7355', '#fff8dc', '#deb887'],
        shapes: 'harmonious',
        roof: 'curved',
        windows: 'sliding',
        doors: 'sliding',
        materials: 'wood, paper, natural'
    }
};

// Advanced prompt parser
function parsePrompt(prompt) {
    const lowerPrompt = prompt.toLowerCase();
    const parsed = {
        style: 'modern',
        colors: [],
        floors: 1,
        bedrooms: 3,
        features: [],
        materials: [],
        roof: 'flat',
        windows: 'large',
        doors: 'standard'
    };
    
    // Detect style
    for (const [style, config] of Object.entries(architecturalStyles)) {
        if (lowerPrompt.includes(style)) {
            parsed.style = style;
            parsed.colors = config.colors;
            parsed.materials = config.materials.split(', ');
            parsed.roof = config.roof;
            parsed.windows = config.windows;
            parsed.doors = config.doors;
            break;
        }
    }
    
    // Detect colors
    const colorKeywords = {
        'white': '#ffffff', 'red': '#ff0000', 'blue': '#4a90e2', 'green': '#228b22',
        'yellow': '#ffd700', 'brown': '#8b4513', 'gray': '#808080', 'black': '#000000',
        'beige': '#f5deb3', 'cream': '#fff8dc', 'orange': '#ff8c00', 'pink': '#ffc0cb'
    };
    
    for (const [keyword, color] of Object.entries(colorKeywords)) {
        if (lowerPrompt.includes(keyword)) {
            parsed.colors.push(color);
        }
    }
    
    // Detect floors
    const floorMatch = lowerPrompt.match(/(\d+)\s*(floor|storey|story)/);
    if (floorMatch) {
        parsed.floors = parseInt(floorMatch[1]);
    }
    
    // Detect bedrooms
    const bedroomMatch = lowerPrompt.match(/(\d+)\s*bedroom/);
    if (bedroomMatch) {
        parsed.bedrooms = parseInt(bedroomMatch[1]);
    }
    
    // Detect features
    if (lowerPrompt.includes('balcony')) parsed.features.push('balcony');
    if (lowerPrompt.includes('terrace') || lowerPrompt.includes('terrace garden')) parsed.features.push('terrace');
    if (lowerPrompt.includes('garden')) parsed.features.push('garden');
    if (lowerPrompt.includes('garage')) parsed.features.push('garage');
    if (lowerPrompt.includes('swimming pool') || lowerPrompt.includes('pool')) parsed.features.push('pool');
    if (lowerPrompt.includes('porch')) parsed.features.push('porch');
    
    return parsed;
}

// Enhanced house exterior generator with prompt-based design
function generatePromptBasedHouse(prompt, length, breadth, width = 1400, height = 900) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    const parsed = parsePrompt(prompt);
    const styleConfig = architecturalStyles[parsed.style] || architecturalStyles.modern;
    
    // Use parsed colors or style colors
    const houseColors = parsed.colors.length > 0 ? parsed.colors : styleConfig.colors;
    
    // Sky with gradient based on style
    const skyColors = {
        modern: ['#87CEEB', '#E0F6FF'],
        traditional: ['#FFE4B5', '#FFF8DC'],
        indian: ['#FFD700', '#FFE4B5'],
        mediterranean: ['#87CEFA', '#E0F6FF'],
        victorian: ['#DDA0DD', '#F0E68C']
    };
    
    const skyColor = skyColors[parsed.style] || ['#87CEEB', '#E0F6FF'];
    const skyGradient = ctx.createLinearGradient(0, 0, 0, height * 0.65);
    skyGradient.addColorStop(0, skyColor[0]);
    skyGradient.addColorStop(1, skyColor[1]);
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, width, height * 0.65);
    
    // Ground with texture
    const groundGradient = ctx.createLinearGradient(0, height * 0.65, 0, height);
    groundGradient.addColorStop(0, '#90EE90');
    groundGradient.addColorStop(1, '#228B22');
    ctx.fillStyle = groundGradient;
    ctx.fillRect(0, height * 0.65, width, height * 0.35);
    
    // Calculate house dimensions based on length and breadth
    const scale = Math.min(width * 0.6 / length, height * 0.5 / breadth);
    const houseWidth = length * scale;
    const houseHeight = breadth * scale * 0.8; // Height is less than breadth
    const houseX = (width - houseWidth) / 2;
    const houseY = height * 0.5 - houseHeight / 2;
    
    // Multi-floor rendering
    const floorHeight = houseHeight / parsed.floors;
    
    for (let floor = 0; floor < parsed.floors; floor++) {
        const floorY = houseY + (parsed.floors - 1 - floor) * floorHeight;
        
        // Main structure with color variation
        const wallColor = houseColors[floor % houseColors.length];
        ctx.fillStyle = wallColor;
        ctx.fillRect(houseX, floorY, houseWidth, floorHeight);
        
        // Wall texture/pattern based on style
        if (parsed.style === 'traditional' || parsed.style === 'indian') {
            // Brick pattern
            ctx.strokeStyle = houseColors[(floor + 1) % houseColors.length];
            ctx.lineWidth = 1;
            for (let i = 0; i < houseWidth; i += 30) {
                for (let j = 0; j < floorHeight; j += 20) {
                    ctx.strokeRect(houseX + i, floorY + j, 30, 20);
                }
            }
        } else if (parsed.style === 'modern' || parsed.style === 'contemporary') {
            // Clean lines
            ctx.strokeStyle = houseColors[(floor + 1) % houseColors.length];
            ctx.lineWidth = 2;
            ctx.strokeRect(houseX, floorY, houseWidth, floorHeight);
        }
        
        // Windows per floor
        const windowsPerFloor = Math.max(2, Math.floor(houseWidth / 150));
        const windowSize = parsed.windows === 'large' ? 90 : parsed.windows === 'panoramic' ? 130 : 70;
        
        for (let i = 0; i < windowsPerFloor; i++) {
            const winX = houseX + (houseWidth / (windowsPerFloor + 1)) * (i + 1) - windowSize / 2;
            const winY = floorY + floorHeight * 0.2;
            
            // Window frame
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(winX, winY, windowSize, windowSize * 0.8);
            
            // Window glass with reflection
            const glassGradient = ctx.createLinearGradient(winX, winY, winX + windowSize, winY + windowSize * 0.8);
            glassGradient.addColorStop(0, '#87CEEB');
            glassGradient.addColorStop(0.5, '#E0F6FF');
            glassGradient.addColorStop(1, '#87CEEB');
            ctx.fillStyle = glassGradient;
            ctx.fillRect(winX + 5, winY + 5, windowSize - 10, windowSize * 0.8 - 10);
            
            // Window cross
            ctx.strokeStyle = '#2c3e50';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(winX + windowSize / 2, winY);
            ctx.lineTo(winX + windowSize / 2, winY + windowSize * 0.8);
            ctx.moveTo(winX, winY + windowSize * 0.4);
            ctx.lineTo(winX + windowSize, winY + windowSize * 0.4);
            ctx.stroke();
        }
        
        // Doors (only on ground floor)
        if (floor === 0) {
            const doorWidth = 120;
            const doorHeight = 200;
            const doorX = houseX + houseWidth / 2 - doorWidth / 2;
            const doorY = floorY + floorHeight - doorHeight;
            
            // Door with style
            if (parsed.doors === 'wooden' || parsed.doors === 'carved') {
                ctx.fillStyle = houseColors[2] || '#8b4513';
                ctx.fillRect(doorX, doorY, doorWidth, doorHeight);
                
                // Door panels
                ctx.strokeStyle = houseColors[3] || '#654321';
                ctx.lineWidth = 3;
                ctx.strokeRect(doorX + 10, doorY + 10, doorWidth - 20, doorHeight - 20);
                ctx.beginPath();
                ctx.moveTo(doorX + doorWidth / 2, doorY + 10);
                ctx.lineTo(doorX + doorWidth / 2, doorY + doorHeight - 10);
                ctx.stroke();
            } else {
                ctx.fillStyle = houseColors[1] || '#2c3e50';
                ctx.fillRect(doorX, doorY, doorWidth, doorHeight);
            }
            
            // Door handle
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(doorX + doorWidth - 15, doorY + doorHeight / 2, 6, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Roof based on style
    if (parsed.roof === 'pitched' || parsed.roof === 'tiled' || parsed.roof === 'steep') {
        ctx.fillStyle = houseColors[1] || styleConfig.colors[1];
        ctx.beginPath();
        ctx.moveTo(houseX - 30, houseY);
        ctx.lineTo(houseX + houseWidth / 2, houseY - 80);
        ctx.lineTo(houseX + houseWidth + 30, houseY);
        ctx.closePath();
        ctx.fill();
        
        // Roof tiles/pattern
        ctx.strokeStyle = houseColors[2] || styleConfig.colors[2];
        ctx.lineWidth = 2;
        for (let i = 0; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(houseX + (houseWidth / 10) * i, houseY);
            ctx.lineTo(houseX + houseWidth / 2, houseY - 80);
            ctx.stroke();
        }
    } else {
        // Flat roof
        ctx.fillStyle = houseColors[1] || styleConfig.colors[1];
        ctx.fillRect(houseX - 15, houseY - 25, houseWidth + 30, 25);
    }
    
    // Features
    if (parsed.features.includes('balcony')) {
        const balconyX = houseX + houseWidth * 0.65;
        const balconyY = houseY + floorHeight * 0.3;
        const balconyWidth = houseWidth * 0.3;
        const balconyHeight = 50;
        
        ctx.fillStyle = houseColors[1] || styleConfig.colors[1];
        ctx.fillRect(balconyX, balconyY, balconyWidth, balconyHeight);
        
        // Balcony railing
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(balconyX + (balconyWidth / 6) * i, balconyY);
            ctx.lineTo(balconyX + (balconyWidth / 6) * i, balconyY + balconyHeight);
            ctx.stroke();
        }
    }
    
    if (parsed.features.includes('terrace')) {
        ctx.fillStyle = '#90EE90';
        ctx.fillRect(houseX - 15, houseY - 25, houseWidth + 30, 15);
        
        // Terrace plants
        ctx.fillStyle = '#228B22';
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.arc(houseX + (houseWidth / 5) * i, houseY - 18, 8, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    if (parsed.features.includes('garden')) {
        // Front garden
        ctx.fillStyle = '#32CD32';
        ctx.fillRect(houseX - 50, houseY + houseHeight, houseWidth + 100, 60);
        
        // Garden elements
        ctx.fillStyle = '#228B22';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.arc(houseX - 30 + (houseWidth + 60) / 8 * i, houseY + houseHeight + 30, 12, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Title with style info
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(parsed.style.charAt(0).toUpperCase() + parsed.style.slice(1) + ' Style House', width / 2, 40);
    
    // Dimensions
    ctx.font = '18px Arial';
    ctx.fillText(`${length}ft × ${breadth}ft | ${parsed.floors} Floor(s) | ${parsed.bedrooms} Bedroom(s)`, width / 2, height - 20);
    
    return canvas.toDataURL('image/png');
}

// Enhanced floor plan generator (perfect version)
function generatePerfectFloorPlan(length, breadth, bedrooms, bathrooms, floors = 1, width = 1400, height = 1000) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Professional blueprint background
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, width, height);
    
    // Grid pattern (architectural standard)
    ctx.strokeStyle = '#d0d0d0';
    ctx.lineWidth = 0.5;
    const gridSize = 20;
    for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
    
    // Scale calculation (1 unit = 1 foot, scale to fit)
    const scale = Math.min((width - 200) / (length * 12), (height - 150) / (breadth * 12));
    const planWidth = length * 12 * scale;
    const planHeight = breadth * 12 * scale;
    const planX = (width - planWidth) / 2;
    const planY = (height - planHeight) / 2 + 50;
    
    // Outer walls (thick lines)
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 6;
    ctx.strokeRect(planX, planY, planWidth, planHeight);
    
    // Inner walls
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 4;
    
    // Calculate optimal room layout
    const totalArea = length * breadth;
    const builtUpArea = totalArea * 0.70;
    const roomArea = builtUpArea / (bedrooms + bathrooms + 2); // +2 for living and kitchen
    
    // Living room (40% of area)
    const livingWidth = planWidth * 0.45;
    const livingHeight = planHeight * 0.50;
    const livingX = planX + 30;
    const livingY = planY + 30;
    drawPerfectRoom(ctx, livingX, livingY, livingWidth, livingHeight, 'LIVING ROOM', '#FFF8DC', '#000000');
    
    // Kitchen (25% of area)
    const kitchenWidth = planWidth * 0.35;
    const kitchenHeight = planHeight * 0.35;
    const kitchenX = planX + planWidth - kitchenWidth - 30;
    const kitchenY = planY + 30;
    drawPerfectRoom(ctx, kitchenX, kitchenY, kitchenWidth, kitchenHeight, 'KITCHEN', '#F0E68C', '#000000');
    
    // Bedrooms
    const bedroomWidth = planWidth * 0.32;
    const bedroomHeight = planHeight * 0.28;
    for (let i = 0; i < bedrooms; i++) {
        const bedX = planX + 30 + (i % 2) * (bedroomWidth + 20);
        const bedY = planY + livingHeight + 50 + Math.floor(i / 2) * (bedroomHeight + 20);
        if (bedY + bedroomHeight < planY + planHeight - 30) {
            drawPerfectRoom(ctx, bedX, bedY, bedroomWidth, bedroomHeight, `BEDROOM ${i + 1}`, '#E6E6FA', '#000000');
        }
    }
    
    // Bathrooms
    const bathWidth = planWidth * 0.22;
    const bathHeight = planHeight * 0.22;
    for (let i = 0; i < bathrooms; i++) {
        const bathX = planX + planWidth - bathWidth - 30;
        const bathY = planY + kitchenHeight + 50 + i * (bathHeight + 20);
        if (bathY + bathHeight < planY + planHeight - 30) {
            drawPerfectRoom(ctx, bathX, bathY, bathWidth, bathHeight, `BATH ${i + 1}`, '#B0E0E6', '#000000');
        }
    }
    
    // Doors (swing arcs)
    drawDoor(ctx, livingX + livingWidth - 20, livingY + livingHeight / 2, 20, 'right');
    drawDoor(ctx, kitchenX, kitchenY + kitchenHeight / 2, 20, 'left');
    
    // Windows
    drawWindow(ctx, livingX + livingWidth * 0.3, livingY, livingWidth * 0.4, 'top');
    drawWindow(ctx, planX + planWidth, planY + planHeight * 0.3, planHeight * 0.4, 'right');
    
    // Title block
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('FLOOR PLAN', width / 2, 35);
    
    // Scale and dimensions
    ctx.font = 'bold 18px Arial';
    ctx.fillText(`SCALE: 1:100 | ${length}ft × ${breadth}ft | ${floors} Floor(s)`, width / 2, height - 30);
    
    // Dimension lines
    drawDimensionLine(ctx, planX, planY - 20, planX + planWidth, planY - 20, length + ' ft', 'horizontal');
    drawDimensionLine(ctx, planX - 20, planY, planX - 20, planY + planHeight, breadth + ' ft', 'vertical');
    
    return canvas.toDataURL('image/png');
}

// Draw perfect room with all details
function drawPerfectRoom(ctx, x, y, w, h, label, fillColor, strokeColor) {
    // Room fill
    ctx.fillStyle = fillColor;
    ctx.fillRect(x, y, w, h);
    
    // Room border
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, w, h);
    
    // Room label
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + h / 2);
    
    // Area calculation
    const area = (w / 12) * (h / 12); // Convert to square feet
    ctx.font = '12px Arial';
    ctx.fillText(Math.round(area) + ' sq.ft', x + w / 2, y + h / 2 + 20);
}

// Draw door with swing arc
function drawDoor(ctx, x, y, size, direction) {
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 3;
    
    if (direction === 'right') {
        ctx.beginPath();
        ctx.moveTo(x, y - size);
        ctx.lineTo(x, y + size);
        ctx.arc(x, y, size, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
    } else if (direction === 'left') {
        ctx.beginPath();
        ctx.moveTo(x, y - size);
        ctx.lineTo(x, y + size);
        ctx.arc(x, y, size, Math.PI / 2, -Math.PI / 2);
        ctx.stroke();
    }
}

// Draw window
function drawWindow(ctx, x, y, length, direction) {
    ctx.strokeStyle = '#4169E1';
    ctx.lineWidth = 3;
    
    if (direction === 'top') {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + length, y);
        ctx.stroke();
        // Window lines
        ctx.beginPath();
        ctx.moveTo(x, y - 5);
        ctx.lineTo(x, y + 5);
        ctx.moveTo(x + length, y - 5);
        ctx.lineTo(x + length, y + 5);
        ctx.stroke();
    } else if (direction === 'right') {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + length);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 5, y);
        ctx.lineTo(x + 5, y);
        ctx.moveTo(x - 5, y + length);
        ctx.lineTo(x + 5, y + length);
        ctx.stroke();
    }
}

// Draw dimension line
function drawDimensionLine(ctx, x1, y1, x2, y2, text, orientation) {
    ctx.strokeStyle = '#000080';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    
    if (orientation === 'horizontal') {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        // Arrow heads
        ctx.beginPath();
        ctx.moveTo(x1, y1 - 5);
        ctx.lineTo(x1, y1 + 5);
        ctx.moveTo(x2, y2 - 5);
        ctx.lineTo(x2, y2 + 5);
        ctx.stroke();
        // Text
        ctx.fillStyle = '#000080';
        ctx.font = '14px Arial';
        ctx.fillText(text, (x1 + x2) / 2 - 30, y1 - 10);
    } else {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x1 - 5, y1);
        ctx.lineTo(x1 + 5, y1);
        ctx.moveTo(x2 - 5, y2);
        ctx.lineTo(x2 + 5, y2);
        ctx.stroke();
        ctx.save();
        ctx.translate(x1 - 30, (y1 + y2) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#000080';
        ctx.font = '14px Arial';
        ctx.fillText(text, 0, 0);
        ctx.restore();
    }
    
    ctx.setLineDash([]);
}

// Export enhanced functions
window.generatePromptBasedHouse = generatePromptBasedHouse;
window.generatePerfectFloorPlan = generatePerfectFloorPlan;
window.parsePrompt = parsePrompt;
window.architecturalStyles = architecturalStyles;
