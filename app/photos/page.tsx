"use client";
import { useState } from "react";

const UNSPLASH_IDS = [
  "photo-1506973035872-a4ec16b8e8d9","photo-1523482580672-f109ba8cb9be","photo-1520250497591-112f2f40a3f4","photo-1519046904884-53103b34b206","photo-1507525428034-b723cf961d3e","photo-1510414842594-a61c69b5ae57","photo-1517248135467-4c7edcad34c4","photo-1414235077428-338989a2e8c0","photo-1514933651103-005eec06c04b","photo-1470337458703-46ad1756a187","photo-1449824913935-59a10b8d2000","photo-1444723121867-7a241cacace9","photo-1480714378408-67cf0d13bc1b","photo-1496442226666-8d4d0e62e6e9","photo-1514565131-fce0801e5785","photo-1502602898657-3e91760cbb34","photo-1539037116277-4db20889f2d4","photo-1513635269975-59663e0ac1ad","photo-1533929736458-ca588d08c8be","photo-1493976040374-85c8e12f0c0e","photo-1545569341-9eb8b30979d9","photo-1528164344705-47542687000d","photo-1524413840807-0c8cb6fa808d","photo-1509316975850-ff9c5deb0cd9","photo-1441974231531-c6227db76b6e","photo-1506905925346-21bda4d32df4","photo-1464822759023-fed622ff2c3b","photo-1501785888041-af3ef285b470","photo-1470071459604-3b5ec3a7fe05","photo-1472214103451-9374bd1c798e","photo-1476514525535-07fb3b4ae5f1","photo-1503220317375-aaad61436b1b","photo-1488646953014-85cb44e25828","photo-1530521954074-e64f6810b32d","photo-1436491865332-7a61a109cc05","photo-1519681393784-d120267933ba","photo-1519683109079-d5f539e1542f","photo-1518098268026-4e89f1a2cd8e","photo-1509042239860-f550ce710b93","photo-1495474472287-4d71bcdd2085","photo-1554118811-1e0d58224f24","photo-1555396273-367ea4eb4db5","photo-1565299624946-b28f40a0ae38","photo-1567620905732-2d1ec7ab7445","photo-1540189549336-e6e99c429cbd","photo-1565958011703-44f9829ba187","photo-1484723091739-30a097e8f929","photo-1490645935967-10de6ba17061","photo-1512621776951-a57141f2eefd","photo-1504674900247-0877df9cc836","photo-1546069901-ba9599a7e63c","photo-1551218808-94e220e084d2","photo-1552566626-52f8b828add9","photo-1559339352-11d035aa65de","photo-1466978913421-dad2ebd01d17","photo-1555939594-58d7cb561ad1","photo-1565299507177-b0ac66763828","photo-1568901346375-23c9450c58cd","photo-1571091718767-18b5b1457add","photo-1579954115545-a95591f28bfc","photo-1497534446932-c925b458314e","photo-1551024709-8f23befc6f87","photo-1497034825429-c343d7c6a68f","photo-1501339847302-ac426a4a7cbb","photo-1559496417-e7f25cb247f3","photo-1445116572660-236099ec97a0","photo-1453614512568-c4024d13c247","photo-1521017432531-fbd92d768814","photo-1559925393-8be0ec4767c8","photo-1600093463592-8e36ae95ef56",
];

function getPhotosByNiche(count: number, offset: number, niche: string) {
  const out: { id: string, name: string, img: string }[] = [];
  const nicheKeywords: Record<string, string[]> = {
    travel: ["travel","beach","city","sydney","paris","sunset","nature"],
    food: ["food","restaurant","cafe","pizza","burger","pasta","coffee"],
    nature: ["nature","sunset","mountain","forest","lake","beach","landscape"],
    city: ["city","sydney","paris","newyork","london","street","architecture"],
    beach: ["beach","ocean","sunset","island","sea","surf"],
    cafe: ["cafe","coffee","restaurant","food","breakfast"],
  };
  const keywords = nicheKeywords[niche] || nicheKeywords.travel;
  for (let i = 0; i < count; i++) {
    const idx = offset + i;
    const type = idx % 3;
    if (type === 0) {
      const unsplashId = UNSPLASH_IDS[(idx + niche.length * 7) % UNSPLASH_IDS.length];
      out.push({ id: `unsplash-${niche}-${idx}-${Math.random()}`, name: `صورة ${idx + 1}`, img: `https://images.unsplash.com/${unsplashId}?w=800&q=80&auto=format&fit=crop` });
    } else if (type === 1) {
      out.push({ id: `picsum-${niche}-${idx}-${Math.random()}`, name: `صورة ${idx + 1}`, img: `https://picsum.photos/seed/${niche}-${idx}-${Math.floor(Math.random()*100000)}/800/1000` });
    } else {
      const kw = keywords[idx % keywords.length];
      out.push({ id: `flickr-${niche}-${idx}-${Math.random()}`, name: `صورة ${idx + 1}`, img: `https://loremflickr.com/800/1000/${kw}?random=${idx}-${Math.random()}` });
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

const PHOTO_NICHES = [
  { id: "travel", name: "سفر ✈️" },
  { id: "food", name: "أكل 🍔" },
  { id: "nature", name: "طبيعة 🌿" },
  { id: "city", name: "مدينة 🏙️" },
  { id: "beach", name: "شاطئ 🏖️" },
  { id: "cafe", name: "كافيه ☕" },
];

const PHOTO_HOOKS_BY_NICHE: Record<string, { en: string[], ar: string[] }> = {
  travel: {
    en: ["This place is unreal - would you go here?", "This place in Sydney costs $0 to visit", "POV: You finally visit the place you saved", "Bucket list vibes - Sydney is unreal", "This is your sign to book that trip", "Stop scrolling - look at this view"],
    ar: ["هاد المكان خيال - بتروح عليه؟", "هاد المكان بسيدني مجاني - $0", "تخيل: أخيراً زرت المكان اللي حفظتو", "سيدني خيال - لازم تزورها", "هاي إشارة الك عشان تحجز هاي الرحلة", "وقف سكرول - شوف هاد المنظر"],
  },
  food: {
    en: ["This $2 meal tastes better than a $50 restaurant", "I made dinner with only 3 ingredients", "Rate this food 1 to 10 - be honest", "Would you eat this? Yes or No?", "This looks too good to be real", "POV: You finally try the viral recipe"],
    ar: ["هاد الأكل بـ 2$ أطيب من مطعم بـ 50$", "عملت عشا بـ 3 مكونات بس", "قيّم هاد الأكل من 1 لـ 10 - بصراحة", "بتاكل هاد؟ آه أو لا؟", "هاد الأكل بجنن - مش معقول", "تخيل: أخيراً جربت الوصفة المنتشرة"],
  },
  nature: {
    en: ["The best therapy is a view like this", "Nature hits different here", "I can't believe this is real", "No filter needed for this view", "This is what peace looks like", "Would you wake up early for this view?"],
    ar: ["أحسن علاج هو منظر متل هاد", "الطبيعة هون غير", "مش معقول هاد حقيقي", "بدون فلتر - هاد المنظر حقيقي", "هاد هو السلام", "بتفيق بكير عشان هيك منظر؟"],
  },
  city: {
    en: ["This city never sleeps", "City vibes hit different at night", "Would you live in this city?", "POV: Your first day in this city", "This city is unreal", "Rate this city 1 to 10"],
    ar: ["هاي المدينة ما بتنام", "أجواء المدينة بالليل غير", "بتعيش بهاي المدينة؟", "تخيل: أول يوم الك بهاي المدينة", "هاي المدينة خيال", "قيّم هاي المدينة من 1 لـ 10"],
  },
  beach: {
    en: ["Beach day hits different", "This beach is free to visit", "POV: You finally reach the beach", "Salt, sun and no worries", "Would you swim here?", "Save this beach for summer"],
    ar: ["يوم الشاطئ غير", "هاد الشاطئ مجاني", "تخيل: أخيراً وصلت الشاطئ", "ملح وشمس وبدون هموم", "بتسبح هون؟", "احفظ هاد الشاطئ للصيف"],
  },
  cafe: {
    en: ["Best coffee in town - agree?", "POV: Your morning coffee looks like this", "This cafe is a vibe", "Coffee first, then everything", "Rate this coffee 1 to 10", "Would you study here?"],
    ar: ["أطيب قهوة بالبلد - بتوافق؟", "تخيل: قهوة الصبح شكلها هيك", "هاد الكافيه أجواء", "قهوة أول، بعدين كل شي", "قيّم هاي القهوة من 1 لـ 10", "بتدرس هون؟"],
  },
};

const PHOTO_CAPTIONS_EN = [
  (t: string) => `${t}\n\nI took this photo and I still can't believe it's real.\n\nSome places just hit different. You stand there and you forget everything.\n\nIf you could be here right now, who would you bring with you?\nTag them below 👇\n\nSave this for your bucket list - you'll thank me later.\n\nFollow for a new beautiful place every day.`,
  (t: string) => `${t}\n\nOkay be honest - rate this 1 to 10 👇\n\nI give it a 100. This is the kind of place that makes you stop scrolling.\n\nWould you come here? Yes or No?\nTell me in the comments.\n\nTag someone who needs this.\nSave it so you don't lose it.`,
  (t: string) => `${t}\n\nPOV: You finally stop working, you book the ticket, and you end up HERE.\n\nNo filters. No editing. Just real.\n\nWhat's the first thing you'd do if you were here?\nComment below - I read them all.\n\nShare this with your friend.`,
  (t: string) => `${t}\n\nThis is your sign.\n\nStop waiting for the perfect time. There is no perfect time.\n\nIf you could go anywhere, where would you go first?\nComment your dream place 👇\n\nSave this post for motivation.\nFollow for daily inspiration.`,
  (t: string) => `${t}\n\nI showed this photo to 3 people and all 3 said the same thing: "Take me there!"\n\nSo here it is. Your next destination.\n\nHave you ever been somewhere like this?\nYes / No - comment below.\n\nTag your best friend and say "We're going!"`,
  (t: string) => `${t}\n\nUnpopular opinion: The best therapy is a view like this.\n\nNo phone. No stress. Just this.\n\nDo you agree or disagree?\nLet's argue in the comments.\n\nSave this if you need a break right now.`,
];
const PHOTO_CAPTIONS_AR = [
  (t: string) => `${t}\n\nأخدت هاي الصورة ولسا مش مصدق انها حقيقية.\n\nفي أماكن بس توقف قدامها بتنسى كل شي.\n\nلو كنت هون هلأ، مين بتاخد معك؟\nمنشنو تحت 👇\n\nاحفظها لقائمة أحلامك - رح تشكرني بعدين.\n\nتابعني - كل يوم مكان جديد بجنن.`,
  (t: string) => `${t}\n\nبصراحة - قيّم هاد من 1 لـ 10 👇\n\nأنا بعطيه 100. هاد اللي بيخليك توقف سكرول.\n\nبتجي لهون؟ آه أو لا؟\nقلي بالتعليقات.\n\nمنشن حدا محتاج هيك.`,
  (t: string) => `${t}\n\nتخيل: أخيراً وقفت شغل، حجزت تذكرة، وصرت هون.\n\nبدون فلتر. بدون تعديل. حقيقي.\n\nشو أول شي بتعملو إذا كنت هون؟\nاكتب بالتعليقات - بقرأهم كلهم.\n\nابعته لرفيقك.`,
  (t: string) => `${t}\n\nهاي إشارة الك.\n\nلا تستنى الوقت المثالي. ما في وقت مثالي.\n\nلو بتقدر تروح وين ما بدك، وين بتروح أول شي؟\nاكتب مكان أحلامك 👇\n\nاحفظ هاد البوست عشان يحفزك.`,
  (t: string) => `${t}\n\nورجيت هاي الصورة لـ 3 أشخاص وكلهم قالو نفس الشي: "خدني لهون!"\n\nفهيها. وجهتك الجاية.\n\nعمرك رحت مكان متل هاد؟\nآه / لا - اكتب بالتعليقات.\n\nمنشن رفيقك وقلو "رايحين!"`,
  (t: string) => `${t}\n\nرأي غير شعبي: أحسن علاج هو منظر متل هاد.\n\nبدون تلفون. بدون ضغط. بس هاد.\n\nبتوافقني أو لا؟\nخلينا نتخانق بالتعليقات.\n\nاحفظها إذا محتاج بريك هلأ.`,
];
const PHOTO_HASHTAGS_BY_NICHE: Record<string, { en: string, ar: string }> = {
  travel: { en: "#PhotoOfTheDay #TravelPhotography #BeautifulDestinations #Wanderlust #ExploreTheWorld #TravelGram #InstaTravel #TravelInspo #BucketList #VacationVibes #TravelAddict #Sydney #Australia #TravelGoals #AmazingPlaces", ar: "#صورة_اليوم #تصوير #سفر #سياحة #رحلات #اماكن_جميلة #استكشف_العالم #سيدني #استراليا #سفرتي #رحلتي #تصوير_سفر #اماكن_سياحية #عشاق_السفر" },
  food: { en: "#FoodPhotography #Foodie #FoodLover #InstaFood #Foodstagram #Delicious #Yummy #FoodPorn #Homemade #Recipe #FoodBlogger #Tasty #DinnerIdeas #FoodieLife", ar: "#اكل #تصوير_اكل #اكلات #وصفات #طبخ #اكل_بيتي #شهي #لذيذ #عشاق_الاكل #وصفة_اليوم" },
  nature: { en: "#NaturePhotography #NatureLovers #BeautifulNature #LandscapePhotography #NatureGram #ExploreNature #Outdoors #MountainViews #SunsetLovers #NatureVibes #EarthPix #DiscoverEarth", ar: "#طبيعة #تصوير_طبيعة #مناظر_طبيعية #طبيعة_جميلة #عشاق_الطبيعة #غروب #جبال #بحر #تصوير" },
  city: { en: "#CityPhotography #CityLife #UrbanPhotography #StreetPhotography #CityVibes #Downtown #CityLights #Architecture #CityViews #ExploreCity #UrbanLife", ar: "#مدينة #تصوير_مدينة #حياة_المدينة #شوارع #عمران #مدن_العالم #تصوير_شوارع" },
  beach: { en: "#BeachLife #BeachVibes #OceanLovers #BeachDay #SummerVibes #SeaSide #BeachPhotography #IslandLife #SunAndSand #BeachGoals", ar: "#شاطئ #بحر #صيف #اجواء_صيفية #تصوير_بحر #عشاق_البحر #رحلة_شاطئ" },
  cafe: { en: "#CafeLife #CoffeeLovers #CoffeeTime #CafeHopping #CoffeeGram #CafeVibes #LatteArt #CoffeeShop #MorningCoffee #CafePhotography", ar: "#كافيه #قهوة #عشاق_القهوة #قهوة_الصباح #كافيهات #تصوير_قهوة #اجواء_كافيه" },
};

export default function PhotosPage() {
  const [country, setCountry] = useState("AUS");
  const [photoNiche, setPhotoNiche] = useState("travel");
  const [selectedHook, setSelectedHook] = useState("");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [backgrounds, setBackgrounds] = useState(() => getPhotosByNiche(12, 0, "travel"));
  const [bgOffset, setBgOffset] = useState(12);
  const [selectedBg, setSelectedBg] = useState(() => getPhotosByNiche(1, 0, "travel")[0]);

  const isEnglish = country === "USA" || country === "UK" || country === "AUS" || country === "CAN" || country === "GER" || country === "FRA";
  const currentCountry = COUNTRIES.find(c => c.id === country)!;
  const hooks = isEnglish ? PHOTO_HOOKS_BY_NICHE[photoNiche].en : PHOTO_HOOKS_BY_NICHE[photoNiche].ar;

  const changeNiche = (niche: string) => {
    setPhotoNiche(niche);
    setSelectedHook("");
    const fresh = getPhotosByNiche(12, 0, niche);
    setBackgrounds(fresh);
    setSelectedBg(fresh[0]);
    setBgOffset(12);
  };

  const loadMorePhotos = () => {
    const fresh = getPhotosByNiche(12, bgOffset, photoNiche);
    setBackgrounds(prev => [...prev, ...fresh]);
    setBgOffset(prev => prev + 12);
  };
  const shufflePhotos = () => {
    const fresh = getPhotosByNiche(12, Math.floor(Math.random() * 100000), photoNiche);
    setBackgrounds(fresh);
    setSelectedBg(fresh[0]);
    setBgOffset(prev => prev + 12);
  };

  const getCaption = () => {
    if (!selectedHook) return "";
    const templates = isEnglish ? PHOTO_CAPTIONS_EN : PHOTO_CAPTIONS_AR;
    const template = templates[Math.floor(Math.random() * templates.length)];
    const nicheTags = PHOTO_HASHTAGS_BY_NICHE[photoNiche];
    const photoTags = isEnglish ? nicheTags.en : nicheTags.ar;
    return `${template(selectedHook)}\n\n.\n.\n.\n${photoTags}\n${currentCountry.hashtags}`;
  };
  const caption = getCaption();

  const copyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
    } catch (e) { alert("صار خطأ - جرب صورة تانية"); }
    setDownloading(false);
  };

  const randomHook = () => {
    const h = hooks[Math.floor(Math.random() * hooks.length)];
    setSelectedHook(h);
  };

  return (
    <div className="min-h-screen bg-[#111111] flex justify-center">
      <div className="w-full max-w-[520px] bg-black text-white min-h-screen px-5 py-7 shadow-2xl border-x border-zinc-800">
        <div className="text-center mb-6">
          <a href="/" className="text-[12px] text-zinc-400">← رجوع للريلز</a>
          <div className="text-4xl mb-2 mt-2">🖼️</div>
          <h1 className="text-[26px] font-black leading-tight">صفحة الصور</h1>
          <p className="text-zinc-400 text-[13px] mt-2">صور نظيفة 100% - بدون كتابة - للبونص 💵</p>
          <div className="bg-green-900/30 border border-green-500/30 rounded-2xl p-3 mt-4 text-[12px] leading-relaxed">
            ✅ الصورة نظيفة - الكتابة بالكابشن بس<br/>✅ انشر 3-5 صور باليوم - بين كل وحدة ساعة
          </div>
        </div>

        <div className="mb-7">
          <p className="text-[14px] font-bold mb-3">📸 نيش الصورة - شو نوع الصورة؟</p>
          <div className="grid grid-cols-3 gap-3">
            {PHOTO_NICHES.map(n => (
              <button key={n.id} onClick={() => changeNiche(n.id)}
                className={`py-3.5 px-2 rounded-2xl text-[13px] font-bold transition-all ${photoNiche === n.id ? "bg-yellow-400 text-black shadow-lg scale-[1.02]" : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800"}`}>
                {n.name}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-zinc-500 text-center mt-2">لما تغير النيش - الصور والهوكات والهاشتاغات كلهم بيتغيرو</p>
        </div>

        <div className="mb-7">
          <p className="text-[14px] font-bold mb-3">🌍 الدولة المستهدفة</p>
          <div className="grid grid-cols-2 gap-3">
            {COUNTRIES.map(c => (
              <button key={c.id} onClick={() => { setCountry(c.id); setSelectedHook(""); }}
                className={`py-3.5 px-3 rounded-2xl text-[14px] font-bold transition-all ${country === c.id ? "bg-white text-black shadow-lg scale-[1.02]" : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800"}`}>
                {c.name}
              </button>
            ))}
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3 mt-3 text-center">
            <p className="text-[12px] font-bold">📍 اللوكيشن: {currentCountry.city}</p>
            <p className="text-[11px] text-zinc-400 mt-1">🕐 أفضل وقت: {currentCountry.time} • {currentCountry.diff}</p>
          </div>
        </div>

        <div className="mb-7">
          <p className="text-[14px] font-bold mb-3">✍️ هوك الصورة - {PHOTO_NICHES.find(n=>n.id===photoNiche)?.name} - هاد رح يروح للكابشن</p>
          <button onClick={randomHook} className="w-full bg-red-500 py-3 rounded-xl text-[14px] font-black mb-3">🎲 هوك عشوائي</button>
          <div className="space-y-2">
            {hooks.map(h => (
              <button key={h} onClick={() => setSelectedHook(h)} dir={isEnglish ? "ltr" : "rtl"}
                className={`w-full text-center p-3.5 rounded-2xl text-[14px] leading-relaxed transition-all ${selectedHook === h ? "bg-yellow-400 text-black font-bold" : "bg-zinc-900 border border-zinc-800 hover:bg-zinc-800"}`}>
                {h}
              </button>
            ))}
          </div>
        </div>

        {selectedHook && (
          <>
            <div className="mb-8">
              <h3 className="font-bold text-[15px] mb-3">🖼️ صور {PHOTO_NICHES.find(n=>n.id===photoNiche)?.name} - لا نهائية ♾️ ({backgrounds.length})</h3>
              <div className="grid grid-cols-3 gap-3">
                {backgrounds.map(b => (
                  <button key={b.id} onClick={() => setSelectedBg(b)} className="relative rounded-2xl overflow-hidden aspect-[4/5] border border-zinc-800">
                    <img src={b.img} loading="lazy" className="w-full h-full object-cover" alt={b.name} />
                    {selectedBg.id === b.id && <div className="absolute inset-0 border-[3px] border-yellow-400 rounded-2xl" />}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={loadMorePhotos} className="flex-1 bg-zinc-800 py-3 rounded-xl text-[13px] font-bold">⬇️ 12 صورة جديدة</button>
                <button onClick={shufflePhotos} className="flex-1 bg-yellow-400 text-black py-3 rounded-xl text-[13px] font-black">🎲 صور عشوائية جديدة</button>
              </div>
            </div>

            <div className="flex justify-center mb-5">
              <div className="w-[280px] aspect-[4/5] rounded-[24px] overflow-hidden relative shadow-2xl border border-zinc-700 bg-black">
                <img src={selectedBg.img} className="absolute inset-0 w-full h-full object-cover" alt="" />
                <span className="absolute top-3 left-3 bg-black text-[10px] font-bold px-2.5 py-1 rounded-full">🖼️ نظيفة - بدون كتابة ✅</span>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3 mb-3 text-center">
              <p className="text-[13px] font-bold">📝 الهوك رح ينزل بالكابشن</p>
              <p dir={isEnglish ? "ltr" : "rtl"} className="text-[12px] text-yellow-300 mt-1">{selectedHook}</p>
            </div>

            <button onClick={downloadPhoto} disabled={downloading} className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl mb-2 shadow-lg shadow-yellow-400/20 active:scale-[0.98] transition-all disabled:opacity-70">
              {downloading ? "⏳ جاري توليد الصورة..." : "🖼️ تحميل صورة نظيفة 💵"}
            </button>
            <p className="text-[11px] text-zinc-500 text-center mb-6">JPG نظيفة - بدون أي نص - انشرها كمنشور عادي</p>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 mb-5">
              <h4 className="font-bold mb-3">📝 كابشن الصورة - {PHOTO_NICHES.find(n=>n.id===photoNiche)?.name} 📸</h4>
              <p dir={isEnglish ? "ltr" : "rtl"} className="text-[13px] text-zinc-300 whitespace-pre-line leading-relaxed text-left">{caption}</p>
              <button onClick={copyCaption} className="w-full bg-green-600 py-4 rounded-2xl mt-4 font-bold text-[15px] active:scale-[0.98] transition-all">
                {copied ? "✅ تم النسخ! الصقو بفيسبوك" : "📋 نسخ كابشن الصورة + هاشتاغات الصور"}
              </button>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 mb-5">
              <h4 className="font-bold mb-2">📍 وين تحط اللوكيشن؟</h4>
              <p dir="ltr" className="text-[16px] font-black text-left">📍 {currentCountry.city}</p>
              <p className="text-[12px] text-zinc-400 mt-2">Add Location → اكتب {currentCountry.city.split(",")[0]} → اختار {currentCountry.city}</p>
              <p className="text-[12px] bg-yellow-900/40 text-yellow-200 p-3 rounded-xl mt-3">⚠️ لا تشغل GPS - حط اللوكيشن يدوياً</p>
            </div>

            <button onClick={() => { setSelectedHook(""); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-full bg-zinc-800 border border-zinc-700 py-3.5 rounded-2xl font-bold mb-2">🔄 صورة جديدة</button>
          </>
        )}
      </div>
    </div>
  );
}
