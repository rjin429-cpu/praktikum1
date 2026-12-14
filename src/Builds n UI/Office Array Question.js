import * as THREE from 'three';
import { office, scene, camera } from '../main.js';
import { oFunc2 } from './Buildings Lvl 2/Office 2.js';

export function arrayQuestion() {
    const pertanyaanArray = [
        "Apa yang dimaksud dengan array?",
        "Manakah deklarasi array yang benar?",
        "Indeks pertama array C++?",
        "'int angka[4] = {10, 20, 30, 40};' Apa hasil dari angka[2]?",
        "'int nilai[3] = {10, 40, 60}' Bagaimana cara mengubah nilai elemen kedua array menjadi 50?"
    ];
    const isiAArray = [
        "Struktur data untuk menyimpan banyak nilai dengan tipe data yang sama",
        "int angka = [5];",
        "-1",
        "40",
        "nilai[2] = 50"
    ];
    const isiBArray = [
        "Variabel untuk menyimpan satu nilai",
        "array angka[5];",
        "1",
        "10",
        "nilai[1] = 50"
    ];
    const isiCArray = [
        "Perintah untuk mengulang kode",
        "int angka[5];",
        "0",
        "20",
        "nilai[0] = 50"
    ];
    const isiDArray = [
        "Fungsi untuk menampilkan output",
        "int[5] angka;",
        "2",
        "30",
        "nilai[3] = 50"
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
    const aOArray = document.getElementById("A");
    const bOArray = document.getElementById("B");
    const cOArray = document.getElementById("C");
    const dOArray = document.getElementById("D");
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

            if (office.children.includes(hasil[0].object)) {


                let urutanSA = 0;
                let benarA = 0;
                let salahA = 0;

                tampilan.style.display = "flex";
                blur.style.display = "flex";

                tittle.textContent = "Materi Array";

                asK.textContent = pertanyaanArray[urutanSA];
                aOArray.textContent = isiAArray[urutanSA];
                bOArray.textContent = isiBArray[urutanSA];
                cOArray.textContent = isiCArray[urutanSA];
                dOArray.textContent = isiDArray[urutanSA];
                total.textContent = remain[urutanSA];

                function cekJawaban() {
                    if (urutanSA === 5) {

                        if (benarA === 5 && salahA === 0) {
                            console.log("RUMAH BERHASIL DI-UPGRADE!");
                            scene.remove(office);
                            const office2 = oFunc2();
                            scene.add(office2);
                        }

                        tampilan.style.display = "none";
                        blur.style.display = "none";


                        return;
                    }

                    asK.textContent = pertanyaanArray[urutanSA];
                    aOArray.textContent = isiAArray[urutanSA];
                    bOArray.textContent = isiBArray[urutanSA];
                    cOArray.textContent = isiCArray[urutanSA];
                    dOArray.textContent = isiDArray[urutanSA];
                    total.textContent = remain[urutanSA];
                }

                // Close Button
                close.addEventListener("click", function close() {
                    urutanSA = 0;
                    tampilan.style.display = "none";
                    blur.style.display = "none";
                });

                // pertanyaan Array 
                // Opsi A
                aOArray.addEventListener("click", function () {
                    urutanSA += 1;

                    // Benar dan Salah
                    if (urutanSA == 1) {
                        benarA += 1;
                    } else if (urutanSA == 2) {
                        salahA += 1;
                    } else if (urutanSA == 3) {
                        salahA += 1;
                    } else if (urutanSA == 4) {
                        salahA += 1;
                    } else if (urutanSA == 5) {
                        salahA += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }
                    cekJawaban();
                });

                // Opsi B
                bOArray.addEventListener("click", function () {
                    urutanSA += 1;

                    // Benar dan Salah
                    if (urutanSA == 1) {
                        salahA += 1;
                    } else if (urutanSA == 2) {
                        salahA += 1;
                    } else if (urutanSA == 3) {
                        salahA += 1;
                    } else if (urutanSA == 4) {
                        salahA += 1;
                    } else if (urutanSA == 5) {
                        benarA += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }
                    cekJawaban();
                });

                // Opsi C
                cOArray.addEventListener("click", function () {
                    urutanSA += 1;

                    // Benar dan Salah
                    if (urutanSA == 1) {
                        salahA += 1;
                    } else if (urutanSA == 2) {
                        benarA += 1;
                    } else if (urutanSA == 3) {
                        benarA += 1;
                    } else if (urutanSA == 4) {
                        salahA += 1;
                    } else if (urutanSA == 5) {
                        salahA += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });

                // Opsi D
                dOArray.addEventListener("click", function () {
                    urutanSA += 1;

                    // Benar dan Salah
                    if (urutanSA == 1) {
                        salahA += 1;
                    } else if (urutanSA == 2) {
                        salahA += 1;
                    } else if (urutanSA == 3) {
                        salahA += 1;
                    } else if (urutanSA == 4) {
                        benarA += 1;
                    } else if (urutanSA == 5) {
                        salahA += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban();
                });
            };
        };
    });
};