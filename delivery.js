// delivery.js - ითვლის მიტანის საფასურს და წყვეტს, უფასოა თუ არა მიტანა.
// Rules (საფასურის წესები):
// 1. წევრისთვის მიტანა უფასოა.
// 2. 50 ლარიანი ან მეტი შეკვეთისთვის მიტანა უფასოა.
// 3. სხვა შემთხვევაში: 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const deliveryFee = 3 + distanceKm * 0.5;

// decision
let decision;

if (isMember || orderTotal >= 50) {
  decision = "უფასოა";
} else {
  decision = `${deliveryFee} ლარი ღირს`;
}

// result
console.log(`შეკვეთა ${orderTotal} ლარია, მანძილი ${distanceKm} კმ, მიტანა ${decision}.`);

// სატესტო შემთხვევები: orderTotal, distanceKm, isMember - მოსალოდნელი პასუხი
// 20, 4, true - მიტანა უფასოა
// 50, 10, false - მიტანა უფასოა
// 15, 20, false - მიტანა 13 ლარი ღირს
//// decision - const decision; - მა SyntaxError ამოაგდო, let ის გამოყენება იყო საჭირო ამ შემთხვევაში, რადგან მოგვიანებით if/else იღებს ახალ მნიშვნელობას.