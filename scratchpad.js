// Công cụ Nháp & Viết trực tiếp lên đề (hỗ trợ Apple Pencil / S-Pen / Bút cảm ứng / Cảm ứng tay / Chuột)
const ScratchpadEngine = (() => {
  const MAX_CANVAS_H = 12000;
  const toolState = { mode: "pen", color: "#1d4ed8", size: 2.5, penOnly: false, annotateActive: false, drawerOpen: false };

  function drawStrokeList(ctx, strokes, width, height) {
    ctx.clearRect(0, 0, width, height);
    strokes.forEach(s => {
      if (!s.points || s.points.length === 0) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (s.mode === "eraser") { ctx.globalCompositeOperation = "destination-out"; ctx.strokeStyle = "rgba(0,0,0,1)"; ctx.lineWidth = s.size * 5.5; }
      else if (s.mode === "highlighter") { ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = "rgba(250, 204, 21, 0.36)"; ctx.lineWidth = s.size * 6.5; }
      else { ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = s.color; ctx.lineWidth = s.size; }
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      if (s.points.length === 1) ctx.lineTo(s.points[0].x + 0.1, s.points[0].y + 0.1);
      else {
        for (let i = 1; i < s.points.length; i++) {
          const prev = s.points[i - 1], curr = s.points[i];
          ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
        }
        const last = s.points[s.points.length - 1];
        ctx.lineTo(last.x, last.y);
      }
      ctx.stroke();
      ctx.restore();
    });
  }

  let inkCanvas = null, inkCtx = null, inkTarget = null, inkStrokesByKey = {}, currentSessionKey = "default";
  function getInkStrokes() { if (!inkStrokesByKey[currentSessionKey]) inkStrokesByKey[currentSessionKey] = []; return inkStrokesByKey[currentSessionKey]; }
  function resizeInkCanvas() {
    if (!inkCanvas || !inkTarget) return;
    const w = Math.max(inkTarget.clientWidth, 300), h = Math.min(Math.max(inkTarget.scrollHeight, 600), MAX_CANVAS_H);
    if (inkCanvas.width !== w || inkCanvas.height !== h) { inkCanvas.width = w; inkCanvas.height = h; inkCanvas.style.width = w + "px"; inkCanvas.style.height = h + "px"; }
    drawStrokeList(inkCtx, getInkStrokes(), inkCanvas.width, inkCanvas.height);
  }

  function bindCanvasDrawing(canvas, ctxGetter, strokesGetter) {
    let drawing = false, activePointerId = null, currentStroke = null;
    function getPoint(e) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) }; }
    canvas.addEventListener("pointerdown", e => {
      if (toolState.penOnly && e.pointerType !== "pen") return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault(); drawing = true; activePointerId = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      const pressureScale = (e.pointerType === "pen" && e.pressure > 0) ? (0.65 + e.pressure * 0.7) : 1;
      currentStroke = { mode: toolState.mode, color: toolState.color, size: toolState.size * pressureScale, points: [getPoint(e)] };
      strokesGetter().push(currentStroke);
      drawStrokeList(ctxGetter(), strokesGetter(), canvas.width, canvas.height);
    });
    canvas.addEventListener("pointermove", e => {
      if (!drawing || e.pointerId !== activePointerId || !currentStroke) return;
      e.preventDefault();
      const events = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [e];
      events.forEach(ev => {
        const pt = getPoint(ev), last = currentStroke.points[currentStroke.points.length - 1];
        if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.5) currentStroke.points.push(pt);
      });
      drawStrokeList(ctxGetter(), strokesGetter(), canvas.width, canvas.height);
    });
    function finishStroke(e) { if (!drawing || e.pointerId !== activePointerId) return; drawing = false; activePointerId = null; currentStroke = null; }
    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
  }

  let padCanvas = null, padCtx = null, padPages = [[]], padPageIdx = 0;
  function resizePadCanvas() {
    if (!padCanvas || !padCanvas.parentElement) return;
    const w = Math.max(padCanvas.parentElement.clientWidth, 300), h = Math.max(padCanvas.parentElement.clientHeight, 360);
    if (padCanvas.width !== w || padCanvas.height !== h) { padCanvas.width = w; padCanvas.height = h; }
    drawStrokeList(padCtx, padPages[padPageIdx], padCanvas.width, padCanvas.height);
  }
  function renderPadPageTabs() {
    const tabsEl = document.getElementById("pad-page-tabs"); if (!tabsEl) return;
    tabsEl.innerHTML = "";
    padPages.forEach((_, idx) => {
      const btn = document.createElement("button"); btn.type = "button";
      btn.className = "pad-page-btn" + (idx === padPageIdx ? " active" : "");
      btn.textContent = `Trang ${idx + 1}`;
      btn.addEventListener("click", () => { padPageIdx = idx; renderPadPageTabs(); resizePadCanvas(); });
      tabsEl.appendChild(btn);
    });
    if (padPages.length < 6) {
      const addBtn = document.createElement("button"); addBtn.type = "button"; addBtn.className = "pad-page-btn pad-page-add"; addBtn.textContent = "+ Trang";
      addBtn.addEventListener("click", () => { padPages.push([]); padPageIdx = padPages.length - 1; renderPadPageTabs(); resizePadCanvas(); });
      tabsEl.appendChild(addBtn);
    }
  }

  function syncToolUI() {
    document.querySelectorAll("[data-draw-tool]").forEach(btn => btn.classList.toggle("active", btn.dataset.drawTool === toolState.mode));
    document.querySelectorAll("[data-draw-color]").forEach(btn => btn.classList.toggle("active", btn.dataset.drawColor === toolState.color && toolState.mode === "pen"));
    document.querySelectorAll("[data-draw-size]").forEach(btn => btn.classList.toggle("active", Number(btn.dataset.drawSize) === toolState.size));
    document.querySelectorAll(".btn-pen-only").forEach(btn => { btn.classList.toggle("active", toolState.penOnly); btn.textContent = toolState.penOnly ? "🖊 Chỉ bút: BẬT" : "🖊 Chỉ bút: TẮT"; });
    const btnAnnotate = document.getElementById("btn-toggle-annotate"), inkToolbar = document.getElementById("ink-toolbar");
    if (btnAnnotate) { btnAnnotate.classList.toggle("btn-annotate-on", toolState.annotateActive); btnAnnotate.textContent = toolState.annotateActive ? "✏️ Đang viết lên đề" : "✏️ Viết lên đề"; }
    if (inkCanvas) { inkCanvas.classList.toggle("active-drawing", toolState.annotateActive); inkCanvas.style.touchAction = (toolState.annotateActive && !toolState.penOnly) ? "none" : "auto"; }
    if (padCanvas) padCanvas.style.touchAction = toolState.penOnly ? "pan-y" : "none";
    if (inkToolbar) inkToolbar.classList.toggle("hidden", !toolState.annotateActive);
  }

  function setSession(sessionKey) { currentSessionKey = sessionKey || "default"; toolState.annotateActive = false; syncToolUI(); setTimeout(resizeInkCanvas, 80); }
  function toggleAnnotate(forceVal) { toolState.annotateActive = typeof forceVal === "boolean" ? forceVal : !toolState.annotateActive; if (toolState.annotateActive) setTimeout(resizeInkCanvas, 30); syncToolUI(); }
  function toggleDrawer(forceVal) {
    const drawer = document.getElementById("scratchpad-drawer"); if (!drawer) return;
    toolState.drawerOpen = typeof forceVal === "boolean" ? forceVal : !toolState.drawerOpen;
    drawer.classList.toggle("hidden", !toolState.drawerOpen);
    if (toolState.drawerOpen) { renderPadPageTabs(); setTimeout(resizePadCanvas, 40); }
  }

  function init() {
    inkTarget = document.querySelector(".main-content"); inkCanvas = document.getElementById("exam-ink-canvas"); padCanvas = document.getElementById("scratchpad-canvas");
    if (inkCanvas && inkTarget) {
      inkCtx = inkCanvas.getContext("2d"); bindCanvasDrawing(inkCanvas, () => inkCtx, getInkStrokes);
      if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => resizeInkCanvas()).observe(inkTarget);
      window.addEventListener("resize", () => { resizeInkCanvas(); if (toolState.drawerOpen) resizePadCanvas(); });
    }
    if (padCanvas) { padCtx = padCanvas.getContext("2d"); bindCanvasDrawing(padCanvas, () => padCtx, () => padPages[padPageIdx]); renderPadPageTabs(); }
    const bAnn = document.getElementById("btn-toggle-annotate"), bPad = document.getElementById("btn-open-scratchpad");
    if (bAnn) bAnn.addEventListener("click", () => toggleAnnotate());
    if (bPad) bPad.addEventListener("click", () => toggleDrawer());
    document.querySelectorAll("[data-draw-tool]").forEach(btn => btn.addEventListener("click", () => { toolState.mode = btn.dataset.drawTool; syncToolUI(); }));
    document.querySelectorAll("[data-draw-color]").forEach(btn => btn.addEventListener("click", () => { toolState.color = btn.dataset.drawColor; toolState.mode = "pen"; syncToolUI(); }));
    document.querySelectorAll("[data-draw-size]").forEach(btn => btn.addEventListener("click", () => { toolState.size = Number(btn.dataset.drawSize); syncToolUI(); }));
    document.querySelectorAll(".btn-pen-only").forEach(btn => btn.addEventListener("click", () => { toolState.penOnly = !toolState.penOnly; syncToolUI(); }));
    const bIU = document.getElementById("btn-ink-undo"), bIC = document.getElementById("btn-ink-clear"), bID = document.getElementById("btn-ink-done");
    if (bIU) bIU.addEventListener("click", () => { getInkStrokes().pop(); drawStrokeList(inkCtx, getInkStrokes(), inkCanvas.width, inkCanvas.height); });
    if (bIC) bIC.addEventListener("click", () => { inkStrokesByKey[currentSessionKey] = []; drawStrokeList(inkCtx, getInkStrokes(), inkCanvas.width, inkCanvas.height); });
    if (bID) bID.addEventListener("click", () => toggleAnnotate(false));
    const bPU = document.getElementById("btn-pad-undo"), bPC = document.getElementById("btn-pad-clear"), bPX = document.getElementById("btn-pad-close"), bPE = document.getElementById("btn-pad-expand");
    if (bPU) bPU.addEventListener("click", () => { padPages[padPageIdx].pop(); drawStrokeList(padCtx, padPages[padPageIdx], padCanvas.width, padCanvas.height); });
    if (bPC) bPC.addEventListener("click", () => { padPages[padPageIdx] = []; drawStrokeList(padCtx, padPages[padPageIdx], padCanvas.width, padCanvas.height); });
    if (bPX) bPX.addEventListener("click", () => toggleDrawer(false));
    if (bPE) bPE.addEventListener("click", () => { const d = document.getElementById("scratchpad-drawer"); if (!d) return; bPE.textContent = d.classList.toggle("expanded") ? "🗗 Thu nhỏ" : "⛶ Phóng to"; setTimeout(resizePadCanvas, 60); });
    syncToolUI();
  }
  return { init, setSession, resizeInkCanvas, toggleAnnotate, toggleDrawer };
})();
