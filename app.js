(() => {
  "use strict";

  const PRESETS = window.PP_PRESETS || [];
  const MAX_CANVAS_DISPLAY_W = 460;
  const MAX_CANVAS_DISPLAY_H = 440;

  const MODAL_CONTENT = {
    guide: {
      title: "Passport & Visa Photo Guide",
      html: `
        <div class="example-photo-wrap modal-example">
          <img src="assets/example-passport-photo.jpg" alt="Example of a properly aligned passport photo" />
          <div class="example-guides" aria-hidden="true">
            <div class="ex-line" style="top: 7%;"><span>Crown</span></div>
            <div class="ex-line ex-line-eye" style="top: 39%;"><span>Eyes</span></div>
            <div class="ex-line" style="top: 66%;"><span>Chin</span></div>
          </div>
        </div>
        <h4>Before you upload</h4>
        <ul>
          <li>Face the camera directly with a neutral expression and both eyes open.</li>
          <li>Use a plain, evenly lit light background (white or off-white) with no shadows across your face or behind your head.</li>
          <li>Remove hats, sunglasses, and heavy reflections on glasses (most countries prohibit glasses entirely).</li>
        </ul>
        <h4>Using the framing guide</h4>
        <ul>
          <li>Drag your photo so your head sits inside the dashed oval and your eyes fall inside the horizontal eye-line band.</li>
          <li>Use the <strong>Straighten</strong> slider if your shoulders or eyes are slightly tilted.</li>
          <li>Adjust <strong>Brightness</strong> and <strong>Contrast</strong> gently—avoid heavy edits that alter skin tone or facial features.</li>
        </ul>
        <h4>Double-check official rules</h4>
        <p>Requirements can vary by embassy, portal, and application type. Always verify the exact pixel size, background color, and KB limit listed on the official government application page before submitting.</p>
      `
    },
    privacy: {
      title: "Privacy Notice",
      html: `
        <h4>100% local processing</h4>
        <p>PP Photo Resizer runs entirely inside your web browser using the HTML5 Canvas API. Your photos are <strong>never uploaded</strong>, transmitted, or stored on any server.</p>
        <h4>No tracking or accounts</h4>
        <ul>
          <li>No account or sign-up is required.</li>
          <li>We do not set advertising cookies or send your images or settings to third-party services.</li>
          <li>Closing or refreshing this tab clears your photo from browser memory immediately.</li>
        </ul>
        <h4>Downloaded files</h4>
        <p>When you click <strong>Download Photo</strong>, the processed image is generated locally and saved directly to your device's Downloads folder.</p>
      `
    },
    terms: {
      title: "Terms of Use",
      html: `
        <h4>Purpose</h4>
        <p>PP Photo Resizer is provided as a free utility to help you crop, resize, and compress passport, visa, and ID photos.</p>
        <h4>Accuracy &amp; responsibility</h4>
        <p>Preset dimensions and KB limits reflect commonly published standards, but official requirements may change without notice. You are responsible for verifying that your final photo meets the rules of the issuing authority or portal before submission.</p>
        <h4>No warranty</h4>
        <p>This tool is provided “as is” without warranties of any kind. We are not responsible for rejected applications, fees, or delays resulting from photo compliance issues.</p>
      `
    },
    contact: {
      title: "Contact",
      html: `
        <p>Found a preset that needs updating, or have feedback about PP Photo Resizer?</p>
        <p>Email: <a href="mailto:bhattmani10@gmail.com">bhattmani10@gmail.com</a></p>
        <p>Source code &amp; issues: <a href="https://github.com/manibhatt10/pp-photo-resizer" target="_blank" rel="noopener noreferrer">github.com/manibhatt10/pp-photo-resizer</a></p>
        <p>Please do <strong>not</strong> email personal ID photos or passport scans.</p>
      `
    }
  };

  // DOM Elements
  const els = {
    presetCombobox: document.getElementById("presetCombobox"),
    presetTrigger: document.getElementById("presetTrigger"),
    presetTriggerTitle: document.getElementById("presetTriggerTitle"),
    presetTriggerDims: document.getElementById("presetTriggerDims"),
    presetDropdown: document.getElementById("presetDropdown"),
    presetSearch: document.getElementById("presetSearch"),
    presetListbox: document.getElementById("presetListbox"),
    presetCustomOption: document.getElementById("presetCustomOption"),
    presetNote: document.getElementById("presetNote"),
    customFields: document.getElementById("customFields"),
    customWidth: document.getElementById("customWidth"),
    customHeight: document.getElementById("customHeight"),
    customUnit: document.getElementById("customUnit"),
    customDpiRow: document.getElementById("customDpiRow"),
    customDpi: document.getElementById("customDpi"),
    customComputedLabel: document.getElementById("customComputedLabel"),

    stagePresetLabel: document.getElementById("stagePresetLabel"),
    stageDimsLabel: document.getElementById("stageDimsLabel"),
    toggleGuide: document.getElementById("toggleGuide"),
    changePhotoBtn: document.getElementById("changePhotoBtn"),

    emptyStage: document.getElementById("emptyStage"),
    dropzone: document.getElementById("dropzone"),
    fileInput: document.getElementById("fileInput"),
    editorContainer: document.getElementById("editorContainer"),
    cropCanvas: document.getElementById("cropCanvas"),
    guideOverlay: document.getElementById("guideOverlay"),
    stageFooter: document.getElementById("stageFooter"),
    errorBanner: document.getElementById("errorBanner"),

    undoBtn: document.getElementById("undoBtn"),
    redoBtn: document.getElementById("redoBtn"),
    rotateLeftBtn: document.getElementById("rotateLeftBtn"),
    rotateRightBtn: document.getElementById("rotateRightBtn"),
    flipHBtn: document.getElementById("flipHBtn"),
    centerBtn: document.getElementById("centerBtn"),
    resetBtn: document.getElementById("resetBtn"),

    zoomRange: document.getElementById("zoomRange"),
    zoomValue: document.getElementById("zoomValue"),
    straightenRange: document.getElementById("straightenRange"),
    straightenValue: document.getElementById("straightenValue"),
    brightnessRange: document.getElementById("brightnessRange"),
    brightnessValue: document.getElementById("brightnessValue"),
    contrastRange: document.getElementById("contrastRange"),
    contrastValue: document.getElementById("contrastValue"),

    formatSelect: document.getElementById("formatSelect"),
    enableMaxKb: document.getElementById("enableMaxKb"),
    maxKbInput: document.getElementById("maxKbInput"),
    kbHint: document.getElementById("kbHint"),
    qualityField: document.getElementById("qualityField"),
    qualityRange: document.getElementById("qualityRange"),
    qualityValue: document.getElementById("qualityValue"),

    previewCanvas: document.getElementById("previewCanvas"),
    previewPlaceholder: document.getElementById("previewPlaceholder"),
    metricDims: document.getElementById("metricDims"),
    metricSize: document.getElementById("metricSize"),
    metricQuality: document.getElementById("metricQuality"),
    metricStatus: document.getElementById("metricStatus"),
    downloadBtn: document.getElementById("downloadBtn"),
    downloadNote: document.getElementById("downloadNote"),

    modalBackdrop: document.getElementById("modalBackdrop"),
    modalTitle: document.getElementById("modalTitle"),
    modalBody: document.getElementById("modalBody"),
    modalCloseBtn: document.getElementById("modalCloseBtn")
  };

  // App State
  const state = {
    image: null,
    fileName: "photo",
    presetId: PRESETS[0]?.id || "us-passport",
    targetW: 600,
    targetH: 600,
    // Transform state (offsets stored in normalized target-frame units so preset resize preserves center nicely)
    zoom: 1,
    offsetX: 0, // fraction of targetW from center
    offsetY: 0, // fraction of targetH from center
    rotate90: 0, // 0, 90, 180, 270
    straighten: 0, // -15..15 deg
    flipH: false,
    brightness: 0, // -40..40
    contrast: 0, // -40..40
    // Export cache
    exportBlob: null,
    exportQuality: null,
    exportTimer: null,
    exportToken: 0,
    // Drag state (mouse) & pinch state (touch)
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    isPinching: false,
    lastPinchDist: 0,
    lastPinchMidX: 0,
    lastPinchMidY: 0,
    // Combobox state
    isPresetOpen: false,
    activePresetIndex: -1,
    visibleOptionEls: [],
    // Undo/redo history
    history: [],
    historyIndex: -1,
    historyTimer: null
  };

  const cropCtx = els.cropCanvas.getContext("2d");
  const previewCtx = els.previewCanvas.getContext("2d");

  function getActivePreset() {
    return PRESETS.find((p) => p.id === state.presetId) || PRESETS[0];
  }

  function clamp(num, min, max) {
    return Math.min(Math.max(num, min), max);
  }

  function showError(msg) {
    if (!msg) {
      els.errorBanner.hidden = true;
      els.errorBanner.textContent = "";
      return;
    }
    els.errorBanner.textContent = msg;
    els.errorBanner.hidden = false;
  }

  function getPresetPixels(preset) {
    if (preset.unit === "mm") {
      return {
        w: Math.round((preset.width / 25.4) * 300),
        h: Math.round((preset.height / 25.4) * 300)
      };
    }
    if (preset.unit === "in") {
      return {
        w: Math.round(preset.width * 300),
        h: Math.round(preset.height * 300)
      };
    }
    return {
      w: Math.round(preset.width),
      h: Math.round(preset.height)
    };
  }

  function updatePresetTrigger() {
    const preset = getActivePreset();
    if (preset.id === "custom") {
      const custom = computeCustomPixels();
      els.presetTriggerTitle.textContent = "Custom Size...";
      els.presetTriggerDims.textContent = `${custom.w} × ${custom.h} px · ${custom.physical}`;
    } else {
      const px = getPresetPixels(preset);
      els.presetTriggerTitle.textContent = preset.label;
      els.presetTriggerDims.textContent = `${px.w} × ${px.h} px · ${preset.physical}`;
    }
  }

  function matchesPresetQuery(preset, query) {
    if (!query) return true;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    if (preset.label.toLowerCase().includes(q)) return true;
    if (preset.physical && preset.physical.toLowerCase().includes(q)) return true;
    if (Array.isArray(preset.keywords)) {
      return preset.keywords.some((kw) => kw.toLowerCase().includes(q));
    }
    return false;
  }

  function createPresetOptionEl(preset) {
    const px = getPresetPixels(preset);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "combobox-option";
    btn.setAttribute("role", "option");
    btn.dataset.presetId = preset.id;
    const isSelected = preset.id === state.presetId;
    btn.setAttribute("aria-selected", String(isSelected));
    if (isSelected) btn.classList.add("is-selected");

    btn.innerHTML = `
      <span class="combobox-opt-main">
        <span class="combobox-opt-label"></span>
        <span class="combobox-opt-meta">${px.w} × ${px.h} px · max ${preset.maxKb} KB</span>
      </span>
      <span class="combobox-opt-check" aria-hidden="true">${isSelected ? "✓" : ""}</span>
    `;
    btn.querySelector(".combobox-opt-label").textContent = preset.label;
    btn.addEventListener("click", () => selectPreset(preset.id));
    return btn;
  }

  function renderPresetOptions(query = "") {
    const q = query.trim();
    const standardPresets = PRESETS.filter((p) => p.id !== "custom");
    els.presetListbox.innerHTML = "";
    const optionEls = [];

    if (!q) {
      const popular = standardPresets.filter((p) => p.popular);
      const others = standardPresets.filter((p) => !p.popular);

      if (popular.length) {
        const g1 = document.createElement("div");
        g1.className = "combobox-group-label";
        g1.textContent = "Popular";
        els.presetListbox.appendChild(g1);
        popular.forEach((p) => {
          const el = createPresetOptionEl(p);
          els.presetListbox.appendChild(el);
          optionEls.push(el);
        });
      }

      if (others.length) {
        const g2 = document.createElement("div");
        g2.className = "combobox-group-label";
        g2.textContent = "More Countries & Forms";
        els.presetListbox.appendChild(g2);
        others.forEach((p) => {
          const el = createPresetOptionEl(p);
          els.presetListbox.appendChild(el);
          optionEls.push(el);
        });
      }
    } else {
      const matches = standardPresets.filter((p) => matchesPresetQuery(p, q));
      if (matches.length === 0) {
        const empty = document.createElement("div");
        empty.className = "combobox-empty";
        empty.textContent = "No matching preset found — use Custom Size below";
        els.presetListbox.appendChild(empty);
      } else {
        matches.forEach((p) => {
          const el = createPresetOptionEl(p);
          els.presetListbox.appendChild(el);
          optionEls.push(el);
        });
      }
    }

    // Update pinned Custom Size option at bottom & include in keyboard navigation
    const isCustomSelected = state.presetId === "custom";
    els.presetCustomOption.classList.toggle("is-selected", isCustomSelected);
    els.presetCustomOption.setAttribute("aria-selected", String(isCustomSelected));
    els.presetCustomOption.querySelector(".combobox-opt-check").textContent = isCustomSelected ? "✓" : "";
    optionEls.push(els.presetCustomOption);

    state.visibleOptionEls = optionEls;
    if (q) {
      setActiveOptionIndex(0);
    } else {
      const selectedIdx = optionEls.findIndex((el) => el.dataset.presetId === state.presetId);
      setActiveOptionIndex(selectedIdx >= 0 ? selectedIdx : 0);
    }
  }

  function setActiveOptionIndex(idx) {
    const opts = state.visibleOptionEls;
    opts.forEach((el) => el.classList.remove("is-active"));
    if (!opts.length) {
      state.activePresetIndex = -1;
      return;
    }
    const clampedIdx = ((idx % opts.length) + opts.length) % opts.length;
    state.activePresetIndex = clampedIdx;
    const activeEl = opts[clampedIdx];
    activeEl.classList.add("is-active");
    activeEl.scrollIntoView({ block: "nearest" });
  }

  function openPresetDropdown() {
    state.isPresetOpen = true;
    els.presetDropdown.hidden = false;
    els.presetTrigger.setAttribute("aria-expanded", "true");
    els.presetSearch.value = "";
    renderPresetOptions("");
    requestAnimationFrame(() => els.presetSearch.focus());
  }

  function closePresetDropdown(restoreFocus = false) {
    if (!state.isPresetOpen) return;
    state.isPresetOpen = false;
    els.presetDropdown.hidden = true;
    els.presetTrigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) els.presetTrigger.focus();
  }

  function selectPreset(presetId) {
    state.presetId = presetId;
    closePresetDropdown(true);
    applyPreset(true);
  }

  function populatePresets() {
    updatePresetTrigger();
    renderPresetOptions("");
  }

  function computeCustomPixels() {
    const rawW = parseFloat(els.customWidth.value) || 35;
    const rawH = parseFloat(els.customHeight.value) || 45;
    const unit = els.customUnit.value;
    const dpi = clamp(parseFloat(els.customDpi.value) || 300, 72, 1200);

    els.customDpiRow.hidden = unit === "px";

    let wPx, hPx;
    if (unit === "mm") {
      wPx = Math.round((rawW / 25.4) * dpi);
      hPx = Math.round((rawH / 25.4) * dpi);
    } else if (unit === "in") {
      wPx = Math.round(rawW * dpi);
      hPx = Math.round(rawH * dpi);
    } else {
      wPx = Math.round(rawW);
      hPx = Math.round(rawH);
    }

    wPx = clamp(wPx, 100, 4000);
    hPx = clamp(hPx, 100, 4000);
    const label = unit === "px" ? `${wPx} × ${hPx} px` : `${rawW} × ${rawH} ${unit} @ ${dpi} DPI`;
    els.customComputedLabel.textContent = `Output: ${wPx} × ${hPx} px (${label})`;
    return { w: wPx, h: hPx, physical: label };
  }

  function applyPreset(applyExportDefaults = true) {
    const preset = getActivePreset();
    const isCustom = preset.id === "custom";
    els.customFields.hidden = !isCustom;
    els.presetNote.textContent = preset.note;

    if (isCustom) {
      const custom = computeCustomPixels();
      state.targetW = custom.w;
      state.targetH = custom.h;
      els.stagePresetLabel.textContent = "Custom Size";
      els.stageDimsLabel.textContent = `${state.targetW} × ${state.targetH} px · ${custom.physical}`;
    } else {
      const px = getPresetPixels(preset);
      state.targetW = px.w;
      state.targetH = px.h;
      els.stagePresetLabel.textContent = preset.label.replace(/\s*\([^)]*\)\s*$/, "");
      els.stageDimsLabel.textContent = `${state.targetW} × ${state.targetH} px · ${preset.physical}`;
    }

    updatePresetTrigger();

    if (applyExportDefaults && !isCustom) {
      if (preset.maxKb) {
        els.enableMaxKb.checked = true;
        els.maxKbInput.value = String(preset.maxKb);
      }
      if (preset.format) {
        els.formatSelect.value = preset.format;
      }
    }

    updateFormatUi();
    renderGuideOverlay();
    resizeDisplayCanvas();
    renderEditor();
    scheduleExport();
  }

  function updateFormatUi() {
    const fmt = els.formatSelect.value;
    const isPng = fmt === "image/png";
    const useLimit = els.enableMaxKb.checked;

    els.maxKbInput.disabled = !useLimit;
    els.qualityField.hidden = isPng || useLimit;

    if (isPng) {
      els.kbHint.textContent = useLimit
        ? "PNG is lossless and cannot be compressed by quality. Switch to JPG or WebP if the file exceeds the KB limit."
        : "Lossless PNG keeps crisp edges but produces larger files than JPG.";
    } else if (useLimit) {
      els.kbHint.textContent = "Automatically finds the highest quality that fits under this KB limit.";
    } else {
      els.kbHint.textContent = "File-size limit off. Use the quality slider below.";
    }
  }

  function renderGuideOverlay() {
    const preset = getActivePreset();
    const g = preset.guide || { headTop: 0.1, chinBottom: 0.78, eyeMin: 0.32, eyeMax: 0.46 };

    const headCenterY = (g.headTop + g.chinBottom) / 2;
    const headRy = (g.chinBottom - g.headTop) / 2;
    const aspect = state.targetW / state.targetH;
    const headRx = Math.min(0.32, headRy * 0.72 / Math.max(aspect, 0.5));
    const eyeMidY = (g.eyeMin + g.eyeMax) / 2;

    const toPct = (v) => `${(v * 100).toFixed(2)}%`;

    els.guideOverlay.innerHTML = `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
        <!-- Subtle eye band -->
        <rect x="0" y="${(g.eyeMin * 100).toFixed(2)}" width="100" height="${((g.eyeMax - g.eyeMin) * 100).toFixed(2)}"
              fill="rgba(15, 76, 129, 0.12)" stroke="rgba(15, 76, 129, 0.45)" stroke-width="0.35" stroke-dasharray="2 1.5"/>
        <!-- Center vertical guide -->
        <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.65)" stroke-width="0.35" stroke-dasharray="2 2"/>
        <!-- Crown & chin ticks -->
        <line x1="16" y1="${(g.headTop * 100).toFixed(2)}" x2="84" y2="${(g.headTop * 100).toFixed(2)}"
              stroke="#0f4c81" stroke-width="0.55" stroke-dasharray="2.5 1.5"/>
        <line x1="16" y1="${(g.chinBottom * 100).toFixed(2)}" x2="84" y2="${(g.chinBottom * 100).toFixed(2)}"
              stroke="#0f4c81" stroke-width="0.55" stroke-dasharray="2.5 1.5"/>
        <!-- Eye midpoint -->
        <line x1="22" y1="${(eyeMidY * 100).toFixed(2)}" x2="78" y2="${(eyeMidY * 100).toFixed(2)}"
              stroke="rgba(15, 76, 129, 0.75)" stroke-width="0.35"/>
      </svg>
      <div style="
        position:absolute;
        left:50%;
        top:${toPct(headCenterY)};
        width:${toPct(headRx * 2)};
        height:${toPct(headRy * 2)};
        transform:translate(-50%,-50%);
        border:1.5px dashed rgba(255,255,255,0.92);
        box-shadow:0 0 0 1px rgba(15,76,129,0.55);
        border-radius:50% 50% 48% 48% / 46% 46% 54% 54%;
      "></div>
      <span style="position:absolute;left:6px;top:${toPct(g.headTop)};transform:translateY(-115%);font-size:10px;font-weight:700;color:#fff;background:rgba(15,76,129,0.82);padding:1px 5px;border-radius:3px;">Crown</span>
      <span style="position:absolute;right:6px;top:${toPct(eyeMidY)};transform:translateY(-50%);font-size:10px;font-weight:700;color:#fff;background:rgba(15,76,129,0.82);padding:1px 5px;border-radius:3px;">Eyes</span>
      <span style="position:absolute;left:6px;top:${toPct(g.chinBottom)};transform:translateY(15%);font-size:10px;font-weight:700;color:#fff;background:rgba(15,76,129,0.82);padding:1px 5px;border-radius:3px;">Chin</span>
    `;
  }

  function resizeDisplayCanvas() {
    const aspect = state.targetW / state.targetH;
    let dw = MAX_CANVAS_DISPLAY_W;
    let dh = dw / aspect;

    if (dh > MAX_CANVAS_DISPLAY_H) {
      dh = MAX_CANVAS_DISPLAY_H;
      dw = dh * aspect;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    els.cropCanvas.style.width = `${Math.round(dw)}px`;
    els.cropCanvas.style.height = `${Math.round(dh)}px`;
    els.cropCanvas.width = Math.round(dw * dpr);
    els.cropCanvas.height = Math.round(dh * dpr);
  }

  /**
   * Core WYSIWYG renderer shared by both interactive crop canvas and final export canvas.
   */
  function drawPhotoToContext(ctx, outW, outH) {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, outW, outH);

    if (!state.image) {
      ctx.restore();
      return;
    }

    const imgW = state.image.naturalWidth || state.image.width;
    const imgH = state.image.naturalHeight || state.image.height;
    const swapped = state.rotate90 % 180 !== 0;
    const effW = swapped ? imgH : imgW;
    const effH = swapped ? imgW : imgH;

    // Base scale covers target frame cleanly
    const baseScale = Math.max(outW / effW, outH / effH);
    const totalScale = baseScale * state.zoom;

    const filterParts = [];
    if (state.brightness !== 0) {
      filterParts.push(`brightness(${100 + state.brightness}%)`);
    }
    if (state.contrast !== 0) {
      filterParts.push(`contrast(${100 + state.contrast}%)`);
    }
    ctx.filter = filterParts.length ? filterParts.join(" ") : "none";

    ctx.translate(outW / 2 + state.offsetX * outW, outH / 2 + state.offsetY * outH);
    ctx.rotate(((state.rotate90 + state.straighten) * Math.PI) / 180);
    if (state.flipH) {
      ctx.scale(-1, 1);
    }
    ctx.scale(totalScale, totalScale);
    ctx.drawImage(state.image, -imgW / 2, -imgH / 2, imgW, imgH);

    ctx.restore();
  }

  function renderEditor() {
    if (!state.image) return;
    drawPhotoToContext(cropCtx, els.cropCanvas.width, els.cropCanvas.height);
  }

  function setControlsEnabled(enabled) {
    els.zoomRange.disabled = !enabled;
    els.straightenRange.disabled = !enabled;
    els.brightnessRange.disabled = !enabled;
    els.contrastRange.disabled = !enabled;
    els.downloadBtn.disabled = !enabled;
    els.changePhotoBtn.hidden = !enabled;
    els.emptyStage.hidden = enabled;
    els.editorContainer.hidden = !enabled;
    els.stageFooter.hidden = !enabled;
    els.previewPlaceholder.hidden = enabled;
  }

  function syncSlidersFromState() {
    els.zoomRange.value = String(state.zoom);
    els.zoomValue.textContent = `${Math.round(state.zoom * 100)}%`;

    els.straightenRange.value = String(state.straighten);
    els.straightenValue.textContent = `${state.straighten.toFixed(1)}°`;

    els.brightnessRange.value = String(state.brightness);
    els.brightnessValue.textContent = state.brightness > 0 ? `+${state.brightness}` : String(state.brightness);

    els.contrastRange.value = String(state.contrast);
    els.contrastValue.textContent = state.contrast > 0 ? `+${state.contrast}` : String(state.contrast);

    els.flipHBtn.classList.toggle("active", state.flipH);
  }

  // --- Undo / Redo History ---
  const MAX_HISTORY = 40;

  function captureSnapshot() {
    return {
      zoom: state.zoom,
      offsetX: state.offsetX,
      offsetY: state.offsetY,
      rotate90: state.rotate90,
      straighten: state.straighten,
      flipH: state.flipH,
      brightness: state.brightness,
      contrast: state.contrast
    };
  }

  function snapshotsEqual(a, b) {
    if (!a || !b) return false;
    return (
      Math.abs(a.zoom - b.zoom) < 0.0001 &&
      Math.abs(a.offsetX - b.offsetX) < 0.0001 &&
      Math.abs(a.offsetY - b.offsetY) < 0.0001 &&
      a.rotate90 === b.rotate90 &&
      Math.abs(a.straighten - b.straighten) < 0.0001 &&
      a.flipH === b.flipH &&
      a.brightness === b.brightness &&
      a.contrast === b.contrast
    );
  }

  function updateHistoryButtons() {
    const hasImg = Boolean(state.image);
    els.undoBtn.disabled = !hasImg || state.historyIndex <= 0;
    els.redoBtn.disabled = !hasImg || state.historyIndex >= state.history.length - 1;
  }

  function resetHistory() {
    state.history = [captureSnapshot()];
    state.historyIndex = 0;
    updateHistoryButtons();
  }

  function commitHistory() {
    if (!state.image) return;
    if (state.historyTimer) {
      clearTimeout(state.historyTimer);
      state.historyTimer = null;
    }
    const snap = captureSnapshot();
    const current = state.history[state.historyIndex];
    if (snapshotsEqual(current, snap)) return;

    // Discard any redo branch
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snap);
    if (state.history.length > MAX_HISTORY) {
      state.history.shift();
    } else {
      state.historyIndex += 1;
    }
    updateHistoryButtons();
  }

  function scheduleHistoryCommit() {
    if (state.historyTimer) clearTimeout(state.historyTimer);
    state.historyTimer = setTimeout(commitHistory, 260);
  }

  function applySnapshot(snap) {
    if (!snap) return;
    state.zoom = snap.zoom;
    state.offsetX = snap.offsetX;
    state.offsetY = snap.offsetY;
    state.rotate90 = snap.rotate90;
    state.straighten = snap.straighten;
    state.flipH = snap.flipH;
    state.brightness = snap.brightness;
    state.contrast = snap.contrast;
    syncSlidersFromState();
    renderEditor();
    scheduleExport();
    updateHistoryButtons();
  }

  function undo() {
    if (!state.image || state.historyIndex <= 0) return;
    if (state.historyTimer) {
      clearTimeout(state.historyTimer);
      state.historyTimer = null;
    }
    state.historyIndex -= 1;
    applySnapshot(state.history[state.historyIndex]);
  }

  function redo() {
    if (!state.image || state.historyIndex >= state.history.length - 1) return;
    if (state.historyTimer) {
      clearTimeout(state.historyTimer);
      state.historyTimer = null;
    }
    state.historyIndex += 1;
    applySnapshot(state.history[state.historyIndex]);
  }

  function nudgePhoto(dir, step = 0.008) {
    if (!state.image) return;
    if (dir === "left") state.offsetX -= step;
    else if (dir === "right") state.offsetX += step;
    else if (dir === "up") state.offsetY -= step;
    else if (dir === "down") state.offsetY += step;
    renderEditor();
    scheduleExport();
  }

  function centerFit() {
    state.zoom = 1;
    state.offsetX = 0;
    state.offsetY = 0;
    syncSlidersFromState();
    renderEditor();
    scheduleExport();
    commitHistory();
  }

  function resetAll(recordHistory = true) {
    state.zoom = 1;
    state.offsetX = 0;
    state.offsetY = 0;
    state.rotate90 = 0;
    state.straighten = 0;
    state.flipH = false;
    state.brightness = 0;
    state.contrast = 0;
    syncSlidersFromState();
    renderEditor();
    scheduleExport();
    if (recordHistory) commitHistory();
  }

  const MAX_WORKING_DIM = 2000;

  function createWorkingCopy(img) {
    const longest = Math.max(img.naturalWidth, img.naturalHeight);
    if (longest <= MAX_WORKING_DIM) return img;
    const scale = MAX_WORKING_DIM / longest;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  function loadImageFile(file) {
    showError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showError("Please choose a valid image file (JPG, PNG, or WebP).");
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (img.naturalWidth < 100 || img.naturalHeight < 100) {
        showError("This image is too small (minimum 100 × 100 px). Please choose a higher-resolution photo.");
        return;
      }
      state.image = createWorkingCopy(img);
      state.fileName = file.name.replace(/\.[^.]+$/, "") || "photo";
      resetAll(false);
      resetHistory();
      setControlsEnabled(true);
      resizeDisplayCanvas();
      renderEditor();
      scheduleExport(true);
      openPresetConfirmModal();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showError("Could not read this image. Please try another JPG, PNG, or WebP file.");
    };
    img.src = url;
  }

  // Export & Target KB Engine
  function canvasToBlob(canvas, mime, quality) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), mime, quality);
    });
  }

  function scheduleExport(immediate = false) {
    if (state.exportTimer) clearTimeout(state.exportTimer);
    if (!state.image) return;

    if (immediate) {
      runExport();
    } else {
      state.exportTimer = setTimeout(runExport, 140);
    }
  }

  async function runExport() {
    if (!state.image) return;
    const token = ++state.exportToken;

    const outW = state.targetW;
    const outH = state.targetH;
    const offscreen = document.createElement("canvas");
    offscreen.width = outW;
    offscreen.height = outH;
    const offCtx = offscreen.getContext("2d");
    drawPhotoToContext(offCtx, outW, outH);

    // Update live preview thumbnail
    const thumbMaxW = 92;
    const thumbMaxH = 108;
    const scale = Math.min(thumbMaxW / outW, thumbMaxH / outH);
    els.previewCanvas.width = Math.max(1, Math.round(outW * scale));
    els.previewCanvas.height = Math.max(1, Math.round(outH * scale));
    previewCtx.clearRect(0, 0, els.previewCanvas.width, els.previewCanvas.height);
    previewCtx.drawImage(offscreen, 0, 0, els.previewCanvas.width, els.previewCanvas.height);

    const mime = els.formatSelect.value;
    const isPng = mime === "image/png";
    const useLimit = els.enableMaxKb.checked;
    const maxKb = Math.max(10, parseFloat(els.maxKbInput.value) || 240);
    const maxBytes = maxKb * 1024;

    let chosenBlob = null;
    let chosenQuality = null;

    if (isPng) {
      chosenBlob = await canvasToBlob(offscreen, mime);
      chosenQuality = null;
    } else if (!useLimit) {
      const q = parseFloat(els.qualityRange.value) || 0.92;
      chosenBlob = await canvasToBlob(offscreen, mime, q);
      chosenQuality = q;
    } else {
      // Binary search highest quality <= maxBytes
      let low = 0.08;
      let high = 0.98;
      let bestBlob = null;
      let bestQ = low;

      // Fast check at high quality first
      const highBlob = await canvasToBlob(offscreen, mime, high);
      if (highBlob && highBlob.size <= maxBytes) {
        bestBlob = highBlob;
        bestQ = high;
      } else {
        for (let i = 0; i < 8; i++) {
          const mid = (low + high) / 2;
          const blob = await canvasToBlob(offscreen, mime, mid);
          if (token !== state.exportToken) return;
          if (!blob) break;
          if (blob.size <= maxBytes) {
            bestBlob = blob;
            bestQ = mid;
            low = mid;
          } else {
            high = mid;
          }
        }
        if (!bestBlob) {
          bestBlob = await canvasToBlob(offscreen, mime, 0.08);
          bestQ = 0.08;
        }
      }
      chosenBlob = bestBlob;
      chosenQuality = bestQ;
    }

    if (token !== state.exportToken || !chosenBlob) return;

    state.exportBlob = chosenBlob;
    state.exportQuality = chosenQuality;

    const kb = chosenBlob.size / 1024;
    const extLabel = mime === "image/jpeg" ? "JPG" : mime === "image/webp" ? "WebP" : "PNG";
    els.metricDims.textContent = `${outW} × ${outH} px`;
    els.metricSize.textContent = `${kb.toFixed(1)} KB (${extLabel})`;
    els.metricQuality.textContent = chosenQuality == null ? "Lossless" : `${Math.round(chosenQuality * 100)}%`;

    if (useLimit && chosenBlob.size > maxBytes) {
      els.metricStatus.textContent = isPng
        ? `Over ${maxKb} KB (use JPG/WebP)`
        : `Over ${maxKb} KB`;
      els.metricStatus.className = "status-warn";
    } else if (useLimit) {
      els.metricStatus.textContent = `Under ${maxKb} KB ✓`;
      els.metricStatus.className = "status-ok";
    } else {
      els.metricStatus.textContent = "Ready";
      els.metricStatus.className = "status-ok";
    }
  }

  function downloadResult() {
    if (!state.exportBlob) return;
    const mime = els.formatSelect.value;
    const ext = mime === "image/jpeg" ? "jpg" : mime === "image/webp" ? "webp" : "png";
    const presetSlug = state.presetId.replace(/[^a-z0-9-]+/gi, "-");
    const filename = `pp-photo-${presetSlug}-${state.targetW}x${state.targetH}.${ext}`;

    const url = URL.createObjectURL(state.exportBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    els.downloadNote.textContent = `Saved ${filename}`;
  }

  // Modal handling
  function openModal(key) {
    const content = MODAL_CONTENT[key];
    if (!content) return;
    els.modalTitle.textContent = content.title;
    els.modalBody.innerHTML = content.html;
    els.modalBackdrop.hidden = false;
    els.modalCloseBtn.focus();
  }

  function openPresetConfirmModal() {
    const preset = getActivePreset();
    const isCustom = preset.id === "custom";
    const px = isCustom ? computeCustomPixels() : getPresetPixels(preset);
    const dimsText = isCustom
      ? `${px.w} × ${px.h} px · ${px.physical}`
      : `${px.w} × ${px.h} px · ${preset.physical}`;
    const fmt = els.formatSelect.value === "image/webp" ? "WebP" : els.formatSelect.value === "image/png" ? "PNG" : "JPG";
    const limitText = els.enableMaxKb.checked ? `Max ${els.maxKbInput.value || preset.maxKb} KB · ${fmt}` : fmt;

    els.modalTitle.textContent = "Confirm document preset";
    els.modalBody.innerHTML = `
      <p>Your photo is loaded. Please confirm this is the preset you need:</p>
      <div class="confirm-preset-card">
        <div class="confirm-preset-name"></div>
        <div class="confirm-preset-meta"></div>
      </div>
      <div class="confirm-preset-actions">
        <button type="button" id="confirmChangePresetBtn" class="btn-ghost">Choose another preset</button>
        <button type="button" id="confirmKeepPresetBtn" class="btn-primary">Keep this preset</button>
      </div>
    `;
    els.modalBody.querySelector(".confirm-preset-name").textContent = isCustom ? "Custom Size" : preset.label;
    els.modalBody.querySelector(".confirm-preset-meta").textContent = `${dimsText} · ${limitText}`;

    els.modalBackdrop.hidden = false;

    const keepBtn = document.getElementById("confirmKeepPresetBtn");
    const changeBtn = document.getElementById("confirmChangePresetBtn");

    keepBtn.addEventListener("click", () => {
      closeModal();
      els.cropCanvas.focus();
    });

    changeBtn.addEventListener("click", () => {
      closeModal();
      els.presetCombobox.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => openPresetDropdown(), 120);
    });

    keepBtn.focus();
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
  }

  // Event Binding
  function bindEvents() {
    // Searchable preset combobox
    els.presetTrigger.addEventListener("click", () => {
      if (state.isPresetOpen) closePresetDropdown(false);
      else openPresetDropdown();
    });

    els.presetTrigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPresetDropdown();
      }
    });

    els.presetSearch.addEventListener("input", () => {
      renderPresetOptions(els.presetSearch.value);
    });

    els.presetSearch.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveOptionIndex(state.activePresetIndex + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveOptionIndex(state.activePresetIndex - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const activeEl = state.visibleOptionEls[state.activePresetIndex];
        if (activeEl?.dataset.presetId) {
          selectPreset(activeEl.dataset.presetId);
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closePresetDropdown(true);
      }
    });

    els.presetCustomOption.addEventListener("click", () => selectPreset("custom"));

    document.addEventListener("click", (e) => {
      if (state.isPresetOpen && !els.presetCombobox.contains(e.target)) {
        closePresetDropdown(false);
      }
    });

    [els.customWidth, els.customHeight, els.customUnit, els.customDpi].forEach((el) => {
      el.addEventListener("input", () => {
        if (state.presetId === "custom") applyPreset(false);
      });
    });

    // Guide toggle
    els.toggleGuide.addEventListener("change", () => {
      els.guideOverlay.classList.toggle("hidden", !els.toggleGuide.checked);
    });

    // File upload
    els.dropzone.addEventListener("click", () => els.fileInput.click());
    els.dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        els.fileInput.click();
      }
    });
    els.changePhotoBtn.addEventListener("click", () => els.fileInput.click());
    els.fileInput.addEventListener("change", (e) => {
      if (e.target.files?.[0]) loadImageFile(e.target.files[0]);
      e.target.value = "";
    });

    // Drag & drop
    ["dragenter", "dragover"].forEach((evt) => {
      els.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        els.dropzone.classList.add("drag-active");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      els.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        els.dropzone.classList.remove("drag-active");
      });
    });
    els.dropzone.addEventListener("drop", (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) loadImageFile(file);
    });

    // Allow dropping on whole editor container to replace photo
    els.editorContainer.addEventListener("dragover", (e) => e.preventDefault());
    els.editorContainer.addEventListener("drop", (e) => {
      e.preventDefault();
      const file = e.dataTransfer?.files?.[0];
      if (file) loadImageFile(file);
    });

    // Clipboard paste
    window.addEventListener("paste", (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          loadImageFile(item.getAsFile());
          break;
        }
      }
    });

    // Canvas panning (mouse/pen pointer events; touch uses 1-finger page scroll and 2-finger pinch/pan)
    els.cropCanvas.addEventListener("pointerdown", (e) => {
      if (!state.image || e.pointerType === "touch") return;
      state.isDragging = true;
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;
      els.cropCanvas.setPointerCapture(e.pointerId);
      els.cropCanvas.focus();
    });

    els.cropCanvas.addEventListener("pointermove", (e) => {
      if (!state.isDragging || !state.image || e.pointerType === "touch") return;
      const rect = els.cropCanvas.getBoundingClientRect();
      const dx = e.clientX - state.lastPointerX;
      const dy = e.clientY - state.lastPointerY;
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;

      state.offsetX += dx / rect.width;
      state.offsetY += dy / rect.height;
      renderEditor();
    });

    const endDrag = () => {
      if (!state.isDragging) return;
      state.isDragging = false;
      scheduleExport();
      commitHistory();
    };
    els.cropCanvas.addEventListener("pointerup", endDrag);
    els.cropCanvas.addEventListener("pointercancel", endDrag);

    // Touch 1-finger pan & 2-finger pinch-to-zoom (seamless handoff between 1 and 2 fingers)
    const getTouchMetrics = (touches) => {
      const a = touches[0];
      const b = touches[1];
      const dx = b.clientX - a.clientX;
      const dy = b.clientY - a.clientY;
      return {
        dist: Math.hypot(dx, dy),
        midX: (a.clientX + b.clientX) / 2,
        midY: (a.clientY + b.clientY) / 2
      };
    };

    els.cropCanvas.addEventListener(
      "touchstart",
      (e) => {
        if (!state.image) return;
        if (e.touches.length === 1) {
          e.preventDefault();
          state.isPinching = false;
          state.isDragging = true;
          state.lastPointerX = e.touches[0].clientX;
          state.lastPointerY = e.touches[0].clientY;
        } else if (e.touches.length === 2) {
          e.preventDefault();
          const { dist, midX, midY } = getTouchMetrics(e.touches);
          state.isDragging = false;
          state.isPinching = true;
          state.lastPinchDist = dist;
          state.lastPinchMidX = midX;
          state.lastPinchMidY = midY;
        }
      },
      { passive: false }
    );

    els.cropCanvas.addEventListener(
      "touchmove",
      (e) => {
        if (!state.image) return;
        const rect = els.cropCanvas.getBoundingClientRect();

        if (e.touches.length === 1 && state.isDragging) {
          e.preventDefault();
          const dx = e.touches[0].clientX - state.lastPointerX;
          const dy = e.touches[0].clientY - state.lastPointerY;
          state.lastPointerX = e.touches[0].clientX;
          state.lastPointerY = e.touches[0].clientY;
          state.offsetX += dx / rect.width;
          state.offsetY += dy / rect.height;
          renderEditor();
        } else if (e.touches.length === 2 && state.isPinching) {
          e.preventDefault();
          const { dist, midX, midY } = getTouchMetrics(e.touches);

          if (state.lastPinchDist > 0) {
            const scaleFactor = dist / state.lastPinchDist;
            state.zoom = clamp(state.zoom * scaleFactor, 1, 4);
          }

          state.offsetX += (midX - state.lastPinchMidX) / rect.width;
          state.offsetY += (midY - state.lastPinchMidY) / rect.height;

          state.lastPinchDist = dist;
          state.lastPinchMidX = midX;
          state.lastPinchMidY = midY;

          syncSlidersFromState();
          renderEditor();
        }
      },
      { passive: false }
    );

    const endTouch = (e) => {
      if (e.touches && e.touches.length === 1) {
        // One finger lifted after a pinch: continue panning seamlessly without jumping
        state.isPinching = false;
        state.lastPinchDist = 0;
        state.isDragging = true;
        state.lastPointerX = e.touches[0].clientX;
        state.lastPointerY = e.touches[0].clientY;
        return;
      }
      if (!state.isPinching && !state.isDragging) return;
      state.isPinching = false;
      state.isDragging = false;
      state.lastPinchDist = 0;
      scheduleExport();
      commitHistory();
    };
    els.cropCanvas.addEventListener("touchend", endTouch);
    els.cropCanvas.addEventListener("touchcancel", endTouch);

    // Wheel zoom
    els.cropCanvas.addEventListener(
      "wheel",
      (e) => {
        if (!state.image) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.08 : -0.08;
        state.zoom = clamp(state.zoom + delta, 1, 4);
        syncSlidersFromState();
        renderEditor();
        scheduleExport();
        scheduleHistoryCommit();
      },
      { passive: false }
    );

    // Keyboard nudge
    els.cropCanvas.addEventListener("keydown", (e) => {
      if (!state.image) return;
      const step = e.shiftKey ? 0.03 : 0.008;
      let handled = true;
      if (e.key === "ArrowLeft") state.offsetX -= step;
      else if (e.key === "ArrowRight") state.offsetX += step;
      else if (e.key === "ArrowUp") state.offsetY -= step;
      else if (e.key === "ArrowDown") state.offsetY += step;
      else if (e.key === "+" || e.key === "=") {
        state.zoom = clamp(state.zoom + 0.08, 1, 4);
        syncSlidersFromState();
      } else if (e.key === "-") {
        state.zoom = clamp(state.zoom - 0.08, 1, 4);
        syncSlidersFromState();
      } else if (e.key.toLowerCase() === "r") {
        resetAll();
        return;
      } else {
        handled = false;
      }
      if (handled) {
        e.preventDefault();
        renderEditor();
        scheduleExport();
        scheduleHistoryCommit();
      }
    });

    // On-screen nudge buttons (tap for precision, hold to repeat)
    document.querySelectorAll("[data-nudge]").forEach((btn) => {
      const dir = btn.dataset.nudge;
      let holdTimer = null;
      let repeatTimer = null;

      const startHold = (e) => {
        if (!state.image) return;
        e.preventDefault();
        nudgePhoto(dir, 0.008);
        holdTimer = setTimeout(() => {
          repeatTimer = setInterval(() => nudgePhoto(dir, 0.012), 55);
        }, 260);
      };

      const stopHold = () => {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
        if (repeatTimer) {
          clearInterval(repeatTimer);
          repeatTimer = null;
        }
        commitHistory();
      };

      btn.addEventListener("pointerdown", startHold);
      btn.addEventListener("pointerup", stopHold);
      btn.addEventListener("pointerleave", stopHold);
      btn.addEventListener("pointercancel", stopHold);
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          nudgePhoto(dir, 0.008);
          commitHistory();
        }
      });
    });

    // Undo / Redo buttons
    els.undoBtn.addEventListener("click", undo);
    els.redoBtn.addEventListener("click", redo);

    // Quick transform buttons
    els.rotateLeftBtn.addEventListener("click", () => {
      state.rotate90 = (state.rotate90 + 270) % 360;
      renderEditor();
      scheduleExport();
      commitHistory();
    });
    els.rotateRightBtn.addEventListener("click", () => {
      state.rotate90 = (state.rotate90 + 90) % 360;
      renderEditor();
      scheduleExport();
      commitHistory();
    });
    els.flipHBtn.addEventListener("click", () => {
      state.flipH = !state.flipH;
      syncSlidersFromState();
      renderEditor();
      scheduleExport();
      commitHistory();
    });
    els.centerBtn.addEventListener("click", centerFit);
    els.resetBtn.addEventListener("click", () => resetAll(true));

    // Sliders
    els.zoomRange.addEventListener("input", () => {
      state.zoom = parseFloat(els.zoomRange.value);
      els.zoomValue.textContent = `${Math.round(state.zoom * 100)}%`;
      renderEditor();
      scheduleExport();
      scheduleHistoryCommit();
    });
    els.straightenRange.addEventListener("input", () => {
      state.straighten = parseFloat(els.straightenRange.value);
      els.straightenValue.textContent = `${state.straighten.toFixed(1)}°`;
      renderEditor();
      scheduleExport();
      scheduleHistoryCommit();
    });
    els.brightnessRange.addEventListener("input", () => {
      state.brightness = parseInt(els.brightnessRange.value, 10);
      els.brightnessValue.textContent = state.brightness > 0 ? `+${state.brightness}` : String(state.brightness);
      renderEditor();
      scheduleExport();
      scheduleHistoryCommit();
    });
    els.contrastRange.addEventListener("input", () => {
      state.contrast = parseInt(els.contrastRange.value, 10);
      els.contrastValue.textContent = state.contrast > 0 ? `+${state.contrast}` : String(state.contrast);
      renderEditor();
      scheduleExport();
      scheduleHistoryCommit();
    });

    // Output controls
    els.formatSelect.addEventListener("change", () => {
      updateFormatUi();
      scheduleExport(true);
    });
    els.enableMaxKb.addEventListener("change", () => {
      updateFormatUi();
      scheduleExport(true);
    });
    els.maxKbInput.addEventListener("input", () => scheduleExport());
    els.qualityRange.addEventListener("input", () => {
      els.qualityValue.textContent = `${Math.round(parseFloat(els.qualityRange.value) * 100)}%`;
      scheduleExport();
    });

    els.downloadBtn.addEventListener("click", downloadResult);

    // Modals
    document.querySelectorAll("[data-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.modal));
    });
    els.modalCloseBtn.addEventListener("click", closeModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.modalBackdrop.hidden) {
        closeModal();
        return;
      }

      // Global Undo / Redo shortcuts (ignore while typing in form inputs)
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || !els.modalBackdrop.hidden) return;
      if (!state.image) return;

      const isMod = e.metaKey || e.ctrlKey;
      if (!isMod) return;
      const key = e.key.toLowerCase();

      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((key === "z" && e.shiftKey) || (key === "y" && e.ctrlKey && !e.metaKey)) {
        e.preventDefault();
        redo();
      }
    });
  }

  // Init
  populatePresets();
  setControlsEnabled(false);
  applyPreset(true);
  bindEvents();
})();
