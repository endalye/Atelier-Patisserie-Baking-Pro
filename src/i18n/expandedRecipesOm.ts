import { STEPS_1_OM } from './expandedSteps1Om';
import { STEPS_2_OM } from './expandedSteps2Om';
import { STEPS_3_OM } from './expandedSteps3Om';

export const STEPS_OM: Record<string, string> = {
  ...STEPS_1_OM,
  ...STEPS_2_OM,
  ...STEPS_3_OM,
};

export const EQUIPMENT_OM: Record<string, string> = {
  'Planetary mixer with paddle, two 20 cm cake tins, parchment paper, cooling rack, palette knife.':
    'Miikserii pilaaneetarii (Planetary mixer) paadilii qabu, qodaa keekii 20 cm lama, waraqaa bilcheessaa (parchment paper), sibiila qabbaneessituu (cooling rack), haaduu paaleetii (palette knife).',
  'Spiral or planetary mixer, 2 loaf tins (23 cm × 13 cm), digital scale, dough scraper, cooling rack, thermometer.':
    'Miikserii ispaayiraalii ykn pilaaneetarii (Spiral/Planetary mixer), qodaa daabboo 2 (23 cm × 13 cm), madaala dijitaalaa (digital scale), haaduu bukoo (dough scraper), sibiila qabbaneessituu (cooling rack), teermoomeetira.',
  'Mixing bowl, pastry blender or fingertips, cling film, rolling pin, 23 cm fluted tart tin, baking weights.':
    'Saahanii makaa, makaa paastirii (pastry blender) ykn fiixee qubaa, pilaastikaa nyaataa (cling film), ulee diriirsaa (rolling pin), qodaa taartii qarqara dachaafamaa 23 cm (fluted tart tin), ulfaatina bilcheessaa (baking weights).',
  '23 cm springform tin, heatproof bowl, saucepan (bain-marie), whisk, rubber spatula.':
    'Qodaa ispiiriingfoormii 23 cm (springform tin), saahanii ho’a dandamatu, distii (bain-marie), rukuttuu shiboo (whisk), ispaatuulaa laastikaa (rubber spatula).',
};

export const FAULT_CORRECTIONS_OM: Record<string, string> = {
  'Curdled batter -> warm eggs to room temperature and add slowly; peaked crack -> reduce oven temperature by 10 °C; sunken centre -> bake fully before opening oven door.':
    'Liixii addaan ciccite (curdled batter) → hanqaaquu gara ho’a kutaatti ho’isiiti suutaan dabali; fiixeen dhoohe → ho’a foornoo 10 °C tiin hir’isi; gidduun lixe → osoo balbala foornoo hin banin dura guutummaatti bilcheessi.',
  'Dense loaf -> increase proof time or check yeast activity; cracked top -> proof longer before baking; sour flavour -> reduce bulk fermentation time or temperature.':
    'Daabboo rukkaa ta’e → yeroo kaasuu (proof time) dabali ykn cimina raacitii mirkaneessi; gubbaan dhoohe → osoo hin bilcheessin dura yeroo dheeraaf kaasi; dhandhama dhangaggaawaa → yeroo ykn ho’a bulcheessuu jalqabaa (bulk fermentation) hir’isi.',
  'Collapsed choux — under-baked → bake longer at lower temperature.':
    'Shuu (choux) kufe — sirriitti hin bilchaanne → ho’a gadi aanaa irratti yeroo dheeraaf bilcheessi.',
  "Rubber texture — too much gelatine → reduce gelatine. Won't set — gelatine not dissolved or old → use fresh gelatine and stir thoroughly.":
    'Qabiyyee akka laastikaa ta’e — jeelaatiinii (gelatine) baay’ate → jeelaatiinii hir’isi. Yoo jabaachuu dide — jeelaatiiniin hin bulbulamne ykn moofa’e → jeelaatiinii haaraa fayyadamiiti sirriitti maki.',
  'Soggy base — under-baked or wet filling → blind bake longer and seal base with egg wash. Curdled custard — oven too hot → lower temperature and bake gently.':
    'Jala jiidhaa (soggy base) — sirriitti hin bilchaanne ykn guutuu jiidhaa → yeroo dheeraaf duwwaa bilcheessi (blind bake) fi jala isaa hanqaaquudhaan cufi. Kaastardii addaan ciccite (curdled custard) — foornoon baay’ee ho’e → ho’a hir’isiiti suutaan bilcheessi.',
  'Tough or shrunken pastry -> reduce water, avoid overworking, chill well before baking; soggy base -> preheat baking sheet and blind-bake thoroughly.':
    'Paastirii jabaa ykn walitti shuntuure → bishaan hir’isi, garmalee hin sukkuumin, osoo hin bilcheessin dura sirriitti qabbaneessi; jala jiidhaa → tirii bilcheessaa dursii ho’isiiti sirriitti duwwaa bilcheessi (blind-bake).',
  'Over-whipped (grainy) — fold in 30 ml cold cream. Under-whipped — whip 20–30 seconds more.':
    'Garmalee rukutame (shakaalaa) — kireemii qabbanaa’aa 30 ml suuta waliin maki (fold). Gahaa hin rukutamne — sekondii 20–30 dabalataan rukuti.',
};

export const CHEF_NOTES_OM: Record<string, string> = {
  'For a chocolate version, replace 30 g flour with 30 g cocoa powder.':
    'Gosa chokoleetii qopheessuuf daakuu 30 g daakuu kookoowaa (cocoa powder) 30 g tiin bakka buusi.',
  'Useful for allergen-restricted production; validate shelf life.':
    'Oomisha alarjii irraa bilisa ta’eef baay’ee fayyada; yeroo tursaa (shelf life) mirkaneessi.',
  'For chewier cookies, melt butter before creaming; for crispier, use cold butter.':
    'Kukii (cookies) alanfatamu argachuuf osoo hin rukutin dura dhadhaa baqsi; qorqoruu akka ta’uuf dhadhaa qabbanaa’aa fayyadami.',
  'Always verify water temperature using a thermometer to hit a Desired Dough Temperature (DDT) of 24–26 °C.':
    'Ho’a bukoo barbaadamu (Desired Dough Temperature / DDT) 24–26 °C argachuuf yeroo hunda ho’a bishaanii teermoomeetiraan mirkaneessi.',
  'Add 20 ml extra water if dough feels stiff.':
    'Bukoon yoo jabaatee sitti dhaga’ame bishaan dabalataa 20 ml dabali.',
  'Adjust hydration based on flour absorption and starter strength.':
    'Hamma bishaanii (hydration) dandeettii xuuxuu daakuu fi cimina raacitii uumamaa (starter) irratti hundaa’uun sirreessi.',
  'For New York style, add 10 ml olive oil and 5 g sugar to dough.':
    'Gosa Niiw Yoork (New York style) tiif bukoo keessatti zayita ejersaa 10 ml fi sukkaara 5 g dabali.',
  'Keep butter cold; work quickly to avoid melting.':
    'Dhadhaa qabbanaa’aa godhii eegi; akka hin baqneef saffisaan hojjedhu.',
  'For sweet choux, add 5 g sugar; for savoury, omit sugar and add cheese.':
    'Shuu mi’aawaaf (sweet choux) sukkaara 5 g dabali; kan soogiddaaf (savoury) sukkaara dhiisiiti baaduu dabali.',
  'Use a thermometer. Above 85 °C, proteins coagulate and the sauce splits.':
    'Teermoomeetira fayyadami. 85 °C olitti pirootiinonni waan ititanii soosiin addaan ciccita.',
  'For a pourable glaze, use 150 ml cream; for truffle filling, use 80 ml cream.':
    'Uwwisa dhangala’aa (pourable glaze) argachuuf kireemii 150 ml fayyadami; guutuu tiraafilii (truffle filling) tiif kireemii 80 ml fayyadami.',
  'Serve with fresh berries or passion fruit coulis.':
    'Fuduraa beerii (berries) jiidhaa ykn soosii paashin firuutii (passion fruit coulis) waliin dhiyeessi.',
  'Pre-cook apples slightly for a firmer filling and reduced shrinkage.':
    'Guutuu jabaa fi shuntuuruu xiqqaa argachuuf poomii dursii xiqqoo bilcheessi.',
  'For chocolate buttercream, add 50 g melted cooled dark chocolate. For lemon, replace milk with lemon juice and add zest.':
    'Batarkireemii chokoleetiif chokoleetii gurraacha baqee qabbanaa’aa 50 g dabali. Loomiif aannan cuunfaa loomiin bakka buusiiti quncoo dabali.',
  'Toss blueberries in flour to prevent sinking.':
    'Biluubeeriiwwan (blueberries) gara jalaatti akka hin lixneef daakuu keessatti gaggaragalchi.',
  'For vegetarian, replace bacon with sautéed mushrooms and caramelised onions.':
    'Nyaata biqiltuu qofaaf (vegetarian) foon beekanii maashruumii waadamee fi shunkurta bilchaateen bakka buusi.',
  'Keep butter cold throughout; warm butter melts into the flour and prevents flakiness.':
    'Yeroo hunda dhadhaa qabbanaa’aa godhii eegi; dhadhaan ho’aan daakuu keessatti waan baquuf baqqaana (flakiness) dhoorka.',
  'Serve slightly warm with vanilla crème anglaise or chill and coat with dark chocolate ganache.':
    'Xiqqoo ho’aa kireemii angileezii vaaniilaa (vanilla crème anglaise) waliin dhiyeessi ykn qabbaneessiiti ganaashii chokoleetii gurraachaan (dark chocolate ganache) uwwisi.',
  'For a stable Chantilly, add 4 g soaked gelatine per 500 ml cream, or 20 g mascarpone.':
    'Kireemii Shaantilii (Chantilly) cimaa argachuuf kireemii 500 ml tokkoof jeelaatiinii jiifame 4 g ykn maaskaarpoonee (mascarpone) 20 g dabali.',
  'Verify local regulations before commercial production.':
    'Osoo oomisha daldalaaf hin jalqabin dura seera naannoo mirkaneessi.',
  'Naturally gluten-free when prepared with 100% pure teff flour.':
    'Daakuu xaafii qulqulluu 100% tiin yoo qophaa’e uumamaan guluutenii irraa bilisa (gluten-free) dha.',
};

export const QUALITY_STANDARDS_OM: Record<string, string> = {
  'Flat golden top, fine even crumb, moist tender bite, clean sweet butter-vanilla aroma.':
    'Gubbaa battee halluu warqee, keessoo qallaa walqixa, jiidhaa fi laafaa, urgaa qulqulluu dhadhaa fi vaaniilaa mi’aawaa.',
  'Very light, tall, fine white crumb, dry but tender, clean egg-white flavour.':
    'Baay’ee salphaa, dheeraa, keessoo adii qallaa, gogaa garuu laafaa, dhandhama qulqulluu adii hanqaaquu.',
  'Caramelised fruit topping, moist tender crumb, balanced sweetness.':
    'Gubbaa fuduraa kaaraamelii bilchaate, keessoo jiidhaa fi laafaa, mi’aawina madaalawaa.',
  'Fine, dense but tender crumb, rich butter flavour, even colour.':
    'Keessoo qallaa, furdaa garuu laafaa, dhandhama dhadhaa duroomaa, halluu walqixa.',
  'Moist crumb, generous cinnamon streusel, clean coffee-cake flavour.':
    'Keessoo jiidhaa, istiruuselii (streusel) qarafaa gahaa, dhandhama keekii bunaa qulqulluu.',
  'Moist, tender chocolate crumb despite absence of eggs and dairy.':
    'Hanqaaquu fi bu’aan aannanii jiraachuu baatanis keessoo chokoleetii jiidhaa fi laafaa.',
  'Very moist, evenly soaked crumb, balanced sweetness, clean dairy flavour.':
    'Baay’ee jiidhaa, keessoo walqixa jiifame, mi’aawina madaalawaa, dhandhama aannanii qulqulluu.',
  'Crisp edges, chewy centre.':
    'Qarqara qorqoruu, gidduu alanfatamu.',
  'Crisp, buttery, sandy texture; pale golden colour.':
    'Qorqoruu, dhadhaa qabu, akka cirrachaa caccabaa; halluu warqee qal’aa.',
  'Chewy texture, warm spice notes, even raisin distribution.':
    'Qabiyyee alanfatamu, urgaa mi’eessituu ho’aa, faffaca’iinsa zabiibaa walqixa.',
  'Dense, fudgy centre; thin shiny crust; rich chocolate flavour.':
    'Gidduu furdaa fi jiidhaa (fudgy); qola haphii calaqqisaa; dhandhama chokoleetii duroomaa.',
  'Crisp base, bright lemon flavour, clean cut.':
    'Bu’uura qorqoruu, dhandhama loomii ifaa, muraa qulqulluu.',
  'Even golden-brown crust, uniform fine crumb, soft tender texture, clean wheat flavour, internal temperature 95–98 °C.':
    'Qola halluu warqee-bunaa walqixa, keessoo qallaa walfakkaataa, qabiyyee laafaa, dhandhama qamadii qulqulluu, ho’a keessoo 95–98 °C.',
  'Crisp crust, open irregular crumb, good grigne (ear).':
    'Qola qorqoruu, keessoo qaawwaa adda addaa qabu, gurra daabboo gaarii (grigne).',
  'Even crumb, nutty flavour, good rise.':
    'Keessoo walqixa, dhandhama lawuzii, ka’umsa gaarii.',
  'Soft, tender crumb; glossy golden top.':
    'Keessoo laafaa; gubbaa calaqqisaa halluu warqee.',
  'Soft spiral crumb, generous cinnamon filling, cream cheese icing.':
    'Keessoo maramaa laafaa, guutuu qarafaa gahaa, aayisiingii baaduu kireemii (cream cheese icing).',
  'Airy crumb, crisp oily crust, pronounced dimples.':
    'Keessoo qilleensa qabu, qola zayitaa qorqoruu, boolla xixiqqoo mul’atu.',
  'Rich, buttery crumb; soft texture; glossy crust.':
    'Keessoo dhadhaa duroomaa; qabiyyee laafaa; qola calaqqisaa.',
  'Open crumb, caramelised crust, tangy flavour.':
    'Keessoo qaawwaa qabu, qola kaaraamelii bilchaate, dhandhama dhangaggaawaa madaalawaa.',
  'Puffy, charred crust; tender interior.':
    'Qarqara afuufamaa tuqaa gubataa qabu; keessoo laafaa.',
  'Crisp base, foldable slices, even browning.':
    'Jala qorqoruu, muraa dachaafamuu danda’u, bilchina walqixa.',
  'Thick airy crust, crisp bottom, generous topping.':
    'Qola furdaa qilleensa qabu, jala qorqoruu, gubbaa guutuu gahaa.',
  'Distinct layers; even rise; crisp texture.':
    'Baqqaana ifatti adda bahe; ka’umsa walqixa; qabiyyee qorqoruu.',
  'Flaky layers, honeycomb interior, crisp exterior.':
    'Baqqaana qorqoruu, keessoo akka damma daagii qaawwaa qabu, alaa qorqoruu.',
  'Flaky, tender layers; well-defined shape.':
    'Baqqaana laafaa qorqoruu; boca ifatti mul’atu.',
  'Crisp, dry shells; hollow interior.':
    'Qoloo qorqoruu gogaa; keessoo qaawwaa.',
  'Crisp, tender, sweet crumb.':
    'Keessoo qorqoruu, laafaa fi mi’aawaa.',
  'Thick, glossy, lump-free; fully cooked.':
    'Furdaa, calaqqisaa, guntuta hin qabne; guutummaatti bilchaate.',
  'Silky, pourable; clean vanilla flavour; no scrambled egg.':
    'Akka haarriitti lallaafaa, yaa’aa; dhandhama vaaniilaa qulqulluu; hanqaaquu itite hin qabne.',
  'Bright, tangy, smooth, spreadable.':
    'Ifaa, dhangaggaawaa, lallaafaa, dibamuuf mijatu.',
  'Glossy, smooth, no split fat.':
    'Calaqqisaa, lallaafaa, cooma addaan bahe hin qabne.',
  'Glossy, stable, holds sharp peaks.':
    'Calaqqisaa, cimaa, fiixee qaraa qabatu.',
  'Smooth, dense, glossy.':
    'Lallaafaa, furdaa, calaqqisaa.',
  'Light, airy, intense chocolate flavour.':
    'Salphaa, qilleensa qabu, dhandhama chokoleetii cimaa.',
  'Silky, wobbling set; vanilla flecks visible.':
    'Akka haarriitti lallaafaa, xiqqoo socho’aa jabaate; tuqaa vaaniilaa mul’atu qabu.',
  'Silky set custard, thin crisp caramel top.':
    'Kaastardii lallaafaa jabaate, gubbaa kaaraamelii haphii qorqoruu.',
  'Golden, crisp pastry; tender apples; no soggy base.':
    'Paastirii warqee qorqoruu; poomii laafaa; jala jiidhaa hin qabne.',
  'Crisp base, tangy set filling, golden meringue peaks.':
    'Bu’uura qorqoruu, guutuu dhangaggaawaa jabaate, fiixee meerengii warqee.',
  'Smooth, creamy, dense texture; clean flavour.':
    'Lallaafaa, akka kireemii, qabiyyee furdaa; dhandhama qulqulluu.',
  'Deep caramel colour, smooth, rich flavour.':
    'Halluu kaaraamelii gad-fagoo, lallaafaa, dhandhama duroomaa.',
  'Chewy texture, rich caramel flavour, clean cut.':
    'Qabiyyee alanfatamu, dhandhama kaaraamelii duroomaa, muraa qulqulluu.',
  'Crisp, brittle texture; even peanut distribution.':
    'Qorqoruu, caccabaa; faffaca’iinsa ocholoonii walqixa.',
  'Smooth, rich ganache; neat coating.':
    'Ganaashii (ganache) lallaafaa duroomaa; haguuggii qulqulluu.',
  'Smooth, creamy, soft texture; no large crystals.':
    'Lallaafaa, akka kireemii, qabiyyee laafaa; kiristaala gurguddaa hin qabne.',
  'Soft, springy, even texture.':
    'Laafaa, deebi’ee ol ka’u, qabiyyee walqixa.',
  'Glossy finish, clean snap, even distribution of inclusions.':
    'Xumura calaqqisaa, caccaba qulqulluu, faffaca’iinsa wantoota keessaa walqixa.',
  'Light, creamy layers; balanced coffee flavour.':
    'Baqqaana salphaa kireemii qabu; dhandhama bunaa madaalawaa.',
  'Crisp layers, sweet syrup, nutty filling.':
    'Baqqaana qorqoruu, shirooppii mi’aawaa, guutuu lawuzii.',
  'Crisp exterior, tender interior, even shape.':
    'Alaa qorqoruu, keessoo laafaa, boca walqixa.',
  'Characteristic hump, light sponge, bright citrus notes.':
    'Tulluu addaa qabu, isponjii salphaa, urgaa loomii/burtukaanaa ifaa.',
  'Smooth domed tops, ruffled feet, chewy interior.':
    'Gubbaa lallaafaa ol ka’e, jala miila qabu (feet), keessoo alanfatamu.',
  'Crisp shell, creamy filling, balanced sweetness.':
    'Qoloo qorqoruu, guutuu kireemii, mi’aawina madaalawaa.',
  'Smooth, spreadable, holds shape.':
    'Lallaafaa, dibamuuf mijatu, boca isaa qabatu.',
  'Domed tops, moist crumb, berries evenly distributed.':
    'Gubbaa ol ka’e, keessoo jiidhaa, beeriiwwan walqixa faffaca’an.',
  'Bright tomato flavour, balanced salt, not too thick.':
    'Dhandhama timaatimaa ifaa, ashaboo madaalawaa, baay’ee hin furdanne.',
  'Set custard, crisp pastry, golden top.':
    'Kaastardii jabaate, paastirii qorqoruu, gubbaa warqee.',
  'Crisp, tender, crumbly texture with subtle flakiness and zero shrinkage during baking.':
    'Qorqoruu, laafaa, caccabaa baqqaana xiqqoo qabuu fi yeroo bilcheessaa hin shuntuurre.',
  'Rich dark colour, velvety moist fudge-like crumb, intense balanced chocolate flavour.':
    'Halluu gurraacha duroomaa, keessoo jiidhaa lallaafaa, dhandhama chokoleetii cimaa madaalawaa.',
  'Smooth, glossy peaks; no graininess; holds shape.':
    'Fiixee lallaafaa calaqqisaa; shakaala hin qabne; boca qabatu.',
  'Light, airy; holds shape; clean pastry flavour.':
    'Salphaa, qilleensa qabu; boca qabatu; dhandhama paastirii qulqulluu.',
  'Stable, sliceable set; airy but holds shape.':
    'Cimaa, muramuuf mijatu; qilleensa qabu garuu boca qabatu.',
  'Smooth, silky; rich, buttery mouthfeel; holds shape.':
    'Lallaafaa, akka haarrii; dhandhama dhadhaa duroomaa; boca qabatu.',
  'Light, airy; holds a peak; served same day.':
    'Salphaa, qilleensa qabu; fiixee qabatu; guyyaadhuma sana dhiyaatu.',
  'Smooth, silky set; holds shape; unmoulds cleanly.':
    'Lallaafaa, akka haarriitti jabaate; boca qabatu; qodaa keessaa qulqullinaan bahu.',
  'Smooth, spreadable; nutty flavour; holds shape when baked.':
    'Lallaafaa, dibamuuf mijatu; dhandhama lawuzii; yoo bilchaatu boca qabatu.',
  'Smooth, spoonable; rich almond flavour; even bake.':
    'Lallaafaa, fal’aanaan buufamu; dhandhama almandii duroomaa; bilchina walqixa.',
  'Smooth, glossy; rich chocolate flavour; holds shape.':
    'Lallaafaa, calaqqisaa; dhandhama chokoleetii duroomaa; boca qabatu.',
  'Glossy, silky; sliceable; intensely chocolate.':
    'Calaqqisaa, akka haarrii; muramuuf mijatu; chokoleetii cimaa.',
  'Very silky; sliceable; rich chocolate flavour; glossy surface.':
    'Baay’ee lallaafaa; muramuuf mijatu; dhandhama chokoleetii duroomaa; gubbaa calaqqisaa.',
  'Thick, tangy; clean dairy aroma; no off-flavours.':
    'Furdaa, dhangaggaawaa; urgaa aannanii qulqulluu; dhandhama badaa hin qabne.',
  'Silky, rich; balanced sweetness; holds a spoon mark.':
    'Akka haarrii, duroomaa; mi’aawina madaalawaa; mallattoo fal’aanaa qabatu.',
  'Moist crumb, bright lemon flavour, crisp sugar crust.':
    'Keessoo jiidhaa, dhandhama loomii ifaa, qola sukkaaraa qorqoruu.',
  'Deep red crumb, soft texture, mild cocoa flavour.':
    'Keessoo diimaa gad-fagoo, qabiyyee laafaa, dhandhama kookoowaa salphaa.',
  'Crisp snap, warm spice balance, clean cut edges.':
    'Caccaba qorqoruu, madaallii mi’eessituu ho’aa, qarqara muraa qulqulluu.',
  'Rich, slightly sweet crumb; decorative scored top; even bake.':
    'Keessoo duroomaa xiqqoo mi’aa’u; gubbaa bocaan murame; bilchina walqixa.',
  'Soft, lightly sweet flatbread; decorative top; even browning.':
    'Daabboo battee laafaa xiqqoo mi’aa’u; gubbaa miidhagaa; bilchina walqixa.',
  'Soft, sliceable crumb; no gummy centre.':
    'Keessoo laafaa muramuuf mijatu; gidduu maxxanaa hin qabne.',
  'Moist, even crumb; no gritty texture.':
    'Keessoo jiidhaa walqixa; qabiyyee shakaalaa hin qabne.',
  'Moist crumb; deep chocolate flavour; no crumbly texture.':
    'Keessoo jiidhaa; dhandhama chokoleetii gad-fagoo; caccabaa hin taane.',
  'Fully puffed pocket; soft, pliable bread.':
    'Kiisii guutummaatti afuufame; daabboo laafaa dachaafamu.',
  'Soft, blistered surface; chewy crumb.':
    'Gubbaa laafaa bubbuluuqe; keessoo alanfatamu.',
  'Many distinct layers; even rise.':
    'Baqqaana hedduu ifatti mul’atu; ka’umsa walqixa.',
  'Thin shattering golden crust, creamy open irregular alveoli, wheat-sweet aroma.':
    'Qola haphii qorqoruu halluu warqee, qaawwaa keessoo adda addaa, urgaa qamadii mi’aawaa.',
  'Pronounced ear along score, crisp blistered crust, open moist crumb.':
    'Gurra daabboo (ear) ifatti mul’atu, qola qorqoruu bubbuluuqe, keessoo qaawwaa jiidhaa.',
  'Flat rustic silhouette, crisp thin crust, large glossy honeycomb holes.':
    'Boca battee aadaa, qola haphii qorqoruu, qaawwaa guguddaa calaqqisaa.',
  'Crisp fried-like olive oil base, pillowy crumb, blistered sweet tomatoes.':
    'Jala zayita ejersaan waadame fakkaatu qorqoruu, keessoo laafaa, timaatima mi’aawaa bubbuluuqe.',
  'Golden scalloped crown, feather-light shreddable yellow crumb, rich butter aroma.':
    'Gubbaa warqee miidhagaa, keessoo keelloo salphaa qoqqoodamu, urgaa dhadhaa duroomaa.',
  'Cloud-soft cottony crumb that tears in long sheets, thin golden crust.':
    'Keessoo akka jibriitti laafaa dheeraatti tarsa’u, qola haphii warqee.',
  'Uniform square cross-section, ultra-fine thin crust, supple sliceable crumb.':
    'Boca rog-afree walqixa, qola baay’ee haphii qallaa, keessoo laafaa muramuuf mijatu.',
  'Glossy scored top, tender sweet-milk crumb ideal for pastries or sandwiches.':
    'Gubbaa calaqqisaa murame, keessoo aannanii mi’aawaa laafaa paastirii ykn saandiwiichiif mijatu.',
  'Glossy blistered crust, dense chewy interior without collapse.':
    'Qola calaqqisaa bubbuluuqe, keessoo furdaa alanfatamu kan hin kufne.',
  'Dome shape, resilient soft crumb that holds sauces without tearing.':
    'Boca tulluu, keessoo laafaa cimaa soosii osoo hin tarsa’in qabatu.',
  'Pull-apart soft sides, golden tops, tender buttery crumb.':
    'Cinaacha laafaa addaan baafamu, gubbaa warqee, keessoo dhadhaa laafaa.',
  'Feather-light elastic crumb with extended 3-day softness.':
    'Keessoo salphaa harkifamaa guyyoota 3f laafina eegu.',
  'Lightly toasted sandy breadcrumb exterior, cottony lightly sweet interior.':
    'Alaa caccabaa daabboo akaa’ame, keessoo akka jibriitti laafaa xiqqoo mi’aa’u.',
  'Glossy mahogany braid, bright golden shreddable crumb, subtle honey note.':
    'Dha’aa calaqqisaa diimaa-bunaa, keessoo warqee qoqqoodamu, dhandhama dammaa salphaa.',
  'Rich burnished crust, tight even braid definition, tender dairy crumb.':
    'Qola duroomaa calaqqisaa, dha’aa jabaa walqixa mul’atu, keessoo aannanii laafaa.',
  'Fragrant cardamom aroma, crisp pearl-sugar crust, fluffy pale interior.':
    'Urgaa koobii (cardamom), qola sukkaara luulii qorqoruu, keessoo adii hafaa.',
  'Distinct dark walnut spiral inside tender citrus-scented golden crumb.':
    'Keessoo warqee urgaa loomii/burtukaanaa qabu keessatti marama walnaatii gurraachaa mul’atu.',
  'Nutty toasted sesame blanket, soft open white crumb, crisp crust.':
    'Haguuggii salixii akaa’ame, keessoo adii qaawwaa laafaa, qola qorqoruu.',
  'Centered top dome firmly fused to base, crisp crust, even white crumb.':
    'Tulluu gubbaa jala waliin jabaatee wal qabate, qola qorqoruu, keessoo adii walqixa.',
  'Bold diagonal bloom slashes, crisp golden crust, light sliceable crumb.':
    'Muraa qaxxaamuraa ifaa, qola warqee qorqoruu, keessoo salphaa muramuuf mijatu.',
  'Fragrant spiced fruit distribution without sinking, glossy glazed top.':
    'Fuduraa mi’eessituu qabu osoo gadi hin lixin walqixa faffaca’e, gubbaa calaqqisaa.',
  'Moist nutty crumb, toasted oat crust, mild honey sweetness.':
    'Keessoo jiidhaa dhandhama lawuzii qabu, qola ajjaa akaa’ame, mi’aawina dammaa salphaa.',
  'Pale yellow interior crumb, crisp nutty crust, rich durum sweetness.':
    'Keessoo keelloo qal’aa, qola qorqoruu lawuzii, mi’aawina qamadii duroomaa.',
  'Exceptionally tender, moist cream-coloured crumb with long shelf softness.':
    'Keessoo baay’ee laafaa jiidhaa halluu kireemii yeroo dheeraaf laafina eegu.',
  'Warm amber crumb, mild bittersweet molasses aroma, gentle cornmeal crunch.':
    'Keessoo magaalaa ho’aa, urgaa molaasisii salphaa, qorqoruu daakuu boqqolloo salphaa.',
  'Moist, well-risen crumb studded with softened seeds; crisp seeded crust.':
    'Keessoo jiidhaa sirriitti ka’e sanyii laafeen guutame; qola sanyii qabu qorqoruu.',
  'Deep chestnut crumb, aromatic caraway and roasted malt flavour, non-gummy slice.':
    'Keessoo magaalaa gad-fagoo, dhandhama kaaraawee fi maaltii akaa’ame, muraa hin maxxanne.',
  'Very dark, dense, intensely aromatic sweet-earthy crumb that slices paper thin.':
    'Baay’ee gurraacha, furdaa, keessoo urgaa cimaa qabu kan akka waraqaatti haphatee muramu.',
  'Compact nutty slice packed with intact grains, balanced lactic tang.':
    'Muraa jabaa midhaan guutuun guutame, dhandhama dhangaggaawaa madaalawaa.',
  'Crisp bran-speckled crust, open tender crumb without bitterness.':
    'Qola qorqoruu qola qamadii qabu, keessoo qaawwaa laafaa hadhaa’ina hin qabne.',
  'Caramelised blistered crust, complex lactic-wheat aroma, custard-like crumb.':
    'Qola kaaraamelii bubbuluuqe, urgaa raacitii-qamadii duroomaa, keessoo lallaafaa.',
  'Crackled rye-dusted crust, moist aromatic crumb, gentle tang.':
    'Qola raayii dhoohe, keessoo jiidhaa urgaa’aa, dhangaggaawaa salphaa.',
  'Pale-gold crisp crust, mild sweet-wheat crumb meant to pair with salty cured meats.':
    'Qola qorqoruu warqee qal’aa, keessoo qamadii mi’aawaa salphaa foon ashaboo qabu waliin nyaatamu.',
  'Thick crunchy golden crust, creamy yellow open crumb that stays fresh 4 days.':
    'Qola furdaa qorqoruu warqee, keessoo keelloo qaawwaa guyyoota 4f haarummaa eegu.',
  'Paper-thin glassy crust, hollowed cavernous crumb with almost zero dense dough.':
    'Qola akka waraqaatti haphii qorqoruu, keessoo qaawwaa gurguddaa bukoo furdaa hin qabne.',
  'Flat docked disc, flaky tender interior, lightly golden edges.':
    'Geengoo battee waraaname, keessoo baqqaana laafaa, qarqara salphaatti warqee.',
  'Crisp caramelised crust, ultra-flaky pull-apart buttery spirals inside.':
    'Qola kaaraamelii qorqoruu, keessoo maramaa dhadhaa baay’ee baqqaana qabu.',
  'Snow-white unwrinkled surface, springy cloud-soft steamed texture.':
    'Gubbaa adii lallaafaa hin shuntuurre, qabiyyee hurkaan bilchaate baay’ee laafaa.',
  'Glossy dark mahogany skin, crisp contrast to soft chewy interior, bright salt crystals.':
    'Gogaa calaqqisaa diimaa-buna gad-fagoo, keessoo laafaa alanfatamu, ashaboo mul’atu.',
  'Centered red bean filling, glossy domed top, soft brioche-like bun.':
    'Guutuu baaqelaa diimaa gidduu jiru, gubbaa tulluu calaqqisaa, daabboo laafaa.',
  'Crisp golden scored cookie shell contrasting with pillowy sweet interior.':
    'Qola kukii warqee murame qorqoruu, keessoo mi’aawaa baay’ee laafaa.',
  'Iconic fractured golden sugar-cookie crust over feather-light warm bun.':
    'Qola kukii sukkaaraa warqee dhoohe daabboo ho’aa salphaa gubbaatti.',
  'Golden crisp knots coated evenly in fragrant garlic-herb butter/oil.':
    'Guduunfaa warqee qorqoruu dhadhaa/zayita qullubbii adii fi baala urgaa’aan walqixa dibame.',
  'Soft floral honey-spiced crumb, glossy golden scored crust.':
    'Keessoo dammaa fi mi’eessituu laafaa, qola warqee murame calaqqisaa.',
  'Earthy aromatic crust, tender spiced wheat interior.':
    'Qola urgaa’aa, keessoo qamadii mi’eessituu qabu laafaa.',
  'Crisp golden twisted boat crust, molten savoury cheese pool with runny yolk.':
    'Qola doonii warqee qorqoruu, baaduu baqe keelloo hanqaaquu yaa’aa waliin.',
  'Blistered buttered golden crust, even melted cheese layer throughout.':
    'Qola warqee dhadhaan dibame bubbuluuqe, baqqaana baaduu baqe walqixa keessa guutuu.',
  'Crisp blistered edges, juicy savoury filling, clean folded geometry.':
    'Qarqara qorqoruu bubbuluuqe, guutuu jiidhaa mi’aawaa, dachaasa qulqulluu.',
  'Crisp foldable crust, fragrant spiced topping, bright blistered edges.':
    'Qola qorqoruu dachaafamu, gubbaa mi’eessituu urgaa’aa, qarqara bubbuluuqe.',
  'Chewy blistered edges, aromatic toasted thyme-sesame-sumac topping.':
    'Qarqara alanfatamu bubbuluuqe, gubbaa xosinyii-salixii-sumaaqii urgaa’aa.',
  'Dramatic charred blisters, chewy foldable pocketless crumb.':
    'Tuqaa gubataa mul’atu, keessoo alanfatamu dachaafamu.',
  'Pliable tear-resistant sheet with light browned blisters.':
    'Baqqaana dachaafamu kan hin tarsaane tuqaa magaalaa salphaa qabu.',
  'Uniform honeycomb eyes across top, pliable rollable texture, clean lactic tang.':
    'Ija (eyes) walfakkaataa gubbaa guutuu irratti, qabiyyee laafaa maramu, dhandhama dhangaggaawaa qulqulluu.',
  'Golden fried-crisp underside, airy tender crumb.':
    'Jala waadame qorqoruu warqee, keessoo qilleensa qabu laafaa.',
  'Crackling rigid thin crust with zero flop when sliced.':
    'Qola haphii qorqoruu jabaa yoo muramu hin jigne.',
  'Puffed blistered golden turnover, hot melted filling with dry crisp base.':
    'Paastirii dachaafame afuufamaa warqee bubbuluuqe, guutuu ho’aa baqe jala gogaa qorqoruu waliin.',
  'Crunchy golden exterior, huge irregular bubbles, fragrant rosemary-olive oil crust.':
    'Alaa qorqoruu warqee, qaawwaa guguddaa, qola rozmaarii fi zayita ejersaa urgaa’aa.',
  'Lacy fried-cheese Frico crown around edges, airy focaccia crumb.':
    'Qarqara baaduu waadame qorqoruu (Frico), keessoo fookaachaa qilleensa qabu.',
  'Crisp oiled bottom crust (thinner than Sicilian), bright garlicky tomato top.':
    'Jala zayita dibame qorqoruu, gubbaa timaatima qullubbii adii qabu ifaa.',
  'Dry, non-greasy puffed blistered shell with molten ricotta interior.':
    'Qoloo gogaa zayita hin baay’ifne afuufamaa bubbuluuqe keessoo rikootaa baqe waliin.',
  'Leopard-spotted puffed rim, vibrant sweet tomato, intact fresh mozzarella pools.':
    'Qarqara afuufamaa tuqaa qabu, timaatima mi’aawaa ifaa, moozareellaa jiidhaa baqe.',
  'Bold sweet-acid tomato, crisp blistered dough, aromatic oregano and garlic without burning.':
    'Timaatima mi’aawaa-dhangaggaawaa cimaa, bukoo bubbuluuqe qorqoruu, oorigaanoo fi qullubbii adii hin gubanne.',
  'Distinct spiral layers, dry crisp bottom, melted cheese throughout.':
    'Baqqaana maramaa ifaa, jala gogaa qorqoruu, baaduu baqe keessa guutuu.',
  'Balanced moisture across toppings without soggy centre, crisp puffed crust.':
    'Jiidhina madaalawaa gidduu hin jiisne, qarqara afuufamaa qorqoruu.',
  'Rich spicy red-oil sheen, crisp salami edges, airy spotted crust.':
    'Zayita diimaa gubaa calaqqisaa, qarqara salaamii qorqoruu, qola qilleensa qabu tuqaa qabu.',
  'Punchy briny savoury balance, blistered crust.':
    'Madaallii soogiddaa cimaa, qola bubbuluuqe.',
  'Emulsified velvety cheese blend without oil separation, crisp base.':
    'Makaa baaduu lallaafaa zayitni irraa addaan hin baane, jala qorqoruu.',
  'Earthy concentrated mushroom flavour, dry crisp base.':
    'Dhandhama maashruumii cimaa, jala gogaa qorqoruu.',
  'Crisp charred kale leaves, juicy fennel sausage, taut crisp crust.':
    'Baala raafuu qorqoruu gubate, sooseejii jiidhaa, qola qorqoruu jabaa.',
  'Shattering crisp underside, soaring honeycomb crumb, light melt-in-mouth bite.':
    'Jala baay’ee qorqoruu, keessoo qaawwaa ol ka’e, afaan keessatti baqu.',
  'Savory roasted mushroom aroma, crisp crust without water pooling.':
    'Urgaa maashruumii waadamee, qola qorqoruu bishaan hin kuufne.',
  'Hot crisp crust contrasted with silky unbaked prosciutto and peppery rocket.':
    'Qola ho’aa qorqoruu pirooshiyootoo hin bilchaannee fi baala rooketii waliin.',
  'Crisp olive-oil exterior, generous balanced filling, clean cut.':
    'Alaa zayita ejersaa qorqoruu, guutuu madaalawaa gahaa, muraa qulqulluu.',
  'Uniform bite-sized golden rounds, neat edge retention.':
    'Geengoo warqee xixiqqoo walqixa, qarqara boca isaa eeggate.',
  'Balanced earthy truffle aroma without bitterness, crisp airy crust.':
    'Urgaa tirafilii (truffle) madaalawaa hadhaa’ina hin qabne, qola qorqoruu qilleensa qabu.',
  'Pleasant bitter-sweet greens balanced with smoky melted provola and rich sausage.':
    'Kuduraa magariisa piroovoolaa aaraa baqee fi sooseejii duroomaan madaalame.',
  'Sweet melting onion bed, crisp olive-oil bread base, geometric anchovy lattice.':
    'Shunkurta mi’aawaa baqe, bu’uura daabboo zayita ejersaa qorqoruu, sarara ankoovii.',
  'Crackled golden exterior, moist marzipan-soft interior, gluten-free.':
    'Alaa dhoohe warqee, keessoo laafaa maarziippaanii fakkaatu jiidhaa, guluutenii irraa bilisa.',
  'Moist aromatic crumb, even rise, naturally dairy- and egg-free.':
    'Keessoo jiidhaa urgaa’aa, ka’umsa walqixa, uumamaan aannan fi hanqaaquu irraa bilisa.',
  'Tall straight rise, flaky layered crumb, clean plant-dairy flavour.':
    'Ka’umsa qajeelaa dheeraa, keessoo baqqaana qabu, dhandhama aannan biqiltuu qulqulluu.',
  'Crisp thin cheesy crust, hollow chewy mochi-like interior, 100% gluten-free.':
    'Qola haphii baaduu qabu qorqoruu, keessoo qaawwaa alanfatamu, 100% guluutenii irraa bilisa.',
  'Fragrant marmalade-bright moist crumb with gentle polenta texture.':
    'Keessoo jiidhaa urgaa’aa qabiyyee poolentaa salphaa waliin.',
  'Tender almond-crunch crumb glistening with tart lemon syrup.':
    'Keessoo almandii laafaa shirooppii loomii dhangaggaawaan calaqqisu.',
  'Delicate crisp crust over dense moist truffle-like almond interior.':
    'Qola haphii qorqoruu keessoo almandii furdaa jiidhaa gubbaatti.',
  'Silky dense truffle texture that cuts into razor-clean slices when chilled.':
    'Qabiyyee furdaa lallaafaa yoo qabbanaa’u qulqullinaan muramu.',
  'Light, intensely fragrant citrus-almond crumb without flour.':
    'Daakuu malee keessoo loomii-almandii salphaa baay’ee urgaa’u.',
  'Moist tender spiced crumb, even carrot shreds, balanced tangy frosting.':
    'Keessoo jiidhaa laafaa mi’eessituu qabu, kaaroota walqixa faffaca’e, uwwisa dhangaggaawaa madaalawaa.',
  'Balanced roasted coffee depth, crunchy walnuts, light sponge crumb.':
    'Dhandhama bunaa akaa’ame madaalawaa, walnaatii qorqoruu, keessoo isponjii salphaa.',
  'Velvety fragrant crumb with caramelised banana aroma.':
    'Keessoo lallaafaa urgaa muuzii bilchaate qabu.',
  'Clean unbroken spiral without cracking, springy light crumb.':
    'Marama qulqulluu hin dhoohne, keessoo salphaa deebi’ee ol ka’u.',
  'Evenly suspended plump fruit, dense dark spiced crumb, unburned outer crust.':
    'Fuduraa walqixa keessa tamsa’e, keessoo furdaa gurraacha mi’eessituu qabu, qola alaa hin gubanne.',
  'Distinct red cherry and white cream contrast, moist Kirsch-scented sponge.':
    'Cheerii diimaa fi kireemii adii ifatti mul’atu, isponjii jiidhaa urgaa Kiirsh qabu.',
  'Crisp razor-straight geometric strata under 3 cm tall, glossy mirror glaze.':
    'Baqqaana qajeelaa 3 cm gadii, uwwisa calaqqisaa.',
  'Ultra-moist tropical spiced crumb studded with crunchy pecans.':
    'Keessoo baay’ee jiidhaa mi’eessituu qabu piikaanii qorqoruun guutame.',
  'Clean vertical slices, balanced espresso bitterness against silky mascarpone.':
    'Muraa dhaabataa qulqulluu, espireesoo maaskaarpoonee lallaafaa waliin madaalame.',
  'Crisp symmetrical 2 × 2 pink-and-gold squares, seamless marzipan seam.':
    'Rog-afree 2 × 2 roozii fi warqee walqixa, maarziippaanii qulqullinaan marame.',
  'Smooth dark chocolate glaze coat, tangy apricot ribbon, classic tender dry-rich crumb.':
    'Uwwisa chokoleetii gurraachaa lallaafaa, sarara appirikootii dhangaggaawaa, keessoo laafaa.',
  'Close, velvety crumb ideal for carving/fondant work; crisp lemon-scented top.':
    'Keessoo lallaafaa bocuuf mijatu; gubbaa qorqoruu urgaa loomii qabu.',
  'Snow-white fluffy crumb, clean natural coconut aroma.':
    'Keessoo adii hafaa, urgaa kookonaatii uumamaa qulqulluu.',
  'Natural sage-green crumb, intense roasted pistachio flavour, tender bite.':
    'Keessoo magariisa uumamaa, dhandhama pistaachiyoo akaa’ame cimaa, laafaa.',
  'Tall uncracked golden dome, jiggly souffle-soft melt-in-mouth crumb.':
    'Tulluu warqee hin dhoohne dheeraa, keessoo baay’ee laafaa afaan keessatti baqu.',
  'Intact baked centre marzipan layer, toasted almond crown, tender spiced fruit crumb.':
    'Baqqaana maarziippaanii gidduu guutuu, almandii akaa’ame gubbaa, keessoo fuduraa mi’eessituu laafaa.',
  'Sharp square geometry, soaked chocolate outer rim without soggy core, clean coconut coat.':
    'Boca rog-afree qaraa, qarqara chokoleetiin jiifame gidduu hin jiisne, uwwisa kookonaatii qulqulluu.',
  'Biscuit-crisp golden cross-hatched crust enclosing silky vanilla-rum custard.':
    'Qola warqee qorqoruu sarara qaxxaamuraa qabu kaastardii vaaniilaa-raamii lallaafaa haguugu.',
  'Tender moist fruity-citrus crumb that stays soft for 4 days.':
    'Keessoo fuduraa-loomii jiidhaa laafaa guyyoota 4f laafina eegu.',
  'Six uniform thin strata, shattering amber caramel fan slices cleanly.':
    'Baqqaana haphii walqixa ja’a, kaaraamelii qorqoruu qulqullinaan muramu.',
  'Crisp thin crust, dense fudge-sticky centre; serve with lightly whipped cream.':
    'Qola haphii qorqoruu, gidduu furdaa maxxanaa; kireemii salphaatti rukutame waliin dhiyeessi.',
  'Velvety dark mahogany crumb, intense bitter-sweet cocoa flavour.':
    'Keessoo diimaa-gurraacha lallaafaa, dhandhama kookoowaa cimaa.',
  'Bright zesty lime glaze, moist coconut-studded tender crumb.':
    'Uwwisa loomii xiqqaa ifaa, keessoo laafaa jiidhaa kookonaatii qabu.',
  'Smooth dome silhouette, crisp pastel green marzipan, cloud-light cream ratio.':
    'Boca tulluu lallaafaa, maarziippaanii magariisa laafaa, kireemii salphaa.',
  'Distinct high-contrast vanilla and dark cocoa marbling without muddy blending.':
    'Vaaniilaa fi kookoowaa gurraachaa ifatti adda bahee wal-keessa marame.',
  'Soaring volume, ultra-springy chiffon bounce, silky moist crumb.':
    'Ol ka’umsa guddaa, shifoonii (chiffon) deebi’ee ol ka’u, keessoo jiidhaa lallaafaa.',
  'Smooth pastry cream filling that stays firm when sliced, glossy chocolate top.':
    'Guutuu kireemii paastirii lallaafaa yoo muramu jabaa ta’u, gubbaa chokoleetii calaqqisaa.',
  'Rich toasted butterscotch-caramel crust over tender yellow crumb.':
    'Uwwisa bataarskoochii-kaaraamelii duroomaa keessoo keelloo laafaa gubbaatti.',
  'Nutty toasted pecan fragrance, moist butterscotch crumb.':
    'Urgaa piikaanii akaa’amee, keessoo bataarskoochii jiidhaa.',
  'Earthy sweet parsnip and woodsy maple balance without heaviness.':
    'Madaallii paarsinippii mi’aawaa fi meeppilii ulfaatina hin qabne.',
  'Fudgy moist malted dark crumb topped to resemble a pint foam head.':
    'Keessoo gurraacha maaltii jiidhaa gubbaa hoomacha biiraa fakkaatuun uwwifame.',
  'Uniform fine golden sponge crumb ideal for syruping in entremets.':
    'Keessoo isponjii warqee qallaa walqixa shirooppii dibuuf mijatu.',
  'Silky espresso buttercream, crisp almond skirt, clean layered cut.':
    'Batarkireemii espireesoo lallaafaa, cinaacha almandii qorqoruu, muraa baqqaanaa qulqulluu.',
  'Snow-white sharp cream finish, fresh bright strawberries, delicate airy sponge.':
    'Xumura kireemii adii qulqulluu, istiroobeerii jiidhaa ifaa, isponjii salphaa.',
  'Bright natural orange oil aroma lifting rich dark chocolate crumb.':
    'Urgaa zayita burtukaanaa uumamaa ifaa keessoo chokoleetii gurraachaa waliin.',
  'Aromatic roasted walnut crumb, light golden crust.':
    'Keessoo walnaatii akaa’ame urgaa’aa, qola warqee salphaa.',
  'Deep velvet moistness with earthy-sweet chocolate depth (no raw beet taste).':
    'Jiidhina lallaafaa gad-fagoo chokoleetii waliin (dhandhama hunde diimaa dheedhii hin qabne).',
  'Intense toasted hazelnut fragrance, tender crumbly-moist texture.':
    'Urgaa heezilnaatii akaa’ame cimaa, qabiyyee laafaa jiidhaa.',
  'Dense fudgy white-chocolate crumb sturdy enough for stacked tiered cakes.':
    'Keessoo chokoleetii adii furdaa keekii walirra kaa’amuuf jabaa ta’e.',
  'High cracked top, moist nutty crumb.':
    'Gubbaa ol ka’ee dhoohe, keessoo jiidhaa dhandhama lawuzii qabu.',
  'Crisp cinnamon-sugar crust, jammy fruit pockets inside tender sponge.':
    'Qola sukkaara qarafaa qorqoruu, fuduraa lallaafaa isponjii laafaa keessatti.',
  'Tender almond sponge cradling juicy caramelised pears.':
    'Isponjii almandii laafaa piirii bilchaate jiidhaa qabate.',
  'Tall uncracked golden dome, fluffy yet rich traditional curd-cheese crumb.':
    'Tulluu warqee hin dhoohne dheeraa, keessoo baaduu aadaa hafaa fi duroomaa.',
  'Crunchy honeyed almond crust, soft yeast crumb, cool vanilla cream core.':
    'Qola almandii dammaa qorqoruu, keessoo raacitii laafaa, gidduu kireemii vaaniilaa qabbanaa’aa.',
  'Tender moist nutty crumb, nicely domed tops, rich bran-molasses taste.':
    'Keessoo lawuzii jiidhaa laafaa, gubbaa tulluu bareedaa, dhandhama qola qamadii-molaasisii.',
  'Tall straight-walled rise with crisp golden top and light flaky crumb.':
    'Ol ka’umsa qajeelaa dheeraa gubbaa warqee qorqoruu fi keessoo baqqaana salphaa waliin.',
  'Crisp cheesy crust, tender flaky savoury crumb.':
    'Qola baaduu qorqoruu, keessoo soogiddaa baqqaana laafaa.',
  'Craggy crisp crust, tender biscuit-like crumb, hollow tap sound.':
    'Qola shakaala qorqoruu, keessoo biskutii fakkaatu laafaa, yoo rukutamu sagalee duwwaa dhageessisu.',
  'Flour-dusted flat toasted sides, soft steaming crumb when split.':
    'Cinaacha battee daakuu qabu akaa’ame, yoo muramu keessoo laafaa.',
  'Crackling browned buttered edge, tender moist golden corn crumb.':
    'Qarqara dhadhaa magaalaa qorqoruu, keessoo boqqolloo warqee jiidhaa laafaa.',
  'Crisp melted cheese crown, moist tender crumb without tunnelling.':
    'Gubbaa baaduu baqe qorqoruu, keessoo jiidhaa laafaa qaawwaa gurguddaa hin qabne.',
  'Soaring hollow golden cups with crisp rims and eggy soft base.':
    'Kaappii warqee qaawwaa ol dheerate qarqara qorqoruu fi jala hanqaaquu laafaa waliin.',
  'Straight uncracked hollow shells, mirror-gloss glaze, full creamy centre.':
    'Qoloo qaawwaa qajeelaa hin dhoohne, uwwisa calaqqisaa, gidduu kireemiin guutame.',
  'Paper-thin blistered golden filo, spiced tender apple core.':
    'Fiiloo warqee akka waraqaatti haphii bubbuluuqe, gidduu poomii mi’eessituu laafaa.',
  'Symmetrical heart-scroll layers, glossy amber caramelisation.':
    'Baqqaana maramaa onnee walqixa, kaaraamelii warqee calaqqisaa.',
  'Crisp sugared pastry scrolls with toasted nutty cocoa ribbons.':
    'Marama paastirii sukkaara qabu qorqoruu sarara kookoowaa-lawuzii akaa’ame waliin.',
  'Glass-like amber caramelised exterior, flaky salted-butter layered core.':
    'Alaa kaaraamelii akka burcuqqoo calaqqisaa, keessoo baqqaana dhadhaa ashaboo qabu.',
  'Crisp bittersweet dark caramelised crust, custardy vanilla-rum honeycomb interior.':
    'Qola kaaraamelii gurraacha qorqoruu, keessoo qaawwaa vaaniilaa-raamii.',
  'Crisp toasted almond crust, rich baked almond-cream centre, flaky soaked layers.':
    'Qola almandii akaa’ame qorqoruu, gidduu kireemii almandii bilchaate, baqqaana jiifame.',
  'Shattering crisp caramelised pastry layers, clean feathered chevron top, neat slices.':
    'Baqqaana paastirii kaaraamelii baay’ee qorqoruu, gubbaa bocaa qulqulluu, muraa sirrii.',
  'Crisp almond-studded choux crown, velvety rich roasted hazelnut praline cream.':
    'Gubbaa shuu almandii qabu qorqoruu, kireemii piraaliinii heezilnaatii akaa’ame lallaafaa.',
  'Paper-thin crisp layered wrapper around juicy spiced apple filling.':
    'Haguuggii baqqaana haphii qorqoruu guutuu poomii mi’eessituu jiidhaa maru.',
  'Light puffed golden hollow interior, snowed generously with icing sugar.':
    'Keessoo qaawwaa warqee afuufamaa salphaa, sukkaara daakuu baay’een haguugame.',
  'Straight vertical lamination rising 5+ cm high without tilting.':
    'Baqqaana qajeelaa osoo hin jallatin 5+ cm ol ka’u.',
  'Straight symmetrical cone, crisp glass-like caramel shell, unsoftened choux puffs.':
    'Piiraamiidii qajeelaa walqixa, qola kaaraamelii akka burcuqqoo qorqoruu, shuu hin laafne.',
  'Intact graceful S-curve necks, clean fanned wings over crisp Chantilly rosette.':
    'Morma boca S qajeelaa, koochoo qulqulluu roozeetii Shaantilii qorqoruu gubbaatti.',
  'Flaky tall pastry well, silky aerated vanilla chiboust, crackly caramelised cap.':
    'Boolla paastirii dheeraa baqqaana qabu, kireemii shibuustii vaaniilaa lallaafaa, gubbaa kaaraamelii qorqoruu.',
  'Crunchy sugar-crusted layered puff enclosing bright tangy lemon curd.':
    'Paastirii baqqaana sukkaaraan haguugame qorqoruu kaardii loomii dhangaggaawaa qabate.',
  'High puffed scalloped rim, crisp scored leaf lines, zero compote leakage.':
    'Qarqara afuufamaa ol ka’e, sarara baalaa qorqoruu murame, kompoottii hin dhangalaane.',
  'Softer brioche-like honeycomb crumb inside crisp golden citrus-scented shell.':
    'Keessoo qaawwaa biriyooshii fakkaatu laafaa qola warqee urgaa loomii qabu keessatti.',
  'Dramatic fanned crisp concentric fins with warm citrus-ricotta semolina heart.':
    'Baqqaana qorqoruu bal’aa gidduu rikootaa-semooliinaa urgaa loomii ho’aa waliin.',
  'Crisp browned pastry bottom, tender caramelised apples.':
    'Jala paastirii magaalaa qorqoruu, poomii kaaraamelii bilchaate laafaa.',
  'Crisp golden tart shell, razor-neat overlapping apple petals, glossy apricot sheen.':
    'Qoloo taartii warqee qorqoruu, poomii wal-irra bu’e qulqulluu, calaqqisaa appirikootii.',
  'Crisp caramelised brown-butter edge, tender moist almond crumb.':
    'Qarqara dhadhaa waadame kaaraamelii qorqoruu, keessoo almandii jiidhaa laafaa.',
  'Crisp hollow golden shell, light cool cream filling, clean dome silhouette.':
    'Qoloo warqee qaawwaa qorqoruu, guutuu kireemii qabbanaa’aa salphaa, boca tulluu qulqulluu.',
  'Flaky crisp plaited pastry cradling rich moist custard-almond centre.':
    'Paastirii dha’ame qorqoruu gidduu kaastardii-almandii jiidhaa duroomaa qabate.',
  'Firm sliceable velvet vanilla custard without weeping, crisp top glaze.':
    'Kaastardii vaaniilaa lallaafaa jabaa muramu bishaan hin baafne, uwwisa gubbaa qorqoruu.',
  'Razor-clean satin fondant drape without pooling or cracking.':
    'Uwwisa foondaantii qulqulluu hin yaa’nee fi hin dhoohne.',
  'Crisp buttery shells, glossy jewel-like fresh fruit mosaic.':
    'Qoloo dhadhaa qorqoruu, fuduraa jiidhaa calaqqisaa miidhagaa.',
  'Crisp layered golden spirals with melted savoury cheese edges.':
    'Marama warqee baqqaana qorqoruu qarqara baaduu baqe waliin.',
  'Snappy biscuit shell, smooth vanilla cream, vibrant glossy berries.':
    'Qoloo biskutii qorqoruu, kireemii vaaniilaa lallaafaa, beerii calaqqisaa ifaa.',
  'Mirror-smooth ganache surface without air bubbles, crisp cocoa pastry.':
    'Gubbaa ganaashii lallaafaa qilleensa hin qabne, paastirii kookoowaa qorqoruu.',
  'Puffed golden almond cream framing tender vanilla pears inside crisp shell.':
    'Kireemii almandii warqee afuufamaa piirii vaaniilaa laafaa qoloo qorqoruu keessatti maru.',
  'Tall symmetrical laminated crown, intricate browned scoring, rich rum-almond heart.':
    'Gubbaa baqqaanfame dheeraa walqixa, muraa bareedaa, gidduu raam-almandii duroomaa.',
  'Domed flaky shell, crisp pinwheel scoring, moist nutty almond core.':
    'Qoloo baqqaana tulluu, muraa maramaa qorqoruu, gidduu almandii jiidhaa.',
  'Crisp uniform corkscrew twists, nutty roasted cheese aroma.':
    'Marama walqixa qorqoruu, urgaa baaduu akaa’amee.',
  'Crisp cheesy exterior, airy hollow savoury interior.':
    'Alaa baaduu qorqoruu, keessoo qaawwaa qilleensa qabu.',
  'Distinct honeycomb lamination spiral, flaky crisp crust, two neat chocolate cores.':
    'Marama baqqaana ifaa, qola qorqoruu, gidduu chokoleetii lama qulqulluu.',
  'Tight glossy snail spiral, creamy custard ribbons, plump unburnt raisins.':
    'Marama jabaa calaqqisaa, sarara kaastardii kireemii, zabiibaa hin gubanne.',
  'Soft tear-apart square sides, glossy sticky top, fragrant spiced fruit spiral.':
    'Cinaacha rog-afree laafaa addaan baafamu, gubbaa calaqqisaa maxxanaa, marama fuduraa urgaa’aa.',
  'Weightless airy crumb, distinct pale equatorial ring, zero greasiness.':
    'Keessoo salphaa qilleensa qabu, qubeellaa adii gidduu ifaa, zayita hin baay’ifne.',
  'Crisp folded windmill blades locked cleanly around glossy vanilla custard.':
    'Baala dachaafame qorqoruu kaastardii vaaniilaa calaqqisaa naannoo qulqullinaan cufame.',
  'Towering ruffled flaky layers exposed outside, rich creamy hidden filling.':
    'Baqqaana qorqoruu alaan mul’atu ol ka’e, guutuu kireemii duroomaa dhokataa.',
  'Fragrant floral cardamom dough, neat braided knots, soft unburnt cinnamon folds.':
    'Bukoo koobii urgaa’aa, guduunfaa dha’ame qulqulluu, dachaasa qarafaa laafaa hin gubanne.',
  'Clean almond cross-sections, dry crisp snap ideal for dipping in coffee or Vin Santo.':
    'Muraa almandii qulqulluu, caccaba gogaa qorqoruu buna keessa cuuphuuf mijatu.',
  'Toasted crisp coconut exterior, moist chewy sweet centre.':
    'Alaa kookonaatii akaa’ame qorqoruu, gidduu jiidhaa mi’aawaa alanfatamu.',
  'Glossy crackled top, rich toasted-toffee chew without cakeyness.':
    'Gubbaa calaqqisaa dhoohe, toofii akaa’ame alanfatamu kan keekii hin fakkaanne.',
  'Chewy buttery oat bar that holds together cleanly without crumbling.':
    'Baarii ajjaa dhadhaa alanfatamu osoo hin caccabin wal qabatu.',
  'Distinct tangy cream-of-tartar lift, soft pillowy centre, crackled cinnamon crust.':
    'Ol ka’umsa kiriim oov taartaarii ifaa, gidduu baay’ee laafaa, qola qarafaa dhoohe.',
  'Melt-in-mouth crumbly shortbread cradling glossy set jam jewel.':
    'Shoortibireedii afaan keessatti baqu jaamii calaqqisaa jabaate qabate.',
  'Sharp unspread cut edges, tender nutty spice sablé, bright jam window.':
    'Qarqara muraa qaraa hin babal’anne, saabilee lawuzii mi’eessituu laafaa, foddaa jaamii ifaa.',
  'Thick chewy centre with crisp caramelised edges.':
    'Gidduu furdaa alanfatamu qarqara kaaraamelii qorqoruu waliin.',
  'Intense nutty toffee aroma, crinkled crisp rim, gooey chocolate-pooled centre.':
    'Urgaa toofii lawuzii cimaa, qarqara qorqoruu shuntuure, gidduu chokoleetii lallaafaa.',
  'Crisp buttery crumb with jewel-red and green mosaic slices.':
    'Keessoo dhadhaa qorqoruu muraa diimaa fi magariisa miidhagaa waliin.',
  'Crunchy toasted oat top and base sandwiching rich caramelised date paste.':
    'Gubbaa fi jala ajjaa akaa’ame qorqoruu makaa temiraa duroomaa gidduutti qabate.',
  'Delicate melt-in-mouth crumbly ball coated cleanly in white icing sugar.':
    'Kubbaa caccabaa afaan keessatti baqu sukkaara daakuu adiitiin qulqullinaan haguugame.',
  'Ultra-fragile meltaway cornstarch cookie hugging rich caramel dulce de leche.':
    'Kukii istaarchii boqqolloo baay’ee laafaa afaan keessatti baqu duulsee de leechee duroomaa qabate.',
  'Caramelised golden crunch with chewy oat-coconut middle.':
    'Qorqoruu warqee kaaraamelii gidduu ajjaa-kookonaatii alanfatamu waliin.',
  'Crisp star-piped ridges, ultra-delicate melt-on-tongue texture.':
    'Sarara urjii paayippii qorqoruu, arraba irratti battalumatti baqu.',
  'Soft pillowy cocoa domes hugging thick snow-white cream.':
    'Tulluu kookoowaa baay’ee laafaa kireemii adii furdaa qabate.',
  'Translucent crisp lace-like wafer with uniform curved arch.':
    'Weefarii haphii ifa dabarsu qorqoruu boca maramaa walqixa qabu.',
  'Lacy brittle honey-almond caramel backed with snappy glossy dark chocolate.':
    'Kaaraamelii damma-almandii haphii qorqoruu dugdi isaa chokoleetii gurraacha calaqqisaan uwwifame.',
  'Crisp tender shortbread, opaque smooth white icing cap, neat cherry centre.':
    'Shoortibireedii qorqoruu laafaa, uwwisa aayisiingii adii lallaafaa, cheerii gidduu qulqulluu.',
  'Snap-crisp golden sablé with glossy crimson heart window.':
    'Saabilee warqee qorqoruu foddaa onnee diimaa calaqqisaa waliin.',
  'Three clean strata: crisp pastry, tart berry ribbon, chewy toasted coconut crown.':
    'Baqqaana qulqulluu sadii: paastirii qorqoruu, sarara beerii dhangaggaawaa, gubbaa kookonaatii akaa’ame alanfatamu.',
  'Clean mosaic cut revealing crisp biscuit, soft marshmallow and glossy fudge chocolate.':
    'Muraa qulqulluu biskutii qorqoruu, maarshimaaloo laafaa fi chokoleetii calaqqisaa agarsiisu.',
  'Crisp cross-hatched top, tender nutty savoury-sweet interior.':
    'Gubbaa sarara qaxxaamuraa qorqoruu, keessoo lawuzii laafaa.',
  'High-contrast snow-white crust split around rich fudgy brownie interior.':
    'Qola adii gidduu biraawunii gurraacha duroomaa naannootti dhoohe.',
  'Three distinct crisp strata without caramel squeezing out when sliced.':
    'Baqqaana qorqoruu sadii adda bahe yoo muramu kaaraameliin keessaa hin dhiibamne.',
  'Crisp thin patterned wafers glued by chewy cinnamon-molasses caramel.':
    'Weefarii haphii qorqoruu boca qabu kaaraamelii qarafaa-molaasisii alanfataamun walitti qabame.',
  'Deep toasted caramel crunch, complex aromatic warm spice linger.':
    'Qorqoruu kaaraamelii akaa’ame gad-fagoo, urgaa mi’eessituu ho’aa turu.',
  'Sparkling sugar crinkle fissures, chewy spicy molasses centre.':
    'Dhoohinsa sukkaaraa calaqqisaa, gidduu molaasisii mi’eessituu alanfatamu.',
  'Sandy melt-in-mouth butter finger with glossy snappy chocolate coat.':
    'Quba dhadhaa afaan keessatti baqu uwwisa chokoleetii calaqqisaa qorqoruu waliin.',
  'Rich toasted hazelnut aroma, clean dry snap.':
    'Urgaa heezilnaatii akaa’ame duroomaa, caccaba gogaa qulqulluu.',
  'Snappy thin chocolate shell enclosing moist sweet coconut core.':
    'Qoloo chokoleetii haphii qorqoruu gidduu kookonaatii mi’aawaa jiidhaa haguugu.',
  'Bright clean lemon fragrance without bitter pith, tender short crumb.':
    'Urgaa loomii qulqulluu ifaa hadhaa’ina hin qabne, keessoo caccabaa laafaa.',
  'Crisp pastry base, sweet-tart cherry ribbon, moist toasted almond cake top.':
    'Bu’uura paastirii qorqoruu, sarara cheerii mi’aawaa-dhangaggaawaa, gubbaa keekii almandii akaa’ame jiidhaa.',
  'Sharp straight dividing line between glossy black and white glazes, lemon-scented soft cake.':
    'Sarara qajeelaa uwwisa gurraachaa fi adii calaqqisaa addaan qoodu, keekii laafaa urgaa loomii qabu.',
  'Chewy spiced spice-bar strips that soften wonderfully after 1 day.':
    'Baarii mi’eessituu alanfatamu kan guyyaa 1 booda bareedinaan laafu.',
  'Crisp bitter cocoa biscuit balanced by creamy sweet peppermint crunch.':
    'Biskutii kookoowaa qorqoruu naanaa mi’aawaa qorqoruun madaalame.',
  'Delicate floral cardamom perfume, crisp sandy snap.':
    'Urgaa koobii qallaa, caccaba akka cirrachaa qorqoruu.',
  'Vibrant jade-green interior, earthy umami tea note balanced with creamy white chocolate.':
    'Keessoo magariisa ifaa, dhandhama shaayii maachaa chokoleetii adii kireemiin madaalame.',
  'Soft chewy texture, warm toasted pecan crunch and distinct maple finish.':
    'Qabiyyee laafaa alanfatamu, piikaanii akaa’ame qorqoruu fi dhandhama meeppilii ifaa.',
  'Wholesome chewy oat bite packed with rich cocoa and melted chocolate.':
    'Ajjaa alanfatamu kookoowaa duroomaa fi chokoleetii baqeen guutame.',
  'Pillowy moist cake-cookie interior with bright sweet-tart lemon glaze.':
    'Keessoo keekii-kukii baay’ee laafaa jiidhaa uwwisa loomii mi’aawaa-dhangaggaawaa ifaa waliin.',
  'Warm butterscotch notes, crisp edge and sandy centre.':
    'Dhandhama bataarskoochii ho’aa, qarqara qorqoruu fi gidduu caccabaa.',
  'Hearty golden cookie generously packed with chewy fruit and crisp nuts.':
    'Kukii warqee fuduraa alanfatamuu fi lawuzii qorqoruun baay’ee guutame.',
  'Two-tone deep chocolate indulgence with sharp clean bar edges.':
    'Chokoleetii gad-fagoo bifa lamaa qarqara muraa qaraa qulqulluu waliin.',
  'Bright electric-tart lime custard over crisp toasted coconut shortbread.':
    'Kaastardii loomii xiqqaa dhangaggaawaa ifaa shoortibireedii kookonaatii akaa’ame qorqoruu gubbaatti.',
  'Sharp embossed geometric pattern, crumbly floral semolina shell.':
    'Boca ifatti mul’atu, qoloo semooliinaa caccabaa urgaa’aa.',
  'Porcelain-white unbrowned colour, dissolves instantly on the palate.':
    'Halluu adii poorseliinii hin gubanne, arraba irratti battalumatti baqu.',
  'Tender flaky cream-cheese pastry layers with jammy nutty spiral.':
    'Baqqaana paastirii baaduu kireemii laafaa marama jaamii-lawuzii waliin.',
  'Sharp upright pinched corners that stay closed during baking.':
    'Goleewwan qaraa dhaabbatan kan yeroo bilcheessaa cufamanii turan.',
  'Clean contrast between crisp golden cookie base and glossy fudgy brownie crown.':
    'Bu’uura kukii warqee qorqoruu fi gubbaa biraawunii calaqqisaa gidduutti garaagarummaa qulqulluu.',
  'Tender beef in glossy rich gravy, flaky golden crust with unsoaked bottom.':
    'Foon loonii laafaa soosii duroomaa calaqqisaa keessatti, qola warqee baqqaana qabu jalli isaa hin jiine.',
  'Shattering flaky golden shell wrapping juicy cooked meat (>75 °C).':
    'Qoloo warqee baqqaana baay’ee qorqoruu foon bilchaate jiidhaa (>75 °C) maru.',
  'Silky uncurdled bright lemon custard, snappy glazed golden crust.':
    'Kaastardii loomii ifaa lallaafaa addaan hin ciccinne, qola warqee calaqqisaa qorqoruu.',
  'Mirror-sheen dark ganache with clean fudgy slice and crisp chocolate crust.':
    'Ganaashii gurraacha calaqqisaa muraa qulqulluu fi qola chokoleetii qorqoruu waliin.',
  'Shattering crisp blistered filo top and base with dry seasoned greens inside.':
    'Gubbaa fi jala fiiloo bubbuluuqe baay’ee qorqoruu keessoo kuduraa magariisa mi’aa’aa gogaa waliin.',
  'Deep mahogany lacquered apples holding shape over crisp caramel-soaked puff.':
    'Poomii diimaa-bunaa boca isaa eeggate paastirii afuufamaa kaaraameliin jiifame qorqoruu gubbaatti.',
  'Toasted mahogany pecan crown over smooth set amber custard (non-runny slice).':
    'Gubbaa piikaanii akaa’ame kaastardii lallaafaa jabaate gubbaatti (muraan hin yaa’u).',
  'Creamy pale-ivory tart lime custard that holds razor-clean wedges.':
    'Kaastardii loomii xiqqaa adii-kireemii dhangaggaawaa muraa qulqulluu qabatu.',
  'Set tender lemon-bright golden syrup filling, crisp pastry base.':
    'Guutuu shirooppii warqee loomii laafaa jabaate, bu’uura paastirii qorqoruu.',
  'Intact flaky blistered crust, clean rope crimp, juicy cumin-spiced filling.':
    'Qola baqqaana bubbuluuqe guutuu, qarqara boca funyoo qulqulluu, guutuu jiidhaa kaamunii qabu.',
  'Shattering crisp triangular packets with balanced salty feta & herb greens.':
    'Poostaa rog-sadee baay’ee qorqoruu feettaa ashaboo qabuu fi baala urgaa’aa madaalawaa waliin.',
  'Crisp flaky non-greasy crust, aromatic spiced potato-pea interior.':
    'Qola baqqaana qorqoruu zayita hin baay’ifne, keessoo dinnicha-atara mi’eessituu urgaa’aa.',
  'Sturdy crisp pastry holding tender slow-steamed beef & vegetables.':
    'Paastirii cimaa qorqoruu foon loonii fi kuduraalee suutaan bilchaatan qabatu.',
  'Flaky puffed golden triangles, creamy tangy melted cheddar core.':
    'Rog-sadee warqee afuufamaa baqqaana qabu, gidduu baaduu cheeddaar baqe kireemii.',
  'Crisp flaky pastry collar with browned juicy sausage.':
    'Paastirii baqqaana qorqoruu sooseejii jiidhaa halluu magaalaa godhate waliin.',
  'Crisp shell, vibrant sliceable curd, stable weeping-free toasted meringue.':
    'Qoloo qorqoruu, kaardii ifaa muramu, meerengii akaa’ame cimaa bishaan hin baafne.',
  'Crisp golden pastry, vibrant uncrushed berry geometry, smooth cream cushion.':
    'Paastirii warqee qorqoruu, beerii hin caccabne tarree bareedaa, kireemii lallaafaa.',
  'High flaky triangles with smoky crisp bacon and molten cheese.':
    'Rog-sadee baqqaana ol ka’e beekanii qorqoruu fi baaduu baqe waliin.',
  'Tight overlapping golden braids, cooked juicy filling, crisp base.':
    'Dha’aa warqee wal-irra bu’e jabaa, guutuu bilchaate jiidhaa, jala qorqoruu.',
  'Flaky golden rolls with creamy well-seasoned non-watery ricotta filling.':
    'Marama warqee baqqaana qabu guutuu rikootaa kireemii mi’aa’aa bishaan hin qabne waliin.',
  'Crunchy golden crust, creamy intact saffron rice, molten stretchy cheese core.':
    'Qola warqee qorqoruu, ruuzii zaafaraanii kireemii, gidduu baaduu baqe harkifamu.',
  'Velvety molten-fudge butterscotch custard inside crisp pastry rim.':
    'Kaastardii bataarskoochii lallaafaa baqaa qarqara paastirii qorqoruu keessatti.',
  'Custard-soft inner swirls encased in shattering crisp seeded pastry.':
    'Marama keessoo akka kaastardii laafaa paastirii sanyii qabu baay’ee qorqoruun marame.',
  'Feather-light moist dark sponge drenched in glossy salted-butterscotch sauce.':
    'Isponjii gurraacha jiidhaa salphaa soosii bataarskoochii ashaboo qabu calaqqisaan jiifame.',
  'Smooth poreless custard with clean amber caramel pool (no scrambled edges).':
    'Kaastardii lallaafaa qaawwaa hin qabne kaaraamelii qulqulluu waliin (qarqara itite hin qabne).',
  'Crisp toasted buttered points above silky set custard base.':
    'Fiixee dhadhaan akaa’ame qorqoruu bu’uura kaastardii lallaafaa jabaate gubbaatti.',
  'Crunchy golden clumped streusel over tender tangy apples.':
    'Istiruuselii (streusel) warqee qorqoruu poomii laafaa dhangaggaawaa gubbaatti.',
  'Feather-light tangy velvet mousse slicing neatly on crisp biscuit crust.':
    'Muusii dhangaggaawaa lallaafaa salphaa bu’uura biskutii qorqoruu irratti qulqullinaan muramu.',
  'Tender custardy flan interior cradling juicy dark cherries; dust with icing sugar.':
    'Keessoo filaani laafaa cheerii gurraacha jiidhaa qabate; sukkaara daakuu facaasi.',
  'Clean unmoulded cake wall that releases rich flowing ganache upon cutting.':
    'Qarqara keekii qulqulluu yoo muramu ganaashii duroomaa yaa’u gadhiisu.',
  'Lush silky spoonable cream set naturally by citrus acidity—zero gelatine.':
    'Kireemii lallaafaa fal’aanaan nyaatamu uumamaan dhangaggaawaa loomiin jabaate — jeelaatiinii hin qabu.',
  'Tender intact rice grains suspended in rich velvety custard.':
    'Ruuzii laafaa guutuu kaastardii lallaafaa duroomaa keessatti tamsa’e.',
  'Weightless snow-white pillows floating in velvety custard with crisp caramel threads.':
    'Meerengii adii salphaa kaastardii lallaafaa irra bololi’u fo’aa kaaraamelii qorqoruu waliin.',
  'Silky dense truffle slice holding crisp terrine edges.':
    'Muraa tiraafilii furdaa lallaafaa qarqara teeriinii qorqoruu qabatu.',
  'Tender fragrant poached peach, vivid seedless crimson coulis, contrasting cold ice cream.':
    'Kookii bilchaate laafaa urgaa’aa, soosii diimaa sanyii hin qabne, aayis kireemii qabbanaa’aa waliin.',
  'Glossy chewy coconut-infused rice grains paired with sweet mango and salted cream drizzle.':
    'Ruuzii kookonaatii calaqqisaa alanfatamu maangoo mi’aawaa fi kireemii ashaboo qabu waliin.',
  'Ultra-dense pudding-mousse texture with bittersweet caramel-coffee depth.':
    'Qabiyyee puudiingii-muusii baay’ee furdaa dhandhama kaaraamelii-bunaa gad-fagoo waliin.',
  'Silky rich toasted molasses-caramel custard without starch taste.':
    'Kaastardii molaasisii-kaaraamelii akaa’ame duroomaa lallaafaa dhandhama istaarchii hin qabne.',
  'Clean ivory-mocha colour, delicate wobble, clean roasted espresso aroma.':
    'Halluu adii-mookaa qulqulluu, sochii salphaa, urgaa espireesoo akaa’ame qulqulluu.',
  'Crisp sugared cobblestone biscuit top over syrupy tender peaches.':
    'Gubbaa biskutii sukkaara qabu qorqoruu kookii laafaa shirooppii qabu gubbaatti.',
  'Distinct luscious strata, non-oxidised bananas, cloud-light cream.':
    'Baqqaana ifaa miidhagaa, muuzii hin gurraacha’in, kireemii akka duumessaa salphaa.',
  'Spoon-coating silky richness without graininess.':
    'Duroomina akka haarriitti lallaafaa fal’aana haguugu kan shakaala hin qabne.',
  'Puffed golden edges, jewel-bursting blueberries suspended in custardy batter.':
    'Qarqara warqee afuufamaa, biluubeerii liixii kaastardii keessatti tamsa’e.',
  'Golden sponge floats cleanly to top while maple-cream reduces underneath to thick caramel sauce.':
    'Isponjiin warqee qulqullinaan gara oliitti ol baha yeroo kireemiin meeppilii jalaan gara soosii kaaraamelii furdaatti hir’atutti.',
  'Snow-white uncracked eggshell crust, soft marshmallow core.':
    'Qola adii akka cabbii hin dhoohne, gidduu laafaa maarshimaaloo fakkaatu (Pavlova).',
  'Crisp meringue crunch contrasted with soft cream and fresh tart berries.':
    'Qorqoruu meerengii kireemii laafaa fi beerii dhangaggaawaa jiidhaa waliin.',
  'Balanced coffee-chocolate lift cutting rich caramel and sweet banana.':
    'Dhandhama bunaa-chokoleetii madaalawaa kaaraamelii duroomaa fi muuzii mi’aawaa madaalu.',
  'Straight vertical rise 4 cm above rim, airy molten-velvet centre.':
    'Qarqara irra 4 cm ol qajeelaatti ol ka’e, gidduu baqaa lallaafaa qilleensa qabu.',
  'Crisp choux contrasting cold creamy core and hot chocolate sauce.':
    'Shuu (choux) qorqoruu gidduu kireemii qabbanaa’aa fi soosii chokoleetii ho’aa waliin.',
  'Cloud-light steamed sponge bathed in glossy cascading golden syrup.':
    'Isponjii hurkaan bilchaate salphaa shirooppii warqee calaqqisaan jiifame.',
  'Velvety sliceable frozen foam without ice crystals.':
    'Muusii cabbaa’aa lallaafaa muramu kiristaala cabbii hin qabne (Semifreddo).',
  'Lush, lofty, wine-fragrant emulsion with zero curdling.':
    'Makaa lallaafaa ol ka’e urgaa wayinii qabu kan addaan hin ciccinne (Sabayon).',
  'Deep ruby wine-stained exterior, tender fragrant fruit, syrupy spiced reduction.':
    'Alaa wayinii diimaan halluu gad-fagoo argate, fuduraa laafaa urgaa’aa, shirooppii mi’eessituu furdate.',
  'Completely crimson dome holding sharp moulded shape when sliced.':
    'Tulluu diimaa guutuu yoo muramu boca isaa qulqullinaan qabatu.',
  'Springy open sponge fully saturated with fragrant rum syrup without collapsing.':
    'Isponjii qaawwaa deebi’ee ol ka’u osoo hin kufin shirooppii raamii urgaa’aan guutummaatti quufe.',
  'Bright golden mango mirror over velvety tropical-tangy mousse.':
    'Uwwisa maangoo warqee ifaa muusii maangoo lallaafaa dhangaggaawaa gubbaatti.',
  'Light airy foamy cream with bright wine-citrus lift.':
    'Kireemii salphaa qilleensa qabu dhandhama wayinii-loomii ifaa waliin.',
  'Clean heart silhouette, airy light snow-white creaminess.':
    'Boca onnee qulqulluu (Coeur à la crème), kireemii adii salphaa qilleensa qabu.',
  'Lighter, slightly grainy traditional Italian texture, fresh citrus finish.':
    'Qabiyyee aadaa Xaaliyaanii salphaa xiqqoo shakaalaa, xumura loomii/burtukaanaa jiidhaa.',
  'Crisp toasted butter-bread exterior holding fragrant dry-set apple purée.':
    'Alaa daabboo dhadhaa akaa’ame qorqoruu poomii daakame gogaa urgaa’aa qabate.',
  'Crisp chocolate-speckled crust above molten fudge custard.':
    'Qola chokoleetii qorqoruu kaastardii chokoleetii baqaa gubbaatti.',
  'Bright pink tender tart fruit contrasting sweet crunchy crumble.':
    'Fuduraa dhangaggaawaa laafaa kiraambilii (crumble) mi’aawaa qorqoruu waliin.',
  'Intense fresh mango silkiness without icy shards.':
    'Lallaafina maangoo jiidhaa cimaa cabbii shakaalaa hin qabne (Sorbet).',
  'Dense velvety scoop rich with real vanilla caviar and clean dairy melt.':
    'Aayis kireemii furdaa lallaafaa sanyii vaaniilaa dhugaatiin duroomee fi afaan keessatti qulqullinaan baqu.',
  'Creamy sliceable chocolate mousse texture straight from freezer.':
    'Qabiyyee muusii chokoleetii kireemii kallattiin qabbaneessituu cabbii keessaa muramu.',
  'Complete insulated meringue seal, golden toasted peaks, solid ice cream inside.':
    'Haguuggii meerengii guutummaatti cufame, fiixee warqee akaa’ame, keessoo aayis kireemii jabaa (Baked Alaska).',
  'Dense velvety custard, rich dark caramel glaze pooling cleanly around edges.':
    'Kaastardii furdaa lallaafaa, kaaraamelii gurraacha duroomaa qarqara naannootti qulqullinaan yaa’e.',
  'Chewy silky glossy fudge centre without sugar graininess.':
    'Gidduu lallaafaa calaqqisaa alanfatamu shakaala sukkaaraa hin qabne.',
  'Crisp hollow airy crust with soft honeycomb crumb bathed in aromatic honey.':
    'Qola qaawwaa qorqoruu keessoo laafaa damma urgaa’aan jiifame waliin.',
  'Pipeable firm smooth frosting with balanced tangy dairy finish.':
    'Firoostiingii (frosting) jabaa lallaafaa paayippiif mijatu xumura aannanii dhangaggaawaa madaalawaa waliin.',
  'Clear glossy amber protective shine that sets touch-dry without stickiness.':
    'Calaqqisa qulqulluu eegumsaa kan osoo hin maxxanin gogee jabaatu.',
  'Satin-gloss crack-free finish that slices cleanly.':
    'Xumura calaqqisaa hin dhoohne kan qulqullinaan muramu.',
  'Smooth pourable amber emulsion with deep toasted bitterness balanced by sea salt.':
    'Makaa lallaafaa yaa’aa ashaboo galaanaatiin madaalame.',
  'Silky lump-free caramel spread ideal for alfajores and banoffee pie.':
    'Dibata kaaraamelii guntuta hin qabne lallaafaa alfaahorees (alfajores) fi baanoofii paayiif (banoffee pie) mijatu.',
  'Fragrant toasted-hazelnut aroma without burnt black specks.':
    'Urgaa heezilnaatii akaa’amee tuqaa gurraacha gubataa hin qabne.',
  'Deep dark-amber flavouring syrup that remains fluid at room temperature.':
    'Shirooppii mi’eessaa gurraacha-warqee gad-fagoo ho’a kutaa irratti yaa’aa ta’ee turu.',
  'Clean aromatic cherry-spirit balance without masking sponge structure.':
    'Madaallii alkoolii cheerii (Kirsch) urgaa’aa qulqulluu caasaa isponjii hin dhoksine.',
  'Evenly golden dry crunch that absorbs fruit juice cleanly.':
    'Qorqoruu gogaa warqee walqixa cuunfaa fuduraa qulqullinaan xuuxu.',
  'Holds sharp piped rosettes for 48 hours chilled without weeping.':
    'Roozeetii paayippii qaraa qabbanaa’aa keessatti sa’aatii 48f bishaan osoo hin baasin qabatu.',
  'Reflective glass-like bubble-free mirror sheen.':
    'Calaqqisa akka daawwitii hoomacha qilleensaa hin qabne.',
  'High gloss, clean brittle snap, zero cocoa butter bloom.':
    'Calaqqisa ol’aanaa, caccaba qorqoruu qulqulluu, tuqaa adii dhadhaa kookoowaa hin qabne.',
  'Produces perfectly round, crackled caramel-crisp choux tops.':
    'Gubbaa shuu geengoo guutuu dhoohaa kaaraamelii qorqoruu uuma.',
  'Glossy fragrant nutty emulsion free of sugar grit.':
    'Makaa lawuzii urgaa’aa calaqqisaa shakaala sukkaaraa hin qabne.',
  'Stays distinct and crunchy without melting flat into batter.':
    'Liixii keessatti osoo hin baqin adda bahee fi qorqoruu ta’ee tura.',
  'Vibrant olive-green emulsion with intense pure nutty aroma.':
    'Makaa magariisa ejersaa ifaa urgaa lawuzii qulqulluu cimaa waliin.',
  'Silky caramel-toffee shortbread flavour with smooth temperable sheen.':
    'Dhandhama kaaraamelii-toofii shoortibireedii lallaafaa calaqqisa qulqulluu waliin.',
  'Delicate flaky crystalline strands that melt immediately on the tongue.':
    'Fo’aa haphii qallaa arraba irratti battalumatti baqu (Halva).',
  'Firm bouncy elastic chew without weeping, fragrant floral pistachio jewel.':
    'Alanfachuu jabaa harkifamaa bishaan hin baafne, pistaachiyoo urgaa abaaboo qabu (Lokum).',
  'Ivory chewy non-sticky snap studded generously with crisp toasted nuts.':
    'Nuugaa adii alanfatamu hin maxxanne lawuzii akaa’ame qorqoruun guutame (Nougat).',
  'Addictively crisp toasted golden nuggets with warm berbere kick and honey undertone.':
    'Qoqoroo (Dabo Kolo) warqee akaa’ame baay’ee qorqoruu dhandhama barbaree ho’aa fi dammaa waliin.',
  'Shattering flaky spiral bottom, silky lightly charred custard; dust cinnamon to serve.':
    'Jala maramaa baqqaana baay’ee qorqoruu, kaastardii lallaafaa gubbaan salphaatti gubate; dhiyeessuuf qarafaa facaasi.',
  'Smooth crack-free spheres saturated evenly with floral syrup right to the core.':
    'Kubbaawwan lallaafaa hin dhoohne shirooppii abaabootiin hanga gidduutti walqixa jiifaman.',
  'Lightly set delicate milk custard with fragrant cinnamon crown.':
    'Kaastardii aannanii qallaa salphaatti jabaate gubbaa qarafaa urgaa’aa waliin.',
  'Spongy, light nutty buckwheat aroma, golden dome.':
    'Isponjaawaa, urgaa baakwiitii salphaa, tulluu warqee (Poffertjes).',
  'Pillow-soft lemon-scented bun rim with generous set filling heart.':
    'Qarqara daabboo baay’ee laafaa urgaa loomii qabu gidduu guutuu jabaate gahaa waliin (Kolache).',
  'Eight razor-even honey layers softened completely into melt-in-mouth sour-cream harmony.':
    'Baqqaana dammaa walqixa saddeet guutummaatti kireemii dhangaggaawaan laafee afaan keessatti baqu (Medovik).',
  'Porous spongy honeycomb outer texture holding fragrant nut or cream centre.':
    'Alaa isponjaawaa qaawwaa qabu guutuu lawuzii ykn kireemii urgaa’aa qabate (Qatayef).',
};

export function translateRecipeStepOm(step: string): string {
  if (STEPS_OM[step]) return STEPS_OM[step];
  return step
    .replace(/^Preheat oven to ([^.]+)\./i, 'Foornoo gara $1tti dursii ho’isi.')
    .replace(/Preheat oven to/gi, 'Foornoo dursii ho’isi gara')
    .replace(/Grease and line/gi, 'Dibata dibiiti waraqaa afi')
    .replace(/Line baking trays?/gi, 'Tirii bilcheessaa waraqaa afi')
    .replace(/Cool completely\.?/gi, 'Guutummaatti qabbaneessi.')
    .replace(/Serve immediately\.?/gi, 'Battalumatti dhiyeessi.')
    .replace(/Use immediately\.?/gi, 'Battalumatti fayyadami.')
    .replace(/\bminutes?\b/gi, 'daqiiqaa')
    .replace(/\bhours?\b/gi, 'sa’aatii')
    .replace(/\bovernight\b/gi, 'halkan guutuu');
}

export function translateQualityStandardOm(qs: string): string {
  if (QUALITY_STANDARDS_OM[qs]) return QUALITY_STANDARDS_OM[qs];
  return qs;
}

export function translateEquipmentOm(eq?: string): string | undefined {
  if (!eq) return undefined;
  return EQUIPMENT_OM[eq] ?? eq;
}

export function translateFaultCorrectionOm(fc?: string): string | undefined {
  if (!fc) return undefined;
  return FAULT_CORRECTIONS_OM[fc] ?? fc;
}

export function translateChefNoteOm(note?: string): string | undefined {
  if (!note) return undefined;
  return CHEF_NOTES_OM[note] ?? note;
}
