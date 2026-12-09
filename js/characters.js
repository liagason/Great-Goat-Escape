import { PENCIL, PENCIL_LIGHT, pencilHatchClip, sketchEllipse, sketchLine, sketchPolygon, sketchRoundedRect } from './sketch.js';

export const CHARACTERS = {
    helena: {
        id: 'helena',
        name: 'Helena',
        greekName: 'Έλενα',
        gender: 'girl',
        scene: 'schoolyard',
        tagline: '8 ετών • Της αρέσει ο χορός, η γυμναστική & τα μαθηματικά',
        heightScale: 1.09,
        slimScale: 0.92,
        speed: 258,
        jumpVel: -520,
    },
    antonella: {
        id: 'antonella',
        name: 'Antonella',
        greekName: 'Αντονέλλα',
        gender: 'girl',
        scene: 'schoolyard',
        tagline: '8 ετών • Της αρέσει η ιστορία, η ζωγραφική & τα ζωάκια',
        heightScale: 0.91,
        slimScale: 1.02,
        speed: 246,
        jumpVel: -510,
    },
    john: {
        id: 'john',
        name: 'John',
        greekName: 'Γιάννης',
        gender: 'boy',
        scene: 'beach',
        tagline: '8 ετών • Του αρέσει το ποδόσφαιρο, η θάλασσα & τα μαθηματικά',
        heightScale: 1.09,
        slimScale: 0.95,
        speed: 258,
        jumpVel: -520,
    },
    michael: {
        id: 'michael',
        name: 'Michael',
        greekName: 'Μιχάλης',
        gender: 'boy',
        scene: 'beach',
        tagline: '8 ετών • Του αρέσει το beach volley, το κολύμπι & οι γρίφοι',
        heightScale: 0.91,
        slimScale: 1.0,
        speed: 250,
        jumpVel: -512,
    },
    sandy: {
        id: 'sandy',
        name: 'Sandy',
        greekName: 'Σάντυ',
        gender: 'girl',
        scene: 'park',
        tagline: '8 ετών • Της αρέσουν τα LEGO, τα βιβλία & η μουσική',
        heightScale: 1.04,
        slimScale: 0.96,
        speed: 254,
        jumpVel: -516,
    },
    emily: {
        id: 'emily',
        name: 'Emily',
        greekName: 'Έμιλυ',
        gender: 'girl',
        scene: 'park',
        tagline: '8 ετών • Της αρέσει το θέατρο, οι επιστήμες & τα παζλ',
        heightScale: 0.94,
        slimScale: 0.99,
        speed: 248,
        jumpVel: -512,
    },
    penny: {
        id: 'penny',
        name: 'Penny',
        greekName: 'Πένυ',
        gender: 'girl',
        scene: 'townSquare',
        tagline: '8 ετών • Της αρέσει το παιχνίδι, ο χορός, η μουσική & τα παγωτά',
        heightScale: 0.99,
        slimScale: 0.98,
        speed: 252,
        jumpVel: -514,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#65a30d',
            joyful: true,
            hairStyle: 'longWavy',
            hairFill: '#d9b15f',
            hairHatch: '#aa8032',
            hairClip: '#fb7185',
            topFill: '#fb7185',
            topHatch: '#e11d48',
            collar: '#ffffff',
            legFill: '#0f766e',
            legHatch: '#115e59',
            shoeFill: '#fda4af',
            shoeAccent: '#e11d48',
        },
    },
    jim: {
        id: 'jim',
        name: 'Jim',
        greekName: 'Τζιμ',
        gender: 'boy',
        scene: 'beach',
        tagline: '8 ετών • Του αρέσουν οι πλανήτες, το διάστημα & τα μαθηματικά',
        heightScale: 1.03,
        slimScale: 0.97,
        speed: 254,
        jumpVel: -516,
        style: {
            skinFill: '#fff4ea',
            skinHatch: '#f5dcc8',
            iris: '#0284c7',
            hairStyle: 'boySwept',
            hairFill: '#facc15',
            hairHatch: '#ca8a04',
            topFill: '#1e3a8a',
            topHatch: '#172554',
            stripeFill: '#fde047',
            planetEmblem: true,
            legFill: '#38bdf8',
            legHatch: '#0284c7',
            shorts: true,
            shoeFill: '#1d4ed8',
            shoeAccent: '#fde047',
        },
    },
    dennis: {
        id: 'dennis',
        name: 'Dennis',
        greekName: 'Ντένις',
        gender: 'boy',
        scene: 'schoolyard',
        tagline: '8 ετών • Του αρέσει η ιστορία, τα μαθηματικά & οι εξερευνήσεις',
        heightScale: 1.04,
        slimScale: 0.97,
        speed: 254,
        jumpVel: -516,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#292524',
            hairStyle: 'boySpiky',
            hairFill: '#292524',
            hairHatch: '#0c0a09',
            topFill: '#15803d',
            topHatch: '#166534',
            stripeFill: '#fef3c7',
            legFill: '#334155',
            legHatch: '#1e293b',
            shoeFill: '#22c55e',
            shoeAccent: '#14532d',
        },
    },
    evan: {
        id: 'evan',
        name: 'Evan',
        greekName: 'Έβαν',
        gender: 'boy',
        scene: 'park',
        tagline: '8 ετών • Του αρέσουν οι βόλτες στο πάρκο, τα αθλήματα & τα παζλ',
        heightScale: 1.0,
        slimScale: 0.99,
        speed: 252,
        jumpVel: -514,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#5c3a21',
            hairStyle: 'boySwept',
            hairFill: '#6b4226',
            hairHatch: '#4a2c16',
            topFill: '#f59e0b',
            topHatch: '#d97706',
            stripeFill: '#ffffff',
            legFill: '#2563eb',
            legHatch: '#1d4ed8',
            shoeFill: '#fbbf24',
            shoeAccent: '#b45309',
        },
    },
    stanley: {
        id: 'stanley',
        name: 'Stanley',
        greekName: 'Στάνλεϊ',
        gender: 'boy',
        scene: 'schoolyard',
        tagline: '8 ετών • Του αρέσουν τα μαθηματικά, οι γρίφοι & η επιστήμη',
        heightScale: 1.01,
        slimScale: 0.96,
        speed: 250,
        jumpVel: -514,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#3f2718',
            hasGlasses: true,
            hairStyle: 'boySwept',
            hairFill: '#7c4a24',
            hairHatch: '#553115',
            topFill: '#4f46e5',
            topHatch: '#3730a3',
            stripeFill: '#e0e7ff',
            legFill: '#475569',
            legHatch: '#334155',
            shoeFill: '#6366f1',
            shoeAccent: '#312e81',
        },
    },
    constance: {
        id: 'constance',
        name: 'Constance',
        greekName: 'Κόνστανς',
        gender: 'girl',
        scene: 'park',
        tagline: '8 ετών • Της αρέσει το ποδόσφαιρο, ο αθλητισμός & τα παιχνίδια',
        heightScale: 1.02,
        slimScale: 0.96,
        speed: 258,
        jumpVel: -518,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#0369a1',
            hairStyle: 'curly',
            hairFill: '#f6c945',
            hairHatch: '#ca8a04',
            topFill: '#10b981',
            topHatch: '#059669',
            stripeFill: '#ffffff',
            legFill: '#1e293b',
            legHatch: '#0f172a',
            shoeFill: '#34d399',
            shoeAccent: '#065f46',
        },
    },
    sera: {
        id: 'sera',
        name: 'Sera',
        greekName: 'Σέρα',
        gender: 'girl',
        scene: 'skiResort',
        tagline: '8 ετών • Της αρέσουν τα βιβλία, οι ιστορίες & η ανάγνωση',
        heightScale: 0.98,
        slimScale: 0.98,
        speed: 250,
        skiSpeed: 360,
        jumpVel: -514,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#451a03',
            hairStyle: 'longSleek',
            hairFill: '#6d4329',
            hairHatch: '#4a2b18',
            headband: '#fda4af',
            snowJacket: true,
            topFill: '#f472b6',
            topHatch: '#db2777',
            jacketFur: '#fdf2f8',
            jacketZip: '#be185d',
            legFill: '#334155',
            legHatch: '#1e293b',
            shoeFill: '#f9a8d4',
            shoeAccent: '#be185d',
        },
    },
    christina: {
        id: 'christina',
        name: 'Christina',
        greekName: 'Χριστίνα',
        gender: 'girl',
        scene: 'beach',
        tagline: '8 ετών • Της αρέσει η θάλασσα, το κολύμπι & η μουσική',
        heightScale: 1.13,
        slimScale: 0.85,
        speed: 256,
        jumpVel: -520,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#6b4f2a',
            hairStyle: 'longSleek',
            hairFill: '#a67c52',
            hairHatch: '#825a34',
            headband: '#67e8f9',
            topFill: '#06b6d4',
            topHatch: '#0891b2',
            collar: '#ffffff',
            legFill: '#9333ea',
            legHatch: '#6b21a8',
            shoeFill: '#67e8f9',
            shoeAccent: '#0e7490',
        },
    },
    constantine: {
        id: 'constantine',
        name: 'Constantine',
        greekName: 'Κωνσταντίνος',
        gender: 'boy',
        scene: 'skiResort',
        tagline: '8 ετών • Του αρέσει να συλλέγει κάρτες & οι πολεμικές τέχνες',
        heightScale: 1.03,
        slimScale: 0.97,
        speed: 256,
        jumpVel: -518,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#3f2718',
            hairStyle: 'boyCurly',
            hairFill: '#6b4226',
            hairHatch: '#4a2c16',
            snowJacket: true,
            topFill: '#2563eb',
            topHatch: '#1d4ed8',
            jacketFur: '#eff6ff',
            jacketZip: '#1e3a8a',
            legFill: '#1e293b',
            legHatch: '#0f172a',
            shoeFill: '#ef4444',
            shoeAccent: '#ffffff',
        },
    },
    perry: {
        id: 'perry',
        name: 'Perry',
        greekName: 'Πέρι',
        gender: 'boy',
        scene: 'park',
        tagline: '8 ετών • Του αρέσει η φύση, τα σπορ & τα μαθηματικά',
        heightScale: 1.02,
        slimScale: 0.98,
        speed: 254,
        jumpVel: -516,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#5c3a21',
            hairStyle: 'boySwept',
            hairFill: '#784824',
            hairHatch: '#522e14',
            topFill: '#0ea5e9',
            topHatch: '#0284c7',
            stripeFill: '#e0f2fe',
            legFill: '#1e3a8a',
            legHatch: '#172554',
            shoeFill: '#38bdf8',
            shoeAccent: '#0369a1',
        },
    },
    chris: {
        id: 'chris',
        name: 'Chris',
        greekName: 'Κρις',
        gender: 'boy',
        scene: 'beach',
        tagline: '8 ετών • Του αρέσει η θάλασσα, το τρέξιμο & οι γρίφοι',
        heightScale: 1.05,
        slimScale: 0.97,
        speed: 256,
        jumpVel: -518,
        style: {
            skinFill: '#f5d6bc',
            skinHatch: '#e5be9e',
            iris: '#292524',
            hairStyle: 'boySpiky',
            hairFill: '#1c1917',
            hairHatch: '#09090b',
            topFill: '#ef4444',
            topHatch: '#dc2626',
            stripeFill: '#fef08a',
            legFill: '#1e293b',
            legHatch: '#0f172a',
            shorts: true,
            shoeFill: '#f97316',
            shoeAccent: '#9a3412',
        },
    },
    manuel: {
        id: 'manuel',
        name: 'Manuel',
        greekName: 'Μανουέλ',
        gender: 'boy',
        scene: 'townSquare',
        tagline: '9 ετών • Του αρέσει το ηλεκτρικό πατίνι, οι βόλτες & τα μαθηματικά',
        heightScale: 1.19,
        slimScale: 0.94,
        speed: 258,
        jumpVel: -522,
        scooterSpeed: 372,
        style: {
            skinFill: '#f5d6bc',
            skinHatch: '#e5be9e',
            iris: '#1c1917',
            hairStyle: 'boySwept',
            hairFill: '#1c1917',
            hairHatch: '#09090b',
            topFill: '#2563eb',
            topHatch: '#1d4ed8',
            stripeFill: '#a3e635',
            legFill: '#334155',
            legHatch: '#1e293b',
            shoeFill: '#84cc16',
            shoeAccent: '#365314',
            hasElectricScooter: true,
        },
    },
    maggie: {
        id: 'maggie',
        name: 'Maggie',
        greekName: 'Μάγκι',
        gender: 'girl',
        scene: 'townSquare',
        tagline: '8 ετών • Της αρέσει η ζωγραφική, η μουσική & οι βόλτες',
        heightScale: 1.0,
        slimScale: 0.97,
        speed: 252,
        jumpVel: -514,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#4a2b18',
            hairStyle: 'longWavy',
            hairFill: '#4a2e1b',
            hairHatch: '#2e1a0d',
            hairClip: '#f59e0b',
            topFill: '#ec4899',
            topHatch: '#be185d',
            collar: '#ffffff',
            legFill: '#1e3a8a',
            legHatch: '#172554',
            shoeFill: '#f472b6',
            shoeAccent: '#9d174d',
        },
    },
    irene: {
        id: 'irene',
        name: 'Irene',
        greekName: 'Ειρήνη',
        gender: 'girl',
        scene: 'park',
        tagline: '8 ετών • Της αρέσουν τα βιβλία, η φύση & τα μαθηματικά',
        heightScale: 1.01,
        slimScale: 0.96,
        speed: 254,
        jumpVel: -516,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#3b2214',
            hairStyle: 'longSleek',
            hairFill: '#432818',
            hairHatch: '#28150b',
            headband: '#a78bfa',
            topFill: '#14b8a6',
            topHatch: '#0f766e',
            collar: '#ffffff',
            legFill: '#334155',
            legHatch: '#1e293b',
            shoeFill: '#5eead4',
            shoeAccent: '#0f766e',
        },
    },
    johnny: {
        id: 'johnny',
        name: 'Johnny',
        greekName: 'Τζόνι',
        gender: 'boy',
        scene: 'schoolyard',
        tagline: '8 ετών • Του αρέσει το παιχνίδι, οι γρίφοι & το ποδόσφαιρο',
        heightScale: 0.90,
        slimScale: 1.0,
        speed: 250,
        jumpVel: -512,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#5c3a21',
            hairStyle: 'boySpiky',
            hairFill: '#784824',
            hairHatch: '#522e14',
            topFill: '#f97316',
            topHatch: '#c2410c',
            stripeFill: '#fef3c7',
            legFill: '#1d4ed8',
            legHatch: '#1e3a8a',
            shorts: true,
            shoeFill: '#fb923c',
            shoeAccent: '#9a3412',
        },
    },
    alex: {
        id: 'alex',
        name: 'Alex',
        greekName: 'Άλεξ',
        gender: 'boy',
        scene: 'park',
        tagline: '8 ετών • Του αρέσουν τα αθλήματα, οι εξερευνήσεις & τα παζλ',
        heightScale: 1.03,
        slimScale: 0.97,
        speed: 256,
        jumpVel: -518,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#3f2718',
            hairStyle: 'boySwept',
            hairFill: '#4a2e1b',
            hairHatch: '#2e1a0d',
            topFill: '#8b5cf6',
            topHatch: '#6d28d9',
            stripeFill: '#ede9fe',
            legFill: '#1e293b',
            legHatch: '#0f172a',
            shoeFill: '#a78bfa',
            shoeAccent: '#4c1d95',
        },
    },
    ian: {
        id: 'ian',
        name: 'Ian',
        greekName: 'Ίαν',
        gender: 'boy',
        scene: 'beach',
        tagline: '8 ετών • Του αρέσει η θάλασσα, το κολύμπι & τα μαθηματικά',
        heightScale: 1.14,
        slimScale: 0.93,
        speed: 258,
        jumpVel: -520,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#0284c7',
            hairStyle: 'boySwept',
            hairFill: '#b0895a',
            hairHatch: '#87633b',
            topFill: '#0284c7',
            topHatch: '#0369a1',
            stripeFill: '#e0f2fe',
            legFill: '#0f766e',
            legHatch: '#115e59',
            shorts: true,
            shoeFill: '#38bdf8',
            shoeAccent: '#0c4a6e',
        },
    },
    mrsNicole: {
        id: 'mrsNicole',
        name: 'Mrs. Nicole',
        greekName: 'Κυρία Νικόλ',
        gender: 'girl',
        scene: 'schoolyard',
        tagline: 'Δασκάλα • Της αρέσει η διδασκαλία, τα βιβλία & τα μαθηματικά',
        heightScale: 1.16,
        slimScale: 0.94,
        speed: 256,
        jumpVel: -520,
        style: {
            skinFill: '#fde8d4',
            skinHatch: '#f3d2b6',
            iris: '#3b2214',
            hairStyle: 'longSleek',
            hairFill: '#2c1810',
            hairHatch: '#170b06',
            topFill: '#e8d5bc',
            topHatch: '#d1b796',
            leatherJacket: true,
            legFill: '#18181b',
            legHatch: '#09090b',
            shoeFill: '#27272a',
            shoeAccent: '#71717a',
        },
    },
};

function drawAsicsShoe(ctx, x, y, seed) {
    ctx.save();
    // Crisp white sporty midsole + ice-blue upper
    sketchEllipse(ctx, x + 2.2, y, 6.2, 2.9, seed, '#ffffff', PENCIL, 1.35, 0.3, '#dbeafe');
    // Pastel blue ASICS quarter panel
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.ellipse(x + 1.4, y - 0.5, 4.3, 1.9, -0.08, 0, Math.PI * 2);
    ctx.fill();
    // Signature ASICS crisscrossing stripes
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 0.95;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 0.8, y - 1.7);
    ctx.lineTo(x + 2.8, y + 1.0);
    ctx.moveTo(x + 1.2, y - 1.9);
    ctx.lineTo(x + 4.4, y + 0.7);
    ctx.moveTo(x - 1.2, y + 0.4);
    ctx.lineTo(x + 3.6, y - 1.1);
    ctx.stroke();
    ctx.restore();
}

function drawCasualSneaker(ctx, x, y, seed) {
    ctx.save();
    sketchEllipse(ctx, x + 2.0, y, 5.7, 2.7, seed, '#fff7ed', PENCIL, 1.35, 0.3, '#fed7aa');
    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.ellipse(x + 0.8, y - 0.5, 3.3, 1.5, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PENCIL_LIGHT;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(x + 4.4, y - 1.4);
    ctx.lineTo(x + 4.4, y + 1.4);
    ctx.stroke();
    ctx.restore();
}

function drawBoyShoe(ctx, x, y, primaryColor, accentColor, seed) {
    ctx.save();
    sketchEllipse(ctx, x + 2.2, y, 6.2, 2.8, seed, '#ffffff', PENCIL, 1.35, 0.25, '#e7e5e4');
    ctx.fillStyle = primaryColor;
    ctx.beginPath();
    ctx.ellipse(x + 1.1, y - 0.5, 4.1, 1.8, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 0.4, y - 1.3);
    ctx.lineTo(x + 2.5, y + 0.6);
    ctx.stroke();
    ctx.restore();
}

function drawSchoolBackpack(ctx, packX, packY, bodyFill, hatchFill, accentFill, seed, isOpen = false) {
    if (isOpen) {
        // Slightly lifted top flap + dark opening when the rabbit pops out
        const flapPts = [
            [packX - 11.5, packY - 17.5],
            [packX - 0.5, packY - 19],
            [packX + 2, packY - 12],
            [packX - 8, packY - 12],
        ];
        sketchPolygon(ctx, flapPts, seed + 9, bodyFill, PENCIL, 1.35, 0.35, hatchFill);
        sketchEllipse(ctx, packX - 3, packY - 12, 4.6, 2.2, seed + 11, '#451a03', PENCIL, 1.15, 0.15);
    }
    // Rounded school backpack tucked behind shoulders + side silhouette
    const packPts = [
        [packX - 8, packY - 12],
        [packX + 2, packY - 12],
        [packX + 3, packY + 9],
        [packX - 9, packY + 9],
    ];
    sketchPolygon(ctx, packPts, seed, bodyFill, PENCIL, 1.5, 0.55, hatchFill);
    // Front pocket flap
    const pocketPts = [
        [packX - 8.5, packY - 1],
        [packX - 1.5, packY - 1],
        [packX - 1.5, packY + 7.5],
        [packX - 8.5, packY + 7.5],
    ];
    sketchPolygon(ctx, pocketPts, seed + 5, accentFill, PENCIL, 1.15, 0.35);
    // Top locker loop
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.arc(packX - 3, packY - 12.5, 2.6, Math.PI, 0);
    ctx.stroke();
}

function drawGirlHeadAndFace(ctx, hy, lookTarget, ch, spec, bodyBob, happyTimer, hurtTimer, seedBase, isKnockedDown = false) {
    const isHelena = spec.id === 'helena';
    const isBoy = spec.gender === 'boy';
    const skinFill = spec.style?.skinFill || '#fde8d4';
    const skinHatch = spec.style?.skinHatch || '#f3d2b6';
    // Neck
    ctx.fillStyle = skinFill;
    ctx.fillRect(-2.7, -51 - bodyBob, 5.4, 5.5);
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.25;
    sketchLine(ctx, -2.5, -50 - bodyBob, -2.5, -46.5 - bodyBob, seedBase + 1, 0.18);
    sketchLine(ctx, 2.5, -50 - bodyBob, 2.5, -46.5 - bodyBob, seedBase + 2, 0.18);

    // Friendly 8-year-old face
    sketchEllipse(ctx, 0.5, hy, 11.4, 10.9, seedBase + 10, skinFill, PENCIL, 1.6, 0.65, skinHatch);

    // Soft rosy cheeks
    ctx.save();
    ctx.globalAlpha = isBoy ? 0.34 : 0.45;
    ctx.fillStyle = isHelena ? '#fda4af' : (isBoy ? '#fca5a5' : '#f4a5b5');
    ctx.beginPath();
    ctx.ellipse(-5.6, hy + 2.5, 2.6, 1.7, 0, 0, Math.PI * 2);
    ctx.ellipse(6.9, hy + 2.5, 2.6, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Eyes tracking nearest target
    let pupilDx = 0.7;
    let pupilDy = -0.3;
    if (lookTarget) {
        const relX = (lookTarget.x - ch.x) * ch.facing;
        const relY = lookTarget.y - (ch.y + hy * spec.heightScale);
        const len = Math.max(1, Math.hypot(relX, relY));
        pupilDx = (relX / len) * 1.35;
        pupilDy = (relY / len) * 1.35;
    }

    const eyeXs = [-3.3, 4.4];
    if (isKnockedDown) {
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.45;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        // Left eye: '>'
        ctx.beginPath();
        ctx.moveTo(-4.8, hy - 2.3);
        ctx.lineTo(-2.1, hy - 0.6);
        ctx.lineTo(-4.8, hy + 1.1);
        ctx.stroke();
        // Right eye: '<'
        ctx.beginPath();
        ctx.moveTo(5.9, hy - 2.3);
        ctx.lineTo(3.2, hy - 0.6);
        ctx.lineTo(5.9, hy + 1.1);
        ctx.stroke();
    } else {
        const irisColor = spec.style?.iris || (isHelena ? '#1c1917'
            : (spec.id === 'michael' ? '#0369a1'
                : (spec.id === 'sandy' ? '#15803d' : '#3f2718')));
        for (const ex of eyeXs) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(ex, hy - 0.6, 2.65, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = PENCIL;
            ctx.lineWidth = 0.95;
            ctx.stroke();

            ctx.fillStyle = irisColor;
            ctx.beginPath();
            ctx.arc(ex + pupilDx, hy - 0.6 + pupilDy, 1.3, 0, Math.PI * 2);
            ctx.fill();

            // Eye sparkle
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(ex + pupilDx - 0.45, hy - 1.15 + pupilDy, 0.45, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Stylish round eyeglasses (John & Stanley)
    if (spec.id === 'john' || spec.style?.hasGlasses) {
        const gy = hy - 0.6;
        ctx.save();
        for (const gx of eyeXs) {
            ctx.fillStyle = 'rgba(224, 242, 254, 0.28)';
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1.35;
            ctx.beginPath();
            ctx.arc(gx, gy, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        // Nose bridge + left temple arm
        ctx.moveTo(0.2, gy - 0.4);
        ctx.lineTo(0.9, gy - 0.4);
        ctx.moveTo(-6.8, gy - 0.6);
        ctx.lineTo(-10.8, gy - 1.4);
        ctx.stroke();
        ctx.restore();
    }

    // Mouth: stunned 'o' when knocked down, big smile when happy, surprised/oops when hurt
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    if (isKnockedDown) {
        ctx.fillStyle = '#f4a5b5';
        ctx.beginPath();
        ctx.ellipse(0.8, hy + 4.3, 1.8, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    } else if (hurtTimer > 0) {
        ctx.beginPath();
        ctx.arc(0.8, hy + 5.2, 2.7, 1.15 * Math.PI, 1.85 * Math.PI);
        ctx.stroke();
    } else if (happyTimer > 0 || spec.style?.joyful) {
        ctx.fillStyle = '#f4a5b5';
        ctx.beginPath();
        ctx.arc(0.8, hy + 3.2, 3.5, 0.08 * Math.PI, 0.92 * Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else {
        ctx.beginPath();
        ctx.arc(0.8, hy + 2.8, 3.3, 0.16 * Math.PI, 0.84 * Math.PI);
        ctx.stroke();
    }
}

export const KNOCKDOWN_DURATION = 2.8;

function smoothstep(t) {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
}

export function getKnockdownState(knockdownTimer) {
    if (!knockdownTimer || knockdownTimer <= 0) {
        return {
            active: false,
            stage: 'none',
            crouchDepth: 0,
            knee1Down: 0,
            knee2Down: 0,
            holdHead: 0,
            pushKnee: 0,
            leanAngle: 0,
            starsAlpha: 0,
            fallFrac: 0,
        };
    }
    const e = Math.max(0, KNOCKDOWN_DURATION - knockdownTimer);
    let stage = 'kneeling';
    let crouchDepth = 1;
    let knee1Down = 1;
    let knee2Down = 1;
    let holdHead = 1;
    let pushKnee = 0;
    let leanAngle = 0.16;

    if (e < 0.24) {
        const t = e / 0.24;
        const drop = 1 - (1 - t) * (1 - t);
        crouchDepth = drop;
        knee1Down = drop;
        knee2Down = drop;
        holdHead = drop;
        leanAngle = 0.16 * drop;
    } else if (e < 1.6) {
        leanAngle = 0.16 + Math.sin(e * 15) * 0.025;
    } else if (e < 2.2) {
        stage = 'oneKnee';
        const u = smoothstep((e - 1.6) / 0.6);
        knee1Down = 1;
        knee2Down = 1 - u;
        crouchDepth = 1 - 0.45 * u;
        holdHead = Math.max(0, 1 - u * 1.8);
        pushKnee = smoothstep(Math.min(1, u * 1.4));
        leanAngle = 0.16 - 0.04 * u;
    } else {
        stage = 'standingUp';
        const v = smoothstep((e - 2.2) / 0.6);
        knee1Down = 1 - v;
        knee2Down = 0;
        crouchDepth = 0.55 * (1 - v);
        holdHead = 0;
        pushKnee = 1 - v;
        leanAngle = 0.12 * (1 - v);
    }

    let starsAlpha = 0;
    if (e >= 1.15 && e < 1.4) {
        starsAlpha = (e - 1.15) / 0.25;
    } else if (e >= 1.4 && e < 2.4) {
        starsAlpha = 1;
    } else if (e >= 2.4 && e <= KNOCKDOWN_DURATION) {
        starsAlpha = Math.max(0, (KNOCKDOWN_DURATION - e) / 0.4);
    }

    return {
        active: true,
        stage,
        crouchDepth,
        knee1Down,
        knee2Down,
        holdHead,
        pushKnee,
        leanAngle,
        starsAlpha,
        fallFrac: crouchDepth,
    };
}

export function getGirlHeadAnchor(characterId, ch) {
    const spec = CHARACTERS[characterId] || CHARACTERS.helena;
    const kd = getKnockdownState(ch.knockdownTimer || 0);
    const dropY = 12 * kd.crouchDepth;
    const hipY = -23 + dropY;
    const lx = 0.5;
    const ly = -60 + dropY - hipY;
    const cosA = Math.cos(kd.leanAngle);
    const sinA = Math.sin(kd.leanAngle);
    const px = lx * cosA - ly * sinA;
    const py = hipY + lx * sinA + ly * cosA;
    return {
        x: ch.x + px * ch.facing * spec.slimScale,
        headTopY: ch.y + py * spec.heightScale - 12,
    };
}

export function getRabbitHeadAnchor(rabbit) {
    const kd = getKnockdownState(rabbit.knockdownTimer || 0);
    const angle = kd.leanAngle * 0.55;
    const dropY = 3.5 * kd.crouchDepth;
    const pivotY = -6 + dropY;
    const lx = 6.2;
    const ly = -19.0 + dropY - pivotY;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const px = lx * cosA - ly * sinA;
    const py = pivotY + lx * sinA + ly * cosA;
    const facing = rabbit.facing < 0 ? -1 : 1;
    return {
        x: rabbit.x + px * facing,
        headTopY: rabbit.y + py - 11,
    };
}

function drawArticulatedLeg(ctx, spec, hx, hipY, kneeX, kneeY, footX, footY, shoeAngle, seed) {
    const isHelena = spec.id === 'helena';
    const isBoy = spec.gender === 'boy';
    const legPalette = {
        helena: ['#334155', '#1e293b'],
        antonella: ['#5c3a21', '#3f2614'],
        john: ['#2563eb', '#1d4ed8'],
        michael: ['#fb923c', '#ea580c'],
        sandy: ['#6d28d9', '#4c1d95'],
        emily: ['#0d9488', '#0f766e'],
    };
    const [fill, hatch] = spec.style
        ? [spec.style.legFill, spec.style.legHatch]
        : (legPalette[spec.id] || legPalette.helena);
    const isShortsBoy = isBoy && (!spec.style || Boolean(spec.style.shorts));
    const shinFill = isShortsBoy ? (spec.style?.skinFill || '#fde8d4') : fill;
    const shinHatch = isShortsBoy ? (spec.style?.skinHatch || '#f3d2b6') : hatch;
    const halfThigh = isBoy ? 3.5 : (isHelena ? 2.6 : 3.0);
    const halfKnee = isBoy ? 3.1 : (isHelena ? 2.2 : 2.7);
    const halfAnkle = isBoy ? 2.3 : (isHelena ? 1.9 : 2.5);

    // Upper leg (thigh: hip -> knee, board shorts for boys)
    sketchPolygon(
        ctx,
        [
            [hx - halfThigh, hipY],
            [hx + halfThigh, hipY],
            [kneeX + halfKnee, kneeY],
            [kneeX - halfKnee, kneeY],
        ],
        seed,
        fill,
        PENCIL,
        1.3,
        0.35,
        hatch
    );

    // Lower leg (shin: knee -> ankle/foot, bare shin for boys in shorts)
    const dx = footX - kneeX;
    const dy = footY - kneeY;
    const len = Math.max(1, Math.hypot(dx, dy));
    const nx = (-dy / len) * (isBoy ? 2.5 : halfKnee);
    const ny = (dx / len) * (isBoy ? 2.5 : halfKnee);
    const anx = (-dy / len) * halfAnkle;
    const any = (dx / len) * halfAnkle;
    sketchPolygon(
        ctx,
        [
            [kneeX - nx, kneeY - ny],
            [kneeX + nx, kneeY + ny],
            [footX + anx, footY + any],
            [footX - anx, footY - any],
        ],
        seed + 2,
        shinFill,
        PENCIL,
        1.3,
        0.35,
        shinHatch
    );

    // Rounded knee cap & denim cuff / shorts hem
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(kneeX, kneeY, halfKnee, 0, Math.PI * 2);
    ctx.fill();
    if (spec.id === 'antonella') {
        sketchEllipse(ctx, footX, footY - 1.2, 2.8, 1.5, seed + 4, '#dbeafe', PENCIL, 1.0, 0.2);
    }

    ctx.save();
    ctx.translate(footX, footY + 0.5);
    ctx.rotate(shoeAngle);
    if (isHelena) {
        drawAsicsShoe(ctx, 0, 0, seed + 6);
    } else if (spec.id === 'john') {
        drawBoyShoe(ctx, 0, 0, '#2563eb', '#93c5fd', seed + 6);
    } else if (spec.id === 'michael') {
        drawBoyShoe(ctx, 0, 0, '#0d9488', '#99f6e4', seed + 6);
    } else if (spec.id === 'sandy') {
        drawBoyShoe(ctx, 0, 0, '#c4b5fd', '#7c3aed', seed + 6);
    } else if (spec.id === 'emily') {
        drawBoyShoe(ctx, 0, 0, '#fde047', '#ca8a04', seed + 6);
    } else if (spec.style) {
        drawBoyShoe(ctx, 0, 0, spec.style.shoeFill, spec.style.shoeAccent, seed + 6);
    } else {
        drawCasualSneaker(ctx, 0, 0, seed + 6);
    }
    ctx.restore();
}

export function drawGirlCharacter(ctx, characterId, ch, opts = {}) {
    const spec = CHARACTERS[characterId] || CHARACTERS.helena;
    const isHelena = spec.id === 'helena';
    const isBoy = spec.gender === 'boy';
    const groundY = typeof opts.groundY === 'number' ? opts.groundY : ch.y;
    const lookTarget = opts.lookTarget || null;
    const scaleMult = typeof opts.scale === 'number' ? opts.scale : 1;
    const kd = getKnockdownState(ch.knockdownTimer || 0);

    ctx.save();
    ctx.translate(ch.x, ch.y);

    const airHeight = Math.max(0, groundY - ch.y);
    const shadowScale = Math.max(0.45, 1 - airHeight / 150) * scaleMult;
    if (!opts.hideGroundShadow) {
        ctx.save();
        ctx.fillStyle = 'rgba(68, 64, 60, 0.14)';
        ctx.beginPath();
        ctx.ellipse(
            -3 * ch.facing * kd.crouchDepth,
            airHeight + 2,
            (18 + 5 * kd.crouchDepth) * shadowScale,
            4 * shadowScale,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
    }

    const onGround = ch.onGround !== false;
    const walkPhase = ch.walkPhase || 0;
    const hairPhase = ch.hairPhase || 0;
    const happyTimer = ch.happyTimer || 0;
    const hurtTimer = ch.hurtTimer || 0;
    const reachTimer = ch.reachTimer || 0;
    const skinFill = spec.style?.skinFill || '#fde8d4';
    const skinHatch = spec.style?.skinHatch || '#f3d2b6';
    const handSkin = skinFill;
    const hasScooter = Boolean(spec.style?.hasElectricScooter);
    const ridingScooter = hasScooter && Boolean(ch.scooterActive) && !kd.active;
    const isSkiing =
        spec.id === 'sera' &&
        (ch.skiMode === 'skiing' || ch.skiMode === 'walkingToRemove' || ch.skiMode === 'removing') &&
        !kd.active;
    const usingPhone = spec.id === 'mrsNicole' && (ch.phoneTimer || 0) > 0 && !kd.active;
    const isSandyDancing = spec.id === 'sandy' && Boolean(ch.danceJumpActive) && !kd.active;
    const dancePhase = ch.dancePhase || 0;
    const leapOpen = isSandyDancing ? Math.min(1, dancePhase / 2.2) : 0;

    if (isSandyDancing) {
        const sparkColors = ['#c4b5fd', '#f472b6', '#34d399', '#fde047'];
        ctx.save();
        for (let k = 0; k < 5; k++) {
            const ang = dancePhase * 1.3 + (k / 5) * Math.PI * 2;
            const px = Math.cos(ang) * 28;
            const py = -38 + Math.sin(ang * 1.4) * 20;
            const sz = 2.1 + 0.8 * Math.sin(dancePhase * 2 + k);
            ctx.fillStyle = sparkColors[k % sparkColors.length];
            ctx.beginPath();
            ctx.arc(px, py, sz, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    const danceTilt = isSandyDancing ? 0.05 * leapOpen : 0;

    const squash = ch.squash || 0;
    const sx = (1 - squash * 0.45) * ch.facing * spec.slimScale * scaleMult;
    const sy = (1 + squash) * spec.heightScale * scaleMult;
    ctx.scale(sx, sy);

    if (danceTilt !== 0) {
        ctx.translate(0, -34);
        ctx.rotate(danceTilt);
        ctx.translate(0, 34);
    }

    const crouchDrop = 12 * kd.crouchDepth;
    const stride = onGround && !kd.active ? Math.sin(walkPhase) * 8.2 : 0;
    const legLift = onGround && !kd.active ? Math.max(0, -Math.cos(walkPhase)) * 3.4 : (kd.active ? 0 : 3.5);
    const bodyBob = onGround && !kd.active ? Math.abs(Math.sin(walkPhase)) * 1.9 : -crouchDrop;
    const armSwing = onGround && !kd.active ? Math.sin(walkPhase) * 6.5 : 0;
    const cheering = !kd.active && (!onGround || happyTimer > 0);
    const hy = -60 - bodyBob;
    const hairSway = Math.sin(hairPhase) * 2.1;
    const hipY = -23 - bodyBob;

    // Upper body back layers (Hair back + Backpack) rotate subtly forward around pelvis
    ctx.save();
    if (kd.active && kd.leanAngle !== 0) {
        ctx.translate(0, hipY);
        ctx.rotate(kd.leanAngle);
        ctx.translate(0, -hipY);
    }

    // 1. Hair back layer + Antonella's bouncy dark-brown ponytail
    if (isBoy) {
        const backHairFill = spec.style?.hairFill || (spec.id === 'michael' ? '#facc15' : '#a17449');
        const backHairHatch = spec.style?.hairHatch || (spec.id === 'michael' ? '#ca8a04' : '#7c532c');
        const isBoyCurly = spec.style?.hairStyle === 'boyCurly';
        const boyCapBack = () => {
            ctx.beginPath();
            if (isBoyCurly) {
                ctx.arc(-0.5, hy - 3.2, 13.4, Math.PI * 0.95, Math.PI * 2.05);
                ctx.arc(11.2, hy - 5.5, 4.4, -Math.PI * 0.4, Math.PI * 0.65);
                ctx.arc(7.5, hy - 12.2, 4.8, -Math.PI * 0.6, Math.PI * 0.4);
                ctx.arc(0.2, hy - 14.2, 5.2, -Math.PI * 0.85, 0);
                ctx.arc(-7.5, hy - 12.0, 4.8, Math.PI * 0.7, Math.PI * 1.65);
                ctx.arc(-11.5, hy - 5.2, 4.4, Math.PI * 0.45, Math.PI * 1.45);
                ctx.closePath();
            } else {
                ctx.arc(-0.5, hy - 2.6, 12.1, 0, Math.PI * 2);
            }
        };
        ctx.save();
        ctx.save();
        boyCapBack();
        ctx.fillStyle = backHairFill;
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -14, hy - 16, 13, hy + 11, backHairHatch, spec.id === 'michael' ? 245 : 235, 3.8, 0.42);
        ctx.restore();
        boyCapBack();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.45;
        ctx.stroke();
        ctx.restore();
    } else if (spec.style) {
        const { hairFill, hairHatch, hairStyle } = spec.style;
        const traceGirlStyledBack = () => {
            ctx.beginPath();
            if (hairStyle === 'curly') {
                // Scalloped blonde curls framing the face & shoulders
                ctx.moveTo(-12.5, hy - 5);
                ctx.bezierCurveTo(-18.5, hy - 15, -4, hy - 21.5, 5.5, hy - 18.5);
                ctx.bezierCurveTo(17.5, hy - 15, 19, hy - 3, 14.5, hy + 5);
                ctx.quadraticCurveTo(19, hy + 11, 13.5, hy + 16);
                ctx.quadraticCurveTo(15.5 + hairSway * 0.3, hy + 23, 8.5 + hairSway * 0.35, hy + 22);
                ctx.quadraticCurveTo(3.5, hy + 24.5, 0, hy + 20.5);
                ctx.quadraticCurveTo(-5, hy + 24.5, -10.5 - hairSway * 0.35, hy + 22);
                ctx.quadraticCurveTo(-17.5 - hairSway * 0.3, hy + 21, -15, hy + 14);
                ctx.quadraticCurveTo(-20, hy + 8, -15.5, hy + 2);
                ctx.closePath();
            } else if (hairStyle === 'longWavy') {
                ctx.moveTo(-12.5, hy - 4);
                ctx.bezierCurveTo(-18, hy - 14.5, -4, hy - 20.5, 5, hy - 18);
                ctx.bezierCurveTo(17, hy - 14.5, 17.5, hy + 1, 14, hy + 13);
                ctx.quadraticCurveTo(16.5 + hairSway * 0.35, hy + 20, 9.5 + hairSway * 0.4, hy + 25.5);
                ctx.quadraticCurveTo(0, hy + 22.5, -10.5 - hairSway * 0.4, hy + 26.5);
                ctx.quadraticCurveTo(-17.5 - hairSway * 0.35, hy + 19, -15.5, hy + 11);
                ctx.quadraticCurveTo(-17.5, hy + 4, -12.5, hy - 4);
                ctx.closePath();
            } else {
                // longSleek (Sera & Christina)
                ctx.moveTo(-12.5, hy - 3);
                ctx.bezierCurveTo(-17.5, hy - 14.5, -3.5, hy - 20, 5, hy - 18);
                ctx.bezierCurveTo(16, hy - 14.5, 16.5, hy + 2, 13.5, hy + 15);
                ctx.quadraticCurveTo(14.5 + hairSway * 0.4, hy + 24, 9 + hairSway * 0.45, hy + 27);
                ctx.quadraticCurveTo(0, hy + 24.5, -10.5 - hairSway * 0.45, hy + 27.5);
                ctx.quadraticCurveTo(-16.5 - hairSway * 0.4, hy + 21, -15.2 - hairSway * 0.25, hy + 10);
                ctx.quadraticCurveTo(-16, hy + 3, -12.5, hy - 3);
                ctx.closePath();
            }
        };
        ctx.save();
        ctx.save();
        traceGirlStyledBack();
        ctx.fillStyle = hairFill;
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -21, hy - 22, 20, hy + 29, hairHatch, 180, 3.6, 0.44);
        ctx.restore();
        traceGirlStyledBack();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.5;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    } else if (isHelena) {
        // Helena: straight/sleek long black hair down past her backpack shoulders
        const traceBlackHair = () => {
            ctx.beginPath();
            ctx.moveTo(-12, hy - 5);
            ctx.bezierCurveTo(-18, hy - 14, -4, hy - 21, 5, hy - 18);
            ctx.bezierCurveTo(17, hy - 15, 18, hy - 1, 14, hy + 15);
            ctx.quadraticCurveTo(13 + hairSway * 0.35, hy + 25, 8 + hairSway * 0.4, hy + 28);
            ctx.quadraticCurveTo(0, hy + 23, -11 - hairSway * 0.5, hy + 29);
            ctx.quadraticCurveTo(-17 - hairSway * 0.35, hy + 18, -15, hy + 7);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceBlackHair();
        ctx.fillStyle = '#292524';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -20, hy - 22, 20, hy + 30, '#0c0a09', 100, 3.8, 0.45);
        ctx.restore();
        traceBlackHair();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.55;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    } else if (spec.id === 'sandy') {
        // Sandy: warm ginger/honey-auburn shoulder-length wavy hair
        const traceGingerHair = () => {
            ctx.beginPath();
            ctx.moveTo(-12.5, hy - 4);
            ctx.bezierCurveTo(-18, hy - 14, -4, hy - 20.5, 5, hy - 18);
            ctx.bezierCurveTo(16.5, hy - 15, 17, hy - 1, 13.5, hy + 11);
            ctx.quadraticCurveTo(14 + hairSway * 0.35, hy + 19, 8 + hairSway * 0.4, hy + 21);
            ctx.quadraticCurveTo(0, hy + 18, -11.5 - hairSway * 0.4, hy + 22);
            ctx.quadraticCurveTo(-17.5 - hairSway * 0.35, hy + 13, -15, hy + 5);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceGingerHair();
        ctx.fillStyle = '#a67c52';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -20, hy - 22, 19, hy + 24, '#825a34', 140, 3.8, 0.44);
        ctx.restore();
        traceGingerHair();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.5;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    } else if (spec.id === 'emily') {
        // Emily: rich chestnut-brown long sleek hair
        const traceEmilyLongHair = () => {
            ctx.beginPath();
            ctx.moveTo(-12.5, hy - 3);
            ctx.bezierCurveTo(-17.5, hy - 14.5, -3.5, hy - 20, 5, hy - 18);
            ctx.bezierCurveTo(16, hy - 14.5, 16.5, hy + 2, 13.5, hy + 15);
            ctx.quadraticCurveTo(14.5 + hairSway * 0.4, hy + 24, 9 + hairSway * 0.45, hy + 27);
            ctx.quadraticCurveTo(0, hy + 24.5, -10.5 - hairSway * 0.45, hy + 27.5);
            ctx.quadraticCurveTo(-16.5 - hairSway * 0.4, hy + 21, -15.2 - hairSway * 0.25, hy + 10);
            ctx.quadraticCurveTo(-16, hy + 3, -12.5, hy - 3);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceEmilyLongHair();
        ctx.fillStyle = '#78350f';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -19, hy - 21, 18, hy + 29, '#451a03', 165, 3.6, 0.45);
        ctx.restore();
        traceEmilyLongHair();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.5;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    } else {
        // Antonella: dark brown hair in a high bouncy ponytail tied with a coral-pink scrunchie
        const ponyPts = () => {
            ctx.beginPath();
            ctx.moveTo(-10, hy - 4);
            ctx.bezierCurveTo(-19 - hairSway * 0.4, hy - 7, -23 - hairSway * 0.8, hy + 5, -18 - hairSway, hy + 17);
            ctx.quadraticCurveTo(-13 - hairSway * 0.7, hy + 19, -11 - hairSway * 0.3, hy + 10);
            ctx.quadraticCurveTo(-13, hy + 2, -9, hy - 1);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        ponyPts();
        ctx.fillStyle = '#5c3a28';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -26, hy - 10, -8, hy + 22, '#3b2216', 210, 3.6, 0.44);
        ctx.restore();
        ponyPts();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.45;
        ctx.stroke();
        // Hair ribbon tie
        sketchEllipse(ctx, -10.5, hy - 3, 2.8, 2.3, 214, '#fb7185', PENCIL, 1.15, 0.25);
        ctx.restore();

        // Dark brown back hair dome behind ears
        const capBack = () => {
            ctx.beginPath();
            ctx.arc(0, hy - 2, 12.2, 0, Math.PI * 2);
        };
        ctx.save();
        ctx.save();
        capBack();
        ctx.fillStyle = '#5c3a28';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -14, hy - 15, 14, hy + 11, '#3b2216', 218, 3.8, 0.4);
        ctx.restore();
        capBack();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.45;
        ctx.stroke();
        ctx.restore();
    }

    // 2. Folded electric kick scooter on back when carried (taken off when riding)
    if (hasScooter && !ridingScooter) {
        ctx.save();
        // Diagonal folded deck + stem across back with electric-lime stripe
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 4.0;
        ctx.lineCap = 'round';
        sketchLine(ctx, -13, -49, -7.5, -22, 230, 0.15);
        ctx.strokeStyle = '#a3e635';
        ctx.lineWidth = 1.45;
        sketchLine(ctx, -12.6, -46, -8.2, -25, 231, 0.1);
        // Folded T-bar handlebar peeking above left shoulder
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-17, -51);
        ctx.lineTo(-10, -49.5);
        ctx.stroke();
        // Compact folded wheels at upper and lower ends
        for (const [wx, wy] of [[-12, -46], [-8, -23]]) {
            sketchEllipse(ctx, wx, wy, 3.1, 3.1, 235 + wy, '#0f172a', PENCIL, 1.1, 0.1);
            ctx.fillStyle = '#a3e635';
            ctx.beginPath();
            ctx.arc(wx, wy, 1.15, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
    ctx.restore(); // End rotated back layer

    // 4. Legs & Clothing Lower Half + Shoes (grounded knees & feet)
    if (kd.active) {
        const lerp = (a, b, t) => a + (b - a) * t;
        // Back leg (knee 1 drops onto ground and stays down until second leg stands up)
        const k1x = lerp(-4.5, -2.0, kd.knee1Down);
        const k1y = lerp(-12.5, -2.8, kd.knee1Down);
        const f1x = lerp(-4.8, -13.0, kd.knee1Down);
        const f1y = lerp(-2.2, -2.8, kd.knee1Down);
        const s1a = -0.35 * kd.knee1Down;

        // Front leg (knee 2 drops onto ground, then raises into lunge foot-planted in Stage 3, then stands)
        const raiseFrac = 1 - Math.min(1, kd.crouchDepth / 0.55);
        const lungeKx = lerp(11.5, 4.5, raiseFrac);
        const lungeKy = lerp(-14.5, -12.5, raiseFrac);
        const lungeFx = lerp(11.0, 4.8, raiseFrac);
        const k2x = lerp(lungeKx, 5.5, kd.knee2Down);
        const k2y = lerp(lungeKy, -2.8, kd.knee2Down);
        const f2x = lerp(lungeFx, -5.5, kd.knee2Down);
        const f2y = lerp(-2.2, -2.8, kd.knee2Down);
        const s2a = -0.35 * kd.knee2Down;

        drawArticulatedLeg(ctx, spec, -4.2, hipY, k1x, k1y, f1x, f1y, s1a, 501);
        drawArticulatedLeg(ctx, spec, 4.2, hipY, k2x, k2y, f2x, f2y, s2a, 502);
    } else {
        let lx1, ly1, lx2, ly2;
        if (isSandyDancing) {
            lx1 = -4.8 - 17.5 * leapOpen;
            ly1 = -5 - 12.5 * leapOpen;
            lx2 = 4.8 + 18.5 * leapOpen;
            ly2 = -5 - 13.5 * leapOpen;
        } else if (ridingScooter) {
            lx1 = -5.5;
            ly1 = -7.5;
            lx2 = 5.5;
            ly2 = -7.5;
        } else if (isSkiing) {
            lx1 = -5.2;
            ly1 = -4.2;
            lx2 = 5.2;
            ly2 = -4.2;
        } else if (!onGround) {
            lx1 = -7.5;
            ly1 = -5;
            lx2 = 8.5;
            ly2 = -7;
        } else {
            lx1 = -4.8 - stride * 0.75;
            ly1 = -2.2 - legLift * 0.35;
            lx2 = 4.8 + stride * 0.75;
            ly2 = -2.2 - legLift * 0.2;
        }

        if (isBoy && (!spec.style || spec.style.shorts)) {
            // Boys in shorts (John, Michael, Jim): summer board shorts + bare lower legs + sneakers
            const shortFill = spec.style?.legFill || (spec.id === 'john' ? '#2563eb' : '#fb923c');
            const shortHatch = spec.style?.legHatch || (spec.id === 'john' ? '#1d4ed8' : '#ea580c');
            const drawBeachLeg = (hx, px, py, seed) => {
                const kneeX = hx + (px - hx) * 0.48;
                const kneeY = hipY + (py - hipY) * 0.48;
                sketchPolygon(
                    ctx,
                    [
                        [hx - 3.6, hipY],
                        [hx + 3.6, hipY],
                        [kneeX + 3.4, kneeY],
                        [kneeX - 3.4, kneeY],
                    ],
                    seed,
                    shortFill,
                    PENCIL,
                    1.3,
                    0.35,
                    shortHatch
                );
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 1.05;
                sketchLine(ctx, hx - 2.3, hipY + 1.5, kneeX - 2.1, kneeY - 1, seed + 2, 0.2);
                sketchPolygon(
                    ctx,
                    [
                        [kneeX - 2.4, kneeY],
                        [kneeX + 2.4, kneeY],
                        [px + 2.2, py - 1.5],
                        [px - 2.2, py - 1.5],
                    ],
                    seed + 3,
                    skinFill,
                    PENCIL,
                    1.25,
                    0.3,
                    skinHatch
                );
            };
            drawBeachLeg(-4.2, lx1, ly1, spec.id === 'john' ? 541 : 561);
            drawBeachLeg(4.2, lx2, ly2, spec.id === 'john' ? 542 : 562);
            if (spec.style) {
                drawBoyShoe(ctx, lx1, ly1 + 0.4, spec.style.shoeFill, spec.style.shoeAccent, 595);
                drawBoyShoe(ctx, lx2, ly2 + 0.4, spec.style.shoeFill, spec.style.shoeAccent, 596);
            } else if (spec.id === 'john') {
                drawBoyShoe(ctx, lx1, ly1 + 0.4, '#2563eb', '#93c5fd', 545);
                drawBoyShoe(ctx, lx2, ly2 + 0.4, '#2563eb', '#93c5fd', 546);
            } else {
                drawBoyShoe(ctx, lx1, ly1 + 0.4, '#0d9488', '#99f6e4', 565);
                drawBoyShoe(ctx, lx2, ly2 + 0.4, '#0d9488', '#99f6e4', 566);
            }
        } else if (spec.style) {
            const { legFill, legHatch, shoeFill, shoeAccent } = spec.style;
            const halfWTop = isBoy ? 3.2 : 2.7;
            const halfWBot = isBoy ? 2.6 : 2.2;
            const drawStyledLeg = (hx, px, py, seed) => {
                sketchPolygon(
                    ctx,
                    [
                        [hx - halfWTop, hipY],
                        [hx + halfWTop, hipY],
                        [px + halfWBot, py - 1],
                        [px - halfWBot, py - 1],
                    ],
                    seed,
                    legFill,
                    PENCIL,
                    1.35,
                    0.36,
                    legHatch
                );
            };
            drawStyledLeg(-4.2, lx1, ly1, 591);
            drawStyledLeg(4.2, lx2, ly2, 592);
            drawBoyShoe(ctx, lx1, ly1 + 0.4, shoeFill, shoeAccent, 595);
            drawBoyShoe(ctx, lx2, ly2 + 0.4, shoeFill, shoeAccent, 596);
            if (isSkiing) {
                ctx.save();
                // Sleek rose-pink & teal twin-tip skis with upturned tips & snow spray
                ctx.strokeStyle = PENCIL;
                ctx.lineWidth = 3.6;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(-18, -1.8);
                ctx.lineTo(19, -1.8);
                ctx.quadraticCurveTo(22.5, -2.1, 24, -5.5);
                ctx.stroke();

                ctx.strokeStyle = '#f472b6';
                ctx.lineWidth = 2.0;
                ctx.stroke();

                ctx.strokeStyle = '#14b8a6';
                ctx.lineWidth = 1.3;
                ctx.beginPath();
                ctx.moveTo(-10, -1.8);
                ctx.lineTo(14, -1.8);
                ctx.stroke();

                // Bindings under boots
                ctx.fillStyle = '#ffffff';
                ctx.strokeStyle = PENCIL_LIGHT;
                ctx.lineWidth = 0.85;
                ctx.fillRect(-7.5, -4.4, 4.5, 2.5);
                ctx.strokeRect(-7.5, -4.4, 4.5, 2.5);
                ctx.fillRect(3.0, -4.4, 4.5, 2.5);
                ctx.strokeRect(3.0, -4.4, 4.5, 2.5);

                // Snow spray puffs kicked up behind skis when moving
                if (Math.abs(ch.vx || 0) > 20 && onGround) {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
                    for (let p = 0; p < 3; p++) {
                        ctx.beginPath();
                        ctx.arc(-19 - p * 4.5, -2.5 - ((p % 2) * 2.5), 2.3 - p * 0.4, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
                ctx.restore();
            }
        } else if (spec.id === 'sandy' || spec.id === 'emily') {
            const isSandy = spec.id === 'sandy';
            const legFill = isSandy ? '#6d28d9' : '#0d9488';
            const legHatch = isSandy ? '#4c1d95' : '#0f766e';
            const drawSchoolLeg = (hx, px, py, seed) => {
                const pts = [
                    [hx - 2.9, hipY],
                    [hx + 2.9, hipY],
                    [px + 2.4, py - 1],
                    [px - 2.4, py - 1],
                ];
                sketchPolygon(ctx, pts, seed, legFill, PENCIL, 1.35, 0.36, legHatch);
            };
            drawSchoolLeg(-4.2, lx1, ly1, isSandy ? 571 : 581);
            drawSchoolLeg(4.2, lx2, ly2, isSandy ? 572 : 582);
            if (isSandy) {
                if (isSandyDancing && leapOpen > 0.05) {
                    ctx.save();
                    ctx.translate(lx1, ly1 + 0.4);
                    ctx.rotate(0.45 * leapOpen);
                    drawBoyShoe(ctx, 0, 0, '#c4b5fd', '#7c3aed', 575);
                    ctx.restore();
                    ctx.save();
                    ctx.translate(lx2, ly2 + 0.4);
                    ctx.rotate(-0.35 * leapOpen);
                    drawBoyShoe(ctx, 0, 0, '#c4b5fd', '#7c3aed', 576);
                    ctx.restore();
                } else {
                    drawBoyShoe(ctx, lx1, ly1 + 0.4, '#c4b5fd', '#7c3aed', 575);
                    drawBoyShoe(ctx, lx2, ly2 + 0.4, '#c4b5fd', '#7c3aed', 576);
                }
            } else {
                drawBoyShoe(ctx, lx1, ly1 + 0.4, '#fde047', '#ca8a04', 585);
                drawBoyShoe(ctx, lx2, ly2 + 0.4, '#fde047', '#ca8a04', 586);
            }
        } else if (isHelena) {
            // Fitted athletic yoga pants (sleek dark slate-navy with subtle mint side trim)
            const drawLegPant = (hx, px, py, seed) => {
                const pts = [
                    [hx - 2.6, hipY],
                    [hx + 2.6, hipY],
                    [px + 2.0, py - 1],
                    [px - 2.0, py - 1],
                ];
                sketchPolygon(ctx, pts, seed, '#334155', PENCIL, 1.35, 0.35, '#1e293b');
                ctx.strokeStyle = '#99f6e4';
                ctx.lineWidth = 0.9;
                sketchLine(ctx, hx - 1.4, hipY + 2, px - 1.0, py - 2, seed + 3, 0.2);
            };
            drawLegPant(-4.2, lx1, ly1, 501);
            drawLegPant(4.2, lx2, ly2, 502);
            drawAsicsShoe(ctx, lx1, ly1 + 0.5, 505);
            drawAsicsShoe(ctx, lx2, ly2 + 0.5, 506);
        } else {
            // Antonella: dark brown jeans with rolled warm-brown cuff
            const drawJeanLeg = (hx, px, py, seed) => {
                const pts = [
                    [hx - 3.3, hipY],
                    [hx + 3.3, hipY],
                    [px + 3.0, py - 3.5],
                    [px - 3.0, py - 3.5],
                ];
                sketchPolygon(ctx, pts, seed, '#5c3a21', PENCIL, 1.35, 0.38, '#3f2614');
                const cuff = [
                    [px - 3.1, py - 3.6],
                    [px + 3.1, py - 3.6],
                    [px + 3.0, py - 1.2],
                    [px - 3.0, py - 1.2],
                ];
                sketchPolygon(ctx, cuff, seed + 4, '#785134', PENCIL, 1.05, 0.2);
            };
            drawJeanLeg(-4.2, lx1, ly1, 521);
            drawJeanLeg(4.2, lx2, ly2, 522);
            drawCasualSneaker(ctx, lx1, ly1 + 0.4, 525);
            drawCasualSneaker(ctx, lx2, ly2 + 0.4, 526);
        }

        // Unfolded electric kick scooter beneath Manuel's feet when activated via X
        if (ridingScooter) {
            ctx.save();
            // Sleek charcoal deck with glowing electric-lime side strip
            sketchRoundedRect(ctx, -15, -7.8, 30, 3.4, 1.5, 597, '#1e293b', PENCIL, 1.25);
            ctx.fillStyle = '#a3e635';
            ctx.fillRect(-12, -6.7, 24, 1.3);
            // Angled steering column/stem + LED headlight + handlebar grips
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 2.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(14.5, -6.5);
            ctx.lineTo(11.5, -37);
            ctx.stroke();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(13.2, -33.5, 1.65, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(8.5, -37);
            ctx.lineTo(14.5, -37);
            ctx.stroke();
            // Front & rear rubber tires with electric-lime hubs
            for (const wx of [-14, 15]) {
                sketchEllipse(ctx, wx, -3.5, 3.8, 3.8, 598 + wx, '#0f172a', PENCIL, 1.2, 0.15);
                ctx.fillStyle = '#a3e635';
                ctx.beginPath();
                ctx.arc(wx, -3.5, 1.6, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#ecfccb';
                ctx.lineWidth = 0.85;
                ctx.beginPath();
                ctx.moveTo(wx, -3.5);
                ctx.lineTo(wx + Math.cos(walkPhase * 1.8) * 1.4, -3.5 + Math.sin(walkPhase * 1.8) * 1.4);
                ctx.stroke();
            }
            ctx.restore();
        }
    }

    // Upper body front layers (Back Arm behind torso -> Torso -> Head -> Front Hair -> Front Arm)
    ctx.save();
    if (kd.active && kd.leanAngle !== 0) {
        ctx.translate(0, hipY);
        ctx.rotate(kd.leanAngle);
        ctx.translate(0, -hipY);
    }

    // 3. Back Arm
    const shoulderY = -44 - bodyBob;
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.85;
    if (kd.active) {
        const lerp = (a, b, t) => a + (b - a) * t;
        const backHandX = lerp(-10, -9.2, kd.holdHead);
        const backHandY = lerp(-31 - bodyBob, hy - 3, kd.holdHead);
        const backElbowX = lerp(-9, -15.5, kd.holdHead);
        const backElbowY = lerp(-38 - bodyBob, shoulderY - 6, kd.holdHead);
        sketchLine(ctx, -6.5, shoulderY, backElbowX, backElbowY, 405, 0.25);
        sketchLine(ctx, backElbowX, backElbowY, backHandX, backHandY, 406, 0.25);
        sketchEllipse(ctx, backHandX, backHandY, 2.7, 2.4, 407, handSkin, PENCIL, 1.2, 0.22);
    } else if (isSandyDancing) {
        const backElbowX = -14.5 - 2 * leapOpen;
        const backElbowY = shoulderY - 5 * leapOpen;
        const backHandX = -10 - 11.5 * leapOpen;
        const backHandY = -47 - bodyBob - 11 * leapOpen;
        sketchLine(ctx, -6.5, shoulderY, backElbowX, backElbowY, 405, 0.3);
        sketchLine(ctx, backElbowX, backElbowY, backHandX, backHandY, 406, 0.3);
        sketchEllipse(ctx, backHandX, backHandY, 2.7, 2.4, 407, handSkin, PENCIL, 1.2, 0.22);
    } else if (usingPhone && !cheering) {
        const phoneHandX = 11.0;
        const phoneHandY = -35.5 - bodyBob * 0.4;
        sketchLine(ctx, -6.5, shoulderY, phoneHandX, phoneHandY, 405, 0.3);
        sketchEllipse(ctx, phoneHandX, phoneHandY, 2.7, 2.4, 406, handSkin, PENCIL, 1.2, 0.22);
    } else if (isSkiing) {
        const skiPoleBackHandX = cheering ? -14 : -9;
        const skiPoleBackHandY = cheering ? -57 - bodyBob : -31 - bodyBob;
        sketchLine(ctx, -6.5, shoulderY, skiPoleBackHandX, skiPoleBackHandY, 405, 0.3);
        // Back ski pole extending down-back to the snow
        if (!cheering) {
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 1.45;
            ctx.beginPath();
            ctx.moveTo(skiPoleBackHandX, skiPoleBackHandY);
            ctx.lineTo(-20, -2.5);
            ctx.stroke();
            ctx.fillStyle = '#f472b6';
            ctx.beginPath();
            ctx.arc(-18.5, -5.2, 2.1, 0, Math.PI * 2);
            ctx.fill();
        }
        sketchEllipse(ctx, skiPoleBackHandX, skiPoleBackHandY, 2.7, 2.4, 406, handSkin, PENCIL, 1.2, 0.22);
    } else {
        const backHandX = cheering ? -14 : (ridingScooter ? -8 : -10 - armSwing * 0.55);
        const backHandY = cheering ? -57 - bodyBob : (ridingScooter ? -32 - bodyBob * 0.3 : -31 - bodyBob);
        sketchLine(ctx, -6.5, shoulderY, backHandX, backHandY, 405, 0.35);
        sketchEllipse(ctx, backHandX, backHandY, 2.7, 2.4, 406, handSkin, PENCIL, 1.2, 0.22);
    }

    // 5. Torso & Casual / Athletic / Beach Tops
    if (isBoy) {
        const st = spec.style;
        const isJohn = spec.id === 'john';
        const teeFill = st ? st.topFill : (isJohn ? '#f87171' : '#38bdf8');
        const teeHatch = st ? st.topHatch : (isJohn ? '#ef4444' : '#0284c7');
        const stripeFill = st ? st.stripeFill : (isJohn ? '#ffffff' : '#fde047');
        const shortWaist = st ? st.legFill : (isJohn ? '#2563eb' : '#fb923c');
        const shortWaistHatch = st ? st.legHatch : (isJohn ? '#1d4ed8' : '#ea580c');
        const topPts = st?.snowJacket
            ? [
                [-8.4, -47.2 - bodyBob],
                [8.4, -47.2 - bodyBob],
                [9.2, -24.2 - bodyBob],
                [-9.2, -24.2 - bodyBob],
            ]
            : [
                [-7.4, -47 - bodyBob],
                [7.4, -47 - bodyBob],
                [8.2, -25 - bodyBob],
                [-8.2, -25 - bodyBob],
            ];
        sketchPolygon(ctx, topPts, isJohn ? 640 : 660, teeFill, PENCIL, 1.5, 0.55, teeHatch);
        if (st?.snowJacket) {
            // Quilted puffer snow jacket seams, center zipper & fluffy fur collar
            ctx.strokeStyle = teeHatch;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(-8.5, -39.5 - bodyBob);
            ctx.lineTo(8.5, -39.5 - bodyBob);
            ctx.moveTo(-8.8, -32.0 - bodyBob);
            ctx.lineTo(8.8, -32.0 - bodyBob);
            ctx.stroke();
            ctx.strokeStyle = st.jacketZip || '#1e3a8a';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(0, -45.5 - bodyBob);
            ctx.lineTo(0, -25.0 - bodyBob);
            ctx.stroke();
            sketchRoundedRect(ctx, -6.5, -48.6 - bodyBob, 13.0, 4.4, 2.2, 664, st.jacketFur || '#eff6ff', PENCIL, 1.15);
        } else if (st?.beltColor) {
            // Martial-arts gi crossover lapel & tied black belt
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(-3.4, -46.8 - bodyBob);
            ctx.lineTo(2.4, -29.5 - bodyBob);
            ctx.moveTo(3.4, -46.8 - bodyBob);
            ctx.lineTo(-1.2, -37.0 - bodyBob);
            ctx.stroke();
            sketchPolygon(ctx, [[-8.2, -29.8 - bodyBob], [8.2, -29.8 - bodyBob], [8.3, -26.5 - bodyBob], [-8.3, -26.5 - bodyBob]], 665, st.beltColor, PENCIL, 1.2, 0.2);
            sketchPolygon(ctx, [[-2.0, -26.5 - bodyBob], [0.2, -26.5 - bodyBob], [-1.2, -21.2 - bodyBob], [-3.2, -21.8 - bodyBob]], 667, st.beltColor, PENCIL, 1.0, 0.2);
            sketchPolygon(ctx, [[0.4, -26.5 - bodyBob], [2.4, -26.5 - bodyBob], [3.6, -21.5 - bodyBob], [1.4, -21.0 - bodyBob]], 668, st.beltColor, PENCIL, 1.0, 0.2);
        } else if (st?.planetEmblem) {
            // Planet emblem with diagonal orbital ring for space-loving Jim
            ctx.save();
            ctx.fillStyle = '#fde047';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.arc(0.4, -36 - bodyBob, 3.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = '#67e8f9';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.ellipse(0.4, -36 - bodyBob, 6.2, 1.9, -0.35, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        } else if (stripeFill) {
            const stripePts = [
                [-7.7, -38 - bodyBob],
                [7.7, -38 - bodyBob],
                [7.9, -33.5 - bodyBob],
                [-7.9, -33.5 - bodyBob],
            ];
            sketchPolygon(ctx, stripePts, isJohn ? 643 : 663, stripeFill, PENCIL_LIGHT, 0.9, 0.2);
        }
        const bandPts = [
            [-8.2, -26 - bodyBob],
            [8.2, -26 - bodyBob],
            [8.4, -22 - bodyBob],
            [-8.4, -22 - bodyBob],
        ];
        sketchPolygon(ctx, bandPts, isJohn ? 646 : 666, shortWaist, PENCIL, 1.3, 0.35, shortWaistHatch);
        if (hasScooter && !ridingScooter) {
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 2.1;
            sketchLine(ctx, -6.8, -46.5 - bodyBob, 5.2, -26 - bodyBob, 669, 0.2);
        }
    } else if (spec.style) {
        const { topFill, topHatch, collar, stripeFill, leatherJacket, snowJacket, jacketFur, jacketZip, legFill, legHatch } = spec.style;
        const topPts = snowJacket
            ? [
                [-8.2, -47.2 - bodyBob],
                [8.2, -47.2 - bodyBob],
                [9.0, -24.2 - bodyBob],
                [-9.0, -24.2 - bodyBob],
            ]
            : [
                [-7.0, -47 - bodyBob],
                [7.0, -47 - bodyBob],
                [8.1, -24.5 - bodyBob],
                [-8.1, -24.5 - bodyBob],
            ];
        sketchPolygon(ctx, topPts, 690, topFill, PENCIL, 1.5, 0.52, topHatch);
        if (snowJacket) {
            ctx.strokeStyle = topHatch;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(-8.3, -39.5 - bodyBob);
            ctx.lineTo(8.3, -39.5 - bodyBob);
            ctx.moveTo(-8.6, -32.0 - bodyBob);
            ctx.lineTo(8.6, -32.0 - bodyBob);
            ctx.stroke();
            ctx.strokeStyle = jacketZip || '#be185d';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(0, -45.5 - bodyBob);
            ctx.lineTo(0, -25.0 - bodyBob);
            ctx.stroke();
            sketchRoundedRect(ctx, -6.3, -48.6 - bodyBob, 12.6, 4.4, 2.2, 691, jacketFur || '#fdf2f8', PENCIL, 1.15);
        } else if (leatherJacket) {
            const leftPanel = [
                [-7.6, -47 - bodyBob],
                [-2.1, -47 - bodyBob],
                [-2.5, -24.8 - bodyBob],
                [-8.8, -24.8 - bodyBob],
            ];
            const rightPanel = [
                [2.2, -47 - bodyBob],
                [7.6, -47 - bodyBob],
                [8.8, -24.8 - bodyBob],
                [2.6, -24.8 - bodyBob],
            ];
            sketchPolygon(ctx, leftPanel, 695, '#1f2937', PENCIL, 1.4, 0.42, '#09090b');
            sketchPolygon(ctx, rightPanel, 696, '#1f2937', PENCIL, 1.4, 0.42, '#09090b');
            // Notched leather jacket lapels + fine silver zipper edges
            sketchPolygon(ctx, [[-4.8, -46.8 - bodyBob], [-2.1, -46.8 - bodyBob], [-2.3, -40.5 - bodyBob], [-5.4, -42.5 - bodyBob]], 697, '#374151', PENCIL, 1.0, 0.2);
            sketchPolygon(ctx, [[2.2, -46.8 - bodyBob], [4.9, -46.8 - bodyBob], [5.4, -42.5 - bodyBob], [2.4, -40.5 - bodyBob]], 698, '#374151', PENCIL, 1.0, 0.2);
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(-2.4, -40.5 - bodyBob);
            ctx.lineTo(-2.5, -25.2 - bodyBob);
            ctx.moveTo(2.5, -40.5 - bodyBob);
            ctx.lineTo(2.6, -25.2 - bodyBob);
            ctx.stroke();
        } else if (collar) {
            sketchPolygon(ctx, [[-3.3, -47 - bodyBob], [3.5, -47 - bodyBob], [1.7, -41.5 - bodyBob], [-1.7, -41.5 - bodyBob]], 692, collar, PENCIL_LIGHT, 1.0, 0.2);
        } else if (stripeFill) {
            sketchPolygon(ctx, [[-7.4, -38.5 - bodyBob], [7.4, -38.5 - bodyBob], [7.6, -34.2 - bodyBob], [-7.6, -34.2 - bodyBob]], 693, stripeFill, PENCIL_LIGHT, 0.9, 0.2);
        }
        sketchPolygon(ctx, [[-8.0, -25.8 - bodyBob], [8.0, -25.8 - bodyBob], [8.0, -22 - bodyBob], [-8.0, -22 - bodyBob]], 694, legFill, PENCIL, 1.25, 0.3, legHatch);
    } else if (spec.id === 'sandy') {
        // Sandy: pastel-lavender sweater with crisp white collar & plum leggings waistband (no backpack strap)
        const topPts = [
            [-7.0, -47 - bodyBob],
            [7.0, -47 - bodyBob],
            [8.1, -24.5 - bodyBob],
            [-8.1, -24.5 - bodyBob],
        ];
        sketchPolygon(ctx, topPts, 670, '#ddd6fe', PENCIL, 1.5, 0.52, '#a78bfa');
        sketchPolygon(ctx, [[-3.4, -47 - bodyBob], [3.6, -47 - bodyBob], [1.8, -41.5 - bodyBob], [-1.8, -41.5 - bodyBob]], 672, '#ffffff', PENCIL_LIGHT, 1.0, 0.2);
        sketchPolygon(ctx, [[-8.0, -25.8 - bodyBob], [8.0, -25.8 - bodyBob], [8.0, -22 - bodyBob], [-8.0, -22 - bodyBob]], 674, '#6d28d9', PENCIL, 1.25, 0.3, '#4c1d95');
    } else if (spec.id === 'emily') {
        // Emily: sunny-yellow cardigan with white tee peek & teal waistband (no backpack strap)
        const topPts = [
            [-7.2, -46.5 - bodyBob],
            [7.2, -46.5 - bodyBob],
            [8.4, -24.5 - bodyBob],
            [-8.4, -24.5 - bodyBob],
        ];
        sketchPolygon(ctx, topPts, 680, '#fde047', PENCIL, 1.5, 0.52, '#eab308');
        sketchPolygon(ctx, [[-2.6, -46.5 - bodyBob], [3.0, -46.5 - bodyBob], [1.5, -37.5 - bodyBob], [-1.3, -37.5 - bodyBob]], 682, '#ffffff', PENCIL_LIGHT, 1.0, 0.2);
        sketchPolygon(ctx, [[-8.2, -25.6 - bodyBob], [8.2, -25.6 - bodyBob], [8.2, -22 - bodyBob], [-8.2, -22 - bodyBob]], 684, '#0d9488', PENCIL, 1.25, 0.3, '#0f766e');
    } else if (isHelena) {
        // Warm beige tee & dark athletic yoga waistband (no schoolbag strap)
        const topPts = [
            [-6.6, -47 - bodyBob],
            [6.6, -47 - bodyBob],
            [7.4, -24.5 - bodyBob],
            [-7.4, -24.5 - bodyBob],
        ];
        sketchPolygon(ctx, topPts, 600, '#e7d5be', PENCIL, 1.5, 0.52, '#c9ae8c');
        // Dark athletic yoga waistband
        const bandPts = [
            [-7.6, -26 - bodyBob],
            [7.6, -26 - bodyBob],
            [7.8, -22 - bodyBob],
            [-7.8, -22 - bodyBob],
        ];
        sketchPolygon(ctx, bandPts, 603, '#334155', PENCIL, 1.25, 0.3, '#1e293b');
    } else {
        // Antonella: warm beige blouse with open leopard-style jacket & dark brown jeans waist
        const blousePts = [
            [-6.8, -46.5 - bodyBob],
            [6.8, -46.5 - bodyBob],
            [8.2, -24.5 - bodyBob],
            [-8.2, -24.5 - bodyBob],
        ];
        sketchPolygon(ctx, blousePts, 620, '#e8d5bc', PENCIL, 1.45, 0.45, '#d1b796');
        // Open leopard-print jacket panels framing the center beige blouse
        const leftJacket = [
            [-7.4, -46.8 - bodyBob],
            [-2.2, -46.8 - bodyBob],
            [-2.5, -24.8 - bodyBob],
            [-8.8, -24.8 - bodyBob],
        ];
        const rightJacket = [
            [2.4, -46.8 - bodyBob],
            [7.4, -46.8 - bodyBob],
            [8.8, -24.8 - bodyBob],
            [2.7, -24.8 - bodyBob],
        ];
        sketchPolygon(ctx, leftJacket, 621, '#d4a359', PENCIL, 1.35, 0.38, '#b5823b');
        sketchPolygon(ctx, rightJacket, 622, '#d4a359', PENCIL, 1.35, 0.38, '#b5823b');
        // Leopard rosettes on both jacket panels
        const spots = [
            [-5.6, -42], [-4.1, -36.5], [-6.2, -31.5], [-4.5, -27],
            [5.2, -42.5], [4.5, -36], [6.1, -30.5], [4.7, -27],
        ];
        for (const [sx, syOff] of spots) {
            const sy = syOff - bodyBob;
            ctx.fillStyle = '#92400e';
            ctx.beginPath();
            ctx.ellipse(sx, sy, 1.45, 1.15, 0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#451a03';
            ctx.lineWidth = 0.95;
            ctx.stroke();
        }
        // Dark brown jeans waist
        const waistPts = [
            [-8.4, -25.5 - bodyBob],
            [8.4, -25.5 - bodyBob],
            [8.2, -22 - bodyBob],
            [-8.2, -22 - bodyBob],
        ];
        sketchPolygon(ctx, waistPts, 625, '#5c3a21', PENCIL, 1.25, 0.32, '#3f2614');
    }

    // 6. Head & Face
    drawGirlHeadAndFace(
        ctx,
        hy,
        usingPhone ? { x: ch.x + ch.facing * 16, y: ch.y - 34 } : lookTarget,
        ch,
        spec,
        bodyBob,
        happyTimer,
        hurtTimer,
        isHelena ? 700
            : (spec.id === 'john' ? 770
                : (spec.id === 'michael' ? 790
                    : (spec.id === 'sandy' ? 782
                        : (spec.id === 'emily' ? 794 : 750)))),
        kd.active && (kd.holdHead > 0.25 || kd.starsAlpha > 0.3)
    );

    // 7. Front Hair / Bangs
    if (spec.style) {
        const { hairFill, hairHatch, hairStyle, hairClip, headband } = spec.style;
        const traceStyledFront = () => {
            ctx.beginPath();
            if (hairStyle === 'boySpiky') {
                ctx.moveTo(-11.4, hy - 3.0);
                ctx.quadraticCurveTo(-12.5, hy - 12.5, -6.5, hy - 15.2);
                ctx.lineTo(-4.0, hy - 17.8);
                ctx.lineTo(0.2, hy - 14.8);
                ctx.lineTo(4.2, hy - 17.4);
                ctx.lineTo(6.8, hy - 13.6);
                ctx.quadraticCurveTo(12.2, hy - 12.2, 11.6, hy - 4.2);
                ctx.quadraticCurveTo(6.8, hy - 7.2, 2.2, hy - 5.4);
                ctx.quadraticCurveTo(-3.8, hy - 7.6, -11.4, hy - 3.0);
                ctx.closePath();
            } else if (hairStyle === 'boySwept') {
                ctx.moveTo(-11.4, hy - 3.5);
                ctx.bezierCurveTo(-12.2, hy - 14.5, -2.5, hy - 16.5, 4.5, hy - 14.2);
                ctx.quadraticCurveTo(10.8, hy - 15.2, 12.2, hy - 6.2);
                ctx.quadraticCurveTo(11.6, hy - 3.0, 9.2, hy - 4.8);
                ctx.quadraticCurveTo(4.6, hy - 7.8, -0.5, hy - 6.2);
                ctx.quadraticCurveTo(-5.8, hy - 8.4, -11.4, hy - 3.5);
                ctx.closePath();
            } else if (hairStyle === 'boyCurly') {
                ctx.moveTo(-11.8, hy - 3.0);
                ctx.quadraticCurveTo(-13.8, hy - 10.5, -7.8, hy - 13.5);
                ctx.quadraticCurveTo(-4.0, hy - 17.2, 0.4, hy - 14.2);
                ctx.quadraticCurveTo(4.8, hy - 17.0, 9.2, hy - 13.2);
                ctx.quadraticCurveTo(13.6, hy - 10.0, 11.8, hy - 3.2);
                ctx.quadraticCurveTo(8.0, hy - 6.0, 4.4, hy - 4.4);
                ctx.quadraticCurveTo(0.8, hy - 6.8, -2.5, hy - 4.6);
                ctx.quadraticCurveTo(-6.8, hy - 6.8, -11.8, hy - 3.0);
                ctx.closePath();
            } else if (hairStyle === 'curly') {
                ctx.moveTo(-11.5, hy - 2.5);
                ctx.quadraticCurveTo(-13.2, hy - 10, -7, hy - 12.8);
                ctx.quadraticCurveTo(-3, hy - 15.5, 1.5, hy - 13.2);
                ctx.quadraticCurveTo(6.5, hy - 15.2, 10.5, hy - 11.2);
                ctx.quadraticCurveTo(13.2, hy - 7.5, 11.5, hy - 2.5);
                ctx.quadraticCurveTo(8.2, hy - 5.2, 5.2, hy - 4.2);
                ctx.quadraticCurveTo(1.5, hy - 6.5, -1.8, hy - 4.5);
                ctx.quadraticCurveTo(-6.2, hy - 6.5, -11.5, hy - 2.5);
                ctx.closePath();
            } else {
                // Girl bangs (Penny, Sera, Christina)
                ctx.moveTo(-10.8, hy - 2.5);
                ctx.quadraticCurveTo(-10.2, hy - 13.5, 1.2, hy - 13);
                ctx.quadraticCurveTo(11.4, hy - 12, 11.6, hy - 3);
                ctx.quadraticCurveTo(5.8, hy - 6.2, 2.0, hy - 6.8);
                ctx.quadraticCurveTo(-3.8, hy - 4.8, -10.8, hy - 2.5);
                ctx.closePath();
            }
        };
        ctx.save();
        ctx.save();
        traceStyledFront();
        ctx.fillStyle = hairFill;
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -13, hy - 18, 13, hy - 2, hairHatch, 890, 3.3, 0.44);
        ctx.restore();
        traceStyledFront();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.42;
        ctx.lineJoin = 'round';
        ctx.stroke();
        if (headband) {
            ctx.strokeStyle = headband;
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            ctx.arc(0.5, hy - 3, 11.4, Math.PI * 1.16, Math.PI * 1.84);
            ctx.stroke();
        }
        if (hairClip) {
            ctx.fillStyle = hairClip;
            ctx.strokeStyle = PENCIL_LIGHT;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.ellipse(-6.2, hy - 7.8, 2.8, 1.7, -0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
        if (isSkiing) {
            // Reflective cyan ski goggles worn across Sera's brow/eyes
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-11.4, hy - 3.6, 22.8, 2.2);
            sketchRoundedRect(ctx, -7.8, hy - 4.4, 17.6, 7.0, 2.8, 895, '#38bdf8', '#0f172a', 1.25);
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(-4.8, hy - 2.6);
            ctx.lineTo(1.2, hy + 0.8);
            ctx.moveTo(2.4, hy - 2.8);
            ctx.lineTo(6.2, hy - 0.6);
            ctx.stroke();
        }
        ctx.restore();
    } else if (spec.id === 'john') {
        // John: tousled light-brown boy hair with swept front tuft
        const traceJohnHair = () => {
            ctx.beginPath();
            ctx.moveTo(-11.4, hy - 3.5);
            ctx.bezierCurveTo(-12.2, hy - 14.5, -2.5, hy - 16.5, 4.5, hy - 14.2);
            ctx.quadraticCurveTo(10.8, hy - 15.2, 12.2, hy - 6.2);
            ctx.quadraticCurveTo(11.6, hy - 3.0, 9.2, hy - 4.8);
            ctx.quadraticCurveTo(4.6, hy - 7.8, -0.5, hy - 6.2);
            ctx.quadraticCurveTo(-5.8, hy - 8.4, -11.4, hy - 3.5);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceJohnHair();
        ctx.fillStyle = '#a17449';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -13, hy - 17, 13, hy - 2, '#7c532c', 860, 3.3, 0.45);
        ctx.restore();
        traceJohnHair();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.45;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    } else if (spec.id === 'michael') {
        // Michael: playful spiky/tousled blonde boy hair
        const traceMichaelHair = () => {
            ctx.beginPath();
            ctx.moveTo(-11.4, hy - 3.0);
            ctx.quadraticCurveTo(-12.5, hy - 12.5, -6.5, hy - 15.2);
            ctx.lineTo(-4.0, hy - 17.8);
            ctx.lineTo(0.2, hy - 14.8);
            ctx.lineTo(4.2, hy - 17.4);
            ctx.lineTo(6.8, hy - 13.6);
            ctx.quadraticCurveTo(12.2, hy - 12.2, 11.6, hy - 4.2);
            ctx.quadraticCurveTo(6.8, hy - 7.2, 2.2, hy - 5.4);
            ctx.quadraticCurveTo(-3.8, hy - 7.6, -11.4, hy - 3.0);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceMichaelHair();
        ctx.fillStyle = '#facc15';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -13, hy - 18, 13, hy - 2, '#ca8a04', 880, 3.3, 0.42);
        ctx.restore();
        traceMichaelHair();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.45;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    } else if (spec.id === 'sandy') {
        const traceSandyBangs = () => {
            ctx.beginPath();
            ctx.moveTo(-11, hy - 3);
            ctx.quadraticCurveTo(-10, hy - 14, 1.2, hy - 13);
            ctx.quadraticCurveTo(11.5, hy - 12, 11.8, hy - 2.5);
            ctx.quadraticCurveTo(6.2, hy - 6.4, 0.8, hy - 4.8);
            ctx.quadraticCurveTo(-4.8, hy - 6.8, -11, hy - 3);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceSandyBangs();
        ctx.fillStyle = '#a67c52';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -12, hy - 14, 13, hy - 2, '#825a34', 850, 3.4, 0.44);
        ctx.restore();
        traceSandyBangs();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // Lavender headband
        ctx.strokeStyle = '#c4b5fd';
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.arc(0.5, hy - 3, 11.4, Math.PI * 1.16, Math.PI * 1.84);
        ctx.stroke();
        ctx.restore();
    } else if (spec.id === 'emily') {
        const traceEmilyBangs = () => {
            ctx.beginPath();
            ctx.moveTo(-10.8, hy - 2.5);
            ctx.quadraticCurveTo(-10.2, hy - 13.5, 1.2, hy - 13);
            ctx.quadraticCurveTo(11.4, hy - 12, 11.6, hy - 3);
            ctx.quadraticCurveTo(5.8, hy - 6.2, 2.2, hy - 7.8);
            ctx.quadraticCurveTo(-3.5, hy - 4.8, -10.8, hy - 2.5);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceEmilyBangs();
        ctx.fillStyle = '#78350f';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -12, hy - 14, 13, hy - 2, '#451a03', 858, 3.4, 0.44);
        ctx.restore();
        traceEmilyBangs();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // Tiny golden star hairclip
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = PENCIL_LIGHT;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.ellipse(-6.2, hy - 7.8, 2.7, 1.6, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    } else if (isHelena) {
        const traceHelenaBangs = () => {
            ctx.beginPath();
            ctx.moveTo(-11, hy - 3);
            ctx.quadraticCurveTo(-10, hy - 14, 1.2, hy - 13);
            ctx.quadraticCurveTo(11.5, hy - 12, 11.8, hy - 2.5);
            ctx.quadraticCurveTo(6.5, hy - 6, 1.5, hy - 7.8);
            ctx.quadraticCurveTo(-4.5, hy - 5, -11, hy - 3);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceHelenaBangs();
        ctx.fillStyle = '#292524';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -12, hy - 14, 13, hy - 2, '#0c0a09', 805, 3.4, 0.46);
        ctx.restore();
        traceHelenaBangs();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
    } else {
        const traceAntonellaBangs = () => {
            ctx.beginPath();
            ctx.moveTo(-10.8, hy - 2.5);
            ctx.quadraticCurveTo(-10.2, hy - 13.5, 1.2, hy - 13);
            ctx.quadraticCurveTo(11.4, hy - 12, 11.6, hy - 3);
            ctx.quadraticCurveTo(5.8, hy - 6.6, 2.5, hy - 8.2);
            ctx.quadraticCurveTo(-3.5, hy - 4.8, -10.8, hy - 2.5);
            ctx.closePath();
        };
        ctx.save();
        ctx.save();
        traceAntonellaBangs();
        ctx.fillStyle = '#5c3a28';
        ctx.fill();
        ctx.clip();
        pencilHatchClip(ctx, -12, hy - 14, 13, hy - 2, '#3b2216', 840, 3.4, 0.42);
        ctx.restore();
        traceAntonellaBangs();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // Cute small coral hairclip
        ctx.fillStyle = '#fda4af';
        ctx.strokeStyle = PENCIL_LIGHT;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.ellipse(-6.5, hy - 8, 2.8, 1.5, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    // 8. Front Arm (holds sore head while kneeling, braces on raised knee to push up, reaches/cheers normally)
    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.85;
    if (kd.active) {
        const lerp = (a, b, t) => a + (b - a) * t;
        const idleHandX = 10;
        const idleHandY = -31 - bodyBob;
        const idleElbowX = 9;
        const idleElbowY = -38 - bodyBob;

        let frontElbowX = lerp(idleElbowX, 16.0, kd.holdHead);
        let frontElbowY = lerp(idleElbowY, shoulderY - 6, kd.holdHead);
        let frontHandX = lerp(idleHandX, 8.8, kd.holdHead);
        let frontHandY = lerp(idleHandY, hy - 4, kd.holdHead);

        if (kd.pushKnee > 0) {
            frontElbowX = lerp(frontElbowX, 12.8, kd.pushKnee);
            frontElbowY = lerp(frontElbowY, -24, kd.pushKnee);
            frontHandX = lerp(frontHandX, 11.2, kd.pushKnee);
            frontHandY = lerp(frontHandY, -15.2, kd.pushKnee);
        }

        sketchLine(ctx, 5.8, shoulderY, frontElbowX, frontElbowY, 870, 0.25);
        sketchLine(ctx, frontElbowX, frontElbowY, frontHandX, frontHandY, 872, 0.25);
        sketchEllipse(ctx, frontHandX, frontHandY, 2.7, 2.4, 871, handSkin, PENCIL, 1.2, 0.22);
    } else if (isSandyDancing) {
        const frontElbowX = 14.5 + 2 * leapOpen;
        const frontElbowY = shoulderY - 5 * leapOpen;
        const frontHandX = 10 + 12.5 * leapOpen;
        const frontHandY = -47 - bodyBob - 12 * leapOpen;
        sketchLine(ctx, 5.8, shoulderY, frontElbowX, frontElbowY, 870, 0.3);
        sketchLine(ctx, frontElbowX, frontElbowY, frontHandX, frontHandY, 872, 0.3);
        sketchEllipse(ctx, frontHandX, frontHandY, 2.7, 2.4, 871, handSkin, PENCIL, 1.2, 0.22);
    } else if (usingPhone && reachTimer <= 0 && !cheering) {
        // Smartphone held out with glowing calculator screen
        ctx.save();
        ctx.translate(13.5, -37.5 - bodyBob * 0.4);
        ctx.rotate(-0.22);
        sketchRoundedRect(ctx, -3.2, -5.5, 6.4, 11.0, 1.4, 875, '#1e293b', PENCIL, 1.25);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(-2.4, -4.4, 4.8, 8.6);
        // Calculator readout bar & miniature keypad grid
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-2.0, -3.9, 4.0, 2.0);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r === 2 && c === 2) ? '#f59e0b' : '#38bdf8';
                ctx.fillRect(-1.8 + c * 1.3, -1.2 + r * 1.55, 0.95, 1.0);
            }
        }
        ctx.restore();

        const frontHandX = 12.2 + Math.sin(hairPhase * 5.5) * 1.1;
        const frontHandY = -36.5 - bodyBob * 0.4;
        sketchLine(ctx, 5.8, shoulderY, frontHandX, frontHandY, 870, 0.3);
        sketchEllipse(ctx, frontHandX, frontHandY, 2.7, 2.4, 871, handSkin, PENCIL, 1.2, 0.22);
    } else {
        let frontHandX = ridingScooter ? 11.5 : 10 + armSwing * 0.6;
        let frontHandY = ridingScooter ? -36.5 - bodyBob * 0.3 : -31 - bodyBob;
        if (reachTimer > 0) {
            frontHandX = 18;
            frontHandY = -38 - bodyBob;
        } else if (cheering) {
            frontHandX = 14.5;
            frontHandY = -57 - bodyBob;
        }
        sketchLine(ctx, 5.8, shoulderY, frontHandX, frontHandY, 870, 0.35);
        if (isSkiing && reachTimer <= 0 && !cheering) {
            // Front ski pole gripped in Sera's hand
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(frontHandX, frontHandY);
            ctx.lineTo(-3, -2.5);
            ctx.stroke();
            ctx.fillStyle = '#f472b6';
            ctx.beginPath();
            ctx.arc(-1.8, -5.2, 2.1, 0, Math.PI * 2);
            ctx.fill();
        }
        sketchEllipse(ctx, frontHandX, frontHandY, 2.7, 2.4, 871, handSkin, PENCIL, 1.2, 0.22);
    }

    ctx.restore(); // End rotated upper front layer
    ctx.restore(); // End drawGirlCharacter
}

export function drawWhiteRabbit(ctx, rabbit, opts = {}) {
    if (!rabbit) return;
    const groundY = typeof opts.groundY === 'number' ? opts.groundY : rabbit.y;
    const lookTarget = opts.lookTarget || null;
    const scaleMult = typeof opts.scale === 'number' ? opts.scale : 1;
    const kd = getKnockdownState(rabbit.knockdownTimer || 0);

    ctx.save();
    ctx.translate(rabbit.x, rabbit.y);

    const airHeight = Math.max(0, groundY - rabbit.y);
    const shadowScale = Math.max(0.45, 1 - airHeight / 140) * scaleMult;
    const facing = rabbit.facing < 0 ? -1 : 1;
    if (!opts.hideGroundShadow) {
        ctx.save();
        ctx.fillStyle = 'rgba(68, 64, 60, 0.14)';
        ctx.beginPath();
        ctx.ellipse(
            -2 * facing * kd.crouchDepth,
            airHeight + 2,
            (16 + 3 * kd.crouchDepth) * shadowScale,
            3.6 * shadowScale,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
    }

    const squash = rabbit.squash || 0;
    const sx = (1 - squash * 0.45) * facing * scaleMult;
    const sy = (1 + squash) * scaleMult;
    ctx.scale(sx, sy);

    const onGround = rabbit.onGround !== false;
    const hopPhase = rabbit.hopPhase || 0;
    const earPhase = rabbit.earPhase || 0;
    const happyTimer = rabbit.happyTimer || 0;
    const hurtTimer = rabbit.hurtTimer || 0;
    const reachTimer = rabbit.reachTimer || 0;
    const isKnockedDown = kd.active && (kd.holdHead > 0.25 || kd.starsAlpha > 0.3);

    const crouchDrop = 3.5 * kd.crouchDepth;
    const hopLift = onGround && !kd.active ? Math.abs(Math.sin(hopPhase)) * 5.2 : 0;
    const stride = onGround && !kd.active ? Math.sin(hopPhase) * 4.2 : (kd.active ? 0 : 3.2);
    const earBob = (kd.active ? -0.25 * kd.holdHead : Math.sin(hopPhase * 1.4 + earPhase) * 0.08) + (happyTimer > 0 ? 0.1 : 0);

    if (kd.active && kd.leanAngle !== 0) {
        ctx.translate(0, -6 + crouchDrop);
        ctx.rotate(kd.leanAngle * 0.55);
        ctx.translate(0, 6 - crouchDrop);
    }

    // 1. Fluffy white cotton tail
    sketchEllipse(ctx, -12.5, -8.5 - hopLift * 0.7 + crouchDrop, 4.2, 4.0, 902, '#ffffff', PENCIL, 1.35, 0.35, '#e7e5e4');

    // 2. Back ear (far side)
    const hy = -19.0 - hopLift * 0.85 + crouchDrop;
    const hx = 6.2;
    ctx.save();
    ctx.translate(hx - 1.2, hy - 5.2);
    ctx.rotate(-0.18 + earBob * 0.75);
    sketchEllipse(ctx, 0, -8.6, 3.2, 8.8, 906, '#ffffff', PENCIL, 1.35, 0.25, '#e7e5e4');
    ctx.fillStyle = '#fecdd3';
    ctx.beginPath();
    ctx.ellipse(0.3, -8.2, 1.6, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Far-side hind paw
    sketchEllipse(ctx, -5.2 - stride * 0.35, -2.4 - hopLift * 0.4, 4.6, 2.3, 910, '#f5f5f4', PENCIL, 1.2, 0.2);

    // 4. Plump white rabbit body
    sketchEllipse(ctx, -2.0, -10.0 - hopLift * 0.75 + crouchDrop, 10.6, 8.0, 914, '#ffffff', PENCIL, 1.55, 0.42, '#e7e5e4');

    // 5. Round white rabbit head
    sketchEllipse(ctx, hx, hy, 8.6, 7.6, 918, '#ffffff', PENCIL, 1.55, 0.4, '#e7e5e4');

    // 6. Near ear (front side, lively bounce)
    ctx.save();
    ctx.translate(hx - 3.6, hy - 4.8);
    ctx.rotate(-0.34 + earBob);
    sketchEllipse(ctx, 0, -9.2, 3.5, 9.6, 922, '#ffffff', PENCIL, 1.45, 0.25, '#e7e5e4');
    ctx.fillStyle = '#fecdd3';
    ctx.beginPath();
    ctx.ellipse(0.4, -8.8, 1.85, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 7. Rosy cheek & eye tracking nearest crate/plane
    ctx.save();
    ctx.globalAlpha = 0.48;
    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.ellipse(hx + 0.6, hy + 2.2, 2.4, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    let pupilDx = 0.6;
    let pupilDy = -0.2;
    if (lookTarget) {
        const relX = (lookTarget.x - rabbit.x) * facing;
        const relY = lookTarget.y - (rabbit.y + hy);
        const len = Math.max(1, Math.hypot(relX, relY));
        pupilDx = (relX / len) * 1.1;
        pupilDy = (relY / len) * 1.1;
    }

    const eyeX = hx + 3.0;
    const eyeY = hy - 1.2;
    if (isKnockedDown) {
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 1.35;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(eyeX - 1.6, eyeY - 1.5);
        ctx.lineTo(eyeX + 1.2, eyeY);
        ctx.lineTo(eyeX - 1.6, eyeY + 1.5);
        ctx.stroke();
    } else {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, 2.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PENCIL;
        ctx.lineWidth = 0.95;
        ctx.stroke();

        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.arc(eyeX + pupilDx, eyeY + pupilDy, 1.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(eyeX + pupilDx - 0.4, eyeY - 0.45 + pupilDy, 0.45, 0, Math.PI * 2);
        ctx.fill();
    }

    // 8. Cute pink rabbit nose & whiskers
    sketchEllipse(ctx, hx + 8.0, hy + 0.5, 1.6, 1.25, 926, '#fb7185', PENCIL, 0.95, 0.15);

    ctx.strokeStyle = PENCIL_LIGHT;
    ctx.lineWidth = 0.9;
    sketchLine(ctx, hx + 5.2, hy + 1.2, hx + 11.4, hy + 0.2, 928, 0.2);
    sketchLine(ctx, hx + 5.0, hy + 2.4, hx + 11.2, hy + 2.8, 929, 0.2);

    ctx.strokeStyle = PENCIL;
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';
    if (isKnockedDown) {
        ctx.fillStyle = '#fda4af';
        ctx.beginPath();
        ctx.ellipse(hx + 4.8, hy + 3.4, 1.4, 1.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    } else if (hurtTimer > 0) {
        ctx.beginPath();
        ctx.arc(hx + 4.4, hy + 4.4, 2.0, 1.1 * Math.PI, 1.9 * Math.PI);
        ctx.stroke();
    } else if (happyTimer > 0) {
        ctx.fillStyle = '#fda4af';
        ctx.beginPath();
        ctx.arc(hx + 4.6, hy + 2.7, 2.3, 0.08 * Math.PI, 0.92 * Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else {
        ctx.beginPath();
        ctx.arc(hx + 4.6, hy + 2.5, 1.8, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
    }

    // 9. Near hind foot & front paw (raises to hold head while crouched/hurt, or reaches toward box)
    sketchEllipse(ctx, -3.5 + stride * 0.45, -2.0 - hopLift * 0.45, 5.2, 2.5, 932, '#ffffff', PENCIL, 1.35, 0.25, '#e7e5e4');
    let frontPawX = reachTimer > 0 ? 11.5 : 4.2 + stride * 0.35;
    let frontPawY = reachTimer > 0 ? -9.5 - hopLift * 0.4 : -2.2 - hopLift * 0.4;
    if (kd.active && kd.holdHead > 0.15) {
        frontPawX = 4.2 + (hx + 2.8 - 4.2) * kd.holdHead;
        frontPawY = -2.2 + (hy - 3.2 + 2.2) * kd.holdHead;
    }
    sketchEllipse(ctx, frontPawX, frontPawY, 3.2, 2.2, 936, '#ffffff', PENCIL, 1.3, 0.2);

    ctx.restore();
}

export function drawDizzyStars(ctx, x, headTopY, elapsed, alpha) {
    if (!alpha || alpha <= 0.01) return;

    const fade = Math.max(0, Math.min(1, alpha));
    const orbitCx = x;
    const orbitCy = headTopY - 8;
    const rx = 21;
    const ry = 6;

    ctx.save();
    ctx.globalAlpha = fade;

    // Subtle cartoon swirl ring above head
    ctx.save();
    ctx.globalAlpha *= 0.45;
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.ellipse(orbitCx, orbitCy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const stars = [];
    for (let i = 0; i < 4; i++) {
        const angle = elapsed * 4.4 + (i * Math.PI * 2) / 4;
        const depth = Math.sin(angle);
        stars.push({
            sx: orbitCx + Math.cos(angle) * rx,
            sy: orbitCy + depth * ry,
            depth,
            scale: 0.8 + 0.32 * depth,
            spin: elapsed * 3.5 + i * 1.4,
        });
    }
    stars.sort((a, b) => a.depth - b.depth);

    for (const s of stars) {
        ctx.save();
        ctx.translate(s.sx, s.sy);
        ctx.rotate(s.spin * 0.35);
        ctx.scale(s.scale, s.scale);

        ctx.beginPath();
        const outerR = 5.6;
        const innerR = 2.4;
        for (let p = 0; p < 10; p++) {
            const r = p % 2 === 0 ? outerR : innerR;
            const a = (p * Math.PI) / 5 - Math.PI / 2;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (p === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();

        ctx.fillStyle = s.depth >= 0 ? '#fde047' : '#fbbf24';
        ctx.fill();
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.1;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
}

export function renderCharacterPortrait(canvas, characterId) {
    if (!(canvas instanceof HTMLCanvasElement)) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 110;
    const h = canvas.clientHeight || 116;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Pastel oval under each character matching their scene (park, beach, schoolyard, townSquare, or skiResort)
    const charScene = CHARACTERS[characterId]?.scene || 'park';
    const spotStyle = charScene === 'beach'
        ? { fill: '#fef3c7', stroke: '#d97706' }
        : (charScene === 'schoolyard'
            ? { fill: '#e2e8f0', stroke: '#64748b' }
            : (charScene === 'skiResort'
                ? { fill: '#e0f2fe', stroke: '#0284c7' }
                : { fill: '#ecfccb', stroke: '#65a30d' }));
    ctx.save();
    ctx.fillStyle = spotStyle.fill;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h - 12, 30, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = spotStyle.stroke;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.restore();

    drawGirlCharacter(
        ctx,
        characterId,
        {
            x: w * 0.5,
            y: h - 13,
            facing: 1,
            onGround: true,
            walkPhase: 0.4,
            hairPhase: 0.5,
            happyTimer: 1,
            hurtTimer: 0,
            reachTimer: 0,
            squash: 0,
        },
        { groundY: h - 13, hideGroundShadow: true, scale: 1.08 }
    );
}
