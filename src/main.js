import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mFunc } from './Builds n UI/mercusuar.js';
import { loopQuestion } from './Builds n UI/Mercusuar Loop Question.js';
import { oFunc } from './Builds n UI/Office.js';
import { arrayQuestion } from './Builds n UI/Office Array Question.js';
import { cFunc } from './Builds n UI/Cafe.js';
import { funcQuestion } from './Builds n UI/Cafe Function Question.js';
import { hFunc } from './Builds n UI/House.js';
import { varQuestion } from './Builds n UI/House Var & Tipe Data Question.js';
import { sFunc } from './Builds n UI/Station.js';
import { branchQuestion } from './Builds n UI/Station Branch Question.js';
import { interFace } from './Builds n UI/Interface.js';
import { sfx } from './Music n Sound Effect/Sfx n Background Music.js';
import { balaiKota } from './Builds n UI/City Hall.js';

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x35B8E8);
export const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);
renderer.setPixelRatio(window.devicePixelRatio);

renderer.shadowMap.enabled = true;

document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.minDistance = 70;
controls.maxDistance = 200;

controls.maxPolarAngle = Math.PI / 2;

camera.position.set(0, 10, 140);

controls.target.set(0, 50, 0);

controls.enableZoom = true;
controls.enableRotate = true;
controls.enablePan = true;

function orbitControls() {
    requestAnimationFrame(orbitControls);

    controls.update();

    renderer.render(scene, camera);
}

orbitControls();

// Music n Background
sfx();

// Interface
interFace();

// Objek
// -----1.1...........
// Bawah
const tanah = new THREE.Group();

// Tanah Coklat
const tg1 = new THREE.BoxGeometry(120, 4, 70);
const tm1 = new THREE.MeshStandardMaterial({
    color: 0x8B4513
});
const tDirt = new THREE.Mesh(tg1, tm1);
tDirt.position.set(0, -8, 0);
tDirt.castShadow = true;
tDirt.receiveShadow = true;
tanah.add(tDirt);

// Rumput
const tg2 = new THREE.BoxGeometry(70, 6, 70);
const tm2 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const tGrass = new THREE.Mesh(tg2, tm2);
tGrass.position.set(25, -3, 0);
tGrass.castShadow = true;
tGrass.receiveShadow = true;
tanah.add(tGrass);

const tg3 = new THREE.BoxGeometry(20, 6, 30);
const tm3 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const tGrass2 = new THREE.Mesh(tg3, tm3);
tGrass2.position.set(-20, -3, -20);
tGrass2.castShadow = true;
tGrass2.receiveShadow = true;
tanah.add(tGrass2);

const tg9 = new THREE.BoxGeometry(28, 1.5, 15);
const tm9 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const mGrass2 = new THREE.Mesh(tg9, tm9);
mGrass2.position.set(-42, -0.25, 23);
mGrass2.castShadow = true;
mGrass2.receiveShadow = true;
tanah.add(mGrass2);

// Pasir
const tg4 = new THREE.BoxGeometry(10, 6, 30);
const tm4 = new THREE.MeshStandardMaterial({
    color: 0xE8D5A3
});
const tSand = new THREE.Mesh(tg4, tm4);
tSand.position.set(-35, -3, -20);
tSand.castShadow = true;
tSand.receiveShadow = true;
tanah.add(tSand);

const tg5 = new THREE.BoxGeometry(30, 6, 10);
const tm5 = new THREE.MeshStandardMaterial({
    color: 0xE8D5A3
});
const tSand2 = new THREE.Mesh(tg5, tm5);
tSand2.position.set(-25, -3, 0);
tSand2.castShadow = true;
tSand2.receiveShadow = true;
tanah.add(tSand2);

const tg6 = new THREE.BoxGeometry(10, 6, 30);
const tm6 = new THREE.MeshStandardMaterial({
    color: 0xE8D5A3
});
const tSand3 = new THREE.Mesh(tg6, tm6);
tSand3.position.set(-15, -3, 20);
tSand3.castShadow = true;
tSand3.receiveShadow = true;
tanah.add(tSand3);

// Laut
const tg7 = new THREE.BoxGeometry(20, 5, 40);
const tm7 = new THREE.MeshStandardMaterial({
    color: 0x20BFC1
});
const tOcean = new THREE.Mesh(tg7, tm7);
tOcean.position.set(-50, -3.5, -15);
tOcean.castShadow = true;
tOcean.receiveShadow = true;
tanah.add(tOcean);

const tg8 = new THREE.BoxGeometry(40, 5, 30);
const tm8 = new THREE.MeshStandardMaterial({
    color: 0x20BFC1
});
const tOcean2 = new THREE.Mesh(tg8, tm8);
tOcean2.position.set(-40, -3.5, 20);
tOcean2.castShadow = true;
tOcean2.receiveShadow = true;
tanah.add(tOcean2);

tanah.scale.set(2, 2, 2);
scene.add(tanah);

// ---------1.2-------------
// Road
const road = new THREE.Group();

const tg10 = new THREE.BoxGeometry(10, 0.5, 50);
const tm10 = new THREE.MeshStandardMaterial({
    color: 0x171717
});
const road1 = new THREE.Mesh(tg10, tm10);
road1.position.set(-45, 0.25, -45);
road1.castShadow = true;
road1.receiveShadow = true;
road.add(road1);

const tg11 = new THREE.BoxGeometry(40, 0.5, 10);
const tm11 = new THREE.MeshStandardMaterial({
    color: 0x171717
});
const road2 = new THREE.Mesh(tg11, tm11);
road2.position.set(-20, 0.25, -25);
road2.castShadow = true;
road2.receiveShadow = true;
road.add(road2);

const tg12 = new THREE.BoxGeometry(10, 0.5, 90);
const tm12 = new THREE.MeshStandardMaterial({
    color: 0x171717
});
const road3 = new THREE.Mesh(tg12, tm12);
road3.position.set(-5, 0.25, 25);
road3.castShadow = true;
road3.receiveShadow = true;
road.add(road3);

const tg13 = new THREE.BoxGeometry(120, 0.5, 10);
const tm13 = new THREE.MeshStandardMaterial({
    color: 0x171717
});
const road4 = new THREE.Mesh(tg13, tm13);
road4.position.set(60, 0.25, -25);
road4.castShadow = true;
road4.receiveShadow = true;
road.add(road4);

const tg14 = new THREE.BoxGeometry(110, 0.5, 10);
const tm14 = new THREE.MeshStandardMaterial({
    color: 0x171717
});
const road5 = new THREE.Mesh(tg14, tm14);
road5.position.set(55, 0.25, 25);
road5.castShadow = true;
road5.receiveShadow = true;
road.add(road5);

const tg15 = new THREE.BoxGeometry(10, 0.5, 90);
const tm15 = new THREE.MeshStandardMaterial({
    color: 0x171717
});
const road6 = new THREE.Mesh(tg15, tm15);
road6.position.set(115, 0.25, 25);
road6.castShadow = true;
road6.receiveShadow = true;
road.add(road6);

const tg16 = new THREE.BoxGeometry(10, 0.5, 40);
const tm16 = new THREE.MeshStandardMaterial({
    color: 0x171717
});
const road7 = new THREE.Mesh(tg16, tm16);
road7.position.set(50, 0.25, -50);
road7.castShadow = true;
road7.receiveShadow = true;
road.add(road7);

const road8 = road5.clone();
road8.position.set(55, 0.25, 65);
road8.castShadow = true;
road8.receiveShadow = true;
road.add(road8);

scene.add(road);

// ---------1.3-------------
// Mercusuar
export const mercusuar = mFunc();
mercusuar.scale.set(0.3, 0.4, 0.3);
mercusuar.position.set(-97, 0.65, 45);

scene.add(mercusuar);

// Office
export const office = oFunc();
office.scale.set(1.5, 2, 1.5);
office.position.set(70, 0.5, -55);
office.receiveShadow = true;
office.castShadow = true;
scene.add(office);

// Cafe
export const cafe = cFunc();
cafe.position.set(-35, 0.5, -65);
cafe.scale.set(3, 3, 3);
scene.add(cafe);

// House
export const house = hFunc();
house.position.set(35, -1, 0);
house.scale.set(3, 3, 3);
house.rotation.y = -Math.PI / 2;
scene.add(house);

// Station
export const bStation = sFunc();
bStation.position.set(27, 0, -35);
bStation.scale.set(1, 1, 1);
scene.add(bStation);

//City Hall
const cHall = balaiKota();
cHall.position.set(55, 0, 45);
cHall.scale.set(0.95, 2, 0.95);
// cHall.rotation.y = Math.PI;
scene.add(cHall);

// -----------------1.4-------------
// Trotoar
const trotoar = new THREE.Group();

const tg17 = new THREE.BoxGeometry(85, 0.5, 40);
const tm17 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const trotoar1 = new THREE.Mesh(tg17, tm17);
trotoar1.position.set(2.5, 0.25, -50);
trotoar1.castShadow = true;
trotoar1.receiveShadow = true;
trotoar.add(trotoar1);

const tg18 = new THREE.BoxGeometry(65, 0.5, 40);
const tm18 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const trotoar2 = new THREE.Mesh(tg18, tm18);
trotoar2.position.set(87.5, 0.25, -50);
trotoar2.castShadow = true;
trotoar2.receiveShadow = true;
trotoar.add(trotoar2);

const tg19 = new THREE.BoxGeometry(110, 0.5, 40);
const tm19 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const trotoar3 = new THREE.Mesh(tg19, tm19);
trotoar3.position.set(55, 0.25, 0);
trotoar3.castShadow = true;
trotoar3.receiveShadow = true;
trotoar.add(trotoar3);

const tg25 = new THREE.BoxGeometry(110, 0.5, 30);
const tm25 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const trotoar4 = new THREE.Mesh(tg25, tm25);
trotoar4.position.set(55, 0.25, 45);
trotoar4.castShadow = true;
trotoar4.receiveShadow = true;
trotoar.add(trotoar4);

scene.add(trotoar);

// ---------------1.5-------------
const tBorder = new THREE.Group();

const tg20 = new THREE.BoxGeometry(1.5, 1.5, 40);
const tm20 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const tBorder1 = new THREE.Mesh(tg20, tm20);
tBorder1.position.set(-39.25, 1.25, -50);
tBorder1.castShadow = true;
tBorder1.receiveShadow = true;
tBorder.add(tBorder1);

const tg21 = new THREE.BoxGeometry(82, 1.5, 1.5);
const tm21 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const tBorder2 = new THREE.Mesh(tg21, tm21);
tBorder2.position.set(2.5, 1.25, -30.75);
tBorder2.castShadow = true;
tBorder2.receiveShadow = true;
tBorder.add(tBorder2);

const tBorder3 = tBorder1.clone();
tBorder3.position.set(44.25, 1.25, -50);
tBorder.add(tBorder3);


const tBorder4 = tBorder3.clone();
tBorder4.position.set(55.75, 1.25, -50);
tBorder.add(tBorder4);

const tg22 = new THREE.BoxGeometry(63.5, 1.5, 1.5);
const tm22 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const tBorder5 = new THREE.Mesh(tg22, tm22);
tBorder5.position.set(88.25, 1.25, -30.75);
tBorder5.castShadow = true;
tBorder5.receiveShadow = true;
tBorder.add(tBorder5);

const tg23 = new THREE.BoxGeometry(1.5, 1.5, 40);
const tm23 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const tBorder6 = new THREE.Mesh(tg23, tm23);
tBorder6.position.set(0.75, 1.25, 0);
tBorder6.castShadow = true;
tBorder6.receiveShadow = true;
tBorder.add(tBorder6);

const tBorder7 = tBorder6.clone();
tBorder7.position.set(109.25, 1.25, 0);
tBorder7.castShadow = true;
tBorder7.receiveShadow = true;
tBorder.add(tBorder7);

const tg24 = new THREE.BoxGeometry(107, 1.5, 1.5);
const tm24 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const tBorder8 = new THREE.Mesh(tg24, tm24);
tBorder8.position.set(55, 1.25, -19.25);
tBorder8.castShadow = true;
tBorder8.receiveShadow = true;
tBorder.add(tBorder8);

const tBorder9 = tBorder8.clone();
tBorder9.position.set(55, 1.25, 19.25);
tBorder9.castShadow = true;
tBorder9.receiveShadow = true;
tBorder.add(tBorder9);


const tg26 = new THREE.BoxGeometry(1.5, 1.5, 30);
const tm26 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const tBorder10 = new THREE.Mesh(tg26, tm26);
tBorder10.position.set(0.75, 1.25, 45);
tBorder10.castShadow = true;
tBorder10.receiveShadow = true;
tBorder.add(tBorder10);

const tBorder11 = tBorder10.clone();
tBorder11.position.set(109.25, 1.26, 45);
tBorder11.castShadow = true;
tBorder11.receiveShadow = true;
tBorder.add(tBorder11);

const tg27 = new THREE.BoxGeometry(107, 1.5, 1.5);
const tm27 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const tBorder12 = new THREE.Mesh(tg27, tm27);
tBorder12.position.set(55, 1.25, 30.75);
tBorder12.castShadow = true;
tBorder12.receiveShadow = true;
tBorder.add(tBorder12);

const tBorder13 = tBorder12.clone();
tBorder13.position.set(55, 1.25, 59.25);
tBorder13.castShadow = true;
tBorder13.receiveShadow = true;
tBorder.add(tBorder13);

scene.add(tBorder);

// ---------------1.6--------------
// GARDEN
const garden = new THREE.Group();

// Border
const tg28 = new THREE.BoxGeometry(35, 1.5, 1.5);
const tm28 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const gBorder1 = new THREE.Mesh(tg28, tm28);
gBorder1.position.set(22.5, 1.25, -65);
gBorder1.castShadow = true;
gBorder1.receiveShadow = true;
garden.add(gBorder1);

const gBorder2 = gBorder1.clone();
gBorder2.position.set(22.5, 1.25, -50.75);
gBorder2.castShadow = true;
gBorder2.receiveShadow = true;
garden.add(gBorder2);

const tg29 = new THREE.BoxGeometry(1.5, 1.5, 12.75);
const tm29 = new THREE.MeshStandardMaterial({
    color: 0x817568
});
const gBorder3 = new THREE.Mesh(tg29, tm29);
gBorder3.position.set(5.75, 1.25, -57.875);
gBorder3.castShadow = true;
gBorder3.receiveShadow = true;
garden.add(gBorder3);

const gBorder4 = gBorder3.clone();
gBorder4.position.set(39.25, 1.25, -57.875);
gBorder4.castShadow = true;
gBorder4.receiveShadow = true;
garden.add(gBorder4);

const tg30 = new THREE.BoxGeometry(32, 0.5, 12.75);
const tm30 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const gGrass1 = new THREE.Mesh(tg30, tm30);
gGrass1.position.set(22.5, 0.75, -57.875);
gGrass1.castShadow = true;
gGrass1.receiveShadow = true;
garden.add(gGrass1);

scene.add(garden);

const garden2 = garden.clone();
garden2.position.set(83, 0, 55);
garden2.scale.set(0.8, 1, 1.8);

scene.add(garden2);

const garden3 = garden2.clone();
garden3.position.set(55, 0, 104);
garden3.scale.set(1.2, 1, 1.8);

scene.add(garden3);

// Tree
const pohonA = new THREE.Group();

const pg1 = new THREE.BoxGeometry(1, 6, 1);
const pm1 = new THREE.MeshStandardMaterial({
    color: 0xB55239
});
const bPohon1 = new THREE.Mesh(pg1, pm1);
bPohon1.position.set(0, 0, 0);
pohonA.add(bPohon1);

const pg2 = new THREE.BoxGeometry(5, 9, 5);
const pm2 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const dPohon1 = new THREE.Mesh(pg2, pm2);
dPohon1.position.set(0, 7.5, 0);
pohonA.add(dPohon1);
pohonA.position.set(25, 4.5, -56);

scene.add(pohonA);

const pohon2A = pohonA.clone();
pohon2A.position.set(14, 4.5, -60);
scene.add(pohon2A);

const pohon3A = pohonA.clone();
pohon3A.position.set(35, 4.5, -58);
scene.add(pohon3A);

// -------------------------------------
const pohonB = new THREE.Group();

const pg3 = new THREE.BoxGeometry(1.5, 6, 1.5);
const pm3 = new THREE.MeshStandardMaterial({
    color: 0xB55239
});
const bPohon5 = new THREE.Mesh(pg3, pm3);
bPohon5.position.set(0, 0, 0);
pohonB.add(bPohon5);

const pg4 = new THREE.CylinderGeometry(
    2,
    5,
    5,
    6
);
const pm4 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const dPohon5 = new THREE.Mesh(pg4, pm4);
dPohon5.position.set(0, 5.5, 0);
pohonB.add(dPohon5);

const pg5 = new THREE.CylinderGeometry(
    1,
    4,
    4,
    6
);
const pm5 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const dPohon6 = new THREE.Mesh(pg5, pm5);
dPohon6.position.set(0, 10, 0);
pohonB.add(dPohon6);

const pg6 = new THREE.CylinderGeometry(
    0,
    3,
    4,
    6
);
const pm6 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const dPohon7 = new THREE.Mesh(pg6, pm6);
dPohon7.position.set(0, 14, 0);
pohonB.add(dPohon7);

pohonB.scale.set(1.3, 1.3, 1.3);
pohonB.position.set(95, 5, -42);
scene.add(pohonB);

const pohon2B = pohonB.clone();
pohon2B.position.set(108, 5, -48);
scene.add(pohon2B);

const pohon3B = pohonB.clone();
pohon3B.position.set(100, 5, -56);
scene.add(pohon3B);

// ---------------------------------
const pohonC = new THREE.Group();

const pg7 = new THREE.BoxGeometry(1.5, 6, 1.5);
const pm7 = new THREE.MeshStandardMaterial({
    color: 0xB55239
});
const bPohon4 = new THREE.Mesh(pg7, pm7);
bPohon4.position.set(0, 0, 0);
pohonC.add(bPohon4);

const pg8 = new THREE.SphereGeometry(1, 20, 20);
const pm8 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const dPohon4 = new THREE.Mesh(pg8, pm8);
dPohon4.position.set(0, 9.9, 0);
dPohon4.scale.set(5, 7, 5);
pohonC.add(dPohon4);

const pg9 = new THREE.SphereGeometry(1, 20, 20);
const pm9 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const dPohon4a = new THREE.Mesh(pg9, pm9);
dPohon4a.position.set(3, 11.5, 3.8);
dPohon4a.scale.set(2, 2.5, 2);
pohonC.add(dPohon4a);

const pg10 = new THREE.SphereGeometry(1, 20, 20);
const pm10 = new THREE.MeshStandardMaterial({
    color: 0x4CAF24
});
const dPohon4b = new THREE.Mesh(pg10, pm10);
dPohon4b.position.set(-5, 8.2, -2);
dPohon4b.scale.set(3, 3.5, 3);
pohonC.add(dPohon4b);

pohonC.scale.set(1.4, 1.4, 1.4);
pohonC.position.set(95, 5, -7);
scene.add(pohonC);

const pohon2C = pohonC.clone();
pohon2C.position.set(86, 5, 6);
scene.add(pohon2C);

const pohon3C = pohonC.clone();
pohon3C.position.set(69, 5, -7);
scene.add(pohon3C);

// ------------------------------
export const mPohon = new THREE.Group();

const mPohon1 = pohonB.clone();
mPohon1.position.set(-83, 4, 54);
mPohon.add(mPohon1);

const mPohon2 = mPohon1.clone();
mPohon2.position.set(-65, 4, 47);
mPohon.add(mPohon2);

const mPohon3 = mPohon2.clone();
mPohon3.position.set(-70, 4, 34);
mPohon.add(mPohon3);

const mPohon4 = mPohon3.clone();
mPohon4.position.set(-80, 4, 42);
mPohon.add(mPohon4);

const mPohon5 = mPohon3.clone();
mPohon5.position.set(-90, 4, 32);
mPohon.add(mPohon5);

scene.add(mPohon);

// -----------------------------------
// const bTree = new THREE.Group();

// const bTree1 = pohonKelapa();
// bTree1.position.set(-70, 0, -70);
// bTree1.scale.set(2, 2, 2);
// bTree.add(bTree1);

// scene.add(bTree);
// ------------------1.7-------------------
// Trotoar Road
const trm = new THREE.MeshStandardMaterial({
    color: 0x817568
});

const trg1 = new THREE.BoxGeometry(10, 1.5, 37);
const tRoad1 = new THREE.Mesh(trg1, trm);
tRoad1.position.set(50, 1.25, 0);

scene.add(tRoad1);

// Question
loopQuestion();
arrayQuestion();
funcQuestion();
varQuestion();
branchQuestion();

//Light
const ambLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambLight);

const dirLight = new THREE.DirectionalLight(0xFFB347, 7);
dirLight.position.set(-60, 10, 30);
dirLight.castShadow = true;
scene.add(dirLight);

