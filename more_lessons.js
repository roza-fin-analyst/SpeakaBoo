/* =====================================================================
   GabBoo · more chapters and stories, joined to the courses by app.js.
   Compact format: one item per line.
   words / sentences:  text | how to say it | meaning
   blanks:             text with __ | meaning | right, wrong | why
   guide:              heading | explanation | example | how to say it | meaning
   ===================================================================== */
(function () {
  const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
  const U = (id, title, icon, guide, words, sentences, blanks) => ({
    id, title, icon,
    guide: rows(guide).map(([h, p, t, r, en]) => ({ h, p, ex: [[t, r, en]] })),
    words: rows(words).map(([t, r, en]) => ({ t, r, en })),
    sentences: rows(sentences).map(([t, r, en]) => ({ t, r, en, alt: [] })),
    blanks: rows(blanks).map(([t, en, o, why]) => { const options = o.split(',').map(x => x.trim()); return { t, en, options, answer: options[0], why }; })
  });
  const LIFE = { title: 'Family & everyday life', blurb: 'Your family, the weather, your day, and what to say at the doctor.' };
  const WORLD = { title: 'The world around you', blurb: 'Family, animals and nature, and talking about work.' };

  window.MORE_LESSONS = {
    /* ------------------------------ FRENCH ------------------------------ */
    fr: { section: LIFE, units: [
      U('fr-m1', 'Family', 'Mère',
        `My: mon, ma, mes | Use “mon” with masculine words, “ma” with feminine words and “mes” with plurals. | C’est ma mère. | seh mah MEHR | This is my mother.
         I have | “J’ai” means I have. “Tu as” means you have. | J’ai un frère. | zhay uhn FREHR | I have a brother.`,
        `la mère | lah MEHR | mother
         le père | luh PEHR | father
         le frère | luh FREHR | brother
         la sœur | lah SUHR | sister
         le fils | luh FEES | son
         la fille | lah FEE-yuh | daughter
         la famille | lah fah-MEE-yuh | family
         les enfants | layz ahn-FAHN | children`,
        `C’est ma mère. | seh mah MEHR | This is my mother.
         J’ai deux frères. | zhay duh FREHR | I have two brothers.
         Ma sœur habite à Paris. | mah SUHR ah-BEET ah pah-REE | My sister lives in Paris.
         Vous avez des enfants ? | vooz ah-VAY dayz ahn-FAHN | Do you have children?
         Ma famille est grande. | mah fah-MEE-yuh eh GRAHND | My family is big.`,
        `C’est __ mère. | This is my mother. | ma, mon | “Mère” is feminine, so use ma.
         J’ai __ frères. | I have two brothers. | deux, un | Frères is plural: deux = two.`),
      U('fr-m2', 'Weather & feelings', 'Soleil',
        `Talking about weather | French says “il fait…” (it makes) for hot, cold and nice weather. | Il fait beau. | eel feh BOH | The weather is nice.
         I am hot, I am cold | With feelings of heat, cold and hunger, French uses “j’ai” (I have). | J’ai froid. | zhay FRWAH | I am cold.`,
        `le soleil | luh soh-LAY | sun
         la pluie | lah PLWEE | rain
         la neige | lah NEHZH | snow
         chaud | SHOH | hot
         froid | FRWAH | cold
         content | kohn-TAHN | happy
         triste | TREEST | sad
         fatigué | fah-tee-GAY | tired`,
        `Il fait beau aujourd’hui. | eel feh BOH oh-zhoor-DWEE | The weather is nice today.
         Il pleut. | eel PLUH | It is raining.
         J’ai froid. | zhay FRWAH | I am cold.
         Je suis fatigué. | zhuh swee fah-tee-GAY | I am tired.
         Elle est très contente. | el eh treh kohn-TAHNT | She is very happy.`,
        `Il __ beau aujourd’hui. | The weather is nice today. | fait, est | Weather uses “il fait”.
         J’__ froid. | I am cold. | ai, est | French says “I have cold”: j’ai froid.`),
      U('fr-m3', 'My daily routine', 'Matin',
        `Verbs with me | Some daily actions use “me”: je me lève (I get up), je me couche (I go to bed). | Je me lève à sept heures. | zhuh muh LEHV ah set UHR | I get up at seven.
         Saying when | “Le matin” = in the morning, “le soir” = in the evening. No extra word is needed. | Je travaille le matin. | zhuh trah-VY luh mah-TAN | I work in the morning.`,
        `le matin | luh mah-TAN | morning
         le soir | luh SWAHR | evening
         je me lève | zhuh muh LEHV | I get up
         je mange | zhuh MAHNZH | I eat
         je travaille | zhuh trah-VY | I work
         je dors | zhuh DOR | I sleep
         la maison | lah meh-ZOHN | house
         toujours | too-ZHOOR | always`,
        `Je me lève à sept heures. | zhuh muh LEHV ah set UHR | I get up at seven o’clock.
         Je bois un café le matin. | zhuh BWAH uhn kah-FAY luh mah-TAN | I drink a coffee in the morning.
         Je travaille à la maison. | zhuh trah-VY ah lah meh-ZOHN | I work at home.
         Le soir, je lis un livre. | luh SWAHR zhuh lee uhn LEE-vruh | In the evening, I read a book.
         Je dors à onze heures. | zhuh DOR ah ohnz UHR | I sleep at eleven o’clock.`,
        `Je __ lève à sept heures. | I get up at seven o’clock. | me, le | Je me lève = I get up.
         Je travaille __ la maison. | I work at home. | à, de | À la maison = at home.`),
      U('fr-m4', 'At the doctor', 'Médecin',
        `It hurts | Say “j’ai mal à…” and the body part: j’ai mal à la tête. | J’ai mal à la tête. | zhay mahl ah lah TET | I have a headache.
         I need | “J’ai besoin de…” means I need. | J’ai besoin d’un médecin. | zhay buh-ZWAN duhn med-SAN | I need a doctor.`,
        `le médecin | luh med-SAN | doctor
         la tête | lah TET | head
         le ventre | luh VAHN-truh | belly
         la main | lah MAN | hand
         le médicament | luh may-dee-kah-MAHN | medicine
         malade | mah-LAD | sick
         la pharmacie | lah far-mah-SEE | pharmacy
         la fièvre | lah FYEH-vruh | fever`,
        `Je suis malade. | zhuh swee mah-LAD | I am sick.
         J’ai mal à la tête. | zhay mahl ah lah TET | I have a headache.
         J’ai de la fièvre. | zhay duh lah FYEH-vruh | I have a fever.
         Où est la pharmacie ? | oo eh lah far-mah-SEE | Where is the pharmacy?
         J’ai besoin d’un médecin. | zhay buh-ZWAN duhn med-SAN | I need a doctor.`,
        `J’ai __ à la tête. | I have a headache. | mal, malade | J’ai mal à… = my … hurts.
         Je suis __. | I am sick. | malade, mal | After “je suis”, use malade = sick.`)
    ] },

    /* ------------------------------ GERMAN ------------------------------ */
    de: { section: LIFE, units: [
      U('de-m1', 'Family', 'Mutter',
        `My: mein, meine | Use “mein” with masculine and neuter words, “meine” with feminine and plural words. | Das ist meine Mutter. | dahs ist MY-neh MOO-ter | This is my mother.
         I have | “Ich habe” means I have. A masculine object takes “einen”. | Ich habe einen Bruder. | ikh HAH-beh EYE-nen BROO-der | I have a brother.`,
        `die Mutter | dee MOO-ter | mother
         der Vater | dair FAH-ter | father
         der Bruder | dair BROO-der | brother
         die Schwester | dee SHVES-ter | sister
         der Sohn | dair ZOHN | son
         die Tochter | dee TOKH-ter | daughter
         die Familie | dee fah-MEEL-yeh | family
         die Kinder | dee KIN-der | children`,
        `Das ist meine Mutter. | dahs ist MY-neh MOO-ter | This is my mother.
         Ich habe zwei Brüder. | ikh HAH-beh tsvy BRUE-der | I have two brothers.
         Meine Schwester wohnt in Berlin. | MY-neh SHVES-ter vohnt in bair-LEEN | My sister lives in Berlin.
         Haben Sie Kinder? | HAH-ben zee KIN-der | Do you have children?
         Meine Familie ist groß. | MY-neh fah-MEEL-yeh ist GROHS | My family is big.`,
        `Das ist __ Mutter. | This is my mother. | meine, mein | Mutter is feminine, so use meine.
         Ich __ zwei Brüder. | I have two brothers. | habe, bin | Ich habe = I have.`),
      U('de-m2', 'Weather & feelings', 'Sonne',
        `Es ist… | Talk about weather with “es ist” (it is): warm, kalt, schön. | Es ist kalt. | es ist KAHLT | It is cold.
         I feel cold | For your own feeling, German says “mir ist kalt” (to me it is cold). | Mir ist kalt. | meer ist KAHLT | I am cold.`,
        `die Sonne | dee ZOH-neh | sun
         der Regen | dair RAY-gen | rain
         der Schnee | dair SHNAY | snow
         warm | VAHRM | warm
         kalt | KAHLT | cold
         glücklich | GLUEK-likh | happy
         traurig | TROW-rikh | sad
         müde | MUE-deh | tired`,
        `Das Wetter ist heute schön. | dahs VET-er ist HOY-teh SHUHN | The weather is nice today.
         Es regnet. | es RAYG-net | It is raining.
         Mir ist kalt. | meer ist KAHLT | I am cold.
         Ich bin müde. | ikh bin MUE-deh | I am tired.
         Sie ist sehr glücklich. | zee ist zair GLUEK-likh | She is very happy.`,
        `__ ist kalt. | I am cold. | Mir, Ich | Feeling cold is “mir ist kalt”.
         Ich __ müde. | I am tired. | bin, habe | Ich bin müde = I am tired.`),
      U('de-m3', 'My daily routine', 'Morgen',
        `Verbs that split | “Aufstehen” (to get up) splits in a sentence: ich stehe … auf. | Ich stehe um sieben auf. | ikh SHTAY-eh oom ZEE-ben OWF | I get up at seven.
         Saying when | “Am Morgen” = in the morning, “am Abend” = in the evening, “um” + time = at. | Am Abend lese ich. | ahm AH-bent LAY-zeh ikh | In the evening I read.`,
        `der Morgen | dair MOR-gen | morning
         der Abend | dair AH-bent | evening
         ich esse | ikh ES-eh | I eat
         ich trinke | ikh TRINK-eh | I drink
         ich arbeite | ikh AR-by-teh | I work
         ich schlafe | ikh SHLAH-feh | I sleep
         das Haus | dahs HOWSS | house
         immer | IM-er | always`,
        `Ich stehe um sieben Uhr auf. | ikh SHTAY-eh oom ZEE-ben OOR owf | I get up at seven o’clock.
         Am Morgen trinke ich Kaffee. | ahm MOR-gen TRINK-eh ikh KAH-fay | In the morning I drink coffee.
         Ich arbeite zu Hause. | ikh AR-by-teh tsoo HOW-zeh | I work at home.
         Am Abend lese ich ein Buch. | ahm AH-bent LAY-zeh ikh ine BOOKH | In the evening I read a book.
         Ich schlafe um elf Uhr. | ikh SHLAH-feh oom ELF oor | I sleep at eleven o’clock.`,
        `Ich stehe um sieben Uhr __. | I get up at seven o’clock. | auf, an | Aufstehen splits: ich stehe … auf.
         __ Morgen trinke ich Kaffee. | In the morning I drink coffee. | Am, Um | Am Morgen = in the morning.`),
      U('de-m4', 'At the doctor', 'Arzt',
        `It hurts | Say the body part + “tut weh”: mein Kopf tut weh. | Mein Kopf tut weh. | mine KOPF toot VAY | My head hurts.
         I need | “Ich brauche” means I need. | Ich brauche einen Arzt. | ikh BROW-kheh EYE-nen ARTST | I need a doctor.`,
        `der Arzt | dair ARTST | doctor
         der Kopf | dair KOPF | head
         der Bauch | dair BOWKH | belly
         die Hand | dee HAHNT | hand
         die Medizin | dee may-dee-TSEEN | medicine
         krank | KRAHNK | sick
         die Apotheke | dee ah-poh-TAY-keh | pharmacy
         das Fieber | dahs FEE-ber | fever`,
        `Ich bin krank. | ikh bin KRAHNK | I am sick.
         Mein Kopf tut weh. | mine KOPF toot VAY | My head hurts.
         Ich habe Fieber. | ikh HAH-beh FEE-ber | I have a fever.
         Wo ist die Apotheke? | voh ist dee ah-poh-TAY-keh | Where is the pharmacy?
         Ich brauche einen Arzt. | ikh BROW-kheh EYE-nen ARTST | I need a doctor.`,
        `Mein Kopf tut __. | My head hurts. | weh, krank | Tut weh = hurts.
         Ich __ Fieber. | I have a fever. | habe, bin | Ich habe Fieber = I have a fever.`)
    ] },

    /* ------------------------------ JAPANESE ------------------------------ */
    ja: { section: LIFE, units: [
      U('ja-m1', 'Family', '母',
        `My family, your family | Use はは (haha) for your own mother and おかあさん (okaasan) for someone else’s, or to call her. | 母 です。 | haha desu. | She is my mother.
         People you have | Use います (imasu) to say you have a brother, sister or child. | 兄 が います。 | ani ga imasu. | I have an older brother.`,
        `母 | haha | mother
         父 | chichi | father
         兄 | ani | older brother
         姉 | ane | older sister
         弟 | otouto | younger brother
         妹 | imouto | younger sister
         家族 | kazoku | family
         子ども | kodomo | child`,
        `わたし の 母 です。 | watashi no haha desu. | This is my mother.
         兄 が 二人 います。 | ani ga futari imasu. | I have two older brothers.
         姉 は 東京 に います。 | ane wa toukyou ni imasu. | My older sister is in Tokyo.
         子ども が います か？ | kodomo ga imasu ka? | Do you have children?
         わたし の 家族 は 五人 です。 | watashi no kazoku wa gonin desu. | There are five people in my family.`,
        `兄 が 二人 __。 | I have two older brothers. | います, あります | Use います for people and animals.
         わたし __ 母 です。 | This is my mother. | の, は | の links owner and thing: my mother.`),
      U('ja-m2', 'Weather & feelings', '天気',
        `Weather | Start with 今日 は (kyou wa), then the weather word + です. | 今日 は 暑い です。 | kyou wa atsui desu. | It is hot today.
         Feelings | You don’t need to say “I”: つかれました (tsukaremashita) already means I’m tired. | うれしい です。 | ureshii desu. | I am happy.`,
        `天気 | tenki | weather
         雨 | ame | rain
         雪 | yuki | snow
         暑い | atsui | hot
         寒い | samui | cold
         うれしい | ureshii | happy
         かなしい | kanashii | sad
         ねむい | nemui | sleepy`,
        `今日 は いい 天気 です ね。 | kyou wa ii tenki desu ne. | The weather is nice today, isn’t it?
         雨 が ふって います。 | ame ga futte imasu. | It is raining.
         今日 は とても 寒い です。 | kyou wa totemo samui desu. | It is very cold today.
         つかれました。 | tsukaremashita. | I am tired.
         とても うれしい です。 | totemo ureshii desu. | I am very happy.`,
        `雨 __ ふって います。 | It is raining. | が, を | が marks what is falling: the rain.
         今日 は いい __ です ね。 | The weather is nice today, isn’t it? | 天気, 雪 | いい 天気 = nice weather.`),
      U('ja-m3', 'My daily routine', '朝',
        `Time + に | Put に (ni) after a clock time: 七時 に = at seven. | 七時 に 起きます。 | shichiji ni okimasu. | I get up at seven.
         Object + を | を (o) marks what you eat, drink or read. | 本 を 読みます。 | hon o yomimasu. | I read a book.`,
        `朝 | asa | morning
         夜 | yoru | night
         起きます | okimasu | get up
         食べます | tabemasu | eat
         飲みます | nomimasu | drink
         寝ます | nemasu | sleep
         仕事 | shigoto | work
         毎日 | mainichi | every day`,
        `毎日 七時 に 起きます。 | mainichi shichiji ni okimasu. | I get up at seven every day.
         朝 コーヒー を 飲みます。 | asa koohii o nomimasu. | I drink coffee in the morning.
         家 で 仕事 を します。 | ie de shigoto o shimasu. | I work at home.
         夜 本 を 読みます。 | yoru hon o yomimasu. | I read a book at night.
         十一時 に 寝ます。 | juuichiji ni nemasu. | I sleep at eleven.`,
        `七時 __ 起きます。 | I get up at seven. | に, を | に comes after a clock time.
         コーヒー __ 飲みます。 | I drink coffee. | を, に | を marks what you drink.`),
      U('ja-m4', 'At the doctor', '病院',
        `It hurts | Body part + が いたい です (ga itai desu). | あたま が いたい です。 | atama ga itai desu. | My head hurts.
         Going to a place | Place + に 行きたい です (ni ikitai desu) = I want to go to… | 病院 に 行きたい です。 | byouin ni ikitai desu. | I want to go to a hospital.`,
        `病院 | byouin | hospital
         医者 | isha | doctor
         あたま | atama | head
         おなか | onaka | belly
         手 | te | hand
         くすり | kusuri | medicine
         ねつ | netsu | fever
         いたい | itai | it hurts`,
        `あたま が いたい です。 | atama ga itai desu. | My head hurts.
         ねつ が あります。 | netsu ga arimasu. | I have a fever.
         病院 に 行きたい です。 | byouin ni ikitai desu. | I want to go to a hospital.
         くすり を ください。 | kusuri o kudasai. | Medicine, please.
         医者 を よんで ください。 | isha o yonde kudasai. | Please call a doctor.`,
        `ねつ が __。 | I have a fever. | あります, います | Use あります for things that are not alive.
         くすり を __。 | Medicine, please. | ください, です | ください = please give me.`)
    ] },

    /* ------------------------------ CHINESE ------------------------------ */
    zh: { section: LIFE, units: [
      U('zh-m1', 'Family', '妈妈',
        `My family | With close family you can drop 的 (de): 我 妈妈 = my mother. | 这 是 我 妈妈。 | zhè shì wǒ māma. | This is my mother.
         Counting people | 个 (gè) goes between a number and a person. Say 两 (liǎng), not 二, for two of something. | 我 有 两 个 哥哥。 | wǒ yǒu liǎng gè gēge. | I have two older brothers.`,
        `妈妈 | māma | mother
         爸爸 | bàba | father
         哥哥 | gēge | older brother
         姐姐 | jiějie | older sister
         弟弟 | dìdi | younger brother
         妹妹 | mèimei | younger sister
         家 | jiā | family / home
         孩子 | háizi | child`,
        `这 是 我 妈妈。 | zhè shì wǒ māma. | This is my mother.
         我 有 两 个 哥哥。 | wǒ yǒu liǎng gè gēge. | I have two older brothers.
         我 姐姐 住 在 上海。 | wǒ jiějie zhù zài Shànghǎi. | My older sister lives in Shanghai.
         你 有 孩子 吗？ | nǐ yǒu háizi ma? | Do you have children?
         我 家 有 五 个 人。 | wǒ jiā yǒu wǔ gè rén. | There are five people in my family.`,
        `我 有 __ 个 哥哥。 | I have two older brothers. | 两, 二 | Before 个, two is 两.
         你 有 孩子 __？ | Do you have children? | 吗, 个 | 吗 at the end makes a question.`),
      U('zh-m2', 'Weather & feelings', '天气',
        `Very + adjective | Chinese says 很 (hěn) before an adjective instead of “is”: 今天 很 冷. | 今天 很 冷。 | jīntiān hěn lěng. | It is cold today.
         Feelings | The same works for feelings: 我 很 高兴. | 我 很 高兴。 | wǒ hěn gāoxìng. | I am happy.`,
        `天气 | tiānqì | weather
         下雨 | xià yǔ | to rain
         下雪 | xià xuě | to snow
         热 | rè | hot
         冷 | lěng | cold
         高兴 | gāoxìng | happy
         难过 | nánguò | sad
         累 | lèi | tired`,
        `今天 天气 很 好。 | jīntiān tiānqì hěn hǎo. | The weather is good today.
         下雨 了。 | xià yǔ le. | It is raining.
         今天 很 冷。 | jīntiān hěn lěng. | It is cold today.
         我 很 累。 | wǒ hěn lèi. | I am tired.
         她 很 高兴。 | tā hěn gāoxìng. | She is happy.`,
        `今天 __ 冷。 | It is cold today. | 很, 是 | Use 很 before an adjective, not 是.
         下雨 __。 | It is raining. | 了, 吗 | 了 shows that something has started.`),
      U('zh-m3', 'My daily routine', '早上',
        `Time comes first | Say when before what: 我 七点 起床 = I, at seven, get up. | 我 七点 起床。 | wǒ qī diǎn qǐchuáng. | I get up at seven.
         At a place | 在 (zài) + place goes before the action. | 我 在 家 工作。 | wǒ zài jiā gōngzuò. | I work at home.`,
        `早上 | zǎoshang | morning
         晚上 | wǎnshang | evening
         起床 | qǐchuáng | get up
         吃饭 | chīfàn | eat a meal
         喝 | hē | drink
         睡觉 | shuìjiào | sleep
         工作 | gōngzuò | work
         每天 | měitiān | every day`,
        `我 每天 七点 起床。 | wǒ měitiān qī diǎn qǐchuáng. | I get up at seven every day.
         早上 我 喝 咖啡。 | zǎoshang wǒ hē kāfēi. | In the morning I drink coffee.
         我 在 家 工作。 | wǒ zài jiā gōngzuò. | I work at home.
         晚上 我 看 书。 | wǎnshang wǒ kàn shū. | In the evening I read.
         我 十一点 睡觉。 | wǒ shíyī diǎn shuìjiào. | I sleep at eleven.`,
        `我 __ 家 工作。 | I work at home. | 在, 是 | 在 = at a place.
         早上 我 __ 咖啡。 | In the morning I drink coffee. | 喝, 吃 | 喝 = drink, 吃 = eat.`),
      U('zh-m4', 'At the doctor', '医生',
        `It hurts | Body part + 疼 (téng): 我 头 疼. | 我 头 疼。 | wǒ tóu téng. | My head hurts.
         I need | 我 需要 (wǒ xūyào) means I need. | 我 需要 医生。 | wǒ xūyào yīshēng. | I need a doctor.`,
        `医生 | yīshēng | doctor
         医院 | yīyuàn | hospital
         头 | tóu | head
         肚子 | dùzi | belly
         手 | shǒu | hand
         药 | yào | medicine
         发烧 | fāshāo | to have a fever
         疼 | téng | to hurt`,
        `我 头 疼。 | wǒ tóu téng. | My head hurts.
         我 发烧 了。 | wǒ fāshāo le. | I have a fever.
         医院 在 哪里？ | yīyuàn zài nǎlǐ? | Where is the hospital?
         我 需要 医生。 | wǒ xūyào yīshēng. | I need a doctor.
         这 个 药 怎么 吃？ | zhè ge yào zěnme chī? | How do I take this medicine?`,
        `我 头 __。 | My head hurts. | 疼, 药 | 疼 = to hurt.
         医院 __ 哪里？ | Where is the hospital? | 在, 有 | 在 哪里 = where is it?`)
    ] },

    /* ------------------------------ KOREAN ------------------------------ */
    ko: { section: WORLD, units: [
      U('ko-m1', 'Family', '가족',
        `My = 우리 | Koreans often say 우리 (our) for their own family: 우리 엄마 = my mom. | 우리 엄마예요. | uri eommayeyo. | This is my mom.
         Brothers and sisters | The word depends on who is speaking: a woman says 오빠 and 언니, a man says 형 and 누나. | 동생이 있어요. | dongsaengi isseoyo. | I have a younger sibling.`,
        `엄마 | eomma | mom
         아빠 | appa | dad
         언니 | eonni | older sister (a woman says this)
         오빠 | oppa | older brother (a woman says this)
         누나 | nuna | older sister (a man says this)
         형 | hyeong | older brother (a man says this)
         동생 | dongsaeng | younger sibling
         가족 | gajok | family`,
        `우리 엄마예요. | uri eommayeyo. | This is my mom.
         동생이 두 명 있어요. | dongsaengi du myeong isseoyo. | I have two younger siblings.
         우리 아빠는 선생님이에요. | uri appaneun seonsaengnimieyo. | My dad is a teacher.
         가족이 몇 명이에요? | gajogi myeot myeongieyo? | How many people are in your family?
         우리 가족은 서울에 살아요. | uri gajogeun seoure sarayo. | My family lives in Seoul.`,
        `동생이 두 __ 있어요. | I have two younger siblings. | 명, 개 | 명 counts people, 개 counts things.
         우리 가족은 서울__ 살아요. | My family lives in Seoul. | 에, 을 | 에 marks where someone lives.`),
      U('ko-m2', 'Animals & nature', '강아지',
        `I like… | Thing + 이/가 좋아요 means I like it. | 고양이가 좋아요. | goyangiga joayo. | I like cats.
         Counting animals | 마리 counts animals: 한 마리, 두 마리. | 강아지 한 마리 | gangaji han mari | one puppy`,
        `강아지 | gangaji | puppy
         고양이 | goyangi | cat
         새 | sae | bird
         물고기 | mulgogi | fish
         나무 | namu | tree
         꽃 | kkot | flower
         바다 | bada | sea
         산 | san | mountain`,
        `고양이가 좋아요. | goyangiga joayo. | I like cats.
         강아지가 두 마리 있어요. | gangajiga du mari isseoyo. | I have two puppies.
         바다에 가고 싶어요. | badae gago sipeoyo. | I want to go to the sea.
         꽃이 정말 예뻐요. | kkochi jeongmal yeppeoyo. | The flowers are really pretty.
         주말에 산에 가요. | jumare sane gayo. | I go to the mountains on the weekend.`,
        `강아지가 두 __ 있어요. | I have two puppies. | 마리, 명 | 마리 counts animals.
         바다에 가고 __. | I want to go to the sea. | 싶어요, 있어요 | -고 싶어요 = I want to.`),
      U('ko-m3', 'Work & jobs', '회사',
        `What do you do? | 무슨 일 하세요? is the polite way to ask someone’s job. | 무슨 일 하세요? | museun il haseyo? | What do you do for work?
         Working at a place | Place + 에서 일해요 = I work at… | 병원에서 일해요. | byeongwoneseo ilhaeyo. | I work at a hospital.`,
        `회사 | hoesa | company
         회사원 | hoesawon | office worker
         의사 | uisa | doctor
         요리사 | yorisa | cook
         일 | il | work
         회의 | hoeui | meeting
         바빠요 | bappayo | I am busy
         쉬는 날 | swineun nal | day off`,
        `무슨 일 하세요? | museun il haseyo? | What do you do for work?
         저는 회사원이에요. | jeoneun hoesawonieyo. | I am an office worker.
         병원에서 일해요. | byeongwoneseo ilhaeyo. | I work at a hospital.
         오늘 회의가 있어요. | oneul hoeuiga isseoyo. | I have a meeting today.
         요즘 너무 바빠요. | yojeum neomu bappayo. | I am so busy these days.`,
        `병원__ 일해요. | I work at a hospital. | 에서, 을 | 에서 marks where an action happens.
         오늘 회의가 __. | I have a meeting today. | 있어요, 해요 | 있어요 = there is / I have.`)
    ] },

    /* ------------------------------ ARABIC ------------------------------ */
    ar: { section: { title: 'Home, work & nature', blurb: 'Cooking at home, animals and nature, and talking about work.' }, units: [
      U('ar-m1', 'Cooking at home', 'مطبخ',
        `I need | أحتاج إلى means I need. | أحتاج إلى ملح. | aḥtāj ilā milḥ. | I need salt.
         There is | يوجد means there is. | يوجد أرز في المطبخ. | yūjad aruzz fī al-maṭbakh. | There is rice in the kitchen.`,
        `مطبخ | maṭbakh | kitchen
         ملح | milḥ | salt
         سكر | sukkar | sugar
         أرز | aruzz | rice
         زيت | zayt | oil
         بصل | baṣal | onion
         ملعقة | milʿaqa | spoon
         طبق | ṭabaq | plate`,
        `أمي في المطبخ. | ummī fī al-maṭbakh. | My mother is in the kitchen.
         أحتاج إلى ملح. | aḥtāj ilā milḥ. | I need salt.
         أطبخ الأرز اليوم. | aṭbukh al-aruzz al-yawm. | I am cooking rice today.
         أين الملعقة؟ | ayna al-milʿaqa? | Where is the spoon?
         الطعام جاهز. | aṭ-ṭaʿām jāhiz. | The food is ready.`,
        `أمي __ المطبخ. | My mother is in the kitchen. | في, من | في = in.
         أين __؟ | Where is the spoon? | الملعقة, الطبق | الملعقة = the spoon.`),
      U('ar-m2', 'Animals & nature', 'شجرة',
        `Describing | The describing word comes after the thing: قطة صغيرة = a small cat. | قطة صغيرة | qiṭṭa ṣaghīra | a small cat
         I love | أحب means I love or I like. | أحب البحر. | uḥibb al-baḥr. | I love the sea.`,
        `قطة | qiṭṭa | cat
         جمل | jamal | camel
         عصفور | ʿuṣfūr | small bird
         سمك | samak | fish
         شجرة | shajara | tree
         زهرة | zahra | flower
         بحر | baḥr | sea
         قمر | qamar | moon`,
        `أحب البحر. | uḥibb al-baḥr. | I love the sea.
         عندي قطة صغيرة. | ʿindī qiṭṭa ṣaghīra. | I have a small cat.
         الشجرة كبيرة. | ash-shajara kabīra. | The tree is big.
         القمر جميل الليلة. | al-qamar jamīl al-layla. | The moon is beautiful tonight.
         هذه زهرة جميلة. | hādhihi zahra jamīla. | This is a beautiful flower.`,
        `عندي قطة __. | I have a small cat. | صغيرة, صغير | قطة is feminine, so the describing word ends in ة.
         __ البحر. | I love the sea. | أحب, عندي | أحب = I love.`),
      U('ar-m3', 'Work & jobs', 'عمل',
        `What do you do? | ماذا تعمل؟ asks a man’s job; ask a woman ماذا تعملين؟ | ماذا تعمل؟ | mādhā taʿmal? | What do you do for work?
         Jobs for women | Add ة for a woman: معلم → معلمة. | هي معلمة. | hiya muʿallima. | She is a teacher.`,
        `عمل | ʿamal | work
         معلمة | muʿallima | teacher (woman)
         طبيب | ṭabīb | doctor
         مهندس | muhandis | engineer
         طباخ | ṭabbākh | cook
         مكتب | maktab | office
         مشغول | mashghūl | busy
         إجازة | ijāza | holiday`,
        `ماذا تعمل؟ | mādhā taʿmal? | What do you do for work?
         أنا معلمة. | anā muʿallima. | I am a teacher.
         أخي مهندس. | akhī muhandis. | My brother is an engineer.
         أعمل في مكتب. | aʿmal fī maktab. | I work in an office.
         هو مشغول اليوم. | huwa mashghūl al-yawm. | He is busy today.`,
        `أعمل __ مكتب. | I work in an office. | في, إلى | في = in.
         أخي __. | My brother is an engineer. | مهندس, مكتب | مهندس = engineer.`)
    ] },

    /* ------------------------------ SPANISH ------------------------------ */
    es: { section: WORLD, units: [
      U('es-m1', 'Family', 'Mamá',
        `My: mi, mis | Use “mi” for one person and “mis” for more than one. | Mis padres | mees PAH-drehs | my parents
         Mixed groups | A group with at least one man or boy uses the masculine plural: hermanos = brothers, or brothers and sisters. | Tengo dos hermanos. | TEHN-goh dohs ehr-MAH-nohs | I have two siblings.`,
        `la madre | lah MAH-dreh | mother
         el padre | ehl PAH-dreh | father
         el hermano | ehl ehr-MAH-noh | brother
         la hermana | lah ehr-MAH-nah | sister
         el hijo | ehl EE-hoh | son
         la hija | lah EE-hah | daughter
         la familia | lah fah-MEE-lyah | family
         los abuelos | lohs ah-BWEH-lohs | grandparents`,
        `Esta es mi madre. | EHS-tah ehs mee MAH-dreh | This is my mother.
         Tengo una hermana. | TEHN-goh OO-nah ehr-MAH-nah | I have a sister.
         Mis abuelos viven en México. | mees ah-BWEH-lohs BEE-behn ehn MEH-hee-koh | My grandparents live in Mexico.
         ¿Tienes hijos? | TYEH-nehs EE-hohs? | Do you have children?
         Mi familia es grande. | mee fah-MEE-lyah ehs GRAHN-deh | My family is big.`,
        `__ abuelos viven en México. | My grandparents live in Mexico. | Mis, Mi | Abuelos is plural, so use mis.
         Tengo __ hermana. | I have a sister. | una, un | Hermana is feminine: una.`),
      U('es-m2', 'Animals & nature', 'Perro',
        `I like | “Me gusta” + one thing, “me gustan” + several things. | Me gustan los gatos. | meh GOOS-tahn lohs GAH-tohs | I like cats.
         There is | “Hay” means both there is and there are. | Hay muchos árboles. | eye MOO-chohs AHR-boh-lehs | There are many trees.`,
        `el perro | ehl PEH-rroh | dog
         el gato | ehl GAH-toh | cat
         el pájaro | ehl PAH-hah-roh | bird
         el pez | ehl PEHS | fish
         el árbol | ehl AHR-bohl | tree
         la flor | lah FLOHR | flower
         el mar | ehl MAHR | sea
         la montaña | lah mohn-TAH-nyah | mountain`,
        `Me gustan los gatos. | meh GOOS-tahn lohs GAH-tohs | I like cats.
         Mi perro es muy grande. | mee PEH-rroh ehs mooy GRAHN-deh | My dog is very big.
         Hay muchos árboles aquí. | eye MOO-chohs AHR-boh-lehs ah-KEE | There are many trees here.
         Quiero ver el mar. | KYEH-roh behr ehl MAHR | I want to see the sea.
         Las flores son bonitas. | lahs FLOH-rehs sohn boh-NEE-tahs | The flowers are pretty.`,
        `Me __ los gatos. | I like cats. | gustan, gusta | Several things: me gustan.
         __ muchos árboles aquí. | There are many trees here. | Hay, Es | Hay = there is / there are.`),
      U('es-m3', 'Work & jobs', 'Trabajo',
        `What do you do? | “¿En qué trabajas?” asks about someone’s job. | ¿En qué trabajas? | ehn keh trah-BAH-hahs? | What do you do for work?
         No “a” with jobs | Spanish drops the little word: soy médico = I am a doctor. | Soy profesora. | soy proh-feh-SOH-rah | I am a teacher.`,
        `el trabajo | ehl trah-BAH-hoh | work
         la oficina | lah oh-fee-SEE-nah | office
         el médico | ehl MEH-dee-koh | doctor
         la profesora | lah proh-feh-SOH-rah | teacher (woman)
         el cocinero | ehl koh-see-NEH-roh | cook
         la reunión | lah reh-oo-NYOHN | meeting
         ocupado | oh-koo-PAH-doh | busy
         las vacaciones | lahs bah-kah-SYOH-nehs | holidays`,
        `¿En qué trabajas? | ehn keh trah-BAH-hahs? | What do you do for work?
         Soy profesora. | soy proh-feh-SOH-rah | I am a teacher.
         Trabajo en una oficina. | trah-BAH-hoh ehn OO-nah oh-fee-SEE-nah | I work in an office.
         Hoy tengo una reunión. | oy TEHN-goh OO-nah reh-oo-NYOHN | Today I have a meeting.
         Mi hermano está ocupado. | mee ehr-MAH-noh ehs-TAH oh-koo-PAH-doh | My brother is busy.`,
        `Trabajo __ una oficina. | I work in an office. | en, de | En = in or at.
         Mi hermano __ ocupado. | My brother is busy. | está, es | Busy is a state right now, so use está.`)
    ] },

    /* ------------------------------ ENGLISH (from Bangla) ------------------------------ */
    en: { section: { title: 'ঘর, কাজ ও আবহাওয়া', blurb: 'রান্নাঘর, আবহাওয়া আর কাজ নিয়ে সহজ কথা।' }, units: [
      U('en-m1', 'রান্নাঘরে', 'Rice',
        `I need | I need মানে আমার লাগবে। পরে যা লাগবে সেটা বলুন। | I need salt. | আই নিড সল্ট। | আমার লবণ লাগবে।
         আছে বোঝাতে There is | একটা কিছু আছে বোঝাতে There is, একের বেশি হলে There are। | There is rice. | দেয়ার ইজ রাইস। | ভাত আছে।`,
        `rice | রাইস | ভাত
         salt | সল্ট | লবণ
         sugar | শুগার | চিনি
         oil | অয়েল | তেল
         onion | অনিয়ন | পেঁয়াজ
         spoon | স্পুন | চামচ
         plate | প্লেট | থালা
         kitchen | কিচেন | রান্নাঘর`,
        `I need salt. | আই নিড সল্ট। | আমার লবণ লাগবে।
         I am cooking rice. | আই অ্যাম কুকিং রাইস। | আমি ভাত রান্না করছি।
         Where is the spoon? | হোয়্যার ইজ দ্য স্পুন? | চামচটা কোথায়?
         The food is ready. | দ্য ফুড ইজ রেডি। | খাবার তৈরি।
         There is no sugar. | দেয়ার ইজ নো শুগার। | চিনি নেই।`,
        `I __ salt. | আমার লবণ লাগবে। | need, cook | need মানে লাগবে।
         The food __ ready. | খাবার তৈরি। | is, are | food একটা জিনিস, তাই is।`),
      U('en-m2', 'আবহাওয়া', 'Sunny',
        `It is দিয়ে আবহাওয়া | আবহাওয়ার কথা It is দিয়ে শুরু হয়: It is hot। | It is hot today. | ইট ইজ হট টুডে। | আজ গরম।
         বৃষ্টি হচ্ছে | এখন হচ্ছে বোঝাতে শেষে -ing: It is raining। | It is raining. | ইট ইজ রেইনিং। | বৃষ্টি হচ্ছে।`,
        `sun | সান | সূর্য
         wind | উইন্ড | বাতাস
         cloud | ক্লাউড | মেঘ
         hot | হট | গরম
         cold | কোল্ড | ঠান্ডা
         umbrella | আমব্রেলা | ছাতা
         summer | সামার | গ্রীষ্মকাল
         winter | উইন্টার | শীতকাল`,
        `It is very hot today. | ইট ইজ ভেরি হট টুডে। | আজ খুব গরম।
         It is raining. | ইট ইজ রেইনিং। | বৃষ্টি হচ্ছে।
         Take an umbrella. | টেক অ্যান আমব্রেলা। | একটা ছাতা নিন।
         I like winter. | আই লাইক উইন্টার। | আমার শীতকাল ভালো লাগে।
         How is the weather? | হাউ ইজ দ্য ওয়েদার? | আবহাওয়া কেমন?`,
        `It is __. | বৃষ্টি হচ্ছে। | raining, rain | এখন হচ্ছে, তাই -ing।
         Take __ umbrella. | একটা ছাতা নিন। | an, a | স্বরধ্বনির আগে an বসে।`),
      U('en-m3', 'কাজ ও পেশা', 'Work',
        `পেশার কথা | নিজের পেশা বলতে I am a … বলুন। | I am a teacher. | আই অ্যাম আ টিচার। | আমি একজন শিক্ষক।
         He works, she works | he বা she হলে কাজের শব্দের শেষে s বসে। | She works here. | শি ওয়ার্কস হিয়ার। | তিনি এখানে কাজ করেন।`,
        `job | জব | চাকরি
         office | অফিস | অফিস, দপ্তর
         driver | ড্রাইভার | গাড়িচালক
         cook | কুক | রাঁধুনি
         farmer | ফার্মার | কৃষক
         busy | বিজি | ব্যস্ত
         meeting | মিটিং | সভা
         holiday | হলিডে | ছুটির দিন`,
        `What is your job? | হোয়াট ইজ ইওর জব? | আপনার পেশা কী?
         My son is a driver. | মাই সান ইজ আ ড্রাইভার। | আমার ছেলে গাড়িচালক।
         She works in an office. | শি ওয়ার্কস ইন অ্যান অফিস। | তিনি অফিসে কাজ করেন।
         I am busy today. | আই অ্যাম বিজি টুডে। | আমি আজ ব্যস্ত।
         Tomorrow is a holiday. | টুমরো ইজ আ হলিডে। | কাল ছুটির দিন।`,
        `She __ in an office. | তিনি অফিসে কাজ করেন। | works, work | she এর সাথে works।
         My son is __ driver. | আমার ছেলে গাড়িচালক। | a, an | ব্যঞ্জনধ্বনির আগে a বসে।`)
    ] }
  };

  /* Decoy words in the English blanks: how they sound. */
  window.MORE_ROM_EN = { cook: 'কুক', are: 'আর', rain: 'রেইন', a: 'আ', an: 'অ্যান', work: 'ওয়ার্ক', works: 'ওয়ার্কস', raining: 'রেইনিং', need: 'নিড', is: 'ইজ' };

  /* ------------------------------ STORIES ------------------------------ */
  const story = (title, lines, qs) => ({ title, lines: rows(lines).map(([w, t, r, en]) => [+w, t, r, en]), qs: rows(qs).map(([q, o]) => { const a = o.split(',').map(x => x.trim()); return [q, a, a[0]]; }) });
  window.MORE_STORIES = {
    'fr-m1': story('The family photo', `0 | C’est ta famille ? | seh tah fah-MEE-yuh | Is this your family?
      1 | Oui. C’est ma mère et c’est mon père. | WEE. seh mah MEHR ay seh mohn PEHR | Yes. This is my mother and this is my father.
      0 | Et elle, c’est ta sœur ? | ay EL, seh tah SUHR | And her, is she your sister?
      1 | Non, c’est ma fille ! | NOHN, seh mah FEE-yuh | No, she is my daughter!
      0 | Elle est très grande ! | el eh treh GRAHND | She is very tall!`,
      `Who is the girl in the photo? | Her daughter, Her sister, Her mother
       What are they looking at? | A family photo, A menu, A map`),
    'de-m1': story('The family photo', `0 | Ist das deine Familie? | ist dahs DY-neh fah-MEEL-yeh | Is that your family?
      1 | Ja. Das ist meine Mutter und das ist mein Vater. | YAH. dahs ist MY-neh MOO-ter oont dahs ist mine FAH-ter | Yes. This is my mother and this is my father.
      0 | Und sie? Ist sie deine Schwester? | oont ZEE? ist zee DY-neh SHVES-ter | And her? Is she your sister?
      1 | Nein, sie ist meine Tochter! | NINE, zee ist MY-neh TOKH-ter | No, she is my daughter!
      0 | Sie ist sehr groß! | zee ist zair GROHS | She is very tall!`,
      `Who is the girl in the photo? | Her daughter, Her sister, Her mother
       What are they looking at? | A family photo, A menu, A map`),
    'ja-m2': story('A cold, rainy day', `0 | 今日 は 寒い です ね。 | kyou wa samui desu ne. | It is cold today, isn’t it?
      1 | はい、とても 寒い です。 | hai, totemo samui desu. | Yes, it is very cold.
      0 | あ、雨 が ふって います。 | a, ame ga futte imasu. | Oh, it is raining.
      1 | お茶 を 飲みます か？ | ocha o nomimasu ka? | Shall we drink some tea?
      0 | はい、うれしい です！ | hai, ureshii desu! | Yes, that makes me happy!`,
      `How is the weather? | Cold and rainy, Hot and sunny, Snowy
       What will they drink? | Tea, Coffee, Water`),
    'zh-m2': story('A cold, rainy day', `0 | 今天 很 冷。 | jīntiān hěn lěng. | It is cold today.
      1 | 是 的，很 冷。 | shì de, hěn lěng. | Yes, very cold.
      0 | 啊，下雨 了。 | a, xià yǔ le. | Oh, it is raining.
      1 | 你 要 喝 茶 吗？ | nǐ yào hē chá ma? | Do you want to drink tea?
      0 | 好，谢谢！ | hǎo, xièxie! | OK, thank you!`,
      `How is the weather? | Cold and rainy, Hot and sunny, Snowy
       What will they drink? | Tea, Coffee, Water`),
    'en-m2': story('ছাতাটা কোথায়?', `0 | Is it raining? | ইজ ইট রেইনিং? | বৃষ্টি হচ্ছে?
      1 | Yes. Take an umbrella. | ইয়েস। টেক অ্যান আমব্রেলা। | হ্যাঁ। একটা ছাতা নিন।
      0 | Where is my umbrella? | হোয়্যার ইজ মাই আমব্রেলা? | আমার ছাতা কোথায়?
      1 | It is in the kitchen. | ইট ইজ ইন দ্য কিচেন। | রান্নাঘরে।
      0 | Thank you! | থ্যাংক ইউ! | ধন্যবাদ!`,
      `আবহাওয়া কেমন? | বৃষ্টি হচ্ছে, খুব গরম, তুষার পড়ছে
       ছাতাটা কোথায়? | রান্নাঘরে, অফিসে, গাড়িতে`)
  };

  /* ------------------------------ Bangla for the new Arabic chapters ------------------------------ */
  const bnAr = {
    'Home, work & nature': 'ঘর, কাজ ও প্রকৃতি', 'Cooking at home, animals and nature, and talking about work.': 'ঘরের রান্না, প্রাণী ও প্রকৃতি, আর কাজের কথা।',
    'Cooking at home': 'ঘরের রান্না', 'Animals & nature': 'প্রাণী ও প্রকৃতি', 'Work & jobs': 'কাজ ও পেশা',
    'I need': 'আমার লাগবে', 'أحتاج إلى means I need.': 'أحتاج إلى মানে আমার লাগবে।', 'I need salt.': 'আমার লবণ লাগবে।',
    'There is': 'আছে', 'يوجد means there is.': 'يوجد মানে আছে।', 'There is rice in the kitchen.': 'রান্নাঘরে চাল আছে।',
    'kitchen': 'রান্নাঘর', 'salt': 'লবণ', 'sugar': 'চিনি', 'rice': 'ভাত, চাল', 'oil': 'তেল', 'onion': 'পেঁয়াজ', 'spoon': 'চামচ', 'plate': 'থালা',
    'My mother is in the kitchen.': 'আমার মা রান্নাঘরে।', 'I am cooking rice today.': 'আমি আজ ভাত রান্না করছি।', 'Where is the spoon?': 'চামচটা কোথায়?', 'The food is ready.': 'খাবার তৈরি।',
    'في = in.': 'في মানে ভেতরে, -তে।', 'الملعقة = the spoon.': 'الملعقة মানে চামচটা।',
    'Describing': 'বর্ণনা করা', 'The describing word comes after the thing: قطة صغيرة = a small cat.': 'আগে জিনিস, পরে তার বর্ণনা: قطة صغيرة = ছোট বিড়াল।', 'a small cat': 'ছোট বিড়াল',
    'I love': 'আমি ভালোবাসি', 'أحب means I love or I like.': 'أحب মানে আমি ভালোবাসি বা আমার ভালো লাগে।', 'I love the sea.': 'আমি সমুদ্র ভালোবাসি।',
    'cat': 'বিড়াল', 'camel': 'উট', 'small bird': 'ছোট পাখি', 'fish': 'মাছ', 'tree': 'গাছ', 'flower': 'ফুল', 'sea': 'সমুদ্র', 'moon': 'চাঁদ',
    'I have a small cat.': 'আমার একটা ছোট বিড়াল আছে।', 'The tree is big.': 'গাছটা বড়।', 'The moon is beautiful tonight.': 'আজ রাতের চাঁদটা সুন্দর।', 'This is a beautiful flower.': 'এটা একটা সুন্দর ফুল।',
    'قطة is feminine, so the describing word ends in ة.': 'قطة স্ত্রীলিঙ্গ, তাই বর্ণনার শব্দের শেষে ة বসে।', 'أحب = I love.': 'أحب মানে আমি ভালোবাসি।',
    'What do you do?': 'আপনি কী করেন?', 'ماذا تعمل؟ asks a man’s job; ask a woman ماذا تعملين؟': 'পুরুষকে পেশা জিজ্ঞেস করতে ماذا تعمل؟ আর নারীকে ماذا تعملين؟ বলুন।', 'What do you do for work?': 'আপনার পেশা কী?',
    'Jobs for women': 'নারীর পেশা', 'Add ة for a woman: معلم → معلمة.': 'নারী হলে শেষে ة বসে: معلم → معلمة।', 'She is a teacher.': 'তিনি শিক্ষিকা।',
    'work': 'কাজ', 'teacher (woman)': 'শিক্ষিকা', 'doctor': 'ডাক্তার', 'engineer': 'ইঞ্জিনিয়ার', 'cook': 'রাঁধুনি', 'office': 'অফিস', 'busy': 'ব্যস্ত', 'holiday': 'ছুটি',
    'I am a teacher.': 'আমি শিক্ষিকা।', 'My brother is an engineer.': 'আমার ভাই ইঞ্জিনিয়ার।', 'I work in an office.': 'আমি অফিসে কাজ করি।', 'He is busy today.': 'তিনি আজ ব্যস্ত।', 'مهندس = engineer.': 'مهندس মানে ইঞ্জিনিয়ার।'
  };
  if (window.BN_AR) for (const k in bnAr) if (!(k in window.BN_AR)) window.BN_AR[k] = bnAr[k];   // never replace a translation that is already there
})();
