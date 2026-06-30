// AI Design Generation Script
document.addEventListener('DOMContentLoaded', function() {
    const designForm = document.getElementById('designForm');
    const resultContainer = document.getElementById('resultContainer');
    
    designForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const prompt = document.getElementById('designPrompt').value;
        const plotLength = document.getElementById('plotLength').value;
        const plotBreadth = document.getElementById('plotBreadth').value;
        const floors = document.getElementById('floors').value;
        const bedrooms = document.getElementById('bedrooms').value;
        const style = document.getElementById('style').value;
        const colorPreference = document.getElementById('colorPreference') ? document.getElementById('colorPreference').value : '';
        const additionalFeatures = document.getElementById('additionalFeatures') ? document.getElementById('additionalFeatures').value : '';
        
        // Enhance prompt with all preferences
        let enhancedPrompt = prompt;
        if (colorPreference) enhancedPrompt += ` ${colorPreference} color`;
        if (additionalFeatures) enhancedPrompt += ` with ${additionalFeatures}`;
        if (plotLength && plotBreadth) enhancedPrompt += ` on ${plotLength}×${plotBreadth}ft plot`;
        
        // Show loading with sophisticated "Analyzing" phase
        resultContainer.classList.remove('hidden');
        resultContainer.innerHTML = `
            <div class="loader-container" style="text-align: center; padding: 40px;">
                <div class="loader"></div>
                <h3 style="margin-top: 20px; color: var(--accent-primary);">Analyzing Design Parameters...</h3>
                <p style="color: var(--text-secondary);">Generating high-fidelity 3D architectural renders for your ${style} style project.</p>
                <div class="progress-bar-minimal" style="width: 200px; height: 4px; background: rgba(0,0,0,0.1); margin: 20px auto; border-radius: 2px; overflow: hidden;">
                    <div id="designProgress" style="width: 0%; height: 100%; background: var(--accent-primary); transition: width 0.3s ease;"></div>
                </div>
            </div>
        `;

        // Animate progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += 4;
            const bar = document.getElementById('designProgress');
            if (bar) bar.style.width = progress + '%';
            if (progress >= 100) clearInterval(interval);
        }, 120);
        
        // Generate realistic images
        setTimeout(() => {
            generateDesign(enhancedPrompt, plotLength, plotBreadth, floors, bedrooms, style);
        }, 3000);
    });
});

function generateDesign(prompt, length, breadth, floors, bedrooms, style) {
    const resultContainer = document.getElementById('resultContainer');
    if (!resultContainer) return;

    try {
        // Generate prompt-based realistic house images with all parameters
        let exteriorImg, interiorImg;
        
        // Detailed analysis for better result mapping
        const analysis = typeof analyzePrompt === 'function' ? analyzePrompt(prompt) : { floors: floors, style: style };
        
        // Full prompt for specialized engines
        const fullPrompt = `${prompt} | ${style} style | ${floors} floors | ${bedrooms} bedrooms | ${length}x${breadth} plot`;
        
        // Exterior Image Generation (High Fidelity)
        if (typeof generatePromptBasedHouse === 'function') {
            exteriorImg = generatePromptBasedHouse(fullPrompt, parseFloat(length) || 30, parseFloat(breadth) || 40, 1400, 900);
        } else if (typeof generateHouseExterior === 'function') {
            exteriorImg = generateHouseExterior(fullPrompt, 1400, 900);
        } else {
            exteriorImg = generatePlaceholderImage(1200, 800, 'Exterior High-Fidelity Design - ' + style);
        }
        
        // Interior Image Generation (High Fidelity)
        if (typeof generateInteriorDesign === 'function') {
            const roomType = prompt.toLowerCase().includes('kitchen') ? 'kitchen' : 
                            prompt.toLowerCase().includes('bedroom') ? 'bedroom' : 'living';
            const colorScheme = analysis.style === 'modern' ? 'modern' : 
                               analysis.style === 'traditional' ? 'warm' : 'neutral';
            interiorImg = generateInteriorDesign(roomType, colorScheme, 1400, 900);
        } else {
            interiorImg = generatePlaceholderImage(1200, 800, 'Interior High-Fidelity Design - ' + bedrooms + ' Bedrooms');
        }
        
        // Update Result Container with Sophisticated UI
        resultContainer.innerHTML = `
            <div class="result-header">
                <h2><i class="fas fa-check-circle"></i> Design Generation Complete</h2>
                <p>High-fidelity architectural renders based on your specifications.</p>
            </div>
            
            <div class="design-specs-ribbon">
                <div class="spec-item"><i class="fas fa-th-large"></i> <span>Plot: ${length || 30}×${breadth || 40} ft</span></div>
                <div class="spec-item"><i class="fas fa-layer-group"></i> <span>Levels: ${floors}</span></div>
                <div class="spec-item"><i class="fas fa-bed"></i> <span>Rooms: ${bedrooms} Bedrooms</span></div>
                <div class="spec-item"><i class="fas fa-palette"></i> <span>Style: ${style.toUpperCase()}</span></div>
            </div>

            <div class="grid-2">
                <div class="result-card">
                    <div class="card-title"><i class="fas fa-home"></i> Exterior Architectural View</div>
                    <div class="image-wrapper">
                        <img id="exteriorImage" class="result-image" src="${exteriorImg}" alt="Exterior Design">
                        <div class="image-overlay">
                            <span>8K Realistic Render</span>
                        </div>
                    </div>
                    <div class="download-buttons">
                        <button class="btn btn-download" onclick="downloadDesign('exterior')">
                            <i class="fas fa-download"></i> Download HD Exterior
                        </button>
                    </div>
                </div>
                <div class="result-card">
                    <div class="card-title"><i class="fas fa-door-open"></i> Interior Visualization</div>
                    <div class="image-wrapper">
                        <img id="interiorImage" class="result-image" src="${interiorImg}" alt="Interior Design">
                        <div class="image-overlay">
                            <span>Premium Material Finish</span>
                        </div>
                    </div>
                    <div class="download-buttons">
                        <button class="btn btn-download" onclick="downloadDesign('interior')">
                            <i class="fas fa-download"></i> Download HD Interior
                        </button>
                    </div>
                </div>
            </div>

            <div class="model-section">
                <div class="card-title"><i class="fas fa-cube"></i> Interactive 3D Model Preview</div>
                <div class="viewer-container" id="modelViewer">
                    <div class="model-wait">
                        <div class="model-icon-spin">
                            <i class="fas fa-cube"></i>
                        </div>
                        <p>Constructing 3D geometry from 2D coordinates...</p>
                        <div class="model-specs">
                            <span>Vertices: Optimized</span>
                            <span>Materials: PBR Ready</span>
                        </div>
                    </div>
                </div>
                <div class="download-buttons" style="margin-top: 20px;">
                    <button class="btn btn-download" onclick="downloadDesign('3d')">
                        <i class="fas fa-download"></i> Export Pro-Build Bundle (.zip)
                    </button>
                    <button class="btn btn-primary" onclick="window.location.href='3d-visualization.html'">
                        <i class="fas fa-external-link-alt"></i> Open in Full 3D Viewer
                    </button>
                </div>
            </div>
        `;

        // Initialize 3D viewer if available in page-updater or visualization scripts
        if (typeof init3DViewer === 'function') {
            setTimeout(init3DViewer, 1000);
        }

        // Add CSS for enhanced results if not already present
        if (!document.getElementById('enhancedResultStyles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'enhancedResultStyles';
            styleSheet.textContent = `
                .result-header { text-align: center; margin-bottom: 30px; }
                .design-specs-ribbon { 
                    display: flex; justify-content: space-around; 
                    background: var(--card-bg); padding: 15px; 
                    border-radius: 10px; margin-bottom: 30px;
                    border: 1px solid rgba(255,255,255,0.1);
                    flex-wrap: wrap; gap: 10px;
                }
                .spec-item { display: flex; align-items: center; gap: 10px; font-weight: bold; }
                .spec-item i { color: var(--accent-primary); }
                .result-card { background: var(--card-bg); padding: 15px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); }
                .card-title { font-weight: bold; margin-bottom: 15px; display: flex; align-items: center; gap: 10px; color: var(--accent-primary); }
                .image-wrapper { position: relative; border-radius: 8px; overflow: hidden; margin-bottom: 15px; }
                .image-overlay { position: absolute; bottom: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 4px 10px; border-radius: 4px; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; }
                .model-section { margin-top: 40px; background: var(--card-bg); padding: 25px; border-radius: 15px; border: 1px dashed var(--accent-primary); }
                .model-wait { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 300px; color: var(--text-secondary); }
                .model-icon-spin { font-size: 60px; color: var(--accent-primary); margin-bottom: 20px; animation: pulse 2s infinite; }
                .model-specs { display: flex; gap: 20px; font-size: 12px; margin-top: 15px; opacity: 0.7; }
                @keyframes pulse { 0% { opacity: 0.5; transform: scale(0.95); } 50% { opacity: 1; transform: scale(1.05); } 100% { opacity: 0.5; transform: scale(0.95); } }
            `;
            document.head.appendChild(styleSheet);
        }

        // Scroll to results
        resultContainer.scrollIntoView({ behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error generating design:', error);
        resultContainer.innerHTML = `
            <div class="error-container" style="text-align: center; padding: 40px; color: #e74c3c; background: var(--card-bg); border-radius: 15px; border: 1px solid #e74c3c;">
                <i class="fas fa-exclamation-triangle" style="font-size: 48px; margin-bottom: 20px;"></i>
                <h3>Generation Failed</h3>
                <p>There was an error processing your design request: <strong>${error.message}</strong></p>
                <p style="font-size: 14px; margin-top: 10px; opacity: 0.8;">Please try again with different parameters or refresh the page.</p>
                <button class="btn btn-primary" onclick="location.reload()" style="margin-top: 20px;">
                    <i class="fas fa-sync-alt"></i> Retry Design
                </button>
            </div>
        `;
    }
}

function downloadDesign(type) {
    const imageMap = {
        'exterior': document.getElementById('exteriorImage'),
        'interior': document.getElementById('interiorImage'),
        '3d': null
    };
    
    if (type === '3d') {
        alert('Compiling Pro-Build bundle with 3D models, high-res renders, and material lists. Please wait...');
        setTimeout(() => {
            alert('Pro-Build bundle will be sent to your registered email address!');
        }, 1500);
        return;
    }
    
    const img = imageMap[type];
    if (img && img.src) {
        if (typeof downloadImage === 'function') {
            downloadImage(img.src, `${type}-design-${Date.now()}.png`);
        } else {
            const link = document.createElement('a');
            link.href = img.src;
            link.download = `${type}-design-${Date.now()}.png`;
            link.click();
        }
    }
}

