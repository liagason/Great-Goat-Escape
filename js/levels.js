/**
 * Level registry and math question generation for Math Park.
 * Level 1 ("Ζευγάρια του 10") supports additions summing to 10 and subtractions from 10.
 */

export const LEVELS = [
    {
        id: 'pairs10',
        title: 'Ζευγάρια του 10',
        subtitle: 'Προσθέσεις με άθροισμα 10 & αφαιρέσεις από το 10',
        available: true,
    },
    {
        id: 'timesTables',
        title: 'Προπαίδειες',
        subtitle: 'Πολλαπλασιασμοί & διαιρέσεις προπαίδειας (2 έως 10)',
        available: true,
    },
    {
        id: 'hardMult',
        title: 'Δύσκολοι πολλαπλασιασμοί',
        subtitle: 'Μονοψήφιος × διψήφιος ή εύκολος τριψήφιος',
        available: true,
    },
];

function shuffleInPlace(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function generateTimesTablesQuestion(previousPrompt = '') {
    let chosen = null;
    for (let attempt = 0; attempt < 12; attempt++) {
        const a = 2 + Math.floor(Math.random() * 9);
        const b = 2 + Math.floor(Math.random() * 9);
        const p = a * b;
        const r = Math.random();

        let candidate;
        if (r < 0.35) {
            candidate = {
                a,
                b,
                p,
                prompt: `${a} × ${b} = ___`,
                before: `${a} × ${b} = `,
                after: '',
                solvedText: `${a} × ${b} = ${p}`,
                answer: p,
                answerKind: 'product',
            };
        } else if (r < 0.5) {
            candidate = {
                a,
                b,
                p,
                prompt: `${a} × ___ = ${p}`,
                before: `${a} × `,
                after: ` = ${p}`,
                solvedText: `${a} × ${b} = ${p}`,
                answer: b,
                answerKind: 'factor',
            };
        } else if (r < 0.65) {
            candidate = {
                a,
                b,
                p,
                prompt: `___ × ${b} = ${p}`,
                before: '',
                after: ` × ${b} = ${p}`,
                solvedText: `${a} × ${b} = ${p}`,
                answer: a,
                answerKind: 'factor',
            };
        } else if (r < 0.85) {
            candidate = {
                a,
                b,
                p,
                prompt: `${p} : ${a} = ___`,
                before: `${p} : ${a} = `,
                after: '',
                solvedText: `${p} : ${a} = ${b}`,
                answer: b,
                answerKind: 'factor',
            };
        } else {
            candidate = {
                a,
                b,
                p,
                prompt: `${p} : ___ = ${b}`,
                before: `${p} : `,
                after: ` = ${b}`,
                solvedText: `${p} : ${a} = ${b}`,
                answer: a,
                answerKind: 'factor',
            };
        }

        chosen = candidate;
        if (candidate.prompt !== previousPrompt) {
            break;
        }
    }

    const { a, b, p, answer, answerKind } = chosen;
    const distractorSet = new Set();

    if (answerKind === 'product') {
        const nearby = [
            (a - 1) * b,
            (a + 1) * b,
            a * (b - 1),
            a * (b + 1),
            (a + 1) * (b - 1),
            (a - 1) * (b + 1),
            p + 2,
            p - 2,
            p + 10,
            p - 10,
        ];
        shuffleInPlace(nearby);
        for (const val of nearby) {
            if (Number.isInteger(val) && val > 0 && val !== p) {
                distractorSet.add(val);
            }
        }
        let step = 1;
        while (distractorSet.size < 4) {
            if (p + step !== p) distractorSet.add(p + step);
            if (p - step > 0 && p - step !== p) distractorSet.add(p - step);
            step++;
        }
    } else {
        const nearFactors = shuffleInPlace([
            answer - 1,
            answer + 1,
            answer - 2,
            answer + 2,
            answer - 3,
            answer + 3,
        ]);
        for (const val of nearFactors) {
            if (val >= 2 && val <= 10 && val !== answer) {
                distractorSet.add(val);
            }
        }
        const rest = shuffleInPlace([2, 3, 4, 5, 6, 7, 8, 9, 10]);
        for (const val of rest) {
            if (val !== answer) distractorSet.add(val);
        }
    }

    const boxCount = Math.random() < 0.72 ? 3 : 2;
    const distractors = Array.from(distractorSet).slice(0, boxCount - 1);
    const choices = shuffleInPlace([answer, ...distractors]);

    return {
        prompt: chosen.prompt,
        before: chosen.before,
        after: chosen.after,
        solvedText: chosen.solvedText,
        answer,
        choices,
    };
}

function generateHardMultQuestion(previousPrompt = '') {
    let chosen = null;
    for (let attempt = 0; attempt < 12; attempt++) {
        const isEasyThreeDigit = Math.random() < 0.22;
        let a;
        let b;
        if (isEasyThreeDigit) {
            a = 2 + Math.floor(Math.random() * 5); // 2..6
            const hundreds = 1 + Math.floor(Math.random() * 9); // 1..9
            const tensPool = [0, 0, 0, 1, 2, 3, 4, 5];
            const tens = tensPool[Math.floor(Math.random() * tensPool.length)];
            b = hundreds * 100 + tens * 10; // Clean numbers like 300, 420, 250
        } else {
            a = 2 + Math.floor(Math.random() * 8); // 2..9
            b = 11 + Math.floor(Math.random() * 89); // 11..99
        }
        const answer = a * b;
        const prompt = `${a} × ${b} = ___`;
        chosen = {
            a,
            b,
            answer,
            isEasyThreeDigit,
            prompt,
            before: `${a} × ${b} = `,
            after: '',
            solvedText: `${a} × ${b} = ${answer}`,
        };
        if (prompt !== previousPrompt) {
            break;
        }
    }

    const { a, b, answer, isEasyThreeDigit } = chosen;
    const distractorSet = new Set();
    const candidates = isEasyThreeDigit
        ? [
            answer + 100,
            answer - 100,
            answer + 20,
            answer - 20,
            answer + 10,
            answer - 10,
            (a + 1) * b,
            (a - 1) * b,
            answer + 50,
            answer - 50,
        ]
        : [
            answer + 10,
            answer - 10,
            answer + 20,
            answer - 20,
            (a + 1) * b,
            (a - 1) * b,
            a * (b + 1),
            a * (b - 1),
            answer + 2,
            answer - 2,
            answer + 5,
            answer - 5,
        ];

    shuffleInPlace(candidates);
    for (const val of candidates) {
        if (Number.isInteger(val) && val > 0 && val !== answer) {
            distractorSet.add(val);
        }
    }
    let step = isEasyThreeDigit ? 10 : 3;
    while (distractorSet.size < 4) {
        distractorSet.add(answer + step);
        if (answer - step > 0) distractorSet.add(answer - step);
        step += isEasyThreeDigit ? 10 : 3;
    }

    const boxCount = Math.random() < 0.72 ? 3 : 2;
    const distractors = Array.from(distractorSet).slice(0, boxCount - 1);
    const choices = shuffleInPlace([answer, ...distractors]);

    return {
        prompt: chosen.prompt,
        before: chosen.before,
        after: chosen.after,
        solvedText: chosen.solvedText,
        answer,
        choices,
    };
}

export function generateQuestion(levelId = 'pairs10', previousPrompt = '') {
    if (levelId === 'timesTables') {
        return generateTimesTablesQuestion(previousPrompt);
    }
    if (levelId === 'hardMult') {
        return generateHardMultQuestion(previousPrompt);
    }
    if (levelId !== 'pairs10') {
        return generateQuestion('pairs10', previousPrompt);
    }

    // Build all clean additions summing to 10 (1..9) and subtractions from 10 (1..9)
    const bank = [];
    for (let a = 1; a <= 9; a++) {
        const b = 10 - a;
        bank.push({
            prompt: `${a} + ___ = 10`,
            before: `${a} + `,
            after: ' = 10',
            solvedText: `${a} + ${b} = 10`,
            answer: b,
        });
        bank.push({
            prompt: `___ + ${b} = 10`,
            before: '',
            after: ` + ${b} = 10`,
            solvedText: `${a} + ${b} = 10`,
            answer: a,
        });
        bank.push({
            prompt: `10 - ${a} = ___`,
            before: `10 - ${a} = `,
            after: '',
            solvedText: `10 - ${a} = ${b}`,
            answer: b,
        });
        bank.push({
            prompt: `10 - ___ = ${b}`,
            before: '10 - ',
            after: ` = ${b}`,
            solvedText: `10 - ${a} = ${b}`,
            answer: a,
        });
    }

    let pool = bank.filter((q) => q.prompt !== previousPrompt);
    if (pool.length === 0) {
        pool = bank;
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    // 2 or 3 wooden boxes per question (70% 3 boxes, 30% 2 boxes)
    const boxCount = Math.random() < 0.72 ? 3 : 2;
    const distractorCandidates = [];
    for (let n = 1; n <= 10; n++) {
        if (n !== chosen.answer) {
            distractorCandidates.push(n);
        }
    }
    shuffleInPlace(distractorCandidates);

    const choices = [chosen.answer];
    for (let i = 0; i < boxCount - 1; i++) {
        choices.push(distractorCandidates[i]);
    }
    shuffleInPlace(choices);

    return {
        prompt: chosen.prompt,
        before: chosen.before,
        after: chosen.after,
        solvedText: chosen.solvedText,
        answer: chosen.answer,
        choices,
    };
}
