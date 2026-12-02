import { STEPS_1_AM } from './expandedSteps1Am';
import { STEPS_2_AM } from './expandedSteps2Am';
import { STEPS_3_AM } from './expandedSteps3Am';

export const STEPS_AM: Record<string, string> = {
  ...STEPS_1_AM,
  ...STEPS_2_AM,
  ...STEPS_3_AM,
};

export const EQUIPMENT_AM: Record<string, string> = {
  'Planetary mixer with paddle, two 20 cm cake tins, parchment paper, cooling rack, palette knife.':
    'ፕላኔተሪ ሚክሰር (Planetary mixer) ከፓድል ማደባለቂያ ጋር፣ ሁለት 20 cm የኬክ ቆርቆሮዎች፣ የመጋገሪያ ወረቀት (Parchment paper)፣ የማቀዝቀዣ መደርደሪያ (Cooling rack)፣ ፓሌት ቢላዋ (Palette knife)።',
  'Spiral or planetary mixer, 2 loaf tins (23 cm × 13 cm), digital scale, dough scraper, cooling rack, thermometer.':
    'ስፓይራል ወይም ፕላኔተሪ ሚክሰር (Spiral/Planetary mixer)፣ 2 የዳቦ ቆርቆሮዎች (23 cm × 13 cm)፣ ዲጂታል ሚዛን (Digital scale)፣ የሊጥ መቧጠጫ (Dough scraper)፣ የማቀዝቀዣ መደርደሪያ (Cooling rack)፣ ቴርሞሜትር።',
  'Mixing bowl, pastry blender or fingertips, cling film, rolling pin, 23 cm fluted tart tin, baking weights.':
    'የማደባለቂያ ጎድጓዳ ሳህን፣ የፓስትሪ ማደባለቂያ (Pastry blender) ወይም የጣት ጫፍ፣ ክሊንግ ፊልም (Cling film)፣ መዳመጫ (Rolling pin)፣ 23 cm የተሸነሸነ የታርት ቆርቆሮ (Fluted tart tin)፣ የመጋገሪያ ክብደቶች (Baking weights)።',
  '23 cm springform tin, heatproof bowl, saucepan (bain-marie), whisk, rubber spatula.':
    '23 cm ስፕሪንግፎርም ቆርቆሮ (Springform tin)፣ ሙቀት የሚቋቋም ጎድጓዳ ሳህን፣ ድስት (ለሙቅ ውሃ እንፋሎት / Bain-marie)፣ የሽቦ መምቻ (Whisk)፣ የጎማ ስፓቱላ (Rubber spatula)።',
};

export const FAULT_CORRECTIONS_AM: Record<string, string> = {
  'Curdled batter -> warm eggs to room temperature and add slowly; peaked crack -> reduce oven temperature by 10 °C; sunken centre -> bake fully before opening oven door.':
    'የተቆራረጠ ሊጥ (Curdled batter) → እንቁላሎቹን ወደ ክፍል ሙቀት አምጥተው ቀስ በቀስ ይጨምሩ፤ ጫፉ የተሰነጠቀ → የምድጃውን ሙቀት በ10 °C ይቀንሱ፤ የሰመጠ መሃል → የምድጃውን በር ከመክፈትዎ በፊት ሙሉ በሙሉ ያብስሉ።',
  'Dense loaf -> increase proof time or check yeast activity; cracked top -> proof longer before baking; sour flavour -> reduce bulk fermentation time or temperature.':
    'ጥቅጥቅ ያለ ዳቦ → የሊጥ ማሳደጊያ ጊዜን (Proof time) ይጨምሩ ወይም የእርሾውን ጥንካሬ ያረጋግጡ፤ የተሰነጠቀ የላይኛው ክፍል → ከመጋገርዎ በፊት ለረጅም ጊዜ ያሳድጉ፤ ኮምጣጣ ጣዕም → የመጀመሪያውን የመፍላት ጊዜ (Bulk fermentation) ወይም ሙቀት ይቀንሱ።',
  'Collapsed choux — under-baked → bake longer at lower temperature.':
    'የወደቀ ሹ (Collapsed choux) — በደንብ ያልበሰለ → በዝቅተኛ ሙቀት ለረጅም ጊዜ ይጋግሩ።',
  "Rubber texture — too much gelatine → reduce gelatine. Won't set — gelatine not dissolved or old → use fresh gelatine and stir thoroughly.":
    'የላስቲክ መሰል ይዘት — ከመጠን በላይ ጄላቲን (Gelatine) → ጄላቲኑን ይቀንሱ። አልረጋ ካለ — ጄላቲኑ አልሟሟም ወይም አሮጌ ነው → ትኩስ ጄላቲን ይጠቀሙ እና በደንብ ያማስሉ።',
  'Soggy base — under-baked or wet filling → blind bake longer and seal base with egg wash. Curdled custard — oven too hot → lower temperature and bake gently.':
    'እርጥብ መሠረት (Soggy base) — በደንብ ያልበሰለ ወይም እርጥብ መሙያ → ለረጅም ጊዜ ብላይንድ ቤኪንግ (Blind bake) ያድርጉ እና መሠረቱን በእንቁላል መቀቢያ (Egg wash) ይዝጉ። የተቆራረጠ ካስታርድ (Curdled custard) — ምድጃው በጣም ሞቋል → ሙቀቱን ቀንሰው በቀስታ ይጋግሩ።',
  'Tough or shrunken pastry -> reduce water, avoid overworking, chill well before baking; soggy base -> preheat baking sheet and blind-bake thoroughly.':
    'ጠንካራ ወይም የተሸበሸበ ፓስትሪ → ውሃን ይቀንሱ፣ ከመጠን በላይ አያቡኩ፣ ከመጋገርዎ በፊት በደንብ ያቀዝቅዙ፤ እርጥብ መሠረት → የመጋገሪያ ትሪውን ቀድመው ያሙቁ እና በደንብ ብላይንድ ቤኪንግ (Blind-bake) ያድርጉ።',
  'Over-whipped (grainy) — fold in 30 ml cold cream. Under-whipped — whip 20–30 seconds more.':
    'ከመጠን በላይ የተመታ (ሻካራ) — 30 ml ቀዝቃዛ ክሬም በቀስታ ያጥፉ (Fold)። በቂ ያልተመታ — ለ20–30 ሰከንድ ተጨማሪ ይምቱ።',
};

export const CHEF_NOTES_AM: Record<string, string> = {
  'For a chocolate version, replace 30 g flour with 30 g cocoa powder.':
    'የቸኮሌት ዓይነት ለማዘጋጀት 30 g ዱቄትን በ30 g የኮኮዋ ዱቄት (Cocoa powder) ይተኩ።',
  'Useful for allergen-restricted production; validate shelf life.':
    'አለርጂ ላለባቸው ሰዎች በሚዘጋጅ ምርት ውስጥ ጠቃሚ ነው፤ የመቆያ ጊዜውን ያረጋግጡ።',
  'For chewier cookies, melt butter before creaming; for crispier, use cold butter.':
    'ይበልጥ የሚታኘኩ ኩኪዎችን (Cookies) ለማግኘት ከመምታትዎ በፊት ቅቤውን ያቅልጡ፤ ይበልጥ ጥርት ያሉ እንዲሆኑ ቀዝቃዛ ቅቤ ይጠቀሙ።',
  'Always verify water temperature using a thermometer to hit a Desired Dough Temperature (DDT) of 24–26 °C.':
    'የሚፈለገውን የሊጥ ሙቀት (Desired Dough Temperature / DDT) 24–26 °C ላይ ለማድረስ ሁልጊዜ የውሃውን ሙቀት በቴርሞሜትር ያረጋግጡ።',
  'Add 20 ml extra water if dough feels stiff.':
    'ሊጡ ጠንካራ ሆኖ ከተሰማዎት 20 ml ተጨማሪ ውሃ ይጨምሩ።',
  'Adjust hydration based on flour absorption and starter strength.':
    'የዱቄቱን የውሃ መሳብ አቅም እና የተፈጥሮ እርሾውን (Starter) ጥንካሬ መሠረት በማድረግ የውሃውን መጠን (Hydration) ያስተካክሉ።',
  'For New York style, add 10 ml olive oil and 5 g sugar to dough.':
    'ለኒው ዮርክ ዓይነት (New York style) በሊጡ ውስጥ 10 ml የወይራ ዘይት እና 5 g ስኳር ይጨምሩ።',
  'Keep butter cold; work quickly to avoid melting.':
    'ቅቤውን ቀዝቃዛ አድርገው ያቆዩ፤ እንዳይቀልጥ በፍጥነት ይሥሩ።',
  'For sweet choux, add 5 g sugar; for savoury, omit sugar and add cheese.':
    'ለጣፋጭ ሹ (Sweet choux) 5 g ስኳር ይጨምሩ፤ ለጨዋማ (Savoury) ስኳሩን ትተው አይብ ይጨምሩ።',
  'Use a thermometer. Above 85 °C, proteins coagulate and the sauce splits.':
    'ቴርሞሜትር ይጠቀሙ። ከ85 °C በላይ ፕሮቲኖች ይረጋሉ እና መረቁ ይቆራረጣል።',
  'For a pourable glaze, use 150 ml cream; for truffle filling, use 80 ml cream.':
    'የሚፈስ ግሌዝ (Glaze) ለማግኘት 150 ml ክሬም ይጠቀሙ፤ ለትራፍል መሙያ (Truffle filling) 80 ml ክሬም ይጠቀሙ።',
  'Serve with fresh berries or passion fruit coulis.':
    'ከትኩስ ቤሪዎች (Berries) ወይም ከፓሽን ፍሩት ኩሊ (Passion fruit coulis) ጋር ያቅርቡ።',
  'Pre-cook apples slightly for a firmer filling and reduced shrinkage.':
    'ጠንከር ያለ መሙያ እና አነስተኛ መሸብሸብ እንዲኖር ፖሞቹን አስቀድመው በትንሹ ያብስሉ።',
  'For chocolate buttercream, add 50 g melted cooled dark chocolate. For lemon, replace milk with lemon juice and add zest.':
    'ለቸኮሌት ቅቤ ክሬም (Buttercream) 50 g የቀለጠ እና የቀዘቀዘ ጥቁር ቸኮሌት ይጨምሩ። ለሎሚ ወተቱን በሎሚ ጭማቂ ተክተው ልጣጭ ይጨምሩ።',
  'Toss blueberries in flour to prevent sinking.':
    'ብሉቤሪዎቹ (Blueberries) ወደ ታች እንዳይዘቅጡ በዱቄት ይለውሷቸው።',
  'For vegetarian, replace bacon with sautéed mushrooms and caramelised onions.':
    'ለቬጀቴሪያን (Vegetarian) ቤከኑን በተጠበሰ እንጉዳይ እና ካራሜላይዝድ ሽንኩርት ይተኩ።',
  'Keep butter cold throughout; warm butter melts into the flour and prevents flakiness.':
    'ቅቤውን ሁልጊዜ ቀዝቃዛ አድርገው ያቆዩ፤ የሞቀ ቅቤ ወደ ዱቄቱ ስለሚቀልጥ መነባበርን (Flakiness) ይከላከላል።',
  'Serve slightly warm with vanilla crème anglaise or chill and coat with dark chocolate ganache.':
    'በትንሹ ሞቅ እያለ ከቫኒላ ክሬም አንግሌዝ (Crème anglaise) ጋር ያቅርቡ ወይም አቀዝቅዘው በጥቁር ቸኮሌት ጋናሽ (Ganache) ይሸፍኑ።',
  'For a stable Chantilly, add 4 g soaked gelatine per 500 ml cream, or 20 g mascarpone.':
    'የተረጋጋ ሻንቲሊ (Chantilly) ለማግኘት ለእያንዳንዱ 500 ml ክሬም 4 g የራሰ ጄላቲን ወይም 20 g ማስካርፖኔ (Mascarpone) ይጨምሩ።',
  'Verify local regulations before commercial production.':
    'ለንግድ ምርት ከመውጣትዎ በፊት የአካባቢውን ደንቦች ያረጋግጡ።',
  'Naturally gluten-free when prepared with 100% pure teff flour.':
    'በ100% ንጹህ የጤፍ ዱቄት ሲዘጋጅ በተፈጥሮው ከግሉተን ነጻ (Gluten-free) ነው።',
};

export const QUALITY_STANDARDS_AM: Record<string, string> = {
  'Flat golden top, fine even crumb, moist tender bite, clean sweet butter-vanilla aroma.':
    'ጠፍጣፋ ወርቃማ የላይኛው ክፍል፣ ጥሩ እኩል የውስጥ ክፍል (Crumb)፣ እርጥበት ያለው ለስላሳ ንክሻ፣ ንጹህ ጣፋጭ የቅቤ እና ቫኒላ መዓዛ።',
  'Very light, tall, fine white crumb, dry but tender, clean egg-white flavour.':
    'በጣም ቀላል፣ ረጅም፣ ጥሩ ነጭ ውስጣዊ ክፍል፣ ደረቅ ግን ለስላሳ፣ ንጹህ የእንቁላል ነጭ ጣዕም።',
  'Caramelised fruit topping, moist tender crumb, balanced sweetness.':
    'ካራሜላይዝድ የፍራፍሬ ሽፋን፣ እርጥበት ያለው ለስላሳ ውስጣዊ ክፍል፣ የተመጣጠነ ጣፋጭነት።',
  'Fine, dense but tender crumb, rich butter flavour, even colour.':
    'ጥሩ፣ ጥቅጥቅ ያለ ግን ለስላሳ ውስጣዊ ክፍል፣ የበለጸገ የቅቤ ጣዕም፣ እኩል ቀለም።',
  'Moist crumb, generous cinnamon streusel, clean coffee-cake flavour.':
    'እርጥበት ያለው ውስጣዊ ክፍል፣ በቂ የቀረፋ ስትሩሰል (Streusel)፣ ንጹህ የቡና ኬክ (Coffee-cake) ጣዕም።',
  'Moist, tender chocolate crumb despite absence of eggs and dairy.':
    'እንቁላል እና የወተት ተዋጽኦ ባይኖርም እርጥበት ያለው ለስላሳ የቸኮሌት ውስጣዊ ክፍል።',
  'Very moist, evenly soaked crumb, balanced sweetness, clean dairy flavour.':
    'በጣም እርጥበት ያለው፣ በእኩል የራሰ ውስጣዊ ክፍል፣ የተመጣጠነ ጣፋጭነት፣ ንጹህ የወተት ጣዕም።',
  'Crisp edges, chewy centre.': 'ጥርት ያሉ ጠርዞች፣ የሚታኘክ መሃል።',
  'Crisp, buttery, sandy texture; pale golden colour.':
    'ጥርት ያለ፣ የቅቤ ጣዕም ያለው፣ አሸዋማ ይዘት፤ ገርጣ ወርቃማ ቀለም።',
  'Chewy texture, warm spice notes, even raisin distribution.':
    'የሚታኘክ ይዘት፣ ሞቅ ያለ የቅመም ጣዕም፣ እኩል የዘቢብ ስርጭት።',
  'Dense, fudgy centre; thin shiny crust; rich chocolate flavour.':
    'ጥቅጥቅ ያለ የፈጅ (Fudgy) መሃል፤ ስስ አንጸባራቂ ቅርፊት፤ የበለጸገ የቸኮሌት ጣዕም።',
  'Crisp base, bright lemon flavour, clean cut.':
    'ጥርት ያለ መሠረት፣ ብሩህ የሎሚ ጣዕም፣ ንጹህ መቆረጥ።',
  'Even golden-brown crust, uniform fine crumb, soft tender texture, clean wheat flavour, internal temperature 95–98 °C.':
    'እኩል ወርቃማ-ቡናማ ቅርፊት (Crust)፣ ወጥ ጥሩ ውስጣዊ ክፍል፣ ለስላሳ ይዘት፣ ንጹህ የስንዴ ጣዕም፣ ውስጣዊ ሙቀት 95–98 °C።',
  'Crisp crust, open irregular crumb, good grigne (ear).':
    'ጥርት ያለ ቅርፊት፣ ክፍት ያልተመጣጠነ ቀዳዳ ያለው ውስጣዊ ክፍል፣ ጥሩ የዳቦ ጆሮ (Grigne/Ear)።',
  'Even crumb, nutty flavour, good rise.':
    'እኩል ውስጣዊ ክፍል፣ የለውዝ ጣዕም፣ ጥሩ መነሳት።',
  'Soft, tender crumb; glossy golden top.':
    'ለስላሳ ውስጣዊ ክፍል፤ አንጸባራቂ ወርቃማ የላይኛው ክፍል።',
  'Soft spiral crumb, generous cinnamon filling, cream cheese icing.':
    'ለስላሳ ጠመዝማዛ ውስጣዊ ክፍል፣ በቂ የቀረፋ መሙያ፣ የክሬም ቺዝ አይሲንግ (Cream cheese icing)።',
  'Airy crumb, crisp oily crust, pronounced dimples.':
    'አየር የተሞላበት ውስጣዊ ክፍል፣ ጥርት ያለ ዘይታማ ቅርፊት፣ ጎልተው የሚታዩ ጉድጓዶች (Dimples)።',
  'Rich, buttery crumb; soft texture; glossy crust.':
    'የበለጸገ የቅቤ ውስጣዊ ክፍል፤ ለስላሳ ይዘት፤ አንጸባራቂ ቅርፊት።',
  'Open crumb, caramelised crust, tangy flavour.':
    'ክፍት ውስጣዊ ክፍል፣ ካራሜላይዝድ ቅርፊት፣ ኮምጣጣ ጣዕም።',
  'Puffy, charred crust; tender interior.':
    'የተነፋ የተጠበሰ ቅርፊት፤ ለስላሳ ውስጣዊ ክፍል።',
  'Crisp base, foldable slices, even browning.':
    'ጥርት ያለ መሠረት፣ የሚታጠፉ ቁርጥራጮች፣ እኩል ቡናማ መሆን።',
  'Thick airy crust, crisp bottom, generous topping.':
    'ወፍራም አየር የተሞላበት ቅርፊት፣ ጥርት ያለ የታችኛው ክፍል፣ በቂ የላይኛው ሽፋን።',
  'Distinct layers; even rise; crisp texture.':
    'የተለዩ ንብርብሮች፤ እኩል መነሳት፤ ጥርት ያለ ይዘት።',
  'Flaky layers, honeycomb interior, crisp exterior.':
    'የተነባበሩ ስስ ንብርብሮች፣ እንደ ማር እንጀራ ቀዳዳ ያለው ውስጣዊ ክፍል፣ ጥርት ያለ ውጫዊ ክፍል።',
  'Flaky, tender layers; well-defined shape.':
    'የተነባበሩ ለስላሳ ንብርብሮች፤ ግልጽ የሆነ ቅርጽ።',
  'Crisp, dry shells; hollow interior.':
    'ጥርት ያሉ ደረቅ ቅርፊቶች፤ ባዶ ውስጣዊ ክፍል።',
  'Crisp, tender, sweet crumb.': 'ጥርት ያለ፣ ለስላሳ እና ጣፋጭ ውስጣዊ ክፍል።',
  'Thick, glossy, lump-free; fully cooked.':
    'ወፍራም፣ አንጸባራቂ፣ ያለ እብጠት (Lump-free)፤ ሙሉ በሙሉ የበሰለ።',
  'Silky, pourable; clean vanilla flavour; no scrambled egg.':
    'ሐር መሰል፣ የሚፈስ፤ ንጹህ የቫኒላ ጣዕም፤ የተጠበሰ እንቁላል ቅንጣት የሌለበት።',
  'Bright, tangy, smooth, spreadable.':
    'ብሩህ፣ ኮምጣጣ፣ ለስላሳ፣ በቀላሉ የሚቀባ።',
  'Glossy, smooth, no split fat.':
    'አንጸባራቂ፣ ለስላሳ፣ ቅባቱ ያልተለየ።',
  'Glossy, stable, holds sharp peaks.':
    'አንጸባራቂ፣ የተረጋጋ፣ ሹል ጫፎችን (Peaks) የሚይዝ።',
  'Smooth, dense, glossy.': 'ለስላሳ፣ ጥቅጥቅ ያለ፣ አንጸባራቂ።',
  'Light, airy, intense chocolate flavour.':
    'ቀላል፣ አየር የተሞላበት፣ ኃይለኛ የቸኮሌት ጣዕም።',
  'Silky, wobbling set; vanilla flecks visible.':
    'ሐር መሰል፣ የሚንቀጠቀጥ መርጋት፤ የቫኒላ ነጠብጣቦች የሚታዩበት።',
  'Silky set custard, thin crisp caramel top.':
    'ሐር መሰል የረጋ ካስታርድ (Custard)፣ ስስ ጥርት ያለ የካራሜል ሽፋን።',
  'Golden, crisp pastry; tender apples; no soggy base.':
    'ወርቃማ፣ ጥርት ያለ ፓስትሪ፤ ለስላሳ ፖሞች፤ እርጥብ ያልሆነ መሠረት።',
  'Crisp base, tangy set filling, golden meringue peaks.':
    'ጥርት ያለ መሠረት፣ ኮምጣጣ የረጋ መሙያ፣ ወርቃማ የሜሪንግ (Meringue) ጫፎች።',
  'Smooth, creamy, dense texture; clean flavour.':
    'ለስላሳ፣ ክሬማዊ፣ ጥቅጥቅ ያለ ይዘት፤ ንጹህ ጣዕም።',
  'Deep caramel colour, smooth, rich flavour.':
    'ጥልቅ የካራሜል ቀለም፣ ለስላሳ፣ የበለጸገ ጣዕም።',
  'Chewy texture, rich caramel flavour, clean cut.':
    'የሚታኘክ ይዘት፣ የበለጸገ የካራሜል ጣዕም፣ ንጹህ መቆረጥ።',
  'Crisp, brittle texture; even peanut distribution.':
    'ጥርት ያለ ተሰባሪ ይዘት፤ እኩል የኦቾሎኒ ስርጭት።',
  'Smooth, rich ganache; neat coating.':
    'ለስላሳ፣ የበለጸገ ጋናሽ (Ganache)፤ ንጹህ ሽፋን።',
  'Smooth, creamy, soft texture; no large crystals.':
    'ለስላሳ፣ ክሬማዊ ይዘት፤ ትላልቅ የስኳር ክሪስታሎች የሌሉበት።',
  'Soft, springy, even texture.':
    'ለስላሳ፣ ሲነካ የሚመለስ፣ እኩል ይዘት።',
  'Glossy finish, clean snap, even distribution of inclusions.':
    'አንጸባራቂ ገጽታ፣ ንጹህ ስብራት (Snap)፣ እኩል የተቀላቀሉ ግብዓቶች ስርጭት።',
  'Light, creamy layers; balanced coffee flavour.':
    'ቀላል፣ ክሬማዊ ንብርብሮች፤ የተመጣጠነ የቡና ጣዕም።',
  'Crisp layers, sweet syrup, nutty filling.':
    'ጥርት ያሉ ንብርብሮች፣ ጣፋጭ ሽሮፕ፣ የለውዝ መሙያ።',
  'Crisp exterior, tender interior, even shape.':
    'ጥርት ያለ ውጫዊ ክፍል፣ ለስላሳ ውስጣዊ ክፍል፣ እኩል ቅርጽ።',
  'Characteristic hump, light sponge, bright citrus notes.':
    'ልዩ የሆነ ጉብታ (Hump)፣ ቀላል ስፖንጅ፣ ብሩህ የሲትረስ ጣዕም።',
  'Smooth domed tops, ruffled feet, chewy interior.':
    'ለስላሳ ጉልላት የላይኛው ክፍል፣ የተሸበሸቡ እግሮች (Feet)፣ የሚታኘክ ውስጣዊ ክፍል።',
  'Crisp shell, creamy filling, balanced sweetness.':
    'ጥርት ያለ ቅርፊት፣ ክሬማዊ መሙያ፣ የተመጣጠነ ጣፋጭነት።',
  'Smooth, spreadable, holds shape.':
    'ለስላሳ፣ በቀላሉ የሚቀባ፣ ቅርጹን የሚይዝ።',
  'Domed tops, moist crumb, berries evenly distributed.':
    'ጉልላት ቅርጽ፣ እርጥበት ያለው ውስጣዊ ክፍል፣ ቤሪዎች በእኩል የተሰራጩበት።',
  'Bright tomato flavour, balanced salt, not too thick.':
    'ብሩህ የቲማቲም ጣዕም፣ የተመጣጠነ ጨው፣ በጣም ያልወፈረ።',
  'Set custard, crisp pastry, golden top.':
    'የረጋ ካስታርድ፣ ጥርት ያለ ፓስትሪ፣ ወርቃማ የላይኛው ክፍል።',
  'Crisp, tender, crumbly texture with subtle flakiness and zero shrinkage during baking.':
    'ጥርት ያለ፣ ለስላሳ እና የሚፈረከስ ይዘት ከስስ መነባበር ጋር እና በመጋገር ጊዜ ምንም መሸብሸብ የሌለበት።',
  'Rich dark colour, velvety moist fudge-like crumb, intense balanced chocolate flavour.':
    'የበለጸገ ጥቁር ቀለም፣ ሐር መሰል እርጥብ የፈጅ መሰል ውስጣዊ ክፍል፣ ኃይለኛ የተመጣጠነ የቸኮሌት ጣዕም።',
  'Smooth, glossy peaks; no graininess; holds shape.':
    'ለስላሳ፣ አንጸባራቂ ጫፎች፤ ሻካራነት የሌለበት፤ ቅርጹን የሚይዝ።',
  'Light, airy; holds shape; clean pastry flavour.':
    'ቀላል፣ አየር የተሞላበት፤ ቅርጹን የሚይዝ፤ ንጹህ የፓስትሪ ጣዕም።',
  'Stable, sliceable set; airy but holds shape.':
    'የተረጋጋ፣ ለመቁረጥ የሚመች መርጋት፤ አየር የተሞላበት ግን ቅርጹን የሚይዝ።',
  'Smooth, silky; rich, buttery mouthfeel; holds shape.':
    'ለስላሳ፣ ሐር መሰል፤ የበለጸገ የቅቤ ጣዕም፤ ቅርጹን የሚይዝ።',
  'Light, airy; holds a peak; served same day.':
    'ቀላል፣ አየር የተሞላበት፤ ጫፉን የሚይዝ፤ በዕለቱ የሚቀርብ።',
  'Smooth, silky set; holds shape; unmoulds cleanly.':
    'ለስላሳ፣ ሐር መሰል መርጋት፤ ቅርጹን የሚይዝ፤ በንጽህና ከቅርጽ የሚወጣ።',
  'Smooth, spreadable; nutty flavour; holds shape when baked.':
    'ለስላሳ፣ የሚቀባ፤ የለውዝ ጣዕም፤ ሲጋገር ቅርጹን የሚይዝ።',
  'Smooth, spoonable; rich almond flavour; even bake.':
    'ለስላሳ፣ በማንኪያ የሚነሳ፤ የበለጸገ የአልመንድ ጣዕም፤ እኩል መብሰል።',
  'Smooth, glossy; rich chocolate flavour; holds shape.':
    'ለስላሳ፣ አንጸባራቂ፤ የበለጸገ የቸኮሌት ጣዕም፤ ቅርጹን የሚይዝ።',
  'Glossy, silky; sliceable; intensely chocolate.':
    'አንጸባራቂ፣ ሐር መሰል፤ የሚቆረጥ፤ ኃይለኛ የቸኮሌት ጣዕም።',
  'Very silky; sliceable; rich chocolate flavour; glossy surface.':
    'በጣም ሐር መሰል፤ የሚቆረጥ፤ የበለጸገ የቸኮሌት ጣዕም፤ አንጸባራቂ ገጽታ።',
  'Thick, tangy; clean dairy aroma; no off-flavours.':
    'ወፍራም፣ ኮምጣጣ፤ ንጹህ የወተት መዓዛ፤ ምንም እንግዳ ጣዕም የሌለበት።',
  'Silky, rich; balanced sweetness; holds a spoon mark.':
    'ሐር መሰል፣ የበለጸገ፤ የተመጣጠነ ጣፋጭነት፤ የማንኪያ ምልክት የሚይዝ።',
  'Moist crumb, bright lemon flavour, crisp sugar crust.':
    'እርጥበት ያለው ውስጣዊ ክፍል፣ ብሩህ የሎሚ ጣዕም፣ ጥርት ያለ የስኳር ቅርፊት።',
  'Deep red crumb, soft texture, mild cocoa flavour.':
    'ጥልቅ ቀይ ውስጣዊ ክፍል፣ ለስላሳ ይዘት፣ መለስተኛ የኮኮዋ ጣዕም።',
  'Crisp snap, warm spice balance, clean cut edges.':
    'ጥርት ያለ መሰበር (Snap)፣ የተመጣጠነ ሞቅ ያለ ቅመም፣ ንጹህ የተቆረጡ ጠርዞች።',
  'Rich, slightly sweet crumb; decorative scored top; even bake.':
    'የበለጸገ፣ በትንሹ ጣፋጭ ውስጣዊ ክፍል፤ ያጌጠ የተሰነጠቀ የላይኛው ክፍል፤ እኩል መጋገር።',
  'Soft, lightly sweet flatbread; decorative top; even browning.':
    'ለስላሳ፣ በትንሹ ጣፋጭ ጠፍጣፋ ዳቦ፤ ያጌጠ የላይኛው ክፍል፤ እኩል ወርቃማ መሆን።',
  'Soft, sliceable crumb; no gummy centre.':
    'ለስላሳ፣ ለመቁረጥ የሚመች ውስጣዊ ክፍል፤ የማይለጠጥ መሃል።',
  'Moist, even crumb; no gritty texture.':
    'እርጥበት ያለው፣ እኩል ውስጣዊ ክፍል፤ ሻካራነት የሌለበት።',
  'Moist crumb; deep chocolate flavour; no crumbly texture.':
    'እርጥበት ያለው ውስጣዊ ክፍል፤ ጥልቅ የቸኮሌት ጣዕም፤ የማይፈረከስ ይዘት።',
  'Fully puffed pocket; soft, pliable bread.':
    'ሙሉ በሙሉ የተነፋ ኪስ (Pocket)፤ ለስላሳ እና ተጣጣፊ ዳቦ።',
  'Soft, blistered surface; chewy crumb.':
    'ለስላሳ፣ አረፋ የወጣበት ገጽታ፤ የሚታኘክ ውስጣዊ ክፍል።',
  'Many distinct layers; even rise.':
    'ብዙ የተለዩ ንብርብሮች፤ እኩል መነሳት።',
  'Thin shattering golden crust, creamy open irregular alveoli, wheat-sweet aroma.':
    'ስስ ጥርት ያለ ወርቃማ ቅርፊት፣ ክሬማዊ ክፍት ያልተመጣጠኑ ቀዳዳዎች (Alveoli)፣ ጣፋጭ የስንዴ መዓዛ።',
  'Pronounced ear along score, crisp blistered crust, open moist crumb.':
    'በተሰነጠቀው ላይ ጎልቶ የሚታይ የዳቦ ጆሮ (Ear)፣ ጥርት ያለ አረፋ ያለው ቅርፊት፣ ክፍት እርጥብ ውስጣዊ ክፍል።',
  'Flat rustic silhouette, crisp thin crust, large glossy honeycomb holes.':
    'ጠፍጣፋ ገጠራዊ ቅርጽ፣ ጥርት ያለ ስስ ቅርፊት፣ ትላልቅ አንጸባራቂ የማር እንጀራ ቀዳዳዎች (Honeycomb holes)።',
  'Crisp fried-like olive oil base, pillowy crumb, blistered sweet tomatoes.':
    'እንደተጠበሰ ጥርት ያለ የወይራ ዘይት መሠረት፣ ለስላሳ ውስጣዊ ክፍል፣ የተጠበሱ ጣፋጭ ቲማቲሞች።',
  'Golden scalloped crown, feather-light shreddable yellow crumb, rich butter aroma.':
    'ወርቃማ የላይኛው አክሊል፣ እንደ ላባ ቀላል የሚተረተር ቢጫ ውስጣዊ ክፍል፣ የበለጸገ የቅቤ መዓዛ።',
  'Cloud-soft cottony crumb that tears in long sheets, thin golden crust.':
    'እንደ ጥጥ ለስላሳ ረጅም ንብርብር ሆኖ የሚቀደድ ውስጣዊ ክፍል፣ ስስ ወርቃማ ቅርፊት።',
  'Uniform square cross-section, ultra-fine thin crust, supple sliceable crumb.':
    'ወጥ ካሬ ቅርጽ፣ እጅግ በጣም ስስ ቅርፊት፣ ለስላሳ ለመቁረጥ የሚመች ውስጣዊ ክፍል።',
  'Glossy scored top, tender sweet-milk crumb ideal for pastries or sandwiches.':
    'አንጸባራቂ የተሰነጠቀ የላይኛው ክፍል፣ ለፓስትሪ ወይም ለሳንድዊች ተስማሚ የሆነ ለስላሳ ጣፋጭ-ወተት ውስጣዊ ክፍል።',
  'Glossy blistered crust, dense chewy interior without collapse.':
    'አንጸባራቂ አረፋ ያለው ቅርፊት፣ ሳይወድቅ ጥቅጥቅ ያለ የሚታኘክ ውስጣዊ ክፍል።',
  'Dome shape, resilient soft crumb that holds sauces without tearing.':
    'ጉልላት ቅርጽ፣ ሳይቀደድ መረቆችን የሚይዝ ተለጣጭ ለስላሳ ውስጣዊ ክፍል።',
  'Pull-apart soft sides, golden tops, tender buttery crumb.':
    'በቀላሉ የሚነጣጠሉ ለስላሳ ጎኖች፣ ወርቃማ የላይኛው ክፍል፣ ለስላሳ የቅቤ ውስጣዊ ክፍል።',
  'Feather-light elastic crumb with extended 3-day softness.':
    'እንደ ላባ ቀላል ተለጣጭ ውስጣዊ ክፍል እስከ 3 ቀናት ልስላሴውን የሚጠብቅ።',
  'Lightly toasted sandy breadcrumb exterior, cottony lightly sweet interior.':
    'በትንሹ የተጠበሰ አሸዋማ የዳቦ ፍርፋሪ ውጫዊ ክፍል፣ እንደ ጥጥ ለስላሳ በትንሹ ጣፋጭ ውስጣዊ ክፍል።',
  'Glossy mahogany braid, bright golden shreddable crumb, subtle honey note.':
    'አንጸባራቂ ማሆጋኒ ሹሩባ (Braid)፣ ብሩህ ወርቃማ የሚተረተር ውስጣዊ ክፍል፣ መለስተኛ የማር ጣዕም።',
  'Rich burnished crust, tight even braid definition, tender dairy crumb.':
    'የበለጸገ ወርቃማ-ቡናማ ቅርፊት፣ ጥብቅ እኩል የሹሩባ ቅርጽ፣ ለስላሳ የወተት ውስጣዊ ክፍል።',
  'Fragrant cardamom aroma, crisp pearl-sugar crust, fluffy pale interior.':
    'መዓዛ ያለው የኮረሪማ ሽታ፣ ጥርት ያለ የዕንቁ ስኳር (Pearl sugar) ቅርፊት፣ አየር የተሞላበት ገርጣ ውስጣዊ ክፍል።',
  'Distinct dark walnut spiral inside tender citrus-scented golden crumb.':
    'ለስላሳ የሲትረስ መዓዛ ባለው ወርቃማ ውስጣዊ ክፍል ውስጥ ግልጽ የሆነ ጥቁር የዋልነት ጥቅልል።',
  'Nutty toasted sesame blanket, soft open white crumb, crisp crust.':
    'የተጠበሰ የሰሊጥ ሽፋን፣ ለስላሳ ክፍት ነጭ ውስጣዊ ክፍል፣ ጥርት ያለ ቅርፊት።',
  'Centered top dome firmly fused to base, crisp crust, even white crumb.':
    'ከመሠረቱ ጋር በጥብቅ የተያያዘ መሃል ላይ ያለ ጉልላት፣ ጥርት ያለ ቅርፊት፣ እኩል ነጭ ውስጣዊ ክፍል።',
  'Bold diagonal bloom slashes, crisp golden crust, light sliceable crumb.':
    'ጎልተው የሚታዩ ሰያፍ ስንጥቆች፣ ጥርት ያለ ወርቃማ ቅርፊት፣ ቀላል ለመቁረጥ የሚመች ውስጣዊ ክፍል።',
  'Fragrant spiced fruit distribution without sinking, glossy glazed top.':
    'ወደ ታች ሳይዘቅጥ በእኩል የተሰራጨ የተቀመመ ፍራፍሬ፣ አንጸባራቂ ግሌዝ (Glaze) የተቀባ የላይኛው ክፍል።',
  'Moist nutty crumb, toasted oat crust, mild honey sweetness.':
    'እርጥበት ያለው የለውዝ ውስጣዊ ክፍል፣ የተጠበሰ የአጃ ቅርፊት፣ መለስተኛ የማር ጣፋጭነት።',
  'Pale yellow interior crumb, crisp nutty crust, rich durum sweetness.':
    'ገርጣ ቢጫ ውስጣዊ ክፍል፣ ጥርት ያለ የለውዝ ቅርፊት፣ የበለጸገ የዱረም ስንዴ (Durum) ጣፋጭነት።',
  'Exceptionally tender, moist cream-coloured crumb with long shelf softness.':
    'እጅግ በጣም ለስላሳ፣ እርጥበት ያለው ክሬም ቀለም ያለው ውስጣዊ ክፍል ለረጅም ጊዜ ለስላሳ ሆኖ የሚቆይ።',
  'Warm amber crumb, mild bittersweet molasses aroma, gentle cornmeal crunch.':
    'ሞቅ ያለ አምበር ውስጣዊ ክፍል፣ መለስተኛ የሞላሰስ (Molasses) መዓዛ፣ ቀላል የበቆሎ ዱቄት ጥርትታ።',
  'Moist, well-risen crumb studded with softened seeds; crisp seeded crust.':
    'እርጥበት ያለው፣ በደንብ የተነሳ በለሰለሱ ዘሮች የተሞላ ውስጣዊ ክፍል፤ ጥርት ያለ በዘር የተሸፈነ ቅርፊት።',
  'Deep chestnut crumb, aromatic caraway and roasted malt flavour, non-gummy slice.':
    'ጥልቅ ቡናማ ውስጣዊ ክፍል፣ መዓዛ ያለው የካራዌይ (Caraway) እና የተጠበሰ ብቅል (Roasted malt) ጣዕም፣ የማይለጠጥ ቁርጥራጭ።',
  'Very dark, dense, intensely aromatic sweet-earthy crumb that slices paper thin.':
    'በጣም ጥቁር፣ ጥቅጥቅ ያለ፣ በጣም መዓዛ ያለው ጣፋጭ ውስጣዊ ክፍል እንደ ወረቀት ስስ ሆኖ የሚቆረጥ።',
  'Compact nutty slice packed with intact grains, balanced lactic tang.':
    'በሙሉ እህሎች የተሞላ ጥቅጥቅ ያለ የለውዝ ቁርጥራጭ፣ የተመጣጠነ ኮምጣጣነት።',
  'Crisp bran-speckled crust, open tender crumb without bitterness.':
    'ገለባ የሚታይበት ጥርት ያለ ቅርፊት፣ መራራነት የሌለው ክፍት ለስላሳ ውስጣዊ ክፍል።',
  'Caramelised blistered crust, complex lactic-wheat aroma, custard-like crumb.':
    'ካራሜላይዝድ አረፋ ያለው ቅርፊት፣ የበለጸገ የተፈጥሮ እርሾ ስንዴ መዓዛ፣ እንደ ካስታርድ ለስላሳ ውስጣዊ ክፍል።',
  'Crackled rye-dusted crust, moist aromatic crumb, gentle tang.':
    'በራይ ዱቄት (Rye) የተነሰነሰ የተሰነጠቀ ቅርፊት፣ እርጥበት ያለው መዓዛማ ውስጣዊ ክፍል፣ መለስተኛ ኮምጣጣነት።',
  'Pale-gold crisp crust, mild sweet-wheat crumb meant to pair with salty cured meats.':
    'ገርጣ-ወርቃማ ጥርት ያለ ቅርፊት፣ ከጨዋማ ሥጋዎች ጋር የሚሄድ ጨው-አልባ መለስተኛ ጣፋጭ የስንዴ ውስጣዊ ክፍል።',
  'Thick crunchy golden crust, creamy yellow open crumb that stays fresh 4 days.':
    'ወፍራም ጥርት ያለ ወርቃማ ቅርፊት፣ ለ4 ቀናት ትኩስ ሆኖ የሚቆይ ክሬማዊ ቢጫ ክፍት ውስጣዊ ክፍል።',
  'Paper-thin glassy crust, hollowed cavernous crumb with almost zero dense dough.':
    'እንደ ወረቀት ስስ ብርጭቆ መሰል ቅርፊት፣ ምንም ጥቅጥቅ ያለ ሊጥ የሌለበት ትላልቅ ክፍት ቀዳዳዎች ያሉት ውስጣዊ ክፍል።',
  'Flat docked disc, flaky tender interior, lightly golden edges.':
    'ጠፍጣፋ የተወጋ (Docked) ክብ፣ የተነባበረ ለስላሳ ውስጣዊ ክፍል፣ በትንሹ ወርቃማ ጠርዞች።',
  'Crisp caramelised crust, ultra-flaky pull-apart buttery spirals inside.':
    'ጥርት ያለ ካራሜላይዝድ ቅርፊት፣ ውስጡ በቀላሉ የሚነጣጠሉ እጅግ የተነባበሩ የቅቤ ጥቅሎች።',
  'Snow-white unwrinkled surface, springy cloud-soft steamed texture.':
    'እንደ በረዶ ነጭ ያልተሸበሸበ ገጽታ፣ ሲነካ የሚመለስ እንደ ደመና ለስላሳ በእንፋሎት የበሰለ ይዘት።',
  'Glossy dark mahogany skin, crisp contrast to soft chewy interior, bright salt crystals.':
    'አንጸባራቂ ጥቁር ማሆጋኒ ገጽታ፣ ከለስላሳ የሚታኘክ ውስጣዊ ክፍል ጋር የሚነጻጸር ጥርት ያለ ቆዳ፣ ደማቅ የጨው ቅንጣቶች።',
  'Centered red bean filling, glossy domed top, soft brioche-like bun.':
    'መሃል ላይ ያለ የቀይ ባቄላ (Red bean) መሙያ፣ አንጸባራቂ ጉልላት፣ እንደ ብሪዮሽ (Brioche) ለስላሳ ዳቦ።',
  'Crisp golden scored cookie shell contrasting with pillowy sweet interior.':
    'ለስላሳ ጣፋጭ ውስጣዊ ክፍልን የሚያጅብ ጥርት ያለ ወርቃማ የተሰነጠቀ የኩኪ ቅርፊት።',
  'Iconic fractured golden sugar-cookie crust over feather-light warm bun.':
    'ከላባ በቀለለ ሞቅ ያለ ዳቦ ላይ የተሰነጠቀ ወርቃማ የስኳር-ኩኪ ቅርፊት።',
  'Golden crisp knots coated evenly in fragrant garlic-herb butter/oil.':
    'መዓዛ ባለው የነጭ ሽንኩርት እና ቅጠላ ቅጠል ቅቤ/ዘይት በእኩል የተሸፈኑ ወርቃማ ጥርት ያሉ ቋጠሮዎች።',
  'Soft floral honey-spiced crumb, glossy golden scored crust.':
    'ለስላሳ የማር እና ቅመም መዓዛ ያለው ውስጣዊ ክፍል፣ አንጸባራቂ ወርቃማ የተሰነጠቀ ቅርፊት።',
  'Earthy aromatic crust, tender spiced wheat interior.':
    'መዓዛ ያለው ቅርፊት፣ ለስላሳ የተቀመመ የስንዴ ውስጣዊ ክፍል።',
  'Crisp golden twisted boat crust, molten savoury cheese pool with runny yolk.':
    'ጥርት ያለ ወርቃማ የተጠማዘዘ የጀልባ ቅርጽ ቅርፊት፣ የቀለጠ ጨዋማ አይብ ከለስላሳ የእንቁላል አስኳል ጋር።',
  'Blistered buttered golden crust, even melted cheese layer throughout.':
    'አረፋ የወጣበት ቅቤ የተቀባ ወርቃማ ቅርፊት፣ በሁሉም ቦታ በእኩል የቀለጠ የአይብ ንብርብር።',
  'Crisp blistered edges, juicy savoury filling, clean folded geometry.':
    'ጥርት ያሉ አረፋ የወጣባቸው ጠርዞች፣ እርጥብ ጨዋማ መሙያ፣ ንጹህ የታጠፈ ቅርጽ።',
  'Crisp foldable crust, fragrant spiced topping, bright blistered edges.':
    'ጥርት ያለ የሚታጠፍ ቅርፊት፣ መዓዛ ያለው የተቀመመ ሽፋን፣ ደማቅ አረፋ የወጣባቸው ጠርዞች።',
  'Chewy blistered edges, aromatic toasted thyme-sesame-sumac topping.':
    'የሚታኘኩ አረፋ የወጣባቸው ጠርዞች፣ መዓዛ ያለው የተጠበሰ ዛታር (Thyme-sesame-sumac) ሽፋን።',
  'Dramatic charred blisters, chewy foldable pocketless crumb.':
    'ጎልተው የሚታዩ የተጠበሱ አረፋዎች፣ የሚታኘክ ኪስ የሌለው የሚታጠፍ ዳቦ።',
  'Pliable tear-resistant sheet with light browned blisters.':
    'በቀላሉ የማይቀደድ ተጣጣፊ ንጣፍ ከቀላል ቡናማ ነጠብጣቦች ጋር።',
  'Uniform honeycomb eyes across top, pliable rollable texture, clean lactic tang.':
    'በላዩ ላይ ወጥ የሆኑ የማር እንጀራ ዓይኖች (Honeycomb eyes)፣ የሚጠቀለል ተጣጣፊ ይዘት፣ ንጹህ የተፈጥሮ ኮምጣጣነት።',
  'Golden fried-crisp underside, airy tender crumb.':
    'ወርቃማ ጥርት ያለ የታችኛው ክፍል፣ አየር የተሞላበት ለስላሳ ውስጣዊ ክፍል።',
  'Crackling rigid thin crust with zero flop when sliced.':
    'ሲቆረጥ የማይወድቅ ጥርት ያለ ጠንካራ ስስ ቅርፊት።',
  'Puffed blistered golden turnover, hot melted filling with dry crisp base.':
    'የተነፋ አረፋ ያለው ወርቃማ ታጠፍ (Turnover)፣ ሞቅ ያለ የቀለጠ መሙያ ከደረቅ ጥርት ያለ መሠረት ጋር።',
  'Crunchy golden exterior, huge irregular bubbles, fragrant rosemary-olive oil crust.':
    'ጥርት ያለ ወርቃማ ውጫዊ ክፍል፣ ትላልቅ ያልተመጣጠኑ አረፋዎች፣ መዓዛ ያለው የሮዝሜሪ እና የወይራ ዘይት ቅርፊት።',
  'Lacy fried-cheese Frico crown around edges, airy focaccia crumb.':
    'በጠርዞቹ ዙሪያ ጥርት ያለ የተጠበሰ የአይብ ፍሪኮ (Frico) አክሊል፣ አየር የተሞላበት የፎካቺያ (Focaccia) ውስጣዊ ክፍል።',
  'Crisp oiled bottom crust (thinner than Sicilian), bright garlicky tomato top.':
    'ጥርት ያለ ዘይት የተቀባ የታችኛው ቅርፊት፣ ብሩህ የነጭ ሽንኩርት እና ቲማቲም ሽፋን።',
  'Dry, non-greasy puffed blistered shell with molten ricotta interior.':
    'ደረቅ፣ ዘይት ያልበዛበት የተነፋ አረፋ ያለው ቅርፊት ከቀለጠ የሪኮታ (Ricotta) ውስጣዊ መሙያ ጋር።',
  'Leopard-spotted puffed rim, vibrant sweet tomato, intact fresh mozzarella pools.':
    'ነጠብጣብ ያለው የተነፋ ጠርዝ (Cornicione)፣ ደማቅ ጣፋጭ ቲማቲም፣ ትኩስ የሞዛሬላ (Mozzarella) ኩሬዎች።',
  'Bold sweet-acid tomato, crisp blistered dough, aromatic oregano and garlic without burning.':
    'ደማቅ ጣፋጭ-ኮምጣጣ ቲማቲም፣ ጥርት ያለ አረፋ ያለው ሊጥ፣ ሳይቃጠል መዓዛ ያለው ኦሬጋኖ (Oregano) እና ነጭ ሽንኩርት።',
  'Distinct spiral layers, dry crisp bottom, melted cheese throughout.':
    'ግልጽ ጠመዝማዛ ንብርብሮች፣ ደረቅ ጥርት ያለ የታችኛው ክፍል፣ በሙሉ የቀለጠ አይብ።',
  'Balanced moisture across toppings without soggy centre, crisp puffed crust.':
    'መሃሉን ሳያረጥብ የተመጣጠነ የሽፋን እርጥበት፣ ጥርት ያለ የተነፋ ቅርፊት።',
  'Rich spicy red-oil sheen, crisp salami edges, airy spotted crust.':
    'የበለጸገ ቅመማማ ቀይ ዘይት አንጸባራቂነት፣ ጥርት ያሉ የሳላሚ (Salami) ጠርዞች፣ አየር የተሞላበት ነጠብጣብ ያለው ቅርፊት።',
  'Punchy briny savoury balance, blistered crust.':
    'ጠንካራ ጨዋማ ጣዕም ሚዛን፣ አረፋ የወጣበት ቅርፊት።',
  'Emulsified velvety cheese blend without oil separation, crisp base.':
    'ዘይቱ ሳይለይ የተዋሃደ ሐር መሰል የአይብ ድብልቅ፣ ጥርት ያለ መሠረት።',
  'Earthy concentrated mushroom flavour, dry crisp base.':
    'ጠንካራ የተከማቸ የእንጉዳይ (Mushroom) ጣዕም፣ ደረቅ ጥርት ያለ መሠረት።',
  'Crisp charred kale leaves, juicy fennel sausage, taut crisp crust.':
    'ጥርት ያሉ የተጠበሱ የጎመን (Kale) ቅጠሎች፣ እርጥብ የፌነል ቋሊማ፣ ጥብቅ ጥርት ያለ ቅርፊት።',
  'Shattering crisp underside, soaring honeycomb crumb, light melt-in-mouth bite.':
    'በጣም ጥርት ያለ የታችኛው ክፍል፣ ከፍ ያለ የማር እንጀራ ውስጣዊ ክፍል፣ በአፍ የሚሟሟ ቀላል ንክሻ።',
  'Savory roasted mushroom aroma, crisp crust without water pooling.':
    'መዓዛ ያለው የተጠበሰ እንጉዳይ ሽታ፣ ውሃ ሳይቋጥር ጥርት ያለ ቅርፊት።',
  'Hot crisp crust contrasted with silky unbaked prosciutto and peppery rocket.':
    'ሞቅ ያለ ጥርት ያለ ቅርፊት ከሐር መሰል ያልበሰለ ፕሮሹቶ (Prosciutto) እና ሮኬት ቅጠል (Rocket) ጋር።',
  'Crisp olive-oil exterior, generous balanced filling, clean cut.':
    'ጥርት ያለ የወይራ ዘይት ውጫዊ ክፍል፣ በቂ የተመጣጠነ መሙያ፣ ንጹህ መቆረጥ።',
  'Uniform bite-sized golden rounds, neat edge retention.':
    'ወጥ ትናንሽ ወርቃማ ክቦች፣ ንጹህ የጠርዝ ቅርጽ።',
  'Balanced earthy truffle aroma without bitterness, crisp airy crust.':
    'መራራነት የሌለው የተመጣጠነ የትራፍል (Truffle) መዓዛ፣ ጥርት ያለ አየር የተሞላበት ቅርፊት።',
  'Pleasant bitter-sweet greens balanced with smoky melted provola and rich sausage.':
    'ከቀለጠ ፕሮቮላ (Provola) እና ከበለጸገ ቋሊማ ጋር የተመጣጠነ አረንጓዴ ቅጠል።',
  'Sweet melting onion bed, crisp olive-oil bread base, geometric anchovy lattice.':
    'ጣፋጭ የበሰለ ሽንኩርት ንብርብር፣ ጥርት ያለ የወይራ ዘይት ዳቦ መሠረት፣ የተመጣጠነ የአንቾቪ (Anchovy) ዲዛይን።',
  'Crackled golden exterior, moist marzipan-soft interior, gluten-free.':
    'የተሰነጠቀ ወርቃማ ውጫዊ ክፍል፣ እርጥበት ያለው እንደ ማርዚፓን (Marzipan) ለስላሳ ውስጣዊ ክፍል፣ ከግሉተን ነጻ (Gluten-free)።',
  'Moist aromatic crumb, even rise, naturally dairy- and egg-free.':
    'እርጥበት ያለው መዓዛማ ውስጣዊ ክፍል፣ እኩል መነሳት፣ በተፈጥሮ ከወተት እና እንቁላል ነጻ።',
  'Tall straight rise, flaky layered crumb, clean plant-dairy flavour.':
    'ረጅም ቀጥ ያለ መነሳት፣ የተነባበረ ውስጣዊ ክፍል፣ ንጹህ የእፅዋት ወተት ጣዕም።',
  'Crisp thin cheesy crust, hollow chewy mochi-like interior, 100% gluten-free.':
    'ጥርት ያለ ስስ የአይብ ቅርፊት፣ ባዶ የሚታኘክ እንደ ሞቺ (Mochi) ያለ ውስጣዊ ክፍል፣ 100% ከግሉተን ነጻ።',
  'Fragrant marmalade-bright moist crumb with gentle polenta texture.':
    'መዓዛ ያለው የማርማላታ ብሩህ እርጥብ ውስጣዊ ክፍል ከቀላል የፖሌንታ (Polenta) ይዘት ጋር።',
  'Tender almond-crunch crumb glistening with tart lemon syrup.':
    'በኮምጣጣ የሎሚ ሽሮፕ የሚያንጸባርቅ ለስላሳ የአልመንድ ውስጣዊ ክፍል።',
  'Delicate crisp crust over dense moist truffle-like almond interior.':
    'ከጥቅጥቅ ያለ እርጥብ እንደ ትራፍል ካለ የአልመንድ ውስጣዊ ክፍል በላይ ስስ ጥርት ያለ ቅርፊት።',
  'Silky dense truffle texture that cuts into razor-clean slices when chilled.':
    'ሲቀዘቅዝ በንጽህና የሚቆረጥ ሐር መሰል ጥቅጥቅ ያለ የትራፍል (Truffle) ይዘት።',
  'Light, intensely fragrant citrus-almond crumb without flour.':
    'ያለ ዱቄት የተዘጋጀ ቀላል፣ በጣም መዓዛ ያለው የሲትረስ-አልመንድ ውስጣዊ ክፍል።',
  'Moist tender spiced crumb, even carrot shreds, balanced tangy frosting.':
    'እርጥበት ያለው ለስላሳ የተቀመመ ውስጣዊ ክፍል፣ እኩል የተፈጨ ካሮት፣ የተመጣጠነ ኮምጣጣ ፍሮስቲንግ (Frosting)።',
  'Balanced roasted coffee depth, crunchy walnuts, light sponge crumb.':
    'የተመጣጠነ የተጠበሰ ቡና ጣዕም፣ ጥርት ያሉ ዋልነቶች (Walnuts)፣ ቀላል የስፖንጅ ውስጣዊ ክፍል።',
  'Velvety fragrant crumb with caramelised banana aroma.':
    'ሐር መሰል መዓዛ ያለው ውስጣዊ ክፍል ከካራሜላይዝድ ሙዝ መዓዛ ጋር።',
  'Clean unbroken spiral without cracking, springy light crumb.':
    'ሳይሰነጠቅ ንጹህ ያልተሰበረ ጥቅል፣ ሲነካ የሚመለስ ቀላል ውስጣዊ ክፍል።',
  'Evenly suspended plump fruit, dense dark spiced crumb, unburned outer crust.':
    'በእኩል የተሰራጩ የበሰሉ ፍራፍሬዎች፣ ጥቅጥቅ ያለ ጥቁር የተቀመመ ውስጣዊ ክፍል፣ ያልተቃጠለ ውጫዊ ቅርፊት።',
  'Distinct red cherry and white cream contrast, moist Kirsch-scented sponge.':
    'ግልጽ የቀይ ቼሪ (Cherry) እና ነጭ ክሬም ንጽጽር፣ በኪርሽ (Kirsch) መዓዛ ያለው እርጥብ ስፖንጅ።',
  'Crisp razor-straight geometric strata under 3 cm tall, glossy mirror glaze.':
    'ከ3 cm በታች ከፍታ ያላቸው ቀጥ ያሉ ንብርብሮች፣ አንጸባራቂ መስታወት ግሌዝ (Mirror glaze)።',
  'Ultra-moist tropical spiced crumb studded with crunchy pecans.':
    'በጥርት ያሉ ፒካን ለውዞች (Pecans) የተሞላ እጅግ እርጥበት ያለው የተቀመመ ውስጣዊ ክፍል።',
  'Clean vertical slices, balanced espresso bitterness against silky mascarpone.':
    'ንጹህ ቀጥ ያሉ ቁርጥራጮች፣ ከሐር መሰል ማስካርፖኔ (Mascarpone) ጋር የተመጣጠነ የኤስፕሬሶ መራራነት።',
  'Crisp symmetrical 2 × 2 pink-and-gold squares, seamless marzipan seam.':
    'እኩል 2 × 2 ሮዝ-እና-ወርቃማ ካሬዎች (Battenberg)፣ እንከን የለሽ የማርዚፓን (Marzipan) መጋጠሚያ።',
  'Smooth dark chocolate glaze coat, tangy apricot ribbon, classic tender dry-rich crumb.':
    'ለስላሳ ጥቁር ቸኮሌት ግሌዝ ሽፋን፣ ኮምጣጣ የአፕሪኮት ንብርብር፣ ክላሲክ ለስላሳ የበለጸገ ውስጣዊ ክፍል።',
  'Close, velvety crumb ideal for carving/fondant work; crisp lemon-scented top.':
    'ለመቅረጽ/ለፎንዳንት ሥራ ተስማሚ የሆነ ጥቅጥቅ ያለ ሐር መሰል ውስጣዊ ክፍል፤ ጥርት ያለ የሎሚ መዓዛ ያለው የላይኛው ክፍል።',
  'Snow-white fluffy crumb, clean natural coconut aroma.':
    'እንደ በረዶ ነጭ አየር የተሞላበት ውስጣዊ ክፍል፣ ንጹህ የተፈጥሮ ኮኮነት መዓዛ።',
  'Natural sage-green crumb, intense roasted pistachio flavour, tender bite.':
    'ተፈጥሯዊ አረንጓዴ ውስጣዊ ክፍል፣ ኃይለኛ የተጠበሰ ፒስታቺዮ (Pistachio) ጣዕም፣ ለስላሳ ንክሻ።',
  'Tall uncracked golden dome, jiggly souffle-soft melt-in-mouth crumb.':
    'ረጅም ያልተሰነጠቀ ወርቃማ ጉልላት፣ የሚንቀጠቀጥ እንደ ሱፍሌ (Soufflé) ለስላሳ በአፍ የሚሟሟ ውስጣዊ ክፍል።',
  'Intact baked centre marzipan layer, toasted almond crown, tender spiced fruit crumb.':
    'ያልተበላሸ የተጋገረ መሃል የማርዚፓን (Marzipan) ንብርብር፣ የተጠበሰ አልመንድ ሽፋን፣ ለስላሳ የተቀመመ ፍራፍሬ ውስጣዊ ክፍል።',
  'Sharp square geometry, soaked chocolate outer rim without soggy core, clean coconut coat.':
    'ንጹህ ካሬ ቅርጽ፣ መሃሉ ሳይረጥብ በቸኮሌት የራሰ ውጫዊ ጠርዝ፣ ንጹህ የኮኮነት ሽፋን።',
  'Biscuit-crisp golden cross-hatched crust enclosing silky vanilla-rum custard.':
    'ሐር መሰል የቫኒላ-ረም ካስታርድን የያዘ እንደ ብስኩት ጥርት ያለ ወርቃማ ቅርፊት።',
  'Tender moist fruity-citrus crumb that stays soft for 4 days.':
    'ለ4 ቀናት ለስላሳ ሆኖ የሚቆይ ለስላሳ እርጥብ የፍራፍሬ-ሲትረስ ውስጣዊ ክፍል።',
  'Six uniform thin strata, shattering amber caramel fan slices cleanly.':
    'ስድስት ወጥ ስስ ንብርብሮች፣ በንጽህና የሚቆረጥ ጥርት ያለ አምበር ካራሜል (Dobos Torte)።',
  'Crisp thin crust, dense fudge-sticky centre; serve with lightly whipped cream.':
    'ጥርት ያለ ስስ ቅርፊት፣ ጥቅጥቅ ያለ የሚያጣብቅ መሃል፤ በቀስታ ከተመታ ክሬም ጋር ያቅርቡ።',
  'Velvety dark mahogany crumb, intense bitter-sweet cocoa flavour.':
    'ሐር መሰል ጥቁር ማሆጋኒ ውስጣዊ ክፍል፣ ኃይለኛ የኮኮዋ ጣዕም።',
  'Bright zesty lime glaze, moist coconut-studded tender crumb.':
    'ብሩህ የሎሚ (Lime) ግሌዝ፣ በኮኮነት የተሞላ እርጥብ ለስላሳ ውስጣዊ ክፍል።',
  'Smooth dome silhouette, crisp pastel green marzipan, cloud-light cream ratio.':
    'ለስላሳ ጉልላት ቅርጽ፣ ጥርት ያለ ቀላል አረንጓዴ ማርዚፓን (Marzipan)፣ እንደ ደመና ቀላል የክሬም መጠን።',
  'Distinct high-contrast vanilla and dark cocoa marbling without muddy blending.':
    'ሳይደበላለቅ ግልጽ የሆነ የቫኒላ እና ጥቁር ኮኮዋ እብነ በረድ ቅርጽ (Marbling)።',
  'Soaring volume, ultra-springy chiffon bounce, silky moist crumb.':
    'ከፍ ያለ መጠን፣ ሲነካ ወዲያውኑ የሚመለስ የሺፎን (Chiffon) ልስላሴ፣ ሐር መሰል እርጥብ ውስጣዊ ክፍል።',
  'Smooth pastry cream filling that stays firm when sliced, glossy chocolate top.':
    'ሲቆረጥ ጠንክሮ የሚቆይ ለስላሳ የፓስትሪ ክሬም መሙያ፣ አንጸባራቂ የቸኮሌት የላይኛው ክፍል።',
  'Rich toasted butterscotch-caramel crust over tender yellow crumb.':
    'ለስላሳ ቢጫ ውስጣዊ ክፍል ላይ የበለጸገ የተጠበሰ የባተርስኮች-ካራሜል (Butterscotch) ቅርፊት።',
  'Nutty toasted pecan fragrance, moist butterscotch crumb.':
    'የተጠበሰ የፒካን ለውዝ (Pecans) መዓዛ፣ እርጥበት ያለው የባተርስኮች ውስጣዊ ክፍል።',
  'Earthy sweet parsnip and woodsy maple balance without heaviness.':
    'ሳይከብድ የተመጣጠነ የፓርስኒፕ (Parsnip) እና የሜፕል (Maple) ጣፋጭነት።',
  'Fudgy moist malted dark crumb topped to resemble a pint foam head.':
    'እንደ መጠጥ አረፋ በሚመስል ነጭ ሽፋን የተጌጠ እርጥብ የብቅል ጥቁር ውስጣዊ ክፍል።',
  'Uniform fine golden sponge crumb ideal for syruping in entremets.':
    'ለኬኮች (Entremets) በሽሮፕ ለማርጠብ ተስማሚ የሆነ ወጥ ጥሩ ወርቃማ የስፖንጅ ውስጣዊ ክፍል።',
  'Silky espresso buttercream, crisp almond skirt, clean layered cut.':
    'ሐር መሰል የኤስፕሬሶ ቅቤ ክሬም፣ ጥርት ያለ የአልመንድ ጎን፣ ንጹህ የተነባበረ መቆረጥ።',
  'Snow-white sharp cream finish, fresh bright strawberries, delicate airy sponge.':
    'እንደ በረዶ ነጭ ንጹህ የክሬም ሽፋን፣ ትኩስ ደማቅ እንጆሪዎች፣ ስስ አየር የተሞላበት ስፖንጅ።',
  'Bright natural orange oil aroma lifting rich dark chocolate crumb.':
    'የበለጸገ ጥቁር ቸኮሌት ውስጣዊ ክፍልን የሚያነሳ ብሩህ የተፈጥሮ ብርቱካን ዘይት መዓዛ።',
  'Aromatic roasted walnut crumb, light golden crust.':
    'መዓዛ ያለው የተጠበሰ ዋልነት ውስጣዊ ክፍል፣ ቀላል ወርቃማ ቅርፊት።',
  'Deep velvet moistness with earthy-sweet chocolate depth (no raw beet taste).':
    'ጥልቅ እርጥበት ከበለጸገ የቸኮሌት ጣዕም ጋር (ጥሬ የቀይ ሥር ጣዕም የሌለበት)።',
  'Intense toasted hazelnut fragrance, tender crumbly-moist texture.':
    'ኃይለኛ የተጠበሰ ሄዝልነት (Hazelnut) መዓዛ፣ ለስላሳ እርጥብ ይዘት።',
  'Dense fudgy white-chocolate crumb sturdy enough for stacked tiered cakes.':
    'ለተደራረቡ ኬኮች የሚሆን ጥቅጥቅ ያለ ጠንካራ የነጭ ቸኮሌት ውስጣዊ ክፍል።',
  'High cracked top, moist nutty crumb.':
    'ከፍ ያለ የተሰነጠቀ የላይኛው ክፍል፣ እርጥበት ያለው የለውዝ ውስጣዊ ክፍል።',
  'Crisp cinnamon-sugar crust, jammy fruit pockets inside tender sponge.':
    'ጥርት ያለ የቀረፋ-ስኳር ቅርፊት፣ በለስላሳ ስፖንጅ ውስጥ የበሰለ ፍራፍሬ።',
  'Tender almond sponge cradling juicy caramelised pears.':
    'እርጥብ ካራሜላይዝድ ፒርሶችን (Pears) የያዘ ለስላሳ የአልመንድ ስፖንጅ።',
  'Tall uncracked golden dome, fluffy yet rich traditional curd-cheese crumb.':
    'ረጅም ያልተሰነጠቀ ወርቃማ ጉልላት፣ ቀላል ግን የበለጸገ ባህላዊ የአይብ ኬክ ውስጣዊ ክፍል።',
  'Crunchy honeyed almond crust, soft yeast crumb, cool vanilla cream core.':
    'ጥርት ያለ የማር አልመንድ ቅርፊት፣ ለስላሳ የእርሾ ውስጣዊ ክፍል፣ ቀዝቃዛ የቫኒላ ክሬም መሃል።',
  'Tender moist nutty crumb, nicely domed tops, rich bran-molasses taste.':
    'ለስላሳ እርጥብ የለውዝ ውስጣዊ ክፍል፣ ውብ ጉልላት ቅርጽ፣ የበለጸገ የስንዴ ገለባ-ሞላሰስ ጣዕም።',
  'Tall straight-walled rise with crisp golden top and light flaky crumb.':
    'ቀጥ ያለ ረጅም መነሳት ከጥርት ያለ ወርቃማ የላይኛው ክፍል እና ቀላል የተነባበረ ውስጣዊ ክፍል ጋር።',
  'Crisp cheesy crust, tender flaky savoury crumb.':
    'ጥርት ያለ የአይብ ቅርፊት፣ ለስላሳ የተነባበረ ጨዋማ ውስጣዊ ክፍል።',
  'Craggy crisp crust, tender biscuit-like crumb, hollow tap sound.':
    'ሸካራ ጥርት ያለ ቅርፊት፣ ለስላሳ እንደ ብስኩት ያለ ውስጣዊ ክፍል፣ ሲመታ ባዶ ድምፅ።',
  'Flour-dusted flat toasted sides, soft steaming crumb when split.':
    'በዱቄት የተነሰነሱ ጠፍጣፋ የተጠበሱ ጎኖች፣ ሲከፈት ለስላሳ ትኩስ ውስጣዊ ክፍል።',
  'Crackling browned buttered edge, tender moist golden corn crumb.':
    'ጥርት ያለ ቡናማ የቅቤ ጠርዝ፣ ለስላሳ እርጥብ ወርቃማ የበቆሎ ውስጣዊ ክፍል።',
  'Crisp melted cheese crown, moist tender crumb without tunnelling.':
    'ጥርት ያለ የቀለጠ አይብ ሽፋን፣ ቀዳዳዎች የሌሉበት እርጥበት ያለው ለስላሳ ውስጣዊ ክፍል።',
  'Soaring hollow golden cups with crisp rims and eggy soft base.':
    'ረጅም ባዶ ወርቃማ ጽዋዎች ከጥርት ያሉ ጠርዞች እና ለስላሳ መሠረት ጋር።',
  'Straight uncracked hollow shells, mirror-gloss glaze, full creamy centre.':
    'ቀጥ ያሉ ያልተሰነጠቁ ባዶ ቅርፊቶች፣ አንጸባራቂ ግሌዝ፣ ሙሉ ክሬማዊ መሃል።',
  'Paper-thin blistered golden filo, spiced tender apple core.':
    'እንደ ወረቀት ስስ አረፋ ያለው ወርቃማ ፊሎ (Filo)፣ የተቀመመ ለስላሳ የፖም መሃል።',
  'Symmetrical heart-scroll layers, glossy amber caramelisation.':
    'እኩል የልብ ጥቅል ንብርብሮች (Palmier)፣ አንጸባራቂ አምበር ካራሜላይዜሽን።',
  'Crisp sugared pastry scrolls with toasted nutty cocoa ribbons.':
    'ጥርት ያሉ በስኳር የተሸፈኑ የፓስትሪ ጥቅሎች ከተጠበሰ የለውዝ ኮኮዋ መስመሮች ጋር።',
  'Glass-like amber caramelised exterior, flaky salted-butter layered core.':
    'እንደ ብርጭቆ አምበር ካራሜላይዝድ ውጫዊ ክፍል፣ የተነባበረ የጨው ቅቤ መሃል።',
  'Crisp bittersweet dark caramelised crust, custardy vanilla-rum honeycomb interior.':
    'ጥርት ያለ ጥቁር ካራሜላይዝድ ቅርፊት፣ እንደ ካስታርድ ያለ የቫኒላ-ረም የማር እንጀራ ውስጣዊ ክፍል።',
  'Crisp toasted almond crust, rich baked almond-cream centre, flaky soaked layers.':
    'ጥርት ያለ የተጠበሰ አልመንድ ቅርፊት፣ የበለጸገ የተጋገረ የአልመንድ-ክሬም መሃል፣ የተነባበሩ የራሱ ንብርብሮች።',
  'Shattering crisp caramelised pastry layers, clean feathered chevron top, neat slices.':
    'በጣም ጥርት ያሉ ካራሜላይዝድ የፓስትሪ ንብርብሮች፣ ንጹህ የላባ ቅርጽ የላይኛው ክፍል፣ ንጹህ ቁርጥራጮች።',
  'Crisp almond-studded choux crown, velvety rich roasted hazelnut praline cream.':
    'በአልመንድ የተሸፈነ ጥርት ያለ የሹ አክሊል፣ ሐር መሰል የበለጸገ የተጠበሰ ሄዝልነት ፕራሊን ክሬም።',
  'Paper-thin crisp layered wrapper around juicy spiced apple filling.':
    'እርጥብ የተቀመመ የፖም መሙያን የከበበ እንደ ወረቀት ስስ ጥርት ያለ የተነባበረ ሽፋን።',
  'Light puffed golden hollow interior, snowed generously with icing sugar.':
    'ቀላል የተነፋ ወርቃማ ባዶ ውስጣዊ ክፍል፣ በብዛት በአይሲንግ ስኳር የተሸፈነ።',
  'Straight vertical lamination rising 5+ cm high without tilting.':
    'ሳይዘነበል ከ5 cm በላይ ቀጥ ብሎ የሚነሳ መነባበር (Lamination)።',
  'Straight symmetrical cone, crisp glass-like caramel shell, unsoftened choux puffs.':
    'ቀጥ ያለ እኩል ኮን (Cone)፣ ጥርት ያለ እንደ ብርጭቆ ያለ የካራሜል ሽፋን፣ ያልለሰለሱ የሹ ፓፎች።',
  'Intact graceful S-curve necks, clean fanned wings over crisp Chantilly rosette.':
    'ያልተሰበሩ ውብ የኤስ ቅርጽ (S-Curve) አንገቶች፣ ከጥርት ያለ የሻንቲሊ ሮዜት በላይ ንጹህ ክንፎች።',
  'Flaky tall pastry well, silky aerated vanilla chiboust, crackly caramelised cap.':
    'የተነባበረ ረጅም የፓስትሪ ቅርፊት፣ ሐር መሰል አየር የተሞላበት የቫኒላ ሺቡስት (Chiboust)፣ ጥርት ያለ ካራሜላይዝድ ሽፋን።',
  'Crunchy sugar-crusted layered puff enclosing bright tangy lemon curd.':
    'ብሩህ ኮምጣጣ የሎሚ ከርድን (Lemon curd) የያዘ ጥርት ያለ በስኳር የተሸፈነ የተነባበረ ፓፍ።',
  'High puffed scalloped rim, crisp scored leaf lines, zero compote leakage.':
    'ከፍ ያለ የተነፋ ጠርዝ፣ ጥርት ያሉ የቅጠል መስመሮች፣ ምንም የኮምፖት መፍሰስ የሌለበት።',
  'Softer brioche-like honeycomb crumb inside crisp golden citrus-scented shell.':
    'ጥርት ባለ ወርቃማ የሲትረስ መዓዛ ባለው ቅርፊት ውስጥ ለስላሳ እንደ ብሪዮሽ ያለ የማር እንጀራ ውስጣዊ ክፍል።',
  'Dramatic fanned crisp concentric fins with warm citrus-ricotta semolina heart.':
    'ውብ የተዘረጉ ጥርት ያሉ ንብርብሮች ከሞቅ ያለ የሲትረስ-ሪኮታ ሴሞሊና መሃል ጋር (Sfogliatella)።',
  'Crisp browned pastry bottom, tender caramelised apples.':
    'ጥርት ያለ ቡናማ የፓስትሪ መሠረት፣ ለስላሳ ካራሜላይዝድ ፖሞች።',
  'Crisp golden tart shell, razor-neat overlapping apple petals, glossy apricot sheen.':
    'ጥርት ያለ ወርቃማ የታርት ቅርፊት፣ እርስ በርስ የተደራረቡ ንጹህ የፖም ቅጠሎች፣ አንጸባራቂ የአፕሪኮት ውበት።',
  'Crisp caramelised brown-butter edge, tender moist almond crumb.':
    'ጥርት ያለ ካራሜላይዝድ የቡናማ ቅቤ ጠርዝ፣ ለስላሳ እርጥብ የአልመንድ ውስጣዊ ክፍል።',
  'Crisp hollow golden shell, light cool cream filling, clean dome silhouette.':
    'ጥርት ያለ ባዶ ወርቃማ ቅርፊት፣ ቀላል ቀዝቃዛ የክሬም መሙያ፣ ንጹህ የጉልላት ቅርጽ።',
  'Flaky crisp plaited pastry cradling rich moist custard-almond centre.':
    'የበለጸገ እርጥብ የካስታርድ-አልመንድ መሃልን የያዘ የተነባበረ ጥርት ያለ የተጎነጎነ ፓስትሪ።',
  'Firm sliceable velvet vanilla custard without weeping, crisp top glaze.':
    'ውሃ ሳይለቅ ለመቁረጥ የሚመች ጠንካራ ለስላሳ የቫኒላ ካስታርድ፣ ጥርት ያለ የላይኛው ግሌዝ።',
  'Razor-clean satin fondant drape without pooling or cracking.':
    'ሳይፈስ ወይም ሳይሰነጠቅ ንጹህ ለስላሳ የፎንዳንት (Fondant) ሽፋን።',
  'Crisp buttery shells, glossy jewel-like fresh fruit mosaic.':
    'ጥርት ያሉ የቅቤ ቅርፊቶች፣ አንጸባራቂ እንደ ዕንቁ የሚያምር ትኩስ የፍራፍሬ አደራደር።',
  'Crisp layered golden spirals with melted savoury cheese edges.':
    'ጥርት ያሉ የተነባበሩ ወርቃማ ጥቅሎች ከቀለጠ ጨዋማ የአይብ ጠርዞች ጋር።',
  'Snappy biscuit shell, smooth vanilla cream, vibrant glossy berries.':
    'ጥርት ያለ የብስኩት ቅርፊት፣ ለስላሳ የቫኒላ ክሬም፣ ደማቅ አንጸባራቂ ቤሪዎች።',
  'Mirror-smooth ganache surface without air bubbles, crisp cocoa pastry.':
    'የአየር አረፋ የሌለበት እንደ መስታወት ለስላሳ የጋናሽ (Ganache) ገጽታ፣ ጥርት ያለ የኮኮዋ ፓስትሪ።',
  'Puffed golden almond cream framing tender vanilla pears inside crisp shell.':
    'ጥርት ባለ ቅርፊት ውስጥ ለስላሳ የቫኒላ ፒርሶችን የከበበ የተነፋ ወርቃማ የአልመንድ ክሬም።',
  'Tall symmetrical laminated crown, intricate browned scoring, rich rum-almond heart.':
    'ረጅም እኩል የተነባበረ አክሊል፣ ውብ ቡናማ ስንጥቆች፣ የበለጸገ የረም-አልመንድ መሃል።',
  'Domed flaky shell, crisp pinwheel scoring, moist nutty almond core.':
    'ጉልላት የተነባበረ ቅርፊት፣ ጥርት ያለ የፒንዊል (Pinwheel) ስንጥቅ፣ እርጥበት ያለው የለውዝ አልመንድ መሃል።',
  'Crisp uniform corkscrew twists, nutty roasted cheese aroma.':
    'ጥርት ያሉ ወጥ የተጠማዘዙ ዘንጎች፣ የተጠበሰ የአይብ መዓዛ።',
  'Crisp cheesy exterior, airy hollow savoury interior.':
    'ጥርት ያለ የአይብ ውጫዊ ክፍል፣ አየር የተሞላበት ባዶ ጨዋማ ውስጣዊ ክፍል።',
  'Distinct honeycomb lamination spiral, flaky crisp crust, two neat chocolate cores.':
    'ግልጽ የማር እንጀራ መነባበር፣ የተነባበረ ጥርት ያለ ቅርፊት፣ ሁለት ንጹህ የቸኮሌት መሃሎች።',
  'Tight glossy snail spiral, creamy custard ribbons, plump unburnt raisins.':
    'ጥብቅ አንጸባራቂ ጠመዝማዛ ቅርጽ፣ ክሬማዊ የካስታርድ ንብርብሮች፣ ያልተቃጠሉ የበሰሉ ዘቢቦች።',
  'Soft tear-apart square sides, glossy sticky top, fragrant spiced fruit spiral.':
    'በቀላሉ የሚነጣጠሉ ለስላሳ ጎኖች፣ አንጸባራቂ የሚያጣብቅ የላይኛው ክፍል፣ መዓዛ ያለው የተቀመመ የፍራፍሬ ጥቅል።',
  'Weightless airy crumb, distinct pale equatorial ring, zero greasiness.':
    'ቀላል አየር የተሞላበት ውስጣዊ ክፍል፣ በመሃል ግልጽ ገርጣ ቀለበት፣ ምንም ዘይት ያልበዛበት።',
  'Crisp folded windmill blades locked cleanly around glossy vanilla custard.':
    'አንጸባራቂ የቫኒላ ካስታርድ ዙሪያ በንጽህና የተቆለፉ ጥርት ያሉ የታጠፉ የንፋስ ወፍጮ ቅርጾች።',
  'Towering ruffled flaky layers exposed outside, rich creamy hidden filling.':
    'ከውጭ የሚታዩ ረጅም የተነባበሩ ንብርብሮች፣ በውስጥ የተደበቀ የበለጸገ ክሬማዊ መሙያ።',
  'Fragrant floral cardamom dough, neat braided knots, soft unburnt cinnamon folds.':
    'መዓዛ ያለው የኮረሪማ ሊጥ፣ ንጹህ የተጎነጎኑ ቋጠሮዎች፣ ያልተቃጠሉ ለስላሳ የቀረፋ ማጠፎች።',
  'Clean almond cross-sections, dry crisp snap ideal for dipping in coffee or Vin Santo.':
    'ንጹህ የአልመንድ ቁርጥራጮች፣ በቡና ወይም በቪን ሳንቶ (Vin Santo) ውስጥ ለመንከር ተስማሚ የሆነ ደረቅ ጥርት ያለ ስብራት።',
  'Toasted crisp coconut exterior, moist chewy sweet centre.':
    'የተጠበሰ ጥርት ያለ የኮኮነት ውጫዊ ክፍል፣ እርጥበት ያለው የሚታኘክ ጣፋጭ መሃል።',
  'Glossy crackled top, rich toasted-toffee chew without cakeyness.':
    'አንጸባራቂ የተሰነጠቀ የላይኛው ክፍል፣ እንደ ኬክ ሳይሆን የበለጸገ የተጠበሰ ቶፊ መታኘክ።',
  'Chewy buttery oat bar that holds together cleanly without crumbling.':
    'ሳይፈረከስ በንጽህና ተያይዞ የሚቆይ የሚታኘክ የቅቤ አጃ ቁርጥራጭ (Flapjack)።',
  'Distinct tangy cream-of-tartar lift, soft pillowy centre, crackled cinnamon crust.':
    'ግልጽ የክሬም ኦፍ ታርታር መነሳት፣ ለስላሳ መሃል፣ የተሰነጠቀ የቀረፋ ቅርፊት።',
  'Melt-in-mouth crumbly shortbread cradling glossy set jam jewel.':
    'አንጸባራቂ የረጋ ማርማላታ የያዘ በአፍ የሚሟሟ ለስላሳ ሾርትብሬድ።',
  'Sharp unspread cut edges, tender nutty spice sablé, bright jam window.':
    'ሳይዘረጉ ንጹህ የተቆረጡ ጠርዞች፣ ለስላሳ የለውዝ ቅመም ሳብሌ (Sablé)፣ ደማቅ የማርማላታ መስኮት።',
  'Thick chewy centre with crisp caramelised edges.':
    'ወፍራም የሚታኘክ መሃል ከጥርት ያሉ ካራሜላይዝድ ጠርዞች ጋር።',
  'Intense nutty toffee aroma, crinkled crisp rim, gooey chocolate-pooled centre.':
    'ኃይለኛ የለውዝ ቶፊ መዓዛ፣ የተሸበሸበ ጥርት ያለ ጠርዝ፣ የቀለጠ ቸኮሌት ያለበት ለስላሳ መሃል።',
  'Crisp buttery crumb with jewel-red and green mosaic slices.':
    'ጥርት ያለ የቅቤ ይዘት ከቀይ እና አረንጓዴ የፍራፍሬ ውበት ጋር።',
  'Crunchy toasted oat top and base sandwiching rich caramelised date paste.':
    'የበለጸገ ካራሜላይዝድ የቴምር ፓስታን የያዘ ጥርት ያለ የተጠበሰ አጃ የላይኛው እና የታችኛው ንብርብር።',
  'Delicate melt-in-mouth crumbly ball coated cleanly in white icing sugar.':
    'በነጭ አይሲንግ ስኳር በንጽህና የተሸፈነ በአፍ የሚሟሟ ለስላሳ ኳስ።',
  'Ultra-fragile meltaway cornstarch cookie hugging rich caramel dulce de leche.':
    'የበለጸገ ዱልሴ ደ ሌቼን (Dulce de leche) የያዘ እጅግ ስስ በአፍ የሚሟሟ የበቆሎ ስታርች ኩኪ።',
  'Caramelised golden crunch with chewy oat-coconut middle.':
    'ካራሜላይዝድ ወርቃማ ጥርትታ ከሚታኘክ የአጃ-ኮኮነት መሃል ጋር።',
  'Crisp star-piped ridges, ultra-delicate melt-on-tongue texture.':
    'ጥርት ያሉ በኮከብ አፍ የወጡ መስመሮች፣ በምላስ ላይ የሚሟሟ እጅግ ስስ ይዘት።',
  'Soft pillowy cocoa domes hugging thick snow-white cream.':
    'ወፍራም እንደ በረዶ ነጭ ክሬምን የያዙ ለስላሳ የኮኮዋ ጉልላቶች።',
  'Translucent crisp lace-like wafer with uniform curved arch.':
    'ወጥ ጠመዝማዛ ቅርጽ ያለው ብርሃን የሚያሳልፍ ጥርት ያለ ስስ ዌፈር (Tuile)።',
  'Lacy brittle honey-almond caramel backed with snappy glossy dark chocolate.':
    'ከስሩ አንጸባራቂ ጥቁር ቸኮሌት የተቀባ ቀዳዳ ያለው ጥርት ያለ የማር-አልመንድ ካራሜል።',
  'Crisp tender shortbread, opaque smooth white icing cap, neat cherry centre.':
    'ጥርት ያለ ለስላሳ ሾርትብሬድ፣ ለስላሳ ነጭ አይሲንግ ሽፋን፣ ንጹህ የቼሪ መሃል።',
  'Snap-crisp golden sablé with glossy crimson heart window.':
    'ጥርት ያለ ወርቃማ ሳብሌ (Sablé) ከሚያንጸባርቅ ቀይ የልብ መስኮት ጋር።',
  'Three clean strata: crisp pastry, tart berry ribbon, chewy toasted coconut crown.':
    'ሦስት ንጹህ ንብርብሮች፦ ጥርት ያለ ፓስትሪ፣ ኮምጣጣ የቤሪ ንብርብር፣ የሚታኘክ የተጠበሰ ኮኮነት ሽፋን።',
  'Clean mosaic cut revealing crisp biscuit, soft marshmallow and glossy fudge chocolate.':
    'ጥርት ያለ ብስኩት፣ ለስላሳ ማርሽማሎው እና አንጸባራቂ ቸኮሌት የሚያሳይ ንጹህ መቆረጥ።',
  'Crisp cross-hatched top, tender nutty savoury-sweet interior.':
    'ጥርት ያለ የመስቀል ቅርጽ የላይኛው ክፍል፣ ለስላሳ ጨዋማ-ጣፋጭ የለውዝ ውስጣዊ ክፍል።',
  'High-contrast snow-white crust split around rich fudgy brownie interior.':
    'በበለጸገ የብራውኒ ውስጣዊ ክፍል ዙሪያ የተሰነጠቀ እንደ በረዶ ነጭ ቅርፊት።',
  'Three distinct crisp strata without caramel squeezing out when sliced.':
    'ሲቆረጥ ካራሜሉ ሳይወጣ ሦስት ግልጽ ጥርት ያሉ ንብርብሮች።',
  'Crisp thin patterned wafers glued by chewy cinnamon-molasses caramel.':
    'በሚታኘክ የቀረፋ-ሞላሰስ ካራሜል የተጣበቁ ጥርት ያሉ ስስ ዌፈሮች (Stroopwafels)።',
  'Deep toasted caramel crunch, complex aromatic warm spice linger.':
    'ጥልቅ የተጠበሰ ካራሜል ጥርትታ፣ ዘላቂ መዓዛ ያለው ሞቅ ያለ የቅመም ጣዕም።',
  'Sparkling sugar crinkle fissures, chewy spicy molasses centre.':
    'የሚያንጸባርቅ የስኳር መሰነጠቅ፣ የሚታኘክ ቅመማማ የሞላሰስ መሃል።',
  'Sandy melt-in-mouth butter finger with glossy snappy chocolate coat.':
    'አንጸባራቂ ጥርት ያለ የቸኮሌት ሽፋን ያለው በአፍ የሚሟሟ የቅቤ ጣት።',
  'Rich toasted hazelnut aroma, clean dry snap.':
    'የበለጸገ የተጠበሰ ሄዝልነት መዓዛ፣ ንጹህ ደረቅ ስብራት።',
  'Snappy thin chocolate shell enclosing moist sweet coconut core.':
    'እርጥበት ያለው ጣፋጭ የኮኮነት መሃልን የያዘ ጥርት ያለ ስስ የቸኮሌት ቅርፊት።',
  'Bright clean lemon fragrance without bitter pith, tender short crumb.':
    'መራራነት የሌለው ብሩህ ንጹህ የሎሚ መዓዛ፣ ለስላሳ የሚፈረከስ ይዘት።',
  'Crisp pastry base, sweet-tart cherry ribbon, moist toasted almond cake top.':
    'ጥርት ያለ የፓስትሪ መሠረት፣ ጣፋጭ-ኮምጣጣ የቼሪ ንብርብር፣ እርጥበት ያለው የተጠበሰ አልመንድ ኬክ ሽፋን።',
  'Sharp straight dividing line between glossy black and white glazes, lemon-scented soft cake.':
    'በአንጸባራቂ ጥቁር እና ነጭ ግሌዞች መካከል ቀጥ ያለ መለያ መስመር፣ የሎሚ መዓዛ ያለው ለስላሳ ኬክ።',
  'Chewy spiced spice-bar strips that soften wonderfully after 1 day.':
    'ከ1 ቀን በኋላ በሚያምር ሁኔታ የሚለሰልሱ የሚታኘኩ የተቀመሙ ቁርጥራጮች።',
  'Crisp bitter cocoa biscuit balanced by creamy sweet peppermint crunch.':
    'በክሬማዊ ጣፋጭ የፔፐርሚንት (Peppermint) ጥርትታ የተመጣጠነ ጥርት ያለ የኮኮዋ ብስኩት።',
  'Delicate floral cardamom perfume, crisp sandy snap.':
    'ስስ የኮረሪማ መዓዛ፣ ጥርት ያለ አሸዋማ ስብራት።',
  'Vibrant jade-green interior, earthy umami tea note balanced with creamy white chocolate.':
    'ደማቅ አረንጓዴ ውስጣዊ ክፍል፣ ከክሬማዊ ነጭ ቸኮሌት ጋር የተመጣጠነ የማቻ (Matcha) ሻይ ጣዕም።',
  'Soft chewy texture, warm toasted pecan crunch and distinct maple finish.':
    'ለስላሳ የሚታኘክ ይዘት፣ የተጠበሰ ፒካን ለውዝ ጥርትታ እና ግልጽ የሜፕል (Maple) ጣዕም።',
  'Wholesome chewy oat bite packed with rich cocoa and melted chocolate.':
    'በበለጸገ ኮኮዋ እና በቀለጠ ቸኮሌት የተሞላ የሚታኘክ የአጃ ንክሻ።',
  'Pillowy moist cake-cookie interior with bright sweet-tart lemon glaze.':
    'ለስላሳ እርጥብ የኬክ-ኩኪ ውስጣዊ ክፍል ከብሩህ ጣፋጭ-ኮምጣጣ የሎሚ ግሌዝ ጋር።',
  'Warm butterscotch notes, crisp edge and sandy centre.':
    'ሞቅ ያለ የባተርስኮች (Butterscotch) ጣዕም፣ ጥርት ያለ ጠርዝ እና አሸዋማ መሃል።',
  'Hearty golden cookie generously packed with chewy fruit and crisp nuts.':
    'በሚታኘክ ፍራፍሬ እና ጥርት ያለ ለውዝ በብዛት የተሞላ ወርቃማ ኩኪ።',
  'Two-tone deep chocolate indulgence with sharp clean bar edges.':
    'ንጹህ የቁርጥራጭ ጠርዞች ያሉት ባለ ሁለት ቀለም ጥልቅ የቸኮሌት ጣፋጭ።',
  'Bright electric-tart lime custard over crisp toasted coconut shortbread.':
    'ጥርት ባለ የተጠበሰ ኮኮነት ሾርትብሬድ ላይ ብሩህ ኮምጣጣ የሎሚ (Lime) ካስታርድ።',
  'Sharp embossed geometric pattern, crumbly floral semolina shell.':
    'ግልጽ የታተመ ዲዛይን፣ የሚፈረከስ መዓዛ ያለው የሴሞሊና ቅርፊት።',
  'Porcelain-white unbrowned colour, dissolves instantly on the palate.':
    'ቡናማ ያልሆነ እንደ ሸክላ ነጭ ቀለም፣ ወዲያውኑ በአፍ ውስጥ የሚሟሟ።',
  'Tender flaky cream-cheese pastry layers with jammy nutty spiral.':
    'ለስላሳ የተነባበሩ የክሬም ቺዝ ፓስትሪ ንብርብሮች ከማርማላታ እና ለውዝ ጥቅል ጋር።',
  'Sharp upright pinched corners that stay closed during baking.':
    'በመጋገር ጊዜ ተዘግተው የሚቆዩ ቀጥ ያሉ የተቆነጠጡ ማዕዘኖች።',
  'Clean contrast between crisp golden cookie base and glossy fudgy brownie crown.':
    'ጥርት ባለ ወርቃማ የኩኪ መሠረት እና አንጸባራቂ የብራውኒ ሽፋን መካከል ግልጽ ንጽጽር።',
  'Tender beef in glossy rich gravy, flaky golden crust with unsoaked bottom.':
    'አንጸባራቂ በለጸገ መረቅ ውስጥ ለስላሳ የበሬ ሥጋ፣ የታችኛው ክፍል ያልረጠበ የተነባበረ ወርቃማ ቅርፊት።',
  'Shattering flaky golden shell wrapping juicy cooked meat (>75 °C).':
    'በደንብ የበሰለ እርጥብ ሥጋን (>75 °C) የከበበ በጣም ጥርት ያለ የተነባበረ ወርቃማ ቅርፊት።',
  'Silky uncurdled bright lemon custard, snappy glazed golden crust.':
    'ያልተቆራረጠ ሐር መሰል ብሩህ የሎሚ ካስታርድ፣ ጥርት ያለ ወርቃማ ቅርፊት።',
  'Mirror-sheen dark ganache with clean fudgy slice and crisp chocolate crust.':
    'እንደ መስታወት የሚያንጸባርቅ ጥቁር ጋናሽ ከንጹህ መቆረጥ እና ጥርት ያለ የቸኮሌት ቅርፊት ጋር።',
  'Shattering crisp blistered filo top and base with dry seasoned greens inside.':
    'በውስጡ ደረቅ የተቀመሙ አረንጓዴ ቅጠሎችን የያዘ በጣም ጥርት ያለ አረፋ ያለው የፊሎ (Filo) የላይኛው እና የታችኛው ክፍል።',
  'Deep mahogany lacquered apples holding shape over crisp caramel-soaked puff.':
    'ጥርት ባለ በካራሜል በራሰ ፓፍ ፓስትሪ ላይ ቅርጻቸውን የያዙ ጥልቅ ማሆጋኒ ፖሞች።',
  'Toasted mahogany pecan crown over smooth set amber custard (non-runny slice).':
    'ለስላሳ የረጋ አምበር ካስታርድ (የማይፈስ) ላይ የተጠበሰ ማሆጋኒ የፒካን ለውዝ ሽፋን።',
  'Creamy pale-ivory tart lime custard that holds razor-clean wedges.':
    'ንጹህ ቁርጥራጮች ሆኖ የሚቆይ ክሬማዊ ገርጣ ኮምጣጣ የሎሚ (Lime) ካስታርድ።',
  'Set tender lemon-bright golden syrup filling, crisp pastry base.':
    'የረጋ ለስላሳ የሎሚ መዓዛ ያለው የጎልደን ሽሮፕ መሙያ፣ ጥርት ያለ የፓስትሪ መሠረት።',
  'Intact flaky blistered crust, clean rope crimp, juicy cumin-spiced filling.':
    'ያልተሰበረ የተነባበረ አረፋ ያለው ቅርፊት፣ ንጹህ የገመድ ቅርጽ ጠርዝ፣ እርጥብ በከሙን የተቀመመ መሙያ።',
  'Shattering crisp triangular packets with balanced salty feta & herb greens.':
    'በጣም ጥርት ያሉ ሶስት ማዕዘን ፓስትሪዎች ከተመጣጠነ ጨዋማ ፌታ (Feta) እና ቅጠላ ቅጠሎች ጋር።',
  'Crisp flaky non-greasy crust, aromatic spiced potato-pea interior.':
    'ዘይት ያልበዛበት ጥርት ያለ የተነባበረ ቅርፊት፣ መዓዛ ያለው የተቀመመ የድንች እና አተር ውስጣዊ መሙያ።',
  'Sturdy crisp pastry holding tender slow-steamed beef & vegetables.':
    'በቀስታ የበሰለ ለስላሳ የበሬ ሥጋ እና አትክልቶችን የያዘ ጠንካራ ጥርት ያለ ፓስትሪ።',
  'Flaky puffed golden triangles, creamy tangy melted cheddar core.':
    'የተነባበሩ የተነፉ ወርቃማ ሶስት ማዕዘኖች፣ ክሬማዊ ኮምጣጣ የቀለጠ ቼዳር አይብ (Cheddar) መሃል።',
  'Crisp flaky pastry collar with browned juicy sausage.':
    'ጥርት ያለ የተነባበረ የፓስትሪ ሽፋን ከቡናማ እርጥብ ቋሊማ ጋር።',
  'Crisp shell, vibrant sliceable curd, stable weeping-free toasted meringue.':
    'ጥርት ያለ ቅርፊት፣ የሚቆረጥ ደማቅ ከርድ (Curd)፣ ውሃ የማይለቅ የተጠበሰ ሜሪንግ (Meringue)።',
  'Crisp golden pastry, vibrant uncrushed berry geometry, smooth cream cushion.':
    'ጥርት ያለ ወርቃማ ፓስትሪ፣ ያልተጨፈለቁ ደማቅ ቤሪዎች አደራደር፣ ለስላሳ የክሬም ንብርብር።',
  'High flaky triangles with smoky crisp bacon and molten cheese.':
    'ከፍ ያሉ የተነባበሩ ሶስት ማዕዘኖች ከጥርት ያለ ቤከን እና ከቀለጠ አይብ ጋር።',
  'Tight overlapping golden braids, cooked juicy filling, crisp base.':
    'ጥብቅ እርስ በርስ የተደራረቡ ወርቃማ ጉንጉኖች፣ የበሰለ እርጥብ መሙያ፣ ጥርት ያለ መሠረት።',
  'Flaky golden rolls with creamy well-seasoned non-watery ricotta filling.':
    'ጥርት ያሉ ወርቃማ ጥቅሎች ውሃ ያልበዛበት በደንብ ከተቀመመ ክሬማዊ የሪኮታ (Ricotta) መሙያ ጋር።',
  'Crunchy golden crust, creamy intact saffron rice, molten stretchy cheese core.':
    'ጥርት ያለ ወርቃማ ቅርፊት፣ ክሬማዊ ሳፍሮን ሩዝ (Saffron rice)፣ የቀለጠ የሚለጠጥ የአይብ መሃል።',
  'Velvety molten-fudge butterscotch custard inside crisp pastry rim.':
    'ጥርት ባለ የፓስትሪ ጠርዝ ውስጥ ሐር መሰል የባተርስኮች ካስታርድ።',
  'Custard-soft inner swirls encased in shattering crisp seeded pastry.':
    'በጣም ጥርት ባለ በዘር በተሸፈነ ፓስትሪ የተከበቡ እንደ ካስታርድ ለስላሳ የውስጥ ጥቅሎች።',
  'Feather-light moist dark sponge drenched in glossy salted-butterscotch sauce.':
    'አንጸባራቂ የጨዋማ-ባተርስኮች መረቅ የጠገበ እንደ ላባ ቀላል እርጥብ ጥቁር ስፖንጅ።',
  'Smooth poreless custard with clean amber caramel pool (no scrambled edges).':
    'ቀዳዳ የሌለው ለስላሳ ካስታርድ ከንጹህ አምበር ካራሜል ጋር (ያልተቆራረጡ ጠርዞች)።',
  'Crisp toasted buttered points above silky set custard base.':
    'ከሐር መሰል የረጋ ካስታርድ መሠረት በላይ ጥርት ያሉ የተጠበሱ የቅቤ ጫፎች።',
  'Crunchy golden clumped streusel over tender tangy apples.':
    'ለስላሳ ኮምጣጣ ፖሞች ላይ ጥርት ያለ ወርቃማ ክራምብል (Streusel)።',
  'Feather-light tangy velvet mousse slicing neatly on crisp biscuit crust.':
    'ጥርት ባለ የብስኩት ቅርፊት ላይ በንጽህና የሚቆረጥ እንደ ላባ ቀላል ኮምጣጣ ሙስ (Mousse)።',
  'Tender custardy flan interior cradling juicy dark cherries; dust with icing sugar.':
    'እርጥብ ጥቁር ቼሪዎችን የያዘ ለስላሳ የካስታርድ ፍላን (Clafoutis) ውስጣዊ ክፍል፤ በአይሲንግ ስኳር ይነስንሱ።',
  'Clean unmoulded cake wall that releases rich flowing ganache upon cutting.':
    'ሲቆረጥ የበለጸገ ፈሳሽ ጋናሽ የሚያወጣ ንጹህ የኬክ ግድግዳ።',
  'Lush silky spoonable cream set naturally by citrus acidity—zero gelatine.':
    'ያለ ጄላቲን በሲትረስ አሲድነት በተፈጥሮ የረጋ ሐር መሰል በማንኪያ የሚበላ ክሬም (Posset)።',
  'Tender intact rice grains suspended in rich velvety custard.':
    'በበለጸገ ሐር መሰል ካስታርድ ውስጥ የተሰራጩ ለስላሳ ሙሉ የሩዝ ፍሬዎች።',
  'Weightless snow-white pillows floating in velvety custard with crisp caramel threads.':
    'በሐር መሰል ካስታርድ ውስጥ የሚንሳፈፉ እንደ በረዶ ነጭ ቀላል ሜሪንጎች ከጥርት ያሉ የካራሜል ክሮች ጋር።',
  'Silky dense truffle slice holding crisp terrine edges.':
    'ንጹህ የቴሪን (Terrine) ጠርዞችን የያዘ ሐር መሰል ጥቅጥቅ ያለ የትራፍል ቁርጥራጭ።',
  'Tender fragrant poached peach, vivid seedless crimson coulis, contrasting cold ice cream.':
    'ለስላሳ መዓዛ ያለው የበሰለ ኮክ፣ ደማቅ ዘር-አልባ ቀይ ኩሊ (Coulis)፣ ቀዝቃዛ አይስ ክሬም።',
  'Glossy chewy coconut-infused rice grains paired with sweet mango and salted cream drizzle.':
    'አንጸባራቂ የሚታኘክ የኮኮነት ሩዝ ከጣፋጭ ማንጎ እና ጨዋማ ክሬም ጠብታ ጋር።',
  'Ultra-dense pudding-mousse texture with bittersweet caramel-coffee depth.':
    'እጅግ ጥቅጥቅ ያለ የፑዲንግ-ሙስ ይዘት ከካራሜል-ቡና ጥልቅ ጣዕም ጋር።',
  'Silky rich toasted molasses-caramel custard without starch taste.':
    'የስታርች ጣዕም የሌለበት ሐር መሰል የበለጸገ የተጠበሰ ሞላሰስ-ካራሜል ካስታርድ።',
  'Clean ivory-mocha colour, delicate wobble, clean roasted espresso aroma.':
    'ንጹህ አይቮሪ-ሞካ ቀለም፣ ስስ መንቀጥቀጥ፣ ንጹህ የተጠበሰ ኤስፕሬሶ መዓዛ።',
  'Crisp sugared cobblestone biscuit top over syrupy tender peaches.':
    'ለስላሳ ሽሮፕ ባላቸው ኮኮች (Peaches) ላይ ጥርት ያለ በስኳር የተሸፈነ የብስኩት ሽፋን።',
  'Distinct luscious strata, non-oxidised bananas, cloud-light cream.':
    'ግልጽ ውብ ንብርብሮች፣ ያልጠቆሩ ሙዞች፣ እንደ ደመና ቀላል ክሬም።',
  'Spoon-coating silky richness without graininess.':
    'ሻካራነት የሌለው ማንኪያውን የሚሸፍን ሐር መሰል ብልጽግና።',
  'Puffed golden edges, jewel-bursting blueberries suspended in custardy batter.':
    'የተነፉ ወርቃማ ጠርዞች፣ በካስታርድ ሊጥ ውስጥ የተሰራጩ ብሉቤሪዎች (Blueberries)።',
  'Golden sponge floats cleanly to top while maple-cream reduces underneath to thick caramel sauce.':
    'የሜፕል-ክሬሙ ከስር ወደ ወፍራም የካራሜል መረቅ ሲቀንስ ወርቃማው ስፖንጅ በንጽህና ወደ ላይ ይንሳፈፋል።',
  'Snow-white uncracked eggshell crust, soft marshmallow core.':
    'እንደ በረዶ ነጭ ያልተሰነጠቀ ቅርፊት፣ ለስላሳ እንደ ማርሽማሎው ያለ መሃል (Pavlova)።',
  'Crisp meringue crunch contrasted with soft cream and fresh tart berries.':
    'ከለስላሳ ክሬም እና ትኩስ ኮምጣጣ ቤሪዎች ጋር የሚነጻጸር ጥርት ያለ የሜሪንግ ጥርትታ።',
  'Balanced coffee-chocolate lift cutting rich caramel and sweet banana.':
    'የበለጸገ ካራሜልን እና ጣፋጭ ሙዝን የሚያመጣጥን የቡና-ቸኮሌት ጣዕም።',
  'Straight vertical rise 4 cm above rim, airy molten-velvet centre.':
    'ከጠርዙ 4 cm በላይ ቀጥ ያለ መነሳት፣ አየር የተሞላበት ቀልጦ የሚፈስ ለስላሳ መሃል።',
  'Crisp choux contrasting cold creamy core and hot chocolate sauce.':
    'ቀዝቃዛ ክሬማዊ መሃልን እና ሞቅ ያለ የቸኮሌት መረቅን የሚያጣምር ጥርት ያለ ሹ (Choux)።',
  'Cloud-light steamed sponge bathed in glossy cascading golden syrup.':
    'በሚያንጸባርቅ ጎልደን ሽሮፕ የተነከረ እንደ ደመና ቀላል በእንፋሎት የበሰለ ስፖንጅ።',
  'Velvety sliceable frozen foam without ice crystals.':
    'የበረዶ ቅንጣቶች የሌሉበት ሐር መሰል ለመቁረጥ የሚመች የቀዘቀዘ ሙስ (Semifreddo)።',
  'Lush, lofty, wine-fragrant emulsion with zero curdling.':
    'ምንም መቆራረጥ የሌለበት ከፍ ያለ የወይን መዓዛ ያለው ሐር መሰል ድብልቅ (Sabayon)።',
  'Deep ruby wine-stained exterior, tender fragrant fruit, syrupy spiced reduction.':
    'ጥልቅ ቀይ በወይን የተቀባ ውጫዊ ክፍል፣ ለስላሳ መዓዛ ያለው ፍራፍሬ፣ ወፍራም የተቀመመ ሽሮፕ።',
  'Completely crimson dome holding sharp moulded shape when sliced.':
    'ሲቆረጥ ንጹህ ቅርጹን የሚይዝ ሙሉ በሙሉ ቀይ ጉልላት።',
  'Springy open sponge fully saturated with fragrant rum syrup without collapsing.':
    'ሳይወድቅ መዓዛ ባለው የረም ሽሮፕ ሙሉ በሙሉ የጠገበ ቀዳዳ ያለው ስፖንጅ።',
  'Bright golden mango mirror over velvety tropical-tangy mousse.':
    'ሐር መሰል ኮምጣጣ የማንጎ ሙስ ላይ ብሩህ ወርቃማ የማንጎ መስታወት ሽፋን።',
  'Light airy foamy cream with bright wine-citrus lift.':
    'ቀላል አየር የተሞላበት ክሬም ከብሩህ የወይን-ሲትረስ ጣዕም ጋር።',
  'Clean heart silhouette, airy light snow-white creaminess.':
    'ንጹህ የልብ ቅርጽ (Coeur à la crème)፣ አየር የተሞላበት ቀላል እንደ በረዶ ነጭ ክሬም።',
  'Lighter, slightly grainy traditional Italian texture, fresh citrus finish.':
    'ቀላል፣ በትንሹ ሻካራ ባህላዊ የጣሊያን ይዘት፣ ትኩስ የሲትረስ መዓዛ።',
  'Crisp toasted butter-bread exterior holding fragrant dry-set apple purée.':
    'መዓዛ ያለው ደረቅ የፖም ፑሬን የያዘ ጥርት ያለ የተጠበሰ የቅቤ-ዳቦ ውጫዊ ክፍል።',
  'Crisp chocolate-speckled crust above molten fudge custard.':
    'ከፈሳሽ ቸኮሌት ካስታርድ በላይ ጥርት ያለ የቸኮሌት ቅርፊት።',
  'Bright pink tender tart fruit contrasting sweet crunchy crumble.':
    'ጣፋጭ ጥርት ያለ ክራምብልን (Crumble) የሚያጅብ ደማቅ ሮዝ ለስላሳ ኮምጣጣ ፍራፍሬ።',
  'Intense fresh mango silkiness without icy shards.':
    'የበረዶ ቅንጣቶች የሌሉበት ኃይለኛ ትኩስ የማንጎ ልስላሴ (Sorbet)።',
  'Dense velvety scoop rich with real vanilla caviar and clean dairy melt.':
    'በእውነተኛ የቫኒላ ዘሮች የበለጸገ ጥቅጥቅ ያለ ሐር መሰል አይስ ክሬም።',
  'Creamy sliceable chocolate mousse texture straight from freezer.':
    'ከፍሪዘር እንደወጣ ለመቁረጥ የሚመች ክሬማዊ የቸኮሌት ሙስ ይዘት።',
  'Complete insulated meringue seal, golden toasted peaks, solid ice cream inside.':
    'ሙሉ በሙሉ የተዘጋ የሜሪንግ ሽፋን፣ ወርቃማ የተጠበሱ ጫፎች፣ በውስጡ ጠንካራ አይስ ክሬም (Baked Alaska)።',
  'Dense velvety custard, rich dark caramel glaze pooling cleanly around edges.':
    'ጥቅጥቅ ያለ ሐር መሰል ካስታርድ፣ በጠርዞቹ ዙሪያ በንጽህና የፈሰሰ ጥልቅ ጥቁር የካራሜል ግሌዝ።',
  'Chewy silky glossy fudge centre without sugar graininess.':
    'የስኳር ሻካራነት የሌለበት የሚታኘክ ሐር መሰል አንጸባራቂ መሃል።',
  'Crisp hollow airy crust with soft honeycomb crumb bathed in aromatic honey.':
    'መዓዛ ባለው ማር የተነከረ ጥርት ያለ ባዶ ቅርፊት ከለስላሳ የማር እንጀራ ውስጣዊ ክፍል ጋር።',
  'Pipeable firm smooth frosting with balanced tangy dairy finish.':
    'ለፓይፒንግ (Piping) የሚመች ጠንካራ ለስላሳ ፍሮስቲንግ ከተመጣጠነ ኮምጣጣ የወተት ጣዕም ጋር።',
  'Clear glossy amber protective shine that sets touch-dry without stickiness.':
    'ሳያጣብቅ የሚደርቅ ንጹህ አንጸባራቂ አምበር መከላከያ አንጸባራቂነት።',
  'Satin-gloss crack-free finish that slices cleanly.':
    'በንጽህና የሚቆረጥ የማይሰነጠቅ ለስላሳ አንጸባራቂ ሽፋን።',
  'Smooth pourable amber emulsion with deep toasted bitterness balanced by sea salt.':
    'በባህር ጨው የተመጣጠነ ጥልቅ የተጠበሰ ጣዕም ያለው ለስላሳ የሚፈስ አምበር ኢመልሽን (Emulsion)።',
  'Silky lump-free caramel spread ideal for alfajores and banoffee pie.':
    'ለአልፋሆሬስ (Alfajores) እና ባኖፊ ፓይ (Banoffee pie) ተስማሚ የሆነ እብጠት የሌለው ሐር መሰል የካራሜል ቅቤ።',
  'Fragrant toasted-hazelnut aroma without burnt black specks.':
    'የተቃጠሉ ጥቁር ነጠብጣቦች የሌሉበት መዓዛ ያለው የተጠበሰ ሄዝልነት መዓዛ።',
  'Deep dark-amber flavouring syrup that remains fluid at room temperature.':
    'በክፍል ሙቀት ፈሳሽ ሆኖ የሚቆይ ጥልቅ ጥቁር-አምበር የጣዕም ሽሮፕ።',
  'Clean aromatic cherry-spirit balance without masking sponge structure.':
    'የስፖንጁን መዋቅር ሳይሸፍን የተመጣጠነ መዓዛ ያለው የቼሪ መጠጥ (Kirsch) ሚዛን።',
  'Evenly golden dry crunch that absorbs fruit juice cleanly.':
    'የፍራፍሬ ጭማቂን በንጽህና የሚመጥ እኩል ወርቃማ ደረቅ ጥርትታ።',
  'Holds sharp piped rosettes for 48 hours chilled without weeping.':
    'ውሃ ሳይለቅ በማቀዝቀዣ ውስጥ ለ48 ሰዓታት ሹል የፓይፒንግ ሮዜቶችን (Rosettes) ይዞ የሚቆይ።',
  'Reflective glass-like bubble-free mirror sheen.':
    'የአየር አረፋ የሌለበት እንደ መስታወት የሚያንጸባርቅ ውበት።',
  'High gloss, clean brittle snap, zero cocoa butter bloom.':
    'ከፍተኛ አንጸባራቂነት፣ ንጹህ ጥርት ያለ ስብራት፣ ምንም የኮኮዋ ቅቤ ነጠብጣብ (Bloom) የሌለበት።',
  'Produces perfectly round, crackled caramel-crisp choux tops.':
    'ፍጹም ክብ እና የተሰነጠቁ ካራሜል-ጥርት ያሉ የሹ ጫፎችን ይፈጥራል።',
  'Glossy fragrant nutty emulsion free of sugar grit.':
    'የስኳር ቅንጣት የሌለበት አንጸባራቂ መዓዛ ያለው የለውዝ ኢመልሽን።',
  'Stays distinct and crunchy without melting flat into batter.':
    'በሊጡ ውስጥ ሳይቀልጥ ተለይቶ እና ጥርት ብሎ የሚቆይ።',
  'Vibrant olive-green emulsion with intense pure nutty aroma.':
    'ኃይለኛ ንጹህ የለውዝ መዓዛ ያለው ደማቅ የወይራ-አረንጓዴ ኢመልሽን።',
  'Silky caramel-toffee shortbread flavour with smooth temperable sheen.':
    'ሐር መሰል የካራሜል-ቶፊ ሾርትብሬድ ጣዕም ከለስላሳ አንጸባራቂነት ጋር።',
  'Delicate flaky crystalline strands that melt immediately on the tongue.':
    'በምላስ ላይ ወዲያውኑ የሚሟሙ ስስ የተነባበሩ ክሮች (Halva)።',
  'Firm bouncy elastic chew without weeping, fragrant floral pistachio jewel.':
    'ውሃ ሳይለቅ ጠንካራ ተለጣጭ መታኘክ፣ መዓዛ ያለው የፒስታቺዮ ጣፋጭ (Lokum)።',
  'Ivory chewy non-sticky snap studded generously with crisp toasted nuts.':
    'በጥርት ያሉ የተጠበሱ ለውዞች በብዛት የተሞላ የማያጣብቅ ነጭ ኑጋ (Nougat)።',
  'Addictively crisp toasted golden nuggets with warm berbere kick and honey undertone.':
    'ሞቅ ያለ የበርበሬ (Berbere) ጣዕም እና የማር ቃና ያላቸው በጣም ጥርት ያሉ የተጠበሱ ወርቃማ ቆሎዎች (Dabo Kolo)።',
  'Shattering flaky spiral bottom, silky lightly charred custard; dust cinnamon to serve.':
    'በጣም ጥርት ያለ የተነባበረ ጠመዝማዛ መሠረት፣ ሐር መሰል በትንሹ የተጠበሰ ካስታርድ፤ ሲያቀርቡ ቀረፋ ይነስንሱ።',
  'Smooth crack-free spheres saturated evenly with floral syrup right to the core.':
    'እስከ መሃሉ ድረስ በአበባ ሽሮፕ በእኩል የጠገቡ ስንጥቅ የሌላቸው ለስላሳ ክቦች።',
  'Lightly set delicate milk custard with fragrant cinnamon crown.':
    'በቀላሉ የረጋ ስስ የወተት ካስታርድ ከመዓዛማ የቀረፋ ሽፋን ጋር።',
  'Spongy, light nutty buckwheat aroma, golden dome.':
    'ስፖንጃዊ፣ ቀላል የባክዊት (Buckwheat) መዓዛ፣ ወርቃማ ጉልላት (Poffertjes)።',
  'Pillow-soft lemon-scented bun rim with generous set filling heart.':
    'በቂ የረጋ መሙያ መሃል ያለው ለስላሳ የሎሚ መዓዛ ያለው የዳቦ ጠርዝ (Kolache)።',
  'Eight razor-even honey layers softened completely into melt-in-mouth sour-cream harmony.':
    'በአፍ ውስጥ ከሚሟሟ የሳወር ክሬም (Sour cream) ጋር ሙሉ በሙሉ የለሰለሱ ስምንት ወጥ የማር ንብርብሮች (Medovik)።',
  'Porous spongy honeycomb outer texture holding fragrant nut or cream centre.':
    'መዓዛ ያለው ለውዝ ወይም ክሬም መሃልን የያዘ ስፖንጃዊ የማር እንጀራ ገጽታ (Qatayef)።',
};

export function translateRecipeStepAm(step: string): string {
  if (STEPS_AM[step]) return STEPS_AM[step];
  return step
    .replace(/^Preheat oven to ([^.]+)\./i, 'ምድጃውን እስከ $1 ያሙቁ።')
    .replace(/Preheat oven to/gi, 'ምድጃውን ያሙቁ እስከ')
    .replace(/Grease and line/gi, 'ቅባት ቀብተው በመጋገሪያ ወረቀት ይሸፍኑ')
    .replace(/Line baking trays?/gi, 'የመጋገሪያ ትሪዎችን በወረቀት ይሸፍኑ')
    .replace(/Cool completely\.?/gi, 'ሙሉ በሙሉ ያቀዝቅዙ።')
    .replace(/Serve immediately\.?/gi, 'ወዲያውኑ ያቅርቡ።')
    .replace(/Use immediately\.?/gi, 'ወዲያውኑ ይጠቀሙ።')
    .replace(/\bminutes?\b/gi, 'ደቂቃ')
    .replace(/\bhours?\b/gi, 'ሰዓት')
    .replace(/\bovernight\b/gi, 'ሌሊቱን ሙሉ');
}

export function translateQualityStandardAm(qs: string): string {
  if (QUALITY_STANDARDS_AM[qs]) return QUALITY_STANDARDS_AM[qs];
  return qs;
}

export function translateEquipmentAm(eq?: string): string | undefined {
  if (!eq) return undefined;
  return EQUIPMENT_AM[eq] ?? eq;
}

export function translateFaultCorrectionAm(fc?: string): string | undefined {
  if (!fc) return undefined;
  return FAULT_CORRECTIONS_AM[fc] ?? fc;
}

export function translateChefNoteAm(note?: string): string | undefined {
  if (!note) return undefined;
  return CHEF_NOTES_AM[note] ?? note;
}
