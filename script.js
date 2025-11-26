// Initialize scene, camera, and renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(29, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.outputEncoding = THREE.sRGBEncoding;
const materialState = {
    roughness: 0
};
const outlineDefaults = {
    enabled: false,
    thickness: 0.002,
    color: '#000000'
};

const SETTINGS_KEY = 'playlist_bundle_mockup_Settings';
const DEFAULTS_URL = 'playlist_bundle_mockup_Settings.json';
const TEXTURE_REQUIREMENTS = {
    front: {
        width: 832,
        height: 1248,
        aspect: 832 / 1248
    },
    side: {
        width: 300,
        height: 1248,
        aspect: 300 / 1248
    },
    back: {
        width: 832,
        height: 1248,
        aspect: 832 / 1248
    },
    right: {
        width: 300,
        height: 1248,
        aspect: 300 / 1248
    },
    top: {
        width: 300,
        height: 832,
        aspect: 300 / 832
    }
};
const TEXTURE_TOLERANCE = 0.03; // 3% aspect ratio tolerance
const BASELINE_SETTINGS = {
    backgroundColor: '#ffffff',
    useBasicMaterial: false,
    ambientLightEnabled: true,
    ambientLightColor: '#ffffff',
    ambientLightIntensity: 0.5,
    hemisphereLightEnabled: true,
    hemisphereLightIntensity: 0.4,
    directionalLightColor: '#ffffff',
    directionalLightIntensity: 1,
    directionalLightX: 1,
    directionalLightY: 1,
    directionalLightZ: 1,
    directionalLightRadius: 10,
    groundShadowOpacity: 0.1,
    fov: 29,
    outlineEnabled: outlineDefaults.enabled,
    outlineScale: outlineDefaults.thickness,
    outlineColor: outlineDefaults.color,
    materialRoughness: 0,
    cameraPosition: {
        x: -1.6368882290533964,
        y: 0.8469265259564323,
        z: 2.6556665602710323
    }
};

let defaultSettings = {
    ...BASELINE_SETTINGS
};
let activeSettings = {
    ...BASELINE_SETTINGS
};
let frontTextureName = 'frontTex';
let currentFrontTexturePath = 'frontTex.png';
let currentSideTexturePath = 'sideTex.png';
let currentBackTexturePath = 'backTex.png';
let currentRightTexturePath = 'sideTex2.png';
let currentTopTexturePath = 'topTex.png';
let textureFitMode = 'contain';
const textureAspects = {
    front: TEXTURE_REQUIREMENTS.front.aspect,
    side: TEXTURE_REQUIREMENTS.side.aspect,
    back: TEXTURE_REQUIREMENTS.back.aspect,
    right: TEXTURE_REQUIREMENTS.right.aspect,
    top: TEXTURE_REQUIREMENTS.top.aspect
};
let edgeMaterial;
let edgeGroup;

function buildEdges(thickness = outlineDefaults.thickness, color = outlineDefaults.color, visible = outlineDefaults.enabled) {
    const clampThickness = THREE.MathUtils.clamp(thickness, 0.0005, 0.01);
    if (edgeGroup) {
        scene.remove(edgeGroup);
        edgeGroup.traverse(child => {
            if (child.geometry) child.geometry.dispose();
            if (child.material) child.material.dispose();
        });
    }
    edgeMaterial = new THREE.MeshBasicMaterial({
        color,
        depthTest: true,
        depthWrite: false,
        transparent: true
    });
    edgeGroup = new THREE.Group();
    const w = bookGeometry.parameters.width;
    const h = bookGeometry.parameters.height;
    const d = bookGeometry.parameters.depth;
    const eps = 1;

    const addEdgeBox = (sx, sy, sz, px, py, pz) => {
        const g = new THREE.BoxGeometry(sx, sy, sz);
        const m = new THREE.Mesh(g, edgeMaterial);
        m.position.set(px, py, pz);
        edgeGroup.add(m);
    };

    // Vertical edges
    addEdgeBox(clampThickness, h * eps, clampThickness, w / 2, 0, d / 2);
    addEdgeBox(clampThickness, h * eps, clampThickness, -w / 2, 0, d / 2);
    addEdgeBox(clampThickness, h * eps, clampThickness, w / 2, 0, -d / 2);
    addEdgeBox(clampThickness, h * eps, clampThickness, -w / 2, 0, -d / 2);

    // Width edges (x-axis) top/bottom front/back
    addEdgeBox(w * eps, clampThickness, clampThickness, 0, h / 2, d / 2);
    addEdgeBox(w * eps, clampThickness, clampThickness, 0, h / 2, -d / 2);
    addEdgeBox(w * eps, clampThickness, clampThickness, 0, -h / 2, d / 2);
    addEdgeBox(w * eps, clampThickness, clampThickness, 0, -h / 2, -d / 2);

    // Depth edges (z-axis) top/bottom left/right
    addEdgeBox(clampThickness, clampThickness, d * eps, w / 2, h / 2, 0);
    addEdgeBox(clampThickness, clampThickness, d * eps, -w / 2, h / 2, 0);
    addEdgeBox(clampThickness, clampThickness, d * eps, w / 2, -h / 2, 0);
    addEdgeBox(clampThickness, clampThickness, d * eps, -w / 2, -h / 2, 0);

    edgeGroup.position.copy(cube ? cube.position : new THREE.Vector3());
    edgeGroup.visible = visible;
    scene.add(edgeGroup);
}

// Set the default background color to white
scene.background = new THREE.Color(0xffffff);

// Add OrbitControls for scene interaction
const controls = new THREE.OrbitControls(camera, renderer.domElement);
// controls.target.set(0, 0.6675, 0)
controls.target.set(0, 0.62, 0)
controls.maxPolarAngle = Math.PI / 2 + Math.PI * 0.03
controls.maxDistance = 5
controls.update();

// Add a directional light source
const light = new THREE.DirectionalLight(0xffffff, 0.5);
light.position.set(0.8, 2.1, 1.1); // Light from top-right
light.castShadow = true;
scene.add(light);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.4); // Sky color, ground color, intensity
hemiLight.position.set(1, 1, 10);
scene.add(hemiLight);

// Add ambient light to fill shadows (start enabled)
let ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Soft white light
scene.add(ambientLight);

// Create a box with book-like dimensions: 989px wide, 1335px high, 200px thick
// const bookGeometry = new THREE.BoxGeometry(989 / 1000, 1335 / 1000, 200 / 1000); // Scaling down to more manageable units
const bookGeometry = new THREE.BoxGeometry(832 / 1000, 1248 / 1000, 300 / 1000); // Scaling down to more manageable units
let materials = [
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: materialState.roughness,
        metalness: 0
    }), // Right side
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: materialState.roughness,
        metalness: 0
    }), // Left side
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: materialState.roughness,
        metalness: 0
    }), // Top side
    new THREE.MeshStandardMaterial({
        color: 0x333333,
        roughness: materialState.roughness,
        metalness: 0
    }), // Bottom side (white)
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: materialState.roughness,
        metalness: 0
    }), // Front side
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: materialState.roughness,
        metalness: 0
    }) // Back side
];

const textureLoader = new THREE.TextureLoader();
// Load the default textures for the front and side
const frontTexture = textureLoader.load(currentFrontTexturePath, () => {
    frontTextureName = currentFrontTexturePath.split('/').pop().split('.')[0];
});
frontTexture.encoding = THREE.sRGBEncoding;
const sideTexture = textureLoader.load(currentSideTexturePath);
sideTexture.encoding = THREE.sRGBEncoding;
const backTextureDefault = textureLoader.load(currentBackTexturePath);
backTextureDefault.encoding = THREE.sRGBEncoding;
const rightTextureDefault = textureLoader.load(currentRightTexturePath);
rightTextureDefault.encoding = THREE.sRGBEncoding;
const topTextureDefault = textureLoader.load(currentTopTexturePath);
topTextureDefault.encoding = THREE.sRGBEncoding;
// placeholders for optional extra faces
let backTexture = backTextureDefault;
let rightTexture = rightTextureDefault;
let topTexture = topTextureDefault;
// sideTexture.magFilter = THREE.NearestFilter;
sideTexture.anisotropy = renderer.getMaxAnisotropy();

// Apply the textures to the corresponding materials
materials[4].map = frontTexture; // Apply frontTex.png to the front side
materials[1].map = sideTexture; // Apply sideTex.png to the left side
materials[5].map = backTexture; // back
materials[0].map = rightTexture; // right
materials[2].map = topTexture; // top

// Ensure the materials update
materials[4].needsUpdate = true;
materials[1].needsUpdate = true;

let cube = new THREE.Mesh(bookGeometry, materials);
cube.castShadow = true; // Position the book so it sits directly on the plane
cube.position.y = bookGeometry.parameters.height / 2; // Set Y position to half the book's height

scene.add(cube);
buildEdges();

// Set initial camera position
const initialCameraPosition = {
    ...BASELINE_SETTINGS.cameraPosition
};
camera.position.set(initialCameraPosition.x, initialCameraPosition.y, initialCameraPosition.z);
camera.lookAt(0, 0, 0); // Ensure the camera is looking at the center of the scene (the cube)


// Ground for shadow
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.ShadowMaterial({
        opacity: 0.1
    })
);
ground.position.y = 0; // Ensure the ground is at Y = 0
ground.rotation.x = -Math.PI / 2;
ground.position.y = 0;
ground.receiveShadow = true;
scene.add(ground);

// Configure the renderer for better shadows
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.VSMShadowMap; // smooth, feathered shadows

// Configure the directional light for better shadows
light.castShadow = true;
light.shadow.mapSize.width = 1024;
light.shadow.mapSize.height = 1024;
light.shadow.camera.near = 0.5;
light.shadow.camera.far = 500;
light.shadow.camera.left = -10
light.shadow.camera.right = 10
light.shadow.camera.top = 10
light.shadow.camera.bottom = -10
light.shadow.radius = 14;
light.shadow.blurSamples = 16;
light.shadow.normalBias = 0.01;

// Ensure the object and ground receive and cast shadows
cube.castShadow = true;
ground.receiveShadow = true;

// Add an event listener for window resize
window.addEventListener('resize', onWindowResize, false);

function onWindowResize() {
    // Update the camera's aspect ratio and projection matrix
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Update the renderer's size
    renderer.setSize(window.innerWidth, window.innerHeight);
}


// Animation loop
function animate() {
    requestAnimationFrame(animate);
    controls.update(); // Required if controls.enableDamping or controls.autoRotate are set to true
    renderer.render(scene, camera);
}
animate();

// Function to apply texture to a specified side of the book with validation
function setTextureMessage(side, messages) {
    const element = document.getElementById(`${side}TextureMessage`);
    if (!element) return;

    if (messages && messages.length > 0) {
        element.innerHTML = messages.map(msg => `<i class="fa-solid fa-triangle-exclamation" style="margin-right:6px;"></i>${msg}`).join('\n');
        element.classList.add('warning');
    } else {
        element.innerHTML = '';
        element.classList.remove('warning');
    }
}

function applyTextureFromData(dataUrl, side, materialIndex, fileName, imgAspect) {
    const texture = textureLoader.load(dataUrl);
    texture.encoding = THREE.sRGBEncoding;
    if (side === 'side' || side === 'right') {
        texture.anisotropy = renderer.getMaxAnisotropy();
    }
    cube.material[materialIndex].map = texture;
    cube.material[materialIndex].needsUpdate = true;
    if (side === 'front') {
        frontTextureName = fileName ? fileName.split('.').slice(0, -1).join('.') : 'front';
    }
    if (side === 'back') backTexture = texture;
    if (side === 'right') rightTexture = texture;
    if (side === 'top') topTexture = texture;
    if (imgAspect) {
        textureAspects[side] = imgAspect;
    }
    applyFit(texture, side, imgAspect || textureAspects[side]);
}

function validateAndApplyTexture(file, side, materialIndex) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (event) {
        const dataUrl = event.target.result;
        const img = new Image();
        img.onload = function () {
            const req = TEXTURE_REQUIREMENTS[side];
            const messages = [];
            if (img.width < req.width || img.height < req.height) {
                messages.push(`Image is too small (${img.width}x${img.height}). Aim for at least ${req.width}x${req.height}px.`);
            }
            const aspectDiff = Math.abs(img.width / img.height - req.aspect);
            if (aspectDiff > TEXTURE_TOLERANCE) {
                messages.push(`Aspect ratio looks off. Expected about ${(req.aspect).toFixed(2)}, got ${(img.width / img.height).toFixed(2)}.`);
            }
            setTextureMessage(side, messages);
            applyTextureFromData(dataUrl, side, materialIndex, file.name, img.width / img.height);
        };
        img.src = dataUrl;
    };
    reader.readAsDataURL(file);
}

// Handle texture uploads with validation
document.getElementById('frontTexture').addEventListener('change', function (event) {
    validateAndApplyTexture(event.target.files[0], 'front', 4); // 4 corresponds to the front face (magenta)
});

document.getElementById('sideTexture').addEventListener('change', function (event) {
    validateAndApplyTexture(event.target.files[0], 'side', 1); // 1 corresponds to the left face (green)
});

document.getElementById('backTexture').addEventListener('change', function (event) {
    validateAndApplyTexture(event.target.files[0], 'back', 5); // 5 corresponds to the back face
});

document.getElementById('rightTexture').addEventListener('change', function (event) {
    validateAndApplyTexture(event.target.files[0], 'right', 0); // 0 corresponds to the right face
});

document.getElementById('topTexture').addEventListener('change', function (event) {
    validateAndApplyTexture(event.target.files[0], 'top', 2); // 2 corresponds to the top face
});

const textureFitModeSelect = document.getElementById('textureFitMode');
if (textureFitModeSelect) {
    textureFitModeSelect.addEventListener('change', function () {
        textureFitMode = this.value;
        // reapply fit to current textures using approximate face aspects
        const maps = [
            { side: 'front', idx: 4 },
            { side: 'side', idx: 1 },
            { side: 'back', idx: 5 },
            { side: 'right', idx: 0 },
            { side: 'top', idx: 2 }
        ];
        maps.forEach(m => {
            const mat = cube.material[m.idx];
            if (mat && mat.map) {
                applyFit(mat.map, m.side, textureAspects[m.side] || TEXTURE_REQUIREMENTS[m.side].aspect);
                mat.needsUpdate = true;
            }
        });
    });
    // sync initial fit mode
    textureFitMode = textureFitModeSelect.value || 'contain';
}

// Function to reset camera position to default
document.getElementById('resetCamera').addEventListener('click', function () {
    const camDefaults = (defaultSettings && defaultSettings.cameraPosition) ? defaultSettings.cameraPosition : BASELINE_SETTINGS.cameraPosition;
    const fovDefault = (defaultSettings && defaultSettings.fov) ? defaultSettings.fov : BASELINE_SETTINGS.fov;
    camera.position.set(camDefaults.x, camDefaults.y, camDefaults.z);
    camera.fov = fovDefault;
    camera.lookAt(0, 0, 0); // Ensure the camera is looking at the book
    camera.updateProjectionMatrix();
    controls.update(); // Update controls to reflect new camera position
    document.getElementById('fovSlider').value = fovDefault; // Reset FOV slider
});

// Function to change the scene background color dynamically
document.getElementById('backgroundColor').addEventListener('input', function (event) {
    scene.background = new THREE.Color(event.target.value);
    if (this.nextElementSibling && this.nextElementSibling.classList.contains('hex')) {
        this.nextElementSibling.textContent = event.target.value;
    }
});

// Function to change the global tint across visible faces (front/back/left/right/top)
document.getElementById('leftSideColor').addEventListener('input', function (event) {
    const tint = new THREE.Color(event.target.value);
    [0, 1, 2, 4, 5].forEach(idx => {
        cube.material[idx].color.set(tint);
    });
});

function applyMaterialMode(useBasic) {
    const ambientLightCheckbox = document.getElementById('ambientLightCheckbox');
    const ambientLightControls = [
        document.getElementById('ambientLightColor'),
        document.getElementById('ambientLightIntensity')
    ];

    let newMaterials = materials.map(material => useBasic ? new THREE.MeshBasicMaterial({
        color: material.color,
        map: material.map
    }) : new THREE.MeshStandardMaterial({
        color: material.color,
        map: material.map,
        roughness: materialState.roughness,
        metalness: 0
    }));

    cube.material = newMaterials;
    materials = newMaterials;

    if (useBasic) {
        ambientLightCheckbox.checked = false;
        ambientLightCheckbox.disabled = true;
        ambientLightControls.forEach(control => control.disabled = true);
        scene.remove(ambientLight);
    } else {
        ambientLightCheckbox.disabled = false;
        ambientLightControls.forEach(control => control.disabled = false);
        if (ambientLightCheckbox.checked) {
            scene.add(ambientLight);
        }
    }
}

document.getElementById('materialCheckbox').addEventListener('change', function () {
    applyMaterialMode(this.checked);
});

document.getElementById('ambientLightCheckbox').addEventListener('change', function () {
    if (this.checked) {
        scene.add(ambientLight);
    } else {
        scene.remove(ambientLight);
    }
});

// Function to dynamically adjust camera FOV
document.getElementById('fovSlider').addEventListener('input', function () {
    camera.fov = this.value;
    camera.updateProjectionMatrix();
    const display = document.getElementById('fovSliderValue');
    if (display) display.textContent = Number(this.value).toFixed(0);
});

// Ambient Light Controls
document.getElementById('ambientLightColor').addEventListener('input', function () {
    ambientLight.color.set(this.value);
});

document.getElementById('ambientLightIntensity').addEventListener('input', function () {
    ambientLight.intensity = this.value;
    const display = document.getElementById('ambientLightIntensityValue');
    if (display) display.textContent = Number(this.value).toFixed(2);
});

// Hemisphere Light Controls
document.getElementById('hemisphereLightCheckbox').addEventListener('change', function () {
    if (this.checked) {
        scene.add(hemiLight);
    } else {
        scene.remove(hemiLight);
    }
});

document.getElementById('hemisphereLightIntensity').addEventListener('input', function () {
    hemiLight.intensity = this.value;
    const display = document.getElementById('hemisphereLightIntensityValue');
    if (display) display.textContent = Number(this.value).toFixed(2);
});

// Directional Light Controls
document.getElementById('directionalLightColor').addEventListener('input', function () {
    light.color.set(this.value);
});

document.getElementById('directionalLightIntensity').addEventListener('input', function () {
    light.intensity = this.value;
    const display = document.getElementById('directionalLightIntensityValue');
    if (display) display.textContent = Number(this.value).toFixed(2);
});

document.getElementById('directionalLightX').addEventListener('input', function () {
    light.position.x = this.value;
    const display = document.getElementById('directionalLightXValue');
    if (display) display.textContent = Number(this.value).toFixed(2);
});

document.getElementById('directionalLightY').addEventListener('input', function () {
    light.position.y = this.value;
    const display = document.getElementById('directionalLightYValue');
    if (display) display.textContent = Number(this.value).toFixed(2);
});

document.getElementById('directionalLightZ').addEventListener('input', function () {
    light.position.z = this.value;
    const display = document.getElementById('directionalLightZValue');
    if (display) display.textContent = Number(this.value).toFixed(2);
});

document.getElementById('directionalLightRadius').addEventListener('input', function () {
    light.shadow.radius = this.value;
    const display = document.getElementById('directionalLightRadiusValue');
    if (display) display.textContent = Number(this.value).toFixed(1);
});

document.getElementById('groundShadowOpacity').addEventListener('input', function () {
    ground.material.opacity = this.value;
    const display = document.getElementById('groundShadowOpacityValue');
    if (display) display.textContent = Number(this.value).toFixed(2);
});

const outlineToggle = document.getElementById('outlineCheckbox');
const outlineScaleInput = document.getElementById('outlineScale');
const outlineColorInput = document.getElementById('outlineColor');
if (outlineToggle) {
    outlineToggle.addEventListener('change', function () {
        if (edgeGroup) edgeGroup.visible = this.checked;
    });
}
if (outlineScaleInput) {
    outlineScaleInput.addEventListener('input', function () {
        const val = Number(this.value);
        const isVisible = edgeGroup ? edgeGroup.visible : outlineDefaults.enabled;
        buildEdges(val, edgeMaterial ? edgeMaterial.color.getStyle() : outlineDefaults.color, isVisible);
        const display = document.getElementById('outlineScaleValue');
        if (display) display.textContent = val.toFixed(3);
    });
}
if (outlineColorInput) {
    outlineColorInput.addEventListener('input', function () {
        const val = this.value;
        const thickness = outlineScaleInput ? Number(outlineScaleInput.value) : outlineDefaults.thickness;
        const isVisible = edgeGroup ? edgeGroup.visible : outlineDefaults.enabled;
        buildEdges(thickness, val, isVisible);
    });
}

document.getElementById('resetDirectionalLight').addEventListener('click', function () {
    // Reset directional light to default values
    const defaults = defaultSettings || BASELINE_SETTINGS;
    document.getElementById('directionalLightColor').value = defaults.directionalLightColor;
    light.color.set(defaults.directionalLightColor);

    document.getElementById('directionalLightIntensity').value = defaults.directionalLightIntensity;
    light.intensity = defaults.directionalLightIntensity;
    const dirIntDisplay = document.getElementById('directionalLightIntensityValue');
    if (dirIntDisplay) dirIntDisplay.textContent = Number(defaults.directionalLightIntensity).toFixed(2);

    document.getElementById('directionalLightX').value = defaults.directionalLightX;
    document.getElementById('directionalLightY').value = defaults.directionalLightY;
    document.getElementById('directionalLightZ').value = defaults.directionalLightZ;
    light.position.set(defaults.directionalLightX, defaults.directionalLightY, defaults.directionalLightZ);
    const dx = document.getElementById('directionalLightXValue');
    const dy = document.getElementById('directionalLightYValue');
    const dz = document.getElementById('directionalLightZValue');
    if (dx) dx.textContent = Number(defaults.directionalLightX).toFixed(2);
    if (dy) dy.textContent = Number(defaults.directionalLightY).toFixed(2);
    if (dz) dz.textContent = Number(defaults.directionalLightZ).toFixed(2);

    document.getElementById('directionalLightRadius').value = defaults.directionalLightRadius;
    light.shadow.radius = defaults.directionalLightRadius;
    const dr = document.getElementById('directionalLightRadiusValue');
    if (dr) dr.textContent = Number(defaults.directionalLightRadius).toFixed(1);

    // Reset ground shadow opacity
    document.getElementById('groundShadowOpacity').value = defaults.groundShadowOpacity;
    ground.material.opacity = defaults.groundShadowOpacity;
    const gso = document.getElementById('groundShadowOpacityValue');
    if (gso) gso.textContent = Number(defaults.groundShadowOpacity).toFixed(2);
});


document.querySelectorAll('.section input[type="color"]').forEach(input => {
    //we output the color value to the div.hex element right next to the input
    input.addEventListener('input', function () {
        if (this.nextElementSibling && this.nextElementSibling.classList.contains('hex')) {
            this.nextElementSibling.textContent = this.value;
        }
    });
});


// Function to capture a high-quality screenshot
// function captureScreenshot(width = 3840, height = 2160) {
function captureScreenshot(width = 2000, height = 2000) {
    // Use the existing renderer and camera
    const screenshotRenderer = renderer;
    const screenshotCamera = camera;

    // Save the original size and pixel ratio of the renderer
    const originalSize = new THREE.Vector2();
    screenshotRenderer.getSize(originalSize);
    const originalPixelRatio = screenshotRenderer.getPixelRatio();

    // Save the original aspect ratio of the camera
    const originalAspect = screenshotCamera.aspect;

    // Set the size of the renderer to match the desired screenshot dimensions
    screenshotRenderer.setSize(width, height);
    screenshotRenderer.setPixelRatio(1); // Use a pixel ratio of 1 for the screenshot

    // Update the camera aspect ratio and projection matrix
    screenshotCamera.aspect = width / height;
    screenshotCamera.updateProjectionMatrix();

    // Render the scene with the screenshot renderer
    screenshotRenderer.render(scene, screenshotCamera);

    // Convert the rendered output to a data URL
    const screenshotDataURL = screenshotRenderer.domElement.toDataURL('image/png');

    // Create a link element and trigger the download
    const downloadLink = document.createElement('a');
    downloadLink.href = screenshotDataURL;
    //example is ../vaults_playlists_DB/img/../img/vaults_golden_rnb_grooves.jpg
    if (frontTextureName !== '') {
        downloadLink.download = `${frontTextureName}.png`;
    } else {
        downloadLink.download = 'screenshot.png';
    }
    downloadLink.click();

    // Restore the original size, pixel ratio, and aspect ratio of the renderer and camera
    screenshotRenderer.setSize(originalSize.x, originalSize.y);
    screenshotRenderer.setPixelRatio(originalPixelRatio);
    screenshotCamera.aspect = originalAspect;
    screenshotCamera.updateProjectionMatrix();
}

const screenshotButton = document.getElementById('screenshotButton');
screenshotButton.addEventListener('click', () => captureScreenshot(2000, 2000));


// Save current settings to local storage (including camera)
function saveSettings() {
    const settings = {
        backgroundColor: document.getElementById('backgroundColor').value,
        useBasicMaterial: document.getElementById('materialCheckbox').checked,
        ambientLightEnabled: document.getElementById('ambientLightCheckbox').checked,
        ambientLightColor: document.getElementById('ambientLightColor').value,
        ambientLightIntensity: Number(document.getElementById('ambientLightIntensity').value),
        hemisphereLightEnabled: document.getElementById('hemisphereLightCheckbox').checked,
        hemisphereLightIntensity: Number(document.getElementById('hemisphereLightIntensity').value),
        directionalLightColor: document.getElementById('directionalLightColor').value,
        directionalLightIntensity: Number(document.getElementById('directionalLightIntensity').value),
        directionalLightX: Number(document.getElementById('directionalLightX').value),
        directionalLightY: Number(document.getElementById('directionalLightY').value),
        directionalLightZ: Number(document.getElementById('directionalLightZ').value),
        directionalLightRadius: Number(document.getElementById('directionalLightRadius').value),
        groundShadowOpacity: Number(document.getElementById('groundShadowOpacity').value),
        fov: Number(document.getElementById('fovSlider').value),
        outlineEnabled: edgeGroup ? edgeGroup.visible : outlineDefaults.enabled,
        outlineScale: outlineScaleInput ? Number(outlineScaleInput.value) : outlineDefaults.thickness,
        outlineColor: outlineColorInput ? outlineColorInput.value : outlineDefaults.color,
        materialRoughness: materialState.roughness,
        cameraPosition: {
            x: camera.position.x,
            y: camera.position.y,
            z: camera.position.z
        }
    };

    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    alert('Settings saved!');
}

function resetToDefaults() {
    localStorage.removeItem(SETTINGS_KEY);
    applySettings({
        ...defaultSettings
    }, {
        updateUI: true
    });
    if (defaultSettings.defaultFrontTexture) {
        applyTextureFromData(defaultSettings.defaultFrontTexture, 'front', 4, defaultSettings.defaultFrontTexture, TEXTURE_REQUIREMENTS.front.aspect);
        frontTextureName = defaultSettings.defaultFrontTexture.split('/').pop().split('.')[0];
    } else {
        frontTextureName = 'frontTex';
    }
    if (defaultSettings.defaultSideTexture) {
        applyTextureFromData(defaultSettings.defaultSideTexture, 'side', 1, defaultSettings.defaultSideTexture, TEXTURE_REQUIREMENTS.side.aspect);
    }
    if (defaultSettings.defaultBackTexture) {
        applyTextureFromData(defaultSettings.defaultBackTexture, 'back', 5, defaultSettings.defaultBackTexture, TEXTURE_REQUIREMENTS.back.aspect);
    }
    if (defaultSettings.defaultRightTexture) {
        applyTextureFromData(defaultSettings.defaultRightTexture, 'right', 0, defaultSettings.defaultRightTexture, TEXTURE_REQUIREMENTS.right.aspect);
    }
    if (defaultSettings.defaultTopTexture) {
        applyTextureFromData(defaultSettings.defaultTopTexture, 'top', 2, defaultSettings.defaultTopTexture, TEXTURE_REQUIREMENTS.top.aspect);
    }
    alert('Settings reset to defaults!');
}

function toNumber(value, fallback) {
    const num = Number(value);
    return Number.isFinite(num) ? num : fallback;
}

function toBool(value) {
    return value === true || value === 'true';
}

function updateMaterialSliders() {
    const roughnessDisplay = document.getElementById('materialRoughnessValue');
    if (roughnessDisplay) roughnessDisplay.textContent = materialState.roughness.toFixed(2);
}

function updateAllRangeDisplays() {
    const pairs = [
        ['ambientLightIntensity', 'ambientLightIntensityValue', 2],
        ['hemisphereLightIntensity', 'hemisphereLightIntensityValue', 2],
        ['directionalLightIntensity', 'directionalLightIntensityValue', 2],
        ['directionalLightX', 'directionalLightXValue', 2],
        ['directionalLightY', 'directionalLightYValue', 2],
        ['directionalLightZ', 'directionalLightZValue', 2],
        ['directionalLightRadius', 'directionalLightRadiusValue', 1],
        ['groundShadowOpacity', 'groundShadowOpacityValue', 2],
        ['fovSlider', 'fovSliderValue', 0],
        ['materialRoughness', 'materialRoughnessValue', 2],
        ['outlineScale', 'outlineScaleValue', 3]
    ];
    pairs.forEach(([inputId, valueId, precision]) => {
        const input = document.getElementById(inputId);
        const display = document.getElementById(valueId);
        if (input && display) {
            display.textContent = Number(input.value).toFixed(precision);
        }
    });
}

function setupMaterialControls() {
    const roughnessInput = document.getElementById('materialRoughness');
    if (roughnessInput) {
        roughnessInput.addEventListener('input', function () {
            materialState.roughness = Number(this.value);
            cube.material.forEach(mat => {
                if (mat instanceof THREE.MeshStandardMaterial) {
                    mat.roughness = materialState.roughness;
                }
            });
            updateMaterialSliders();
        });
    }
}

function applyLightingPreset(name) {
    const presets = {
        neutral: {
            background: '#ffffff',
            ambientIntensity: 0.5,
            ambientColor: '#ffffff',
            hemiIntensity: 0.4,
            hemiEnabled: true,
            dirColor: '#ffffff',
            dirIntensity: 1,
            radius: 14,
            groundOpacity: 0.1,
            tint: '#ffffff'
        },
        highkey: {
            background: '#f6f8ff',
            ambientIntensity: 0.7,
            ambientColor: '#ffffff',
            hemiIntensity: 0.6,
            hemiEnabled: true,
            dirColor: '#ffffff',
            dirIntensity: 0.8,
            radius: 16,
            groundOpacity: 0.08,
            tint: '#ffffff'
        },
        moody: {
            background: '#0b0e17',
            ambientIntensity: 0.18,
            ambientColor: '#9fb3ff',
            hemiIntensity: 0.25,
            hemiEnabled: true,
            dirColor: '#ffd9b0',
            dirIntensity: 1.15,
            radius: 18,
            groundOpacity: 0.16,
            tint: '#f5e9dc'
        },
        rim: {
            background: '#0b1020',
            ambientIntensity: 0.15,
            ambientColor: '#94a3b8',
            hemiIntensity: 0.35,
            hemiEnabled: true,
            dirColor: '#c7d2fe',
            dirIntensity: 1.0,
            radius: 18,
            groundOpacity: 0.08,
            tint: '#e3e9ff'
        },
        sunset: {
            background: '#1b1a2f',
            ambientIntensity: 0.28,
            ambientColor: '#ffb347',
            hemiIntensity: 0.3,
            hemiEnabled: true,
            dirColor: '#ff9a62',
            dirIntensity: 1.05,
            radius: 16,
            groundOpacity: 0.12,
            tint: '#ffe3c4'
        },
        cool: {
            background: '#0f172a',
            ambientIntensity: 0.24,
            ambientColor: '#c7d2ff',
            hemiIntensity: 0.32,
            hemiEnabled: true,
            dirColor: '#c0d7ff',
            dirIntensity: 0.95,
            radius: 17,
            groundOpacity: 0.14,
            tint: '#e3eeff'
        },
        citrus: {
            background: '#fff7d6',
            ambientIntensity: 0.65,
            ambientColor: '#fff7d6',
            hemiIntensity: 0.4,
            hemiEnabled: true,
            dirColor: '#ffd166',
            dirIntensity: 0.9,
            radius: 14,
            groundOpacity: 0.1,
            tint: '#ffeec2'
        },
        punch: {
            background: '#ffe3ec',
            ambientIntensity: 0.55,
            ambientColor: '#ffe3ec',
            hemiIntensity: 0.35,
            hemiEnabled: true,
            dirColor: '#ff5c8a',
            dirIntensity: 1.05,
            radius: 15,
            groundOpacity: 0.12,
            tint: '#ffe0ea'
        },
        mint: {
            background: '#e7fff5',
            ambientIntensity: 0.6,
            ambientColor: '#e7fff5',
            hemiIntensity: 0.42,
            hemiEnabled: true,
            dirColor: '#7de2d1',
            dirIntensity: 0.95,
            radius: 14,
            groundOpacity: 0.1,
            tint: '#dbfff0'
        }
    };
    const preset = presets[name];
    if (!preset) return;

    const setVal = (id, value) => {
        const el = document.getElementById(id);
        if (el) {
            el.value = value;
            if (el.type === 'color') {
                el.dispatchEvent(new Event('input'));
            } else if (el.type === 'range') {
                el.dispatchEvent(new Event('input'));
            }
        }
    };

    setVal('backgroundColor', preset.background);
    setVal('ambientLightColor', preset.ambientColor);
    setVal('ambientLightIntensity', preset.ambientIntensity);
    setVal('hemisphereLightIntensity', preset.hemiIntensity);
    const hemiCheckbox = document.getElementById('hemisphereLightCheckbox');
    if (hemiCheckbox) {
        hemiCheckbox.checked = preset.hemiEnabled;
        hemiCheckbox.dispatchEvent(new Event('change'));
    }
    setVal('directionalLightColor', preset.dirColor);
    setVal('directionalLightIntensity', preset.dirIntensity);
    setVal('directionalLightRadius', preset.radius);
    setVal('groundShadowOpacity', preset.groundOpacity);
    if (preset.tint) {
        setVal('leftSideColor', preset.tint);
    }
}

function setupSliderDoubleClicks(defaults) {
    const pairs = [
        ['ambientLightIntensity', defaults.ambientLightIntensity],
        ['hemisphereLightIntensity', defaults.hemisphereLightIntensity],
        ['directionalLightIntensity', defaults.directionalLightIntensity],
        ['directionalLightX', defaults.directionalLightX],
        ['directionalLightY', defaults.directionalLightY],
        ['directionalLightZ', defaults.directionalLightZ],
        ['directionalLightRadius', defaults.directionalLightRadius],
        ['groundShadowOpacity', defaults.groundShadowOpacity],
        ['fovSlider', defaults.fov],
        ['materialRoughness', defaults.materialRoughness],
        ['outlineScale', outlineDefaults.thickness]
    ];
    pairs.forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('dblclick', () => {
                el.value = val;
                el.dispatchEvent(new Event('input'));
            });
        }
    });
}

function setupLightingPresetControl() {
    const presetSelect = document.getElementById('lightingPreset');
    if (presetSelect) {
        presetSelect.addEventListener('change', function () {
            applyLightingPreset(this.value);
            updateAllRangeDisplays();
        });
    }
}

function setupCollapsibles() {
    document.querySelectorAll('.section').forEach(section => {
        const header = section.querySelector('h2');
        if (!header) return;
        let body = section.querySelector('.section-body');
        if (!body) {
            body = document.createElement('div');
            body.className = 'section-body';
            while (header.nextSibling) {
                body.appendChild(header.nextSibling);
            }
            section.appendChild(body);
        }
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'collapse-toggle';
        toggle.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
        header.appendChild(toggle);
        if (body) {
            body.style.maxHeight = `${body.scrollHeight}px`;
        }
        const toggleFn = () => {
            const collapsed = section.classList.toggle('collapsed');
            toggle.innerHTML = collapsed ? '<i class="fa-solid fa-chevron-down"></i>' : '<i class="fa-solid fa-chevron-up"></i>';
            if (body) {
                if (collapsed) {
                    body.style.maxHeight = '0px';
                } else {
                    body.style.maxHeight = `${body.scrollHeight}px`;
                }
            }
        };
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFn();
        });
        header.addEventListener('click', () => toggleFn());
    });
}

function setupDragAndDrop() {
    const targets = [
        { id: 'frontTexture', side: 'front', idx: 4 },
        { id: 'sideTexture', side: 'side', idx: 1 },
        { id: 'backTexture', side: 'back', idx: 5 },
        { id: 'rightTexture', side: 'right', idx: 0 },
        { id: 'topTexture', side: 'top', idx: 2 }
    ];
    targets.forEach(t => {
        const input = document.getElementById(t.id);
        if (!input) return;
        ['dragover', 'dragenter'].forEach(evt => {
            input.addEventListener(evt, e => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'copy';
            });
        });
        input.addEventListener('drop', e => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file) {
                validateAndApplyTexture(file, t.side, t.idx);
            }
        });
    });
}
function applySettings(settings, options = { updateUI: false }) {
    const merged = {
        ...BASELINE_SETTINGS,
        ...settings
    };
    const useBasic = toBool(merged.useBasicMaterial);
    const ambientEnabled = toBool(merged.ambientLightEnabled);
    const hemiEnabled = toBool(merged.hemisphereLightEnabled);
    activeSettings = merged;

    scene.background = new THREE.Color(merged.backgroundColor);

    camera.position.set(merged.cameraPosition.x, merged.cameraPosition.y, merged.cameraPosition.z);
    camera.fov = toNumber(merged.fov, BASELINE_SETTINGS.fov);
    camera.updateProjectionMatrix();
    controls.update();

    materialState.roughness = toNumber(merged.materialRoughness, BASELINE_SETTINGS.materialRoughness);
    cube.material.forEach(mat => {
        if (mat instanceof THREE.MeshStandardMaterial) {
            mat.roughness = materialState.roughness;
            mat.clearcoat = 0;
        }
    });

    const outlineScale = toNumber(merged.outlineScale, outlineDefaults.thickness);
    const outlineColor = merged.outlineColor || outlineDefaults.color;
    const visible = merged.outlineEnabled ?? outlineDefaults.enabled;
    buildEdges(outlineScale, outlineColor, visible);

    ambientLight.color.set(merged.ambientLightColor);
    ambientLight.intensity = toNumber(merged.ambientLightIntensity, BASELINE_SETTINGS.ambientLightIntensity);
    hemiLight.intensity = toNumber(merged.hemisphereLightIntensity, BASELINE_SETTINGS.hemisphereLightIntensity);
    light.position.set(toNumber(merged.directionalLightX, BASELINE_SETTINGS.directionalLightX), toNumber(merged.directionalLightY, BASELINE_SETTINGS.directionalLightY), toNumber(merged.directionalLightZ, BASELINE_SETTINGS.directionalLightZ));
    light.color.set(merged.directionalLightColor);
    light.intensity = toNumber(merged.directionalLightIntensity, BASELINE_SETTINGS.directionalLightIntensity);
    light.shadow.radius = toNumber(merged.directionalLightRadius, BASELINE_SETTINGS.directionalLightRadius);
    ground.material.opacity = toNumber(merged.groundShadowOpacity, BASELINE_SETTINGS.groundShadowOpacity);

    if (ambientEnabled) {
        if (!scene.children.includes(ambientLight)) {
            scene.add(ambientLight);
        }
    } else {
        scene.remove(ambientLight);
    }

    if (hemiEnabled) {
        if (!scene.children.includes(hemiLight)) {
            scene.add(hemiLight);
        }
    } else {
        scene.remove(hemiLight);
    }

    cube.material.forEach(mat => {
        if (mat instanceof THREE.MeshStandardMaterial) {
            mat.roughness = materialState.roughness;
            mat.clearcoat = 0;
        }
    });

    if (options.updateUI) {
        document.getElementById('backgroundColor').value = merged.backgroundColor;
        document.getElementById('backgroundColor').nextElementSibling.textContent = merged.backgroundColor;
        document.getElementById('materialCheckbox').checked = useBasic;
        document.getElementById('ambientLightCheckbox').checked = ambientEnabled;
        document.getElementById('ambientLightColor').value = merged.ambientLightColor;
        document.getElementById('ambientLightColor').nextElementSibling.textContent = merged.ambientLightColor;
        document.getElementById('ambientLightIntensity').value = merged.ambientLightIntensity;
        document.getElementById('hemisphereLightCheckbox').checked = hemiEnabled;
        document.getElementById('hemisphereLightIntensity').value = merged.hemisphereLightIntensity;
        document.getElementById('directionalLightColor').value = merged.directionalLightColor;
        document.getElementById('directionalLightColor').nextElementSibling.textContent = merged.directionalLightColor;
        document.getElementById('directionalLightIntensity').value = merged.directionalLightIntensity;
        document.getElementById('directionalLightX').value = merged.directionalLightX;
        document.getElementById('directionalLightY').value = merged.directionalLightY;
        document.getElementById('directionalLightZ').value = merged.directionalLightZ;
        document.getElementById('directionalLightRadius').value = merged.directionalLightRadius;
        document.getElementById('groundShadowOpacity').value = merged.groundShadowOpacity;
        document.getElementById('fovSlider').value = merged.fov;
        const roughInput = document.getElementById('materialRoughness');
        if (roughInput) roughInput.value = materialState.roughness;
        const outlineChk = document.getElementById('outlineCheckbox');
        const outlineScaleEl = document.getElementById('outlineScale');
        const outlineColorEl = document.getElementById('outlineColor');
        if (outlineChk) outlineChk.checked = merged.outlineEnabled ?? outlineDefaults.enabled;
        if (outlineScaleEl) outlineScaleEl.value = merged.outlineScale ?? outlineDefaults.thickness;
        if (outlineColorEl) outlineColorEl.value = merged.outlineColor || outlineDefaults.color;
        updateAllRangeDisplays();
    }

    applyMaterialMode(useBasic);
}

async function loadDefaultSettings() {
    try {
        const response = await fetch(DEFAULTS_URL);
        if (!response.ok) throw new Error('Settings file not found');
        const fileSettings = await response.json();
        return {
            ...BASELINE_SETTINGS,
            ...fileSettings
        };
    } catch (e) {
        console.warn('Falling back to built-in defaults:', e);
        return {
            ...BASELINE_SETTINGS
        };
    }
}

function getInitialSettings(defaults) {
    try {
        const stored = localStorage.getItem(SETTINGS_KEY);
        if (!stored) return {
            ...defaults
        };
        const parsed = JSON.parse(stored);
        return {
            ...defaults,
            ...parsed
        };
    } catch (e) {
        console.warn('Unable to parse stored settings, using defaults.', e);
        return {
            ...defaults
        };
    }
}

async function initializeSettings() {
    defaultSettings = await loadDefaultSettings();
    if (defaultSettings.defaultFrontTexture) {
        currentFrontTexturePath = defaultSettings.defaultFrontTexture;
        applyTextureFromData(currentFrontTexturePath, 'front', 4, currentFrontTexturePath, TEXTURE_REQUIREMENTS.front.aspect);
    }
    if (defaultSettings.defaultSideTexture) {
        currentSideTexturePath = defaultSettings.defaultSideTexture;
        applyTextureFromData(currentSideTexturePath, 'side', 1, currentSideTexturePath, TEXTURE_REQUIREMENTS.side.aspect);
    }
    if (defaultSettings.defaultBackTexture) {
        currentBackTexturePath = defaultSettings.defaultBackTexture;
        applyTextureFromData(currentBackTexturePath, 'back', 5, currentBackTexturePath, TEXTURE_REQUIREMENTS.back.aspect);
    }
    if (defaultSettings.defaultRightTexture) {
        currentRightTexturePath = defaultSettings.defaultRightTexture;
        applyTextureFromData(currentRightTexturePath, 'right', 0, currentRightTexturePath, TEXTURE_REQUIREMENTS.right.aspect);
    }
    if (defaultSettings.defaultTopTexture) {
        currentTopTexturePath = defaultSettings.defaultTopTexture;
        applyTextureFromData(currentTopTexturePath, 'top', 2, currentTopTexturePath, TEXTURE_REQUIREMENTS.top.aspect);
    }
    const initialSettings = getInitialSettings(defaultSettings);
    applySettings(initialSettings, {
        updateUI: true
    });
    setTextureMessage('front');
    setTextureMessage('side');
    setTextureMessage('back');
    setTextureMessage('right');
    setTextureMessage('top');
    setupSliderDoubleClicks(defaultSettings);
}

// Initialize settings on page load
window.addEventListener('load', () => {
    initializeSettings();
    setupCollapsibles();
    setupMaterialControls();
    setupLightingPresetControl();
    setupDragAndDrop();
    updateAllRangeDisplays();
});

document.getElementById('saveSettings').addEventListener('click', saveSettings);

//reset local storage on button press
const resetStorageButton = document.getElementById('resetStorage');
resetStorageButton.addEventListener('click', resetToDefaults);
function applyFit(texture, side, imgAspect) {
    const req = TEXTURE_REQUIREMENTS[side] || {};
    const faceAspect = req.aspect || 1;
    const aspect = imgAspect || faceAspect;
    texture.center.set(0.5, 0.5);
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.repeat.set(1, 1);
    texture.offset.set(0, 0);
    texture.needsUpdate = true;

    if (textureFitMode === 'stretch') {
        texture.repeat.set(1, 1);
        texture.offset.set(0, 0);
        return;
    }

    if (textureFitMode === 'contain') {
        if (aspect > faceAspect) {
            const repeatY = faceAspect / aspect;
            texture.repeat.set(1, repeatY);
            texture.offset.set(0, (1 - repeatY) / 2);
        } else {
            const repeatX = aspect / faceAspect;
            texture.repeat.set(repeatX, 1);
            texture.offset.set((1 - repeatX) / 2, 0);
        }
    } else if (textureFitMode === 'cover') {
        if (aspect > faceAspect) {
            const repeatX = faceAspect / aspect;
            texture.repeat.set(repeatX, 1);
            texture.offset.set((1 - repeatX) / 2, 0);
        } else {
            const repeatY = aspect / faceAspect;
            texture.repeat.set(1, repeatY);
            texture.offset.set(0, (1 - repeatY) / 2);
        }
    }
}
