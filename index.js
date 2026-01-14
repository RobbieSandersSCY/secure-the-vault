const code1 = 7 + 3;
const code2 = 215 / 5 - 3;
const code3 = 17 % 5 * 15;
const message = `The vault has been secured. The combination is:`
const codeA = code1 + "-" + code2 + "-" + code3;
const codeB = `${code1}-${code2}-${code3}`;

console.log(`codeA: `,codeA)
console.log(`codeB: `,codeB)