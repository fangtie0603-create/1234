(function () {
  "use strict";

  var FALLBACK_QUESTIONS = [
    { id: "1", asker: "雲朵老師", question: "地面上的水受到太陽加熱，變成看不見的水蒸氣，這個過程叫什麼？", optionA: "凝結", optionB: "蒸發", optionC: "降水", optionD: "結冰", answer: "B", hint: "液態的水變成氣體，是水向空氣旅行的開始。", concept: "蒸發：液態水受熱變成水蒸氣。", difficulty: "基礎" },
    { id: "2", asker: "雲朵老師", question: "水蒸氣上升遇到較冷的空氣，變成許多小水滴，這個過程叫什麼？", optionA: "蒸發", optionB: "逕流", optionC: "凝結", optionD: "融化", answer: "C", hint: "雲朵裡有許多小水滴，題目說的是水蒸氣遇冷。", concept: "凝結：水蒸氣遇冷變成小水滴。", difficulty: "基礎" },
    { id: "3", asker: "森林守護者", question: "下雨後，雨水沿著地面流進溪流、河川或湖泊，這種水的移動稱為什麼？", optionA: "地表逕流", optionB: "凝結", optionC: "蒸散", optionD: "蒸發", answer: "A", hint: "水是在地面上流動，不是變成水蒸氣。", concept: "地表逕流：水沿著地面流向低處和水體。", difficulty: "基礎" },
    { id: "4", asker: "森林守護者", question: "森林可以怎樣幫助保護水資源？", optionA: "讓所有雨水立刻蒸發", optionB: "樹根和土壤幫助留住水分", optionC: "把河流變成沙漠", optionD: "讓雨水不能進入土壤", answer: "B", hint: "樹根、落葉和土壤可以減慢水流，讓水留在大地裡。", concept: "森林與土壤能涵養水分、減少沖刷。", difficulty: "基礎" },
    { id: "5", asker: "城市小博士", question: "下列哪一個做法最能節約家庭用水？", optionA: "刷牙時讓水一直流", optionB: "用洗澡收集的水沖馬桶", optionC: "看到漏水卻不處理", optionD: "把垃圾倒進水溝", answer: "B", hint: "想想哪些水還可以再利用，而不是讓水白白流走。", concept: "再利用適合的生活用水，可以減少自來水使用量。", difficulty: "基礎" },
    { id: "6", asker: "城市小博士", question: "發現公園的水龍頭一直漏水，最好的做法是什麼？", optionA: "把水龍頭打開更大", optionB: "用垃圾堵住排水孔", optionC: "通知管理人員修理", optionD: "假裝沒有看見", answer: "C", hint: "及早通知管理人員修理，才能停止乾淨的水浪費。", concept: "發現漏水要通報，及早修理能減少水資源浪費。", difficulty: "基礎" },
    { id: "7", asker: "雲朵老師", question: "下列哪一組都是降水的形式？", optionA: "雨和雪", optionB: "雲和霧", optionC: "河流和湖泊", optionD: "水蒸氣和露水", answer: "A", hint: "降水是從天空落到地面的水，想想雨、雪、冰雹。", concept: "降水包括雨、雪、霰或冰雹等從大氣落下的水。", difficulty: "進階" },
    { id: "8", asker: "雲朵老師", question: "山區的空氣上升後容易形成雲，常見的原因是什麼？", optionA: "空氣上升後膨脹變冷", optionB: "空氣下降後變成河流", optionC: "樹木把雲吃掉", optionD: "太陽把水蒸氣變成石頭", answer: "A", hint: "高度改變會影響溫度，水蒸氣遇冷比較容易凝結。", concept: "上升空氣膨脹冷卻，有利於水蒸氣凝結成雲。", difficulty: "進階" },
    { id: "9", asker: "森林守護者", question: "植物吸收的水，有一部分從葉片散回空氣，這個過程稱為什麼？", optionA: "蒸散作用", optionB: "地震作用", optionC: "沉澱作用", optionD: "降水作用", answer: "A", hint: "植物也會把水送回大氣，名稱和葉片散失水分有關。", concept: "蒸散作用是植物散失水分並參與水循環的過程。", difficulty: "進階" },
    { id: "10", asker: "森林守護者", question: "哪一種方法可以減少大雨沖刷土壤？", optionA: "種植植物保持土壤", optionB: "把山坡的樹都砍掉", optionC: "把垃圾倒在溪邊", optionD: "用水泥蓋住所有土地", answer: "A", hint: "植物的根可以抓住土壤，葉片也能減慢雨滴衝擊。", concept: "植被能固定土壤、減緩雨水沖刷並幫助入滲。", difficulty: "進階" },
    { id: "11", asker: "城市小博士", question: "透水鋪面對城市水資源有什麼好處？", optionA: "讓雨水較容易滲入土壤", optionB: "讓所有雨水變成垃圾", optionC: "阻止地下水補充", optionD: "讓道路永遠積水", answer: "A", hint: "透水的重點是讓水通過地面，而不是全部快速流走。", concept: "透水鋪面可增加雨水入滲，減少地表逕流。", difficulty: "進階" },
    { id: "12", asker: "城市小博士", question: "我們為什麼要一起守護乾淨的水資源？", optionA: "因為水永遠用不完", optionB: "因為乾淨的水有限且生活需要它", optionC: "因為污染可以讓水更乾淨", optionD: "因為水只給植物使用", answer: "B", hint: "人、動物和植物都需要乾淨的水；可使用的水不是無限的。", concept: "乾淨水資源有限，生活與生態都需要共同保護。", difficulty: "進階" }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var state = "title";
  var sceneName = "cloud";
  var questions = FALLBACK_QUESTIONS.slice();
  var completedQuestionIds = new Set();
  var activeQuestionId = null;
  var questionAttempts = {};
  var currentQuestion = null;
  var stageProgress = { cloud: 0, forest: 0, city: 0 };
  var stageQuestionIds = { cloud: ["1", "2"], forest: ["3", "4"], city: ["5", "6"] };
  var stageLabels = { cloud: "雲端起點", forest: "森林河谷", city: "城市水站" };
  var stageAskers = { cloud: "雲朵老師", forest: "森林守護者", city: "城市小博士" };
  var npcPositions = { cloud: { x: 5, z: 0 }, forest: { x: 4, z: -1 }, city: { x: 5, z: 0 } };
  var hintUses = 0;
  var hintPenaltyApplied = false;
  var score = 0;
  var energy = 100;
  var correctCount = 0;
  var answeredCount = 0;
  var muted = false;
  var audioContext = null;
  var keys = {};
  var nearNpc = false;
  var player = null;
  var npcGroup = null;
  var sceneGroup = null;
  var threeScene = null;
  var camera = null;
  var renderer = null;
  var animationId = null;
  var lastTime = 0;
  var transitionBusy = false;
  var routeHintsEnabled = true;
  var cameraMode = "third";
  var cameraYaw = 0;
  var cameraPitch = 0.58;
  var playerHeading = 0;
  var draggingView = false;
  var lastPointerX = 0;
  var lastPointerY = 0;
  var arrowMarker = null;
  var routeArrowMarkers = [];
  var solidObstacles = [];
  var sceneNoticeTimer = null;
  var mapBounds = { minX: -18.8, maxX: 18.8, minZ: -12.2, maxZ: 12.2 };
  var MAPS = {
    cloud: { background: 0x8eddf5, ground: 0x79c57e, path: 0xd8c894, spawn: { x: -16, z: 8 }, npc: { x: 8, z: -4 }, next: { x: 16.5, z: -9 },
      main: [[-17,8],[-13,8],[-10,5],[-6,5],[-3,2],[2,2],[5,-1],[8,-4],[13,-4],[17,-9]],
      branches: [[[-6,5],[-6,9],[-1,10],[3,8]], [[2,2],[5,5],[10,6],[13,3]]], label: "雲端水氣觀測站" },
    forest: { background: 0x96d0a1, ground: 0x438d58, path: 0xb79263, spawn: { x: -16, z: 8 }, npc: { x: 7, z: -5 }, next: { x: 16.5, z: -9 },
      main: [[-17,8],[-13,8],[-11,5],[-7,5],[-4,1],[0,1],[3,-3],[7,-5],[11,-5],[17,-9]],
      branches: [[[-7,5],[-8,1],[-12,-1],[-15,-1]], [[0,1],[2,5],[7,7],[11,5]]], label: "森林涵養河谷" },
    city: { background: 0xeac486, ground: 0xb8a36e, path: 0x555d69, spawn: { x: -16, z: 8 }, npc: { x: 8, z: -4 }, next: { x: 16.5, z: -9 },
      main: [[-17,8],[-13,8],[-11,5],[-7,5],[-4,1],[0,1],[3,-3],[8,-4],[12,-4],[17,-9]],
      branches: [[[-7,5],[-7,9],[-2,10],[2,8]], [[0,1],[3,5],[8,6],[12,5]]], label: "城市雨水再利用站" }
  };

  function showOnly(id) {
    ["title-screen", "instructions-screen", "game-ui", "ending-screen"].forEach(function (screenId) {
      var element = $(screenId);
      if (element) { element.classList.toggle("is-hidden", screenId !== id); }
    });
  }

  function hideModal(id) { var element = $(id); if (element) { element.classList.add("is-hidden"); } }
  function showModal(id) { var element = $(id); if (element) { element.classList.remove("is-hidden"); } }

  function setState(next) {
    state = next;
    if (next === "title" || next === "instructions") { showOnly(next === "title" ? "title-screen" : "instructions-screen"); return; }
    if (["cloud", "forest", "city"].indexOf(next) >= 0) {
      sceneName = next;
      showOnly("game-ui");
      hideModal("question-modal"); hideModal("feedback-layer"); hideModal("help-overlay");
      buildScene(sceneName); updateHud(); showSceneNotice(stageLabels[sceneName] + "｜沿著發光箭頭找到任務目標");
      return;
    }
    if (next === "success" || next === "failure") { showOnly("ending-screen"); hideModal("question-modal"); hideModal("feedback-layer"); hideModal("help-overlay"); updateEnding(next); }
  }

  function updateStageProgress() {
    Object.keys(stageQuestionIds).forEach(function (stage) {
      stageProgress[stage] = stageQuestionIds[stage].filter(function (id) { return completedQuestionIds.has(String(id)); }).length;
    });
  }

  function updateHud() {
    updateStageProgress();
    var scene = $("scene-name"); var scoreEl = $("score-value"); var energyEl = $("energy-value"); var mission = $("mission-text"); var dialogue = $("dialogue-text");
    if (scene) { scene.textContent = stageLabels[sceneName] || sceneName; }
    if (scoreEl) { scoreEl.textContent = String(score); }
    if (energyEl) { energyEl.textContent = "💧".repeat(Math.max(0, Math.ceil(energy / 20))); }
    var progress = stageProgress[sceneName] || 0;
    if (mission) { mission.textContent = progress >= 2 ? stageAskers[sceneName] + "：已完成，可前往下一關" : stageAskers[sceneName] + "：" + progress + "／2 題已完成"; }
    if (dialogue) { dialogue.textContent = progress >= 2 ? "這一關的兩個固定題目都完成了！" : "請接近發光的" + stageAskers[sceneName] + "，完成兩題學習任務。"; }
    updateRouteArrows();
  }

  function setLoadStatus(text) { var element = $("data-notice"); if (element) { element.textContent = text; element.classList.remove("is-hidden"); } }

  function parseCSV(text) {
    var rows = [], row = [], cell = "", quoted = false;
    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i], next = text[i + 1];
      if (ch === '"' && quoted && next === '"') { cell += '"'; i += 1; continue; }
      if (ch === '"') { quoted = !quoted; continue; }
      if (ch === "," && !quoted) { row.push(cell); cell = ""; continue; }
      if ((ch === "\n" || ch === "\r") && !quoted) {
        if (ch === "\r" && next === "\n") { i += 1; }
        row.push(cell); cell = "";
        if (row.some(function (value) { return value.trim() !== ""; })) { rows.push(row); }
        row = []; continue;
      }
      cell += ch;
    }
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    if (!rows.length) { return []; }
    var headers = rows[0].map(function (header) { return header.replace(/^\uFEFF/, "").trim(); });
    return rows.slice(1).map(function (values) {
      var item = {}; headers.forEach(function (header, index) { item[header] = (values[index] || "").trim(); }); return item;
    }).filter(function (item) { return item.id && item.question; });
  }

  function loadQuestions() {
    return fetch("./data/questions.csv", { cache: "no-store" }).then(function (response) {
      if (!response.ok) { throw new Error("HTTP " + response.status); }
      return response.text();
    }).then(function (text) {
      var parsed = parseCSV(text);
      if (parsed.length < 12) { throw new Error("題庫不足 12 題"); }
      questions = parsed; setLoadStatus("題庫已載入 12 題。");
    }).catch(function (error) {
      questions = FALLBACK_QUESTIONS.slice(); setLoadStatus("題庫讀取失敗，已使用內建備援題庫。");
      if (window.console) { console.warn("questions.csv 載入失敗：", error); }
    });
  }

  function createAudio() {
    if (muted) { return null; }
    try {
      if (!audioContext) { audioContext = new (window.AudioContext || window.webkitAudioContext)(); }
      if (audioContext.state === "suspended") { audioContext.resume(); }
      return audioContext;
    } catch (error) { return null; }
  }
  function tone(frequency, duration, type, volume, delay) {
    var context = createAudio(); if (!context) { return; }
    var oscillator = context.createOscillator(), gain = context.createGain(), start = context.currentTime + (delay || 0);
    oscillator.type = type || "sine"; oscillator.frequency.value = frequency; gain.gain.setValueAtTime(0.0001, start); gain.gain.exponentialRampToValueAtTime(volume || .06, start + .01); gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(start); oscillator.stop(start + duration + .02);
  }
  function clickSound() { tone(440, .06, "sine", .035, 0); }
  function correctSound() { tone(523, .15, "sine", .08, 0); tone(659, .17, "sine", .07, .12); tone(784, .24, "sine", .06, .25); }
  function wrongSound() { tone(220, .2, "square", .05, 0); tone(165, .25, "square", .04, .15); }

  function resetGame() {
    completedQuestionIds.clear();
    activeQuestionId = null;
    questionAttempts = {};
    currentQuestion = null;
    stageProgress = { cloud: 0, forest: 0, city: 0 };
    score = 0; energy = 100; correctCount = 0; answeredCount = 0;
    hintUses = 0; hintPenaltyApplied = false; transitionBusy = false;
    setState("cloud");
  }

  function initThree() {
    if (!window.THREE) { setLoadStatus("three.js 載入失敗，請確認網路連線。"); return false; }
    var canvas = $("game-canvas"); if (!canvas) { return false; }
    try {
      threeScene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(55, 1, .1, 200);
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true }); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.shadowMap.enabled = true;
      sceneGroup = new THREE.Group(); threeScene.add(sceneGroup);
      threeScene.add(new THREE.HemisphereLight(0xffffff, 0x42617a, 1.8));
      var sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(10, 18, 8); sun.castShadow = true; threeScene.add(sun);
      window.addEventListener("resize", resizeRenderer); resizeRenderer();
      if (!animationId) { animationId = requestAnimationFrame(animate); }
      return true;
    } catch (error) { setLoadStatus("3D 畫面無法啟動，請使用支援 WebGL 的瀏覽器。"); return false; }
  }

  function resizeRenderer() {
    if (!renderer || !camera) { return; }
    var canvas = $("game-canvas"); var width = canvas.clientWidth || window.innerWidth; var height = canvas.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false); camera.aspect = width / Math.max(height, 1); camera.updateProjectionMatrix();
  }
  function mat(color, emissive) { return new THREE.MeshStandardMaterial({ color: color, roughness: .78, metalness: .04, emissive: emissive || 0, emissiveIntensity: emissive ? .35 : 0 }); }
  function addMesh(geometry, material, x, y, z, parent) { var mesh = new THREE.Mesh(geometry, material); mesh.position.set(x || 0, y || 0, z || 0); mesh.castShadow = true; mesh.receiveShadow = true; (parent || sceneGroup).add(mesh); return mesh; }
  function addCloud(x, y, z, scale, parent) {
    var group = new THREE.Group(); [[0, 0, 0, 1.05], [.9, .2, 0, .75], [-.9, .15, 0, .75], [0, .35, .3, .72]].forEach(function (p) { addMesh(new THREE.SphereGeometry(p[3], 16, 12), mat(0xffffff), p[0], p[1], p[2], group); });
    group.position.set(x, y, z); group.scale.setScalar(scale || 1); (parent || sceneGroup).add(group);
  }
  function addTree(x, z, scale) {
    var group = new THREE.Group(); addMesh(new THREE.CylinderGeometry(.22, .32, 1.7, 8), mat(0x70452b), 0, .85, 0, group); addMesh(new THREE.ConeGeometry(1.15, 2.7, 9), mat(0x237a4b), 0, 2.25, 0, group); addMesh(new THREE.ConeGeometry(.85, 2.1, 9), mat(0x31965b), 0, 3.45, 0, group); group.position.set(x, 0, z); group.scale.setScalar(scale || 1); sceneGroup.add(group);
  }
  function addBuilding(x, z, height, color, parent) {
    var group = new THREE.Group();
    addMesh(new THREE.BoxGeometry(2.2, height, 2.2), mat(color), 0, height / 2, 0, group);
    addMesh(new THREE.BoxGeometry(2.3, .18, 2.3), mat(0x39404e), 0, height + .12, 0, group);
    [-.7, .7].forEach(function (offset) { addMesh(new THREE.BoxGeometry(.28, .42, .05), mat(0xfce8a7, 0xe5a72c), offset, height * .58, -1.13, group); });
    group.position.set(x, 0, z); (parent || sceneGroup).add(group);
    solidObstacles.push({ x: x, z: z, radius: 1.5 });
    return group;
  }
  function createPathSegment(a, b, width, material, y, parent) {
    var dx = b[0] - a[0], dz = b[1] - a[1], length = Math.sqrt(dx * dx + dz * dz);
    var mesh = addMesh(new THREE.BoxGeometry(width || 2.3, .12, length), material || mat(0xd8c894), (a[0] + b[0]) / 2, y || .04, (a[1] + b[1]) / 2, parent || sceneGroup);
    mesh.rotation.y = Math.atan2(dx, dz); return mesh;
  }
  function createRoute(points, material, width, parent) {
    for (var i = 0; i < points.length - 1; i += 1) { createPathSegment(points[i], points[i + 1], width, material, .05, parent); }
  }
  function createArrowMarker(position, target, color, scale, parent) {
    var group = new THREE.Group();
    var shaft = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, 1.2, 10), new THREE.MeshBasicMaterial({ color: color || 0xffe05b }));
    var head = new THREE.Mesh(new THREE.ConeGeometry(.28, .62, 4), new THREE.MeshBasicMaterial({ color: color || 0xffe05b }));
    shaft.position.y = .62; head.position.y = 1.46; group.add(shaft); group.add(head);
    group.position.set(position[0], .18, position[1]); group.rotation.y = Math.atan2(target[0] - position[0], target[1] - position[1]); group.scale.setScalar(scale || 1);
    group.userData.baseY = .18; group.userData.pulse = Math.random() * Math.PI * 2;
    (parent || sceneGroup).add(group); routeArrowMarkers.push(group); return group;
  }
  function createLandmark(name, x, z, color, kind) {
    var group = new THREE.Group();
    var ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, .08, 10, 32), new THREE.MeshBasicMaterial({ color: color || 0xffd75e }));
    ring.rotation.x = Math.PI / 2; ring.position.y = .08; group.add(ring);
    if (kind === "tower") {
      addMesh(new THREE.CylinderGeometry(.5, .75, 3.2, 10), mat(color || 0xffd75e, color || 0xffd75e), 0, 1.6, 0, group);
      addMesh(new THREE.ConeGeometry(.8, 1.1, 6), mat(0xffffff), 0, 3.8, 0, group);
    } else if (kind === "bridge") {
      addMesh(new THREE.BoxGeometry(4.5, .35, 1.7), mat(0x8b5a36), 0, .55, 0, group);
      [-1.7, 0, 1.7].forEach(function (x) { addMesh(new THREE.CylinderGeometry(.12, .12, 1.6, 8), mat(0x5a3826), x, -.1, 0, group); });
    } else {
      addMesh(new THREE.CylinderGeometry(.65, .8, 2.6, 8), mat(color || 0xffd75e, color || 0xffd75e), 0, 1.3, 0, group);
      addMesh(new THREE.SphereGeometry(.85, 16, 10), mat(0xffffff, color || 0xffd75e), 0, 2.8, 0, group);
    }
    group.position.set(x, 0, z); group.add(labelSprite(name)); sceneGroup.add(group); return group;
  }
  function addRock(x, z, scale, color) {
    var rock = addMesh(new THREE.DodecahedronGeometry(scale || .7, 0), mat(color || 0x697783), x, (scale || .7) * .55, z);
    rock.rotation.set(Math.random(), Math.random(), Math.random()); solidObstacles.push({ x: x, z: z, radius: (scale || .7) * 1.1 }); return rock;
  }
  function addLamp(x, z) {
    addMesh(new THREE.CylinderGeometry(.06, .09, 2.1, 8), mat(0x313b49), x, 1.05, z);
    addMesh(new THREE.SphereGeometry(.18, 12, 8), mat(0xfff0a8, 0xffd24d), x, 2.2, z);
  }
  function addHouse(x, z, color) {
    addBuilding(x, z, 2.8, color); var roof = addMesh(new THREE.ConeGeometry(1.7, .9, 4), mat(0x9d4f46), x, 3.25, z); roof.rotation.y = Math.PI / 4;
  }
  function addBoundary() {
    [[0,-13,39,.45],[0,13,39,.45],[-19,0,.45,26],[19,0,.45,26]].forEach(function (item) { addMesh(new THREE.BoxGeometry(item[2], 1.1, item[3]), mat(0x29465e), item[0], .5, item[1]); });
  }
  function addRiver(points, width, color) {
    for (var i = 0; i < points.length - 1; i += 1) { createPathSegment(points[i], points[i + 1], width || 2.4, mat(color || 0x4bbbe5), .08); }
  }
  function clearRouteMarkers() { routeArrowMarkers.forEach(function (marker) { if (marker.parent) { marker.parent.remove(marker); } }); routeArrowMarkers = []; arrowMarker = null; }
  function getRouteTarget() { var progress = stageProgress[sceneName] || 0; return progress < 2 ? [MAPS[sceneName].npc.x, MAPS[sceneName].npc.z] : [MAPS[sceneName].next.x, MAPS[sceneName].next.z]; }
  function updateRouteArrows() {
    if (!sceneGroup) { return; } clearRouteMarkers(); var points = MAPS[sceneName].main, target = getRouteTarget();
    for (var i = 1; i < points.length - 1; i += 2) { createArrowMarker(points[i], target, sceneName === "city" ? 0xffea75 : 0x8ffff4, .9); }
    arrowMarker = createArrowMarker([player ? player.position.x : points[0][0], player ? player.position.z : points[0][1]], target, 0xfff29a, 1.15);
    routeArrowMarkers.forEach(function (marker) { marker.visible = routeHintsEnabled; });
  }
  function showSceneNotice(text) {
    var notice = $("scene-notice"); if (!notice) { return; } notice.textContent = text; notice.classList.remove("is-hidden"); clearTimeout(sceneNoticeTimer);
    sceneNoticeTimer = setTimeout(function () { notice.classList.add("is-hidden"); }, 3200);
  }
  function updateRouteButton() {
    var button = $("route-toggle-button"); if (button) { button.textContent = routeHintsEnabled ? "路線提示：開" : "路線提示：關"; button.setAttribute("aria-pressed", routeHintsEnabled ? "true" : "false"); }
    var status = $("route-status"); if (status) { status.textContent = routeHintsEnabled ? "開" : "關"; }
  }
  function setRouteHintsEnabled(enabled) { routeHintsEnabled = !!enabled; updateRouteButton(); routeArrowMarkers.forEach(function (marker) { marker.visible = routeHintsEnabled; }); }
  function setCameraMode(mode) { cameraMode = mode === "first" ? "first" : "third"; if (player) { player.visible = cameraMode !== "first"; } updateViewButtons(); updateHud(); }
  function updateViewButtons() {
    var first = $("view-first-button"), third = $("view-third-button"), current = $("camera-status");
    if (first) { first.classList.toggle("is-selected", cameraMode === "first"); } if (third) { third.classList.toggle("is-selected", cameraMode === "third"); }
    if (current) { current.textContent = cameraMode === "first" ? "第一人稱" : "第三人稱"; }
  }
  function updateCameraFollow(delta) {
    if (!camera || !player) { return; } var target = new THREE.Vector3(player.position.x, 1.0, player.position.z);
    if (cameraMode === "first") {
      var forward = new THREE.Vector3(Math.sin(playerHeading + cameraYaw), .18 + cameraPitch * .12, Math.cos(playerHeading + cameraYaw));
      camera.position.lerp(new THREE.Vector3(player.position.x + forward.x * .25, 1.25, player.position.z + forward.z * .25), .16);
      camera.lookAt(new THREE.Vector3(player.position.x + forward.x * 8, 1.15 + cameraPitch, player.position.z + forward.z * 8));
    } else {
      var behind = new THREE.Vector3(Math.sin(playerHeading + cameraYaw) * 8.8, 6.4 + cameraPitch * 3, Math.cos(playerHeading + cameraYaw) * 8.8);
      camera.position.lerp(new THREE.Vector3(player.position.x - behind.x, behind.y, player.position.z - behind.z), .1); camera.lookAt(target.x, target.y, target.z);
    }
  }
  function labelSprite(text) {
    var canvas = document.createElement("canvas"); canvas.width = 512; canvas.height = 128; var context = canvas.getContext("2d"); context.fillStyle = "rgba(7,31,52,.9)"; context.fillRect(4, 4, 504, 120); context.strokeStyle = "#ffdf57"; context.lineWidth = 7; context.strokeRect(5, 5, 502, 118); context.fillStyle = "#fff"; context.font = "bold 36px sans-serif"; context.textAlign = "center"; context.textBaseline = "middle"; context.fillText(text, 256, 65); var sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true })); sprite.scale.set(3.8, .95, 1); sprite.position.y = 4; return sprite;
  }
  function clearScene() { if (!sceneGroup) { return; } while (sceneGroup.children.length) { var child = sceneGroup.children.pop(); child.traverse(function (object) { if (object.geometry) { object.geometry.dispose(); } if (object.material) { if (object.material.map) { object.material.map.dispose(); } object.material.dispose(); } }); } }
  function addNpc(stage) {
    var position = MAPS[stage].npc; npcGroup = new THREE.Group(); var ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, .08, 12, 48), new THREE.MeshBasicMaterial({ color: 0xffdf57 })); ring.rotation.x = Math.PI / 2; ring.position.y = .08; npcGroup.add(ring);
    if (stage === "cloud") { addCloud(0, 2.8, 0, .85, npcGroup); addMesh(new THREE.SphereGeometry(.5, 18, 12), mat(0xffcf60, 0xff8b00), 0, 2.6, 0, npcGroup); }
    if (stage === "forest") { addMesh(new THREE.ConeGeometry(.65, 1.35, 8), mat(0x2d9d62, 0x0b4a2d), 0, 2.2, 0, npcGroup); addMesh(new THREE.SphereGeometry(.42, 16, 12), mat(0xf0b178), 0, 3.15, 0, npcGroup); }
    if (stage === "city") { addMesh(new THREE.BoxGeometry(1.1, 1.25, .8), mat(0x5b7cc8, 0x182e66), 0, 1.65, 0, npcGroup); addMesh(new THREE.SphereGeometry(.43, 16, 12), mat(0xf0b178), 0, 2.55, 0, npcGroup); }
    npcGroup.position.set(position.x, 0, position.z); npcGroup.add(labelSprite(stageAskers[stage])); sceneGroup.add(npcGroup);
  }
  function addPlayer() { player = new THREE.Group(); var body = addMesh(new THREE.SphereGeometry(.62, 24, 18), mat(0x4dc9f6, 0x0c7da8), 0, .8, 0, player); body.scale.y = 1.25; addMesh(new THREE.ConeGeometry(.62, .9, 24), mat(0x4dc9f6, 0x0c7da8), 0, 1.45, 0, player); var spawn = MAPS[sceneName].spawn; player.position.set(spawn.x, .1, spawn.z); sceneGroup.add(player); }

  function createCloudMap() {
    var data = MAPS.cloud, routeMaterial = mat(data.path);
    addMesh(new THREE.PlaneGeometry(38, 26), mat(data.ground), 0, -.15, 0).rotation.x = -Math.PI / 2;
    createRoute(data.main, routeMaterial, 2.6); data.branches.forEach(function (branch) { createRoute(branch, routeMaterial, 2.1); });
    addRiver([[-18,-9],[-12,-9],[-7,-11],[-2,-10],[4,-11],[10,-10],[18,-11]], 2.6, 0x49b6e4);
    [-15,-9,-3,9,15].forEach(function (x, i) { addCloud(x, 6 + (i % 2), -5 + (i % 3) * 3, 1.1); });
    [-14,-8,0,6,14].forEach(function (x, i) { addRock(x, i % 2 ? -5 : 10, .6 + (i % 3) * .18, 0xb1c4cf); });
    createLandmark("雲塔", -2, 8, 0xffe477, "tower"); createLandmark("彩虹橋", 4, -8, 0xffc76a, "bridge"); addBoundary();
  }
  function createForestMap() {
    var data = MAPS.forest, routeMaterial = mat(data.path);
    addMesh(new THREE.PlaneGeometry(38, 26), mat(data.ground), 0, -.15, 0).rotation.x = -Math.PI / 2;
    createRoute(data.main, routeMaterial, 2.7); data.branches.forEach(function (branch) { createRoute(branch, routeMaterial, 2.0); });
    addRiver([[-17,-8],[-12,-6],[-8,-8],[-4,-7],[1,-9],[7,-8],[12,-10],[18,-8]], 2.8, 0x379bd0);
    [[-15,-3],[-12,3],[-9,-9],[-5,10],[0,-5],[4,9],[10,1],[14,8],[16,-1],[-2,11]].forEach(function (p, i) { addTree(p[0], p[1], .8 + (i % 3) * .17); });
    [[-17,1],[-13,-6],[-9,10],[-3,-4],[2,8],[8,8],[12,2],[16,5]].forEach(function (p, i) { addRock(p[0], p[1], .55 + (i % 2) * .3, 0x667967); });
    createLandmark("古樹瞭望台", -2, 8, 0xffe58a, "tower"); createLandmark("溪流木橋", 4, -8, 0xffbd72, "bridge"); addBoundary();
  }
  function createCityMap() {
    var data = MAPS.city, routeMaterial = mat(data.path);
    addMesh(new THREE.PlaneGeometry(38, 26), mat(data.ground), 0, -.15, 0).rotation.x = -Math.PI / 2;
    createRoute(data.main, routeMaterial, 3.0); data.branches.forEach(function (branch) { createRoute(branch, routeMaterial, 2.2); });
    addMesh(new THREE.BoxGeometry(38, .16, 2.2), mat(0x3e9fc1), 0, .1, -10);
    [-15,-10,-5,0,5,10,15].forEach(function (x) { addLamp(x, -1.2); });
    [[-15,-4,3.5,0xd87062],[-10,5,4.7,0x6688c9],[-5,-5,3.1,0xd9a84f],[1,8,4.5,0x9d70b4],[7,7,3.3,0x5da58b],[13,3,5.2,0xd37568],[15,-1,3.8,0x6688c9]].forEach(function (b) { addHouse(b[0], b[1], b[3]); });
    createLandmark("雨水花園", -2, 8, 0xffdc6d, "tower"); createLandmark("回收水橋", 4, -8, 0xffbd72, "bridge"); addBoundary();
  }
  function addCommonRouteMarkers() { var data = MAPS[sceneName]; createLandmark(data.label, data.main[3][0], data.main[3][1], 0x8ffff4, "tower"); updateRouteArrows(); }
  function buildScene(stage) {
    if (!threeScene || !sceneGroup) { return; } clearScene(); solidObstacles = []; clearRouteMarkers();
    var data = MAPS[stage]; threeScene.background = new THREE.Color(data.background); threeScene.fog = new THREE.Fog(data.background, 24, 70);
    if (stage === "cloud") { createCloudMap(); } if (stage === "forest") { createForestMap(); } if (stage === "city") { createCityMap(); }
    addNpc(stage); addPlayer(); addCommonRouteMarkers(); updateViewButtons(); updateRouteButton(); showInteraction(false); cameraYaw = 0; cameraPitch = .58; playerHeading = 0; updateCameraFollow(.016);
  }
  function animate(time) {
    animationId = requestAnimationFrame(animate); var delta = Math.min((time - lastTime) / 1000 || .016, .05); lastTime = time;
    if (player && STAGES.indexOf(state) >= 0) { movePlayer(delta); updateCameraFollow(delta); }
    routeArrowMarkers.forEach(function (marker, index) { marker.rotation.y += delta * (index % 2 ? -.7 : .7); marker.position.y = marker.userData.baseY + Math.sin(time * .004 + marker.userData.pulse) * .12; });
    if (npcGroup) { npcGroup.rotation.y += delta * .5; }
    if (renderer && threeScene && camera) { renderer.render(threeScene, camera); }
  }
  function isBlocked(x, z) {
    if (x < mapBounds.minX || x > mapBounds.maxX || z < mapBounds.minZ || z > mapBounds.maxZ) { return true; }
    return solidObstacles.some(function (obstacle) { var dx = x - obstacle.x, dz = z - obstacle.z; return dx * dx + dz * dz < Math.pow(obstacle.radius + .55, 2); });
  }
  function movePlayer(delta) {
    if (!player || state === "help" || state === "question" || state === "feedback") { return; }
    var dx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0);
    var dz = (keys.ArrowDown || keys.KeyS ? 1 : 0) - (keys.ArrowUp || keys.KeyW ? 1 : 0);
    if (dx || dz) {
      var length = Math.sqrt(dx * dx + dz * dz); dx /= length; dz /= length; playerHeading = Math.atan2(dx, dz);
      var speed = 5.4 * delta, nextX = player.position.x + dx * speed, nextZ = player.position.z + dz * speed;
      if (!isBlocked(nextX, player.position.z)) { player.position.x = nextX; } if (!isBlocked(player.position.x, nextZ)) { player.position.z = nextZ; }
      player.rotation.y = playerHeading; if (arrowMarker) { arrowMarker.position.x = player.position.x; arrowMarker.position.z = player.position.z; }
    }
    var p = MAPS[sceneName].npc, distance = Math.sqrt(Math.pow(player.position.x - p.x, 2) + Math.pow(player.position.z - p.z, 2)); showInteraction(distance < 3.0 && stageProgress[sceneName] < 2);
    if (stageProgress[sceneName] >= 2) { var next = MAPS[sceneName].next, portalDistance = Math.sqrt(Math.pow(player.position.x - next.x, 2) + Math.pow(player.position.z - next.z, 2)); if (portalDistance < 2.2 && !transitionBusy && sceneName !== "city") { transitionToNextStage(); } if (portalDistance < 2.2 && !transitionBusy && sceneName === "city") { setState("success"); } }
  }
  function showInteraction(show) { nearNpc = show; var prompt = $("interaction-prompt"); if (prompt) { prompt.classList.toggle("is-hidden", !show); } var text = $("interaction-text"); if (text && show) { text.textContent = stageAskers[sceneName] + "在這裡！按 Enter 或點擊開始答題"; } }

  function findQuestion(id) { return questions.find(function (question) { return String(question.id) === String(id); }) || FALLBACK_QUESTIONS.find(function (question) { return String(question.id) === String(id); }); }
  function selectQuestionForStage() {
    var available = (stageQuestionIds[sceneName] || []).filter(function (id) { return !completedQuestionIds.has(String(id)); });
    if (!available.length) { return null; }
    return findQuestion(available[0]);
  }
  function getQuestionForOpen() {
    if (activeQuestionId && !completedQuestionIds.has(String(activeQuestionId))) { return findQuestion(activeQuestionId); }
    var selected = selectQuestionForStage();
    if (selected) { activeQuestionId = String(selected.id); questionAttempts[activeQuestionId] = questionAttempts[activeQuestionId] || 0; }
    return selected;
  }
  function renderQuestion() {
    var options = $("answer-options"); if (!options || !currentQuestion) { return; } options.innerHTML = "";
    ["A", "B", "C", "D"].forEach(function (letter) { var button = document.createElement("button"); button.type = "button"; button.className = "answer-button"; button.innerHTML = '<span class="answer-key">' + letter + "</span>" + (currentQuestion["option" + letter] || ""); button.addEventListener("click", function () { answerQuestion(letter); }); options.appendChild(button); });
  }
  function openQuestion() {
    if (!nearNpc || state === "question" || state === "feedback" || stageProgress[sceneName] >= 2) { return; }
    var previousActiveId = activeQuestionId;
    var selected = getQuestionForOpen(); if (!selected) { updateHud(); return; }
    if (previousActiveId !== String(selected.id)) { hintUses = 0; hintPenaltyApplied = false; }
    currentQuestion = selected; state = "question"; showModal("question-modal");
    var asker = $("question-asker"), title = $("question-title"), count = $("question-count"), hint = $("hint-box"), hintCount = $("hint-count-text");
    if (asker) { asker.textContent = selected.asker || stageAskers[sceneName]; } if (title) { title.textContent = selected.question; } if (count) { count.textContent = "題號 " + selected.id + "｜第 " + (stageProgress[sceneName] + 1) + "／2 題"; } if (hint) { hint.textContent = ""; hint.classList.add("is-hidden"); } if (hintCount) { hintCount.textContent = "本題提示 " + hintUses + "/3"; }
    renderQuestion(); clickSound();
  }
  function closeQuestion() { hideModal("question-modal"); currentQuestion = null; activeQuestionId = null; hintUses = 0; hintPenaltyApplied = false; state = sceneName; updateHud(); }
  function useHint() {
    if (state !== "question" || !currentQuestion || hintUses >= 3) { return; } hintUses += 1;
    var hint = $("hint-box"), count = $("hint-count-text"); if (hint) { hint.textContent = hintUses === 1 ? currentQuestion.hint : hintUses === 2 ? "先排除和題目現象不同的選項，再比較剩下的答案。" : "線索都在題目和選項裡，請慢慢思考。"; hint.classList.remove("is-hidden"); }
    if (hintUses === 1 && !hintPenaltyApplied) { score = Math.max(0, score - 2); energy = Math.max(0, energy - 3); hintPenaltyApplied = true; updateHud(); } if (count) { count.textContent = "本題提示 " + hintUses + "/3"; }
  }
  function closeQuestionModalOnly() { hideModal("question-modal"); }
  function answerQuestion(letter) {
    if (state !== "question" || !currentQuestion || !activeQuestionId) { return; }
    var questionId = String(activeQuestionId), right = String(letter).toUpperCase() === String(currentQuestion.answer).toUpperCase(); questionAttempts[questionId] = (questionAttempts[questionId] || 0) + 1; answeredCount += 1;
    if (right) {
      completedQuestionIds.add(questionId); activeQuestionId = null; currentQuestion = null; correctCount += 1; score += hintPenaltyApplied ? 8 : 10; energy = Math.min(100, energy + 8); updateStageProgress(); correctSound(); closeQuestionModalOnly(); showFeedback(true, "答對了！", "你完成題號 " + questionId + "。" + (stageProgress[sceneName] >= 2 ? stageAskers[sceneName] + "：2／2 題已完成，可前往下一關。" : stageAskers[sceneName] + "：" + stageProgress[sceneName] + "／2 題已完成，還有另一題等你挑戰。"), currentStageDone());
    } else {
      score = Math.max(0, score - 5); energy = Math.max(0, energy - 12); wrongSound(); closeQuestionModalOnly(); if (energy <= 0) { setState("failure"); return; } showFeedback(false, "再想一想", "這是題號 " + questionId + "，答錯後會保留同一題；按「返回題目」可重新嘗試，不會抽換成新題。", false);
    }
    updateHud();
  }
  function currentStageDone() { updateStageProgress(); return stageProgress[sceneName] >= 2; }
  function showFeedback(correct, title, message, stageDone) {
    state = "feedback"; var card = $("feedback-card"), icon = $("feedback-icon"), kicker = $("feedback-kicker"), titleEl = $("feedback-title"), messageEl = $("feedback-message"), concept = $("feedback-concept"), button = $("feedback-continue-button");
    showModal("feedback-layer"); if (card) { card.className = "feedback-card glass-card " + (correct ? "is-correct" : "is-wrong"); } if (icon) { icon.textContent = correct ? "🎉" : "💡"; } if (kicker) { kicker.textContent = correct ? "答對了！" : "同一題再試一次"; } if (titleEl) { titleEl.textContent = title; } if (messageEl) { messageEl.textContent = message; } if (concept) { concept.textContent = correct && currentQuestion === null ? "答對的題目已加入 completedQuestionIds，之後不會再次出現。" : "請保留 activeQuestionId，讀提示後重新比較選項。"; } if (button) { button.textContent = stageDone ? (sceneName === "city" ? "查看成功結局" : "前往下一關") : (correct ? "繼續答題" : "返回題目"); button.dataset.stageDone = stageDone ? "yes" : "no"; button.dataset.correct = correct ? "yes" : "no"; }
  }
  function continueFeedback() {
    var button = $("feedback-continue-button"), stageDone = button && button.dataset.stageDone === "yes", correct = button && button.dataset.correct === "yes"; hideModal("feedback-layer");
    if (!correct) { state = sceneName; openQuestion(); return; }
    if (stageDone) { if (sceneName === "city") { setState("success"); } else { transitionToNextStage(); } } else { state = sceneName; updateHud(); }
  }
  function transitionToNextStage() { var next = sceneName === "cloud" ? "forest" : "city"; transitionBusy = true; var mission = $("mission-text"); if (mission) { mission.textContent = "水滴正在前往" + stageLabels[next] + "……"; } setTimeout(function () { transitionBusy = false; setState(next); }, 450); }
  function updateEnding(endState) { var title = $("ending-title"), kicker = $("ending-kicker"), message = $("ending-message"), scoreEl = $("final-score"); if (scoreEl) { scoreEl.textContent = String(score); } if (endState === "success") { if (kicker) { kicker.textContent = "任務完成"; } if (title) { title.textContent = "水循環守護隊，成功！"; } if (message) { message.textContent = "你完成了三位提問者各 2 題的學習任務，所有固定題目都只完成一次。"; } } else { if (kicker) { kicker.textContent = "需要再挑戰"; } if (title) { title.textContent = "水滴能量用完了"; } if (message) { message.textContent = "重新開始會清空所有完成題目紀錄，請善用提示並再次挑戰。"; } } }

  function bindClick(id, handler) { var element = $(id); if (element) { element.addEventListener("click", handler); } }
  function bindEvents() {
    bindClick("title-start-button", function () { setState("instructions"); clickSound(); });
    bindClick("instructions-start-button", function () { if (!renderer) { initThree(); } resetGame(); clickSound(); });
    bindClick("instructions-back-button", function () { setState("title"); });
    bindClick("start-question-button", openQuestion); bindClick("question-close-button", closeQuestion); bindClick("hint-button", useHint); bindClick("feedback-continue-button", continueFeedback);
    bindClick("help-button", function () { state = "help"; showModal("help-overlay"); }); bindClick("help-close-button", function () { hideModal("help-overlay"); state = sceneName; });
    bindClick("route-toggle-button", function () { setRouteHintsEnabled(!routeHintsEnabled); clickSound(); });
    bindClick("view-first-button", function () { setCameraMode("first"); clickSound(); });
    bindClick("view-third-button", function () { setCameraMode("third"); clickSound(); });
    bindClick("view-switch-button", function () { setCameraMode(cameraMode === "first" ? "third" : "first"); clickSound(); });
    bindClick("restart-button", function () { setState("title"); }); bindClick("ending-restart-button", function () { setState("title"); }); bindClick("ending-help-button", function () { setState("instructions"); });
    bindClick("mute-button", function () { muted = !muted; var button = $("mute-button"); if (button) { button.textContent = muted ? "🔇音效" : "🔊音效"; } if (!muted) { clickSound(); } });
    document.querySelectorAll(".control-button").forEach(function (button) { var direction = button.getAttribute("data-direction"), mapping = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" }, key = mapping[direction]; var down = function (event) { event.preventDefault(); keys[key] = true; }; var up = function (event) { event.preventDefault(); keys[key] = false; }; button.addEventListener("pointerdown", down); button.addEventListener("pointerup", up); button.addEventListener("pointerleave", up); button.addEventListener("pointercancel", up); });
    document.addEventListener("keydown", function (event) { if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].indexOf(event.code) >= 0) { event.preventDefault(); } keys[event.code] = true; if (event.code === "KeyR") { cameraYaw = 0; cameraPitch = .58; setCameraMode(cameraMode); } if (event.code === "KeyM") { setRouteHintsEnabled(!routeHintsEnabled); } if (event.code === "Enter" && state !== "question" && state !== "feedback" && state !== "help" && nearNpc && !transitionBusy) { openQuestion(); } if (state === "question" && ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(event.code) >= 0) { answerQuestion(["A", "B", "C", "D"][Number(event.code.slice(-1)) - 1]); } if (event.code === "Escape") { if (state === "question") { closeQuestion(); } else if (state === "help") { hideModal("help-overlay"); state = sceneName; } } });
    var canvas = $("game-canvas");
    if (canvas) {
      canvas.addEventListener("pointerdown", function (event) { draggingView = true; lastPointerX = event.clientX; lastPointerY = event.clientY; canvas.setPointerCapture(event.pointerId); });
      canvas.addEventListener("pointermove", function (event) { if (!draggingView) { return; } cameraYaw += (event.clientX - lastPointerX) * .008; cameraPitch = Math.max(-.2, Math.min(1.2, cameraPitch + (event.clientY - lastPointerY) * .006)); lastPointerX = event.clientX; lastPointerY = event.clientY; });
      canvas.addEventListener("pointerup", function () { draggingView = false; }); canvas.addEventListener("pointercancel", function () { draggingView = false; });
    }
    document.addEventListener("keyup", function (event) { keys[event.code] = false; });
  }
  function init() { bindEvents(); loadQuestions(); initThree(); updateViewButtons(); updateRouteButton(); setState("title"); }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
}());
