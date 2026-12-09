import {
    CHARACTERS,
    KNOCKDOWN_DURATION,
    drawDizzyStars,
    drawGirlCharacter,
    drawWhiteRabbit,
    getGirlHeadAnchor,
    getKnockdownState,
    getRabbitHeadAnchor,
    renderCharacterPortrait,
} from './characters.js';
import { LEVELS, generateQuestion } from './levels.js';
import {
    drawAirplane,
    drawAlien,
    drawApple,
    drawBoxPiece,
    drawCelestialBodies,
    drawCloud,
    drawElf,
    drawGhostCarrier,
    drawGoat,
    drawGrassStrip,
    drawHelicopter,
    drawParkEdgeTrees,
    drawPondWater,
    drawSantaSleigh,
    drawSkyAndStars,
    drawSpirit,
    drawUfoCarrier,
    drawWoodenBox,
    drawYeti,
    getTreeBounds,
    groundHeightAt,
} from './scenery.js';
import { INK, PENCIL, mulberry32 } from './sketch.js';

const PLAYER_HALF_W = 14;
const RABBIT_HALF_W = 13;
const BOX_HALF_W = 26;
const BOX_H = 46;
const BOX_MIN_SPACING = 76;
const EXTRA_CREDIT_CHANCE = 0.05;
const MAX_FLOATING_BOXES = 5;
const MAX_FLOATING_APPLES = 16;
const MAX_FLOATING_PIECES = 14;
const DAY_NIGHT_HALF_CYCLE = 30;
const DAY_NIGHT_TRANSITION = 4.0;
const SANTA_REWARD_KINDS = ['candyCane', 'lollipop', 'wrappedCandy', 'teddyBear', 'toyCar'];
const TOWN_SQUARE_REWARD_KINDS = ['candyCane', 'lollipop', 'wrappedCandy'];
const SKI_RESORT_REWARD_KINDS = ['snowflake', 'mitten', 'beanie'];
const SCHOOLYARD_REWARD_KINDS = ['basketball', 'pencil', 'notebook'];
const UFO_REWARD_KINDS = ['planet', 'rocket', 'crystal'];

const DEFAULT_SETTINGS = {
    durationMinutes: 2,
    bonusTimePer100: false,
    soundEnabled: true,
};

function createAudioHelper(settings) {
    let ctx = null;
    const ensureCtx = () => {
        if (!settings.soundEnabled) return null;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!ctx) ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
        return ctx;
    };

    const tone = (freq, duration, type = 'sine', delay = 0, gainVal = 0.08) => {
        const ac = ensureCtx();
        if (!ac) return;
        const t = ac.currentTime + delay;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(gainVal, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + duration + 0.02);
    };

    return {
        tickCountdown: (n) => tone(n === 1 ? 740 : 540, 0.11, 'triangle', 0, 0.06),
        jump: () => tone(360, 0.09, 'sine', 0, 0.045),
        dropBox: () => tone(260, 0.08, 'triangle', 0, 0.04),
        smash: () => {
            tone(190, 0.14, 'triangle', 0, 0.09);
            tone(135, 0.18, 'sawtooth', 0.03, 0.06);
        },
        correct: () => {
            tone(523.25, 0.12, 'triangle', 0, 0.08);
            tone(659.25, 0.14, 'triangle', 0.08, 0.08);
            tone(783.99, 0.22, 'triangle', 0.16, 0.09);
        },
        wrong: () => {
            tone(240, 0.16, 'sawtooth', 0, 0.055);
            tone(185, 0.24, 'sawtooth', 0.12, 0.055);
        },
        gameOver: () => {
            tone(523.25, 0.14, 'triangle', 0, 0.07);
            tone(440, 0.14, 'triangle', 0.12, 0.07);
            tone(392, 0.28, 'triangle', 0.24, 0.08);
        },
    };
}

function initDialogFallbacks() {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        const outside = (e, dialog) => {
            const r = dialog.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
            let pressedOutside = false;
            dialog.addEventListener('pointerdown', (e) => {
                pressedOutside = outside(e, dialog);
            });
            dialog.addEventListener('pointerup', (e) => {
                if (pressedOutside && outside(e, dialog)) {
                    dialog.close();
                }
            });
        }
    }

    for (const dialog of document.querySelectorAll('dialog[closedby="none"]')) {
        dialog.addEventListener('cancel', (event) => {
            event.preventDefault();
        });
    }
}

export function initMathParkGame() {
    initDialogFallbacks();

    const rootEl = document.getElementById('game-root');
    const canvas = document.getElementById('game-canvas');
    if (!(canvas instanceof HTMLCanvasElement) || !(rootEl instanceof HTMLElement)) {
        return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Modals & UI elements
    const playerDialog = document.getElementById('player-dialog');
    const levelDialog = document.getElementById('level-dialog');
    const settingsDialog = document.getElementById('settings-dialog');
    const helpDialog = document.getElementById('help-dialog');
    const confirmHomeDialog = document.getElementById('confirm-home-dialog');
    const gameoverDialog = document.getElementById('gameover-dialog');

    const hudPlayerLabelEl = document.getElementById('hud-player-label');
    const hudCharacterEl = document.getElementById('hud-character');
    const hudScoreEl = document.getElementById('hud-score');
    const hudTimeEl = document.getElementById('hud-time');
    const questionBannerEl = document.getElementById('question-banner');
    const questionExtraBadgeEl = document.getElementById('question-extra-badge');
    const questionTextEl = document.getElementById('question-text');
    const countdownEl = document.getElementById('countdown-display');

    const levelListEl = document.getElementById('level-list');
    const levelChosenPreviewEl = document.getElementById('level-chosen-player');
    const levelBackBtn = document.getElementById('level-back-btn');
    const levelStartBtn = document.getElementById('level-start-btn');

    const settingsDurationInput = document.getElementById('setting-duration');
    const settingsDurationLabel = document.getElementById('setting-duration-label');
    const settingsBonusCheckbox = document.getElementById('setting-bonus-time');
    const settingsSoundCheckbox = document.getElementById('setting-sound');
    const settingsSaveBtn = document.getElementById('settings-save-btn');
    const settingsCancelBtn = document.getElementById('settings-cancel-btn');
    const settingsClearCacheBtn = document.getElementById('settings-clear-cache-btn');

    const hudMenuBtn = document.getElementById('hud-menu-btn');
    const hudHelpBtn = document.getElementById('hud-help-btn');
    const hudFullscreenBtn = document.getElementById('hud-fullscreen-btn');
    const touchSpecialBtn = document.getElementById('touch-special');

    const helpCloseBtn = document.getElementById('help-close-btn');
    const confirmHomeCancelBtn = document.getElementById('confirm-home-cancel-btn');
    const confirmHomeContinueBtn = document.getElementById('confirm-home-continue-btn');
    const helpAntonellaExtraEl = document.getElementById('help-antonella-extra');
    const helpSandyExtraEl = document.getElementById('help-sandy-extra');
    const helpManuelExtraEl = document.getElementById('help-manuel-extra');
    const helpMrsNicoleExtraEl = document.getElementById('help-mrs-nicole-extra');
    const helpSeraExtraEl = document.getElementById('help-sera-extra');
    const helpDialogSubtitleEl = document.getElementById('help-dialog-subtitle');

    const gameoverPortrait = document.getElementById('gameover-portrait');
    const gameoverScoreEl = document.getElementById('gameover-score');
    const gameoverCorrectEl = document.getElementById('gameover-correct');
    const gameoverWrongEl = document.getElementById('gameover-wrong');
    const gameoverPlayAgainBtn = document.getElementById('gameover-play-again');
    const gameoverChangeBtn = document.getElementById('gameover-change');

    const settings = { ...DEFAULT_SETTINGS };
    const sfx = createAudioHelper(settings);

    const keys = {
        left: false,
        right: false,
        up: false,
        jumpQueued: false,
    };

    let width = 1280;
    let height = 800;
    let dpr = 1;
    let groundY = 660;
    let playLeft = 72;
    let playRight = 1200;
    let hasInitializedMetrics = false;

    let boxSeq = 1;
    let appleSeq = 1;
    let pieceSeq = 1;
    let popSeq = 1;
    let elfSeq = 1;
    let goatSeq = 1;
    let yetiSeq = 1;
    let alienSeq = 1;
    let spiritSeq = 1;
    let forcedNightCarrier = null;
    let forcedExtraCredit = null;
    let settingsResumePhase = null;
    let settingsReturnDialog = null;
    let helpResumePhase = null;
    let homeConfirmResumePhase = null;

    const state = {
        phase: 'menu', // 'menu' | 'countdown' | 'playing' | 'paused' | 'gameover'
        characterId: 'helena',
        levelId: 'pairs10',
        elapsed: 0,
        score: 0,
        correctCount: 0,
        wrongCount: 0,
        highestHundredTier: 0,
        timeLeft: settings.durationMinutes * 60,
        countdownRemaining: 3,
        countdownLastInt: 4,
        roundLocked: false,
        nextQuestionTimer: 0,
        dayCycleTime: 0,
        nightFactor: 0,
        question: null,
        clouds: [
            { x: 180, y: 100, w: 122, h: 46, vx: 7.5, variant: 0 },
            { x: 560, y: 108, w: 146, h: 50, vx: 5.5, variant: 1 },
            { x: 940, y: 116, w: 110, h: 42, vx: 8.5, variant: 2 },
        ],
        player: {
            x: 150,
            y: 660,
            vx: 0,
            vy: 0,
            facing: 1,
            onGround: true,
            walkPhase: 0,
            hairPhase: 0,
            squash: 0,
            happyTimer: 0,
            hurtTimer: 0,
            reachTimer: 0,
            knockdownTimer: 0,
            danceJumpActive: false,
            dancePhase: 0,
            scooterActive: false,
            phoneTimer: 0,
            phoneHintPending: false,
            phoneHintDelay: 0,
            skiMode: 'off', // 'off' | 'walkingToEquip' | 'equipping' | 'skiing' | 'walkingToRemove' | 'removing'
            skiTimer: 0,
        },
        rabbit: {
            mode: 'inBag', // 'inBag' | 'antonellaReturning' | 'jumpingOut' | 'playing' | 'returningToBag' | 'hoppingIn'
            x: 150,
            y: 660,
            vx: 0,
            vy: 0,
            facing: 1,
            onGround: true,
            hopPhase: 0,
            earPhase: 0,
            squash: 0,
            happyTimer: 0,
            hurtTimer: 0,
            reachTimer: 0,
            knockdownTimer: 0,
            arcT: 0,
            arcDuration: 0.44,
            arcStartX: 0,
            arcStartY: 0,
            arcEndX: 0,
            arcEndY: 0,
            transitionTimer: 0,
        },
        plane: null,
        boxes: [],
        boxPieces: [],
        apples: [],
        elves: [],
        goats: [],
        yetis: [],
        aliens: [],
        spirits: [],
        pops: [],
        confetti: [],
    };

    function computeNightFactor(t) {
        if (t < DAY_NIGHT_HALF_CYCLE) return 0;
        const phase = Math.floor(t / DAY_NIGHT_HALF_CYCLE);
        const localT = t % DAY_NIGHT_HALF_CYCLE;
        const u = Math.min(1, localT / DAY_NIGHT_TRANSITION);
        const smooth = u * u * (3 - 2 * u);
        return phase % 2 === 1 ? smooth : 1 - smooth;
    }

    function pickNightCarrierKind(scene = getCurrentScene()) {
        const r = Math.random();
        if (r < 0.75) return 'helicopter';
        if (r < 0.95) return scene === 'beach' ? 'ufo' : 'santa';
        return 'ghost';
    }

    function pickExtraCreditFlag() {
        if (typeof forcedExtraCredit === 'boolean') return forcedExtraCredit;
        return Math.random() < EXTRA_CREDIT_CHANCE;
    }

    window.__mathParkDebug = {
        setDayCycleTime(sec) {
            state.dayCycleTime = Math.max(0, Number(sec) || 0);
            state.nightFactor = computeNightFactor(state.dayCycleTime);
        },
        setForcedNightCarrier(kind) {
            forcedNightCarrier = kind || null;
        },
        setForcedExtraCredit(flag) {
            forcedExtraCredit = typeof flag === 'boolean' ? flag : null;
        },
        sampleNightCarrierDistribution(n = 10000, scene = getCurrentScene()) {
            const counts = { helicopter: 0, santa: 0, ufo: 0, ghost: 0 };
            for (let i = 0; i < n; i++) {
                counts[pickNightCarrierKind(scene)] += 1;
            }
            return counts;
        },
        sampleExtraCreditRate(n = 10000) {
            let hits = 0;
            for (let i = 0; i < n; i++) {
                if (Math.random() < EXTRA_CREDIT_CHANCE) hits += 1;
            }
            return { hits, total: n, rate: hits / n };
        },
        getLayoutState() {
            const p = state.player;
            return {
                width,
                height,
                groundY,
                playLeft,
                playRight,
                score: state.score,
                question: state.question ? { ...state.question } : null,
                player: {
                    x: p.x,
                    y: p.y,
                    onGround: p.onGround,
                    expectedGroundY: groundHeightAt(groundY, p.x),
                },
                boxes: state.boxes.map((b) => ({
                    id: b.id,
                    x: b.x,
                    y: b.y,
                    targetX: b.targetX,
                    groundY: b.groundY,
                    pondPhase: b.pondPhase,
                    isCorrect: b.isCorrect,
                    smashed: Boolean(b.smashed),
                    opened: Boolean(b.opened),
                })),
            };
        },
        triggerGameOver() {
            triggerGameOver();
        },
    };

    function getCurrentScene() {
        return (CHARACTERS[state.characterId] || CHARACTERS.helena).scene || 'park';
    }

    function isRabbitControlling() {
        return state.characterId === 'antonella' && state.rabbit.mode === 'playing';
    }

    function isRabbitTransitioning() {
        return (
            state.characterId === 'antonella' &&
            (state.rabbit.mode === 'antonellaReturning' ||
                state.rabbit.mode === 'jumpingOut' ||
                state.rabbit.mode === 'returningToBag' ||
                state.rabbit.mode === 'hoppingIn')
        );
    }

    function getActiveActor() {
        return isRabbitControlling() ? state.rabbit : state.player;
    }

    function resetRabbitState() {
        const rb = state.rabbit;
        rb.mode = 'inBag';
        rb.x = state.player.x;
        rb.y = state.player.y;
        rb.vx = 0;
        rb.vy = 0;
        rb.facing = 1;
        rb.onGround = true;
        rb.hopPhase = 0;
        rb.earPhase = 0;
        rb.squash = 0;
        rb.happyTimer = 0;
        rb.hurtTimer = 0;
        rb.reachTimer = 0;
        rb.knockdownTimer = 0;
        rb.arcT = 0;
        rb.transitionTimer = 0;
    }

    function toggleAntonellaRabbitMode() {
        if (state.phase !== 'playing' || state.characterId !== 'antonella') return;
        if (getActiveActor().knockdownTimer > 0) return;
        const rb = state.rabbit;
        if (rb.mode === 'inBag') {
            rb.mode = 'antonellaReturning';
            rb.transitionTimer = 0;
            keys.jumpQueued = false;
        } else if (rb.mode === 'playing') {
            rb.mode = 'returningToBag';
            rb.transitionTimer = 0;
            keys.jumpQueued = false;
        }
    }

    function triggerSandyDanceJump() {
        if (state.phase !== 'playing' || state.characterId !== 'sandy') return;
        const ch = state.player;
        if (!ch.onGround || ch.knockdownTimer > 0) return;
        const spec = CHARACTERS.sandy;
        ch.vy = spec.jumpVel * 1.24;
        ch.onGround = false;
        ch.danceJumpActive = true;
        ch.dancePhase = 0;
        ch.squash = 0.12;
        ch.happyTimer = Math.max(ch.happyTimer, 0.9);
        keys.jumpQueued = false;
        sfx.jump();
    }

    function toggleManuelScooter() {
        if (state.phase !== 'playing' || state.characterId !== 'manuel') return;
        const ch = state.player;
        if (ch.knockdownTimer > 0) return;
        ch.scooterActive = !ch.scooterActive;
        ch.squash = 0.08;
        sfx.jump();
    }

    function triggerMrsNicolePhoneHint() {
        if (state.phase !== 'playing' || state.characterId !== 'mrsNicole' || state.roundLocked) return;
        const ch = state.player;
        if (ch.knockdownTimer > 0 || ch.phoneTimer > 0) return;
        ch.phoneTimer = 1.35;
        ch.phoneHintPending = true;
        ch.phoneHintDelay = 1.0;
        sfx.tickCountdown(2);
    }

    function toggleSeraSkiMode() {
        if (state.phase !== 'playing' || state.characterId !== 'sera') return;
        const ch = state.player;
        if (ch.knockdownTimer > 0) return;
        if (ch.skiMode === 'off') {
            ch.skiMode = 'walkingToEquip';
            ch.skiTimer = 0;
            keys.jumpQueued = false;
        } else if (ch.skiMode === 'skiing') {
            ch.skiMode = 'walkingToRemove';
            ch.skiTimer = 0;
            keys.jumpQueued = false;
        }
    }

    // Read-only state snapshot for debugging and automated browser tests
    Object.defineProperty(window, '__mathParkState', {
        configurable: true,
        get() {
            return {
                phase: state.phase,
                characterId: state.characterId,
                scene: getCurrentScene(),
                levelId: state.levelId,
                activeController: isRabbitControlling() ? 'rabbit' : 'girl',
                score: state.score,
                correctCount: state.correctCount,
                wrongCount: state.wrongCount,
                timeLeft: +state.timeLeft.toFixed(2),
                settings: { ...settings },
                playerX: +state.player.x.toFixed(1),
                playerY: +state.player.y.toFixed(1),
                playerFacing: state.player.facing,
                playerOnGround: state.player.onGround,
                playerHappyTimer: +state.player.happyTimer.toFixed(2),
                playerKnockdownTimer: +state.player.knockdownTimer.toFixed(2),
                playerKnockdownStage: getKnockdownState(state.player.knockdownTimer).stage,
                playerCrouchDepth: +getKnockdownState(state.player.knockdownTimer).crouchDepth.toFixed(2),
                playerKnee1Down: +getKnockdownState(state.player.knockdownTimer).knee1Down.toFixed(2),
                playerKnee2Down: +getKnockdownState(state.player.knockdownTimer).knee2Down.toFixed(2),
                playerHoldHead: +getKnockdownState(state.player.knockdownTimer).holdHead.toFixed(2),
                playerFallFrac: +getKnockdownState(state.player.knockdownTimer).fallFrac.toFixed(2),
                playerStarsAlpha: +getKnockdownState(state.player.knockdownTimer).starsAlpha.toFixed(2),
                playerDanceJumpActive: Boolean(state.player.danceJumpActive),
                playerDancePhase: +(state.player.dancePhase || 0).toFixed(2),
                playerScooterActive: Boolean(state.player.scooterActive),
                playerPhoneTimer: +(state.player.phoneTimer || 0).toFixed(2),
                playerSkiMode: state.player.skiMode || 'off',
                rabbit: {
                    mode: state.rabbit.mode,
                    x: +state.rabbit.x.toFixed(1),
                    y: +state.rabbit.y.toFixed(1),
                    facing: state.rabbit.facing,
                    onGround: state.rabbit.onGround,
                    knockdownTimer: +state.rabbit.knockdownTimer.toFixed(2),
                    stage: getKnockdownState(state.rabbit.knockdownTimer).stage,
                    fallFrac: +getKnockdownState(state.rabbit.knockdownTimer).fallFrac.toFixed(2),
                    starsAlpha: +getKnockdownState(state.rabbit.knockdownTimer).starsAlpha.toFixed(2),
                },
                groundY,
                playLeft,
                playRight,
                planeY: state.plane ? +state.plane.y.toFixed(1) : null,
                carrierKind: state.plane ? state.plane.kind : null,
                dayCycleTime: +state.dayCycleTime.toFixed(2),
                nightFactor: +state.nightFactor.toFixed(3),
                isNight: state.nightFactor >= 0.5,
                elfCount: state.elves.length,
                elves: state.elves.map((e) => ({
                    id: e.id,
                    x: +e.x.toFixed(1),
                    y: +e.y.toFixed(1),
                    dir: e.dir,
                    phase: e.phase,
                    alpha: +e.alpha.toFixed(2),
                })),
                goatCount: state.goats.length,
                goats: state.goats.map((g) => ({
                    id: g.id,
                    x: +g.x.toFixed(1),
                    y: +g.y.toFixed(1),
                    dir: g.dir,
                    phase: g.phase,
                    alpha: +g.alpha.toFixed(2),
                })),
                yetiCount: state.yetis.length,
                yetis: state.yetis.map((y) => ({
                    id: y.id,
                    x: +y.x.toFixed(1),
                    y: +y.y.toFixed(1),
                    dir: y.dir,
                    phase: y.phase,
                    alpha: +y.alpha.toFixed(2),
                })),
                alienCount: state.aliens.length,
                aliens: state.aliens.map((a) => ({
                    id: a.id,
                    x: +a.x.toFixed(1),
                    y: +a.y.toFixed(1),
                    dir: a.dir,
                    phase: a.phase,
                    alpha: +a.alpha.toFixed(2),
                })),
                spiritCount: state.spirits.length,
                spirits: state.spirits.map((s) => ({
                    id: s.id,
                    x: +s.x.toFixed(1),
                    y: +s.y.toFixed(1),
                    dir: s.dir,
                    alpha: +s.alpha.toFixed(2),
                })),
                planeTargets: state.plane
                    ? state.plane.payloads.map((p) => ({
                        value: p.value,
                        isCorrect: p.isCorrect,
                        targetX: +p.targetX.toFixed(1),
                        dropped: p.dropped,
                    }))
                    : [],
                cloudMaxBottom: Math.max(...state.clouds.map((c) => +(c.y + c.h * 0.4).toFixed(1))),
                question: state.question ? { ...state.question } : null,
                pops: state.pops.map((p) => ({
                    text: p.text,
                    tone: p.tone,
                    x: +p.x.toFixed(1),
                    y: +p.y.toFixed(1),
                })),
                boxes: state.boxes.map((b) => ({
                    id: b.id,
                    x: +b.x.toFixed(1),
                    y: +b.y.toFixed(1),
                    value: b.value,
                    isCorrect: b.isCorrect,
                    landed: b.landed,
                    opened: b.opened,
                    canOpen: b.canOpen,
                    hintHighlighted: Boolean(b.hintHighlighted),
                    fromSanta: Boolean(b.fromSanta),
                    boxTheme: b.boxTheme || 'wood',
                    pondPhase: b.pondPhase,
                    sinkStage: b.sinkStage || null,
                    landAnimAge: +(b.landAnimAge ?? 0).toFixed(2),
                    scale: +(b.scale ?? 1).toFixed(2),
                    sinkDepth: +(b.sinkDepth ?? 0).toFixed(1),
                    alpha: +b.alpha.toFixed(2),
                })),
                apples: state.apples.map((a) => ({
                    id: a.id,
                    x: +a.x.toFixed(1),
                    y: +a.y.toFixed(1),
                    r: +(a.r ?? 10).toFixed(1),
                    alpha: +(a.alpha ?? 1).toFixed(2),
                    pondPhase: a.pondPhase,
                    rotten: a.rotten,
                    rewardKind: a.rewardKind || 'apple',
                })),
                skyStarCount: state.apples.filter((a) => a.pondPhase === 'sky').length,
                fadingBoxCount: state.boxes.filter((b) => b.pondPhase === 'fading').length,
                floatingBoxCount: state.boxes.filter((b) => b.pondPhase === 'floating').length,
                slidingBoxCount: state.boxes.filter((b) => b.pondPhase === 'sliding').length,
                sinkingBoxCount: state.boxes.filter((b) => b.pondPhase === 'sinking').length,
                pieceCount: state.boxPieces.length,
                slidingPieceCount: state.boxPieces.filter((p) => p.pondPhase === 'sliding').length,
                floatingPieceCount: state.boxPieces.filter((p) => p.pondPhase === 'floating').length,
                sinkingPieceCount: state.boxPieces.filter((p) => p.pondPhase === 'sinking').length,
                floatingAppleCount: state.apples.filter((a) => a.pondPhase === 'floating').length,
                sinkingAppleCount: state.apples.filter((a) => a.pondPhase === 'sinking').length,
                activeAppleCount: state.apples.filter((a) => a.pondPhase === 'air' || a.pondPhase === 'ground').length,
                fadingAppleCount: state.apples.filter((a) => a.pondPhase === 'sliding' || a.pondPhase === 'floating' || a.pondPhase === 'sinking').length,
            };
        },
    });

    function formatTime(secondsFloat) {
        const total = Math.max(0, Math.ceil(secondsFloat));
        const mins = Math.floor(total / 60);
        const secs = total % 60;
        return `${mins}:${String(secs).padStart(2, '0')}`;
    }

    function updateHud() {
        rootEl.dataset.phase = state.phase;
        const spec = CHARACTERS[state.characterId] || CHARACTERS.helena;
        if (hudPlayerLabelEl) {
            hudPlayerLabelEl.textContent = spec.gender === 'boy' ? 'Παίκτης' : 'Παίκτρια';
        }
        if (hudCharacterEl) {
            hudCharacterEl.textContent = spec.name;
        }
        if (hudScoreEl) {
            hudScoreEl.textContent = String(state.score);
        }
        if (hudTimeEl) {
            hudTimeEl.textContent = formatTime(state.timeLeft);
            hudTimeEl.classList.toggle('hud-time-low', state.phase === 'playing' && state.timeLeft <= 15);
        }
        if (touchSpecialBtn instanceof HTMLButtonElement) {
            const hasSpecialX =
                state.characterId === 'antonella' ||
                state.characterId === 'sandy' ||
                state.characterId === 'manuel' ||
                state.characterId === 'mrsNicole' ||
                state.characterId === 'sera';
            touchSpecialBtn.hidden = !hasSpecialX;
            if (hasSpecialX) {
                const label = state.characterId === 'antonella'
                    ? 'Άσπρο κουνελάκι (X)'
                    : (state.characterId === 'sandy'
                        ? 'Χορευτικό άλμα (X)'
                        : (state.characterId === 'manuel'
                            ? 'Ηλεκτρικό πατίνι (X)'
                            : (state.characterId === 'mrsNicole' ? 'Αριθμομηχανή κινητού (X)' : 'Εξοπλισμός σκι (X)')));
                touchSpecialBtn.setAttribute('aria-label', label);
            }
        }
    }

    function updatePlayMetrics() {
        const prevWidth = width;
        const prevHeight = height;
        const prevGround = groundY;
        const prevPlayLeft = playLeft;
        const prevPlayRight = playRight;

        const vw = Math.max(320, Math.round(rootEl.clientWidth || window.innerWidth));
        const vh = Math.max(420, Math.round(rootEl.clientHeight || window.innerHeight));
        const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

        if (hasInitializedMetrics && vw === prevWidth && vh === prevHeight && nextDpr === dpr) {
            return;
        }

        width = vw;
        height = vh;
        dpr = nextDpr;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const touchVisible = window.matchMedia('(hover: none), (pointer: coarse)').matches || width < 820;
        const pondHeight = touchVisible ? Math.max(138, Math.min(196, height * 0.24)) : Math.max(136, Math.min(196, height * 0.23));
        groundY = Math.round(height - pondHeight);

        const { leftTreeEdge, rightTreeEdge } = getTreeBounds(width);
        playLeft = leftTreeEdge + PLAYER_HALF_W;
        playRight = Math.max(playLeft + 180, rightTreeEdge - PLAYER_HALF_W);

        if (!hasInitializedMetrics) {
            hasInitializedMetrics = true;
            state.player.x = Math.max(playLeft, Math.min(playRight, state.player.x));
            state.player.y = groundHeightAt(groundY, state.player.x);
            return;
        }

        const prevSpan = Math.max(1, prevPlayRight - prevPlayLeft);
        const newSpan = Math.max(1, playRight - playLeft);
        const mapPlayX = (oldX) => playLeft + ((oldX - prevPlayLeft) / prevSpan) * newSpan;
        const scaleX = width / Math.max(1, prevWidth);
        const skyScale = groundY / Math.max(1, prevGround);
        const prevPondDepth = Math.max(96, prevHeight - prevGround);
        const newPondDepth = Math.max(96, height - groundY);
        const mapPondY = (oldY, minOff = 8, maxBottomPad = 8) => {
            const frac = (oldY - prevGround) / prevPondDepth;
            return Math.max(groundY + minOff, Math.min(height - maxBottomPad, groundY + frac * newPondDepth));
        };

        // Remap player (preserving height above terrain when mid-jump or standing atop boxes)
        {
            const oldX = state.player.x;
            const newX = Math.max(playLeft, Math.min(playRight, mapPlayX(oldX)));
            const heightAbove = Math.max(0, groundHeightAt(prevGround, oldX) - state.player.y);
            state.player.x = newX;
            state.player.y = heightAbove < 6
                ? groundHeightAt(groundY, newX)
                : groundHeightAt(groundY, newX) - heightAbove;
        }

        // Remap white rabbit (Antonella's companion)
        {
            const rb = state.rabbit;
            const minRbX = playLeft + 20;
            if (rb.mode === 'inBag' || rb.mode === 'antonellaReturning') {
                rb.x = state.player.x;
                rb.y = state.player.y - 34;
            } else if (rb.mode === 'jumpingOut' || rb.mode === 'hoppingIn') {
                rb.arcStartX = Math.max(playLeft, Math.min(playRight, mapPlayX(rb.arcStartX)));
                rb.arcEndX = Math.max(playLeft, Math.min(playRight, mapPlayX(rb.arcEndX)));
                const dStart = groundHeightAt(groundY, rb.arcStartX) - groundHeightAt(prevGround, rb.arcStartX);
                const dEnd = groundHeightAt(groundY, rb.arcEndX) - groundHeightAt(prevGround, rb.arcEndX);
                rb.arcStartY += dStart;
                rb.arcEndY += dEnd;
                const newX = Math.max(playLeft, Math.min(playRight, mapPlayX(rb.x)));
                rb.y += groundHeightAt(groundY, newX) - groundHeightAt(prevGround, rb.x);
                rb.x = newX;
            } else {
                const oldX = rb.x;
                const newX = Math.max(minRbX, Math.min(playRight, mapPlayX(oldX)));
                const heightAbove = Math.max(0, groundHeightAt(prevGround, oldX) - rb.y);
                rb.x = newX;
                rb.y = heightAbove < 6
                    ? groundHeightAt(groundY, newX)
                    : groundHeightAt(groundY, newX) - heightAbove;
            }
        }

        // Remap clouds across new sky dimensions
        for (const cloud of state.clouds) {
            cloud.x = Math.max(-cloud.w, Math.min(width + cloud.w, cloud.x * scaleX));
            cloud.y = Math.max(56, Math.min(Math.max(70, groundY - 110), cloud.y * skyScale));
        }

        // Remap active overhead carrier & undropped drop targets
        const { boxMinX, boxMaxX } = getBoxDropRange();
        if (state.plane) {
            const pl = state.plane;
            pl.x *= scaleX;
            pl.endX = pl.dir > 0 ? width + 130 : -130;
            pl.y = Math.max(205, Math.min(255, groundY * 0.34));
            pl.speed = Math.max(185, Math.min(235, width * 0.18));
            if (Array.isArray(pl.payloads)) {
                for (const p of pl.payloads) {
                    p.targetX = Math.max(boxMinX, Math.min(boxMaxX, mapPlayX(p.targetX)));
                }
            }
        }

        // Remap boxes (air, fading, ground, sliding/water phases)
        for (const box of state.boxes) {
            const oldX = box.x;
            const oldY = box.y;
            const newX = Math.max(boxMinX, Math.min(boxMaxX, mapPlayX(oldX)));
            const oldGroundHere = groundHeightAt(prevGround, oldX);
            const newGroundHere = groundHeightAt(groundY, newX);
            box.x = newX;
            box.targetX = Math.max(boxMinX, Math.min(boxMaxX, mapPlayX(box.targetX)));
            box.groundY = newGroundHere;
            if (box.pondPhase === 'ground') {
                box.y = newGroundHere;
            } else if (box.pondPhase === 'air' || box.pondPhase === 'fading') {
                box.y = Math.min(newGroundHere, oldY + (newGroundHere - oldGroundHere));
            } else {
                box.y = box.pondPhase === 'sliding' && oldY <= prevGround + 6
                    ? newGroundHere + Math.max(0, oldY - oldGroundHere)
                    : mapPondY(oldY, 6, 8);
                if (typeof box.pondTargetY === 'number') {
                    box.pondTargetY = mapPondY(box.pondTargetY, 20, 10);
                }
            }
        }

        // Remap broken crate pieces
        for (const piece of state.boxPieces) {
            const oldX = piece.x;
            const oldY = piece.y;
            const newX = Math.max(playLeft + 10, Math.min(playRight - 10, mapPlayX(oldX)));
            const oldGroundHere = groundHeightAt(prevGround, oldX);
            const newGroundHere = groundHeightAt(groundY, newX);
            piece.x = newX;
            if (piece.pondPhase === 'ground') {
                piece.y = newGroundHere - 2;
            } else if (piece.pondPhase === 'air') {
                piece.y = Math.min(newGroundHere - 2, oldY + (newGroundHere - oldGroundHere));
            } else {
                piece.y = piece.pondPhase === 'sliding' && oldY <= prevGround + 6
                    ? newGroundHere + Math.max(0, oldY - oldGroundHere)
                    : mapPondY(oldY, 6, 8);
                if (typeof piece.pondTargetY === 'number') {
                    piece.pondTargetY = mapPondY(piece.pondTargetY, 20, 12);
                }
            }
        }

        // Remap reward items
        for (const apple of state.apples) {
            const oldX = apple.x;
            const oldY = apple.y;
            const newX = Math.max(playLeft + 12, Math.min(playRight - 12, mapPlayX(oldX)));
            const oldGroundHere = groundHeightAt(prevGround, oldX);
            const newGroundHere = groundHeightAt(groundY, newX);
            apple.x = newX;
            if (apple.pondPhase === 'ground') {
                apple.y = newGroundHere - 6;
            } else if (apple.pondPhase === 'air') {
                apple.y = Math.min(newGroundHere - 6, oldY + (newGroundHere - oldGroundHere));
            } else if (apple.pondPhase === 'sky') {
                apple.y += groundY - prevGround;
            } else {
                apple.y = apple.pondPhase === 'sliding' && oldY <= prevGround + 6
                    ? newGroundHere + Math.max(0, oldY - oldGroundHere)
                    : mapPondY(oldY, 6, 8);
                if (typeof apple.pondTargetY === 'number') {
                    apple.pondTargetY = mapPondY(apple.pondTargetY, 20, 12);
                }
            }
        }

        // Remap escaping elves, goats, yetis, aliens, spirits, floating pops & confetti
        for (const list of [state.elves, state.goats, state.yetis, state.aliens]) {
            for (const runner of list) {
                const oldX = runner.x;
                runner.x *= scaleX;
                if (runner.phase === 'running') {
                    runner.y = groundHeightAt(groundY, runner.x);
                } else {
                    runner.y += groundHeightAt(groundY, runner.x) - groundHeightAt(prevGround, oldX);
                }
            }
        }
        for (const sp of state.spirits) {
            sp.x *= scaleX;
            sp.y = Math.max(48, sp.y * skyScale);
        }
        for (const pop of state.pops) {
            pop.x = mapPlayX(pop.x);
            pop.y += groundY - prevGround;
        }
        for (const c of state.confetti) {
            c.x = mapPlayX(c.x);
            c.y += groundY - prevGround;
        }
    }

    function getBoxDropRange() {
        const { leftTreeEdge, rightTreeEdge } = getTreeBounds(width);
        return {
            boxMinX: leftTreeEdge + BOX_HALF_W + PLAYER_HALF_W * 2 + 12,
            boxMaxX: rightTreeEdge - BOX_HALF_W - PLAYER_HALF_W * 2 - 12,
        };
    }

    function openExclusiveDialog(dialog) {
        for (const d of [playerDialog, levelDialog, settingsDialog, helpDialog, confirmHomeDialog, gameoverDialog]) {
            if (d instanceof HTMLDialogElement && d !== dialog && d.open) {
                d.close();
            }
        }
        if (dialog instanceof HTMLDialogElement && !dialog.open) {
            dialog.showModal();
        }
    }

    function syncPlayerPortraits() {
        for (const canvasEl of document.querySelectorAll('[data-portrait]')) {
            const cid = canvasEl.getAttribute('data-portrait');
            if (cid) {
                renderCharacterPortrait(canvasEl, cid);
            }
        }
        if (levelChosenPreviewEl instanceof HTMLCanvasElement) {
            renderCharacterPortrait(levelChosenPreviewEl, state.characterId);
        }
        if (gameoverPortrait instanceof HTMLCanvasElement) {
            renderCharacterPortrait(gameoverPortrait, state.characterId);
        }
    }

    function renderLevelsList() {
        if (!(levelListEl instanceof HTMLElement)) return;
        levelListEl.innerHTML = '';
        for (const lvl of LEVELS) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.dataset.levelId = lvl.id;
            btn.className = 'level-card' + (lvl.available ? ' is-available' : ' is-disabled') + (state.levelId === lvl.id ? ' is-selected' : '');
            if (!lvl.available) {
                btn.disabled = true;
            }
            const titleRow = document.createElement('div');
            titleRow.className = 'level-card-head';
            const titleEl = document.createElement('span');
            titleEl.className = 'level-card-title';
            titleEl.textContent = lvl.title;
            titleRow.appendChild(titleEl);

            const pill = document.createElement('span');
            pill.className = 'level-card-badge' + (lvl.available ? ' is-active' : '');
            pill.textContent = lvl.available ? 'Ενεργό' : 'Σύντομα';
            titleRow.appendChild(pill);

            const sub = document.createElement('p');
            sub.className = 'level-card-sub';
            sub.textContent = lvl.subtitle;

            btn.appendChild(titleRow);
            btn.appendChild(sub);

            if (lvl.available) {
                btn.addEventListener('click', () => {
                    state.levelId = lvl.id;
                    renderLevelsList();
                });
            }
            levelListEl.appendChild(btn);
        }
    }

    function spawnFloatingPop(x, y, text, tone = 'gain', scale = 1) {
        state.pops.push({
            x: Math.max(52, Math.min(width - 52, x)),
            y,
            vy: -38,
            text,
            tone,
            age: 0,
            maxLife: 1.45,
            scale,
            seed: popSeq++,
        });
    }

    function resolveNonOverlappingBoxX(desiredX, siblingXs) {
        const { boxMinX, boxMaxX } = getBoxDropRange();
        const isValid = (cand) => {
            if (cand < boxMinX || cand > boxMaxX) return false;
            for (const sx of siblingXs) {
                if (Math.abs(cand - sx) < BOX_MIN_SPACING) return false;
            }
            return true;
        };

        const base = Math.max(boxMinX, Math.min(boxMaxX, desiredX));
        if (isValid(base)) return base;

        for (let offset = 16; offset <= boxMaxX - boxMinX; offset += 16) {
            const rightCand = base + offset;
            if (isValid(rightCand)) return rightCand;
            const leftCand = base - offset;
            if (isValid(leftCand)) return leftCand;
        }
        return base;
    }

    function computeSafeBoxTargets(choices) {
        const count = choices.length;
        const { boxMinX, boxMaxX } = getBoxDropRange();
        const span = Math.max(160, boxMaxX - boxMinX);
        const bandW = span / count;
        const targets = [];

        for (let i = 0; i < count; i++) {
            const bandCenter = boxMinX + bandW * (i + 0.5);
            const jitter = (Math.random() - 0.5) * Math.min(54, bandW * 0.38);
            const desired = bandCenter + jitter;
            targets.push(resolveNonOverlappingBoxX(desired, targets));
        }

        return targets;
    }

    function scheduleAirplaneDrop(choices, answer) {
        const targets = computeSafeBoxTargets(choices);
        const actor = getActiveActor();
        const flyRight = actor.x < width * 0.55;
        const dir = flyRight ? 1 : -1;
        const startX = flyRight ? -110 : width + 110;
        const endX = flyRight ? width + 130 : -130;
        // Fly lower than the clouds and noticeably slower so players can track it
        const planeY = Math.max(205, Math.min(255, groundY * 0.34));

        const sortedTargets = [...targets].sort((a, b) => (flyRight ? a - b : b - a));
        const payloads = choices.map((val, idx) => ({
            targetX: sortedTargets[idx],
            value: val,
            isCorrect: val === answer,
            dropped: false,
        }));

        const scene = getCurrentScene();
        const isNightNow = state.nightFactor >= 0.5;
        const rawKind = isNightNow ? (forcedNightCarrier || pickNightCarrierKind(scene)) : 'plane';
        const kind = (isNightNow && scene === 'beach' && rawKind === 'santa') ? 'ufo' : rawKind;
        const boxTheme = kind === 'santa' ? 'santa' : (kind === 'ghost' ? 'ghost' : (kind === 'ufo' ? 'ufo' : 'wood'));
        state.plane = {
            active: true,
            kind,
            boxTheme,
            fromSanta: kind === 'santa',
            x: startX,
            y: planeY,
            endX,
            dir,
            speed: Math.max(185, Math.min(235, width * 0.18)),
            alpha: 1,
            payloads,
        };
    }

    function sendOldPropsToPond() {
        const pondDepth = Math.max(96, height - groundY);
        const boxMinPondY = groundY + Math.min(96, Math.max(74, pondDepth * 0.56));
        const boxSpan = Math.max(12, height - 10 - boxMinPondY);
        for (const box of state.boxes) {
            if (box.pondPhase === 'fading' || box.pondPhase === 'sliding' || box.pondPhase === 'floating' || box.pondPhase === 'sinking') continue;
            box.pondPhase = 'sliding';
            box.opened = false;
            box.landed = true;
            box.canOpen = false;
            box.scale = 1;
            box.floatAge = 0;
            box.sinkDepth = 12;
            box.lowRestDepth = 18 + Math.random() * 4;
            box.pondTargetY = boxMinPondY + Math.random() * boxSpan;
            box.slideVx = (Math.random() - 0.5) * 18;
            box.slideVy = 54 + Math.random() * 14;
        }
        const appleMinPondY = groundY + Math.min(48, Math.max(34, pondDepth * 0.3));
        const appleSpan = Math.max(16, height - 14 - appleMinPondY);
        for (const piece of state.boxPieces) {
            if (piece.pondPhase === 'sliding' || piece.pondPhase === 'floating' || piece.pondPhase === 'sinking') continue;
            piece.pondPhase = 'sliding';
            piece.landed = true;
            piece.floatAge = 0;
            piece.sinkDepth = 7;
            piece.pondTargetY = appleMinPondY + Math.random() * appleSpan;
            piece.slideVx = (Math.random() - 0.5) * 24;
            piece.slideVy = 56 + Math.random() * 16;
        }
        for (const apple of state.apples) {
            if (apple.pondPhase === 'sky' || apple.pondPhase === 'sliding' || apple.pondPhase === 'floating' || apple.pondPhase === 'sinking') continue;
            apple.pondPhase = 'sliding';
            apple.landed = true;
            apple.floatAge = 0;
            apple.sinkDepth = 6;
            apple.pondTargetY = appleMinPondY + Math.random() * appleSpan;
            apple.slideVx = (Math.random() - 0.5) * 26;
            apple.slideVy = 56 + Math.random() * 16;
        }
    }

    function renderQuestionBanner(q, solved = false) {
        if (!questionTextEl || !questionBannerEl || !q) return;
        questionTextEl.textContent = '';
        if (q.before) {
            questionTextEl.appendChild(document.createTextNode(q.before));
        }
        const slot = document.createElement('span');
        slot.className = solved ? 'blank-slot is-filled' : 'blank-slot';
        if (solved) {
            slot.textContent = String(q.answer);
        } else {
            slot.setAttribute('aria-label', 'κενό');
        }
        questionTextEl.appendChild(slot);
        if (q.after) {
            questionTextEl.appendChild(document.createTextNode(q.after));
        }
    }

    function startQuestion() {
        if (state.phase !== 'playing') return;

        // Smoothly slide previous round's boxes and apples down into the pond to float
        sendOldPropsToPond();

        state.roundLocked = false;
        state.nextQuestionTimer = 0;
        state.player.phoneTimer = 0;
        state.player.phoneHintPending = false;
        state.player.phoneHintDelay = 0;

        const prevPrompt = state.question ? state.question.prompt : '';
        const q = generateQuestion(state.levelId, prevPrompt);
        q.isExtraCredit = pickExtraCreditFlag();
        state.question = q;

        if (questionTextEl && questionBannerEl) {
            renderQuestionBanner(q, false);
            questionBannerEl.classList.remove('is-correct', 'is-wrong');
            questionBannerEl.classList.toggle('is-extra-credit', Boolean(q.isExtraCredit));
            questionBannerEl.hidden = false;
        }
        if (questionExtraBadgeEl) {
            questionExtraBadgeEl.hidden = !q.isExtraCredit;
        }

        scheduleAirplaneDrop(q.choices, q.answer);
    }

    function resetSessionState() {
        state.score = 0;
        state.correctCount = 0;
        state.wrongCount = 0;
        state.highestHundredTier = 0;
        state.timeLeft = settings.durationMinutes * 60;
        state.countdownRemaining = 3;
        state.countdownLastInt = 4;
        state.roundLocked = false;
        state.nextQuestionTimer = 0;
        state.dayCycleTime = 0;
        state.nightFactor = 0;
        state.question = null;
        state.plane = null;
        state.boxes = [];
        state.boxPieces = [];
        state.apples = [];
        state.elves = [];
        state.goats = [];
        state.yetis = [];
        state.aliens = [];
        state.spirits = [];
        state.pops = [];
        state.confetti = [];

        // Player always starts near the left edge of the park grass facing right
        state.player.x = Math.max(playLeft + 26, Math.min(playLeft + 90, width * 0.16));
        state.player.y = groundHeightAt(groundY, state.player.x);
        state.player.vx = 0;
        state.player.vy = 0;
        state.player.facing = 1;
        state.player.onGround = true;
        state.player.walkPhase = 0;
        state.player.squash = 0;
        state.player.happyTimer = 0;
        state.player.hurtTimer = 0;
        state.player.reachTimer = 0;
        state.player.knockdownTimer = 0;
        state.player.danceJumpActive = false;
        state.player.dancePhase = 0;
        state.player.scooterActive = false;
        state.player.phoneTimer = 0;
        state.player.phoneHintPending = false;
        state.player.phoneHintDelay = 0;
        state.player.skiMode = 'off';
        state.player.skiTimer = 0;
        resetRabbitState();
        updateHud();
    }

    function beginRoundCountdown() {
        for (const d of [playerDialog, levelDialog, settingsDialog, helpDialog, confirmHomeDialog, gameoverDialog]) {
            if (d instanceof HTMLDialogElement && d.open) {
                d.close();
            }
        }
        resetSessionState();
        state.phase = 'countdown';
        if (questionBannerEl) {
            questionBannerEl.classList.remove('is-correct', 'is-wrong', 'is-extra-credit');
            questionBannerEl.hidden = true;
        }
        if (questionExtraBadgeEl) {
            questionExtraBadgeEl.hidden = true;
        }
        if (countdownEl) {
            countdownEl.textContent = '3';
            countdownEl.hidden = false;
        }
        updateHud();
    }

    function spawnAppleBurst(box, count, rotten, wideScatter = false) {
        const originY = box.y - 24;
        const spreadCount = Math.max(1, count);
        const speedSpread = wideScatter ? 185 : 115;
        const liftBase = wideScatter ? 235 : 210;
        const theme = box.boxTheme || (box.fromSanta ? 'santa' : 'wood');
        for (let i = 0; i < spreadCount; i++) {
            const frac = spreadCount === 1 ? 0 : (i / (spreadCount - 1)) * 2 - 1;
            let rewardKind = 'apple';
            if (!rotten) {
                if (theme === 'santa') {
                    rewardKind = SANTA_REWARD_KINDS[Math.floor(Math.random() * SANTA_REWARD_KINDS.length)];
                } else if (theme === 'ufo') {
                    rewardKind = UFO_REWARD_KINDS[Math.floor(Math.random() * UFO_REWARD_KINDS.length)];
                } else if (theme === 'ghost') {
                    rewardKind = 'star';
                } else if (getCurrentScene() === 'beach') {
                    rewardKind = 'beachBall';
                } else if (getCurrentScene() === 'townSquare') {
                    rewardKind = TOWN_SQUARE_REWARD_KINDS[Math.floor(Math.random() * TOWN_SQUARE_REWARD_KINDS.length)];
                } else if (getCurrentScene() === 'skiResort') {
                    rewardKind = SKI_RESORT_REWARD_KINDS[Math.floor(Math.random() * SKI_RESORT_REWARD_KINDS.length)];
                } else if (getCurrentScene() === 'schoolyard') {
                    rewardKind = SCHOOLYARD_REWARD_KINDS[Math.floor(Math.random() * SCHOOLYARD_REWARD_KINDS.length)];
                }
            }
            const isSkyStar = rewardKind === 'star';
            const vx = isSkyStar
                ? frac * (wideScatter ? 160 : 95) + (Math.random() - 0.5) * 40
                : frac * speedSpread + (Math.random() - 0.5) * (wideScatter ? 90 : 34);
            const vy = isSkyStar
                ? -(150 + Math.random() * 110)
                : -(liftBase + Math.random() * 155);
            state.apples.push({
                id: appleSeq++,
                seed: 200 + appleSeq * 19,
                rewardKind,
                x: box.x + frac * 10,
                y: originY,
                vx,
                vy,
                r: isSkyStar ? (15.5 + Math.random() * 3.5) : (rewardKind === 'beachBall' ? 11.4 : (rewardKind === 'basketball' ? 11.2 : (rotten ? 9.5 : 9.8))),
                rotten,
                tint: Math.random(),
                rot: (Math.random() - 0.5) * 0.6,
                vRot: isSkyStar
                    ? (Math.random() < 0.5 ? -1 : 1) * (1.8 + Math.random() * 2.0)
                    : (Math.random() - 0.5) * 4.5,
                landed: false,
                pondPhase: isSkyStar ? 'sky' : 'air',
                slowFade: false,
                floatAge: 0,
                pondTargetY: 0,
                slideVx: 0,
                slideVy: 0,
                driftVx: 0,
                skyAge: 0,
                riseSpeed: 125 + Math.random() * 65,
                swayAmp: 22 + Math.random() * 24,
                swayFreq: 2.2 + Math.random() * 1.8,
                alpha: 1,
            });
        }
    }

    function spawnRunawayElves(box) {
        const runDir = box.x < width * 0.5 ? -1 : 1;
        const count = 3;
        const originY = box.y - 24;
        for (let i = 0; i < count; i++) {
            const frac = (i / (count - 1)) * 2 - 1;
            state.elves.push({
                id: elfSeq++,
                seed: 900 + elfSeq * 17,
                x: box.x + frac * 10,
                y: originY,
                vx: runDir * (90 + Math.random() * 65) + frac * 28,
                vy: -(185 + Math.random() * 110),
                dir: runDir,
                runSpeed: 245 + Math.random() * 70,
                phase: 'air',
                runCycle: Math.random() * Math.PI * 2,
                alpha: 1,
            });
        }
    }

    function spawnRunawayGoats(box) {
        const runDir = box.x < width * 0.5 ? -1 : 1;
        const count = 3;
        const originY = box.y - 24;
        for (let i = 0; i < count; i++) {
            const frac = (i / (count - 1)) * 2 - 1;
            state.goats.push({
                id: goatSeq++,
                seed: 1050 + goatSeq * 19,
                variant: i % 3,
                x: box.x + frac * 12,
                y: originY,
                vx: runDir * (85 + Math.random() * 75) + frac * 34,
                vy: -(190 + Math.random() * 115),
                dir: runDir,
                runSpeed: 235 + Math.random() * 75,
                phase: 'air',
                runCycle: Math.random() * Math.PI * 2,
                alpha: 1,
            });
        }
    }

    function spawnRunawayYetis(box) {
        const runDir = box.x < width * 0.5 ? -1 : 1;
        const count = 3;
        const originY = box.y - 24;
        for (let i = 0; i < count; i++) {
            const frac = (i / (count - 1)) * 2 - 1;
            state.yetis.push({
                id: yetiSeq++,
                seed: 1310 + yetiSeq * 21,
                x: box.x + frac * 12,
                y: originY,
                vx: runDir * (80 + Math.random() * 70) + frac * 34,
                vy: -(185 + Math.random() * 110),
                dir: runDir,
                runSpeed: 215 + Math.random() * 70,
                phase: 'air',
                runCycle: Math.random() * Math.PI * 2,
                alpha: 1,
            });
        }
    }

    function spawnRunawayAliens(box) {
        const runDir = box.x < width * 0.5 ? -1 : 1;
        const count = 3;
        const originY = box.y - 24;
        for (let i = 0; i < count; i++) {
            const frac = (i / (count - 1)) * 2 - 1;
            state.aliens.push({
                id: alienSeq++,
                seed: 1120 + alienSeq * 23,
                x: box.x + frac * 11,
                y: originY,
                vx: runDir * (90 + Math.random() * 75) + frac * 30,
                vy: -(195 + Math.random() * 110),
                dir: runDir,
                runSpeed: 255 + Math.random() * 75,
                phase: 'air',
                runCycle: Math.random() * Math.PI * 2,
                alpha: 1,
            });
        }
    }

    function spawnFlyingSpirits(box) {
        const flyDir = box.x < width * 0.5 ? -1 : 1;
        const count = 3;
        const originY = box.y - 26;
        for (let i = 0; i < count; i++) {
            const frac = (i / (count - 1)) * 2 - 1;
            state.spirits.push({
                id: spiritSeq++,
                seed: 1200 + spiritSeq * 29,
                x: box.x + frac * 12,
                y: originY - i * 8,
                dir: flyDir,
                speed: 220 + Math.random() * 75,
                baseVy: -(36 + Math.random() * 42),
                age: i * 0.35,
                alpha: 1,
            });
        }
    }

    function spawnBoxPieces(box) {
        const specs = [
            { shape: 'label', labelValue: box.value, frac: 0 },
            { shape: 'plank', frac: -0.95 },
            { shape: 'plank', frac: 0.95 },
            { shape: 'corner', frac: -0.5 },
            { shape: 'corner', frac: 0.5 },
        ];
        const originY = box.y - BOX_H * 0.5;
        for (const sp of specs) {
            state.boxPieces.push({
                id: pieceSeq++,
                seed: 500 + pieceSeq * 23,
                shape: sp.shape,
                labelValue: sp.labelValue,
                fromSanta: Boolean(box.fromSanta),
                boxTheme: box.boxTheme || (box.fromSanta ? 'santa' : 'wood'),
                x: box.x + sp.frac * 14,
                y: originY + (Math.random() - 0.5) * 10,
                vx: sp.frac * 145 + (Math.random() - 0.5) * 65,
                vy: -(160 + Math.random() * 115),
                rot: (Math.random() - 0.5) * 0.8,
                vRot: (sp.frac === 0 ? (Math.random() < 0.5 ? -1 : 1) : sp.frac) * (4.5 + Math.random() * 3.5),
                landed: false,
                pondPhase: 'air',
                floatAge: 0,
                sinkDepth: 0,
                pondTargetY: 0,
                slideVx: 0,
                slideVy: 0,
                driftVx: 0,
            });
        }
    }

    function spawnConfetti(x, y) {
        const colors = ['#f43f5e', '#f59e0b', '#10b981', '#0ea5e9', '#a855f7'];
        for (let i = 0; i < 16; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 70 + Math.random() * 140;
            state.confetti.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 60,
                color: colors[i % colors.length],
                size: 3 + Math.random() * 3,
                life: 0.75 + Math.random() * 0.35,
            });
        }
    }

    function findInteractableBox() {
        if (isRabbitTransitioning()) return null;
        const actor = getActiveActor();
        if (actor.knockdownTimer > 0) return null;
        let best = null;
        let bestDist = Infinity;
        for (const box of state.boxes) {
            if (box.pondPhase !== 'ground' || box.opened || !box.landed) continue;
            const dx = box.x - actor.x;
            const absDx = Math.abs(dx);
            // Must stand right beside the box and face it
            const isFacingBox = dx * actor.facing > 0;
            if (absDx <= 74 && isFacingBox && absDx < bestDist) {
                best = box;
                bestDist = absDx;
            }
        }
        return best;
    }

    function resolveBoxAnswer(box, actor, { smashed = false, safeSmash = false } = {}) {
        state.roundLocked = true;
        state.nextQuestionTimer = smashed && !safeSmash ? 2.85 : 1.45;
        if (state.plane && state.plane.active) {
            for (const p of state.plane.payloads) {
                p.dropped = true;
            }
        }
        for (const other of state.boxes) {
            if (other !== box && !other.smashed && other.pondPhase === 'air') {
                other.pondPhase = 'fading';
                other.canOpen = false;
                other.alpha = other.alpha ?? 1;
            }
        }
        const popY = Math.min(box.y - 78, actor.y - 88);
        const isExtraCredit = Boolean(state.question && state.question.isExtraCredit);

        if (box.isCorrect) {
            let points = isExtraCredit ? 50 : (smashed ? 20 : 10);
            if (box.hintHighlighted) {
                points = Math.round(points * 0.5);
            }
            state.score += points;
            state.correctCount += 1;
            actor.happyTimer = 1.15;
            sfx.correct();
            spawnAppleBurst(box, Math.min(box.value, 10), false, smashed);
            spawnConfetti(box.x, box.y - 36);
            if (isExtraCredit) {
                spawnConfetti(box.x - 16, box.y - 54);
            }
            spawnFloatingPop(box.x, popY, `+${points}`, 'gain', isExtraCredit ? 1.28 : 1.12);

            if (questionTextEl && questionBannerEl && state.question) {
                renderQuestionBanner(state.question, true);
                questionBannerEl.classList.add('is-correct');
            }

            if (settings.bonusTimePer100) {
                const newTier = Math.floor(state.score / 100);
                if (newTier > state.highestHundredTier) {
                    const gainedTiers = newTier - state.highestHundredTier;
                    state.highestHundredTier = newTier;
                    const bonusSecs = gainedTiers * 10;
                    state.timeLeft += bonusSecs;
                    spawnFloatingPop(width * 0.5, 96, `+${bonusSecs} δευτ.!`, 'bonus', 1.15);
                }
            }
        } else {
            const penalty = smashed ? 30 : 15;
            state.score = Math.max(0, state.score - penalty);
            state.wrongCount += 1;
            if (!safeSmash) {
                actor.hurtTimer = 1.05;
            }
            sfx.wrong();
            const boxTheme = box.boxTheme || (box.fromSanta ? 'santa' : 'wood');
            if (boxTheme === 'santa') {
                spawnRunawayElves(box);
            } else if (boxTheme === 'ufo') {
                spawnRunawayAliens(box);
            } else if (boxTheme === 'ghost') {
                spawnFlyingSpirits(box);
            } else if (getCurrentScene() === 'skiResort') {
                spawnRunawayYetis(box);
            } else {
                spawnRunawayGoats(box);
            }
            spawnFloatingPop(box.x, popY, `-${penalty}`, 'loss', smashed ? 1.22 : 1.12);

            if (questionBannerEl) {
                questionBannerEl.classList.add('is-wrong');
            }
        }

        updateHud();
    }

    function tryOpenBox() {
        if (state.phase !== 'playing' || state.roundLocked || isRabbitTransitioning()) return;
        const box = findInteractableBox();
        if (!box) return;

        const actor = getActiveActor();
        box.opened = true;
        actor.reachTimer = 0.25;
        resolveBoxAnswer(box, actor, { smashed: false });
    }

    function triggerGameOver() {
        state.phase = 'gameover';
        state.roundLocked = true;
        sfx.gameOver();
        if (questionBannerEl) {
            questionBannerEl.classList.remove('is-correct', 'is-wrong', 'is-extra-credit');
            questionBannerEl.hidden = true;
        }
        if (questionExtraBadgeEl) {
            questionExtraBadgeEl.hidden = true;
        }
        if (countdownEl) {
            countdownEl.hidden = true;
        }
        if (gameoverScoreEl) gameoverScoreEl.textContent = String(state.score);
        if (gameoverCorrectEl) gameoverCorrectEl.textContent = String(state.correctCount * 3);
        if (gameoverWrongEl) gameoverWrongEl.textContent = String(state.wrongCount * 3);
        syncPlayerPortraits();
        openExclusiveDialog(gameoverDialog);
        updateHud();
    }

    function stepSimulation(dt) {
        state.elapsed += dt;

        // Ambient clouds drift across sky
        for (const cloud of state.clouds) {
            cloud.x += cloud.vx * dt;
            if (cloud.x - cloud.w * 0.7 > width + 30) {
                cloud.x = -cloud.w * 0.7 - 20;
            }
        }

        // Countdown phase before the first question begins
        if (state.phase === 'countdown') {
            state.countdownRemaining -= dt;
            const displayNum = Math.max(1, Math.ceil(state.countdownRemaining));
            if (displayNum !== state.countdownLastInt && state.countdownRemaining > 0) {
                state.countdownLastInt = displayNum;
                sfx.tickCountdown(displayNum);
                if (countdownEl) {
                    countdownEl.textContent = String(displayNum);
                    countdownEl.classList.remove('pop-pulse');
                    void countdownEl.offsetWidth;
                    countdownEl.classList.add('pop-pulse');
                }
            }
            if (state.countdownRemaining <= 0) {
                if (countdownEl) {
                    countdownEl.hidden = true;
                }
                state.phase = 'playing';
                updateHud();
                startQuestion();
            }
            return;
        }

        // Update boxes (air -> ground/head-smash -> sliding into pond -> floating -> gradual sinking without fade)
        const activeActor = getActiveActor();
        const isSandyDancing = state.characterId === 'sandy' && Boolean(state.player.danceJumpActive);
        const actorHalfW = isRabbitControlling() ? RABBIT_HALF_W : PLAYER_HALF_W;
        const actorStandingHeight = isRabbitControlling() ? 34 : ((CHARACTERS[state.characterId]?.heightScale ?? 1) > 1 ? 74 : 62);
        const actorHeight = activeActor.knockdownTimer > 0 ? 44 : actorStandingHeight;
        for (const box of state.boxes) {
            if (box.pondPhase === 'air') {
                box.airAge = (box.airAge || 0) + dt;
                const growT = Math.min(1, box.airAge / 0.85);
                box.scale = 0.24 + 0.76 * (growT * growT * (3 - 2 * growT));

                box.x += (box.targetX - box.x) * Math.min(1, dt * 6);
                box.vy = Math.min(240, box.vy + 210 * dt);
                box.y += box.vy * dt;
                box.groundY = groundHeightAt(groundY, box.x);

                // Check head-smash collision against the controlled character
                if (
                    state.phase === 'playing' &&
                    !isRabbitTransitioning() &&
                    box.vy > 0 &&
                    (box.scale ?? 1) >= 0.5
                ) {
                    const actorTopY = activeActor.y - actorHeight;
                    if (
                        Math.abs(box.x - activeActor.x) < BOX_HALF_W * 0.85 + actorHalfW &&
                        box.y >= actorTopY &&
                        box.y - BOX_H <= activeActor.y - 6
                    ) {
                        box.smashed = true;
                        sfx.smash();
                        spawnBoxPieces(box);
                        if (box.isCorrect) {
                            activeActor.squash = 0.12;
                            if (activeActor.onGround && !isSandyDancing) {
                                activeActor.vy = -220;
                                activeActor.onGround = false;
                            }
                            if (!state.roundLocked) {
                                resolveBoxAnswer(box, activeActor, { smashed: true, safeSmash: true });
                            }
                            activeActor.happyTimer = Math.max(activeActor.happyTimer, 1.45);
                        } else if (isSandyDancing) {
                            activeActor.squash = 0.09;
                            if (!state.roundLocked) {
                                resolveBoxAnswer(box, activeActor, { smashed: true, safeSmash: true });
                            }
                        } else {
                            if (activeActor.knockdownTimer <= 0) {
                                activeActor.knockdownTimer = KNOCKDOWN_DURATION;
                                activeActor.vx = 0;
                            }
                            activeActor.squash = -0.14;
                            if (!state.roundLocked) {
                                resolveBoxAnswer(box, activeActor, { smashed: true });
                            }
                        }
                        continue;
                    }
                }

                if (box.y >= box.groundY) {
                    box.y = box.groundY;
                    box.vy = 0;
                    box.scale = 1;
                    box.landed = true;
                    box.pondPhase = 'ground';
                    box.landAnimAge = 0;
                    box.landAnimDuration = 0.68;
                    box.landDir = box.id % 2 === 0 ? 1 : -1;
                }
            } else if (box.pondPhase === 'ground') {
                const dur = box.landAnimDuration || 0.68;
                if (typeof box.landAnimAge === 'number' && box.landAnimAge < dur) {
                    box.landAnimAge = Math.min(dur, box.landAnimAge + dt);
                }
                if (
                    isSandyDancing &&
                    !state.player.onGround &&
                    !state.roundLocked &&
                    !box.opened &&
                    !box.smashed &&
                    Math.abs(box.x - activeActor.x) < BOX_HALF_W + actorHalfW + 2 &&
                    activeActor.y >= box.y - BOX_H - 4 &&
                    activeActor.y - actorStandingHeight <= box.y
                ) {
                    box.smashed = true;
                    sfx.smash();
                    spawnBoxPieces(box);
                    activeActor.squash = 0.09;
                    resolveBoxAnswer(box, activeActor, { smashed: true, safeSmash: true });
                }
            } else if (box.pondPhase === 'fading') {
                box.vy *= Math.pow(0.15, dt);
                box.y += box.vy * dt;
                box.alpha = Math.max(0, (box.alpha ?? 1) - dt * 1.9);
            } else if (box.pondPhase === 'sliding') {
                box.x = Math.max(playLeft + 26, Math.min(playRight - 26, box.x + box.slideVx * dt));
                box.y += box.slideVy * dt;
                box.lowRestDepth = box.lowRestDepth || (18 + Math.random() * 4);
                box.sinkDepth = Math.min(box.lowRestDepth, (box.sinkDepth ?? 12) + dt * 5);
                if (box.y >= box.pondTargetY) {
                    box.y = box.pondTargetY;
                    box.opened = false;
                    box.pondPhase = 'sinking';
                    box.sinkStage = box.sinkDepth >= box.lowRestDepth ? 'resting' : 'initial';
                    box.lowRestTimer = 0;
                    box.lowRestDuration = 10 + Math.random() * 4;
                    box.driftVx = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 5);
                }
            } else if (box.pondPhase === 'floating') {
                box.floatAge += dt;
                box.x += box.driftVx * dt;
                if (box.x < playLeft + 30) {
                    box.x = playLeft + 30;
                    box.driftVx = Math.abs(box.driftVx);
                } else if (box.x > playRight - 30) {
                    box.x = playRight - 30;
                    box.driftVx = -Math.abs(box.driftVx);
                }
                if (box.floatAge > 36) {
                    box.pondPhase = 'sinking';
                    box.sinkStage = 'final';
                    box.sinkDepth = 0;
                }
            } else if (box.pondPhase === 'sinking') {
                if (box.sinkStage === 'initial') {
                    box.sinkDepth = (box.sinkDepth || 0) + dt * 15;
                    const restDepth = box.lowRestDepth || 19;
                    if (box.sinkDepth >= restDepth) {
                        box.sinkDepth = restDepth;
                        box.sinkStage = 'resting';
                        box.lowRestTimer = 0;
                    }
                } else if (box.sinkStage === 'resting') {
                    box.x += (box.driftVx || 0) * dt;
                    if (box.x < playLeft + 30) {
                        box.x = playLeft + 30;
                        box.driftVx = Math.abs(box.driftVx || 4);
                    } else if (box.x > playRight - 30) {
                        box.x = playRight - 30;
                        box.driftVx = -Math.abs(box.driftVx || 4);
                    }
                    box.lowRestTimer = (box.lowRestTimer || 0) + dt;
                    if (box.lowRestTimer >= (box.lowRestDuration || 12)) {
                        box.sinkStage = 'final';
                    }
                } else {
                    box.sinkDepth = (box.sinkDepth || 0) + dt * 13;
                }
            }
        }
        // Overcrowding triggers final sink on oldest boxes resting low in the water
        const restingBoxes = state.boxes.filter((b) => b.pondPhase === 'sinking' && b.sinkStage === 'resting');
        if (restingBoxes.length > MAX_FLOATING_BOXES) {
            const excess = restingBoxes.length - MAX_FLOATING_BOXES;
            for (let i = 0; i < excess; i++) {
                restingBoxes[i].sinkStage = 'final';
            }
        }
        state.boxes = state.boxes.filter(
            (b) =>
                !b.smashed &&
                !(b.pondPhase === 'fading' && (b.alpha ?? 1) <= 0.02) &&
                !(b.pondPhase === 'sinking' && b.sinkDepth >= 78)
        );

        // Update broken wooden crate pieces (air -> ground -> sliding into pond -> floating -> gradual sinking)
        for (const piece of state.boxPieces) {
            if (piece.pondPhase === 'air') {
                piece.vy += 690 * dt;
                piece.x = Math.max(playLeft + 12, Math.min(playRight - 12, piece.x + piece.vx * dt));
                piece.y += piece.vy * dt;
                piece.rot += piece.vRot * dt;
                const floorY = groundHeightAt(groundY, piece.x) - 5;
                if (piece.y >= floorY) {
                    piece.y = floorY;
                    if (Math.abs(piece.vy) > 95) {
                        piece.vy = -piece.vy * 0.34;
                        piece.vx *= 0.62;
                    } else {
                        piece.vy = 0;
                        piece.vx = 0;
                        piece.vRot = 0;
                        piece.landed = true;
                        piece.pondPhase = 'ground';
                    }
                }
            } else if (piece.pondPhase === 'sliding') {
                piece.x = Math.max(playLeft + 14, Math.min(playRight - 14, piece.x + piece.slideVx * dt));
                piece.y += piece.slideVy * dt;
                if (piece.y >= piece.pondTargetY) {
                    piece.y = piece.pondTargetY;
                    piece.pondPhase = 'floating';
                    piece.floatAge = 0;
                    piece.sinkDepth = Math.max(7, piece.sinkDepth || 7);
                    piece.driftVx = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 5);
                }
            } else if (piece.pondPhase === 'floating') {
                piece.floatAge += dt;
                piece.x += piece.driftVx * dt;
                if (piece.x < playLeft + 16) {
                    piece.x = playLeft + 16;
                    piece.driftVx = Math.abs(piece.driftVx);
                } else if (piece.x > playRight - 16) {
                    piece.x = playRight - 16;
                    piece.driftVx = -Math.abs(piece.driftVx);
                }
                if (piece.floatAge > 35) {
                    piece.pondPhase = 'sinking';
                    piece.sinkDepth = Math.max(7, piece.sinkDepth || 7);
                }
            } else if (piece.pondPhase === 'sinking') {
                piece.sinkDepth = (piece.sinkDepth || 0) + dt * 14;
            }
        }
        const floatingPieces = state.boxPieces.filter((p) => p.pondPhase === 'floating');
        if (floatingPieces.length > MAX_FLOATING_PIECES) {
            const excess = floatingPieces.length - MAX_FLOATING_PIECES;
            for (let i = 0; i < excess; i++) {
                floatingPieces[i].pondPhase = 'sinking';
                floatingPieces[i].sinkDepth = Math.max(7, floatingPieces[i].sinkDepth || 7);
            }
        }
        state.boxPieces = state.boxPieces.filter((p) => !(p.pondPhase === 'sinking' && p.sinkDepth >= 38));

        // Update apples (air -> ground -> sliding half-sunk into pond -> floating -> gradual sinking without fade)
        for (const apple of state.apples) {
            if (apple.pondPhase === 'air') {
                apple.vy += 680 * dt;
                apple.x = Math.max(playLeft + 12, Math.min(playRight - 12, apple.x + apple.vx * dt));
                apple.y += apple.vy * dt;
                apple.rot += apple.vRot * dt;
                const floorY = groundHeightAt(groundY, apple.x) - 6;
                if (apple.y >= floorY) {
                    apple.y = floorY;
                    if (Math.abs(apple.vy) > 95) {
                        apple.vy = -apple.vy * 0.32;
                        apple.vx *= 0.65;
                    } else {
                        apple.vy = 0;
                        apple.vx = 0;
                        apple.landed = true;
                        apple.pondPhase = 'ground';
                    }
                }
            } else if (apple.pondPhase === 'sliding') {
                apple.x = Math.max(playLeft + 14, Math.min(playRight - 14, apple.x + apple.slideVx * dt));
                apple.y += apple.slideVy * dt;
                if (apple.y >= apple.pondTargetY) {
                    apple.y = apple.pondTargetY;
                    apple.pondPhase = 'floating';
                    apple.floatAge = 0;
                    apple.sinkDepth = Math.max(6, apple.sinkDepth || 6);
                    apple.driftVx = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 5);
                }
            } else if (apple.pondPhase === 'floating') {
                apple.floatAge += dt;
                apple.x += apple.driftVx * dt;
                if (apple.x < playLeft + 16) {
                    apple.x = playLeft + 16;
                    apple.driftVx = Math.abs(apple.driftVx);
                } else if (apple.x > playRight - 16) {
                    apple.x = playRight - 16;
                    apple.driftVx = -Math.abs(apple.driftVx);
                }
                if (apple.floatAge > 34) {
                    apple.pondPhase = 'sinking';
                    apple.sinkDepth = Math.max(6, apple.sinkDepth || 6);
                }
            } else if (apple.pondPhase === 'sky') {
                apple.skyAge = (apple.skyAge || 0) + dt;
                apple.vx *= Math.pow(0.28, dt);
                const swayVx = Math.sin(apple.skyAge * (apple.swayFreq || 2.8) + apple.seed) * (apple.swayAmp || 26);
                apple.x += (apple.vx + swayVx) * dt;
                const targetVy = -(apple.riseSpeed || 145);
                apple.vy += (targetVy - apple.vy) * Math.min(1, dt * 1.8);
                apple.y += apple.vy * dt;
                apple.rot += apple.vRot * dt;
                if (apple.y < 70) {
                    apple.alpha = Math.max(0, (apple.y + 30) / 100);
                }
            } else if (apple.pondPhase === 'sinking') {
                apple.sinkDepth = (apple.sinkDepth || 0) + dt * 12;
            }
        }
        // Overcrowding triggers gradual sinking on oldest floating apples
        const floatingApples = state.apples.filter((a) => a.pondPhase === 'floating');
        if (floatingApples.length > MAX_FLOATING_APPLES) {
            const excess = floatingApples.length - MAX_FLOATING_APPLES;
            for (let i = 0; i < excess; i++) {
                floatingApples[i].pondPhase = 'sinking';
                floatingApples[i].sinkDepth = Math.max(6, floatingApples[i].sinkDepth || 6);
            }
        }
        state.apples = state.apples.filter(
            (a) =>
                !(a.pondPhase === 'sinking' && a.sinkDepth >= 38) &&
                !(a.pondPhase === 'sky' && (a.y < -36 || (a.alpha ?? 1) <= 0.02))
        );

        // Update runaway elves & goats ducking toward the nearest tree edge
        const { leftTreeEdge, rightTreeEdge } = getTreeBounds(width);
        const stepEscapingRunners = (list, cycleRate) => {
            for (const runner of list) {
                if (runner.phase === 'air') {
                    runner.vy += 680 * dt;
                    runner.x += runner.vx * dt;
                    runner.y += runner.vy * dt;
                    const floorY = groundHeightAt(groundY, runner.x);
                    if (runner.y >= floorY) {
                        runner.y = floorY;
                        runner.vy = 0;
                        runner.phase = 'running';
                    }
                } else {
                    runner.x += runner.dir * runner.runSpeed * dt;
                    runner.y = groundHeightAt(groundY, runner.x);
                    runner.runCycle += dt * cycleRate;
                }
                if (runner.dir < 0 && runner.x < leftTreeEdge + 8) {
                    runner.alpha = Math.max(0, (runner.x - 42) / Math.max(20, leftTreeEdge - 34));
                } else if (runner.dir > 0 && runner.x > rightTreeEdge - 8) {
                    runner.alpha = Math.max(0, (width - 42 - runner.x) / Math.max(20, width - 34 - rightTreeEdge));
                }
            }
            return list.filter((r) => r.x >= 42 && r.x <= width - 42 && r.alpha > 0.02);
        };
        state.elves = stepEscapingRunners(state.elves, 18);
        state.goats = stepEscapingRunners(state.goats, 16);
        state.yetis = stepEscapingRunners(state.yetis, 15.5);
        state.aliens = stepEscapingRunners(state.aliens, 20);

        // Update flying spirits escaping from wrong Ghost boxes
        for (const sp of state.spirits) {
            sp.age += dt;
            sp.x += sp.dir * sp.speed * dt;
            sp.y += (sp.baseVy + Math.sin(sp.age * 7 + sp.seed) * 75) * dt;
            sp.y = Math.max(48, sp.y);
            if (sp.dir < 0 && sp.x < leftTreeEdge + 24) {
                sp.alpha = Math.max(0, (sp.x - 24) / Math.max(24, leftTreeEdge));
            } else if (sp.dir > 0 && sp.x > rightTreeEdge - 24) {
                sp.alpha = Math.max(0, (width - 24 - sp.x) / Math.max(24, width - rightTreeEdge));
            }
        }
        state.spirits = state.spirits.filter(
            (s) => s.x >= 24 && s.x <= width - 24 && s.alpha > 0.02
        );

        // Floating score pops
        for (const pop of state.pops) {
            pop.y += pop.vy * dt;
            pop.age += dt;
        }
        state.pops = state.pops.filter((p) => p.age < p.maxLife);

        for (const c of state.confetti) {
            c.vy += 320 * dt;
            c.x += c.vx * dt;
            c.y += c.vy * dt;
            c.life -= dt;
        }
        state.confetti = state.confetti.filter((c) => c.life > 0);

        if (state.phase !== 'playing') {
            return;
        }

        // Smooth 30-second Day/Night cycle & countdown timer
        state.dayCycleTime += dt;
        state.nightFactor = computeNightFactor(state.dayCycleTime);
        state.timeLeft = Math.max(0, state.timeLeft - dt);
        updateHud();
        if (state.timeLeft <= 0) {
            triggerGameOver();
            return;
        }

        const solidBoxes = state.boxes.filter((b) => !b.smashed && b.pondPhase === 'ground');
        stepCharactersAndPhysics(dt, solidBoxes);

        // Carrier (Airplane by day; 75% Helicopter, 20% Santa sleigh (or UFO on beach), 5% Ghost by night) dropping boxes
        if (state.plane && state.plane.active) {
            const pl = state.plane;
            pl.x += pl.dir * pl.speed * dt;
            const tailOff = pl.kind === 'santa' ? 38 : (pl.kind === 'plane' ? 32 : (pl.kind === 'helicopter' ? 16 : (pl.kind === 'ufo' ? 0 : 10)));
            const tailX = pl.x - pl.dir * tailOff;
            for (const p of pl.payloads) {
                if (p.dropped) continue;
                const reached = pl.dir > 0 ? tailX >= p.targetX : tailX <= p.targetX;
                if (reached) {
                    p.dropped = true;
                    sfx.dropBox();
                    const siblingXs = state.boxes
                        .filter((other) => other.pondPhase === 'air' || other.pondPhase === 'ground')
                        .map((other) => other.targetX);
                    const dropTargetX = resolveNonOverlappingBoxX(p.targetX, siblingXs);
                    state.boxes.push({
                        id: boxSeq++,
                        x: tailX,
                        targetX: dropTargetX,
                        y: pl.y + 4,
                        vy: 36,
                        groundY: groundHeightAt(groundY, dropTargetX),
                        value: p.value,
                        isCorrect: p.isCorrect,
                        fromSanta: Boolean(pl.fromSanta),
                        boxTheme: pl.boxTheme || 'wood',
                        landed: false,
                        opened: false,
                        canOpen: false,
                        pondPhase: 'air',
                        scale: 0.25,
                        airAge: 0,
                        floatAge: 0,
                        sinkDepth: 0,
                        pondTargetY: 0,
                        slideVx: 0,
                        slideVy: 0,
                        driftVx: 0,
                        alpha: 1,
                    });
                }
            }
            if ((pl.dir > 0 && pl.x >= pl.endX) || (pl.dir < 0 && pl.x <= pl.endX)) {
                pl.active = false;
                state.plane = null;
            }
        }

        // Highlight whichever single unopened box the active character can open right now
        const activeInteractable = !state.roundLocked ? findInteractableBox() : null;
        for (const box of state.boxes) {
            box.canOpen = box === activeInteractable;
        }

        // Advance to next question smoothly after answering
        if (state.roundLocked && state.nextQuestionTimer > 0) {
            state.nextQuestionTimer -= dt;
            if (state.nextQuestionTimer <= 0) {
                state.nextQuestionTimer = 0;
                startQuestion();
            }
        }
    }

    function stepPlatformerBody(body, cfg, solidBoxes, moveDir, wantJump, phaseProp, phaseSpeed, dt) {
        if (moveDir !== 0) {
            body.facing = moveDir;
            body.vx = moveDir * cfg.speed;
            if (body.onGround) {
                body[phaseProp] += dt * phaseSpeed;
            }
        } else {
            body.vx *= Math.pow(0.0015, dt);
            if (Math.abs(body.vx) < 2) body.vx = 0;
        }

        if (wantJump && body.onGround) {
            body.vy = cfg.jumpVel;
            body.onGround = false;
            body.squash = 0.08;
            sfx.jump();
        }

        const prevX = body.x;
        const prevY = body.y;
        body.x += body.vx * dt;
        body.x = Math.max(cfg.minX, Math.min(cfg.maxX, body.x));

        // Solid horizontal collision with landed ground boxes (must jump over them to pass!)
        const minGap = cfg.halfW + BOX_HALF_W;
        for (const box of solidBoxes) {
            const topY = box.y - BOX_H;
            if (prevY > topY + 8 && Math.abs(body.x - box.x) < minGap) {
                body.x = prevX <= box.x ? box.x - minGap : box.x + minGap;
                body.x = Math.max(cfg.minX, Math.min(cfg.maxX, body.x));
                body.vx = 0;
            }
        }

        const gFloor = groundHeightAt(groundY, body.x);
        if (!body.onGround) {
            body.vy += 1280 * dt;
            body.y += body.vy * dt;
            let landedSurface = null;
            if (body.vy >= 0) {
                for (const box of solidBoxes) {
                    const topY = box.y - BOX_H;
                    if (
                        Math.abs(body.x - box.x) < cfg.halfW + BOX_HALF_W - 4 &&
                        prevY <= topY + 10 &&
                        body.y >= topY
                    ) {
                        if (landedSurface === null || topY < landedSurface) {
                            landedSurface = topY;
                        }
                    }
                }
            }
            if (landedSurface !== null) {
                body.y = landedSurface;
                body.vy = 0;
                body.onGround = true;
                body.squash = -0.06;
            } else if (body.y >= gFloor) {
                body.y = gFloor;
                body.vy = 0;
                body.onGround = true;
                body.squash = -0.07;
            }
        } else {
            let supportedByBox = false;
            for (const box of solidBoxes) {
                const topY = box.y - BOX_H;
                if (Math.abs(body.x - box.x) < cfg.halfW + BOX_HALF_W - 4 && Math.abs(prevY - topY) <= 4) {
                    body.y = topY;
                    supportedByBox = true;
                    break;
                }
            }
            if (!supportedByBox) {
                if (prevY < gFloor - 8) {
                    body.onGround = false;
                } else {
                    body.y = gFloor;
                }
            }
        }
        body.squash += (0 - body.squash) * Math.min(1, dt * 12);
    }

    function stepCharactersAndPhysics(dt, solidBoxes) {
        const spec = CHARACTERS[state.characterId] || CHARACTERS.helena;
        const ch = state.player;
        const rb = state.rabbit;

        ch.hairPhase += dt * 4.2;
        if (ch.happyTimer > 0) ch.happyTimer = Math.max(0, ch.happyTimer - dt);
        if (ch.hurtTimer > 0) ch.hurtTimer = Math.max(0, ch.hurtTimer - dt);
        if (ch.reachTimer > 0) ch.reachTimer = Math.max(0, ch.reachTimer - dt);
        if (ch.phoneTimer > 0) ch.phoneTimer = Math.max(0, ch.phoneTimer - dt);
        if (ch.knockdownTimer > 0) {
            ch.knockdownTimer = Math.max(0, ch.knockdownTimer - dt);
            ch.phoneTimer = 0;
            ch.phoneHintPending = false;
            ch.phoneHintDelay = 0;
            if (ch.knockdownTimer === 0) ch.squash = -0.05;
        }
        if (ch.phoneHintPending) {
            ch.phoneHintDelay -= dt;
            if (ch.phoneHintDelay <= 0) {
                ch.phoneHintPending = false;
                ch.phoneHintDelay = 0;
                if (!state.roundLocked) {
                    const target = state.boxes.find(
                        (b) => b.isCorrect && b.landed && b.pondPhase === 'ground' && !b.opened
                    );
                    if (target) {
                        target.hintHighlighted = true;
                    }
                }
            }
        }

        if (state.characterId !== 'antonella' || rb.mode === 'inBag') {
            if (ch.danceJumpActive) {
                ch.dancePhase += dt * 11.5;
            }
            const stunned = ch.knockdownTimer > 0;
            if (state.characterId === 'manuel' && stunned) {
                ch.scooterActive = false;
            }

            // Sera walks to/from the left-edge ski rack to equip or remove skiing gear
            if (state.characterId === 'sera' && ch.skiMode !== 'off' && ch.skiMode !== 'skiing') {
                if (stunned) {
                    if (ch.skiMode === 'walkingToEquip' || ch.skiMode === 'equipping') {
                        ch.skiMode = 'off';
                    } else {
                        ch.skiMode = 'skiing';
                    }
                    ch.skiTimer = 0;
                    stepPlatformerBody(
                        ch,
                        { speed: spec.speed, jumpVel: spec.jumpVel, halfW: PLAYER_HALF_W, minX: playLeft, maxX: playRight },
                        solidBoxes,
                        0,
                        false,
                        'walkPhase',
                        11.5,
                        dt
                    );
                    return;
                }

                const skiRackX = playLeft + 4;
                if (ch.skiMode === 'walkingToEquip' || ch.skiMode === 'walkingToRemove') {
                    keys.jumpQueued = false;
                    ch.skiTimer += dt;
                    const dx = skiRackX - ch.x;
                    const moveDir = dx < -1 ? -1 : dx > 1 ? 1 : 0;
                    let autoJump = false;
                    if (moveDir < 0 && ch.onGround) {
                        for (const box of solidBoxes) {
                            const gap = ch.x - box.x;
                            if (gap > 0 && gap < PLAYER_HALF_W + BOX_HALF_W + 46) {
                                autoJump = true;
                                break;
                            }
                        }
                    }
                    const walkSpeed = ch.skiMode === 'walkingToRemove' ? (spec.skiSpeed || 360) : spec.speed;
                    stepPlatformerBody(
                        ch,
                        { speed: walkSpeed, jumpVel: spec.jumpVel, halfW: PLAYER_HALF_W, minX: playLeft, maxX: playRight },
                        solidBoxes,
                        moveDir,
                        autoJump,
                        'walkPhase',
                        11.5,
                        dt
                    );
                    if (Math.abs(ch.x - skiRackX) <= 8 || ch.skiTimer > 3.2) {
                        ch.skiMode = ch.skiMode === 'walkingToEquip' ? 'equipping' : 'removing';
                        ch.skiTimer = 0.4;
                        ch.facing = -1;
                        ch.vx = 0;
                        ch.squash = -0.06;
                    }
                    return;
                }

                if (ch.skiMode === 'equipping' || ch.skiMode === 'removing') {
                    keys.jumpQueued = false;
                    ch.skiTimer -= dt;
                    stepPlatformerBody(
                        ch,
                        { speed: spec.speed, jumpVel: spec.jumpVel, halfW: PLAYER_HALF_W, minX: playLeft, maxX: playRight },
                        solidBoxes,
                        0,
                        false,
                        'walkPhase',
                        11.5,
                        dt
                    );
                    if (ch.skiTimer <= 0) {
                        const finishEquip = ch.skiMode === 'equipping';
                        ch.skiMode = finishEquip ? 'skiing' : 'off';
                        ch.skiTimer = 0;
                        ch.facing = 1;
                        ch.squash = finishEquip ? 0.1 : 0.08;
                        if (finishEquip) {
                            sfx.jump();
                        } else {
                            sfx.tickCountdown(2);
                        }
                    }
                    return;
                }
            }

            const moveDir = stunned ? 0 : (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
            const wantJump = !stunned && (keys.up || keys.jumpQueued);
            keys.jumpQueued = false;
            const activeSpeed =
                state.characterId === 'manuel' && ch.scooterActive
                    ? (spec.scooterSpeed || 372)
                    : (state.characterId === 'sera' && ch.skiMode === 'skiing'
                        ? (spec.skiSpeed || 360)
                        : spec.speed);
            stepPlatformerBody(
                ch,
                { speed: activeSpeed, jumpVel: spec.jumpVel, halfW: PLAYER_HALF_W, minX: playLeft, maxX: playRight },
                solidBoxes,
                moveDir,
                wantJump,
                'walkPhase',
                11.5,
                dt
            );
            if (ch.onGround && ch.danceJumpActive) {
                ch.danceJumpActive = false;
                ch.dancePhase = 0;
            }
            return;
        }

        const parkLeftX = playLeft + 2;
        rb.earPhase += dt * 5.0;
        if (rb.happyTimer > 0) rb.happyTimer = Math.max(0, rb.happyTimer - dt);
        if (rb.hurtTimer > 0) rb.hurtTimer = Math.max(0, rb.hurtTimer - dt);
        if (rb.reachTimer > 0) rb.reachTimer = Math.max(0, rb.reachTimer - dt);
        if (rb.knockdownTimer > 0) {
            rb.knockdownTimer = Math.max(0, rb.knockdownTimer - dt);
            if (rb.knockdownTimer === 0) rb.squash = -0.05;
        }

        if (rb.mode === 'antonellaReturning') {
            keys.jumpQueued = false;
            rb.transitionTimer += dt;
            const dx = parkLeftX - ch.x;
            const moveDir = dx < -1 ? -1 : dx > 1 ? 1 : 0;
            let autoJump = false;
            if (moveDir < 0 && ch.onGround) {
                for (const box of solidBoxes) {
                    if (
                        box.x < ch.x &&
                        ch.x - box.x < BOX_HALF_W + PLAYER_HALF_W + 34 &&
                        ch.y > box.y - BOX_H + 6
                    ) {
                        autoJump = true;
                        break;
                    }
                }
            }
            stepPlatformerBody(
                ch,
                { speed: 290, jumpVel: spec.jumpVel, halfW: PLAYER_HALF_W, minX: playLeft, maxX: playRight },
                solidBoxes,
                moveDir,
                autoJump,
                'walkPhase',
                12.5,
                dt
            );
            if ((Math.abs(ch.x - parkLeftX) <= 3 && ch.onGround) || rb.transitionTimer > 4.5) {
                ch.x = parkLeftX;
                ch.y = groundHeightAt(groundY, ch.x);
                ch.vx = 0;
                ch.vy = 0;
                ch.onGround = true;
                ch.facing = 1;

                const startX = -26;
                const startY = groundHeightAt(groundY, 0);
                let landX = Math.min(playRight - 20, parkLeftX + 60);
                let landY = groundHeightAt(groundY, landX);
                for (const box of solidBoxes) {
                    if (Math.abs(landX - box.x) < BOX_HALF_W + RABBIT_HALF_W + 4) {
                        landX = box.x;
                        landY = box.y - BOX_H;
                        break;
                    }
                }

                rb.mode = 'jumpingOut';
                rb.arcT = 0;
                rb.arcDuration = 0.52;
                rb.arcStartX = startX;
                rb.arcStartY = startY;
                rb.arcEndX = landX;
                rb.arcEndY = landY;
                rb.x = startX;
                rb.y = startY;
                rb.facing = 1;
                rb.onGround = false;
                rb.hopPhase = 0;
                sfx.jump();
            }
        } else if (rb.mode === 'jumpingOut') {
            keys.jumpQueued = false;
            ch.x = parkLeftX;
            ch.y = groundHeightAt(groundY, ch.x);
            ch.facing = 1;
            rb.hopPhase += dt * 19;
            rb.arcT += dt / rb.arcDuration;
            const t = Math.min(1, rb.arcT);
            rb.x = rb.arcStartX + (rb.arcEndX - rb.arcStartX) * t;
            const groundHere = groundHeightAt(groundY, Math.max(0, rb.x));
            const targetGround = t > 0.7 ? rb.arcEndY : groundHere;
            rb.y = groundHere + (targetGround - groundHere) * Math.max(0, (t - 0.7) / 0.3) - Math.abs(Math.sin(t * Math.PI * 3)) * 18;
            if (t >= 1) {
                rb.x = rb.arcEndX;
                rb.y = rb.arcEndY;
                rb.vx = 0;
                rb.vy = 0;
                rb.onGround = true;
                rb.squash = -0.12;
                rb.mode = 'playing';
            }
        } else if (rb.mode === 'playing') {
            ch.x = parkLeftX;
            ch.y = groundHeightAt(groundY, ch.x);
            ch.facing = 1;
            const stunned = rb.knockdownTimer > 0;
            const moveDir = stunned ? 0 : (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
            const wantJump = !stunned && (keys.up || keys.jumpQueued);
            keys.jumpQueued = false;
            stepPlatformerBody(
                rb,
                { speed: 385, jumpVel: -545, halfW: RABBIT_HALF_W, minX: playLeft + 20, maxX: playRight },
                solidBoxes,
                moveDir,
                wantJump,
                'hopPhase',
                20.0,
                dt
            );
        } else if (rb.mode === 'returningToBag') {
            keys.jumpQueued = false;
            ch.x = parkLeftX;
            ch.y = groundHeightAt(groundY, ch.x);
            ch.facing = 1;
            rb.transitionTimer += dt;
            const exitEdgeX = parkLeftX + 10;
            const dx = exitEdgeX - rb.x;
            const moveDir = dx < -1 ? -1 : dx > 1 ? 1 : 0;
            let autoJump = false;
            if (moveDir < 0 && rb.onGround) {
                for (const box of solidBoxes) {
                    if (
                        box.x < rb.x &&
                        rb.x - box.x < BOX_HALF_W + RABBIT_HALF_W + 34 &&
                        rb.y > box.y - BOX_H + 6
                    ) {
                        autoJump = true;
                        break;
                    }
                }
            }
            stepPlatformerBody(
                rb,
                { speed: 400, jumpVel: -545, halfW: RABBIT_HALF_W, minX: playLeft + 8, maxX: playRight },
                solidBoxes,
                moveDir,
                autoJump,
                'hopPhase',
                20.5,
                dt
            );
            if ((Math.abs(rb.x - exitEdgeX) <= 10 && rb.onGround) || rb.x <= ch.x + 18 || rb.transitionTimer > 4.5) {
                rb.mode = 'hoppingIn';
                rb.arcT = 0;
                rb.arcDuration = 0.42;
                rb.arcStartX = rb.x;
                rb.arcStartY = rb.y;
                rb.arcEndX = -32;
                rb.arcEndY = groundHeightAt(groundY, 0);
                rb.facing = -1;
                rb.onGround = false;
                sfx.jump();
            }
        } else if (rb.mode === 'hoppingIn') {
            keys.jumpQueued = false;
            ch.x = parkLeftX;
            ch.y = groundHeightAt(groundY, ch.x);
            ch.facing = 1;
            rb.hopPhase += dt * 19;
            rb.arcT += dt / rb.arcDuration;
            const t = Math.min(1, rb.arcT);
            rb.x = rb.arcStartX + (rb.arcEndX - rb.arcStartX) * t;
            rb.y = groundHeightAt(groundY, Math.max(0, rb.x)) - Math.abs(Math.sin(t * Math.PI * 2.5)) * 16;
            if (t >= 1) {
                rb.mode = 'inBag';
                rb.vx = 0;
                rb.vy = 0;
                rb.onGround = true;
                ch.facing = 1;
                ch.squash = -0.05;
            }
        }
    }

    function renderFrame() {
        const scene = getCurrentScene();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        // Sky gradient, twinkling night stars, setting sun / rising moon, & clouds
        drawSkyAndStars(ctx, width, groundY, state.elapsed, state.nightFactor, scene);
        drawCelestialBodies(ctx, width, groundY, state.elapsed, state.nightFactor);
        for (const cloud of state.clouds) {
            drawCloud(ctx, cloud, state.nightFactor);
        }

        // Pond water / ocean surf layer at bottom of park or beach
        drawPondWater(ctx, width, height, groundY, state.elapsed, state.nightFactor, scene);

        // Grass bank or beach sand strip, runaway elves & goats ducking behind trees/palms, + edge trees
        drawGrassStrip(ctx, width, groundY, state.elapsed, scene);
        for (const elf of state.elves) {
            drawElf(ctx, elf, state.elapsed);
        }
        for (const goat of state.goats) {
            drawGoat(ctx, goat, state.elapsed);
        }
        for (const yeti of state.yetis) {
            drawYeti(ctx, yeti, state.elapsed);
        }
        for (const alien of state.aliens) {
            drawAlien(ctx, alien, state.elapsed);
        }
        const seraHasRackSkis = !(
            state.characterId === 'sera' &&
            (state.player.skiMode === 'skiing' || state.player.skiMode === 'walkingToRemove' || state.player.skiMode === 'removing')
        );
        drawParkEdgeTrees(ctx, width, groundY, state.elapsed, scene, state.nightFactor, { showRackSkis: seraHasRackSkis });

        // Active boxes (including smooth midair fades), broken pieces & apples in air or on grass
        for (const box of state.boxes) {
            if (box.pondPhase === 'air' || box.pondPhase === 'ground' || box.pondPhase === 'fading') {
                drawWoodenBox(ctx, box, state.elapsed, width);
            }
        }
        for (const piece of state.boxPieces) {
            if (piece.pondPhase === 'air' || piece.pondPhase === 'ground') {
                drawBoxPiece(ctx, piece, state.elapsed);
            }
        }
        for (const apple of state.apples) {
            if (apple.pondPhase === 'air' || apple.pondPhase === 'ground') {
                drawApple(ctx, apple, state.elapsed);
            }
        }

        // Carrier overhead (Airplane by day; Helicopter, Santa sleigh, UFO, or Ghost by night)
        if (state.plane) {
            if (state.plane.kind === 'santa') {
                drawSantaSleigh(ctx, state.plane, state.elapsed);
            } else if (state.plane.kind === 'ufo') {
                drawUfoCarrier(ctx, state.plane, state.elapsed);
            } else if (state.plane.kind === 'helicopter') {
                drawHelicopter(ctx, state.plane, state.elapsed);
            } else if (state.plane.kind === 'ghost') {
                drawGhostCarrier(ctx, state.plane, state.elapsed);
            } else {
                drawAirplane(ctx, state.plane, state.elapsed);
            }
        }

        // Look target tracks active crate or overhead airplane for whichever character is controlled
        const actor = getActiveActor();
        let lookTarget = state.plane;
        let minBoxDist = Infinity;
        for (const box of state.boxes) {
            if (box.pondPhase === 'ground' && !box.opened) {
                const d = Math.hypot(box.x - actor.x, box.y - actor.y);
                if (d < minBoxDist) {
                    minBoxDist = d;
                    lookTarget = box;
                }
            }
        }

        const rabbitOut =
            state.characterId === 'antonella' &&
            state.rabbit.mode !== 'inBag' &&
            state.rabbit.mode !== 'antonellaReturning';

        drawGirlCharacter(ctx, state.characterId, state.player, {
            groundY: groundHeightAt(groundY, state.player.x),
            lookTarget: rabbitOut ? null : lookTarget,
            bagOpen: rabbitOut,
        });

        if (rabbitOut) {
            drawWhiteRabbit(ctx, state.rabbit, {
                groundY: groundHeightAt(groundY, Math.max(0, state.rabbit.x)),
                lookTarget,
                scale: 1,
                hideGroundShadow: state.rabbit.x < 4,
            });
        }

        // Cartoon rotating dizzy stars orbit around fallen head just before standing back up
        const girlKd = getKnockdownState(state.player.knockdownTimer);
        if (girlKd.starsAlpha > 0.01) {
            const anchor = getGirlHeadAnchor(state.characterId, state.player);
            drawDizzyStars(ctx, anchor.x, anchor.headTopY, state.elapsed, girlKd.starsAlpha);
        }
        if (rabbitOut) {
            const rabbitKd = getKnockdownState(state.rabbit.knockdownTimer);
            if (rabbitKd.starsAlpha > 0.01) {
                const anchor = getRabbitHeadAnchor(state.rabbit);
                drawDizzyStars(ctx, anchor.x, anchor.headTopY, state.elapsed, rabbitKd.starsAlpha);
            }
        }

        // Pond items (sliding over grass bank + floating/sinking in water), depth-sorted so lower-on-screen items draw cleanly on top
        const pondItems = [];
        for (const box of state.boxes) {
            if (box.pondPhase === 'sliding' || box.pondPhase === 'floating' || box.pondPhase === 'sinking') {
                const sortY = box.pondPhase === 'sliding' ? box.y : box.y - 11;
                pondItems.push({ kind: 'box', sortY, id: box.id, item: box });
            }
        }
        for (const piece of state.boxPieces) {
            if (piece.pondPhase === 'sliding' || piece.pondPhase === 'floating' || piece.pondPhase === 'sinking') {
                const sortY = piece.pondPhase === 'sliding' ? piece.y + 6 : piece.y + 2;
                pondItems.push({ kind: 'piece', sortY, id: piece.id + 200000, item: piece });
            }
        }
        for (const apple of state.apples) {
            if (apple.pondPhase === 'sliding' || apple.pondPhase === 'floating' || apple.pondPhase === 'sinking') {
                const r = apple.r || 10;
                const sortY = apple.pondPhase === 'sliding' ? apple.y + r : apple.y + r * 0.35;
                pondItems.push({ kind: 'apple', sortY, id: apple.id + 100000, item: apple });
            }
        }
        pondItems.sort((a, b) => (a.sortY - b.sortY) || (a.id - b.id));
        for (const entry of pondItems) {
            if (entry.kind === 'box') {
                drawWoodenBox(ctx, entry.item, state.elapsed, width);
            } else if (entry.kind === 'piece') {
                drawBoxPiece(ctx, entry.item, state.elapsed);
            } else {
                drawApple(ctx, entry.item, state.elapsed);
            }
        }

        // Escaping glowing spirits & rising sky stars from Ghost boxes
        for (const apple of state.apples) {
            if (apple.pondPhase === 'sky') {
                drawApple(ctx, apple, state.elapsed);
            }
        }
        for (const spirit of state.spirits) {
            drawSpirit(ctx, spirit, state.elapsed);
        }

        // Confetti & hero-style green (+10) / red (-15) score pops with radial sparks
        for (const c of state.confetti) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, c.life * 1.4));
            ctx.fillStyle = c.color;
            ctx.fillRect(c.x, c.y, c.size, c.size);
            ctx.restore();
        }
        for (const pop of state.pops) {
            const t = Math.min(1, Math.max(0, pop.age / pop.maxLife));
            const alpha = Math.max(0, 1 - t * t);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.font = `700 ${Math.round(22 * pop.scale)}px "Comfortaa", "Trebuchet MS", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.lineWidth = 4.5;
            ctx.strokeStyle = '#ffffff';
            ctx.strokeText(pop.text, pop.x, pop.y);
            ctx.fillStyle = pop.tone === 'loss' ? '#dc2626' : (pop.tone === 'bonus' ? '#0284c7' : '#15803d');
            ctx.fillText(pop.text, pop.x, pop.y);

            if (pop.tone !== 'loss') {
                const rand = mulberry32(pop.seed);
                const sparkColors = pop.tone === 'bonus'
                    ? ['#0284c7', '#38bdf8', '#fde047', '#a855f7']
                    : ['#f59e0b', '#22c55e', '#38bdf8', '#f472b6'];
                const sparkCount = 7;
                for (let k = 0; k < sparkCount; k++) {
                    const a = (k / sparkCount) * Math.PI * 2 + rand() * 0.6;
                    const dist = 14 + t * 34;
                    const px = pop.x + Math.cos(a) * dist;
                    const py = pop.y + Math.sin(a) * dist;
                    ctx.fillStyle = sparkColors[k % sparkColors.length];
                    ctx.beginPath();
                    ctx.arc(px, py, 2.7 * (1 - t * 0.5), 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.restore();
        }
    }

    // Bind Character Select buttons
    for (const btn of document.querySelectorAll('[data-select-character]')) {
        btn.addEventListener('click', () => {
            const cid = btn.getAttribute('data-select-character');
            if (cid && CHARACTERS[cid]) {
                state.characterId = cid;
                state.player.danceJumpActive = false;
                state.player.dancePhase = 0;
                state.player.scooterActive = false;
                state.player.phoneTimer = 0;
                state.player.phoneHintPending = false;
                state.player.phoneHintDelay = 0;
                state.player.skiMode = 'off';
                state.player.skiTimer = 0;
                resetRabbitState();
                renderLevelsList();
                syncPlayerPortraits();
                openExclusiveDialog(levelDialog);
            }
        });
    }

    // Level dialog navigation
    levelBackBtn?.addEventListener('click', () => {
        syncPlayerPortraits();
        openExclusiveDialog(playerDialog);
    });
    levelStartBtn?.addEventListener('click', () => {
        beginRoundCountdown();
    });

    // Settings dialog triggers & save
    function openSettingsModal(fromDialog = null) {
        settingsReturnDialog = fromDialog;
        if (state.phase === 'playing' || state.phase === 'countdown') {
            settingsResumePhase = state.phase;
            state.phase = 'paused';
        } else {
            settingsResumePhase = null;
        }
        if (settingsDurationInput instanceof HTMLInputElement) {
            settingsDurationInput.value = String(settings.durationMinutes);
        }
        if (settingsDurationLabel) {
            settingsDurationLabel.textContent = `${settings.durationMinutes} λεπτά`;
        }
        if (settingsBonusCheckbox instanceof HTMLInputElement) {
            settingsBonusCheckbox.checked = settings.bonusTimePer100;
        }
        if (settingsSoundCheckbox instanceof HTMLInputElement) {
            settingsSoundCheckbox.checked = settings.soundEnabled;
        }
        settingsDialog?.showModal();
    }

    for (const btn of document.querySelectorAll('[data-open-settings]')) {
        btn.addEventListener('click', () => {
            const parentDlg = btn.closest('dialog');
            openSettingsModal(parentDlg);
        });
    }

    for (const presetBtn of document.querySelectorAll('[data-duration-preset]')) {
        presetBtn.addEventListener('click', () => {
            const mins = Number(presetBtn.getAttribute('data-duration-preset'));
            if (Number.isFinite(mins) && mins >= 1 && mins <= 10 && settingsDurationInput instanceof HTMLInputElement) {
                settingsDurationInput.value = String(mins);
                if (settingsDurationLabel) {
                    settingsDurationLabel.textContent = `${mins} λεπτά`;
                }
            }
        });
    }

    settingsDurationInput?.addEventListener('input', () => {
        if (settingsDurationLabel && settingsDurationInput instanceof HTMLInputElement) {
            settingsDurationLabel.textContent = `${settingsDurationInput.value} λεπτά`;
        }
    });

    settingsSaveBtn?.addEventListener('click', () => {
        if (settingsDurationInput instanceof HTMLInputElement) {
            const val = Math.max(1, Math.min(10, Math.round(Number(settingsDurationInput.value) || 2)));
            settings.durationMinutes = val;
            if (state.phase === 'menu' || settingsResumePhase === null) {
                state.timeLeft = val * 60;
            }
        }
        if (settingsBonusCheckbox instanceof HTMLInputElement) {
            settings.bonusTimePer100 = settingsBonusCheckbox.checked;
        }
        if (settingsSoundCheckbox instanceof HTMLInputElement) {
            settings.soundEnabled = settingsSoundCheckbox.checked;
        }
        updateHud();
        settingsDialog?.close('save');
    });

    settingsCancelBtn?.addEventListener('click', () => {
        settingsDialog?.close('cancel');
    });

    settingsClearCacheBtn?.addEventListener('click', async () => {
        if (settingsClearCacheBtn instanceof HTMLButtonElement) {
            settingsClearCacheBtn.disabled = true;
            settingsClearCacheBtn.textContent = 'Εκκαθάριση...';
        }
        try {
            if ('caches' in window) {
                const keysList = await caches.keys();
                await Promise.all(keysList.map((k) => caches.delete(k)));
            }
            if ('serviceWorker' in navigator && typeof navigator.serviceWorker.getRegistrations === 'function') {
                const regs = await navigator.serviceWorker.getRegistrations();
                await Promise.all(regs.map((r) => r.unregister()));
            }
            try {
                window.localStorage?.clear();
                window.sessionStorage?.clear();
            } catch {
                // Ignore storage access errors in restricted contexts
            }
            await Promise.allSettled(
                ['./index.html', './style.css', './js/game.js', './js/characters.js', './js/scenery.js', './js/levels.js', './js/sketch.js'].map(
                    (assetPath) => fetch(assetPath, { cache: 'reload' })
                )
            );
        } catch {
            // Fall through to cache-busted reload
        }
        const reloadUrl = new URL(window.location.href);
        reloadUrl.searchParams.set('v', String(Date.now()));
        window.location.replace(reloadUrl.toString());
    });

    settingsDialog?.addEventListener('close', () => {
        settingsDialog.returnValue = '';
        if (settingsResumePhase) {
            state.phase = settingsResumePhase;
            settingsResumePhase = null;
        } else if (settingsReturnDialog instanceof HTMLDialogElement && !settingsReturnDialog.open) {
            settingsReturnDialog.showModal();
        }
        settingsReturnDialog = null;
        updateHud();
    });

    // Help modal logic
    function openHelpModal() {
        keys.left = false;
        keys.right = false;
        keys.up = false;
        keys.jumpQueued = false;
        const spec = CHARACTERS[state.characterId] || CHARACTERS.helena;
        if (helpAntonellaExtraEl instanceof HTMLElement) {
            helpAntonellaExtraEl.hidden = state.characterId !== 'antonella';
        }
        if (helpSandyExtraEl instanceof HTMLElement) {
            helpSandyExtraEl.hidden = state.characterId !== 'sandy';
        }
        if (helpManuelExtraEl instanceof HTMLElement) {
            helpManuelExtraEl.hidden = state.characterId !== 'manuel';
        }
        if (helpMrsNicoleExtraEl instanceof HTMLElement) {
            helpMrsNicoleExtraEl.hidden = state.characterId !== 'mrsNicole';
        }
        if (helpSeraExtraEl instanceof HTMLElement) {
            helpSeraExtraEl.hidden = state.characterId !== 'sera';
        }
        if (helpDialogSubtitleEl) {
            helpDialogSubtitleEl.textContent = `Κουμπιά ελέγχου για: ${spec.name}`;
        }
        if (state.phase === 'playing' || state.phase === 'countdown') {
            helpResumePhase = state.phase;
            state.phase = 'paused';
        } else {
            helpResumePhase = null;
        }
        helpDialog?.showModal();
    }

    helpCloseBtn?.addEventListener('click', () => {
        helpDialog?.close('close');
    });

    helpDialog?.addEventListener('close', () => {
        helpDialog.returnValue = '';
        if (helpResumePhase) {
            state.phase = helpResumePhase;
            helpResumePhase = null;
        }
        updateHud();
    });

    // Fullscreen toggle logic
    function syncFullscreenButton() {
        if (!(hudFullscreenBtn instanceof HTMLButtonElement)) return;
        const isFs = Boolean(document.fullscreenElement);
        hudFullscreenBtn.setAttribute('aria-pressed', isFs ? 'true' : 'false');
        const label = isFs ? 'Έξοδος από πλήρη οθόνη' : 'Πλήρης οθόνη';
        hudFullscreenBtn.setAttribute('aria-label', label);
        hudFullscreenBtn.setAttribute('title', label);
        const enterIcon = hudFullscreenBtn.querySelector('.icon-fs-enter');
        const exitIcon = hudFullscreenBtn.querySelector('.icon-fs-exit');
        if (enterIcon instanceof SVGElement) enterIcon.toggleAttribute('hidden', isFs);
        if (exitIcon instanceof SVGElement) exitIcon.toggleAttribute('hidden', !isFs);
    }

    if (hudFullscreenBtn instanceof HTMLButtonElement) {
        if (!document.fullscreenEnabled) {
            hudFullscreenBtn.hidden = true;
        } else {
            syncFullscreenButton();
            hudFullscreenBtn.addEventListener('click', async () => {
                try {
                    if (document.fullscreenElement) {
                        await document.exitFullscreen();
                    } else {
                        await document.documentElement.requestFullscreen();
                    }
                } catch {
                    // Ignore fullscreen rejection if user or browser policy blocks it
                }
            });
            document.addEventListener('fullscreenchange', () => {
                syncFullscreenButton();
                updatePlayMetrics();
                window.requestAnimationFrame(() => updatePlayMetrics());
            });
        }
    }

    // Orientation rotation sync
    screen.orientation?.addEventListener?.('change', () => {
        updatePlayMetrics();
        window.requestAnimationFrame(() => updatePlayMetrics());
    });

    function returnToHomeMenu() {
        state.phase = 'menu';
        if (questionBannerEl) {
            questionBannerEl.classList.remove('is-correct', 'is-wrong', 'is-extra-credit');
            questionBannerEl.hidden = true;
        }
        if (questionExtraBadgeEl) {
            questionExtraBadgeEl.hidden = true;
        }
        if (countdownEl) {
            countdownEl.hidden = true;
        }
        syncPlayerPortraits();
        openExclusiveDialog(playerDialog);
        updateHud();
    }

    // HUD buttons
    hudHelpBtn?.addEventListener('click', () => openHelpModal());
    hudMenuBtn?.addEventListener('click', () => {
        if (state.phase === 'playing' || state.phase === 'countdown') {
            keys.left = false;
            keys.right = false;
            keys.up = false;
            keys.jumpQueued = false;
            homeConfirmResumePhase = state.phase;
            state.phase = 'paused';
            updateHud();
            confirmHomeDialog?.showModal();
        } else {
            returnToHomeMenu();
        }
    });

    confirmHomeCancelBtn?.addEventListener('click', () => {
        confirmHomeDialog?.close('cancel');
    });
    confirmHomeContinueBtn?.addEventListener('click', () => {
        confirmHomeDialog?.close('continue');
    });
    confirmHomeDialog?.addEventListener('close', () => {
        const action = confirmHomeDialog.returnValue;
        confirmHomeDialog.returnValue = '';
        if (action === 'continue') {
            homeConfirmResumePhase = null;
            returnToHomeMenu();
        } else if (homeConfirmResumePhase) {
            state.phase = homeConfirmResumePhase;
            homeConfirmResumePhase = null;
            updateHud();
        }
    });

    // Game over actions
    gameoverPlayAgainBtn?.addEventListener('click', () => {
        beginRoundCountdown();
    });
    gameoverChangeBtn?.addEventListener('click', () => {
        state.phase = 'menu';
        syncPlayerPortraits();
        openExclusiveDialog(playerDialog);
        updateHud();
    });

    // Reset returnValue on menu dialogs too
    for (const d of [playerDialog, levelDialog, gameoverDialog]) {
        d?.addEventListener('close', () => {
            d.returnValue = '';
        });
    }

    // Keyboard controls (use event.code for layout-independent KeyA)
    window.addEventListener('keydown', (event) => {
        if (document.querySelector('dialog[open]')) return;
        if (event.code === 'ArrowLeft') {
            keys.left = true;
            event.preventDefault();
        } else if (event.code === 'ArrowRight') {
            keys.right = true;
            event.preventDefault();
        } else if (event.code === 'ArrowUp' || event.code === 'Space') {
            keys.up = true;
            if (!event.repeat) keys.jumpQueued = true;
            event.preventDefault();
        } else if (event.code === 'KeyA' && !event.repeat) {
            event.preventDefault();
            tryOpenBox();
        } else if (
            event.code === 'KeyX' &&
            !event.repeat &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey &&
            state.phase === 'playing'
        ) {
            if (state.characterId === 'antonella') {
                event.preventDefault();
                toggleAntonellaRabbitMode();
            } else if (state.characterId === 'sandy') {
                event.preventDefault();
                triggerSandyDanceJump();
            } else if (state.characterId === 'manuel') {
                event.preventDefault();
                toggleManuelScooter();
            } else if (state.characterId === 'mrsNicole') {
                event.preventDefault();
                triggerMrsNicolePhoneHint();
            } else if (state.characterId === 'sera') {
                event.preventDefault();
                toggleSeraSkiMode();
            }
        }
    });

    window.addEventListener('keyup', (event) => {
        if (event.code === 'ArrowLeft') keys.left = false;
        else if (event.code === 'ArrowRight') keys.right = false;
        else if (event.code === 'ArrowUp' || event.code === 'Space') keys.up = false;
    });

    window.addEventListener('blur', () => {
        keys.left = false;
        keys.right = false;
        keys.up = false;
    });

    // Touch / pointer controls for tablets/phones
    const bindHoldButton = (id, keyName) => {
        const btn = document.getElementById(id);
        if (!(btn instanceof HTMLElement)) return;
        btn.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            keys[keyName] = true;
            if (keyName === 'up') keys.jumpQueued = true;
        });
        const release = () => {
            keys[keyName] = false;
        };
        btn.addEventListener('pointerup', release);
        btn.addEventListener('pointercancel', release);
        btn.addEventListener('pointerleave', release);
    };
    bindHoldButton('touch-left', 'left');
    bindHoldButton('touch-right', 'right');
    bindHoldButton('touch-jump', 'up');
    document.getElementById('touch-open')?.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        tryOpenBox();
    });
    touchSpecialBtn?.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (state.phase !== 'playing') return;
        if (state.characterId === 'antonella') {
            toggleAntonellaRabbitMode();
        } else if (state.characterId === 'sandy') {
            triggerSandyDanceJump();
        } else if (state.characterId === 'manuel') {
            toggleManuelScooter();
        } else if (state.characterId === 'mrsNicole') {
            triggerMrsNicolePhoneHint();
        } else if (state.characterId === 'sera') {
            toggleSeraSkiMode();
        }
    });

    window.addEventListener('resize', () => {
        updatePlayMetrics();
    }, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => updatePlayMetrics());
        ro.observe(rootEl);
    }

    // Boot sequence
    updatePlayMetrics();
    renderLevelsList();
    syncPlayerPortraits();
    updateHud();
    openExclusiveDialog(playerDialog);

    let lastTs = performance.now();
    function loop(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        stepSimulation(dt);
        renderFrame();
        window.requestAnimationFrame(loop);
    }
    window.requestAnimationFrame(loop);
}

initMathParkGame();
