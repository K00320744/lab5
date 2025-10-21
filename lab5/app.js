// --- Element references ---
const inputString = document.querySelector('#inputString');
const resultText = document.querySelector('#resultText');
const liveSummary = document.querySelector('#liveSummary');
// --- Event listeners (buttons) ---
document.querySelector('#btnUppercase').addEventListener('click', () => 
updateResult(toUppercase()));
document.querySelector('#btnLowercase').addEventListener('click', () => 
updateResult(toLowercase()));
document.querySelector('#btnReverse').addEventListener('click', () => 
updateResult(reverseString()));
document.querySelector('#btnPalindrome').addEventListener('click', () => 
updateResult(checkPalindrome()));
document.querySelector('#btnCount').addEventListener('click', () => 
updateResult(countCharacters()));
document.querySelector('#btnReplaceVowels').addEventListener('click', () => 
updateResult(replaceVowels()));
document.querySelector('#btnReset').addEventListener('click', () => {
 inputString.value = '';
 updateResult('Your result will be displayed here.');
 liveSummary.textContent = 'Start typing to see a live summary…';
 resultText.classList.remove('fade');
 inputString.focus();
});
// --- Live input feedback ---
function summarizeLive(text) {
 const trimmed = text.trim();
 if (!trimmed) return 'Start typing to see a live summary…';
 const len = trimmed.length;
 const normalized = trimmed.toLowerCase().replace(/[\W_]/g, '');
 const reversed = normalized.split('').reverse().join('');
 const isPal = normalized && normalized === reversed;
 return `Length: ${len} • Palindrome: ${isPal ? 'Yes' : 'No'}`;
}
inputString.addEventListener('input', () => {
 liveSummary.textContent = summarizeLive(inputString.value);
});
// --- Helpers ---
function getInput() {
 return inputString.value.trim();
}
function updateResult(message) {
 // brief fade dip then back to 1
 resultText.classList.add('fade');
 requestAnimationFrame(() => {
 resultText.textContent = message;
 requestAnimationFrame(() => resultText.classList.remove('fade'));
 });
}
// --- UI functions (use helpers above) ---
function toUppercase() {
 const text = getInput();
 return text ? `Uppercased: ${text.toUpperCase()}` : 'Please enter a string.';
}
function toLowercase() {
 const text = getInput();
 return text ? `Lowercased: ${text.toLowerCase()}` : 'Please enter a string.';
}
function reverseString() {
 const text = getInput();
 return text ? `Reversed: ${coreReverse(text)}` : 'Please enter a string.';
}
function checkPalindrome() {
 const text = getInput();
 if (!text) return 'Please enter a string.';
 return coreIsPalindrome(text)
 ? `"${text}" is a palindrome!`
 : `"${text}" is not a palindrome.`;
}
function countCharacters() {
 const text = getInput();
 return text ? `Character count: ${text.length}` : 'Please enter a string.';
}
function replaceVowels() {
 const text = getInput();
 return text ? `Vowels replaced: ${coreReplaceVowels(text)}` : 'Please enter a string.';
}
// --- Pure functions for tests ---
function coreReverse(str) {
 return str.split('').reverse().join('');
}
function coreReplaceVowels(str, repl = '*') {
 return str.replace(/[aeiou]/gi, repl);
}
function coreIsPalindrome(str) {
 const normalized = str.toLowerCase().replace(/[\W_]/g, '');
 return normalized.length > 0 && normalized === 
normalized.split('').reverse().join('');
}
// --- Tiny test harness ---
function assertEqual(actual, expected, label) {
 if (actual === expected) {
 console.log(` ${label}`);
 } else {
 console.error(` ${label}\n expected: ${expected}\n actual: ${actual}`);
 }
}
function assertTrue(value, label) {
 if (value) console.log(` ${label}`);
 else console.error(` ${label}\n expected: truthy\n actual: ${value}`);
}
function assertFalse(value, label) {
 if (!value) console.log(` ${label}`);
 else console.error(` ${label}\n expected: falsy\n actual: ${value}`);
}
function runTests() {
 console.group('StringLab tests');
 assertEqual(coreReverse('abc'), 'cba', 'reverse basic');
 assertEqual(coreReverse(''), '', 'reverse empty');
 assertEqual(coreReplaceVowels('Hello'), 'H*ll*', 'replace vowels default');
 assertEqual(coreReplaceVowels('AEIOU', '#'), '#####', 'replace vowels custom');
 assertTrue(coreIsPalindrome('racecar'), 'palindrome lowercase');
 assertTrue(coreIsPalindrome('A man, a plan, a canal: Panama!'), 'palindrome punctuation');
 assertFalse(coreIsPalindrome('hello'), 'non-palindrome');
 assertFalse(coreIsPalindrome(''), 'empty string is not palindrome');
 console.groupEnd();
}
// Expose for console use
window.StringLab = { coreReverse, coreReplaceVowels, coreIsPalindrome, runTests };
// To run tests: open DevTools console and type: StringLab.runTests()
