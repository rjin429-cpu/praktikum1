import * as THREE from 'three';

export function hFunc() {
    const house = new THREE.Group();

    //front
    const g2 = new THREE.BoxGeometry(5, 6, 9);
    const m2 = new THREE.MeshStandardMaterial({
        color: 0xB55239
    });
    const build1 = new THREE.Mesh(g2, m2);

    build1.position.set(-2.5, 4.5, 4.5);
    build1.castShadow = true;
    build1.receiveShadow = true;
    house.add(build1);

    const g2a = new THREE.BoxGeometry(5, 1, 9);
    const m2a = new THREE.MeshStandardMaterial({
        color: 0xD3D3D3
    });
    const build1a = new THREE.Mesh(g2a, m2a);

    build1a.position.set(-2.5, 1, 4.5);
    build1a.castShadow = true;
    build1a.receiveShadow = true;
    house.add(build1a);

    //back
    const g3 = new THREE.BoxGeometry(5, 6, 3.5);
    const m3 = new THREE.MeshStandardMaterial({
        color: 0xB55239
    });
    const build2 = new THREE.Mesh(g3, m3);

    build2.position.set(2.5, 4.5, 1.75);
    build2.castShadow = true;
    build2.receiveShadow = true;
    house.add(build2);

    const g3a = new THREE.BoxGeometry(5, 1, 3.5);
    const m3a = new THREE.MeshStandardMaterial({
        color: 0xD3D3D3
    });
    const build2a = new THREE.Mesh(g3a, m3a);

    build2a.position.set(2.5, 1, 1.75);
    build2a.castShadow = true;
    build2a.receiveShadow = true;
    house.add(build2a);

    //roof
    const g4 = new THREE.BoxGeometry(5.75, 1, 9.75);
    const m4 = new THREE.MeshStandardMaterial({
        color: 0xD3D3D3
    });
    const build3 = new THREE.Mesh(g4, m4);

    build3.position.set(-2.5, 8, 4.5);
    build3.castShadow = true;
    build3.receiveShadow = true;
    house.add(build3);

    const g5 = new THREE.BoxGeometry(5.75, 1, 4.25);
    const m5 = new THREE.MeshStandardMaterial({
        color: 0xD3D3D3
    });
    const build4 = new THREE.Mesh(g5, m5);

    build4.position.set(2.5, 8, 1.75);
    build4.castShadow = true;
    build4.receiveShadow = true;
    house.add(build4);

    //gate
    const g6 = new THREE.BoxGeometry(2, 4.5, 1);
    const m6 = new THREE.MeshStandardMaterial({
        color: 0xD3D3D3
    });
    const gate1 = new THREE.Mesh(g6, m6);

    gate1.position.set(1, 2.75, 8.5);
    gate1.castShadow = true;
    gate1.receiveShadow = true;
    house.add(gate1);

    const g7 = new THREE.BoxGeometry(1, 4.5, 5.5);
    const m7 = new THREE.MeshStandardMaterial({
        color: 0xD3D3D3
    });
    const gate2 = new THREE.Mesh(g7, m7);

    gate2.position.set(4.5, 2.75, 6.25);
    gate2.castShadow = true;
    gate2.receiveShadow = true;
    house.add(gate2);

    const hsGlassMat = new THREE.MeshStandardMaterial({
        color: 0x83cddd,
        transparent: true,
        opacity: 0.58,
        roughness: 0.22
    });
    const hsFrameMat = new THREE.MeshStandardMaterial({
        color: 0xf4e7d2,
        roughness: 0.7
    });
    const hsWoodMat = new THREE.MeshStandardMaterial({
        color: 0x69483a,
        roughness: 0.8
    });
    const hsGreenMat = new THREE.MeshStandardMaterial({
        color: 0x4d8753,
        roughness: 0.9
    });

    // Jendela pada bidang depan rumah (bagian dinding x negatif)
    for (let x of [-4.1, -1.1]) {
        const pane = new THREE.Mesh(
            new THREE.BoxGeometry(1.6, 2.1, 0.18),
            hsGlassMat
        );
        pane.position.set(x, 4.7, 9.08);
        house.add(pane);

        // Bingkai atas dan bawah
        for (let y of [3.55, 5.85]) {
            const frame = new THREE.Mesh(
                new THREE.BoxGeometry(1.9, 0.16, 0.28),
                hsFrameMat
            );
            frame.position.set(x, y, 9.1);
            house.add(frame);
        }

        // Bingkai samping
        for (let side of [-1, 1]) {
            const frame = new THREE.Mesh(
                new THREE.BoxGeometry(0.16, 2.25, 0.28),
                hsFrameMat
            );
            frame.position.set(x + side * 0.88, 4.7, 9.1);
            house.add(frame);
        }

        // Palang tengah jendela
        const crossbar = new THREE.Mesh(
            new THREE.BoxGeometry(1.55, 0.12, 0.3),
            hsFrameMat
        );
        crossbar.position.set(x, 4.7, 9.12);
        house.add(crossbar);
    }

    // Lis pintu dan gagang
    const hsDoorFrame = new THREE.Mesh(
        new THREE.BoxGeometry(2.25, 4.75, 0.18),
        hsWoodMat
    );
    hsDoorFrame.position.set(3, 2.75, 9.04);
    house.add(hsDoorFrame);

    const hsDoorPanel = new THREE.Mesh(
        new THREE.BoxGeometry(1.65, 4.1, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x9a684a })
    );
    hsDoorPanel.position.set(3, 2.75, 9.16);
    house.add(hsDoorPanel);

    const hsHandle = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 8, 8),
        new THREE.MeshStandardMaterial({
            color: 0xe8bd68,
            metalness: 0.7,
            roughness: 0.25
        })
    );
    hsHandle.position.set(3.5, 2.8, 9.3);
    house.add(hsHandle);

    // Lampu teras di atas pintu
    const hsPorchLamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.65, 0.35),
        new THREE.MeshStandardMaterial({
            color: 0xffe6a6,
            emissive: 0xffc45b,
            emissiveIntensity: 0.45
        })
    );
    hsPorchLamp.position.set(1, 4, 9.12);
    house.add(hsPorchLamp);

    // Cerobong kecil di bagian atap belakang
    const hsChimney = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 2.4, 1.15),
        new THREE.MeshStandardMaterial({ color: 0x9b5c48 })
    );
    hsChimney.position.set(3.5, 9.1, 1.8);
    house.add(hsChimney);

    const hsChimneyCap = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.25, 1.45),
        hsFrameMat
    );
    hsChimneyCap.position.set(3.5, 10.35, 1.8);
    house.add(hsChimneyCap);

    // Pot tanaman di dekat pintu
    for (let x of [-5.5, 5.5]) {
        const pot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.55, 0.42, 0.9, 8),
            new THREE.MeshStandardMaterial({ color: 0xc77b52 })
        );
        pot.position.set(x, 0.45, 9.8);
        house.add(pot);

        const plant = new THREE.Mesh(
            new THREE.SphereGeometry(0.8, 10, 8),
            hsGreenMat
        );
        plant.scale.set(0.9, 1.25, 0.9);
        plant.position.set(x, 1.45, 9.8);
        house.add(plant);
    }

    return house;
}