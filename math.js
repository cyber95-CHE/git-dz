function sum  (a, b) { return a + b; }
function multiply(a, b) { let r = 0; for (let i = 0; i < b; i++) { r = sum(r, a); } return r; }