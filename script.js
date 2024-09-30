// Initialize scene, camera, and renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(29, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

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
        color: 0x333333
    }), // Right side (white)
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        // alphaTest: 0.5,
        // transparent: false
    }), // Left side (white)
    new THREE.MeshStandardMaterial({
        color: 0x333333
    }), // Top side (white)
    new THREE.MeshStandardMaterial({
        color: 0x333333
    }), // Bottom side (white)
    new THREE.MeshStandardMaterial({
        color: 0xffffff
    }), // Front side (white)
    new THREE.MeshStandardMaterial({
        color: 0x333333
    }) // Back side (white)
];

// Load the default textures for the front and side
const frontTexture = new THREE.TextureLoader().load(frontTexturePath);
const sideTexture = new THREE.TextureLoader().load('side.png');
// sideTexture.magFilter = THREE.NearestFilter;
sideTexture.anisotropy = renderer.getMaxAnisotropy();

// Apply the textures to the corresponding materials
materials[4].map = frontTexture; // Apply front.png to the front side
materials[1].map = sideTexture; // Apply side.png to the left side

// Ensure the materials update
materials[4].needsUpdate = true;
materials[1].needsUpdate = true;

let cube = new THREE.Mesh(bookGeometry, materials);
cube.castShadow = true; // Position the book so it sits directly on the plane
cube.position.y = bookGeometry.parameters.height / 2; // Set Y position to half the book's height

scene.add(cube);

// Set initial camera position
// const initialCameraPosition = {
//     x: -1.308365296574191,
//     y: 0.7415384721321306,
//     z: 2.6652141062688894
// };
const initialCameraPosition = {
    x: -1.3636062460011695,
    y: 0.6915297715892699,
    z: 2.814147832283145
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
// renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.type = THREE.VSMShadowMap;

// Configure the directional light for better shadows
light.castShadow = true;
light.shadow.mapSize.width = 512;
light.shadow.mapSize.height = 512;
light.shadow.camera.near = 0.5;
light.shadow.camera.far = 500;
light.shadow.camera.left = -10
light.shadow.camera.right = 10
light.shadow.camera.top = 10
light.shadow.camera.bottom = -10
light.shadow.radius = 10
light.shadow.blurSamples = 25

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

// Function to apply texture to a specified side of the book
function applyTexture(file, side) {
    const reader = new FileReader();
    reader.onload = function (event) {
        const texture = new THREE.TextureLoader().load(event.target.result);
        cube.material[side].map = texture;
        cube.material[side].needsUpdate = true;
    };
    reader.readAsDataURL(file);
}

// Handle texture uploads
document.getElementById('frontTexture').addEventListener('change', function (event) {
    const file = event.target.files[0];
    applyTexture(file, 4); // 4 corresponds to the front face (magenta)
});

document.getElementById('sideTexture').addEventListener('change', function (event) {
    const file = event.target.files[0];
    applyTexture(file, 1); // 1 corresponds to the left face (green)
});

// Function to reset camera position to default
document.getElementById('resetCamera').addEventListener('click', function () {
    camera.position.set(initialCameraPosition.x, initialCameraPosition.y, initialCameraPosition.z);
    camera.fov = 29;
    camera.lookAt(0, 0, 0); // Ensure the camera is looking at the book
    camera.updateProjectionMatrix();
    controls.update(); // Update controls to reflect new camera position
    document.getElementById('fovSlider').value = 29; // Reset FOV slider
});

// Function to change the scene background color dynamically
document.getElementById('backgroundColor').addEventListener('input', function (event) {
    scene.background = new THREE.Color(event.target.value);
});

// Function to change the left side color dynamically
document.getElementById('leftSideColor').addEventListener('input', function (event) {
    cube.material[1].color.set(event.target.value);
});

// Function to toggle ambient light on/off
document.getElementById('ambientLightCheckbox').addEventListener('change', function () {
    if (this.checked) {
        scene.add(ambientLight);
    } else {
        scene.remove(ambientLight);
    }
});

// Function to switch between MeshBasicMaterial and MeshStandardMaterial
document.getElementById('materialCheckbox').addEventListener('change', function () {
    let newMaterials;

    if (this.checked) {
        // Switch to MeshBasicMaterial
        newMaterials = materials.map(material => new THREE.MeshBasicMaterial({
            color: material.color,
            map: material.map // Preserve the texture
        }));

        // Disable and uncheck the ambient light checkbox
        const ambientLightCheckbox = document.getElementById('ambientLightCheckbox');
        ambientLightCheckbox.checked = false;
        ambientLightCheckbox.disabled = true;

        // Remove ambient light from the scene
        scene.remove(ambientLight);
    } else {
        // Switch to MeshStandardMaterial
        newMaterials = materials.map(material => new THREE.MeshStandardMaterial({
            color: material.color,
            map: material.map // Preserve the texture
        }));

        // Enable the ambient light checkbox
        const ambientLightCheckbox = document.getElementById('ambientLightCheckbox');
        ambientLightCheckbox.disabled = false;

        // Re-add ambient light to the scene if the checkbox was checked before
        if (ambientLightCheckbox.checked) {
            scene.add(ambientLight);
        }
    }

    // Apply the new materials while keeping the textures
    cube.material = newMaterials;
});


// Function to dynamically adjust camera FOV
document.getElementById('fovSlider').addEventListener('input', function () {
    camera.fov = this.value;
    camera.updateProjectionMatrix();
});

// Ambient Light Controls
document.getElementById('ambientLightColor').addEventListener('input', function () {
    ambientLight.color.set(this.value);
});

document.getElementById('ambientLightIntensity').addEventListener('input', function () {
    ambientLight.intensity = this.value;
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
});

// Directional Light Controls
document.getElementById('directionalLightColor').addEventListener('input', function () {
    light.color.set(this.value);
});

document.getElementById('directionalLightIntensity').addEventListener('input', function () {
    light.intensity = this.value;
});

document.getElementById('directionalLightX').addEventListener('input', function () {
    light.position.x = this.value;
});

document.getElementById('directionalLightY').addEventListener('input', function () {
    light.position.y = this.value;
});

document.getElementById('directionalLightZ').addEventListener('input', function () {
    light.position.z = this.value;
});

document.getElementById('directionalLightRadius').addEventListener('input', function () {
    light.shadow.radius = this.value;
});

document.getElementById('groundShadowOpacity').addEventListener('input', function () {
    ground.material.opacity = this.value;
});

document.getElementById('resetDirectionalLight').addEventListener('click', function () {
    // Reset directional light to default values
    document.getElementById('directionalLightColor').value = '#ffffff';
    light.color.set('#ffffff');

    document.getElementById('directionalLightIntensity').value = 1;
    light.intensity = 1;

    document.getElementById('directionalLightX').value = 1;
    document.getElementById('directionalLightY').value = 1;
    document.getElementById('directionalLightZ').value = 1;
    light.position.set(0.8, 2.1, 1.1);

    document.getElementById('directionalLightRadius').value = 10;
    light.shadow.radius = 10;

    // Reset ground shadow opacity
    document.getElementById('groundShadowOpacity').value = 0.1;
    ground.material.opacity = 0.1;
});


// Disable ambient light controls if MeshBasicMaterial is selected
document.getElementById('materialCheckbox').addEventListener('change', function () {
    const ambientLightCheckbox = document.getElementById('ambientLightCheckbox');
    const ambientLightControls = [
        document.getElementById('ambientLightColor'),
        document.getElementById('ambientLightIntensity')
    ];

    if (this.checked) {
        // Switch to MeshBasicMaterial
        newMaterials = materials.map(material => new THREE.MeshBasicMaterial({
            color: material.color,
            map: material.map // Preserve the texture
        }));

        // uncheck ambient light controls
        ambientLightCheckbox.checked = false;
        ambientLightCheckbox.disabled = true;
        ambientLightControls.forEach(control => control.disabled = true);

        // Remove ambient light from the scene
        scene.remove(ambientLight);
    } else {
        // Switch to MeshStandardMaterial
        newMaterials = materials.map(material => new THREE.MeshStandardMaterial({
            color: material.color,
            map: material.map // Preserve the texture
        }));

        // Enable ambient light controls
        ambientLightCheckbox.disabled = false;
        ambientLightControls.forEach(control => control.disabled = false);

        // Re-add ambient light to the scene if enabled
        if (ambientLightCheckbox.checked) {
            scene.add(ambientLight);
        }
    }

    // Apply the new materials while keeping the textures
    cube.material = newMaterials;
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
    if (frontTexturePath !== '') {
        let frontTextureFile = frontTexturePath.split('/').pop().split('.')[0].split('_').slice(1).join('_');
        downloadLink.download = `${frontTextureFile}.png`;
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


// Function to save current settings to local storage
function saveSettings() {
    const settings = {
        frontTexture: document.getElementById('frontTexture').value,
        sideTexture: document.getElementById('sideTexture').value,
        backgroundColor: document.getElementById('backgroundColor').value,
        useBasicMaterial: document.getElementById('materialCheckbox').checked,
        ambientLightEnabled: document.getElementById('ambientLightCheckbox').checked,
        ambientLightColor: document.getElementById('ambientLightColor').value,
        ambientLightIntensity: document.getElementById('ambientLightIntensity').value,
        hemisphereLightEnabled: document.getElementById('hemisphereLightCheckbox').checked,
        hemisphereLightIntensity: document.getElementById('hemisphereLightIntensity').value,
        directionalLightColor: document.getElementById('directionalLightColor').value,
        directionalLightIntensity: document.getElementById('directionalLightIntensity').value,
        directionalLightX: document.getElementById('directionalLightX').value,
        directionalLightY: document.getElementById('directionalLightY').value,
        directionalLightZ: document.getElementById('directionalLightZ').value,
        directionalLightRadius: document.getElementById('directionalLightRadius').value,
        groundShadowOpacity: document.getElementById('groundShadowOpacity').value,
        fov: document.getElementById('fovSlider').value
    };

    localStorage.setItem('playlist_bundle_mockup_Settings', JSON.stringify(settings));
    alert('Settings saved!');
}

// Function to load settings from local storage
function loadSettings() {
    const savedSettings = JSON.parse(localStorage.getItem('playlist_bundle_mockup_Settings'));

    if (savedSettings) {
        document.getElementById('backgroundColor').value = savedSettings.backgroundColor;
        document.getElementById('materialCheckbox').checked = savedSettings.useBasicMaterial;
        document.getElementById('ambientLightCheckbox').checked = savedSettings.ambientLightEnabled;
        document.getElementById('ambientLightColor').value = savedSettings.ambientLightColor;
        document.getElementById('ambientLightIntensity').value = savedSettings.ambientLightIntensity;
        document.getElementById('hemisphereLightCheckbox').checked = savedSettings.hemisphereLightEnabled;
        document.getElementById('hemisphereLightIntensity').value = savedSettings.hemisphereLightIntensity;
        document.getElementById('directionalLightColor').value = savedSettings.directionalLightColor;
        document.getElementById('directionalLightIntensity').value = savedSettings.directionalLightIntensity;
        document.getElementById('directionalLightX').value = savedSettings.directionalLightX;
        document.getElementById('directionalLightY').value = savedSettings.directionalLightY;
        document.getElementById('directionalLightZ').value = savedSettings.directionalLightZ;
        document.getElementById('directionalLightRadius').value = savedSettings.directionalLightRadius;
        document.getElementById('groundShadowOpacity').value = savedSettings.groundShadowOpacity;
        document.getElementById('fovSlider').value = savedSettings.fov;

        // Update the scene and other elements with these settings
        updateSceneWithSettings(savedSettings);
    }
}

// Function to update the scene with loaded settings
function updateSceneWithSettings(settings) {
    // Assuming you have functions to update these elements
    scene.background = new THREE.Color(settings.backgroundColor);
    document.getElementById('backgroundColor').nextElementSibling.textContent = settings.backgroundColor;
    camera.fov = settings.fov;
    camera.updateProjectionMatrix();

    // Update lights, materials, etc., based on loaded settings
    ambientLight.color.set(settings.ambientLightColor);
    document.getElementById('ambientLightColor').nextElementSibling.textContent = settings.ambientLightColor;
    ambientLight.intensity = settings.ambientLightIntensity;
    hemiLight.intensity = settings.hemisphereLightIntensity;
    light.position.set(settings.directionalLightX, settings.directionalLightY, settings.directionalLightZ);
    light.color.set(settings.directionalLightColor);
    document.getElementById('directionalLightColor').nextElementSibling.textContent = settings.directionalLightColor
    light.intensity = settings.directionalLightIntensity;
    light.shadow.radius = settings.directionalLightRadius;
    ground.material.opacity = settings.groundShadowOpacity;

    //handle checkboxes
    document.getElementById('ambientLightCheckbox').checked = settings.ambientLightEnabled;
    document.getElementById('hemisphereLightCheckbox').checked = settings.hemisphereLightEnabled;
    document.getElementById('materialCheckbox').checked = settings.useBasicMaterial;
}

// Call loadSettings on page load
window.onload = loadSettings;

document.getElementById('saveSettings').addEventListener('click', saveSettings);

//reset local storage on button press
resetStorageButton = document.getElementById('resetStorage');
resetStorageButton.addEventListener('click', function () {
    localStorage.removeItem('playlist_bundle_mockup_Settings');
    alert('Local storage cleared!');
});