/* Interactive 3D Foldables & Dual-Screen GLB Showcase for NX Redux.
   Lazy-loads local Three.js + GLTFLoader + GLB models only when Android view is active. */
(function () {
  var root = document.getElementById("nx-3d-showcase");
  if (!root) return;

  var home = document.querySelector(".nx-home");
  var booting = false;
  var booted = false;

  // The section has no static fallback images, so say so rather than "Loading…" forever
  function showUnavailable() {
    var badge = root.querySelector(".nx-3d-loading");
    if (badge) {
      badge.hidden = false;
      badge.textContent = "3D preview unavailable in this browser";
    }
  }

  function maybeBoot() {
    if (booted || booting) return;
    if (home && home.dataset.platform !== "mobile") return;
    booting = true;
    var threeUrl = new URL(root.getAttribute("data-three-url"), document.baseURI).href;
    var loaderUrl = new URL(root.getAttribute("data-loader-url"), document.baseURI).href;
    Promise.all([import(threeUrl), import(loaderUrl)])
      .then(function (mods) {
        initScene(mods[0], mods[1].GLTFLoader);
        booted = true;
      })
      .catch(function (err) {
        console.error("NX 3D showcase load error:", err);
        booting = false;
        showUnavailable();
      });
  }

  // Start fetching on the visitor's first scroll (or wheel/touch/key), so the ~4 MB of
  // Three.js + models is ready by the time they reach the section, without competing
  // with the hero's assets on first paint.
  var intentEvents = ["scroll", "wheel", "touchstart", "keydown", "pointerdown"];
  var intentSeen = false;
  function onIntent() {
    intentSeen = true;
    intentEvents.forEach(function (ev) { window.removeEventListener(ev, onIntent, true); });
    maybeBoot();
  }
  intentEvents.forEach(function (ev) {
    window.addEventListener(ev, onIntent, { capture: true, passive: true });
  });

  // The page announces its initial platform on load too; only a later switch should boot
  document.addEventListener("nx:platform", function () { if (intentSeen) maybeBoot(); });
  if ("IntersectionObserver" in window) {
    // Fallback for landing near the section (deep link, restored scroll) with no input yet
    var bootObs = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) maybeBoot();
    }, { rootMargin: "1200px 0px" });
    bootObs.observe(root);
  }
  if (window.scrollY > 0) maybeBoot();

  function remapPlanarUV(geometry, mapUV) {
    var pos = geometry.attributes.position;
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    var dx = (maxX - minX) || 1;
    var dy = (maxY - minY) || 1;
    var uvs = new Float32Array(pos.count * 2);
    for (var j = 0; j < pos.count; j++) {
      var nx = (pos.getX(j) - minX) / dx;
      var ny = (pos.getY(j) - minY) / dy;
      var pair = mapUV(nx, ny);
      uvs[j * 2] = pair[0];
      uvs[j * 2 + 1] = pair[1];
    }
    geometry.setAttribute("uv", new pos.constructor(uvs, 2));
    geometry.attributes.uv.needsUpdate = true;
  }

  function initScene(THREE, GLTFLoader) {
    var canvasWrap = root.querySelector(".nx-3d-canvas-wrap");
    var fallback = root.querySelector(".nx-ds-pair");
    var loadingBadge = root.querySelector(".nx-3d-loading");
    if (!canvasWrap) return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) {
      showUnavailable();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    canvasWrap.appendChild(renderer.domElement);
    root.classList.add("is-3d-ready");
    if (fallback) fallback.hidden = true;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(30, 2.2, 0.1, 100);
    camera.position.set(0, 0.18, 6.2);

    // Studio reflection environment for realistic metallic titanium & satin console finish
    var pmrem = new THREE.PMREMGenerator(renderer);
    var envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x090b0f);
    var p1 = new THREE.Mesh(new THREE.PlaneGeometry(10, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    p1.position.set(-4, 6, 6);
    p1.lookAt(0, 0, 0);
    var p2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), new THREE.MeshBasicMaterial({ color: 0x9beeff }));
    p2.position.set(6, 3, -4);
    p2.lookAt(0, 0, 0);
    var p3 = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), new THREE.MeshBasicMaterial({ color: 0x606b7d }));
    p3.position.set(0, -6, 3);
    p3.lookAt(0, 0, 0);
    envScene.add(p1, p2, p3);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    var keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(-3.5, 5.5, 6.0);
    var rimLight = new THREE.DirectionalLight(0x70ecff, 0.7);
    rimLight.position.set(4.5, 3.0, -4.5);
    var fillLight = new THREE.DirectionalLight(0xa8bbd4, 0.55);
    fillLight.position.set(2.5, -2.8, 4.8);
    scene.add(keyLight, rimLight, fillLight);

    function makeShadowTexture() {
      var c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      var ctx = c.getContext("2d");
      var g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
      g.addColorStop(0, "rgba(0,0,0,0.68)");
      g.addColorStop(0.55, "rgba(0,0,0,0.22)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }

    var shadowTex = makeShadowTexture();
    var stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Emissive screen materials driven by live NX Redux screenshots
    var foldTopMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    var foldBotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    var foldCoverMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    var dsTopMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    var dsBotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    var clearGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.05,
      roughness: 0.07,
      metalness: 0.1,
      clearcoat: 1.0,
      depthWrite: false
    });

    var MODEL_SCALE = 15.2; // 0.16 m real-world width -> ~2.43 scene units (true 1:1 physical scale)

    // Containers & hinge pivots
    var foldWrap = new THREE.Group();
    var foldRig = new THREE.Group();
    var foldOrient = new THREE.Group();
    foldOrient.rotation.z = Math.PI / 2; // Horizontal laptop/clamshell crease
    var foldSpineGroup = new THREE.Group();
    var foldRightPivot = new THREE.Group(); // Becomes TOP half above horizontal crease
    var foldLeftPivot = new THREE.Group();  // Becomes BOTTOM half below horizontal crease
    foldOrient.add(foldSpineGroup, foldRightPivot, foldLeftPivot);
    foldRig.add(foldOrient);
    foldWrap.add(foldRig);

    var foldShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.0),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.72, depthWrite: false })
    );
    foldShadow.rotation.x = -Math.PI / 2;
    foldShadow.position.set(0, -1.24, 0.1);
    foldWrap.add(foldShadow);

    var dsWrap = new THREE.Group();
    var dsRig = new THREE.Group();
    var dsTopPivot = new THREE.Group();
    var dsBotPivot = new THREE.Group();
    dsRig.add(dsTopPivot, dsBotPivot);
    dsWrap.add(dsRig);

    var dsShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.9, 2.1),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.74, depthWrite: false })
    );
    dsShadow.rotation.x = -Math.PI / 2;
    dsShadow.position.set(0, -1.24, 0.14);
    dsWrap.add(dsShadow);

    stageGroup.add(foldWrap, dsWrap);

    // ── TEXTURE LOADING ──────────────────────────────────────────────────
    var statesJson = root.getAttribute("data-states");
    var stateList = [];
    try { stateList = JSON.parse(statesJson || "[]"); } catch (e) {}

    var texLoader = new THREE.TextureLoader();
    var maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    var texCache = {};

    function getTex(url) {
      if (texCache[url]) return texCache[url];
      var tex = texLoader.load(url, function () { requestRender(); });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.generateMipmaps = true;
      texCache[url] = tex;
      return tex;
    }

    var coverUrl = root.getAttribute("data-cover-url");
    if (coverUrl) {
      foldCoverMat.map = getTex(coverUrl);
      foldCoverMat.needsUpdate = true;
    }

    function applyStateTexture(idx) {
      if (!stateList[idx]) return;
      var st = stateList[idx];
      var fTex = getTex(st.fold);
      var dTex = getTex(st.dual);
      foldTopMat.map = fTex;
      foldBotMat.map = fTex;
      dsTopMat.map = dTex;
      dsBotMat.map = dTex;
      foldTopMat.needsUpdate = true;
      foldBotMat.needsUpdate = true;
      dsTopMat.needsUpdate = true;
      dsBotMat.needsUpdate = true;
      requestRender();
    }
    applyStateTexture(0);
    setTimeout(function () {
      stateList.forEach(function (st) { getTex(st.fold); getTex(st.dual); });
    }, 600);

    // ── LOAD GLB MODELS ──────────────────────────────────────────────────
    var gltfLoader = new GLTFLoader();
    var foldUrl = new URL(root.getAttribute("data-fold-glb"), document.baseURI).href;
    var dualUrl = new URL(root.getAttribute("data-dual-glb"), document.baseURI).href;
    var loadedCount = 0;

    function markModelLoaded() {
      loadedCount++;
      if (loadedCount >= 2 && loadingBadge) {
        loadingBadge.hidden = true;
      }
      updateKinematics(1);
      requestRender();
    }

    // 1) Load Samsung Galaxy Z Fold 8 GLB & rig its real central hinge
    gltfLoader.load(foldUrl, function (gltf) {
      var phoneRoot = gltf.scene.children[0] || gltf.scene;
      phoneRoot.updateMatrixWorld(true);

      var craftedFrameMat = new THREE.MeshStandardMaterial({ color: 0x262932, metalness: 0.86, roughness: 0.27 });
      var craftedAccentMat = new THREE.MeshStandardMaterial({ color: 0x1d2028, metalness: 0.88, roughness: 0.24 });
      var obsidianBackMat = new THREE.MeshStandardMaterial({ color: 0x15171d, metalness: 0.32, roughness: 0.44 });

      var children = phoneRoot.children.slice();
      var box = new THREE.Box3();
      var rightInner = new THREE.Group();
      var leftInner = new THREE.Group();
      // Put hinge pivot at inner screen z-plane (+0.0022 m) so halves never intersect when folded shut
      var hingeZ = 0.0022 * MODEL_SCALE;
      foldRightPivot.position.set(0, 0, hingeZ);
      foldLeftPivot.position.set(0, 0, hingeZ);
      rightInner.position.set(0, 0, -hingeZ);
      leftInner.position.set(0, 0, -hingeZ);
      rightInner.scale.setScalar(MODEL_SCALE);
      leftInner.scale.setScalar(MODEL_SCALE);
      foldSpineGroup.scale.setScalar(MODEL_SCALE);
      foldRightPivot.add(rightInner);
      foldLeftPivot.add(leftInner);

      children.forEach(function (child) {
        box.setFromObject(child);
        var minX = box.min.x, maxX = box.max.x;
        var midX = (minX + maxX) * 0.5;
        var isSpine = (minX < -0.0005 && maxX > 0.0005 && maxX < 0.006);
        var isRight = !isSpine && midX >= 0;

        child.traverse(function (node) {
          if (!node.isMesh) return;
          var mName = node.material ? node.material.name : "";
          if (mName === "Frame (Lavender)") {
            node.material = craftedFrameMat;
          } else if (mName === "Frame (Lavender).001") {
            node.material = craftedAccentMat;
          } else if (mName === "Glass back") {
            node.material = obsidianBackMat;
          } else if (mName === "Glass screen") {
            node.material = clearGlassMat;
          } else if (mName === "Screen") {
            node.geometry = node.geometry.clone();
            if (isRight) {
              // Under Rz(+90°): X_world = -vy (1->0 of ny is left->right), Y_world = +vx (0->1 of nx is hinge->top)
              remapPlanarUV(node.geometry, function (nx, ny) {
                return [1 - ny, 0.5 + nx * 0.5];
              });
              node.material = foldTopMat;
            } else {
              // Bottom half: vx runs [-0.0796..0], so nx 0->1 is bottom->hinge
              remapPlanarUV(node.geometry, function (nx, ny) {
                return [1 - ny, nx * 0.5];
              });
              node.material = foldBotMat;
            }
          } else if (mName === "Screen_2") {
            node.geometry = node.geometry.clone();
            remapPlanarUV(node.geometry, function (nx, ny) {
              return [1 - nx, ny];
            });
            node.material = foldCoverMat;
          }
        });

        if (isSpine) {
          foldSpineGroup.add(child);
        } else if (isRight) {
          rightInner.add(child);
        } else {
          leftInner.add(child);
        }
      });

      markModelLoaded();
    });

    // 2) Load New Nintendo 3DS XL GLB & rig its coaxial clamshell hinge
    gltfLoader.load(dualUrl, function (gltf) {
      var topInner = new THREE.Group();
      var botInner = new THREE.Group();
      topInner.scale.setScalar(MODEL_SCALE);
      botInner.scale.setScalar(MODEL_SCALE);
      dsTopPivot.add(topInner);
      dsBotPivot.add(botInner);

      var meshes = [];
      var shellMats = {};

      function greyMaterial(src) {
        var m = src.clone();
        var img = src.map && src.map.image;
        if (img && img.width) {
          var c = document.createElement("canvas");
          c.width = img.width;
          c.height = img.height;
          var ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0);
          var px = ctx.getImageData(0, 0, c.width, c.height);
          var d = px.data;
          for (var i = 0; i < d.length; i += 4) {
            // luminance, lifted so pure red lands on dark grey rather than near-black
            var y = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * 0.55 + 34;
            d[i] = d[i + 1] = d[i + 2] = Math.min(255, y);
          }
          ctx.putImageData(px, 0, 0);
          var tex = src.map.clone();
          tex.image = c;
          tex.needsUpdate = true;
          m.map = tex;
        } else {
          m.map = null;
          m.color.setHex(0x3a3c42);
        }
        m.needsUpdate = true;
        return m;
      }
      gltf.scene.traverse(function (node) {
        if (node.isMesh) meshes.push(node);
      });

      meshes.forEach(function (mesh) {
        var name = mesh.name || (mesh.parent ? mesh.parent.name : "");
        var mName = mesh.material ? mesh.material.name : "";

        // Reset any FBX wrapper transforms: raw mesh space is coaxially hinged at (0,0,0) in meters
        mesh.position.set(0, 0, 0);
        mesh.rotation.set(0, 0, 0);
        mesh.scale.set(1, 1, 1);

        if (mName === "M_Screen_Top") {
          mesh.geometry = mesh.geometry.clone();
          remapPlanarUV(mesh.geometry, function (nx, ny) {
            return [nx, 0.580 + ny * (1.0 - 0.580)];
          });
          mesh.material = dsTopMat;
        } else if (mName === "M_Screen_Bottom") {
          mesh.geometry = mesh.geometry.clone();
          remapPlanarUV(mesh.geometry, function (nx, ny) {
            return [nx, ny * 0.560];
          });
          mesh.material = dsBotMat;
        } else if (mName === "M_Glass") {
          mesh.material = clearGlassMat;
        } else if (mName === "M_Color_Outer" || mName === "M_Color_Inner") {
          // Shell ships red: drop its colour map and repaint it black, keeping the surface detail maps
          var shellMat = shellMats[mName] || (shellMats[mName] = (function (src) {
            var m = src.clone();
            m.map = null;
            m.color.setHex(mName === "M_Color_Outer" ? 0x141519 : 0x0e0f12);
            m.metalness = 0.18;
            m.roughness = mName === "M_Color_Outer" ? 0.38 : 0.55;
            m.needsUpdate = true;
            return m;
          })(mesh.material));
          mesh.material = shellMat;
        } else if (mName === "M_Buttons") {
          // Buttons ship red: greyscale their texture so the printed labels survive
          mesh.material = shellMats[mName] || (shellMats[mName] = greyMaterial(mesh.material));
        }

        if (name.indexOf("_Top") !== -1) {
          topInner.add(mesh);
        } else {
          botInner.add(mesh);
        }
      });

      markModelLoaded();
    });

    // ── POSE, FOCUS & SCROLL-DRIVEN HINGE KINEMATICS ─────────────────────
    var sectionEl = document.getElementById("two-screens") || root;
    var state = {
      openDeg: 45,
      targetOpenDeg: 115,
      focus: "both",
      foldX: -1.24,
      dsX: 1.24,
      foldScale: 1.0,
      dsScale: 1.0,
      orbitYaw: 0,
      orbitPitch: 0.06,
      targetYaw: 0,
      targetPitch: 0.06,
      camZ: 5.5,
      targetCamZ: 5.5
    };

    var focusBtns = Array.prototype.slice.call(root.querySelectorAll("[data-device-focus]"));
    var stateBtns = Array.prototype.slice.call(root.querySelectorAll("[data-shot-idx]"));

    function updateScrollHinge() {
      var rect = sectionEl.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      // Enters near bottom of viewport -> ~22° closed; centered -> ~118° clamshell; scrolled lower -> 180° flat
      var startY = vh * 0.85;
      var endY = -vh * 0.25;
      var t = (startY - rect.top) / (startY - endY);
      t = Math.max(0, Math.min(1, t));
      state.targetOpenDeg = 22 + t * (180 - 22);
      startLoop();
    }

    function setDeviceFocus(mode) {
      state.focus = mode;
      focusBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.deviceFocus === mode ? "true" : "false");
      });
      state.targetYaw = 0;
      state.targetPitch = 0.06;
      state.targetCamZ = mode === "both" ? 5.5 : 4.5;
      startLoop();
    }

    focusBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setDeviceFocus(btn.dataset.deviceFocus);
      });
    });

    stateBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.dataset.shotIdx);
        stateBtns.forEach(function (b, k) { b.classList.toggle("is-active", k === idx); });
        applyStateTexture(idx);
      });
    });

    window.addEventListener("scroll", updateScrollHinge, { passive: true });

    // Pointer / Touch drag to orbit smoothly
    var dragging = false;
    var lastX = 0, lastY = 0;
    canvasWrap.addEventListener("pointerdown", function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvasWrap.classList.add("is-dragging");
      try { canvasWrap.setPointerCapture(e.pointerId); } catch (err) {}
      startLoop();
    });
    canvasWrap.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      state.targetYaw = Math.max(-1.65, Math.min(1.65, state.targetYaw + dx * 0.009));
      state.targetPitch = Math.max(-0.55, Math.min(0.75, state.targetPitch + dy * 0.007));
      startLoop();
    });
    function endDrag() {
      dragging = false;
      canvasWrap.classList.remove("is-dragging");
    }
    canvasWrap.addEventListener("pointerup", endDrag);
    canvasWrap.addEventListener("pointercancel", endDrag);
    canvasWrap.addEventListener("dblclick", function () {
      state.targetYaw = 0;
      state.targetPitch = 0.06;
      startLoop();
    });

    var viewCenter = 0.5;
    var viewHeight = 440;
    var HALF_SPAN = 0.08 * MODEL_SCALE; // ~1.22 scene units per half

    function updateKinematics(dt) {
      var k = Math.min(1, dt * 9.5);
      state.openDeg += (state.targetOpenDeg - state.openDeg) * k;
      state.orbitYaw += (state.targetYaw - state.orbitYaw) * k;
      state.orbitPitch += (state.targetPitch - state.orbitPitch) * k;
      state.camZ += (state.targetCamZ - state.camZ) * k;

      var wantFoldX = state.focus === "fold" ? 0 : (state.focus === "dual" ? -4.0 : -1.24);
      var wantDsX = state.focus === "dual" ? 0 : (state.focus === "fold" ? 4.0 : 1.24);
      var wantFoldS = state.focus === "fold" ? 1.22 : (state.focus === "dual" ? 0.001 : 0.96);
      var wantDsS = state.focus === "dual" ? 1.20 : (state.focus === "fold" ? 0.001 : 0.96);

      state.foldX += (wantFoldX - state.foldX) * k;
      state.dsX += (wantDsX - state.dsX) * k;
      state.foldScale += (wantFoldS - state.foldScale) * k;
      state.dsScale += (wantDsS - state.dsScale) * k;

      foldWrap.visible = state.foldScale > 0.03;
      dsWrap.visible = state.dsScale > 0.03;
      foldWrap.position.x = state.foldX;
      dsWrap.position.x = state.dsX;
      foldWrap.scale.setScalar(state.foldScale);
      dsWrap.scale.setScalar(state.dsScale);

      // Dim inner screens gently as lid closes past 35° (mimics real lid sleep)
      var awake = Math.max(0.06, Math.min(1, (state.openDeg - 18) / 22));
      foldTopMat.color.setScalar(awake);
      foldBotMat.color.setScalar(awake);
      dsTopMat.color.setScalar(awake);
      dsBotMat.color.setScalar(awake);

      // Shared smooth pose curve from 180° flat -> 115° laptop clamshell -> 15° closed
      function computePose(deg) {
        var foldRad = (180 - deg) * Math.PI / 180;
        var flatT = Math.max(0, Math.min(1, (deg - 135) / 45));
        var closeT = Math.max(0, Math.min(1, (95 - deg) / 75));
        var botBase = -1.18 * (1 - flatT) - 0.10 * flatT;
        var botPitch = botBase * (1 - closeT) + (-1.34) * closeT;
        var topPitch = botPitch + foldRad;
        return { foldRad: foldRad, botPitch: botPitch, topPitch: topPitch };
      }

      // 1) Galaxy Z Fold 8 kinematics
      var fp = computePose(state.openDeg);
      foldRightPivot.rotation.y = 0;
      foldLeftPivot.rotation.y = fp.foldRad;
      foldRig.rotation.x = fp.topPitch;
      var fcy = (Math.cos(fp.topPitch) - Math.cos(fp.botPitch)) * (HALF_SPAN * 0.48);
      var fcz = (Math.sin(fp.topPitch) - Math.sin(fp.botPitch)) * (HALF_SPAN * 0.48);
      foldRig.position.set(0, -fcy, -fcz);
      foldRig.rotation.y = state.focus === "both" ? 0.22 : 0.08;

      // 2) New Nintendo 3DS XL kinematics (clamped at 172° physical hinge stop)
      var dp = computePose(Math.min(172, state.openDeg));
      dsTopPivot.rotation.x = 0;
      dsBotPivot.rotation.x = -dp.foldRad;
      dsRig.rotation.x = dp.topPitch;
      var dcy = (Math.cos(dp.topPitch) - Math.cos(dp.botPitch)) * (HALF_SPAN * 0.48);
      var dcz = (Math.sin(dp.topPitch) - Math.sin(dp.botPitch)) * (HALF_SPAN * 0.48);
      dsRig.position.set(0, -dcy, -dcz);
      dsRig.rotation.y = state.focus === "both" ? -0.22 : -0.08;

      stageGroup.rotation.y = state.orbitYaw;
      stageGroup.rotation.x = state.orbitPitch;
      // The scene sits off-centre (see resize), so fit against the room on its narrower side
      var fitAspect = camera.aspect * 2 * Math.min(viewCenter, 1 - viewCenter);
      var fitDivisor = state.focus === "both"
        ? Math.min(1, Math.max(0.54, fitAspect / 1.32))
        : Math.min(1, Math.max(0.68, fitAspect / 1.02));
      // a tall background canvas would blow the devices up; keep them at the size a ~27rem stage gave
      camera.position.z = state.camZ / fitDivisor * Math.max(1, viewHeight / 440) * 1.01;

      return (
        Math.abs(state.targetOpenDeg - state.openDeg) > 0.04 ||
        Math.abs(state.targetYaw - state.orbitYaw) > 0.001 ||
        Math.abs(state.targetPitch - state.orbitPitch) > 0.001 ||
        Math.abs(state.targetCamZ - state.camZ) > 0.004 ||
        Math.abs(wantFoldX - state.foldX) > 0.003 ||
        Math.abs(wantDsX - state.dsX) > 0.003 ||
        dragging
      );
    }

    function resize() {
      var rect = canvasWrap.getBoundingClientRect();
      var w = Math.max(260, Math.floor(rect.width));
      var h = Math.max(240, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      viewHeight = h;
      // --nx-3d-center (0..1) places the models horizontally inside a full-bleed canvas
      var c = parseFloat(getComputedStyle(canvasWrap).getPropertyValue("--nx-3d-center"));
      viewCenter = c > 0 && c < 1 ? c : 0.5;
      if (viewCenter !== 0.5) {
        camera.setViewOffset(w, h, Math.round((0.5 - viewCenter) * w), 0, w, h);
      } else {
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();
      updateKinematics(1);
      requestRender();
    }

    var rafId = 0;
    var inView = true;
    var lastTime = performance.now();
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function tick(now) {
      rafId = 0;
      if (!inView) return;
      var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      var moving = updateKinematics(dt);
      if (!reduceMotion && !dragging) {
        stageGroup.position.y = Math.sin(now * 0.0014) * 0.032;
        moving = true;
      }
      renderer.render(scene, camera);
      if (moving) startLoop();
    }

    function startLoop() {
      if (!rafId && inView) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    function requestRender() {
      startLoop();
    }

    if ("IntersectionObserver" in window) {
      var visObs = new IntersectionObserver(function (entries) {
        inView = entries.some(function (e) { return e.isIntersecting; });
        if (inView) startLoop();
      }, { threshold: 0.02 });
      visObs.observe(root);
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(canvasWrap);
    } else {
      window.addEventListener("resize", resize);
    }

    document.addEventListener("nx:platform", function () {
      if (home && home.dataset.platform === "mobile") {
        setTimeout(resize, 20);
      }
    });

    resize();
    updateScrollHinge();
    updateKinematics(1);
    startLoop();
  }
})();
