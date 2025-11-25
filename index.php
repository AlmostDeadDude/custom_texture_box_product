<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://kit.fontawesome.com/d6065b6a9b.js" crossorigin="anonymous"></script>
    <title>Three.js Scene with Controls</title>
    <style>
        body {
            margin: 0;
            display: flex;
            height: 100vh;
            overflow: hidden;
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
        }

        #toolbar {
            width: 320px;
            background-color: #2c3e50;
            color: #ecf0f1;
            padding: 20px;
            box-shadow: 2px 0 10px rgba(0, 0, 0, 0.2);
            overflow-y: auto;
            flex-shrink: 0;
            position: relative;
        }

        #toolbar h2 {
            font-size: 18px;
            margin-top: 0;
            margin-bottom: 10px;
            padding-bottom: 5px;
            border-bottom: 1px solid #34495e;
        }

        .section {
            margin-bottom: 20px;
        }

        .section-lined {
            border-left: 3px solid #3d4d5e;
            padding-left: 12px;
            margin-left: -6px;
        }

        .section-lined.general {
            border-color: #1dd3b0;
        }

        .section-lined.ambient {
            border-color: #ff7f11;
        }

        .section-lined.directional {
            border-color: #ff3d71;
        }

        .section-lined.camera {
            border-color: #3b82f6;
        }

        .section-lined.textures {
            border-color: #22d3ee;
        }

        .section label {
            margin-bottom: 5px;
            font-size: 14px;
            color: #bdc3c7;
        }

        .section input[type="file"],
        .section input[type="color"],
        .section input[type="range"],
        .section input[type="checkbox"],
        .section button {
            width: 100%;
            margin-bottom: 10px;
            padding: 8px;
            border-radius: 4px;
            border: none;
            font-size: 14px;
        }

        .section input[type="color"] {
            height: 52px;
            width: 140px;
            cursor: pointer;
            padding: 0;
            border: none;
            background-color: transparent;
            margin-bottom: 0;
        }

        .section input[type="color"]::-webkit-color-swatch {
            border: none;
            width: 100%;
            height: 100%;
            border-radius: 10px;
        }

        .section .hex {
            display: inline-block;
            min-width: 72px;
            margin-left: 8px;
            font-family: "Courier New", monospace;
            color: #fff;
            text-shadow: 0px 0px 10px rgba(0, 0, 0, 1);
            user-select: none;
            vertical-align: middle;
        }

        .section input[type="range"] {
            -webkit-appearance: none;
            height: 8px;
            width: calc(100% - 20px);
            background: #34495e;
            outline: none;
            border-radius: 4px;
            cursor: pointer;
        }

        .section input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            background: #ecf0f1;
            cursor: pointer;
            border-radius: 50%;
            box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
        }

        .section input[type="checkbox"] {
            margin-right: 10px;
            transform: scale(2.0);
            display: inline-block;
            width: 20px;
        }

        .section button {
            background-color: #3498db;
            color: #ecf0f1;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        .section button:hover {
            background-color: #2980b9;
        }

        #scene {
            flex-grow: 1;
        }

        #screenshotButton {
            position: absolute;
            top: 20px;
            right: 20px;
            font-size: 24px;
            padding: 10px;
            border-radius: 50%;
            border: none;
            background-color: #b5e2ff;
            color: #ecf0f1;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        #screenshotButton:hover {
            background-color: #8cd5ff;
        }

        #saveSettings {
            background-color: #ffcd43;
            position: absolute;
            top: 90px;
            right: 20px;
            font-size: 24px;
            padding: 10px;
            border-radius: 50%;
            border: none;
            color: #ecf0f1;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        #saveSettings:hover {
            background-color: #ffbf00;
        }

        #resetStorage {
            background-color: #aec1ff;
            position: absolute;
            top: 160px;
            right: 20px;
            font-size: 24px;
            padding: 10px;
            border-radius: 50%;
            border: none;
            color: #ecf0f1;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        #resetStorage:hover {
            background-color: #aff1ff;
        }

        .note {
            font-size: 12px;
            color: #bdc3c7;
            line-height: 1.4;
            margin: 4px 0 10px;
        }

        .note.warning {
            color: #ffdd57;
            white-space: pre-line;
            margin-bottom: 14px;
        }

        /* File input tweaks */
        input[type="file"] {
            background: #34495e;
            border: 1px dashed #5b6b7b;
            color: #ecf0f1;
            cursor: pointer;
            padding: 10px;
            transition: background-color 0.2s ease, border-color 0.2s ease;
        }

        input[type="file"]:hover {
            background: #3d5168;
            border-color: #8ab4ff;
        }

        .help-tip {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 18px;
            height: 18px;
            margin-left: 6px;
            cursor: help;
            position: relative;
        }

        .help-tip.general {
            color: #1dd3b0;
        }

        .help-tip.ambient {
            color: #ff7f11;
        }

        .help-tip.directional {
            color: #ff3d71;
        }

        .help-tip.camera {
            color: #3b82f6;
        }

        .help-tip.textures {
            color: #22d3ee;
        }

        .help-tip .tooltip {
            visibility: hidden;
            opacity: 0;
            position: absolute;
            left: 22px;
            top: 50%;
            transform: translateY(-50%);
            background: #111827;
            color: #f9fafb;
            padding: 8px 10px;
            border-radius: 6px;
            font-size: 12px;
            line-height: 1.4;
            min-width: 180px;
            max-width: 220px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
            transition: opacity 0.15s ease;
            z-index: 5;
        }

        .help-tip:hover .tooltip {
            visibility: visible;
            opacity: 1;
        }

        footer {
            text-align: center;
            border-top: 1px solid #34495e;
            padding-top: 10px;
        }

        footer a {
            color: #ecf0f1;
            text-decoration: none;
        }

        footer a:hover {
            color: #3498db;
        }
    </style>
</head>

<body>
    <div id="toolbar">
        <div class="note" style="font-size: 18px; margin-bottom: 26px;"><strong>Mouse controls:</strong> Left drag = rotate, right drag = pan, wheel = zoom.<br><br><strong>Recommended sizes:</strong> Front 832x1248px (2:3). Side 300x1248px (~1:4.16). Larger files stay sharper.</div>
        <div class="section section-lined textures">
            <h2>Custom Textures</h2>
            <span class="help-tip textures"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Front cover image. Aim for at least 832x1248px with a 2:3 ratio to avoid blur/stretch.</span></span>
            <label for="frontTexture">Front Texture:</label>
            <input type="file" id="frontTexture" accept="image/*">
            <div id="frontTextureMessage" class="note"></div>
            <span class="help-tip textures"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Spine/side image. Aim for at least 300x1248px with a ~1:4.16 ratio.</span></span>
            <label for="sideTexture">Left Side Texture:</label>
            <input type="file" id="sideTexture" accept="image/*">
            <div id="sideTextureMessage" class="note"></div>
            <span class="help-tip textures"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Back cover image. Same size as front: 832x1248px (2:3).</span></span>
            <label for="backTexture">Back Texture:</label>
            <input type="file" id="backTexture" accept="image/*">
            <div id="backTextureMessage" class="note"></div>
            <span class="help-tip textures"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Right side image. Same as left side: 300x1248px (~1:4.16).</span></span>
            <label for="rightTexture">Right Side Texture:</label>
            <input type="file" id="rightTexture" accept="image/*">
            <div id="rightTextureMessage" class="note"></div>
            <span class="help-tip textures"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Top image. Aim for 300x832px (~0.36 ratio).</span></span>
            <label for="topTexture">Top Texture:</label>
            <input type="file" id="topTexture" accept="image/*">
            <div id="topTextureMessage" class="note"></div>
        </div><br>
        <div class="section section-lined general">
            <h2>General Settings</h2>
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Color behind the box and shadows. Pure white makes prints clean; darker colors show off rim light.</span></span>
            <label for="backgroundColor">Background Color:</label>
            <div>
                <input type="color" id="backgroundColor" value="#ffffff"><span class="hex">#ffffff</span>
            </div><br>
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Overlay tint applied to front, back, left, right, and top faces. Handy for quick color tweaks over textures.</span></span>
            <label for="leftSideColor">Global Tint:</label>
            <div>
                <input type="color" id="leftSideColor" value="#ffffff"><span class="hex">#ffffff</span>
            </div><br>
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Turns off lighting so textures show flat and bright. Good for texture checking; disables ambient light controls.</span></span>
            <label for="materialCheckbox">Use Basic Material (ignores light)</label>
            <input type="checkbox" id="materialCheckbox">
        </div><br>
        <div class="section section-lined ambient">
            <h2>Ambient Light Settings</h2>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Soft fill light that lifts all shadows evenly. Disable for higher contrast.</span></span>
            <label for="ambientLightCheckbox">Enable Ambient Light</label>
            <input type="checkbox" id="ambientLightCheckbox" checked><br><br>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Ambient light tint. Neutral white keeps colors true; colored light adds a wash.</span></span>
            <label for="ambientLightColor">Color:</label>
            <div>
                <input type="color" id="ambientLightColor" value="#ffffff"><span class="hex">#ffffff</span>
            </div><br>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Brightness of the ambient fill. Lower = more dramatic shadows; higher = flatter look.</span></span>
            <label for="ambientLightIntensity">Intensity:</label>
            <input type="range" id="ambientLightIntensity" min="0" max="2" step="0.1" value="0.5"><br><br>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Sky/ground light that adds gentle top/bottom color variation.</span></span>
            <label for="hemisphereLightCheckbox">Enable Hemisphere Light</label>
            <input type="checkbox" id="hemisphereLightCheckbox" checked><br><br>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Strength of the hemisphere light. Keep subtle to avoid washing the texture.</span></span>
            <label for="hemisphereLightIntensity">Intensity:</label>
            <input type="range" id="hemisphereLightIntensity" min="0" max="2" step="0.1" value="0.4">
        </div><br>
        <div class="section section-lined directional">
            <h2>Directional Light Settings</h2>
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Main light color. Slightly warm colors can make covers feel inviting; cool for techy vibes.</span></span>
            <label for="directionalLightColor">Color:</label>
            <div>
                <input type="color" id="directionalLightColor" value="#ffffff"><span class="hex">#ffffff</span>
            </div><br>
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Brightness of the key light. Higher values give crisper highlights and stronger shadows.</span></span>
            <label for="directionalLightIntensity">Intensity:</label>
            <input type="range" id="directionalLightIntensity" min="0" max="2" step="0.1" value="1">
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Move the key light left/right around the box.</span></span>
            <label for="directionalLightX">Position X:</label>
            <input type="range" id="directionalLightX" min="-10" max="10" step="0.1" value="1">
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Raise or lower the key light. Higher values give top-down lighting.</span></span>
            <label for="directionalLightY">Position Y:</label>
            <input type="range" id="directionalLightY" min="-10" max="10" step="0.1" value="1">
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Move the key light closer/farther in depth to shift shadow direction.</span></span>
            <label for="directionalLightZ">Position Z:</label>
            <input type="range" id="directionalLightZ" min="-10" max="10" step="0.1" value="1">
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Shadow softness. Larger radius = softer blur; small radius = hard edges.</span></span>
            <label for="directionalLightRadius">Radius:</label>
            <input type="range" id="directionalLightRadius" min="1" max="25" step="1" value="10">
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">How visible the contact shadow is beneath the box.</span></span>
            <label for="groundShadowOpacity">Ground Shadow Opacity:</label>
            <input type="range" id="groundShadowOpacity" min="0" max="1" step="0.01" value="0.1">
            <button id="resetDirectionalLight">Reset Directional Light</button>
        </div><br>
        <div class="section section-lined camera">
            <h2>Camera Settings</h2>
            <span class="help-tip camera"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Zoom style: lower values look more telephoto (flatter), higher values more wide-angle (dynamic).</span></span>
            <label for="fovSlider">Field of View:</label>
            <input type="range" id="fovSlider" min="20" max="90" value="29">
            <button id="resetCamera">Reset Camera</button>
        </div>
        <footer>
            <small>
                &copy; <span id="year">2025</span>, Ivan Shiller <a href="https://github.com/AlmostDeadDude/custom_texture_box_product" target="_blank" rel="noopener noreferrer">
                    <i class="fa-brands fa-github"></i>
                </a>
            </small>
        </footer>
    </div>
    <div id="scene"></div>
    <button id="saveSettings" title="Save current settings to your browser">💾</button>
    <button id="screenshotButton" title="Download a square render (2000x2000)">📸</button>
    <button id="resetStorage" title="Reset settings back to defaults">🔃</button>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="OrbitControls.js"></script>
    <script src="script.js"></script>
</body>

</html>