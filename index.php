<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;600;700&display=swap" rel="stylesheet">
    <script src="https://kit.fontawesome.com/d6065b6a9b.js" crossorigin="anonymous"></script>
    <title>Texture Mockup Tool</title>
    <link rel="stylesheet" href="styles.css">
</head>

<body>
    <div id="toolbar">
        <div class="app-title"><i class="fa-solid fa-sliders"></i> <span>Texture Mockup Tool</span></div>
        <div class="section section-lined information">
            <h2>Information</h2>
            <div class="section-body">
                <div class="note" style="font-size: 16px; margin-bottom: 0; padding: 12px 14px; border-radius: 10px; background: #233346; border: 1px solid rgba(255,255,255,0.08);">
                    <div><strong>3D Area Mouse controls:</strong>
                        <ul>
                            <li>Left drag = rotate</li>
                            <li>Right drag = pan</li>
                            <li>Wheel = zoom</li>
                        </ul>
                    </div>
                    <div style="margin-top: 6px;"><strong>Recommended texture sizes:</strong>
                        <ul>
                            <li>Front/back - 832x1248px (2:3).</li>
                            <li>Sides - 300x1248px (~1:4.16).</li>
                            <li>Top - 300x832px (~1:2.77).</li>
                        </ul>
                        <span>Use larger pictures to keep things sharp.</span>
                    </div><br>
                    <small style="margin-top: 6px;font-style: italic;"><strong>Tip:</strong> You can also drag & drop images onto the texture inputs below.</small>
                </div>
            </div>
        </div><br>
        <div class="section section-lined textures">
            <h2>Custom Textures</h2>
            <span class="help-tip textures"><i class="fa-solid fa-circle-question"></i><span class="tooltip">How images are fit to faces: contain (no crop), cover (fills and crops), or stretch.</span></span>
            <label for="textureFitMode">Texture Fit:</label>
            <select id="textureFitMode">
                <option value="contain">Contain (fit inside)</option>
                <option value="cover">Cover (fill and crop)</option>
                <option value="stretch">Stretch</option>
            </select><br>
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
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Comic-style outline around the box edges.</span></span>
            <label for="outlineCheckbox">Outline:</label>
            <input type="checkbox" id="outlineCheckbox"><br><br>
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Outline thickness. Higher = thicker outline.</span></span>
            <label for="outlineScale">Outline Thickness:</label>
            <div class="range-row">
                <input type="range" id="outlineScale" min="0.0005" max="0.01" step="0.0005" value="0.002"><span class="value" id="outlineScaleValue"></span>
            </div><br>
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Outline color.</span></span>
            <label for="outlineColor">Outline Color:</label>
            <div>
                <input type="color" id="outlineColor" value="#000000"><span class="hex">#000000</span>
            </div><br>
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Surface roughness (0 = glossy, 1 = matte). Applies to all visible faces.</span></span>
            <label for="materialRoughness">Surface Roughness:</label>
            <div class="range-row">
                <input type="range" id="materialRoughness" min="0" max="1" step="0.01" value="0"><span class="value" id="materialRoughnessValue"></span>
            </div><br>
            <span class="help-tip general"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Turns off lighting so textures show flat and bright. Good for texture checking; disables ambient light controls.</span></span>
            <label for="materialCheckbox">Use Basic Material (ignores light)</label>
            <input type="checkbox" id="materialCheckbox">
        </div><br>
        <div class="section section-lined ambient">
            <h2>Ambient Light Settings</h2>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Quick lighting looks (background, fill, rim). Does not change light direction.</span></span>
            <label for="lightingPreset">Lighting Preset:</label>
            <select id="lightingPreset">
                <option value="neutral">Neutral</option>
                <option value="highkey">High Key</option>
                <option value="moody">Moody</option>
                <option value="rim">Rim Light</option>
                <option value="sunset">Sunset</option>
                <option value="cool">Cool</option>
                <option value="citrus">Citrus</option>
                <option value="punch">Punch</option>
                <option value="mint">Mint</option>
            </select><br>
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
            <div class="range-row">
                <input type="range" id="ambientLightIntensity" min="0" max="2" step="0.1" value="0.5"><span class="value" id="ambientLightIntensityValue"></span>
            </div><br>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Sky/ground light that adds gentle top/bottom color variation.</span></span>
            <label for="hemisphereLightCheckbox">Enable Hemisphere Light</label>
            <input type="checkbox" id="hemisphereLightCheckbox" checked><br><br>
            <span class="help-tip ambient"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Strength of the hemisphere light. Keep subtle to avoid washing the texture.</span></span>
            <label for="hemisphereLightIntensity">Intensity:</label>
            <div class="range-row">
                <input type="range" id="hemisphereLightIntensity" min="0" max="2" step="0.1" value="0.4"><span class="value" id="hemisphereLightIntensityValue"></span>
            </div>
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
            <div class="range-row">
                <input type="range" id="directionalLightIntensity" min="0" max="2" step="0.1" value="1"><span class="value" id="directionalLightIntensityValue"></span>
            </div>
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Move the key light left/right around the box.</span></span>
            <label for="directionalLightX">Position X:</label>
            <div class="range-row">
                <input type="range" id="directionalLightX" min="-10" max="10" step="0.1" value="1"><span class="value" id="directionalLightXValue"></span>
            </div>
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Raise or lower the key light. Higher values give top-down lighting.</span></span>
            <label for="directionalLightY">Position Y:</label>
            <div class="range-row">
                <input type="range" id="directionalLightY" min="-10" max="10" step="0.1" value="1"><span class="value" id="directionalLightYValue"></span>
            </div>
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Move the key light closer/farther in depth to shift shadow direction.</span></span>
            <label for="directionalLightZ">Position Z:</label>
            <div class="range-row">
                <input type="range" id="directionalLightZ" min="-10" max="10" step="0.1" value="1"><span class="value" id="directionalLightZValue"></span>
            </div>
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Shadow softness. Larger radius = softer blur; small radius = hard edges.</span></span>
            <label for="directionalLightRadius">Radius:</label>
            <div class="range-row">
                <input type="range" id="directionalLightRadius" min="1" max="25" step="1" value="10"><span class="value" id="directionalLightRadiusValue"></span>
            </div>
            <span class="help-tip directional"><i class="fa-solid fa-circle-question"></i><span class="tooltip">How visible the contact shadow is beneath the box.</span></span>
            <label for="groundShadowOpacity">Ground Shadow Opacity:</label>
            <div class="range-row">
                <input type="range" id="groundShadowOpacity" min="0" max="1" step="0.01" value="0.1"><span class="value" id="groundShadowOpacityValue"></span>
            </div>
            <button id="resetDirectionalLight">Reset Directional Light</button>
        </div><br>
        <div class="section section-lined camera">
            <h2>Camera Settings</h2>
            <span class="help-tip camera"><i class="fa-solid fa-circle-question"></i><span class="tooltip">Zoom style: lower values look more telephoto (flatter), higher values more wide-angle (dynamic).</span></span>
            <label for="fovSlider">Field of View:</label>
            <div class="range-row">
                <input type="range" id="fovSlider" min="20" max="90" value="29"><span class="value" id="fovSliderValue"></span>
            </div>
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

</html>or="fovSlider">Field of View:</label>
<div class="range-row">
    <input type="range" id="fovSlider" min="20" max="90" value="29"><span class="value" id="fovSliderValue"></span>
</div>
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
