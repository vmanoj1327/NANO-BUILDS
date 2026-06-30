// 3D Visualization UI Controller

window.currentView = 'exterior';
window.currentLighting = 'day';
window.currentMaterial = 'default';
window.roofOpen = false;

function changeViewMode() {
    window.currentView = document.getElementById('viewMode').value;
    if (typeof render3DHouse === 'function') {
        render3DHouse();
    }
}

function changeLighting() {
    window.currentLighting = document.getElementById('lightingMode').value;
    if (typeof render3DHouse === 'function') {
        render3DHouse();
    }
}

function changeMaterial() {
    window.currentMaterial = document.getElementById('materialMode').value;
    if (typeof render3DHouse === 'function') {
        render3DHouse();
    }
}

function toggleRoof() {
    window.roofOpen = document.getElementById('roofView').value === 'open';
    if (typeof render3DHouse === 'function') {
        render3DHouse();
    }
}

function changeColor() {
    // Optionally update specific structural color dynamically
    const color = document.getElementById('colorPicker').value;
    if (typeof render3DHouse === 'function') {
        // Can be handled inside render3DHouse logic if needed
        render3DHouse();
    }
}

function changeStyle() {
    const styleSelect = document.getElementById('styleSelect');
    if (styleSelect && typeof init3DViewer === 'function') {
        const style = styleSelect.value;
        init3DViewer(style, 30, 40, 2);
    }
}

// Keep updateViewer stub for fallback compatibility if needed
function updateViewer() {
    if (typeof render3DHouse === 'function') {
        render3DHouse();
    }
}

function resetView() {
    document.getElementById('viewMode').value = 'exterior';
    document.getElementById('lightingMode').value = 'day';
    document.getElementById('materialMode').value = 'default';
    document.getElementById('roofView').value = 'closed';
    document.getElementById('colorPicker').value = '#3498db';
    
    window.currentView = 'exterior';
    window.currentLighting = 'day';
    window.currentMaterial = 'default';
    window.roofOpen = false;
    
    if (typeof render3DHouse === 'function') {
        render3DHouse();
    }
}

function startWalkthrough() {
    document.getElementById('viewMode').value = 'walkthrough';
    changeViewMode();
}

function screenshot() {
    const canvas = document.querySelector('#viewer3D canvas');
    if (canvas) {
        const dataUrl = canvas.toDataURL('image/png');
        if (typeof downloadImage === 'function') {
            downloadImage(dataUrl, `3d-screenshot-${Date.now()}.png`);
        } else {
            // Fallback download logic
            const link = document.createElement('a');
            link.download = `3d-screenshot-${Date.now()}.png`;
            link.href = dataUrl;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    } else {
        alert("3D Viewer not initialized yet.");
    }
}

// Initialize realistic 3D viewer
document.addEventListener('DOMContentLoaded', function() {
    if (typeof init3DViewer === 'function') {
        init3DViewer('modern', 30, 40, 2);
    }
});
