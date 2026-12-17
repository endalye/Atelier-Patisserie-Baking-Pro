export { INGREDIENTS_AM, localizeIngredientNameAm } from './ingredientsAm';
import { TEMP_AM, TIME_AM, YIELD_AM } from './recipesMetaAm';
import { CLASSIFICATION_AM, STORAGE_AM } from './recipesClassStorageAm';
import { CMPC_TITLES_AM } from './cmpcRecipesI18n';

export const RECIPE_TITLES_AM: Record<string, string> = {
  // Core Recipes & Chapter 15 & Featured (1-87)
  'victoria-sponge': 'ክላሲክ የቪክቶሪያ ስፖንጅ ኬክ (Classic Victoria Sponge)',
  'angel-food-cake': 'የእንቁላል ነጭ ቀላል ስፖንጅ ኬክ (Angel Food Cake)',
  'pineapple-upside-down-cake': 'የተገለበጠ የአናናስ ኬክ (Pineapple Upside-Down Cake)',
  'classic-pound-cake': 'ክላሲክ የቅቤ ፓውንድ ኬክ (Classic Pound Cake)',
  'coffee-cake-streusel': 'የቀረፋ ስትሪውሰል የቡና ኬክ (Coffee Cake with Cinnamon Streusel)',
  'wacky-cake': 'ያለ እንቁላል እና ወተት የቸኮሌት ኬክ (Wacky Cake)',
  'tres-leches-cake': 'ባለ ሦስት ወተት ስፖንጅ ኬክ (Tres Leches Cake)',
  'chocolate-chip-cookies': 'የአሜሪካ ስታይል የቸኮሌት ቺፕ ኩኪዎች (Chocolate Chip Cookies)',
  'shortbread-fingers': 'የቅቤ ሾርትብሬድ ጣቶች (Shortbread Fingers)',
  'oatmeal-raisin-cookies': 'የአጃ እና ዘቢብ ኩኪዎች (Oatmeal Raisin Cookies)',
  'fudgy-brownies': 'ለስላሳ የቸኮሌት ብራውኒስ (Fudgy Brownies)',
  'lemon-bars': 'የሎሚ ካሬዎች (Lemon Bars)',
  'white-sandwich-bread': 'ክላሲክ ነጭ የሳንድዊች ዳቦ (Classic White Sandwich Bread)',
  'baguette-direct': 'ፈረንሳይኛ ባጌት — ቀጥታ ዘዴ (Baguette, Direct Method)',
  'wholemeal-bread': 'ክላሲክ ሙሉ-ስንዴ የሳንድዊች ዳቦ (Whole-Wheat Sandwich Bread)',
  'soft-bread-rolls': 'ለስላሳ የዳቦ ጥቅሎች (Soft Bread Rolls)',
  'cinnamon-rolls': 'የቀረፋ ጥቅሎች (Cinnamon Rolls)',
  focaccia: 'የወይራ ዘይት እና ሮዝሜሪ ፎካቻ (Focaccia)',
  brioche: 'የበለጸገ የፈረንሳይ ብሪዮሽ ዳቦ (Brioche)',
  'sourdough-boule': 'አርቲዛን የሳወርዶ ዳቦ (Artisan Sourdough Bread)',
  'neapolitan-pizza-dough': 'ክላሲክ የኒያፖሊታን ፒዛ ሊጥ (Neapolitan Pizza Dough)',
  'new-york-pizza-dough': 'የኒውዮርክ ስታይል ፒዛ ሊጥ (New York Pizza Dough)',
  'sicilian-focaccia-pizza': 'የሲሲሊ ወፍራም ፎካቻ ፒዛ (Sicilian Focaccia Pizza)',
  'rough-puff-pastry': 'ፈጣን የተነባበረ ፓፍ ፓስትሪ (Rough Puff Pastry)',
  croissants: 'የቅቤ ክሮሳኖች (Croissants)',
  'danish-pastry-dough': 'የተነባበረ የዳኒሽ ፓስትሪ ሊጥ (Danish Pastry Dough)',
  'choux-pastry': 'ሹ ፓስትሪ (Choux Pastry / Pâte à Choux)',
  'sweet-shortcrust-pastry': 'ጣፋጭ ሾርትክራስት ፓስትሪ (Sweet Shortcrust Pastry / Pâte Sucrée)',
  'creme-patissiere': 'ክሬም ፓቲሲየር — የፓስትሪ ክሬም (Crème Pâtissière)',
  'creme-anglaise': 'ክሬም አንግሌዝ — የቫኒላ ካስታርድ ሶስ (Crème Anglaise)',
  'lemon-curd': 'ክላሲክ የሎሚ ከርድ (Lemon Curd)',
  'chocolate-ganache': 'ጥቁር ቸኮሌት ጋናሽ (Dark Chocolate Ganache)',
  'italian-meringue': 'ጣሊያናዊ ሜሪንግ (Italian Meringue)',
  'swiss-meringue': 'ስዊስ ሜሪንግ (Swiss Meringue)',
  'chocolate-mousse': 'ክላሲክ የቸኮሌት ሙስ (Chocolate Mousse)',
  'panna-cotta': 'የቫኒላ ፓና ኮታ (Vanilla Bean Panna Cotta)',
  'creme-brulee': 'ክላሲክ ክሬም ብሩሌ (Classic Crème Brûlée)',
  'apple-pie': 'ክላሲክ የፖም ፓይ (Classic Apple Pie)',
  'lemon-meringue-pie': 'የሎሚ ሜሪንግ ፓይ (Lemon Meringue Pie)',
  'baked-cheesecake': 'የተጋገረ የቫኒላ ቺዝ ኬክ (Baked Cheesecake)',
  'caramel-sauce': 'ክላሲክ ወይም ጨዋማ የካራሜል ሶስ (Caramel Sauce)',
  'salted-caramels': 'ለስላሳ ጨዋማ ካራሜሎች (Salted Caramels)',
  'peanut-brittle': 'ጥርት ያለ የኦቾሎኒ ብሪትል (Peanut Brittle)',
  'chocolate-truffles': 'ጥቁር ቸኮሌት ትራፍሎች (Chocolate Truffles)',
  'vanilla-fudge': 'ክላሲክ የቫኒላ ፋጅ (Vanilla Fudge)',
  marshmallows: 'በቤት የተሰራ የቫኒላ ማርሽማሎው (Marshmallows)',
  'chocolate-bark': 'የለውዝ እና የደረቀ ፍራፍሬ ቸኮሌት ባርክ (Chocolate Bark)',
  tiramisu: 'ክላሲክ ጣሊያናዊ ቲራሚሱ (Tiramisu)',
  baklava: 'ጥርት ያለ የለውዝ እና ማር ባክላቫ (Baklava)',
  churros: 'ስፔናዊ ቹሮስ ከቀረፋ ስኳር ጋር (Churros)',
  madeleines: 'የፈረንሳይ ቅቤ እና ሎሚ ማደሌንስ (Madeleines)',
  'macarons-french': 'ፈረንሳይኛ የአልመንድ ማካሮን (French Macarons)',
  cannoli: 'የሲሲሊ ሪኮታ ካኖሊ (Cannoli)',
  'vanilla-buttercream': 'ክላሲክ የቫኒላ ቅቤ ክሬም (Classic Vanilla Buttercream)',
  'blueberry-muffins': 'ክላሲክ የብሉቤሪ ማፊኖች (Classic Blueberry Muffins)',
  'classic-pizza-sauce': 'ክላሲክ ጣሊያናዊ የፒዛ ሶስ (Classic Pizza Sauce)',
  'classic-quiche-lorraine': 'ክላሲክ ኪሽ ሎሬን (Classic Quiche Lorraine)',
  'flaky-shortcrust-pastry': 'ክላሲክ ሾርትክራስት ፓስትሪ (Flaky Shortcrust Pastry)',
  'rich-chocolate-fudge-cake': 'የበለጸገ የቸኮሌት ፋጅ ኬክ (Rich Chocolate Fudge Cake)',
  'creme-chantilly': 'ክሬም ሻንቲይ — የተመታ ክሬም (Crème Chantilly)',
  'creme-legere': 'ክሬም ሌዤር — ቀላል የፓስትሪ ክሬም (Crème Légère)',
  'creme-diplomate': 'ክሬም ዲፕሎማት (Crème Diplomate)',
  'creme-mousseline': 'ክሬም ሙስሊን — የቅቤ ፓስትሪ ክሬም (Crème Mousseline)',
  'creme-chiboust': 'ክሬም ሺቡስት ከጣሊያናዊ ሜሪንግ ጋር (Crème Chiboust)',
  'creme-bavaroise': 'ክሬም ባቫሩዋዝ (Crème Bavaroise / Bavarian Cream)',
  'creme-damande': 'የአልመንድ ክሬም (Crème d’Amande / Almond Cream)',
  frangipane: 'የአልመንድ ፍራንጂፓን (Frangipane)',
  'ganache-montee': 'ጋናሽ ሞንቴ — የተመታ ጋናሽ (Ganache Montée)',
  'creme-namelaka': 'ክሬም ናሜላካ — ሐር መሰል የቸኮሌት ክሬም (Crème Namelaka)',
  'creme-cremeux': 'ክሬም ክሬምዩ — የቸኮሌት ክሬም (Crème Crémeux)',
  'creme-fraiche': 'ክሬም ፍሬሽ — የቦካ ክሬም (Crème Fraîche)',
  'mascarpone-cream': 'ማስካርፖኔ ክሬም — የቲራሚሱ ክሬም (Mascarpone Cream)',
  'lemon-drizzle-cake': 'የሎሚ ሽሮፕ ኬክ (Lemon Drizzle Cake)',
  'red-velvet-cake': 'ሬድ ቬልቬት ኬክ (Red Velvet Cake)',
  'gingerbread-biscuits': 'የዝንጅብል ቅመም ብስኩት (Gingerbread Biscuits)',
  ambasha: 'የኢትዮጵያ የበዓል አምባሻ (Ambasha)',
  himbasha: 'የኢትዮጵያ ጣፋጭ ህምባሻ (Himbasha)',
  'gluten-free-white-sandwich-bread': 'ከግሉተን ነጻ ነጭ የሳንድዊች ዳቦ (Gluten-Free White Sandwich Bread)',
  'gluten-free-chocolate-cake': 'ከግሉተን ነጻ የቸኮሌት ኬክ (Gluten-Free Chocolate Cake)',
  'vegan-chocolate-cake': 'ቪጋን የቸኮሌት ኬክ (Vegan Chocolate Cake)',
  'pita-bread': 'የተነፋ የፒታ ዳቦ (Pita Bread)',
  'naan-bread': 'የህንድ ናን ዳቦ በእርጎ (Naan Bread)',
  'full-puff-pastry': 'ክላሲክ ሙሉ ፓፍ ፓስትሪ (Full Puff Pastry)',

  // Expanded Breads & Pizza
  'baguette-de-tradition': 'ፈረንሳይኛ ባህላዊ ባጌት (Baguette de Tradition)',
  batard: 'ባታርድ — የፈረንሳይ ሞላላ ዳቦ (Bâtard)',
  ciabatta: 'ቻባታ — የጣሊያን ዳቦ (Ciabatta)',
  'focaccia-barese': 'ፎካቻ ባሬዜ በድንች እና ቲማቲም (Focaccia Barese)',
  'brioche-nanterre': 'ብሪዮሽ ናንቴር — በቆርቆሮ የተጋገረ (Brioche Nanterre)',
  'japanese-milk-bread': 'የጃፓን የወተት ዳቦ (Japanese Milk Bread / Shokupan)',
  'pain-de-mie': 'ፓን ደ ሚ — ለስላሳ የሳንድዊች ዳቦ (Pain de Mie)',
  'pain-viennois': 'ፓን ቪየኑዋ — ለስላሳ የወተት ዳቦ (Pain Viennois)',
  bagels: 'ቤግልስ — ተቀቅሎ የተጋገረ ዳቦ (Bagels)',
  'burger-buns': 'ለስላሳ የበርገር ዳቦ (Burger Buns)',
  'soft-dinner-rolls': 'ለስላሳ የምግብ ጥቅሎች (Soft Dinner Rolls)',
  'milk-bread-rolls': 'የወተት ዳቦ ጥቅሎች (Milk Bread Rolls)',
  pandesal: 'ፓንደሳል — የፊሊፒንስ ለስላሳ ዳቦ (Pandesal)',
  challah: 'የተጎነጎነ ቻላ ዳቦ (Challah)',
  zopf: 'ዞፕፍ — የስዊስ የተጎነጎነ ቅቤ ዳቦ (Zopf)',
  pulla: 'ፑላ — የፊንላንድ የኮረሪማ ዳቦ (Pulla)',
  cozonac: 'ኮዞናክ በዋልነት እና ኮኮዋ (Cozonac)',
  'scali-bread': 'ስካሊ — በሰሊጥ የተጎነጎነ ዳቦ (Scali Bread)',
  'cottage-loaf': 'የእንግሊዝ ኮቴጅ ዳቦ (Cottage Loaf)',
  'bloomer-loaf': 'ብሉመር ዳቦ (Bloomer Loaf)',
  barmbrack: 'ባርምብራክ — የአየርላንድ የደረቀ ፍራፍሬ ዳቦ (Barmbrack)',
  'oatmeal-bread': 'የአጃ እና ማር ዳቦ (Oatmeal Bread)',
  'semolina-bread': 'የሰሞሊና ዳቦ ከሰሊጥ ጋር (Semolina Bread)',
  'potato-bread': 'ለስላሳ የድንች ዳቦ (Potato Bread)',
  'anadama-bread': 'አናዳማ ዳቦ በበቆሎ ዱቄት እና ሞላሰስ (Anadama Bread)',
  'multigrain-bread': 'ባለ ብዙ እህል እና ዘር ዳቦ (Multigrain Bread)',
  'dark-rye-bread': 'ጥቁር የራይ ዳቦ (Dark Rye Bread)',
  pumpernickel: 'የጀርመን ፓምፐርኒከል ዳቦ (Pumpernickel)',
  vollkornbrot: 'ቮልኮርንብሮት — ሙሉ-እህል የራይ ዳቦ (Vollkornbrot)',
  'whole-wheat-baguette': 'ሙሉ-ስንዴ ባጌት (Whole Wheat Baguette)',
  'sourdough-baguette': 'ሳወርዶ ባጌት (Sourdough Baguette)',
  'sourdough-rye-bread': 'ሳወርዶ የራይ ዳቦ (Sourdough Rye Bread / Mischbrot)',
  'pane-toscano': 'ፓኔ ቶስካኖ — ጨው የሌለበት የቱስካን ዳቦ (Pane Toscano)',
  'pane-pugliese': 'ፓኔ ፑግሊዬዜ — ከፍተኛ ውሃ ያለው የጣሊያን ዳቦ (Pane Pugliese)',
  'pan-de-cristal': 'ፓን ደ ክሪስታል — ስስ ጥርት ያለ የስፔን ዳቦ (Pan de Cristal)',
  hallulla: 'ሃሉላ — የቺሊ ጠፍጣፋ ዳቦ (Hallulla)',
  kubaneh: 'ኩባኔህ — የተነባበረ ዳቦ (Kubaneh)',
  'bao-buns': 'ባኦ ባንስ — በእንፋሎት የበሰለ ለስላሳ ዳቦ (Bao Buns)',
  'soft-pretzels': 'ለስላሳ ፕሬትዘል (Soft Pretzels)',
  anpan: 'አንፓን — በቀይ ባቄላ ፓስታ የተሞላ የጃፓን ዳቦ (Anpan)',
  'melon-pan': 'ሜሎን ፓን — ጥርት ያለ የኩኪ ሽፋን ያለው ዳቦ (Melon Pan)',
  'pineapple-buns': 'የአናናስ ቅርጽ ጣፋጭ ዳቦ (Pineapple Buns / Bo Lo Bao)',
  'garlic-bread-knots': 'የነጭ ሽንኩርት እና ቅጠላ ቅጠል የዳቦ ቋጠሮዎች (Garlic Bread Knots)',
  'ethiopian-honey-bread': 'የኢትዮጵያ የማር እና የወተት ዳቦ (Ethiopian Honey Bread)',
  'difo-dabo': 'ድፎ ዳቦ — በእንሰት/ሙዝ ቅጠል የተጋገረ (Difo Dabo)',
  khachapuri: 'አጃሩሊ ካቻፑሪ — በአይብ እና እንቁላል (Khachapuri)',
  'khachapuri-imeruli': 'ኢሜሩሊ ካቻፑሪ — በአይብ የተሞላ (Khachapuri Imeruli)',
  'turkish-pide': 'የቱርክ ፒዴ — በአይብ እና ሥጋ (Turkish Pide)',
  lahmacun: 'ላህማጁን — ስስ የቱርክ ሥጋ ጠፍጣፋ ዳቦ (Lahmacun)',
  manakish: 'ማናቂሽ — በዛዓታር እና የወይራ ዘይት (Manakish)',
  'taboon-bread': 'የታቡን ዳቦ (Taboon Bread)',
  'soft-flour-tortillas': 'ለስላሳ የስንዴ ቶርቲላ (Soft Flour Tortillas)',
  injera: 'እንጀራ — በተፈጥሮ የቦካ የጤፍ ሊጥ (Injera)',
  'pan-pizza-dough': 'ወፍራም የመጥበሻ ፒዛ ሊጥ (Pan Pizza Dough)',
  'thin-crust-pizza-dough': 'ስስ ቅርፊት የፒዛ ሊጥ (Thin-Crust Pizza Dough)',
  calzone: 'ካልዞኔ — የታጠፈ እና የተሞላ ፒዛ (Calzone)',
  'pizza-bianca': 'ፒዛ ቢያንካ — ነጭ የሮም ፒዛ (Pizza Bianca)',
  'detroit-style-pizza': 'የዲትሮይት ስታይል ፒዛ (Detroit-Style Pizza)',
  'grandma-pie': 'ግራንድማ ፓይ — ስስ ካሬ ፒዛ (Grandma Pie)',
  'pizza-fritta': 'ፒዛ ፍሪታ — የተጠበሰ የኒያፖሊታን ፒዛ (Pizza Fritta)',
  'pizza-margherita': 'ክላሲክ ፒዛ ማርጌሪታ (Pizza Margherita)',
  'pizza-marinara': 'ፒዛ ማሪናራ በነጭ ሽንኩርት እና ኦሬጋኖ (Pizza Marinara)',
  stromboli: 'ስትሮምቦሊ — የተጠቀለለ የፒዛ ዳቦ (Stromboli)',
  'pizza-capricciosa': 'ፒዛ ካፕሪቾዛ በአርቲቾክ እና እንጉዳይ (Pizza Capricciosa)',
  'pizza-diavola': 'ፒዛ ዲያቮላ በቅመም ሳላሚ (Pizza Diavola)',
  'pizza-puttanesca': 'ፒዛ ፑታኔስካ በወይራ እና ኬፐር (Pizza Puttanesca)',
  'pizza-quattro-formaggi': 'ፒዛ ኳትሮ ፎርማጂ — ባለ አራት አይብ (Pizza Quattro Formaggi)',
  'pizza-boscaiola': 'ፒዛ ቦስካዮላ በእንጉዳይ እና ሶሴጅ (Pizza Boscaiola)',
  'sausage-and-kale-pizza': 'የሶሴጅ እና ጎመን ፒዛ (Sausage and Kale Pizza)',
  'pizza-al-taglio': 'ፒዛ አል ታሊዮ — ካሬ የሮም ፒዛ (Pizza al Taglio)',
  'pizza-funghi': 'ፒዛ ፉንጊ — የዱር እንጉዳይ ፒዛ (Pizza Funghi)',
  'pizza-prosciutto-e-rucola': 'ፒዛ ፕሮሹቶ እና ሩኮላ (Pizza Prosciutto e Rucola)',
  'focaccia-sandwich': 'ፎካቻ ሳንድዊች (Focaccia Sandwich / Schiacciata)',
  pizzette: 'ፒዜቴ — ትንንሽ የድግስ ፒዛዎች (Pizzette)',
  'mushroom-truffle-pizza': 'የእንጉዳይ እና ትራፍል ዘይት ፒዛ (Mushroom Truffle Pizza)',
  'pizza-salsiccia-e-friarielli': 'ፒዛ ሳልሲቻ እና ፍሪያሪዬሊ (Pizza Salsiccia e Friarielli)',
  pissaladiere: 'ፒሳላዲየር በተጠበሰ ሽንኩርት እና ወይራ (Pissaladière)',

  // Expanded Cakes & Dietary
  'almond-flour-cookies': 'ከግሉተን ነጻ የአልመንድ ዱቄት ኩኪዎች (Almond Flour Cookies)',
  'vegan-banana-bread': 'ቪጋን የሙዝ ዳቦ/ኬክ (Vegan Banana Bread)',
  'dairy-free-scones': 'ከወተት ተዋጽኦ ነጻ ስኮኖች (Dairy-Free Scones)',
  'pao-de-queijo': 'ፓዎ ደ ኬዦ — የብራዚል የአይብ ዳቦ (Pão de Queijo)',
  'orange-polenta-cake': 'የብርቱካን እና ፖሌንታ ኬክ (Orange Polenta Cake)',
  'lemon-polenta-cake': 'የሎሚ እና ፖሌንታ ኬክ (Lemon Polenta Cake)',
  'torta-caprese': 'ቶርታ ካፕሬዜ — የቸኮሌት እና አልመንድ ኬክ (Torta Caprese)',
  'flourless-chocolate-cake': 'ያለ ዱቄት የተዘጋጀ የቸኮሌት ኬክ (Flourless Chocolate Cake)',
  'almond-and-orange-cake': 'ሙሉ ብርቱካን እና አልመንድ ኬክ (Almond and Orange Cake)',
  'carrot-cake': 'የካሮት ኬክ በክሬም ቺዝ ፍሮስቲንግ (Carrot Cake)',
  'coffee-walnut-cake': 'የቡና እና ዋልነት ኬክ (Coffee Walnut Cake)',
  'banana-cake': 'ለስላሳ የሙዝ ኬክ (Banana Cake)',
  'swiss-roll': 'ክላሲክ ስዊስ ሮል በጃም እና ክሬም (Swiss Roll)',
  'rich-fruit-cake': 'የበለጸገ የደረቀ ፍራፍሬ ኬክ (Rich Fruit Cake)',
  'black-forest-cake': 'ብላክ ፎረስት ኬክ በቼሪ እና ክሬም (Black Forest Cake)',
  'opera-cake': 'የፈረንሳይ ኦፔራ ኬክ በቡና እና ጋናሽ (Opera Cake)',
  'hummingbird-cake': 'ሃሚንግበርድ ኬክ በሙዝ፣ አናናስ እና ፔካን (Hummingbird Cake)',
  'tiramisu-cake': 'የቲራሚሱ ንብርብር ኬክ (Tiramisu Cake)',
  'battenberg-cake': 'ባተንበርግ ኬክ በማርዚፓን (Battenberg Cake)',
  'sacher-torte': 'ዛኸር ቶርቴ — የኦስትሪያ ቸኮሌት እና አፕሪኮት (Sacher Torte)',
  'madeira-cake': 'ማዴይራ ኬክ በሎሚ (Madeira Cake)',
  'coconut-cake': 'ክሬማዊ የኮኮናት ኬክ (Coconut Cake)',
  'pistachio-cake': 'የፒስታቺዮ ኬክ (Pistachio Cake)',
  'japanese-cotton-cheesecake': 'የጃፓን ለስላሳ ኮተን ቺዝ ኬክ (Japanese Cotton Cheesecake)',
  'simnel-cake': 'ሲምኔል ኬክ በማርዚፓን እና ፍራፍሬ (Simnel Cake)',
  lamingtons: 'ላሚንግተንስ በቸኮሌት እና ኮኮናት (Lamingtons)',
  'gateau-basque': 'ጋቶ ባስክ — በፓስትሪ ክሬም የተሞላ (Gâteau Basque)',
  'lemon-olive-oil-cake': 'የሎሚ እና የወይራ ዘይት ኬክ (Lemon Olive Oil Cake)',
  'dobos-torte': 'ዶቦሽ ቶርቴ — የሃንጋሪ ካራሜል ንብርብር ኬክ (Dobos Torte)',
  kladdkaka: 'ክላድካካ — የስዊድን ለስላሳ የቸኮሌት ኬክ (Kladdkaka)',
  'devils-food-cake': 'ዴቭልስ ፉድ ጥቁር ቸኮሌት ኬክ (Devil’s Food Cake)',
  'coconut-and-lime-cake': 'የኮኮናት እና ላይም ኬክ (Coconut and Lime Cake)',
  prinsesstarta: 'ፕሪንሴስቶርታ — የስዊድን ልዕልት ኬክ (Prinsesstårta)',
  'marble-cake': 'ማርብል ኬክ — የቫኒላ እና ቸኮሌት (Marble Cake)',
  'chiffon-cake': 'ቀላል የሺፎን ኬክ (Chiffon Cake)',
  'boston-cream-pie': 'ቦስተን ክሬም ፓይ በካስታርድ እና ጋናሽ (Boston Cream Pie)',
  'caramel-layer-cake': 'የካራሜል ንብርብር ኬክ (Caramel Layer Cake)',
  'pecan-layer-cake': 'የፔካን ንብርብር ኬክ (Pecan Layer Cake)',
  'parsnip-and-maple-cake': 'የፓርስኒፕ እና ሜፕል ሽሮፕ ኬክ (Parsnip and Maple Cake)',
  'guinness-chocolate-cake': 'የጠቆረ ብቅል እና ቸኮሌት ኬክ (Guinness Chocolate Cake)',
  'genoise-sponge': 'ክላሲክ ፈረንሳይኛ ጄንዋዝ ስፖንጅ (Génoise Sponge)',
  'gateau-moka': 'ጋቶ ሞካ — የቡና ቅቤ ክሬም ኬክ (Gâteau Moka)',
  'strawberry-shortcake': 'የጃፓን እንጆሪ ሾርትኬክ (Strawberry Shortcake)',
  'chocolate-orange-cake': 'የቸኮሌት እና ብርቱካን ኬክ (Chocolate Orange Cake)',
  'walnut-cake': 'ክላሲክ የዋልነት ኬክ (Walnut Cake)',
  'beetroot-chocolate-cake': 'የቀይ ስር እና ቸኮሌት ኬክ (Beetroot Chocolate Cake)',
  'hazelnut-cake': 'የሄዘልነት ኬክ (Hazelnut Cake / Torta di Nocciole)',
  'white-chocolate-mud-cake': 'ጥቅጥቅ ያለ ነጭ ቸኮሌት ማድ ኬክ (White Chocolate Mud Cake)',
  'banana-and-walnut-loaf': 'የሙዝ እና ዋልነት ዳቦ ኬክ (Banana and Walnut Loaf)',
  'blackberry-and-apple-cake': 'የጥቁር ቤሪ እና ፖም ኬክ (Blackberry and Apple Cake)',
  'pear-and-almond-cake': 'የፒርስ እና አልመንድ ኬክ (Pear and Almond Cake)',
  sernik: 'ሴርኒክ — የፖላንድ የተጋገረ ቺዝ ኬክ (Sernik)',
  bienenstich: 'ቢነንሽቲሽ — የንብ ንክሻ የአልመንድ ማር ኬክ (Bienenstich)',
  'bran-muffins': 'የስንዴ ፉርሽካ እና ማር ማፊኖች (Bran Muffins)',
  'classic-scones': 'ክላሲክ የእንግሊዝ ቅቤ ስኮኖች (Classic Scones)',
  'cheese-and-herb-scones': 'የአይብ እና ቅጠላ ቅጠል ስኮኖች (Cheese and Herb Scones)',
  'irish-soda-bread': 'የአየርላንድ የሶዳ ዳቦ በባተርሚልክ (Irish Soda Bread)',
  'soda-farls': 'ሶዳ ፋርልስ — በምጣድ የተጋገረ ዳቦ (Soda Farls)',
  cornbread: 'የበቆሎ ዳቦ በብረት መጥበሻ (Skillet Cornbread)',
  'savoury-cheese-and-chive-muffins': 'ጨዋማ የአይብ እና ሽንኩርት ቅጠል ማፊኖች (Savoury Cheese and Chive Muffins)',
  'yorkshire-puddings': 'ዮርክሻየር ፑዲንግ (Yorkshire Puddings)',

  // Expanded Pastry & Cookies
  eclairs: 'ኤክሌር በፓስትሪ ክሬም እና ቸኮሌት (Éclairs)',
  'filo-apple-cigars': 'ጥርት ያሉ የፊሎ ፖም እና ቀረፋ ጥቅሎች (Filo Apple Cigars)',
  palmiers: 'ፓልሚዬርስ በፓፍ ፓስትሪ እና ስኳር (Palmiers)',
  'hazelnut-and-chocolate-palmiers': 'የሄዘልነት እና ቸኮሌት ፓልሚዬርስ (Hazelnut and Chocolate Palmiers)',
  'kouign-amann': 'ኩዊኝ-አማን — በካራሜላይዝድ ቅቤ የተነባበረ ፓስትሪ (Kouign-Amann)',
  caneles: 'ካኔሌ ደ ቦርዶ በቫኒላ እና ራም (Canelés de Bordeaux)',
  'croissant-aux-amandes': 'የአልመንድ ክሮሳን በፍራንጂፓን (Croissant aux Amandes)',
  'mille-feuille': 'ሚል-ፈይ / ናፖሊዮን በክሬም ዲፕሎማት (Mille-Feuille)',
  'paris-brest': 'ፓሪስ-ብሬስት በፕራሊን ሙስሊን ክሬም (Paris-Brest)',
  'apple-strudel': 'የኦስትሪያ የፖም ሽትሩደል (Apple Strudel)',
  beignets: 'ቤኝዬስ — በዱቄት ስኳር የተጠበሰ ሊጥ (Beignets)',
  'vol-au-vent': 'ቮል-ኦ-ቫን — ባዶ የፓፍ ፓስትሪ ቅርፊቶች (Vol-au-Vent)',
  croquembouche: 'ክሮከምቡሽ — የካራሜል ፕሮፊተሮል ማማ (Croquembouche)',
  'choux-swans': 'የሹ ፓስትሪ ዝይ ቅርጾች በክሬም (Choux Swans)',
  'puits-damour': 'ፑዊ ዳሙር በካራሜላይዝድ ሺቡስት ክሬም (Puits d’Amour)',
  'bichon-au-citron': 'ቢሾን ኦ ሲትሮን በሎሚ ከርድ (Bichon au Citron)',
  'chaussons-aux-pommes': 'ሾሶን ኦ ፖም — የተነባበረ የፖም ፓስትሪ (Chaussons aux Pommes)',
  cornetti: 'ኮርኔቲ — ጣሊያናዊ የሲትረስ ክሮሳን (Cornetti)',
  sfogliatelle: 'ስፎሊያቴሌ ሪቺ — በሪኮታ የተሞላ የናፕልስ ፓስትሪ (Sfogliatelle Ricce)',
  'apple-galette': 'የገጠር ስታይል የፖም ጋሌት (Apple Galette)',
  'tarte-aux-pommes': 'ክላሲክ የፈረንሳይ የፖም ታርት (Tarte aux Pommes)',
  friands: 'ፍሪያንድስ በቡናማ ቅቤ፣ አልመንድ እና ቤሪ (Friands)',
  'cream-puffs': 'ክሬም ፓፍስ (Cream Puffs / Choux à la Crème)',
  'danish-braid': 'የተጎነጎነ የዳኒሽ ፓስትሪ በካስታርድ እና ለውዝ (Danish Braid)',
  'vanilla-slice': 'ቫኒላ ስላይስ — የካስታርድ ፓፍ ፓስትሪ (Vanilla Slice)',
  'fondant-fancies': 'ፎንዳንት ፋንሲስ — በስኳር የተሸፈኑ ትንንሽ ኬኮች (Fondant Fancies)',
  'mini-fruit-tarts': 'ትንንሽ የፍራፍሬ ታርቶች በፓስትሪ ክሬም (Mini Fruit Tarts)',
  'puff-pastry-pinwheels': 'የፓፍ ፓስትሪ ፒንዊልስ (Puff Pastry Pinwheels)',
  'strawberry-tartlets': 'ትኩስ የእንጆሪ ታርትሌቶች (Strawberry Tartlets)',
  'chocolate-tartlets': 'ጥቁር ቸኮሌት ጋናሽ ታርትሌቶች (Chocolate Tartlets)',
  'pear-frangipane-tart': 'የፒርስ እና ፍራንጂፓን ታርት (Pear Frangipane Tart / Bourdaloue)',
  'galette-des-rois': 'ጋሌት ደ ሩዋ — የነገሥታት ፓፍ ፓስትሪ (Galette des Rois)',
  pithiviers: 'ፒቲቪዬርስ — በአልመንድ ክሬም የተሞላ (Pithiviers)',
  'cheese-straws': 'ጥርት ያሉ የአይብ ፓፍ ፓስትሪ እንጨቶች (Cheese Straws)',
  gougeres: 'ጉዤርስ — የግሩዬር አይብ ሹ ፓስትሪ (Gougères)',
  'pain-au-chocolat': 'ፓን ኦ ሾኮላ — ቸኮሌት የታጠፈበት ፓስትሪ (Pain au Chocolat)',
  'pain-aux-raisins': 'ፓን ኦ ሬዛን — የካስታርድ እና ዘቢብ ጥቅል (Pain aux Raisins)',
  'chelsea-buns': 'ቼልሲ ባንስ በቀረፋ እና ደረቅ ወይን (Chelsea Buns)',
  'yeast-doughnuts': 'ለስላሳ የተጠበሱ የእርሾ ዶናቶች (Yeast Doughnuts)',
  'custard-danish-pinwheels': 'የካስታርድ ዳኒሽ ፒንዊልስ (Custard Danish Pinwheels)',
  cruffins: 'ክራፊንስ — በማፊን ቆርቆሮ የተጋገረ ክሮሳን (Cruffins)',
  kanelbullar: 'ካኔልቡላር — የስዊድን የቀረፋ እና ኮረሪማ ጥቅሎች (Kanelbullar)',
  'almond-biscotti': 'ጥርት ያለ የአልመንድ ቢስኮቲ (Almond Biscotti / Cantucci)',
  'coconut-macaroons': 'ጥርት ያሉ የኮኮናት ማካሩኖች (Coconut Macaroons)',
  blondies: 'ብሎንዲስ በቡናማ ቅቤ እና ነጭ ቸኮሌት (Blondies)',
  flapjacks: 'ፍላፕጃክስ — የአጃ፣ ቅቤ እና ሽሮፕ ባሮች (Flapjacks)',
  snickerdoodles: 'ስኒከርዱድልስ — የቀረፋ እና ስኳር ኩኪዎች (Snickerdoodles)',
  'thumbprint-cookies': 'የጃም ታምብፕሪንት ኩኪዎች (Thumbprint Cookies)',
  'linzer-cookies': 'ሊንዘር ኩኪዎች በሄዘልነት እና ራስበሪ ጃም (Linzer Cookies)',
  'chocolate-chip-cookie-bars': 'የቸኮሌት ቺፕ ኩኪ ባሮች (Chocolate Chip Cookie Bars)',
  'brown-butter-chocolate-chip-cookies': 'የቡናማ ቅቤ ቸኮሌት ቺፕ ኩኪዎች (Brown Butter Chocolate Chip Cookies)',
  'pistachio-and-cranberry-cookies': 'የፒስታቺዮ እና ክራንቤሪ ኩኪዎች (Pistachio and Cranberry Cookies)',
  'date-bars': 'የቴምር እና አጃ ባሮች (Date Bars)',
  'coconut-snowballs': 'የኮኮናት እና አልመንድ የበረዶ ኳሶች (Coconut Snowballs)',
  alfajores: 'አልፋሆሬስ — በዱልሴ ደ ሌቼ የተሞሉ ብስኩቶች (Alfajores)',
  'anzac-biscuits': 'አንዛክ ብስኩቶች በአጃ እና ኮኮናት (Anzac Biscuits)',
  'viennese-whirls': 'ቪየኒዝ ዊርልስ በቅቤ ክሬም እና ጃም (Viennese Whirls)',
  'whoopie-pies': 'ውፒ ፓይስ በቸኮሌት እና ማርሽማሎው ክሬም (Whoopie Pies)',
  tuiles: 'ቱይልስ — ስስ ጥርት ያሉ የአልመንድ ብስኩቶች (Tuiles)',
  florentines: 'ፍሎረንቲንስ በካራሜል አልመንድ እና ቸኮሌት (Florentines)',
  'empire-biscuits': 'የስኮትላንድ ኢምፓየር ብስኩቶች (Empire Biscuits)',
  'jam-sandwich-biscuits': 'በጃም የተጣመሩ የሳንድዊች ብስኩቶች (Jam Sandwich Biscuits)',
  'coconut-and-raspberry-slices': 'የኮኮናት እና ራስበሪ ቁርጥራጮች (Coconut and Raspberry Slices)',
  'rocky-road': 'ሮኪ ሮድ — በቸኮሌት፣ ማርሽማሎው እና ብስኩት (Rocky Road)',
  'peanut-butter-cookies': 'የኦቾሎኒ ቅቤ ኩኪዎች (Peanut Butter Cookies)',
  'chocolate-crinkle-cookies': 'የተሰነጣጠቁ የቸኮሌት ክሪንክል ኩኪዎች (Chocolate Crinkle Cookies)',
  'millionaires-shortbread': 'ሚሊየነርስ ሾርትብሬድ በካራሜል እና ቸኮሌት (Millionaire’s Shortbread)',
  stroopwafels: 'ስትሩፕዋፍልስ — የሆላንድ የካራሜል ዋፍል ብስኩት (Stroopwafels)',
  speculoos: 'ስፔኩሎስ — የቤልጂየም ቅመም ብስኩቶች (Speculoos)',
  'molasses-crinkle-cookies': 'የሞላሰስ እና ዝንጅብል ኩኪዎች (Molasses Crinkle Cookies)',
  'chocolate-dipped-shortbread-fingers': 'በቸኮሌት የተነከሩ የሾርትብሬድ ጣቶች (Chocolate-Dipped Shortbread Fingers)',
  'hazelnut-biscotti': 'የተጠበሰ ሄዘልነት እና ቸኮሌት ቢስኮቲ (Hazelnut Biscotti)',
  'coconut-chocolate-bars': 'በቸኮሌት የተሸፈኑ የኮኮናት ባሮች (Coconut Chocolate Bars)',
  'lemon-shortbread': 'የሎሚ ሾርትብሬድ ብስኩት (Lemon Shortbread)',
  'cherry-and-almond-bars': 'የቼሪ እና አልመንድ ፍራንጂፓን ባሮች (Cherry and Almond Bars)',
  'black-and-white-cookies': 'የኒውዮርክ ጥቁር እና ነጭ ኩኪዎች (Black and White Cookies)',
  'hermit-cookies': 'ኸርሚት ኩኪዎች በቅመማ ቅመም እና ደረቅ ፍራፍሬ (Hermit Cookies)',
  'peppermint-bark-cookies': 'የቸኮሌት እና ፔፐርሚንት ኩኪዎች (Peppermint Bark Cookies)',
  'cardamom-shortbread': 'የኮረሪማ ሾርትብሬድ ብስኩት (Cardamom Shortbread)',
  'matcha-white-chocolate-cookies': 'የማቻ ሻይ እና ነጭ ቸኮሌት ኩኪዎች (Matcha White Chocolate Cookies)',
  'maple-pecan-cookies': 'የሜፕል ሽሮፕ እና ፔካን ኩኪዎች (Maple Pecan Cookies)',
  'chocolate-oat-cookies': 'የአጃ እና ኮኮዋ ኩኪዎች (Chocolate Oat Cookies)',
  'lemon-ricotta-cookies': 'ለስላሳ የሎሚ እና ሪኮታ ኩኪዎች (Lemon Ricotta Cookies)',
  'brown-sugar-shortbread': 'የቡናማ ስኳር ሾርትብሬድ (Brown Sugar Shortbread)',
  'fruit-and-nut-cookies': 'የደረቀ ፍራፍሬ እና ለውዝ ኩኪዎች (Fruit and Nut Cookies)',
  'chocolate-fudge-bars': 'የበለጸጉ የቸኮሌት ፋጅ ባሮች (Chocolate Fudge Bars)',
  'coconut-and-lime-bars': 'የኮኮናት እና ላይም ባሮች (Coconut and Lime Bars)',
  maamoul: 'ማዕሙል — በቴምር ወይም ለውዝ የተሞላ የሰሞሊና ብስኩት (Maamoul)',
  ghraybeh: 'ጉራይባ — የቅቤ እና ፒስታቺዮ ብስኩት (Ghraybeh)',
  rugelach: 'ሩጌላኽ — በክሬም ቺዝ ሊጥ እና ለውዝ (Rugelach)',
  hamantaschen: 'ሃማንታሸን — በጃም የተሞሉ ባለ ሦስት ማዕዘን ፓስትሪዎች (Hamantaschen)',
  brookie: 'ብሩኪ — የብራውኒ እና ኩኪ ድብልቅ (Brookie)',

  // Expanded Pies, Desserts & Confections
  'steak-pie': 'የበሬ ሥጋ ፓይ (Steak Pie)',
  'sausage-rolls': 'በፓፍ ፓስትሪ የተጠቀለሉ የሶሴጅ ጥቅሎች (Sausage Rolls)',
  'lemon-tart': 'የፈረንሳይ ሎሚ ታርት (Lemon Tart / Tarte au Citron)',
  'chocolate-tart': 'ጥቁር ቸኮሌት ታርት (Chocolate Tart / Tarte au Chocolat)',
  'spinach-and-feta-filo-pie': 'የስፒናች እና ፌታ አይብ ፊሎ ፓይ (Spinach and Feta Filo Pie)',
  'tarte-tatin': 'ታርት ታታን — የተገለበጠ ካራሜላይዝድ ፖም ታርት (Tarte Tatin)',
  'pecan-pie': 'የፔካን ለውዝ ካራሜል ፓይ (Pecan Pie)',
  'key-lime-pie': 'ኪ ላይም ፓይ (Key Lime Pie)',
  'treacle-tart': 'ትሪክል ታርት — ወርቃማ ሽሮፕ ታርት (Treacle Tart)',
  empanadas: 'ኢምፓናዳስ — በሥጋ ወይም አይብ የተሞሉ (Empanadas)',
  spanakopita: 'ስፓናኮፒታ — የግሪክ ስፒናች ፊሎ ትሪያንግሎች (Spanakopita)',
  samosas: 'ሳምቡሳ በቅመም ድንች እና አተር (Samosas)',
  'cornish-pasty': 'ኮርኒሽ ፓስቲ — የሥጋ እና አትክልት ፓስትሪ (Cornish Pasty)',
  'cheese-and-onion-pasties': 'ጥርት ያሉ የአይብ እና ሽንኩርት ፓስቲዎች (Cheese and Onion Pasties)',
  'pigs-in-blankets': 'በፓፍ ፓስትሪ የተጠቀለሉ ሶሴጆች (Pigs in Blankets)',
  'tarte-au-citron-meringuee': 'የሎሚ ሜሪንግ ታርት (Tarte au Citron Meringuée)',
  'raspberry-tart': 'የራስበሪ እና ፓስትሪ ክሬም ታርት (Raspberry Tart)',
  'cheese-and-bacon-turnovers': 'የአይብ እና ቤከን ታርኖቨርስ (Cheese and Bacon Turnovers)',
  'sausage-plait': 'የተጎነጎነ የሶሴጅ ፓፍ ፓስትሪ (Sausage Plait)',
  'spinach-and-ricotta-rolls': 'የስፒናች እና ሪኮታ ፓስትሪ ጥቅሎች (Spinach and Ricotta Rolls)',
  arancini: 'አራንቺኒ — የተጠበሱ የተሞሉ የጣሊያን ሩዝ ኳሶች (Arancini)',
  'tarte-au-sucre': 'ታርት ኦ ሱክር — የቡናማ ስኳር እና ክሬም ታርት (Tarte au Sucre)',
  borek: 'ቦሬክ — የተጠቀለለ የአይብ እና ስፒናች ፓስትሪ (Borek)',
  'sticky-toffee-pudding': 'ስቲኪ ቶፊ ፑዲንግ በሞቀ ቶፊ ሶስ (Sticky Toffee Pudding)',
  'creme-caramel': 'ክላሲክ ክሬም ካራሜል (Crème Caramel)',
  'bread-and-butter-pudding': 'የብሪዮሽ እና ቅቤ ፑዲንግ በካስታርድ (Bread and Butter Pudding)',
  'apple-crumble': 'የፖም እና አጃ ክራምብል (Apple Crumble)',
  'no-bake-cheesecake': 'ያለ መጋገር የሚዘጋጅ የቫኒላ እና ቤሪ ቺዝ ኬክ (No-Bake Cheesecake)',
  clafoutis: 'ክላፉቲስ — የፈረንሳይ የተጋገረ ቼሪ ካስታርድ (Clafoutis)',
  'chocolate-fondant': 'ቸኮሌት ፎንዳንት — የሚፈስ መሃል ያለው (Chocolate Fondant / Lava Cake)',
  'lemon-posset': 'ቀዝቃዛ ክሬማዊ የሎሚ ፖሴት (Lemon Posset)',
  'rice-pudding': 'ክላሲክ የሩዝ ፑዲንግ በቀረፋ እና ቫኒላ (Rice Pudding)',
  'floating-islands': 'ተንሳፋፊ ደሴቶች (Floating Islands / Île Flottante)',
  'chocolate-marquise': 'ቀዝቃዛ ቸኮሌት ማርኪዝ (Chocolate Marquise)',
  'peach-melba': 'ፒች ሜልባ — ኮክ፣ አይስ ክሬም እና ራስበሪ ሶስ (Peach Melba)',
  'mango-sticky-rice': 'የታይላንድ ማንጎ እና ተጣባቂ ሩዝ በኮኮናት ወተት (Mango Sticky Rice)',
  'chocolate-budino': 'የጣሊያን ቸኮሌት ቡዲኖ (Chocolate Budino)',
  'butterscotch-pudding': 'የቡናማ ስኳር ባተርስኮች ፑዲንግ (Butterscotch Pudding)',
  'coffee-panna-cotta': 'የኤስፕሬሶ ቡና ፓና ኮታ (Coffee Panna Cotta)',
  'peach-cobbler': 'የተቀመመ የኮክ ኮብለር (Peach Cobbler)',
  'banana-pudding': 'የሙዝ ፑዲንግ በካስታርድ እና ብስኩት (Banana Pudding)',
  'chocolate-pot-de-creme': 'ሐር መሰል ቸኮሌት ፖ ደ ክሬም (Chocolate Pot de Crème)',
  'blueberry-clafoutis': 'የብሉቤሪ ክላፉቲስ (Blueberry Clafoutis)',
  'pouding-chomeur': 'ፑዲንግ ሾመር — የሜፕል ሽሮፕ ፑዲንግ (Pouding Chômeur)',
  pavlova: 'ፓቭሎቫ — ጥርት ያለ ሜሪንግ በክሬም እና ፍራፍሬ (Pavlova)',
  'eton-mess': 'ኢተን ሜስ — ሜሪንግ፣ እንጆሪ እና ክሬም (Eton Mess)',
  'banoffee-pie': 'ባኖፊ ፓይ — ሙዝ፣ ካራሜል እና ክሬም (Banoffee Pie)',
  'chocolate-souffle': 'ትኩስ የቸኮሌት ሱፍሌ (Chocolate Soufflé)',
  profiteroles: 'ፕሮፊተሮልስ በአይስ ክሬም እና ቸኮሌት ሶስ (Profiteroles)',
  'treacle-sponge-pudding': 'በእንፋሎት የበሰለ የወርቃማ ሽሮፕ ስፖንጅ ፑዲንግ (Treacle Sponge Pudding)',
  semifreddo: 'ሴሚፍሬዶ በማር እና አልመንድ ፕራሊን (Semifreddo)',
  zabaglione: 'ዛባሊዮኔ — የሞቀ የተመታ የጣሊያን እንቁላል ክሬም (Zabaglione)',
  'poached-pears-in-red-wine': 'በቅመማ ቅመም እና ወይን የተቀቀሉ ፒርሶች (Poached Pears in Red Wine)',
  'summer-pudding': 'የበጋ ቤሪ ፑዲንግ (Summer Pudding)',
  'rum-baba': 'ባባ ኦ ራም — በሽሮፕ የረጠበ ኬክ በክሬም (Rum Baba / Baba au Rhum)',
  'mango-cheesecake': 'የማንጎ ቺዝ ኬክ (Mango Cheesecake)',
  'lemon-syllabub': 'የሎሚ ሲላባብ — የተመታ ክሬም (Lemon Syllabub)',
  'coeur-a-la-creme': 'ከር አ ላ ክሬም — በፍሬሽ አይብ እና ክሬም (Coeur à la Crème)',
  'baked-ricotta-cheesecake': 'የተጋገረ የጣሊያን ሪኮታ ቺዝ ኬክ (Baked Ricotta Cheesecake)',
  'apple-charlotte': 'የፖም ሻርሎት በተጠበሰ ብሪዮሽ (Apple Charlotte)',
  'chocolate-bread-and-butter-pudding': 'የቸኮሌት ዳቦ እና ቅቤ ፑዲንግ (Chocolate Bread and Butter Pudding)',
  'rhubarb-crumble': 'የሩባርብ እና ዝንጅብል ክራምብል (Rhubarb Crumble)',
  'mango-sorbet': 'ከወተት ነጻ የማንጎ ሶርቤት (Mango Sorbet)',
  'vanilla-ice-cream': 'ክላሲክ የፈረንሳይ ቫኒላ ካስታርድ አይስ ክሬም (Vanilla Ice Cream)',
  'chocolate-semifreddo': 'ጥቁር ቸኮሌት ሴሚፍሬዶ (Chocolate Semifreddo)',
  'baked-alaska': 'ቤክድ አላስካ በተጠበሰ ሜሪንግ (Baked Alaska)',
  flan: 'የስፔን ካራሜል ፍላን (Flan)',
  brigadeiros: 'ብሪጋዴይሮስ — የብራዚል የቸኮሌት ትራፍሎች (Brigadeiros)',
  loukoumades: 'ሉኩማዴስ — የግሪክ የማር እና ዋልነት ዶናቶች (Loukoumades)',
  'cream-cheese-frosting': 'ክላሲክ የክሬም ቺዝ ፍሮስቲንግ (Cream Cheese Frosting)',
  'apricot-glaze': 'አንጸባራቂ የአፕሪኮት ግሌዝ (Apricot Glaze / Nappage)',
  'chocolate-glaze': 'አንጸባራቂ የሚፈስ የቸኮሌት ግሌዝ (Chocolate Glaze)',
  'salted-caramel-sauce': 'ጨዋማ የካራሜል ሶስ (Salted Caramel Sauce)',
  'dulce-de-leche': 'ዱልሴ ደ ሌቼ — የወተት ካራሜል (Dulce de Leche)',
  'beurre-noisette': 'በር ኑዋዜት — የተጠበሰ ቡናማ ቅቤ (Beurre Noisette / Brown Butter)',
  'caramel-syrup': 'ለማጣፈጫ የሚሆን የካራሜል ሽሮፕ (Caramel Syrup)',
  'kirsch-syrup': 'የስፖንጅ ኬክ ማርጠቢያ ሽሮፕ (Kirsch Syrup)',
  'toasted-breadcrumbs': 'በቅቤ የተጠበሰ የዳቦ ፍርፋሪ (Toasted Breadcrumbs)',
  'stabilized-whipped-cream': 'በጄላቲን የተረጋጋ የተመታ ክሬም (Stabilized Whipped Cream)',
  'mirror-glaze': 'አንጸባራቂ የመስታወት ግሌዝ (Mirror Glaze / Glaçage Miroir)',
  'chocolate-decorations': 'ቴምፐርድ የቸኮሌት ማስጌጫዎች (Chocolate Decorations)',
  craquelin: 'ክራኬሊን — ለሹ ፓስትሪ ጥርት ያለ ሽፋን (Craquelin)',
  praline: 'የአልመንድ እና ሄዘልነት ፕራሊን ፓስታ (Praline Paste)',
  'streusel-topping': 'ጥርት ያለ የቅቤ እና ስኳር ስትሪውሰል (Streusel Topping)',
  'pistachio-paste': 'ንጹህ የፒስታቺዮ ፓስታ (Pistachio Paste)',
  'caramelised-white-chocolate': 'ካራሜላይዝድ ነጭ ቸኮሌት (Caramelised White Chocolate)',
  'tahini-halva': 'የሰሊጥ ታሂኒ ሃልቫ (Tahini Halva)',
  'turkish-delight': 'ቱርኪሽ ዲላይት — ሎኩም በጽጌረዳ እና ፒስታቺዮ (Turkish Delight)',
  nougat: 'ኑጋት ደ ሞንቴሊማር በማር እና አልመንድ (Nougat de Montélimar)',
  'dabo-kolo': 'ዳቦ ቆሎ — የኢትዮጵያ የተቀመመ ጥርት ያለ ቆሎ (Dabo Kolo)',
  'pastel-de-nata': 'ፓስቴል ደ ናታ — የፖርቱጋል ካስታርድ ታርት (Pastel de Nata)',
  'gulab-jamun': 'ጉላብ ጃሙን — የህንድ ጣፋጭ በኮረሪማ ሽሮፕ (Gulab Jamun)',
  melktert: 'ሜልክተርት — የደቡብ አፍሪካ ወተት እና ቀረፋ ታርት (Melktert)',
  poffertjes: 'ፖፈርትየስ — የሆላንድ ትንንሽ ፓንኬኮች (Poffertjes)',
  kolache: 'ኮላቼ — በፍራፍሬ እና አይብ የተሞላ የቼክ ፓስትሪ (Kolache)',
  medovik: 'ሜዶቪክ — የሩሲያ ባለ ብዙ ንብርብር የማር ኬክ (Medovik)',
  qatayef: 'ቃታዬፍ — በክሬም ወይም ለውዝ የተሞላ ፓንኬክ (Qatayef)',
  ...CMPC_TITLES_AM,
};

// Strictly preserve international metric units (g, kg, ml, L) for Amharic culinary training.
const UNIT_AM: Record<string, string> = {
  g: 'g',
  kg: 'kg',
  ml: 'ml',
  L: 'L',
  l: 'L',
  rings: 'ቀለበቶች',
  pod: 'ዘንግ',
  sheets: 'ቅጠሎች',
  croissants: 'ክሮሳኖች (Croissants)',
  nuts: 'ፍሬዎች',
  sausages: 'ሶሴጆች',
  peaches: 'ኮክ',
  pears: 'ፒርስ (Pears)',
  cloves: 'ፍሬዎች',
  eggs: 'እንቁላሎች',
  large: 'ትልቅ',
  pcs: 'ቁርጥራጮች',
  piece: 'ቁርጥራጭ',
  pieces: 'ቁርጥራጮች',
  sprigs: 'ቅርንጫፎች',
  pinch: 'ቁንጥጫ',
  'to taste': 'እንደ ጣዕሙ',
};

export function localizeUnitAm(unit: string): string {
  return UNIT_AM[unit] || UNIT_AM[unit.toLowerCase()] || unit;
}

// Keep °C and °F intact! Exact dictionary lookup first, safe fallback second.
export function localizeTempAm(temp: string): string {
  const trimmed = temp.trim();
  if (TEMP_AM[trimmed]) return TEMP_AM[trimmed];
  return trimmed
    .replace(/Room temperature/gi, 'የክፍል ሙቀት')
    .replace(/No bake \(chilled\)/gi, 'ያለ መጋገር (ቀዝቃዛ)')
    .replace(/No bake/gi, 'ያለ መጋገር')
    .replace(/Chilled/gi, 'ቀዝቃዛ')
    .replace(/Stovetop/gi, 'በምድጃ ላይ')
    .replace(/with steam/gi, 'በእንፋሎት')
    .replace(/steam/gi, 'እንፋሎት')
    .replace(/water bath/gi, 'የውሃ መታጠቢያ')
    .replace(/bain-marie/gi, 'የውሃ እንፋሎት (Bain-marie)')
    .replace(/then/gi, 'ከዚያም')
    .replace(/Fry/gi, 'መጥበስ');
}

export function localizeTimeAm(time: string): string {
  const trimmed = time.trim();
  if (TIME_AM[trimmed]) return TIME_AM[trimmed];
  return trimmed
    .replace(/baking \+ cooling/gi, 'መጋገር + ማቀዝቀዝ')
    .replace(/\bminutes?\b/gi, 'ደቂቃ')
    .replace(/\bmin\b/gi, 'ደቂቃ')
    .replace(/\bhours?\b/gi, 'ሰዓት')
    .replace(/\bhrs?\b/gi, 'ሰዓት')
    .replace(/\bh\b/gi, 'ሰዓት')
    .replace(/\bsec\b/gi, 'ሰከንድ')
    .replace(/\bdays?\b/gi, 'ቀናት')
    .replace(/\bweeks?\b/gi, 'ሳምንታት')
    .replace(/\bmonths?\b/gi, 'ወራት')
    .replace(/\bovernight\b/gi, 'ሌሊቱን ሙሉ')
    .replace(/\bchilling\b/gi, 'ማቀዝቀዝ')
    .replace(/\bchill\b/gi, 'ማቀዝቀዝ')
    .replace(/\bproofing\b/gi, 'ማሳደግ')
    .replace(/\bproof\b/gi, 'ማሳደግ')
    .replace(/\bfermentation\b/gi, 'መፍላት')
    .replace(/\bbaking\b/gi, 'መጋገር')
    .replace(/\bbake\b/gi, 'መጋገር');
}

const RAW_QUANTITY_AM: Record<string, string> = {
  '4 large eggs (~200 g)': '4 ትላልቅ እንቁላሎች (~200 g)',
  '4 eggs (~200 g)': '4 እንቁላሎች (~200 g)',
  '6–8 rings': '6–8 ቀለበቶች',
  'for glazing': 'ለመቀባት',
  'as needed': 'እንደ አስፈላጊነቱ',
  pinch: 'ቁንጥጫ',
  '1 quantity': '1 መጠን',
  'for coating': 'ለመሸፈን',
  'for dusting': 'ለመነስነስ',
  '20 sheets': '20 ቅጠሎች',
  '2 sheets': '2 ቅጠሎች',
  'for garnish': 'ለማስጌጥ',
  'to taste': 'እንደ ጣዕሙ',
  '2 lemons': '2 ሎሚዎች',
  '1 pod': '1 ዘንግ',
  '28 nuts': '28 ፍሬዎች',
  '24 sausages': '24 ሶሴጆች',
  '6 peaches': '6 ኮኮች',
  '6 pears': '6 ፒርሶች (Pears)',
};

// Keep cm, g, kg, ml, L intact! Exact dictionary lookup first.
export function localizeYieldAm(yieldText: string): string {
  const trimmed = yieldText.trim();
  if (YIELD_AM[trimmed]) return YIELD_AM[trimmed];
  if (RAW_QUANTITY_AM[trimmed]) return RAW_QUANTITY_AM[trimmed];
  if (RAW_QUANTITY_AM[trimmed.toLowerCase()]) return RAW_QUANTITY_AM[trimmed.toLowerCase()];
  return trimmed
    .replace(/\bApprox\./gi, 'በግምት')
    .replace(/\beach\b/gi, 'እያንዳንዱ')
    .replace(/\bportions?\b/gi, 'ድርሻዎች')
    .replace(/\bslices?\b/gi, 'ቁርጥራጮች')
    .replace(/\bloaves?\b/gi, 'ዳቦዎች')
    .replace(/\bloaf\b/gi, 'ዳቦ')
    .replace(/\bcookies?\b/gi, 'ኩኪዎች')
    .replace(/\bbiscuits?\b/gi, 'ብስኩቶች')
    .replace(/\bbars?\b/gi, 'ባሮች')
    .replace(/\brolls?\b/gi, 'ጥቅሎች')
    .replace(/\bbuns?\b/gi, 'ባንሶች')
    .replace(/\btartlets?\b/gi, 'ትንንሽ ታርቶች')
    .replace(/\btarts?\b/gi, 'ታርቶች')
    .replace(/\bpies?\b/gi, 'ፓዮች')
    .replace(/\bcupcakes?\b/gi, 'ካፕ ኬኮች')
    .replace(/\bcakes?\b/gi, 'ኬኮች')
    .replace(/\bmuffins?\b/gi, 'ማፊኖች')
    .replace(/\bscones?\b/gi, 'ስኮኖች')
    .replace(/\bcroissants?\b/gi, 'ክሮሳኖች')
    .replace(/\bpizzas?\b/gi, 'ፒዛዎች')
    .replace(/\bpieces?\b/gi, 'ቁርጥራጮች')
    .replace(/\bballs?\b/gi, 'ኳሶች')
    .replace(/\bsquares?\b/gi, 'ካሬዎች')
    .replace(/\bpuffs?\b/gi, 'ፓፎች')
    .replace(/\bfingers?\b/gi, 'ጣቶች')
    .replace(/\bOne\b/g, 'አንድ')
    .replace(/\bTwo\b/g, 'ሁለት');
}

export function localizeClassificationAm(classification: string): string {
  const trimmed = classification.trim();
  if (CLASSIFICATION_AM[trimmed]) return CLASSIFICATION_AM[trimmed];
  return trimmed
    .replace(/Creamed/gi, 'የተመታ')
    .replace(/Sponge/gi, 'ስፖንጅ')
    .replace(/Butter/gi, 'ቅቤ')
    .replace(/Chocolate/gi, 'ቸኮሌት')
    .replace(/Pastry/gi, 'ፓስትሪ')
    .replace(/Custard/gi, 'ካስታርድ')
    .replace(/Bread/gi, 'ዳቦ')
    .replace(/Cake/gi, 'ኬክ')
    .replace(/Cookie/gi, 'ኩኪ')
    .replace(/Biscuit/gi, 'ብስኩት')
    .replace(/Tart/gi, 'ታርት')
    .replace(/Pie/gi, 'ፓይ')
    .replace(/Dessert/gi, 'ጣፋጭ');
}

// Keep °C, g, kg, ml, L intact! Exact dictionary lookup first.
export function localizeStorageAm(storage: string | undefined): string | undefined {
  if (!storage) return storage;
  const trimmed = storage.trim();
  if (STORAGE_AM[trimmed]) return STORAGE_AM[trimmed];
  return trimmed
    .replace(/Airtight container/gi, 'አየር በማያስገባ ዕቃ')
    .replace(/Room temperature/gi, 'በክፍል ሙቀት')
    .replace(/Keep refrigerated/gi, 'በማቀዝቀዣ ውስጥ ያቆዩ')
    .replace(/Refrigerate/gi, 'በማቀዝቀዣ ውስጥ ያስቀምጡ')
    .replace(/Refrigerated/gi, 'በማቀዝቀዣ ውስጥ')
    .replace(/Keep chilled/gi, 'ቀዝቃዛ ቦታ ያስቀምጡ (0–5 °C)')
    .replace(/Cover surface with cling film/gi, 'ላዩን በክሊንግ ፊልም ይሸፍኑ')
    .replace(/Wrap in cling film/gi, 'በክሊንግ ፊልም ይጠቅልሉ')
    .replace(/Paper bag/gi, 'በወረቀት ከረጢት')
    .replace(/Freeze/gi, 'በፍሪዘር ያስቀምጡ')
    .replace(/frozen/gi, 'በፍሪዘር')
    .replace(/ambient/gi, 'በክፍል ሙቀት')
    .replace(/\bup to\b/gi, 'እስከ')
    .replace(/\bdays?\b/gi, 'ቀናት')
    .replace(/\bhours?\b/gi, 'ሰዓታት')
    .replace(/\bweeks?\b/gi, 'ሳምንታት')
    .replace(/\bmonths?\b/gi, 'ወራት');
}
