import * as THREE from 'three';

export function cFunc2() {
    const cafe = new THREE.Group();

    //Wall
    const wg = new THREE.BoxGeometry(10, 10, 10);
    const wm = new THREE.MeshStandardMaterial({
        color: 0xB55239
    });
    const wall = new THREE.Mesh(wg, wm);
    wall.position.set(5, 5, 5);
    wall.castShadow = true;
    wall.receiveShadow = true;
    cafe.add(wall);

    // Door
    const door = new THREE.Group();

    const cdg1 = new THREE.BoxGeometry(3, 5, 0.75);
    const cdm1 = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });
    const cDoor1 = new THREE.Mesh(cdg1, cdm1);
    cDoor1.position.set(3.5, 2.5, 10.3615);
    cDoor1.castShadow = true;
    cDoor1.receiveShadow = true;
    door.add(cDoor1);

    const cdg2 = new THREE.BoxGeometry(3, 5, 0.5);
    const cdm2 = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });
    const cDoor2 = new THREE.Mesh(cdg2, cdm2);
    cDoor2.position.set(6.5, 2.5, 10.25);
    cDoor2.castShadow = true;
    cDoor2.receiveShadow = true;
    door.add(cDoor2);

    door.scale.set(0.7, 1, 1);
    door.position.set(1.5, 0, 0);
    cafe.add(door);

    // Top Roof
    const trg1 = new THREE.BoxGeometry(12, 1, 1);
    const trm1 = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });
    const tRoof1 = new THREE.Mesh(trg1, trm1);
    tRoof1.position.set(5, 10.5, 10.5);
    tRoof1.castShadow = true;
    tRoof1.receiveShadow = true;
    cafe.add(tRoof1);

    const trg2 = new THREE.BoxGeometry(12, 1, 1);
    const trm2 = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });
    const tRoof2 = new THREE.Mesh(trg2, trm2);
    tRoof2.position.set(5, 10.5, -0.5);
    tRoof2.castShadow = true;
    tRoof2.receiveShadow = true;
    cafe.add(tRoof2);

    const trg3 = new THREE.BoxGeometry(1, 1, 10);
    const trm3 = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });
    const tRoof3 = new THREE.Mesh(trg3, trm3);
    tRoof3.position.set(10.5, 10.5, 5);
    tRoof3.castShadow = true;
    tRoof3.receiveShadow = true;
    cafe.add(tRoof3);

    const trg4 = new THREE.BoxGeometry(1, 1, 10);
    const trm4 = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });
    const tRoof4 = new THREE.Mesh(trg4, trm4);
    tRoof4.position.set(-0.5, 10.5, 5);
    tRoof4.castShadow = true;
    tRoof4.receiveShadow = true;
    cafe.add(tRoof4);

    const cfGlassMat = new THREE.MeshStandardMaterial({
        color: 0x8ed8e5,
        transparent: true,
        opacity: 0.58,
        roughness: 0.2
    });
    const cfFrameMat = new THREE.MeshStandardMaterial({
        color: 0xf4e6ce,
        roughness: 0.7
    });
    const cfDarkMat = new THREE.MeshStandardMaterial({
        color: 0x3d302c,
        roughness: 0.7
    });
    const cfGreenMat = new THREE.MeshStandardMaterial({
        color: 0x4e8755,
        roughness: 0.9
    });

    // Jendela depan kiri dan kanan pintu
    for (let x of [1.2, 8.8]) {
        const pane = new THREE.Mesh(
            new THREE.BoxGeometry(2.6, 3.5, 0.18),
            cfGlassMat
        );
        pane.position.set(x, 5.7, 10.08);
        cafe.add(pane);

        // Bingkai jendela
        for (let y of [3.85, 7.55]) {
            const frame = new THREE.Mesh(
                new THREE.BoxGeometry(2.9, 0.18, 0.3),
                cfFrameMat
            );
            frame.position.set(x, y, 10.1);
            cafe.add(frame);
        }

        const verticalFrame = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 3.6, 0.3),
            cfFrameMat
        );
        verticalFrame.position.set(x, 5.7, 10.1);
        cafe.add(verticalFrame);
    }

    // Papan nama cafe di atas pintu
    const cfSign = new THREE.Mesh(
        new THREE.BoxGeometry(4, 1.25, 0.35),
        new THREE.MeshStandardMaterial({ color: 0x4b3028 })
    );
    cfSign.position.set(5, 6, 10.45);
    cafe.add(cfSign);

    // Garis dekorasi papan nama
    const cfSignLine = new THREE.Mesh(
        new THREE.BoxGeometry(3.5, 0.12, 0.42),
        new THREE.MeshStandardMaterial({ color: 0xe8bd75 })
    );
    cfSignLine.position.set(5, 6, 10.65);
    cafe.add(cfSignLine);

    // Kanopi kain bergaris di atas jendela
    const cfAwningMat1 = new THREE.MeshStandardMaterial({ color: 0xf1d6aa });
    const cfAwningMat2 = new THREE.MeshStandardMaterial({ color: 0xc96f55 });

    for (let x of [1.2, 8.8]) {
        const awning = new THREE.Mesh(
            new THREE.BoxGeometry(3.2, 0.35, 1.25),
            cfAwningMat1
        );
        awning.position.set(x, 7.95, 10.55);
        cafe.add(awning);

        for (let stripe = -1; stripe <= 1; stripe++) {
            const stripeMesh = new THREE.Mesh(
                new THREE.BoxGeometry(0.55, 0.38, 1.28),
                cfAwningMat2
            );
            stripeMesh.position.set(x + stripe * 0.9, 7.95, 10.56);
            cafe.add(stripeMesh);
        }
    }

    // Lampu gantung dekoratif di bawah atap depan
    for (let x of [2.5, 5, 7.5]) {
        const lamp = new THREE.Mesh(
            new THREE.SphereGeometry(0.28, 10, 10),
            new THREE.MeshStandardMaterial({
                color: 0xffe6a6,
                emissive: 0xffc45b,
                emissiveIntensity: 0.65
            })
        );
        lamp.position.set(x, 9.65, 9.85);
        cafe.add(lamp);
    }

    // Material tambahan Level 2
    const secondWallMat = new THREE.MeshStandardMaterial({
        color: 0xf1dfc4,
        roughness: 0.85
    });

    const secondFrameMat = new THREE.MeshStandardMaterial({
        color: 0x4b3028,
        roughness: 0.7
    });

    const secondGlassMat = new THREE.MeshStandardMaterial({
        color: 0x8ed8e5,
        transparent: true,
        opacity: 0.65,
        roughness: 0.2
    });

    const secondRoofMat = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });

    const secondAccentMat = new THREE.MeshStandardMaterial({
        color: 0xc96f55
    });

    // =================================
    // LANTAI DUA
    // =================================

    const floor2 = new THREE.Mesh(
        new THREE.BoxGeometry(8.4, 0.4, 8.4),
        secondWallMat
    );

    floor2.position.set(5, 11, 5);
    floor2.castShadow = true;
    floor2.receiveShadow = true;
    cafe.add(floor2);


    // =================================
    // DINDING LANTAI DUA
    // =================================

    // Dinding belakang
    const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(8.4, 4, 0.3),
        secondWallMat
    );

    backWall.position.set(5, 13.2, 0.95);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    cafe.add(backWall);


    // Dinding kiri
    const leftWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 4, 8.4),
        secondWallMat
    );

    leftWall.position.set(0.95, 13.2, 5);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    cafe.add(leftWall);


    // Dinding kanan
    const rightWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 4, 8.4),
        secondWallMat
    );

    rightWall.position.set(9.05, 13.2, 5);
    rightWall.castShadow = true;
    rightWall.receiveShadow = true;
    cafe.add(rightWall);


    // =================================
    // JENDELA DEPAN LANTAI DUA
    // =================================

    // Bagian bawah dinding depan
    const frontLower = new THREE.Mesh(
        new THREE.BoxGeometry(8.4, 0.7, 0.3),
        secondWallMat
    );

    frontLower.position.set(5, 11.55, 9.05);
    cafe.add(frontLower);


    // Bagian atas dinding depan
    const frontUpper = new THREE.Mesh(
        new THREE.BoxGeometry(8.4, 0.7, 0.3),
        secondWallMat
    );

    frontUpper.position.set(5, 14.85, 9.05);
    cafe.add(frontUpper);


    // Kaca depan
    const frontGlass = new THREE.Mesh(
        new THREE.BoxGeometry(7.5, 2.4, 0.15),
        secondGlassMat
    );

    frontGlass.position.set(5, 13.1, 9.05);
    cafe.add(frontGlass);


    // Bingkai horizontal
    for (let y of [11.9, 14.3]) {

        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(7.7, 0.15, 0.25),
            secondFrameMat
        );

        frame.position.set(5, y, 9.15);
        cafe.add(frame);
    }


    // Bingkai vertikal
    for (let x of [1.25, 3.1, 5, 6.9, 8.75]) {

        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(0.13, 2.4, 0.25),
            secondFrameMat
        );

        frame.position.set(x, 13.1, 9.15);
        cafe.add(frame);
    }


    // =================================
    // JENDELA SAMPING
    // =================================

    for (let x of [0.95, 9.05]) {

        const sideGlass = new THREE.Mesh(
            new THREE.BoxGeometry(0.15, 2.2, 4.5),
            secondGlassMat
        );

        sideGlass.position.set(x, 13.1, 5);
        cafe.add(sideGlass);

        // Bingkai jendela samping
        for (let z of [2.7, 5, 7.3]) {

            const sideFrame = new THREE.Mesh(
                new THREE.BoxGeometry(0.25, 2.3, 0.13),
                secondFrameMat
            );

            sideFrame.position.set(x, 13.1, z);
            cafe.add(sideFrame);
        }
    }


    // =================================
    // ATAP LANTAI DUA
    // =================================

    const roof2 = new THREE.Mesh(
        new THREE.BoxGeometry(8.8, 0.5, 8.8),
        secondRoofMat
    );

    roof2.position.set(5, 15.45, 5);
    roof2.castShadow = true;
    roof2.receiveShadow = true;
    cafe.add(roof2);


    // Lis dekoratif atap
    for (let x of [0.7, 9.3]) {

        const roofSide = new THREE.Mesh(
            new THREE.BoxGeometry(0.25, 0.35, 8.8),
            secondAccentMat
        );

        roofSide.position.set(x, 15.35, 5);
        cafe.add(roofSide);
    }

    for (let z of [0.7, 9.3]) {

        const roofFrontBack = new THREE.Mesh(
            new THREE.BoxGeometry(8.8, 0.35, 0.25),
            secondAccentMat
        );

        roofFrontBack.position.set(5, 15.35, z);
        cafe.add(roofFrontBack);
    }


    // =================================
    // DEKORASI DINDING
    // =================================

    // Lampu dinding depan
    for (let x of [2, 8]) {

        const wallLamp = new THREE.Mesh(
            new THREE.BoxGeometry(0.35, 0.65, 0.25),
            new THREE.MeshStandardMaterial({
                color: 0xffe6a6,
                emissive: 0xffc45b,
                emissiveIntensity: 0.5
            })
        );

        wallLamp.position.set(x, 11.2, 9.25);
        cafe.add(wallLamp);
    }

    // Garis dekorasi horizontal
    const wallLine = new THREE.Mesh(
        new THREE.BoxGeometry(8.2, 0.12, 0.2),
        secondAccentMat
    );

    wallLine.position.set(5, 14.4, 9.2);
    cafe.add(wallLine);


    cafe.position.set(-35, 0.5, -65);
    cafe.scale.set(3, 3, 3);
    return cafe;
};
