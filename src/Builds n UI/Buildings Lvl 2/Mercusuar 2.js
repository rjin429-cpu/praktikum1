import * as THREE from 'three';

export function mFunc2() {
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

    // ===== DETAIL TAMBAHAN: MERCUSUAR =====
    // ===== DETAIL MERCUSUAR =====

    // Material detail
    const lmWindowMat = new THREE.MeshStandardMaterial({
        color: 0x263746,
        roughness: 0.35,
        metalness: 0.15
    });
    const lmFrameMat = new THREE.MeshStandardMaterial({
        color: 0xf5e6c8,
        roughness: 0.7
    });
    const lmDoorMat = new THREE.MeshStandardMaterial({
        color: 0x553b32,
        roughness: 0.75
    });
    const lmGoldMat = new THREE.MeshStandardMaterial({
        color: 0xf2c66d,
        metalness: 0.55,
        roughness: 0.3
    });

    // Jendela kecil mengikuti sisi-sisi badan mercusuar.
    // Dibuat pada bagian putih/merah tanpa mengubah geometri badan utama.
    const lmWindowRows = [
        [57, 24.25],
        [72, 22.75],
        [87, 21.25],
        [102, 19.75],
        [117, 18.25],
        [132, 16.75],
        [147, 15.25]
    ];

    for (const [floorY, bodyRadius] of lmWindowRows) {
        for (let side = 0; side < 6; side++) {
            // Posisi diarahkan ke tengah bidang datar prisma segi enam.
            const angle = ((side + 0.5) / 6) * Math.PI * 2;
            const radius = bodyRadius * Math.cos(Math.PI / 6) + 0.12;
            const win = new THREE.Mesh(
                new THREE.BoxGeometry(4.2, 5.2, 0.35),
                lmWindowMat
            );

            win.position.set(
                Math.sin(angle) * radius,
                floorY,
                Math.cos(angle) * radius
            );
            win.rotation.y = angle;
            win.castShadow = true;
            mercusuar.add(win);

            // Bingkai tipis di atas dan bawah jendela
            const topFrame = new THREE.Mesh(
                new THREE.BoxGeometry(4.6, 0.35, 0.48),
                lmFrameMat
            );
            topFrame.position.copy(win.position);
            topFrame.position.y += 2.75;
            topFrame.rotation.y = angle;
            mercusuar.add(topFrame);

            const bottomFrame = topFrame.clone();
            bottomFrame.position.y -= 5.5;
            mercusuar.add(bottomFrame);
        }
    }

    // Pintu utama pada sisi depan (menghadap +Z)
    const lmDoor = new THREE.Mesh(
        new THREE.BoxGeometry(7, 12, 0.45),
        lmDoorMat
    );
    lmDoor.position.set(0, 6, 26.1);
    mercusuar.add(lmDoor);

    // Panel kecil pada pintu
    const lmDoorPanel = new THREE.Mesh(
        new THREE.BoxGeometry(4.8, 8.5, 0.18),
        new THREE.MeshStandardMaterial({ color: 0x765044 })
    );
    lmDoorPanel.position.set(0, 6.1, 26.35);
    mercusuar.add(lmDoorPanel);

    // Gagang pintu
    const lmHandle = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 10, 10),
        lmGoldMat
    );
    lmHandle.position.set(2.1, 6, 26.55);
    mercusuar.add(lmHandle);

    // Lis dekoratif di sekitar pintu
    const lmDoorTop = new THREE.Mesh(
        new THREE.BoxGeometry(8.2, 0.55, 0.65),
        lmFrameMat
    );
    lmDoorTop.position.set(0, 12.25, 26.1);
    mercusuar.add(lmDoorTop);

    // Jendela kaca ruang lampu di puncak
    const lmLanternWindowMat = new THREE.MeshStandardMaterial({
        color: 0x8bd5e8,
        transparent: true,
        opacity: 0.55,
        roughness: 0.2,
        metalness: 0.1
    });
    for (let side = 0; side < 6; side++) {
        const angle = ((side + 0.5) / 6) * Math.PI * 2;
        const pane = new THREE.Mesh(
            new THREE.BoxGeometry(10.5, 17, 0.25),
            lmLanternWindowMat
        );
        pane.position.set(
            Math.sin(angle) * (14 * Math.cos(Math.PI / 6) + 0.12),
            178,
            Math.cos(angle) * (14 * Math.cos(Math.PI / 6) + 0.12)
        );
        pane.rotation.y = angle;
        mercusuar.add(pane);
    }

    // Pita emas kecil di atas ruang lampu
    const lmTopAccent = new THREE.Mesh(
        new THREE.CylinderGeometry(14.4, 14.4, 0.65, 6),
        lmGoldMat
    );
    lmTopAccent.position.set(0, 190.1, 0);
    mercusuar.add(lmTopAccent);

    // Lampu pusat ruang mercusuar
    const lmLamp = new THREE.Mesh(
        new THREE.SphereGeometry(3.2, 16, 12),
        new THREE.MeshStandardMaterial({
            color: 0xfff1b0,
            emissive: 0xffc34d,
            emissiveIntensity: 1.2
        })
    );
    lmLamp.position.set(0, 178, 0);
    mercusuar.add(lmLamp);

    // =========================================================
    // LEVEL 2: RUMAH PENJAGA + POHON DEKORATIF
    // Bangunan mercusuar Level 1 tidak diubah.
    // Tinggi rumah sekitar 100 unit (hampir setengah mercusuar).
    // =========================================================

    const l2HouseWallMat = new THREE.MeshStandardMaterial({
        color: 0xf0dfc2,
        roughness: 0.85
    });
    const l2HouseRoofMat = new THREE.MeshStandardMaterial({
        color: 0x984f43,
        roughness: 0.82
    });
    const l2HouseWoodMat = new THREE.MeshStandardMaterial({
        color: 0x76503b,
        roughness: 0.85
    });
    const l2HouseGlassMat = new THREE.MeshStandardMaterial({
        color: 0x83c5d8,
        roughness: 0.25,
        metalness: 0.1
    });
    const l2HouseTrimMat = new THREE.MeshStandardMaterial({
        color: 0xffe8c2,
        roughness: 0.7
    });

    // Rumah diletakkan di samping mercusuar (sisi +X).
    // Semua koordinat berikut lokal terhadap Group mercusuar.
    const l2House = new THREE.Group();
    l2House.position.set(77, 0, 0);

    // Pondasi rumah.
    const l2HouseFoundation = new THREE.Mesh(
        new THREE.BoxGeometry(50, 4, 45),
        new THREE.MeshStandardMaterial({ color: 0x99958a, roughness: 1 })
    );
    l2HouseFoundation.position.y = 2;
    l2House.add(l2HouseFoundation);

    // Badan utama rumah: tinggi 65 unit.
    const l2HouseBody = new THREE.Mesh(
        new THREE.BoxGeometry(46, 65, 41),
        l2HouseWallMat
    );
    l2HouseBody.position.y = 36.5;
    l2HouseBody.castShadow = true;
    l2HouseBody.receiveShadow = true;
    l2House.add(l2HouseBody);

    // Lis pemisah lantai dan lis bagian atas dinding.
    const l2FloorBand = new THREE.Mesh(
        new THREE.BoxGeometry(47.5, 2.2, 42.5),
        l2HouseTrimMat
    );
    l2FloorBand.position.y = 35;
    l2House.add(l2FloorBand);

    const l2UpperBand = new THREE.Mesh(
        new THREE.BoxGeometry(47.5, 2, 42.5),
        l2HouseTrimMat
    );
    l2UpperBand.position.y = 67;
    l2House.add(l2UpperBand);

    // Pintu depan yang tinggi.
    const l2HouseDoor = new THREE.Mesh(
        new THREE.BoxGeometry(10, 23, 0.8),
        l2HouseWoodMat
    );
    l2HouseDoor.position.set(0, 13.5, 20.9);
    l2House.add(l2HouseDoor);

    const l2DoorPanel = new THREE.Mesh(
        new THREE.BoxGeometry(7, 16, 0.25),
        new THREE.MeshStandardMaterial({ color: 0x93664b, roughness: 0.8 })
    );
    l2DoorPanel.position.set(0, 14, 21.4);
    l2House.add(l2DoorPanel);

    const l2DoorKnob = new THREE.Mesh(
        new THREE.SphereGeometry(0.9, 10, 8),
        lmGoldMat
    );
    l2DoorKnob.position.set(3.2, 13.5, 21.9);
    l2House.add(l2DoorKnob);

    // Jendela lantai bawah dan atas di sisi depan.
    for (const floorY of [21, 52]) {
        for (const windowX of [-14, 14]) {
            const windowFrame = new THREE.Mesh(
                new THREE.BoxGeometry(10.5, 14, 1),
                l2HouseTrimMat
            );
            windowFrame.position.set(windowX, floorY, 21);
            l2House.add(windowFrame);

            const windowGlass = new THREE.Mesh(
                new THREE.BoxGeometry(8, 11.5, 0.45),
                l2HouseGlassMat
            );
            windowGlass.position.set(windowX, floorY, 21.6);
            l2House.add(windowGlass);

            const windowDivider = new THREE.Mesh(
                new THREE.BoxGeometry(0.8, 11.5, 0.7),
                l2HouseTrimMat
            );
            windowDivider.position.set(windowX, floorY, 21.95);
            l2House.add(windowDivider);
        }
    }

    // Dua jendela di sisi samping rumah.
    for (const windowZ of [-10, 10]) {
        const sideFrame = new THREE.Mesh(
            new THREE.BoxGeometry(1, 13, 9),
            l2HouseTrimMat
        );
        sideFrame.position.set(23.2, 51, windowZ);
        l2House.add(sideFrame);

        const sideGlass = new THREE.Mesh(
            new THREE.BoxGeometry(0.45, 10.5, 6.5),
            l2HouseGlassMat
        );
        sideGlass.position.set(23.8, 51, windowZ);
        l2House.add(sideGlass);
    }

    // Balkon kecil di depan lantai atas.
    const l2BalconyFloor = new THREE.Mesh(
        new THREE.BoxGeometry(30, 2, 8),
        l2HouseWoodMat
    );
    l2BalconyFloor.position.set(0, 38, 25);
    l2House.add(l2BalconyFloor);

    // Pagar balkon.
    for (const bx of [-14, -7, 0, 7, 14]) {
        const railPost = new THREE.Mesh(
            new THREE.BoxGeometry(1, 6, 1),
            l2HouseTrimMat
        );
        railPost.position.set(bx, 42, 28.5);
        l2House.add(railPost);
    }

    const balconyRail = new THREE.Mesh(
        new THREE.BoxGeometry(30, 1, 1),
        l2HouseTrimMat
    );
    balconyRail.position.set(0, 45, 28.5);
    l2House.add(balconyRail);

    // Kanopi kecil di atas pintu masuk.
    const l2PorchRoof = new THREE.Mesh(
        new THREE.BoxGeometry(16, 1.8, 9),
        l2HouseRoofMat
    );
    l2PorchRoof.position.set(0, 27, 26);
    l2House.add(l2PorchRoof);

    // Lampu kecil di area pintu.
    const l2PorchLight = new THREE.Mesh(
        new THREE.SphereGeometry(1.5, 10, 8),
        new THREE.MeshStandardMaterial({
            color: 0xffe5a3,
            emissive: 0xffc45b,
            emissiveIntensity: 0.8
        })
    );
    l2PorchLight.position.set(0, 30, 22);
    l2House.add(l2PorchLight);

    l2House.traverse((object) => {
        if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;
        }
    });

    mercusuar.add(l2House);

    // Dua pohon dekoratif dengan tinggi sekitar 30 unit,
    // disesuaikan agar proporsional terhadap rumah.
    function l2CreateTree(x, z, scale = 1) {
        const tree = new THREE.Group();
        tree.position.set(x, 0, z);
        tree.scale.setScalar(scale);

        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(1.8, 2.5, 15, 7),
            new THREE.MeshStandardMaterial({ color: 0x79523b, roughness: 1 })
        );
        trunk.position.y = 7.5;
        trunk.castShadow = true;
        tree.add(trunk);

        const foliageMat = new THREE.MeshStandardMaterial({
            color: 0x5d8757,
            roughness: 1
        });
        const foliage = new THREE.Mesh(
            new THREE.DodecahedronGeometry(9, 1),
            foliageMat
        );
        foliage.position.y = 19;
        foliage.scale.set(1.05, 0.9, 1);
        foliage.castShadow = true;
        tree.add(foliage);

        const foliageTop = new THREE.Mesh(
            new THREE.DodecahedronGeometry(6, 1),
            new THREE.MeshStandardMaterial({ color: 0x83a96a, roughness: 1 })
        );
        foliageTop.position.set(2.5, 24, 1);
        foliageTop.scale.set(1, 0.85, 1);
        foliageTop.castShadow = true;
        tree.add(foliageTop);

        mercusuar.add(tree);
    }

    // Satu pohon di sisi belakang rumah dan satu di sisi depannya.
    l2CreateTree(112, -34, 1.05);
    l2CreateTree(112, 39, 0.95);

    // =========================================================
    // AKHIR LEVEL 2: RUMAH DAN POHON
    // =========================================================

    mercusuar.scale.set(0.3, 0.4, 0.3);
    mercusuar.position.set(-97, 0.65, 45);
    return mercusuar;

};