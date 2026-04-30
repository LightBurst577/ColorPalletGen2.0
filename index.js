const colorPickerBtn = document.getElementById("colorPickerBtn");
const colorPickerModal = document.getElementById("colorPickerModal");
const hueBar = document.getElementById("hueBar");
const hueIndicator = document.getElementById("hueIndicator");
const modalHexInput = document.getElementById("modalHexInput");
const modalRedInput = document.getElementById("modalRedInput");
const modalGreenInput = document.getElementById("modalGreenInput");
const modalBlueInput = document.getElementById("modalBlueInput");
const pickerEyeDropper = document.getElementById("pickerEyeDropper");
const brightnessSlider = document.getElementById("brightnessSlider");
const resetBrightnessBtn = document.getElementById("resetBrightnessBtn");
const count = 6;
const mainContainer = document.querySelector(".main-container");

let currentColor = "ff0000";
let currentHue = 0;
let currentLightness = 50;

updateColorPreview("ff0000");
render("ff0000");

// brightness indicator position
const brightnessIndicator = document.getElementById("brightnessIndicator");
brightnessIndicator.style.left = "50%";

colorPickerBtn.addEventListener("click", () => {
  colorPickerModal.style.display = "flex";
});

colorPickerModal.addEventListener("click", (e) => {
  if (e.target === colorPickerModal) {
    closePickerModal();
  }
});

// Close and save color
function closePickerModal() {
  colorPickerModal.style.display = "none";
  mainContainer.style.display = "block";
}

// Hue bar click and drag
let isDraggingHue = false;

function updateHueFromPosition(e) {
  const rect = hueBar.getBoundingClientRect();
  const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
  currentHue = (x / rect.width) * 360;
  hueIndicator.style.left = x + "px";

  const hex = hslToHex(currentHue, 100, currentLightness);
  currentColor = hex;
  updateColorPreview(hex);
}

hueBar.addEventListener("mousedown", (e) => {
  isDraggingHue = true;
  updateHueFromPosition(e);
});

document.addEventListener("mousemove", (e) => {
  if (isDraggingHue) {
    updateHueFromPosition(e);
  }
});

document.addEventListener("mouseup", () => {
  isDraggingHue = false;
});

hueBar.addEventListener("click", (e) => {
  updateHueFromPosition(e);
});

brightnessSlider.addEventListener("input", (e) => {
  currentLightness = parseInt(e.target.value);
  const hex = hslToHex(currentHue, 100, currentLightness);
  currentColor = hex;
  updateColorPreview(hex);

  const brightnessIndicator = document.getElementById("brightnessIndicator");
  const percentage = (currentLightness / 100) * 100;
  brightnessIndicator.style.left = percentage + "%";
});

// Reset brightness slider
resetBrightnessBtn.addEventListener("click", () => {
  brightnessSlider.value = 50;
  currentLightness = 50;
  const hex = hslToHex(currentHue, 100, currentLightness);
  currentColor = hex;
  updateColorPreview(hex);

  // Update brightness
  const brightnessIndicator = document.getElementById("brightnessIndicator");
  brightnessIndicator.style.left = "50%";
});

// Add dark gray background CSS
const grayStyle = document.createElement("style");
grayStyle.textContent = `
  body.picking-mode {
    background-color: #4a4a4a !important;
  }
`;
document.head.appendChild(grayStyle);

// Eyedropper
pickerEyeDropper.addEventListener("click", async () => {
  if (!window.EyeDropper) {
    alert("Eyedropper not supported");
    return;
  }

  try {
    // hide modal and main when using eyedropper
    colorPickerModal.style.display = "none";
    mainContainer.style.display = "none";

    // dark gray background
    document.body.classList.add("picking-mode");

    const eyeDropper = new EyeDropper();
    const result = await eyeDropper.open();
    const hex = result.sRGBHex.replace("#", "");
    currentColor = hex;

    updateColorPreview(hex);

    document.body.classList.remove("picking-mode");
    colorPickerModal.style.display = "none";
    mainContainer.style.display = "block";
  } catch (e) {
    document.body.classList.remove("picking-mode");
    colorPickerModal.style.display = "flex";
    mainContainer.style.display = "block";
    console.log("Eyedropper cancelled:", e);
  }
});

// Hex modal
modalHexInput.addEventListener("change", (e) => {
  let hex = e.target.value.replace("#", "");
  if (hex.length === 6 && /^[0-9A-Fa-f]{6}$/.test(hex)) {
    currentColor = hex;
    updateColorPreview(hex);

    // Update brightness slider to match the lightness of the entered color
    const [r, g, b] = hexToRgb(hex);
    const [h, s, l] = rgbToHsl(r, g, b);
    currentHue = h;
    currentLightness = Math.round(l);
    brightnessSlider.value = currentLightness;

    // Update brightness indicator position
    const brightnessIndicator = document.getElementById("brightnessIndicator");
    const percentage = (currentLightness / 100) * 100;
    brightnessIndicator.style.left = percentage + "%";
  }
});

modalRedInput.addEventListener("change", updateFromRGB);
modalGreenInput.addEventListener("change", updateFromRGB);
modalBlueInput.addEventListener("change", updateFromRGB);

function updateFromRGB() {
  const r = parseInt(modalRedInput.value) || 0;
  const g = parseInt(modalGreenInput.value) || 0;
  const b = parseInt(modalBlueInput.value) || 0;
  const hex = rgbToHex(r, g, b);
  currentColor = hex;
  updateColorPreview(hex);
  modalHexInput.value = "#" + hex.toUpperCase();

  // For update brightness slider and hue to match the entered RGB values
  const [h, s, l] = rgbToHsl(r, g, b);
  currentHue = h;
  currentLightness = l;
  brightnessSlider.value = currentLightness;

  // Da update brightness indicator position
  const brightnessIndicator = document.getElementById("brightnessIndicator");
  const percentage = (currentLightness / 100) * 100;
  brightnessIndicator.style.left = percentage + "%";
}

function updateRGBInputs(hex) {
  const [r, g, b] = hexToRgb(hex);
  modalRedInput.value = r;
  modalGreenInput.value = g;
  modalBlueInput.value = b;
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return [r, g, b];
}

function rgbToHex(r, g, b) {
  return [r, g, b]
    .map((x) => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    })
    .join("");
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h,
    s,
    l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function updateColorPreview(hex) {
  currentColor = hex;
  colorPickerBtn.style.backgroundColor = "#" + hex;
  modalHexInput.value = "#" + hex.toUpperCase();
  updateRGBInputs(hex);
}

function hslToHex(h, s, l) {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return f(0) + f(8) + f(4);
}

document.addEventListener("click", function (e) {
  if (e.target.dataset.btn) {
    render(currentColor);
  }

  if (e.target.dataset.hex) {
    copyColor(e.target.dataset.hex);
  }
});

function render(colorInput) {
  const mode = document.getElementById("modes").value;
  let fetchUrl = `
    https://www.thecolorapi.com/scheme?hex=${colorInput}&mode=${mode}&count=${count}
    `;
  const options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

  fetch(fetchUrl, options)
    .then((response) => response.json())
    .then((data) => {
      const colorArray = data.colors; // takes data of colors
      let colorAreaHTML = "";
      colorArray.forEach((colorsCode) => {
        colorAreaHTML += `
        <div class="color-column">
            <label 
                for="${colorsCode.hex.value}" 
                style="background-color: ${colorsCode.hex.value};" 
                class="rectangle"
                data-hex="${colorsCode.hex.value}">
            </label>
            <span 
                id="${colorsCode.hex.value}" 
                class="hex-value" 
                data-hex="${colorsCode.hex.value}">
                ${colorsCode.hex.value}
            </span>
        </div>`;
      });
      document.getElementById("colors").innerHTML = colorAreaHTML;
    })
    .catch((error) => console.error("Error:", error));
}

function copyColor(hexValue) {
  // a bypass hack since the API does not let me have permission to copy the hex code in my SCIM environment😭

  // Create a temporary textarea element a new note pad trick
  const textArea = document.createElement("textarea");
  textArea.value = hexValue; //put it inside
  document.body.appendChild(textArea);
  textArea.select();

  try {
    document.execCommand("copy"); //a steal a that I found in google
    document.getElementById("modal-content").innerHTML =
      `<p>You have copied: ${hexValue}</p>`;
    notificationCopyModal.style.display = "block"; //show up UI

    setTimeout(function () {
      // Close UI pop up once done
      notificationCopyModal.style.display = "none";
    }, 3000);
  } catch (err) {
    console.error("Unable to copy :(", err);
  }

  const activeColumn = document.querySelector(
    `.color-column:has([data-hex="${hexValue}"])`,
  );

  if (activeColumn) {
    activeColumn.classList.add("active-flash");
    setTimeout(() => {
      activeColumn.classList.remove("active-flash");
    }, 150); // Short flash duration
  }

  // Clean up the evidence :)
  document.body.removeChild(textArea);
}
