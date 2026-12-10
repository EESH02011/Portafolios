'use strict';

const THREE = window.THREE;

const $ = (selector) => document.querySelector(selector);
const canvas = $('#world');

try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.25));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xb8d5e4);
  scene.fog = new THREE.Fog(0xb8d5e4, 72, 170);
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 220);
  camera.position.set(0, 8, -14);

  scene.add(new THREE.HemisphereLight(0xf1f4d9, 0x52677a, 1.7));
  const sun = new THREE.DirectionalLight(0xffe0b5, 2.1);
  sun.position.set(-24, 34, -18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(3072, 3072);
  sun.shadow.camera.left = -55;
  sun.shadow.camera.right = 55;
  sun.shadow.camera.top = 55;
  sun.shadow.camera.bottom = -55;
  scene.add(sun);

  const material = (color, roughness = 0.8, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const mat = {
    ground: material(0x6f9f70), road: material(0x62676b), roadEdge: material(0x40484c),
    cream: material(0xf2e9cd), ink: material(0x183b4f), blue: material(0x317e98),
    orange: material(0xe78c58), lime: material(0xd3e885), stone: material(0xd9d4bc),
    window: material(0x77b6c5, 0.3, { metalness: 0.2 }), bark: material(0x765b4c),
    leaf: material(0x85a989), leaf2: material(0xd5a775), dark: material(0x172f3d),
    rubber: material(0x202b31, 0.94), white: material(0xf5f0dd), red: material(0xd65d56),
  };
  const glow = (color, intensity = 0.45) => material(color, 0.32, { emissive: color, emissiveIntensity: intensity });

  function mesh(parent, geometry, matl, x = 0, y = 0, z = 0) {
    const object = new THREE.Mesh(geometry, matl);
    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }
  function box(parent, matl, x, y, z, w, h, d) {
    return mesh(parent, new THREE.BoxGeometry(w, h, d), matl, x, y, z);
  }
  function sphere(parent, matl, x, y, z, sx, sy, sz, detail = 1) {
    const object = mesh(parent, new THREE.IcosahedronGeometry(1, detail), matl, x, y, z);
    object.scale.set(sx, sy, sz);
    return object;
  }

  // Proportional reconstruction of the official ITESI campus croquis.
  const paving = material(0xb8c1ba), walkwayMat = material(0xd7d7c9), whiteLine = material(0xf8f2df);
  mesh(scene, new THREE.BoxGeometry(118, 0.2, 112), mat.ground, 0, -0.1, 0);
  const mapX = (px) => (px - 640) * 0.15;
  const mapZ = (py) => (py - 250) * 0.15;
  const mapPoint = (px, py) => [mapX(px), mapZ(py)];
  function groundPatch(points, materialToUse, y = 0.012) {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], -points[0][1]);
    for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], -points[i][1]);
    shape.closePath();
    const patch = mesh(scene, new THREE.ShapeGeometry(shape), materialToUse, 0, y, 0);
    patch.rotation.x = -Math.PI / 2;
    return patch;
  }
  const campusEdge = [[-50,-10],[-43,-16],[-20,-25],[3,-31],[27,-34],[49,-35],[51,7],[44,17],[28,28],[10,34],[-10,25],[-34,16],[-50,7]];
  groundPatch(campusEdge, material(0x7d9d67), 0.012);
  const sportsGround = [[-3,1],[47,2],[50,8],[44,17],[27,28],[10,34],[-2,25],[-8,17]];
  groundPatch(sportsGround, material(0x9e805d), 0.025);
  function road(x, z, width, depth) {
    box(scene, mat.roadEdge, x, 0.015, z, width + 0.35, 0.04, depth + 0.35);
    box(scene, mat.road, x, 0.04, z, width, 0.04, depth);
  }
  function path(x, z, width, depth) { box(scene, walkwayMat, x, 0.035, z, width, 0.07, depth); }
  // Entrances 1 and 2 connect to the parking area and central academic paths.
  const [entryPedX, entryPedZ] = mapPoint(420, 190);
  const [entryCarX, entryCarZ] = mapPoint(320, 250);
  box(scene, mat.ink, entryPedX - 2.4, 1.6, entryPedZ - 2.4, 0.28, 3.2, 7.5);
  box(scene, mat.ink, entryPedX + 2.4, 1.6, entryPedZ - 2.4, 0.28, 3.2, 7.5);
  box(scene, mat.orange, entryPedX, 3.3, entryPedZ - 2.4, 5.1, 0.24, 0.32);
  box(scene, mat.ink, entryCarX, 1.7, entryCarZ, 0.4, 3.4, 12);
  box(scene, mat.ink, entryCarX + 5.2, 1.7, entryCarZ, 0.4, 3.4, 12);
  path(mapX(500), mapZ(195), 28, 2.5);
  path(mapX(547), mapZ(218), 2.4, 16);
  path(mapX(658), mapZ(170), 4, 28);
  path(mapX(794), mapZ(169), 35, 3.2);
  path(mapX(836), mapZ(217), 3.2, 24);
  path(mapX(742), mapZ(239), 39, 3.2);
  path(mapX(674), mapZ(230), 3.4, 21);
  // Real parking location (3), represented with aligned bays and a drive aisle.
  const [parkX, parkZ] = mapPoint(540, 282);
  road(parkX - 1, parkZ, 58, 15.5);
  for (let row = 0; row < 4; row++) for (let col = 0; col < 13; col++) {
    const x = parkX - 27 + col * 4.35, z = parkZ - 5.4 + row * 3.5;
    box(scene, whiteLine, x, 0.09, z, 0.08, 0.025, 3.0);
    box(scene, whiteLine, x + 2.05, 0.09, z, 0.08, 0.025, 3.0);
    if (row === 0 || row === 2) box(scene, whiteLine, x + 1, 0.09, z - 1.48, 2.15, 0.025, 0.08);
  }
  // Higher-resolution campus signs use large canvases to stay crisp on the map.
  function makeSign(text, x, y, z, width = 4.2) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
    const g = c.getContext('2d'); g.fillStyle = '#163b5c'; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#ffffff'; g.font = '800 76px Segoe UI, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text.toUpperCase(), 512, 128, 970);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return mesh(scene, new THREE.PlaneGeometry(width, 1), new THREE.MeshBasicMaterial({ map: tex }), x, y, z);
  }
  const buildings = {};
  function campusBuilding(letter, px, py, subtitle = '', dimensions = [9.4, 7.2], height = 4.4) {
    const [x, z] = mapPoint(px, py), [w, d] = dimensions;
    const grp = new THREE.Group(); scene.add(grp); grp.position.set(x, 0, z);
    const wall = letter === 'A' ? material(0xe8e6db) : material(0xf0ede2);
    box(grp, wall, 0, height / 2, 0, w, height, d);
    box(grp, mat.ink, 0, height + 0.13, 0, w + 0.55, 0.26, d + 0.5);
    box(grp, mat.blue, 0, 0.55, d / 2 + 0.035, w - 0.5, 0.45, 0.12);
    for (let floor = 0; floor < Math.floor(height / 2.2); floor++) {
      const y = 1.35 + floor * 2.0;
      for (let dx = -w / 2 + 1.1; dx < w / 2 - 0.4; dx += 1.75) {
        box(grp, mat.ink, dx, y, d / 2 + 0.095, 1.18, 1.22, 0.11);
        box(grp, mat.window, dx, y, d / 2 + 0.16, 0.97, 1.02, 0.04);
      }
    }
    for (const dx of [-w * 0.36, w * 0.36]) box(grp, mat.white, dx, height / 2, d / 2 + 0.08, 0.16, height - 0.3, 0.19);
    box(grp, mat.cream, 0, 0.98, d / 2 + 0.2, 1.15, 1.92, 0.22);
    box(grp, material(0x738d96, 0.32), 0, 0.98, d / 2 + 0.32, 0.78, 1.65, 0.05);
    box(grp, mat.ink, 0, height + 0.72, d / 2 + 0.13, 1.4, 0.68, 0.18);
    const plaqueCanvas = document.createElement('canvas'); plaqueCanvas.width = 384; plaqueCanvas.height = 384;
    const ctx = plaqueCanvas.getContext('2d'); ctx.fillStyle = '#173e67'; ctx.fillRect(0, 0, 384, 384);
    ctx.fillStyle = '#fff'; ctx.font = '900 280px Segoe UI'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(letter, 192, 197);
    const plaqueTex = new THREE.CanvasTexture(plaqueCanvas); plaqueTex.colorSpace = THREE.SRGBColorSpace; plaqueTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    mesh(grp, new THREE.PlaneGeometry(1.24, 1.24), new THREE.MeshBasicMaterial({ map: plaqueTex }), 0, height + 0.72, d / 2 + 0.23);
    if (subtitle) makeSign(subtitle, x, height + 0.45, z + d / 2 + 0.4, Math.min(w + 2, 10));
    box(scene, walkwayMat, x, 0.025, z + d / 2 + 2.1, w + 2.6, 0.06, 2.8);
    return { grp, x, z, w, d };
  }
  const buildingPlan = [
    ['A',600,137,'ADMINISTRACIÓN',[11,6],5.4], ['B',760,105,'INGENIERÍA INFORMÁTICA',[10.5,4.6],4.7],
    ['C',820,151,'CENTRO DE IDIOMAS',[6.5,7.2],4.3], ['D',692,160,'SISTEMAS Y REDES',[11,6.3],4.5],
    ['E',672,101,'DIRECCIÓN ACADÉMICA',[10.8,5.3],5.0], ['F',712,211,'BIBLIOTECA',[11.5,6.8],4.5],
    ['G',844,205,'TALLERES Y LABORATORIOS',[7.5,6.6],4.4], ['H',770,61,'CIENCIAS BÁSICAS',[10,5.4],5.2],
    ['I',836,100,'CAFETERÍA',[8.2,4.1],4.0], ['J',902,136,'GESTIÓN EMPRESARIAL',[10.5,5.1],4.5],
    ['K',910,180,'AULAS',[10.5,5.8],4.5], ['L',842,258,'RECURSOS MATERIALES',[7.4,4],3.8],
    ['M',906,89,'INNOBÓTICA · INDUSTRIAL',[10,5.3],4.6], ['N',755,270,'TALLERES Y LABORATORIOS',[7.8,7.2],4.4],
    ['O',912,53,'LABORATORIOS',[10,6.2],4.5], ['P',858,65,'AULA MAGNA',[5.8,4.2],4.5],
  ];
  for (const [letter,px,py,tag,size,height] of buildingPlan) buildings[letter] = campusBuilding(letter,px,py,tag,size,height);
  const cenit = campusBuilding('4',512,237,'CENIT · SERVICIO SOCIAL',[5.7,4.4],3.2);
  // English classrooms (5) sit beside the northern side of the parking zone.
  for (let i = 0; i < 4; i++) {
    const [x,z] = mapPoint(493 + i * 18, 191);
    box(scene, mat.white, x, 1.25, z, 2.4, 2.5, 2.0);
    box(scene, mat.ink, x, 2.55, z, 2.55, 0.14, 2.12);
    box(scene, mat.window, x, 1.35, z + 1.03, 1.1, 0.95, 0.08);
  }
  const classroom5 = mapPoint(530, 187);
  makeSign('AULAS DE INGLÉS · 5', classroom5[0], 3.8, classroom5[1] + 2.1, 8.5);
  // Outdoor auditorium (6) with individual curved seating tiers and a small stage.
  const auditoriumCenter = mapPoint(790,198);
  const auditorium = new THREE.Group(); scene.add(auditorium); auditorium.position.set(auditoriumCenter[0],0,auditoriumCenter[1]);
  for (let tier = 0; tier < 4; tier++) {
    const radius = 7.7 - tier * 1.35;
    const seat = mesh(auditorium, new THREE.CylinderGeometry(radius,radius + .45,.28,36,1,true,Math.PI * .13,Math.PI * .74), mat.stone, 0,.2 + tier * .43,0);
  }
  box(auditorium, mat.ink, 0,.22,4.5,7.8,.42,1.1);
  makeSign('AUDITORIO AL AIRE LIBRE · 6',auditoriumCenter[0],3.2,auditoriumCenter[1]+7.3,9.2);
  // Sports zone (8): football pitch inside a red running track, plus courts (7).
  const fieldCenter = mapPoint(695,395);
  const trackGroup = new THREE.Group(); scene.add(trackGroup); trackGroup.position.set(fieldCenter[0],0,fieldCenter[1]); trackGroup.rotation.y = -0.38;
  const trackShape = new THREE.Shape(); trackShape.absellipse(0,0,21,11.5,0,Math.PI*2,false,0);
  const trackHole = new THREE.Path(); trackHole.absellipse(0,0,17.2,7.9,0,Math.PI*2,true,0); trackShape.holes.push(trackHole);
  const track = mesh(trackGroup,new THREE.ExtrudeGeometry(trackShape,{depth:.12,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.08,bevelThickness:.06}),material(0xb86642),0,.04,0);
  track.rotation.x = -Math.PI / 2;
  box(trackGroup,material(0x448b51),0,.04,0,33.8,.08,15.3);
  for (const x of [-16.6,0,16.6]) box(trackGroup,whiteLine,x,.095,0,.05,.025,15);
  box(trackGroup,whiteLine,0,.095,0,33.5,.025,.05);
  const centerCircle = mesh(trackGroup,new THREE.CircleGeometry(2.2,32),whiteLine,0,.105,0); centerCircle.rotation.x = -Math.PI/2;
  for (const x of [-14.6,14.6]) { box(trackGroup,whiteLine,x,.75,0,.12,1.5,2.8); box(trackGroup,whiteLine,x,1.5,0,2.9,.12,.12); }
  const courtsCenter = mapPoint(900,326);
  for (let i = 0; i < 2; i++) {
    const z = courtsCenter[1] - 3.7 + i * 7.4;
    box(scene,material(0x477ea2),courtsCenter[0],.04,z,9.5,.08,6.0);
    box(scene,whiteLine,courtsCenter[0],.09,z,.06,.025,5.8); box(scene,whiteLine,courtsCenter[0],.09,z,9.3,.025,.06);
    for (const x of [courtsCenter[0]-4.45,courtsCenter[0]+4.45]) { box(scene,mat.ink,x,1.25,z,.14,2.4,.14); box(scene,whiteLine,x,2.48,z,1.55,.12,.12); }
  }
  makeSign('CANCHAS · 7',courtsCenter[0],4.1,courtsCenter[1]+7.1,5.4);
  makeSign('CAMPO Y PISTA · 8',fieldCenter[0],3.2,fieldCenter[1]+14.8,8.0);
  // Landscaped paths and small trees follow the campus boundaries and courtyards.
  function tree(x,z,scale=1){
    const group=new THREE.Group();scene.add(group);group.position.set(x,0,z);
    mesh(group,new THREE.CylinderGeometry(.16*scale,.25*scale,1.35*scale,10),mat.bark,0,.68*scale,0);
    sphere(group,mat.leaf,0,1.62*scale,0,.95*scale,1.0*scale,.9*scale,2);
    sphere(group,mat.leaf2,.34*scale,1.92*scale,.12*scale,.52*scale,.57*scale,.5*scale,2);
    sphere(group,mat.leaf,-.38*scale,2.15*scale,-.08*scale,.46*scale,.48*scale,.45*scale,2);
  }
  const treePoints=[[-45,-16],[-43,-8],[-45,3],[-42,15],[-34,22],[-23,22],[-9,25],[10,29],[25,27],[39,23],[46,14],[47,2],[48,-12],[44,-30],[28,-39],[5,-40],[-16,-34],[-33,-26],[-25,-12],[-11,-6],[1,-8],[22,-5],[36,-3],[30,-19],[9,-22],[-9,-22]];
  for(let i=0;i<treePoints.length;i++)tree(treePoints[i][0],treePoints[i][1],.75+(i%4)*.1);
  function lamp(x,z){mesh(scene,new THREE.CylinderGeometry(.045,.07,2.5,9),mat.ink,x,1.25,z);box(scene,mat.ink,x,2.5,z,.65,.12,.22);sphere(scene,glow(0xffd17c,.7),x+.24,2.4,z,.16,.12,.16,2);}
  for(const p of [[-36,-8],[-22,0],[-6,-6],[8,2],[25,0],[39,-6],[30,11],[16,22],[4,15]])lamp(...p);
  // Numbered wayfinding signs correspond to the official croquis legend.
  function wayfinding(number,x,z){
    mesh(scene,new THREE.CylinderGeometry(.08,.12,1.5,10),mat.ink,x,.75,z);
    const badge=mesh(scene,new THREE.CylinderGeometry(.65,.65,.18,32),mat.ink,x,1.58,z); badge.rotation.x=Math.PI/2;
    const c=document.createElement('canvas');c.width=256;c.height=256;const ctx=c.getContext('2d');
    ctx.fillStyle='#173e67';ctx.fillRect(0,0,256,256);ctx.fillStyle='#fff';ctx.font='900 176px Segoe UI';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(number),128,132);
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();
    mesh(scene,new THREE.PlaneGeometry(.82,.82),new THREE.MeshBasicMaterial({map:tex}),x,1.58,z+.105);
  }
  for(const [number,px,py] of [[1,420,190],[2,320,250],[3,540,282],[4,512,237],[5,530,187],[6,790,198],[7,900,326],[8,695,395]]){const[x,z]=mapPoint(px,py);wayfinding(number,x,z);}

  const zones = [
    { id: 'about', short: 'Sobre Kevin', label: '01 · PERFIL', name: 'Sobre Kevin', x: -31, z: -7, color: 0x80d0c8,
      html: '<p class="sub">Estudiante de Ingeniería en Informática</p><p>Estudio en el Instituto Tecnológico Superior de Irapuato (ITESI), en Irapuato, Guanajuato.</p><p>He trabajado en proyectos académicos de desarrollo web, APIs, bases de datos relacionales y sistemas automatizados. Me interesa construir soluciones útiles y centradas en las necesidades de las personas.</p><div class="chips"><span>Desarrollo de software</span><span>Datos</span><span>IoT</span></div>' },
    { id: 'inventrack', short: 'InvenTrack', label: '02 · PROYECTO', name: 'InvenTrack · Inventario y punto de venta', x: 8, z: -9, color: 0xefae69,
      html: '<p class="sub">Aplicación web para negocios locales</p><p>Diseñé y desarrollé una solución con frontend en HTML, CSS y JavaScript, backend en Node.js y persistencia en SQLite.</p><ul><li>Autenticación por roles y punto de venta.</li><li>Control de productos, movimientos de inventario e historial de ventas.</li><li>Cancelaciones y corte de caja.</li></ul><div class="chips"><span>Node.js</span><span>SQLite</span><span>HTML · CSS · JavaScript</span></div>' },
    { id: 'fitlife', short: 'FIT LIFE', label: '03 · PROYECTO', name: 'FIT LIFE · Plataforma web de salud', x: 8, z: 25, color: 0x8ccf9d,
      html: '<p class="sub">Seguimiento de actividad física y alimentación</p><p>Desarrollé una plataforma web con registro de usuarios, rutinas personalizadas, planes alimenticios, cálculo de IMC y seguimiento del progreso.</p><p>Organicé la interfaz con diseño responsivo y guardado de información en el navegador.</p><div class="chips"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>LocalStorage</span></div>' },
    { id: 'parking', short: 'Estacionamiento IoT', label: '04 · AUTOMATIZACIÓN', name: 'Sistema automatizado de estacionamiento', x: -15, z: 5, color: 0x87b6e8,
      html: '<p class="sub">Propuesta para cuatro espacios</p><p>Diseñé una propuesta de automatización para administrar cuatro cajones de estacionamiento, incluido uno para personas con discapacidad.</p><p>Analicé el flujo de operación, la selección de componentes, la detección de disponibilidad y la comunicación entre sensores y sistema.</p><div class="chips"><span>Electrónica</span><span>Automatización</span><span>Sistemas embebidos</span><span>IoT</span></div>' },
    { id: 'academic', short: 'Aplicaciones académicas', label: '05 · BASES DE DATOS', name: 'Aplicaciones académicas y bases de datos', x: 18, z: -16, color: 0xc3a5eb,
      html: '<p class="sub">Aplicaciones en C# conectadas con SQL Server</p><p>Desarrollé ejercicios y aplicaciones para registrar, consultar, modificar y eliminar información.</p><p>Modelé tablas y relaciones, elaboré consultas SQL y organicé operaciones CRUD con programación orientada a objetos.</p><div class="chips"><span>C#</span><span>SQL Server</span><span>Visual Studio</span><span>CRUD</span></div>' },
    { id: 'skills', short: 'Habilidades', label: '06 · TECNOLOGÍA', name: 'Stack tecnológico y habilidades', x: 31, z: -2, color: 0xe68972,
      html: '<p class="sub">Lenguajes</p><p>C#, Python, JavaScript y SQL.</p><p class="sub">Desarrollo web</p><p>HTML5, CSS3, diseño responsivo, validación de formularios y LocalStorage.</p><p class="sub">Datos y herramientas</p><p>SQL Server, SQLite, diseño relacional, consultas SQL, operaciones CRUD, Visual Studio, Visual Studio Code, SQL Server Management Studio, Git y GitHub.</p><p class="sub">Hardware e IoT</p><p>ESP32, SPI, I2C, IPv4, subnetting y switches.</p><p class="sub">Fortalezas e idiomas</p><p>Resolución de problemas, pensamiento lógico, colaboración y aprendizaje autónomo. Español nativo e inglés básico.</p>' },
    { id: 'education', short: 'Formación', label: '07 · FORMACIÓN', name: 'Formación y disponibilidad', x: 5, z: -18, color: 0x91c8df,
      html: '<p class="sub">Ingeniería en Informática · estudios en curso</p><p>Instituto Tecnológico Superior de Irapuato (ITESI), Irapuato, Guanajuato.</p><p class="sub">Disponibilidad</p><p>Disponible para prácticas profesionales, servicio social y primeras oportunidades laborales.</p><p class="sub">Idiomas</p><p>Español nativo e inglés básico.</p>' },
  ];

  function addZoneProp(zone, group) {
    if (zone.id === 'inventrack') {
      for (let i = 0; i < 5; i++) {
        const crate = box(group, i % 2 ? mat.orange : mat.stone, -2.25 + (i % 3) * 0.82, 0.45 + Math.floor(i / 3) * 0.82, -1.9, 0.72, 0.72, 0.72);
        crate.rotation.y = (i % 2) * 0.14;
      }
      box(group, mat.ink, 1.85, 1.25, -1.65, 1.25, 1.2, 0.16);
      box(group, glow(0x82e5c6, 0.5), 1.85, 1.28, -1.54, 1.02, 0.78, 0.04);
      box(group, mat.orange, 1.85, 0.55, -1.65, 1.55, 0.12, 0.8);
    }
    if (zone.id === 'fitlife') {
      box(group, material(0xe5eee4), 0, 0.08, 2.35, 2.4, 0.12, 1.25);
      for (const x of [-0.9, 0.9]) {
        mesh(group, new THREE.CylinderGeometry(0.08, 0.08, 1.25, 10), mat.dark, x, 0.72, 2.28);
        sphere(group, mat.orange, x, 1.42, 2.28, 0.35, 0.18, 0.18, 1);
      }
      mesh(group, new THREE.CylinderGeometry(0.06, 0.06, 1.4, 10), mat.ink, 0, 0.32, 2.0).rotation.z = Math.PI / 2;
      for (const x of [-0.72, 0.72]) mesh(group, new THREE.CylinderGeometry(0.26, 0.26, 0.16, 12), mat.blue, x, 0.32, 2.0).rotation.z = Math.PI / 2;
    }
    if (zone.id === 'parking') {
      for (let i = 0; i < 4; i++) {
        const x = -2.45 + i * 1.55;
        box(group, mat.cream, x, 0.035, 2.0, 1.28, 0.05, 3.7);
        const post = box(group, i === 3 ? mat.blue : mat.ink, x, 0.62, 0.05, 0.18, 1.2, 0.18);
        box(group, glow(i === 3 ? 0x7fe0b2 : 0xe8c875, 0.8), x, 1.2, 0.05, 0.28, 0.14, 0.28);
        if (i === 3) box(group, mat.lime, x, 0.05, 2.0, 0.25, 0.08, 3.35);
      }
    }
    if (zone.id === 'academic') {
      for (let i = 0; i < 5; i++) {
        const book = box(group, [mat.orange, mat.blue, mat.lime, mat.stone, mat.red][i], -1.65 + i * 0.68, 0.36 + (i % 2) * 0.22, 2.1, 0.56, 0.55 + (i % 2) * 0.34, 0.42);
        book.rotation.z = (i % 2 ? -1 : 1) * 0.05;
      }
      box(group, mat.ink, 1.9, 0.82, 1.8, 1.2, 0.95, 0.16);
      box(group, glow(0xaedfea, 0.45), 1.9, 0.84, 1.69, 0.96, 0.63, 0.04);
    }
    if (zone.id === 'skills') {
      box(group, mat.dark, 0, 1.0, -1.5, 2.8, 1.55, 0.18);
      box(group, glow(0x8bdcc9, 0.42), 0, 1.02, -1.38, 2.45, 1.18, 0.04);
      for (let i = 0; i < 7; i++) {
        const height = 0.28 + (i % 4) * 0.17;
        box(group, [mat.orange, mat.lime, mat.blue, mat.red][i % 4], -0.9 + i * 0.3, 0.62 + height / 2, -1.34, 0.12, height, 0.035);
      }
      box(group, mat.ink, 0, 0.17, -1.5, 3.4, 0.12, 0.48);
    }
  }

  const zoneGroups = [];
  for (const zone of zones) {
    const group = new THREE.Group();
    group.position.set(zone.x, 0, zone.z);
    scene.add(group);
    mesh(group, new THREE.CylinderGeometry(3.15, 3.45, 0.45, 10), material(zone.color), 0, 0.22, 0);
    const ringMat = glow(zone.color, 0.65);
    const ring = mesh(group, new THREE.TorusGeometry(2.45, 0.1, 8, 42), ringMat, 0, 0.5, 0);
    ring.rotation.x = Math.PI / 2;
    const arch = mesh(group, new THREE.TorusGeometry(1.55, 0.18, 10, 24, Math.PI), glow(zone.color, 0.75), 0, 1.95, -0.4);
    arch.rotation.z = Math.PI;
    box(group, mat.ink, 0, 3.35, -1.5, 3.65, 0.8, 0.2);
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 640; signCanvas.height = 144;
    const ctx = signCanvas.getContext('2d');
    ctx.fillStyle = '#183b4f'; ctx.fillRect(0, 0, 640, 144);
    ctx.fillStyle = '#eff5e2'; ctx.font = '800 42px Segoe UI, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(zone.short.toUpperCase(), 320, 88);
    const signTexture = new THREE.CanvasTexture(signCanvas);
    signTexture.colorSpace = THREE.SRGBColorSpace;
    mesh(group, new THREE.PlaneGeometry(3.45, 0.75), new THREE.MeshBasicMaterial({ map: signTexture }), 0, 3.35, -1.385);
    addZoneProp(zone, group);
    zoneGroups.push(group);
  }

  // Stylized student avatar, built with layered shapes and walk-cycle joints.
  const player = new THREE.Group(); scene.add(player);
  player.position.set(-24, 0.02, -15);
  player.rotation.y = Math.PI / 2;
  const avatarBody = new THREE.Group(); player.add(avatarBody);
  const skin = material(0xb97851), hairMat = material(0x3b261f), hairLight = material(0x553529);
  const jacket = material(0x245a78), jacketLight = material(0x337b95), pants = material(0x273849);
  const shoeMat = material(0xe6e0d2), bagMat = material(0x173e57);
  mesh(avatarBody,new THREE.CapsuleGeometry(.3,.44,5,12),jacket,0,1.14,0);
  box(avatarBody,jacketLight,0,1.33,.02,.55,.16,.43);
  box(avatarBody,bagMat,0,1.18,-.31,.48,.57,.2);
  box(avatarBody,mat.orange,0,1.18,-.425,.22,.2,.025);
  for(const x of [-.22,.22]){
    mesh(avatarBody,new THREE.CapsuleGeometry(.045,.55,3,8),jacketLight,x,1.13,-.19).rotation.z=x<0?-.26:.26;
    mesh(avatarBody,new THREE.CapsuleGeometry(.035,.48,3,8),bagMat,x*.82,1.14,-.055).rotation.z=x<0?-.25:.25;
  }
  const head = new THREE.Group(); avatarBody.add(head); head.position.set(0,1.77,.015);
  sphere(head,skin,0,0,0,.245,.3,.23,3);
  // Ears, nose, eyebrows and eyes face the positive Z direction.
  for(const x of [-.25,.25]) sphere(head,skin,x,-.02,0,.06,.085,.07,2);
  sphere(head,skin,0,-.045,.224,.045,.055,.055,2);
  for(const x of [-.085,.085]){
    box(head,hairMat,x,.075,.205,.095,.024,.025);
    sphere(head,mat.white,x,-.005,.205,.047,.055,.026,2);
    sphere(head,mat.ink,x,-.008,.229,.022,.034,.014,2);
    sphere(head,material(0xffffff),x-.006,-.022,.243,.008,.01,.006,1);
  }
  box(head,material(0x8d4d42),0,-.14,.197,.08,.018,.015);
  sphere(head,hairMat,0,.18,-.025,.26,.2,.25,3);
  sphere(head,hairMat,0,.02,-.17,.235,.22,.13,2);
  for(let i=0;i<7;i++){
    const x=-.22+i*.073;
    sphere(head,i%2?hairMat:hairLight,x,.14+Math.sin(i*.8)*.035,.13,.07,.08,.07,2);
  }
  for(let i=0;i<5;i++) sphere(head,i%2?hairMat:hairLight,-.18+i*.09,-.08,-.19,.075,.105,.09,2);
  box(avatarBody,mat.lime,0,.85,.02,.42,.18,.3);
  const arms=[],legs=[];
  for(const side of [-1,1]){
    const arm=new THREE.Group(); arm.position.set(side*.36,1.35,0); avatarBody.add(arm); arms.push(arm);
    mesh(arm,new THREE.CapsuleGeometry(.12,.38,4,10),jacket,0,-.22,0);
    sphere(arm,skin,0,-.49,.015,.115,.13,.12,2);
    const leg=new THREE.Group();leg.position.set(side*.16,.82,0);avatarBody.add(leg);legs.push(leg);
    mesh(leg,new THREE.CapsuleGeometry(.125,.42,4,10),pants,0,-.27,0);
    box(leg,shoeMat,0,-.58,.11,.29,.16,.4);
    box(leg,mat.ink,0,-.66,.13,.3,.045,.33);
  }
  const shadow = mesh(scene, new THREE.CircleGeometry(.66, 40), material(0x234350, 1, { transparent: true, opacity: 0.23 }), 0, 0.012, 0);
  shadow.rotation.x = -Math.PI / 2;

  // Inputs and interface
  const keys = Object.create(null);
  let started = new URLSearchParams(window.location.search).get('play') === '1', speed = 0, verticalSpeed = 0, nearZone = null;
  if (started) { $('#welcome').classList.add('hide'); $('#hud').classList.add('show'); }
  const visited = new Set();
  let cameraYaw = 0, cameraPitch = 0.42, cameraDistance = 9, dragging = false, lastX = 0, lastY = 0;
  const maxForward = 4.8, maxReverse = -2.6;
  function setKey(key, down) { keys[key.toLowerCase()] = down; }
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    setKey(key, true);
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    if (key === 'enter' && nearZone && started) openZone(nearZone);
    if (key === 'm') toggleMap();
    if (key === 'escape') { closeModal(); closeMap(); closeHelp(); }
    if (key === ' ' && started && player.position.y < 0.16) verticalSpeed = 6.2;
  });
  window.addEventListener('keyup', (event) => setKey(event.key, false));
  window.addEventListener('blur', () => { for (const key of Object.keys(keys)) keys[key] = false; stopDrag(); });

  canvas.addEventListener('pointerdown', (event) => {
    if (!started || event.button !== 0 || $('#modal').classList.contains('open') || $('#map').classList.contains('open')) return;
    dragging = true; lastX = event.clientX; lastY = event.clientY;
    canvas.classList.add('dragging'); canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastX, dy = event.clientY - lastY;
    lastX = event.clientX; lastY = event.clientY;
    cameraYaw -= dx * 0.006;
    cameraPitch = THREE.MathUtils.clamp(cameraPitch + dy * 0.004, 0.16, 0.9);
  });
  function stopDrag() { dragging = false; canvas.classList.remove('dragging'); }
  canvas.addEventListener('pointerup', stopDrag);
  canvas.addEventListener('pointercancel', stopDrag);
  canvas.addEventListener('lostpointercapture', stopDrag);
  canvas.addEventListener('wheel', (event) => {
    cameraDistance = THREE.MathUtils.clamp(cameraDistance + Math.sign(event.deltaY) * 0.75, 7, 17);
  }, { passive: true });

  document.querySelectorAll('[data-key]').forEach((button) => {
    const key = button.dataset.key.toLowerCase();
    button.addEventListener('pointerdown', (event) => { event.preventDefault(); setKey(key, true); });
    for (const name of ['pointerup', 'pointerleave', 'pointercancel']) button.addEventListener(name, () => setKey(key, false));
  });
  $('#mobileJump').addEventListener('pointerdown', () => { if (started && player.position.y < 0.16) verticalSpeed = 6.2; });

  function updateProgress() { $('#progress').textContent = `${visited.size} / ${zones.length} ZONAS`; }
  function openZone(zone) {
    visited.add(zone.id); updateProgress();
    $('#modalKicker').textContent = zone.label;
    $('#modalTitle').textContent = zone.name;
    $('#modalBody').innerHTML = zone.html;
    $('#modal').classList.add('open');
  }
  function closeModal() { $('#modal').classList.remove('open'); }
  function toggleMap(force) { $('#map').classList.toggle('open', force ?? !$('#map').classList.contains('open')); }
  function closeMap() { toggleMap(false); }
  function toggleHelp(force) { $('#help').classList.toggle('open', force ?? !$('#help').classList.contains('open')); }
  function closeHelp() { toggleHelp(false); }
  $('#mapOpen').addEventListener('click', () => toggleMap(true));
  $('#mapClose').addEventListener('click', closeMap);
  $('#helpOpen').addEventListener('click', () => toggleHelp(true));
  $('#helpClose').addEventListener('click', closeHelp);
  $('#modalClose').addEventListener('click', closeModal);
  $('#backToWorld').addEventListener('click', closeModal);
  $('#start').addEventListener('click', () => {
    started = true;
    $('#welcome').classList.add('hide');
    $('#hud').classList.add('show');
  });
  $('#mapItems').replaceChildren();
  zones.forEach((zone, index) => {
    const button = document.createElement('button');
    button.className = 'map-item';
    button.innerHTML = `<b class="map-number">${String(index + 1).padStart(2, '0')}</b><span>${zone.short}</span><span>IR ↗</span>`;
    button.addEventListener('click', () => {
      player.position.set(zone.x, 0.02, zone.z + 5.2);
      player.rotation.y = Math.PI;
      cameraYaw = 0;
      speed = 0;
      closeMap();
      openZone(zone);
    });
    $('#mapItems').appendChild(button);
  });

  $('#help').addEventListener('pointerdown', (event) => event.stopPropagation());
  $('#map').addEventListener('pointerdown', (event) => event.stopPropagation());
  $('#modal').addEventListener('click', (event) => { if (event.target.classList.contains('modal-shade')) closeModal(); });
  updateProgress();

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.035);
    const time = clock.elapsedTime;
    const paused = $('#modal').classList.contains('open') || $('#map').classList.contains('open') || $('#help').classList.contains('open');

    if (started && !paused) {
      const forward = keys.w || keys.arrowup;
      const backward = keys.s || keys.arrowdown;
      const left = keys.a || keys.arrowleft;
      const right = keys.d || keys.arrowright;
      const boost = keys.shift;
      if (forward) speed = Math.min(speed + dt * (boost ? 7 : 4.5), boost ? maxForward + 2.6 : maxForward);
      else if (backward) speed = Math.max(speed - dt * 6, maxReverse);
      else speed *= Math.pow(0.12, dt);
      const steering = (left ? 1 : 0) - (right ? 1 : 0);
      if (Math.abs(speed) > 0.08) player.rotation.y += steering * dt * (1.5 + Math.min(Math.abs(speed) * 0.09, 0.6)) * Math.sign(speed);
      player.position.x += Math.sin(player.rotation.y) * speed * dt;
      player.position.z += Math.cos(player.rotation.y) * speed * dt;
      player.position.x = THREE.MathUtils.clamp(player.position.x, -54, 54);
      player.position.z = THREE.MathUtils.clamp(player.position.z, -38, 40);
      verticalSpeed -= 18 * dt;
      player.position.y += verticalSpeed * dt;
      if (player.position.y < 0.02) { player.position.y = 0.02; verticalSpeed = 0; }
    }

    const walking = started && !paused && Math.abs(speed) > 0.12;
    const stride = walking ? Math.sin(time * (keys.shift ? 12 : 8.5)) : Math.sin(time * 2.1) * 0.025;
    avatarBody.position.y = player.position.y + (walking ? Math.abs(stride) * 0.045 : 0);
    avatarBody.rotation.z = walking ? Math.sin(time * 8.5) * 0.018 : Math.sin(time * 1.8) * 0.008;
    arms[0].rotation.x = stride * 0.55; arms[1].rotation.x = -stride * 0.55;
    legs[0].rotation.x = -stride * 0.62; legs[1].rotation.x = stride * 0.62;
    zoneGroups.forEach((group, i) => { group.children[1].rotation.z = Math.sin(time * 1.6 + i) * 0.035; });

    const orbitAngle = player.rotation.y + cameraYaw;
    const horizontal = Math.cos(cameraPitch) * cameraDistance;
    const offset = new THREE.Vector3(-Math.sin(orbitAngle) * horizontal, Math.sin(cameraPitch) * cameraDistance, -Math.cos(orbitAngle) * horizontal);
    const target = new THREE.Vector3(player.position.x, 1.08 + player.position.y, player.position.z);
    camera.position.lerp(target.clone().add(offset), 0.095);
    camera.lookAt(target);
    shadow.position.set(player.position.x, 0.012, player.position.z);
    shadow.scale.set(1 + Math.min(Math.abs(speed)*.025,.16),1 + Math.min(Math.abs(speed)*.018,.12),1);

    nearZone = null;
    let nearest = 6.2;
    for (const zone of zones) {
      const distance = Math.hypot(player.position.x - zone.x, player.position.z - zone.z);
      if (distance < nearest) { nearest = distance; nearZone = zone; }
    }
    $('#nearPrompt').classList.toggle('show', Boolean(nearZone && started && !paused));
    if (nearZone) $('#nearPrompt').textContent = `ENTER PARA CONOCER: ${nearZone.short.toUpperCase()}`;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.25));
  });
} catch (error) {
  console.error(error);
  $('#error').hidden = false;
}


