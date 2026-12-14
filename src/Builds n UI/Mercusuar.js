import * as THREE from 'three';

export function mFunc() {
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
    
    return mercusuar;
};