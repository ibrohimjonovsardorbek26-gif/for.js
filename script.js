// uyga vazifa

// For1. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun
// sonlarni (a va b ni ham) chiqaruvchi va chiqarilgan sonlar sonini chiqaruvchi
// programma tuzilsin. (a va b xam chiqarilsin)

let a = 5;
let b = 10;
let count = 0;
for (let i = a; i <= b; i++) {
  console.log(i);
  count++;
}
console.log(count);

// For2. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun
// sonlarni (a va b dan tashqari) kamayish tartibida chiqaruvchi va chiqarilgan sonlar
// sonini chiqaruvchi progma tuzilsin

let a1 = 3;
let b1 = 9;
count = 0;
for (let i = b1 - 1; i > a1; i--) {
  console.log(i);
  count++;
}
console.log(count);

// For3. Bir kg konfetning narxi berilgan (haqiqiy son). 1, 2, 10 kg konfetni narxini
// chiqaruvchi programma tuzilsin

let narx = 4000;
console.log("1kg narxi:", narx);
console.log("2kg narxi:", narx * 2);
console.log("10kg narxi:", narx * 10);

// For4. Bir kg konfetning narxi berilgan (haqiqiy son). 1.2, 1.4, ..., 2 kg konfetni
// narxini chiqaruvchi programma tuzilsin.

let narx1 = 5000;

for (let kg = 1.2; kg <= 2; kg += 0.2) {
  console.log(kg + "kg:", kg * narx1);
}

// For5. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar yig'indisini chiqaruvchi programma tuzilsin.

let a2 = 10;
let b2 = 20;
let sum = 0;
for (let i = a2; i <= b2; i++) {
  sum += i;
}
console.log(sum);

// For6. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar ko'paytmasini chiqaruvchi programma tuzilsin.

let a3 = 2;
let b3 = 6;
kopaytma = 1;
for (let i = a3; i <= b3; i++) {
  kopaytma *= i;
}
console.log(kopaytma);

// For7. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar kvadratlarining yig'indisini chiqaruvchi programma tuzilsin.

let a4 = 2;
let b4 = 5;
let kvadrat = 0;
for (let i = a4; i <= b4; i++) {
  kvadrat += i * i;
}
console.log(kvadrat);

// For8. n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma
// tuzilsin. S=1+1/2+1/3+...+1/n
let n = 4;
let S = 0;
for (let i = 1; i <= n; i++) {
  S += 1 / i;
}
console.log(S);

// For9. n butun soni berilgan (n > 0). Quyidagi ko'paytmani hisoblovchi programma
// tuzilsin. S=1.1*1.2* 1.3*... *n
let n1 = 1.5;
S2 = 1;
for (let i = 1.1; i <= n1; i += 0.1) {
  S2 *= i;
}
console.log(S2);

// For10. n butun soni berilgan (n > 0). Shu sonning kvadratini quyidagi formula
// asosida hisoblovchi programma tuzilsin.
// n^2=1+3+5+... + (2*n-1)
// Abdulaziz Programmer
// Har bir qo'shiluvchidan keyin natijani ekranga chiqarib boring. Natijda ekranda 1
// dan n gacha bo'lgan sonlar kvadrati chiqariladi.

let n3 = 3;
let formula = 0;
for (let i = 1; i <= n3; i++) {
  formula += 2 * i - 1;
  console.log(formula);
}

// For11. n butun soni va a haqiqiy soni berilgan (n > 0). a ning n - darajasini
// aniqlovchi programma tuzilsin.
// a^n=a*a*a...a;
let n4 = 2;
let a5 = 3;
let daraja = 1;
for (let i = 1; i <= n4; i++) {
  daraja *= a5;
}
console.log(daraja);

// For12. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib a
// ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi programma tuzilsin.

let n5 = 9;
let a6 = 5;
let daraja2 = 1;
for (let i = 1; i <= n5; i++) {
  daraja2 *= a6;
  console.log(daraja2);
}

// For13. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib
// quyidagi a ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi va yig'indini
// hisoblovchi programma tuzilsin.
// S = 1+a^1+a^2 + a^3 + ... a^n

let n6 = 3;
let a7 = 2;
let sum2 = 1;
let daraja3 = 1;
for (let i = 1; i <= n6; i++) {
  daraja3 *= a7;
  console.log(daraja3);

  sum2 += daraja3;
}
console.log(sum2);

// For14. n butun soni berilgan (n > 0). Bir sikldan foydalangan holda quyidagi
// yig'indini hisoblovchi programma tuzilsin.
// S = 1! + 2! + 3! + ... + n!

n7 = 5;
let sum3 = 0;
let factorial = 1;
for (let i = 1; i <= n7; i++) {
  factorial *= i;
  console.log(factorial);
  sum3 += factorial;
}
console.log(sum3);

// For15. N va K butun sonlari berilgan. Quyidagi yig'indini chiqaruvchi programma
// tuzilsin.
// S = 1^K + 2^K + ... + N^K

let K = 3;
let N = 4;
let sum4 = 0;
let daraja4 = 1;
for (let i = 1; i <= N; i++) {
  daraja4 = 1;
  for (let j = 1; j <= K; j++) {
    daraja4 *= i;
  }
  console.log(daraja4);
  sum4 += daraja4;
}
console.log(sum4);

// For16. N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.
// S = 1^1 + 2^2 + … + N^N

let N2 = 4;
let sum5 = 0;
let daraja5 = 1;
for (let i = 1; i <= N2; i++) {
  sum5 += i ** i;
}
console.log(sum5);

// For17. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun
// sonlarni chiqaruvchi programma tuzilsin. Bunda A soni 1 marta, (A + 1) soni 2
// marta chiqariladi va xokazo.

let A = 5;
let B = 10;
for (let i = A; i <= B; i++) {
  for (let j = 1; j <= i - A + 1; j++) {
    console.log(i);
  }
}

// For18. Sonning barcha bo’luvchilarini, ularning sonini va yig’indisini chiqaruvchi
// dastur tuzing.

let N3 = +prompt("son kiriting");
let soni = 0;
let yigindi = 0;
for (let i = 1; i <= N3; i++) {
  if (N3 % i === 0) {
    console.log(i);
    soni++;
    yigindi += i;
  }
}
console.log(soni);
console.log(yigindi);

// For19. n butun soni berilgan (n > 1). N sonini tub yoki tub emasligini aniqlovchi
// programma tuzilsin

let n8 = +prompt("son kirit owna");
let soni2 = 0;
if (n8 <= 1) {
  console.log("1dan katta son kirit owna");
} else {
  for (let i = 1; i <= n8; i++) {
    if (n8 % i === 0) {
      console.log(i);
      soni2++;
    }
  }
}
if (soni2 === 2) {
  console.log("bu tub son");
} else {
  console.log("bu murakkab son");
}

// For20. Sonlarni quyidagi tartibda chiqaruvchi dastur tuzing. N = 5 bo’lganda,
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

let N4 = 5;
for (let i = 1; i <= N4; i++) {
  let qator = "";
  for (let j = 1; j <= i; j++) {
    qator += j + " ";
  }
  console.log(qator);
}
