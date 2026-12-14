import * as THREE from 'three';

export function oFunc2() {
    const office = new THREE.Group();

    // Wall
    const og2 = new THREE.BoxGeometry(13.5, 3, 14.5);
    const om2 = new THREE.MeshStandardMaterial({
        color: 0x514438
    });
    const oBWall = new THREE.Mesh(og2, om2);
    oBWall.position.set(0, 1.5, 0.5);
    oBWall.castShadow = true;
    oBWall.receiveShadow = true;
    office.add(oBWall);

    const og3 = new THREE.BoxGeometry(12, 14, 12);
    const om3 = new THREE.MeshStandardMaterial({
        color: 0xD8C3A5
    });
    const oTWall = new THREE.Mesh(og3, om3);
    oTWall.position.set(0, 10, 0);
    oTWall.castShadow = true;
    oTWall.receiveShadow = true;
    office.add(oTWall);

    // Roof Border
    const og4 = new THREE.BoxGeometry(1, 1, 12);
    const om4 = new THREE.MeshStandardMaterial({
        color: 0x514438
    });
    const oRBorder = new THREE.Mesh(og4, om4);
    oRBorder.position.set(5.5, 17.5, 0);
    oRBorder.castShadow = true;
    oRBorder.receiveShadow = true;
    office.add(oRBorder);

    const og5 = new THREE.BoxGeometry(10, 1, 1);
    const om5 = new THREE.MeshStandardMaterial({
        color: 0x514438
    });
    const oRBorder2 = new THREE.Mesh(og5, om5);
    oRBorder2.position.set(0, 17.5, -5.5);
    oRBorder2.castShadow = true;
    oRBorder2.receiveShadow = true;
    office.add(oRBorder2);

    const og6 = new THREE.BoxGeometry(1, 1, 12);
    const om6 = new THREE.MeshStandardMaterial({
        color: 0x514438
    });
    const oRBorder3 = new THREE.Mesh(og6, om6);
    oRBorder3.position.set(-5.5, 17.5, 0);
    oRBorder3.castShadow = true;
    oRBorder3.receiveShadow = true;
    office.add(oRBorder3);

    const og7 = new THREE.BoxGeometry(10, 1, 1);
    const om7 = new THREE.MeshStandardMaterial({
        color: 0x514438
    });
    const oRBorder4 = new THREE.Mesh(og7, om7);
    oRBorder4.position.set(0, 17.5, 5.5);
    oRBorder4.castShadow = true;
    oRBorder4.receiveShadow = true;
    office.add(oRBorder4);

    // Stair
    const og8 = new THREE.BoxGeometry(6, 0.75, 4);
    const om8 = new THREE.MeshStandardMaterial({
        color: 0xD8C3A5
    });
    const oStair1 = new THREE.Mesh(og8, om8);
    oStair1.position.set(0, 0.375, 9.75);
    oStair1.castShadow = true;
    oStair1.receiveShadow = true;
    office.add(oStair1);

    const og9 = new THREE.BoxGeometry(6, 0.75, 3);
    const om9 = new THREE.MeshStandardMaterial({
        color: 0xD8C3A5
    });
    const oStair2 = new THREE.Mesh(og9, om9);
    oStair2.position.set(0, 1.125, 9.25);
    oStair2.castShadow = true;
    oStair2.receiveShadow = true;
    office.add(oStair2);

    const og10 = new THREE.BoxGeometry(6, 0.75, 2);
    const om10 = new THREE.MeshStandardMaterial({
        color: 0xD8C3A5
    });
    const oStair3 = new THREE.Mesh(og10, om10);
    oStair3.position.set(0, 1.875, 8.75);
    oStair3.castShadow = true;
    oStair3.receiveShadow = true;
    office.add(oStair3);

    const og11 = new THREE.BoxGeometry(6, 0.75, 1);
    const om11 = new THREE.MeshStandardMaterial({
        color: 0xD8C3A5
    });
    const oStair4 = new THREE.Mesh(og11, om11);
    oStair4.position.set(0, 2.625, 8.25);
    oStair4.castShadow = true;
    oStair4.receiveShadow = true;
    office.add(oStair4);

    // Door
    const og12 = new THREE.BoxGeometry(5, 6.5, 0.2);
    const om12 = new THREE.MeshStandardMaterial({
        color: 0x70452c
    });
    const oDoor = new THREE.Mesh(og12, om12);
    oDoor.position.set(0, 6.25, 6.1);
    oDoor.castShadow = true;
    oDoor.receiveShadow = true;
    office.add(oDoor);

    // ===== DETAIL TAMBAHAN: OFFICE =====
    // ===== DETAIL OFFICE =====

    const ofGlassMat = new THREE.MeshStandardMaterial({
        color: 0x78c6dc,
        transparent: true,
        opacity: 0.58,
        roughness: 0.22,
        metalness: 0.1
    });
    const ofFrameMat = new THREE.MeshStandardMaterial({
        color: 0xf0e6d5,
        roughness: 0.65
    });
    const ofDarkMat = new THREE.MeshStandardMaterial({
        color: 0x29404e,
        roughness: 0.65
    });
    const ofPlantMat = new THREE.MeshStandardMaterial({
        color: 0x4d8753,
        roughness: 0.9
    });

    // Jendela depan lantai atas, di sisi kiri dan kanan pintu
    for (let x of [-4.1, 4.1]) {
        for (let y of [11.5, 15.2]) {
            const windowPane = new THREE.Mesh(
                new THREE.BoxGeometry(2.5, 2.6, 0.22),
                ofGlassMat
            );
            windowPane.position.set(x, y, 6.15);
            office.add(windowPane);

            // Bingkai atas dan bawah
            for (let offset of [-1.42, 1.42]) {
                const frame = new THREE.Mesh(
                    new THREE.BoxGeometry(2.8, 0.16, 0.3),
                    ofFrameMat
                );
                frame.position.set(x, y + offset, 6.2);
                office.add(frame);
            }

            // Pembatas vertikal kaca
            const divider = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 2.55, 0.3),
                ofFrameMat
            );
            divider.position.set(x, y, 6.2);
            office.add(divider);
        }
    }

    // Jendela samping kiri dan kanan
    for (let side of [-1, 1]) {
        for (let z of [-3.8, 0, 3.8]) {
            const sideWindow = new THREE.Mesh(
                new THREE.BoxGeometry(0.22, 3, 2.5),
                ofGlassMat
            );
            sideWindow.position.set(side * 6.08, 11.5, z);
            office.add(sideWindow);
        }
    }

    // Kanopi kecil di atas pintu utama
    const ofCanopy = new THREE.Mesh(
        new THREE.BoxGeometry(6.4, 0.35, 2.1),
        ofDarkMat
    );
    ofCanopy.position.set(0, 10, 7.3);
    office.add(ofCanopy);


    // Panel nama kantor di atas pintu
    const ofSign = new THREE.Mesh(
        new THREE.BoxGeometry(5.4, 1.1, 0.22),
        ofDarkMat
    );
    ofSign.position.set(0, 15.7, 6);
    office.add(ofSign);

    // Lis emas pada papan nama
    const ofSignLine = new THREE.Mesh(
        new THREE.BoxGeometry(4.7, 0.1, 0.28),
        new THREE.MeshStandardMaterial({ color: 0xe8bd68 })
    );
    ofSignLine.position.set(0, 15.15, 6);
    office.add(ofSignLine);

    // Handle pintu
    const ofHandle = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 10, 10),
        new THREE.MeshStandardMaterial({
            color: 0xe8bd68,
            metalness: 0.7,
            roughness: 0.25
        })
    );
    ofHandle.position.set(1.8, 6.2, 6.28);
    office.add(ofHandle);

    // Pot tanaman di sisi tangga
    for (let x of [-4.6, 4.6]) {
        const pot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.8, 0.65, 1.2, 8),
            new THREE.MeshStandardMaterial({ color: 0xb96f4d })
        );
        pot.position.set(x, 0.6, 9.3);
        office.add(pot);

        const plant = new THREE.Mesh(
            new THREE.SphereGeometry(1.05, 10, 8),
            ofPlantMat
        );
        plant.scale.set(0.9, 1.35, 0.9);
        plant.position.set(x, 1.9, 9.3);
        office.add(plant);
    }

    // Lampu dinding di samping pintu
    for (let x of [-3.7, 3.7]) {
        const wallLamp = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 1.1, 0.35),
            new THREE.MeshStandardMaterial({
                color: 0xffe6a6,
                emissive: 0xffc45b,
                emissiveIntensity: 0.4
            })
        );
        wallLamp.position.set(x, 7.2, 6.2);
        office.add(wallLamp);
    }

    // =================================
    // LEVEL 2 - ROOFTOP OFFICE
    // =================================

    const of2WallMat = new THREE.MeshStandardMaterial({
        color: 0xd8c3a5,
        roughness: 0.8
    });

    const of2GlassMat = new THREE.MeshStandardMaterial({
        color: 0x78c6dc,
        transparent: true,
        opacity: 0.65,
        roughness: 0.2
    });

    const of2FrameMat = new THREE.MeshStandardMaterial({
        color: 0x514438,
        roughness: 0.7
    });

    const of2AccentMat = new THREE.MeshStandardMaterial({
        color: 0xc28e52,
        roughness: 0.7
    });

    const of2PlantMat = new THREE.MeshStandardMaterial({
        color: 0x4d8753
    });


    // =================================
    // ROOFTOP FLOOR
    // =================================

    const of2Floor = new THREE.Mesh(
        new THREE.BoxGeometry(11, 0.35, 11),
        of2WallMat
    );

    of2Floor.position.set(0, 18.1, 0);
    of2Floor.castShadow = true;
    of2Floor.receiveShadow = true;
    office.add(of2Floor);


    // =================================
    // RUANGAN TAMBAHAN
    // =================================

    // Dinding belakang
    const of2BackWall = new THREE.Mesh(
        new THREE.BoxGeometry(7, 3.5, 0.3),
        of2WallMat
    );

    of2BackWall.position.set(0, 20, -4.15);
    office.add(of2BackWall);


    // Dinding kiri
    const of2LeftWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 3.5, 6.5),
        of2WallMat
    );

    of2LeftWall.position.set(-3.35, 20, -0.75);
    office.add(of2LeftWall);


    // Dinding kanan
    const of2RightWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 3.5, 6.5),
        of2WallMat
    );

    of2RightWall.position.set(3.35, 20, -0.75);
    office.add(of2RightWall);


    // Dinding depan bagian atas
    const of2FrontTop = new THREE.Mesh(
        new THREE.BoxGeometry(7, 0.5, 0.3),
        of2WallMat
    );

    of2FrontTop.position.set(0, 21.5, 2.5);
    office.add(of2FrontTop);


    // Dinding depan bagian bawah
    const of2FrontBottom = new THREE.Mesh(
        new THREE.BoxGeometry(7, 0.5, 0.3),
        of2WallMat
    );

    of2FrontBottom.position.set(0, 18.5, 2.5);
    office.add(of2FrontBottom);


    // =================================
    // KACA DEPAN RUANGAN
    // =================================

    const of2FrontGlass = new THREE.Mesh(
        new THREE.BoxGeometry(6.5, 2.5, 0.12),
        of2GlassMat
    );

    of2FrontGlass.position.set(0, 20, 2.5);
    office.add(of2FrontGlass);


    // Bingkai vertikal
    for (let x of [-3.2, -1.6, 0, 1.6, 3.2]) {

        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(0.12, 2.5, 0.22),
            of2FrameMat
        );

        frame.position.set(x, 20, 2.6);
        office.add(frame);
    }


    // Bingkai horizontal
    for (let y of [18.75, 21.25]) {

        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(6.8, 0.12, 0.22),
            of2FrameMat
        );

        frame.position.set(0, y, 2.6);
        office.add(frame);
    }


    // =================================
    // ATAP RUANGAN TAMBAHAN
    // =================================

    const of2Roof = new THREE.Mesh(
        new THREE.BoxGeometry(7.6, 0.45, 7.1),
        of2FrameMat
    );

    of2Roof.position.set(0, 21.95, -0.75);
    of2Roof.castShadow = true;
    of2Roof.receiveShadow = true;
    office.add(of2Roof);


    // Lis atap
    const of2RoofLine = new THREE.Mesh(
        new THREE.BoxGeometry(7.8, 0.18, 0.2),
        of2AccentMat
    );

    of2RoofLine.position.set(0, 21.7, 2.85);
    office.add(of2RoofLine);


    // =================================
    // ROOFTOP TERRACE KIRI DAN KANAN
    // =================================

    // Pagar depan
    for (let x of [-4.7, 4.7]) {

        const railing = new THREE.Mesh(
            new THREE.BoxGeometry(1, 0.15, 0.15),
            of2FrameMat
        );

        railing.position.set(x, 19.2, 5.3);
        office.add(railing);

        // Tiang pagar
        for (let offset of [-0.5, 0, 0.5]) {

            const post = new THREE.Mesh(
                new THREE.BoxGeometry(0.13, 1.1, 0.13),
                of2FrameMat
            );

            post.position.set(x + offset, 18.7, 5.3);
            office.add(post);
        }
    }


    // Pagar samping
    for (let side of [-1, 1]) {

        const sideRail = new THREE.Mesh(
            new THREE.BoxGeometry(0.15, 0.15, 8),
            of2FrameMat
        );

        sideRail.position.set(side * 5.3, 19.2, 0);
        office.add(sideRail);

        for (let z of [-4, 0, 4]) {

            const post = new THREE.Mesh(
                new THREE.BoxGeometry(0.13, 1.1, 0.13),
                of2FrameMat
            );

            post.position.set(side * 5.3, 18.7, z);
            office.add(post);
        }
    }


    // =================================
    // DEKORASI ROOFTOP
    // =================================

    for (let x of [-4.7, 4.7]) {

        const pot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.45, 0.35, 0.8, 8),
            of2AccentMat
        );

        pot.position.set(x, 18.65, 3.8);
        office.add(pot);


        const plant = new THREE.Mesh(
            new THREE.SphereGeometry(0.65, 10, 8),
            of2PlantMat
        );

        plant.scale.set(0.9, 1.3, 0.9);
        plant.position.set(x, 19.35, 3.8);
        office.add(plant);
    }


    // =================================
    // LAMPU ROOFTOP
    // =================================

    for (let x of [-2.2, 0, 2.2]) {

        const lamp = new THREE.Mesh(
            new THREE.SphereGeometry(0.2, 10, 10),
            new THREE.MeshStandardMaterial({
                color: 0xffe6a6,
                emissive: 0xffc45b,
                emissiveIntensity: 0.5
            })
        );

        lamp.position.set(x, 18.9, 2.85);
        office.add(lamp);
    }

    office.scale.set(1.5, 2, 1.5);
    office.position.set(70, 0.5, -55);
    return office;
};