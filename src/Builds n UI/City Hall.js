import * as THREE from 'three';

export function balaiKota() {
    const cityHall = new THREE.Group();

    // MATERIALS
    const wallMat = new THREE.MeshStandardMaterial({
        color: 0xE8DDC9,
        roughness: 0.85
    });

    const whiteMat = new THREE.MeshStandardMaterial({
        color: 0xF2EBDD
    });

    const roofMat = new THREE.MeshStandardMaterial({
        color: 0x465B50,
        roughness: 0.9
    });

    const roofLight = new THREE.MeshStandardMaterial({
        color: 0x596B5E
    });

    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x78999A,
        roughness: 0.25,
        metalness: 0.2
    });

    const darkMat = new THREE.MeshStandardMaterial({
        color: 0x343F3C
    });

    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xC5A45B
    });

    const greenMat = new THREE.MeshStandardMaterial({
        color: 0x71866A
    });

    const grassMat = new THREE.MeshStandardMaterial({
        color: 0x8A9B69
    });

    const redMat = new THREE.MeshStandardMaterial({
        color: 0xD94B42
    });

    const flagWhite = new THREE.MeshStandardMaterial({
        color: 0xFFFFFF
    });

    // HELPER BOX
    function box(w, h, d, material, x, y, z) {
        const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(w, h, d),
            material
        );

        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        cityHall.add(mesh);
        return mesh;
    }

    // HIP ROOF
    function hipRoof(w, d, h, material, x, y, z) {
        const geometry = new THREE.BufferGeometry();

        const inset = Math.min(d / 2, w / 2);

        const vertices = [
            -w / 2, 0, -d / 2,
             w / 2, 0, -d / 2,
             w / 2, 0,  d / 2,
            -w / 2, 0,  d / 2,

            -w / 2 + inset, h, 0,
             w / 2 - inset, h, 0
        ];

        const indices = [
            3, 2, 5, 3, 5, 4,
            0, 4, 5, 0, 5, 1,
            0, 3, 4,
            1, 5, 2
        ];

        geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(vertices, 3)
        );

        geometry.setIndex(indices);
        geometry.computeVertexNormals();

        const roof = new THREE.Mesh(
            geometry,
            new THREE.MeshStandardMaterial({
                color: material.color,
                roughness: 0.9,
                side: THREE.DoubleSide
            })
        );

        roof.position.set(x, y, z);
        roof.castShadow = true;
        roof.receiveShadow = true;

        cityHall.add(roof);

        // Roof ridge
        box(
            Math.max(1, w - d),
            0.35,
            0.4,
            material,
            x,
            y + h,
            z
        );
    }

    // BASE
    box(110, 0.6, 30, whiteMat, 0, 0.3, 0);

    // FOUNDATION
    box(100, 0.8, 21, darkMat, 0, 0.7, -0.5);

    // MAIN CENTRAL BUILDING
    box(34, 13.5, 16, wallMat, 0, 7.85, -0.5);

    // LEFT WING
    box(30, 10.5, 14, wallMat, -32, 6.35, -0.5);

    // RIGHT WING
    box(30, 10.5, 14, wallMat, 32, 6.35, -0.5);

    // SIDE WING TOP DETAILS
    box(30, 0.5, 14.5, whiteMat, -32, 11.1, -0.5);
    box(30, 0.5, 14.5, whiteMat, 32, 11.1, -0.5);

    // CENTRAL ROOF
    hipRoof(
        37, 18, 4,
        roofMat,
        0, 14.6, -0.5
    );

    // LEFT ROOF
    hipRoof(
        33, 16, 3.2,
        roofMat,
        -32, 11.4, -0.5
    );

    // RIGHT ROOF
    hipRoof(
        33, 16, 3.2,
        roofMat,
        32, 11.4, -0.5
    );

    // CENTRAL ROOF DETAIL
    box(19, 0.5, 10, roofLight, 0, 14.7, -0.5);

    // ENTRANCE FRAME
    box(12, 0.5, 1, whiteMat, 0, 12.2, 8.1);

    // MAIN ENTRANCE
    box(6, 7, 0.5, darkMat, 0, 4.1, 7.65);

    // DOOR GLASS
    box(5, 6, 0.15, glassMat, 0, 4.1, 7.95);

    // DOOR DIVIDERS
    box(0.18, 6, 0.2, whiteMat, 0, 4.1, 8.05);
    box(5, 0.18, 0.2, whiteMat, 0, 4.1, 8.05);

    // FRONT WINDOWS
    function windowFront(x, y, w, h, z = 7.65) {
        box(w + 0.6, h + 0.6, 0.35,
            whiteMat, x, y, z);

        box(w, h, 0.18,
            glassMat, x, y, z + 0.22);

        box(0.16, h, 0.2,
            whiteMat, x, y, z + 0.34);

        box(w, 0.16, 0.2,
            whiteMat, x, y, z + 0.34);
    }

    // CENTRAL WINDOWS
    for (let x of [-12, 12]) {
        windowFront(x, 9.5, 5, 5);
    }

    // WING WINDOWS
    for (let x of [-42, -32, -22, 22, 32, 42]) {
        windowFront(x, 6.5, 4, 5, 6.65);
    }

    // FRONT COLUMNS
    function column(x, z, height) {
        // Base
        box(2.2, 0.5, 2.2,
            whiteMat, x, 0.95, z);

        // Pillar
        const pillar = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.65, 0.8, height, 8
            ),
            whiteMat
        );

        pillar.position.set(
            x, 1.2 + height / 2, z
        );

        pillar.castShadow = true;
        cityHall.add(pillar);

        // Capital
        box(2.1, 0.5, 2.1,
            whiteMat, x, height + 1.45, z);
    }

    // Central pillars
    for (let x of [-9, -3, 3, 9]) {
        column(x, 9.2, 9.5);
    }

    // Side pillars
    for (let x of [-46, -38, 38, 46]) {
        column(x, 8.2, 7.5);
    }

    // ENTRANCE STEPS
    box(14, 0.6, 3, whiteMat, 0, 0.9, 10.2);
    box(12, 0.6, 2, whiteMat, 0, 1.2, 12.4);
    box(10, 0.6, 1.5, whiteMat, 0, 1.5, 14);

    // CITY HALL SIGN
    box(13, 2.2, 0.5,
        darkMat, 0, 12.8, 8.5);

    // SIGN TEXT
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#343F3C';
    ctx.fillRect(0, 0, 512, 128);

    ctx.fillStyle = '#F2EBDD';
    ctx.font = 'bold 64px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('BALAI KOTA', 256, 64);

    const texture = new THREE.CanvasTexture(canvas);

    const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(12.5, 2),
        new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true
        })
    );

    sign.position.set(0, 12.8, 8.78);
    cityHall.add(sign);

    // GOVERNMENT EMBLEM
    const emblem = new THREE.Mesh(
        new THREE.CircleGeometry(1.4, 6),
        goldMat
    );

    emblem.position.set(0, 15.5, 8.9);
    cityHall.add(emblem);

    // FLAGS
    function flag(x) {
        const pole = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.12, 0.12, 9, 8
            ),
            goldMat
        );

        pole.position.set(x, 4.8, 11);
        cityHall.add(pole);

        box(2.2, 1.1, 0.08,
            redMat, x + 1.1, 8.2, 11);

        box(2.2, 1.1, 0.08,
            flagWhite, x + 1.1, 7.1, 11);
    }

    flag(-16);
    flag(16);

    // FRONT GARDEN
    function tree(x, z, scale = 1) {
        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.35 * scale,
                0.5 * scale,
                3 * scale,
                7
            ),
            new THREE.MeshStandardMaterial({
                color: 0x76553B
            })
        );

        trunk.position.set(x, 2 * scale, z);
        cityHall.add(trunk);

        const leaves = new THREE.Mesh(
            new THREE.IcosahedronGeometry(
                2.1 * scale, 1
            ),
            greenMat
        );

        leaves.position.set(x, 4.5 * scale, z);
        leaves.castShadow = true;
        cityHall.add(leaves);
    }

    function bush(x, z) {
        const shrub = new THREE.Mesh(
            new THREE.SphereGeometry(1.1, 7, 5),
            grassMat
        );

        shrub.scale.set(1.5, 0.65, 0.8);
        shrub.position.set(x, 1, z);
        cityHall.add(shrub);
    }

    // Trees on both sides
    for (let x of [-50, -45, -28, -20, 20, 28, 45, 50]) {
        tree(x, 12.5, 0.75);
    }

    // Bushes
    for (let x = -40; x <= 40; x += 5) {
        if (Math.abs(x) > 10) {
            bush(x, 13.5);
        }
    }

    // LAMP POSTS
    function lamp(x) {
        const pole = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.12, 0.16, 4, 8
            ),
            darkMat
        );

        pole.position.set(x, 2.6, 13.5);
        cityHall.add(pole);

        const light = new THREE.Mesh(
            new THREE.BoxGeometry(1.2, 0.6, 0.8),
            new THREE.MeshStandardMaterial({
                color: 0xF5E5A6,
                emissive: 0x66502A,
                emissiveIntensity: 0.4
            })
        );

        light.position.set(x, 4.8, 13.5);
        cityHall.add(light);
    }

    lamp(-48);
    lamp(-12);
    lamp(12);
    lamp(48);

    return cityHall;
}
