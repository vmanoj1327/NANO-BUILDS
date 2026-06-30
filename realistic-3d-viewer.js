// Realistic 3D House Viewer with Multi-Direction Views (Three.js Implementation)

let scene, camera, renderer, controls;
let houseGroup;
let animationFrameId;

// State properties
let currentStyle = 'modern';
let currentDesign = { length: 30, breadth: 40, floors: 2 };
let currentView = 'exterior';
let currentLighting = 'day';
let currentMaterial = 'default';
let roofOpen = false;

// Initialize 3D viewer
function init3DViewer(style = 'modern', length = 30, breadth = 40, floors = 2) {
    if (scene) {
        // Clean up existing scene
        cancelAnimationFrame(animationFrameId);
        const viewer = document.getElementById('viewer3D');
        if (viewer && renderer) {
            viewer.innerHTML = '';
        }
    }

    // Assign to globals
    currentStyle = style;
    currentDesign = { 
        length: parseInt(length) || 30, 
        breadth: parseInt(breadth) || 40, 
        floors: parseInt(floors) || 2 
    };
    
    // Sync globals with window
    window.currentView = window.currentView || currentView;
    window.currentLighting = window.currentLighting || currentLighting;
    window.currentMaterial = window.currentMaterial || currentMaterial;
    window.roofOpen = (typeof window.roofOpen !== 'undefined') ? window.roofOpen : roofOpen;
    
    const viewer = document.getElementById('viewer3D');
    if (!viewer) return;

    // Three.js Core Setup
    scene = new THREE.Scene();
    
    const width = viewer.clientWidth || 800;
    const height = viewer.clientHeight || 500;
    camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true }); // preserve buffer for screenshot
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Append to DOM
    viewer.innerHTML = '';
    viewer.appendChild(renderer.domElement);
    
    // Setup Controls
    if (typeof THREE.OrbitControls !== 'undefined') {
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.maxPolarAngle = Math.PI / 2 - 0.05; // Prevent camera from going below ground
        controls.minDistance = 10;
        controls.maxDistance = 200;
    }
    
    // Add event listener for resize
    window.addEventListener('resize', onWindowResize, false);
    
    // Build scene
    rebuildScene();
    
    // Animate
    animate();
}

function onWindowResize() {
    const viewer = document.getElementById('viewer3D');
    if (!viewer || !camera || !renderer) return;
    
    const width = viewer.clientWidth;
    const height = viewer.clientHeight || 500;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

function updateViewerLighting() {
    if (!scene) return;
    
    // Remove old lights
    const toRemove = [];
    scene.children.forEach(child => {
        if (child.isLight || (child.name && child.name.includes('sky'))) toRemove.push(child);
    });
    toRemove.forEach(child => scene.remove(child));

    const lightMode = window.currentLighting || currentLighting;

    let ambIntensity = 0.6;
    let dirIntensity = 1.0;
    let bgColor = 0x87CEEB;

    if (lightMode === 'night') {
        ambIntensity = 0.2;
        dirIntensity = 0.3;
        bgColor = 0x050515;
    } else if (lightMode === 'sunset') {
        ambIntensity = 0.4;
        dirIntensity = 0.8;
        bgColor = 0xff7e5f;
    } else if (lightMode === 'custom') {
        ambIntensity = 0.7;
        dirIntensity = 0.9;
        bgColor = 0xe0e0e0;
    }

    scene.background = new THREE.Color(bgColor);

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, ambIntensity);
    scene.add(ambientLight);

    // Directional light (Sun/Moon)
    const dirLight = new THREE.DirectionalLight(lightMode === 'sunset' ? 0xffaa55 : 0xffffff, dirIntensity);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 500;
    dirLight.shadow.camera.top = 100;
    dirLight.shadow.camera.bottom = -100;
    dirLight.shadow.camera.left = -100;
    dirLight.shadow.camera.right = 100;

    if (lightMode === 'day' || lightMode === 'custom') {
        dirLight.position.set(50, 100, 50);
    } else if (lightMode === 'night') {
        dirLight.position.set(20, 50, -20);
        dirLight.color.setHex(0xaaaaaa);
        
        // Add fake internal lights 
        const pointLight = new THREE.PointLight(0xffaa00, 1, 100);
        pointLight.position.set(0, 15, 0);
        scene.add(pointLight);
    } else if (lightMode === 'sunset') {
        dirLight.position.set(100, 30, 50);
    }

    scene.add(dirLight);
}

function rebuildScene() {
    if (!scene) return;

    updateViewerLighting();
    
    // Remove existing house & ground
    if (houseGroup) {
        scene.remove(houseGroup);
    }
    const toRemove = [];
    scene.children.forEach(child => {
        if (child.name === 'ground') toRemove.push(child);
    });
    toRemove.forEach(c => scene.remove(c));

    // Ground
    const groundGeo = new THREE.PlaneGeometry(500, 500);
    const lightMode = window.currentLighting || currentLighting;
    const groundColor = (lightMode === 'night') ? 0x113311 : 0x90EE90;
    const groundMat = new THREE.MeshStandardMaterial({ color: groundColor, roughness: 1.0 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.name = 'ground';
    scene.add(ground);

    houseGroup = new THREE.Group();

    // Construct House
    const styleConf = (window.architecturalStyles && window.architecturalStyles[currentStyle]) 
                      ? window.architecturalStyles[currentStyle] 
                      : { colors: ['#ffffff', '#e0e0e0', '#4a90e2', '#2c3e50', '#f0f0f0'] };
    
    const matView = window.currentMaterial || currentMaterial || 'default';
    
    const w = currentDesign.length * 0.8;
    const d = currentDesign.breadth * 0.8;
    const hPerFloor = 10;
    const floors = currentDesign.floors;
    
    // Main structure
    for (let i = 0; i < floors; i++) {
        const floorGrp = new THREE.Group();
        
        const geo = new THREE.BoxGeometry(w, hPerFloor, d);
        let colorStr = styleConf.colors[i % styleConf.colors.length] || '#ffffff';
        
        // Material overrides
        let texProps = { color: new THREE.Color(colorStr) };
        if (matView === 'brick') {
            texProps.color = new THREE.Color('#b22222');
            texProps.roughness = 0.9;
        } else if (matView === 'wood') {
            texProps.color = new THREE.Color('#8b4513');
            texProps.roughness = 0.8;
        } else if (matView === 'concrete') {
            texProps.color = new THREE.Color('#808080');
            texProps.roughness = 0.7;
        } else if (matView === 'glass') {
            texProps.color = new THREE.Color('#add8e6');
            texProps.transparent = true;
            texProps.opacity = 0.4;
            texProps.roughness = 0.1;
            texProps.metalness = 0.5;
        } else {
            // Default paint
            texProps.roughness = 0.6;
        }
        
        const mat = new THREE.MeshStandardMaterial(texProps);

        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.position.y = (hPerFloor / 2) + (i * hPerFloor);
        floorGrp.add(mesh);
        
        // Add Windows (Simplified logic)
        if (matView !== 'glass') {
            const winMat = new THREE.MeshStandardMaterial({ 
                color: 0x87CEEB, transparent: true, opacity: 0.6, roughness: 0.1, metalness: 0.9 
            });
            
            // Front windows
            const winWidth = w * 0.2;
            const winGeo = new THREE.PlaneGeometry(winWidth, hPerFloor * 0.5);
            
            const winz = new THREE.Mesh(winGeo, winMat);
            winz.position.set(-w * 0.2, mesh.position.y, d / 2 + 0.1);
            floorGrp.add(winz);
            
            const winz2 = new THREE.Mesh(winGeo, winMat);
            winz2.position.set(w * 0.2, mesh.position.y, d / 2 + 0.1);
            floorGrp.add(winz2);

            // Door on ground floor
            if (i === 0) {
                const doorGeo = new THREE.PlaneGeometry(winWidth * 0.8, hPerFloor * 0.7);
                const doorMat = new THREE.MeshStandardMaterial({ color: 0x4B3621, roughness: 0.8 });
                const door = new THREE.Mesh(doorGeo, doorMat);
                door.position.set(0, (hPerFloor * 0.7) / 2, d / 2 + 0.1);
                floorGrp.add(door);
            }
        }
        
        houseGroup.add(floorGrp);

        // Add Floor planes (Inside)
        const insideFloorGeo = new THREE.PlaneGeometry(w - 1, d - 1);
        const insideFloorMat = new THREE.MeshStandardMaterial({ color: 0x8B7355 });
        const insideFloor = new THREE.Mesh(insideFloorGeo, insideFloorMat);
        insideFloor.rotation.x = -Math.PI / 2;
        insideFloor.position.y = (i * hPerFloor) + 0.1;
        houseGroup.add(insideFloor);
    }
    
    // Roof
    const roofViewOpen = (typeof window.roofOpen !== 'undefined') ? window.roofOpen : roofOpen;
    if (!roofViewOpen) {
        let roofMesh;
        const roofMatStr = styleConf.colors[1] || '#2c3e50';
        const roofMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(roofMatStr), roughness: 0.8 });
        
        if (currentStyle === 'traditional' || currentStyle === 'victorian' || currentStyle === 'indian') {
            // Pitched roof
            const roofGeo = new THREE.ConeGeometry(Math.max(w, d) * 0.8, 15, 4);
            roofMesh = new THREE.Mesh(roofGeo, roofMat);
            roofMesh.rotation.y = Math.PI / 4; 
            roofMesh.position.y = (floors * hPerFloor) + 7.5;
        } else {
            // Flat modern roof layout slightly wider
            const roofGeo = new THREE.BoxGeometry(w + 2, 1, d + 2);
            roofMesh = new THREE.Mesh(roofGeo, roofMat);
            roofMesh.position.y = (floors * hPerFloor) + 0.5;
        }
        roofMesh.castShadow = true;
        roofMesh.receiveShadow = true;
        houseGroup.add(roofMesh);
    }

    // Put house directly on ground
    houseGroup.position.set(0, 0, 0);
    scene.add(houseGroup);

    updateCameraView();
}

function updateCameraView() {
    if (!camera || !controls || !houseGroup) return;

    const w = currentDesign.length * 0.8;
    const d = currentDesign.breadth * 0.8;
    const h = currentDesign.floors * 10;
    const view = window.currentView || currentView || 'exterior';

    if (view === 'exterior') {
        camera.position.set(w * 1.5, h * 1.5, d * 1.5);
        controls.target.set(0, h / 2, 0);
    } else if (view === 'top') {
        camera.position.set(0, h * 3 + Math.max(w, d), 0);
        controls.target.set(0, 0, 0);
    } else if (view === 'interior') {
        camera.position.set(w * 0.4, 5, d * 0.4);
        controls.target.set(0, 5, 0);
    } else if (view === 'walkthrough') {
        camera.position.set(0, 5, d * 2.5);
        controls.target.set(0, h / 2, 0);
    }
    controls.update();
}

function animate() {
    animationFrameId = requestAnimationFrame(animate);
    
    if (controls) controls.update();

    const view = window.currentView || currentView || 'exterior';

    if (view === 'walkthrough' && houseGroup) {
        // Simple cinematic orbit around the house
        const timer = Date.now() * 0.0005;
        const w = currentDesign.length * 0.8;
        const d = currentDesign.breadth * 0.8;
        const radius = Math.max(w, d) * 1.5;
        
        camera.position.x = Math.cos(timer) * radius;
        camera.position.z = Math.sin(timer) * radius;
        camera.position.y = (currentDesign.floors * 10) * 0.5; // Look at mid level
        camera.lookAt(new THREE.Vector3(0, (currentDesign.floors * 10) / 2, 0));
    }
    
    if (renderer && scene && camera) {
        renderer.render(scene, camera);
    }
}

// Ensure the old entry point maps appropriately
window.render3DHouse = function() {
    if (!scene) {
        // Likely waiting for DOM Content load or not initialized yet
        return;
    }
    
    // Check if view changed to walkthrough natively (or we just rebuild the scene for style changes)
    rebuildScene();
};

window.init3DViewer = init3DViewer;
