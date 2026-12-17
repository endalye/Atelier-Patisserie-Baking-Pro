import { AppLanguage } from '../i18n/translations';

export type CmpcDomainId =
  | 'breads-viennoiserie'
  | 'cakes-tortes'
  | 'chocolates-petit-fours'
  | 'sugar-centerpieces'
  | 'frozen-plated'
  | 'international-pastries';

export interface LocalizedText {
  en: string;
  ar: string;
  am: string;
  om: string;
}

export interface CmpcCompetencyItem {
  id: string;
  recipeId: string;
  label: LocalizedText;
  techniqueFocus: LocalizedText;
}

export interface CmpcSubgroup {
  id: string;
  title: LocalizedText;
  items: CmpcCompetencyItem[];
}

export interface CmpcDomain {
  id: CmpcDomainId;
  code: string;
  title: LocalizedText;
  examStandard: LocalizedText;
  subgroups: CmpcSubgroup[];
}

const L = (en: string, ar: string, am: string, om: string): LocalizedText => ({ en, ar, am, om });

export function pickLoc(text: LocalizedText, lang: AppLanguage): string {
  return text[lang] || text.en;
}

export const CMPC_MASTERY_PILLARS: { title: LocalizedText; detail: LocalizedText }[] = [
  {
    title: L(
      'Troubleshooting Production Failures',
      'تشخيص ومعالجة أعطال الإنتاج',
      'የምርት ስህተቶችን መመርመርና ማስተካከል',
      'Dogoggora Oomishaa Adda Baasuu fi Sirreessuu'
    ),
    detail: L(
      'Identify root causes behind broken buttercreams, collapsed soufflés, blooming couverture, grained sugar, and under-proofed lamination.',
      'تحديد أسباب انفصال الكريمة، هبوط السوفليه، تزهّر الشوكولاتة، وتبلور السكر ومعالجتها فوراً.',
      'የክሬም መለያየት፣ የሱፍሌ መውደቅ፣ የቸኮሌት ነጭ ሽፋንና የስኳር መጠጥጠር መንስኤዎችን መለየት።',
      'Sababa caccabuu kireemii, kufuu suuflee, daraaraa chokoleetii fi cabuu sukkaaraa battalumatti sirreessuu.'
    ),
  },
  {
    title: L(
      'Balancing Flavors & Textures',
      'موازنة النكهات والقوام المتباين',
      'የጣዕምና የቅርጽ (Texture) ሚዛን',
      'Madaallii Mi’aa fi Qabiyyee (Texture)'
    ),
    detail: L(
      'Contrast crisp pastry/caramel against creamy mousses, bright fruit acidity, bitter dark chocolate, and temperature arcs on plated desserts.',
      'الموازنة بين القرمشة، النعومة الكريمية، الحموضة المنعشة، ومرارة الكاكاو وتباين درجات الحرارة.',
      'በጥርስ የሚሰበር ፓስትሪ/ካራሜልን ከለስላሳ ሙስ፣ ከፍራፍሬ ኮምጣጣነትና ከሙቀት ልዩነት ጋር ማመጣጠን።',
      'Qorqorsaa fi lallaafina, dhangaggaa’ina muduraa, hadhaa chokoleetii fi ho’a-qabbana walsimsiisuu.'
    ),
  },
  {
    title: L(
      'Designing Original Compositions',
      'ابتكار وتصميم تركيبات أصلية',
      'የራስ የፈጠራ ውህዶችን መንደፍ',
      'Qindoomina Haaraa Kalaquu'
    ),
    detail: L(
      'Construct 8–20 inch architectural centerpieces combining 3+ sugar/chocolate/paste mediums and original multi-component plated menus.',
      'تصميم مجسمات عرض بارتفاع 8–20 بوصة بدمج 3 وسائط على الأقل وقوائم حلويات مبتكرة.',
      'ከ3 በላይ የስኳር፣ የቸኮሌትና የፓስቲላጅ ቴክኒኮችን በማጣመር 8–20 ኢንች ሾውፒስ መገንባት።',
      'Shooppisii dheerina incha 8–20 meeshaalee 3 ol walitti makuun ijaaruu fi meenuu haaraa bocuu.'
    ),
  },
  {
    title: L(
      'Production Consistency & Viability',
      'انتظام الإنتاج والجدوى الاقتصادية',
      'ወጥነት ያለው የምርት አመራርና ወጪ ቁጥጥር',
      'Oomisha Wal-fakkaataa fi Bu’a-qabeessummaa Diinagdee'
    ),
    detail: L(
      'Lead kitchen workflow scheduling, strict HACCP hygiene, zero-waste trim utilization, and food-cost target pricing.',
      'إدارة جدول الإنتاج اليومي، تطبيق معايير الهاسب الصارمة، وضبط تكلفة الغذاء والتسعير التجاري.',
      'የኩሽና የሥራ ፍሰትን፣ የHACCP ንጽህናን፣ የብክነት መከላከልንና የዋጋ ተመንን በብቃት መምራት።',
      'Karoora hojii kuusaa, qulqullina HACCP fi shallaggii baasii nyaataa seeraan hogganuu.'
    ),
  },
];

export const CMPC_CURRICULUM_DOMAINS: CmpcDomain[] = [
  {
    id: 'breads-viennoiserie',
    code: '01',
    title: L(
      'Breads & Viennoiserie',
      'الخبز والمخبوزات المورّقة (الفينوازري)',
      'ዳቦዎችና የቪየኗዝሪ ቴክኖሎጂ (Breads & Viennoiserie)',
      'Daabboo fi Viyeenoozarii (Breads & Viennoiserie)'
    ),
    examStandard: L(
      'Tests fermentation control, gluten windowpane development, natural starter acidity balance, and cold-butter lamination.',
      'يختبر التحكم في التخمير، وتطوير شبكة الغلوتين، وتوازن البادئات الطبيعية، وتوريق الزبدة الباردة.',
      'የእርሾ መፍላት ቁጥጥርን፣ የግሉተን እድገትን፣ የተፈጥሮ እርሾ ሚዛንንና በቀዝቃዛ ቅቤ መጠቅለልን (Lamination) ይፈትሻል።',
      'To’annoo raacitii, guddina giluuteenii, madaallii raacitii uumamaa fi baqqaansa dhadhaa qabbanaa’aa qora.'
    ),
    subgroups: [
      {
        id: 'straight-dough',
        title: L('Straight Dough Breads', 'خبز العجينة المباشرة', 'ቀጥተኛ የእርሾ ዳቦዎች (Straight Dough)', 'Daabboo Bukoo Kallattii'),
        items: [
          {
            id: 'cmpc-vienna',
            recipeId: 'vienna-loaf',
            label: L('Vienna Loaf', 'رغيف فيينا', 'የቪየና ዳቦ (Vienna Loaf)', 'Daabboo Viyeenaa (Vienna Loaf)'),
            techniqueFocus: L('Milk-enriched straight dough, butter incorporation & 5-slash Vienna scoring', 'عجينة بالحليب، دمج الزبدة، وتشريط فيينا الخماسي', 'በወተት የበለጸገ ሊጥ፣ ቅቤ ማዋሃድና ባለ 5 ሰንጠቅ ቅርጽ', 'Bukoo aannaniin gabbate, dhadhaa makuu fi tarsaasuu shan'),
          },
          {
            id: 'cmpc-french',
            recipeId: 'french-loaf',
            label: L('French Loaf (Pain Ordinaire)', 'الرغيف الفرنسي التقليدي', 'የፈረንሳይ ዳቦ (French Loaf)', 'Daabboo Faransaayii (French Loaf)'),
            techniqueFocus: L('Lean hydration, coil fold elasticity & steamed crisp hearth crust', 'عجينة قليلة الدهون، طيّ الغلوتين، وقشرة مقرمشة بالبخار', 'ስስ ውሃነት፣ የግሉተን እጥፋትና በእንፋሎት የጠነከረ ቅርፊት', 'Bishaan madaalawaa, dachaasaa giluuteenii fi qola qorqorsaa'),
          },
          {
            id: 'cmpc-kaiser',
            recipeId: 'kaiser-rolls',
            label: L('Kaiser Rolls', 'لفائف القيصر (كايزر رولز)', 'ካይዘር ሮልስ (Kaiser Rolls)', 'Daabboo Kaayizerii (Kaiser Rolls)'),
            techniqueFocus: L('Hand five-fold Kaiser pleating & low-hydration roll tension', 'الطيّ اليدوي الخماسي لتشكيل لفائف الكايزر بدقة', 'በእጅ በአምስት እጥፋት ትክክለኛ የካይዘር ቅርጽ ማውጣት', 'Harkaan dachaa shan pleetii gochuu fi dhiphisuu'),
          },
        ],
      },
      {
        id: 'artisan-breads',
        title: L('Artisan Breads', 'الخبز الحرفي بالخميرة الطبيعية', 'ባለሙያ የተፈጥሮ እርሾ ዳቦዎች (Artisan Breads)', 'Daabboo Aadaa Raacitii Uumamaa'),
        items: [
          {
            id: 'cmpc-campagne',
            recipeId: 'pain-de-campagne',
            label: L('Pain de Campagne', 'خبز الريف الفرنسي (بان دو كامباني)', 'ፔን ደ ካምፓኝ (Pain de Campagne)', 'Peen de Kaampaanyii (Pain de Campagne)'),
            techniqueFocus: L('Three-flour blend with natural liquid levain & cold retard', 'مزيج ثلاثة أنواع دقيق مع البادئ السائل والتبريد الليلي', 'የሶስት ዱቄት ቅልቅል በፈሳሽ ሌቫይንና የሌሊት ማቀዝቀዣ እርሾ', 'Daakuu gosa sadii raacitii dhangala’aa fi qabbana bultii'),
          },
          {
            id: 'cmpc-rustique',
            recipeId: 'pain-rustique',
            label: L('Pain Rustique', 'خبز روستيك عالي الترطيب', 'ፔን ሩስቲክ (Pain Rustique)', 'Peen Ruustiikii (Pain Rustique)'),
            techniqueFocus: L('80% hydration bassinage, coil folds & unshaped rustic cut', 'ترطيب 80% وتقطيع مباشر دون نزع الغازات للحصول على مسام واسعة', '80% እርጥበት እና ያልተጨመቀ በቀጥታ የተቆረጠ ሰፊ ቀዳዳ', 'Jiidha 80% fi osoo qilleensa hin baasin murtii aadaa'),
          },
        ],
      },
      {
        id: 'laminated-croissants',
        title: L('Laminated Dough (Croissants)', 'العجائن المورّقة (الكرواسان)', 'የተጠቀለለ ሊጥ — ክሮሳንት (Laminated Dough)', 'Bukoo Baqqaanaa (Croissants)'),
        items: [
          {
            id: 'cmpc-plain-croissant',
            recipeId: 'croissants',
            label: L('Plain Croissants', 'كرواسان الزبدة السادة', 'ክላሲክ የቅቤ ክሮሳንት (Plain Croissants)', 'Kiroosaantii Dhadhaa Qulqulluu'),
            techniqueFocus: L('84% butter lock-in, 3-fold turns & open honeycomb crumb', 'تغليف الزبدة، طيّات التوريق، وتكوّن بنية قرص العسل', '84% ቅቤ መጠቅለልና ባለ 27 ንብርብር የማር እንጀራ መዋቅር', 'Baqqaansa dhadhaa 84% fi caasaa agaggoo dammaa'),
          },
          {
            id: 'cmpc-almond-croissant',
            recipeId: 'croissant-aux-amandes',
            label: L('Almond Croissants', 'كرواسان اللوز', 'የአልመንድ ክሮሳንት (Almond Croissants)', 'Kiroosaantii Almeendii'),
            techniqueFocus: L('Rum-syrup soaking, frangipane fill & toasted almond crown', 'تشريب القطر وحشوة كريمة اللوز المحمّصة', 'በሽሮፕ ማርጠብና በለውዝ ክሬም መጋገር', 'Shirooppii cuuphuu fi kireemii almeendiitiin bilcheessuu'),
          },
          {
            id: 'cmpc-choc-croissant',
            recipeId: 'chocolate-croissants',
            label: L('Chocolate Croissants (Pain au Chocolat)', 'كرواسان الشوكولاتة', 'የቸኮሌት ክሮሳንት (Chocolate Croissants)', 'Kiroosaantii Chokoleetii'),
            techniqueFocus: L('Twin chocolate batons rolled in 3.5 mm laminated dough', 'لفّ أصابع الشوكولاتة داخل مستطيل مورّق بسماكة 3.5 مم', 'ሁለት የቸኮሌት ዘንጎችን በተጠቀለለ ሊጥ መጠቅለል', 'Ulee chokoleetii lama baqqaana 3.5 mm keessatti maruu'),
          },
          {
            id: 'cmpc-pesto-croissant',
            recipeId: 'pesto-croissants',
            label: L('Pesto Croissants', 'كرواسان البيستو', 'የፔስቶ ክሮሳንት (Pesto Croissants)', 'Kiroosaantii Peestoo'),
            techniqueFocus: L('Drained savoury basil pesto & Parmigiano lamination', 'حشوة بيستو جافة متوازنة دون إتلاف طبقات التوريق', 'ዘይቱ የተመጠነ ፔስቶና ፓርሚጃኖ የያዘ ንብርብር', 'Peestoo zayitni irraa qoorfamee fi baqqaana qulqulluu'),
          },
          {
            id: 'cmpc-tomato-croissant',
            recipeId: 'sun-dried-tomato-croissants',
            label: L('Sun-Dried Tomato Croissants', 'كرواسان الطماطم المجففة', 'በፀሐይ የደረቀ ቲማቲም ክሮሳንት (Sun-Dried Tomato)', 'Kiroosaantii Timaatima Gogaa'),
            techniqueFocus: L('Blotted sun-dried tomato & Gruyère savoury crescent geometry', 'تجفيف الطماطم لمنع الرطوبة وتوزيع الجبن داخل الهلال', 'እርጥበቱ የደረቀ ቲማቲምና አይብ በጨረቃ ቅርጽ', 'Timaatima gogaa fi baaduu Gruyère qulqulluun maruu'),
          },
        ],
      },
      {
        id: 'european-specialties',
        title: L('European Specialties', 'تخصصات أوروبية تقليدية', 'የአውሮፓ ልዩ ዳቦዎች (European Specialties)', 'Addaawwan Awurooppaa'),
        items: [
          {
            id: 'cmpc-tea-brack',
            recipeId: 'black-tea-brack',
            label: L('Black Tea Brack (Irish Tea Bread)', 'خبز الشاي الأسود الإيرلندي', 'ብላክ ቲ ብራክ (Black Tea Brack)', 'Daabboo Shaayii Gurraachaa (Black Tea Brack)'),
            techniqueFocus: L('Overnight black-tea dried-fruit maceration & spiced loaf bake', 'نقع الفواكه المجففة بالشاي الأسود الليلي لقوام رطب متماسك', 'ደረቅ ፍራፍሬዎችን በጥቁር ሻይ ለአዳር መዘፍዘፍ', 'Muduraa gogaa shaayii gurraachaan bulchuu'),
          },
          {
            id: 'cmpc-stollen',
            recipeId: 'stollen',
            label: L('Stollen (German Fruit Bread)', 'ستولن الألماني التقليدي', 'ሽቶለን (Stollen)', 'Istoolenii Jarmanii (Stollen)'),
            techniqueFocus: L('Rum fruit, marzipan core fold & double butter-sugar coat', 'عجينة مخمّرة بقلب المارزيبان وتغليف مزدوج بالزبدة والسكر', 'በረም የተዘፈዘፈ ፍሬ፣ ማርዚፓንና የቅቤ-ስኳር ሽፋን', 'Muduraa ramii, maarziipaanii fi dhadhaa-sukkaara dachaa'),
          },
        ],
      },
      {
        id: 'yeasted-desserts',
        title: L('Yeasted Dessert Components', 'حلويات الخميرة المخمّرة', 'የእርሾ ጣፋጭ ክፍሎች (Yeasted Desserts)', 'Qaamolee Mi’aa Raacitii'),
        items: [
          {
            id: 'cmpc-savarin',
            recipeId: 'savarin',
            label: L('Savarin', 'سافاران', 'ሳቫሪን (Savarin)', 'Saavaariin (Savarin)'),
            techniqueFocus: L('High-egg yeast ring, 55 °C syrup saturation & apricot glaze', 'عجينة بيض مخمّرة متشرّبة بقطر الرم الدافئ وملمع المشمش', 'ባለ እንቁላል የእርሾ ሊጥ፣ በሞቀ ሽሮፕ መዘፍዘፍና ግሌዝ', 'Bukoo hanqaaquu baay’ee, shirooppii 55 °C fi nappage'),
          },
          {
            id: 'cmpc-baba',
            recipeId: 'rum-baba',
            label: L('Baba (Rum Baba)', 'بابا أو روم', 'ባባ (Rum Baba)', 'Baabaa Ramii (Baba)'),
            techniqueFocus: L('Raisin cylinder soaking without structural collapse', 'تخمير وتشريب بابا الكلاسيكي دون تفتت البنية', 'የባባ ቅርጽ በሽሮፕ ሳይፈርስ መዘፍዘፍ', 'Caasaa hin diigamneen shirooppiin jiisuu'),
          },
          {
            id: 'cmpc-kugelhopf',
            recipeId: 'kugelhopf',
            label: L('Kugelhopf', 'كوغلهوبف', 'ኩገልሆፍ (Kugelhopf)', 'Kuugelhoofii (Kugelhopf)'),
            techniqueFocus: L('Fluted ceramic mould butter-almond release & Kirsch brioche', 'قالب حلزوني مبطن باللوز والزبدة مع عجينة بريوش بالزبيب', 'በቅቤና በለውዝ የተቀባ ቅርጽ ያለው ኩገልሆፍ', 'Qodaa sarara qabu dhadhaa fi almeendiin dibuu'),
          },
          {
            id: 'cmpc-donuts',
            recipeId: 'yeast-doughnuts',
            label: L('Donuts', 'دونات الخميرة', 'ዶናትስ (Donuts)', 'Doonaatii (Donuts)'),
            techniqueFocus: L('180 °C frying oil control & crisp white proof ring', 'ضبط حرارة القلي عند 180 °م للحصول على حلقة بيضاء خفيفة', 'በ180 °C ዘይት መጥበስና ነጭ መካከለኛ መስመር', 'Ho’a zayitaa 180 °C to’achuu fi qubeelaa adii'),
          },
          {
            id: 'cmpc-beignets',
            recipeId: 'beignets',
            label: L('Beignets', 'بينييه', 'ቤይኔትስ (Beignets)', 'Beenyeetii (Beignets)'),
            techniqueFocus: L('Chilled yeast square cut & hollow pillow puffing in hot oil', 'تقطيع مربعات تنتفخ إلى وسائد مجوفة هشة عند القلي', 'በአራት ማዕዘን መቁረጥና በሙቅ ዘይት ማሳበጥ', 'Afur-kofee muramee zayita ho’aatti afuuffamuu'),
          },
          {
            id: 'cmpc-brioche',
            recipeId: 'brioche',
            label: L('Brioche', 'بريوش', 'ብሪዮሽ (Brioche)', 'Biriyooshii (Brioche)'),
            techniqueFocus: L('50% cold butter emulsion after full gluten windowpane', 'دمج 50% زبدة بعد تطوير الغلوتين للحصول على لبّ خيطي ذهبي', '50% ቅቤ ከግሉተን በኋላ መጨመርና ወርቃማ ውስጣዊ ክፍል', 'Dhadhaa 50% erga giluuteenii uumamee booda makuu'),
          },
        ],
      },
    ],
  },
  {
    id: 'cakes-tortes',
    code: '02',
    title: L(
      'Cakes & Tortes',
      'الكيك والتورتات الكلاسيكية وكيك الزفاف',
      'ኬኮች፣ ክላሲካል ቶርቶችና የሰርግ ኬክ (Cakes & Tortes)',
      'Keekiiwwan, Toortotaa fi Keekii Cidhaa'
    ),
    examStandard: L(
      'Demands precision in aeration, assembly ratios, cream emulsions, and finishing from memory to exacting standards.',
      'يتطلب دقة متناهية في التهوية، وتناسق الطبقات، ومستحلبات الكريمة، والتشطيب الخالي من العيوب من الذاكرة.',
      'በኬክ አየር መሙላት፣ በንብርብር መጠን፣ በክሬም ውህደትና በጥራት አጨራረስ ላይ ከፍተኛ ትክክለኛነትን ይጠይቃል።',
      'Qilleensa galchuu isponjii, madaallii baqqaanaa, kireemii makuu fi xumura mudaa hin qabne barbaada.'
    ),
    subgroups: [
      {
        id: 'classical-tortes',
        title: L('Classical Tortes', 'التورتات الكلاسيكية الأوروبية', 'ክላሲካል ቶርቶች (Classical Tortes)', 'Toortota Kilaasiikii'),
        items: [
          {
            id: 'cmpc-sacher',
            recipeId: 'sacher-torte',
            label: L('Sacher Torte', 'زاخر تورت النمساوية', 'ዛኸር ቶርት (Sacher Torte)', 'Saaker Toortii (Sacher)'),
            techniqueFocus: L('Chocolate sponge, warm apricot glaze seal & crystalline chocolate glaze', 'إسفنج شوكولاتة بالمشمش وطلاء شوكولاتة ساخن لامع', 'የቸኮሌት ስፖንጅ፣ የአፕሪኮት ማርማላታ እና የቸኮሌት ግሌዝ', 'Isponjii chokoleetii, jaamii appirikootii fi uwwisa chokoleetii'),
          },
          {
            id: 'cmpc-dobos',
            recipeId: 'dobos-torte',
            label: L('Dobos Torte', 'دوبوش تورت المجرية', 'ዶቦሽ ቶርት (Dobos Torte)', 'Dooboosh Toortii (Dobos)'),
            techniqueFocus: L('6–7 thin sponge sheets, cocoa buttercream & crisp caramel wedge crown', 'طبقات رقيقة مع كريمة الكاكاو وتاج كراميل مقرمش مقسم', 'ቀጭን ስፖንጅ ንብርብሮች፣ የካካዎ ቅቤ ክሬምና የካራሜል ዘውድ', 'Baqqaana qallaa fi gonfoo kaaraameelii qorqorsaa'),
          },
          {
            id: 'cmpc-opera',
            recipeId: 'opera-cake',
            label: L('Opera Cake', 'كيك الأوبرا الفرنسي', 'ኦፔራ ኬክ (Opera Cake)', 'Keekii Ooppeeraa (Opera)'),
            techniqueFocus: L('Joconde almond sponge, coffee syrup, French buttercream & dark ganache', 'إسفنج اللوز بالقهوة مع كريمة الزبدة وغناش الشوكولاتة', 'የአልመንድ ጆኮንድ፣ የቡና ሽሮፕ፣ ክሬምና ጋናሽ', 'Joconde almeendii, shirooppii bunaa fi gaanaashii'),
          },
          {
            id: 'cmpc-black-forest',
            recipeId: 'black-forest-cake',
            label: L('Black Forest Torte', 'تورتة الغابة السوداء', 'ብላክ ፎረስት (Black Forest)', 'Keekii Bosona Gurraachaa (Black Forest)'),
            techniqueFocus: L('Chocolate génoise, Kirschwasser sour cherries & Chantilly assembly', 'إسفنج شوكولاتة بالكرز الحامض والكرش والكريمة المخفوقة', 'ቸኮሌት ስፖንጅ ከቸሪ፣ ከኪርሽ እና ከክሬም ጋር', 'Isponjii chokoleetii, cheerii fi kireemii Chantilly'),
          },
          {
            id: 'cmpc-truffle-torte',
            recipeId: 'truffle-torte',
            label: L('Truffle Torte', 'تورتة الترافل بالشوكولاتة', 'ትራፍል ቶርት (Truffle Torte)', 'Tiraafil Toortii (Truffle Torte)'),
            techniqueFocus: L('High-cocoa silk ganache emulsion layered over thin chocolate sponge', 'مستحلب غناش حريري غني فوق طبقات إسفنج رقيقة', 'ለስላሳ የቸኮሌት ጋናሽ በስፖንጅ ላይ የተደራረበ', 'Gaanaashii haariiroo baqqaana isponjii irratti'),
          },
          {
            id: 'cmpc-bavarian',
            recipeId: 'bavarian-torte',
            label: L('Bavarian Torte', 'تورتة بافارواز', 'ባቫሪያን ቶርት (Bavarian Torte)', 'Baavaariyaan Toortii (Bavarian)'),
            techniqueFocus: L('82 °C crème anglaise + bloomed gelatine + soft whipped cream', 'كريم أنجليز بالجيلاتين والكريمة المخفوقة على قاعدة إسفنجية', 'ክሬም አንግሌዝ ከጀላቲንና ከተመታ ክሬም ጋር', 'Kireem aangileezi jeelaatiinii fi kireemii rukutameen'),
          },
          {
            id: 'cmpc-basque',
            recipeId: 'gateau-basque',
            label: L('Basque Cake (Gâteau Basque)', 'كيك الباسك التقليدي', 'ባስክ ኬክ (Basque Cake)', 'Keekii Baaski (Basque Cake)'),
            techniqueFocus: L('Almond tender shortcrust enclosing baked vanilla crème pâtissière', 'عجينة لوز هشة محشوة بكريم باتيسيير المخبوز', 'የአልመንድ ፓስትሪ ከተጋገረ ፓስትሪ ክሬም ጋር', 'Paastirii almeendii kireem paatiisiyeer of keessaa qabu'),
          },
          {
            id: 'cmpc-zuger',
            recipeId: 'zuger-kirsch-torte',
            label: L('Zuger Kirsch Torte', 'تورتة زوغر كيرش السويسرية', 'ዙገር ኪርሽ ቶርት (Zuger Kirsch Torte)', 'Zuuger Kiirsh Toortii (Zuger Kirsch)'),
            techniqueFocus: L('Crisp Japonais nut-meringue discs flanking Kirsch-soaked sponge', 'أقراص ميرانغ اللوز المقرمشة مع إسفنج مشرّب بالكرش', 'የለውዝ ሜሬንግ ከኪርሽ የረጠበ ስፖንጅ ጋር', 'Meereengii almeendii fi isponjii Kirschiin jiidhe'),
          },
          {
            id: 'cmpc-pithiviers',
            recipeId: 'pithiviers',
            label: L('Pithiviers', 'بيتيفييه بالفرانجيبان والعجينة المورّقة', 'ፒቲቪዬ (Pithiviers)', 'Piitiviyeer (Pithiviers)'),
            techniqueFocus: L('Inverted puff pastry dome filled with almond cream & curved scoring', 'عجينة مورّقة بحشوة اللوز مع نقش أقواس حلزونية على السطح', 'በፓፍ ፓስትሪ ውስጥ የአልመንድ ክሬምና የቅርጽ መስመሮች', 'Paaf paastirii kireemii almeendii fi sarara maramaa'),
          },
          {
            id: 'cmpc-charlotte-royale',
            recipeId: 'charlotte-royale',
            label: L('Charlotte Royale', 'شارلوت رويال', 'ሻርሎት ሮያል (Charlotte Royale)', 'Shaarloot Rooyaal (Charlotte Royale)'),
            techniqueFocus: L('Raspberry Swiss-roll mosaic dome encasing vanilla crème bavaroise', 'قبة سويسرول المربى المحشوة بكريم بافارواز الفانيليا', 'በስዊስ ሮል ቁርጥራጮች የተሸፈነ የባቫርዋዝ ዶም', 'Roolaadii jaamiin maramee kireem baavaarwaaz guutame'),
          },
          {
            id: 'cmpc-charlotte-russe',
            recipeId: 'charlotte-russe',
            label: L('Charlotte Russe', 'شارلوت روس بأصابع البسكويت', 'ሻርሎት ሩስ (Charlotte Russe)', 'Shaarloot Ruus (Charlotte Russe)'),
            techniqueFocus: L('Piped ladyfinger palisade collar holding set bavaroise mousse', 'إطار أصابع البسكويت القائم مع حشوة البافارواز الكريمية', 'ቀጥ ያሉ የሌዲፊንገር ብስኩቶች ከባቫርዋዝ ሙስ ጋር', 'Ladyfingers dhaabbataa fi kireem baavaarwaaz'),
          },
          {
            id: 'cmpc-st-honore',
            recipeId: 'gateau-st-honore',
            label: L('St. Honoré', 'غاتو سانت أونوريه', 'ሴንት ኦኖሬ (St. Honoré)', 'Gaatoo Seent Oonooree (St. Honoré)'),
            techniqueFocus: L('Puff base, caramel-dipped choux ring, crème Chiboust & pleated Chantilly', 'قاعدة مورّقة، كرات شو بالكراميل، كريم شيبوست وشانتيه', 'ፓፍ ፓስትሪ፣ በካራሜል የተነከሩ ሹ ኳሶችና ክሬም ሺቡስት', 'Paaf paastirii, shuu kaaraameelii fi kireem Chiboust'),
          },
          {
            id: 'cmpc-dacquoise',
            recipeId: 'dacquoise',
            label: L('Dacquoise', 'داكواز بالبندق واللوز', 'ዳክዋዝ (Dacquoise)', 'Daakwaazii (Dacquoise)'),
            techniqueFocus: L('Baked almond-hazelnut meringue layers & praline mousseline', 'طبقات ميرانغ اللوز والبندق مع كريمة البرالين', 'የተጋገረ የለውዝ ሜሬንግ ከፕራሊን ክሬም ጋር', 'Baqqaana meereengii almeendii fi kireemii praaliinii'),
          },
          {
            id: 'cmpc-paris-brest',
            recipeId: 'paris-brest',
            label: L('Paris-Brest', 'باريس بريست بحلقة الشو والبرالين', 'ፓሪስ-ብሬስት (Paris-Brest)', 'Paariis-Bireest (Paris-Brest)'),
            techniqueFocus: L('Almond-crusted choux wheel filled with hazelnut praline mousseline', 'حلقة عجينة الشو باللوز محشوة بكريمة موسلين البرالين', 'የለውዝ ሹ ቀለበት በሃዝልነት ፕራሊን ክሬም የተሞላ', 'Qubeelaa shuu almeendii fi muuseliinii praaliinii'),
          },
          {
            id: 'cmpc-malakoff',
            recipeId: 'malakoff-torte',
            label: L('Molonkoff (Malakoff Torte)', 'تورتة مولونكوف (مالاكوف)', 'ሞሎንኮፍ / ማላኮፍ ቶርት (Molonkoff)', 'Molonkoff / Maalaakoof Toortii'),
            techniqueFocus: L('Almond-Kirsch Chantilly buttercream layered with ladyfingers', 'كريمة اللوز بالزبدة والكرش مع طبقات أصابع البسكويت', 'የአልመንድ ቅቤ ክሬም ከሌዲፊንገር ጋር የተደራረበ', 'Kireemii dhadhaa almeendii fi ladyfingers'),
          },
        ],
      },
      {
        id: 'wedding-cake',
        title: L('Wedding Cake (Two-Tier)', 'كيك الزفاف من طابقين ومكونات التغليف', 'ባለ ሁለት ደረጃ የሰርግ ኬክ (Two-Tier Wedding Cake)', 'Keekii Cidhaa Baqqaana Lamaa'),
        items: [
          {
            id: 'cmpc-wedding',
            recipeId: 'two-tier-wedding-cake',
            label: L('Two-Tier Wedding Cake Assembly', 'تجميع وتغليف كيك الزفاف بطابقين', 'ባለ ሁለት ደረጃ የሰርግ ኬክ አሰራር', 'Qindoomina Keekii Cidhaa Baqqaana Lamaa'),
            techniqueFocus: L('Doweling engineering, razor-sharp buttercream coat & seamless fondant', 'تثبيت الدعامات الداخلية، تلييس الزوايا، وتلبيس الفوندان بدقة', 'የውስጥ ድጋፍ፣ ቀጥ ያለ የቅቤ ክሬም እና ለስላሳ ፎንዳንት', 'Utubaa keessaa, kireemii qulqulluu fi uwwisa fondant'),
          },
          {
            id: 'cmpc-fondant',
            recipeId: 'rolled-fondant',
            label: L('Fresh Rolled Fondant', 'عجينة الفوندان الطازجة', 'ትኩስ ሮልድ ፎንዳንት (Fresh Fondant)', 'Foondaantii Haaraa (Fresh Fondant)'),
            techniqueFocus: L('Cooked glucose-gelatine sugar paste kneaded to porcelain elasticity', 'تحضير الفوندان بالجيلاتين والجلوكوز لفرد أملس خالٍ من التشقق', 'በጀላቲንና ግሉኮስ የተሰራ ለስላሳ ፎንዳንት', 'Foondaantii jeelaatiinii fi giluukoosiin bocame'),
          },
          {
            id: 'cmpc-royal-icing',
            recipeId: 'royal-icing',
            label: L('Royal Icing', 'آيسينغ ملكي (رويال آيسينغ)', 'ሮያል አይሲንግ (Royal Icing)', 'Rooyaal Aaysingii (Royal Icing)'),
            techniqueFocus: L('Calibrated pipework, bead borders, stringwork & flood viscosities', 'ضبط القوام للكتابة والخيوط والزخرفة الدقيقة والغمر', 'ለዝርዝር ፓይፒንግና ዳንቴል የተስተካከለ ውፍረት', 'Dhangala’a sirrii paayipingii fi uwwisaaf'),
          },
          {
            id: 'cmpc-french-bc',
            recipeId: 'french-buttercream',
            label: L('French Buttercream', 'كريمة الزبدة الفرنسية (بات آ بومب)', 'የፈረንሳይ የቅቤ ክሬም (French Buttercream)', 'Kireemii Dhadhaa Faransaayii'),
            techniqueFocus: L('118 °C syrup cooked into whipped egg yolks (pâte à bombe)', 'طهي القطر إلى 118 °م فوق صفار البيض المخفوق', '118 °C ሽሮፕ ከተመታ የእንቁላል አስኳል ጋር ማዋሃድ', 'Shirooppii 118 °C keelloo hanqaaquu waliin makuu'),
          },
          {
            id: 'cmpc-german-bc',
            recipeId: 'german-buttercream',
            label: L('German Buttercream', 'كريمة الزبدة الألمانية (كاسترد)', 'የጀርመን የቅቤ ክሬም (German Buttercream)', 'Kireemii Dhadhaa Jarmanii'),
            techniqueFocus: L('Temperature-matched 20 °C pastry cream beaten into whipped butter', 'دمج كريم باتيسيير مع الزبدة المخفوقة عند 20 °م بدون تكتل', '20 °C ፓስትሪ ክሬም ከተመታ ቅቤ ጋር ማዋሃድ', 'Kireem paatiisiyeer 20 °C dhadhaa rukutameen makuu'),
          },
          {
            id: 'cmpc-italian-bc',
            recipeId: 'italian-meringue-buttercream',
            label: L('Italian Meringue Buttercream', 'كريمة الزبدة بالميرانغ الإيطالي', 'የጣሊያን ሜሬንግ የቅቤ ክሬም (IMBC)', 'Kireemii Dhadhaa Meereengii Xaaliyaanii'),
            techniqueFocus: L('Stable porcelain-white meringue buttercream for tier masking', 'كريمة بيضاء متماسكة مقاومة للحرارة لتغليف الطوابق', 'ለሰርግ ኬክ ተስማሚ የሆነ ጠንካራና ለስላሳ ክሬም', 'Kireemii adii jabaa fi lallaafaa keekii uwwisuuf'),
          },
          {
            id: 'cmpc-choc-glaze',
            recipeId: 'chocolate-glaze',
            label: L('Chocolate Glaze', 'طلاء الشوكولاتة اللامع', 'የቸኮሌት ግሌዝ (Chocolate Glaze)', 'Uwwisa Chokoleetii (Chocolate Glaze)'),
            techniqueFocus: L('Glossy pouring glaze temperature control for crisp coat & sheen', 'ضبط حرارة الصب للحصول على لمعان مرآتي متجانس', 'ለስላሳና አንጸባራቂ የቸኮሌት ሽፋን የሙቀት ቁጥጥር', 'Ho’a dhangala’aa too’achuun calaqqisa uumuu'),
          },
        ],
      },
    ],
  },
  {
    id: 'chocolates-petit-fours',
    code: '03',
    title: L(
      'Chocolates & Petit Fours',
      'الشوكولاتة الفاخرة والبتي فور',
      'ቸኮሌቶችና ፔቲት ፎርስ (Chocolates & Petit Fours)',
      'Chokoleetii fi Peetit Foor (Chocolates & Petit Fours)'
    ),
    examStandard: L(
      'Proves mastery over couverture tempering, cocoa-butter crystallization, clean shell thickness, and miniature precision.',
      'يثبت التحكم في تبريد وتبلور الشوكولاتة، ونظافة القوالب، ودقة الحجم والتزيين في الحلويات المصغّرة.',
      'የቸኮሌት ቴምፐሪንግን፣ ክሪስታላይዜሽንንና የትናንሽ ጣፋጮችን ጥበባዊ ውበት ያረጋግጣል።',
      'To’annoo ho’aa fi kiristaalaayizeeshinii chokoleetii fi qulqullina mi’a xixiqqaa mirkaneessa.'
    ),
    subgroups: [
      {
        id: 'cmpc-chocolates',
        title: L('Chocolates (6 Varieties — Milk, Dark & White)', 'الشوكولاتة (6 أصناف — داكنة، بالحليب، وبيضاء)', 'ቸኮሌቶች — 6 ዓይነቶች (Chocolates)', 'Chokoleetii (Gosa 6 — Gurraacha, Aannanii fi Adii)'),
        items: [
          {
            id: 'cmpc-piped-chocs',
            recipeId: 'hand-piped-chocolates',
            label: L('Hand-Formed / Piped Chocolates', 'شوكولاتة مشكلة ومقمعَة يدوياً', 'በእጅ የተሰሩና በፓይፒንግ የተቀረጹ ቸኮሌቶች', 'Chokoleetii Harkaan fi Paayipingiin Bocame'),
            techniqueFocus: L('23 °C ganache rosette piping & tempered dark/milk plaque finishes', 'تشكيل وردات الغناش بالقمع وتزيينها بأقراص الشوكولاتة المبرّدة', 'በ23 °C ጋናሽ ፓይፒንግና ቴምፐርድ ቸኮሌት ማስዋብ', 'Paayipingii gaanaashii 23 °C fi miidhagina chokoleetii'),
          },
          {
            id: 'cmpc-hollow-shells',
            recipeId: 'hollow-shell-bonbons',
            label: L('Hollow-Shell Fruit Ganache Bonbons', 'بونبون قوالب مجوفة بغناش الفواكه', 'ባለ ክፍት ቅርፊት የፍራፍሬ ጋናሽ ቦንቦን', 'Boonboonii Qola Qaawwaa Gaanaashii Muduraa'),
            techniqueFocus: L('1.5 mm dark/milk/white tempered polycarbonate shells & clean cap seal', 'قوالب رقيقة بسماكة 1.5 مم مع تلوين زبدة الكاكاو وإغلاق نظيف', '1.5 ሚሜ ቀጭን ቅርፊት በጥቁር፣ በወተትና በነጭ ቸኮሌት', 'Qola haphii 1.5 mm chokoleetii sadiin cuuphame'),
          },
          {
            id: 'cmpc-hand-dipped',
            recipeId: 'hand-dipped-bonbons',
            label: L('Hand-Dipped Bonbons (Enrobed)', 'بونبون مغمس يدوياً بالشوكولاتة', 'በእጅ የተነከሩ ቦንቦኖች (Hand-Dipped Bonbons)', 'Boonboonii Harkaan Cuuphame'),
            techniqueFocus: L('Dipping-fork control, zero foot flares & tempered crisp chocolate snap', 'التغميس بالشوكة دون زوائد قاعدة مع لمعة وتكسّر مثالي', 'በሹካ በመንከር ስስና አንጸባራቂ ሽፋን ማውጣት', 'Haala sirriin harkaan cuuphuu fi caccaba qulqulluu'),
          },
          {
            id: 'cmpc-truffles',
            recipeId: 'chocolate-truffles',
            label: L('Dark Chocolate Truffles', 'ترافلز الشوكولاتة الداكنة', 'የቸኮሌት ትራፍልስ (Chocolate Truffles)', 'Tiraafilii Chokoleetii Gurraachaa'),
            techniqueFocus: L('Rolled ganache spheres dipped in tempered chocolate & cocoa dust', 'كرات غناش مغلفة بشوكولاتة مبرّدة وبودرة الكاكاو', 'ክብ ጋናሽ በቴምፐርድ ቸኮሌትና ካካዎ የተሸፈነ', 'Kubbii gaanaashii daakuu kookoowaa fi chokoleetiin uwwisame'),
          },
          {
            id: 'cmpc-choc-decor',
            recipeId: 'chocolate-decorations',
            label: L('Tempered Chocolate Plaques & Shards', 'زخارف ورقائق الشوكولاتة المبرّدة', 'የተመጠነ ቸኮሌት ጌጦች (Chocolate Decorations)', 'Miidhagina Chokoleetii Ho’aan Qophaa’e'),
            techniqueFocus: L('Dark 31–32 °C / Milk 30 °C / White 28–29 °C beta-V crystal control', 'التحكم في بلورات بيتا-5 للشوكولاتة الداكنة والحليب والبيضاء', 'ለጥቁር፣ ወተትና ነጭ ቸኮሌት የቤታ-5 ክሪስታል ቁጥጥር', 'To’annoo kiristaala beta-V gosa chokoleetii sadanuu'),
          },
          {
            id: 'cmpc-blond-choc',
            recipeId: 'caramelised-white-chocolate',
            label: L('Caramelised White Chocolate Confections', 'شوكولاتة بيضاء مكرملة', 'ካራሜላይዝድ ነጭ ቸኮሌት (Blond Chocolate)', 'Chokoleetii Adii Kaaraameelaaye'),
            techniqueFocus: L('Controlled Maillard caramelization of 31%+ cocoa-butter white couverture', 'كرملة مدروسة للشوكولاتة البيضاء للحصول على نكهة بسكويت محمّص', 'ነጭ ቸኮሌትን በዝግታ በማብሰል ወርቃማ ጣዕም ማውጣት', 'Chokoleetii adii suuta kaaraameelessuu'),
          },
        ],
      },
      {
        id: 'cmpc-petit-fours',
        title: L('Petit Fours (8 Varieties: 4 Glacé & 4 Sec)', 'البتي فور (8 أصناف: 4 غلاسيه و4 سيك)', 'ፔቲት ፎርስ — 8 ዓይነቶች: 4 ግላሴ እና 4 ሴክ (Petit Fours)', 'Peetit Foor (Gosa 8: 4 Glacé fi 4 Sec)'),
        items: [
          {
            id: 'cmpc-pf-glaces',
            recipeId: 'petit-fours-glaces',
            label: L('Petit Fours Glacés (4 Varieties)', 'بتي فور غلاسيه (4 أصناف مطلية)', 'ፔቲት ፎርስ ግላሴ — 4 ዓይነቶች (Petit Fours Glacés)', 'Peetit Foor Glacé (Gosa 4)'),
            techniqueFocus: L('Marzipan-sealed layered sponge cuts poured cleanly at 36 °C fondant', 'تغليف المارزيبان وقص الأشكال الهندسية وصب الفوندان عند 36 °م', 'በማርዚፓን የታሸገ ስፖንጅና በ36 °C ፎንዳንት የተሸፈነ', 'Isponjii maarziipaaniin uwwisamee fondant 36 °C dhangalaafame'),
          },
          {
            id: 'cmpc-fondant-fancies',
            recipeId: 'fondant-fancies',
            label: L('Fondant Fancies (Iced Glacé Squares)', 'مكعبات فوندان فانسيز', 'ፎንዳንት ፋንሲስ (Fondant Fancies)', 'Foondaantii Faansii (Fondant Fancies)'),
            techniqueFocus: L('Buttercream crown domes glazed thin with poured fondant & chocolate filigree', 'قباب كريمة الزبدة المطلية بفوندان رقيق وخطوط شوكولاتة دقيقة', 'በክሬም የተሞሉ እና በፎንዳንት የተሸፈኑ ኩቦች', 'Kubbii kireemii fondant haphiin haguugame'),
          },
          {
            id: 'cmpc-marzipan',
            recipeId: 'homemade-marzipan',
            label: L('Marzipan (Petit Four Sec / Modeled)', 'مارزيبان منزلي باللوز', 'ማርዚፓን (Marzipan)', 'Maarziipaanii (Marzipan)'),
            techniqueFocus: L('115 °C cooked-syrup almond paste modeled into glazed miniature fruits', 'عجينة لوز ناعمة مطبوخة للتشكيل الدقيق والفواكه المصغرة', 'በ115 °C ሽሮፕ የተሰራ የአልመንድ ማርዚፓን ቅርጽ', 'Maarziipaanii shirooppii 115 °C irraa bocame'),
          },
          {
            id: 'cmpc-almond-macaroons',
            recipeId: 'almond-macaroons',
            label: L('Almond Macaroons', 'ماكارون اللوز المقرمش الطري', 'የአልመንድ ማካሩንስ (Almond Macaroons)', 'Maakaaroonii Almeendii'),
            techniqueFocus: L('Almond-paste piped crowns with blistered skin & chewy centre', 'تشكيل بالقمع وتجفيف القشرة لقوام مقرمش من الخارج وطري بالداخل', 'ከውጭ የሚሰበርና ከውስጥ ለስላሳ የአልመንድ ማካሩን', 'Qola qorqorsaa fi keessa lallaafaa almeendii'),
          },
          {
            id: 'cmpc-tuiles',
            recipeId: 'tuiles',
            label: L('Tuiles', 'تويل اللوز المقرمش المنحني', 'ቱዊልስ (Tuiles)', 'Tuwiilii (Tuiles)'),
            techniqueFocus: L('Paper-thin stencil batter baked amber and shaped hot over rolling pin', 'عجينة رقيقة كالورق تُخبز وتُقوّس فور خروجها من الفرن', 'ስስ ሊጥ ተጋግሮ በሞቀበት ቅርጽ የሚሰጠው', 'Liixoo haphii ho’aan gara qodaa maramuu'),
          },
          {
            id: 'cmpc-biscotti',
            recipeId: 'almond-biscotti',
            label: L('Biscotti (Cantucci)', 'بيسكوتي باللوز (مخبوز مرتين)', 'ቢስኮቲ (Biscotti)', 'Biskootii Almeendii (Biscotti)'),
            techniqueFocus: L('Double-baked crisp diagonal slices without fat crumbling', 'خَبز مزدوج لشرائح مائلة مقرمشة تدوم طويلاً', 'ሁለት ጊዜ ተጋግሮ የሚደርቅ የጣሊያን ቢስኮቲ', 'Lama bilchaatee qorqorsaa qulqulluu'),
          },
          {
            id: 'cmpc-florentines',
            recipeId: 'florentines',
            label: L('Florentines', 'فلورنتين اللوز بالشوكولاتة', 'ፍሎረንቲንስ (Florentines)', 'Filoorantiin (Florentines)'),
            techniqueFocus: L('Honey-caramelized lacy almond-orange wafers backed in tempered chocolate', 'رقائق لوز بالكراميل والبرتقال مبطنة بشوكولاتة مبرّدة', 'በማር የተጠበሰ የአልመንድ ዲስክ ከስሩ በቸኮሌት የተቀባ', 'Laasii almeendii dammaa fi jalaan chokoleetiin uwwisame'),
          },
          {
            id: 'cmpc-sables',
            recipeId: 'sables-diamants',
            label: L('Sablés (Sablés Diamants)', 'سابليه ديامان بالزبدة', 'ሳብሌስ (Sablés)', 'Saabilee (Sablés Diamants)'),
            techniqueFocus: L('Sparkling sugar-rolled butter logs sliced to even 8 mm shortbread', 'أسطوانات زبدة مغلفة بالسكر البلوري ومقطعة بدقة', 'በክሪስታል ስኳር የተጠቀለለና በ8 ሚሜ የተቆረጠ ሳብሌ', 'Biskuutii dhadhaa sukkaara calaqqisaa qabu'),
          },
          {
            id: 'cmpc-ladyfingers',
            recipeId: 'ladyfingers',
            label: L('Ladyfingers (Biscuits à la Cuillère)', 'أصابع البسكويت الإسفنجية', 'ሌዲፊንገርስ (Ladyfingers)', 'Leedifiingarii (Ladyfingers)'),
            techniqueFocus: L('Separated egg-foam piped fingers double-dusted for pearl crust', 'قمع أصابع الإسفنج مع رشة مزدوجة من السكر البودرة لقشرة لؤلؤية', 'በሁለት ጊዜ በስኳር ዱቄት የተረጨ ስፖንጅ ብስኩት', 'Qubee isponjii sukkaara daakuu dachaa qabu'),
          },
        ],
      },
    ],
  },
  {
    id: 'sugar-centerpieces',
    code: '04',
    title: L(
      'Sugar Work & Centerpieces',
      'فن السكر ومجسمات العرض الاحترافية',
      'የስኳር ጥበብና ሾውፒስ ማዕከላዊ ጌጦች (Sugar Work & Centerpieces)',
      'Hojii Sukkaaraa fi Shooppisii (Sugar Work & Centerpieces)'
    ),
    examStandard: L(
      'The artistic heart of the CMPC exam: construct an 8–20 inch centerpiece integrating >= 3 mediums plus mastery of cooked sugar states.',
      'القلب الفني لامتحان الأستاذ: بناء مجسم عرض بارتفاع 8–20 بوصة بدمج 3 وسائط على الأقل وإتقان تقنيات السكر.',
      'የCMPC ፈተና ጥበባዊ ልብ፦ ቢያንስ 3 ቴክኒኮችን በማጣመር ከ8–20 ኢንች ቁመት ያለው ሾውፒስ መገንባት።',
      'Onnee ogummaa qormaata CMPC: shooppisii incha 8–20 meeshaalee 3 ol makuun ijaaruu fi tooftaa sukkaaraa to’achuu.'
    ),
    subgroups: [
      {
        id: 'centerpiece-mediums',
        title: L('Centerpiece (8–20 in Tall, 3+ Mediums)', 'مجسم العرض (8–20 بوصة، 3 وسائط فأكثر)', 'ማዕከላዊ ሾውፒስ (8–20 ኢንች፣ 3+ ቴክኒኮች)', 'Shooppisii Giddugaleessaa (Incha 8–20, Meeshaalee 3+)'),
        items: [
          {
            id: 'cmpc-showpiece-blueprint',
            recipeId: 'cmpc-showpiece',
            label: L('8–20 in Multi-Medium Showpiece', 'مجسم عرض متعدد الوسائط (8–20 بوصة)', '8–20 ኢንች ባለ ብዙ ቴክኒክ ሾውፒስ', 'Shooppisii Meeshaalee Hedduu (Incha 8–20)'),
            techniqueFocus: L('Structural centre of gravity, chocolate plaques, cocoa painting, airbrushing & sugar assembly', 'التوازن الهندسي، الرسم بالكاكاو، البخ الهوائي، وتجميع السكر والشوكولاتة', 'ሚዛን አጠባበቅ፣ የካካዎ ሥዕል፣ ኤርብራሽና ባለ ብዙ ክፍል ግንባታ', 'Madaallii ijaarsaa, fakkii kookoowaa, airbrush fi walitti hidhuu'),
          },
          {
            id: 'cmpc-pastillage',
            recipeId: 'pastillage',
            label: L('Pastillage', 'باستيلاج معماري للعرض', 'ፓስቲላጅ (Pastillage)', 'Paastilaajii (Pastillage)'),
            techniqueFocus: L('4–6 mm dried porcelain-white bevelled architectural panels & arches', 'ألواح سكر بيضاء صلبة مصنفرة بدقة للهياكل المعمارية', 'በአየር የሚደርቅ ነጭ የስኳር ፓነልና መዋቅር', 'Gabatee sukkaaraa adii cimaa fi bocame'),
          },
          {
            id: 'cmpc-nougatine',
            recipeId: 'nougatine',
            label: L('Nougatine / Almond Nougat Base', 'نوجاتين اللوز المكرمل', 'ኑጋቲን (Nougatine / Nougat)', 'Nuugaatiinii Almeendii (Nougat)'),
            techniqueFocus: L('175 °C dry caramel & hot almond sheets shaped warm into architectural plinths', 'رقائق اللوز بالكراميل الساخن المقطعة هندسياً لقواعد العرض', 'በሞቀበት ቅርጽ የሚቆረጥ የአልመንድ ካራሜል ንጣፍ', 'Kaaraameelii almeendii ho’aan bocame'),
          },
          {
            id: 'cmpc-royal-fondant-marzipan',
            recipeId: 'rolled-fondant',
            label: L('Fondant, Royal Icing & Marzipan Detailing', 'الفوندان والرويال آيسينغ والمارزيبان', 'ፎንዳንት፣ ሮያል አይሲንግና ማርዚፓን', 'Foondaantii, Rooyaal Aaysingii fi Maarziipaanii'),
            techniqueFocus: L('Sculpted figures, lace stringwork & smooth structural covering mediums', 'تشكيل المجسمات، زخارف الخيوط، وتلبيس الهياكل بدقة', 'ጥቃቅን ቅርጻ ቅርጾችና የዳንቴል ስራዎች', 'Bocama harkaa fi faaya xixiqqaa'),
          },
        ],
      },
      {
        id: 'sugar-techniques',
        title: L('Master Sugar Techniques', 'تقنيات السكر الاحترافية', 'የስኳር ማብሰል ቴክኒኮች (Sugar Techniques)', 'Tooftaalee Sukkaaraa Olaanoo'),
        items: [
          {
            id: 'cmpc-pulled-blown',
            recipeId: 'pulled-blown-sugar',
            label: L('Pulled & Blown Sugar (Sucre Tiré & Soufflé)', 'السكر المسحوب والمنفوخ', 'የተሳበና የተነፋ ስኳር (Pulled & Blown Sugar)', 'Sukkaara Harkifamaa fi Afuufame'),
            techniqueFocus: L('160–163 °C acid-stabilized cooking, pearlescent ribbon pulling & copper-pump blowing', 'الطهي لدرجة 160–163 °م، السحب اللامع، والنفخ بمضخة النحاس', 'በ160–163 °C ማብሰል፣ የሚያብረቀርቅ ሪባን መሳብና መንፋት', '160–163 °C bilcheessuu, harkisuu fi afuufuu'),
          },
          {
            id: 'cmpc-poured-spun',
            recipeId: 'poured-spun-sugar',
            label: L('Poured & Spun Sugar (Sucre Coulé & Filé)', 'السكر المصبوب والمغزول', 'የፈሰሰና የተፈተለ ስኳር (Poured & Spun Sugar)', 'Sukkaara Dhangala’aa fi Fo’ame'),
            techniqueFocus: L('Crystallization prevention, 155 °C bubble-free cast glass & 165 °C spun veil', 'منع التبلور، الصب الزجاجي الشفاف، وغزل خيوط الكراميل الدقيقة', 'ክሪስታል እንዳይፈጠር መከላከልና ቀጫጭን የስኳር ክሮችን መፍተል', 'Kiristaala ittisuu, cast qulqulluu fi fo’aa sukkaaraa'),
          },
          {
            id: 'cmpc-caramel',
            recipeId: 'caramel-sauce',
            label: L('Caramelization & Crystallization Control', 'الكراميل والتحكم في التبلور', 'ካራሜላይዜሽንና የክሪስታል ቁጥጥር', 'To’annoo Kaaraameelaayizeeshinii fi Kiristaalaa'),
            techniqueFocus: L('Wet vs. dry caramelization, glucose/tartaric inversion & shock cooling', 'الكرملة الجافة والرطبة ومنع التحبب بإضافة الغلوكوز والأحماض', 'ደረቅና እርጥብ ካራሜል መስራትና የስኳር ክሪስታል መከላከል', 'Kaaraameelii gogaa/jiidhaa fi to’annoo kiristaalaa'),
          },
        ],
      },
    ],
  },
  {
    id: 'frozen-plated',
    code: '05',
    title: L(
      'Frozen & Plated Desserts',
      'الحلويات المجمدة وحلويات الأطباق الفاخرة',
      'የቀዘቀዙና በሳህን የሚቀርቡ ጣፋጮች (Frozen & Plated Desserts)',
      'Mi’aa Qorraa fi Qodaa Irratti Dhiyaatan'
    ),
    examStandard: L(
      'Evaluates balance of hot/cold temperatures, crunchy/creamy textures, acidity, and restaurant-grade plated composition.',
      'يقيّم توازن درجات الحرارة (الساخن والبارد) وتناغم القوام والحموضة وتنسيق الطبق الفاخر.',
      'የሙቅና ቀዝቃዛ ሙቀቶችን፣ የቅርጽ ልዩነቶችንና የሬስቶራንት ደረጃ የሳህን አቀራረብን ይመዝናል።',
      'Madaallii ho’aa fi qabbanaa, qabiyyee fi dhiyeessii sadarkaa olaanaa madaala.'
    ),
    subgroups: [
      {
        id: 'frozen-components',
        title: L('Frozen Components', 'المكونات المجمدة', 'የቀዘቀዙ ክፍሎች (Frozen Components)', 'Qaamolee Qorraa'),
        items: [
          {
            id: 'cmpc-ice-cream',
            recipeId: 'vanilla-ice-cream',
            label: L('Ice Cream (Crème Glacée)', 'آيس كريم الفانيليا الفرنسي', 'አይስ ክሬም (Ice Cream)', 'Aayis Kireemii (Ice Cream)'),
            techniqueFocus: L('82 °C anglaise maturation, overrun control & crystal-free churn at −18 °C', 'نضج الكاسترد عند 82 °م والخفق المتوازن بدون بلورات ثلجية', 'በ82 °C የበሰለ ካስታርድና ያለ በረዶ ክሪስታል ማቅለጥ', 'Kaastaardii 82 °C bilchaatee fi qorraa lallaafaa'),
          },
          {
            id: 'cmpc-sorbet',
            recipeId: 'mango-sorbet',
            label: L('Sorbet', 'سوربيه الفواكه الخالي من الألبان', 'ሶርቤት (Sorbet)', 'Soorbeetii (Sorbet)'),
            techniqueFocus: L('Brix syrup balancing (28°–30° Brix) with invert glucose & fresh acid', 'موازنة السكريات بالغلوكوز وحمض الفواكه لقوام مخملي ناعم', 'የስኳር መጠን (Brix) ከፍራፍሬ አሲድ ጋር ማመጣጠን', 'Madaallii sukkaaraa fi cuunfaa muduraa'),
          },
          {
            id: 'cmpc-semifreddo',
            recipeId: 'chocolate-semifreddo',
            label: L('Semifreddo', 'سيميفريدو (نصف مجمد)', 'ሴሚፍሬዶ (Semifreddo)', 'Seemifireedoo (Semifreddo)'),
            techniqueFocus: L('Aerated 72 °C pâte à bombe + whipped cream for spoonable frozen melt', 'موس شوكولاتة مهوّى لا يحتاج آلة تجميد ويبقى كريمياً عند التقطيع', 'አየር የተሞላ ፓት አ ቦምብ ከተመታ ክሬም ጋር', 'Pâte à bombe fi kireemii rukutameen qorrisame'),
          },
          {
            id: 'cmpc-bombe',
            recipeId: 'bombe-glacee',
            label: L('Bombe (Bombe Glacée)', 'بومب غلاسيه (قالب الآيس كريم)', 'ቦምቤ (Bombe Glacée)', 'Boombee Qorraa (Bombe Glacée)'),
            techniqueFocus: L('2 cm outer sorbet/ice-cream shell enclosing pâte à bombe parfait core', 'قشرة خارجية مقولبة محشوة بموس بارفيه وطبقة إسفنج', 'ባለ ሁለት ንብርብር የተቀረጸ የአይስ ክሬም ዶም', 'Qola aayis kireemii baqqaana lama qabu'),
          },
        ],
      },
      {
        id: 'plated-warm',
        title: L('Plated — Warm Components', 'أطباق التقديم — المكونات الدافئة', 'በሳህን — ሙቅ ጣፋጮች (Warm Plated)', 'Dhiyeessii Ho’aa'),
        items: [
          {
            id: 'cmpc-souffle',
            recipeId: 'chocolate-souffle',
            label: L('Soufflé', 'سوفليه الشوكولاتة الساخن', 'ሱፍሌ (Soufflé)', 'Suuflee Chokoleetii (Soufflé)'),
            techniqueFocus: L('Straight-upward collar rise, buttered/sugared ramekin & warm sauce tableside', 'ارتفاع عمودي متساوٍ داخل قالب مدهون ومغطى بالسكر', 'በተቀባ ኩባያ ውስጥ ቀጥ ያለ ከፍታና ለስላሳ ውስጣዊ ክፍል', 'Olka’iinsa sirrii fi keessa lallaafaa'),
          },
          {
            id: 'cmpc-cobbler',
            recipeId: 'peach-cobbler',
            label: L('Cobbler', 'كوبلر الفواكه الدافئ', 'ኮብለር (Cobbler)', 'Koobilerii (Cobbler)'),
            techniqueFocus: L('Bubble-set fruit compote topped with crisp buttermilk drop biscuits', 'فاكهة دافئة متماسكة مغطاة ببسكويت اللبن الرائب المقرمش', 'ሞቃት ፍራፍሬ በስኩዊት ሽፋን የተጋገረ', 'Muduraa ho’aa fi biskuutii gubbaa'),
          },
          {
            id: 'cmpc-molten',
            recipeId: 'chocolate-fondant',
            label: L('Molten Cake (Chocolate Fondant)', 'كيك الشوكولاتة البركاني السائل', 'ሞልተን ኬክ (Molten Cake)', 'Keekii Baqaa (Molten Cake)'),
            techniqueFocus: L('9–10 min precision bake yielding set sponge walls & flowing 60 °C lava core', 'خَبز دقيق لـ 9–10 دقائق لقلب شوكولاتة منصهر وجدار متماسك', 'የውጭ ግድግዳው የበሰለና መሃሉ ፈሳሽ የሆነ ኬክ', 'Alla jabaatee keessi isaa dhangala’u'),
          },
          {
            id: 'cmpc-alaska',
            recipeId: 'baked-alaska',
            label: L('Baked Alaska', 'ألاسكا المخبوزة بالميرانغ المحمّر', 'ቤክድ አላስካ (Baked Alaska)', 'Beekid Alaaskaa (Baked Alaska)'),
            techniqueFocus: L('Hermetic Swiss meringue insulation keeping ice-cream dome frozen under flame', 'عزل كامل بالميرانغ يحافظ على الآيس كريم صلباً تحت الشعلة', 'በሜሬንግ የተሸፈነና የተጠበሰ የአይስ ክሬም ዶም', 'Meereengii gubaan isaa waxaamee keessi qorru'),
          },
        ],
      },
      {
        id: 'plated-cold-frozen',
        title: L('Plated — Cold & Frozen', 'أطباق التقديم — الباردة والمجمدة', 'በሳህን — ቀዝቃዛና የቀዘቀዙ (Cold & Frozen)', 'Dhiyeessii Qabbanaa’aa fi Qorraa'),
        items: [
          {
            id: 'cmpc-mousse',
            recipeId: 'chocolate-mousse',
            label: L('Mousse (Cold)', 'موس الشوكولاتة', 'ሙስ (Mousse)', 'Muusii (Mousse)'),
            techniqueFocus: L('Glossy ganache emulsion folded into meringue & softly whipped cream', 'طيّ غناش دافئ مع الميرانغ والكريمة لبنية هوائية خفيفة', 'አየር የተሞላ ለስላሳ የቸኮሌት ሙስ', 'Muusii lallaafaa qilleensa qabu'),
          },
          {
            id: 'cmpc-panna-cotta',
            recipeId: 'panna-cotta',
            label: L('Panna Cotta (Cold)', 'بانا كوتا الفانيليا', 'ፓና ኮታ (Panna Cotta)', 'Paanaa Kootaa (Panna Cotta)'),
            techniqueFocus: L('Delicate gelatine-to-cream ratio achieving clean unmoulded wobble', 'نسبة جيلاتين دقيقة لقوام حريري يرتجف بلطف دون مطاطية', 'ለስላሳና የሚንቀጠቀጥ የክሬም ቅርጽ', 'Jeelaatiinii madaalawaa hollata lallaafaa'),
          },
          {
            id: 'cmpc-tiramisu',
            recipeId: 'tiramisu',
            label: L('Tiramisu (Cold)', 'تيراميسو إيطالي', 'ቲራሚሱ (Tiramisu)', 'Tiraamisuu (Tiramisu)'),
            techniqueFocus: L('Cooked sabayon mascarpone cream & espresso-soaked Savoiardi contrast', 'كريمة الماسكاربوني بالسّابايون مع بسكويت مشرّب بالإسبريسو', 'ማስካርፖኔ ሳባዮን እና በኤስፕሬሶ የረጠበ ብስኩት', 'Maaskaarpoonee fi savoiardi bunaa'),
          },
          {
            id: 'cmpc-trifle',
            recipeId: 'classic-trifle',
            label: L('Trifle (Cold)', 'ترايفل إنجليزي طبقات', 'ትራይፍል (Trifle)', 'Tiraayifilii (Trifle)'),
            techniqueFocus: L('Crisp layered sponge, sherry berry gelée, crème anglaise & Chantilly', 'طبقات واضحة من الإسفنج وجيلي التوت والكاسترد والكريمة', 'የተደራረበ ስፖንጅ፣ የፍራፍሬ ጄሊ፣ ካስታርድና ክሬም', 'Baqqaana isponjii, jeelii, kaastaardii fi Chantilly'),
          },
          {
            id: 'cmpc-cassata',
            recipeId: 'cassata-siciliana',
            label: L('Cassata (Frozen)', 'كاساتا صقلية مجمدة', 'ካሳታ (Cassata)', 'Kaasaataa (Cassata)'),
            techniqueFocus: L('Ricotta mousse studded with candied citrus & pistachio marzipan collar', 'موس ريكوتا بالفواكه المسكرة والشوكولاتة وإطار مارزيبان', 'በሪኮታ አይብ፣ ደረቅ ፍሬና ማርዚፓን የተሰራ', 'Rikkootaa, muduraa sukkaaraa fi maarziipaanii'),
          },
        ],
      },
      {
        id: 'plated-yeast-pastry',
        title: L('Plated — Yeast & Pastry Bases', 'أطباق التقديم — الخميرة والمعجنات', 'በሳህን — የእርሾና የፓስትሪ መሰረቶች (Yeast & Pastry)', 'Dhiyeessii Raacitii fi Paastirii'),
        items: [
          {
            id: 'cmpc-plated-savarin',
            recipeId: 'savarin',
            label: L('Savarin / Baba / Kugelhopf (Yeast-Based)', 'سافاران / بابا / كوغلهوبف', 'ሳቫሪን / ባባ / ኩገልሆፍ (Yeast-Based)', 'Saavaariin / Baabaa / Kuugelhoofii'),
            techniqueFocus: L('Warm syrup-drenched yeasted sponge plated with quenelled cream & fruit', 'معجنات خميرة مشرّبة بالقطر الدافئ تقدم مع كينيل الكريمة', 'በሙቅ ሽሮፕ የረጠበ የእርሾ ጣፋጭ ከክሬም ጋር', 'Raacitii shirooppii ho’aan jiidhe kireemii waliin'),
          },
          {
            id: 'cmpc-mille-feuille',
            recipeId: 'mille-feuille',
            label: L('Mille-Feuille (Pastry-Based)', 'ميل فوي (نابليون)', 'ሚል-ፉይ (Mille-Feuille)', 'Miil-Fuuy (Mille-Feuille)'),
            techniqueFocus: L('Caramelized weighted puff pastry sheets, crème diplomat & feathered fondant', 'طبقات باف باستري مكرملة ومضغوطة مع كريم ديبلومات ومزخرفة', 'በስኳር የተጠበሰ ፓፍ ፓስትሪና ክሬም ዲፕሎማት', 'Paaf paastirii kaaraameelaayee fi kireem diplomat'),
          },
          {
            id: 'cmpc-strudel',
            recipeId: 'apple-strudel',
            label: L('Strudel (Pastry-Based)', 'شترودل التفاح الممدود', 'ሽትሩደል (Strudel)', 'Istiruudelii (Strudel)'),
            techniqueFocus: L('Hand-stretched translucent strudel dough rolled with toasted crumbs & apples', 'عجينة ممدودة باليد حتى الشفافية محشوة بالتفاح والبقسماط المحمّص', 'በእጅ ተዘርግቶ በቀጭኑ የተጠቀለለ የአፕል ሽትሩደል', 'Liixoo harkaan haphifamee poomiin marame'),
          },
          {
            id: 'cmpc-plated-tart-dacquoise',
            recipeId: 'classic-fruit-tart',
            label: L('Fruit Tart & Dacquoise (Pastry-Based)', 'تارت الفواكه وداكواز المكسرات', 'ፍሩት ታርት እና ዳክዋዝ (Tart & Dacquoise)', 'Taartii Muduraa fi Daakwaazii'),
            techniqueFocus: L('Crisp blind-baked pâte sucrée, geometric fruit glazing & crisp nut meringue', 'تارت مقرمش مزجج بالفواكه وطبقات داكواز مقرمشة', 'የፍራፍሬ ታርት እና የለውዝ ዳክዋዝ', 'Taartii qorqorsaa fi meereengii almeendii'),
          },
        ],
      },
    ],
  },
  {
    id: 'international-pastries',
    code: '06',
    title: L(
      'International Pastries',
      'الحلويات العالمية التخصصية',
      'ዓለም አቀፍ ፓስትሪዎች (International Pastries)',
      'Paastiriiwwan Addunyaa (International Pastries)'
    ),
    examStandard: L(
      'Tests global versatility — produce 4 distinct specialties demonstrating marzipan draping, spit-roasting, lattice dough, and regional pastes.',
      'يختبر التنوع العالمي — إنتاج 4 حلويات مختلفة تُظهر تلبيس المارزيبان، خَبز الطبقات المشوي، الشبكة المتبلة، والعجائن التقليدية.',
      'ዓለም አቀፍ ብቃትን ይፈትሻል — የተለያዩ ቴክኒኮችን የሚያሳዩ 4 ዓይነት ፓስትሪዎችን ማዘጋጀት።',
      'Dandeettii addunyaa qora — paastirii gosa 4 tooftaa adda addaa agarsiisan qopheessuu.'
    ),
    subgroups: [
      {
        id: 'intl-repertoire',
        title: L('Global Exam Selection (Select 4+ Techniques)', 'قائمة الامتحان العالمية (اختر 4 تقنيات)', 'የዓለም አቀፍ ፈተና ዝርዝር (4+ ይምረጡ)', 'Filannoo Qormaata Addunyaa (Tooftaa 4+)'),
        items: [
          {
            id: 'cmpc-battenburg',
            recipeId: 'battenberg-cake',
            label: L('Battenburg (Battenberg Cake)', 'كيك باتنبرغ بالمارزيبان', 'ባተንበርግ ኬክ (Battenburg)', 'Keekii Baatanbarg (Battenburg)'),
            techniqueFocus: L('Precision two-tone sponge chequerboard joined with apricot jam & marzipan sleeve', 'رقعة شطرنج متماثلة من الإسفنج مغلفة بالمارزيبان', 'በሁለት ቀለም የተገጣጠመ ኬክ በማርዚፓን የተጠቀለለ', 'Isponjii bifa lamaa maarziipaaniin marame'),
          },
          {
            id: 'cmpc-baumkuchen',
            recipeId: 'baumkuchen',
            label: L('Baumkuchen (German Spit Cake)', 'باومكوخن الألماني (كيك الشجرة)', 'ባውምኩኸን (Baumkuchen)', 'Baawumkuuken (Baumkuchen)'),
            techniqueFocus: L('10–12 thin broiled rings revealing tree-ring cross section under chocolate coat', 'خبز 10–12 طبقة رقيقة متتالية تحت الشواية لإظهار حلقات الشجرة', 'በግሪል የሚጋገሩ 10–12 ስስ የዛፍ ቀለበት ንብርብሮች', 'Baqqaana haphii 10–12 wal-duraa duubaan waadame'),
          },
          {
            id: 'cmpc-linzer',
            recipeId: 'linzer-torte',
            label: L('Linzer Torte', 'تورتة لينزر النمساوية', 'ሊንዘር ቶርት (Linzer Torte)', 'Liinzer Toortii (Linzer Torte)'),
            techniqueFocus: L('Spiced hazelnut-cinnamon tender shortcrust & woven lattice redcurrant jam', 'عجينة البندق والقرفة مع شبكة معجنات ومربى التوت الأحمر', 'በቅመማ ቅመምና ሃዝልነት የተሰራ ሊጥና የጃም ሰንሰለት', 'Bukoo mi’eessituu fi jaamii wal-keessa xaxame'),
          },
          {
            id: 'cmpc-rehrucken',
            recipeId: 'rehrucken',
            label: L('Rehrücken (German Saddle of Venison Cake)', 'كيك ريهرروكن الألماني باللوز والشوكولاتة', 'ሬህሩከን (Rehrücken)', 'Rehruuken (Rehrücken)'),
            techniqueFocus: L('Ribbed arched mould almond-chocolate sponge studded neatly with almond slivers', 'قالب مضلع بشوكولاتة اللوز مرصع بشرائح اللوز بشكل متناسق', 'በተሰነጠቀ ቅርጽ የተጋገረ የአልመንድና ቸኮሌት ኬክ', 'Keekii almeendii-chokoleetii sarara qabu'),
          },
          {
            id: 'cmpc-sanani',
            recipeId: 'sanani-pastry',
            label: L('Sanani Pastry', 'حلوى السنعاني بالعسل والسمسم', 'ሳናኒ ፓስትሪ (Sanani)', 'Paastirii Saanaanii (Sanani)'),
            techniqueFocus: L('Spiced clarified-butter layered sheets with toasted sesame & fragrant honey syrup', 'رقائق السمن المتبل بالسمسم المحمّص والقطر العطري بالعسل', 'በቅመምና የተጠበሰ ሰሊጥ የተሰራ የማር ሽሮፕ ፓስትሪ', 'Baqqaana dhadhaa mi’eessituu, saliixaa fi dammaa'),
          },
          {
            id: 'cmpc-sweet-butter-pastes',
            recipeId: 'sweet-butter-pastes',
            label: L('Sweet Butter Pastes (Pâte Sucrée / Sablée)', 'عجائن الزبدة الحلوة (سوكريه وسابليه)', 'ስዊት በተር ፓስትሪዎች (Sweet Butter Pastes)', 'Bukoo Dhadhaa Mi’aa (Sweet Butter Pastes)'),
            techniqueFocus: L('Creamed & sanded pastry mechanics, fraisage & zero-shrink blind-baked shells', 'توازن السكر والزبدة ومنع الانكماش أثناء الخَبز الأعمى', 'ለታርት ቅርፊት ፍጹም የሆነ ያለ መጨማደድ የሚጋገር ፓስትሪ', 'Pâte sucrée/sablée osoo hin xinnattin bilchaatu'),
          },
          {
            id: 'cmpc-macaroon-pastes',
            recipeId: 'macaroon-pastes',
            label: L('Macaroon Pastes', 'عجائن الماكارون باللوز وجوز الهند', 'ማካሩን ፔስትስ (Macaroon Pastes)', 'Bukoo Maakaaroonii (Macaroon Pastes)'),
            techniqueFocus: L('62 °C warm-whipped sugar-dissolved piping pastes holding crisp star ridges', 'تحضير عجينة الماكارون الدافئة للحفاظ على بروز النجمة عند الخَبز', 'በ62 °C የተሰራ ቅርጹን የሚይዝ የማካሩን ሊጥ', 'Bukoo 62 °C ho’atti rukutamee qooqa qabatu'),
          },
          {
            id: 'cmpc-fruit-tart',
            recipeId: 'classic-fruit-tart',
            label: L('Fruit Tart', 'تارت الفواكه الطازجة', 'ፍሩት ታርት (Fruit Tart)', 'Taartii Muduraa (Fruit Tart)'),
            techniqueFocus: L('Chocolate moisture-barrier tart shell, vanilla pastry cream & symmetrical glaze', 'عزل القاعدة بالشوكولاتة وترتيب الفواكه الهندسي مع الملمع الشفاف', 'በቸኮሌት የተሸፈነ ቅርፊት፣ ፓስትሪ ክሬምና የፍራፍሬ ግሌዝ', 'Qola chokoleetiin uwwisame, kireemii fi nappage muduraa'),
          },
        ],
      },
    ],
  },
];
