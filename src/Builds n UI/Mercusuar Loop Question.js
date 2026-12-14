import * as THREE from 'three';
import { mPohon, mercusuar, scene, camera } from '../main.js';
import { mFunc2 } from './Buildings Lvl 2/Mercusuar 2.js';

export function loopQuestion() {
    const pertanyaanLoop = [
        "Apa fungsi utama perulangan (loop) dalam C++?",
        "Manakah yang termasuk jenis perulangan dalam C++?",
        "Apa fungsi i++ dalam perulangan?",
        "Apa output: for (int i = 1; i <= 4; i++) { cout << i << \" \"; }",
        "Berapa kali \"Belajar\" ditampilkan jika i=0 dan while(i<3), dengan i++ setiap perulangan?"
    ];
    const isiALoop = [
        "Menyimpan banyak data",
        "for, while, do-while",
        "Membagi nilai dengan 2",
        "1 2 3 4 5",
        "5 kali"
    ];
    const isiBLoop = [
        "Menjalankan instruksi secara berulang",
        "if, else, switch",
        "Mengurangi nilai sebanyak 1",
        "0 1 2 3",
        "3 kali"
    ];
    const isiCLoop = [
        "Menghentikan program",
        "int, float, double",
        "Mengalikan nilai dengan 2",
        "1 2 3 4",
        "2 kali"
    ];
    const isiDLoop = [
        "Membandingkan dua nilai",
        "cin, cout, endl",
        "Menambah nilai sebanyak 1",
        "4 3 2 1",
        "4 kali"
    ];
    const remain = [
        "0/5 Terjawab",
        "1/5 Terjawab",
        "2/5 Terjawab",
        "3/5 Terjawab",
        "4/5 Terjawab",
        "5/5 Terjawab"
    ]

    const titleLoop = document.getElementById("Material");

    const asK = document.getElementById("Ask");
    const aOLoop = document.getElementById("A");
    const bOLoop = document.getElementById("B");
    const cOLoop = document.getElementById("C");
    const dOLoop = document.getElementById("D");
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

            if (mercusuar.children.includes(hasil[0].object)) {

                let urutanSL = 0;
                let benarL = 0;
                let salahL = 0;

                tampilan.style.display = "flex";
                blur.style.display = "flex";

                titleLoop.textContent = "Materi Loop";

                asK.textContent = pertanyaanLoop[urutanSL];
                aOLoop.textContent = isiALoop[urutanSL];
                bOLoop.textContent = isiBLoop[urutanSL];
                cOLoop.textContent = isiCLoop[urutanSL];
                dOLoop.textContent = isiDLoop[urutanSL];
                total.textContent = remain[urutanSL];

                function cekJawaban() {
                    if (urutanSL === 5) {

                        if (benarL === 5 && salahL === 0) {
                            console.log("MERCUSUAR BERHASIL DI-UPGRADE!");
                            scene.remove(mercusuar, mPohon);
                            const mercusuar2 = mFunc2();
                            scene.add(mercusuar2);
                        }

                        tampilan.style.display = "none";
                        blur.style.display = "none";


                        return;
                    }

                    asK.textContent = pertanyaanLoop[urutanSL];
                    aOLoop.textContent = isiALoop[urutanSL];
                    bOLoop.textContent = isiBLoop[urutanSL];
                    cOLoop.textContent = isiCLoop[urutanSL];
                    dOLoop.textContent = isiDLoop[urutanSL];
                    total.textContent = remain[urutanSL];
                }

                // Close Button
                close.addEventListener("click", function close() {
                    urutanSL = 0;
                    tampilan.style.display = "none";
                    blur.style.display = "none";
                });

                // pertanyaan Array 
                // Opsi A
                aOLoop.addEventListener("click", function () {
                    urutanSL += 1;

                    // Benar dan Salah
                    if (urutanSL == 1) {
                        salahL += 1;
                    } else if (urutanSL == 2) {
                        benarL += 1;
                    } else if (urutanSL == 3) {
                        salahL += 1;
                    } else if (urutanSL == 4) {
                        salahL += 1;
                    } else if (urutanSL == 5) {
                        salahL += 1;
                        urutanSL -= 5;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });

                // Opsi B
                bOLoop.addEventListener("click", function () {
                    urutanSL += 1;

                    // Benar dan Salah
                    if (urutanSL == 1) {
                        benarL += 1;
                    } else if (urutanSL == 2) {
                        salahL += 1;
                    } else if (urutanSL == 3) {
                        salahL += 1;
                    } else if (urutanSL == 4) {
                        salahL += 1;
                    } else if (urutanSL == 5) {
                        benarL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });

                // Opsi C
                cOLoop.addEventListener("click", function () {
                    urutanSL += 1;

                    // Benar dan Salah
                    if (urutanSL == 1) {
                        salahL += 1;
                    } else if (urutanSL == 2) {
                        salahL += 1;
                    } else if (urutanSL == 3) {
                        salahL += 1;
                    } else if (urutanSL == 4) {
                        benarL += 1;
                    } else if (urutanSL == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });

                // Opsi D
                dOLoop.addEventListener("click", function () {
                    urutanSL += 1;

                    // Benar dan Salah
                    if (urutanSL == 1) {
                        salahL += 1;
                    } else if (urutanSL == 2) {
                        salahL += 1;
                    } else if (urutanSL == 3) {
                        benarL += 1;
                    } else if (urutanSL == 4) {
                        salahL += 1;
                    } else if (urutanSL == 5) {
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
