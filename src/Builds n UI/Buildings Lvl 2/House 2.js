import * as THREE from 'three';

export function hFunc2() {
    const house = new THREE.Group();

    // =================================
    // LEVEL 1 - KODE ASLI
    // =================================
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


    // =================================
    // LEVEL 2 - MATERIAL TAMBAHAN
    // =================================

    const upperWallMat = new THREE.MeshStandardMaterial({
        color: 0xf1dfc4,
        roughness: 0.85
    });

    const upperGlassMat = new THREE.MeshStandardMaterial({
        color: 0x83cddd,
        transparent: true,
        opacity: 0.65,
        roughness: 0.2
    });

    const upperFrameMat = new THREE.MeshStandardMaterial({
        color: 0x69483a,
        roughness: 0.7
    });

    const upperRoofMat = new THREE.MeshStandardMaterial({
        color: 0xd3d3d3
    });

    const upperAccentMat = new THREE.MeshStandardMaterial({
        color: 0xb55239
    });


    // =================================
    // LANTAI DUA - RUANGAN UTAMA
    // =================================

    // Lantai ruangan
    const upperFloor = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 0.35, 8.5),
        upperWallMat
    );

    upperFloor.position.set(-2.5, 8.7, 4.5);
    upperFloor.castShadow = true;
    upperFloor.receiveShadow = true;
    house.add(upperFloor);

    // Dinding belakang
    const upperBackWall = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 3.5, 0.3),
        upperWallMat
    );

    upperBackWall.position.set(-2.5, 10.6, 0.55);
    upperBackWall.castShadow = true;
    house.add(upperBackWall);

    // Dinding kiri
    const upperLeftWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 3.5, 8.5),
        upperWallMat
    );

    upperLeftWall.position.set(-4.6, 10.6, 4.5);
    upperLeftWall.castShadow = true;
    house.add(upperLeftWall);

    // Dinding kanan
    const upperRightWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 3.5, 8.5),
        upperWallMat
    );

    upperRightWall.position.set(-0.4, 10.6, 4.5);
    upperRightWall.castShadow = true;
    house.add(upperRightWall);

    // Dinding depan bagian bawah
    const upperFrontBottom = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 0.55, 0.3),
        upperWallMat
    );

    upperFrontBottom.position.set(-2.5, 9.25, 8.55);
    house.add(upperFrontBottom);

    // Dinding depan bagian atas
    const upperFrontTop = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 0.55, 0.3),
        upperWallMat
    );

    upperFrontTop.position.set(-2.5, 11.95, 8.55);
    house.add(upperFrontTop);

    // Jendela depan lantai dua
    const upperFrontGlass = new THREE.Mesh(
        new THREE.BoxGeometry(3.7, 2.1, 0.15),
        upperGlassMat
    );

    upperFrontGlass.position.set(-2.5, 10.6, 8.55);
    house.add(upperFrontGlass);

    // Bingkai jendela horizontal
    for (let y of [9.5, 11.7]) {
        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(3.9, 0.14, 0.25),
            upperFrameMat
        );

        frame.position.set(-2.5, y, 8.65);
        house.add(frame);
    }

    // Bingkai jendela vertikal
    for (let x of [-4.35, -2.5, -0.65]) {
        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 2.1, 0.25),
            upperFrameMat
        );

        frame.position.set(x, 10.6, 8.65);
        house.add(frame);
    }

    // Atap ruangan lantai dua
    const upperRoof = new THREE.Mesh(
        new THREE.BoxGeometry(4.9, 0.45, 8.9),
        upperRoofMat
    );

    upperRoof.position.set(-2.5, 12.55, 4.5);
    upperRoof.castShadow = true;
    upperRoof.receiveShadow = true;
    house.add(upperRoof);

    // Lis atap depan
    const upperRoofFront = new THREE.Mesh(
        new THREE.BoxGeometry(4.9, 0.2, 0.25),
        upperAccentMat
    );

    upperRoofFront.position.set(-2.5, 12.35, 8.95);
    house.add(upperRoofFront);


    // =================================
    // BALKON - BAGIAN SAMPING
    // =================================

    // Balkon dibuat mengelilingi area cerobong,
    // sehingga cerobong Level 1 tetap terlihat.

    // Bagian kiri balkon
    const balconyLeft = new THREE.Mesh(
        new THREE.BoxGeometry(2.65, 0.25, 3.2),
        upperRoofMat
    );

    balconyLeft.position.set(1.325, 8.7, 1.75);
    balconyLeft.castShadow = true;
    balconyLeft.receiveShadow = true;
    house.add(balconyLeft);

    // Bagian kanan balkon
    const balconyRight = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.25, 3.2),
        upperRoofMat
    );

    balconyRight.position.set(4.675, 8.7, 1.75);
    balconyRight.castShadow = true;
    balconyRight.receiveShadow = true;
    house.add(balconyRight);

    // Bagian depan balkon
    const balconyFront = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.25, 0.9),
        upperRoofMat
    );

    balconyFront.position.set(3.5, 8.7, 0.65);
    house.add(balconyFront);

    // Bagian belakang balkon
    const balconyBack = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.25, 0.9),
        upperRoofMat
    );

    balconyBack.position.set(3.5, 8.7, 2.85);
    house.add(balconyBack);


    // =================================
    // PAGAR BALKON
    // =================================

    // Pagar depan
    const balconyRailFront = new THREE.Mesh(
        new THREE.BoxGeometry(4.7, 0.15, 0.15),
        upperFrameMat
    );

    balconyRailFront.position.set(2.5, 9.65, 0.15);
    house.add(balconyRailFront);

    // Pagar belakang
    const balconyRailBack = new THREE.Mesh(
        new THREE.BoxGeometry(4.7, 0.15, 0.15),
        upperFrameMat
    );

    balconyRailBack.position.set(2.5, 9.65, 3.35);
    house.add(balconyRailBack);

    // Pagar kiri
    const balconyRailLeft = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.15, 3.2),
        upperFrameMat
    );

    balconyRailLeft.position.set(0.15, 9.65, 1.75);
    house.add(balconyRailLeft);

    // Pagar kanan
    const balconyRailRight = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.15, 3.2),
        upperFrameMat
    );

    balconyRailRight.position.set(4.85, 9.65, 1.75);
    house.add(balconyRailRight);


    // Tiang pagar balkon
    for (let x of [0.2, 1.3, 2.5, 3.7, 4.8]) {
        for (let z of [0.15, 3.35]) {

            const post = new THREE.Mesh(
                new THREE.BoxGeometry(0.13, 1.05, 0.13),
                upperFrameMat
            );

            post.position.set(x, 9.1, z);
            house.add(post);
        }
    }

    for (let z of [0.7, 1.75, 2.8]) {
        for (let x of [0.15, 4.85]) {

            const post = new THREE.Mesh(
                new THREE.BoxGeometry(0.13, 1.05, 0.13),
                upperFrameMat
            );

            post.position.set(x, 9.1, z);
            house.add(post);
        }
    }


    // =================================
    // DEKORASI BALKON
    // =================================

    // Pot tanaman kecil
    for (let x of [0.7, 4.3]) {

        const balconyPot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.3, 0.23, 0.55, 8),
            new THREE.MeshStandardMaterial({
                color: 0xc77b52
            })
        );

        balconyPot.position.set(x, 9.1, 2.8);
        house.add(balconyPot);

        const balconyPlant = new THREE.Mesh(
            new THREE.SphereGeometry(0.4, 8, 8),
            hsGreenMat
        );

        balconyPlant.scale.set(0.9, 1.2, 0.9);
        balconyPlant.position.set(x, 9.55, 2.8);
        house.add(balconyPlant);
    }

    // =================================
    // RETURN
    // =================================

    house.position.set(35, -1, 0);
    house.scale.set(3, 3, 3);
    house.rotation.y = -Math.PI / 2;
    return house;
}
