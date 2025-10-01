// ЗД 1
// function getRange(start, end, step = 1) {
//   if (step === 0) throw new Error('step не может быть 0');
//   const res = [];
  
//   if (start <= end && step > 0) {
//     for (let i = start; i <= end; i += step) res.push(i);
//     return res;
//   }
//   if (start >= end && step > 0) {
//     for (let i = start; i >= end; i -= step) res.push(i);
//     return res;
//   }
//   if (step < 0) {
//     if (start >= end) {
//       for (let i = start; i >= end; i += step) res.push(i);
//     } else {
//       for (let i = start; i <= end; i += step) res.push(i);
//     }
//     return res;
//   }

//   return res;
// }
// console.log(getRange(1, 10));        
// console.log(getRange(10, 30, 5));
// console.log(getRange(10, 1, 1));    
// console.log(getRange(1, 10, 2));  


// ЗД 2
// function myReverse(str) {
//   const s = String(str);
//   let out = '';
//   for (let i = s.length - 1; i >= 0; i--) {
//     out += s[i];
//   }
//   return out;
// }
// console.log(myReverse("123456789"));
// console.log(myReverse("hello"));



// ЗД 3
function maskCard(card, maskChar = 'X') {
  const s = String(card);
  if (s.length <= 10) return s;

  const first = s.slice(0, 6);
  const last = s.slice(-4);
  const middleLen = s.length - 10;
  const middle = maskChar.repeat(middleLen);
  return first + middle + last;
}
console.log(maskCard("4815154823541789"));
console.log(maskCard("4815154823541789", "*")); 
console.log(maskCard("1234567890"));
