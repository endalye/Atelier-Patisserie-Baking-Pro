import { INGREDIENTS_OM_PART1 } from './ingredientsOmPart1';
import { INGREDIENTS_OM_PART2 } from './ingredientsOmPart2';

const PREFIX_OM: Record<string, string> = {
  'Dough:': 'Bukoo:',
  'Filling:': 'Guutuu:',
  'Icing:': 'Uwwisa (icing):',
  'Topping:': 'Uwwisa gubbaa:',
  'Syrup:': 'Shirooppii:',
  'Base:': 'Bu’uura:',
  'Shells:': 'Qola:',
  'Streusel:': 'Istiruwuselii (streusel):',
  'Meringue:': 'Meereengii (meringue):',
  'Détrempe:': 'Bukoo bu’uuraa (détrempe):',
  'Beurrage:': 'Baqqaana dhadhaa (beurrage):',
  'Mascarpone Cream:': 'Kireemii Maaskaarpoonee (mascarpone cream):',
};

export const INGREDIENTS_OM: Record<string, string> = {
  ...INGREDIENTS_OM_PART1,
  ...INGREDIENTS_OM_PART2,
};

export function localizeIngredientNameOm(name: string): string {
  const trimmed = name.trim();
  if (INGREDIENTS_OM[trimmed]) {
    return INGREDIENTS_OM[trimmed];
  }

  let working = trimmed;
  let prefixOm = '';
  for (const [enP, omP] of Object.entries(PREFIX_OM)) {
    if (working.startsWith(enP)) {
      prefixOm = `${omP} `;
      working = working.slice(enP.length).trim();
      break;
    }
  }

  if (INGREDIENTS_OM[working]) {
    return `${prefixOm}${INGREDIENTS_OM[working]}`;
  }

  // Fallback word-level culinary translation for any dynamic/custom ingredient names
  const translated = working
    .replace(/Strong white bread flour/gi, 'Daakuu daabboo adii cimaa (strong bread flour)')
    .replace(/Strong bread flour/gi, 'Daakuu daabboo cimaa')
    .replace(/Bread flour/gi, 'Daakuu daabboo')
    .replace(/Whole-wheat flour/gi, 'Daakuu qamadii guutuu')
    .replace(/Self-raising flour/gi, 'Daakuu ofiin ka’u (self-raising flour)')
    .replace(/Plain flour/gi, 'Daakuu idilee adii (plain flour)')
    .replace(/Almond flour/gi, 'Daakuu almeendii (almond flour)')
    .replace(/Ground almonds/gi, 'Almeendii daakame')
    .replace(/Cornflour|Cornstarch/gi, 'Istaarchii boqqolloo (cornflour)')
    .replace(/Unsalted butter/gi, 'Dhadhaa ashaboo hin qabne (unsalted butter)')
    .replace(/\bButter\b/gi, 'Dhadhaa')
    .replace(/Caster sugar/gi, 'Sukkaara adii daakuu qallaa (caster sugar)')
    .replace(/Icing sugar/gi, 'Sukkaara daakuu (icing sugar)')
    .replace(/Soft brown sugar/gi, 'Sukkaara booraa lallaafaa')
    .replace(/Brown sugar/gi, 'Sukkaara booraa')
    .replace(/Granulated sugar/gi, 'Sukkaara adii')
    .replace(/\bSugar\b/gi, 'Sukkaara')
    .replace(/Dark chocolate/gi, 'Chokoleetii gurraacha')
    .replace(/Milk chocolate/gi, 'Chokoleetii aannanii')
    .replace(/White chocolate/gi, 'Chokoleetii adii')
    .replace(/Cocoa powder/gi, 'Daakuu kookoowaa')
    .replace(/Double cream|Heavy cream/gi, 'Kireemii furdaa')
    .replace(/Whipped cream/gi, 'Kireemii rukutame')
    .replace(/Sour cream/gi, 'Kireemii dhangaggaa’aa')
    .replace(/Cream cheese/gi, 'Kireem chiizii')
    .replace(/Whole milk/gi, 'Aannan guutuu')
    .replace(/\bMilk\b/gi, 'Aannan')
    .replace(/Vanilla extract/gi, 'Mi’eessituu vaaniilaa')
    .replace(/Vanilla pod/gi, 'Firii vaaniilaa')
    .replace(/Baking powder/gi, 'Beeking paawuderii')
    .replace(/Baking soda/gi, 'Beeking soodaa')
    .replace(/Instant yeast/gi, 'Raacitii gogaa ariifataa')
    .replace(/Fresh yeast/gi, 'Raacitii haaraa')
    .replace(/Egg yolks?/gi, 'Keelloo hanqaaquu')
    .replace(/Egg whites?/gi, 'Adii hanqaaquu')
    .replace(/Whole eggs?/gi, 'Hanqaaquu guutuu')
    .replace(/\bEggs?\b/gi, 'Hanqaaquu')
    .replace(/Fine salt/gi, 'Ashaboo qallaa')
    .replace(/Sea salt/gi, 'Ashaboo galaanaa')
    .replace(/\bSalt\b/gi, 'Ashaboo')
    .replace(/Olive oil/gi, 'Zayita ejersaa')
    .replace(/Vegetable oil/gi, 'Zayita kuduraa')
    .replace(/Lemon juice/gi, 'Cuunfaa loomii')
    .replace(/Lemon zest/gi, 'Qola loomii rigame')
    .replace(/Ground cinnamon/gi, 'Qarafaa daakame')
    .replace(/\bCinnamon\b/gi, 'Qarafaa')
    .replace(/\bWater\b/gi, 'Bishaan')
    .replace(/\bHoney\b/gi, 'Damma')
    .replace(/\bRaisins\b/gi, 'Zabiiba')
    .replace(/\bsoftened\b/gi, 'laaffifame')
    .replace(/\bmelted\b/gi, 'baqfame')
    .replace(/\bchilled\b/gi, 'qabbanaa’e')
    .replace(/\bsifted\b/gi, 'gingilchame')
    .replace(/\bchopped\b/gi, 'caccabame')
    .replace(/\bgrated\b/gi, 'rigame')
    .replace(/\boptional\b/gi, 'akka filannootti');

  return `${prefixOm}${translated}`;
}
