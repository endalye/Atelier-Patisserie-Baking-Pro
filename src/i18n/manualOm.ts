import { ManualSectionBlock } from '../data/manualParts';

export const TOC_ENTRIES_OM: Record<string, { chapter: string; subject: string }> = {
  'front-matter': {
    chapter: 'Seensa',
    subject: 'Kaayyoo kitaabaa, dubbistoota xiyyeeffannoo fi qajeelfama qophii istaandardii',
  },
  'part-1': {
    chapter: '1',
    subject: 'Seensa, qindaa’ina kushinaa fi meeshaalee bu’uuraa',
  },
  'part-2': {
    chapter: '2',
    subject: 'Mi’oota nyaataa, safartuuwwan fi saayinsii bilcheessuu (Baking Science)',
  },
  'part-3': {
    chapter: '3',
    subject: 'Teeknikoota bu’uuraa mana daabboo fi maloota makaa',
  },
  'part-6': {
    chapter: '4',
    subject: 'Keekiiwwan: Isponjii (Sponge), dhadhaa, chookoleetii, muduraa fi keekii addaa',
  },
  'ch-5': {
    chapter: '5',
    subject: 'Guutuuwwan keekii, kiriimiiwwan (Icings), dibata calalaqaa (Glazes) fi faayuu',
  },
  'ch-6': {
    chapter: '6',
    subject: 'Paastiriiwwan: Shoortikiraastii (Shortcrust), paaf paastirii (Puff), shuu (Choux), fiiloo (Filo) fi daanishii (Danish)',
  },
  'part-7': {
    chapter: '7',
    subject: 'Kiroosaantii (Croissants), doonaatii (Doughnuts), maafinii (Muffins), kuukii fi biskutii',
  },
  'part-4': {
    chapter: '8',
    subject: 'Daabboo: Adii, magaala, qamadii guutuu, saawerdoo (Sourdough) fi daabboo addaa',
  },
  'part-5': {
    chapter: '9',
    subject: 'Piizaa (Pizza): Bukoo, soosiiwwan, dabala gubbaa (Toppings) fi oomisha daldalaa',
  },
  'ch-10': {
    chapter: '10',
    subject: 'Paayii (Pies), taartii (Tarts), kiishii (Quiches) fi bilcheessa soogiddaa',
  },
  'part-8': {
    chapter: '11',
    subject: 'Mi’eessituuwwan, puudiingii (Puddings) fi paatisarii saahinaan dhiyaatu',
  },
  'part-12': {
    chapter: '12',
    subject: 'Karoora oomishaa, shallaggii baasii fi murteessuu gatii (USD $)',
  },
  'part-13': {
    chapter: '13',
    subject: 'Nageenya nyaataa, qulqullina, kuusaa fi yeroo turtii',
  },
  'ch-14': {
    chapter: '14',
    subject: 'Furmaata dogoggoraa fi gabateewwan wabii ogummaa',
  },
  'ch-15': {
    chapter: '15',
    subject: 'Kiriimiiwwanii fi qophiilee kiriimii irratti hundaa’an',
  },
  'part-11': {
    chapter: 'Dabalee',
    subject: 'Kuusaa qophiilee bal’ifame (Marsaa 1–2)',
  },
  'cmpc-curriculum': {
    chapter: 'Daandii CMPC',
    subject: 'Sirna Barnootaa Ogeessa Paastirii Mirkanaa’aa (ACF CMPC) fi Sadarkaa Agarsiisaa',
  },
  'master-index': {
    chapter: 'Baafata',
    subject: 'Baafata muummicha qophiilee (Qophiilee istaandardii 459)',
  },
  'back-matter': {
    chapter: 'Xumura',
    subject: 'Yaadannoo shaakala ogummaa fi cuunfaa wabii',
  },
};

export interface ManualPartTranslation {
  label: string;
  title: string;
  summary: string;
  blocks: Partial<ManualSectionBlock>[];
}

export const MANUAL_PARTS_OM: Record<string, ManualPartTranslation> = {
  'front-matter': {
    label: 'Seensa',
    title: 'Seensa fi Unka Qophii Istaandardii',
    summary:
      'Kaayyoo kitaabaa, ogeeyyii xiyyeeffannoo, sadarkaawwan meetirikii (°C / USD $) fi ibsa unka qophii istaandardii qabxii 13.',
    blocks: [
      { text: 'Kaayyoo Kitaaba Kanaa' },
      {
        text: 'Qajeelfamni leenjii kun oomisha mana daabboo, paastirii (Pastry), daabboo fi piizaa (Pizza) keessatti beekumsa ogummaa fi dandeettii qabatamaa guddisa. Tiyoorii qophii nyaataa qophiilee istaandardii, tartiiba oomishaa, sadarkaa to’annoo qulqullinaa, maloota shallaggii baasii, nageenya nyaataa fi shaakala qabatamaa waliin walitti qindeessa.',
      },
      {
        items: [
          'Yeroo qophii fi bilcheessuu (Baking) mi’oonni nyaataa maaliif akka garaagarummaadhaan walitti makaman.',
          'Akkaataa mala oomishaa sirrii itti filatan.',
          'Akkaataa qulqullina oomishaa walfakkaataa fi amanamaa itti argamsiisan.',
          'Akkaataa hamma qophiilee fi oomisha argamu (Yields) itti shallagan.',
          'Akkaataa kutaa mana daabboo ykn paastirii ogummaa itti bulchan.',
          'Akkaataa baasii oomishaa fi gatii gurgurtaa itti to’atan.',
          'Akkaataa dogoggora oomishaa baramoo itti adda baasanii sirreessan.',
        ],
      },
      { text: 'Dubbistoota Xiyyeeffannoo' },
      {
        items: [
          'Barattoota ogummaa bilcheessa nyaataa (Culinary).',
          'Tolchitoota daabboo ogummaa fi ogeeyyii paastirii (Pastry Chefs).',
          'Leenjifamtoota mana daabboo fi kutaa mi’eessituu.',
          'Hoggantoota mana nyaataa fi hoteelaa.',
          'Abbootii qabeenyaa fi hojii uummatoota mana daabboo.',
          'Leenjistoota ogummaa nyaataa fi dhaabbilee leenjii.',
        ],
      },
      { text: 'Unka Qophii Istaandardii' },
      {
        table: {
          headers: ['Kutaa', 'Odeeffannoo Barbaachisu'],
          rows: [
            ['Maqaa Qophii', 'Maqaa istaandardii oomishichaa'],
            ['Ramaddii (Classification)', 'Keekii, daabboo, paastirii, mi’eessituu fi kkf'],
            ['Oomisha (Yield)', 'Baay’ina qoodaa ykn ulfaatina xumuraa'],
            ['Yeroo Qophii', 'Hojii qophii duraa hojjetamu'],
            ['Yeroo Oomishaa', 'Makuu, boqochiisuu, raacitessuu (Fermentation) fi bilcheessuu'],
            ['Mi’oota Nyaataa', 'Hamma meetirikii sirrii (g, ml)'],
            ['Meeshaalee', 'Meeshaalee fi maashinoota barbaachisan'],
            ['Mala Qophii', 'Tarkaanfiiwwan qophii lakkoofsaan tarreeffaman'],
            ['Ho’ina', 'Ho’ina foornoo digirii Seelshiyeesiidhaan (°C)'],
            ['Sadarkaa Qulqullinaa', 'Amala oomisha xumuraa eegamuu'],
            ['Sirreeffama Dogoggoraa', 'Rakkoolee baramoo fi furmaata isaanii'],
            ['Kuusaa (Storage)', 'Kuusaa fi qabinsa nageenya qabu'],
            ['Yaadannoo Ogeessaa', 'Gorsa oomishaa ogummaa'],
          ],
        },
      },
    ],
  },

  'part-1': {
    label: 'Boqonnaa 1',
    title: 'Seensa, Qindaa’ina Kushinaa fi Meeshaalee Bu’uuraa',
    summary:
      'Gosoota gurguddoo oomishaalee mana daabboo, yaa’insa hojii mana daabboo buufata 10, meeshaalee bu’uuraa fi daabboo saandwiichii adii kilaasiikii.',
    blocks: [
      { text: '1.1 Seensa' },
      {
        text: 'Oomishni mana daabboo fi mi’eessituu damee ogummaa nyaataa addaa kan daakuu, shukkaara, cooma, hanqaaquu, bu’aawwan aannanii,Wantoota olkaasan (Leavening Agents), raacitii (Yeast) fi mi’oota biroo fayyadamuun oomishaalee qopheessuu irratti xiyyeeffatudha. Beekumsa teeknikaa, safartuu sirrii, filannoo mi’ootaa sirrii, to’annoo ho’inaa, ogummaa makaa fi qabinsaa, bulchiinsa raacitessuu (Fermentation), teeknika bilcheessuu, dhiyeessii bareedaa akkasumas nageenya nyaataa fi qulqullina gaafata.',
      },
      { text: '1.2 Gosoota Gurguddoo Oomishaalee Mana Daabboo fi Mi’eessituu' },
      {
        table: {
          headers: ['Gosa', 'Oomishaalee'],
          rows: [
            ['Keekiiwwan', 'Keekii isponjii (Sponge), keekii dhadhaa, keekii chookoleetii, keekii muduraa'],
            ['Daabboo', 'Daabboo adii, daabboo magaala, qamadii guutuu, baageetii (Baguette), saawerdoo (Sourdough)'],
            ['Paastiriiwwan', 'Shoortikiraastii (Shortcrust), paaf paastirii (Puff), shuu paastirii (Choux), daanishii'],
            ['Viyeenwaazarii (Viennoiserie)', 'Kiroosaantii (Croissant), paan oo shookoolaa (Pain au Chocolat), paastirii daanishii'],
            ['Daabboo Saffisaa', 'Maafinii (Muffins), daabboo muuzii, daabboo soodaa'],
            ['Biskutii fi Kuukii', 'Shoortibireedii (Shortbread), biskutii dhadhaa, kuukii chookoleetii'],
            ['Piizaa (Pizza)', 'Naapoolitaanii, Niiw Yoorkii, piizaa paanii (Pan pizza) fi qola haphii'],
            ['Bilcheessa Soogiddaa', 'Paayii foonii, maramaa sooseejii, kiishii (Quiche) fi paastirii ayibii'],
            ['Mi’eessituuwwan', 'Chiiz keekii (Cheesecake), paanaa kootaa (Panna Cotta), taartii fi mi’eessituu saahinaa'],
          ],
        },
      },
      { text: '1.3 Qindaa’ina Mana Daabboo Ogummaa' },
      {
        items: [
          'Bakka Fudhannaa (Receiving) — Mi’oota nyaataa sakatta’uu, hamma mirkaneessuu, ho’ina safaruu fi kan ulaagaa hin guunne deebisuu.',
          'Kuusaa Goggogaa (Dry store) — Qulqulluu, goggogaa, qilleensa gaarii qabu, ilbiisota irraa eegame, mallattoo qabuu fi sirna FIFO tiin bulfamu.',
          'Kuusaa Qabbanaa’aa (0–5 °C) — Kiriimii, dhadhaa, aannan, hanqaaquu fi guutuuwwan qophaa’an.',
          'Bakka Madaallii (Scaling area) — Mi’oota nyaataa sirriitti madaaluu fi marsaa qopheessuu.',
          'Bakka Makaa (Mixing area) — Bukoo keekii, bukoo daabboo, paastiriiwwanii fi kiriimiiwwan.',
          'Bakka Boca Kennuu (Makeup area) — Qoqqooduu, maruu, diriirsuu, muruu fi boca kennuu.',
          'Bakka Kaasaa / Raacitessuu (Proofing area) — Oomishaalee raacitiin bokuuf raacitessuu to’atamaa (Proofing) kennuu.',
          'Bakka Bilcheessuu (Baking area) — Foornoowwan (Ovens) fi meeshaalee isaanii.',
          'Bakka Qabbaneessuu fi Xumuraa — Qabbaneessuu, guutuu, dibuu fi faayuu.',
          'Bakka Saamsuu fi Raabsuu — Saamsuu, mallattoo maxxansuu fi gurgurtaaf qopheessuu.',
        ],
      },
      {
        caption: 'Fakkii 1.1 — Yaa’insa Hojii Mana Daabboo Ogummaa',
        items: [
          'Fudhachuu',
          'Kuusuu',
          'Madaaluu',
          'Makuu',
          'Boca Kennuu',
          'Kaasuu (Proof)',
          'Bilcheessuu',
          'Qabbaneessuu',
          'Xumuruu',
          'Saamsuu fi Gurguruu',
        ],
      },
      { text: '1.4 Meeshaalee Bu’uuraa Mana Daabboo' },
      {
        table: {
          headers: ['Meeshaa', 'Fayyadama Ijoo'],
          rows: [
            ['Madaallii dijitaalaa', 'Safartuu sirrii g fi kg tiin'],
            ['Miksara pilaaneetarii (Planetary mixer)', 'Bukoo keekii, kiriimii, meeriingii (Meringue) fi bukoo daabboo xixiqqaa'],
            ['Miksara ispaayiraalii (Spiral mixer)', 'Marsaa bukoo daabboo fi piizaa giddugaleessaa fi guddaa'],
            ['Foornoo deekii (Deck oven)', 'Daabboo, piizaa fi oomishaalee qola shorokaa (Crusty) qaban'],
            ['Foornoo konveekshinii (Convection oven)', 'Keekii, paastirii, kuukii fi biskutii'],
            ['Piruufara (Proofer)', 'To’annoo ho’inaa fi jiidhinsaa bukoo raacitii'],
            ['Maashinii diriirsa bukoo (Dough sheeter)', 'Paaf paastirii, kiroosaantii fi daanishii furdina walqixaatiin diriirsuu'],
            ['Meedha qabbaneessaa shiboo', 'Naannoo oomishaalee bilchaatan ho’aatti qilleensa naannessuu'],
            ['Gabatee maarbilii (Marble slab)', 'Teempariingii chookoleetii fi diriirsa paastirii'],
            ['Korojoo fi afaan faayaa (Piping bags)', 'Kiriimii, aayisingii (Icing), shuu (Choux) fi faayuu'],
            ['Murtuu fi haqaa bukoo (Dough scraper)', 'Qoqqooduu, haquu fi minjaala qulqulleessuu'],
            ['Burushii paastirii', 'Dibata hanqaaquu (Egg wash), dibata calalaqaa (Glaze) fi dhadhaa dibuu'],
            ['Teermoomeetira', 'Ho’ina bukoo, foornoo, chookoleetii fi shukkaaraa sakatta’uu'],
            ['Saahinaa fi qabduu bilcheessaa', 'Paanii daabboo, qabduu keekii, geengoo taartii fi saahina qaawwa qabu'],
          ],
        },
      },
      {
        caption: 'Fakkii 1.2 — Meeshaalee Bilcheessaa Guutuu fi Fayyadama Isaanii (Qajeelfama Sadarkaa Sadarkaan)',
        alt: 'Qajeelfama guutuu meeshaalee bilcheessaa fi fayyadama isaanii: qophii fi safartuu, makuu, boca kennuu, bilcheessuu, qabbaneessuu fi faayuu, akkasumas meeshaalee dabalataa barbaachisan.',
      },
      {},
    ],
  },

  'part-2': {
    label: 'Boqonnaa 2',
    title: 'Mi’oota Nyaataa, Safartuuwwan fi Saayinsii Bilcheessuu',
    summary:
      'Hojiilee mi’oota nyaataa gurguddoo, sadarkaawwan safartuu meetirikii fi jijjiirraa, bu’uuraalee saayinsii bilcheessuu fi paastirii shoortikiraastii.',
    blocks: [
      { text: '2.1 Hojiilee Mi’oota Nyaataa Gurguddoo' },
      {
        table: {
          headers: ['Mi’a Nyaataa', 'Hojiilee'],
          rows: [
            ['Daakuu (Flour)', 'Caasaa kenna (guluutanii fi istaarchii), qabiyyee fi xuuxinsa bishaanii'],
            ['Bishaan / Dhangala’oo', 'Jiidhinsa kennuu, guluutanii uumuu, hurka uumuu fi ho’ina to’achuu'],
            ['Raacitii (Yeast)', 'Raacitessuu (Fermentation), gaazii uumuu fi dhandhama guddisuu'],
            ['Soogidda (Salt)', 'Guluutanii jabeessa, saffisa raacitessuu to’ata, dhandhama ifa godha'],
            ['Shukkaara (Sugar)', 'Mi’aawina, lallaafina, bifa magaala (Browning) fi jiidhinsa qabachuu'],
            ['Cooma (Dhadhaa, zayita, maargaariinii)', 'Lallaafina, dhandhama, baqqaana (Flakiness) fi yeroo turtii dheeressuu'],
            ['Hanqaaquu', 'Caasaa, badhaadhina, walitti makuu (Emulsification), olka’iinsaa fi halluu'],
            ['Aannan / Bu’aa Aannanii', 'Dhandhama, halluu, keessoo lallaafaa (Crumb) fi nyaata qulqulluu'],
            ['Beeking paawudarii / Soodaa', 'Yeroo makaa fi bilcheessuu olka’iinsa keemikaalaa kennuu'],
            ['Chookoleetii / Kookoowaa', 'Dhandhama, halluu, caasaa (jabaa kookoowaa) fi cooma'],
          ],
        },
      },
      { text: '2.2 Sadarkaawwan Safartuu fi Jijjiirraa' },
      {
        table: {
          headers: ['Safartuu Meetirikii', 'Walqixa', 'Yaadannoo Qabatamaa'],
          rows: [
            ['1 kiiloogiraama (kg)', '1,000 giraama (g)', 'Safartuu bu’uuraa wantoota goggogaaf'],
            ['1 liitira (L)', '1,000 miiliiliitira (ml)', 'Safartuu bu’uuraa dhangala’oodhaaf'],
            ['1 fal’aana shaayii (meetirikii)', '5 ml', 'Mi’eessituu dhangala’oo hamma xiqqoof'],
            ['1 fal’aana shoorbaa (meetirikii)', '15 ml', 'Fal’aana qophii nyaataa istaandardii'],
            ['1 hanqaaquu guddaa (qola malee)', '50–55 g', 'Marsaa gurguddaaf hanqaaquu madaali'],
          ],
        },
      },
      {
        text: 'Qophiileen ogummaa yeroo hunda mi’oota goggogaaf safartuu ulfaatinaatiin (g / kg) fayyadamu.',
      },
      { text: '2.3 Bu’uuraalee Saayinsii Bilcheessuu' },
      {
        items: [
          'Uumama guluutanii (Gluten development): Pirootinoonni guluuteniinii fi giliyaadiinii yeroo bishaaniin jiidhanii sukkuumaman cimdaa laastikii gaazii raacitii qabatu uumu.',
          'Jeelaatinaayizeeshinii istaarchii (Starch gelatinisation): Ho’ina 60 °C fi 80 °C gidduutti hammaammoonni istaarchii jiidhinsa xuuxanii dhiita’uun caasaa dhaabbataa keessoo (Crumb) jabessu.',
          'Qabbanaa’uu pirootinii (Protein coagulation): Pirootinoonni hanqaaquu fi daakuu ho’ina 65 °C olitti walitti qabamuun keekii, kaastardii fi paastirii jabessu.',
          'Walnyaatinsa Meeyilaardii (Maillard reaction): Ho’ina 140 °C olitti amiinoo asiidonni fi shukkaaronni walnyaachuun qola alaa magaala fi urgaa waadamaa uumu.',
          'Kaaraameelaayizeeshinii (Caramelisation): Ho’ina 160 °C olitti shukkaaronni qofaa baqanii gara magaalaatti jijjiiramuun halluu fi dhandhama gadi fagoo dabalu.',
        ],
      },
      {},
    ],
  },

  'part-3': {
    label: 'Boqonnaa 3',
    title: 'Teeknikoota Bu’uuraa Mana Daabboo fi Maloota Makaa',
    summary:
      'Maloota makaa bu’uuraa torba, to’annoo bilaayind beekingii (Blind baking) fi keekii isponjii Viktooriyaa kilaasiikii.',
    blocks: [
      { text: '3.1 Maloota Makaa' },
      {
        table: {
          headers: ['Mala', 'Adeemsa Ijoo', 'Oomishaalee'],
          rows: [
            [
              'Kiriimingii (Creaming)',
              'Dhadhaa laafaa fi shukkaara hanga salphatutti rukutuu, hanqaaquu suutaan dabaluu, sana booda daakuu dachaa makuu (Fold)',
              'Paawund keekii, Viktooriyaa isponjii, kuukii',
            ],
            [
              'Foomingii (Foaming)',
              'Hanqaaquu fi shukkaara hanga sadarkaa riibaanii rukutuu, sana booda daakuu gingilfame suutaan dachaasuu',
              'Jeenwaazii (Génoise), siwiis roolii, isponjii fiingarsi',
            ],
            [
              'Hunda-tokkotti (All-in-one)',
              'Mi’oota nyaataa hunda yeroo tokkotti walitti makii hanga lallaafatutti rukutuu',
              'Kaapkeekii, tireeyibeekii (Traybakes)',
            ],
            [
              'Sukkuumuu (Rubbing-in)',
              'Cooma qabbanaa’aa daakuu wajjin sukkuumanii dhangala’oo xiqqaa dabaluu',
              'Shoortikiraastii paastirii, iskoonii',
            ],
            [
              'Baqsuu (Melting)',
              'Cooma, shukkaara fi shirooppii suutaan baqsanii mi’oota goggogaa wajjin makuu',
              'Keekii jinjibila, biraawunisii, filaapjaaksi',
            ],
            [
              'Bukoo kallattii (Straight dough)',
              'Mi’oota daabboo walitti makuu, sukkuumuu, raacitii jalqabaa, boca kennuu, kaasuu',
              'Daabboo adii, baageetii, bukoo piizaa',
            ],
            [
              'Isponjii fi bukoo (Sponge & dough)',
              'Makaa xumuraa dura kutaa daakuu, bishaanii fi raacitii dursanii raacitessuu',
              'Daabboo ogummaa, biiriyooshii, paanetoonii',
            ],
          ],
        },
      },
      { text: '3.2 To’annoo Bilaayind Beekingii (Blind Baking)' },
      {
        items: [
          'Bukoo osoo hin harkisin qabduu taartii keessa hafii sirriitti qabbaneessi (daqiiqaa 15–30).',
          'Waraqaa bilcheessaa irra kaa’iitii baaqelaa seraamikii ykn ulfaatina sibiilaa guuti.',
          'Hanga qarqarrichi jabaatutti 190 °C irratti bilcheessi, sana booda ulfaatinicha kaasiitii bu’urri isaa hanga bifa warqee walqixaa argatutti gogsi.',
        ],
      },
      {},
    ],
  },

  'part-6': {
    label: 'Boqonnaa 4',
    title: 'Keekiiwwan: Isponjii, Dhadhaa, Chookoleetii, Muduraa fi Keekii Addaa',
    summary:
      'Sakatta’iinsa bilchaachuu keekii, gabatee sirreeffama dogoggoraa fi keekii faajii chookoleetii badhaadhaa.',
    blocks: [
      { text: '4.1 Sakatta’iinsa Bilchaachuu Keekii' },
      {
        table: {
          headers: ['Sakatta’iinsa', 'Mala', 'Agarsiistuu'],
          rows: [
            ['Iskiiwara (Skewer)', 'Qorii mukaa gidduutti galchuu', 'Bukoo jiidhaa malee qulqulluu ta’ee baha'],
            ['Deebi’uu (Spring back)', 'Gidduu isaa suutaan tuquu', 'Keekichi yeroodhuma sana ol deebi’a'],
            ['Walitti qabamuu (Shrinkage)', 'Qarqara ilaaluu', 'Cinaacha qabduu irraa xiqqoo gargar baha'],
            ['Sagalee (Sound)', 'Dhiyeenyaan dhaggeeffachuu', 'Sagaleen bullaa’uu keessaa hin dhaga’amu'],
          ],
        },
      },
      { text: '4.2 Dogoggoroota Keekii Baramoo' },
      {
        table: {
          headers: ['Dogoggora', 'Sababoota Ta’uu Danda’an', 'Tarkaanfii Sirreeffamaa'],
          rows: [
            [
              'Keekii lixee/dho’e',
              'Sirriitti bilchaachuu dhabuu, beeking paawudarii baay’achuu, foornoo dursanii banuu',
              'Ho’inaa fi yeroo mirkaneessi, wanta olkaasu sirriitti madaali',
            ],
            [
              'Qabiyyee jabaa / caccabaa',
              'Qilleensi gahaa seenuu dhabuu, daakuu booda garmalee makuu, mi’oota qabbanaa’aa',
              'Kiriimingii sirreessi, daakuu suutaan dachaasi (Fold)',
            ],
            [
              'Keessoo goggogaa',
              'Garmalee bilcheessuu, daakuu baay’achuu, dhangala’oo ykn cooma hanqachuu',
              'Madaallii fi hamma qophii mirkaneessi',
            ],
            [
              'Qaawwa gurguddaa (Tunnelling)',
              'Garmalee makuu ykn wanta olkaasu baay’achuu',
              'Hanga walitti makamutti qofa maki',
            ],
            [
              'Gubbaa baqaqe',
              'Foornoo garmalee ho’aa, bukoo baay’ee furdaa',
              'Ho’ina hir’isi, dhangala’oo sirreessi',
            ],
          ],
        },
      },
      {},
    ],
  },

  'ch-5': {
    label: 'Boqonnaa 5',
    title: 'Guutuuwwan Keekii, Kiriimiiwwan, Dibata Calalaqaa fi Faayuu',
    summary:
      'Gosoota guutuuwwanii fi aayisingii (Icing), istaandardii paayipingii (Piping), kiriimii dhadhaa vaanilaa kilaasiikii fi gaanaashii chookoleetii gurraachaa.',
    blocks: [
      { text: '5.1 Gosoota Guutuuwwanii fi Aayisingii' },
      {
        table: {
          headers: ['Gosa', 'Ibsa', 'Fayyadama Baramaa'],
          rows: [
            ['Kiriimii dhadhaa (Buttercream)', 'Dhadhaa, aayising shukkaara gingilfame, mi’eessituu', 'Guutuu, uwwisa jalqabaa (Crumb coat), paayipingii'],
            ['Kiriimii rukutame (Whipped cream)', 'Kiriimii hanga fiixee jabaa qabatutti rukutame', 'Guutuu, uwwisuu, mi’eessituu qabbanaa’aa'],
            ['Gaanaashii (Ganache)', 'Chookoleetii fi kiriimii ho’aa', 'Dibata calalaqaa (Glaze), guutuu, uwwisuu'],
            ['Kaardii muduraa (Fruit curd)', 'Cuunfaa muduraa, qola muduraa, hanqaaquu, shukkaara, dhadhaa', 'Guutuu, uwwisa taartii'],
            ['Rooyaal aayisingii (Royal icing)', 'Aayising shukkaara fi adii hanqaaquu', 'Hojii faayuu paayipingii qulqulluu'],
            ['Dibata calalaqaa (Glazes)', 'Jaamii, shirooppii, chookoleetii, foondaantii', 'Xumura, calalaqaa fi dhandhama'],
          ],
        },
      },
      {},
      {},
    ],
  },

  'ch-6': {
    label: 'Boqonnaa 6',
    title: 'Paastiriiwwan: Shoortikiraastii, Paaf, Shuu, Fiiloo fi Daanishii',
    summary:
      'Gosoota paastirii fi qajeeltoowwan isaanii, to’annoo baqqaanaa (Lamination), shuu paastirii fi paaf paastirii ariifataa.',
    blocks: [
      { text: '6.1 Gosoota Paastirii fi Qajeeltoowwan Isaanii' },
      {
        table: {
          headers: ['Paastirii', 'Mala', 'Amaloota'],
          rows: [
            ['Shoortikiraastii (Shortcrust)', 'Cooma qabbanaa’aa daakuu wajjin sukkuumuun bishaan xiqqoo dabaluu', 'Shorokaa, lallaafaa fi caccabaa'],
            ['Paaf paastirii (Puff pastry)', 'Dacha’aa irra deddeebiin (Folds) bukoo baqqaana dhadhaa wajjin uumuu', 'Baqqaana haphii hedduu, olka’iinsa guddaa'],
            ['Shuu paastirii (Choux pastry)', 'Daakuu bishaanii fi dhadhaa keessatti bilcheessuu, sana booda hanqaaquu rukutuu', 'Qola keessoo duwwaa fi shorokaa'],
            ['Fiiloo paastirii (Filo pastry)', 'Baala baay’ee haphii diriirfame baqqaanaan dhadhaan dibaa kaa’uu', 'Shorokaa fi baay’ee haphii'],
            ['Daanish paastirii (Danish pastry)', 'Bukoo raacitii badhaadhaa dhadhaan baqqaanfame', 'Lallaafaa, baqqaana qabuu fi badhaadhaa'],
          ],
        },
      },
      {},
      {},
    ],
  },

  'part-7': {
    label: 'Boqonnaa 7',
    title: 'Kiroosaantii, Doonaatii, Maafinii, Kuukii fi Biskutii',
    summary:
      'Viyeenwaazarii (Viennoiserie), daabboo saffisaa, to’annoo babal’ina kuukii, kuukii chookoleetii Ameerikaa fi maafinii biluubeerii kilaasiikii.',
    blocks: [
      { text: '7.1 Viyeenwaazarii, Daabboo Saffisaa fi Babal’ina Kuukii' },
      {
        text: 'Oomishaaleen viyeenwaazarii (Viennoiserie) kanneen akka kiroosaantii (Croissants), paan oo shookoolaa (Pain au Chocolat) fi paastirii daanishii bukoo raacitii dhadhaan baqqaanfame fayyadamu. Daabboon saffisaa (Maafinii, daabboo muuzii, daabboo soodaa) wantoota olkaasan keemikaalaa fayyadama; akka hin jabaanneefis hamma xiqqaadhaan qofa makamuu qaba.',
      },
      {},
      {},
    ],
  },

  'part-4': {
    label: 'Boqonnaa 8',
    title: 'Daabboo: Adii, Magaala, Qamadii Guutuu, Saawerdoo fi Daabboo Addaa',
    summary:
      'Sadarkaawwan tolcha daabboo, to’annoo raacitessuu (Fermentation), daabboo saawerdoo ogummaa fi daabboo saandwiichii qamadii guutuu.',
    blocks: [
      { text: '8.1 Sadarkaawwan Tolcha Daabboo' },
      {
        items: [
          'Makuu / Sukkuumuu (Mixing / Kneading): Mi’oota nyaataa walitti makuu fi caasaa guluutanii (Gluten) guddisuu.',
          'Raacitii jalqabaa (Bulk fermentation): Bukoon akka dhiita’uu fi dhandhama akka horatu taasisuu.',
          'Qoqqooduu fi boca kennuu (Dividing & Shaping): Kutaalee madaaluu fi daabboo qopheessuu.',
          'Kaasaa xumuraa (Final proofing): Bilcheessuu dura olka’iinsa dhumaa kennuu.',
          'Bilcheessuu (Baking): Olka’iinsa foornoo (Oven spring), uumama qolaa fi bilchaachuu keessoo (ho’ina keessaa 95–98 °C).',
          'Qabbaneessuu (Cooling): Osoo hin murin dura daabboon guutummaatti akka qabbanaa’u tursiisuu.',
        ],
      },
      {},
      {},
    ],
  },

  'part-5': {
    label: 'Boqonnaa 9',
    title: 'Piizaa (Pizza): Bukoo, Soosiiwwan, Dabala Gubbaa fi Oomisha Daldalaa',
    summary:
      'Gosoota piizaa fi qajeeltoowwan hamma bishaanii (Hydration), bukoo piizaa Naapoolitaanii fi soosii piizaa kilaasiikii.',
    blocks: [
      { text: '9.1 Gosoota Piizaa fi Qajeeltoowwan Bukoo' },
      {
        table: {
          headers: ['Gosa', 'Amaloota', 'Hamma Bishaanii (Hydration)'],
          rows: [
            ['Naapoolitaanii (Neapolitan)', 'Gidduu haphii, qarqara bokoka, tuqaa gubataa, lallaafaa', '60–65%'],
            ['Niiw Yoorkii (New York)', 'Haphii, dacha’uu danda’u, bu’uura shorokaa', '58–62%'],
            ['Piizaa paanii (Pan pizza)', 'Furdaa, qilleensa qabu, bu’uura zayitiin waadame', '70–75%'],
            ['Qola haphii (Thin crust)', 'Akka kiraakarii (Cracker) baay’ee shorokaa', '55–58%'],
          ],
        },
      },
      {},
      {},
    ],
  },

  'ch-10': {
    label: 'Boqonnaa 10',
    title: 'Paayii, Taartii, Kiishii fi Bilcheessa Soogiddaa',
    summary:
      'To’annoo qola paastirii soogiddaa, kiishii Looreen kilaasiikii (Classic Quiche Lorraine) fi paayii poomii kilaasiikii (Classic Apple Pie).',
    blocks: [{}, {}],
  },

  'part-8': {
    label: 'Boqonnaa 11',
    title: 'Mi’eessituuwwan, Puudiingii fi Paatisarii Saahinaan Dhiyaatu',
    summary:
      'Kiriimiiwwan jabaatan (Set creams) fi kaastardii bilchaataa, paanaa kootaa vaanilaa fi kiriim birulee kilaasiikii.',
    blocks: [{}, {}],
  },

  'part-12': {
    label: 'Boqonnaa 12',
    title: 'Karoora Oomishaa, Shallaggii Baasii fi Murteessuu Gatii',
    summary:
      'Karoora oomishaa, mala murteessuu gatii USD ($), fakkeenya shallaggii baasii keekii faajii chookoleetii, to’annoo oomishtummaa fi ijaarsa meenuu.',
    blocks: [
      { text: '12.1 Karoora Oomishaa' },
      {
        items: [
          'Seenaa gurgurtaa, waqtii fi taateewwan irratti hundaa’uun fedhii tilmaamuu.',
          'Sagantaa oomishaa guyyaa guyyaa fi torbanii qopheessuu.',
          'Oomisha bu’uuraa qophii istaandardii fayyadamuun fedhii mi’oota nyaataa shallaguu.',
          'Ramaddii hojjettootaa fi fayyadama meeshaalee bulchuu.',
          'Qisaasama hir’isuuf oomisha marsaa (Batch production) hojiirra oolchuu.',
        ],
      },
      { text: '12.2 Mala Shallaggii Baasii' },
      {
        text: 'Gatii Gurgurtaa = (Baasii Mi’ootaa + Baasii Hojjetaa + Baasii Waliigalaa + Saamsaa) × (1 + Bu’aa)',
      },
      {
        text: 'Gabatee Fakkeenya Shallaggii Baasii — Keekii Faajii Chookoleetii (Boqonnaa 4) USD ($) dhaan',
      },
      {
        table: {
          headers: ['Mi’a', 'Hamma', 'Baasii Tokkoo ($)', 'Waliigala ($)'],
          rows: [
            ['Chookoleetii gurraacha', '200 g', '$0.010/g', '$2.00'],
            ['Dhadhaa', '200 g', '$0.008/g', '$1.60'],
            ['Shukkaara', '200 g', '$0.001/g', '$0.20'],
            ['Hanqaaquu', '4', '$0.25 tokkoof', '$1.00'],
            ['Daakuu', '200 g', '$0.001/g', '$0.20'],
            ['Kookoowaa', '30 g', '$0.010/g', '$0.30'],
            ['Saawar kiriimii (Sour cream)', '100 g', '$0.005/g', '$0.50'],
            ['Waliigala baasii mi’ootaa', '—', '—', '$5.80'],
            ['Hojjetaa (sa’aatii 0.5 × $12.00/sa’aatii)', '—', '—', '$6.00'],
            ['Baasii hojii (gaazii, elektirikii)', '—', '—', '$2.50'],
            ['Saamsaa (Packaging)', '—', '—', '$1.50'],
            ['Waliigala baasii', '—', '—', '$15.80'],
            ['Dabala bu’aa (Markup 40%)', '—', '—', '$6.32'],
            ['Gatii gurgurtaa gorfamu', '—', '—', '$22.12'],
          ],
        },
      },
      { text: 'Baasii tokkoo akka gatii gabaa naannoo amma jiruutti sirreessi.' },
      { text: '12.3 Bulchiinsa Oomishtummaa fi To’annoo Qisaasamaa' },
      {
        items: [
          'Oomisha marsaa qabatamaa fi oomisha karoorfame wal bira qabii hordofi.',
          'Qisaasama galmeessii sababoota isaa xiinxali.',
          'Haftee oomishaa mala kalaqaatiin itti fayyadami (fkn. daabboo bule caccabaa daabbootti ykn kiruutoonii gochuu).',
          'Naannoo kuusaa keessatti sirna FIFO (kan dura gale dura baha) hojiirra oolchi.',
          'Hir’ina ulfaatinaa yeroo bilcheessuu fi qabbaneessuu uumamu hordofi.',
        ],
      },
      { text: '12.4 Ijaarsa Meenuu (Menu Engineering)' },
      {
        table: {
          headers: ['Gosa', 'Jaalatamummaa', 'Bu’aa Qabeessummaa', 'Tarkaanfii'],
          rows: [
            ['Urjiilee (Stars)', 'Ol’aanaa', 'Ol’aanaa', 'Beeksisuu fi qulqullina eeguu'],
            ['Hojjettoota Jabaa (Plowhorses)', 'Ol’aanaa', 'Gad’aanaa', 'Baasii hir’isuu ykn gatii xiqqoo dabaluu'],
            ['Icchitiiwwan (Puzzles)', 'Gad’aanaa', 'Ol’aanaa', 'Gurgurtaa dabaluuf beeksisuu'],
            ['Dadhaboo (Dogs)', 'Gad’aanaa', 'Gad’aanaa', 'Meenuu keessaa haquu'],
          ],
        },
      },
    ],
  },

  'part-13': {
    label: 'Boqonnaa 13',
    title: 'Nageenya Nyaataa, Qulqullina, Kuusaa fi Yeroo Turtii',
    summary:
      'Qulqullina dhuunfaa, ho’ina kuusaa murteessaa, ittisa faalamaa, gabatee yeroo turtii, qajeeltoowwan HACCP fi qulqulleessuu.',
    blocks: [
      { text: '13.1 Qulqullina Dhuunfaa' },
      {
        items: [
          'Nyaata tuquun dura harka sirriitti dhiqachuu.',
          'Uffata hojii qulqulluu, shurrubbii (Apron) fi haguuggii rifeensaa uffachuu.',
          'Yeroo dhukkubsatan, keessumaa dhukkuba garaa yoo qabaatan, nyaata tuquu dhiisuu.',
          'Qeensa gabaabaa fi qulqulluu godhachuu; faaya harkaa uffachuu dhiisuu.',
          'Madaa pilaastara bishaan hin dabarsineen haguuguu.',
        ],
      },
      { text: '13.2 To’annoo Ho’inaa' },
      {
        table: {
          headers: ['Gosa Oomishaa', 'Ho’ina Kuusaa Nageenya Qabu', 'Iddoo Balaa (Danger Zone)'],
          rows: [
            ['Oomishaalee qabbanaa’aa', '0–5 °C', '5–63 °C'],
            ['Oomishaalee cabbii', '−18 °C ykn isaa gadi', '—'],
            ['Ho’inaan tursiisuu (Hot holding)', '63 °C ol', '5–63 °C'],
          ],
        },
      },
      { text: '13.3 Ittisa Faalama Wal-ce’umsaa (Cross-contamination)' },
      {
        items: [
          'Foon dheedhii fi nyaata nyaachuuf qophaa’eef gabatee murtuu adda addaa fayyadamuu.',
          'Hojiiwwan gidduutti iddoo hojii qulqulleessuu fi farra-baakteeriyaatiin qulqulleessuu (Sanitise).',
          'Firiijii keessatti nyaata dheedhii nyaata bilchaataa jala kaa’uu.',
          'Meeshaalee halluudhaan adda baafaman (Colour-coded) fayyadamuu.',
          'Keemikaalota qulqullinaa wantoota nyaataa irraa fageessanii kuusuu.',
        ],
      },
      { text: '13.4 Yeroo Turtii Oomishaalee Mana Daabboo' },
      {
        table: {
          headers: ['Oomisha', 'Ho’ina Kutaa', 'Qabbanaa’aa (0–5 °C)', 'Cabbii (≤ −18 °C)'],
          rows: [
            ['Daabboo (raacitiin)', 'Guyyaa 2–3', 'Hin gorfamu', 'Ji’a 3'],
            ['Keekii (dhadhaa / isponjii)', 'Guyyaa 3–4', 'Guyyaa 7 (kiriimiin guutame)', 'Ji’a 3'],
            ['Paastirii (hin bilchaanne)', '—', 'Guyyaa 3', 'Ji’a 1'],
            ['Kuukii / Biskutii', 'Torban 1–2', '—', 'Ji’a 6'],
            ['Kaastardii fi guutuu kiriimii haaraa', '—', 'Guyyaa 2–3', 'Hin gorfamu'],
          ],
        },
      },
      {
        text: 'Yeroo hunda seera nageenya nyaataa naannoo mirkaneessi; kun qajeelfama ogummaa malee seera mootummaa bakka hin bu’u.',
      },
      { text: '13.5 Qajeeltoowwan HACCP (Ilaalcha Waliigalaa)' },
      {
        items: [
          'Xiinxala balaa (Hazard analysis) gaggeessuu.',
          'Tuqaalee To’annoo Murteessoo (CCPs) adda baasuu.',
          'Daangaawwan murteessoo (Critical limits) kaa’uu.',
          'Tuqaalee to’annoo murteessoo hordofuu.',
          'Tarkaanfiiwwan sirreeffamaa hundeessuu.',
          'Hojimaata mirkaneessuu (Verification).',
          'Galmeewwan ragaalee eeguu.',
        ],
      },
      { text: '13.6 Qulqulleessuu fi Qulqullummaa (Sanitation)' },
      {
        items: [
          'Meeshaalee fi iddoowwan hundaaf sagantaa qulqullinaa hordofuu.',
          'Qulqulleessitoota nyaataaf nageenya qaban makaa sirriitiin fayyadamuu.',
          'Itti fayyadamuun dura iddoon hojii qilleensaan akka goggogu eeguu.',
          'Yeroo hojjetan qulqulleessaa deemuu (Clean as you go).',
          'Dhuma guyyaa oomishaa hundatti qulqullina gadi fagoo gaggeessuu.',
        ],
      },
    ],
  },

  'ch-14': {
    label: 'Boqonnaa 14',
    title: 'Furmaata Dogoggoraa fi Gabateewwan Wabii Ogummaa',
    summary:
      'Gabateewwan qorannoo dogoggora daabboo, keekii fi paastirii, jijjiirraa foornoo, dhibbeentaa tolchaa daabboo (%), jijjiirraa impeeriyaal-meetirikii, hamma bishaanii fi baay’isuu qophii.',
    blocks: [
      { text: '14.1 Dogoggoroota Daabboo Baramoo' },
      {
        table: {
          headers: ['Dogoggora', 'Sababa', 'Sirreeffama'],
          rows: [
            ['Daabboo jabaa fi ulfaataa', 'Gahaa olka’uu dhabuu (Under-proofing); daakuu dadhabaa; sukkuumuu hanqachuu', 'Yeroo kaasaa dabaluu; daakuu jabaa fayyadamuu; yeroo dheeraaf sukkuumuu'],
            ['Qaawwa gurguddaa (Tunnelling)', 'Garmalee kaasuu (Over-proofing); boca walqixa dhabuu', 'Yeroo kaasaa hir’isuu; walqixa boca kennuu'],
            ['Qola daalachaa (Pale crust)', 'Foornoon baay’ee qabbanaa’aa; hurki hin jiru', 'Ho’ina dabaluu; hurka (Steam) dabaluu'],
            ['Jala jiidhaa', 'Sirriitti bilchaachuu dhabuu; bishaan baay’achuu', 'Yeroo dheeraaf bilcheessuu; hamma bishaanii hir’isuu'],
            ['Qola baqaqe', 'Muruun gubbaa hanqachuu (Scoring); olka’iinsi foornoo garmalee jabaa ta’uu', 'Gadi fageessanii muruu (Score); kaasaa sirreessuu'],
          ],
        },
      },
      { text: '14.2 Dogoggoroota Keekii Baramoo' },
      {
        table: {
          headers: ['Dogoggora', 'Sababa', 'Sirreeffama'],
          rows: [
            ['Gubbaa baqaqe', 'Foornoon baay’ee ho’aa; garmalee makuu', 'Ho’ina hir’isuu; suutaan dachaasuu (Fold)'],
            ['Gidduu lixe', 'Sirriitti bilchaachuu dhabuu; garmalee kaasuu; wanta olkaasu baay’achuu', 'Yeroo dheeraaf bilcheessuu; wanta olkaasu hir’isuu'],
            ['Keessoo goggogaa', 'Garmalee bilcheessuu; cooma baay’ee xiqqaa', 'Yeroo bilcheessuu hir’isuu; cooma dabaluu'],
            ['Olka’iinsa wal hin qixxaanne', 'Foornoo keessa iddoo ho’aa addaa; bukoon walqixa hafamuu dhabuu', 'Qabduu naannessuu; bukoo walqixxeessuu'],
            ['Gubbaa maxxanaa', 'Shukkaara baay’achuu; sirriitti bilchaachuu dhabuu', 'Shukkaara hir’isuu; hanga qoriin qulqulluu ta’utti bilcheessuu'],
          ],
        },
      },
      { text: '14.3 Dogoggoroota Paastirii' },
      {
        table: {
          headers: ['Dogoggora', 'Sababa', 'Sirreeffama'],
          rows: [
            ['Paastirii jabaa', 'Garmalee hojjechuu; bishaan baay’achuu', 'Suutaan qabuu; bishaan hir’isuu'],
            ['Walitti qabamuu paastirii (Shrinkage)', 'Bukoo harkisuu; gahaa boqochiisuu dhabuu', 'Bilcheessuu dura daqiiqaa 30f qabbaneessuu'],
            ['Bu’uura jiidhaa (Soggy base)', 'Sirriitti bilchaachuu dhabuu; guutuu jiidhaa', 'Bilaayind beekingii dheeressuu; dibata hanqaaquutiin cufuu (Seal)'],
            ['Dhadhaan paaf paastirii keessaa yaa’uu', 'Dhadhaan baay’ee ho’aa; bukoon baay’ee ho’aa', 'Dachaa gidduutti sirriitti qabbaneessuu'],
          ],
        },
      },
      { text: '14.4 Gabatee Jijjiirraa Ho’ina Foornoo' },
      {
        table: {
          headers: ['Seelshiyeesii (°C)', 'Faaranhaayitii (°F)', 'Gaas Maarkii (Gas)', 'Ibsa'],
          rows: [
            ['110', '225', '¼', 'Baay’ee qabbanaa’aa'],
            ['140', '275', '1', 'Qabbanaa’aa / Laafaa'],
            ['160', '325', '3', 'Giddugaleessa'],
            ['180', '350', '4', 'Giddugaleessa'],
            ['200', '400', '6', 'Ho’aa'],
            ['220', '425', '7', 'Baay’ee ho’aa'],
            ['240', '475', '9', 'Garmalee ho’aa'],
          ],
        },
      },
      { text: "14.5 Wabii Dhibbeentaa Tolchaa Daabboo (Baker's Percentage)" },
      { text: "Dhibbeentaa Tolchaa (Baker's %) = (Ulfaatina Mi’a Nyaataa ÷ Ulfaatina Daakuu) × 100" },
      {
        text: 'Fakkeenya: Daakuu 1,000 g, bishaan 650 g, soogidda 18 g, raacitii 10 g → 65% bishaan (Hydration), 1.8% soogidda, 1% raacitii',
      },
      { text: '14.6 Wabii Saffisaa Jijjiirraa Meetirikii' },
      {
        table: {
          headers: ['Impeeriyaalii', 'Meetirikii'],
          rows: [
            ['1 aawunsii (oz)', '28 g'],
            ['1 paawundii (lb)', '454 g'],
            ['1 aawunsii dhangala’oo (fl oz)', '30 ml'],
            ['1 paayintii (pint)', '568 ml'],
            ['1 kuwaartii (quart)', '946 ml'],
          ],
        },
      },
      { text: '14.7 Qajeelfama Hamma Bishaanii (Hydration)' },
      {
        table: {
          headers: ['Hamma Bishaanii (%)', 'Gosa Bukoo', 'Amala'],
          rows: [
            ['55–58%', 'Beegilsii (Bagels), piizaa qola haphii (Thin-crust Pizza)', 'Jabaa, walqabataa'],
            ['60–65%', 'Daabboo saandwiichii (Sandwich Bread), piizaa Naapoolitaanii (Neapolitan Pizza)', 'Istaandardii, boca kennuuf salphaa'],
            ['68–75%', 'Chiyaabaataa (Ciabatta), fookaachaa (Focaccia), saawerdoo (Sourdough)', 'Keessoo qaawwa banaa qabu, laastikii'],
            ['75–85%', 'Daabboo ogummaa bishaan hedduu qabu', 'Baay’ee banaa, muuxannoo gaafata'],
          ],
        },
      },
      { text: '14.8 Hamma Qophii Baay’isuu fi Hir’isuu (Scaling)' },
      { text: 'Faaktara Jijjiirraa (Conversion Factor) = Oomisha Barbaadamu ÷ Oomisha Jalqabaa' },
      {
        items: [
          '3× ol baay’isuun yeroo makaa, kaasaa fi bilcheessuu sirreessuu barbaachisuu danda’a.',
          'Wantoonni olkaasan, soogiddii fi mi’eessituun of eeggannoodhaan sirreeffamuu qabu.',
          'Hammi qabduu/saahinaa fi dandeettiin foornoo tilmaama keessa galuu qabu.',
        ],
      },
    ],
  },

  'ch-15': {
    label: 'Boqonnaa 15',
    title: 'Kiriimiiwwanii fi Qophiilee Kiriimii Irratti Hundaa’an',
    summary:
      'Maatiiwwan kiriimii rukutamee fi kaastardii, seerota ho’inaa/qulqullinaa/jeelaatiinii, gabatee yeroo turtii kiriimii 15 fi qophiilee kiriimii istaandardii 15 hunda.',
    blocks: [
      { text: '15.1 Seensa' },
      {
        text: 'Kiriimiiwwan ogummaa paatisarii keessatti qaamolee bu’uuraa yoo ta’an akka guutuu, uwwisa, soosii, bu’uura mi’eessituu fi faayutti tajaajilu. Kiriimiiwwan maatii gurguddoo lamatti qoodamu: kiriimiiwwan qilleensaan guutaman/rukutaman (Aerated/Whipped) fi kiriimiiwwan bilchaatoo kaastardii irratti hundaa’an.',
      },
      { text: '15.2 Seerota Ogummaa Kiriimiiwwanii' },
      {
        items: [
          'To’annoo ho’inaa: Kaastardiin nageenyaaf hanga 82–84 °C bilchaachuu ykn danfuu qaba, sana booda saffisaan qabbanaa’ee 0–5 °C tti kuufamuu qaba.',
          'Qulqullina: Kiriimiiwwan nyaata balaa ol’aanaa (High-risk) qabaniidha. Aannan paascharaayizii ta’e fayyadami, meeshaalee qulqulleessi, ho’ina 5 °C olitti sa’aatii 2 ol hin dhiisin.',
          'Jeelaatiinii (Gelatine): Baala jeelaatiinii sadarkaa warqee (~2 g baala tokkoof) fayyadami. Bishaan qabbanaa’aa keessatti cuuphii cimiitii dhangala’oo ho’aa 60–70 °C keessatti baqsi (hin danfisin).',
          'Rukutuu (Whipping): Kiriimiin saahina qabbanaa’aa keessatti ho’ina 4–8 °C irratti gaariitti rukutama.',
          'Mi’eessituu: Cuunfaa loomiifaa fi mi’eessituu urgaa cimaa qaban dhuma irratti dabali.',
          'Kuusaa: Saahina dhiphoo hin taane keessatti qabbaneessi, gubbaa isaa kallattiin pilaastikii nyaataatiin (Cling film) haguugiitii yeroodhuma sana firiijii galchi.',
        ],
      },
      { text: '15.3 Gabatee Wabii Kiriimiiwwanii' },
      {
        table: {
          headers: ['Kiriimii', 'Bu’uura', 'Fayyadama Baramaa', 'Yeroo Turtii (0–5 °C)'],
          rows: [
            ['Kiriim Shaantiilii (Crème Chantilly)', 'Kiriimii rukutame', 'Faayuu, guutuu, mi’eessituu', 'Sa’aatii 4–6'],
            ['Kiriim Angileez (Crème Anglaise)', 'Kaastardii keelloo hanqaaquu', 'Soosii, bu’uura mi’eessituu', 'Guyyaa 2'],
            ['Kiriim Paatisiyeeer (Crème Pâtissière)', 'Kaastardii + istaarchii', 'Guutuu, bu’uura taartii', 'Guyyaa 2'],
            ['Kiriim Leezheer (Crème Légère)', 'Kiriimii paastirii + kiriimii rukutame', 'Guutuu salphaa', 'Guyyaa 1'],
            ['Kiriim Diploomaat (Crème Diplomate)', 'Kiriimii paastirii + kiriimii rukutame + jeelaatiinii', 'Keekii baqqaana hedduu, intireemeetii', 'Guyyaa 2'],
            ['Kiriim Muusiliinii (Crème Mousseline)', 'Kiriimii paastirii + dhadhaa', 'Guutuu, maakaaroonii', 'Guyyaa 3'],
            ['Kiriim Shibuust (Crème Chiboust)', 'Kiriimii paastirii + meeriingii Xaaliyaanii', 'Seent-Onooree (Saint-Honoré)', 'Guyyaa 1'],
            ['Kiriim Bavaarwaaz (Crème Bavaroise)', 'Kiriim angileez + kiriimii rukutame + jeelaatiinii', 'Mi’eessituu bocaa', 'Guyyaa 2'],
            ['Kiriim Daamaand (Crème d’Amande)', 'Dhadhaa, shukkaara, almandii, hanqaaquu', 'Bu’uura taartii, guutuu kiroosaantii', 'Guyyaa 3'],
            ['Firaanjipaanii (Frangipane)', 'Kiriimii almandii + kiriimii paastirii', 'Gaaleet dee ruwaa, guutuu taartii', 'Guyyaa 2'],
            ['Gaanaash Moontee (Ganache Montée)', 'Gaanaashii + kiriimii rukutame', 'Uwwisa, guutuu', 'Guyyaa 3'],
            ['Kiriim Naameelaakaa (Crème Namelaka)', 'Chookoleetii + aannan + kiriimii + guluukoosii + jeelaatiinii', 'Intireemeetii, guutuu taartii', 'Guyyaa 2'],
            ['Kiriim Kireemyuu (Crème Crémeux)', 'Kaastardii + chookoleetii + jeelaatiinii', 'Guutuu taartii, intireemeetii', 'Guyyaa 2'],
            ['Kiriim Fireeshii (Crème Fraîche)', 'Kiriimii raacitessame (Cultured)', 'Nyaata soogiddaa fi mi’aawaa', 'Torban 2'],
            ['Kiriimii Maaskaarpoonee (Mascarpone Cream)', 'Maaskaarpoonee + kiriimii rukutame', 'Tiraamisuu, guutuu', 'Guyyaa 2'],
          ],
        },
      },
      { text: '15.4 Yaadannoo Nageenyaa' },
      {
        items: [
          'Kiriimiiwwan hanqaaquu, aannan ykn jeelaatiinii qaban hundi nyaata balaa ol’aanaa qabaniidha.',
          'Kiriimiiwwan daqiiqaa 90 keessatti saahina bal’aa keessatti qabbaneessi; 0–5 °C tti firiijii keessa kaa’i.',
          'Yeroo turtii gabatee keessatti ibsame keessatti itti fayyadami.',
          'Kiriimii baqe irra deebitee cabbiitti hin galchin; kiriimii ho’ina kutaa keessa ture hin fayyadamin.',
          'Fayyadama daldalaatiif seera nageenya nyaataa naannoo mirkaneessi.',
        ],
      },
      {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {},
    ],
  },

  'part-11': {
    label: 'Dabalee',
    title: 'Kuusaa Qophiilee Bal’ifame — Marsaa 1 fi 2',
    summary:
      'Keekiiwwan addaa fi biskutii dabalataa, daabboo ayyaanaa Itoophiyaa (Ambasha & Himbasha), qophiilee guluutanii malee fi viigaanii, daabboo battee, paaf paastirii guutuu fi mi’eessituuwwan jabaatan.',
    blocks: [
      { text: 'Marsaa 1 — Keekiiwwan, Kuukii fi Baarii' },
      { text: 'Keekiiwwan (Cakes)' },
      {},
      {},
      { text: 'Kuukii fi Baarii (Cookies & Bars)' },
      {},
      {},
      { text: 'Marsaa 2 — Naannoo, Guluutanii Malee fi Viigaanii, Daabboo Battee, Paastirii fi Mi’eessituu' },
      { text: 'Daabboo Naannoo fi Addaa' },
      {},
      {},
      { text: 'Bilcheessa Guluutanii Malee fi Viigaanii' },
      {},
      {},
      {},
      { text: 'Daabboo (Breads)' },
      {},
      {},
      { text: 'Paastirii (Pastry)' },
      {},
      {},
      { text: 'Mi’eessituuwwan (Desserts)' },
      {},
    ],
  },

  'cmpc-curriculum': {
    label: 'Qormaata CMPC',
    title: 'Sirna Barnootaa fi Ulaagaalee Ogeessa Paastirii Mirkanaa’aa (CMPC)',
    summary: 'Sirna barnootaa ogummaa guutuu raacitii kallattii fi toortii kilaasiikii irraa gara keekii cidhaa baqqaana lamaa, chookoleetii to’atamaa, bifa sukkaaraa, mi’eessituu saahinaa fi paastirii addunyaatti.',
    blocks: [
      {
        text: 'Akkaataa ulaagaa cimaa qormaata ogummaa kan akka Certified Master Pastry Chef (CMPC) ACF tti kan qophaa’e kun, raacitii fi baqqaana bu’uuraa irraa kaasee gara toortii kilaasiikii, mi’eessituu sukkaaraa, bifa agarsiisaa fi paastirii addunyaatti ce’a.',
      },
      { text: '1. Daabboo fi Viyeenwaazarii (Breads & Viennoiserie)' },
      {
        items: [
          'Daabboo Bukoo Kallattii: Daabboo Viyeenaa (Vienna Loaf), Daabboo Faransaayii (French Loaf) fi Kaayizar Roolii (Kaiser Rolls) boca kennuu agarsiisan.',
          'Daabboo Aadaa: Paan dee Kaampaanyii (Pain de Campagne) fi Paan Rustiikii (Pain Rustique) raacitii uumamaa (Levain) fayyadaman.',
          'Bukoo Baqqaanaa (Kiroosaantii): Kiroosaantii dhadhaa qulqulluu akkasumas gosoota Almandii, Chookoleetii, Peestoo fi Timaatima gogaa.',
          'Daabboo Addaa Awurooppaa: Daabboo Shaayii Gurraacha Ayirlaand (Black Tea Brack) fi Istoolenii Jarman (Stollen).',
          'Qaamolee Mi’eessituu Raacitii: Saavaaraan (Savarin), Raam Baabaa (Rum Baba), Kuugelhoopf, Doonaatii (Donuts), Beenyeesii (Beignets) fi Biriyooshii (Brioche).',
        ],
      },
      { text: '2. Keekiiwwan, Toortii Kilaasiikii fi Keekii Cidhaa Baqqaana Lamaa' },
      {
        items: [
          'Toortii Kilaasiikii: Saahar (Sacher), Doobos (Dobos), Ooppeeraa (Opera), Bosona Gurraacha (Black Forest), Tiraafil Toortii, Baavaariyaan, Keekii Baaskii (Basque Cake), Zuugar Kiirsh Toortii, Piitiiviyeer (Pithiviers), Shaarloot Rooyaal fi Ruus, Seent-Onooree (St. Honoré), Daakwooz (Dacquoise), Paaris-Bireestii fi Maalaakoof/Molonkoff.',
          'Keekii Cidhaa (Baqqaana Lama): Foondaantii haaraa (Fresh Fondant), Rooyaal Aysingii, Kiriimii Dhadhaa Faransaayii, Jarmanii fi Xaaliyaanii, fi dibata chookoleetii kan agarsiisu.',
        ],
      },
      { text: '3. Chookoleetii (Gosa 6) fi Peetit Fuur (4 Glacé + 4 Sec)' },
      {
        items: [
          'Chookoleetii (Gosa 6): Gaanaashii harkaan bocame, qola qaawwaa gaanaashii muduraan guutame fi boonboonii kuuvartuurii gurraacha (31–32 °C), aannanii (30 °C) fi adii (28–29 °C) keessa cuuphame.',
          'Peetit Fuur (Gosa 8): Peetit fuur gilaasee 4 (keekii xixiqqoo foondaantiin uwwifaman) fi peetit fuur seek 4 (Maarziiipaanii, Maakaaroonii Almandii, Tuwiilii, Biskootii, Filoreentiinii, Saablee fi Leediifiingarsii).',
        ],
      },
      { text: '4. Hojii Sukkaaraa fi Bifa Agarsiisaa (Dheerina 20–50 cm)' },
      {
        items: [
          'Bifa Agarsiisaa (Centerpiece): Sukkaara harkifame, sukkaara dhangala’e, sukkaara afuufame, paastiyaajii, nuugaatiinii, chookoleetii, halluu kookoowaa, rooyaal aysingii, maaziiipaanii ykn foondaantii keessaa yoo xiqqaate 3 walitti fiduun kan hojjetamu.',
          'Teeknika Sukkaaraa: Kaaraameela jiidhaa fi gogaa sirrii, ittisaa kiristaalaa fi sukkaara harkifame, afuufame fi fo’ame (Spun Sugar).',
        ],
      },
      { text: '5. Gabatee Mi’eessituu Cabbii fi Saahinaa' },
      {
        table: {
          headers: ['Gosa Dhiyeessii', 'Qaamolee fi Fakkeenyota Qormaataa'],
          rows: [
            ['Qaamolee Cabbii', 'Aayis Kiriimii Vaaniilaa, Soorbeetii Muduraa, Seemifireedoo (Semifreddo), Boombii (Bombe)'],
            ['Ho’aa Saahinaa (Warm)', 'Suuflee Chookoleetii, Kooblar Piichii, Moolten Keekii (Molten Cake), Beekd Alaaskaa'],
            ['Qabbanaa’aa Saahinaa (Cold)', 'Muusii Chookoleetii, Paanaa Kootaa, Tiraamisuu, Tiraayifilii (Trifle)'],
            ['Cabbii Saahinaa (Frozen)', 'Boombii Gilaasee (Bombe Glacée), Kaasaataa Siisiiliyaanaa'],
            ['Raacitii Saahinaa (Yeast)', 'Saavaaraan (Savarin), Raam Baabaa (Baba), Kuugelhoopf'],
            ['Paastirii Saahinaa (Pastry)', 'Taartii Muduraa, Miil-Fuuyii (Mille-Feuille), Istiruudelii Poomii, Daakwoozii'],
          ],
        },
      },
      { text: '6. Paastirii Addunyaa fi Cuunfaa Ogummaa Muummicha' },
      {
        items: [
          'Paastirii Addunyaa (Teeknika addaa 4+ hojjechuu): Baatanbarg (Battenburg), Baawumkuukhan (Baumkuchen), Liinzar Toortii, Reerukhan (Rehrücken), Paastirii Saanaanii (Sanani), Bukoo Dhadhaa Mi’aawaa, Bukoo Maakaaroonii fi Taartii Muduraa Haaraa.',
          'Ulaagaa Muummicha: Ogummaan dhugaa rakkoo oomishaa furuu, dhandhamaafi qabiyyee madaaluu, dizaayinii haaraa uumuu fi kushinaa daldalaa qulqullina walfakkaataa fi bu’aa qabeessummaan bulchuun mirkanaa’a.',
        ],
      },
      {},
      {},
      {},
      {},
    ],
  },

  'master-index': {
    label: 'Baafata Muummicha',
    title: 'Baafata Muummicha Qophiilee',
    summary:
      'Qophiileen hundi 439 boqonnaawwan bu’uuraa 1–14, Boqonnaa 15 (Kiriimiiwwan) fi marsaawwan bal’ifaman 1–10 keessatti argaman kutaa fi gosoota 16n qindaa’aniiru.',
    blocks: [
      { text: 'Qophiileen kitaaba kana keessatti argaman hundi tartiiba qubee fi gosaan tarreeffamaniiru.' },
      { text: 'Cuunfaa Baay’ina Qophiilee' },
      {
        table: {
          headers: ['Kutaa', 'Qophiilee'],
          rows: [
            ['Boqonnaawwan bu’uuraa 1–14', '18'],
            ['Boqonnaa 15 (Kiriimiiwwan)', '15'],
            ['Marsaa 1', '40'],
            ['Marsaa 2', '44'],
            ['Marsaa 3', '42'],
            ['Marsaa 4', '40'],
            ['Marsaa 5', '40'],
            ['Marsaa 6', '40'],
            ['Marsaa 7', '40'],
            ['Marsaa 8', '40'],
            ['Marsaa 9', '40'],
            ['Marsaa 10', '40'],
            ['Waliigala', '439'],
          ],
        },
      },
      { text: 'Baafata Qophiilee Qubeedhaan' },
      {
        text: 'Baafanni wal-qunnamsiisu kallattiin Minjaala Qophii wajjin hidhameera. Qophii kamiyyuu yeroodhuma sana argachuuf baafata gosa armaan gadii fayyadamaa.',
      },
      { text: 'Baafata Qophiilee Akka Gosaatti' },
      { text: 'Daabboo Raacitiin Boku (Yeast Breads)' },
      {},
      { text: 'Daabboo Naannoo fi Ayyaanaa (Regional & Festive Breads)' },
      {},
      { text: 'Daabboo Battee (Flatbreads)' },
      {},
      { text: 'Bilcheessa Guluutanii Malee fi Viigaanii (Gluten-Free & Vegan)' },
      {},
      { text: 'Keekiiwwan (Cakes)' },
      {},
      { text: 'Kiriimiiwwan — Boqonnaa 15 (Creams)' },
      {},
      { text: 'Paastirii (Pastry)' },
      {},
      { text: 'Viyeenwaazarii fi Maramaa Mi’aawaa (Viennoiserie & Sweet Rolls)' },
      {},
      { text: 'Daabboo Saffisaa, Maafinii fi Iskoonii (Quick Breads, Muffins & Scones)' },
      {},
      { text: 'Kuukii, Biskutii fi Baarii (Cookies, Biscuits & Bars)' },
      {},
      { text: 'Piizaa (Pizza)' },
      {},
      { text: 'Paayii, Taartii fi Bilcheessa Soogiddaa (Pies, Tarts & Savoury)' },
      {},
      { text: 'Mi’eessituuwwanii fi Puudiingii (Desserts & Puddings)' },
      {},
      { text: 'Soosii, Dibata Calalaqaa fi Qaamolee Bu’uuraa (Sauces, Glazes & Components)' },
      {},
      { text: 'Karameellaa fi Oomishaalee Mi’aawaa (Confection)' },
      {},
      { text: 'Nyaataalee Addunyaa Addaa (International Specialties)' },
      {},
    ],
  },

  'back-matter': {
    label: 'Xumura',
    title: 'Xumuraa fi Shaakala Ogummaa',
    summary:
      'Sadarkaawwan shaakala ogummaa, yaadannoo mirkaneessa nageenya nyaataa fi cuunfaa wabii xumuraa Meetirikii / °C / USD ($).',
    blocks: [
      { text: 'Yaadannoo Shaakala Ogummaa' },
      {
        items: [
          'Yeroo hunda seera nageenya nyaataa naannoo mirkaneessii hojimaata akkaataa sanaan sirreessi.',
          'To’annoo qulqullinaa fi hordoffii (Traceability) eeguuf galmeewwan oomishaa qabadhu.',
          'Hojjettootaaf qulqullina, meeshaalee fi qophiilee irratti leenjii yeroo yeroo kenni.',
          'Meeshaalee kunuunsii teermoomeetirotaa fi madaalliiwwan yeroo yeroon sirreessi (Calibrate).',
          'Baasii fi gatii gurgurtaa yeroo yeroon irra deebi’ii ilaali.',
        ],
      },
      { text: 'Cuunfaa Wabii Ogummaa' },
      {
        table: {
          headers: ['Mata-duree', 'Sadarkaa'],
          rows: [
            ['Sadarkaa safartuu', 'Meetirikii (g, kg, ml, L); mi’oota goggogaaf ulfaatinaan'],
            ['Sadarkaa ho’inaa', 'Digirii Seelshiyeesii (°C)'],
            ['Maallaqa baasii', 'Doolaara Ameerikaa (USD $)'],
            ['Iddoo balaa (Danger Zone)', '5–63 °C'],
            ['Kuusaa qabbanaa’aa', '0–5 °C'],
            ['Kuusaa cabbii (Freezer)', '−18 °C ykn isaa gadi'],
            ['Ho’inaan tursiisuu (Hot holding)', '63 °C ol'],
            ["Dhibbeentaa tolchaa (Baker's %)", '(Ulfaatina mi’aa ÷ Ulfaatina daakuu) × 100'],
          ],
        },
      },
      {
        text: 'Kitaabni kun wabii ogummaa fi madda leenjiiti. Hojiirra oolchuu dura ulaagaaleen nageenya nyaataa seera naannoo wajjin mirkaneeffamuu qabu.',
      },
    ],
  },
};
