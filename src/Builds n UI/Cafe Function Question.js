import * as THREE from 'three';
import { cafe, scene, camera } from '../main.js';
import { cFunc2 } from './Buildings Lvl 2/Cafe 2.js';

export function funcQuestion() {
    const pertanyaanFunc = [
        "Apa fungsi utama function?",
        "Tipe data untuk fungsi tanpa nilai kembali adalah",
        "Apa fungsi parameter?",
        "Output tambah(5, 3) jika fungsi mengembalikan a + b adalah ..",
        "Output dua kali pemanggilan tampil() yang mencetak \"Halo\" adalah .."
    ];
    const isiAFunc = [
        "Menghapus variabel",
        "int",
        "Nilai yang diterima fungsi",
        "15",
        "Halo"
    ];
    const isiBFunc = [
        "Mengelompokkan perintah agar dapat digunakan kembali",
        "float",
        "Hasil akhir program",
        "2",
        "HaloHalo"
    ];
    const isiCFunc = [
        "Menghentikan program",
        "void",
        "Mengulang fungsi",
        "8",
        "2"
    ];
    const isiDFunc = [
        "Mengulang program",
        "char",
        "Tipe data fungsi",
        "Error",
        "Error"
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
    const aOFunc = document.getElementById("A");
    const bOFunc = document.getElementById("B");
    const cOFunc = document.getElementById("C");
    const dOFunc = document.getElementById("D");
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

            if (cafe.children.includes(hasil[0].object)) {

                let urutanSF = 0;
                let benarL = 0;
                let salahL = 0;

                blur.style.display = "flex";
                tampilan.style.display = "flex";

                tittle.textContent = "Materi Fungsi";

                asK.textContent = pertanyaanFunc[urutanSF];
                aOFunc.textContent = isiAFunc[urutanSF];
                bOFunc.textContent = isiBFunc[urutanSF];
                cOFunc.textContent = isiCFunc[urutanSF];
                dOFunc.textContent = isiDFunc[urutanSF];
                total.textContent = remain[urutanSF];

                function cekJawaban() {
                    if (urutanSF === 5) {

                        if (benarL === 5 && salahL === 0) {
                            console.log("CAFE BERHASIL DI-UPGRADE!");
                            scene.remove(cafe);
                            const cafe2 = cFunc2();
                            scene.add(cafe2);
                        }

                        tampilan.style.display = "none";
                        blur.style.display = "none";


                        return;
                    }

                    asK.textContent = pertanyaanFunc[urutanSF];
                    aOFunc.textContent = isiAFunc[urutanSF];
                    bOFunc.textContent = isiBFunc[urutanSF];
                    cOFunc.textContent = isiCFunc[urutanSF];
                    dOFunc.textContent = isiDFunc[urutanSF];
                    total.textContent = remain[urutanSF];
                }

                // Close Button
                close.addEventListener("click", function close() {
                    urutanSF = 0;
                    tampilan.style.display = "none";
                    blur.style.display = "none";
                });

                // pertanyaan Fungsi 
                // Opsi A
                aOFunc.addEventListener("click", function () {
                    urutanSF += 1;

                    // Benar dan Salah
                    if (urutanSF == 1) {
                        salahL += 1;
                    } else if (urutanSF == 2) {
                        salahL += 1;
                    } else if (urutanSF == 3) {
                        benarL += 1;
                    } else if (urutanSF == 4) {
                        salahL += 1;
                    } else if (urutanSF == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban()
                });

                // Opsi B
                bOFunc.addEventListener("click", function () {
                    urutanSF += 1;

                    // Benar dan Salah
                    if (urutanSF == 1) {
                        benarL += 1;
                    } else if (urutanSF == 2) {
                        salahL += 1;
                    } else if (urutanSF == 3) {
                        salahL += 1;
                    } else if (urutanSF == 4) {
                        salahL += 1;
                    } else if (urutanSF == 5) {
                        benarL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban()
                });

                // Opsi C
                cOFunc.addEventListener("click", function () {
                    urutanSF += 1;

                    // Benar dan Salah
                    if (urutanSF == 1) {
                        salahL += 1;
                    } else if (urutanSF == 2) {
                        benarL += 1;
                    } else if (urutanSF == 3) {
                        salahL += 1;
                    } else if (urutanSF == 4) {
                        benarL += 1;
                    } else if (urutanSF == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban()
                });

                // Opsi D
                dOFunc.addEventListener("click", function () {
                    urutanSF += 1;

                    // Benar dan Salah
                    if (urutanSF == 1) {
                        salahL += 1;
                    } else if (urutanSF == 2) {
                        salahL += 1;
                    } else if (urutanSF == 3) {
                        salahL += 1;
                    } else if (urutanSF == 4) {
                        salahL += 1;
                    } else if (urutanSF == 5) {
                        salahL += 1;
                        tampilan.style.display = "none";
                        blur.style.display = "none";
                    }

                    cekJawaban()
                });
            }
        }
    });
};