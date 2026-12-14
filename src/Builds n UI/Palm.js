
import * as THREE from 'three';

export function pohonKelapa() {
    const palm = new THREE.Group();

    // MATERIAL
    const trunkMat = new THREE.MeshStandardMaterial({
        color: 0x89603D,
        roughness: 1
    });

    const trunkLight = new THREE.MeshStandardMaterial({
        color: 0xA77B50,
        roughness: 1
    });

    const leafMats = [
        new THREE.MeshStandardMaterial({
            color: 0x397B45,
            side: THREE.DoubleSide,
            roughness: 1
        }),
        new THREE.MeshStandardMaterial({
            color: 0x558E4C,
            side: THREE.DoubleSide,
            roughness: 1
        }),
        new THREE.MeshStandardMaterial({
            color: 0x6B9B50,
            side: THREE.DoubleSide,
            roughness: 1
        })
    ];

    const coconutMat = new THREE.MeshStandardMaterial({
        color: 0x76502E,
        roughness: 1
    });

    // HELPER: CONNECT TWO POINTS
    function segment(start, end, radius1, radius2, material) {
        const direction = new THREE.Vector3().subVectors(end, start);
        const length = direction.length();

        const mesh = new THREE.Mesh(
            new THREE.CylinderGeometry(
                radius2,
                radius1,
                length,
                6
            ),
            material
        );

        mesh.position.copy(start).add(end).multiplyScalar(0.5);

        mesh.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            direction.normalize()
        );

        mesh.castShadow = true;
        palm.add(mesh);

        return mesh;
    }

    // TRUNK
    const trunkHeight = 10;
    const trunkSegments = 12;

    const trunkPoints = [];

    for (let i = 0; i <= trunkSegments; i++) {
        const t = i / trunkSegments;

        trunkPoints.push(
            new THREE.Vector3(
                0.9 * t * t,
                trunkHeight * t,
                0
            )
        );
    }

    for (let i = 0; i < trunkSegments; i++) {
        const radiusBottom = THREE.MathUtils.lerp(
            0.75, 0.42, i / trunkSegments
        );

        const radiusTop = THREE.MathUtils.lerp(
            0.75, 0.42, (i + 1) / trunkSegments
        );

        segment(
            trunkPoints[i],
            trunkPoints[i + 1],
            radiusBottom,
            radiusTop,
            i % 3 === 0 ? trunkLight : trunkMat
        );
    }

    // TRUNK RINGS
    for (let i = 1; i < 13; i++) {
        const t = i / 13;

        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(
                THREE.MathUtils.lerp(0.72, 0.4, t),
                0.045,
                4,
                8
            ),
            trunkMat
        );

        ring.position.set(
            0.9 * t * t,
            trunkHeight * t,
            0
        );

        ring.rotation.x = Math.PI / 2;
        palm.add(ring);
    }

    // PALM CROWN
    const crown = new THREE.Vector3(0.9, 10, 0);

    const crownBall = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.65, 1),
        leafMats[0]
    );

    crownBall.position.copy(crown);
    palm.add(crownBall);

    // PALM FRONDS
    const leafCount = 9;

    for (let i = 0; i < leafCount; i++) {
        const angle = (i / leafCount) * Math.PI * 2;

        const dx = Math.cos(angle);
        const dz = Math.sin(angle);

        const sideX = -dz;
        const sideZ = dx;

        const leafLength = 7 + (i % 3) * 0.5;

        const points = [];

        // Curved central leaf stem
        for (let j = 0; j <= 12; j++) {
            const t = j / 12;

            const distance = leafLength * t;
            const drop = 2.8 * t * t;

            points.push(
                new THREE.Vector3(
                    crown.x + dx * distance,
                    crown.y + 1.5 * t - drop,
                    crown.z + dz * distance
                )
            );
        }

        const curve = new THREE.CatmullRomCurve3(points);

        const rachis = new THREE.Mesh(
            new THREE.TubeGeometry(curve, 16, 0.11, 5, false),
            leafMats[1]
        );

        rachis.castShadow = true;
        palm.add(rachis);

        // FEATHER LEAFLETS
        for (let j = 2; j <= 10; j++) {
            const t = j / 12;

            const base = curve.getPoint(t);
            const direction = curve.getTangent(t);

            const leafletLength = 2.1 * (1 - t) + 0.45;

            for (let side of [-1, 1]) {
                const end = base.clone();

                end.addScaledVector(
                    new THREE.Vector3(sideX, 0, sideZ),
                    side * leafletLength
                );

                end.addScaledVector(direction, 0.4);

                end.y -= 0.85 + t * 0.4;

                segment(
                    base,
                    end,
                    0.12,
                    0.015,
                    leafMats[(i + j) % leafMats.length]
                );
            }
        }
    }

    // COCONUTS
    for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2;

        const coconut = new THREE.Mesh(
            new THREE.SphereGeometry(0.55, 7, 6),
            coconutMat
        );

        coconut.scale.set(1, 1.15, 1);

        coconut.position.set(
            crown.x + Math.cos(angle) * 0.65,
            crown.y - 0.55,
            crown.z + Math.sin(angle) * 0.65
        );

        coconut.castShadow = true;
        palm.add(coconut);
    }

    return palm;
}
