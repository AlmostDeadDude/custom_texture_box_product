<?php
//sometimes this page is opened with the GET parameter "front"
//if so - use it in our JS as front texture path
$frontTexture = isset($_GET['front']) ? $_GET['front'] : 'front.png';
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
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
            height: 50px;
            width: 100px;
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
            transform: translate(-67px, -15px);
            display: inline-block;
            color: #fff;
            text-shadow: 0px 0px 10px rgba(0, 0, 0, 1);
            user-select: none;
            z-index: -1;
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
    </style>
    <script>
        let frontTexturePath = '<?php echo $frontTexture; ?>';
    </script>
</head>

<body>
    <div id="toolbar">
        <div class="section">
            <h2>Custom Textures</h2>
            <label for="frontTexture">Front Texture:</label>
            <input type="file" id="frontTexture" accept="image/*">
            <label for="sideTexture">Side Texture:</label>
            <input type="file" id="sideTexture" accept="image/*">
        </div><br>
        <div class="section">
            <h2>General Settings</h2>
            <label for="backgroundColor">Background Color:</label>
            <input type="color" id="backgroundColor" value="#ffffff"><span class="hex">#ffffff</span><br><br>
            <label for="leftSideColor">Left Side Color:</label>
            <input type="color" id="leftSideColor" value="#ffffff"><span class="hex">#ffffff</span><br><br>
            <input type="checkbox" id="materialCheckbox">
            <label for="materialCheckbox">Use Basic Material (ignores light)</label>
        </div><br>
        <div class="section">
            <h2>Ambient Light Settings</h2>
            <input type="checkbox" id="ambientLightCheckbox" checked>
            <label for="ambientLightCheckbox">Enable Ambient Light</label><br><br>
            <label for="ambientLightColor">Color:</label>
            <input type="color" id="ambientLightColor" value="#ffffff"><span class="hex">#ffffff</span><br><br>
            <label for="ambientLightIntensity">Intensity:</label>
            <input type="range" id="ambientLightIntensity" min="0" max="2" step="0.1" value="0.5"><br><br>
            <input type="checkbox" id="hemisphereLightCheckbox" checked>
            <label for="hemisphereLightCheckbox">Enable Hemisphere Light</label><br><br>
            <label for="hemisphereLightIntensity">Intensity:</label>
            <input type="range" id="hemisphereLightIntensity" min="0" max="2" step="0.1" value="0.4">
        </div><br>
        <div class="section">
            <h2>Directional Light Settings</h2>
            <label for="directionalLightColor">Color:</label>
            <input type="color" id="directionalLightColor" value="#ffffff"><span class="hex">#ffffff</span><br><br>
            <label for="directionalLightIntensity">Intensity:</label>
            <input type="range" id="directionalLightIntensity" min="0" max="2" step="0.1" value="1">
            <label for="directionalLightX">Position X:</label>
            <input type="range" id="directionalLightX" min="-10" max="10" step="0.1" value="1">
            <label for="directionalLightY">Position Y:</label>
            <input type="range" id="directionalLightY" min="-10" max="10" step="0.1" value="1">
            <label for="directionalLightZ">Position Z:</label>
            <input type="range" id="directionalLightZ" min="-10" max="10" step="0.1" value="1">
            <label for="directionalLightRadius">Radius:</label>
            <input type="range" id="directionalLightRadius" min="1" max="25" step="1" value="10">
            <label for="groundShadowOpacity">Ground Shadow Opacity:</label>
            <input type="range" id="groundShadowOpacity" min="0" max="1" step="0.01" value="0.1">
            <button id="resetDirectionalLight">Reset Directional Light</button>
        </div><br>
        <div class="section">
            <h2>Camera Settings</h2>
            <label for="fovSlider">Field of View:</label>
            <input type="range" id="fovSlider" min="20" max="90" value="29">
            <button id="resetCamera">Reset Camera</button>
        </div>
    </div>
    <div id="scene"></div>
    <button id="saveSettings">💾</button>
    <button id="screenshotButton">📸</button>
    <button id="resetStorage">🔃</button>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="OrbitControls.js"></script>
    <script src="script.js"></script>
</body>

</html>
