// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// ============================================================

export interface GiftData {
  senderName?: string;    // Signature at the bottom of the letter (e.g., "your love ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main gift card image
  message: string;        // The New Year message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #fbbf24)
}

// ============================================================
// NEW YEAR GIFT DATA
// ============================================================
const defaultGift: GiftData = {
  senderName: "your love",                            // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#fbbf24",                             // اللون الذهبي الدافئ المتوافق مع ثيم رأس السنة
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `الساعه دلوقتي 12:00
بتاريخ 1/1/2027
في اول ثانيه من السنه الجيده حبيت اكون اول واحد يقولك
كل سنه و انتي طيبه يا احلي و اجمل حاجه حصلتلي في سنة 2025 و كملتي معايا كمان و عشت سنه كامله معاكي و انا مجنون بيكي و بحبك و بعشقك و بموت فيكي و مفيش حاجه هتغير ده 
عرفنا بعض يوم 25/7/2025 جيتي زي الملاك ختي بإيدي من الظلام إلي النور و خليتيني إنسان تاني و كانت احسن و احلي و اجمل احساس و شعور احسو و انا بتكلم معاكي و من اول كلمه كتبتيهالي انا حبيتك بكل قلبي و من اول حرف كلمتيني بيه انا عشقتك و عشقت كلامك و عشقت كل حاجه فيكي
بحبك يا احلي حاجه في عمري و احلي حاجه عشت معاها احلي سنتين في عمري و يارب نفضل علطول مع بعض و مفيش اي حاجه تفرقنا عن بعض ابدا ابدا ابدا و يارب تبقي سنه سعيده عليكي و تحققي كل اللي نفسك فيه و متشوفيش فيها زعل و تفضلي علطول وسط حبايبك و مع اللي بيحبوكي يا قلبي💋💋💋💗💗💗`,
};

export { defaultGift };
export default defaultGift;