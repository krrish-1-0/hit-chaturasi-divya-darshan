// Shri Hit Chaturasi (Chaurasi) Ji - Complete 84 Padas
// Composed by Shri Hit Harivansh Mahaprabhu Ji
// Source: Radhavallabh Sampradaya tradition and published texts

export interface PadasData {
  id: number;
  firstLine: string;
  text: string;
  meaningHindi: string;
  meaningEnglish: string;
  theme: string;
  image?: string;
  colorTheme: "peacock" | "lotus" | "sunrise" | "midnight" | "golden" | "twilight" | "blossom" | "river";
}

export interface IntroSlide {
  type: "cover" | "intro" | "mangalacharan" | "falstuti" | "raagsankhya" | "jaykara";
  title: string;
  subtitle?: string;
  content?: string[];
  hindiContent?: string[];
  image?: string;
}

export const introSlides: IntroSlide[] = [
  {
    type: "cover",
    title: "श्री हित चौरासी जी",
    subtitle: "Shri Hit Chaturasi Ji - 84 Divine Verses of Prema Bhakti",
    content: [
      "Composed by Shri Hit Harivansh Mahaprabhu Ji",
      "Founder of the Radhavallabh Sampradaya, Vrindavan",
      "A sacred ocean of Radha-Krishna divine love"
    ],
    image: "/images/radha-krishna-cover.jpg"
  },
  {
    type: "intro",
    title: "About Shri Hit Harivansh Mahaprabhu Ji",
    content: [
      "Shri Hit Harivansh Chandra Mahaprabhu (c. 1502-1552 CE) was a 16th-century Hindu saint, poet and mystic from northern India.",
      "He is revered as the founder of the Radhavallabh Sampradaya, a Vaishnava devotional tradition centered in Vrindavan.",
      "Born in Baad village near Mathura into a Gaur Brahmin family, he is venerated as the Vanshi Avatar (incarnation of Krishna's flute).",
      "At age 32, following a divine command from Shri Radha, he arrived in Vrindavan and established the worship of Shri Radhavallabh Lal.",
      "His doctrine emphasized 'Radha naam mahima' and prema-bhakti (divine love) as the supreme path."
    ],
    hindiContent: [
      "श्री हित हरिवंश चंद्र महाप्रभु जी १६वीं शताब्दी के हिंदू संत, कवि और रहस्यवादी थे।",
      "उन्होंने राधावल्लभ सम्प्रदाय की स्थापना की, जो वृन्दावन में केंद्रित एक वैष्णव भक्ति परंपरा है।",
      "उन्हें वंशी अवतार - श्री कृष्ण की बांसुरी का अवतार माना जाता है।",
      "श्री राधा के दिव्य आदेश पर ३२ वर्ष की आयु में वे वृन्दावन आए और श्री राधावल्लभ लाल की स्थापना की।",
      "उनका मार्ग प्रेम-भक्ति और राधा नाम की महिमा पर आधारित है।"
    ],
    image: "/images/harivansh-mahaprabhu.jpg"
  },
  {
    type: "intro",
    title: "Radhavallabh Sampradaya",
    content: [
      "The Radhavallabh Sampradaya was founded in 1535 in Vrindavan by Shri Hit Harivansh Mahaprabhu.",
      "It is a unique tradition that emphasizes Radha as the Supreme Being and the highest object of devotion.",
      "The sampradaya introduced Ashtayam Seva (eightfold daily worship) and Utsavik Seva (seasonal festivals).",
      "It also originated Samaj Gayan - the congregational singing of Rasa Lila in specific ragas.",
      "The central scripture is Shri Hit Chaturasi, composed of 84 padas soaked in prema-rasa."
    ],
    hindiContent: [
      "राधावल्लभ सम्प्रदाय की स्थापना वर्ष १५३५ में श्री हित हरिवंश महाप्रभु जी ने वृन्दावन में की।",
      "यह एक अद्वितीय परंपरा है जो राधा को परम तत्व और भक्ति की सर्वोच्च वस्तु मानती है।",
      "अष्टयाम सेवा और उत्सविक सेवा इस परंपरा की विशेषताएँ हैं।",
      "समाज गायन - रास लीला के रागों में सामूहिक गायन - की भी इसी परंपरा से शुरुआत हुई।",
      "इस सम्प्रदाय का मूल ग्रंथ 'श्री हित चौरासी' है जो ८४ प्रेमरसमय पदों से बना है।"
    ],
    image: "/images/radhavallabh-deity.jpg"
  },
  {
    type: "intro",
    title: "Significance of Shri Hit Chaturasi Ji",
    content: [
      "Shri Hit Chaturasi Ji is a garland of 84 divine pads (verses) describing the intimate pastimes of Shri Radha-Krishna.",
      "These verses are not mere poetry - they are a complete sadhana (spiritual practice) of prema-bhakti.",
      "The text depicts the nitya nikunj lilas - eternal pastimes in the private groves of Vrindavan.",
      "Regular recitation is said to grant the vision of the Divine Couple and liberation from material existence.",
      "Each pada is set to specific ragas and is sung in temples and homes with deep devotion."
    ],
    hindiContent: [
      "श्री हित चौरासी जी श्री राधा-कृष्ण की अंतरंग लीलाओं का वर्णन करते हुए ८४ दिव्य पदों की माला है।",
      "ये पद केवल कविता नहीं, अपितु प्रेम-भक्ति की एक पूर्ण साधना है।",
      "इसमें नित्य निकुंज लीलाओं का रसात्मक चित्रण है।",
      "नियमित पाठ से जुगल सरकार के दर्शन और भौतिक बंधन से मुक्ति मिलती है।",
      "प्रत्येक पद विशिष्ट राग में निर्धारित है और मंदिरों तथा घरों में गाया जाता है।"
    ],
    image: "/images/nikunj-bower.jpg"
  },
  {
    type: "mangalacharan",
    title: "मंगलाचरण",
    subtitle: "Mangalacharan - Auspicious Invocation",
    content: [
      "premanodotpulakita gātrau, vidyuddhārādhara-sama-kāntiḥ",
      "rādhā-kṛṣṇau manasi dadhānaṃ, vandehaṃ śrīhita-harivaṃśam"
    ],
    hindiContent: [
      "प्रेमानन्दोत्पुलकित गात्रौ, विद्युद्धाराधर सम कान्तिः",
      "राधा कृष्णौ मनसि दधानं, वन्देहं श्रीहित हरिवंशम्",
      "",
      "अर्थ: जिनके शरीर में प्रेमानंद से रोमांच हो रहा है, जिनके ओठ विद्युत की तरह चमकीले हैं, और जिनके मन में राधा-कृष्ण निवास करते हैं - ऐसे श्री हित हरिवंश को मैं नमन करता हूँ।"
    ],
    image: "/images/peacock-flute.jpg"
  }
];

export const closingSlides: IntroSlide[] = [
  {
    type: "falstuti",
    title: "फल स्तुति",
    subtitle: "Fal Stuti - Glories of Recitation",
    content: [
      "bhava-jala-nidhi kau nāva, kāma-pāvaka kau pānī",
      "prem-bhakti kau mūla, moda maṅgala sukh-dānī",
      "nigama-sāra siddhānta, santa viśrāma madhura vara",
      "rasikan kau rasa-sāra, sakala akṣara rasa kau ghara",
      "chaurāsī harivaṃśa kṛta, paḍhai-sunai niśi-bhora",
      "chhūṭai-chaurāsī bhramana teṃ, nirakhai yugala kiśora"
    ],
    hindiContent: [
      "भव-जल-निधि कौ नाव, काम पावक कौ पानी |",
      "प्रेम-भक्ति कौ मूल, मोद मंगल सुखदानी ||",
      "निगम सार सिद्धांत, संत बिश्राम मधुर वर |",
      "रसिकनि कौ रस-सार, सकल अक्षर रस कौ घर ||",
      "चौरासी श्रीहित हरिवंश कृत, पढ़ै सुनै निशि-भोर |",
      "छूटै-चौरासी भ्रमनि तें, निरखै जुगल किशोर ||",
      "",
      "अर्थ: यह संसार-सागर की नाव, कामाग्नि को शीतल करने वाली जलराशि, प्रेम-भक्ति का मूल और आनंद-मंगल-सुख का दाता है। संतों का विश्राम स्थल और रसिकों के लिए रस का सार घर है। जो इसे रात-दिन पढ़ते-सुनते हैं, उन्हें जुगल किशोर के दर्शन प्राप्त होते हैं।"
    ],
    image: "/images/yamuna-ghat.jpg"
  },
  {
    type: "raagsankhya",
    title: "राग संख्या",
    subtitle: "Raag Sankhya - Distribution of Ragas",
    content: [
      "chhah pad vibhās māñjh, sāt haiṃ vilāval meṃ,",
      "toḍī meṃ catur, āsāvarī meṃ dvai bane",
      "sapt haiṃ dhanāśrī meṃ, jugala basanta keli,",
      "devagandhār pañc-doi, rasa saṃ sane",
      "sāraṅg meṃ ṣoḍas haiṃ, cār hī mālār, ek-",
      "gaud meṃ suhāyau, nav gauree rasa meṃ bhane",
      "ṣaṭ kalyāṇa, nidhi, kānharē, kēdārē, vēda",
      "vānī hitajū kī sab, caudah rāga meṃ gane"
    ],
    hindiContent: [
      "छह पद विभास माँझ, सात हैं विलावल में,",
      "तोड़ी में चतुर, आसावरी में द्वै बने |",
      "सप्त हैं धनाश्री में, जुगल बसंत केली,",
      "देवगंधार पंच-दोई, रस सौं सने |",
      "सारंग में षोडस हैं, चार ही मलार, एक-",
      "गौड़ में सुहायौ, नव गौरी रस में भने |",
      "षट् कल्याण, निधि, कान्हरे, केदारे, वेद |",
      "वाणी हितजू की सब, चौदह राग में गने ||",
      "",
      "अर्थ: श्री हित चौरासी जी के पद चौदह रागों में गाए जाते हैं - विभास, माँझ, विलावल, तोड़ी, आसावरी, धनाश्री, बसंत, गौरी, कल्याण, निधि, कान्हड़ा, केदारा, वेद और सारंग।"
    ],
    image: "/images/peacock-flute.jpg"
  },
  {
    type: "jaykara",
    title: "जयकारा",
    subtitle: "Jaykara - Victorious Salutations",
    content: [
      "śrī lalitā jū kī jaya",
      "śrī viśākhā jū kī jaya",
      "śrī campakalatā jū kī jaya",
      "śrī citrā jū kī jaya",
      "śrī tuṅgavidyā jū kī jaya",
      "śrī indulekhā jū kī jaya",
      "śrī raṅgadevī jū kī jaya",
      "śrī sudevī jū kī jaya",
      "samasta sahacarī vṛnda kī jaya"
    ],
    hindiContent: [
      "श्री ललिता जू की जय",
      "श्री विशाखा जू की जय",
      "श्री चंपकलता जू की जय",
      "श्री चित्रा जू की जय",
      "श्री तुंगविद्या जू की जय",
      "श्री इंदुलेखा जू की जय",
      "श्री रंगदेवी जू की जय",
      "श्री सुदेवी जू की जय",
      "समस्त सहचरी वृन्द की जय"
    ],
    image: "/images/radha-sakhi.jpg"
  }
];

export const padas: PadasData[] = [
  {
    id: 1,
    firstLine: "जोई-जोई प्यारौ करै सोई मोहि भावै",
    text: `जोई-जोई प्यारौ करै सोई मोहि भावै,
भावै मोहि जोई सोई-सोई करै प्यारे ।
मोकों तो भावती ठौर प्यारे के नैंनन में,
प्यारौ भयौ चाहै मेरे नैंनन के तारे ।।
मेरे तन मन प्राण हूँ ते प्रीतम प्रिय,
अपने कोटिक प्राण प्रीतम मोंसों हारे ।
जय श्रीहित हरिवंश हंस-हंसिनी साँवल-गौर,
कहौ कौन करै जल-तरंगनी न्यारे`,
    meaningHindi: "जो कोई मुझसे प्रेम करे, वही मुझे प्रिय है। मेरे प्रियतम के नेत्रों में मुझे सबसे अधिक सुहाती ठौर मिलती है। मेरे तन-मन-प्राण में मेरे प्रीतम ही बसे हैं, और उन्होंने अपने करोड़ों प्राण मुझ पर न्योछावर कर दिए हैं।",
    meaningEnglish: "Whoever loves me is dear to me. I find the most beloved place in the eyes of my beloved. My beloved resides in my body, mind and soul, and He has surrendered countless lives for me.",
    theme: "Prema-sambandh - The Bond of Divine Love",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "midnight"
  },
  {
    id: 2,
    firstLine: "प्यारे बोली भामिनी आजु नीकी जामिनी",
    text: `प्यारे बोली भामिनी आजु नीकी जामिनी,
भेंट नवीन मेघ सों दामिनी ।
मोहन रसिक-राइरी माई,
तासौं जु-मान करै, ऐसी कौन कामिनी ।
(जै श्री) हित हरिवंश श्रवण सुनत प्यारी,
राधिका रवन सों मिली गज-गामिनी`,
    meaningHindi: "प्रियतम ने कहा - हे भामिनी! आज की रात बड़ी सुंदर है, मानो नए मेघ से विद्युत मिली हो। हे मोहन! रसिक-राज की माई (राधा) से जो मान करे, ऐसी सुंदरी कौन है? राधिका के रवन (गान) से मिली गज-गामिनी की बातें सुनकर हरिवंश जी मग्न हो जाते हैं।",
    meaningEnglish: "The beloved said: O beautiful one! Tonight is so lovely, as if lightning has met a fresh cloud. O Mohan! Who is that beauty who can display such pride before the king of rasiks? Hearing this, Hit Harivansh is absorbed in Radhika's melodious voice, graceful like an elephant's gait.",
    theme: "Nisha-vihar - Night Pastimes",
    colorTheme: "twilight"
  },
  {
    id: 3,
    firstLine: "प्रात समय दोऊ रस लंपट",
    text: `प्रात समय दोऊ रस लंपट,
सूरत-जुद्ध जय-जुत अति फूल ।
श्रम वारिज घनविन्दु वदन पर,
भूषण अंगहि अंग विकूल ।।
कछु रह्यौ तिलक शिथिल अलकावलि,
वदन कमल मानौं अलि भूल ।
(जै श्री) हित हरिवंश मदन-रंग रँगि रहे,
नैंन बैंन कटि शिथिल दुकूल`,
    meaningHindi: "प्रातःकाल दोनों प्रेमी रस में लीन हैं। उनका सूरत-युद्ध इतना फलित हुआ कि मानो जय-पराजय का भेद मिट गया हो। वदन पर पसीने की बूंदें हैं, अंग-अंग के आभूषण बिखरे हुए हैं। तिलक और लटें लटक रही हैं, कमल-मुख मधु-माखी मदहोश हो रही है। हरिवंश जी कहते हैं - मदन के रंग में रंगे हुए ये नैन, बैन और कटि पर लटकी वस्त्र सब मोहित कर रहे हैं।",
    meaningEnglish: "At dawn, both lovers are immersed in rasa. Their battle of love has blossomed so fully that victory and defeat have merged. Drops of perspiration adorn their faces, ornaments are scattered, tilak and locks are loosened. The lotus-face seems intoxicated like a bee. Hit Harivansh says: the eyes, words, and loosened garments all appear colored by Cupid's hues.",
    theme: "Pratah-lila - Morning Pastimes",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 4,
    firstLine: "आजु तौ जुवति तेरौ, वदन आनन्द भरयौ",
    text: `आजु तौ जुवति तेरौ, वदन आनन्द भरयौ,
पिय के संगम के सूचत सुख चैंन ।
आलस-वलित बोल, सुरंग रँगे कपोल,
विथकित अरुण उनींदे दोऊ नैंन ॥
रुचिर तिलक-लेश, किरत कुसुम-केश,
सिर सीमंत भूषित मानौं तैं न ।
करुणाकर उदार, राखत कछु न सार,
दसन-वसन लागत जब देंन ॥
काहे कौं दुरत भीरु, पलटे प्रीतम चीर,
बस किये श्याम सिखै सत मैंन ।
गलित उरसि माल, सिथिल किंकिनी जाल,
(जै श्री) हित हरिवंश लता-गृह सैंन`,
    meaningHindi: "आज हे युवती! तेरा वदन आनंद से भरा हुआ है, जो प्रियतम के संगम के सुख और चैन को सूचित कर रहा है। आलस से लिप्त बोल, रंगे हुए कपोल, और लाल उनींदे नेत्र मदमाते दिख रहे हैं। सुंदर तिलक, कुसुम-केश और सिर पर सीमंत - मानो सब कुछ तुझीं में समा गया हो। हे करुणाकर! तू इतना उदार है कि कुछ भी नहीं रखता। श्याम के वश में होकर तूने सत्य मैन (मोतियों) को सिखा दिया।",
    meaningEnglish: "Today, O young one, your face is filled with bliss, revealing the peace and joy of union with the beloved. Your sleepy words, colored cheeks, and reddish drowsy eyes speak of love. Beautiful tilak, flower-adorned hair, and sindoor on the head - all seem merged in you. O ocean of mercy! You are so generous that you hide nothing. Captivated by Shyam, you have taught the true pearls (of love).",
    theme: "Varnan of Radha's beauty after union",
    colorTheme: "golden"
  },
  {
    id: 5,
    firstLine: "आजु प्रभात लता-मंदिर में",
    text: `आजु प्रभात लता-मंदिर में,
सुख बरसत अति हरषि युगल वर ।
गौर श्याम अभिराम रंगभरे,
लटकि-लटकि पग धरत अवनि पर ॥
कुच-कुमकुम रंजित मालावलि,
सुरत नाथ श्रीश्याम धाम घर ।
प्रिया प्रेम के अंक अलंकृत,
चित्रित चतुर-शिरोमणि निजकर ॥
दम्पति अति अनुराग मुदित कल,
गान करत मन हरत परस्पर ।
(जैश्री) हित हरिवंश प्रशंस-परायण,
गायन अलि सुर देत मधुर तर`,
    meaningHindi: "आज प्रभात में लता-मंदिर (निकुंज) में सुख बरस रहा है और युगल-वर अत्यंत हर्षित हैं। गौर-श्याम दोनों रंग में भरे हुए लटकते-लटकते चल रहे हैं। कुचों के कुमकुम से रंजित माला श्री श्याम के गले की शोभा बढ़ा रही है। प्रिया प्रेम के चिह्नों से अलंकृत हैं, और चतुर-शिरोमणि ने अपने करों से चित्रित कर दिया है। दोनों दम्पति परस्पर गीत गाते हुए एक-दूसरे का मन हर रहे हैं।",
    meaningEnglish: "This morning in the bower-temple, bliss rains down and the divine couple is overjoyed. Gaur (Radha) and Shyam, filled with color, walk with swaying steps. A garland dyed with kumkum from her breasts adorns Shyam. The beloved is decorated with marks of love, painted by the crown jewel of clever ones. The couple sings joyfully, each captivating the other's heart.",
    theme: "Prabhat vihar in Nikunj",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 6,
    firstLine: "कौन चतुर जुवती प्रिया",
    text: `।।6।। ( राग विभास ) कौन चतुर जुवती प्रिया,
जाहि मिलन लाल चोर है रैन ।
दुरवत क्यों अब दूरै सुनि प्यारे,
रंग में गहले चैन में नैन ।।
उर नख चंद विराने पट,
अटपटे से बैन ।
(जै श्री) हित हरिवंश रसिक राधापति, प्रमथीत मैन`,
    meaningHindi: "कौन सी चतुर युवती है प्रिये, जिसके मिलन के लिए लाल (कृष्ण) रात चुरा लेता है? हे प्यारे! अब दूर क्यों रहती हो, सुनो - रंग में डूबी हुई चैन भरी आँखें तुम्हें बुला रही हैं। स्तन पर चंद्रमा के समान नख चिह्न, और उलझी हुई वस्त्र अटपटी बातें कर रहे हैं।",
    meaningEnglish: "Who is that clever beloved for whom Lal (Krishna) steals the night? O dear one! Why do you remain far now? Listen - eyes drowned in color and peace are calling you. Moon-like nail-marks on the breast and disheveled garments speak incoherently.",
    theme: "Maan-bhanjan - Consoling the Beloved",
    colorTheme: "twilight"
  },
  {
    id: 7,
    firstLine: "आजु निकुंज मंजु में खेलत",
    text: `आजु निकुंज मंजु में खेलत,
नवल किशोर नवीन किशोरी ।
अति अनुपम अनुराग परस्पर,
सुनि अभूत भूतल पर जोरी ।।
विद्रुम फटिक विविध निर्मित धर,
नव कर्पूर पराग न थोरी ।
कौमल किसलय सयन सुपेसल,
तापर श्याम निवेसित गोरी ।।
मिथुन हास-परिहास परायण,
पीक कपोल कमल पर झोरी ।
गौर श्याम भुज कलह मनोहर,
नीवी-बंधन मोचत डोरी ।।
हरि-उर-मुकुर विलोकि अपनपौ,
विभ्रम विकल मान-जुत भोरी ।
चिबुक सुचारु प्रलोइ प्रबोधत,
पिय-प्रतिबिंब जनाय निहोरी ।।
नेति-नेति बचनामृत सुनि-सुनि,
ललितादिक देखत दुरि चोरी ।
(जै श्री) हित हरिवंश करत कर धूनन,
प्रणयकोप मालावलि तोरी`,
    meaningHindi: "आज सुंदर निकुंज में नवीन किशोर-किशोरी खेल रहे हैं। उनका परस्पर अनुपम प्रेम सुनकर भूतल पर अभूत (अद्भुत) जोड़ी प्रतीत होती है। विद्रुम और स्फटिक से बने आसन, कर्पूर की ताज़ी महक, कोमल किसलयों की शय्या - जिस पर श्याम और गौरी विराजमान हैं। दोनों हास्य-परिहास में लीन, कमल-मुख पर पीक झुकी है। गौर-श्याम का भुज कलह मनोहर है, नीवी (नाभि) के बंधन की डोरी खुल रही है।",
    meaningEnglish: "Today in the beautiful Nikunj, the youthful couple plays. Their unparalleled mutual love creates a wondrous pair on earth. Seats made of coral and crystal, fresh camphor fragrance, a bed of tender leaves - upon these Shyam and Gauri recline. Engaged in laughter and jest, the heroine's face rests on the lotus. The playful quarrel of Gaur-Shyam is enchanting; the cord around the waist loosens. Seeing her reflection in Hari's heart-mirror, the proud heroine becomes bewildered. Her soft chin awakens him with a gentle touch, revealing the beloved's reflection. Hearing the nectar-words 'neti neti', Lalita and friends watch secretly from afar. Hit Harivansh says: in loving anger, she twists the garland.",
    theme: "Nikunj Keli",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 8,
    firstLine: "अति ही अरुन तेरे नैन नलिन री",
    text: `अति ही अरुन तेरे नैन नलिन री ।
आलस जुत इतरात रंगमगे,
भये निशि जागर मषिन मलिन री ।।
शिथिल पलक में उठत गोलक गति,
बिंध्यौ मोहन मृग सकत चलि न री ।
(जै श्री)हित हरिवंश हंस कल गामिनि,
संभ्रम देत भ्रमरनि अलिन री`,
    meaningHindi: "हे नलिन-नेत्रि! तेरे नेत्र अत्यंत लाल हो रहे हैं, आलस और इतराहट से रंगे हुए, रात्रि जागरण से मषी (सुरमा) मलीन हो गया है। शिथिल पलकों में गोल-गोल घूमती दृष्टि से मोहन मृग (कृष्ण) इतना बंध गया कि चल भी नहीं सकता। हरिवंश जी कहते हैं - हे हंस-कल-गामिनी! तू भ्रमरों और भौंरों को संभ्रम में डाल देती है।",
    meaningEnglish: "O lotus-eyed one! Your eyes have become extremely red, colored with laziness and pride, the collyrium smeared from staying awake all night. In your half-closed lids, your gaze moves in circles, and the Mohan-mriga (Krishna) is so entrapped that he cannot move. Hit Harivansh says: O swan-voiced one! You fill the bees with wonder.",
    theme: "Netra-varnan - Description of Eyes",
    colorTheme: "twilight"
  },
  {
    id: 9,
    firstLine: "बनी श्रीराधा मोहन जू की जोरी",
    text: `।।9।। ( सारंग ) बनी श्रीराधा मोहन जू की जोरी ।
इंद्रनीलमणि श्याम मनोहर,
सातकुम्भ तनु गोरी ।।
भाल बिशाल तिलक हरि कामिनी,
चिकुर चन्द्र बिच रोरी ।
गज-नायक प्रभु चाल गयंदनी,
गति बृषभानु किसोरी ।।
नील निचोल जुवती, मोहन पट,
पीत अरुन सिर खोरी.
( जै श्री ) हित हरिवंश रसिक राधापति,
सूरत रंग में बोरी`,
    meaningHindi: "श्री राधा-मोहन जू की अद्भुत जोड़ी बनी हुई है। इंद्रनील मणि के समान श्याम मनोहर हैं, और सोने के समान गौरी। हरि-कामिनी के माथे पर विशाल तिलक, चंद्रमा जैसे चिकुरों के बीच रोरी (माँग) सुशोभित है। गज-नायक प्रभु की चाल और बृषभानु-किशोरी की गति अत्यंत मनोहर है। नीले निचोल (घाघरा) वाली युवती और मोहन के पीत-अरुण वस्त्र - दोनों सूरत-रंग में मग्न हैं।",
    meaningEnglish: "The wondrous pair of Shri Radha-Mohan stands before us. Shyam is captivating like a blue sapphire, and Gauri is golden-hued like saffron. The beloved of Hari has a broad tilak on her forehead, and a parting in her moon-like hair. The gait of the elephant-bannered Lord (Krishna) and the walk of Vrishabhanu's daughter are both enchanting. The young maiden in blue lower garments and Mohan in yellow-red attire are both drowned in the color of love.",
    theme: "Yugal Shringar - The Couple's Beauty",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "peacock"
  },
  {
    id: 10,
    firstLine: "आजु नागरी-किशोर, भाँवती विचित्र जोर",
    text: `।।10।। ( सारंग ) आजु नागरी-किशोर, भाँवती विचित्र जोर,
कहा कहौं अंग-अंग परम माधुरी ।
करत केलि कंठ मेलि, बाहुदंड, गंड – गंड,
परस, सरस रास लास मंडली जुरी ।।
श्या- सुन्दरी बिहार, बाँसुरी मृदंग तार,
मधुर घोष नूपुरादि किंकिनी चुरी ।
(जै श्री) देखत हरिवंश आलि, निर्तनी सुघंग चाल,
वारी फेरी देत प्राण देह सौं दुरी`,
    meaningHindi: "आज नागर-किशोर (कृष्ण) की विचित्र भौंहों का जोर देखकर कहाँ तक कहूँ - अंग-अंग में परम माधुरी भरी हुई है। कंठ मिलाकर केलि करते हुए, बाहुओं, गंडों से गले मिलते हुए, परस्पर सरस रास-लास में मंडली जुड़ी हुई है। बाँसुरी, मृदंग, तार, नूपुर और किंकिनी का मधुर घोष हो रहा है। हरिवंश जी की दासी (सखी) यह नृत्य-चाल देखकर प्राण-देह से वार-फेर कर देती है।",
    meaningEnglish: "Today the city-youth (Krishna) has such wondrous power in his eyebrows - how can I describe the supreme sweetness in every limb? With necks meeting in play, arms and cheeks touching, the Rasa circle is joined in joyful dance. Flute, mridang, taar, ankle-bells and waist-bells resound sweetly. Hit Harivansh's sakhi (the poet), seeing this graceful dance, offers her very life and body again and again.",
    theme: "Raas Leela",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 11,
    firstLine: "मंजुल कल कुंज देश, हरि विशद वेश",
    text: `मंजुल कल कुंज देश, हरि विशद वेश,
राका नभ कुमुद – बंधु, शरद जामिनी ।
साँवल दुति कनक अंग, बिहरत मिलि एक संग,
नीरद मनौ नील मध्य, लसत दामिनी ।।
अरुण पीत नव दुकुल, अनुपम अनुराग मूल,
सौरभयुत सीत अनिल, मंद गामिनी ।
किसलय दल रचित शैन, बोलत पिय चाटु बैंन,
मान सहित प्रतिपद, प्रतिकूल कामिनी ।।
मोहन मन मथत मार, परसत कुच-नीवी-हार,
वेपथयुत नेति नेति, बदति भामिनी ।।
नरवाहन प्रभु सुकेलि, बहुविधि भर भरत झेलि,
सौरत रस रूप नदी जगत पावनी`,
    meaningHindi: "मंजुल कुंज-क्षेत्र में हरि सुंदर वेश में विहर रहे हैं। शरद पूर्णिमा की रात, राका चंद्रमा और कुमुद-बंधु (कैलास के पुष्प) सुशोभित हैं। साँवले और कनक अंग एक संग मिलकर विहर रहे हैं, मध्य में नील (श्याम) और दामिनी (राधा) लस रहे हैं। अरुण-पीत वस्त्र, अनुपम प्रेम-मूल, सुगंधित शीतल वायु, मंद गति से चलने वाली युवती।",
    meaningEnglish: "In the delightful grove-land, Hari sports in splendid attire. It is a Sharad full-moon night, the moon full and kumud flowers blooming. The dark and golden forms wander together, the blue one (Shyam) and the lightning (Radha) shining in the center. Red-yellow garments, unparalleled love, fragrant cool breeze, the maiden walking slowly. On a bed of tender leaves, speaking sweet words, the proud heroine responds with contrary words at every step. Mohan is struck by the arrow of love, touching her breasts, navel and garland. Trembling, she says 'neti neti' (no, no). Narvahan Prabhu enjoys, bearing many varieties of the river of rasa whose form is love, sanctifying the world.",
    theme: "Sharad Purnima Raas",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 12,
    firstLine: "चलहि राधिके सुजान, तेरे हित सुख निधान",
    text: `चलहि राधिके सुजान, तेरे हित सुख निधान,
रास रच्यौ श्याम तट कलिंद-नन्दिनी ।
निर्तत युवती समूह, राग रंग अति कुतूह,
बाजत रसमूल मुरलिका अनन्दिनी ।
वंशीवट निकट जहाँ, परम रमणि भूमि तहाँ,
सकल सुखद मलय बहै वायु मन्दिनी ।
जाती ईषद विकास, कानन अतिसय सुवास,
राका निशि शरद मास, विमल चन्दिनी ।।
नरवाहन प्रभु निहारि, लोचन भरि घोष-नारि,
नख-सिख सोन्दर्य काम-दुख-निकन्दिनी ।
विलसहु भुज ग्रीव मेलि, भामिनि सुख-सिन्धु झेलि,
नव निकुंज श्याम केलि जगत वन्दिनी`,
    meaningHindi: "चलो हे बुद्धिमती राधिके! तेरे हित और सुख के निधान श्याम ने कलिंद-नन्दिनी (यमुना) के तट पर रास रचा दिया है। युवतियों का समूह नृत्य कर रहा है, राग-रंग में अत्यंत कुतूहल है, रस-मूल मुरली बज रही है। वंशीवट के निकट परम रमणीय भूमि है, मलय वायु सकल सुख दे रही है। जाती के फूल थोड़े खिले हैं, कानन में अत्यंत सुवास है, शरद मास की राका रात्रि में चंद्रमा विमल चमक रहा है।",
    meaningEnglish: "Come, O wise Radhike! For your welfare and happiness, Shyam has arranged the Rasa dance on the banks of Yamuna (daughter of Kalind). Groups of young maidens dance with great curiosity about raga-ranga, the flute that is the root of all rasa plays blissfully. Near Vanshivat is the most delightful land, where the Malaya breeze brings all happiness. Jasmine flowers have slightly bloomed, the forest is extremely fragrant, and on this full-moon Sharad night the moon shines pure. Seeing this, Narvahan Prabhu's eyes fill with tears, for this beauty from head to toe dispels the pain of desire. O Bhāmini! Embrace with arms and neck, and relish the ocean of bliss. The new Nikunj pastimes of Shyam are worshipped by the world.",
    theme: "Invitation to Raas",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 13,
    firstLine: "नन्द के लाल हरयौ मन मोर",
    text: `नन्द के लाल हरयौ मन मोर ।
हौं अपने मोतिन लर पोवत,
काँकर डारि गयौ सखि भोर ।।
बंक विलोकनि चाल छबीली,
रसिक शिरोमणि नन्द किसोर ।
कहि कैसे मन रहत श्रवण सुनि,
सरस मधुर मुरली की घोर ।।
इंदु गोविन्द वदन के कारण,
चितवन कौं भये नैंन चकोर ।
(जै श्री ) हित हरिवंश रसिक रस जुवती,
तू लै मिलि सखि प्राण अकोर`,
    meaningHindi: "नन्द के लाल ने मेरा मन हर लिया। मैं अपने मोतियों के हार को पिरो रही थी, परंतु भोर (सुबह) में कंकर (मणि) गिर गए, हे सखी! तिरछी चितवन, छबीली चाल, रसिकों के शिरोमणि नन्द-किशोर - ऐसे हैं वे। उनकी सरस-मधुर मुरली की धुन सुनकर मन कैसे रुक सकता है? गोविंद के चंद्रमा-मुख के कारण मेरे नेत्र चकोर बन गए हैं।",
    meaningEnglish: "Nand's son has stolen my heart. I was stringing my pearl necklace, but in the morning the beads fell apart, O sakhi! His sidelong glances, graceful gait, and his being the crown jewel of rasiks - such is Nand's son. How can the mind remain steady hearing the sweet, melodious sound of his flute? Because of Govind's moon-like face, my eyes have become chakoras (moon-birds).",
    theme: "Murli-mohit - Enchanted by Flute",
    image: "/images/peacock-flute.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 14,
    firstLine: "अधर अरुन तेरे कैसे कै दुराऊँ",
    text: `अधर अरुन तेरे कैसे कै दुराऊँ,
रवि शशि शंक भजन कियौ अपवस,
अध्बुध रंगन कुसुम बनाऊँ ।।
सुभ कौसेय कसिव कौस्तुभमणि,
पंकज-सुतन लेे अंगनि लुपाऊँ ।
हरषित इन्दु तजत जैसे जलधर,
सो भ्रम ढूँढि कहाँ हों पाऊँ ।।
अम्बुन दम्भ कछू नहीं व्यापत,
हिमकर तपै ताहि कैसे कैं बुझाऊँ ।
(जै श्री) हित हरिवंश रसिक नवरग पिय,
भृकुटि भौंह तेरे खंजन लराऊँ`,
    meaningHindi: "हे रसिक नवरंग प्रिये! तेरे अरुण अधरों को मैं कैसे छिपाऊँ? सूर्य, चंद्र और शंख भजन करके थके हुए हैं। इन अद्भुत रंगों के लिए कौन सा फूल बनाऊँ? सुंदर कौसेय वस्त्र और कौस्तुभ मणि लेकर पंकज-सुत (कामदेव) के सामने अंग लुपाऊँ। जैसे हर्षित चंद्रमा जलधर (बादल) को त्याग देता है, वैसा भ्रम मैं कहाँ ढूँढ़ पाऊँ?",
    meaningEnglish: "O beloved, ever-fresh in rasa! How can I hide your crimson lips? The sun, moon and conch have grown weary trying to worship them. What flower can I create for these wondrous colors? I would hide my body with fine silk and the Kaustubh gem before the son of the lotus (Kamadeva). Where can I find the illusion where the delighted moon abandons the cloud? There is no trace of deceit like water; how can I cool the burning moon (your lips)?",
    theme: "Adhara-varnan - Lips Description",
    colorTheme: "blossom"
  },
  {
    id: 15,
    firstLine: "अपनी बात मोसौं कहि री भामिनी",
    text: `अपनी बात मोसौं कहि री भामिनी,
औंगी मौंगी रहति गरव की माती ।
हौं तोसौं कहत हारी, सुनिरी राधिका प्यारी,
निशि कौ रंग क्यों न कहत लजाती ।।
गलित कुसुम बैनी, सुनिरी सारग-नैंनी,
छूटी लट अचरा बदत अरसाती ।
अधर निरंग रँग रच्यौरी कपोलन,
जुवति चलति गजगति अरुझाती ।।
रहसि रमी छबीले, रसन बसन ढीले,
शिथिल कसनि कंचुकी उर राती ।।
सखी सौं सुनी श्रवन, वचन मुदित मन,
चलि हरिवंश भवन मुसिकाती`,
    meaningHindi: "अपनी बात मुझसे कहो हे भामिनी! तुम गर्व की माटी (मिट्टी) से अंगी-मौंगी (उलझी हुई) रहती हो। हे सुनिरी राधिका प्यारी! मैं तुमसे कहते-कहते हार गया, रात के रंग को लजाती क्यों नहीं कहती? गले से कुसुम-माला गलित हो गई, हे सारंग-नेत्री! लटें खुल गईं, अचरा (चुनरी) बदन पर अरसाती (पसीने से) चिपक गई।",
    meaningEnglish: "Tell me your thoughts, O Bhāmini! You remain entangled in the mud of pride. O sweet-voiced, beloved Radhika! I am tired of telling you - why don't you shyly speak of the night's colors? O doe-eyed one! Your flower garland has slipped, your locks are loosened, your chunari sticks to your perspiring body. Your colorless lips have colored your cheeks, and your elephant-like gait captivates the youth. Playfully absorbed in beauty, your tongue is loose and garments relaxed, your blouse has slipped from your chest. Hearing these words from her sakhi, with joyful heart, Hit Harivansh walks smiling towards home.",
    theme: "Sakhi's teasing after night pastimes",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 16,
    firstLine: "आज मेरे कहे चलौ मृगनैंनी",
    text: `आज मेरे कहे चलौ मृगनैंनी ।
गावत सरस जुवति मंडल में,
पिय सौं मिलैं भलें पिकबैंनी।।
परम प्रवीण कोक-विद्या में,
अभिनय निपुन लाग-गति लैनी ।
रूपरासि सुनि नवल किशोरी,
पल-पल घटत चाँदनी रैनी ।।
(जै श्री ) हित हरिवंश चली अति आतुर,
राधारवन सुरत सुख दैनी।
रहसि रभस आलिंगन चुम्बन,
मदन कोटि कुल भई कुचैनी`,
    meaningHindi: "आज मेरे कहे से चलो हे मृग-नेत्री! सरस युवतियों के मंडल में गाते हुए, पिक-बैनी (कोयल-स्वर वाली) अच्छी तरह प्रियतम से मिलें। कोक-विद्या (संगीत) में परम प्रवीण, अभिनय में निपुण, लय और गति लेने वाली। रूपरासि (सुंदरी) की बात सुनकर नवल किशोरी चाँदनी रात में पल-पल घटती जा रही है। हरिवंश जी कहते हैं - राधारमण के सुरत-सुख को देने वाली राधा अत्यंत आतुरा चल पड़ी।",
    meaningEnglish: "Today, by my words, come O deer-eyed one! In the circle of graceful young women, singing, O cuckoo-voiced one, meet the beloved well. You are supremely adept in the art of music, skilled in acting, taking up rhythm and gait. Hearing the call of the beauty, the youthful maiden moves as the moonlit night melts away moment by moment. Hit Harivansh says: Radha, who gives the joy of love to Radharaman, went forth with great eagerness. With joyful embraces and kisses, the clans of countless Cupids were defeated.",
    theme: "Invitation to Music and Union",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "twilight"
  },
  {
    id: 17,
    firstLine: "आजु देखि ब्रज-सुन्दरी मोहन बनी केलि",
    text: `आजु देखि ब्रज-सुन्दरी मोहन बनी केलि ।
अंस-अंस बाहु दै, किशोर जोर रूप रासि,
मनौ तमाल अरुझि रही सरस कनक बेलि ।।
नव निकुंज भ्रमर गुंज, मंजु घोष प्रेम पुंज,
गान करत मोर पिकनि अपने सुर सों मेलि ।
मदन मुदित अंग-अंग, बीच-बीच सुरत रंग,
पल-पल हरिवंश पिवत नैंन चषक झेलि`,
    meaningHindi: "आज ब्रज-सुंदरी मोहन बनकर केलि कर रही है। अंस-अंस पर बाहें देकर, रूप की रासि किशोरी मानो तमाल वृक्ष से अरुझी हुई सरस कनक-बेलि हो। नवीन निकुंज में भ्रमर गुंजार कर रहे हैं, प्रेम-पुंज का मंजुल घोष हो रहा है, मोर और पिक (कोयल) अपने स्वर मिलाकर गान कर रहे हैं। मदन अंग-अंग में मुदित है, बीच-बीच में सुरत-रंग चल रहा है।",
    meaningEnglish: "Today the Braj-beauty (Radha) plays as if she has become Mohan herself. Giving her arms again and again, the repository of beauty, the young maiden appears like a golden creeper entwined around a tamal tree. In the new Nikunj, bees hum, the sweet sound of love's abundance fills the air, peacocks and cuckoos sing in harmony. Cupid rejoices in every limb, and between the songs, the play of love continues. Hit Harivansh drinks this with the cup of his eyes every moment.",
    theme: "Radha as Mohan - Divine Identification",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "golden"
  },
  {
    id: 18,
    firstLine: "सुनि मेरौ वचन छबीली राधा",
    text: `सुनि मेरौ वचन छबीली राधा ।
तैं पायौ रससिंधु अगाधा ।।
तू वृषवानु गोप की बेटी ।
मोहनलाल रसिक हँसि भेटी ।।
जाहि बिरंचि उमापति नाये ।
तापै तैं वन-फूल बिनाये ।।
जो रस नेति नेति श्रुति भाख्यौ ।
ताकौ तैं अधर सुधारस चाख्यौ ।।
तेरौ रूप कहत नहिं आवै ।
(जै श्री) हित हरिवंश कछुक जस गावै`,
    meaningHindi: "हे छबीली राधा! मेरे वचन सुनो। तूने अगाध रस-सिंधु पा लिया है। तू वृषभानु गोप की बेटी है, मोहनलाल रसिक तुझसे हँसकर मिले हैं। जिनके सामने ब्रह्मा और उमापति (शिव) भी नतमस्तक होते हैं, उनके लिए तूने वन-फूल बीन लिए। जिस रस को वेद 'नेति नेति' कहकर वर्णन करते हैं, उसे तूने अपने अधरों के अमृत-रस से चख लिया है।",
    meaningEnglish: "Listen to my words, O charming Radha! You have attained the unfathomable ocean of rasa. You are the daughter of Vrishabhanu the cowherd; Mohan Lal the rasik has met you with a smile. Even Brahma and Umapati (Shiva) bow before Him for whom you have woven forest flowers. The rasa which the Vedas describe as 'not this, not this' - you have tasted it through the nectar of your lips. Your beauty is beyond description; Hit Harivansh sings a little of your glory.",
    theme: "Glorification of Radha",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "golden"
  },
  {
    id: 19,
    firstLine: "खेलत रास रसिक ब्रज-मंडन",
    text: `खेलत रास रसिक ब्रज-मंडन ।
जुवतिन अंस दिये भुज दंडन ।।
सरद विमल नभ चन्द्र विराजै ।
मधुर-मधुर मुरली कल बाजै ।।
अति राजत घनश्याम तमाला ।
कंचन-बेलि बनी ब्रजबाला ।।
बाजत ताल मृदंग उपंगा ।
गान मथत मन कोटि अनंगा ।।
भूषण बहुत विविध रंग सारी ।
अंग सुघंग दिखावत नारी ।।
बरसत कुसुम मुदित सुरयोषा ।
सुनियत दिवि दुंदुभि कल घोषा ।।
(जै श्री) हित हरिवंश मगन मन श्यामा ।
राधारवन सकल सुख धामा`,
    meaningHindi: "रसिक ब्रज-मंडन (कृष्ण) रास खेल रहे हैं। युवतियों ने अपने अंस (कंधे) पर भुजा (बाँह) रख दी है। शरद ऋतु में विमल नभ में चंद्र विराज रहा है, मधुर मुरली की धुन बज रही है। घनश्याम तमाल वृक्ष की भाँति शोभित हैं, और ब्रज-बाला कंचन-बेलि बन गई है। ताल, मृदंग, उपंग आदि बज रहे हैं, करोड़ों कामदेवों के मन को गीत मथ रहा है।",
    meaningEnglish: "The rasik ornament of Braj (Krishna) plays the Rasa dance. The young maidens rest their arms on his shoulders. In the pure sky of Sharad season, the moon shines, and the sweet flute melody plays. The dark Shyam shines like a tamal tree, and the Braj-maiden has become a golden creeper. Tal, mridang and upang resound; the singing churns the minds of millions of Cupids. Various ornaments of many colors adorn the women; their bodies emit sweet fragrance. Delighted celestial damsels shower flowers, and the sweet sound of divine drums is heard from heaven. Hit Harivansh's mind is absorbed in Shyama - Radharaman, the abode of all bliss.",
    theme: "Maha Raas",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 20,
    firstLine: "मोहनलाल के रसमाती",
    text: `मोहनलाल के रसमाती ।
वधू गुपत-गोवत कत मोसौं,
प्रथम नेह सकुचाती ।।
देखी सँभार पीत पट ऊपर,
कहाँ चूनरी राती ।
टूटी लर लटकत मोतिन की,
नख बिधु अंकित छाती ।।
अधर-बिंब खंडित मषि मंडित,
गंड चलति अरुझाती ।
अरुण नैंन घूमत आलस जुत,
कुसुम गलित लटपाती ।।
आजु रहसि मोहन सब लूटी,
विविध आपुनी थाती ।
(जै श्री) हित हरिवंश वचन सुनी भामिनि,
भवन चली मुसकाती`,
    meaningHindi: "मोहनलाल की रसमती (प्रेम-मग्न) वधू गुप्त-गोवत (छिपकर) मुझसे क्या कहती है, प्रथम प्रेम में सकुचाती हुई। उसने देखा - पीत पट (पीले वस्त्र) पर चूनरी कहाँ रह गई। मोतियों की टूटी लड़ लटक रही है, छाती पर चंद्रमा के समान नख-चिह्न अंकित हैं। अधर-बिंब टूटे हुए हैं, मषी (सुरमा) मंडित, गंड (गाल) चलते हुए अरुझे (मदमाए) हैं।",
    meaningEnglish: "The bride intoxicated by Mohan Lal's rasa, hiding shyly from me, speaks hesitantly in first love. She sees - where has her chunari gone on the yellow garment? The broken string of pearls hangs down; moon-like nail-marks are printed on her chest. Her lip-mirror is broken, collyrium smeared, her cheeks move languidly. Her reddish eyes revolve with sleepiness, flowers have slipped and stick to her hair. Today Mohan has playfully looted all her treasures. Hearing these words, O Bhāmini, Hit Harivansh walks home smiling.",
    theme: "After the night's union",
    colorTheme: "sunrise"
  },
  {
    id: 21,
    firstLine: "तेरे नैंन करत दोउ चारी",
    text: `तेरे नैंन करत दोउ चारी ।
अति कुलकात समात नहीं कहुँ मिले हैं कुंज विहारी ।।
विथुरी माँग कुसुम गिरि गिरि परैं,
लटकि रही लट न्यारी ।
उर नख रेख प्रकट देखियत हैं,
कहा दुरावति प्यारी ।।
परी है पीक सुभग गंडनि पर,
अधर निरँग सुकुमारी ।
(जै श्री) हित हरिवंश रसिकनी भामिनि,
आलस अँग अँग भारी`,
    meaningHindi: "तेरे दोनों नेत्र चारों ओर चंचलता कर रहे हैं, अत्यंत कुलकात (शर्म से) वे कहीं समा नहीं रहे। कुंज-विहारी मिल गए हैं। माँग में कुसुम गिर रहे हैं, लटें अलग-अलग लटक रही हैं। उर (छाती) पर नख-रेख प्रकट दिख रहे हैं, हे प्यारी! अब और क्या छिपाती हो?",
    meaningEnglish: "Your two eyes move in all directions, unable to contain their shyness - the grove-dweller (Krishna) has met you. Flowers fall from your parted hair, your locks hang loosely. Nail-marks are clearly visible on your chest - O dear one, what are you still hiding? A betel-leaf mark rests on your beautiful cheek, your lips have lost their color, O delicate one. Hit Harivansh says: O rasik Bhāmini, every limb is heavy with laziness (after union).",
    theme: "Morning after union - Sakhi's observations",
    colorTheme: "sunrise"
  },
  {
    id: 22,
    firstLine: "नैंननिं पर वारौं कोटिक खंजन",
    text: `नैंननिं पर वारौं कोटिक खंजन ।
चंचल चपल अरुन अनियारे,
अग्र भाग बन्यौ अंजन ।।
रूचिर मनोहर बंक बिलोकनि,
सुरत समर दल गंजन ।
(जै श्री)हित हरिवंश कहत न बनै छबि,
सुख समुद्र मन रंजन`,
    meaningHindi: "मैं करोड़ों खंजन (पक्षी) अपने नेत्रों पर वार दूँ। चंचल, चपल, लाल और अनियारे (काले) नेत्र, जिनके आगे के भाग में अंजन (सुरमा) लगा हुआ है। रुचिर, मनोहर और बंक (तिरछी) दृष्टि से सुरत-समर की सेना को जीत लेती है। हरिवंश जी कहते हैं - इस छबि का वर्णन नहीं हो सकता, यह सुख-समुद्र और मन-रंजन है।",
    meaningEnglish: "I would sacrifice millions of wagtail birds for those eyes. Restless, swift, red and dark, with collyrium applied to their corners. Their charming, captivating, sidelong glances conquer the armies in the battle of love. Hit Harivansh says: this beauty cannot be described - it is an ocean of bliss and delight to the mind.",
    theme: "Netra-varnan",
    colorTheme: "peacock"
  },
  {
    id: 23,
    firstLine: "राधा प्यारी तेरे नैंन सलोल",
    text: `राधा प्यारी तेरे नैंन सलोल ।
तौं निजु भजन कनक तन जोवन,
लियौ मनोहर मोल ।।
अधर निरंग अलक लट छूटी,
रंजित पीक कपोल ।
तूँ रस मगन भई नहिं जानत,
ऊपर पीत निचोल ।।
कुच जुग पर नख रेख प्रकट मानौं,
संकर सिर ससि टोल ।
(जै श्री) हित हरिवंश कहत कछू भामिनि,
अति आलस सौं बोल`,
    meaningHindi: "हे राधा प्यारी! तेरे नेत्र सलोल (चंचल) हैं, तूने अपने भजन (श्रृंगार) में सोने के समान तन-जोवन ले लिया, मनोहर मोल चुकाया। अधरों का रंग उतर गया, अलकें लटक गईं, पीक से कपोल रंजित हैं। तू रस में मग्न होकर जानती नहीं कि ऊपर पीता निचोल (पीला घाघरा) लटक रहा है।",
    meaningEnglish: "O dear Radha! Your eyes are restless; in your worship (adornment), you have taken gold-like youthful beauty at a captivating price. The color has left your lips, your curls hang loose, your cheeks are colored with betel. You are so absorbed in rasa that you don't know your yellow lower garment is slipping. The nail-marks on both your breasts are visible - as if weighing the moon on Shiva's head. Hit Harivansh says: O Bhāmini, you speak with great laziness.",
    theme: "Radha's disheveled beauty",
    colorTheme: "blossom"
  },
  {
    id: 24,
    firstLine: "आजु गोपाल रास रस खेलत",
    text: `आजु गोपाल रास रस खेलत,
पुलिन कलपतरु तीर री सजनी ।
सरद विमल नभ चंद विराजत,
रोचक त्रिविध समीर री सजनी ।।
चंपक बकुल मालती मुकुलित,
मत्त मुदित पिक कीर री सजनी ।
देसी सुघंग राग रँग नीकौ,
ब्रज जुवतिनु की भीर री सजनी ।।
मघवा मुदित निसान बजायौ,
व्रत छाँड़यौ मुनि धीर री सजनी ।
(जै श्री)हित हरिवंश मगन मन स्यामा,
हरति मदन घन पीर री सजनी`,
    meaningHindi: "आज गोपाल रास-रस खेल रहे हैं, हे सजनी! कल्पतरु के तीर पर पुलिन (तट) पर। शरद ऋतु में विमल नभ में चंद्रमा विराज रहा है, त्रिविध (तीन प्रकार की) रोचक वायु चल रही है। चंपक, बकुल और मालती के मुकुलित (खिले) फूल हैं, पिक और कीर (पक्षी) मत्त और मुदित हैं। देसी सुघंग राग में रंगा हुआ बड़ा ही सुंदर संगीत हो रहा है, ब्रज-युवतियों की भीड़ जमा है।",
    meaningEnglish: "Today Gopal plays the rasa-rasa, O sakhi, on the shore of the Kalpataru. In the clear Sharad sky, the moon shines, and the threefold delightful breeze blows. Champak, bakul and malati flowers have bloomed; cuckoos and parrots are intoxicated and joyful. The local sweet-scented melodies are beautifully tuned, and a crowd of Braj maidens has gathered. Maghavan (Indra) plays his kettle-drums joyfully; the steadfast sages have abandoned their vows (to witness this). Hit Harivansh's mind is absorbed in Shyama, who removes the intense pain of Cupid.",
    theme: "Raas in Sharad season",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 25,
    firstLine: "ब्रज जुवति जूथ में रूप अरु चतुरई",
    text: `ब्रज जुवति जूथ में रूप अरु चतुरई,
सील सिंगार गुन सबनितें आगरी ।।
कमल दक्षिण भुजा बाम भुज अंस सखि,
गाँवती सरस मिलि मधुर सुर राग री ।
सकल विद्या विदित रहसि ‘हरिवंश हित’,
मिलत नव कुंज वर स्याम बड़ भाग री`,
    meaningHindi: "ब्रज-युवतियों के समूह में रूप और चतुराई, शील, शृंगार और गुणों में सबसे आगे हैं। हे सखी! कमल-सी दक्षिण भुजा और बायीं भुजा कंधे पर रखकर वे सरस होकर मधुर स्वर-राग में गा रही हैं। हरिवंश हित कहते हैं - समस्त विद्याओं में विदित (निपुण), नव-कुंज में श्याम से मिलना - यह बड़े भाग्य की बात है।",
    meaningEnglish: "Among the groups of Braj maidens, she is foremost in beauty, cleverness, character, adornment and virtues. O sakhi! With lotus-like right arm and left arm on her shoulder, she sings sweetly in melodious raga. Hit Harivansh says: She is learned in all arts; meeting Shyam in the new Nikunj is the greatest fortune.",
    theme: "Radha's supremacy among gopis",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "golden"
  },
  {
    id: 26,
    firstLine: "मोहनी मदन गोपाल की बाँसुरी",
    text: `मोहनी मदन गोपाल की बाँसुरी,
माधुरी श्रवन पुट, सुनत सुनि राधिके!
करत रति राज के ताप कौ नासु री।
सरद राका रजनी, विपिन वृन्द सजनी,
अनिल अति मंद सीतल सहित बासु री।
परम पावन पुलिन, भृंग-सेवित नलिन,
कल्पतरु तीर बलवीर कृत रासु री।
सकल मंडल भलीं तुम जु हरि सौं मिलीं,
बनी वर वनित उपमा कहौं कासु री।
तुम जु कंचन तनी लाल मरकत मनी,
उभय कल हंस ‘हरिवंश’ बलि दासु री`,
    meaningHindi: "हे राधिके! मदन-गोपाल की बाँसुरी की मोहनी मधुरिमा कानों में भर रही है, सुनते-सुनते रति-राज (कामदेव) के ताप का नाश हो रहा है। शरद की राका रजनी, वृन्दा-सजनी वन, अति मंद शीतल वायु और वास (सुगंध) है। परम पावन पुलिन, भ्रमरों द्वारा सेवित कमल, कल्पतरु के तीर पर बलवीर (कृष्ण) ने रास रचा है।",
    meaningEnglish: "O Radhike! The enchanting sweetness of Madan Gopal's flute fills the ears; hearing it, the fever of Cupid is destroyed. It is a Sharad full-moon night; the Vrinda-grove is decorated, the breeze is gentle, cool and fragrant. On the sacred shore, lotuses served by bees, at the bank of the Kalpataru, Balavir (Krishna) has created the Rasa. All the circles of gopis are blessed because you have met Hari. What comparison can I give for such a supreme lady? You are golden-bodied, he is ruby and emerald. Hit Harivansh is the servant of both, the swans of the two banks (Gaur and Shyam).",
    theme: "Magic of Krishna's Flute",
    image: "/images/peacock-flute.jpg",
    colorTheme: "peacock"
  },
  {
    id: 27,
    firstLine: "मधुरतु वृन्दावान आनंद न थोर",
    text: `मधुरतु वृन्दावान आनंद न थोर।
राजत नागरी नव कुशल किशोर।
जूथिका जुगल रूप मंजरी रसाल।
विथकित अली मधु-माधवी गुलाल।
चंपक बकुल कुल विविध सरोज।
केतकी मेदिनी मद मुदित मनोज।
रोचक रuchir बहै त्रिविध समीर।
मुकुलित नूत नादत पिक-कीर।
पावन पुलिन घन मंजुल निकुंज।
किसलय सैन रचित सुख-पुंज।
मंजीर मुरज डफ मुरली मृदंग।
बाजत उपंग वीणा वर मुख चंग।
मृगमद मलयज कुंकुम अबीर।
बंदन अगरसत सुरंगित चीर।
गावत सुंदरी हरी सरस धमार।
पुलकित खग मृग बहत न वारि।
(जै श्री) हित हरिवंश हंस हंसिनी समाज।
ऐसे ही करौ मिलि जुग जुग राज`,
    meaningHindi: "मधुर ऋतु में वृन्दावन में आनंद की कोई कमी नहीं है। नव-कुशल किशोर और नागरी विराज रहे हैं। जूथिका में जुगल रूप मंजरी और रसाल वृक्ष लगे हैं, अली (भौंरे) मधु-माधवी और गुलाल में विथकित (मदमाए) हैं। चंपक, बकुल, विविध सरोज और केतकी के फूलों से मेदिनी (पृथ्वी) मद-मुदित मनोज (कामदेव) की तरह सुशोभित है।",
    meaningEnglish: "In this sweet season, Vrindavan has no shortage of bliss. The youthful couple, expert in love-sports, shines forth. In the groves, the dual forms appear like mango shoots; bees are intoxicated by honey, madhavi flowers and gulal. Champak, bakul, various lotuses and ketaki flowers make the earth joyful like Cupid himself. A delightful threefold breeze flows; cuckoos and parrots sing on fresh buds. On the sacred shore stand dense, delightful bowers; beds of tender leaves create heaps of joy. Manjira, muraj, daph, flute and mridang play, accompanied by veena and chang. Fragrant musk, sandal, kumkum and abir; garments dyed with agar and sandal. Beautiful women sing Hari's sweet dhmar; birds and animals are thrilled without limit. Hit Harivansh says: May this swan-couple's reign continue forever.",
    theme: "Vrindavan's beauty in Sharad",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "blossom"
  },
  {
    id: 28,
    firstLine: "राधे देखि वन की बात",
    text: `राधे देखि वन की बात।
ऋतु बसंत अनंत मुकुलित, kusum अरु phal पात।
वेनु धुनि नंदलाल बोली, सुनि va क्यों arasaat।
करत katav vilamb bhaamini, vrtha ausar jaat।
लाल मरकतमणि chhabeelau, tum ju kanchan gaat।
बनी श्रीहित हरिवंश जोरी, ubhay gun-gan-maat`,
    meaningHindi: "हे राधे! वन की बात देखो। ऋतु बसंत है, अनंत मुकुलित फूल-फल और पत्ते हैं। नंदलाल की बाँसुरी की धुन बोल रही है, सुनकर तू क्यों अरसात (आनंद-विह्वल) नहीं होती? हे भामिनी! विलंभ मत करो, व्यर्थ समय जाता है। तुम लाल-मरकत मणि के समान छबीले हो और सोने के समान गात्र वाली हो।",
    meaningEnglish: "O Radhe! See the condition of the forest. It is spring season, infinitely budded with flowers, fruits and leaves. The sound of Nandlal's flute speaks - why do you not become ecstatic hearing it? O Bhāmini! Do not delay; time passes in vain. You are charming like a ruby and emerald, with a golden body. Hit Harivansh has become the pair of both, the very measure of their virtues and songs.",
    theme: "Spring in Vrindavan",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "blossom"
  },
  {
    id: 29,
    firstLine: "ब्रज नव तरुणि-कदम्ब मुकुटमणि",
    text: `ब्रज नव तरुणि-कदम्ब मुकुटमणि, श्यामा aaju banee।
नख-सikh laun ang-ang maadhuree, mohe shyaam dhanee।
yaun raajat kavaree goonthit kach, kanak-kanj-vadanee।
chikur chandrikan beech ardh bidhu, maanaun grasit phanee।
saubhag ras sir sravat panaaree, piy seemant thanee।
bhrkuti kaam-kodand nainn-sar, kajjal rekh anee।
taral tilak, taatank gand par, naasa jalaj manee।
dasan kund, sarasaadhar pallav, preetam man samanee।
chibuk madhy ati chaaru sahaj sakhi, saanval bindukanee।
preetam praan ratan samput kuch, kanchuki kasib tanee।
bhuj-mrnaal bal harat balay jut, paras saras sravanee।
shyaam sees taru manau midavaaree, rachee ruchir ravanee।
naabhi gambheer meen mohan man, khelan kaun hrdanee।
krs kati, prthu nitamb kinkini vrat, kadali-khambh jaghanee।
pad ambuj jaavak jut bhooshan, preetam ur avanee।
nav-nav bhaay vilobhi bhaam ibh, biharat var karinee।
(जै श्री) हित हरिवंश प्रसanshit श्यामा, keerati vishad ghanee।
gaavat sravanan sunat sukhaakar, vishv durit davanee`,
    meaningHindi: "ब्रज की नव-तरुणी कदंब-मुकुट-मणि (सर्वोत्तम रत्न), आज श्यामा बनी हुई है। नख-सिख तक अंग-अंग में माधुरी है, जिसने श्याम-धनी को मोह लिया है। गूँथी हुई कवरी (केश-पाश), कनक-कंज-वदनी (सोने के कमल के समान मुख) इस प्रकार शोभित हैं, चिकुर-चंद्रिका के बीच अर्ध-बिंदु मानो सर्प द्वारा ग्रस्त चंद्रमा हो।",
    meaningEnglish: "The best among young Braj maidens, like a crown jewel of the kadamba tree, today has become Shyama. From head to toe, every limb is filled with sweetness, captivating Shyam. Her braided hair, her golden-lotus face shine forth; amidst her hair-moon, the half-moon seems swallowed by a serpent (her parting). Streams of saubhagya-rasa flow from her head; her beloved's sindoor is on her forehead. Her eyebrows are Cupid's bow, her eyes his arrows, with kajal lines drawn. A tremulous tilak, taatank ornaments on her cheeks, a lotus-gem nose, pearl teeth, and lips like mango sprouts captivate the beloved's mind. Her chin has a natural dark beauty spot; her breasts are jewel-caskets holding the beloved's life. Her lotus-arm removes the strength of all armies; Shyam's head seems to rest on her lovely neck. Her deep navel enchants the fish-like mind; who can play in her heart? Her slender waist, broad hips, tinkling bells, banana-stalk-like thighs, lotus-feet with javak ornaments - the beloved's chest is her earth. She walks with elephant-like gait, captivating in ever-new ways. Hit Harivansh says: O praised Shyama! Your fame is profound; those who sing and hear this become destroyers of the world's sins.",
    theme: "Detailed description of Radha's beauty",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "golden"
  },
  {
    id: 30,
    firstLine: "देखत नवनिकुंज सुनि सजनी",
    text: `देखत नवनिकुंज सुनि सजनी, laagat hai ati chaaru।
maadhavika ketakee lata lai, rachyau madan aagaaru।
sarad maas, raaka nishi seetal, mand-sugandh-sameer।
parimal lubdh madhubrat vithakit, nadat kokila-keer।
bahuvidhi rang mrdul kisalay dal, nirmit piy sakhi sej।
bhaajan kanak vividh madhupoorit, dhare dharani par hej।
taapar kushal kishor-kishoree, karat haas-parihaas।
preetam paani uraj var parasat, priya duraavat vaas।
kaamini kutil bhrkuti avalokat, din pratipad pratikool।
aatur ati anuraag vivas hari, dhai dharat bhuj-mool।
naagar neebee bandhan mochat, ainchat neel nichol।
vadhoo kapat hath kop kahat kal, neti neti madhubol।
parirambhan viparit rati vitarat, saras surat nijukeli।
indraneel manimay taru maanaun, lasat kanak kee beli।
ratiran mithun lalaat patal par, shramajal-seekar sang।
lalitaadik anchal jhakajhorat, man anuraag abhang।
(जै श्री) हित हरिवंश yathaamati baranat, krshn rasaamrt saar।
sravan sunat praapak rati raadha, pad-ambuj sukumaar`,
    meaningHindi: "हे सजनी! नव-निकुंज देखकर अत्यंत चारु लग रहा है। माधवी और केतकी लताओं से मदन ने आगार (मंडप) रचा है। शरद मास, राका रात्रि, शीतल मंद-सुगंध समीर है। सुगंध लुभाए मधु-भ्रमर विथकित हैं, कोयलें कीर (कूजन) कर रही हैं।",
    meaningEnglish: "O sakhi! The new Nikunj looks extremely charming. Madhavi and ketaki creepers have created a bower of love. It is Sharad month, full-moon night, cool gently fragrant breeze. Bees intoxicated by fragrance hum, cuckoos sing. Tender leaves of many colors form the beloved's bed; golden vessels filled with honey are placed on the earth. Upon it the skillful youth and maiden laugh and jest. The beloved touches her water-pot-like breasts; the heroine shyly turns away. The heroine looks with crooked eyebrows and contrary words every moment. Hari, helpless with extreme love, runs to embrace her. The clever one loosens the navel-cord and pulls the blue lower garment. The bride in pretended anger says 'neti neti' (no, no) in sweet voice. They exchange embraces and viparit rati (various modes of love), their own sweet love-sport. The indranil-mani tree seems adorned with golden creepers. On the couple's forehead, drops of perspiration mingle. Lalita and friends wave their chunaris, their love unbroken. Hit Harivansh describes according to his ability the essence of Krishna-rasa-amrita; hearing it, one attains Radha's tender lotus feet.",
    theme: "Nikunj description and union",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 31,
    firstLine: "आजु अति राजत दम्पति भोर",
    text: `आजु अति राजत दम्पति भोर।
सुरत रंग के रस में भीनें, नागरि नवल किशोर॥
अंसनि पर भुज दियें विलोकत, इंदु वदन विवि ओर।
करत पान रस मत्त परसपर, लोचन तृषित चकोर॥
छूटी लटनि लाल मन करष्यौ, ये याके चित चोर।
परिरंभन चुंबन मिलि गावत, सुर मंदर कल घोर॥
पग डगमगत चलत बन विहरन, रुचिर कुंज घन खोर।
(जै श्री) हित हरिवंश लाल ललना मिलि, हियौ सिरावत मोर`,
    meaningHindi: "आज भोर में दम्पति अत्यंत राजते हैं। नागर-नवल-किशोर सुरत-रंग के रस में भीगे हुए हैं। कंधों पर भुजाएँ डाले हुए चंद्र-वदन को देख रहे हैं। परस्पर रस-पान करते हुए मत्त हैं, नेत्र तृषित चकोर के समान हैं। लाल (कृष्ण) के मन को लटें खींच रही हैं - ये उसके चित-चोर हैं।",
    meaningEnglish: "This morning the couple shines gloriously. The city-youth, fresh and youthful, is drenched in the rasa of love's color. With arms on each other's shoulders, they gaze at the moon-like face. Intoxicated with mutual exchange of rasa, their eyes are thirsty like chakoras. The loosened locks captivate Lal's mind - they are the thieves of his heart. With embraces and kisses they sing; the sound of divine drums resounds. Walking with unsteady steps in the forest, they enter a dense, delightful bower. Hit Harivansh says: Lal and Lalana (Radha) meet, and my heart is overwhelmed.",
    theme: "Morning after union in forest",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 32,
    firstLine: "आजु बन क्रीडत स्यामा स्याम",
    text: `आजु बन क्रीडत स्यामा स्याम।
सुभग बनी निसि सरद चाँदनी, रुचिर कुंज अभिराम।
खंडत अधर करत पारिरंभन, एेंचत जघन दुकूल।
उर नख पात तिरीछी चितवन, दंपति रस सम तूल।
वे भुज पीन पयोधर परसत, वाम दृशा पिय हार।
वसननि पीक अलक आकरषत, समर श्रमित सत मार।
पलु पलु प्रवल चौंप रस लंपट, अति सुंदर सुकुमार।
(जै श्री) हित हरिवंश आजु तृन टूटत, हौं बलि विसद विहार`,
    meaningHindi: "आज स्यामा-स्याम वन में क्रीड़ा कर रहे हैं। शरद चाँदनी रात्रि में सुभग बनी हुई, रुचिर कुंज अभिराम (मनोहर) है। अधरों को चूसते हुए, परिरंभन करते हुए, जघन के दुकूल (वस्त्र) को खींचते हुए। उर पर नख-पात (नाखून के चिह्न) और तिरछी चितवन - दोनों दम्पति रस के तुल्य (बराबर) तौल में हैं।",
    meaningEnglish: "Today Shyama and Shyam sport in the forest. The night is auspicious in the Sharad moonlight; the delightful bower is charming. Biting lips, embracing, pulling the garment at the hips, nail-marks on the chest and sidelong glances - the couple is equally balanced in rasa. His arms touch her full breasts; with left gaze he is defeated. Her garments, betel-leaf and locks attract; the true pearl (Radha) is weary from love's battle. Moment by moment, intense kisses and rasa - most beautiful and delicate. Hit Harivansh says: Today I am sacrificed; the clear pastimes are beyond description.",
    theme: "Forest sport at night",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 33,
    firstLine: "आजु वन राजत जugal किशोर",
    text: `आजु वन राजत जugal किशोर।
nand nandan vrshabhaanu nandinee, uthe uneende bhor।
dagamagaat pag parat shithil gati, parasat nakh sasi-chhor।
dasan-vasan khandit mashi mandit, gand tilak kachhu thor।
durat na kach-karajan ke roke, arun nainn alichor।
(जै श्री) हित हरिवंश sanbhaar na tan-man, surat-samudr jhakor`,
    meaningHindi: "आज वन में जुगल किशोर राजते हैं। नंदनंदन और वृषभानु-नंदिनी उनींदे भोर में उठे हैं। डगमगाते चरण, शिथिल गति, नख चंद्रमा को च्छेदते हुए, दाँत और वस्त्र टूटे हुए, मषी (सुरमा) मंडित गंड और तिलक थोड़ा (बिखरा हुआ) है।",
    meaningEnglish: "Today the youthful couple shines in the forest. Nand's son and Vrishabhanu's daughter rise in the sleepy dawn. Their steps waver, movements slow, nails seem to pierce the moon, teeth and garments are broken, cheeks smeared with collyrium, tilak slightly disheveled. Red eyes cannot be hidden by the curtains of hair and garments. Hit Harivansh says: Body and mind cannot be controlled; the ocean of love's waves is overwhelming.",
    theme: "Dawn awakening",
    colorTheme: "sunrise"
  },
  {
    id: 34,
    firstLine: "वन की कुंजनि कुंजनि डोलन",
    text: `वन की कुंजनि कुंजनि डोलन।
निकसत निपत साँकरे बीथिन,
परसत नाहिन निचोलन।
प्रात काल रजनी सब जागे, सूचत सुख दृग लोलन।
आलसवंत अरुन अति व्याakul, kachhu upajat gati gोलन।
निर्त्तन भृकुटि वदन अंबुज मृदु, सरस हास मधु बोलन।
अति आसक्त लाल अलि लंपट, बस कीने बिनु मोलन।
बिलुलित सिथिल श्याम छूटी लट, राजत रुचिर कपोलन।
रति विपरित चुंबन आलिंगन, चिबुक चारु टक टोलन।
कबहुँ श्रमित किसलय सिज्या पर, मुख anchal jhak jholan।
दिन हरिवंश दासि हिय सींचत, वारिधि केलि कलोलन`,
    meaningHindi: "वन की कुंजों में झूलन हो रहा है। निपट संकरी बीथिन (गलियों) से निकलते समय निचोलन (घाघरे) को छू नहीं पाते। प्रातःकाल रजनी (रात) सब जाग गए, सुख को सूचित करते हुए नेत्र लोलायमान हैं। आलस युक्त और अरुण अत्यंत व्याकुल नेत्र, कुछ गोल-गोल घूमते हैं।",
    meaningEnglish: "In the forest bowers, there is swinging. Passing through very narrow lanes, the lower garments cannot be touched (they sway). At dawn, the night has awakened all; eyes roll indicating happiness. Lazy and extremely restless reddish eyes move somewhat in circles. Her dancing eyebrows and soft lotus-face, sweet laughter and honeyed words - Lal, the greedy bee, has captivated her without price. Shyam's disheveled locks have come loose; his cheeks shine beautifully. In viparit rati, kisses, embraces, and her lovely chin touches his. Sometimes, tired on the bed of leaves, her face sways with the chunari. Hit Harivansh, the maidservant, waters her heart with the playful waves of the ocean (of rasa).",
    theme: "Swinging in forest bowers",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 35,
    firstLine: "झूलत दोऊ नवल किसोर",
    text: `झूलत दोऊ नवल किसोर।
रजनी जनित रंग सुख सुचत, अंग अंग उठि भोर।
अति अनुराग भरे मिलि गावत, सुर मंदर कल घोर।
बीच बीच प्रीतम चित चोरति, प्रिया नैंन की कोर।
अबला अति सुकुमारि डरत मन, वर हिंडोर झँकोर।
पुलकि पुलकि प्रीतम उर लागति, दे नव उरज अँकोर।
अरुझी विमल माल कंकन सौं, कुंडल सौं कच डोर।
वेपथ जुत क्यों बनै विवेचत, आनँद बढ़यौ न थोर।
निरखि निरखि फूलतीं ललितादिक, विवि मुख चंद चकोर।
दे असीस हरिवंश प्रसंसत, करि अंचल की चोर`,
    meaningHindi: "दोनों नवल किशोर झूल रहे हैं। रात्रि-जनित रंग-सुख को अंग-अंग से सूचित करते हुए भोर में उठे हैं। अत्यंत अनुराग से भरे हुए मिलकर गा रहे हैं, सुर-मंदर का कल-घोर (मधुर शब्द) हो रहा है। बीच-बीच में प्रीतम चित चोरते हैं, प्रिया की नैन-कोर (आँखों की ओर) से।",
    meaningEnglish: "Both youthful ones are swinging. The joy of the night's colors is evident in every limb as they rise at dawn. Filled with deep love, they sing together; the sweet sound of divine drums resounds. Again and again the beloved steals their hearts with the corner of his beloved's eyes. The delicate maiden fears the swing's motion. Trembling, she clings to her beloved's chest, giving new marks of love. Her pure garland, armlets, earrings and hair-cords have become entangled. How can one reason about this? Her bliss has increased immeasurably. Lalita and friends bloom watching, their faces like chakoras. Hit Harivansh praises and gives blessings, waving his chunari.",
    theme: "Swinging together",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 36,
    firstLine: "आजु वन नीकौ रास बनायौ",
    text: `आजु वन नीकौ रास बनायौ।
पुलिन पवित्र सुभग यमुना तट, मोहन बेनु बजायौ।
कल कंकन किंकिनी नूपुर धुनि, सुनि खग मृग सचु पायौ।
जुवतिनु मंडल मध्य श्याम घन, सारंग राग जमायौ।
ताल मृदंग उपंग मुरज डफ, मिलि रस सिंधु बढ़ायौ।
विविध विविध वृषभानु नंदिनी, अंग सुघंग दिखायौ।
अभिनय निपुन लटकि लट लोचन, भृकुटि अनंग नचायौ।
ताता थेई थाथेई धरत नौतन गति, पति ब्रजराज रिझायौ।
सकल उदार नृपति चूड़ामनि, सुख वारिद बरसायौ।
परिरंभन चुंबन आलिंगन, उचित जुवति जन पायौ।
बरसत कुसुम मुदित नभ नाइक, इंद्र निसान बजायौ।
(जै श्री) हित हरिवंश रसिक राधापति, जस वितान जग छायौ`,
    meaningHindi: "आज वन में बड़ा सुंदर रास बनाया गया है। पवित्र और सुभग यमुना-तट पर मोहन ने बाँसुरी बजाई है। कल (कंठी), कंकन, किंकिनी और नूपुर की धुन सुनकर खग-मृग सच (सत्य) पा गए। युवतियों के मंडल के मध्य श्याम घन (काले मेघ) सारंग राग जमा रहे हैं।",
    meaningEnglish: "Today a beautiful Rasa has been arranged in the forest. On the pure and auspicious bank of Yamuna, Mohan played the flute. Hearing the sounds of neck-ornaments, bracelets, waist-bells and ankle-bells, birds and animals attained truth. In the center of the maidens' circle, dark Shyam established the Sarang raga. Tal, mridang, upang, muraj and daph joined to swell the ocean of rasa. Vrishabhanu's daughter displayed various beautiful fragrances from her limbs. Skilled in acting, with swaying locks and eyes, her eyebrows made Cupid dance. With 'tatta thai thai' she adopted new gaits, pleasing her husband, the king of Braj. The crown-jewel of all generous kings showered an ocean of happiness. Embraces, kisses and hugs - the young women received what was rightfully theirs. Indra, lord of heaven, joyfully rained flowers and played his kettle-drums. Hit Harivansh says: The fame of Rasik Radhapati has spread like a canopy over the world.",
    theme: "Grand Raas on Yamuna bank",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 37,
    firstLine: "चलहि किन मानिनी कुंज कुटीर",
    text: `चलहि किन मानिनी कुंज कुटीर।
तो बिनु कुंवर कोटि बनिता जुत, मथत मदन की पीर।
गद-गद सुर, विरहाकुल, पुलकित, स्रवत बिलोचन नीर।
क्वासि-क्वासि वृषभानु नंदिनी, बिलपत विपिन अधीर।
वंशी विसिख, व्याल मालावली, पंचानन पिक कीर।
मलयज गरल, हुताशन मारुत, साखामृग रिपु चीर।
(जै श्री) हित हरिवंश परम कोमल चित, चपल चली पिय तीर।
सुनि भयभीत बज्र को पंजर, सुरत-सूर रनधीर`,
    meaningHindi: "क्यों नहीं चलती हे मानिनी! कुंज-कुटीर में? तेरे बिना कोटि बनिताओं (युवतियों) के संग कुंवर (कृष्ण) मदन की पीड़ा को मथ रहे हैं। गद्गद सुर (रोध्र स्वर), विरहाकुल, पुलकित, नेत्रों से नीर (आँसू) बहाती हुई वृषभानु-नंदिनी अधीर होकर विपिन में बिलाप कर रही है।",
    meaningEnglish: "Why don't you go, O proud one, to the bower-cottage? Without you, the prince (Krishna) suffers the pangs of love even among millions of maidens. Vrishabhanu's daughter, with choked voice, afflicted by separation, thrilled, tears flowing from her eyes, laments impatiently in the forest. The flute is his arrow, the garland of snakes (around his waist), the five-faced one (Shiva) and cuckoo's call - all are like poison, fire and wind. The branch-dwelling enemy (the mind) is torn. Hit Harivansh says: O extremely tender-hearted one! You have gone to the beloved's direction. Hearing this, the heroine, frightened like a bird in a cage of thunder, yet brave in love's battle, rushes forth.",
    theme: "Viraha - Separation pangs",
    colorTheme: "twilight"
  },
  {
    id: 38,
    firstLine: "बेगि चलहि उठि गहर करति कत",
    text: `बेगि चलहि उठि गहर करति कत, निकुंज बुलावत लाल।
हा राधा राधिका पुकारत, निरखि मदन गज ढाल।
करत सहाइ सरद ससि मारुत, फुटि मिली उर माल।
दुर्गम तकत समर अति कातर, करहि न पिय प्रतिपाल।
(जै श्री) हित हरिवंश चली अति आतुर, श्रवण सुनत तेहि काल।
लै राखे गिरि-कुच बिच सुंदर, सुरत-सूर ब्रजबाल`,
    meaningHindi: "उठो, जल्दी चलो, गहर (घड़घड़ाहट) करते बादल, निकुंज में लाल बुला रहे हैं। हा राधा राधिका पुकार रहे हैं, मदन-गज-ढाल (कामदेव के समान) को देखकर। शरद के चंद्रमा और मारुत (वायु) सहायता कर रहे हैं, छाती पर माला फूटकर मिल गई है।",
    meaningEnglish: "Rise and go quickly; thundering clouds call, Lal summons to the Nikunj. 'Ha Radha, Radhika!' he calls, seeing the elephant-bannered Cupid. The Sharad moon and wind assist; the heart's garland bursts forth and meets him. Seeing the difficult battle ahead, she is extremely anxious; the beloved does not support her. Hit Harivansh says: She went forth with great eagerness the moment she heard. The Braj-maiden, brave in love's battle, was caught and held between the mountain-like breasts (of Shyam).",
    theme: "Radha rushes to meet Krishna",
    colorTheme: "twilight"
  },
  {
    id: 39,
    firstLine: "खेल्यौ लाल चाहत रवन",
    text: `खेल्यौ लाल चाहत रवन।
रचि-रचि अपने हाथ सँवारयौ, निकुंज भवन।
रजनी शरद मंद सौरभ सौं, शीतल पवन।
तो बिनु कुंवरि काम की वेदन, मेटव कवन।
चलहि न चपल बाल-मृगनैंनी, तजिव मवन।
(जै श्री) हित हरिवंश मिलव प्यारे की, आरति-दवन`,
    meaningHindi: "लाल रवन (शोभा) चाहते हुए खेल रहे हैं। अपने हाथों से रची-रचाकर निकुंज-भवन को सँवारा है। शरद रजनी में मंद सौरभ और शीतल पवन है। तेरे बिना कुंवरि (राधा) काम की वेदन को कौन मिटा सकता है? हे चंचल बाल-मृगनैंनी! चलो, मोह को त्यागो।",
    meaningEnglish: "Lal desires to play with splendor. With his own hands he has decorated the Nikunj mansion. The Sharad night has gentle fragrance and cool breeze. Without you, O princess, who can remove the pain of desire? O restless deer-eyed maiden! Go, abandon your pride. Hit Harivansh says: I shall arrange your meeting with the beloved; I am ready to undergo any distress.",
    theme: "Sakhi urging Radha to go",
    colorTheme: "twilight"
  },
  {
    id: 40,
    firstLine: "बैठे लाल निकुंज भवन",
    text: `बैठे लाल निकुंज भवन।
रजनी रुचिर, मल्लिका मुकुलित, त्रिविध पवन।
तू सखि काम केली, मनमोहन, मदन दवन।
वृथा गहर कत करति कृसोदरि, कारण कवन।
चपल चली तन की सुध बिसरेी, सुनत श्रवन।
(जै श्री) हित हरिवंश मिले रस-लंपट, राधिका रवन`,
    meaningHindi: "लाल निकुंज-भवन में बैठे हैं। रजनी रुचिर (सुंदर) है, मल्लिका के फूल मुकुलित हैं, त्रिविध पवन चल रही है। हे सखी! तू काम-क्रीड़ा, मनमोहन और मदन-दवन (कामदेव को दग्ध करने वाली) है। हे कृशोदरि! व्यर्थ गहर (गरजना) क्यों करती है, क्या कारण है?",
    meaningEnglish: "Lal sits in the Nikunj mansion. The night is delightful, jasmine buds bloom, the threefold breeze blows. O sakhi! You are the sport of love, the mind-enchanter, the burner of Cupid. O slender-waisted one! Why do you thunder in vain? What is the reason? Hearing with her ears, she has forgotten her bodily awareness and hurried away. Hit Harivansh says: The rasa-greedy one met Radhika's sweet voice.",
    theme: "Krishna waiting in Nikunj",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 41,
    firstLine: "प्रीति की रीति रंगीलाएी जानै",
    text: `प्रीति की रीति रंगीलाएी जानै।
जद्यपि सकल लोक चूड़ामनि, दीन अपनपौ मानै।
यमुना पुलिन निकुंज भवन में, मान मानिनी थानै।
निकट नवीन कोटि कामिनि कुल, धीरज मनहिं न आनै।
नश्वर नेह चपल मधुकर ज्यौं, आन-आन सौं बानै।
(जै श्री) हित हरिवंश चतुर सोई लालहिन, छाँड़ि मैंड पहिचानै`,
    meaningHindi: "प्रीति की रीति केवल रंगीला (प्रेमी) ही जानता है। यद्यपि वह सकल लोक-चूड़ामनि (संसार के शिरोमणि) है, परंतु अपने को दीन मानता है। यमुना-पुलिन के निकुंज-भवन में मान और मानिनी का स्थान है। निकट नवीन कोटि कामिनियों का कुल हो, तो भी धैर्य मन में नहीं आता।",
    meaningEnglish: "Only the lover knows the ways of love. Although he is the crown jewel of all worlds, he considers himself humble. On the Yamuna shore, in the Nikunj mansion, pride and the proud one have their place. Even with millions of fresh maidens nearby, no patience comes to the mind. Mortal love is like a restless bee, wandering from one to another. Hit Harivansh says: Only she is clever who, recognizing this, abandons her pride for Lal.",
    theme: "Wisdom of love - abandon pride",
    colorTheme: "blossom"
  },
  {
    id: 42,
    firstLine: "प्रीति न काहु की कानि बिचारै",
    text: `प्रीति न काहु की कानि बिचारै।
मारग अपमारग विथकित मन, को अनुसरत निवारै।
ज्यौं सरिता साँवन जल उमगत, सनमुख सिंधु सिधारै।
ज्यौं नादहि मन दियें कुरंगनि, प्रगट पारधी मारै।
(जै श्री) हित हरिवंश हिलग सारँग ज्यौं, सलभ सरीरहि जारै।
नाइक निपून नवल मोहन बिनु`,
    meaningHindi: "प्रीति किसी की कान (कान की बात) नहीं सुनती, कोई बिचार नहीं करती। मार्ग और अपमार्ग में विथकित (उलझा हुआ) मन किसी को अनुसरत (अनुसरण) या निवारत (रोक) नहीं करता। जैसे सावन में जल उमड़ती नदी सिंधु की ओर बढ़ती है, जैसे कुरंगिनी (हिरणी) नाद (ध्वनि) को सुनकर मन देकर पारधी (शिकारी) के सामने आ जाती है।",
    meaningEnglish: "Love does not listen to anyone's advice; it does not consider reason. The mind bewildered between right and wrong path follows no one's guidance or restraint. Just as a rain-swollen river in Savan rushes towards the ocean; just as a doe, hearing the sound, gives her heart and falls before the hunter. Hit Harivansh says: Like a Sarang (bird) burning its body, like a moth burning itself in fire - without the fresh, skillful Mohan...",
    theme: "Love knows no reason",
    colorTheme: "twilight"
  },
  {
    id: 43,
    firstLine: "अति नागरि वृषभानु किसोरी",
    text: `अति नागरि वृषभानु किसोरी।
सुनि दूतिका चपल मृगनैनी, आकरषत चितवन चित गोरी।
श्रीफल उरज कंचन सी देही, कटि केहरि गुन सिंधु झकोरी।
बैंनी भुजंग चन्द्र सत वदनी, कदलि जंघ जलचर गति चोरी।
सुनि ‘हरिवंश’ आजु रजनी मुख, बन मिलाइ मेरी निज जोरी।
जद्यपि मान समेत भामिनी, सुनि कत रहत भली री`,
    meaningHindi: "वृषभानु-किशोरी अत्यंत नागर (सुंदर नगर-वासिनी) है। दूतिका (संदेशवाहिका सखी) की बात सुनकर चपल मृग-नेत्री, आकर्षक चितवन वाली, चित (चित्त) को हरने वाली गौरी है। श्रीफल के समान उरज (स्तन), कंचन-सी देह, कटि केहरि (सिंह) के समान, गुणों के सिंधु से झकोरी (झाग) लगी हुई है।",
    meaningEnglish: "Vrishabhanu's daughter is extremely sophisticated. Hearing the message from the dasi-sakhi, the restless doe-eyed one, captivating in gaze, the fair one who steals the mind. Her breasts are like bel fruit, body like gold, waist like a lion, waves from the ocean of virtues. Her arms are like serpents, face like a hundred moons, thighs like banana stalks, gait stolen from aquatic creatures. Hearing 'Harivansh', tonight at the edge of night, 'Meet my own beloved in the forest.' Even with pride, O Bhāmini, how can you remain unmoved hearing this?",
    theme: "Sakhi's message to proud Radha",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "twilight"
  },
  {
    id: 44,
    firstLine: "चलि सुंदरि बोली वृंदावन",
    text: `चलि सुंदरि बोली वृंदावन।
कामिनि कंठ लागि किन राजहि, तूँ दामिनि मोहन नौतन घन।
कंचुकी सुरंग विविध रँग सारी, नख जुग ऊन बने तरे तन।
ये सब उचित नवल मोहन कौं, श्रीफल कुच जोवन आगम धन।
अतिसै प्रीति हुती अंतरगत, (जैश्री) हित हरिवंश चली मुकुलित मन`,
    meaningHindi: "चलो हे सुंदरी! वृंदावन बोल रहा है। हे कामिनि! कंठ लगाकर किन (किसने) राज किया है? तू मोहन की नौतन (नवीन) दामिनी (विद्युत) घन (बादल) है। कंचुकी में विविध रंग सारे, नख जुग (दोनों नाखून) ऊन (रेशम) बने हुए तन (शरीर) पर तारे हैं।",
    meaningEnglish: "Come, O beautiful one! Vrindavan calls. O Kamini! Who has conquered by embracing the neck? You are Mohan's fresh lightning-cloud. Your blouse is multi-colored, your two nails are like stars woven on the silk of your body. All this befits fresh Mohan; your bel-fruit breasts are wealth beyond reach. Such love exists within. Hit Harivansh says: With blooming heart, she went forth.",
    theme: "Vrindavan calls Radha",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "twilight"
  },
  {
    id: 45,
    firstLine: "आवति श्रीवृषभानु दुलारी",
    text: `आवति श्रीवृषभानु दुलारी।
कंचुकि कसि ऊपर हार छबि न्यारी।
कृस कटि उदर गँभीर नाभि पुट जघन नितंबनि भारी।
मनौं मृनाल भूषन भूषित भुज स्याम अंस पर धारी।
बैंनी भुजंग चन्द्र सत वदनी, कदलि जंघ जलचर गति चोरी।
रुचिर रेख अनुसारी।
जटित लवंग ललित नासा पर दसनावलि कृत कारी।
(जै श्री) हित हरिवंश प्रिय मिलन लै, चली मुदित मन भारी`,
    meaningHindi: "श्री वृषभानु-दुलारी आ रही है। कंचुकी (चोली) कसी हुई, ऊपर हार की न्यारी छबि है। कृश कटि (पतली कमर), गंभीर नाभि पुट (गहरा नाभि-कूप), जघन और नितंब भारी (भारी) हैं। मानो मृणाल (कमल-दंड) भूषन से भूषित भुजाएँ श्याम के अंस (कंधे) पर धारण की गई हों।",
    meaningEnglish: "Shri Vrishabhanu's beloved daughter comes. Her blouse is tight, a unique splendor of necklace above. Slender waist, deep navel, heavy hips and buttocks. Her arms, adorned with lotus-stalk-like ornaments, seem to rest on Shyam's shoulders. Her arms are like serpents, face like a hundred moons, thighs like banana stalks, gait stolen from aquatic creatures. Lovely lines adorn her body. A clove-like nose, beautiful teeth arranged artfully. Hit Harivansh says: She goes with a joyful heart to meet her beloved.",
    theme: "Radha goes to meet Krishna",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "golden"
  },
  {
    id: 46,
    firstLine: "विपिन घन कुंज रति केलि भुज मेलि रूचि",
    text: `विपिन घन कुंज रति केलि भुज मेलि रूचि,
परिहास आवेस बस, दलित दल मदन बल कोक रस कामिनी।
(जै श्री) हित हरिवंश सुनि लाल लावन्य भिदे, प्रिया अति सूर सुख सुरत रस धामिनी।
नव नागर नवल नागर किसोर मिलि, कुञ्ज कौमल कमल दलनि सिज्या रची।
गौर स्यामल अंग रुचिर तापर मिले, सरस मणि नील मनौं मृदुल कंचन खची।
सुरत नीबी निबंध हेत पिय, मानिनी – प्रिया की भुजनि में कलह मोंहन मची।
सुभग श्रीफल उरज पानि परसत, रोष – हुंकार गर्व देखौ माई अबला के बल रासि`,
    meaningHindi: "विपिन (वन) के घने कुंज में रति-क्रीड़ा के लिए भुजा मिलाकर रुचि (आनंद) से परिहास (हँसी-ठिठोली) और आवेश (उत्साह) से मदन-बल को दलित (नष्ट) करते हुए कोक-रस (प्रेम-रस) की कामिनी है। हरिवंश जी कहते हैं - लाल के लावण्य को सुनकर, प्रिया अति सूर (सूर्य के समान) सुख और सुरत-रस की धामिनी (धारक) है।",
    meaningEnglish: "In the dense forest bower, in love-sport, with arms entwined in delight, in jest and passion, the heroine of kok-rasa crushes Cupid's strength. Hit Harivansh says: Hearing of Lal's beauty, the beloved is the abode of supreme happiness and love-rasa. The fresh city-youth and the fresh maiden meet; a bed of soft lotus-petals is made in the bower. Their fair and dark limbs meet upon it; dark Shyam seems like soft gold studded with jewels. For the sake of loosening the navel's bond, the clever one creates a quarrel with his proud beloved. Touching her auspicious bel-fruit breasts and water-pot-like breasts, she shows anger, pride and haughtiness. O mother! See the strength of this delicate girl!",
    theme: "Forest bower union",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 47,
    firstLine: "देखौ माई अबला के बल रासि",
    text: `देखौ माई अबला के बल रासि।
अति गज मत्त निरकुंस मोहन; निरखि बँधे लट पासि।
अबहीं पंगु भई मन की गति; बिनु उद्यम अनियास।
तब की कहा कहौं जब प्रिय प्रति; चाहत भृकुटि बिलास।
कच संजमन व्याज भुज दरसति; मुसकनि वदन विकास।
हा हरिवंश अनीति रीति हित; कत डारति तन त्रास।`,
    meaningHindi: "हे माई! देखो अबला (नारी) के बल की राशि (पूँजी)। अति गज (हाथी) के समान मत्त और निरंकुश मोहन, देखकर उसके पास लट (लटें) बँध गए हैं। अभी मन की गति पंगु हो गई, बिना उद्यम के अनियास (अनायास) ही। तब मैं क्या कहूँ जब प्रिय प्रति (एक-दूसरे) भृकुटि (भौंहों) के विलास चाहते हैं।",
    meaningEnglish: "O mother! See the capital of a woman's power. Mohan, intoxicated and uncontrollable like a rutting elephant, stands bound by her locks. Just now the mind's movement became lame, effortlessly and spontaneously. What can I say then when the lovers desire the sport of eyebrows? Pretending to arrange her hair, she shows her arm; her face blooms with a smile. Ha! Hit Harivansh says: O Hit! This is unconventional yet the way of love; why does the body tremble with fear?",
    theme: "Power of feminine love",
    colorTheme: "blossom"
  },
  {
    id: 48,
    firstLine: "नयौ नेह, नव रंग, नयौ रस, नवल श्याम वृषभानु किशोरी",
    text: `नयौ नेह, नव रंग, नयौ रस, नवल श्याम वृषभानु किशोरी।
नव पीताम्बर, नवल चूनरी नई-नई बूंदन भीजत गोरी।
नव वृन्दावन हरित मनोहर, नव चातक बोलत मोर-मोरी।
नव मुरली जु मालार नई गति, श्रवण सुनत आए घन घोरी।
नव भूषण नव मुकुट बिराजत, नई-नई उरप लेत थोरी-थोरी।
(जै श्री) हित हरिवंश आशीस देत मुख, चिरजीवौ भूतल यह जोरी`,
    meaningHindi: "नया प्रेम, नया रंग, नया रस - नवल श्याम और वृषभानु-किशोरी। नव पीताम्बर, नव चुनरी, नई-नई बूंदों से भीगी गोरी। नव वृन्दावन हरित और मनोहर, नए चातक और मोर-मोरिनी बोल रहे हैं। नई मुरली जो मालार (राग) की नई गति से बज रही है, श्रवण सुनकर घन घोरी (बादल) आ रहे हैं।",
    meaningEnglish: "New love, new color, new rasa - fresh Shyam and Vrishabhanu's daughter. New yellow garments, new chunari, Gauri drenched with fresh drops. New Vrindavan is green and enchanting; new chatak birds and peacocks call. The new flute plays in the new gait of Malar raga; hearing it, dense clouds gather. New ornaments and new crown shine; they steal the heart little by little. Hit Harivansh says with his mouth giving blessings: May this pair live forever on earth.",
    theme: "Ever-newness of divine love",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "blossom"
  },
  {
    id: 49,
    firstLine: "देखि सखी राधा पिय केलि",
    text: `देखि सखी राधा पिय केलि।
ये दोउ खोरि खरिक गिरि गहवर, विहरत कुँवर कंठ भुज मेलि।
ये दोउ नवल किशोर रूप निधि, विटप तमाल कनक मनौ बेलि।
अधर अदन चुंबन परिरंभन, मिलन मधुर मधुप बिहबेलि।
तानि तानि चित चोरत परसपर, नख सिख रेख सुनैनि सहेलि।
(जै श्री) हित हरिवंश रस रीति जानि, रीझत राधा रसिक अबेलि`,
    meaningHindi: "हे सखी! राधा की पिय-केलि (प्रियतम के साथ लीला) देखो। ये दोनों खोरि-खरिक (कठोर) गिरि (पर्वत) के गहवर (गहरे स्थान) में कंठ और भुजा मिलाकर कुँवर (कृष्ण) विहर रहे हैं। ये दोनों नवल किशोर रूप के निधि हैं, तमाल वृक्ष और कनक (सोने) की बेलि के समान हैं।",
    meaningEnglish: "O sakhi! See Radha's pastimes with her beloved. In the deep caves of these hard mountains, the prince wanders with neck and arms entwined. Both youthful ones are treasures of beauty, like a tamal tree and a golden creeper. Lip-biting, kissing, embracing - their union is sweet like two intoxicated bees. Again and again they steal each other's hearts; from head to toe, marks of nails appear with ease. Hit Harivansh says: Knowing the ways of rasa, Radha, the clever rasik, becomes pleased.",
    theme: "Witnessing the divine union",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 50,
    firstLine: "वन के फूलन सौं रंग न्यारो",
    text: `वन के फूलन सौं रंग न्यारो।
वृन्दावन को बन अति सोभित, मदन को आधारो।
सकल सुर सुंदरी नभ ते बरसत, अति अनुराग उजारो।
मद मदन मथन करत दोऊ दल, रति रन रस भारो।
निखिल निरखत रसिक ललितादिक, करत स्नेह पुकारो।
(जै श्री) हित हरिवंश रसिक राधापति, विविध कल माधुरी kimapi नाहिं बची।
प्रणयमय रसिक ललितादि लोचन चषक, पिवत मकरंद सुख-रासि अंतर सची`,
    meaningHindi: "वन के फूलों से रंग न्यारा (अद्भुत) है। वृन्दावन का वन अत्यंत सोभित है, मदन (कामदेव) का आधार बना हुआ है। सकल सुर-सुंदरी नभ से बरस रही हैं, अत्यंत अनुराग से उजारा (प्रकाशित) है। मद और मदन का मथन करते हुए दोनों दल (पक्ष), रति-रण-रस से भरे हुए हैं।",
    meaningEnglish: "The color of the forest flowers is unique. Vrindavan's forest is extremely splendid, the very foundation of Cupid. All celestial beauties shower from the sky, illuminating it with deep love. Both sides churn intoxication and Cupid, filled with the rasa of love's battle. Lalita and other sakhis watch everything and call out with affection. Hit Harivansh says: O Rasik Radhapati! No sweetness of any art remains hidden. The love-filled eyes of Lalita and friends become cups, drinking the honey-nectar of joy's heap stored within.",
    theme: "Vrindavan as foundation of love",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "blossom"
  },
  {
    id: 51,
    firstLine: "दान दै री नवल किशोरी",
    text: `दान दै री नवल किशोरी।
माँगत लाल लाड़िलौ नागर, प्रगट भई दिन दिन की चोरी।
नव नारंग कनक हीरावली, विद्रुम सरस जलज मणि गोरी।
पूरित रस पीयूष जुगल घट, कमल कदली खंजन की जोरी।
तोपै सकल सौंज दामन की, कटि सतरात कुटिल दृग भोरी।
नूपुर रव किंकिनी पिसुन घर,
(जै श्री) हित हरिवंश कहत नहिं थोरी`,
    meaningHindi: "दान दो हे नवल किशोरी! लाल लाड़िला नागर माँग रहा है, दिन-दिन की चोरी (गुप्त प्रेम-लीला) प्रगट हो गई है। नए नारंग (नारंगी), कनक-हीरावली, विद्रुम, सरस जलज-मणि के समान गोरी। रस-पीयूष से पूरित जुगल घट (हृदय), कमल-कदली-खंजन की जोड़ी।",
    meaningEnglish: "Give charity, O fresh maiden! The beloved Lal, the clever one, asks; the daily theft (secret love) has become manifest. You are like fresh oranges, golden diamonds, coral, and an elegant water-born jewel, O fair one. Both your pots (breasts) are filled with rasa-nectar; you are a pair of lotus, plantain and wagtail. All the beauty of your waist-veil is before him; your waist shines, your eyes are crooked and captivating. The sound of ankle-bells and waist-bells fills every house. Hit Harivansh says: Her glory cannot be described in a little.",
    theme: "Krishna asking for love",
    colorTheme: "golden"
  },
  {
    id: 52,
    firstLine: "देखौ माई सुंदरता की सींवान",
    text: `देखौ माई सुंदरता की सींवान।
ब्रज नवतरुणि कदम्ब नागरी, निरखि करत अधग्रीवान।
जो कोउ कोटि कलप lagi जीवै, रसना कोटिक पावै।
ताउ रुचिर वदनारविंद की, शोभा कहत न आवै।
देव-लोक, भू-लोक, रसातल, सुनि कवि-कुल मति डरिये।
सहज माधुरी अंग-अंग की, कहि कासौं पटतरिये।
(जै श्री) हित हरिवंश प्रताप रूप गुन, वय बल स्याम उजागर।
जाकी भ्रू विलास बस पशुरिव, दिन विथकित रस सागर`,
    meaningHindi: "हे माई! सुंदरता की सींवान (सीमा) देखो। ब्रज की नव-तरुणी कदंब-नागरी (सर्वोत्तम), देखकर अधग्रीवान (गर्दन झुकाकर) करती है। जो कोई करोड़ों कल्प तक जीए और करोड़ों रसनाएँ पाए, तब भी रुचिर वदनारविंद (सुंदर मुख-कमल) की शोभा कही नहीं जा सकती।",
    meaningEnglish: "O mother! See the limit of beauty. The best among young Braj maidens, the kadamba-city damsel, bends her neck in admiration seeing it. Even if someone lives for millions of kalpas and has millions of tongues, the splendor of that charming lotus-face cannot be described. The deva-loka, earth and rasatal - hearing this, the poet-clan's intelligence trembles. The natural sweetness of every limb - who can be trusted to describe it? Hit Harivansh says: Shyam's glory, beauty, virtues, youth and strength are manifest. By the play of whose eyebrows even the animals (of Vrindavan) become bewildered, the ocean of rasa remains agitated day and night.",
    theme: "Ineffable beauty of Radha",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "golden"
  },
  {
    id: 53,
    firstLine: "देखौ माई अबला के बल रासि",
    text: `देखौ माई अबला के बल रासि।
अति गज मत्त निरकुंस मोहन; निरखि बँधे लट पासि।
अबहीं पंगु भई मन की गति; बिनु उद्यम अनियास।
तब की कहा कहौं जब प्रिय प्रति; चाहत भृकुटि बिलास।
कच संजमन व्याज भुज दरसति; मुसकनि वदन विकास।
हा हरिवंश अनीति रीति हित; कत डारति तन त्रास`,
    meaningHindi: "हे माई! अबला के बल की राशि देखो। हाथी के समान मत्त और निरंकुश मोहन, देखकर उसके पास लटें बँध गए हैं। अभी मन की गति पंगु हो गई, बिना उद्यम के अनियास ही। तब मैं क्या कहूँ जब प्रिय-प्रति भौंहों के विलास चाहते हैं।",
    meaningEnglish: "O mother! See the power of this delicate woman. Mohan, intoxicated and uncontrollable like a rutting elephant, stands bound by her locks. Just now the movement of his mind became lame, effortlessly and spontaneously. What can I say when the lovers desire the sport of eyebrows? Pretending to arrange her hair, she reveals her arm; her face blooms with a smile. Ha! Hit Harivansh says: This is love's unconventional way, O Hit! Why does the body tremble with fear?",
    theme: "Feminine power in love",
    colorTheme: "blossom"
  },
  {
    id: 54,
    firstLine: "नयौ नेह, नव रंग, नयौ रस, नवल श्याम वृषभानु किशोरी",
    text: `नयौ नेह, नव रंग, नयौ रस, नवल श्याम वृषभानु किशोरी।
नव पीताम्बर, नवल चूनरी नई-नई बूंदन भीजत गोरी।
नव वृन्दावन हरित मनोहर, नव चातक बोलत मोर-मोरी।
नव मुरली जु मालार नई गति, श्रवण सुनत आए घन घोरी।
नव भूषण नव मुकुट बिराजत, नई-नई उरप लेत थोरी-थोरी।
(जै श्री) हित हरिवंश आशीस देत मुख, चिरजीवौ भूतल यह जोरी`,
    meaningHindi: "नया प्रेम, नया रंग, नया रस - नवल श्याम और वृषभानु-किशोरी। नव पीताम्बर, नव चुनरी, नई-नई बूंदों से भीगी गोरी। नव वृन्दावन हरित और मनोहर, नए चातक और मोर-मोरिनी बोल रहे हैं। नई मुरली मालार राग की नई गति से बज रही है, श्रवण सुनकर घन घोरी आ रहे हैं।",
    meaningEnglish: "New love, new color, new rasa - fresh Shyam and Vrishabhanu's daughter. New yellow garments, new chunari, Gauri drenched with fresh drops. New Vrindavan is green and enchanting; new chatak birds and peacocks call. The new flute plays in the new gait of Malar raga; hearing it, dense clouds gather. New ornaments and new crown shine; they steal the heart little by little. Hit Harivansh says with his mouth giving blessings: May this pair live forever on earth.",
    theme: "Ever-fresh divine pastimes",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "blossom"
  },
  {
    id: 55,
    firstLine: "आजु दोू दामिनी मिलि बहसी",
    text: `आजु दोू दामिनी मिलि बहसी।
बिच लै श्याम घटा अति नूतन, ताके रंग रसी।
एक चमकि चहुं ओर सखी री, अपने सुभाय लसी।
आई एक सरस गहनो में, दुहुन भुज बीच बसी।
अंबुज नील उभय विधु राजत, तिनकी चलन खसी।
(जै श्री) हित हरिवंश लोभ भेंटन मन, पूरन शरद शसी`,
    meaningHindi: "आज दो दामिनियाँ (विद्युतें) मिलकर बहसीं (चमकीं)। बीच में अति नूतन श्याम घटा लेकर, उसके रंग में रसी हुई। एक चारों ओर चमकी, हे सखी! अपने सुभाव से लसी (शोभित) हुई। एक सरस गहन (गहरी) में आई, दोनों भुजाओं के बीच बसी।",
    meaningEnglish: "Today two lightnings met and flashed. In between, taking the very fresh dark cloud, they became colored by its hue. One flashed in all directions, O sakhi, shining with her own nature. One came into the deep embrace, seated between two arms. Both moons shone upon the blue lotus; their movements were entwined. Hit Harivansh says: The mind desires such a meeting; the Sharad full moon is complete.",
    theme: "Union of Radha and Krishna",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "midnight"
  },
  {
    id: 56,
    firstLine: "हौं बलिजानौ नागरी श्याम",
    text: `हौं बलिजानौ नागरी श्याम।
ऐसे ही रंग करौ निशि-वासर, वृन्दाविपिन कुटी अभिराम।
हास विलास सुरत रस सींचन, पशुपति-दग्ध जिवावत काम।
(जै श्री) हित हरिवंश लोल लोचन अली, करहु न सफल सकल सुखदाम`,
    meaningHindi: "मैं बलि जाऊँ नागरी श्याम को। ऐसे ही रंग में रात-दिन बिताऊँ, वृन्दावन-विपिन की अभिराम कुटी में। हास, विलास, सुरत-रस का सींचन - पशुपति (शिव) द्वारा दग्ध कामदेव को पुनः जीवित कर देने वाला।",
    meaningEnglish: "I am sacrificed to the city-beloved Shyam. May I spend day and night in such colors, in the charming cottage of Vrindavan forest. Laughter, play, watering the rasa of love - this revives Kamadeva whom Shiva burned. Hit Harivansh says: O restless-eyed bee! Do not make futile the abode of all happiness.",
    theme: "Prayer to remain in Vrindavan",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "twilight"
  },
  {
    id: 57,
    firstLine: "प्रथम यथामति प्रणौं, श्रीवृन्दावन अति रम्य",
    text: `प्रथम यथामति प्रणौं, श्रीवृन्दावन अति रम्य।
श्रीराधिका कृपा बिनु, सबके मनन अगम्य।
वर यमुनाजल सींचन, दिनहीन शरद-बसंत।
विविध भाँति सुमनस के, सौरभ अली-कुल मंत।
अरुण नूत पल्लव पर, कूजत कोकिल कीर।
निर्त्तन करत सिखीकुल, अति आनंद अधीर।
बहत पवन रुचिदायक, शीतल-मंद-सुगंध।
अरुण, नील, सित मुकुलित, जहाँ तहाँ पूषण-बंधु।
अति कमनीय विराजत, मंदिर नवल निकुंज।
सेवत सगन प्रीतिजुत, दिन मीनध्वज-पुंज।
रसिक-रासि जहाँ खेलत, श्यामा-श्याम किशोर।
उभय-बाहु-परिरंजित, उठे उनींदे भोर।
कनक कपिस पट शोभित, सुभग साँवरे अंग।
नील वसन कामिनी उर, कंचुकी कसूँभी सुरंग।
ताल रबाब मुरज डफ, बाजत मधुर मृदंग।
सरस उकति-गति सूचत, वर बाँसुरी मुख चंग।
दोू मिलि चाँचर गावत, गौरी राग अलाप।
मानस मृग बल भेदत, भृकुटि धनुष दृग चाप।
दोू कर तारिणु पटकत, लटकत इत उत जात।
हो-हो-होरी बोलत, अति आनंद kulakaat।
रसिक लाल पर मेलत, कामिनी बंधनधूरि।
पिय पिचकारिणु चिरकत, तकि-तकि कुंकुम पूरि।
कबहुँ-कबहुँ चंदन तरु, निर्मित तरल हिंडोल।
चढ़ि दोू जन झूलत, फूलत करत कलोल।
वर हिंडोल झँकोरनि, कामिनी अधिक डरात।
पुलकि-पुलकि वेपथ अंग, प्रीतम उर लपटात।
हित चिंतक निज-चेरिनु, उर आनंद न समात।
निरखि निपट नैननि सुख, तृण तोरतिं बलि जात।
अति उदार विवि सुंदर, सुरत सूर सुकुमार।
(जै श्री) हित हरिवंश करौ दिन, दोू अचल विहार`,
    meaningHindi: "प्रथम अपनी यथामति (यथासामर्थ्य) श्री वृन्दावन को प्रणाम करता हूँ, जो अति रमणीय है। श्री राधिका की कृपा के बिना यह सबके मनन से अगम्य है। यमुना-जल का सींचन, दीन-हीनों के लिए शरद-बसंत, विविध सुमनों का सौरभ, भौंरों का कुल - यहाँ सब मौजूद है।",
    meaningEnglish: "First, according to my ability, I bow to Shri Vrindavan, supremely delightful. Without Radhika's mercy, it is inaccessible to all minds. The watering of Yamuna's waters, Sharad-Basant for the helpless, various flowers' fragrance, the swarm of bees - all are here. On reddish new leaves, cuckoos and parrots sing; peacocks dance with uncontrolled joy. A pleasing, cool, gentle, fragrant wind blows. Red, blue and white buds bloom everywhere; the friend of the sun (lotus) is present. Most charming is the new Nikunj mansion, served by the loving sakhis during the day. There the rasik group plays - Shyama and Shyam, youthful. Embraced by each other's arms, they rise in sleepy dawn. Adorned with golden-yellow garments, the charming dark body. On the fair one's chest, a blue garment and kesari blouse. Taal, rabab, muraj, daph and sweet mridang play. The excellent flute and chang indicate sweet gestures. Both together sing chaachar (a song type) in Gauri raga. Piercing the mind-deer, eyebrows become bow and eyes arrows. Both hands play taarini (a rhythmic pattern), swaying here and there. Calling 'Ho-Ho-Hori!' with extreme bliss and joy. The rasik Lal meets the maiden, bondage of Kamadevi. He sprays her with pichkari, aiming again and again, filling her with kumkum. Sometimes on a sandalwood tree, a liquid swing is made; both climb and swing, blooming and playing. The swing's motion frightens the maiden; trembling, she clings to her beloved's chest. Hit Harivansh, the well-wisher and own servant, cannot contain the joy in his heart. Seeing this nectar for the eyes, he is sacrificed even to a blade of grass. Most generous, variously beautiful, brave and delicate in love's battle. Hit Harivansh says: May I spend my days in this unwavering pastime.",
    theme: "Glorification of Vrindavan's daily pastimes",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "blossom"
  },
  {
    id: 58,
    firstLine: "तेरे हित लैन आई, वन तें श्याम पठाई",
    text: `तेरे हित लैन आई, वन तें श्याम पठाई,
हरत कामिनि घन कदन काम कौ।
काहे कौं करत बाधा, सुनि री चतुर राधा,
भैंटि कैं मैंटि री माई प्रगट जगत भौ।
देखि री रजनी नीकी, रचना रुचिर पी की,
पुलिन नलिन नभ उदित रोहिणी-धौ।
तू तौव सखी सयानी, तैं मेरी एकौ न मानी,
हौं तोसौं कहत हारी जुवति jugati सौं।
मोहन लाल छबीलौ, अपने रंग रंगीलौ,
मोहत भिहंग पशु मधुर मुरली रौ।
ते तौव गनत तन जीवन जीवन तव,
(जै श्री) हित हरिवंश हरि भजहि भामिनि जौ`,
    meaningHindi: "तेरे हित के लिए आई हूँ, वन से श्याम ने पठाया है, हे कामिनि! घन (बादल) कदन (काटना) काम को हर रहे हैं। हे चतुर राधा! क्यों बाधा करती हो? सुनो - भेंट हो जाए तो मैट (मैत्री) हो जाए, हे माई! यह जगत में प्रगट भय (आनंद) है।",
    meaningEnglish: "I have come for your benefit; Shyam sent me from the forest, O Kamini! The clouds are dispelling the heat of desire. O clever Radha! Why do you create obstacles? Listen - if there is a meeting, friendship follows, O mother! This is the manifest joy in the world. See, the night is beautiful, the beloved's creation is charming; the lotus shore, the sky with rising Rohini (moon). You are wise, O sakhi; you did not heed even one of my words. I have tired of telling you with all devices. Mohan Lal is charming, colorful in his own hues; birds and animals are enchanted by his sweet flute. He now counts your body and life as his own life. Hit Harivansh says: O Bhāmini! If you worship Hari...",
    theme: "Sakhi mediates between Radha-Krishna",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "twilight"
  },
  {
    id: 59,
    firstLine: "यह जु एक मन बहुत थौर करि",
    text: `यह जु एक मन बहुत थौर करि, कहि कौनैं सचु पायौ।
जहाँ-तहाँ विपति जार-जुवती लौं, प्रगट पिंगला गायौ।
द्वै तुरंग पर जोर चढ़त हथ, परत कौन पै धायौ।
कहि धौं कौन अंक पर राखै, जो गनिका सुत जायौ।
(जैश्री) हित हरिवंश प्रपंच बंच सब, काल व्याल कौ खायौ।
यह जिय जानि श्याम-श्यामा पद, कमल-संगि सिर नायौ`,
    meaningHindi: "यह एक मन बहुत थौर (ठिकाने) करता है, किसने सच पाया है? जहाँ-तहाँ विपति जार-जुवती के लिए प्रगट होती है, पिंगला गाय (गर्दभ) की तरह। दो तुरंगों (घोड़ों) पर जोर चढ़ता हाथ, किसके पैरों पर गिरा? कौन धौं (धैर्य) रखेगा जो गनिका का पुत्र हो।",
    meaningEnglish: "This one mind makes many excuses; who has found truth in this? Everywhere danger appears for the paramour and his beloved, like a Pingala (tawny) cow/donkey. A hand that mounts two horses - on whose feet did it fall? Who will have patience if he is the son of a prostitute? Hit Harivansh says: All deceit and trickery are eaten by the serpent of time. Knowing this in the heart, one should bow one's head at the lotus feet of Shyam-Shyama.",
    theme: "Renounce deceit, surrender to Shyam-Shyama",
    colorTheme: "river"
  },
  {
    id: 60,
    firstLine: "कहा कहौं इन नैनन केी बात",
    text: `कहा कहौं इन नैनन केी बात।
ये अली प्रिय-वदन-अंबुज रस, अतके अंत न जात।
जब-जब रुकत पलक सम्पुट लट, अति आतुर अकुलात।
लंपट लव निमेष अंतर तें, अलप कलप सत सात।
श्रuti पर कंज, दृगंजन कुछ बिच, मृगमद ह्वै न समात।
(जै श्री) हित हरिवंश नाभि-सर-जलचर, जाँचत साँवल गात`,
    meaningHindi: "इन नेत्रों की बात क्या कहूँ? ये नेत्र प्रिय-वदन-अंबुज (प्रियतम के मुख-कमल) के रस में अली (भौंरे) हैं, अंत नहीं पाते। जब-जब पलकें सम्पुट (बंद) होती हैं और लटें रुकती हैं, तो अति आतुर और अकुलाते हैं।",
    meaningEnglish: "What can I say about these eyes? They are like bees at the nectar of the beloved's lotus-face, finding no end. Whenever the eyelids close and the locks pause, they become extremely restless and agitated. Even for a fraction of a nimisha, the greedy one feels like many kalpas. Lotus-born Shruti (Vedas) and the pupils - between them musk cannot be contained. Hit Harivansh says: The fish of the navel-lake examines the dark body.",
    theme: "Eyes longing for beloved's face",
    colorTheme: "peacock"
  },
  {
    id: 61,
    firstLine: "आजु सखी वन में जु बने प्रभु, नाचत हैं ब्रजमंडन",
    text: `आजु सखी वन में जु बने प्रभु, नाचत हैं ब्रजमंडन।
वैस किशोर जुवति अंसन पर, दिये विमल भुज दंडन।
कोमल कुटिल अलक सुठि शोभित, अवलंबित युग गंडन।
मानहु मधुप थकित रस-लंपट, नील कमल के खंडन।
हास-विलास हरत सबकौ मन, काम समूह विहंडन।
(जै श्री) हित हरिवंश करत अपनौ जस, प्रगट अखिल ब्रह्मंडन`,
    meaningHindi: "आज हे सखी! वन में जु बने प्रभु (श्री कृष्ण) ब्रजमंडन (ब्रज के शिरोमणि) नाच रहे हैं। वैसी किशोर-जुवति (राधा) ने अपनी कंधों पर उनके विमल (निर्मल) भुज-दंड रख दिए हैं। कोमल कुटिल अलकें सुठि (सुंदरता) से शोभित हैं, दोनों गंडों (गालों) पर अवलंबित (टिकी हुई) हैं।",
    meaningEnglish: "Today, O sakhi, the Lord who has assumed form in the forest dances as the ornament of Braj. The youthful maiden has placed his pure arms like rods upon her shoulders. Soft, curly locks are beautifully adorned, resting on both cheeks. They seem like tired bees, greedy for rasa, breaking the blue lotus. His laughter and play steal everyone's mind, defeating the armies of Cupid. Hit Harivansh says: He manifests his own glory throughout the entire universe.",
    theme: "Krishna dancing in Vrindavan",
    image: "/images/raas-mandala.jpg",
    colorTheme: "golden"
  },
  {
    id: 62,
    firstLine: "खेलत रास दुलहिनी दूलहु",
    text: `खेलत रास दुलहिनी दूलहु।
सुनहु न सखी सहित ललितादिक, निरखि-निरखि नैनन किन फूलहु।
अति कल मधुर महा मोहन धुनि, उपजत हंस सुता के कूलहु।
थेई थेई बचन मिथुन मुख निसरत, सुनि-सुनि देह दशा किन भूलहु।
मृदु पदन्यास उठत कुंकुम रज, अद्भुत बहत समीर दुकूलहु।
कबहुं श्याम श्यामा दसनांचल, कच-कुच हार छुवत भुजमूलहु।
अति लावन्य रूप अभिनय गुन, नाहिंं कोटि काम समतूलहु।
भ्रकुटि विलास हास रस बरसत,
(जै श्री) हित हरिवंश प्रेम रस झूलहु`,
    meaningHindi: "दुलहिनी (राधा) और दूलहा (कृष्ण) रास खेल रहे हैं। हे सखी! ललिता आदि के साथ सुनो, बार-बार देखकर आँखें कैसे नहीं फूलतीं (आनंद से भर जाती हैं)? अति कल (कला) मधुर महा-मोहन धुनि से हंस-सुता (यमुना) के कूल (तट) पर आनंद उपज रहा है।",
    meaningEnglish: "The bride and groom play the Rasa. Listen, O sakhi, along with Lalita and friends - seeing again and again, how can the eyes not blossom with joy? The supremely sweet and enchanting melody creates bliss on the banks of Yamuna (daughter of the swan). 'Thai thai' words emerge from both mouths; hearing this, the body's condition forgets itself. With soft footsteps, kumkum dust rises; a wonderful breeze makes the garments flutter. Sometimes Shyam and Shyama's lip-ends, hair and necklace touch the root of their arms. Such beauty, form, acting and virtues - not even millions of Kamadevas are equal. With the play of eyebrows, laughter and raining rasa. Hit Harivansh says: Swing in the rasa of prema.",
    theme: "Bride and groom in Rasa",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 63,
    firstLine: "मोहन मदन त्रिभंगी",
    text: `मोहन मदन त्रिभंगी।
मोहन मुनि-मन-रंगी।
मोहन मुनि सघन प्रगट परमानंद, गुण गंभीर गुपाला।
सीस किरीट श्रवण मणि-कुंडल, उर मंडित बनमाला।
पीताम्बर तन-धातु विचित्रित, कटि किंकिनि कटि चंगी।
नख-मणि तरणि चरन सरसीरुह, मोहन मदन त्रिभंगी।
मोहन बेनु बजावै।
इहि रव नारी बुलावै।
आईं ब्रज नारी सुनत वंशी-रव, गृह पति बंधु बिसारे।
दरसन मदन गोपाल मनोहर, मनसिज ताप निवारे।
हरषित वदन, बंक अवलोकन, सरस मधुर धुनि गावै।
मधुमय श्याम समान अधर धरि, मोहन बेनु बजावै।
रास रच्यौ वन माहीं।
विमल कल्पतरु छाहीं।
विमल कल्पतरु तीर सुपेसल, शरद रैन वर चंदा।
शीतल मंद सुगंध पवन बहै, तहाँ खेलत नन्दनन्द।
अद्भुत ताल मृदंग मनोहर, किंकिनी शब्द कराहीं।
यमुना पुलिन रसिक रस-सागर, रास रच्यौ वन माहीं।
देखत मधुकर केली।
मोहे खग, मृग, बेली।
मोहे मृग-धेनु सहित सुर-सुंदरी, प्रेम मगन पत छूटे।
उदुगन चकित, थकित शशि मंडल, कोटि मदन मन लूटे।
अधर पान परिरंभन अतिरस, आनंद मगन सहेली।
(जै श्री) हित हरिवंश रसिक सचु पावत, देखत मधुकर केली`,
    meaningHindi: "मोहन मदन-त्रिभंगी (तीन स्थानों से मुड़े हुए) हैं, मुनि-मन को रंगने वाले। मुनियों के मन में सघन (गहन) परमानंद प्रगट करने वाले, गुणों के गंभीर गोपाल। सिर पर किरीट, कानों में मणि-कुंडल, उर पर बनमाला। पीताम्बर, विचित्र तन-धातु, कटि पर किंकिनी।",
    meaningEnglish: "Mohan is the three-bend Cupid, coloring the minds of sages. He manifests dense supreme bliss in the minds of sages; the deep repository of virtues, Gopal. Crown on head, jeweled earrings in ears, forest-garland on chest. Yellow garments, body painted with minerals, waist-bells at the waist. Jewel-like nails, lotus feet, Mohan the three-bend Cupid. Mohan plays the flute; hearing this sound, women call out. The women of Braj come hearing the flute-sound, forgetting home, husband and relatives. The sight of Madan Gopal, the mind-stealer, removes the fever of Cupid. With joyful face, sidelong glance, he sings sweet melodies. Bearing the honey-like dark lips, Mohan plays the flute. He arranged the Rasa in the forest, in the shade of the pure Kalpataru. On the pure Kalpataru shore, on a Sharad night with excellent moon, cool gentle fragrant wind blows; there plays Nand's son. Wonderful tal, mridang enchant; the sound of waist-bells resounds. On the Yamuna shore, the rasik ocean of rasa arranged the Rasa in the forest. Seeing the bee-like pastimes, birds, animals and creepers are enchanted. Deer and cows with celestial beauties are immersed in prema, their garments slip. The directions are amazed, the moon's orb tires; millions of Cupids have their minds looted. Lips' nectar, embraces, supreme rasa - the sakhis are immersed in bliss. Hit Harivansh says: The rasik attains truth by seeing these honey-like pastimes.",
    theme: "Glory of Krishna's form and Raas",
    image: "/images/peacock-flute.jpg",
    colorTheme: "peacock"
  },
  {
    id: 64,
    firstLine: "बेनु माई बाजै वंशीवट",
    text: `बेनु माई बाजै वंशीवट।
सदा बसंत रहत वृन्दावन, पुलिन पवित्र सुभग यमुना तट।
जटित क्रीत, मकराकृत कुंडल, मुख अरविंद भ्रमर मानौं लट।
दसनन कुंद कली छबि लज्जित, सज्जित कनक समान पीतपट।
मुनि मन ध्यान धरत नहिं पावत, करत विनोद संग बालक भट।
दास अनन्य भजन रस कारण,
(जै श्री) हित हरिवंश प्रगट लीला नट`,
    meaningHindi: "हे माई! वंशीवट पर बाँसुरी बज रही है। वृन्दावन में सदा बसंत रहता है, पवित्र और सुभग यमुना-तट पर। जटित क्रीत (मुकुट), मकर-आकृति कुंडल, मुख कमल पर भ्रमर मानो लट (लता) हो। दाँत कुंद-कली की छबि से लज्जित, कनक के समान पीताम्बर सज्जित।",
    meaningEnglish: "O mother! The flute plays at Vanshivat. Eternal spring remains in Vrindavan, on the pure and auspicious Yamuna shore. Crown with jewels, fish-shaped earrings, his lotus face seems to have a bee-creeper upon it. His teeth put kunda buds to shame; he is adorned in yellow garments like gold. Sages cannot find him even in meditation; he sports with cowherd boys. For the sake of the rasa of exclusive devotional service, Hit Harivansh says: He is the manifest actor of lila.",
    theme: "Flute at Vanshivat",
    image: "/images/peacock-flute.jpg",
    colorTheme: "peacock"
  },
  {
    id: 65,
    firstLine: "मूल-मदन मदन धन निकुंज खेलत हरि",
    text: `मूल-मदन मदन धन निकुंज खेलत हरि,
राका रुचिर सरद रजनी।
यमुना पुलिन तट सुरतरु के निकट,
रचित रास चलि मिलि सजनी।।
वाजत मृदु मृदंग नाचत सबै सुधंग;
तैं न श्रवन सुन्यौ बैंनु बजनी।
(जै श्री) हित हरिवंश प्रभु राधिका रमन,
मोकौं भावै माई जगत भगत भजनी`,
    meaningHindi: "मूल-मदन (कामदेव का मूल), मदन-धन (धन), निकुंज में खेलते हुए हरि, राका (पूर्णिमा) की रुचिर सरद रजनी (रात्रि) में। यमुना-पुलिन तट पर सुरतरु (कल्पतरु) के निकट रास रचकर सजनी (सखी) मिली।",
    meaningEnglish: "Hari, the source of Cupid, the wealth of Cupid, plays in the Nikunj on the delightful Sharad full-moon night. On the Yamuna shore, near the wish-fulfilling tree, the Rasa is arranged; come, O sakhi. Soft mridangs play, all dance gracefully; have you not heard the flute's sound? Hit Harivansh says: O Lord, Radhika-raman! This pleases me, O mother - the world's devotees worship You.",
    theme: "Hari plays in Nikunj",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 66,
    firstLine: "विहरत दोऊ प्रीतम कुंज",
    text: `विहरत दोऊ प्रीतम कुंज।
अनुपम गौर स्याम तन सोभा, वन वरषत सुख पुंज।।
अद्भुत खेत महा मनमथ कौ, दुंदुभि भूषण राव।
जूझत सुभट परस्पर अँग-अँग, उपजत कोटिक भाव।।
भर संग्राम अमित अति अबला, निद्रायत काले नैन।
पिय के अंक निसंक तंक तन, आलस जुत कृत सैंन।
लालन मिस आतुर पिय परसत, उरु नाभि ऊरजात।
अद्भुत छटा विलोकि अवनि पर, विथकित वेपथ गात।।
नागरि निरखि मदन-विष व्यापित, दियौ सुधाधर धीर।
सत्वर उठे महामधु पीवत, मिलत मीन मिव नीर।।
अवहीं मैं मुख मध्य विलोके, बिंबाधर सु रसाल।
जागृत त्यौं भ्रम भयौ परयौ मन, सत मनसिज कुल जाल।।
सकृदपि मयि अधरामृत मुपनय, सुंदरि सहज स्नेह।
तव पद-पंकज को निजु मंदिर, पालय सखि मम देह।।
प्रिया कहति कहु कहाँ हुते पिय, नव-निकुंज-वर-राज।
सुंदर वचन वचन कत वितरत, रति-लंपट बिनु काज।।
इतनौं श्रवण सुनत मानिनि मुख, अंतर रहयौ न धीर।
मति कातर विरहज दुख व्यापित, बहुतर स्वास समीर।।
(जै श्री) हित हरिवंश भुजनि आकरषे, लै राखे उर माँझ।
मिथुन मिलत जू कछुक सुख उपज्यौ, त्रुटि लव मिव भई साँझ`,
    meaningHindi: "दोनों प्रीतम कुंज में विहर रहे हैं। अनुपम गौर-स्याम तन की सोभा, वन सुख-पुंज बरसा रहा है। अद्भुत रण-क्षेत्र महा-मनमथ (कामदेव) का, दुंदुभि और भूषणों का शब्द। परस्पर अंग-अंग में जूझते हुए सुभट (योद्धा), कोटि भाव उत्पन्न हो रहे हैं।",
    meaningEnglish: "Both lovers sport in the bower. The unparalleled beauty of Gaur and Shyam's forms; the forest showers heaps of joy. A wondrous battlefield of great Cupid, with the sound of kettle-drums and ornaments. Both warriors fight limb by limb, generating millions of emotions. In this great battle, the delicate maiden's black eyes close in sleep. Fearlessly lying in the beloved's lap, her body tired and lazy. Eager like a child, the beloved touches her thighs, navel and breasts. Seeing this wonderful scene on earth, her body trembles and becomes agitated. The city-maiden, seeing this, is pervaded by Cupid's poison; he gives her patience with nectar-like lips. Quickly rising, the great honey-drinker drinks, like a fish meeting water. Just then I look at the middle of her face - her bimba-like lips are so juicy. As if awakened from a dream, illusion falls away; the true net of Cupid's clan ensnares the mind. Even once offering the nectar of your lips, O beautiful one, with natural affection - keep your lotus feet as my own temple, O sakhi, within my body. The beloved says: Tell me, where were you, my dear, in the new best Nikunj-kingdom? Distributing beautiful words without purpose, the greedy one in love. Hearing this much, the proud one's heart could not remain contained; her mind became weak, pervaded by the pain of separation, her breaths many. Hit Harivansh says: Pulling her by the arm, he held her to his chest. When the couple met, some joy arose; in a moment's defect, evening fell.",
    theme: "Intimate Nikunj pastimes",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 67,
    firstLine: "रुचिर राजत वधू कानन किशोरी",
    text: `रुचिर राजत वधू कानन किशोरी।
सरस षोडस कियें, तिलक मृगमद दियें,
मृगज लोचन उबटि अंग सिर खोरी।।
गंड पंडीर मंडित चिकुर चंद्रिका,
मेदिनि कबरि गुंथित सुरंग डोरी।
श्रवण ताटंक कै, चिबुक पर बिंदु दै,
कसूँभी कंचुकी दुरै उरज फल कोरी।।
वलय कंकन दोति, नखन जावक जोति,
उदर गुण रेख पट नील कटि थोरी।
सुभग जघन स्थली क्वनित किंकिनि भली,
कोक संगीत रस सिंधु झक झोरी।।
विविध लीला रचित रहसि हरिवंश हित;
रसिक सिरमौर राधा रमन जोरी।
भृकुटि निर्जित मदन मंद सस्मित वदन,
किये रस विवस घन स्याम पिय गोरी`,
    meaningHindi: "वधू (राधा) कानन (वन) में रुचिर (सुंदर) रूप से राजते हैं। षोडश (१६) श्रृंगार किए, तिलक में मृगमद (कस्तूरी) लगाई, मृगज-लोचन (हिरण के समान नेत्र) उबटि (सुरमा) से अंग और सिर की खोरी (रेखा) की। गंड पंडीर (गालों पर पनिरी/चंदन) मंडित, चिकुर-चंद्रिका, मेदिनि (धरती) से कबरि (कबरा-वस्त्र) गूँथित सुरंग डोरी।",
    meaningEnglish: "The bride, the forest-maiden, shines beautifully. She has done the sixteen adornments, applied musk tilak, collyrium to her deer-like eyes and lines on body and head. Her cheeks are adorned with sandal paste; her hair is moonlight; the earth is woven with her waist-cords of colorful cloth. Earrings in ears, a beauty spot on the chin, saffron blouse covering her fruit-like breasts. Armlets and bracelets on both arms, jewel-light on nails, her belly marked with beauty-lines, blue garment at the slender waist. Her beautiful hip-region resounds with waist-bells; the music of cuckoos creates waves in the ocean of rasa. Hit Harivansh has crafted various lilas in secret; the crown jewel of rasiks, Radha-raman, is the pair. With eyebrows that conquer Cupid, gently smiling face, she has made the dark Shyam, her beloved, helpless in rasa.",
    theme: "Radha's sixteen adornments",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "golden"
  },
  {
    id: 68,
    firstLine: "रास में रसिक मोहन बने भामिनी",
    text: `रास में रसिक मोहन बने भामिनी।
सुभग पावन पुलिन सरस सौरभ नलिन,
मत्त मधुकर निकर सरद की जामिनी।।
त्रिविध रोचक पवन ताप दिनमनि दवन,
तहाँ ठाढ़े रमन संग सत कामिनी।
ताल बीना मृदंग सरस नाचत सुधंग;
एक ते एक संगीत की स्वामिनी।।
राग रागिनि जमी विपिन वरसत अमी,
अधर बिंबनि रमी मुरलि अभिरामिनी।
लाग कट्टर उरप सप्त सुर सौं सुलप
लेति सुंदर सुघर राधिका नामिनी।।
तत्त थेई थेई करत गांव नौतन गति धरत,
पलटि डगमग ढरति मत्त गज गामिनी।
धाइ नवरंग धरी उरसि राजत खरी;
उभय कल हंस हरिवंश घन दामिनी`,
    meaningHindi: "रास में रसिक मोहन भामिनी (स्त्री) बने हैं। सुभग पावन पुलिन, सरस सौरभ नलिन (कमल), मत्त मधुकरों के समूह, सरद की जामिनी (रात्रि)। त्रिविध रोचक पवन (वायु), ताप-दिनमणि (सूर्य) का दवन (नाश) - वहाँ रमन (कृष्ण) के संग सत (सैकड़ों) कामिनियाँ खड़ी हैं।",
    meaningEnglish: "In the Rasa, the rasik Mohan has become a woman (or dances with the women). On the auspicious, pure shore, lotuses with sweet fragrance, intoxicated bees, the Sharad night. The threefold delightful wind destroys the heat of the sun; there stand hundreds of Kamini with Raman. Tal, veena and mridang play; graceful dancers dance; one better than another in music. Raga and ragini are established in the forest; nectar rains down; the delightful flute plays on the lip-mirror. Radhika, beautiful and refined, taking the sapta-suras (seven musical notes) closely to her chest. With 'tat thai thai' she sings and adopts new gaits; turning, she sways like an intoxicated elephant-maiden. Running, she holds the fresh color and adorns her chest; Hit Harivansh is the swan of both banks, the cloud and lightning (of Gaur and Shyam).",
    theme: "Raas dance with music",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 69,
    firstLine: "मोहिनी मोहन रंगे प्रेम सुरंग",
    text: `मोहिनी मोहन रंगे प्रेम सुरंग,
मंत्र मुदित कल नाचत सुधंगे।
सकल कला प्रवीन कल्याण रागिनी लीन,
कहत न बनै माधुरी अंग-अंगे।।
तरनि तनया तीर त्रिविध सखी समीर।
मानौं मुनी व्रत धरयौ कपोती कोकिला कीर।।
नागरि नव किशोर मिथुन मनसि चोर।
सरस गावत दोऊ मंजुल मंदर घोर।।
कंकन किंकिनि धुनि मुखर नूपुरनि सुनि।
(जै श्री) हित हरिवंश रस वरषत नव तरुनी`,
    meaningHindi: "मोहिनी (राधा) मोहन (कृष्ण) के प्रेम-सुरंग (रंग) में रंगी हुई है। मंत्र-मुदित (मंत्र से प्रसन्न), कल (कला) से नाच रही है सुधंग (सुंदर अंगों से)। सकल कला में प्रवीन, कल्याण रागिनी में लीन - अंग-अंग की माधुरी का वर्णन नहीं हो सकता।",
    meaningEnglish: "Mohini (Radha) is colored with Mohan's love-color. Delighted by the mantra, she dances with artful grace. Learned in all arts, absorbed in Kalyan ragini - the sweetness of every limb cannot be described. On the shore of the sun's daughter (Yamuna), the threefold sakhi-like breeze blows. It seems the munis have taken vows like pigeons; cuckoos and parrots sing. The fresh city-couple, thieves of the mind, sing sweetly; the sweet sound of divine drums resounds. Hearing the sounds of bracelets, waist-bells and ankle-bells, Hit Harivansh says: The fresh maiden rains rasa.",
    theme: "Radha dancing in Kalyan raga",
    image: "/images/raas-mandala.jpg",
    colorTheme: "golden"
  },
  {
    id: 70,
    firstLine: "आजु सँभारत नाँहिन गोरी",
    text: `आजु सँभारत नाँहिन गोरी।
फूली फिर मत्त करिनी ज्यौं सुरत समुद्र झकोरी।।
आलस वलित अरुन धूसर मषि प्रगट करत दृग चोरी।
पिय पर करुन अमी रस बरषत अधर अरुनता थोरी।।
बाँधत भृंगं उरज अंबुज पर अलकनि बंध किशोरी।
संगम किरचि किरचि कंचुकि बँध सिथिल भई कटि डोरी।।
देति असीस निरखि जुवती जन जिनकें प्रीति न थोरी।
(जै श्री) हित हरिवंश विपिन भूतल पर संतत अविचल जोरी`,
    meaningHindi: "आज गोरी (राधा) सँभार (श्रृंगार) नहीं कर रही है। फूली फिरती है, मत्त करिनी (हाथिनी) के समान सुरत-समुद्र की झकोरी (लहर) में। आलस से लिप्त, अरुण और धूसर मषी (सुरमा) से नेत्रों की चोरी प्रगट कर रही है।",
    meaningEnglish: "Today Gauri does not adorn herself. She wanders bloated, like an intoxicated elephant-maiden in the waves of the ocean of love. Covered with laziness, her reddish and smoky collyrium reveals the theft of her eyes. She rains the nectar of compassion on the beloved; her crimson lips are slightly colored. She binds a bee-like ornament on her lotus breast; her locks are tied, young maiden; the waist-cord of her blouse has loosened at the junction. Seeing her, maidens whose love is not small give blessings. Hit Harivansh says: On the forest earth, this eternal, unwavering pair.",
    theme: "Radha disheveled with love",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 71,
    firstLine: "स्याम सँग राधिका रास मंडल बनी",
    text: `स्याम सँग राधिका रास मंडल बनी।
बीच नंदलाल ब्रजवाल चंपक वरन,
ज्यौंव घन तडित बिच कनक मरकत मनी।।
लेति गति मान तत्त थेई हस्तक भेद,
स रे ग म प ध नि ये सप्त सुर नंदिनी।
निर्त्त रस पहिर पट नील प्रगटित छबी,
वदन जनु जलद में मकर की चंदिनी।।
राग रागिनि तान मान संगीत मत,
थकित राकेश नाम सरद की जामिनी।
(जै श्री) हित हरिवंश प्रभु हंस कटि केहरी,
दूरि कृत मदन मद मत्त गज गामिनी`,
    meaningHindi: "स्याम के संग राधिका रास-मंडल बनी हुई है। बीच में नंदलाल ब्रजवाल (ब्रज के लाल), चंपक-वर्ण, जैसे घन (बादल) के बीच कनक-मरकत-मणि (सोना और मरकत)। मान, तत्त-थेई (ताल की ध्वनि) और हस्तक-भेद (हाथों के मुद्राओं के भेद) लेकर सा-रे-ग-म-प-ध-नी ये सप्त सुर नंदिनी (सप्त स्वर) बज रहे हैं।",
    meaningEnglish: "With Shyam, Radhika forms the Rasa-circle. In the center is Nandlal, the jewel of Braj, champak-colored, like gold and emerald in the midst of a cloud. Taking gait, pride, 'tat thai' rhythms and hand gestures - sa-re-ga-ma-pa-dha-ni, these seven notes, the daughters of Nanda, play. Wearing the garment of dance-rasa, the blue cloth reveals splendor; her face is like the moon of Makar in the clouds. Raga-ragini, taan, maan and music's wisdom - the Sharad night named Rakesh (moon) is tired. Hit Harivansh says: O Lord, lion-waisted swan! You have removed the intoxication of Cupid from the elephant-gaited maiden.",
    theme: "Raas circle with sapta sura",
    image: "/images/raas-mandala.jpg",
    colorTheme: "midnight"
  },
  {
    id: 72,
    firstLine: "सुंदर पुलिन सुभग सुख दाइक",
    text: `सुंदर पुलिन सुभग सुख दाइक।
नव नव घन अनुराग परस्पर, खेलत कुँवर नागरी नांइक।
सीतल हंस सुता रस बिचिनु परसि पवन सीकर मृदु वरषत।
वर मंदार कमल चंपक कुल सौरभ सरसि मिथुन मन हरषत।
सकल सुधंग विलास परावधि नाचत नवल मिले सुर गावत।
मृगज मयूर मराल भ्रमर पिक अदभुत कोटि मदन सिर नावत।
निर्मित कुसुम सैंन मधु पूरित भजन कनक निकुंज विराजत।
रजनी मुख सुख रासि परस्पर सुरत समर दोऊ दल साजत।।
विट कुल नृपति किशोरी कर धृत, बुधि बल नीबी बंधन मोचत।
‘नेति नेति’ वचनामृत बोलत प्रनय कोप प्रीतम नहिं सोचत ।
(जै श्री) हित हरिवंश रसिक ललितादिक लता भवन रंध्रनि अवलोकत।
अनुपम सुख भर भरित विवस असु आनंद वारि कंठ दृग रोकत`,
    meaningHindi: "सुंदर पुलिन सुभग सुख-दायक है। नव-नव अनुराग से परस्पर खेलते हुए कुँवर (कृष्ण) और नागरी-नायिका (राधा)। हंस-सुता (यमुना) का रस बिचिनु (बूंदों) को परस (छू) कर पवन मृदु सीकर वरषत (बूंदे बरसा) रहा है।",
    meaningEnglish: "The beautiful shore is auspicious and happiness-giving. The prince and the city-heroine play with ever-new love. Touching the nectar-drops of Yamuna (daughter of the swan), the wind sprinkles gentle droplets. Best mandar, lotus, champak and other fragrant flowers delight the couple. All graceful dancers dance at the peak of pastimes; fresh ones meet and celestial beings sing. Deer, peacocks, swans, bees and cuckoos - millions of Cupids bow their heads in wonder. A bed of artificial flowers, filled with honey, golden vessels - the new Nikunj shines. The night-face is a heap of joy; both sides are equipped for love's battle. The daughter of Vitkul's king (Radha), with her arm, by wisdom and strength, loosens the navel's bond. Speaking 'neti neti' nectar-words, she feigns anger in love; the beloved does not worry. Hit Harivansh says: Lalita and friends watch through the holes of the creeper-mansion. Filled with incomparable bliss, overwhelmed, they hold back the water of joy in their throats and eyes.",
    theme: "Raas on beautiful Yamuna shore",
    image: "/images/yamuna-ghat.jpg",
    colorTheme: "river"
  },
  {
    id: 73,
    firstLine: "खंजन मीन मृगज मद मेंटत",
    text: `खंजन मीन मृगज मद मेंटत,
कहा कहौं नैननिं की बातैं।
सुनी सुंदरी कहाँ लौं सिखईं,
मोहन बसीकरन की घातैं।
बंक निसंक चपल अनियारे,
अरुन स्याम सित रचे कहाँ तैं।
डरत न हरत परयौ सर्वसु मृदु मधुमिव मादिक दृग पातैं॥
नैंकु प्रसन्न दृष्टि पूरन करि,
नहिं मोतन चितयौ प्रमदा तैं।
(जै श्री) हित हरिवंश हंस कल गामिनि,
भावै सो करहु प्रेम के नातैं`,
    meaningHindi: "खंजन, मीन और मृगज (मृग-नेत्र) मद में मतवाले हो रहे हैं। नेत्रों की बात क्या कहूँ? हे सुंदरी! मोहन के वशीकरण की घात (युक्ति) कहाँ से सीखूँ? बंक (तिरछे), निसंक (निर्भय), चपल, अनियारे (काले), अरुण, स्याम और सित (सफेद) - ये नेत्र कहाँ से रचे गए हैं?",
    meaningEnglish: "Wagtails, fish and deer-eyes are intoxicated with pride. What can I say about these eyes? O beautiful one! Where shall I learn the trick of Mohan's captivation? Sidelong, fearless, restless, dark, red, blue and white - where were these eyes created? They do not fear; they steal all wealth with a soft, honey-like, intoxicating glance. Filling the eyes with pleasing gaze, they do not think of pearls (ordinary joys), O Pramada. Hit Harivansh says: O swan-voiced one! Do whatever pleases you, for the sake of love.",
    theme: "Mystery of captivating eyes",
    colorTheme: "peacock"
  },
  {
    id: 74,
    firstLine: "काहे कौं मान बढ़ावतु है बालक मृग लोचनि",
    text: `काहे कौं मान बढ़ावतु है बालक मृग लोचनि।
हौंब डरनि कछु कहि न सकति इक बात सँकोचनी ।
मत्त मुरली अंतर तव गावत जागृत सैंन तवाकृति सोचनि।
(जै श्री) हित हरिवंश महा मोहन पिय आतुर विट विरहज दुख मोचनि`,
    meaningHindi: "हे बालक मृग-लोचनि! तू मान क्यों बढ़ा रहा है? मैं डरकर कुछ कह नहीं सकती, एक बात संकोच से भरी है। तेरी मत्त मुरली अंतर (हृदय) में गा रही है, जागृत शयन (जागते हुए सोना) में तेरी आकृति को सोच रही हूँ।",
    meaningEnglish: "O child with deer-like eyes! Why do you increase your pride? I am afraid and cannot say a thing; one matter is full of shyness. Your intoxicating flute sings within me; in waking sleep, I think of your form. Hit Harivansh says: O greatly enchanting beloved! I am eager to remove the pain of separation from the daughter of Vit (Radha).",
    theme: "Pleading to end pride",
    colorTheme: "twilight"
  },
  {
    id: 75,
    firstLine: "हौं जु कहति इक बात सखी",
    text: `हौं जु कहति इक बात सखी,
सुनि काहे कौं डारत? प्रानरमन सौं क्यौंऽब करत,
आगस बिनु आरत।।
पिय चितवत तुव चंद वदन तन,
तूँ अधमुख निजु चरन निहारति।
वे मृदु चिबुक प्रलोइ प्रबोधत,
तूँ भामिनि कर सौं कर टारति।।
विबस अधीर विरह अति कतर सर,
औसर कछुवै न विचारति।
(जै श्री) हित हरिवंश रहसि प्रीतम मिलि,
तृषित नैंन काहे न प्रतिपारति`,
    meaningHindi: "हे सखी! मैं एक बात कहती हूँ, सुनकर क्यों टाल रही हो? प्राण-रमन (कृष्ण) के साथ क्यों कठोरता करती हो, बिना आग्रह के ही आर्त (व्याकुल) हो। प्रियतम तेरे चंद्र-वदन और तन को चितवन (देख) रहा है, तू अधमुख होकर अपने चरणों को देख रही है।",
    meaningEnglish: "O sakhi! I say one thing; why do you dismiss it upon hearing? Why are you harsh with the beloved of your life, distressed without any insistence? The beloved gazes at your moon-like face and body; you look down at your own feet. He awakens you with gentle touches on the chin; you, O Bhāmini, push away his hand. Helpless, impatient, extremely agitated by separation, you do not consider the opportune moment at all. Hit Harivansh says: Having met the beloved in secret, why do your thirsty eyes not drink their fill?",
    theme: "Sakhi advises Radha in separation",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "twilight"
  },
  {
    id: 76,
    firstLine: "नागरीं निकुंज ऐंन किसलय दल रचित सैंन",
    text: `नागरीं निकुंज ऐंन किसलय दल रचित सैंन,
कोक कला कुसल कुँवरि अति उदार री।
सुरत रंग अंग अंग हाव भाव भृकुटि भंग,
माधुरी तरंग मथत कोटि मार री।
मुखर नूपुरनि सुभाव किंकनी विचित्र राव,
विरमि विरमि नाथ वदत वर विहार री।
लाड़िली किशोर राज हंस हंसिनी समाज,
सींचत हरिवंश नैंन सुरस सार री`,
    meaningHindi: "नागरी (राधा) निकुंज में किसलय-दल (पत्तियों) से रचित शय्या पर हैं। कोक-कला (संगीत-कला) में कुशल, अति उदार कुँवरि (राधा)। अंग-अंग में सुरत-रंग, हाव-भाव, भृकुटि-भंग - माधुरी की तरंगें कोटि मार (कामदेवों को) मथ रही हैं।",
    meaningEnglish: "The city-damsel (Radha) lies on a bed of tender leaves in the Nikunj. The princess is skilled in the art of music, most generous. Every limb is filled with love's color, gestures, moods and eyebrow-curls; waves of sweetness churn millions of Cupids. The natural sounds of ankle-bells and waist-bells create wondrous music; again and again the Lord describes excellent pastimes. The darling young queen, the assembly of swans and swan-maidens - Hit Harivansh waters them with the essence of rasa through his eyes.",
    theme: "Radha on bed of leaves in Nikunj",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "midnight"
  },
  {
    id: 77,
    firstLine: "लटकति फिरति जुवति रस फूली",
    text: `लटकति फिरति जुवति रस फूली।
लता भवन में सरस सकल निसि,
पिय सँग सुरत हिंडोरे झूली।।
जद्यपि अति अनुराग रसासव,
पान विवस नाहिंन गति भूली।
आलस वलित नैंन विगलित लट,
उर पर कछुक कंचुकी खूली।।
मरगजी माल सिथिल कटि बंधन,
चित्रित कज्जल पीक दुकूली।
(जै श्री) हित हरिवंश मदन सर जरजर ,
विथकित स्याम सँजीवन मूली`,
    meaningHindi: "युवती रस में फूली हुई लटकती फिर रही है। लता-भवन (निकुंज) में सरस सकल निसि (सारी रात) पिय के संग सुरत-हिंडोरे (झूले) में झूली। यद्यपि अत्यंत अनुराग-रसासव (मदिरा) पीकर विवश हो गई है, फिर भी गति नहीं भूली।",
    meaningEnglish: "The young maiden, swollen with rasa, wanders languidly. In the creeper-mansion (Nikunj), all night she swung in the swing of love with her beloved. Although extremely intoxicated by drinking the wine of love-rasa, she has not forgotten her gait. Her eyes are covered with laziness, her locks have loosened, and her blouse has slightly opened on her chest. Her pearl necklace is loose, her waist-bond slackened; her garment is painted with kajal and betel marks. Hit Harivansh says: The shaft of Cupid is shattered; Shyam, the root of life, is agitated.",
    theme: "After night of swinging in love",
    image: "/images/nikunj-bower.jpg",
    colorTheme: "sunrise"
  },
  {
    id: 78,
    firstLine: "सुधंग नाचत नवल किशोरी",
    text: `सुधंग नाचत नवल किशोरी।
थेई थेई कहति चहति प्रीतम दिसि,
वदन चंद मनौं त्रिषित चकोरी।।
तान बंधान मान में नागरि,
देखत स्याम कहत हो हो होरी।
(जै श्री) हित हरिवंश माधुरी अँग अँग,
बरवस लियौ मोहन चित चोरी`,
    meaningHindi: "नवल किशोरी सुधंग (सुंदर अंगों से) नाच रही है। 'थेई थेई' कहती हुई प्रीतम की ओर चाहती है, उसका वदन चंद्रमा मानो तृषित चकोरी हो। तान और बंधन में मान करती हुई नागरि, स्याम को देखकर 'हो हो होरी' कह रही है।",
    meaningEnglish: "The fresh maiden dances with graceful limbs. Saying 'thai thai', she desires the beloved's direction; her moon-like face is like a thirsty chakori. The sophisticated maiden, full of pride in musical taan and rhythm, seeing Shyam, calls out 'Ho Ho Hori!' Hit Harivansh says: The sweetness of every limb has forcibly stolen Mohan's mind.",
    theme: "Radha dancing Hori",
    image: "/images/raas-mandala.jpg",
    colorTheme: "blossom"
  },
  {
    id: 79,
    firstLine: "रहसि रहसि मोहन पिय के संग री",
    text: `रहसि रहसि मोहन पिय के संग री,
लड़ैती अति रस लटकति।
सरस सुधंग अंग में नागरि,
थेई थेई कहति अवनि पद पटकति।।
कोक कला कुल जानि सिरोमनि,
अभिनय कुटिल भृकुटियनि मटकति।
विवस भये प्रीतम अलि लंपट,
निरखि करज नासा पुट चटकति ॥
गुन गनु रसिक राइ चूड़ामनि रिझवति पदिक हार पट झटकति।
(जै श्री) हित हरिवंश निकट दासीजन,
लोचन चषक रसासव गटकति`,
    meaningHindi: "रहसि-रहसि मोहन पिय के संग लड़ती हुई, अति रस में लटकती हुई। सरस सुधंग अंगों वाली नागरि 'थेई थेई' कहती हुई पृथ्वी पर पद पटकती (ताल से पैर मारती) है। कोक-कला के कुल में सिरोमणि, अभिनय में कुटिल भौंहें मटकाती है।",
    meaningEnglish: "Playfully, playfully, Mohan fights with her beloved, swaying in great rasa. The charming, graceful-limbed sophisticated maiden says 'thai thai', stamping her feet on the ground. Knowing herself the crest-jewel of music's clan, she acts with crooked eyebrow-movements. The beloved becomes helpless; the greedy bee, seeing her nails, snaps his nose (is captivated). The crown jewel of rasik kings, pleasing her, snaps the cloth of her foot-ornament. Hit Harivansh says: The nearby maidservants drink the wine of rasa with the cups of their eyes.",
    theme: "Playful dance of love",
    image: "/images/raas-mandala.jpg",
    colorTheme: "golden"
  },
  {
    id: 80,
    firstLine: "वल्लवी सु कनक वल्लरी तमाल स्याम संग",
    text: `वल्लवी सु कनक वल्लरी तमाल स्याम संग,
लागि रही अंग अंग मनोभिरामिनी।
वदन जोति मनौं मयंक अलका तिलक छबि कलंक,
छपति स्याम अंक मनौं जलद दामिनी।।
विगत वास हेम खंभ मनौं भुवंग वैनी दंड,
पिय के कंठ प्रेम पुंज कुंज कामिनी।
(जै श्री) सोभित हरिवंश नाथ साथ सुरत आलस वंत,
उरज कनक कलस राधिका सुनामिनी`,
    meaningHindi: "वल्लवी (राधा) सोने की वल्लरी (लता) के समान तमाल-स्याम के संग अंग-अंग लगी हुई है, मनोभिरामिनी (मन को हरने वाली)। उसका वदन ज्योति मानो मयंक (चंद्रमा) हो, अलका (लट) और तिलक की छबि कलंक (धब्बा) लग रही है, स्याम के अंक में छिपती हुई जलद (बादल) की दामिनी (विद्युत) जान पड़ती है।",
    meaningEnglish: "The cowherd maiden (Radha), like a golden creeper, clings limb by limb to the tamal-like Shyam, captivating the mind. Her face's radiance is like the moon; the beauty of her locks and tilak appears like a blemish; hiding in Shyam's embrace, she seems like lightning in a cloud. The golden pillar is fragranceless; it seems like the staff of the serpent-garlanded one (Shiva). The beloved's neck is a heap of love, O Kamini of the bower. Hit Harivansh is splendid with the Lord; with lazy love, Radhika, renowned as the golden pot of breasts.",
    theme: "Radha clinging to Shyam",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "peacock"
  },
  {
    id: 81,
    firstLine: "वृषभानु नंदिनी मधुर कल गावै",
    text: `वृषभानु नंदिनी मधुर कल गावै।
विकट औंघर तान चर्चरी ताल सौं,
नंदनंदन मनसि मोद उपजावै।।
प्रथम मज्जन चारु चीर कज्जल तिलक,
श्रवण कुंडल वदन चंदनि लजावै।
सुभग नकबेसरी रतन हाटक जरी,
अधर बंधूक दसन कुंद चमकावै।।
वलय कंकन चारु उरसि राजत हारु,
कटिव किंकिनी चरन नूपुर बजावै।
हंस कल गामिनी मथति मद कामिनी,
नखनि मदयंतिका रंग रुचि द्यावे ।।
निर्त्त सागर रभसि रहसि नागरि नवल,
चंद चाली विविध भेदनि जनावै।
कोक विद्या विदित भाइ अभिनय निपुन,
भू विलासनि मकर केतनि नचावै।।
निविड़ कानन भवन बाहु रंजित रवन,
सरस आलाप सुख पुंज बरसावै।
उभै संगम सिंधु सुरत पूषण बधु,
द्रवत मकरंद हरिवंश अली पावै`,
    meaningHindi: "वृषभानु-नंदिनी मधुर कंठ से गा रही है। विकट और औंधर (गंभीर) तान, चर्चरी और ताल के साथ, नंदनंदन के मन में मोद (आनंद) उपजा रही है। पहले स्नान, सुंदर वस्त्र, कज्जल-तिलक, कानों के कुंडल, चंदन से मुख लजावै (शोभायमान) है।",
    meaningEnglish: "Vrishabhanu's daughter sings in a sweet voice. With fierce and deep notes, with charchari and taal, she creates joy in Nand's son's mind. First bath, beautiful garments, kajal-tilak, earrings in ears, face adorned with sandal. Auspicious nose-ring, golden jeweled garland, lips like bandhuk flowers, teeth like kunda buds shine. Beautiful armlets and bracelets, chest adorned with necklace, waist-bells at the waist, ankle-bells at the feet play. The swan-voiced one walks, churning the pride of Kamini; her nails display the color of madayantika (a red dye). In the ocean of dance, the fresh sophisticated maiden, with moon-like gait, reveals various mysteries. Learned in the art of music, skilled in acting, she makes the earth-enjoyer (Krishna) dance. In the dense forest mansion, arms colored with musical sounds, she showers heaps of joy with sweet alaap. Both meet at the ocean of union; the bride of Cupid (Radha) melts like honey; Hit Harivansh, the bee, receives this nectar.",
    theme: "Radha singing and dancing",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "golden"
  },
  {
    id: 82,
    firstLine: "नागरता की राशि किसोरी",
    text: `नागरता की राशि किसोरी।
नव नागर कुल मौलि साँवरी,
वर बस कियो चितै मुख मोरी।।
रूप रुचिर अंग अंग माधुरी,
विनु भूषन भूषित ब्रज गोरी।
छिन छिन कुसल सुधंग अंग में,
कोक रमस रस सिंधु झकोरी।
चंचल रसिक मधुप मोहन मन,
राखे कनक कमल कुच कोरी।
प्रीतम नैंन जुगल खंजन खग,
बाँधे विविध निबंध डोरी।
अवनी उदर नाभि सरसी में,
मनौं कछुक मदिक मधु घोरी।
(जै श्री) हित हरिवंश पिवत सुंदर वर,
सींव सुदृढ़ निगमनि की तोरी`,
    meaningHindi: "नागरता की राशि (पूँजी) किशोरी (राधा)। नव-नागर कुल की मौलि (शिरोमणि) साँवरी (श्यामा), वर (कृष्ण) ने वश में कर लिया है चितै (भौंहों) से मुख मोरी (मुस्कान)। रूप रुचिर अंग-अंग माधुरी, बिना भूषण के ही भूषित ब्रज-गोरी।",
    meaningEnglish: "The maiden is the capital of sophistication. The crown jewel of the new city-clan, the dark beloved, has captivated her with a glance and a smile from his coral lips. Her charming form, every limb filled with sweetness, adorns Braj without ornaments. Moment by moment, skillful graceful limbs; the ramas (play) of music creates waves in the ocean of rasa. The restless rasik bee, Mohan's mind, is kept in the casket of her golden-lotus breasts. The beloved's two eyes are wagtail birds; they bind various bonds with cords. In the lake of her navel on the earth of her belly, it seems some mad honey churns. Hit Harivansh says: Drinking this beautiful groom, the strong boundary of the Vedas (propriety) is broken.",
    theme: "Radha's sophistication",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "golden"
  },
  {
    id: 83,
    firstLine: "छाँड़िदैं मानिनी मान मन धरिबौ",
    text: `छाँड़िदैं मानिनी मान मन धरिबौ।
प्रनत सुंदर सुघर प्राणवल्लभ नवल,
वचन आधीन सौं इतौ कत करिबौं। ।
जपत हरि विवस तव नाम प्रतिपद विमल,
मनसि तव ध्यान ते निमिष नहिं टरिबौ।
घटति पलु पलु सुभग सरद की जामीनी,
भामिनी सरस अनुराग दिसि ढरिबौ।।
हौं जु कहति निजु बात सुनो मनि सखि,
सुमुखि बिनु काज घन विरह दुख भरी वै।
मिलत हरिवंश हित’ कुंज किसलय सयन,
करत कल केलि सुख सिंधु में तिरिबौ`,
    meaningHindi: "हे मानिनी! मान को छोड़कर मन में धारण करो। प्रनत (विनीत), सुंदर, सुघर, नवल प्राणवल्लभ के वचन के आधीन होकर क्या कर सकते हो? हरि का नाम जपते हुए तुम विवश हो, तेरा नाम प्रतिपद (हर क्षण) विमल (पवित्र) है, मन से तेरे ध्यान से निमिष (पल) भी नहीं टल सकता।",
    meaningEnglish: "O proud one! Abandon your pride and hold it in your heart. What can you do but submit to the words of the humble, beautiful, refined, fresh beloved of your life? Chanting Hari's name helplessly, your name is pure every moment; from meditation on you, not even a blink can turn away. The auspicious Sharad night decreases moment by moment; O Bhāmini, hold the sweet love in every direction. I speak my own words - listen, O jewel-like sakhi! O Sumukhi! Without purpose, separation's pain is heavy. Meeting Hit Harivansh in the bower on a bed of leaves, playing skillful pastimes, I would swim in the ocean of bliss.",
    theme: "Abandon pride for love",
    image: "/images/radha-sakhi.jpg",
    colorTheme: "twilight"
  },
  {
    id: 84,
    firstLine: "आजुब देखियत है हो प्यारी रंग भरी",
    text: `आजुब देखियत है हो प्यारी रंग भरी।
मोपै न दुरति चोरी वृषभानु की किशोरी;
सिथिल कटि की डोरी, नंद के लालन सौं सुरत लरी।।
मोतियन लर टूटी चिकुर चंद्रिका छूटी,
रहसि रसिक लूटी गंडनि पीक परी।
नैननि आलस बस अधर बिंब निरस;
पुलक प्रेम परस हित हरिवंश री राजत खरी`,
    meaningHindi: "आज बड़ी ही प्यारी रंग-भरी दृश्य दिख रही है। मुझसे अब और दूरत (छिपाना) नहीं चोरी, वृषभानु की किशोरी की। कटि की डोरी सिथिल हो गई है, नंद के लालन के साथ सुरत लड़ी हुई है। मोतियों की लड़ टूट गई, चिकुर-चंद्रिका छूट गई, रसिक ने रहस्य से लूट ली, गंडनि (गालों) पर पीक परी (लगी) है।",
    meaningEnglish: "Today a very lovely, color-filled sight is visible. I can no longer hide the secret of Vrishabhanu's daughter. The cord of her waist has loosened; she is engaged in love's battle with Nand's darling. The string of pearls has broken, the moonlight of her hair has slipped; the rasik has secretly looted her; betel-mark rests on her cheeks. Her eyes are under the sway of laziness, her lip-mirror is colorless; she trembles at the touch of love. Hit Harivansh appears truly glorious.",
    theme: "Final vision of divine union",
    image: "/images/radha-krishna-cover.jpg",
    colorTheme: "midnight"
  }
];
