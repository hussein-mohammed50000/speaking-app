// محتوى تطبيق «كلامي» — تدريب نطق + حوارات + كلام حر
// كل سطر: en (الإنجليزي) / ar (المعنى بالمصري)

const DRILLS = [
  {
    id: "th",
    name: "صوت TH",
    sub: "think / this",
    tip: "حط طرف لسانك بين سنانك الأمامية واطلع هوا. مش «ت» ومش «س» ومش «د». في think وthree اللسان بيبان شوية.",
    lines: [
      { en: "think", ar: "يفكر / يعتقد" },
      { en: "three", ar: "تلاتة" },
      { en: "month", ar: "شهر" },
      { en: "this", ar: "ده / دي" },
      { en: "brother", ar: "أخ" },
      { en: "clothes", ar: "هدوم" },
      { en: "I think this is the third one.", ar: "أنا فاكر إن ده التالت." },
      { en: "My brother is three years older than me.", ar: "أخويا أكبر مني بتلات سنين." },
      { en: "I go to the gym three times a month.", ar: "بروح الجيم تلات مرات في الشهر." },
      { en: "Is this the right way to the bathroom?", ar: "هو ده الطريق الصح للحمام؟" },
      { en: "Thank you for everything, that was thoughtful.", ar: "شكرا على كل حاجة، ده كان لطف منك." }
    ]
  },
  {
    id: "v",
    name: "صوت V",
    sub: "very / love",
    tip: "سنانك الفوقانية بتلمس الشفة التحتانية وبيطلع صوت من الزور. مش «ف» ومش «ب». جرب تحس بالاهتزاز في شفايفك.",
    lines: [
      { en: "very", ar: "جدا" },
      { en: "love", ar: "حب / بحب" },
      { en: "seven", ar: "سبعة" },
      { en: "save", ar: "يوفر / يحفظ" },
      { en: "favorite", ar: "المفضل" },
      { en: "vegetable", ar: "خضار" },
      { en: "I have a very good friend here.", ar: "عندي صاحب قوي هنا." },
      { en: "Save me a seat, I will be there in five minutes.", ar: "احجزلي مكان، هكون هناك في خمس دقايق." },
      { en: "My favorite show is on every Thursday.", ar: "برنامجي المفضل بينزل كل خميس." },
      { en: "Seven of us are going to the movies.", ar: "سبعة مننا رايحين السينما." },
      { en: "Can you give me a ride home?", ar: "تقدر توصلني البيت؟" }
    ]
  },
  {
    id: "p",
    name: "صوت P",
    sub: "people / happy",
    tip: "اقفل شفايفك وبعدين افتحهم بهوا مرة واحدة من غير صوت من الزور. لو حطيت إيدك قدام بقك لازم تحس بنفخة هوا. مش «ب».",
    lines: [
      { en: "people", ar: "ناس" },
      { en: "happy", ar: "مبسوط" },
      { en: "apple", ar: "تفاحة" },
      { en: "paper", ar: "ورق / جورنال" },
      { en: "open", ar: "يفتح" },
      { en: "help", ar: "يساعد" },
      { en: "Please pick up the paper for me.", ar: "من فضلك هاتلي الجورنال." },
      { en: "I am happy to help you with that.", ar: "مبسوط إني أساعدك في ده." },
      { en: "A lot of people park their cars here.", ar: "ناس كتير بتركن عربياتها هنا." },
      { en: "Can you open the app on your phone?", ar: "تقدر تفتح التطبيق على تليفونك؟" },
      { en: "Stop by my place after work.", ar: "عدي عليا بعد الشغل." }
    ]
  },
  {
    id: "rl",
    name: "R و L",
    sub: "really / learn",
    tip: "في R اللسان مش بيلمس سقف بقك، بيرجع لورا شوية والشفايف بتستدير. في L طرف اللسان بيلمس سقف البق ورا السنان. الفرق بينهم هو اللي بيخلي really تطلع صح.",
    lines: [
      { en: "really", ar: "بجد / فعلا" },
      { en: "world", ar: "العالم" },
      { en: "girl", ar: "بنت" },
      { en: "learn", ar: "يتعلم" },
      { en: "small", ar: "صغير" },
      { en: "library", ar: "مكتبة" },
      { en: "I really like learning English.", ar: "أنا بجد بحب أتعلم إنجليزي." },
      { en: "She works in a small library.", ar: "هي بتشتغل في مكتبة صغيرة." },
      { en: "The girl in the red shirt is my sister.", ar: "البنت اللي بالقميص الأحمر دي أختي." },
      { en: "He told me a really funny story.", ar: "حكيلي حكاية مضحكة بجد." },
      { en: "I travel around the world for work.", ar: "بسافر حوالين العالم بسبب الشغل." }
    ]
  },
  {
    id: "end",
    name: "آخر الكلمة",
    sub: "worked / friends",
    tip: "الإنجليزي الأمريكي بيقفل آخر الكلمة. لو شلت الـ s أو الـ t أو الـ d الكلمة بتتلغبط. جرب تقولها بالراحة وبعدين بسرعة وبإيدك على زورك تحس بالصوت.",
    lines: [
      { en: "worked", ar: "اشتغلت / اشتغل" },
      { en: "asked", ar: "سأل" },
      { en: "wants", ar: "عايز" },
      { en: "friends", ar: "أصحاب" },
      { en: "liked", ar: "عجبه" },
      { en: "watched", ar: "اتفرج" },
      { en: "He asked me to stop by.", ar: "طلب مني أعدي عليه." },
      { en: "I worked late last night.", ar: "اشتغلت متأخر امبارح بالليل." },
      { en: "She wants to see the new movie.", ar: "هي عايزة تشوف الفيلم الجديد." },
      { en: "My friends liked the food a lot.", ar: "أصحابي عجبهم الأكل جدا." },
      { en: "We watched a movie and went to bed.", ar: "اتفرجنا على فيلم ونمنا." }
    ]
  },
  {
    id: "link",
    name: "الكلام المتوصل",
    sub: "wuddaya / gonna",
    tip: "الأمريكان مش بينطقوا كل كلمة لوحدها. الكلمات بتلزق في بعض: what do you = wuddaya، want to = wanna، going to = gonna. ده أهم حاجة تخليك تبان أمريكاني.",
    lines: [
      { en: "What do you want to do?", ar: "عايز تعمل إيه؟ (wuddaya wanna do)" },
      { en: "I am going to call you later.", ar: "هكلمك بعدين. (I'm gonna call ya later)" },
      { en: "Did you eat yet?", ar: "أكلت لسه؟ (didja eat yet)" },
      { en: "Let me get it.", ar: "سيبها عليا. (lemme get it)" },
      { en: "I do not know what he is talking about.", ar: "مش عارف هو بيتكلم عن إيه. (I dunno what he's talkin about)" },
      { en: "Where did you go last night?", ar: "رحت فين امبارح بالليل؟ (where'dja go last night)" },
      { en: "What are you doing right now?", ar: "بتعمل إيه دلوقتي؟ (whatcha doin right now)" },
      { en: "I have got to go.", ar: "لازم أمشي. (I gotta go)" }
    ]
  },
  {
    id: "stress",
    name: "النغمة والتشديد",
    sub: "اللي بتشد عليه",
    tip: "في الإنجليزي الكلمة اللي بتشد عليها بتبان أطول وأعلى شوية، والباقي بيروح بسرعة. لو شديت على كل الكلمات بنفس القوة الكلام بيبان ميكانيكي.",
    lines: [
      { en: "I want to GO home.", ar: "عايز أروح البيت. (شد على GO)" },
      { en: "She is not from CHICAGO, she is from NEW YORK.", ar: "هي مش من شيكاغو، هي من نيويورك." },
      { en: "I said YESterday, not TOday.", ar: "قلت امبارح مش النهاردة." },
      { en: "This is the BEST coffee in town.", ar: "ده أحسن قهوة في البلد." },
      { en: "Can I ask you a QUES-tion?", ar: "ممكن أسألك سؤال؟" },
      { en: "I did not say HE took it.", ar: "أنا مقلتش إن هو اللي خدها. (شد على HE)" }
    ]
  },
  {
    id: "vow",
    name: "الحروف المتحركة",
    sub: "ship / sheep",
    tip: "في الإنجليزي في حركات قصيرة وطويلة وده بيغير الكلمة خالص. ship قصيرة وسريعة، sheep طويلة وبتشد. لو خليت كلهم طوال الكلام بيبان غريب.",
    lines: [
      { en: "ship / sheep", ar: "مركب / خروف" },
      { en: "bit / beat", ar: "شوية / يضرب" },
      { en: "full / fool", ar: "مليان / أهبل" },
      { en: "live / leave", ar: "يعيش / يمشي" },
      { en: "bad / bed", ar: "وحش / سرير" },
      { en: "I need to leave in a bit.", ar: "محتاج أمشي بعد شوية." },
      { en: "Did you see the full moon?", ar: "شوفت القمر لما بقى بدر؟" },
      { en: "That is a bad idea, man.", ar: "دي فكرة وحشة يا صاحبي." }
    ]
  }
];

const DIALOGUES = [
  {
    id: "cafe",
    title: "في الكافيه",
    level: "A2",
    topic: "قهوة وطلب",
    note: "اطلب مشروبك، اسأل عن الحجم، وادفع. جمل قصيرة وسريعة زي ما بتقولها فعلا.",
    lines: [
      { r: "A", en: "Hi there! What can I get for you?", ar: "أهلا! أجيبلك إيه؟" },
      { r: "B", en: "Hi, can I get a medium iced latte, please?", ar: "أهلا، ممكن لاتيه بارد وسط من فضلك؟" },
      { r: "A", en: "Sure. Do you want it sweet or unsweet?", ar: "أكيد. تحبه بحلو ولا من غير سكر؟" },
      { r: "B", en: "Lightly sweet, please. And no ice, actually.", ar: "بحلو خفيف من فضلك. ومن غير تلج بالمناسبة." },
      { r: "A", en: "Got it. Anything to eat with that?", ar: "تمام. تحب حاجة تاكلها معاه؟" },
      { r: "B", en: "What do you have that is fresh today?", ar: "عندك إيه طازة النهاردة؟" },
      { r: "A", en: "The blueberry muffin just came out of the oven.", ar: "المافن البلوبيري لسه طالع من الفرن." },
      { r: "B", en: "Perfect, I will take one. How much is that?", ar: "تمام، هاخد واحدة. الحساب كام؟" },
      { r: "A", en: "That comes to eight fifty.", ar: "المجموع تمانية وخمسين." },
      { r: "B", en: "Here you go. Can I get a receipt, please?", ar: "اتفضل. ممكن فاتورة من فضلك؟" }
    ]
  },
  {
    id: "neighbor",
    title: "جار جديد",
    level: "A2",
    topic: "تعارف",
    note: "أول مرة تقابل حد في العمارة. تعرّف بنفسك، اسأل عن المكان، واقفل الكلام بلطف.",
    lines: [
      { r: "A", en: "Hey, you just moved in, right?", ar: "هاي، إنت لسه ساكن هنا صح؟" },
      { r: "B", en: "Yeah, I moved in last weekend. I am in apartment 4B.", ar: "أيوه، سكنت الويكند اللي فات. أنا في شقة 4B." },
      { r: "A", en: "Nice! I am in 4A, right next door. I am Danny.", ar: "جميل! أنا في 4A، جنبك بالظبط. أنا داني." },
      { r: "B", en: "Good to meet you, Danny. I am Hussein.", ar: "تشرفت بيك يا داني. أنا حسين." },
      { r: "A", en: "Where are you from?", ar: "إنت منين؟" },
      { r: "B", en: "I am from Egypt. I have been here for about a month.", ar: "أنا من مصر. أنا هنا من حوالي شهر." },
      { r: "A", en: "That is cool. Let me know if you need anything.", ar: "جامد. قولي لو محتاج أي حاجة." },
      { r: "B", en: "Thanks, I appreciate that. Do you know a good place to eat around here?", ar: "شكرا، أقدر ده. تعرف مكان كويس للأكل حوالينا؟" },
      { r: "A", en: "There is a great little diner on the corner. I will show you sometime.", ar: "في مطعم صغير جامد على الناصية. هوريك عليه في يوم." },
      { r: "B", en: "Sounds good. See you around!", ar: "تمام. أشوفك بعدين!" }
    ]
  },
  {
    id: "store",
    title: "في السوبر ماركت",
    level: "A2",
    topic: "تسوق",
    note: "اسأل عن حاجة، واسأل عن السعر، وادفع عند الكاشير.",
    lines: [
      { r: "A", en: "Hi, can I help you find something?", ar: "أهلا، أقدر أساعدك تلاقي حاجة؟" },
      { r: "B", en: "Yes, please. Where is the milk?", ar: "أيوه من فضلك. اللبن فين؟" },
      { r: "A", en: "It is in the back, on the left, next to the eggs.", ar: "في الآخر على الشمال، جنب البيض." },
      { r: "B", en: "Thanks. Do you have the big bottles?", ar: "شكرا. عندكم الأزايز الكبيرة؟" },
      { r: "A", en: "We do. They are on the bottom shelf.", ar: "أيوه. في الرف اللي تحت." },
      { r: "B", en: "Great. And how much is this bread?", ar: "تمام. والعيش ده بكام؟" },
      { r: "A", en: "That one is two ninety-nine.", ar: "ده بتلاتة إلا قرشين." },
      { r: "B", en: "Okay, I will take it. Can I pay by card?", ar: "ماشي، هاخده. أقدر أدفع بالكارت؟" },
      { r: "A", en: "Of course. The register is right over there.", ar: "طبعا. الكاشير هناك بالظبط." },
      { r: "B", en: "Perfect, thank you so much.", ar: "تمام، شكرا جدا." }
    ]
  },
  {
    id: "pizza",
    title: "طلب بيتزا بالتليفون",
    level: "A2",
    topic: "تليفون",
    note: "كلام تليفون قصير: اسمك، العنوان، والحساب. أهم حاجة إنك تفهم السؤال وتجاوب بسرعة.",
    lines: [
      { r: "A", en: "Thanks for calling Tony's Pizza. How can I help you?", ar: "شكرا لاتصالك بتوني بيتزا. أساعدك إزاي؟" },
      { r: "B", en: "Hi, I would like to order a large pepperoni pizza.", ar: "أهلا، عايز أطلب بيتزا بيبروني كبيرة." },
      { r: "A", en: "Sure. Is that for pickup or delivery?", ar: "أكيد. هتاخدها بنفسك ولا توصيل؟" },
      { r: "B", en: "Delivery, please.", ar: "توصيل من فضلك." },
      { r: "A", en: "What is your address?", ar: "عنوانك إيه؟" },
      { r: "B", en: "It is 245 Oak Street, apartment 3.", ar: "٢٤٥ شارع أوك، شقة ٣." },
      { r: "A", en: "Got it. That will be about twenty-five minutes.", ar: "تمام. هيبقى في حدود خمسة وعشرين دقيقة." },
      { r: "B", en: "That works. Can I pay cash when it arrives?", ar: "ماشي. أقدر أدفع كاش لما يوصل؟" },
      { r: "A", en: "Yes, that is fine. See you soon.", ar: "أيوه، مفيش مشكلة. أشوفك قريب." },
      { r: "B", en: "Thank you, bye.", ar: "شكرا، باي." }
    ]
  },
  {
    id: "coworker",
    title: "كلام مع زميل شغل",
    level: "B1",
    topic: "small talk",
    note: "الكلام الصغير اللي بيبني العلاقات: الويكند، الجو، والخطة. خليك طبيعي وبسيط.",
    lines: [
      { r: "A", en: "Morning! How was your weekend?", ar: "صباح الخير! الويكند كان عامل إيه؟" },
      { r: "B", en: "Pretty good, thanks. I finally got some rest. How about you?", ar: "حلو الحمد لله. أخيرا ارتحت شوية. وإنت؟" },
      { r: "A", en: "Not bad. I took my kids to the park on Saturday.", ar: "مش وحش. وديت العيال الحديقة يوم السبت." },
      { r: "B", en: "Nice. The weather was perfect for that.", ar: "جميل. الجو كان مثالي لكده." },
      { r: "A", en: "It really was. Are you working on the new report today?", ar: "فعلا كان كده. إنت شغال على التقرير الجديد النهاردة؟" },
      { r: "B", en: "Yeah, I am hoping to finish it before lunch.", ar: "أيوه، بتمنى أخلصه قبل الغدا." },
      { r: "A", en: "Let me know if you need a hand with the numbers.", ar: "قولي لو محتاج مساعدة في الأرقام." },
      { r: "B", en: "I might take you up on that, thanks.", ar: "ممكن آخدك بالكلمة دي، شكرا." },
      { r: "A", en: "No problem. Coffee later?", ar: "مفيش مشكلة. قهوة بعدين؟" },
      { r: "B", en: "Sounds good, I will ping you around three.", ar: "تمام، هكلمك حوالي التلاتة." }
    ]
  },
  {
    id: "doctor",
    title: "عند الدكتور",
    level: "B1",
    topic: "صحة",
    note: "اشرح اللي حاسس بيه، من إمتى، واسأل عن الدوا. جمل بسيطة بس واضحة.",
    lines: [
      { r: "A", en: "What brings you in today?", ar: "إيه اللي جابك النهاردة؟" },
      { r: "B", en: "I have had a sore throat for about four days.", ar: "عندي التهاب في الزور من حوالي أربع أيام." },
      { r: "A", en: "Any fever or cough?", ar: "في سخونية أو كحة؟" },
      { r: "B", en: "A little fever at night, but no cough.", ar: "سخونية خفيفة بالليل، بس مفيش كحة." },
      { r: "A", en: "Okay, let me take a look. Open wide and say ah.", ar: "ماشي، خليني أشوف. افتح بقك وقول آه." },
      { r: "B", en: "Is it something serious?", ar: "هو حاجة خطيرة؟" },
      { r: "A", en: "No, it looks like a mild infection. I will give you antibiotics.", ar: "لأ، شكله التهاب بسيط. هديك مضاد حيوي." },
      { r: "B", en: "How often should I take them?", ar: "آخدهم كل قد إيه؟" },
      { r: "A", en: "Twice a day, after food, for a week.", ar: "مرتين في اليوم، بعد الأكل، لمدة أسبوع." },
      { r: "B", en: "Got it. Thank you, doctor.", ar: "تمام. شكرا يا دكتور." }
    ]
  },
  {
    id: "hotel",
    title: "تشيك إن في الفندق",
    level: "B1",
    topic: "سفر",
    note: "حجز باسمك، سؤال عن الفطار والواي فاي، وطلب حاجة بسيطة.",
    lines: [
      { r: "A", en: "Good evening. Checking in?", ar: "مساء الخير. بتعمل تشيك إن؟" },
      { r: "B", en: "Yes, I have a reservation under Hussein.", ar: "أيوه، عندي حجز باسم حسين." },
      { r: "A", en: "Found it. Three nights, one king room. Can I see your ID?", ar: "لقيته. تلات ليالي، أوضة سرير كبير. ممكن أشوف الهوية؟" },
      { r: "B", en: "Sure, here you go. Is breakfast included?", ar: "أكيد، اتفضل. الفطار شامل؟" },
      { r: "A", en: "It is, from seven to ten in the lobby.", ar: "أيوه، من سبعة لعشرة في اللوبي." },
      { r: "B", en: "Perfect. What is the wifi password?", ar: "تمام. باسورد الواي فاي إيه؟" },
      { r: "A", en: "It is on the card in your room. Do you need help with your bags?", ar: "موجود على الكارت في أوضتك. محتاج مساعدة في الشنط؟" },
      { r: "B", en: "I am good, thanks. One more thing, could I get a late checkout?", ar: "لا أنا تمام، شكرا. حاجة كمان، ممكن تشيك أوت متأخر؟" },
      { r: "A", en: "I can do one o'clock for you.", ar: "أقدر أعملك الساعة واحدة." },
      { r: "B", en: "That would be great. Thank you so much.", ar: "ده هيبقى جميل. شكرا جدا." }
    ]
  },
  {
    id: "return",
    title: "ترجيع حاجة في المحل",
    level: "B1",
    topic: "تسوق",
    note: "اشرح المشكلة بهدوء، واطلب الاستبدال. أهم كلمات: return, exchange, receipt.",
    lines: [
      { r: "A", en: "Hi, how can I help you today?", ar: "أهلا، أساعدك إزاي النهاردة؟" },
      { r: "B", en: "Hi, I bought these shoes last week and they are too small.", ar: "أهلا، اشتريت الجزمة دي الأسبوع اللي فات وهي صغيرة عليا." },
      { r: "A", en: "Do you have the receipt?", ar: "معاك الفاتورة؟" },
      { r: "B", en: "Yes, right here. I would like to exchange them for a bigger size.", ar: "أيوه، اهي. عايز أستبدلها بمقاس أكبر." },
      { r: "A", en: "Let me check if we have a ten and a half.", ar: "خليني أشوف لو عندنا مقاس ١٠ ونص." },
      { r: "B", en: "Thanks. If not, I would rather get a refund.", ar: "شكرا. لو مفيش، أفضل أرجّع الفلوس." },
      { r: "A", en: "We do have them. Would you like to try them on?", ar: "عندنا المقاس. تحب تقيسهم؟" },
      { r: "B", en: "Yes, please. That would help a lot.", ar: "أيوه من فضلك. ده هيفرق كتير." },
      { r: "A", en: "The fitting room is right back there.", ar: "غرفة القياس هناك على طول." },
      { r: "B", en: "Great, thank you.", ar: "تمام، شكرا." }
    ]
  },
  {
    id: "order",
    title: "أوردر متأخر",
    level: "B2",
    topic: "شكوى بلطف",
    note: "تشتكي من غير عصبية: اشرح، اسأل عن السبب، واطلب حل. ده نمط بيتكرر في الشغل.",
    lines: [
      { r: "A", en: "Thanks for holding. How can I help?", ar: "شكرا لانتظارك. أساعدك إزاي؟" },
      { r: "B", en: "Hi, I ordered a desk lamp eight days ago and it still has not arrived.", ar: "أهلا، أنا طلبت لمبة مكتب من تمان أيام ولسه مجتش." },
      { r: "A", en: "I am sorry about that. Can I get your order number?", ar: "أنا آسف على ده. ممكن رقم الأوردر؟" },
      { r: "B", en: "Sure, it is 4 8 2 9 1. The tracking has not updated since Tuesday.", ar: "أكيد، ٤٨٢٩١. التتبع مش اتحدث من يوم التلات." },
      { r: "A", en: "It looks like the package is stuck at the local facility.", ar: "بيبان إن الشحنة واقفة في مركز التوزيع." },
      { r: "B", en: "Okay. What can we do about it? I really need it this week.", ar: "ماشي. نعمل إيه في الحكاية دي؟ أنا محتاجها الأسبوع ده بجد." },
      { r: "A", en: "I can send a replacement today at no charge.", ar: "أقدر أبعت بديل النهاردة من غير أي فلوس." },
      { r: "B", en: "That works for me. Will I get a new tracking number?", ar: "ده يمشي معايا. هيجيلي رقم تتبع جديد؟" },
      { r: "A", en: "Yes, by email within the hour.", ar: "أيوه، على الإيميل في خلال ساعة." },
      { r: "B", en: "Great, thanks for sorting that out so fast.", ar: "تمام، شكرا إنك خلصت الحكاية دي بسرعة." }
    ]
  },
  {
    id: "plans",
    title: "تخطيط مع صاحب",
    level: "B2",
    topic: "خطط",
    note: "اقترح، اعترض بلطف، واتفق على ميعاد. جمل بتستخدمها كل ويكند.",
    lines: [
      { r: "A", en: "What are you up to this weekend?", ar: "بتعمل إيه الويكند ده؟" },
      { r: "B", en: "Nothing planned yet. I was thinking about catching a movie.", ar: "مفيش حاجة متخططة. كنت بفكر أشوف فيلم." },
      { r: "A", en: "I am in. What time works for you?", ar: "أنا معاك. إمتى يناسبك؟" },
      { r: "B", en: "How about Saturday evening? I get off work at six.", ar: "إيه رأيك السبت بالليل؟ أخلص شغل ستة." },
      { r: "A", en: "Saturday is a little tight for me. Could we do Sunday?", ar: "السبت ضيق شوية معايا. ينفع الأحد؟" },
      { r: "B", en: "Sunday works. The late show, around nine?", ar: "الأحد يمشي. العرض المتأخر، حوالي تسعة؟" },
      { r: "A", en: "Perfect. Should we grab dinner first?", ar: "تمام. ناكل الأول؟" },
      { r: "B", en: "Yeah, let us meet at the theater at seven thirty.", ar: "أيوه، نتقابل في السينما سبعة ونص." },
      { r: "A", en: "Done. I will book the tickets tonight.", ar: "اتفقنا. هحجز التذاكر النهاردة بالليل." },
      { r: "B", en: "Awesome. Send me the link when you do.", ar: "جامد. ابعتلي اللينك لما تحجز." }
    ]
  },
  {
    id: "airport",
    title: "الطيارة اتأخرت",
    level: "B2",
    topic: "سفر",
    note: "اسأل عن البدائل بسرعة وبوضوح، واتأكد من الشنطة. كلام مطار سريع.",
    lines: [
      { r: "A", en: "How can I help you?", ar: "أساعدك إزاي؟" },
      { r: "B", en: "My flight to Chicago was canceled. What are my options?", ar: "طيارتي لشيكاغو اتلغت. إيه الخيارات اللي عندي؟" },
      { r: "A", en: "There is one at four fifteen, but it is full. I can put you on standby.", ar: "في واحدة أربعة وربع، بس مليانة. أقدر أحطك في قائمة الانتظار." },
      { r: "B", en: "Is there anything through Detroit?", ar: "في حاجة عن طريق ديترويت؟" },
      { r: "A", en: "Yes, that one leaves at six and lands at nine forty.", ar: "أيوه، دي بتطلع ستة وبتنزل تسعة وأربعين." },
      { r: "B", en: "Let us do that one. Will my bag follow me?", ar: "خلينا ناخد دي. الشنطة هتيجي معايا؟" },
      { r: "A", en: "Your bag is already tagged to Chicago. I will reroute it now.", ar: "شنطتك متعلّمة لشيكاغو. هغير مسارها دلوقتي." },
      { r: "B", en: "Thank you. Do I need a new boarding pass?", ar: "شكرا. محتاج بوردننج جديد؟" },
      { r: "A", en: "It is on your phone already. Gate B twelve.", ar: "هو على تليفونك خلاص. بوابة B١٢." },
      { r: "B", en: "Got it. Thanks for the help.", ar: "تمام. شكرا على المساعدة." }
    ]
  },
  {
    id: "late",
    title: "اعتذار عن التأخير",
    level: "B2",
    topic: "شغل",
    note: "اعتذار محترم وسريع من غير مبالغة، وبعدين ادخل في الموضوع.",
    lines: [
      { r: "A", en: "Hey, we were about to start without you.", ar: "هاي، كنا هنبدأ من غيرك." },
      { r: "B", en: "I am so sorry. The train was delayed and I could not get a signal.", ar: "أنا آسف جدا. القطر اتأخر ومكانش في شبكة." },
      { r: "A", en: "No worries, we just covered the first item.", ar: "مفيش مشكلة، لسه خلصنا أول نقطة." },
      { r: "B", en: "Thanks for waiting. Could you catch me up on what I missed?", ar: "شكرا إنكم استنيتم. تقدر تلخصلي اللي فاتني؟" },
      { r: "A", en: "Sure. We agreed on the new timeline and moved the launch to March.", ar: "أكيد. اتفقنا على الجدول الجديد وأجلنا الإطلاق لمارس." },
      { r: "B", en: "That makes sense. Do I need to update the budget sheet?", ar: "ده منطقي. محتاج أحدث شيت الميزانية؟" },
      { r: "A", en: "If you could send it by end of day, that would help.", ar: "لو تقدر تبعته آخر اليوم، ده هيساعد." },
      { r: "B", en: "I will have it to you in an hour.", ar: "هيكون عندك في خلال ساعة." },
      { r: "A", en: "Perfect, thank you.", ar: "تمام، شكرا." },
      { r: "B", en: "And again, sorry for holding things up.", ar: "وآسف تاني إني عطلتكم." }
    ]
  }
];

const PROMPTS = [
  { q: "Tell me about your day so far.", ar: "احكي عن يومك من أول ما صحيت.", lv: "A2" },
  { q: "Describe the last meal you really enjoyed.", ar: "اوصف آخر أكلة استمتعت بيها بجد.", lv: "A2" },
  { q: "What do you usually do on your day off?", ar: "بتعمل إيه عادة في يوم إجازتك؟", lv: "A2" },
  { q: "Tell me about a friend you like spending time with.", ar: "احكي عن صاحب بتحب تقعد معاه.", lv: "A2" },
  { q: "Describe your neighborhood.", ar: "اوصف المنطقة اللي ساكن فيها.", lv: "A2" },
  { q: "What is a show or movie you watched recently?", ar: "في مسلسل أو فيلم شوفته قريب؟", lv: "A2" },
  { q: "Tell me about your job in simple words.", ar: "احكي عن شغلك بكلام بسيط.", lv: "B1" },
  { q: "What is something you learned this week?", ar: "إيه حاجة اتعلمتها الأسبوع ده؟", lv: "B1" },
  { q: "How do you usually get to work, and why?", ar: "بتروح الشغل إزاي، وليه؟", lv: "B1" },
  { q: "Describe a problem you solved recently.", ar: "احكي عن مشكلة حليتها قريب.", lv: "B1" },
  { q: "What would you do with a free afternoon?", ar: "لو عندك بعد ضهر فاضي، هتعمل إيه؟", lv: "B1" },
  { q: "Tell me about a place you want to visit.", ar: "احكي عن مكان نفسك تزوره.", lv: "B1" },
  { q: "What is the best advice someone gave you?", ar: "إيه أحسن نصيحة حد قالهالك؟", lv: "B2" },
  { q: "Do you think people work better from home or in an office?", ar: "إيه رأيك، الناس بتشتغل أحسن من البيت ولا من المكتب؟", lv: "B2" },
  { q: "Describe a time you had to deal with a difficult customer.", ar: "احكي عن مرة اتعاملت فيها مع عميل صعب.", lv: "B2" },
  { q: "What is one habit you want to build this year?", ar: "إيه العادة اللي عايز تبنيها السنة دي؟", lv: "B2" },
  { q: "How has your English changed in the last few months?", ar: "إنجليزيتك اتغيرت إزاي في الكام شهر اللي فاتوا؟", lv: "B2" },
  { q: "Explain something you are good at to someone who has never tried it.", ar: "اشرح حاجة إنت شاطر فيها لحد عمره ما جربها.", lv: "B2" },
  { q: "Should companies let people choose their own hours? Why or why not?", ar: "المفروض الشركات تسيب الناس تختار مواعيدها؟ ليه؟", lv: "C1" },
  { q: "What is a common belief you disagree with?", ar: "في فكرة شائعة إنت مش مقتنع بيها؟", lv: "C1" },
  { q: "Describe a decision that changed your life.", ar: "احكي عن قرار غير حياتك.", lv: "C1" },
  { q: "How would you explain your culture to an American friend?", ar: "هتشرح ثقافتك لصاحب أمريكاني إزاي؟", lv: "C1" }
];
