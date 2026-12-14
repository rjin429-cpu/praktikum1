import * as THREE from 'three';
import { house, scene, camera } from '../main.js';
import { hFunc2 } from './Buildings Lvl 2/House 2.js'

export function varQuestion() {
    const pertanyaanVar = [
        "Apa fungsi variabel dalam C++?",
        "Tipe data untuk menyimpan bilangan desimal adalah ..",
        "Tipe data untuk menyimpan satu karakter adalah ..",
        "Output int x = 10; double y = 2.5; cout << x + y; adalah ..",
        "Apa nilai x setelah kode int x = 5; x += 3; dijalankan?"
    ];
    const isiAVar = [
        "Menyimpan data",
        "int",
        "string",
        "12",
        "2"
    ];
    const isiBVar = [
        "Mengulang perintah",
        "char",
        "char",
        "10",
        "15"
    ];
    const isiCVar = [
        "Menghapus program",
        "float",
        "double",
        "2.5",
        "8"
    ];
    const isiDVar = [
        "Mengakhiri fungsi",
        "bool",
        "int",
        "12.5",
        "5"
    ];
    const remain = [
        "0/5 Terjawab",
        "1/5 Terjawab",
        "2/5 Terjawab",
        "3/5 Terjawab",
        "4/5 Terjawab",
        "5/5 Terjawab"
    ]

    const tittle = document.getElementById("Material");

    const asK = document.getElementById("Ask");
    const aOVar = document.getElementById("A");
    const bOVar = document.getElementById("B");
    const cOVar = document.getElementById("C");
    const dOVar = document.getElementById("D");
    const total = document.getElementById("Remained");
    const close = document.getElementById("Close");
    const tampilan = document.getElementById("Question");
    const blur = document.getElementById("questBlur");

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    window.addEventListener("click", function () {

        if (event.target.closest('#questBlur, #Interface, #HTPBlur')) {
            console.log("uii");
            return
        };

        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);

        const hasil = raycaster.intersectObjects(scene.children, true);

        if (hasil.length > 0) {

            const objek = hasil[0].object;

            if (house.children.includes(hasil[0].object)) {

                let urutanSVar = 0;
                let benarL = 0;
                let salahL = 0;

                tampilan.style.display = "flex";
                blur.style.display = "flex";
                tittle.style.width = "400px";

                tittle.textContent = "Materi Tipe Data & Variabel";

                asK.textContent = pertanyaanVar[urutanSVar];
                aOVar.textContent = isiAVar[urutanSVar];
                bOVar.textContent = isiBVar[urutanSVar];
                cOVar.textContent = isiCVar[urutanSVar];
                dOVar.textContent = isiDVar[urutanSVar];
                total.textContent = remain[urutanSVar];

                function cekJawaban() {
                    if (urutanSVar === 5) {

                        if (benarL === 5 && salahL === 0) {
                            console.log("RUMAH BERHASIL DI-UPGRADE!");
                            scene.remove(house);
                            const house2 = hFunc2();
                            scene.add(house2);
                        }

                        tampilan.style.display = "none";
                        blur.style.display = "none";


                        return;
                    }

                    asK.textContent = pertanyaanVar[urutanSVar];
                    aOVar.textContent = isiAVar[urutanSVar];
                    bOVar.textContent = isiBVar[urutanSVar];
                    cOVar.textContent = isiCVar[urutanSVar];
                    dOVar.textContent = isiDVar[urutanSVar];
                    total.textContent = remain[urutanSVar];
                }

                // Close Button
                close.addEventListener("click", function () {
                    urutanSVar = 0;
                    tampilan.style.display = "none";
                    blur.style.display = "none";
                });

                // pertanyaan Array 
                // Opsi A
                aOVar.addEventListener("click", function () {
                    urutanSVar += 1;

                    // Benar dan Salah
                    if (urutanSVar == 1) {
                        benarL += 1;
                    } else if (urutanSVar == 2) {
                        salahL += 1;
                    } else if (urutanSVar == 3) {
                        salahL += 1;
                    } else if (urutanSVar == 4) {
                        salahL += 1;
                    } else if (urutanSVar == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });

                // Opsi B
                bOVar.addEventListener("click", function () {
                    urutanSVar += 1;

                    // Benar dan Salah
                    if (urutanSVar == 1) {
                        salahL += 1;
                    } else if (urutanSVar == 2) {
                        salahL += 1;
                    } else if (urutanSVar == 3) {
                        benarL += 1;
                    } else if (urutanSVar == 4) {
                        salahL += 1;
                    } else if (urutanSVar == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }
                    cekJawaban();
                });

                // Opsi C
                cOVar.addEventListener("click", function () {
                    urutanSVar += 1;

                    // Benar dan Salah
                    if (urutanSVar == 1) {
                        salahL += 1;
                    } else if (urutanSVar == 2) {
                        benarL += 1;
                    } else if (urutanSVar == 3) {
                        salahL += 1;
                    } else if (urutanSVar == 4) {
                        benarL += 1;
                    } else if (urutanSVar == 5) {
                        benarL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });

                // Opsi D
                dOVar.addEventListener("click", function () {
                    urutanSVar += 1;

                    // Benar dan Salah
                    if (urutanSVar == 1) {
                        salahL += 1;
                    } else if (urutanSVar == 2) {
                        salahL += 1;
                    } else if (urutanSVar == 3) {
                        salahL += 1;
                    } else if (urutanSVar == 4) {
                        benarL += 1;
                    } else if (urutanSVar == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });
            };
        };
    });
};