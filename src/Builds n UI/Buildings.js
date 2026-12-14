import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { arrayQuestion } from './Office Array Question.js';
import { loopQuestion } from './Mercusuar Loop Question.js';
import { branchQuestion } from './Station Branch Question.js';
import { funcQuestion } from './Cafe Function Question.js';
import { varQuestion } from './House Var & Tipe Data Question.js';

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEFA);
export const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 80, 80);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);
renderer.setPixelRatio(window.devicePixelRatio);

renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.enabled = true;

document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.minDistance = 80;
controls.maxDistance = 200;

controls.maxPolarAngle = Math.PI / 2;

controls.target.set(0, 80, 70);

controls.enableZoom = true;
controls.enableRotate = true;
controls.enablePan = true;

//1. Objek
// 1.5 Mercusuar
const mercusuar = new THREE.Group();

// Bottom
const mg2 = new THREE.CylinderGeometry(
    30,
    30,
    35,
    6
);
const mm2 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const bMercusuar1 = new THREE.Mesh(mg2, mm2);
bMercusuar1.position.set(0, 17.5, 0);
bMercusuar1.castShadow = true;
bMercusuar1.receiveShadow = true;
mercusuar.add(bMercusuar1);

const mg3 = new THREE.CylinderGeometry(
    30,
    30,
    2,
    6
);
const mm3 = new THREE.MeshStandardMaterial({
    color: 0x000000
});
const bMercusuar2 = new THREE.Mesh(mg3, mm3);
bMercusuar2.position.set(0, 36, 0);
bMercusuar2.castShadow = true;
bMercusuar2.receiveShadow = true;
mercusuar.add(bMercusuar2);

const mg4 = new THREE.CylinderGeometry(
    30,
    30,
    4,
    6
);
const mm4 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const bMercusuar3 = new THREE.Mesh(mg4, mm4);
bMercusuar3.position.set(0, 39, 0);
bMercusuar3.castShadow = true;
bMercusuar3.receiveShadow = true;
mercusuar.add(bMercusuar3);

// Mid
const mg5 = new THREE.CylinderGeometry(
    23.5,
    25,
    17,
    6
);
const mm5 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bMercusuar4 = new THREE.Mesh(mg5, mm5);
bMercusuar4.position.set(0, 49.5, 0);
bMercusuar4.castShadow = true;
bMercusuar4.receiveShadow = true;
mercusuar.add(bMercusuar4);

const mg6 = new THREE.CylinderGeometry(
    22,
    23.5,
    15,
    6
);
const mm6 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const bMercusuar5 = new THREE.Mesh(mg6, mm6);
bMercusuar5.position.set(0, 65.5, 0);
bMercusuar5.castShadow = true;
bMercusuar5.receiveShadow = true;
mercusuar.add(bMercusuar5);

const mg7 = new THREE.CylinderGeometry(
    20.5,
    22,
    15,
    6
);
const mm7 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bMercusuar6 = new THREE.Mesh(mg7, mm7);
bMercusuar6.position.set(0, 80.5, 0);
bMercusuar6.castShadow = true;
bMercusuar6.receiveShadow = true;
mercusuar.add(bMercusuar6);

const mg8 = new THREE.CylinderGeometry(
    19,
    20.5,
    15,
    6
);
const mm8 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const bMercusuar7 = new THREE.Mesh(mg8, mm8);
bMercusuar7.position.set(0, 95.5, 0);
bMercusuar7.castShadow = true;
bMercusuar7.receiveShadow = true;
mercusuar.add(bMercusuar7);

const mg9 = new THREE.CylinderGeometry(
    17.5,
    19,
    15,
    6
);
const mm9 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bMercusuar8 = new THREE.Mesh(mg9, mm9);
bMercusuar8.position.set(0, 110.5, 0);
bMercusuar8.castShadow = true;
bMercusuar8.receiveShadow = true;
mercusuar.add(bMercusuar8);

const mg10 = new THREE.CylinderGeometry(
    16,
    17.5,
    15,
    6
);
const mm10 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const bMercusuar9 = new THREE.Mesh(mg10, mm10);
bMercusuar9.position.set(0, 125.5, 0);
bMercusuar9.castShadow = true;
bMercusuar9.receiveShadow = true;
mercusuar.add(bMercusuar9);

const mg11 = new THREE.CylinderGeometry(
    14.5,
    16,
    15,
    6
);
const mm11 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bMercusuar10 = new THREE.Mesh(mg11, mm11);
bMercusuar10.position.set(0, 140.5, 0);
bMercusuar10.castShadow = true;
bMercusuar10.receiveShadow = true;
mercusuar.add(bMercusuar10);

const mg12 = new THREE.CylinderGeometry(
    13,
    14.5,
    15,
    6
);
const mm12 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const bMercusuar11 = new THREE.Mesh(mg12, mm12);
bMercusuar11.position.set(0, 155.5, 0);
bMercusuar11.castShadow = true;
bMercusuar11.receiveShadow = true;
mercusuar.add(bMercusuar11);

// Top Floor
const mg13 = new THREE.CylinderGeometry(
    25,
    25,
    2.5,
    6
);
const mm13 = new THREE.MeshStandardMaterial({
    color: 0x000000
});
const tFMercusuar = new THREE.Mesh(mg13, mm13);
tFMercusuar.position.set(0, 164.25, 0);
tFMercusuar.castShadow = true;
tFMercusuar.receiveShadow = true;
mercusuar.add(tFMercusuar);

// Top Wall
const mg14 = new THREE.CylinderGeometry(
    14,
    14,
    25,
    6
);
const mm14 = new THREE.MeshStandardMaterial({
    color: 0x0000ff,
    transparent: true,
    opacity: 0.5
});
const tWMercusuar = new THREE.Mesh(mg14, mm14);
tWMercusuar.position.set(0, 178, 0);
tWMercusuar.castShadow = true;
tWMercusuar.receiveShadow = true;
mercusuar.add(tWMercusuar);

// Roof
const mg15 = new THREE.CylinderGeometry(
    16,
    16,
    1.5,
    6
);
const mm15 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const rMercusuar = new THREE.Mesh(mg15, mm15);
rMercusuar.position.set(0, 191.25, 0);
rMercusuar.castShadow = true;
rMercusuar.receiveShadow = true;
mercusuar.add(rMercusuar);

const mg16 = new THREE.CylinderGeometry(
    0,
    13,
    14,
    6
);
const mm16 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const rTMercusuar = new THREE.Mesh(mg16, mm16);
rTMercusuar.position.set(0, 199, 0);
rTMercusuar.castShadow = true;
rTMercusuar.receiveShadow = true;
mercusuar.add(rTMercusuar);

// Fence
mercusuar.position.set(0, 0, 0);
 return mercusuar;

// 1.4 Bus Station
export const bStation = new THREE.Group();

// Pilar
const bg2 = new THREE.BoxGeometry(0.75, 13, 0.75);
const bm2 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bSPilar1 = new THREE.Mesh(bg2, bm2);
bSPilar1.position.set(12.375, 6.5, -6.125);
bSPilar1.castShadow = true;
bSPilar1.receiveShadow = true;
bStation.add(bSPilar1);

const bSPilar2 = bSPilar1.clone();
bSPilar2.position.set(-12.375, 6.5, -6.125);
bSPilar2.castShadow = true;
bSPilar2.receiveShadow = true;
bStation.add(bSPilar2);

const bSPilar3 = bSPilar2.clone();
bSPilar3.position.set(-12.375, 6.5, 0);
bSPilar3.castShadow = true;
bSPilar3.receiveShadow = true;
bStation.add(bSPilar3);

const bSPilar4 = bSPilar3.clone();
bSPilar4.position.set(12.375, 6.5, 0);
bSPilar4.castShadow = true;
bSPilar4.receiveShadow = true;
bStation.add(bSPilar4);

// Wall
const bg3 = new THREE.BoxGeometry(23.990, 4, 0.75);
const bm3 = new THREE.MeshStandardMaterial({
    color: 0x00ff00
});
const bSWall = new THREE.Mesh(bg3, bm3);
bSWall.position.set(0, 3.5, -6.125);
bSWall.castShadow = true;
bSWall.receiveShadow = true;
bStation.add(bSWall);

// Window Border
const bg4 = new THREE.BoxGeometry(23.990, 0.4, 0.75);
const bm4 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bWBorder1 = new THREE.Mesh(bg4, bm4);
bWBorder1.position.set(0, 5.7, -6.125);
bWBorder1.castShadow = true;
bWBorder1.receiveShadow = true;
bStation.add(bWBorder1);

const bWBorder2 = bWBorder1.clone();
bWBorder2.position.set(0, 12.8, -6.125);
bWBorder2.castShadow = true;
bWBorder2.receiveShadow = true;
bStation.add(bWBorder2)

const bg5 = new THREE.BoxGeometry(0.75, 6.7, 0.75);
const bm5 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bWBorder3 = new THREE.Mesh(bg5, bm5);
bWBorder3.position.set(-4.625, 9.35, -6.125);
bWBorder3.castShadow = true;
bWBorder3.receiveShadow = true;
bStation.add(bWBorder3);

const bWBorder4 = bWBorder3.clone();
bWBorder4.position.set(4.625, 9.35, -6.125);
bWBorder4.castShadow = true;
bWBorder4.receiveShadow = true;
bStation.add(bWBorder4);

// Windows
const bg6 = new THREE.BoxGeometry(7, 6.7, 0.5);
const bm6 = new THREE.MeshStandardMaterial({
    color: 0x0000ff,
    transparent: true,
    opacity: 0.3
});
const bWindows1 = new THREE.Mesh(bg6, bm6);
bWindows1.position.set(-8.5, 9.35, -6.125);
bWindows1.castShadow = true;
bWindows1.receiveShadow = true;
bStation.add(bWindows1);

const bWindows2 = bWindows1.clone();
bWindows2.position.set(8.5, 9.35, -6.125);
bWindows2.castShadow = true;
bWindows2.receiveShadow = true;
bStation.add(bWindows2);

const bg7 = new THREE.BoxGeometry(9.250, 6.7, 0.5);
const bm7 = new THREE.MeshStandardMaterial({
    color: 0x0000ff,
    transparent: true,
    opacity: 0.3
});
const bWindows3 = new THREE.Mesh(bg7, bm7);
bWindows3.position.set(-0.37, 9.35, -6.125);
bWindows3.castShadow = true;
bWindows3.receiveShadow = true;
bStation.add(bWindows3);

// Roof
const bg8 = new THREE.BoxGeometry(26.25, 0.75, 9.625);
const bm8 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const bRoof = new THREE.Mesh(bg8, bm8);
bRoof.position.set(0, 13.375, -2);
bRoof.castShadow = true;
bRoof.receiveShadow = true;
bStation.add(bRoof);

// Chair
bStation.position.set(110, 0, 5)
bStation.scale.set(2.5, 1.7, 2);
// scene.add(bStation);


// 1.3 Office
export const office = new THREE.Group();

// Wall
const og2 = new THREE.BoxGeometry(13.5, 3, 14.5);
const om2 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const oBWall = new THREE.Mesh(og2, om2);
oBWall.position.set(0, 1.5, 0.5);
oBWall.castShadow = true;
oBWall.receiveShadow = true;
office.add(oBWall);

const og3 = new THREE.BoxGeometry(12, 14, 12);
const om3 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const oTWall = new THREE.Mesh(og3, om3);
oTWall.position.set(0, 10, 0);
oTWall.castShadow = true;
oTWall.receiveShadow = true;
office.add(oTWall);

// Roof Border
const og4 = new THREE.BoxGeometry(1, 1, 12);
const om4 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const oRBorder = new THREE.Mesh(og4, om4);
oRBorder.position.set(5.5, 17.5, 0);
oRBorder.castShadow = true;
oRBorder.receiveShadow = true;
office.add(oRBorder);

const og5 = new THREE.BoxGeometry(10, 1, 1);
const om5 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const oRBorder2 = new THREE.Mesh(og5, om5);
oRBorder2.position.set(0, 17.5, -5.5);
oRBorder2.castShadow = true;
oRBorder2.receiveShadow = true;
office.add(oRBorder2);

const og6 = new THREE.BoxGeometry(1, 1, 12);
const om6 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const oRBorder3 = new THREE.Mesh(og6, om6);
oRBorder3.position.set(-5.5, 17.5, 0);
oRBorder3.castShadow = true;
oRBorder3.receiveShadow = true;
office.add(oRBorder3);

const og7 = new THREE.BoxGeometry(10, 1, 1);
const om7 = new THREE.MeshStandardMaterial({
    color: 0xff0000
});
const oRBorder4 = new THREE.Mesh(og7, om7);
oRBorder4.position.set(0, 17.5, 5.5);
oRBorder4.castShadow = true;
oRBorder4.receiveShadow = true;
office.add(oRBorder4);

// Stair
const og8 = new THREE.BoxGeometry(6, 0.75, 4);
const om8 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const oStair1 = new THREE.Mesh(og8, om8);
oStair1.position.set(0, 0.375, 9.75);
oStair1.castShadow = true;
oStair1.receiveShadow = true;
office.add(oStair1);

const og9 = new THREE.BoxGeometry(6, 0.75, 3);
const om9 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const oStair2 = new THREE.Mesh(og9, om9);
oStair2.position.set(0, 1.125, 9.25);
oStair2.castShadow = true;
oStair2.receiveShadow = true;
office.add(oStair2);

const og10 = new THREE.BoxGeometry(6, 0.75, 2);
const om10 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const oStair3 = new THREE.Mesh(og10, om10);
oStair3.position.set(0, 1.875, 8.75);
oStair3.castShadow = true;
oStair3.receiveShadow = true;
office.add(oStair3);

const og11 = new THREE.BoxGeometry(6, 0.75, 1);
const om11 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const oStair4 = new THREE.Mesh(og11, om11);
oStair4.position.set(0, 2.625, 8.25);
oStair4.castShadow = true;
oStair4.receiveShadow = true;
office.add(oStair4);

// Door
const og12 = new THREE.BoxGeometry(5, 6.5, 0.2);
const om12 = new THREE.MeshStandardMaterial({
    color: 0x0000ff
});
const oDoor = new THREE.Mesh(og12, om12);
oDoor.position.set(0, 6.25, 6.1);
oDoor.castShadow = true;
oDoor.receiveShadow = true;
office.add(oDoor);

//Centre Roof
const og13 = new THREE.BoxGeometry(3, 2.2, 4);
const om13 = new THREE.MeshStandardMaterial({
    color: 0x0000ff
});
const oCRoof = new THREE.Mesh(og13, om13);
oCRoof.position.set(-1.8, 18.1, -2);
oCRoof.castShadow = true;
oCRoof.receiveShadow = true;
office.add(oCRoof);

const og14 = new THREE.BoxGeometry(3.5, 0.5, 4.5);
const om14 = new THREE.MeshStandardMaterial({
    color: 0x00ff00
});
const oCRoof2 = new THREE.Mesh(og14, om14);
oCRoof2.position.set(-1.75, 19.45, -2);
oCRoof2.castShadow = true;
oCRoof2.receiveShadow = true;
office.add(oCRoof2);

office.position.set(-90, 0, 0);
office.scale.set(2.5, 3.5, 2.5);
// scene.add(office)


// 1.2 Cafe
export const cafe = new THREE.Group();

//Wall
const wg = new THREE.BoxGeometry(10, 10, 10);
const wm = new THREE.MeshStandardMaterial({
    color: 0xB55239
});
const wall = new THREE.Mesh(wg, wm);
wall.position.set(5, 5, 5);
wall.castShadow = true;
wall.receiveShadow = true;
cafe.add(wall);

// Door
const cdg1 = new THREE.BoxGeometry(3, 5, 0.75);
const cdm1 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const cDoor1 = new THREE.Mesh(cdg1, cdm1);
cDoor1.position.set(3.5, 2.5, 10.3615);
cDoor1.castShadow = true;
cDoor1.receiveShadow = true;
cafe.add(cDoor1);

const cdg2 = new THREE.BoxGeometry(3, 5, 0.5);
const cdm2 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const cDoor2 = new THREE.Mesh(cdg2, cdm2);
cDoor2.position.set(6.5, 2.5, 10.25);
cDoor2.castShadow = true;
cDoor2.receiveShadow = true;
cafe.add(cDoor2);

// Top Roof
const trg1 = new THREE.BoxGeometry(12, 1, 1);
const trm1 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const tRoof1 = new THREE.Mesh(trg1, trm1);
tRoof1.position.set(5, 10.5, 10.5);
tRoof1.castShadow = true;
tRoof1.receiveShadow = true;
cafe.add(tRoof1);

const trg2 = new THREE.BoxGeometry(12, 1, 1);
const trm2 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const tRoof2 = new THREE.Mesh(trg2, trm2);
tRoof2.position.set(5, 10.5, -0.5);
tRoof2.castShadow = true;
tRoof2.receiveShadow = true;
cafe.add(tRoof2);

const trg3 = new THREE.BoxGeometry(1, 1, 10);
const trm3 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const tRoof3 = new THREE.Mesh(trg3, trm3);
tRoof3.position.set(10.5, 10.5, 5);
tRoof3.castShadow = true;
tRoof3.receiveShadow = true;
cafe.add(tRoof3);

const trg4 = new THREE.BoxGeometry(1, 1, 10);
const trm4 = new THREE.MeshStandardMaterial({
    color: 0xffffff
});
const tRoof4 = new THREE.Mesh(trg4, trm4);
tRoof4.position.set(-0.5, 10.5, 5);
tRoof4.castShadow = true;
tRoof4.receiveShadow = true;
cafe.add(tRoof4);

//Front Roof
const frg = new THREE.BufferGeometry();

const frv = new Float32Array([
    //depan
    -4, 0, 3,
    4, 3, 0,
    -4, 3, 0,
    4, 0, 3,

    //kanan
    4, 0, 0,

    //kiri
    -4, 0, 0
]);

frg.setAttribute(
    'position',
    new THREE.BufferAttribute(frv, 3)
);

frg.setIndex([
    0, 1, 2,
    0, 3, 1,

    3, 4, 1,

    4, 2, 1,
    4, 5, 2,

    5, 2, 0,

    5, 3, 4,
    5, 0, 3
]);

frg.computeVertexNormals();

const frm = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide
});

const fRoof = new THREE.Mesh(frg, frm);
fRoof.position.set(5, 7, 10);
// windows.rotation.y = Math.PI / 1;
fRoof.castShadow = true;
fRoof.receiveShadow = true;
cafe.add(fRoof);

cafe.position.set(70, 0, -120);
cafe.scale.set(3.5, 3.5, 3.5);
// scene.add(cafe);

// 1.1 House
export const house = new THREE.Group();

//front
const g2 = new THREE.BoxGeometry(5, 6, 9);
const m2 = new THREE.MeshStandardMaterial({
    color: 0xB55239
});
const build1 = new THREE.Mesh(g2, m2);

build1.position.set(-2.5, 4.5, 4.5);
build1.castShadow = true;
build1.receiveShadow = true;
house.add(build1);

const g2a = new THREE.BoxGeometry(5, 1, 9);
const m2a = new THREE.MeshStandardMaterial({
    color: 0xD3D3D3
});
const build1a = new THREE.Mesh(g2a, m2a);

build1a.position.set(-2.5, 1, 4.5);
build1a.castShadow = true;
build1a.receiveShadow = true;
house.add(build1a);

//back
const g3 = new THREE.BoxGeometry(5, 6, 3.5);
const m3 = new THREE.MeshStandardMaterial({
    color: 0xB55239
});
const build2 = new THREE.Mesh(g3, m3);

build2.position.set(2.5, 4.5, 1.75);
build2.castShadow = true;
build2.receiveShadow = true;
house.add(build2);

const g3a = new THREE.BoxGeometry(5, 1, 3.5);
const m3a = new THREE.MeshStandardMaterial({
    color: 0xD3D3D3
});
const build2a = new THREE.Mesh(g3a, m3a);

build2a.position.set(2.5, 1, 1.75);
build2a.castShadow = true;
build2a.receiveShadow = true;
house.add(build2a);

//roof
const g4 = new THREE.BoxGeometry(5.75, 1, 9.75);
const m4 = new THREE.MeshStandardMaterial({
    color: 0xD3D3D3
});
const build3 = new THREE.Mesh(g4, m4);

build3.position.set(-2.5, 8, 4.5);
build3.castShadow = true;
build3.receiveShadow = true;
house.add(build3);

const g5 = new THREE.BoxGeometry(5.75, 1, 4.25);
const m5 = new THREE.MeshStandardMaterial({
    color: 0xD3D3D3
});
const build4 = new THREE.Mesh(g5, m5);

build4.position.set(2.5, 8, 1.75);
build4.castShadow = true;
build4.receiveShadow = true;
house.add(build4);

//gate
const g6 = new THREE.BoxGeometry(2, 4.5, 1);
const m6 = new THREE.MeshStandardMaterial({
    color: 0xD3D3D3
});
const gate1 = new THREE.Mesh(g6, m6);

gate1.position.set(1, 2.75, 8.5);
gate1.castShadow = true;
gate1.receiveShadow = true;
house.add(gate1);

const g7 = new THREE.BoxGeometry(1, 4.5, 5.5);
const m7 = new THREE.MeshStandardMaterial({
    color: 0xD3D3D3
});
const gate2 = new THREE.Mesh(g7, m7);

gate2.position.set(4.5, 2.75, 6.25);
gate2.castShadow = true;
gate2.receiveShadow = true;
house.add(gate2);

house.position.set(0, 0, -120);
house.scale.set(5, 5, 5);
// scene.add(house);

// // Cek Panjang, Lebar, Tinggi
// const box = new THREE.Box3().setFromObject(house);

// const ukuran = new THREE.Vector3();

// box.getSize(ukuran);

// console.log("Lebar:", ukuran.x);
// console.log("Tinggi:", ukuran.y);
// console.log("Panjang:", ukuran.z);

//Question 
export function questLvl1() {
    arrayQuestion();
    loopQuestion();
    branchQuestion();
    funcQuestion();
    varQuestion();
};

questLvl1();

// Light
const ambLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 5);
dirLight.position.set(32, 20, 0);

dirLight.shadow.bias = -0.0001;
// dirLight.shadow.normalBias = 0.02;

dirLight.castShadow = true;

// dirLight.shadow.radius = 5;

scene.add(dirLight);

function animate() {
    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);
}

animate();