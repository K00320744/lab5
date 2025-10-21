// Select elements using querySelector (modern best practice)
const inputString = document.querySelector('#inputString');
const resultText = document.querySelector('#resultText');
// Event delegation: register all buttons dynamically (optional modern trick)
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
// Helper: Get trimmed user input
function getInput() {
 return inputString.value.trim();
}
// Helper: Update the result display
function updateResult(message) {
 resultText.textContent = message;
}
// String Manipulation Functions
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
 return text ? `Reversed: ${text.split('').reverse().join('')}` : 'Please enter a string.';
}
function checkPalindrome() {
 const text = getInput();
 if (!text) return 'Please enter a string.';
 const normalized = text.toLowerCase().replace(/[\W_]/g, '');
 const reversed = normalized.split('').reverse().join('');
 return normalized === reversed
 ? `"${text}" is a palindrome!`
 : `"${text}" is not a palindrome.`;
}
function countCharacters() {
 const text = getInput();
 return text ? `Character count: ${text.length}` : 'Please enter a string.';
}
function replaceVowels() {
 const text = getInput();
 return text ? `Vowels replaced: ${text.replace(/[aeiou]/gi, '*')}` : 
'Please enter a string.';
}

// --- Live Preview Mode ---
const liveMode = document.querySelector('#liveMode');
function applyLiveMode(text, mode) {
 switch (mode) {
 case 'uppercase':
 return text.toUpperCase();
 case 'lowercase':
 return text.toLowerCase();
 case 'reverse':
 return coreReverse(text);
 case 'replaceVowels':
 return coreReplaceVowels(text);
 default:
 return text;
 }
}
function updateLivePreview() {
 const text = inputString.value;
 const mode = liveMode.value;
 const transformed = applyLiveMode(text, mode);
 resultText.textContent = transformed || 'Your result will be displayed here.';
}
// Update preview whenever user types or mode changes
inputString.addEventListener('input', updateLivePreview);
liveMode.addEventListener('change', updateLivePreview);

//Update your reset button handler to reset the dropdown too:
document.querySelector('#btnReset').addEventListener('click', () => {
 inputString.value = '';
 liveMode.value = 'none'; // reset dropdown
 updateResult('Your result will be displayed here.');
 liveSummary.textContent = 'Start typing to see a live summary…';
 resultText.classList.remove('fade');
 inputString.focus();
});