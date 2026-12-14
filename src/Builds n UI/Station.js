import * as THREE from 'three';

export function sFunc() {

    const bStation = new THREE.Group();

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
        color: 0x557A55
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

    // ===== DETAIL TAMBAHAN: STASIUNBUS =====
    // ===== DETAIL STASIUN BUS =====

    const bsDarkMat = new THREE.MeshStandardMaterial({
        color: 0x263b4a,
        roughness: 0.65
    });
    const bsWoodMat = new THREE.MeshStandardMaterial({
        color: 0x9b6745,
        roughness: 0.8
    });
    const bsGlassMat = new THREE.MeshStandardMaterial({
        color: 0x8ed5e5,
        transparent: true,
        opacity: 0.45,
        roughness: 0.2
    });
    const bsGreenMat = new THREE.MeshStandardMaterial({
        color: 0x4f8b58,
        roughness: 0.9
    });
    const bsSignMat = new THREE.MeshStandardMaterial({
        color: 0x174e59,
        roughness: 0.6
    });

    // Papan nama di sisi depan stasiun
    const bsSign = new THREE.Mesh(
        new THREE.BoxGeometry(10, 1.8, 0.35),
        bsSignMat
    );
    bsSign.position.set(0, 13.35, 3);
    bStation.add(bsSign);

    // Lis papan nama
    const bsSignTop = new THREE.Mesh(
        new THREE.BoxGeometry(10.4, 0.18, 0.45),
        new THREE.MeshStandardMaterial({ color: 0xf3c76b })
    );
    bsSignTop.position.set(0, 14.33, 3);
    bStation.add(bsSignTop);

    // Bangku tunggu di bagian dalam
    const bsBenchSeat = new THREE.Mesh(
        new THREE.BoxGeometry(10, 0.65, 2),
        bsWoodMat
    );
    bsBenchSeat.position.set(0, 3.2, -1.5);
    bStation.add(bsBenchSeat);

    const bsBenchBack = new THREE.Mesh(
        new THREE.BoxGeometry(10, 2.2, 0.5),
        bsWoodMat
    );
    bsBenchBack.position.set(0, 4.45, -2.35);
    bStation.add(bsBenchBack);

    // Kaki bangku
    for (let x of [-4.2, 4.2]) {
        const leg = new THREE.Mesh(
            new THREE.BoxGeometry(0.45, 2.5, 0.55),
            bsDarkMat
        );
        leg.position.set(x, 1.55, -1.5);
        bStation.add(leg);
    }

    // Panel informasi jadwal pada sisi dalam
    const bsInfoBoard = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 3.6, 0.3),
        bsDarkMat
    );
    bsInfoBoard.position.set(-9.5, 9.3, -5.55);
    bStation.add(bsInfoBoard);

    // Garis-garis dekorasi pada panel jadwal
    for (let i = 0; i < 4; i++) {
        const line = new THREE.Mesh(
            new THREE.BoxGeometry(2.2, 0.16, 0.12),
            new THREE.MeshStandardMaterial({ color: 0xf3d58a })
        );
        line.position.set(-9.5, 10.35 - i * 0.7, -5.35);
        bStation.add(line);
    }

    // Lampu plafon
    for (let x of [-8, 0, 8]) {
        const lamp = new THREE.Mesh(
            new THREE.BoxGeometry(2.2, 0.18, 1.2),
            new THREE.MeshStandardMaterial({
                color: 0xfff0bd,
                emissive: 0xffd77a,
                emissiveIntensity: 0.35
            })
        );
        lamp.position.set(x, 12.85, -1.5);
        bStation.add(lamp);
    }

    // Pot tanaman di kedua ujung area tunggu
    for (let x of [-8, 8.5]) {
        const pot = new THREE.Mesh(
            new THREE.CylinderGeometry(1.05, 0.8, 1.6, 8),
            new THREE.MeshStandardMaterial({ color: 0xc77b52 })
        );
        pot.position.set(x, 0.8, -2);
        bStation.add(pot);

        const leaves = new THREE.Mesh(
            new THREE.SphereGeometry(1.5, 10, 8),
            bsGreenMat
        );
        leaves.scale.set(1, 1.35, 1);
        leaves.position.set(x, 2.6, -2);
        bStation.add(leaves);
    }

    // Tiang kecil pembatas antrean
    for (let x of [-7, 7]) {
        const post = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 2.2, 8),
            bsDarkMat
        );
        post.position.set(x, 1.1, 2);
        bStation.add(post);

        const cap = new THREE.Mesh(
            new THREE.SphereGeometry(0.28, 8, 8),
            new THREE.MeshStandardMaterial({ color: 0xf3c76b })
        );
        cap.position.set(x, 2.25, 2);
        bStation.add(cap);
    }

    return bStation;
};