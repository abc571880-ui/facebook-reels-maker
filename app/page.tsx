"use client";
import { useState, useEffect, useRef } from "react";

const HOOK_STARTS_EN = ["Nobody tells you this","Stop doing this","I wish I knew this","The truth about","Why you're still broke","This changed my life","Do this for 30 days","The rich hide this","Warning","What if I told you","Read this before"];
const HOOK_STARTS_AR = ["ماحدا بيحكيلك هاد","وقف تعمل هيك","ياريتني عرفت هاد","الحقيقة عن","ليش انت لسا مفلس","هاد غيّر حياتي","اعمل هيك 30 يوم","الأغنياء مخبين هاد","تحذير","لو قلتلك","اقرأ هاد قبل"];
const TOPIC_WORDS_EN = ["your savings","your money","your wealth","your budget","your income","your investments","your side hustle","your financial freedom"];
const TOPIC_WORDS_AR = ["مدخراتك","فلوسك","ثروتك","ميزانيتك","دخلك","استثماراتك","شغلك الإضافي","حريتك المالية"];
const HOOK_ENDS_EN = ["in 2026","while you sleep","with $100","in 7 days","from home","with no experience","before 30","that everyone ignores","that actually works"];
const HOOK_ENDS_AR = ["بـ 2026","وانت نايم","بـ 100$","بـ 7 أيام","من البيت","بدون خبرة","قبل الـ 30","الكل بيطنشها","اللي بتشتغل فعلاً"];

const VIRAL_HOOKS = [
  { id: "loop1", type: "🔁 Loop", textEn: "This is the dumbest thing I did with my money...", textAr: "هاد أغبى شي عملتو بفلوسي...", tip: "Loop: آخر جملة = أول جملة" },
  { id: "loop2", type: "🔁 Loop", textEn: "I lost $1000 doing this - don't do it", textAr: "خسرت 1000$ بعمل هاد - لا تعملو", tip: "Loop: بلش بالخسارة" },
  { id: "loop3", type: "🔁 Loop", textEn: "I deleted TikTok for 30 days - here's what happened", textAr: "حذفت تيك توك 30 يوم - شوف شو صار", tip: "Loop: النتيجة بالآخر" },
  { id: "wait1", type: "⏳ Wait For It", textEn: "Wait for #5 - it changed everything", textAr: "استنى النقطة 5 - هي اللي غيرت كل شي", tip: "الناس بتضل للآخر" },
  { id: "wait2", type: "⏳ Wait For It", textEn: "Don't leave before you hear #3", textAr: "لا تروح قبل ما تسمع رقم 3", tip: "Watch Time عالي" },
  { id: "wait3", type: "⏳ Wait For It", textEn: "I tried saving $10 a day for 30 days - result shocked me", textAr: "جربت أوفر 10$ باليوم 30 يوم - النتيجة صدمتني", tip: "النتيجة بالآخر" },
  { id: "wait4", type: "⏳ Wait For It", textEn: "If you have $100, do this TODAY", textAr: "إذا معك 100$ اعمل هاد اليوم", tip: "عاجل + فضول" },
  { id: "mistake1", type: "❌ غلط شائع", textEn: "99% of people make this mistake with money", textAr: "99% من الناس بيعملو هاد الغلط بفلوسهم", tip: "الناس بتحب تعرف إذا هي منهم" },
  { id: "mistake2", type: "❌ غلط شائع", textEn: "You're losing money and you don't even know it", textAr: "انت عم تخسر فلوس وانت مش حاسس - شوف ليش", tip: "خوف + فضول" },
  { id: "mistake3", type: "❌ غلط شائع", textEn: "Rich people never buy this - why do you?", textAr: "الأغنياء أبداً ما بيشترو هاد - ليش انت بتشتريه؟", tip: "مقارنة" },
  { id: "mistake4", type: "❌ غلط شائع", textEn: "Your bank doesn't want you to know this", textAr: "البنك ما بدو تعرف هاد", tip: "سر" },
  { id: "mistake5", type: "❌ غلط شائع", textEn: "3 things NOT to buy on Black Friday - you'll regret it", textAr: "3 أشياء ما تشتريها بالبلاك فرايدي - رح تندم", tip: "ترند هلأ 🔥" },
  { id: "travel1", type: "✈️ سفر / صور", textEn: "This place in Sydney costs $0 to visit", textAr: "هاد المكان بسيدني مجاني - $0", tip: "للصور - بيضرب" },
  { id: "travel2", type: "✈️ سفر / صور", textEn: "POV: You finally visit the place you saved on Instagram", textAr: "POV: أخيراً زرت المكان اللي حفظتو بانستغرام", tip: "للصور - POV" },
  { id: "travel3", type: "✈️ سفر / صور", textEn: "Don't go to Sydney before watching this", textAr: "لا تروح سيدني قبل ما تشوف هاد", tip: "للصور" },
  { id: "travel4", type: "✈️ سفر / صور", textEn: "Bucket list vibes - Sydney is unreal", textAr: "سيدني خيال - لازم تزورها", tip: "للصور" },
  { id: "food1", type: "🍔 أكل", textEn: "This $2 meal tastes better than a $50 restaurant", textAr: "هاد الأكل بـ 2$ أطيب من مطعم بـ 50$", tip: "مقارنة سعر" },
  { id: "food2", type: "🍔 أكل", textEn: "I made dinner with only 3 ingredients", textAr: "عملت عشا بـ 3 مكونات بس", tip: "بساطة" },
  { id: "mot1", type: "🔥 تحفيز", textEn: "Day 1 of fixing my life - no excuses", textAr: "اليوم 1 من إصلاح حياتي - بدون أعذار", tip: "سلسلة - بيجيب متابعين" },
  { id: "mot2", type: "🔥 تحفيز", textEn: "Nobody is coming to save you - watch this", textAr: "ماحدا جاي ينقذك - شوف هاد", tip: "صدمة" },
  { id: "mot3", type: "🔥 تحفيز", textEn: "Stop working hard - start working like this", textAr: "وقف تشتغل كتير - اشتغل هيك", tip: "عكس المتوقع" },
  { id: "debate1", type: "💬 جدل - تعليقات", textEn: "Unpopular opinion: Saving money is stupid if you do this", textAr: "رأي غير شعبي: التوفير غباء إذا عملت هيك", tip: "بيجيب تعليقات كتير" },
  { id: "debate2", type: "💬 جدل - تعليقات", textEn: "How I saved $500 on Black Friday without buying anything", textAr: "كيف وفرت 500$ بالبلاك فرايدي بدون ما اشتري شي", tip: "ترند هلأ 🔥" },
  { id: "debate3", type: "💬 جدل - تعليقات", textEn: "Don't buy this on Black Friday - wait for this", textAr: "لا تشتري هاد بالبلاك فرايدي - استنى هاد", tip: "ترند هلأ 🔥" },
  { id: "debate4", type: "💬 جدل - تعليقات", textEn: "Why rich people in America never do this...", textAr: "ليش الأغنياء بأمريكا أبداً ما بيعملو هيك...", tip: "فضول" },
  { id: "debate5", type: "💬 جدل - تعليقات", textEn: "If you still do this in 2026, you're broke", textAr: "إذا لسا بتعمل هيك بـ 2026، انت مفلس", tip: "استفزاز خفيف - تعليقات" },
  { id: "debate6", type: "💬 جدل - تعليقات", textEn: "This 30 second video will change your day", textAr: "هاد الفيديو 30 ثانية رح يغير يومك", tip: "وعد سريع" },
  { id: "debate7", type: "💬 جدل - تعليقات", textEn: "Do this every morning for 7 days", textAr: "اعمل هاد كل صبح 7 أيام", tip: "تحدي" },
  { id: "debate8", type: "💬 جدل - تعليقات", textEn: "The best pasta you will ever make in 10 minutes", textAr: "أطيب باستا رح تعملها بـ 10 دقايق", tip: "أكل - بيضرب" },
  { id: "debate9", type: "💬 جدل - تعليقات", textEn: "How Canadians save $1000 a month", textAr: "كيف الكنديين بيوفرو 1000$ بالشهر", tip: "دولة محددة" },
];

const NICHES = [
  { id: "money", name: "المال 💰" },
  { id: "health", name: "الصحة 🥗" },
  { id: "tech", name: "التقنية 📱" },
  { id: "cooking", name: "الطبخ 🍳" },
];

const TIPS_BY_TOPIC_EN: Record<string,string[]> = {
  savings: ["Save 20% first","Automate savings","Cut 3 subscriptions","No impulse buys","Emergency fund first","Track every dollar"],
  money: ["Start with $100","One side income","Learn then earn","Avoid bad debt","Invest monthly","Skills then stocks"],
  wealth: ["Invest monthly","Skills then stocks","Learn then earn","Avoid bad debt","Build assets","Think long term"],
  budget: ["Track every dollar","Cut 3 subscriptions","No impulse buys","Plan weekly","Save 20% first","Cash only"],
  income: ["One side income","Sell a skill","Learn then earn","Post daily","Build audience","Automate sales"],
  investments: ["Start with $100","Invest monthly","Learn then earn","Think long term","Diversify","Start early"],
  hustle: ["One side income","Sell a skill","Post daily","Learn then earn","Build audience","Start small"],
  freedom: ["Passive income first","Invest monthly","Automate savings","Build assets","Think long term","Avoid bad debt"],
  default: ["Start with $100","Save 20% first","Cut 3 subscriptions","One side income","Skills then stocks","Track every dollar"],
};
const TIPS_BY_TOPIC_AR: Record<string,string[]> = {
  savings: ["وفّر 20% أول","أتمت التوفير","الغي 3 اشتراكات","بلا مشتريات فجأة","صندوق طوارئ أول","راقب كل دولار"],
  money: ["ابدأ بـ 100$","دخل إضافي واحد","تعلم بعدين اربح","ابعد عن الديون","استثمر شهرياً","مهارتك بعدين أسهم"],
  wealth: ["استثمر شهرياً","مهارتك بعدين أسهم","تعلم بعدين اربح","ابعد عن الديون","ابني أصول","فكّر لبعيد"],
  budget: ["راقب كل دولار","الغي 3 اشتراكات","بلا مشتريات فجأة","خطط أسبوعياً","وفّر 20% أول","كاش بس"],
  income: ["دخل إضافي واحد","بيع مهارة","تعلم بعدين اربح","انشر يومياً","ابني جمهور","أتمت المبيعات"],
  investments: ["ابدأ بـ 100$","استثمر شهرياً","تعلم بعدين اربح","فكّر لبعيد","نوّع استثماراتك","ابدأ بدري"],
  hustle: ["دخل إضافي واحد","بيع مهارة","انشر يومياً","تعلم بعدين اربح","ابني جمهور","ابدأ صغير"],
  freedom: ["دخل سلبي أول","استثمر شهرياً","أتمت التوفير","ابني أصول","فكّر لبعيد","ابعد عن الديون"],
  default: ["ابدأ بـ 100$","وفّر 20% أول","الغي 3 اشتراكات","دخل إضافي واحد","مهارتك بعدين أسهم","راقب كل دولار"],
};

const UNSPLASH_IDS = [
  "photo-1506973035872-a4ec16b8e8d9","photo-1523482580672-f109ba8cb9be","photo-1520250497591-112f2f40a3f4","photo-1519046904884-53103b34b206","photo-1507525428034-b723cf961d3e","photo-1510414842594-a61c69b5ae57","photo-1517248135467-4c7edcad34c4","photo-1414235077428-338989a2e8c0","photo-1514933651103-005eec06c04b","photo-1470337458703-46ad1756a187","photo-1449824913935-59a10b8d2000","photo-1444723121867-7a241cacace9","photo-1480714378408-67cf0d13bc1b","photo-1496442226666-8d4d0e62e6e9","photo-1514565131-fce0801e5785","photo-1502602898657-3e91760cbb34","photo-1539037116277-4db20889f2d4","photo-1513635269975-59663e0ac1ad","photo-1533929736458-ca588d08c8be","photo-1493976040374-85c8e12f0c0e","photo-1545569341-9eb8b30979d9","photo-1528164344705-47542687000d","photo-1524413840807-0c8cb6fa808d","photo-1509316975850-ff9c5deb0cd9","photo-1441974231531-c6227db76b6e","photo-1506905925346-21bda4d32df4","photo-1464822759023-fed622ff2c3b","photo-1501785888041-af3ef285b470","photo-1470071459604-3b5ec3a7fe05","photo-1472214103451-9374bd1c798e","photo-1476514525535-07fb3b4ae5f1","photo-1503220317375-aaad61436b1b","photo-1488646953014-85cb44e25828","photo-1530521954074-e64f6810b32d","photo-1436491865332-7a61a109cc05","photo-1519681393784-d120267933ba","photo-1519683109079-d5f539e1542f","photo-1518098268026-4e89f1a2cd8e","photo-1509042239860-f550ce710b93","photo-1495474472287-4d71bcdd2085","photo-1554118811-1e0d58224f24","photo-1555396273-367ea4eb4db5","photo-1565299624946-b28f40a0ae38","photo-1567620905732-2d1ec7ab7445","photo-1540189549336-e6e99c429cbd","photo-1565958011703-44f9829ba187","photo-1484723091739-30a097e8f929","photo-1490645935967-10de6ba17061","photo-1512621776951-a57141f2eefd","photo-1504674900247-0877df9cc836","photo-1546069901-ba9599a7e63c","photo-1551218808-94e220e084d2","photo-1552566626-52f8b828add9","photo-1559339352-11d035aa65de","photo-1466978913421-dad2ebd01d17","photo-1555939594-58d7cb561ad1","photo-1565299507177-b0ac66763828","photo-1568901346375-23c9450c58cd","photo-1571091718767-18b5b1457add","photo-1579954115545-a95591f28bfc","photo-1497534446932-c925b458314e","photo-1551024709-8f23befc6f87","photo-1497034825429-c343d7c6a68f","photo-1501339847302-ac426a4a7cbb","photo-1559496417-e7f25cb247f3","photo-1445116572660-236099ec97a0","photo-1453614512568-c4024d13c247","photo-1521017432531-fbd92d768814","photo-1559925393-8be0ec4767c8","photo-1600093463592-8e36ae95ef56",
];

function getUnlimitedPhotos(count: number, offset: number) {
  const out: { id: string, name: string, img: string }[] = [];
  for (let i = 0; i < count; i++) {
    const idx = offset + i;
    const type = idx % 3;
    if (type === 0) {
      const unsplashId = UNSPLASH_IDS[idx % UNSPLASH_IDS.length];
      out.push({ id: `unsplash-${idx}-${Math.random()}`, name: `صورة ${idx + 1}`, img: `https://images.unsplash.com/${unsplashId}?w=800&q=80&auto=format&fit=crop` });
    } else if (type === 1) {
      out.push({ id: `picsum-${idx}-${Math.random()}`, name: `صورة ${idx + 1}`, img: `https://picsum.photos/seed/${idx}-${Math.floor(Math.random()*100000)}/800/1000` });
    } else {
      const keywords = ["travel","beach","food","city","cafe","sydney","paris","restaurant","nature","sunset"];
      const kw = keywords[idx % keywords.length];
      out.push({ id: `flickr-${idx}-${Math.random()}`, name: `صورة ${idx + 1}`, img: `https://loremflickr.com/800/1000/${kw}?random=${idx}-${Math.random()}` });
    }
  }
  return out;
}

const COUNTRIES = [
  { id: "USA", name: "أمريكا 🇺🇸", city: "New York, USA", time: "7:00 - 9:00 مساءً EST", diff: "أمريكا ورانا بـ 7 ساعات", hashtags: "#USA #America #NewYork #MoneyTips #SideHustle #Investing #PassiveIncome #FinancialFreedom #MakeMoneyOnline #USAMoney #AmericanDream #WealthBuilding #EntrepreneurUSA #FinanceUSA #MoneyMindset" },
  { id: "UK", name: "بريطانيا 🇬🇧", city: "London, UK", time: "6:00 - 8:00 مساءً GMT", diff: "بريطانيا ورانا بـ 2 ساعة", hashtags: "#UK #London #UKMoney #British #MoneyTipsUK #InvestingUK #SideHustleUK #FinancialFreedomUK #MakeMoneyUK #LondonLife #UKEntrepreneur #FinanceUK #WealthUK #MoneyUK" },
  { id: "AUS", name: "أستراليا 🇦🇺", city: "Sydney, Australia", time: "7:00 - 9:00 مساءً Sydney", diff: "أستراليا قدامنا بـ 9 ساعات - انشر الصبح عنا", hashtags: "#Australia #Sydney #SydneyOperaHouse #VisitSydney #Aussie #AustraliaTravel #SydneyLife #BondiBeach #DownUnder #TravelAustralia #SydneyHarbour #AussieLife #ExploreAustralia" },
  { id: "CAN", name: "كندا 🇨🇦", city: "Toronto, Canada", time: "7:00 - 9:00 مساءً EST", diff: "كندا ورانا بـ 7 ساعات", hashtags: "#Canada #Toronto #CanadaLife #Canadian #TorontoLife #ExploreCanada #VisitToronto #CanadaTravel #Ontario #MoneyCanada" },
  { id: "GER", name: "ألمانيا 🇩🇪", city: "Berlin, Germany", time: "6:00 - 8:00 مساءً", diff: "ألمانيا ورانا بساعة", hashtags: "#Germany #Berlin #Deutschland #BerlinLife #VisitBerlin #GermanyTravel #ExploreGermany #BerlinCity" },
  { id: "FRA", name: "فرنسا 🇫🇷", city: "Paris, France", time: "6:00 - 8:00 مساءً", diff: "فرنسا ورانا بساعة", hashtags: "#France #Paris #ParisLife #VisitParis #EiffelTower #Parisian #FranceTravel #ExploreFrance #ParisCity" },
  { id: "UAE", name: "الإمارات 🇦🇪", city: "Dubai, UAE", time: "7:00 - 9:00 مساءً", diff: "الإمارات قدامنا بساعة", hashtags: "#الامارات #دبي #ابوظبي #فلوس #استثمار #دخل_اضافي #تجارة #مشاريع #دبي_لايف #المال #ثراء #ريادة_اعمال #الامارات_اليوم #فلوسي" },
  { id: "SA", name: "السعودية 🇸🇦", city: "Riyadh, SA", time: "8:00 - 10:00 مساءً", diff: "السعودية نفس توقيتنا", hashtags: "#السعودية #الرياض #جدة #فلوس #استثمار #دخل_اضافي #تجارة #مشاريع #السعودية_اليوم #المال #ثراء #ريادة_اعمال #رؤية_2030 #فلوسي" },
];

// ===== 🖼️ كابشن الصورة - مخصص للصور فقط - قصة + سؤال + تفاعل =====
const PHOTO_CAPTIONS_EN = [
  (t: string) => `${t}\n\nI took this photo and I still can't believe it's real.\n\nSome places just hit different. You stand there and you forget everything.\n\nIf you could be here right now, who would you bring with you?\nTag them below 👇\n\nSave this for your bucket list - you'll thank me later.\n\nFollow for a new beautiful place every day.`,
  (t: string) => `${t}\n\nOkay be honest - rate this view 1 to 10 👇\n\nI give it a 100. This is the kind of place that makes you stop scrolling.\n\nWould you wake up early for this view? Yes or No?\nTell me in the comments.\n\nTag someone who needs a trip like this.\nSave it so you don't lose it.`,
  (t: string) => `${t}\n\nPOV: You finally stop working, you book the ticket, and you end up HERE.\n\nNo filters. No editing. Just real.\n\nWhat's the first thing you'd do if you were here?\nComment below - I read them all.\n\nShare this with your travel buddy.`,
  (t: string) => `${t}\n\nThis is your sign to book that trip.\n\nStop waiting for the perfect time. There is no perfect time.\n\nIf money wasn't a problem, where would you go first?\nComment your dream destination 👇\n\nSave this post for motivation.\nFollow for daily travel inspiration.`,
  (t: string) => `${t}\n\nI showed this photo to 3 people and all 3 said the same thing: "Take me there!"\n\nSo here it is. Your next destination.\n\nHave you ever been somewhere like this?\nYes / No - comment below.\n\nTag your best friend and say "We're going!"`,
  (t: string) => `${t}\n\nUnpopular opinion: The best therapy is a view like this.\n\nNo phone. No stress. Just this.\n\nDo you agree or disagree?\nLet's argue in the comments 😅\n\nSave this if you need a break right now.`,
];
// ===== 🖼️ كابشن الصورة بالعربي =====
const PHOTO_CAPTIONS_AR = [
  (t: string) => `${t}\n\nأخدت هاي الصورة ولسا مش مصدق انها حقيقية.\n\nفي أماكن بس توقف قدامها بتنسى كل شي.\n\nلو كنت هون هلأ، مين بتاخد معك؟\nمنشنو تحت 👇\n\nاحفظها لقائمة أحلامك - رح تشكرني بعدين.\n\nتابعني - كل يوم مكان جديد بجنن.`,
  (t: string) => `${t}\n\nبصراحة - قيّم هاد المنظر من 1 لـ 10 👇\n\nأنا بعطيه 100. هاد المنظر اللي بيخليك توقف سكرول.\n\nبتفيق بكير عشان هيك منظر؟ آه أو لا؟\nقلي بالتعليقات.\n\nمنشن حدا محتاج رحلة متل هي.`,
  (t: string) => `${t}\n\nتخيل: أخيراً وقفت شغل، حجزت تذكرة، وصرت هون.\n\nبدون فلتر. بدون تعديل. حقيقي.\n\nشو أول شي بتعملو إذا كنت هون؟\nاكتب بالتعليقات - بقرأهم كلهم.\n\nابعته لرفيق سفرك.`,
  (t: string) => `${t}\n\nهاي إشارة الك عشان تحجز هاي الرحلة.\n\nلا تستنى الوقت المثالي. ما في وقت مثالي.\n\nلو المصاري مش مشكلة، وين بتروح أول شي؟\nاكتب وجهة أحلامك 👇\n\nاحفظ هاد البوست عشان يحفزك.`,
  (t: string) => `${t}\n\nورجيت هاي الصورة لـ 3 أشخاص وكلهم قالو نفس الشي: "خدني لهون!"\n\nفهيها. وجهتك الجاية.\n\nعمرك رحت مكان متل هاد؟\nآه / لا - اكتب بالتعليقات.\n\nمنشن رفيقك وقلو "رايحين!"`,
  (t: string) => `${t}\n\nرأي غير شعبي: أحسن علاج هو منظر متل هاد.\n\nبدون تلفون. بدون ضغط. بس هاد.\n\nبتوافقني أو لا؟\nخلينا نتخانق بالتعليقات 😅\n\nاحفظها إذا محتاج بريك هلأ.`,
];
// ===== هاشتاغات الصور فقط - مختلفة عن الريلز =====
const PHOTO_HASHTAGS_EN = "#PhotoOfTheDay #TravelPhotography #BeautifulDestinations #Wanderlust #ExploreTheWorld #TravelGram #InstaTravel #NaturePhotography #CityPhotography #TravelInspo #BucketList #VacationVibes #TravelAddict #Sydney #Australia #PhotoLovers #TravelGoals #AmazingPlaces #DiscoverEarth";
const PHOTO_HASHTAGS_AR = "#صورة_اليوم #تصوير #سفر #سياحة #رحلات #اماكن_جميلة #استكشف_العالم #سيدني #استراليا #شاطئ #طبيعة #سفرتي #رحلتي #تصوير_سفر #اماكن_سياحية #عشاق_السفر #مناظر_طبيعية";

// ===== 🎬 هاشتاغات الريلز فقط - مختلفة عن الصور =====
const REELS_HASHTAGS_EN = "#facebookreels #viralreels #fyp #reels #viral #trending #moneytok #reelsinstagram #reelitfeelit #explorepage #reelsvideo";
const REELS_HASHTAGS_AR = "#ريلز #فيسبوك #ترند #فايرل #مال #فلوس #ريلز_انستغرام #اكسبلور";

function makeUniqueTopics(isEnglish: boolean, count: number, used: string[]) {
  const starts = isEnglish ? HOOK_STARTS_EN : HOOK_STARTS_AR;
  const words = isEnglish ? TOPIC_WORDS_EN : TOPIC_WORDS_AR;
  const ends = isEnglish ? HOOK_ENDS_EN : HOOK_ENDS_AR;
  const out: string[] = [];
  let guard = 0;
  while (out.length < count && guard < 200) {
    guard++;
    const s = starts[Math.floor(Math.random() * starts.length)];
    const w = words[Math.floor(Math.random() * words.length)];
    const e = ends[Math.floor(Math.random() * ends.length)];
    const style = Math.floor(Math.random() * 4);
    let t = "";
    if (style === 0) t = isEnglish ? `5 ways to grow ${w} ${e}` : `5 طرق لتكبير ${w} ${e}`;
    else if (style === 1) t = isEnglish ? `5 secrets about ${w} ${e}` : `5 أسرار عن ${w} ${e}`;
    else if (style === 2) t = isEnglish ? `${s} - 5 steps for ${w}` : `${s} - 5 خطوات لـ ${w}`;
    else t = isEnglish ? `How to master ${w} in 5 steps ${e}` : `كيف تتقن ${w} بـ 5 خطوات ${e}`;
    if (!out.includes(t) && !used.includes(t)) out.push(t);
  }
  return out;
}

function getTipsForTopic(topic: string, isEnglish: boolean) {
  const map = isEnglish ? TIPS_BY_TOPIC_EN : TIPS_BY_TOPIC_AR;
  const lower = topic.toLowerCase();
  let key = "default";
  if (lower.includes("saving") || topic.includes("مدخرات")) key = "savings";
  else if (lower.includes("wealth") || topic.includes("ثروت")) key = "wealth";
  else if (lower.includes("budget") || topic.includes("ميزاني")) key = "budget";
  else if (lower.includes("income") || topic.includes("دخل")) key = "income";
  else if (lower.includes("invest") || topic.includes("استثمار")) key = "investments";
  else if (lower.includes("hustle") || topic.includes("إضافي")) key = "hustle";
  else if (lower.includes("freedom") || topic.includes("حرية")) key = "freedom";
  else if (lower.includes("money") || topic.includes("فلوس")) key = "money";
  const pool = map[key] || map.default;
  return [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
}

function splitToLines(text: string, maxLen: number) {
  const words = text.split(" ");
  let lines: string[] = []; let cur = "";
  words.forEach(w => {
    const test = (cur + " " + w).trim();
    if (test.length > maxLen) { if (cur) lines.push(cur); cur = w; }
    else cur = test;
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

export default function Home() {
  const [niche, setNiche] = useState("money");
  const [country, setCountry] = useState("USA");
  const [topics, setTopics] = useState<string[]>([]);
  const [usedTopics, setUsedTopics] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState("");
  const [mode, setMode] = useState<"photo" | "video">("photo");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [currentTips, setCurrentTips] = useState<string[]>(TIPS_BY_TOPIC_EN.default.slice(0,5));
  const [displayTips, setDisplayTips] = useState<string[]>([]);
  const [typingIndex, setTypingIndex] = useState(-1);
  const [viralFilter, setViralFilter] = useState("الكل");
  const timeoutRef = useRef<any>(null);

  const [backgrounds, setBackgrounds] = useState(() => getUnlimitedPhotos(12, 0));
  const [bgOffset, setBgOffset] = useState(12);
  const [selectedBg, setSelectedBg] = useState(() => getUnlimitedPhotos(1, 0)[0]);

  const loadMorePhotos = () => {
    const fresh = getUnlimitedPhotos(12, bgOffset);
    setBackgrounds(prev => [...prev, ...fresh]);
    setBgOffset(prev => prev + 12);
  };
  const shufflePhotos = () => {
    const fresh = getUnlimitedPhotos(12, Math.floor(Math.random() * 100000));
    setBackgrounds(fresh);
    setSelectedBg(fresh[0]);
    setBgOffset(prev => prev + 12);
  };

  const isEnglish = country === "USA" || country === "UK" || country === "AUS" || country === "CAN" || country === "GER" || country === "FRA";
  const currentCountry = COUNTRIES.find(c => c.id === country)!;

  const startTypingPreview = (tipsToType: string[]) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDisplayTips([]);
    setTypingIndex(-1);
    let tipIdx = 0;
    let charIdx = 0;
    let current: string[] = [];
    const typeNext = () => {
      if (tipIdx >= tipsToType.length) { setTypingIndex(-1); return; }
      const full = tipsToType[tipIdx];
      if (charIdx === 0) {
        setTypingIndex(tipIdx);
        current = [...current, ""];
        setDisplayTips([...current]);
      }
      charIdx++;
      current[tipIdx] = full.slice(0, charIdx);
      setDisplayTips([...current]);
      if (charIdx < full.length) {
        timeoutRef.current = setTimeout(typeNext, 110);
      } else {
        tipIdx++;
        charIdx = 0;
        timeoutRef.current = setTimeout(typeNext, 400);
      }
    };
    timeoutRef.current = setTimeout(typeNext, 500);
  };

  useEffect(() => {
    if (selectedTopic && currentTips.length) startTypingPreview(currentTips);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [selectedTopic, currentTips]);

  const pickTips = (topic: string) => {
    const t = getTipsForTopic(topic, isEnglish);
    setCurrentTips(t);
  };

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      const fresh = makeUniqueTopics(isEnglish, 10, usedTopics);
      setUsedTopics(prev => [...prev, ...fresh].slice(-100));
      setTopics(fresh);
      setSelectedTopic(fresh[0]);
      pickTips(fresh[0]);
      setLoading(false);
    }, 500);
  };

  const randomTopic = () => {
    const fresh = makeUniqueTopics(isEnglish, 1, [...usedTopics, ...topics]);
    setUsedTopics(prev => [...prev, ...fresh].slice(-100));
    setSelectedTopic(fresh[0]);
    pickTips(fresh[0]);
  };

  const pickViralHook = (hook: typeof VIRAL_HOOKS[0]) => {
    const text = isEnglish ? hook.textEn : hook.textAr;
    setSelectedTopic(text);
    pickTips(text);
    setTopics(prev => [text, ...prev].slice(0, 10));
    window.scrollTo({ top: document.body.scrollHeight * 0.4, behavior: "smooth" });
  };
  const randomViralHook = () => {
    const h = VIRAL_HOOKS[Math.floor(Math.random() * VIRAL_HOOKS.length)];
    pickViralHook(h);
  };

  const tips = currentTips;

  // ===== 🖼️ كابشن الصورة - مختلف تماماً عن الريلز =====
  const getPhotoCaption = () => {
    const templates = isEnglish ? PHOTO_CAPTIONS_EN : PHOTO_CAPTIONS_AR;
    const template = templates[Math.floor(Math.random() * templates.length)];
    const photoTags = isEnglish ? PHOTO_HASHTAGS_EN : PHOTO_HASHTAGS_AR;
    // كابشن صور: قصة + سؤال + هاشتاغات صور فقط - ما فيه خطوات ولا START
    return `${template(selectedTopic)}\n\n.\n.\n.\n${photoTags}\n${currentCountry.hashtags}`;
  };

  // ===== 🎬 كابشن الريلز - مختلف تماماً عن الصورة =====
  const captionVideo = isEnglish
    ? `${selectedTopic} 👇\n\nMost people think you need a lot of money to start.\nTruth is: you just need the right steps.\n\nIn this video I break down 5 simple steps you can start TODAY - even if you have $0 experience.\n\n${tips.map((t,i)=>`Step ${i+1}: ${t}`).join("\n")}\n\nSave this video so you don't lose it.\nShare it with someone who needs to hear this.\nComment "START" and I'll send you the full guide.\n\nFollow for daily money tips - I post every day at 7PM EST.\n\n.\n.\n.\n${currentCountry.hashtags}\n\n${REELS_HASHTAGS_EN}`
    : `${selectedTopic} 👇\n\nأغلب الناس بيفكرو انو لازم يكون معك مصاري كتير عشان تبدأ.\nالحقيقة: انت بس محتاج الخطوات الصح.\n\nبهاد الفيديو شرحتلك 5 خطوات بسيطة بتبلش فيهم اليوم - حتى لو خبرتك صفر.\n\n${tips.map((t,i)=>`الخطوة ${i+1}: ${t}`).join("\n")}\n\nاحفظ الفيديو عشان ما يضيع منك.\nابعته لحدا محتاج يسمع هاد الكلام.\nاكتب "ابدأ" بالتعليقات وببعتلك الدليل الكامل.\n\nتابعني لنصايح يومية عن المال - بنزل كل يوم.\n\n.\n.\n.\n${currentCountry.hashtags}\n\n${REELS_HASHTAGS_AR}`;

  const caption = mode === "photo" ? getPhotoCaption() : captionVideo;

  const copyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ===== ✅ الصورة بتنزل نظيفة 100% - بدون أي كتابة =====
  const downloadPhoto = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080; canvas.height = 1350;
      const ctx = canvas.getContext("2d")!;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = selectedBg.img;
      await new Promise<void>((res) => { img.onload = () => res(); img.onerror = () => res(); });
      ctx.drawImage(img, 0, 0, 1080, 1350);
      const url = canvas.toDataURL("image/jpeg", 0.95);
      const a = document.createElement("a");
      a.href = url; a.download = `photo-${Date.now()}.jpg`;
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {
      alert("صار خطأ - جرب صورة تانية");
    }
    setDownloading(false);
  };

  const downloadVideo = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloadProgress(0);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080; canvas.height = 1920;
      const ctx = canvas.getContext("2d")!;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = selectedBg.img;
      await new Promise<void>((res) => { img.onload = () => res(); img.onerror = () => res(); });
      const drawFrame = (time: number) => {
        ctx.drawImage(img, 0, 0, 1080, 1920);
        const grad = ctx.createLinearGradient(0, 0, 0, 1920);
        grad.addColorStop(0, "rgba(0,0,0,0.45)");
        grad.addColorStop(0.5, "rgba(0,0,0,0.35)");
        grad.addColorStop(1, "rgba(0,0,0,0.55)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 1920);
        const lines = splitToLines(selectedTopic, 20);
        const titleHeight = lines.length * 84 + 56;
        ctx.fillStyle = "#000000";
        ctx.fillRect(40, 170, 1000, titleHeight);
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 3;
        ctx.strokeRect(40, 170, 1000, titleHeight);
        ctx.textAlign = "center";
        ctx.font = "900 58px Arial, sans-serif";
        lines.forEach((line, i) => {
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 10;
          ctx.lineJoin = "round";
          ctx.strokeText(line, 540, 260 + i * 84);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillText(line, 540, 260 + i * 84);
          ctx.fillText(line, 540, 260 + i * 84);
        });
        const TIME_PER_TIP = 2000;
        const MS_PER_CHAR = 90;
        tips.forEach((tip, i) => {
          const startTime = i * TIME_PER_TIP;
          if (time < startTime) return;
          const timeInTip = time - startTime;
          const charsToShow = Math.min(tip.length, Math.floor(timeInTip / MS_PER_CHAR));
          let display = tip.slice(0, charsToShow);
          const isTyping = charsToShow < tip.length;
          const blink = Math.floor(time / 300) % 2 === 0;
          if (isTyping && blink) display += "|";
          const y = 920 + i * 165;
          ctx.fillStyle = "#000000";
          ctx.fillRect(40, y, 1000, 132);
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 3;
          ctx.strokeRect(40, y, 1000, 132);
          ctx.fillStyle = "#FFFFFF";
          ctx.textAlign = "left";
          ctx.font = "900 54px Arial, sans-serif";
          ctx.fillText(`0${i + 1}`, 85, y + 84);
          ctx.fillText(`0${i + 1}`, 85, y + 84);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(195, y + 28, 4, 76);
          ctx.font = "900 42px Arial, sans-serif";
          ctx.textAlign = "left";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 8;
          ctx.lineJoin = "round";
          ctx.strokeText(display, 225, y + 84);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillText(display, 225, y + 84);
          ctx.fillText(display, 225, y + 84);
        });
        const finishedCount = Math.min(5, Math.floor(time / TIME_PER_TIP) + 1);
        if (finishedCount < 5) {
          const hookText = isEnglish ? "WAIT FOR #5 - IT'S THE BEST" : "استنى النقطة 5 - هي الأقوى";
          ctx.fillStyle = "#000000";
          ctx.fillRect(120, 1740, 840, 72);
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 2;
          ctx.strokeRect(120, 1740, 840, 72);
          ctx.fillStyle = "#FFFFFF";
          ctx.textAlign = "center";
          ctx.font = "900 36px Arial, sans-serif";
          ctx.fillText(hookText, 540, 1786);
          ctx.fillText(hookText, 540, 1786);
        }
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.font = "700 28px Arial, sans-serif";
        ctx.fillText("Follow for more", 540, 1862);
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        ctx.fillRect(0, 1910, 1080, 10);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 1910, 1080 * (time / 10000), 10);
      };
      const stream = (canvas as any).captureStream(30);
      const recorder = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp9" });
      const chunks: Blob[] = [];
      recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      const stopped = new Promise<void>(res => recorder.onstop = () => res());
      recorder.start();
      const start = performance.now();
      const tick = () => {
        const elapsed = performance.now() - start;
        drawFrame(elapsed);
        setDownloadProgress(Math.min(100, Math.round(elapsed / 100)));
        if (elapsed < 10000) requestAnimationFrame(tick);
        else recorder.stop();
      };
      requestAnimationFrame(tick);
      await stopped;
      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `reel-${Date.now()}.webm`;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      alert("صار خطأ بالتحميل - جرب من متصفح Chrome");
    }
    setDownloading(false);
    setDownloadProgress(0);
  };

  const filteredViral = viralFilter === "الكل" ? VIRAL_HOOKS : VIRAL_HOOKS.filter(h => h.type === viralFilter);
  const viralTypes = ["الكل", ...Array.from(new Set(VIRAL_HOOKS.map(h => h.type)))];

  return (
    <div className="min-h-screen bg-[#111111] flex justify-center">
      <div className="w-full max-w-[520px] bg-black text-white min-h-screen px-5 py-7 shadow-2xl border-x border-zinc-800">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🎬</div>
          <h1 className="text-[26px] font-black leading-tight">صانع محتوى فيسبوك</h1>
          <p className="text-zinc-400 text-[13px] mt-2">صور نظيفة + ريلز - كابشن مختلف لكل واحد 💵</p>
        </div>
        <div className="mb-7">
          <p className="text-[14px] font-bold mb-3">🎯 شو بدك تعمل؟</p>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setMode("photo")} className={`py-4 px-3 rounded-2xl text-[15px] font-black transition-all ${mode === "photo" ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/20 scale-[1.02]" : "bg-zinc-900 text-white border border-zinc-800"}`}>
              🖼️ صورة نظيفة<br/><span className="text-[11px] font-bold opacity-70">كابشن قصة + سؤال</span>
            </button>
            <button onClick={() => setMode("video")} className={`py-4 px-3 rounded-2xl text-[15px] font-black transition-all ${mode === "video" ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/20 scale-[1.02]" : "bg-zinc-900 text-white border border-zinc-800"}`}>
              🎬 فيديو ريلز<br/><span className="text-[11px] font-bold opacity-70">كابشن 5 خطوات + START</span>
            </button>
          </div>
        </div>
        <div className="mb-7">
          <p className="text-[14px] font-bold mb-3">🎯 اختار النيش</p>
          <div className="grid grid-cols-2 gap-3">
            {NICHES.map(n => (
              <button key={n.id} onClick={() => { setNiche(n.id); setTopics([]); setSelectedTopic(""); }}
                className={`py-3.5 px-3 rounded-2xl text-[14px] font-bold transition-all ${niche === n.id ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/20 scale-[1.02]" : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800"}`}>
                {n.name}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-7">
          <p className="text-[14px] font-bold mb-3">🌍 الدولة المستهدفة - اختار وين بدك تربح؟</p>
          <div className="grid grid-cols-2 gap-3">
            {COUNTRIES.map(c => (
              <button key={c.id} onClick={() => { setCountry(c.id); setTopics([]); setSelectedTopic(""); }}
                className={`py-3.5 px-3 rounded-2xl text-[14px] font-bold transition-all ${country === c.id ? "bg-white text-black shadow-lg shadow-white/10 scale-[1.02]" : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800"}`}>
                {c.name}
              </button>
            ))}
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3 mt-3 text-center">
            <p className="text-[12px] font-bold">📍 اللوكيشن: {currentCountry.city}</p>
            <p className="text-[11px] text-zinc-400 mt-1">🕐 أفضل وقت: {currentCountry.time} • {currentCountry.diff}</p>
            <p className="text-[11px] text-zinc-500 mt-1">{isEnglish ? "المحتوى راح يطلع بالانجليزي 🇺🇸" : "المحتوى راح يطلع بالعربي"}</p>
          </div>
        </div>

        <div className="mb-7 bg-gradient-to-b from-red-900/30 to-zinc-900 border border-red-500/30 rounded-3xl p-5">
          <h3 className="font-black text-[16px] mb-1">🔥 هوكات فيرال - بتجيب ملايين</h3>
          <p className="text-[12px] text-zinc-400 mb-3">الهوك هون للكابشن - مش جوا الصورة. كبس وحدة وبيصير عنوان الكابشن</p>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
            {viralTypes.map(t => (
              <button key={t} onClick={() => setViralFilter(t)} className={`shrink-0 px-3 py-2 rounded-full text-[12px] font-bold ${viralFilter === t ? "bg-red-500 text-white" : "bg-zinc-800"}`}>{t}</button>
            ))}
          </div>
          <button onClick={randomViralHook} className="w-full bg-red-500 py-3 rounded-xl text-[14px] font-black mb-3">🎲 هوك فيرال عشوائي - جرب حظك</button>
          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
            {filteredViral.map(h => {
              const txt = isEnglish ? h.textEn : h.textAr;
              const isActive = selectedTopic === txt;
              return (
                <button key={h.id} onClick={() => pickViralHook(h)} className={`w-full text-right p-3 rounded-2xl text-[13px] leading-relaxed transition-all ${isActive ? "bg-yellow-400 text-black font-bold" : "bg-black border border-zinc-800 hover:bg-zinc-800"}`}>
                  <span className="block text-[10px] opacity-70 mb-1">{h.type} • {h.tip}</span>
                  <span className="block font-bold">{txt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-3">
          <button onClick={generate} className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl text-[16px] shadow-lg shadow-yellow-400/20 active:scale-[0.98] transition-all">
            {loading ? "جاري التوليد... ⏳" : "✨ ولّد أفكار جديدة"}
          </button>
        </div>
        <div className="flex gap-3 mb-8">
          <button onClick={generate} className="flex-1 bg-zinc-900 border border-zinc-800 py-3 rounded-2xl text-[13px] font-bold hover:bg-zinc-800 transition-all">🔄 10 أفكار جديدة كلياً</button>
          <button onClick={randomTopic} className="flex-1 bg-zinc-900 border border-zinc-800 py-3 rounded-2xl text-[13px] font-bold hover:bg-zinc-800 transition-all">🎲 فكرة عشوائية جديدة</button>
        </div>
        {topics.length > 0 && (
          <div className="mb-8">
            <h3 className="font-bold text-[15px] mb-3">🔥 اختار هوك جديد:</h3>
            <div className="space-y-3">
              {topics.slice(0, 5).map(t => (
                <button key={t} onClick={() => { setSelectedTopic(t); pickTips(t); }} dir={isEnglish ? "ltr" : "rtl"}
                  className={`w-full text-center p-4 rounded-2xl text-[14px] leading-relaxed transition-all ${selectedTopic === t ? "bg-yellow-400 text-black font-bold shadow-lg shadow-yellow-400/20" : "bg-zinc-900 border border-zinc-800 hover:bg-zinc-800"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}
        {selectedTopic && (
          <>
            <div className="mb-8">
              <h3 className="font-bold text-[15px] mb-3">🖼️ اختار صورة - لا نهائية ♾️ ({backgrounds.length} صورة)</h3>
              <div className="grid grid-cols-3 gap-3">
                {backgrounds.map(b => (
                  <button key={b.id} onClick={() => setSelectedBg(b)} className="relative rounded-2xl overflow-hidden aspect-[4/5] border border-zinc-800">
                    <img src={b.img} loading="lazy" className="w-full h-full object-cover" alt={b.name} />
                    {selectedBg.id === b.id && <div className="absolute inset-0 border-[3px] border-yellow-400 rounded-2xl" />}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={loadMorePhotos} className="flex-1 bg-zinc-800 py-3 rounded-xl text-[13px] font-bold">⬇️ جيب 12 صورة جديدة - ما بيخلصو</button>
                <button onClick={shufflePhotos} className="flex-1 bg-yellow-400 text-black py-3 rounded-xl text-[13px] font-black">🎲 صور عشوائية جديدة كلياً</button>
              </div>
              <p className="text-[11px] text-zinc-500 text-center mt-2">كبس وحدة بتجيبلك 12 جداد - تقدر تعمل 1000 صورة باليوم ♾️</p>
            </div>
            {mode === "video" && (
              <div className="mb-6 bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
                <h3 className="font-bold text-[15px] mb-3">✍️ المعاينة - شوف كيف بتنكتب:</h3>
                <div className="space-y-2 min-h-[140px]">
                  {displayTips.map((t,i) => (
                    <div key={i} className={`flex gap-2 items-center text-[13px] p-2 rounded-xl ${typingIndex === i ? "bg-white/10 border border-white/40" : ""}`}>
                      <span className="bg-white text-black font-black w-6 h-6 rounded-full flex items-center justify-center text-[11px] shrink-0">{i+1}</span>
                      <span className="text-white font-bold">{t}{typingIndex === i && <span className="text-white animate-pulse text-[16px]">|</span>}</span>
                    </div>
                  ))}
                  {displayTips.length === 0 && <p className="text-zinc-500 text-[12px]">جاري الكتابة... ⌨️</p>}
                </div>
                <button onClick={() => startTypingPreview(currentTips)} className="w-full bg-zinc-800 py-2.5 rounded-xl text-[12px] font-bold mt-3">↻ إعادة الكتابة من الأول</button>
              </div>
            )}
            <div className="flex justify-center mb-5">
              {mode === "photo" ? (
                <div className="w-[280px] aspect-[4/5] rounded-[24px] overflow-hidden relative shadow-2xl border border-zinc-700 bg-black">
                  <img src={selectedBg.img} className="absolute inset-0 w-full h-full object-cover" alt="" />
                  <span className="absolute top-3 left-3 bg-black text-[10px] font-bold px-2.5 py-1 rounded-full">🖼️ صورة نظيفة - بدون كتابة ✅</span>
                </div>
              ) : (
                <div className="w-[280px] aspect-[9/16] rounded-[28px] overflow-hidden relative shadow-2xl border border-zinc-700 bg-black">
                  <img src={selectedBg.img} className="absolute inset-0 w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute inset-0 flex flex-col justify-between p-4">
                    <div className="bg-black border border-white rounded-2xl p-3 mt-6 shadow-xl">
                      <p dir={isEnglish ? "ltr" : "rtl"} className={`text-white font-black leading-tight text-center [text-shadow:0_2px_6px_rgba(0,0,0,1)] ${selectedTopic.length > 45 ? "text-[15px]" : "text-[19px]"}`}>{selectedTopic}</p>
                    </div>
                    <div className="space-y-2.5">
                      {displayTips.map((t, i) => (
                        <div key={i} dir={isEnglish ? "ltr" : "rtl"} className={`flex items-center gap-3 bg-black rounded-2xl px-4 py-3 shadow-xl ${typingIndex === i ? "border-2 border-white" : "border border-white/80"}`}>
                          <span className="text-white text-[13px] font-black tracking-wider shrink-0 w-7 text-center">0{i + 1}</span>
                          <span className="w-px h-6 bg-white shrink-0"></span>
                          <span className="text-white text-[13px] font-bold leading-snug text-left [text-shadow:0_2px_4px_rgba(0,0,0,1)]">{t}{typingIndex === i && <span className="text-white animate-pulse">|</span>}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-center text-[10px] text-white font-bold [text-shadow:0_1px_3px_rgba(0,0,0,1)]">Follow for more</p>
                  </div>
                  <span className="absolute top-3 left-3 bg-black text-[10px] font-bold px-2.5 py-1 rounded-full">10 ثواني</span>
                </div>
              )}
            </div>
            {mode === "photo" && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3 mb-3 text-center">
                <p className="text-[13px] font-bold">📝 الهوك رح ينزل بالكابشن - مش جوا الصورة</p>
                <p dir={isEnglish ? "ltr" : "rtl"} className="text-[12px] text-yellow-300 mt-1">{selectedTopic}</p>
              </div>
            )}
            {mode === "photo" ? (
              <button onClick={downloadPhoto} disabled={downloading} className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl mb-2 shadow-lg shadow-yellow-400/20 active:scale-[0.98] transition-all disabled:opacity-70">
                {downloading ? "⏳ جاري توليد الصورة..." : "🖼️ تحميل صورة نظيفة - جاهزة للربح 💵"}
              </button>
            ) : (
              <button onClick={downloadVideo} disabled={downloading} className="w-full bg-green-500 font-black py-4 rounded-2xl mb-2 shadow-lg shadow-green-500/20 active:scale-[0.98] transition-all disabled:opacity-70">
                {downloading ? `⏳ جاري توليد الفيديو... ${downloadProgress}%` : "⬇️ تحميل فيديو - 10 ثواني"}
              </button>
            )}
            {downloading && mode === "video" && (
              <div className="w-full h-2 bg-zinc-800 rounded-full mb-6 overflow-hidden">
                <div className="h-full bg-green-500 transition-all" style={{ width: `${downloadProgress}%` }} />
              </div>
            )}
            {!downloading && <div className="h-6 mb-2" />}
            <p className="text-[11px] text-zinc-500 text-center -mt-2 mb-6">{mode === "photo" ? "الصورة بتنزل JPG نظيفة - بدون أي نص - انشرها كمنشور عادي ✅" : "الفيديو بينزل .webm - فيسبوك بيقبلها عادي ✅"}</p>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 mb-5">
              <h4 className="font-bold mb-3">{mode === "photo" ? "📝 كابشن الصورة - قصة + سؤال 📸" : "📝 كابشن الريلز - 5 خطوات 🎬"}</h4>
              <p dir={isEnglish ? "ltr" : "rtl"} className="text-[13px] text-zinc-300 whitespace-pre-line leading-relaxed text-left">{caption}</p>
              <button onClick={copyCaption} className="w-full bg-green-600 py-4 rounded-2xl mt-4 font-bold text-[15px] active:scale-[0.98] transition-all shadow-lg shadow-green-600/20">
                {copied ? "✅ تم النسخ! الصقو بفيسبوك" : mode === "photo" ? "📋 نسخ كابشن الصورة + هاشتاغات الصور" : "📋 نسخ كابشن الريلز + هاشتاغات الريلز"}
              </button>
              <p className="text-[11px] text-zinc-500 mt-3 text-center">{mode === "photo" ? `كابشن صور: قصة + سؤال + منشن - هاشتاغات صور - مستهدف لـ ${currentCountry.city} 🎯` : `كابشن ريلز: 5 خطوات + اكتب START - هاشتاغات ريلز - مستهدف لـ ${currentCountry.city} 🎯`}</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 mb-5">
              <h4 className="font-bold mb-2">📍 وين تحط اللوكيشن؟</h4>
              <p dir="ltr" className="text-[16px] font-black text-left">📍 {currentCountry.city}</p>
              <p className="text-[12px] text-zinc-400 mt-2 leading-relaxed">لما تنشر → Add Location → اكتب {currentCountry.city.split(",")[0]} → اختار {currentCountry.city}</p>
              <p className="text-[12px] bg-yellow-900/40 text-yellow-200 p-3 rounded-xl mt-3">⚠️ مهم: لا تشغل GPS وانت بتنشر - حط اللوكيشن يدوياً</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 mb-7">
              <h4 className="font-bold mb-3">✍️ كيف تنشر {mode === "photo" ? "الصورة؟" : "على فيس ريلز؟"}</h4>
              <div className="space-y-2.5 text-[13px] text-zinc-300 leading-relaxed">
                {mode === "photo" ? (
                  <>
                    <p>1. افتح فيسبوك → اضغط + → Post / منشور عادي - مش ريلز</p>
                    <p>2. ارفع الصورة النظيفة اللي حملتها من هون</p>
                    <p>3. الصق كابشن الصورة - قصة + سؤال + هاشتاغات صور</p>
                    <p>4. Add Location → {currentCountry.city}</p>
                    <p>5. Audience → Public</p>
                    <p>6. لا تحط رابط بالكابشن</p>
                    <p>7. انشر بالوقت اللي تحت</p>
                    <p>8. انشر 3-5 صور باليوم - مو ورا بعض، بين كل وحدة ساعة</p>
                  </>
                ) : (
                  <>
                    <p>1. افتح فيسبوك → اضغط + → Reels</p>
                    <p>2. ارفع الفيديو اللي حملته من هون</p>
                    <p>3. الصق كابشن الريلز - 5 خطوات + هاشتاغات ريلز</p>
                    <p>4. Add Location → {currentCountry.city}</p>
                    <p>5. Audience → Public</p>
                    <p>6. لا تحط رابط بالكابشن</p>
                    <p>7. انشر بالوقت اللي تحت</p>
                    <p>8. ضيف الأغنية من داخل الفيس - عشان ما يجيك حقوق</p>
                  </>
                )}
              </div>
              <p className="text-[12px] text-zinc-400 mt-4 pt-3 border-t border-zinc-800">🕐 أفضل وقت: {currentCountry.time} | {currentCountry.diff}</p>
            </div>
            <button onClick={() => { setTopics([]); setSelectedTopic(""); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-full bg-zinc-800 border border-zinc-700 py-3.5 rounded-2xl font-bold mb-2 active:scale-[0.98] transition-all">🔄 ابدأ محتوى جديد</button>
          </>
        )}
      </div>
    </div>
  );
}
