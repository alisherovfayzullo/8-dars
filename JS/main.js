// 1. Har bir so‘zni katta harf bilan yozish
//   // 1. Bo‘sh joylardan bo‘lib so‘zlarga ajratamiz
//   // 2. Har bir so‘zni birinchi harfini katta qilib, qolganini kichik yozamiz
//   // 3. So‘zlarni yana bo‘sh joy bilan birlashtiramiz.

// function capitalizeWords(str){
//   return str
//   .split(" ")
//    .map(soz => soz[0].toUpperCase()+ soz.slice(1).toLowerCase())
//   .join(" ")
// }
// console.log(capitalizeWords("salom dunyo"));

// 2. Massivdagi har bir ismni katta harfga o‘tkazing.
//  1. map() yordamida har bir ismdan yangi massiv yaratamiz.
//   2. Har bir ismni toUpperCase() bilan yozamiz.

// function toUpperNames(names) {
//   return names.map(function(name) {
//     return name.toUpperCase();
//   });
// }
// console.log(toUpperNames(["ali", "vali", "hasan"])); // ["ALI", "VALI", "HASAN"]

// 3. Massivda nechta musbat son borligini toping
// 1. filter() yordamida musbat sonlargina ajratib oling
// 2. filter() natijasining uzunligini qaytaring

// function countPositive(numbers) {

// let
//   return numbers.filter(num => num > 0).length;
// }
// console.log(countPositive([1, -3, 4, 0, 6])); // 3

// 4. Stringdagi bo‘sh joylarni olib tashlang
//  1. trim() yordamida bosh va oxiridagi bo‘sh joylarni oling
//  2. replaceAll() bilan oradagi bo‘sh joylarni ham olib tashlang

// function removeSpaces(str) {
//   return str.trim().replaceAll(" ","")
// }
// console.log(removeSpaces("  salom   dunyo  ")); // "salomdunyo"

// 5. Berilgan sonlar orasidan biror juft son bor-yo‘qligini tekshiring
// 1. some() yordamida bironta son juft ekanligini tekshiring.

// function hasEvenNumber(arr) {
//  let isCouple = arr.some((num) => {
//   return num % 2 == 0;
// })
// return isCouple
// }
// console.log(hasEvenNumber([1, 3, 5, 8])); // true

// // 6. Massivdagi 0 qiymatli elementlarni olib tashlang
// 1. filter() yordamida faqat 0 ga teng bo‘lmagan qiymatlarni oling
// function removeZeros(arr) {
//   return arr.filter(function (el) {
//     return el != 0;
//   });
// }
// console.log(removeZeros([0, 1, 2, 0, 3])); // [1, 2, 3]

// // 7. Har bir so‘zni teskari qilib qaytaring
// 1. split() bilan so‘zlarga ajrating
// 2. map() orqali har bir so‘zni teskari qilib chiqing
// 3. So‘zlarni yana birlashtiring
// function reverseWords(str) {
//   return str
//     .split(" ")
//     .map(function (word) {
//       return word.split("").reverse().join("");
//     })
//     .join(" ");
// }
// console.log(reverseWords("najot talim")); // "molas oynud"
// // 8. Faqat 3 harfli so‘zlarni qoldiring
//   // 1. filter() yordamida uzunligi 3 ga teng so‘zlarni ajrating
// function threeLetterWords(words) {
//   return words.filter(function (str) {
//     return str.length === 3;
//     // return str.length === 6;
//   });
// }
// console.log(threeLetterWords(["sal", "olma", "kor", "bor"])); // ["sal", "ko‘r", "bor"]
// console.log(
//   threeLetterWords(["ali", "akobir", "zubayr", "doston", "fayzullo", "xumoyun"])
// );

// // 9. Massivdagi sonlarni 2 ga ko‘paytiring
//   // 1. map() yordamida har bir elementni 2 ga ko‘paytiring
// function doubleNumbers(numbers) {
//   return numbers.map(function (number) {
//     return number * 2;
//   });
// }
// console.log(doubleNumbers([1, 2, 3])); // [2, 4, 6]

// 10. Matndagi har bir harfni alohida massivga oling
// 1. split('') orqali harflarga bo‘ling
// function splitChars(str) {
//   return str.split("");
// }
// console.log(splitChars("hello")); // ['h','e','l','l','o']

// // 11. Massivdagi butun sonlarni saqlang
//   // 1. filter() yordamida Number.isInteger bilan tekshiring
// function onlyIntegers(arr) {
//   return arr.filter(Number.isInteger);
// }
// console.log(onlyIntegers([1.5, 2, 3.1, 4])); // [2, 4]

// // 12. Massivdagi har bir elementga uning indexini qo‘shing
//   // 1. map() yordamida qiymatga uning indeksini qo‘shing
// function addIndex(arr) {
//   return arr.map((value, index) => value + index);
// }
// console.log(addIndex([10, 20, 30])); // [10, 21, 32]

// // 13. Stringda nechta 'a' harfi borligini sanang
// 1. toLowerCase() qiling
// 2. split() bilan harflarga bo‘ling
// 3. filter() orqali faqat 'a' harflarini oling va uzunligini toping
// function countA(str) {
//   return str
//     .toLowerCase()
//     .split("")
//     .filter((char) => char === "a").length;
// }
// console.log(countA("Ananas")); // 3

// // 14. Har bir so‘zdan faqat birinchi harfni oling
//   // 1. split() orqali so‘zlarga bo‘ling
//   // 2. map() orqali har bir so‘zdan faqat birinchi harfni oling
//   // 3. join('') bilan birlashtiring
// function getInitials(str) {
//   return str
//     .split(" ")
//     .map((word) => word[0])
//     .join("");
// }

// console.log(getInitials("Alisherov Fayzullo Xayrullo Ogli")); // "HWFJ"

// // 15. Ichma-ich massivlarni tekislashtiring
//   // 1. flat() metodidan foydalaning
// function flattenArray(arr) {
//   return arr.flat(3);
// }
// console.log(flattenArray([1, [2, 3], [4, 5]])); // [1,2,3,4,5]

// // 17. Stringdagi raqamlarni sonlarga aylantiring
// function extractNumbers(str) {
//   // 1. split('') bilan harflarga bo‘ling
//   // 2. filter() bilan faqat raqamlar ajrating
//   // 3. map() bilan ularni Number ga aylantiring
// }
// console.log(extractNumbers("ab1c3d2")); // [1,3,2]

// // 18. Har bir so‘zni teskari qilib, oxirgi so‘zni katta harf bilan qaytaring
//   // 1. split() orqali so‘zlarga bo‘ling
//   // 2. map() orqali har birini teskari qiling
//  // 3. oxirgi so‘zni toUpperCase() qiling
// function specialReverse(str) {
//   return str.split(" ").map((word) => word.split("").reverse().join(""));
// }

// console.log(specialReverse("salom dunyo js")); // ['molas', 'oynud', 'SJ']

// // 19. 2-qavatgacha bo‘lgan ichki massivlarni flatten qiling (flatMap bilan)
// 1. flatMap() yordamida birinchi qatlamni yoying
// 2. Ichidagi yana bitta massiv bo‘lsa, uni ham yoying
// function flatMapExample(arr) {
//   return arr.flat(Infinity);
// }
// console.log(flatMapExample([1, [2, [3, 4]], 5])); // [1,2,[3,4],5]

// // 20. Massivda barcha qiymatlar son ekanligini tekshiring
//   // 1. every() yordamida typeof qiymat 'number' ekanligini tekshiring
// function allNumbers(arr) {
//   return arr.every(Number);
// }
// console.log(allNumbers([1, 2, 3])); // true
