import * as THREE from 'three';
import { camera } from '../main.js';

export function sfx() {
    const listener = new THREE.AudioListener();
    camera.add(listener);

    const audioLoader = new THREE.AudioLoader();

    const hover = new THREE.Audio(listener);
    const click = new THREE.Audio(listener);
    const bgMusic = new THREE.Audio(listener);
    const qHover = new THREE.Audio(listener);
    const qClick = new THREE.Audio(listener);

    const mMenu = document.getElementById("interB");
    const play = document.getElementById("Play");
    const qOption = document.getElementById("Option");

    // Hover Main Menu
    audioLoader.load('./src/Music n Sound Effect/universfield-soft-ui-click-147352.mp3', function (buffer) {
        hover.setBuffer(buffer);
        hover.setLoop(false);
        hover.setVolume(1);
    });

    mMenu.addEventListener("mouseenter", async function () {
        await listener.context.resume();
        const hSound = hover.clone();
        hSound.play();
    });

    // Click Main Menu
    audioLoader.load('./src/Music n Sound Effect/soundreality-interface-204503.mp3', function (buffer) {
        click.setBuffer(buffer);
        click.setLoop(false);
        click.setVolume(1);

        console.log("yey berhasil lagi.");
    });

    mMenu.addEventListener("click", async function () {
        await listener.context.resume();
        const cSound = click.clone();
        cSound.play();
    });

    // Background Music
    audioLoader.load('./src/Music n Sound Effect/Backsound Gameplay.mp3', function (buffer) {
        bgMusic.setBuffer(buffer);
        bgMusic.setLoop(true);
        bgMusic.setVolume(1);
    });

    play.addEventListener("click", async function () {
        await listener.context.resume();
        bgMusic.play();
    });

    // Hover Quest
    audioLoader.load('./src/Music n Sound Effect/universfield-soft-ui-click-147352.mp3', function (buffer) {
        qHover.setBuffer(buffer);
        qHover.setLoop(false);
        qHover.setVolume(1);
    });
    
    qOption.addEventListener("mouseenter", async function () {
        await listener.context.resume();
        const qhSound = qHover.clone();
        qhSound.play();
    });

    // Click Quest
    audioLoader.load('./src/Music n Sound Effect/soundreality-interface-204503.mp3', function (buffer) {
        qClick.setBuffer(buffer);
        qClick.setLoop(false);
        qClick.setVolume(1);

    });

    qOption.addEventListener("click", async function () {
        await listener.context.resume();
        const qcSound = qClick.clone();
        qcSound.play();
    });


};