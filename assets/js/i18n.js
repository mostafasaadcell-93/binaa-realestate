/**
 * English → Arabic. Keys are the exact English text on the page (static HTML and the
 * strings site.js renders). Static text nodes and labels are swapped in place; site.js
 * calls BN_I18N.tr("English") for everything it builds.
 * Headlines that carry a bold word are swapped as a whole: the key is the element's HTML.
 * Please confirm with the client: the Arabic spelling of "Zaydaniyeh" (written الزيدانية here).
 * The owner's name is kept in Latin letters until its Arabic spelling is confirmed.
 */
window.BN_AR = {
  /* Header, tabs, intro */
  "Home": "الرئيسية",
  "Projects": "المشاريع",
  "Booking": "الحجز",
  "About us": "من نحن",
  "Contact us": "اتصل بنا",
  "Book a site visit": "احجز زيارة للموقع",
  "Tap to skip": "اضغط للتخطي",
  "Saved projects": "المشاريع المحفوظة",
  "Binaa Real Estate, home": "بناء العقارية، الرئيسية",
  "Binaa Real Estate": "بناء العقارية",
  "Main": "القائمة الرئيسية",
  "Footer": "روابط التذييل",
  "Close": "إغلاق",
  "Photo viewer": "عارض الصور",
  "Close photo": "إغلاق الصورة",
  "Previous photo": "الصورة السابقة",
  "Next photo": "الصورة التالية",
  "Chat with Binaa Real Estate on WhatsApp": "تواصل مع بناء العقارية عبر واتساب",

  /* Hero */
  "Real estate development in Saida": "تطوير عقاري في صيدا",
  "<b>Upgrade</b> your living standard.": "<b>ارتقِ</b> بمستوى معيشتك.",
  "From <b>blueprint</b> to reality.": "من <b>المخطط</b> إلى الواقع.",
  "Give your <b>dreams</b> a destination.": "امنح <b>أحلامك</b> وجهةً تبلغها.",
  "A home that <b>grows with you.</b>": "بيت <b>يكبر معك.</b>",
  "Bookings are now open for Binaa 46, 47 in Majdelyoun. Three-bedroom apartments, starting from $180,000.": "بدأ الحجز في مشروع بناء 46، 47 في مجدليون. شقق من ثلاث غرف نوم، بأسعار تبدأ من 180,000 $.",
  "View the project": "شاهد المشروع",
  "Now booking": "الحجز مفتوح",
  "Binaa 46, 47": "بناء 46، 47",
  "Majdelyoun": "مجدليون",

  /* Quick enquiry */
  "Quick enquiry": "استفسار سريع",
  "Apartment": "الشقة",
  "3 bedrooms": "3 غرف نوم",
  "3 bedrooms + maid's room": "3 غرف نوم + غرفة خادمة",
  "I'd like": "أرغب في",
  "The price list": "قائمة الأسعار",
  "The floor plans": "المخططات",
  "A site visit": "زيارة للموقع",
  "the price list": "الحصول على قائمة الأسعار",
  "the floor plans": "الحصول على المخططات",
  "a site visit": "حجز زيارة للموقع",
  "Ask on WhatsApp": "اسأل عبر واتساب",

  /* Facts */
  "starting price": "السعر يبدأ من",
  "3 bed": "3 غرف نوم",
  "with or without a maid's room": "مع غرفة خادمة أو بدونها",
  "next to Zaydaniyeh": "قرب الزيدانية",
  "Open": "مفتوح",
  "bookings for Binaa 46, 47": "الحجز في بناء 46، 47",

  /* How we can help */
  "How we can <b>help</b>": "كيف <b>نساعدك</b>",
  "Book an apartment": "احجز شقة",
  "Bookings are open for Binaa 46, 47. Choose three bedrooms, or three bedrooms with a maid's room.": "الحجز مفتوح في بناء 46، 47. اختر شقة من ثلاث غرف نوم، أو ثلاث غرف نوم مع غرفة خادمة.",
  "Start your booking": "ابدأ الحجز",
  "Visit the site": "زُر الموقع",
  "See the location in Majdelyoun, next to Zaydaniyeh, with our team before you decide.": "تعرّف على الموقع في مجدليون، قرب الزيدانية، برفقة فريقنا قبل أن تقرّر.",
  "Develop your land": "طوّر أرضك",
  "Own a plot around Saida? Tell us about it and we will call you to talk it through.": "تملك قطعة أرض في محيط صيدا؟ أخبرنا عنها وسنتصل بك لنتحدث في التفاصيل.",
  "Tell us about your land": "أخبرنا عن أرضك",

  /* Projects on home */
  "Our <b>projects</b>": "<b>مشاريعنا</b>",
  "All projects": "كل المشاريع",
  "View project": "عرض المشروع",
  "Sample": "نموذج",
  "Coming soon": "قريبًا",
  "Delivered": "تم التسليم",
  "Photos coming soon": "الصور قريبًا",
  "Save": "حفظ",
  "Remove": "إزالة",

  /* Blueprint to reality */
  "How we build": "كيف نبني",
  "From <b>blueprint</b> to <b>reality</b>": "من <b>المخطط</b> إلى <b>الواقع</b>",
  "We take each project from the first drawing to the finished building. Scroll and watch this one go from paper to paint.": "نرافق كل مشروع من أول رسم حتى المبنى المنجز. مرّر الصفحة وشاهد هذا المبنى ينتقل من الورق إلى الواقع.",
  "Blueprint": "المخطط",
  "Reality": "الواقع",

  /* What Binaa stands for */
  "What Binaa <b>stands for</b>": "ما الذي <b>يميّز بناء</b>",
  "Designed beyond the ordinary": "تصميم يتخطى المألوف",
  "Pitched roofs, tall windows and warm facades give each building its own character.": "أسقف مائلة ونوافذ عالية وواجهات دافئة تمنح كل مبنى شخصيته.",
  "From blueprint to reality": "من المخطط إلى الواقع",
  "We take each project from the first drawing to the finished building.": "نرافق كل مشروع من أول رسم حتى المبنى المنجز.",
  "A destination for your dreams": "وجهة لأحلامك",
  "Homes in residential areas around Saida, starting with Majdelyoun.": "بيوت في مناطق سكنية في محيط صيدا، والبداية من مجدليون.",
  "A home that grows with you": "بيت يكبر معك",
  "Three-bedroom layouts, with the option of a maid's room, sized for family life.": "شقق من ثلاث غرف نوم، مع خيار غرفة خادمة، بمساحات تناسب حياة العائلة.",

  /* Land owners */
  "For land owners": "لأصحاب الأراضي",
  "Own land around <b>Saida?</b>": "تملك أرضًا في محيط <b>صيدا؟</b>",
  "Your real estate project comes true in our hands. Tell us about your plot in one minute.": "مشروعك العقاري على ايدينا بيتحقق. أخبرنا عن أرضك في دقيقة واحدة.",
  "Share where the land is and its size": "أخبرنا بموقع الأرض ومساحتها",
  "Our team calls you back": "يتصل بك فريقنا",
  "We visit the land together and talk through the options": "نزور الأرض معًا ونناقش الخيارات",
  "Land location": "موقع الأرض",
  "Town or area": "البلدة أو المنطقة",
  "Plot size": "مساحة الأرض",
  "Send details on WhatsApp": "أرسل التفاصيل عبر واتساب",
  "Hello, I own land and I'd like to talk about developing it with Binaa.": "مرحبًا، أملك أرضًا وأود التحدث عن تطويرها مع بناء.",
  "Location": "الموقع",
  "Not given": "غير محددة",
  "where the land is": "موقع الأرض",
  "WhatsApp opens with your land details filled in. Press send there and we'll call you.": "سيفتح واتساب وفيه تفاصيل أرضك جاهزة. اضغط إرسال وسنتصل بك.",

  /* Projects page */
  "Bookings are open for Binaa 46, 47 in Majdelyoun. New projects are added here as they launch.": "الحجز مفتوح في بناء 46، 47 في مجدليون. تُضاف المشاريع الجديدة هنا عند إطلاقها.",
  "Filter projects": "تصفية المشاريع",
  "Saved": "المحفوظة",
  "No saved projects yet": "لا توجد مشاريع محفوظة بعد",
  "Nothing here yet": "لا شيء هنا بعد",
  "Tap the heart on any project to keep it on your shortlist.": "اضغط على القلب في أي مشروع لحفظه في قائمتك.",
  "Tell us what you're looking for and we'll call you with options.": "أخبرنا بما تبحث عنه وسنتصل بك بالخيارات المتاحة.",
  "See all projects": "عرض كل المشاريع",
  "Where we <b>build</b>": "أين <b>نبني</b>",
  "Where we build": "أين نبني",
  "Binaa builds in and around Saida. The current project is in Majdelyoun, next to Zaydaniyeh, east of the city.": "تبني بناء في صيدا ومحيطها. المشروع الحالي في مجدليون، قرب الزيدانية، شرق المدينة.",
  "Locations on the map are approximate. Open the project in Google Maps for directions.": "المواقع على الخريطة تقريبية. افتح المشروع في خرائط Google لمعرفة الاتجاهات.",
  "Open in Maps": "افتح في الخرائط",
  "Open in Google Maps": "افتح في خرائط Google",
  "Mediterranean": "البحر المتوسط",
  "Saida": "صيدا",

  /* Project page */
  "Project sections": "أقسام المشروع",
  "More <b>projects</b>": "مشاريع <b>أخرى</b>",
  "Book this project": "احجز في هذا المشروع",
  "Majdelyoun, next to Zaydaniyeh": "مجدليون، قرب الزيدانية",
  "Residential apartments": "شقق سكنية",
  "Three-bedroom apartments in Majdelyoun, now open for booking.": "شقق من ثلاث غرف نوم في مجدليون، والحجز مفتوح الآن.",
  "Three-bedroom apartments, with or without a maid's room, starting from $180,000.": "شقق من ثلاث غرف نوم، مع غرفة خادمة أو بدونها، بأسعار تبدأ من 180,000 $.",
  "Binaa is now officially collecting bookings for the project Binaa 46, 47 in Majdelyoun, next to Zaydaniyeh.": "بدأت بناء رسميًا باستقبال الحجوزات في مشروع بناء 46، 47 في مجدليون، قرب الزيدانية.",
  "Apartments come in two sizes: three bedrooms, and three bedrooms with a maid's room. Prices start from $180,000.": "الشقق متوفرة بنموذجين: ثلاث غرف نوم، وثلاث غرف نوم مع غرفة خادمة. الأسعار تبدأ من 180,000 $.",
  "Floor plans, exact areas and payment details are shared with you by our team. Send a booking request or book a site visit to get them.": "يشاركك فريقنا المخططات والمساحات الدقيقة وتفاصيل الدفع. أرسل طلب حجز أو احجز زيارة للموقع للحصول عليها.",
  "Starting from": "يبدأ من",
  "3": "3",
  "Bedrooms": "غرف نوم",
  "3 + maid": "3 + خادمة",
  "Larger layout": "النموذج الأكبر",
  "Bookings": "الحجوزات",
  "The <b>project</b>": "عن <b>المشروع</b>",
  "Project": "المشروع",
  "Apartments": "الشقق",
  "3 bedrooms, or 3 bedrooms + maid's room": "3 غرف نوم، أو 3 غرف نوم + غرفة خادمة",
  "Starting price": "السعر يبدأ من",
  "Status": "الحالة",
  "Bookings open": "الحجز مفتوح",
  "Pitched roofs with wood-lined gables": "أسقف مائلة بواجهات مكسوّة بالخشب",
  "A balcony on every floor": "شرفة في كل طابق",
  "Light facades with warm wood panels": "واجهات فاتحة بألواح خشبية دافئة",
  "From $180,000": "من 180,000 $",
  "Overview": "نظرة عامة",
  "Two layouts, <b>one address</b>": "نموذجان، <b>عنوان واحد</b>",
  "Project render. Final details are confirmed with you by our team.": "صورة تصميمية للمشروع. يؤكد فريقنا التفاصيل النهائية معك.",
  "Layout one": "النموذج الأول",
  "Layout two": "النموذج الثاني",
  "The standard layout of the project.": "النموذج الأساسي في المشروع.",
  "The larger layout, with an extra room for a live-in helper.": "النموذج الأكبر، مع غرفة إضافية للعاملة المنزلية.",
  "Three bedrooms": "ثلاث غرف نوم",
  "Maid's room": "غرفة خادمة",
  "Floor plan and exact area on request": "المخطط والمساحة الدقيقة عند الطلب",
  "Ask for the floor plan": "اطلب المخطط",
  "The project is in Majdelyoun, east of Saida. Our team meets you there and shows you where the buildings stand.": "يقع المشروع في مجدليون، شرق صيدا. يلتقيك فريقنا هناك ويريك موقع المباني.",
  "Next to Zaydaniyeh": "قرب الزيدانية",
  "East of Saida": "شرق صيدا",
  "Site visits on weekdays and Saturdays": "زيارات الموقع في أيام الأسبوع ويوم السبت",
  "Tap to enlarge": "اضغط للتكبير",

  /* Sample entries */
  "Your next launch": "مشروعكم القادم",
  "A delivered project": "مشروع تم تسليمه",
  "Location to be added": "يُضاف الموقع لاحقًا",
  "Sample entry": "مثال توضيحي",
  "A placeholder for the next Binaa project.": "مكان مخصص لمشروع بناء القادم.",
  "A placeholder for a completed Binaa building.": "مكان مخصص لمبنى منجز من بناء.",
  "Your next project goes here, with its renders, apartment sizes and starting price.": "هنا يُعرض مشروعكم القادم، مع صوره التصميمية ومساحات الشقق والسعر الابتدائي.",
  "Completed buildings go here with their photos, so buyers can see finished work.": "هنا تُعرض المباني المنجزة مع صورها، ليرى المشترون أعمالًا مكتملة.",
  "This card is a placeholder. When the next project is announced it takes this spot, with its own page, apartment types, location and booking button.": "هذه البطاقة مثال توضيحي. عند الإعلان عن المشروع القادم يأخذ هذا المكان، مع صفحته الخاصة وأنواع الشقق والموقع وزر الحجز.",
  "The image is one of Binaa's published renders.": "الصورة من الصور التصميمية التي نشرتها بناء.",
  "This card is a placeholder. Add each completed building with real photos, its location and the year it was handed over.": "هذه البطاقة مثال توضيحي. أضيفوا كل مبنى منجز مع صور حقيقية وموقعه وسنة تسليمه.",
  "The image is one of Binaa's published visuals.": "الصورة من المواد التي نشرتها بناء.",
  "This is a sample entry. It shows how a project page looks once its details are added.": "هذا مثال توضيحي يبيّن شكل صفحة المشروع بعد إضافة تفاصيله.",
  "Renders": "صور تصميمية",
  "Sizes": "المساحات",
  "Photos": "صور",
  "Handover year": "سنة التسليم",

  /* Booking page */
  "Book your <b>apartment</b>": "احجز <b>شقتك</b>",
  "Tell us which apartment you have in mind at Binaa 46, 47. Your request reaches our team on WhatsApp, ready to send.": "أخبرنا بالشقة التي تفكر فيها في بناء 46، 47. يصل طلبك إلى فريقنا عبر واتساب جاهزًا للإرسال.",
  "Your booking request": "طلب الحجز",
  "Floor": "الطابق",
  "Purpose": "الغرض",
  "The drawing is an illustration, not the building's real elevation. Availability is confirmed by our team.": "الرسم توضيحي وليس الواجهة الفعلية للمبنى. يؤكد فريقنا الشقق المتاحة.",
  "Preferred floor": "الطابق المفضّل",
  "Please send me": "أرسلوا لي",
  "No preference": "لا فرق",
  "Lower floors": "الطوابق السفلية",
  "Middle floors": "الطوابق الوسطى",
  "Upper floors": "الطوابق العليا",
  "To live in": "للسكن",
  "To invest": "للاستثمار",
  "Price list": "قائمة الأسعار",
  "Floor plans": "المخططات",
  "Payment options": "خيارات الدفع",
  "Nothing yet": "لا شيء حاليًا",
  "Send your booking request": "أرسل طلب الحجز",
  "Sending a request does not reserve an apartment yet. Our team calls you to confirm price, floor and next steps.": "إرسال الطلب لا يعني حجز الشقة بعد. يتصل بك فريقنا لتأكيد السعر والطابق والخطوات التالية.",
  "Send my request on WhatsApp": "أرسل طلبي عبر واتساب",
  "Hello, I'd like to book an apartment at Binaa 46, 47 (Majdelyoun).": "مرحبًا، أود حجز شقة في مشروع بناء 46، 47 (مجدليون).",
  "WhatsApp opens with your booking request filled in. Press send there and our team will call you.": "سيفتح واتساب وفيه طلب الحجز جاهز. اضغط إرسال وسيتصل بك فريقنا.",

  /* About */
  "About <b>Binaa</b>": "عن <b>بناء</b>",
  "Real estate development from Saida.": "تطوير عقاري من صيدا.",
  "Binaa is the Arabic word for building.": "بناء: الاسم يقول ما نفعله.",
  "Binaa Real Estate, by Rabih Charife, is a real estate development company based in Saida. We design and build residential projects in and around the city.": "بناء العقارية، لصاحبها Rabih Charife، شركة تطوير عقاري مقرّها صيدا. نصمّم ونبني مشاريع سكنية في المدينة ومحيطها.",
  "Our current project is Binaa 46, 47 in Majdelyoun, next to Zaydaniyeh, where bookings are open for three-bedroom apartments starting from $180,000.": "مشروعنا الحالي هو بناء 46، 47 في مجدليون، قرب الزيدانية، والحجز مفتوح لشقق من ثلاث غرف نوم بأسعار تبدأ من 180,000 $.",
  "The site is open for visits, so you can see the location with our team before you decide.": "الموقع مفتوح للزيارات، لتتعرّف على المكان برفقة فريقنا قبل أن تقرّر.",
  "Designed for those who <b>see beyond the ordinary.</b>": "صُمّم لمن <b>يرى أبعد من المألوف.</b>",
  "How booking <b>works</b>": "كيف يتم <b>الحجز</b>",
  "Come to Majdelyoun with our team and see where the building stands.": "رافق فريقنا إلى مجدليون وشاهد موقع المبنى.",
  "Choose your apartment": "اختر شقتك",
  "Three bedrooms, or three bedrooms with a maid's room, on the floor you prefer.": "ثلاث غرف نوم، أو ثلاث غرف نوم مع غرفة خادمة، في الطابق الذي تفضّله.",
  "Send your request": "أرسل طلبك",
  "Fill in the booking page. Your request reaches us on WhatsApp.": "املأ صفحة الحجز. يصلنا طلبك عبر واتساب.",
  "Confirm the details": "أكّد التفاصيل",
  "We go through the price, the floor plan and the next steps with you.": "نراجع معك السعر والمخطط والخطوات التالية.",
  "Based in <b>Saida</b>": "مقرّنا في <b>صيدا</b>",
  "Call us, message us on WhatsApp or follow the project on Instagram.": "اتصل بنا، راسلنا عبر واتساب أو تابع المشروع على إنستغرام.",

  /* Contact */
  "Contact <b>us</b>": "تواصل <b>معنا</b>",
  "Book a site visit, or ask about Binaa 46, 47.": "احجز زيارة للموقع، أو اسأل عن بناء 46، 47.",
  "Call or WhatsApp": "اتصال أو واتساب",
  "Where to find us": "أين تجدنا",
  "Follow our projects": "تابع مشاريعنا",
  "Tell us when suits you. Your request opens in WhatsApp, ready to send.": "أخبرنا بالوقت المناسب لك. يفتح طلبك في واتساب جاهزًا للإرسال.",
  "Mobile and WhatsApp": "جوال وواتساب",
  "Office line": "هاتف المكتب",
  "Saida, South Lebanon": "صيدا، جنوب لبنان",
  "WhatsApp": "واتساب",
  "Call": "اتصال",
  "Copy": "نسخ",
  "Copied": "تم النسخ",
  "Selected": "تم التحديد",

  /* Visit form */
  "Full name": "الاسم الكامل",
  "Phone number": "رقم الهاتف",
  "I'm looking for": "أبحث عن",
  "A home to live in": "بيت للسكن",
  "An investment": "استثمار",
  "Not sure yet": "لم أقرّر بعد",
  "Preferred day": "اليوم المفضّل",
  "Preferred time": "الوقت المفضّل",
  "Weekday": "خلال الأسبوع",
  "Saturday": "السبت",
  "Morning": "صباحًا",
  "Afternoon": "بعد الظهر",
  "Send request on WhatsApp": "أرسل الطلب عبر واتساب",
  "your name": "اسمك",
  "a phone number we can reach": "رقم هاتف نصل إليك عليه",
  "Hello, I'd like to book a site visit.": "مرحبًا، أود حجز زيارة للموقع.",
  "Name": "الاسم",
  "Phone": "الهاتف",
  "Looking for": "أبحث عن",
  "WhatsApp opens with your request filled in. Press send there to confirm.": "سيفتح واتساب وفيه طلبك جاهز. اضغط إرسال هناك للتأكيد.",
  "Hello, I'd like to know more about Binaa 46, 47.": "مرحبًا، أود معرفة المزيد عن مشروع بناء 46، 47.",

  /* CTA + footer */
  "Ready for your <b>dream home?</b>": "جاهز لـ<b>بيت أحلامك؟</b>",
  "We're here to help you find the perfect property.": "نحن هنا لنساعدك في إيجاد العقار المثالي.",
  "Chat on WhatsApp": "تحدث عبر واتساب",
  "Binaa Real Estate. Saida, Lebanon.": "بناء العقارية. صيدا، لبنان.",
  "Demo preview, not yet the official website.": "نسخة تجريبية، وليست الموقع الرسمي بعد.",

  /* Image descriptions */
  "Render of a Binaa building with pitched roofs": "صورة تصميمية لمبنى من بناء بأسقف مائلة",
  "Evening render of a residential street": "صورة تصميمية مسائية لشارع سكني",
  "A family looking at new residential buildings": "عائلة تنظر إلى مبانٍ سكنية جديدة",
  "Balconies of a residential building at sunset": "شرفات مبنى سكني عند الغروب",
  "Daytime render of a building with pitched roofs": "صورة تصميمية نهارية لمبنى بأسقف مائلة",
  "Pencil drawing of the same building": "رسم بالقلم للمبنى نفسه",
  "Project render of Binaa 46, 47 in Majdelyoun": "صورة تصميمية لمشروع بناء 46، 47 في مجدليون",
  "A model building held in an open hand": "مجسّم مبنى على كفّ مفتوحة"
};

window.BN_I18N = (function () {
  const root = document.documentElement;
  let lang = root.lang === "ar" ? "ar" : "en";
  const AR = window.BN_AR || {};
  const tr = (en) => (lang === "ar" && AR[en] != null ? AR[en] : en);
  const ATTRS = ["aria-label", "placeholder", "title"];
  const SKIP = "script, style, .wordmark, .intro-name, [data-no-i18n], [data-i18n-unit]";
  // A headline with a bold word is one unit: its HTML is the key, so Arabic can place the bold word itself.
  const isUnit = (el) => el.hasAttribute("data-tr") || Array.from(el.children).some((c) => c.tagName === "B");

  function apply(scope) {
    const base = scope || document.body;
    base.querySelectorAll("[data-tr], .display").forEach((el) => {
      if (el.closest("[data-no-i18n], .intro-name") || !isUnit(el)) return;
      if (el.__enHTML == null) el.__enHTML = el.innerHTML.trim();
      el.setAttribute("data-i18n-unit", "");
      const ar = AR[el.__enHTML];
      if (ar != null) el.innerHTML = lang === "ar" ? ar : el.__enHTML;
    });
    // Swap static text in place, remembering the English so it can switch back.
    const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && !n.parentElement.closest(SKIP) && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT)
    });
    let n;
    while ((n = walker.nextNode())) {
      if (n.__en == null) n.__en = n.nodeValue;
      const raw = n.__en, key = raw.trim();
      if (AR[key] == null) continue;
      n.nodeValue = lang === "ar" ? raw.replace(key, AR[key]) : raw;
    }
    base.querySelectorAll("[" + ATTRS.join("],[") + "]").forEach((el) => {
      if (el.closest("[data-no-i18n]")) return;
      ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const store = "__en_" + a;
        if (el[store] == null) el[store] = el.getAttribute(a);
        const en = el[store];
        if (AR[en] != null) el.setAttribute(a, lang === "ar" ? AR[en] : en);
      });
    });
  }

  function set(next) {
    lang = next === "ar" ? "ar" : "en";
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("bn-lang", lang); } catch (e) {}
  }
  return { tr, apply, set, get lang() { return lang; } };
})();
