import * as THREE from 'three';
import { bStation, scene, camera } from '../main.js';
import { sFunc2 } from './Buildings Lvl 2/Station 2.js';

export function branchQuestion() {
    const pertanyaanBranch = [
        "Apa fungsi percabangan else if?",
        "Apa fungsi break pada percabangan switch?",
        "Operator untuk memeriksa dua kondisi yang harus sama-sama benar adalah",
        "Output x = 12, jika x % 2 == 0 mencetak \"Genap\" selain itu \"Ganjil\"",
        "Jika nilai = 65, dengan kondisi nilai >= 80 mencetak A, nilai >= 60 mencetak B, selain itu C. Apa outputnya?"
    ];
    const isiABranch = [
        "Menyimpan nilai",
        "Menghentikan eksekusi case",
        "==",
        "12",
        "C"
    ];
    const isiBBranch = [
        "Menghentikan program",
        "Mengulang program",
        "!",
        "Ganjil",
        "B"
    ];
    const isiCBranch = [
        "Memeriksa kondisi alternatif",
        "Memeriksa kondisi",
        "||",
        "Error",
        "Error"
    ];
    const isiDBranch = [
        "Mengulang kondisi",
        "Mengakhiri seluruh program",
        "&&",
        "Genap",
        "A"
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
    const aOBranch = document.getElementById("A");
    const bOBranch = document.getElementById("B");
    const cOBranch = document.getElementById("C");
    const dOBranch = document.getElementById("D");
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

            if (bStation.children.includes(hasil[0].object)) {

                let urutanSB = 0;
                let benarL = 0;
                let salahL = 0;

                tampilan.style.display = "flex";
                blur.style.display = "flex";

                tittle.textContent = "Materi Percabangan";

                asK.textContent = pertanyaanBranch[urutanSB];
                aOBranch.textContent = isiABranch[urutanSB];
                bOBranch.textContent = isiBBranch[urutanSB];
                cOBranch.textContent = isiCBranch[urutanSB];
                dOBranch.textContent = isiDBranch[urutanSB];
                total.textContent = remain[urutanSB];

                function cekJawaban() {
                    if (urutanSB === 5) {

                        if (benarL === 5 && salahL === 0) {
                            console.log("STASIUN BERHASIL DI-UPGRADE!");
                            scene.remove(bStation);
                            const bStation2 = sFunc2();
                            scene.add(bStation2);
                        }

                        tampilan.style.display = "none";
                        blur.style.display = "none";

                        return;
                    }

                    asK.textContent = pertanyaanBranch[urutanSB];
                    aOBranch.textContent = isiABranch[urutanSB];
                    bOBranch.textContent = isiBBranch[urutanSB];
                    cOBranch.textContent = isiCBranch[urutanSB];
                    dOBranch.textContent = isiDBranch[urutanSB];
                    total.textContent = remain[urutanSB];
                };

                // Close Button
                close.addEventListener("click", function close() {
                    urutanSB = 0;
                    tampilan.style.display = "none";
                    blur.style.display = "none";
                });

                // pertanyaan Array 
                // Opsi A
                aOBranch.addEventListener("click", function () {
                    urutanSB += 1;

                    // Benar dan Salah
                    if (urutanSB == 1) {
                        salahL += 1;
                    } else if (urutanSB == 2) {
                        benarL += 1;
                    } else if (urutanSB == 3) {
                        salahL += 1;
                    } else if (urutanSB == 4) {
                        salahL += 1;
                    } else if (urutanSB == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }
                    cekJawaban();
                });

                // Opsi B
                bOBranch.addEventListener("click", function () {
                    urutanSB += 1;

                    // Benar dan Salah
                    if (urutanSB == 1) {
                        salahL += 1;
                    } else if (urutanSB == 2) {
                        salahL += 1;
                    } else if (urutanSB == 3) {
                        salahL += 1;
                    } else if (urutanSB == 4) {
                        salahL += 1;
                    } else if (urutanSB == 5) {
                        benarL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }
                    cekJawaban();
                });

                // Opsi C
                cOBranch.addEventListener("click", function () {
                    urutanSB += 1;

                    // Benar dan Salah
                    if (urutanSB == 1) {
                        benarL += 1;
                    } else if (urutanSB == 2) {
                        salahL += 1;
                    } else if (urutanSB == 3) {
                        salahL += 1;
                    } else if (urutanSB == 4) {
                        salahL += 1;
                    } else if (urutanSB == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });

                // Opsi D
                dOBranch.addEventListener("click", function () {
                    urutanSB += 1;

                    // Benar dan Salah
                    if (urutanSB == 1) {
                        salahL += 1;
                    } else if (urutanSB == 2) {
                        salahL += 1;
                    } else if (urutanSB == 3) {
                        benarL += 1;
                    } else if (urutanSB == 4) {
                        benarL += 1;
                    } else if (urutanSB == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });
            }
        }
    });
};