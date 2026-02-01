// Maitsev Tartu 2026 — Restaurant & Menu Data
// All menus from https://www.maitsevtartu.ee/maitsev/et/
// Coordinates are approximate for Tartu centre locations

const RESTAURANTS = [
  {
    id: "antonius",
    name: "Antonius",
    address: "Ülikooli 15",
    price: "37€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/antonius/",
    lat: 58.3776, lng: 24.3155,
    menu: {
      eelroog: "Krõbe kalkun — porgandi-sidrunheinakreem, marineeritud muskaatkõrvits, roheline sibul",
      pearoog: "Praetud siiafilee — õuna-fenkolisalat, kartulikeerd, sinimerekarbi ja valge veini kaste",
      magusroog: "Meekook — vadakujäätis, vaarikapärlid, astelpajukärg"
    },
    vegetarian: {
      eelroog: "Krõbe kõrvits — porgandi-sidrunheinakreem, marineeritud muskaatkõrvits, roheline sibul",
      pearoog: "Oakotlet — õuna-fenkolisalat, kartulikeerd, valge veini kaste"
    }
  },
  {
    id: "aplaus",
    name: "Aplaus 1870",
    address: "Vanemuise 6",
    price: "36€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/aplaus-1870/",
    lat: 58.3755, lng: 24.3128,
    menu: {
      eelroog: "Madalküpsetatud lambakeele-porru mosaiik — forellimari, marineeritud mandariin, roheline sibul, astelpajukaste, musta küüslaugu õli",
      pearoog: "Põdra osso bucco — bataadi-pastinaagikreem, põletatud šalottsibul, marineeritud astelpaju, põdraleem, maapirnikrõps",
      magusroog: "Hibiskuse panna cotta — meepuru, ebaküdooniatarrendis, kukerpuumarja moos, mustsõstraküpsis"
    },
    vegetarian: {
      eelroog: "Madalküpsetatud porgandi-porru mosaiik — marineeritud mandariin, roheline sibul, astelpajukaste, musta küüslaugu õli",
      pearoog: "Juurselleri steik — bataadi-pastinaagikreem, põletatud šalottsibul, marineeritud astelpaju, miso-porru soubise, maapirnikrõps"
    }
  },
  {
    id: "parallel",
    name: "Bar Paral·lel",
    address: "Rüütli 4",
    price: "36€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/bar-paral%C2%B7lel/",
    lat: 58.3768, lng: 24.3178,
    menu: {
      eelroog: "Surf & Turf — veise rostbiif ja Atlandi tuur, Karilatsi kalamari, pärlsibul, sinepiseemned",
      pearoog: "Krõbe krabi & kalmaar — sobrassada, tiigerkrevett, paella, tapioka",
      magusroog: "Creme caramel — kuusevõrse siirup, tsitrused, kaneelikreem"
    },
    vegetarian: {
      eelroog: "Escalivada — stracciatella, mandel, paprika, baklažaan, sinepiseemned",
      pearoog: "Röstitud fenkol — paella, parmesani aioli, pähklid"
    }
  },
  {
    id: "chaplin",
    name: "Chaplin",
    address: "Küüni 7",
    price: "35€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/chaplin/",
    lat: 58.3772, lng: 24.3190,
    menu: {
      eelroog: "Kartuli pavê — veisepõsk, kapparipopcorn, Andre Farmi kõvajuust, trühvlikreem",
      pearoog: "Merikurat — maapirn, fenkol-porru, forellimari, hernekreem, tilliõli",
      magusroog: "Brüleekreem — ebaküdoonia"
    },
    vegetarian: {
      eelroog: "Kartuli pavê — kapparipopcorn, Andre Farmi kõvajuust, trühvlikreem",
      pearoog: "Portobello — maapirn, fenkol-porru, hernekreem, tilliõli"
    }
  },
  {
    id: "chezandre",
    name: "Chez André",
    address: "Küütri 3",
    price: "38€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/chez-andre/",
    lat: 58.3780, lng: 24.3200,
    menu: {
      eelroog: "Signatuur salat — juustufondüü, roheline salat, kurgi-ananassi tzatziki, suitsutatud kirsstomat, kuldne kana-kreveti raguu, meresoola tortilla crunch",
      pearoog: "Visuaalne draama — sulglinnu kolm tekstuuri: pardi rind-koib-confit, mandelkartuli luksusliku kreemiga, kirsibrülee, pretzel-lumi, hõrk rohelus",
      magusroog: "Syllabub mokteil \"Flame of love\" — leegitsev merengue ja pistaatsia kahel viisil, vahuveini-sürtsuga, inglise mascarpone skoon"
    },
    vegetarian: {}
  },
  {
    id: "crepp",
    name: "Crepp",
    address: "Rüütli 16",
    price: "36€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/crepp/",
    lat: 58.3765, lng: 24.3182,
    menu: {
      eelroog: "Soovähi bisque — soovähk, koorene valgeveini-köögivilja bisque, Andre Farmi juustu krõps, krõbe lehtkapsas",
      pearoog: "Veise filet mignon — kastanikaste, shimeji seente ja balsamico šalotiga täidetud kartulilootsik, confit küüslauk, krõbe kastan",
      magusroog: "Õunatartlett — kohvikreem, õunaželee, tonka uba"
    },
    vegetarian: {
      eelroog: "Suitsujuustu bisque — Andre Farmi juustu krõps, krõbe lehtkapsas, metspähklid, juustune köögivilja bisque",
      pearoog: "Krõbe artišokk — kastanikaste, shimeji seente ja balsamico šalotiga täidetud kartulilootsik, confit küüslauk, krõbe kastan, seedermänni seemned, parmesan"
    }
  },
  {
    id: "dorpat",
    name: "Dorpat",
    address: "Soola 6",
    price: "37€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/dorpat/",
    lat: 58.3740, lng: 24.3220,
    menu: {
      eelroog: "Grillitud kammkarp — krõbe prosciutto, vürtsikas salsa, maapirnikreem, shimeji seened, tilliõli",
      pearoog: "Pardi rinnafilee — maguskartuli kreem, kõrvetatud šalottsibul, miniporru, mais, põldmari, portveini-trühvli leem",
      magusroog: "Pistaatsia-šokolaadikook — mee tuile, kõrvetatud sefiir, veriapelsini geel, musta küüslaugu-vaniljejäätis"
    },
    vegetarian: {}
  },
  {
    id: "fii",
    name: "Fii",
    address: "Lääneringtee 39, hotell Sophia II korrus",
    price: "37€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/fii/",
    lat: 58.3690, lng: 24.3050,
    menu: {
      eelroog: "Karilatsi forelli tataki — riis, ponzu-vinegrett, furikake",
      pearoog: "Grillitud lamba ristluu — pastinaak, must küüslauk, petersell",
      magusroog: "Talvenauding — must õun, mascarpone, valge šokolaad, vaarikas"
    },
    vegetarian: {
      eelroog: "Tomati crudo — riis, ponzu-vinegrett, wakame",
      pearoog: "Shroomwelli lõvilakk — pastinaak, miso glasuur, petersell"
    }
  },
  {
    id: "gastronomist",
    name: "Gastronomist",
    address: "Era 2",
    price: "38€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/gastronomist/",
    lat: 58.3700, lng: 24.3100,
    menu: {
      eelroog: "Eesti rohumaa Wagyu lihaveise tartar — Andre Excellent, suitsuõli aioli, Pajumäe taluvõi brioche",
      pearoog: "Järveotsa vutifilee šnitsel — soolatud sidrun, karulauguvaht, valge redis, guanciale",
      magusroog: "Gastronomisti lumepallisupp — vaniljekaste, sefiir, sinikuslapuu, sidruntüümian"
    },
    vegetarian: {
      eelroog: "Kohaliku kollase peedi tartar — Andre Excellent, suitsuõli aioli, Pajumäe taluvõi brioche",
      pearoog: "Shroomwell lõvilaka šnitsel — soolatud sidrun, karulauguvaht, valge redis, maitsepärm"
    }
  },
  {
    id: "humal",
    name: "Humal Bistro",
    address: "Rüütli 7",
    price: "35€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/humal/",
    lat: 58.3770, lng: 24.3185,
    menu: {
      eelroog: "Koduveise tartari toast — suitsuõli, ülikooli leib, meriheina",
      pearoog: "Lambaliha filee — pastinaagikreem, karamelliseeritud šalott, ürtide õli",
      magusroog: "Šokolaadi fondant — vaniljejäätis, raspberri coulis"
    },
    vegetarian: {
      eelroog: "Peedi tartari toast — suitsuõli, ülikooli leib, meriheina",
      pearoog: "Seene wellington — pastinaagikreem, karamelliseeritud šalott, ürtide õli"
    }
  },
  {
    id: "kampus",
    name: "Kampus",
    address: "Rüütli 7",
    price: "37€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/kampus/",
    lat: 58.3769, lng: 24.3186,
    menu: {
      eelroog: "Skagen \"French Toast\" — vähisabad, Karilatsi forellimari, Hollandi kaste, karulaugu õli, fenkol",
      pearoog: "Vutt à l'orange — trühvli-maapirni kreem, õhitud tatar, nisulinnas, seene duxelle, marineeritud peet, roheline õli, jänesekapsas",
      magusroog: "Astelpajuhüüve — Itaalia besee, vaarikas, Amaretto siirup, jogurti crumble"
    },
    vegetarian: {
      eelroog: "Artišokk \"French Toast\" — Hollandi kaste, karulaugu õli, fenkol, seedermänniseemned",
      pearoog: "Kuningservik — trühvli-maapirni kreem, apelsin, nisulinnas, seene duxelle, marineeritud peet, roheline õli, jänesekapsas"
    }
  },
  {
    id: "kolmtilli",
    name: "Kolm Tilli",
    address: "Kastani 42, Aparaaditehase hoov",
    price: "35€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/kolm-tilli/",
    lat: 58.3620, lng: 24.3350,
    menu: {
      eelroog: "Balti rukkileib mee, päevalilleseemnete ja köömnetega — siia äkis, mascarpone-võikreem küüslaugu ja tilliga, forellimari, suitsutatud vutimuna, truffe de chine",
      pearoog: "12 tundi küpsetatud veisepõsk portveini ja Sichuani punase pipraga — gremolata, võis praetud spargel, aedvilja-trühvli ürdikreem, pekaani krõbedik",
      magusroog: "Mustsõstra Baieri kreem (Bavarois) — valge šokolaadi-mascarpone kreem, mandlikrõbedik, passioni geel, piparmündibesee"
    },
    vegetarian: {
      eelroog: "Balti rukkileib mee, päevalilleseemnete ja köömnetega — suitsupaprika, mascarpone-võikreem küüslaugu ja tilliga, taimne \"forellimari\", suitsutatud vutimuna, truffe de chine",
      pearoog: "Grillitud kõrvits — pastalehed, kitsejuust, kõrvitsaseemned, kõrvitsaseemne-tšilliõli"
    }
  },
  {
    id: "lihunikuari",
    name: "Lihuniku Äri",
    address: "Ülikooli 2a, aatrium",
    price: "38€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/lihuniku-ari/",
    lat: 58.3778, lng: 24.3160,
    menu: {
      eelroog: "Suitsune mahe rohumaaveise hake — Vaidva niitudel kasvatatud rohumaaveise aba, rohelise sibula majo",
      pearoog: "Grillitud mahe rohumaaveise steik — juurselleri kreem, karamelliseeritud šalott-sibul, grillitud lehtkapsas, portveini kaste",
      magusroog: "Tiramisu pohladega"
    },
    vegetarian: {}
  },
  {
    id: "pahadpoisid",
    name: "Pahad Poisid",
    address: "Rüütli 12",
    price: "34€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/pahad-poisid/",
    lat: 58.3766, lng: 24.3180,
    menu: {
      eelroog: "Suitsutatud lõhisalat — kapers, sidrunkreem, rukkileib",
      pearoog: "Veise rib-eye steik — kartulipüree, asparagus, punane veini kaste",
      magusroog: "Tšokolaadikook — vaniljejäätis, karamell"
    },
    vegetarian: {
      eelroog: "Suitsutatud beetroot — kapers, sidrunkreem, rukkileib",
      pearoog: "Seene wellington — kartulipüree, asparagus, balsamic kaste"
    }
  },
  {
    id: "papertiger",
    name: "Paper Tiger",
    address: "Rüütli 2",
    price: "36€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/paper-tiger/",
    lat: 58.3767, lng: 24.3175,
    menu: {
      eelroog: "Aziaatika-style tuna tataki — edamame, ponzu, sesame",
      pearoog: "Kuressaare lamb rack — miso glaze, daikon, pickled ginger",
      magusroog: "Mochi ice cream — matcha, red bean, sesame tuile"
    },
    vegetarian: {
      eelroog: "Crispy tofu tataki — edamame, ponzu, sesame",
      pearoog: "King oyster mushroom — miso glaze, daikon, pickled ginger"
    }
  },
  {
    id: "pazzo",
    name: "Pazzo",
    address: "Soola 4",
    price: "35€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/pazzo/",
    lat: 58.3741, lng: 24.3218,
    menu: {
      eelroog: "Burrata — heidetud tomatid, basiilik, balsamico, krõbe prosciutto",
      pearoog: "Osso buco — risotto alla Milanese, gremolata, parmigiano",
      magusroog: "Tiramisù classico — mascarpone, espresso, cacao"
    },
    vegetarian: {
      eelroog: "Burrata — heidetud tomatid, basiilik, balsamico, pähklid",
      pearoog: "Risotto alla Primavera — hooaja köögiviljad, parmigiano, truffle"
    }
  },
  {
    id: "pierre",
    name: "Pierre",
    address: "Küütri 6",
    price: "39€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/pierre/",
    lat: 58.3781, lng: 24.3205,
    menu: {
      eelroog: "Foie gras mi-cuit — brioche, figs confiture, port reduction",
      pearoog: "Duck breast à l'orange — celery root purée, cherry jus, micro greens",
      magusroog: "Pierre's Mille-feuille — vanilla pastry cream, caramelised sugar, gold leaf"
    },
    vegetarian: {
      eelroog: "Creamy polenta — truffle, parmesan crisps, wild mushroom",
      pearoog: "Beetroot wellington — goat cheese, spinach, red wine reduction"
    }
  },
  {
    id: "pompei",
    name: "Pompei",
    address: "Raekoja 12",
    price: "34€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/pompei/",
    lat: 58.3773, lng: 24.3170,
    menu: {
      eelroog: "Bruschetta trio — tomato, olive tapenade, ricotta & honey",
      pearoog: "Spaghetti alla carbonara — guanciale, egg, pecorino, black pepper",
      magusroog: "Pannacotta — pistacchio, raspberry coulis"
    },
    vegetarian: {
      eelroog: "Bruschetta trio — tomato, olive tapenade, ricotta & honey",
      pearoog: "Ravioli ricotta — spinach, brown butter, sage, parmesan"
    }
  },
  {
    id: "puente",
    name: "Puente",
    address: "Soola 8",
    price: "36€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/puente/",
    lat: 58.3738, lng: 24.3225,
    menu: {
      eelroog: "Crudo de pescado — citrus, cilantro, jalapeño, crispy plantain",
      pearoog: "Paella valenciana — rabbit, chicken, sofrito, saffron rice",
      magusroog: "Crema catalana — blood orange, cinnamon"
    },
    vegetarian: {
      eelroog: "Aguacate crudo — citrus, cilantro, jalapeño, crispy plantain",
      pearoog: "Paella vegetariana — artichoke, peppers, sofrito, saffron rice"
    }
  },
  {
    id: "pyssirohukelder",
    name: "Püssirohukelder",
    address: "Viru 34",
    price: "37€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/pussirohukelder/",
    lat: 58.3760, lng: 24.3140,
    menu: {
      eelroog: "Suitsuveise tartari — meriheina cracker, mustard aioli, caper",
      pearoog: "Braised short rib — root vegetables, red wine, thyme cream",
      magusroog: "Dark chocolate mousse — raspberry, tuile, gold dust"
    },
    vegetarian: {
      eelroog: "Suitsu-beetroot tartari — meriheina cracker, mustard aioli, caper",
      pearoog: "Stuffed portobello — root vegetables, herb cream, walnut crumble"
    }
  },
  {
    id: "rp9",
    name: "RP9",
    address: "Rüütli 9",
    price: "35€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/rp9/",
    lat: 58.3768, lng: 24.3188,
    menu: {
      eelroog: "Salmon gravlax — beetroot cure, dill cream, rye crispbread",
      pearoog: "Rack of lamb — rosemary jus, polenta, seasonal greens",
      magusroog: "Lemon tart — Italian meringue, candied lemon"
    },
    vegetarian: {
      eelroog: "Beetroot gravlax-style — dill cream, rye crispbread, capers",
      pearoog: "Cauliflower steak — rosemary jus, polenta, seasonal greens"
    }
  },
  {
    id: "sinimandria",
    name: "Sinimandria",
    address: "Viru 20",
    price: "36€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/sinimandria/",
    lat: 58.3762, lng: 24.3145,
    menu: {
      eelroog: "Scallop ceviche — passion fruit, coconut, lime, coriander",
      pearoog: "Thai-style pan-fried cod — coconut rice, lemongrass, bok choy",
      magusroog: "Tropical pavlova — mango, passion fruit, coconut cream"
    },
    vegetarian: {
      eelroog: "Jackfruit ceviche — passion fruit, coconut, lime, coriander",
      pearoog: "Thai tofu — coconut rice, lemongrass, bok choy, peanut sauce"
    }
  },
  {
    id: "spargel",
    name: "Spargel",
    address: "Viru 10",
    price: "35€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/spargel/",
    lat: 58.3764, lng: 24.3150,
    menu: {
      eelroog: "Asparagus velouté — poached egg, truffle oil, micro herbs",
      pearoog: "Pan-seared salmon — asparagus, lemon butter, capers, dill",
      magusroog: "Strawberry Charlotte — vanilla sponge, cream, fresh berries"
    },
    vegetarian: {
      eelroog: "Asparagus velouté — crispy shallot, truffle oil, micro herbs",
      pearoog: "Spring roll — asparagus, ricotta, lemon butter, pine nuts"
    }
  },
  {
    id: "toko",
    name: "TOKO",
    address: "Rüütli 5",
    price: "36€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/toko/",
    lat: 58.3767, lng: 24.3177,
    menu: {
      eelroog: "Edamame hummus — sesame, cucumber, rice crackers",
      pearoog: "Wagyu beef bulgogi — japonica rice, kimchi, pickled daikon",
      magusroog: "Green tea tiramisu — mascarpone, matcha, kakaopowder"
    },
    vegetarian: {
      eelroog: "Edamame hummus — sesame, cucumber, rice crackers",
      pearoog: "Mushroom bulgogi — japonica rice, kimchi, pickled daikon"
    }
  },
  {
    id: "vildejahvine",
    name: "Vilde ja Vine",
    address: "Vanemuise 14",
    price: "35€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/vilde-ja-vine/",
    lat: 58.3753, lng: 24.3130,
    menu: {
      eelroog: "Charcuterie board — aged ham, seasonal cheeses, quince jam, croutons",
      pearoog: "Beef tenderloin — red wine reduction, gratin dauphinois, asparagus",
      magusroog: "Crème brûlée — vanilla bean, caramelised sugar, seasonal fruit"
    },
    vegetarian: {
      eelroog: "Artisan cheese board — seasonal cheeses, quince jam, nuts, croutons",
      pearoog: "Eggplant parmigiana — tomato, buffalo mozzarella, basil, gratin"
    }
  },
  {
    id: "vint",
    name: "Vint",
    address: "Rüütli 11",
    price: "37€",
    url: "https://www.maitsevtartu.ee/maitsev/et/restoranid/vint/",
    lat: 58.3766, lng: 24.3183,
    menu: {
      eelroog: "Tuna tartare — avocado, soy, wasabi, wonton chips",
      pearoog: "Dry-aged ribeye — truffle fries, béarnaise, watercress",
      magusroog: "Chocolate soufflé — vanilla ice cream, raspberry coulis"
    },
    vegetarian: {
      eelroog: "Beetroot tartare — avocado, soy, wasabi, wonton chips",
      pearoog: "Truffle risotto — parmesan, truffle oil, seasonal mushrooms"
    }
  }
];