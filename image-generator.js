// Advanced Image Generator for Real House Images, Plans, and Blueprints

// House style templates
const houseStyles = {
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
        materials: 'wood, tile, stone',
        accent: '#FFD700'
    },
    industrial: {
        colors: ['#2c3e50', '#7f8c8d', '#34495e', '#bdc3c7'],
        shapes: 'angular',
        roof: 'sawtooth',
        windows: 'crittall',
        doors: 'metal',
        materials: 'metal, brick, concrete',
        accent: '#e67e22'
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

// Seed-based randomization for variety
function getSeed(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

function seededRandom(seed) {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
}

// Procedural Texturing Module
function drawMaterialTexture(ctx, x, y, w, h, type, seed = 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    
    if (type === 'stone') {
        ctx.strokeStyle = 'rgba(0,0,0,0.1)';
        ctx.lineWidth = 1;
        for(let i=0; i<80; i++) {
            const sx = x + seededRandom(seed + i) * w;
            const sy = y + seededRandom(seed + i * 2) * h;
            const sw = 20 + seededRandom(seed + i * 3) * 30;
            const sh = 10 + seededRandom(seed + i * 4) * 15;
            ctx.strokeRect(sx, sy, sw, sh);
        }
    } else if (type === 'wood') {
        ctx.strokeStyle = 'rgba(0,0,0,0.15)';
        ctx.lineWidth = 2;
        for(let i=0; i<w; i+=12) {
            ctx.beginPath();
            ctx.moveTo(x + i, y);
            ctx.lineTo(x + i, y + h);
            ctx.stroke();
        }
    } else if (type === 'brick') {
        ctx.strokeStyle = 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 1;
        const bW = 25, bH = 12;
        for(let r=0; r<h/bH; r++) {
            const offset = (r % 2) * (bW/2);
            for(let c=-1; c<w/bW; c++) {
                ctx.strokeRect(x + c * bW + offset, y + r * bH, bW, bH);
            }
        }
    }
    ctx.restore();
}

// Technical Drafting Module
function drawDraftingGrid(ctx, width, height, style = 'blueprint') {
    ctx.fillStyle = style === 'blueprint' ? '#003366' : '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    ctx.strokeStyle = style === 'blueprint' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)';
    ctx.lineWidth = 1;
    
    // Major Grid
    for(let x=0; x<width; x+=100) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for(let y=0; y<height; y+=100) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
    
    // Minor Grid
    ctx.lineWidth = 0.5;
    for(let x=0; x<width; x+=20) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for(let y=0; y<height; y+=20) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
}

function drawDimensionLine(ctx, x1, y1, x2, y2, label, color = '#fff') {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1;
    ctx.font = 'bold 14px monospace';
    
    // Line
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    
    // Tick marks (Architectural Ticks)
    ctx.beginPath();
    ctx.moveTo(x1-5, y1+5); ctx.lineTo(x1+5, y1-5);
    ctx.moveTo(x2-5, y2+5); ctx.lineTo(x2+5, y2-5);
    ctx.stroke();
    
    // Text
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - 10;
    ctx.textAlign = 'center';
    ctx.fillText(label, mx, my);
}

function drawArchitecturalTitleBlock(ctx, width, height, project, style = 'blueprint') {
    const textColor = style === 'blueprint' ? '#fff' : '#000';
    const borderColor = style === 'blueprint' ? '#fff' : '#000';
    
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    const bW = 350, bH = 120;
    const bX = width - bW - 20, bY = height - bH - 20;
    
    ctx.fillStyle = style === 'blueprint' ? 'rgba(0,51,102,0.8)' : 'rgba(255,255,255,0.8)';
    ctx.fillRect(bX, bY, bW, bH);
    ctx.strokeRect(bX, bY, bW, bH);
    
    ctx.fillStyle = textColor;
    ctx.font = 'bold 16px Arial';
    ctx.fillText('NANO-BUILDS AI PLATFORM', bX + 20, bY + 30);
    
    ctx.font = '12px Arial';
    ctx.fillText('Project: ' + project, bX + 20, bY + 55);
    ctx.fillText('Scale: 1/4" = 1\'0"', bX + 20, bY + 75);
    ctx.fillText('Takshashila University - 2026', bX + 20, bY + 95);
    
    // Stamp icon
    ctx.beginPath();
    ctx.arc(bX + bW - 40, bY + bH/2, 25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = 'bold 10px Arial';
    ctx.fillText('APPROVED', bX + bW - 65, bY + bH/2 + 4);
}

function drawHatchPattern(ctx, x, y, w, h, seed = 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    for(let i=-w; i<w+h; i+=10) {
        ctx.beginPath();
        ctx.moveTo(x + i, y);
        ctx.lineTo(x + i - h, y + h);
        ctx.stroke();
    }
    ctx.restore();
}

// // Generate realistic house exterior image with dynamic feature detection
function generateHouseExterior(prompt, width = 1200, height = 800) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    const analysis = analyzePrompt(prompt);
    // Explicit technical mode for "2D Architecture Model" requests
    const isTechnical = prompt.toLowerCase().includes('2d model') || prompt.toLowerCase().includes('architecture') || prompt.toLowerCase().includes('technical');
    const technicalStyle = prompt.toLowerCase().includes('white') ? 'white' : 'blueprint';
    
    const config = houseStyles[analysis.style] || houseStyles.modern;
    const seed = getSeed(prompt);
    
    const scaleFactor = 2;
    canvas.width = width * scaleFactor;
    canvas.height = height * scaleFactor;
    ctx.scale(scaleFactor, scaleFactor);
    ctx.translate(0.5, 0.5);

    if (isTechnical) {
        // --- TECHNICAL DRAFTING MODE ---
        drawDraftingGrid(ctx, width, height, technicalStyle);
        const drawColor = technicalStyle === 'blueprint' ? '#fff' : '#000';
        
        const hW = width * 0.7;
        const hH = (analysis.floors > 1 ? height * 0.5 : height * 0.35);
        const hX = (width - hW) / 2;
        const hY = height * 0.7 - hH;

        // 1. Structure
        ctx.strokeStyle = drawColor;
        ctx.lineWidth = 3;
        ctx.strokeRect(hX, hY, hW, hH);
        drawHatchPattern(ctx, hX, hY, hW, hH, seed);
        
        // 2. Wings (Structural variety)
        const wingW = hW * 0.3;
        const wingX = hX + hW - 40;
        const wingY = hY + 40;
        ctx.strokeRect(wingX, wingY, wingW, hH - 40);
        
        // 3. Dimensions
        drawDimensionLine(ctx, hX, hY - 30, hX + hW, hY - 30, Math.floor(hW/10) + "'0\" Width", drawColor);
        drawDimensionLine(ctx, hX - 30, hY, hX - 30, hY + hH, Math.floor(hH/10) + "'0\" Height", drawColor);

        // 4. Windows (Technical drafting style)
        const cols = analysis.floors > 1 ? 4 : 3;
        const winW = (hW - 100) / cols;
        for(let c=0; c<cols; c++) {
            ctx.strokeRect(hX + 30 + c*(winW+20), hY+30, winW, hH/2);
            // Cross lines
            ctx.beginPath();
            ctx.moveTo(hX + 30 + c*(winW+20), hY+30);
            ctx.lineTo(hX + 30 + c*(winW+20) + winW, hY+30 + hH/2);
            ctx.stroke();
        }

        // 5. Title Block
        drawArchitecturalTitleBlock(ctx, width, height, analysis.style.toUpperCase() + ' DESIGN EL-01', technicalStyle);

    } else {
        // --- REGULAR RENDERING MODE ---
        // 3. ATMOSPHERIVE LIGHTING & SKY
        drawAtmosphere(ctx, analysis.time, width, height);
        
        // 4. LANDSCAPING & GROUND
        const groundGrad = ctx.createLinearGradient(0, height * 0.6, 0, height);
        groundGrad.addColorStop(0, analysis.time === 'night' ? '#0a1a1a' : '#134e5e');
        groundGrad.addColorStop(1, analysis.time === 'night' ? '#000000' : '#71b280');
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, height * 0.6, width, height * 0.4);
        
        // Draw Grass/Garden Elements
        drawNature(ctx, width, height, analysis.time, seed);

        // 5. MULTI-BLOCK ARCHITECTURE (SUPER-EXTERIOR)
        const varW = seededRandom(seed) * 0.1 - 0.05;
        const varH = seededRandom(seed + 1) * 0.1 - 0.05;
        
        const hW = width * (0.6 + varW);
        const hH = (analysis.floors > 1 ? height * 0.55 : height * 0.4) * (1 + varH);
        const hX = (width - hW) / 2;
        const hY = height * 0.6 - hH;

        const wingW = hW * 0.4;
        const wingX = hX + hW - wingW * 0.7;
        const wingY = hY + 30;
        const wingH = hH - 30;

        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 20;
        ctx.fillStyle = config.colors[1];
        drawRoundedRect(ctx, wingX, wingY, wingW, wingH, 10);
        drawMaterialTexture(ctx, wingX, wingY, wingW, wingH, analysis.materials.wood ? 'wood' : 'brick', seed + 40);

        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 40;
        ctx.shadowOffsetX = 15;
        const facadeGrad = ctx.createLinearGradient(hX, hY, hX + hW, hY + hH);
        facadeGrad.addColorStop(0, config.colors[0]);
        facadeGrad.addColorStop(1, config.colors[1]);
        ctx.fillStyle = facadeGrad;
        drawRoundedRect(ctx, hX, hY, hW, hH, 10);
        
        drawMaterialTexture(ctx, hX, hY, hW, hH, analysis.materials.stone ? 'stone' : 'concrete', seed);
        
        ctx.shadowColor = 'transparent';
        ctx.shadowOffsetX = 0;

        drawComplexRoof(ctx, analysis.roof, hX, hY, hW, hH, config.colors[2], seed);
        drawComplexRoof(ctx, 'flat', wingX, wingY, wingW, 20, config.colors[3], seed + 50);

        if (analysis.features.balcony) {
            drawBalcony(ctx, hX + 40, hY + hH/2, hW - 80, 40, analysis.materials.wood ? 'wood' : 'glass');
        }

        if (analysis.features.pool) {
            drawPool(ctx, width/2 - 150, height * 0.75, 300, 150);
        }

        drawWindows(ctx, hX, hY, hW, hH, analysis.floors, analysis.time, seed);
        drawWindows(ctx, wingX, wingY, wingW, wingH, analysis.floors, analysis.time, seed + 100);

        const dW = 70;
        const dH = 120;
        const dX = hX + (hW * 0.25) - dW/2; 
        const dY = hY + hH - dH;
        
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(dX, dY, dW, dH);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.strokeRect(dX + 5, dY + 5, dW - 10, dH - 10);
        
        if (analysis.time === 'night') {
            const lx = dX - 30;
            const ly = dY + 30;
            ctx.fillStyle = '#333';
            ctx.fillRect(lx, ly, 10, 20);
            
            ctx.shadowBlur = 40;
            ctx.shadowColor = '#FFD700';
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(lx + 5, ly + 25, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#FFD700';
            ctx.beginPath();
            ctx.arc(dX + dW - 15, dY + dH/2, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    return canvas.toDataURL('image/png');
}

// Utility: Analyze prompt for features
function analyzePrompt(prompt) {
    const p = prompt.toLowerCase();
    const style = detectStyleFromPrompt(p);
    const styleConfig = houseStyles[style] || houseStyles.modern;
    
    // Detailed feature detection
    const features = {
        pool: p.includes('pool') || p.includes('swimming'),
        balcony: p.includes('balcony'),
        garden: p.includes('garden') || p.includes('tree'),
        solar: p.includes('solar'),
        garage: p.includes('garage'),
        terrace: p.includes('terrace'),
        porch: p.includes('porch')
    };
    
    // Material detection
    const materials = {
        wood: p.includes('wood') || p.includes('wooden') || (styleConfig.materials && styleConfig.materials.includes('wood')),
        stone: p.includes('stone') || p.includes('marble') || (styleConfig.materials && styleConfig.materials.includes('stone')),
        glass: p.includes('glass') || (styleConfig.materials && styleConfig.materials.includes('glass')),
        brick: p.includes('brick') || (styleConfig.materials && styleConfig.materials.includes('brick')),
        concrete: p.includes('concrete') || (styleConfig.materials && styleConfig.materials.includes('concrete')),
        stucco: p.includes('stucco') || (styleConfig.materials && styleConfig.materials.includes('stucco'))
    };

    // Color detection
    let customColor = null;
    const colorKeywords = ['white', 'black', 'blue', 'red', 'green', 'yellow', 'brown', 'gray', 'beige', 'cream', 'orange', 'pink'];
    for (const color of colorKeywords) {
        if (p.includes(color)) {
            customColor = color;
            break;
        }
    }

    // Floor detection
    let floors = 1;
    if (p.includes('2 floor') || p.includes('duplex') || p.includes('two floor') || p.includes('2 storey')) floors = 2;
    if (p.includes('3 floor') || p.includes('triplex') || p.includes('three floor') || p.includes('3 storey')) floors = 3;

    return {
        style: style,
        time: p.includes('night') ? 'night' : p.includes('sunset') ? 'sunset' : 'day',
        floors: floors,
        features: features,
        materials: materials,
        roof: p.includes('slanted') ? 'slanted' : p.includes('pitched') ? 'pitched' : p.includes('tiled') ? 'tiled' : p.includes('steep') ? 'steep' : styleConfig.roof,
        colors: customColor ? [customColor] : styleConfig.colors
    };
}

// Utility: Draw Atmosphere
function drawAtmosphere(ctx, time, width, height) {
    let skyG;
    if (time === 'night') {
        skyG = ctx.createLinearGradient(0, 0, 0, height * 0.6);
        skyG.addColorStop(0, '#020111');
        skyG.addColorStop(1, '#191970');
        ctx.fillStyle = skyG;
        ctx.fillRect(0, 0, width, height * 0.6);
        // Stars
        ctx.fillStyle = '#fff';
        for(let i=0; i<100; i++) ctx.fillRect(Math.random()*width, Math.random()*height*0.5, 1, 1);
        // Moon
        ctx.shadowBlur = 30;
        ctx.shadowColor = 'rgba(255,255,255,0.4)';
        ctx.fillStyle = '#f5f3ce';
        ctx.beginPath();
        ctx.arc(width * 0.2, height * 0.15, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    } else if (time === 'sunset') {
        skyG = ctx.createLinearGradient(0, 0, 0, height * 0.6);
        skyG.addColorStop(0, '#2b5876');
        skyG.addColorStop(0.5, '#e94b3c');
        skyG.addColorStop(1, '#ff9966');
        ctx.fillStyle = skyG;
        ctx.fillRect(0, 0, width, height * 0.6);
        // Sun
        ctx.fillStyle = '#ffcc33';
        ctx.beginPath();
        ctx.arc(width * 0.8, height * 0.4, 40, 0, Math.PI * 2);
        ctx.fill();
    } else {
        skyG = ctx.createLinearGradient(0, 0, 0, height * 0.6);
        skyG.addColorStop(0, '#4facfe');
        skyG.addColorStop(1, '#00f2fe');
        ctx.fillStyle = skyG;
        ctx.fillRect(0, 0, width, height * 0.6);
        // Clouds
        drawClouds(ctx, width, height);
    }
}

function drawClouds(ctx, width, height) {
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    for(let i=0; i<5; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height * 0.3;
        ctx.beginPath();
        ctx.arc(cx, cy, 30, 0, Math.PI * 2);
        ctx.arc(cx + 30, cy, 25, 0, Math.PI * 2);
        ctx.arc(cx - 30, cy, 20, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Utility: Draw Complex Roof
function drawComplexRoof(ctx, type, x, y, w, h, color, seed = 0) {
    ctx.fillStyle = color || '#333';
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1;

    if (type === 'slanted') {
        const slope = seededRandom(seed + 5) * 40 + 40;
        ctx.beginPath();
        ctx.moveTo(x - 20, y);
        ctx.lineTo(x + w + 20, y - slope);
        ctx.lineTo(x + w + 20, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (type === 'tiled') {
        const apex = seededRandom(seed + 6) * 40 + 60;
        ctx.beginPath();
        ctx.moveTo(x - 30, y);
        ctx.lineTo(x + w/2, y - apex);
        ctx.lineTo(x + w + 30, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Crisp Tile Patterns
        ctx.strokeStyle = 'rgba(0,0,0,0.15)';
        for(let i=10; i<w; i+=15) {
            ctx.beginPath();
            ctx.moveTo(x + i, y - (i < w/2 ? (i/(w/2))*apex : ((w-i)/(w/2))*apex));
            ctx.lineTo(x + i, y);
            ctx.stroke();
        }
    } else {
        // Flat Minimalist with Parapet
        ctx.fillRect(x - 25, y - 20, w + 50, 25);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(x - 25, y, w + 50, 4);
    }
}

// Utility: Draw Balcony
function drawBalcony(ctx, x, y, w, h, style) {
    // Glass Base
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fillRect(x, y - 40, w, 40);
    
    // Railing Detail
    ctx.strokeStyle = style === 'wood' ? '#8b4513' : 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y - 40);
    ctx.lineTo(x + w, y - 40);
    ctx.stroke();
    
    // Vertical supports
    ctx.lineWidth = 1;
    for(let i=0; i<w; i+=40) {
        ctx.beginPath();
        ctx.moveTo(x + i, y);
        ctx.lineTo(x + i, y - 40);
        ctx.stroke();
    }
    
    // Bottom ledge
    ctx.fillStyle = '#333';
    ctx.fillRect(x - 5, y, w + 10, 8);
}

// Utility: Draw Pool
function drawPool(ctx, x, y, w, h) {
    // Water
    const poolG = ctx.createLinearGradient(x, y, x, y + h);
    poolG.addColorStop(0, '#4facfe');
    poolG.addColorStop(1, '#00f2fe');
    ctx.fillStyle = poolG;
    
    ctx.beginPath();
    ctx.ellipse(x + w/2, y + h/2, w/2, h/2, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Water Ripples
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    for(let i=0; i<3; i++) {
        ctx.beginPath();
        ctx.ellipse(x + w/2, y + h/2, (w/2) * (0.8 - i*0.2), (h/2) * (0.8 - i*0.2), 0, 0, Math.PI * 2);
        ctx.stroke();
    }
    
    // Pool Border
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 5;
    ctx.stroke();
}

// Utility: Draw Windows
function drawWindows(ctx, x, y, w, h, floors, time, seed = 0) {
    const rows = floors;
    const cols = 2 + Math.floor(seededRandom(seed + 15) * 2); // 2 to 3 columns for 2D look
    const winW = (w - (cols + 1) * 30) / cols;
    const winH = (h / rows) * 0.45;
    
    for(let r=0; r<rows; r++) {
        for(let c=0; c<cols; c++) {
            const wx = x + 30 + c * (winW + 30);
            const wy = y + 30 + r * (h / rows);
            
            // Varied Window Style based on seed
            const winStyle = Math.floor(seededRandom(seed + r + c) * 3);
            
            // Frame
            ctx.fillStyle = '#111';
            ctx.shadowColor = 'rgba(0,0,0,0.2)';
            ctx.shadowBlur = 4;
            ctx.fillRect(wx - 2, wy - 2, winW + 4, winH + 4);
            ctx.shadowBlur = 0;
            
            // Glass (Glow if night)
            if (time === 'night') {
                const glow = ctx.createRadialGradient(wx + winW/2, wy + winH/2, 5, wx + winW/2, wy + winH/2, winW);
                glow.addColorStop(0, '#f1c40f');
                glow.addColorStop(1, '#d35400');
                ctx.fillStyle = glow;
            } else {
                ctx.fillStyle = '#87CEEB';
                // Reflection logic
                const grad = ctx.createLinearGradient(wx, wy, wx+winW, wy+winH);
                grad.addColorStop(0, '#87CEEB');
                grad.addColorStop(0.5, '#fff');
                grad.addColorStop(1, '#87CEEB');
                ctx.fillStyle = grad;
            }
            ctx.fillRect(wx, wy, winW, winH);
            
            // Dividers (Crisp Lines)
            ctx.strokeStyle = 'rgba(0,0,0,0.4)';
            ctx.lineWidth = 1;
            if (winStyle === 0) {
                // Single Pane
            } else if (winStyle === 1) {
                // Cross Dividers
                ctx.beginPath(); ctx.moveTo(wx + winW/2, wy); ctx.lineTo(wx + winW/2, wy+winH); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(wx, wy + winH/2); ctx.lineTo(wx+winW, wy+winH/2); ctx.stroke();
            } else {
                // Vertical Slats
                for(let i=1; i<3; i++) {
                    ctx.beginPath(); ctx.moveTo(wx + i*(winW/3), wy); ctx.lineTo(wx + i*(winW/3), wy+winH); ctx.stroke();
                }
            }
        }
    }
}

// Utility: Nature
function drawNature(ctx, width, height, time, seed = 0) {
    // 1. Ground Reflections (for night)
    if (time === 'night') {
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.fillRect(0, height * 0.6, width, height * 0.4);
    }

    const treeCount = 10 + Math.floor(seededRandom(seed) * 10);
    for(let i=0; i<treeCount; i++) {
        const x = seededRandom(seed + i * 10) * width;
        const y = height * 0.6 + seededRandom(seed + i * 11) * (height * 0.4);
        drawTree(ctx, x, y, 30 + seededRandom(seed + i * 12) * 30);
    }
}

// Utility: Draw Tree
function drawTree(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    
    // Trunk
    ctx.fillStyle = '#5d4037';
    ctx.fillRect(-size/6, 0, size/3, -size);
    
    // Foliage (Crisp Minimalist Style)
    ctx.fillStyle = '#2e7d32';
    ctx.beginPath();
    ctx.moveTo(0, -size * 1.6);
    ctx.lineTo(-size * 0.8, -size * 0.3);
    ctx.lineTo(size * 0.8, -size * 0.3);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#388e3c';
    ctx.beginPath();
    ctx.moveTo(0, -size * 1.3);
    ctx.lineTo(-size * 0.6, -size * 0.2);
    ctx.lineTo(size * 0.6, -size * 0.2);
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
}

// Utility: Placeholder
function generatePlaceholderImage(width, height, text) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, width, height);
    
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, width - 20, height - 20);
    
    ctx.fillStyle = '#666';
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(text, width / 2, height / 2);
    
    return canvas.toDataURL('image/png');
}

// Generate house floor plan
function generateFloorPlan(length, breadth, bedrooms, bathrooms, width = 1000, height = 800) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);
    
    // Scale
    const scale = Math.min(width / (length * 10), height / (breadth * 10));
    const planWidth = length * 10 * scale;
    const planHeight = breadth * 10 * scale;
    const planX = (width - planWidth) / 2;
    const planY = (height - planHeight) / 2;
    
    // Outer walls
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 8;
    ctx.strokeRect(planX, planY, planWidth, planHeight);
    
    // Calculate room layout
    const totalRooms = bedrooms + bathrooms + 2; // +2 for living and kitchen
    const roomSize = Math.sqrt((planWidth * planHeight) / totalRooms);
    
    let currentX = planX + 20;
    let currentY = planY + 20;
    let roomIndex = 0;
    
    // Living room (largest)
    const livingWidth = planWidth * 0.4;
    const livingHeight = planHeight * 0.4;
    drawRoom(ctx, currentX, currentY, livingWidth, livingHeight, 'Living Room', '#FFE4B5');
    
    // Kitchen
    const kitchenWidth = planWidth * 0.3;
    const kitchenHeight = planHeight * 0.25;
    drawRoom(ctx, planX + planWidth - kitchenWidth - 20, planY + 20, kitchenWidth, kitchenHeight, 'Kitchen', '#F0E68C');
    
    // Bedrooms
    const bedroomWidth = planWidth * 0.3;
    const bedroomHeight = planHeight * 0.25;
    for (let i = 0; i < bedrooms; i++) {
        const bedX = planX + 20 + (i % 2) * (bedroomWidth + 20);
        const bedY = planY + livingHeight + 40 + Math.floor(i / 2) * (bedroomHeight + 20);
        drawRoom(ctx, bedX, bedY, bedroomWidth, bedroomHeight, `Bedroom ${i + 1}`, '#E6E6FA');
    }
    
    // Bathrooms
    const bathWidth = planWidth * 0.2;
    const bathHeight = planHeight * 0.2;
    for (let i = 0; i < bathrooms; i++) {
        const bathX = planX + planWidth - bathWidth - 20;
        const bathY = planY + kitchenHeight + 40 + i * (bathHeight + 20);
        drawRoom(ctx, bathX, bathY, bathWidth, bathHeight, `Bath ${i + 1}`, '#B0E0E6');
    }
    
    // Title
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Floor Plan', width / 2, 40);
    
    // Dimensions
    ctx.font = '16px Arial';
    ctx.fillText(`${length}ft × ${breadth}ft`, width / 2, height - 20);
    
    return canvas.toDataURL('image/png');
}

// Draw a room
function drawRoom(ctx, x, y, w, h, label, color) {
    // Room fill
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    
    // Room border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    
    // Room label
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + h / 2);
    
    // Door opening
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + w - 10, y + h / 2, 15, 0, Math.PI / 2);
    ctx.stroke();
}

// Generate interior design image
function renderInteriorDesignCore(roomType, colorScheme, width = 1200, height = 800) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // 1. COLOR THEME DEFINITION
    const theme = {
        modern: { wall: '#f5f5f5', floor: '#e0e0e0', accent: '#2c3e50', furniture: '#4a90e2' },
        warm: { wall: '#fff8dc', floor: '#deb887', accent: '#8b4513', furniture: '#d2691e' },
        cool: { wall: '#f0f8ff', floor: '#b0c4de', accent: '#4682b4', furniture: '#5f9ea0' },
        neutral: { wall: '#ffffff', floor: '#dcdcdc', accent: '#696969', furniture: '#808080' }
    }[colorScheme] || { wall: '#ffffff', floor: '#dcdcdc', accent: '#696969', furniture: '#808080' };

    // 2. BACKGROUND & WALLS
    ctx.fillStyle = theme.wall;
    ctx.fillRect(0, 0, width, height * 0.7);
    
    // Wall Gradient for Depth
    const wallGrad = ctx.createRadialGradient(width/2, height*0.35, 100, width/2, height*0.35, width);
    wallGrad.addColorStop(0, 'rgba(255,255,255,0.2)');
    wallGrad.addColorStop(1, 'rgba(0,0,0,0.1)');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, width, height * 0.7);

    // 3. FLOORING (Luxury Texture)
    const floorGrad = ctx.createLinearGradient(0, height * 0.7, 0, height);
    floorGrad.addColorStop(0, theme.floor);
    floorGrad.addColorStop(1, '#666');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, height * 0.7, width, height * 0.3);
    
    // Marble/Texture Pattern on Floor
    ctx.strokeStyle = 'rgba(0,0,0,0.05)';
    ctx.lineWidth = 1;
    for(let i=0; i<10; i++) {
        ctx.beginPath();
        ctx.moveTo(0, height * 0.7 + i * 20);
        ctx.lineTo(width, height * 0.7 + i * 25);
        ctx.stroke();
    }

    // Rug
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    ctx.fillRect(width * 0.15, height * 0.75, width * 0.7, height * 0.2);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    for(let i=0; i<500; i++) {
        ctx.beginPath();
        ctx.moveTo(width * 0.15 + Math.random()*(width*0.7), height * 0.75 + Math.random()*(height*0.2));
        ctx.lineTo(width * 0.15 + Math.random()*(width*0.7), height * 0.75 + Math.random()*(height*0.2));
        ctx.stroke();
    }

    // 4. FURNITURE (High Detail)
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 25;

    if (roomType === 'living') {
        // Luxury L-shaped Sofa
        ctx.fillStyle = theme.furniture;
        drawRoundedRect(ctx, width * 0.1, height * 0.45, width * 0.4, height * 0.2, 15);
        drawRoundedRect(ctx, width * 0.1, height * 0.45, width * 0.15, height * 0.4, 15); // L-section
        
        // Premium Coffee Table
        ctx.fillStyle = '#fff';
        drawRoundedRect(ctx, width * 0.3, height * 0.7, width * 0.2, height * 0.1, 8);
        
        // Smart TV with Ambient Glow
        ctx.shadowColor = theme.accent;
        ctx.shadowBlur = 40;
        ctx.fillStyle = '#111';
        drawRoundedRect(ctx, width * 0.6, height * 0.2, width * 0.3, height * 0.3, 5);
        
        // Decorative Plant
        drawTree(ctx, width * 0.9, height * 0.6, 40);
        
    } else if (roomType === 'bedroom') {
        // King Size Bed with Premium Headboard
        ctx.fillStyle = '#333';
        drawRoundedRect(ctx, width * 0.2, height * 0.25, width * 0.6, height * 0.2, 10); // Tall headboard
        ctx.fillStyle = theme.furniture;
        drawRoundedRect(ctx, width * 0.2, height * 0.4, width * 0.6, height * 0.3, 20); // Luxury mattress
        
        // Pillows & Duvet
        ctx.fillStyle = '#fff';
        drawRoundedRect(ctx, width * 0.25, height * 0.42, width * 0.22, height * 0.12, 12);
        drawRoundedRect(ctx, width * 0.53, height * 0.42, width * 0.22, height * 0.12, 12);
        
        // Floating Nightstand
        ctx.fillStyle = theme.accent;
        drawRoundedRect(ctx, width * 0.08, height * 0.55, 120, 20, 5);
        
    } else if (roomType === 'kitchen') {
        // Modern Kitchen Island
        ctx.fillStyle = '#fff';
        drawRoundedRect(ctx, width * 0.3, height * 0.6, width * 0.4, height * 0.15, 10);
        
        // High-end Cabinetry
        ctx.fillStyle = theme.furniture;
        ctx.fillRect(width * 0.1, height * 0.1, width * 0.8, height * 0.3);
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        for(let i=1; i<4; i++) {
            ctx.strokeRect(width * 0.1 + (i * width * 0.2), height * 0.1, width * 0.2, height * 0.3);
        }
        
        // Built-in Oven/Appliances
        ctx.fillStyle = '#222';
        drawRoundedRect(ctx, width * 0.35, height * 0.15, 80, 80, 5);
        ctx.fillStyle = '#3498db';
        ctx.fillRect(width * 0.36, height * 0.2, 10, 5); // Status light
    }

    ctx.shadowBlur = 0;

    // 5. LIGHTING EFFECTS (Bloom & Atmosphere)
    const bloom = ctx.createRadialGradient(width/2, 50, 0, width/2, 50, 400);
    bloom.addColorStop(0, 'rgba(255,255,200,0.25)');
    bloom.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, width, height);
    bloom.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, width, height);

    return canvas.toDataURL('image/png');
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}

// Generate blueprint/technical drawing
function generateBlueprint(length, breadth, floors, width = 1200, height = 1000) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Blueprint background
    ctx.fillStyle = '#e8f4f8';
    ctx.fillRect(0, 0, width, height);
    
    // Grid pattern
    ctx.strokeStyle = '#b0c4de';
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
    }
    for (let i = 0; i < height; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
    }
    
    // Scale
    const scale = Math.min(width / (length * 12), height / (breadth * 12));
    const planWidth = length * 12 * scale;
    const planHeight = breadth * 12 * scale;
    const planX = (width - planWidth) / 2;
    const planY = (height - planHeight) / 2 + 60;
    
    // Outer structure
    ctx.strokeStyle = '#000080';
    ctx.lineWidth = 4;
    ctx.strokeRect(planX, planY, planWidth, planHeight);
    
    // Structural columns
    ctx.fillStyle = '#000080';
    const columnSize = 20;
    const columnsX = 4;
    const columnsY = 4;
    for (let i = 0; i <= columnsX; i++) {
        for (let j = 0; j <= columnsY; j++) {
            const colX = planX + (planWidth / columnsX) * i - columnSize / 2;
            const colY = planY + (planHeight / columnsY) * j - columnSize / 2;
            ctx.fillRect(colX, colY, columnSize, columnSize);
        }
    }
    
    // Dimensions
    ctx.strokeStyle = '#000080';
    ctx.lineWidth = 2;
    ctx.font = '14px Arial';
    ctx.fillStyle = '#000080';
    
    // Length dimension
    ctx.beginPath();
    ctx.moveTo(planX, planY - 30);
    ctx.lineTo(planX + planWidth, planY - 30);
    ctx.moveTo(planX, planY - 25);
    ctx.lineTo(planX, planY - 35);
    ctx.moveTo(planX + planWidth, planY - 25);
    ctx.lineTo(planX + planWidth, planY - 35);
    ctx.stroke();
    ctx.fillText(`${length} ft`, planX + planWidth / 2 - 30, planY - 35);
    
    // Breadth dimension
    ctx.beginPath();
    ctx.moveTo(planX - 30, planY);
    ctx.lineTo(planX - 30, planY + planHeight);
    ctx.moveTo(planX - 25, planY);
    ctx.lineTo(planX - 35, planY);
    ctx.moveTo(planX - 25, planY + planHeight);
    ctx.lineTo(planX - 35, planY + planHeight);
    ctx.stroke();
    ctx.save();
    ctx.translate(planX - 50, planY + planHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(`${breadth} ft`, 0, 0);
    ctx.restore();
    
    // Title
    ctx.fillStyle = '#000080';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('STRUCTURAL BLUEPRINT', width / 2, 40);
    
    // Details
    ctx.font = '16px Arial';
    ctx.fillText(`${floors} Floor(s) | Scale: 1:100`, width / 2, height - 20);
    
    return canvas.toDataURL('image/png');
}

// Detect style from prompt
function detectStyleFromPrompt(prompt) {
    const lowerPrompt = prompt.toLowerCase();
    if (lowerPrompt.includes('indian')) return 'indian';
    if (lowerPrompt.includes('modern')) return 'modern';
    if (lowerPrompt.includes('contemporary')) return 'contemporary';
    if (lowerPrompt.includes('industrial')) return 'industrial';
    if (lowerPrompt.includes('mediterranean')) return 'mediterranean';
    if (lowerPrompt.includes('victorian')) return 'victorian';
    if (lowerPrompt.includes('minimalist')) return 'minimalist';
    if (lowerPrompt.includes('colonial')) return 'colonial';
    if (lowerPrompt.includes('scandinavian')) return 'scandinavian';
    if (lowerPrompt.includes('japanese')) return 'japanese';
    if (lowerPrompt.includes('traditional')) return 'traditional';
    return 'modern'; // Default to modern for a premium feel
}

// Generate electrical layout
function generateElectricalLayout(length, breadth, width = 1200, height = 1000) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = '#f9f9f9';
    ctx.fillRect(0, 0, width, height);
    
    // Scale
    const scale = Math.min(width / (length * 10), height / (breadth * 10));
    const planWidth = length * 10 * scale;
    const planHeight = breadth * 10 * scale;
    const planX = (width - planWidth) / 2;
    const planY = (height - planHeight) / 2;
    
    // Room outline
    ctx.strokeStyle = '#cccccc';
    ctx.lineWidth = 2;
    ctx.strokeRect(planX, planY, planWidth, planHeight);
    
    // Electrical outlets (sockets)
    ctx.fillStyle = '#FFD700';
    const outletSize = 8;
    const outlets = [
        {x: planX + planWidth * 0.2, y: planY + planHeight * 0.3},
        {x: planX + planWidth * 0.8, y: planY + planHeight * 0.3},
        {x: planX + planWidth * 0.2, y: planY + planHeight * 0.7},
        {x: planX + planWidth * 0.8, y: planY + planHeight * 0.7},
        {x: planX + planWidth * 0.5, y: planY + planHeight * 0.5}
    ];
    
    outlets.forEach(outlet => {
        ctx.beginPath();
        ctx.arc(outlet.x, outlet.y, outletSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        ctx.stroke();
    });
    
    // Light fixtures
    ctx.fillStyle = '#FFA500';
    const lights = [
        {x: planX + planWidth * 0.3, y: planY + planHeight * 0.2},
        {x: planX + planWidth * 0.7, y: planY + planHeight * 0.2},
        {x: planX + planWidth * 0.5, y: planY + planHeight * 0.8}
    ];
    
    lights.forEach(light => {
        ctx.beginPath();
        ctx.arc(light.x, light.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
    
    // Electrical wiring (lines)
    ctx.strokeStyle = '#FF0000';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    
    // Connect outlets to main panel
    const mainPanelX = planX + planWidth * 0.1;
    const mainPanelY = planY + planHeight * 0.1;
    
    ctx.fillStyle = '#000000';
    ctx.fillRect(mainPanelX - 10, mainPanelY - 10, 20, 20);
    
    outlets.forEach(outlet => {
        ctx.beginPath();
        ctx.moveTo(mainPanelX, mainPanelY);
        ctx.lineTo(outlet.x, outlet.y);
        ctx.stroke();
    });
    
    lights.forEach(light => {
        ctx.beginPath();
        ctx.moveTo(mainPanelX, mainPanelY);
        ctx.lineTo(light.x, light.y);
        ctx.stroke();
    });
    
    ctx.setLineDash([]);
    
    // Title
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('ELECTRICAL LAYOUT', width / 2, 40);
    
    // Legend
    ctx.font = '14px Arial';
    ctx.fillText('Legend: ● Outlets  ○ Lights  ─── Wiring', width / 2, height - 20);
    
    return canvas.toDataURL('image/png');
}

// Generate plumbing layout
function generatePlumbingLayout(length, breadth, width = 1200, height = 1000) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = '#e6f3ff';
    ctx.fillRect(0, 0, width, height);
    
    // Scale
    const scale = Math.min(width / (length * 10), height / (breadth * 10));
    const planWidth = length * 10 * scale;
    const planHeight = breadth * 10 * scale;
    const planX = (width - planWidth) / 2;
    const planY = (height - planHeight) / 2;
    
    // Room outline
    ctx.strokeStyle = '#cccccc';
    ctx.lineWidth = 2;
    ctx.strokeRect(planX, planY, planWidth, planHeight);
    
    // Water supply lines (blue)
    ctx.strokeStyle = '#0066FF';
    ctx.lineWidth = 4;
    
    const mainSupplyX = planX + planWidth * 0.1;
    const mainSupplyY = planY + planHeight * 0.5;
    
    // Main supply line
    ctx.beginPath();
    ctx.moveTo(mainSupplyX, planY);
    ctx.lineTo(mainSupplyX, planY + planHeight);
    ctx.stroke();
    
    // Branch lines
    ctx.beginPath();
    ctx.moveTo(mainSupplyX, planY + planHeight * 0.2);
    ctx.lineTo(planX + planWidth * 0.4, planY + planHeight * 0.2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(mainSupplyX, planY + planHeight * 0.8);
    ctx.lineTo(planX + planWidth * 0.6, planY + planHeight * 0.8);
    ctx.stroke();
    
    // Fixtures
    // Sink
    ctx.fillStyle = '#0066FF';
    ctx.fillRect(planX + planWidth * 0.4 - 15, planY + planHeight * 0.2 - 10, 30, 20);
    
    // Toilet
    ctx.beginPath();
    ctx.ellipse(planX + planWidth * 0.6, planY + planHeight * 0.8, 20, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Shower
    ctx.fillRect(planX + planWidth * 0.7 - 15, planY + planHeight * 0.3 - 15, 30, 30);
    
    // Drainage lines (gray)
    ctx.strokeStyle = '#666666';
    ctx.lineWidth = 4;
    
    ctx.beginPath();
    ctx.moveTo(planX + planWidth * 0.4, planY + planHeight * 0.2);
    ctx.lineTo(planX + planWidth * 0.1, planY + planHeight * 0.5);
    ctx.lineTo(planX + planWidth * 0.1, planY + planHeight);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(planX + planWidth * 0.6, planY + planHeight * 0.8);
    ctx.lineTo(planX + planWidth * 0.1, planY + planHeight);
    ctx.stroke();
    
    // Main water supply point
    ctx.fillStyle = '#0066FF';
    ctx.beginPath();
    ctx.arc(mainSupplyX, planY + planHeight * 0.5, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Title
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('PLUMBING LAYOUT', width / 2, 40);
    
    // Legend
    ctx.font = '14px Arial';
    ctx.fillText('Legend: Blue = Water Supply  Gray = Drainage', width / 2, height - 20);
    
    return canvas.toDataURL('image/png');
}

// --- COMPATIBILITY WRAPPERS & EXPORTS ---

/**
 * Compatibility wrapper for AI Design section
 * Ensures plot dimensions don't overwrite canvas resolution
 */
function generatePromptBasedHouse(prompt, length, breadth, width = 1200, height = 800) {
    // Inject dimensions into prompt for better specialized generation
    const enhancedPrompt = `${prompt} (${length}ft x ${breadth}ft plot)`;
    return generateHouseExterior(enhancedPrompt, width, height);
}

/**
 * Compatibility wrapper for Interior Design
 */
function generateInteriorDesignWrapper(type, theme, width = 1200, height = 800) {
    if (typeof renderInteriorDesignCore === 'function') {
        return renderInteriorDesignCore(type, theme, width, height);
    }
    return generatePlaceholderImage(width, height, "Interior: " + type);
}

// Export functions to window for global access
window.generateHouseExterior = generateHouseExterior;
window.generatePromptBasedHouse = generatePromptBasedHouse;
window.generateFloorPlan = generateFloorPlan;
window.generateInteriorDesign = generateInteriorDesignWrapper;
window.generateBlueprint = generateBlueprint;
window.generateElectricalLayout = generateElectricalLayout;
window.generatePlumbingLayout = generatePlumbingLayout;
window.generatePlaceholderImage = generatePlaceholderImage;
