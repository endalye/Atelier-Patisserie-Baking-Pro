export { INGREDIENTS_OM, localizeIngredientNameOm } from './ingredientsOm';
import { TEMP_OM, TIME_OM, YIELD_OM } from './recipesMetaOm';
import { CLASSIFICATION_OM, STORAGE_OM } from './recipesClassStorageOm';
import { CMPC_TITLES_OM } from './cmpcRecipesI18n';

export const RECIPE_TITLES_OM: Record<string, string> = {
  // Core Recipes & Chapter 15 & Featured (1-87)
  'victoria-sponge': 'Keekii Isponjii Viktooriyaa Kilaasiikii (Classic Victoria Sponge)',
  'angel-food-cake': 'Keekii Adii Hanqaaquu Salphaa (Angel Food Cake)',
  'pineapple-upside-down-cake': 'Keekii Anaanaasii Garagalchamee (Pineapple Upside-Down Cake)',
  'classic-pound-cake': 'Paawundii Keekii Dhadhaa Kilaasiikii (Classic Pound Cake)',
  'coffee-cake-streusel': 'Keekii Bunaa Istiruwuselii Qarafaa Waliin (Coffee Cake with Cinnamon Streusel)',
  'wacky-cake': 'Keekii Chokoleetii Hanqaaquu fi Aannan Malee (Wacky Cake)',
  'tres-leches-cake': 'Keekii Isponjii Aannan Sadii (Tres Leches Cake)',
  'chocolate-chip-cookies': 'Kuukiisii Chiippii Chokoleetii Ameerikaa (Chocolate Chip Cookies)',
  'shortbread-fingers': 'Shoortibireedii Dhadhaa (Shortbread Fingers)',
  'oatmeal-raisin-cookies': 'Kuukiisii Ajaa fi Zabiibaa (Oatmeal Raisin Cookies)',
  'fudgy-brownies': 'Biraawunii Chokoleetii Lallaafaa (Fudgy Brownies)',
  'lemon-bars': 'Baarii Loomii (Lemon Bars)',
  'white-sandwich-bread': 'Daabboo Saandwiichii Adii Kilaasiikii (Classic White Sandwich Bread)',
  'baguette-direct': 'Baageetii Faransaayii — Mala Kallattii (Baguette, Direct Method)',
  'wholemeal-bread': 'Daabboo Qamadii Guutuu (Whole-Wheat Sandwich Bread)',
  'soft-bread-rolls': 'Daabboo Maramaa Lallaafaa (Soft Bread Rolls)',
  'cinnamon-rolls': 'Daabboo Maramaa Qarafaa (Cinnamon Rolls)',
  focaccia: 'Fokaachaa Zayita Ejersaa fi Roozmeerii (Focaccia)',
  brioche: 'Daabboo Biriyooshii Faransaayii Gabbataa (Brioche)',
  'sourdough-boule': 'Daabboo Saawerdoo Aadaa (Artisan Sourdough Bread)',
  'neapolitan-pizza-dough': 'Bukoo Piizaa Niyaapooliitaanii (Neapolitan Pizza Dough)',
  'new-york-pizza-dough': 'Bukoo Piizaa Niwuu Yoork (New York Pizza Dough)',
  'sicilian-focaccia-pizza': 'Piizaa Fokaachaa Siisiiliyaa (Sicilian Focaccia Pizza)',
  'rough-puff-pastry': 'Paaf Paastirii Ariifataa (Rough Puff Pastry)',
  croissants: 'Kiroosaantii Dhadhaa Baqqaanaa (Croissants)',
  'danish-pastry-dough': 'Bukoo Paastirii Deenishii Baqqaanaa (Danish Pastry Dough)',
  'choux-pastry': 'Paastirii Shuu (Choux Pastry / Pâte à Choux)',
  'sweet-shortcrust-pastry': 'Shoortikiraastii Paastirii Mi’aa (Sweet Shortcrust Pastry / Pâte Sucrée)',
  'creme-patissiere': 'Kireem Paatiisiyeer — Kireemii Paastirii (Crème Pâtissière)',
  'creme-anglaise': 'Kireem Aangileezi — Soosii Kaastaardii Vaaniilaa (Crème Anglaise)',
  'lemon-curd': 'Kaardii Loomii Kilaasiikii (Lemon Curd)',
  'chocolate-ganache': 'Gaanaashii Chokoleetii Gurraachaa (Dark Chocolate Ganache)',
  'italian-meringue': 'Meereengii Xaaliyaanii (Italian Meringue)',
  'swiss-meringue': 'Meereengii Siwiiz (Swiss Meringue)',
  'chocolate-mousse': 'Muusii Chokoleetii Kilaasiikii (Chocolate Mousse)',
  'panna-cotta': 'Paanaa Kootaa Vaaniilaa (Vanilla Bean Panna Cotta)',
  'creme-brulee': 'Kireem Biruulee Kilaasiikii (Classic Crème Brûlée)',
  'apple-pie': 'Paayii Poomii Kilaasiikii (Classic Apple Pie)',
  'lemon-meringue-pie': 'Paayii Meereengii Loomii (Lemon Meringue Pie)',
  'baked-cheesecake': 'Chiizkeekii Vaaniilaa Bilchaate (Baked Cheesecake)',
  'caramel-sauce': 'Soosii Kaaraameelii Kilaasiikii ykn Ashaboo Qabu (Caramel Sauce)',
  'salted-caramels': 'Kaaraameelii Ashaboo Lallaafaa (Salted Caramels)',
  'peanut-brittle': 'Biriitilii Ocholoonii Qorqorsaa (Peanut Brittle)',
  'chocolate-truffles': 'Tiraafilii Chokoleetii Gurraachaa (Chocolate Truffles)',
  'vanilla-fudge': 'Faajii Vaaniilaa Kilaasiikii (Vanilla Fudge)',
  marshmallows: 'Maarshimaaloo Vaaniilaa Mana Keessaa (Marshmallows)',
  'chocolate-bark': 'Baarkii Chokoleetii Firii fi Muduraa Gogaa (Chocolate Bark)',
  tiramisu: 'Tiraamisuu Xaaliyaanii Kilaasiikii (Tiramisu)',
  baklava: 'Baaklaavaa Firii fi Dammaa Qorqorsaa (Baklava)',
  churros: 'Chuuroosii Ispeen Sukkaara Qarafaa Waliin (Churros)',
  madeleines: 'Maadeliinii Dhadhaa fi Loomii Faransaayii (Madeleines)',
  'macarons-french': 'Maakaaroonii Almeendii Faransaayii (French Macarons)',
  cannoli: 'Kaannoolii Rikkootaa Siisiiliyaa (Cannoli)',
  'vanilla-buttercream': 'Kireemii Dhadhaa Vaaniilaa Kilaasiikii (Classic Vanilla Buttercream)',
  'blueberry-muffins': 'Maafiinii Biluubeerii Kilaasiikii (Classic Blueberry Muffins)',
  'classic-pizza-sauce': 'Soosii Piizaa Xaaliyaanii Kilaasiikii (Classic Pizza Sauce)',
  'classic-quiche-lorraine': 'Kiishii Looreen Kilaasiikii (Classic Quiche Lorraine)',
  'flaky-shortcrust-pastry': 'Shoortikiraastii Paastirii Qorqorsaa (Flaky Shortcrust Pastry)',
  'rich-chocolate-fudge-cake': 'Keekii Faajii Chokoleetii Gabbataa (Rich Chocolate Fudge Cake)',
  'creme-chantilly': 'Kireem Shaantiliyi — Kireemii Rukutame (Crème Chantilly)',
  'creme-legere': 'Kireem Leezheer — Kireemii Paastirii Salphaa (Crème Légère)',
  'creme-diplomate': 'Kireem Dippiloomaat (Crème Diplomate)',
  'creme-mousseline': 'Kireem Muusliinii — Kireemii Paastirii Dhadhaa (Crème Mousseline)',
  'creme-chiboust': 'Kireem Shibuust Meereengii Xaaliyaanii Waliin (Crème Chiboust)',
  'creme-bavaroise': 'Kireem Baavaaruwaaz (Crème Bavaroise / Bavarian Cream)',
  'creme-damande': 'Kireemii Almeendii (Crème d’Amande / Almond Cream)',
  frangipane: 'Firaanjippaanee Almeendii (Frangipane)',
  'ganache-montee': 'Gaanaash Moontee — Gaanaashii Rukutame (Ganache Montée)',
  'creme-namelaka': 'Kireem Naameelaakaa — Kireemii Chokoleetii Lallaafaa (Crème Namelaka)',
  'creme-cremeux': 'Kireem Kireemiyuu — Kireemii Chokoleetii (Crème Crémeux)',
  'creme-fraiche': 'Kireem Fireeshii — Kireemii Bulcheeffame (Crème Fraîche)',
  'mascarpone-cream': 'Kireemii Maaskaarpoonee — Kireemii Tiraamisuu (Mascarpone Cream)',
  'lemon-drizzle-cake': 'Keekii Shirooppii Loomii (Lemon Drizzle Cake)',
  'red-velvet-cake': 'Keekii Reed Veelvetii (Red Velvet Cake)',
  'gingerbread-biscuits': 'Biskuutii Mi’eessituu Jinjibila (Gingerbread Biscuits)',
  ambasha: 'Ambaashaa Ayyaanaa Itoophiyaa (Ambasha)',
  himbasha: 'Himbaashaa Mi’aa Itoophiyaa (Himbasha)',
  'gluten-free-white-sandwich-bread': 'Daabboo Saandwiichii Adii Giluuteenii Malee (Gluten-Free White Sandwich Bread)',
  'gluten-free-chocolate-cake': 'Keekii Chokoleetii Giluuteenii Malee (Gluten-Free Chocolate Cake)',
  'vegan-chocolate-cake': 'Keekii Chokoleetii Viigaanii (Vegan Chocolate Cake)',
  'pita-bread': 'Daabboo Piitaa Afuufamaa (Pita Bread)',
  'naan-bread': 'Daabboo Naanii Hindii Itittuu Waliin (Naan Bread)',
  'full-puff-pastry': 'Paaf Paastirii Guutuu Kilaasiikii (Full Puff Pastry)',

  // Expanded Breads & Pizza
  'baguette-de-tradition': 'Baageetii Aadaa Faransaayii (Baguette de Tradition)',
  batard: 'Baataard — Daabboo Boca Killee Faransaayii (Bâtard)',
  ciabatta: 'Chaabaataa — Daabboo Xaaliyaanii (Ciabatta)',
  'focaccia-barese': 'Fokaachaa Baareezee Dinnichaa fi Timaatima Waliin (Focaccia Barese)',
  'brioche-nanterre': 'Biriyooshii Naanteer — Qorqorroo Keessatti Bilchaate (Brioche Nanterre)',
  'japanese-milk-bread': 'Daabboo Aannanii Jaappaan (Japanese Milk Bread / Shokupan)',
  'pain-de-mie': 'Paan dee Mii — Daabboo Saandwiichii Lallaafaa (Pain de Mie)',
  'pain-viennois': 'Paan Viyenwaa — Daabboo Aannanii Lallaafaa (Pain Viennois)',
  bagels: 'Beegilii — Daabboo Danfamee Bilchaate (Bagels)',
  'burger-buns': 'Daabboo Bargarii Lallaafaa (Burger Buns)',
  'soft-dinner-rolls': 'Daabboo Maramaa Irbaataa Lallaafaa (Soft Dinner Rolls)',
  'milk-bread-rolls': 'Daabboo Maramaa Aannanii (Milk Bread Rolls)',
  pandesal: 'Paandeesaal — Daabboo Lallaafaa Filippiinsii (Pandesal)',
  challah: 'Daabboo Chaallaa Dhahame (Challah)',
  zopf: 'Zoopf — Daabboo Dhadhaa Dhahame Siwiizarlaand (Zopf)',
  pulla: 'Puullaa — Daabboo Koobii Fiinlaand (Pulla)',
  cozonac: 'Koozoonaak Waalnatii fi Kookoowaa Waliin (Cozonac)',
  'scali-bread': 'Daabboo Iskaalii — Saliixaan Dhahame (Scali Bread)',
  'cottage-loaf': 'Daabboo Kooteejii Ingilizii (Cottage Loaf)',
  'bloomer-loaf': 'Daabboo Biluumerii (Bloomer Loaf)',
  barmbrack: 'Baarmibiraak — Daabboo Muduraa Gogaa Ayerlaand (Barmbrack)',
  'oatmeal-bread': 'Daabboo Ajaa fi Dammaa (Oatmeal Bread)',
  'semolina-bread': 'Daabboo Seemooliinaa Saliixa Waliin (Semolina Bread)',
  'potato-bread': 'Daabboo Dinnichaa Lallaafaa (Potato Bread)',
  'anadama-bread': 'Daabboo Anaadaamaa Daakuu Boqqolloo fi Moolaasasii (Anadama Bread)',
  'multigrain-bread': 'Daabboo Midhaanii fi Sanyii Hedduu (Multigrain Bread)',
  'dark-rye-bread': 'Daabboo Raayii Gurraacha (Dark Rye Bread)',
  pumpernickel: 'Daabboo Paamperniikeelii Jarmanii (Pumpernickel)',
  vollkornbrot: 'Voolkornibroot — Daabboo Raayii Midhaan Guutuu (Vollkornbrot)',
  'whole-wheat-baguette': 'Baageetii Qamadii Guutuu (Whole Wheat Baguette)',
  'sourdough-baguette': 'Baageetii Saawerdoo (Sourdough Baguette)',
  'sourdough-rye-bread': 'Daabboo Raayii Saawerdoo (Sourdough Rye Bread / Mischbrot)',
  'pane-toscano': 'Paanee Toskaanoo — Daabboo Tuskaanii Ashaboo Malee (Pane Toscano)',
  'pane-pugliese': 'Paanee Pugliiyeezee — Daabboo Xaaliyaanii Bishaan Hedduu (Pane Pugliese)',
  'pan-de-cristal': 'Paan dee Kiristaal — Daabboo Ispeen Qorqorsaa (Pan de Cristal)',
  hallulla: 'Haaluullaa — Daabboo Battee Chiilii (Hallulla)',
  kubaneh: 'Kubaane — Daabboo Baqqaanaa Yaman (Kubaneh)',
  'bao-buns': 'Baaoo Baans — Daabboo Lallaafaa Hurkaan Bilchaate (Bao Buns)',
  'soft-pretzels': 'Pireetzelii Lallaafaa (Soft Pretzels)',
  anpan: 'Anpaan — Daabboo Jaappaan Baaqelaa Diimaan Guutame (Anpan)',
  'melon-pan': 'Meeloon Paan — Daabboo Qola Kuukiisii Qabu (Melon Pan)',
  'pineapple-buns': 'Baansii Boca Anaanaasii (Pineapple Buns / Bo Lo Bao)',
  'garlic-bread-knots': 'Daabboo Hidhaa Qullubbii Adii fi Baala Urgaa (Garlic Bread Knots)',
  'ethiopian-honey-bread': 'Daabboo Dammaa fi Aannanii Itoophiyaa (Ethiopian Honey Bread)',
  'difo-dabo': 'Difoo Daabboo — Baala Muuzii/Warqee Keessatti Bilchaate (Difo Dabo)',
  khachapuri: 'Kaachaappuurii Ajaarulii — Baaduu fi Hanqaaquu Waliin (Khachapuri)',
  'khachapuri-imeruli': 'Kaachaappuurii Imeerulii — Baaduun Guutame (Khachapuri Imeruli)',
  'turkish-pide': 'Piidee Turkii — Baaduu fi Fooniin (Turkish Pide)',
  lahmacun: 'Laahmaajuun — Daabboo Battee Foonii Haphii Turkii (Lahmacun)',
  manakish: 'Maanaaqiish — Zaa’ataarii fi Zayita Ejersaa Waliin (Manakish)',
  'taboon-bread': 'Daabboo Taabuun (Taboon Bread)',
  'soft-flour-tortillas': 'Toortillaa Daakuu Lallaafaa (Soft Flour Tortillas)',
  injera: 'Budeena — Xaafii Uumamaan Bulcheeffame (Injera)',
  'pan-pizza-dough': 'Bukoo Piizaa Saanjii Furdaa (Pan Pizza Dough)',
  'thin-crust-pizza-dough': 'Bukoo Piizaa Qola Haphii (Thin-Crust Pizza Dough)',
  calzone: 'Kaalzoonee — Piizaa Dachaafamee Guutame (Calzone)',
  'pizza-bianca': 'Piizaa Biyaankaa — Piizaa Adii Roomaa (Pizza Bianca)',
  'detroit-style-pizza': 'Piizaa Akka Diitirooyit (Detroit-Style Pizza)',
  'grandma-pie': 'Giraandmaa Paayii — Piizaa Iskuweerii Haphii (Grandma Pie)',
  'pizza-fritta': 'Piizaa Firiittaa — Piizaa Niyaapooliitaanii Waadame (Pizza Fritta)',
  'pizza-margherita': 'Piizaa Maargeritaa Kilaasiikii (Pizza Margherita)',
  'pizza-marinara': 'Piizaa Maariinaaraa Qullubbii Adii fi Oorigaanoo Waliin (Pizza Marinara)',
  stromboli: 'Istiroomboolii — Daabboo Piizaa Marame (Stromboli)',
  'pizza-capricciosa': 'Piizaa Kaapirichoozaa Waakkii fi Aartichookii Waliin (Pizza Capricciosa)',
  'pizza-diavola': 'Piizaa Diyaavoolaa Saalaamii Gubaa Waliin (Pizza Diavola)',
  'pizza-puttanesca': 'Piizaa Puuttaaneeskaa Ejersaa fi Keepsarii Waliin (Pizza Puttanesca)',
  'pizza-quattro-formaggi': 'Piizaa Kuwaatiroo Formaajii — Baaduu Afurii (Pizza Quattro Formaggi)',
  'pizza-boscaiola': 'Piizaa Boskaayoolaa Waakkii fi Sooseejii Waliin (Pizza Boscaiola)',
  'sausage-and-kale-pizza': 'Piizaa Sooseejii fi Raafuu (Sausage and Kale Pizza)',
  'pizza-al-taglio': 'Piizaa Al Taaliyoo — Piizaa Iskuweerii Roomaa (Pizza al Taglio)',
  'pizza-funghi': 'Piizaa Fuungii — Piizaa Waakkii (Pizza Funghi)',
  'pizza-prosciutto-e-rucola': 'Piizaa Pirooshuutoo fi Rookeetii (Pizza Prosciutto e Rucola)',
  'focaccia-sandwich': 'Saandwiichii Fokaachaa (Focaccia Sandwich / Schiacciata)',
  pizzette: 'Piizeetee — Piizaa Xixiqqoo Afeerrii (Pizzette)',
  'mushroom-truffle-pizza': 'Piizaa Waakkii fi Zayita Tiraafilii (Mushroom Truffle Pizza)',
  'pizza-salsiccia-e-friarielli': 'Piizaa Saalsichaa fi Firiyaariyeelii (Pizza Salsiccia e Friarielli)',
  pissaladiere: 'Piisaalaadiyeer Shunkurtii Akaawamee fi Ejersaa Waliin (Pissaladière)',

  // Expanded Cakes & Dietary
  'almond-flour-cookies': 'Kuukiisii Daakuu Almeendii Giluuteenii Malee (Almond Flour Cookies)',
  'vegan-banana-bread': 'Daabboo/Keekii Muuzii Viigaanii (Vegan Banana Bread)',
  'dairy-free-scones': 'Iskoonsii Aannan Malee (Dairy-Free Scones)',
  'pao-de-queijo': 'Paaoo dee Keezhoo — Daabboo Baaduu Biraaziil (Pão de Queijo)',
  'orange-polenta-cake': 'Keekii Burtukaanaa fi Pooleentaa (Orange Polenta Cake)',
  'lemon-polenta-cake': 'Keekii Loomii fi Pooleentaa (Lemon Polenta Cake)',
  'torta-caprese': 'Toortaa Kaapireezee — Keekii Chokoleetii fi Almeendii (Torta Caprese)',
  'flourless-chocolate-cake': 'Keekii Chokoleetii Daakuu Malee (Flourless Chocolate Cake)',
  'almond-and-orange-cake': 'Keekii Almeendii fi Burtukaana Guutuu (Almond and Orange Cake)',
  'carrot-cake': 'Keekii Kaarootaa Uwwisa Kireem Chiizii Waliin (Carrot Cake)',
  'coffee-walnut-cake': 'Keekii Bunaa fi Waalnatii (Coffee Walnut Cake)',
  'banana-cake': 'Keekii Muuzii Lallaafaa (Banana Cake)',
  'swiss-roll': 'Siwiiz Roolii Jaamii fi Kireemii Waliin (Swiss Roll)',
  'rich-fruit-cake': 'Keekii Muduraa Gogaa Gabbataa (Rich Fruit Cake)',
  'black-forest-cake': 'Keekii Bilaak Foorestii Cheerii fi Kireemii Waliin (Black Forest Cake)',
  'opera-cake': 'Keekii Oopperaa Faransaayii Bunaa fi Gaanaashii Waliin (Opera Cake)',
  'hummingbird-cake': 'Keekii Haamingibardi Muuzii, Anaanaasii fi Piikaanii Waliin (Hummingbird Cake)',
  'tiramisu-cake': 'Keekii Baqqaanii Tiraamisuu (Tiramisu Cake)',
  'battenberg-cake': 'Keekii Baatenbergii Maarsippaanii Waliin (Battenberg Cake)',
  'sacher-torte': 'Zaakhar Toortee — Chokoleetii fi Apiriikootii Oostiiriyaa (Sacher Torte)',
  'madeira-cake': 'Keekii Maadeyiraa Loomii Waliin (Madeira Cake)',
  'coconut-cake': 'Keekii Kookonaatii Kireemaawaa (Coconut Cake)',
  'pistachio-cake': 'Keekii Piistaachiyoo (Pistachio Cake)',
  'japanese-cotton-cheesecake': 'Chiizkeekii Kootan Lallaafaa Jaappaan (Japanese Cotton Cheesecake)',
  'simnel-cake': 'Keekii Simneelii Maarsippaanii fi Muduraa Waliin (Simnel Cake)',
  lamingtons: 'Laamingitan Chokoleetii fi Kookonaatii Waliin (Lamingtons)',
  'gateau-basque': 'Gaatoo Baaskii — Kireemii Paastiriin Guutame (Gâteau Basque)',
  'lemon-olive-oil-cake': 'Keekii Loomii fi Zayita Ejersaa (Lemon Olive Oil Cake)',
  'dobos-torte': 'Dooboosh Toortee — Keekii Baqqaanii Kaaraameelii Haangaarii (Dobos Torte)',
  kladdkaka: 'Kilaadkaakaa — Keekii Chokoleetii Lallaafaa Siwiidin (Kladdkaka)',
  'devils-food-cake': 'Keekii Chokoleetii Gurraachaa Deviils Fuud (Devil’s Food Cake)',
  'coconut-and-lime-cake': 'Keekii Kookonaatii fi Loomii Magariisaa (Coconut and Lime Cake)',
  prinsesstarta: 'Pirinsesitoortaa — Keekii Giiftii Siwiidin (Prinsesstårta)',
  'marble-cake': 'Keekii Maarbilii — Vaaniilaa fi Chokoleetii (Marble Cake)',
  'chiffon-cake': 'Keekii Shifoonii Salphaa (Chiffon Cake)',
  'boston-cream-pie': 'Booston Kireem Paayii Kaastaardii fi Gaanaashii Waliin (Boston Cream Pie)',
  'caramel-layer-cake': 'Keekii Baqqaanii Kaaraameelii (Caramel Layer Cake)',
  'pecan-layer-cake': 'Keekii Baqqaanii Piikaanii (Pecan Layer Cake)',
  'parsnip-and-maple-cake': 'Keekii Paarsiniipii fi Shirooppii Meeplii (Parsnip and Maple Cake)',
  'guinness-chocolate-cake': 'Keekii Maaltii Gurraachaa fi Chokoleetii (Guinness Chocolate Cake)',
  'genoise-sponge': 'Isponjii Jeenwaazii Faransaayii Kilaasiikii (Génoise Sponge)',
  'gateau-moka': 'Gaatoo Mookaa — Keekii Kireemii Dhadhaa Bunaa (Gâteau Moka)',
  'strawberry-shortcake': 'Shoortikeekii Istirooberii Jaappaan (Strawberry Shortcake)',
  'chocolate-orange-cake': 'Keekii Chokoleetii fi Burtukaanaa (Chocolate Orange Cake)',
  'walnut-cake': 'Keekii Waalnatii Kilaasiikii (Walnut Cake)',
  'beetroot-chocolate-cake': 'Keekii Hidda Diimaa fi Chokoleetii (Beetroot Chocolate Cake)',
  'hazelnut-cake': 'Keekii Heezilnaatii (Hazelnut Cake / Torta di Nocciole)',
  'white-chocolate-mud-cake': 'Keekii Chokoleetii Adii Furdaa (White Chocolate Mud Cake)',
  'banana-and-walnut-loaf': 'Keekii Qorqorroo Muuzii fi Waalnatii (Banana and Walnut Loaf)',
  'blackberry-and-apple-cake': 'Keekii Bilaakibeerii fi Poomii (Blackberry and Apple Cake)',
  'pear-and-almond-cake': 'Keekii Piirsii fi Almeendii (Pear and Almond Cake)',
  sernik: 'Seerniik — Chiizkeekii Bilchaate Poolaand (Sernik)',
  bienenstich: 'Biinenishtish — Keekii Almeendii fi Dammaa Jarmanii (Bienenstich)',
  'bran-muffins': 'Maafiinii Qola Qamadii fi Dammaa (Bran Muffins)',
  'classic-scones': 'Iskoonsii Dhadhaa Ingilizii Kilaasiikii (Classic Scones)',
  'cheese-and-herb-scones': 'Iskoonsii Baaduu fi Baala Urgaa (Cheese and Herb Scones)',
  'irish-soda-bread': 'Daabboo Soodaa Ayerlaand Baatermiilkii Waliin (Irish Soda Bread)',
  'soda-farls': 'Soodaa Faarls — Daabboo Eelee Irratti Bilchaate (Soda Farls)',
  cornbread: 'Daabboo Boqqolloo Saanjii Sibiilaa Keessatti (Skillet Cornbread)',
  'savoury-cheese-and-chive-muffins': 'Maafiinii Ashaboo Qabu Baaduu fi Chaaivii Waliin (Savoury Cheese and Chive Muffins)',
  'yorkshire-puddings': 'Yoorkishayer Puudiingii (Yorkshire Puddings)',

  // Expanded Pastry & Cookies
  eclairs: 'Ekleerii Kireemii Paastirii fi Chokoleetii Waliin (Éclairs)',
  'filo-apple-cigars': 'Maramaa Fiiloo Poomii fi Qarafaa Qorqorsaa (Filo Apple Cigars)',
  palmiers: 'Paalmiyeerii Paaf Paastirii fi Sukkaara Waliin (Palmiers)',
  'hazelnut-and-chocolate-palmiers': 'Paalmiyeerii Heezilnaatii fi Chokoleetii (Hazelnut and Chocolate Palmiers)',
  'kouign-amann': 'Kuwiiñ-Amaan — Paastirii Dhadhaa Kaaraameelayiz Baqqaanaa (Kouign-Amann)',
  caneles: 'Kaanelee dee Boordoo Vaaniilaa fi Raamii Waliin (Canelés de Bordeaux)',
  'croissant-aux-amandes': 'Kiroosaantii Almeendii Firaanjippaanee Waliin (Croissant aux Amandes)',
  'mille-feuille': 'Miil-Feeyi / Naappooliyoon Kireemii Dippiloomaatii Waliin (Mille-Feuille)',
  'paris-brest': 'Paariis-Bireest Kireemii Muusliinii Piraaliinii Waliin (Paris-Brest)',
  'apple-strudel': 'Ishturuudelii Poomii Oostiiriyaa (Apple Strudel)',
  beignets: 'Beenyiyee — Bukoo Waadamee Sukkaara Daakuu Waliin (Beignets)',
  'vol-au-vent': 'Vool-oo-Vaan — Qola Paaf Paastirii Duwwaa (Vol-au-Vent)',
  croquembouche: 'Kirookembush — Masaraa Piroofiitaroolii Kaaraameelii (Croquembouche)',
  'choux-swans': 'Paastirii Shuu Boca Daakiyyee Kireemii Waliin (Choux Swans)',
  'puits-damour': 'Puwii Daamuur Kireemii Shibuustii Kaaraameelayiz Waliin (Puits d’Amour)',
  'bichon-au-citron': 'Biishoon oo Siitiroon Kaardii Loomii Waliin (Bichon au Citron)',
  'chaussons-aux-pommes': 'Shoosoon oo Poom — Paastirii Poomii Baqqaanaa (Chaussons aux Pommes)',
  cornetti: 'Korneetii — Kiroosaantii Sitiraasii Xaaliyaanii (Cornetti)',
  sfogliatelle: 'Isfoliyaateellee Riichii — Paastirii Rikkootaan Guutame (Sfogliatelle Ricce)',
  'apple-galette': 'Gaaleetii Poomii Aadaa (Apple Galette)',
  'tarte-aux-pommes': 'Taartii Poomii Faransaayii Kilaasiikii (Tarte aux Pommes)',
  friands: 'Firiyaandii Dhadhaa Booraa’aa, Almeendii fi Beerii Waliin (Friands)',
  'cream-puffs': 'Kireem Paafii (Cream Puffs / Choux à la Crème)',
  'danish-braid': 'Paastirii Deenishii Dhahame Kaastaardii fi Firii Waliin (Danish Braid)',
  'vanilla-slice': 'Vaaniilaa Silaayis — Paaf Paastirii Kaastaardii (Vanilla Slice)',
  'fondant-fancies': 'Foondaant Faansiis — Keekii Xixiqqoo Sukkaaraan Uwwifame (Fondant Fancies)',
  'mini-fruit-tarts': 'Taartii Muduraa Xixiqqoo Kireemii Paastirii Waliin (Mini Fruit Tarts)',
  'puff-pastry-pinwheels': 'Piinwiilii Paaf Paastirii (Puff Pastry Pinwheels)',
  'strawberry-tartlets': 'Taartileetii Istirooberii Haaraa (Strawberry Tartlets)',
  'chocolate-tartlets': 'Taartileetii Gaanaashii Chokoleetii Gurraachaa (Chocolate Tartlets)',
  'pear-frangipane-tart': 'Taartii Piirsii fi Firaanjippaanee (Pear Frangipane Tart / Bourdaloue)',
  'galette-des-rois': 'Gaaleet dee Ruwaa — Paaf Paastirii Moototaa (Galette des Rois)',
  pithiviers: 'Piitiiviyeerii — Kireemii Almeendiin Guutame (Pithiviers)',
  'cheese-straws': 'Ulee Baaduu Paaf Paastirii Qorqorsaa (Cheese Straws)',
  gougeres: 'Guuzheerii — Paastirii Shuu Baaduu Giruuyeerii (Gougères)',
  'pain-au-chocolat': 'Paan oo Shokolaa — Paastirii Chokoleetiin Keessatti Marame (Pain au Chocolat)',
  'pain-aux-raisins': 'Paan oo Reezaan — Maramaa Kaastaardii fi Zabiibaa (Pain aux Raisins)',
  'chelsea-buns': 'Cheelsii Baans Qarafaa fi Zabiiba Xixiqqoo Waliin (Chelsea Buns)',
  'yeast-doughnuts': 'Doonaatii Raacitii Waadamee Lallaafaa (Yeast Doughnuts)',
  'custard-danish-pinwheels': 'Piinwiilii Deenishii Kaastaardii (Custard Danish Pinwheels)',
  cruffins: 'Kiraafiinii — Kiroosaantii Qorqorroo Maafiiniitti Bilchaate (Cruffins)',
  kanelbullar: 'Kaaneelbullaar — Maramaa Qarafaa fi Koobii Siwiidin (Kanelbullar)',
  'almond-biscotti': 'Biiskootii Almeendii Qorqorsaa (Almond Biscotti / Cantucci)',
  'coconut-macaroons': 'Maakaaruunii Kookonaatii Qorqorsaa (Coconut Macaroons)',
  blondies: 'Biloondii Dhadhaa Booraa’aa fi Chokoleetii Adii Waliin (Blondies)',
  flapjacks: 'Filaapijaakii — Baarii Ajaa, Dhadhaa fi Shirooppii (Flapjacks)',
  snickerdoodles: 'Isniikerduudilsii — Kuukiisii Qarafaa fi Sukkaaraa (Snickerdoodles)',
  'thumbprint-cookies': 'Kuukiisii Jaamii Taambipiriintii (Thumbprint Cookies)',
  'linzer-cookies': 'Kuukiisii Liinzerii Heezilnaatii fi Jaamii Raasibeerii Waliin (Linzer Cookies)',
  'chocolate-chip-cookie-bars': 'Baarii Kuukiisii Chiippii Chokoleetii (Chocolate Chip Cookie Bars)',
  'brown-butter-chocolate-chip-cookies': 'Kuukiisii Chiippii Chokoleetii Dhadhaa Booraa’aa (Brown Butter Chocolate Chip Cookies)',
  'pistachio-and-cranberry-cookies': 'Kuukiisii Piistaachiyoo fi Kiraanbeerii (Pistachio and Cranberry Cookies)',
  'date-bars': 'Baarii Teemiraa fi Ajaa (Date Bars)',
  'coconut-snowballs': 'Kubbaa Cabbi Kookonaatii fi Almeendii (Coconut Snowballs)',
  alfajores: 'Alfaahoorees — Biskuutii Duulsee dee Leecheen Guutame (Alfajores)',
  'anzac-biscuits': 'Biskuutii Anzaak Ajaa fi Kookonaatii Waliin (Anzac Biscuits)',
  'viennese-whirls': 'Viyeeniiz Wiirlsii Kireemii Dhadhaa fi Jaamii Waliin (Viennese Whirls)',
  'whoopie-pies': 'Wuuppii Paayii Chokoleetii fi Kireemii Maarshimaaloo Waliin (Whoopie Pies)',
  tuiles: 'Tuwiilii — Biskuutii Almeendii Haphii Qorqorsaa (Tuiles)',
  florentines: 'Filooreentiinii Almeendii Kaaraameelii fi Chokoleetii Waliin (Florentines)',
  'empire-biscuits': 'Biskuutii Impaayerii Iskootlaand (Empire Biscuits)',
  'jam-sandwich-biscuits': 'Biskuutii Saandwiichii Jaamii (Jam Sandwich Biscuits)',
  'coconut-and-raspberry-slices': 'Muraa Kookonaatii fi Raasibeerii (Coconut and Raspberry Slices)',
  'rocky-road': 'Rookii Rood — Chokoleetii, Maarshimaaloo fi Biskuutii (Rocky Road)',
  'peanut-butter-cookies': 'Kuukiisii Dhadhaa Ocholoonii (Peanut Butter Cookies)',
  'chocolate-crinkle-cookies': 'Kuukiisii Chokoleetii Dho’aa (Chocolate Crinkle Cookies)',
  'millionaires-shortbread': 'Shoortibireedii Miliyooneraa Kaaraameelii fi Chokoleetii Waliin (Millionaire’s Shortbread)',
  stroopwafels: 'Istiroopwaafilii — Biskuutii Waafilii Kaaraameelii Hoolaand (Stroopwafels)',
  speculoos: 'Ispeekuloosii — Biskuutii Mi’eessituu Beeljiyam (Speculoos)',
  'molasses-crinkle-cookies': 'Kuukiisii Moolaasasii fi Jinjibila (Molasses Crinkle Cookies)',
  'chocolate-dipped-shortbread-fingers': 'Quba Shoortibireedii Chokoleetiitti Cuuphame (Chocolate-Dipped Shortbread Fingers)',
  'hazelnut-biscotti': 'Biiskootii Heezilnaatii Akaawamee fi Chokoleetii (Hazelnut Biscotti)',
  'coconut-chocolate-bars': 'Baarii Kookonaatii Chokoleetiin Uwwifame (Coconut Chocolate Bars)',
  'lemon-shortbread': 'Biskuutii Shoortibireedii Loomii (Lemon Shortbread)',
  'cherry-and-almond-bars': 'Baarii Cheerii fi Almeendii Firaanjippaanee (Cherry and Almond Bars)',
  'black-and-white-cookies': 'Kuukiisii Gurraachaa fi Adii Niwuu Yoork (Black and White Cookies)',
  'hermit-cookies': 'Kuukiisii Hermiit Mi’eessituu fi Muduraa Gogaa Waliin (Hermit Cookies)',
  'peppermint-bark-cookies': 'Kuukiisii Chokoleetii fi Naanaa (Peppermint Bark Cookies)',
  'cardamom-shortbread': 'Biskuutii Shoortibireedii Koobii (Cardamom Shortbread)',
  'matcha-white-chocolate-cookies': 'Kuukiisii Maachaa fi Chokoleetii Adii (Matcha White Chocolate Cookies)',
  'maple-pecan-cookies': 'Kuukiisii Shirooppii Meeplii fi Piikaanii (Maple Pecan Cookies)',
  'chocolate-oat-cookies': 'Kuukiisii Ajaa fi Kookoowaa (Chocolate Oat Cookies)',
  'lemon-ricotta-cookies': 'Kuukiisii Loomii fi Rikkootaa Lallaafaa (Lemon Ricotta Cookies)',
  'brown-sugar-shortbread': 'Shoortibireedii Sukkaara Booraa (Brown Sugar Shortbread)',
  'fruit-and-nut-cookies': 'Kuukiisii Muduraa Gogaa fi Firii (Fruit and Nut Cookies)',
  'chocolate-fudge-bars': 'Baarii Faajii Chokoleetii Gabbataa (Chocolate Fudge Bars)',
  'coconut-and-lime-bars': 'Baarii Kookonaatii fi Loomii Magariisaa (Coconut and Lime Bars)',
  maamoul: 'Maa’muul — Biskuutii Seemooliinaa Teemira ykn Firiin Guutame (Maamoul)',
  ghraybeh: 'Guraayibaa — Biskuutii Dhadhaa Baqee fi Piistaachiyoo (Ghraybeh)',
  rugelach: 'Ruugelaakh — Bukoo Kireem Chiizii fi Firii Waliin (Rugelach)',
  hamantaschen: 'Haamaantaashen — Paastirii Rog-sadee Jaamiin Guutame (Hamantaschen)',
  brookie: 'Biruukii — Walitti Makaa Biraawunii fi Kuukiisii (Brookie)',

  // Expanded Pies, Desserts & Confections
  'steak-pie': 'Paayii Foon Loonii Bilchaate (Steak Pie)',
  'sausage-rolls': 'Maramaa Sooseejii Paaf Paastiriin Marame (Sausage Rolls)',
  'lemon-tart': 'Taartii Loomii Faransaayii (Lemon Tart / Tarte au Citron)',
  'chocolate-tart': 'Taartii Chokoleetii Gurraachaa (Chocolate Tart / Tarte au Chocolat)',
  'spinach-and-feta-filo-pie': 'Paayii Fiiloo Ispiinaachii fi Baaduu Feetaa (Spinach and Feta Filo Pie)',
  'tarte-tatin': 'Taartee Taataan — Taartii Poomii Kaaraameelayiz Garagalchamee (Tarte Tatin)',
  'pecan-pie': 'Paayii Kaaraameelii Firii Piikaanii (Pecan Pie)',
  'key-lime-pie': 'Kii Laayim Paayii (Key Lime Pie)',
  'treacle-tart': 'Tiriikil Taart — Taartii Shirooppii Warqii (Treacle Tart)',
  empanadas: 'Impaanaadaasii — Foon ykn Baaduun Guutame (Empanadas)',
  spanakopita: 'Ispaanaakoopiitaa — Rog-sadee Ispiinaachii Fiiloo Giriik (Spanakopita)',
  samosas: 'Sambuusaa Dinnicha Mi’eessituu fi Atara Waliin (Samosas)',
  'cornish-pasty': 'Koornish Paastii — Paastirii Foonii fi Kuduraa (Cornish Pasty)',
  'cheese-and-onion-pasties': 'Paastii Baaduu fi Shunkurtii Qorqorsaa (Cheese and Onion Pasties)',
  'pigs-in-blankets': 'Sooseejii Paaf Paastiriin Marame (Pigs in Blankets)',
  'tarte-au-citron-meringuee': 'Taartii Meereengii Loomii (Tarte au Citron Meringuée)',
  'raspberry-tart': 'Taartii Raasibeerii fi Kireemii Paastirii (Raspberry Tart)',
  'cheese-and-bacon-turnovers': 'Taarnoovarii Baaduu fi Foonii (Cheese and Bacon Turnovers)',
  'sausage-plait': 'Paaf Paastirii Sooseejii Dhahame (Sausage Plait)',
  'spinach-and-ricotta-rolls': 'Maramaa Paastirii Ispiinaachii fi Rikkootaa (Spinach and Ricotta Rolls)',
  arancini: 'Araanchiini — Kubbaa Ruuzii Xaaliyaanii Guutamee Waadame (Arancini)',
  'tarte-au-sucre': 'Taart oo Sukree — Taartii Sukkaara Booraa fi Kireemii (Tarte au Sucre)',
  borek: 'Booreek — Paastirii Baaduu fi Ispiinaachii Marame (Borek)',
  'sticky-toffee-pudding': 'Istiikii Toofii Puudiingii Soosii Toofii Ho’aa Waliin (Sticky Toffee Pudding)',
  'creme-caramel': 'Kireem Kaaraameel Kilaasiikii (Crème Caramel)',
  'bread-and-butter-pudding': 'Puudiingii Biriyooshii fi Dhadhaa Kaastaardii Waliin (Bread and Butter Pudding)',
  'apple-crumble': 'Kiraambilii Poomii fi Ajaa (Apple Crumble)',
  'no-bake-cheesecake': 'Chiizkeekii Vaaniilaa fi Beerii Bilcheessuu Malee (No-Bake Cheesecake)',
  clafoutis: 'Kilaafuutiis — Kaastaardii Cheerii Bilchaate Faransaayii (Clafoutis)',
  'chocolate-fondant': 'Chokoleetii Foondaant — Keekii Gidduun Dhangala’u (Chocolate Fondant / Lava Cake)',
  'lemon-posset': 'Pooseetii Loomii Kireemaawaa Qabbanaa’aa (Lemon Posset)',
  'rice-pudding': 'Puudiingii Ruuzii Kilaasiikii Qarafaa fi Vaaniilaa Waliin (Rice Pudding)',
  'floating-islands': 'Odoloota Bololi’an (Floating Islands / Île Flottante)',
  'chocolate-marquise': 'Maarkiizii Chokoleetii Qabbanaa’aa (Chocolate Marquise)',
  'peach-melba': 'Piichii Meelbaa — Piichii, Ayiskiriimii fi Soosii Raasibeerii (Peach Melba)',
  'mango-sticky-rice': 'Maangoo fi Ruuzii Wal-qabataa Aannan Kookonaatii Waliin (Mango Sticky Rice)',
  'chocolate-budino': 'Buudiinoo Chokoleetii Xaaliyaanii (Chocolate Budino)',
  'butterscotch-pudding': 'Puudiingii Baatersikoochii Sukkaara Booraa (Butterscotch Pudding)',
  'coffee-panna-cotta': 'Paanaa Kootaa Bunaa Ispiireesoo (Coffee Panna Cotta)',
  'peach-cobbler': 'Koobilarii Piichii Mi’eessituu Qabu (Peach Cobbler)',
  'banana-pudding': 'Puudiingii Muuzii Kaastaardii fi Biskuutii Waliin (Banana Pudding)',
  'chocolate-pot-de-creme': 'Poo dee Kireem Chokoleetii Lallaafaa (Chocolate Pot de Crème)',
  'blueberry-clafoutis': 'Kilaafuutiis Biluubeerii (Blueberry Clafoutis)',
  'pouding-chomeur': 'Puudiingii Shoomeer — Puudiingii Shirooppii Meeplii (Pouding Chômeur)',
  pavlova: 'Paaviloovaa — Meereengii Qorqorsaa Kireemii fi Muduraa Waliin (Pavlova)',
  'eton-mess': 'Iitan Mees — Meereengii, Istirooberii fi Kireemii (Eton Mess)',
  'banoffee-pie': 'Baanoofii Paayii — Muuzii, Kaaraameelii fi Kireemii (Banoffee Pie)',
  'chocolate-souffle': 'Suuflee Chokoleetii Ho’aa (Chocolate Soufflé)',
  profiteroles: 'Piroofiitaroolii Ayiskiriimii fi Soosii Chokoleetii Waliin (Profiteroles)',
  'treacle-sponge-pudding': 'Puudiingii Isponjii Shirooppii Warqii Hurkaan Bilchaate (Treacle Sponge Pudding)',
  semifreddo: 'Seemifireedoo Dammaa fi Piraaliinii Almeendii Waliin (Semifreddo)',
  zabaglione: 'Zaabaaliyoonee — Kireemii Hanqaaquu Xaaliyaanii Ho’aa Rukutame (Zabaglione)',
  'poached-pears-in-red-wine': 'Piirsii Mi’eessituu fi Cuunfaa Wayinii Keessatti Bilchaate (Poached Pears in Red Wine)',
  'summer-pudding': 'Puudiingii Beerii Bonaa (Summer Pudding)',
  'rum-baba': 'Baabaa oo Raam — Keekii Shirooppiin Jiidhame Kireemii Waliin (Rum Baba / Baba au Rhum)',
  'mango-cheesecake': 'Chiizkeekii Maangoo (Mango Cheesecake)',
  'lemon-syllabub': 'Siilaabaabii Loomii — Kireemii Rukutame (Lemon Syllabub)',
  'coeur-a-la-creme': 'Keer a laa Kireem — Baaduu Haaraa fi Kireemii Waliin (Coeur à la Crème)',
  'baked-ricotta-cheesecake': 'Chiizkeekii Rikkootaa Bilchaate Xaaliyaanii (Baked Ricotta Cheesecake)',
  'apple-charlotte': 'Shaarlootii Poomii Biriyooshii Akaawame Waliin (Apple Charlotte)',
  'chocolate-bread-and-butter-pudding': 'Puudiingii Daabboo fi Dhadhaa Chokoleetii (Chocolate Bread and Butter Pudding)',
  'rhubarb-crumble': 'Kiraambilii Ruubaarbii fi Jinjibila (Rhubarb Crumble)',
  'mango-sorbet': 'Soorbeetii Maangoo Aannan Malee (Mango Sorbet)',
  'vanilla-ice-cream': 'Ayiskiriimii Kaastaardii Vaaniilaa Faransaayii Kilaasiikii (Vanilla Ice Cream)',
  'chocolate-semifreddo': 'Seemifireedoo Chokoleetii Gurraachaa (Chocolate Semifreddo)',
  'baked-alaska': 'Beekd Alaaskaa Meereengii Gubame Waliin (Baked Alaska)',
  flan: 'Filaan Kaaraameelii Ispeen (Flan)',
  brigadeiros: 'Birigaadeyiroos — Tiraafilii Chokoleetii Biraaziil (Brigadeiros)',
  loukoumades: 'Luukuumaades — Doonaatii Dammaa fi Waalnatii Giriik (Loukoumades)',
  'cream-cheese-frosting': 'Uwwisa Kireem Chiizii Kilaasiikii (Cream Cheese Frosting)',
  'apricot-glaze': 'Dibata Apiriikootii Calaqqisaa (Apricot Glaze / Nappage)',
  'chocolate-glaze': 'Dibata Chokoleetii Calaqqisaa Dhangala’u (Chocolate Glaze)',
  'salted-caramel-sauce': 'Soosii Kaaraameelii Ashaboo Qabu (Salted Caramel Sauce)',
  'dulce-de-leche': 'Duulsee dee Leechee — Kaaraameelii Aannanii (Dulce de Leche)',
  'beurre-noisette': 'Beer Nuwaazeet — Dhadhaa Booraa’aa Akaawame (Beurre Noisette / Brown Butter)',
  'caramel-syrup': 'Shirooppii Kaaraameelii Mi’eessuuf Oolu (Caramel Syrup)',
  'kirsch-syrup': 'Shirooppii Keekii Isponjii Jiisuuf Oolu (Kirsch Syrup)',
  'toasted-breadcrumbs': 'Caccabaa Daabboo Dhadhaan Akaawame (Toasted Breadcrumbs)',
  'stabilized-whipped-cream': 'Kireemii Rukutame Jeelaatiiniin Jabeeffame (Stabilized Whipped Cream)',
  'mirror-glaze': 'Dibata Daawwitii Calaqqisaa (Mirror Glaze / Glaçage Miroir)',
  'chocolate-decorations': 'Miidhagsituu Chokoleetii Ho’a Walqixxeeffame (Chocolate Decorations)',
  craquelin: 'Kiraakeeliin — Uwwisa Qorqorsaa Paastirii Shuuf (Craquelin)',
  praline: 'Paastaa Piraaliinii Almeendii fi Heezilnaatii (Praline Paste)',
  'streusel-topping': 'Istiruwuselii Dhadhaa fi Sukkaaraa Qorqorsaa (Streusel Topping)',
  'pistachio-paste': 'Paastaa Piistaachiyoo Qulqulluu (Pistachio Paste)',
  'caramelised-white-chocolate': 'Chokoleetii Adii Kaaraameelayiz Ta’e (Caramelised White Chocolate)',
  'tahini-halva': 'Halwaa Taahiinii Saliixaa (Tahini Halva)',
  'turkish-delight': 'Turkiish Dilaayit — Lookuumii Wardii fi Piistaachiyoo Waliin (Turkish Delight)',
  nougat: 'Nuugaat dee Moonteelimaar Dammaa fi Almeendii Waliin (Nougat de Montélimar)',
  'dabo-kolo': 'Daabboo Qolloo — Qolloo Mi’eessituu Qorqorsaa Itoophiyaa (Dabo Kolo)',
  'pastel-de-nata': 'Paasteel dee Naataa — Taartii Kaastaardii Poorchugaal (Pastel de Nata)',
  'gulab-jamun': 'Gulaab Jaamun — Mi’eessituu Hindii Shirooppii Koobii Keessatti (Gulab Jamun)',
  melktert: 'Melkiteert — Taartii Aannanii fi Qarafaa Afrikaa Kibbaa (Melktert)',
  poffertjes: 'Poofertiyeesii — Paankeekii Xixiqqoo Hoolaand (Poffertjes)',
  kolache: 'Kolaachii — Paastirii Cheek Muduraa fi Baaduun Guutame (Kolache)',
  medovik: 'Meedooviik — Keekii Dammaa Baqqaanii Hedduu Raashiyaa (Medovik)',
  qatayef: 'Qaataayeef — Paankeekii Kireemii ykn Firiin Guutame (Qatayef)',
  ...CMPC_TITLES_OM,
};

// Strictly preserve international metric units (g, kg, ml, L) for Afaan Oromo culinary training.
const UNIT_OM: Record<string, string> = {
  g: 'g',
  kg: 'kg',
  ml: 'ml',
  L: 'L',
  l: 'L',
  rings: 'marsaalee',
  pod: 'firii',
  sheets: 'baala',
  croissants: 'kiroosaantii (croissants)',
  nuts: 'firii',
  sausages: 'sooseejii (sausages)',
  peaches: 'piichii (peaches)',
  pears: 'piirsii (pears)',
  cloves: 'firii',
  eggs: 'hanqaaquu',
  large: 'guddaa',
  pcs: 'muraa',
  piece: 'muraa',
  pieces: 'muraa',
  sprigs: 'damee',
  pinch: 'hamma quba lamaa',
  'to taste': 'akka dhandhamaatti',
};

export function localizeUnitOm(unit: string): string {
  return UNIT_OM[unit] || UNIT_OM[unit.toLowerCase()] || unit;
}

// Keep °C and °F intact! Exact dictionary lookup first, safe fallback second.
export function localizeTempOm(temp: string): string {
  const trimmed = temp.trim();
  if (TEMP_OM[trimmed]) return TEMP_OM[trimmed];
  return trimmed
    .replace(/Room temperature/gi, 'Ho’a kutaa')
    .replace(/No bake \(chilled\)/gi, 'Bilcheessuu malee (qabbanaa’aa)')
    .replace(/No bake/gi, 'Bilcheessuu malee')
    .replace(/Chilled/gi, 'Kan qabbanaa’e')
    .replace(/Stovetop/gi, 'Gubbaa ibiddaa')
    .replace(/with steam/gi, 'hurka (steam) waliin')
    .replace(/steam/gi, 'hurka (steam)')
    .replace(/water bath/gi, 'dhiqaa bishaan ho’aa (water bath)')
    .replace(/bain-marie/gi, 'danfaa bishaanii (bain-marie)')
    .replace(/then/gi, 'sana booda')
    .replace(/Fry/gi, 'Waaduu');
}

export function localizeTimeOm(time: string): string {
  const trimmed = time.trim();
  if (TIME_OM[trimmed]) return TIME_OM[trimmed];
  return trimmed
    .replace(/baking \+ cooling/gi, 'bilcheessuu + qabbaneessuu')
    .replace(/\bminutes?\b/gi, 'daqiiqaa')
    .replace(/\bmin\b/gi, 'daqiiqaa')
    .replace(/\bhours?\b/gi, 'sa’aatii')
    .replace(/\bhrs?\b/gi, 'sa’aatii')
    .replace(/\bh\b/gi, 'sa’aatii')
    .replace(/\bsec\b/gi, 'sekondii')
    .replace(/\bdays?\b/gi, 'guyyaa')
    .replace(/\bweeks?\b/gi, 'torban')
    .replace(/\bmonths?\b/gi, 'ji’a')
    .replace(/\bovernight\b/gi, 'halkan guutuu')
    .replace(/\bchilling\b/gi, 'qabbaneessuu')
    .replace(/\bchill\b/gi, 'qabbaneessuu')
    .replace(/\bproofing\b/gi, 'kaasuu (proofing)')
    .replace(/\bproof\b/gi, 'kaasuu (proof)')
    .replace(/\bfermentation\b/gi, 'bulcheessuu (fermentation)')
    .replace(/\bbaking\b/gi, 'bilcheessuu')
    .replace(/\bbake\b/gi, 'bilcheessuu');
}

const RAW_QUANTITY_OM: Record<string, string> = {
  '4 large eggs (~200 g)': 'Hanqaaquu gurguddoo 4 (~200 g)',
  '4 eggs (~200 g)': 'Hanqaaquu 4 (~200 g)',
  '300 g (divided)': '300 g (kan addaan qoodame)',
  '250 ml (as needed)': '250 ml (akka barbaachisummaatti)',
  '2 (approx. 100 g)': '2 (tilmaamaan 100 g)',
  '4 (approx. 200 g)': '4 (tilmaamaan 200 g)',
  '1 (approx. 20 g)': '1 (tilmaamaan 20 g)',
  '4 (approx. 80 g)': '4 (tilmaamaan 80 g)',
  '6 (approx. 120 g)': '6 (tilmaamaan 120 g)',
  '3 (approx. 6 g)': '3 (tilmaamaan 6 g)',
  '100 g (approx. 2)': '100 g (tilmaamaan 2)',
  '3 (approx. 150 g)': '3 (tilmaamaan 150 g)',
  '15 g (optional)': '15 g (akka filannootti)',
  '3 (approx. 60 g)': '3 (tilmaamaan 60 g)',
  '1 (approx. 50 g)': '1 (tilmaamaan 50 g)',
  '6–8 rings': 'marsaalee 6–8',
  'for glazing': 'dibuuf (glazing)',
  'as needed': 'akka barbaachisummaatti',
  pinch: 'hamma quba lamaa',
  '1 quantity': 'hamma 1',
  'for coating': 'uwwisuuf',
  'for dusting': 'facaasuuf',
  '20 sheets': 'baala 20',
  '2 sheets': 'baala 2',
  'for garnish': 'miidhagsuuf',
  'to taste': 'akka dhandhamaatti',
  '2 lemons': 'loomii 2',
  '1 pod': 'firii 1',
  '10 croissants': 'kiroosaantii (croissants) 10',
  '28 nuts': 'firii 28',
  '24 sausages': 'sooseejii (sausages) 24',
  '6 peaches': 'piichii (peaches) 6',
  '6 pears': 'piirsii (pears) 6',
};

// Keep cm, g, kg, ml, L intact! Exact dictionary lookup first.
export function localizeYieldOm(yieldText: string): string {
  const trimmed = yieldText.trim();
  if (YIELD_OM[trimmed]) return YIELD_OM[trimmed];
  if (RAW_QUANTITY_OM[trimmed]) return RAW_QUANTITY_OM[trimmed];
  if (RAW_QUANTITY_OM[trimmed.toLowerCase()]) return RAW_QUANTITY_OM[trimmed.toLowerCase()];
  return trimmed
    .replace(/\bApprox\./gi, 'Tilmaamaan')
    .replace(/\bapprox\./gi, 'tilmaamaan')
    .replace(/\(divided\)/gi, '(kan addaan qoodame)')
    .replace(/\(as needed\)/gi, '(akka barbaachisummaatti)')
    .replace(/\(optional\)/gi, '(akka filannootti)')
    .replace(/\beach\b/gi, 'tokkoon tokkoon isaa')
    .replace(/\bportions?\b/gi, 'qooda')
    .replace(/\bslices?\b/gi, 'muraa')
    .replace(/\bloaves?\b/gi, 'daabboo')
    .replace(/\bloaf\b/gi, 'daabboo')
    .replace(/\bcookies?\b/gi, 'kuukiisii (cookies)')
    .replace(/\bbiscuits?\b/gi, 'biskuutii (biscuits)')
    .replace(/\bbars?\b/gi, 'baarii (bars)')
    .replace(/\brolls?\b/gi, 'maramaa')
    .replace(/\bbuns?\b/gi, 'baansii (buns)')
    .replace(/\btartlets?\b/gi, 'taartileetii (tartlets)')
    .replace(/\btarts?\b/gi, 'taartii (tarts)')
    .replace(/\bpies?\b/gi, 'paayii (pies)')
    .replace(/\bcupcakes?\b/gi, 'kaappikeekii (cupcakes)')
    .replace(/\bcakes?\b/gi, 'keekii')
    .replace(/\bmuffins?\b/gi, 'maafiinii (muffins)')
    .replace(/\bscones?\b/gi, 'iskoonsii (scones)')
    .replace(/\bcroissants?\b/gi, 'kiroosaantii (croissants)')
    .replace(/\bpizzas?\b/gi, 'piizaa')
    .replace(/\bpieces?\b/gi, 'muraa')
    .replace(/\bballs?\b/gi, 'kubbaa')
    .replace(/\bsquares?\b/gi, 'iskuweerii')
    .replace(/\bpuffs?\b/gi, 'paafii (puffs)')
    .replace(/\bfingers?\b/gi, 'quba')
    .replace(/\bOne\b/g, 'Tokko')
    .replace(/\bTwo\b/g, 'Lama');
}

export function localizeClassificationOm(classification: string): string {
  const trimmed = classification.trim();
  if (CLASSIFICATION_OM[trimmed]) return CLASSIFICATION_OM[trimmed];
  return trimmed
    .replace(/Creamed/gi, 'Rukutame')
    .replace(/Sponge/gi, 'Isponjii')
    .replace(/Butter/gi, 'Dhadhaa')
    .replace(/Chocolate/gi, 'Chokoleetii')
    .replace(/Pastry/gi, 'Paastirii')
    .replace(/Custard/gi, 'Kaastaardii')
    .replace(/Bread/gi, 'Daabboo')
    .replace(/Cake/gi, 'Keekii')
    .replace(/Cookie/gi, 'Kuukiisii')
    .replace(/Biscuit/gi, 'Biskuutii')
    .replace(/Tart/gi, 'Taartii')
    .replace(/Pie/gi, 'Paayii')
    .replace(/Dessert/gi, 'Mi’eessituu');
}

// Keep °C, g, kg, ml, L intact! Exact dictionary lookup first.
export function localizeStorageOm(storage: string | undefined): string | undefined {
  if (!storage) return storage;
  const trimmed = storage.trim();
  if (STORAGE_OM[trimmed]) return STORAGE_OM[trimmed];
  return trimmed
    .replace(/Airtight container/gi, 'Qodaa qilleensa hin seensifne')
    .replace(/Room temperature/gi, 'Ho’a kutaa')
    .replace(/Keep refrigerated/gi, 'Qabbaneessituu keessa kaa’i')
    .replace(/Refrigerate/gi, 'Qabbaneessituu keessa kaa’i')
    .replace(/Refrigerated/gi, 'Qabbaneessituu keessatti')
    .replace(/Keep chilled/gi, 'Qabbanaa’aa godhi kaa’i (0–5 °C)')
    .replace(/Cover surface with cling film/gi, 'Gubbaa isaa pilaastika haphiin (cling film) uwwisi')
    .replace(/Wrap in cling film/gi, 'Pilaastika haphii (cling film) keessatti mari')
    .replace(/Paper bag/gi, 'Korojoo waraqaa')
    .replace(/Freeze/gi, 'Cabbii keessa kaa’i')
    .replace(/frozen/gi, 'cabbii keessa')
    .replace(/ambient/gi, 'ho’a kutaa')
    .replace(/\bup to\b/gi, 'hanga')
    .replace(/\bdays?\b/gi, 'guyyaa')
    .replace(/\bhours?\b/gi, 'sa’aatii')
    .replace(/\bweeks?\b/gi, 'torban')
    .replace(/\bmonths?\b/gi, 'ji’a');
}
