import { useState, useEffect, useCallback } from "react";
import {
  BookOpen, Brain, MessageCircle, LayoutDashboard, ChevronRight,
  CheckCircle2, XCircle, RotateCcw, Sparkles, GraduationCap,
  Scale, Shield, AlertTriangle, Gavel, FileText, ArrowRight,
  Trophy, Target, Clock, Zap, ChevronDown, ChevronUp, Eye, EyeOff
} from "lucide-react";

// ─── STUDY DATA (extracted exclusively from uploaded documents) ───
const TOPICS = [
  {
    id: "prohibitions",
    title: "Prohibitions",
    titleSw: "Makatazo",
    icon: AlertTriangle,
    color: "#E74C3C",
    sections: [
      {
        heading: "1. Unlawful Conduct / Behaviors",
        headingSw: "Tabia Zisizo Halali",
        points: [
          { en: "Fraud & Corruption (Sec 107): Tenderers, employees, agents, shareholders, partners, and subcontractors are prohibited from engaging in corruption or fraud during tender competition or contract execution.", sw: "Udanganyifu na Rushwa (Kifungu 107): Wazabuni, wafanyakazi, mawakala, wanahisa, washirika, na wakandarasi wadogo wanakatazwa kushiriki katika rushwa au udanganyifu wakati wa ushindani wa zabuni au utekelezaji wa mkataba." },
          { en: "This includes misrepresentation of facts, collusive practices, and coercive or obstructive practices.", sw: "Hii inajumuisha utoaji wa taarifa za uongo, mazoea ya kula njama, na mazoea ya kulazimisha au kuzuia." },
          { en: "Influencing Public Officers (Sec 108): No person shall offer gifts, employment, services, or any valuable thing to a tender board member, committee, employee, or consultant.", sw: "Kushawishi Maafisa wa Umma (Kifungu 108): Hakuna mtu atakayetoa zawadi, ajira, huduma, au kitu chochote cha thamani kwa mjumbe wa bodi ya zabuni, kamati, mfanyakazi, au mshauri." },
          { en: "No public officer or government authority shall accept such inducements.", sw: "Hakuna afisa wa umma au mamlaka ya serikali itakayokubali vishawishi hivyo." },
        ]
      },
      {
        heading: "2. Conflict of Interest (Sec 108)",
        headingSw: "Mgongano wa Maslahi (Kifungu 108)",
        points: [
          { en: "Declaration & Barring: Public officers who can influence a procuring entity's decisions must disclose personal interests in a tenderer. Once declared, that tenderer is barred from the process.", sw: "Kutangaza na Kuzuia: Maafisa wa umma wanaoweza kushawishi maamuzi ya taasisi nunuzi lazima watangaze maslahi binafsi katika mzabuni. Mara inapotangazwa, mzabuni huyo anazuiwa kushiriki." },
          { en: "Procurement from Own Staff: A procuring entity shall not procure from its own staff or individuals with direct influence on its decisions.", sw: "Ununuzi kutoka Wafanyakazi Wenyewe: Taasisi nunuzi haitanunua kutoka kwa wafanyakazi wake au watu wenye ushawishi wa moja kwa moja kwenye maamuzi yake." },
        ]
      },
      {
        heading: "3. Prohibition of Continuous Contracts (Reg 90)",
        headingSw: "Marufuku ya Mikataba Endelevu (Kanuni 90)",
        points: [
          { en: "Continuous contracts (mikataba endelevu) for estimated or variable goods, services, or works obtained through invitation are generally prohibited.", sw: "Mikataba endelevu kwa bidhaa, huduma, au kazi zinazokadiriwa au zinazobadilika zilizopatikana kupitia mwaliko kwa ujumla imekatazwa." },
          { en: "Exception (Reg 308): Permitted for Consultancy Services such as continuity of expert services, financial audits, procurement agency contracts, and inspection agency contracts.", sw: "Ubaguzi (Kanuni 308): Inaruhusiwa kwa Huduma za Ushauri kama vile kuendelea kwa huduma za wataalamu, ukaguzi wa fedha, mikataba ya wakala wa manunuzi, na mikataba ya wakala wa ukaguzi." },
        ]
      },
      {
        heading: "4. Anticipation of Contracts (Reg 91)",
        headingSw: "Kutangulia Mikataba (Kanuni 91)",
        points: [
          { en: "A procuring entity shall not issue an order, prepare to commence implementation, or incur obligations before a tender has been formally accepted and approved by the relevant authority.", sw: "Taasisi nunuzi haitatolea amri, kujiandaa kuanza utekelezaji, au kuingia kwenye madeni kabla ya zabuni kukubaliwa rasmi na kuidhinishwa na mamlaka husika." },
        ]
      },
      {
        heading: "5. Debarment / Blacklisting (Sec 72)",
        headingSw: "Kufungiwa / Kupigwa Marufuku (Kifungu 72)",
        points: [
          { en: "Grounds: Fraud or corrupt practice, failure to abide by bid/performance securing declaration, breach of contract, false representation of qualifications.", sw: "Sababu: Udanganyifu au rushwa, kushindwa kutii tamko la dhamana ya zabuni/utendaji, uvunjaji wa mkataba, utoaji taarifa za uongo kuhusu sifa." },
          { en: "Automatic debarment applies to tenderers barred by foreign countries or international organizations.", sw: "Kufungiwa kiotomatiki kunatumika kwa wazabuni waliozuiwa na nchi za kigeni au mashirika ya kimataifa." },
          { en: "Duration: Corruption/Fraud/Collusion = up to 10 years. Failure to comply with bid security = 6 months to 2 years. Failure to execute contract = 1-5 years. False information = 1-10 years.", sw: "Muda: Rushwa/Udanganyifu/Kula njama = hadi miaka 10. Kushindwa kutii dhamana ya zabuni = miezi 6 hadi miaka 2. Kushindwa kutekeleza mkataba = miaka 1-5. Taarifa za uongo = miaka 1-10." },
          { en: "Debarred tenderers cannot participate in public procurement or establish new firms during the debarment period. Appeals must be filed within 21 days.", sw: "Wazabuni waliofungiwa hawawezi kushiriki katika manunuzi ya umma au kuanzisha kampuni mpya wakati wa kipindi cha kufungiwa. Rufaa lazima ziwasilishwe ndani ya siku 21." },
        ]
      },
      {
        heading: "6. Offenses & Penalties (Sec 128)",
        headingSw: "Makosa na Adhabu (Kifungu 128)",
        points: [
          { en: "False information, interference/influence, premature tender opening, collusion, negligence causing loss of public property.", sw: "Taarifa za uongo, kuingilia/kushawishi, kufungua zabuni mapema, kula njama, uzembe unaosababisha upotevu wa mali ya umma." },
          { en: "Major penalty: Fine ≥ TZS 10 million OR imprisonment ≥ 7 years OR both, plus confiscation of personal property.", sw: "Adhabu kuu: Faini ≥ TZS milioni 10 AU kifungo ≥ miaka 7 AU zote mbili, pamoja na kunyang'anywa mali binafsi." },
          { en: "Other offenses (failure to provide info, non-use of e-system, preference violations, delays): Fine up to TZS 10 million OR imprisonment up to 3 years OR both.", sw: "Makosa mengine (kushindwa kutoa taarifa, kutotumia mfumo wa kielektroniki, ukiukaji wa upendeleo, ucheleweshaji): Faini hadi TZS milioni 10 AU kifungo hadi miaka 3 AU zote mbili." },
        ]
      },
      {
        heading: "7. Splitting of Procurement & Other Rules",
        headingSw: "Kugawanya Manunuzi na Kanuni Nyingine",
        points: [
          { en: "Entities shall avoid splitting procurement to circumvent competitive methods, unless it enables wider local participation (with prior approval).", sw: "Taasisi ziepuke kugawanya manunuzi ili kukwepa njia za ushindani, isipokuwa kuwezesha ushiriki mpana wa ndani (kwa idhini ya awali)." },
          { en: "Delegation of Functions: Entities shall not delegate both procurement and contract management to the same agent if it creates conflict of interest.", sw: "Ukabidhi wa Majukumu: Taasisi zisikabidhi manunuzi na usimamizi wa mkataba kwa wakala yule yule ikiwa itasababisha mgongano wa maslahi." },
          { en: "Unnecessary Emergency Procurement: Entities shall not use emergency methods if goods are available through framework agreements or if the event was foreseeable.", sw: "Manunuzi ya Dharura Yasiyo ya Lazima: Taasisi zisitumie njia za dharura ikiwa bidhaa zinapatikana kupitia mikataba ya mfumo au ikiwa tukio lilionekana mapema." },
          { en: "Ethical Codes: All officers, experts, and tenderers must adhere to Codes of Ethical Conduct (Sec 126).", sw: "Kanuni za Maadili: Maafisa, wataalamu, na wazabuni wote lazima wazingatie Kanuni za Mwenendo wa Maadili (Kifungu 126)." },
        ]
      }
    ]
  },
  {
    id: "dispute",
    title: "Dispute Resolution",
    titleSw: "Utatuzi wa Migogoro",
    icon: Gavel,
    color: "#3498DB",
    sections: [
      {
        heading: "4.3.1 AO vs Tender Board Disagreement",
        headingSw: "Mgogoro kati ya AO na Bodi ya Zabuni",
        points: [
          { en: "If AO disagrees with TB on method/process, AO returns decision to TB for reconsideration with reasons.", sw: "AO akipingana na TB kuhusu njia/mchakato, AO anarudisha uamuzi kwa TB kwa kuzingatiwa upya na sababu." },
          { en: "If still dissatisfied after TB review, AO may request independent review by PPRA, stating reasons for disagreement.", sw: "Akibaki kutoridhika baada ya mapitio ya TB, AO anaweza kuomba mapitio huru na PPRA, akieleza sababu za kutokubaliana." },
          { en: "PPRA then opens independent review and gives binding recommendations.", sw: "PPRA inafungua mapitio huru na kutoa mapendekezo ya lazima." },
        ]
      },
      {
        heading: "4.3.2 TB vs PMU Disagreement",
        headingSw: "Mgogoro kati ya TB na PMU",
        points: [
          { en: "TB returns recommendations to PMU for review with reasons for dissatisfaction.", sw: "TB inarudisha mapendekezo kwa PMU kwa mapitio na sababu za kutoridhika." },
          { en: "If TB still disagrees after PMU review, TB Chairperson submits matter to AO.", sw: "TB ikibaki kutokubaliana baada ya mapitio ya PMU, Mwenyekiti wa TB anawasilisha suala kwa AO." },
          { en: "If TB disagrees with AO's decision, TB submits matter to PPRA for guidance.", sw: "TB ikipingana na uamuzi wa AO, TB inawasilisha suala kwa PPRA kwa mwongozo." },
        ]
      },
      {
        heading: "4.3.3 PMU vs User Department",
        headingSw: "Mgogoro kati ya PMU na Idara ya Mtumiaji",
        points: [
          { en: "Either party may submit reason of disagreement to TB for decision.", sw: "Upande wowote unaweza kuwasilisha sababu ya kutokubaliana kwa TB kwa uamuzi." },
          { en: "If not satisfied with TB decision, matter goes to AO with reasons of dissatisfaction.", sw: "Ikiwa hakuridhika na uamuzi wa TB, suala linaenda kwa AO na sababu za kutoridhika." },
          { en: "Brand-specific specifications violate competition principles — PMU must recommend functional, performance-based specs.", sw: "Vipimo vya chapa maalum vinakiuka kanuni za ushindani — PMU lazima ipendekeze vipimo vya kazi na utendaji." },
        ]
      },
      {
        heading: "4.3.4 PMU vs Evaluation Committee",
        headingSw: "Mgogoro kati ya PMU na Kamati ya Tathmini",
        points: [
          { en: "If evaluation report doesn't follow guidelines, PMU returns it for re-evaluation.", sw: "Ikiwa ripoti ya tathmini haifuati miongozo, PMU inarudisha kwa tathmini upya." },
          { en: "If re-evaluation fails to resolve, PMU escalates to TB for decision.", sw: "Tathmini upya ikishindwa kutatua, PMU inawasilisha kwa TB kwa uamuzi." },
        ]
      },
      {
        heading: "4.4 PE vs Bidder Disputes",
        headingSw: "Migogoro kati ya PE na Mzabuni",
        points: [
          { en: "A two-tier appeal mechanism exists: first to AO, then to PPAA.", sw: "Mfumo wa rufaa wa ngazi mbili upo: kwanza kwa AO, kisha kwa PPAA." },
          { en: "Complaints to AO (Reg 108, 120): Must be submitted within 5 working days of becoming aware. AO must decide within 5 working days (or 7 if independent review panel formed).", sw: "Malalamiko kwa AO (Kanuni 108, 120): Lazima yawasilishwe ndani ya siku 5 za kazi baada ya kufahamu. AO lazima aamue ndani ya siku 5 za kazi (au 7 ikiwa jopo la mapitio huru limeundwa)." },
          { en: "AO's decision is FINAL unless appealed to PPAA. AO cannot entertain complaints once contract has entered into force.", sw: "Uamuzi wa AO ni WA MWISHO isipokuwa ikirufaniwa kwa PPAA. AO hawezi kushughulikia malalamiko mkataba ukishaanza kutumika." },
        ]
      },
      {
        heading: "4.4.2 Appeals Authority (PPAA)",
        headingSw: "Mamlaka ya Rufaa (PPAA)",
        points: [
          { en: "Appeal must be filed within 5 working days from AO's decision.", sw: "Rufaa lazima iwasilishwe ndani ya siku 5 za kazi kutoka uamuzi wa AO." },
          { en: "Direct appeal to PPAA allowed when: (a) AO fails to decide in time, or (b) contract already in force (Sec 120).", sw: "Rufaa ya moja kwa moja kwa PPAA inaruhusiwa wakati: (a) AO anashindwa kuamua kwa wakati, au (b) mkataba tayari umetumika (Kifungu 120)." },
          { en: "PPAA powers: Declare legal principles, prohibit unlawful acts, require lawful decisions, order compensation, set aside/vary/confirm debarment, issue any other appropriate order.", sw: "Mamlaka ya PPAA: Kutangaza kanuni za kisheria, kukataza vitendo haramu, kuhitaji maamuzi halali, kuamuru fidia, kubatilisha/kubadilisha/kuthibitisha kufungiwa, kutoa amri nyingine yoyote inayofaa." },
          { en: "PPAA must decide within 40 days. Decision is binding and enforceable like a court order. Only recourse: judicial review at High Court.", sw: "PPAA lazima iamue ndani ya siku 40. Uamuzi ni wa lazima na unatekelezeka kama amri ya mahakama. Njia pekee: mapitio ya kimahakama katika Mahakama Kuu." },
        ]
      },
      {
        heading: "Overall Process Flow",
        headingSw: "Mtiririko wa Mchakato Mzima",
        points: [
          { en: "1. Tenderer receives AO decision → 2. If aggrieved, file appeal to PPAA within 5 working days → 3. OR appeal directly if AO didn't decide in time / contract already in force → 4. PPAA notifies PE → 5. PE submits all documents → 6. PPAA reviews → 7. Decision within 40 days → 8. Binding & enforceable → 9. Only recourse: High Court judicial review.", sw: "1. Mzabuni anapokea uamuzi wa AO → 2. Akikereka, afile rufaa kwa PPAA ndani ya siku 5 za kazi → 3. AU rufaa moja kwa moja AO akishindwa kuamua/mkataba tayari umetumika → 4. PPAA inatarifu PE → 5. PE inawasilisha nyaraka zote → 6. PPAA inakagua → 7. Uamuzi ndani ya siku 40 → 8. Ni wa lazima na unatekelezeka → 9. Njia pekee: mapitio ya Mahakama Kuu." },
        ]
      }
    ]
  },
  {
    id: "debarment",
    title: "Debarment Guidelines",
    titleSw: "Miongozo ya Kufungiwa",
    icon: Shield,
    color: "#E67E22",
    sections: [
      {
        heading: "Objectives of Debarment",
        headingSw: "Madhumuni ya Kufungiwa",
        points: [
          { en: "Deter tenderers from corrupt, collusive, coercive, obstructive, and fraudulent practices.", sw: "Kuzuia wazabuni kutokana na mazoea ya rushwa, kula njama, kulazimisha, kuzuia, na udanganyifu." },
          { en: "Punish tenderers for committing such acts, false representations, and breaching procurement contracts.", sw: "Kuadhibu wazabuni kwa kufanya vitendo hivyo, utoaji taarifa za uongo, na uvunjaji wa mikataba ya manunuzi." },
          { en: "Ensure compliance with bids securing declarations, PPA, its Regulations, and codes of ethics.", sw: "Kuhakikisha uzingatiaji wa tamko la dhamana ya zabuni, PPA, Kanuni zake, na kanuni za maadili." },
        ]
      },
      {
        heading: "Who Initiates & Proposes Debarment",
        headingSw: "Nani Anaanzisha na Kupendekeza Kufungiwa",
        points: [
          { en: "PPRA initiates debarment proceedings upon satisfying itself with sufficient evidence.", sw: "PPRA inaanzisha mchakato wa kufungiwa baada ya kuridhika na ushahidi wa kutosha." },
          { en: "A procuring entity or any person/body with sufficient evidence may submit a debarment proposal to PPRA.", sw: "Taasisi nunuzi au mtu/chombo chochote chenye ushahidi wa kutosha kinaweza kuwasilisha pendekezo la kufungiwa kwa PPRA." },
          { en: "Proposal must be submitted within 28 days of becoming aware of the grounds. Extension of up to 14 days may be granted.", sw: "Pendekezo lazima liwasilishwe ndani ya siku 28 baada ya kufahamu sababu. Ugani wa hadi siku 14 unaweza kutolewa." },
        ]
      },
      {
        heading: "PPRA Process Upon Receipt",
        headingSw: "Mchakato wa PPRA Baada ya Kupokea",
        points: [
          { en: "Review proposal to determine if grounds are sufficient.", sw: "Kukagua pendekezo ili kuamua kama sababu ni za kutosha." },
          { en: "If sufficient: Serve notice of intention to debar within 21 days.", sw: "Ikitosheleza: Kutoa notisi ya nia ya kufunga ndani ya siku 21." },
          { en: "If insufficient: Request additional evidence within 3 working days; evidence due within 14 days.", sw: "Isipotosheleza: Kuomba ushahidi wa ziada ndani ya siku 3 za kazi; ushahidi unatakiwa ndani ya siku 14." },
          { en: "If grounds remain unsupported/frivolous: Reject proposal and notify within 30 days.", sw: "Sababu zikibaki bila msaada/za kipuuzi: Kukataa pendekezo na kutarifu ndani ya siku 30." },
        ]
      },
      {
        heading: "Tenderer's Response & Decision",
        headingSw: "Jibu la Mzabuni na Uamuzi",
        points: [
          { en: "Tenderer must submit written representations within 14 days of notice, including company ownership details, directors, shareholders.", sw: "Mzabuni lazima awasilishe maandishi ya uwakilishi ndani ya siku 14 ya notisi, ikijumuisha maelezo ya umiliki wa kampuni, wakurugenzi, wanahisa." },
          { en: "Representations must be certified true and signed before a Commissioner for Oaths.", sw: "Uwakilishi lazima uthibitishwe kuwa wa kweli na kusainiwa mbele ya Kamishna wa Viapo." },
          { en: "PPRA verifies with BRELA within 5 working days; BRELA responds within 7 days.", sw: "PPRA inathibitisha na BRELA ndani ya siku 5 za kazi; BRELA inajibu ndani ya siku 7." },
          { en: "Final debarment decision made within 30 days. Published in Tanzania Procurement Journal and PPRA website.", sw: "Uamuzi wa mwisho wa kufungiwa unafanywa ndani ya siku 30. Unachapishwa katika Jarida la Manunuzi la Tanzania na tovuti ya PPRA." },
        ]
      },
      {
        heading: "Suspension Pending Decision",
        headingSw: "Kusimamishwa Kusubiri Uamuzi",
        points: [
          { en: "PPRA may suspend tenderer pending debarment when: overwhelming chances of success, allowing participation would defeat the process, or circumstances make suspension inevitable.", sw: "PPRA inaweza kusimamisha mzabuni kusubiri kufungiwa wakati: nafasi kubwa ya mafanikio, kuruhusu kushiriki kungeharibu mchakato, au hali zinafanya kusimamishwa kuepukika." },
          { en: "Tenderer notified within 5 working days. Duration determined by PPRA or ceases when debarment decision is made.", sw: "Mzabuni anatarifiwa ndani ya siku 5 za kazi. Muda unaamuliwa na PPRA au unakoma uamuzi wa kufungiwa unapofanywa." },
        ]
      },
      {
        heading: "Foreign Debarment (Automatic)",
        headingSw: "Kufungiwa na Nchi za Kigeni (Kiotomatiki)",
        points: [
          { en: "A tenderer blacklisted by a foreign country, international organization, or foreign institution is automatically debarred in Tanzania.", sw: "Mzabuni aliyepigwa marufuku na nchi ya kigeni, shirika la kimataifa, au taasisi ya kigeni anafungiwa kiotomatiki Tanzania." },
          { en: "No notice of intention to debar is served — debarment decision made within 30 days of receiving evidence.", sw: "Hakuna notisi ya nia ya kufunga inayotolewa — uamuzi wa kufungiwa unafanywa ndani ya siku 30 baada ya kupokea ushahidi." },
        ]
      }
    ]
  },
  {
    id: "principles",
    title: "Core Principles",
    titleSw: "Kanuni Kuu",
    icon: Scale,
    color: "#2ECC71",
    sections: [
      {
        heading: "3.1 Competition",
        headingSw: "3.1 Ushindani",
        points: [
          { en: "All procurement must maximize competition. Open and non-discriminatory participation regardless of nationality (unless legally restricted).", sw: "Manunuzi yote lazima yaongeze ushindani. Ushiriki wa wazi na usio wa kibaguzi bila kujali utaifa (isipokuwa imezuiwa kisheria)." },
          { en: "Competitive tendering is the PRIMARY method. Even in restricted tendering, invite as many pre-qualified tenderers as possible.", sw: "Zabuni za ushindani ni njia KUU. Hata katika zabuni za vikwazo, mwalike wazabuni wengi waliostahili kadri iwezekanavyo." },
          { en: "Prohibition of tender splitting to defeat competitive methods.", sw: "Marufuku ya kugawanya zabuni ili kushinda njia za ushindani." },
          { en: "If all tenders rejected due to lack of competition: review causes, revise conditions/specifications, widen advertising.", sw: "Zabuni zote zikikataliwa kwa kukosa ushindani: kagua sababu, rekebisha masharti/vipimo, panua matangazo." },
        ]
      },
      {
        heading: "3.2 Transparency",
        headingSw: "3.2 Uwazi",
        points: [
          { en: "Widespread advertisement of procurement opportunities in the electronic public procurement system.", sw: "Matangazo mapana ya fursa za manunuzi katika mfumo wa manunuzi ya umma wa kielektroniki." },
          { en: "Equal information for all prospective tenderers. Tender documents must be clear and complete.", sw: "Taarifa sawa kwa wazabuni wote watarajiwa. Nyaraka za zabuni lazima ziwe wazi na kamili." },
          { en: "Public tender opening with names, addresses, and amounts read aloud and recorded.", sw: "Ufunguzi wa zabuni hadharani ambapo majina, anwani, na kiasi vinasomwa kwa sauti na kurekodiwa." },
          { en: "Clear evaluation criteria specified in tender documents. Records kept for at least 5 years.", sw: "Vigezo wazi vya tathmini vilivyoainishwa katika nyaraka za zabuni. Rekodi zinawekwa kwa angalau miaka 5." },
          { en: "AO must issue notice of intention to award to ALL participating tenderers, allowing time for complaints.", sw: "AO lazima atoe notisi ya nia ya kutoa mkataba kwa wazabuni WOTE washiriki, kuruhusu muda wa malalamiko." },
        ]
      },
      {
        heading: "3.3 Accountability",
        headingSw: "3.3 Uwajibikaji",
        points: [
          { en: "Accounting Officer: Subject to disciplinary action for wasteful or fraudulent procurement or failure to act timely.", sw: "Afisa Masuhuli: Anaweza kupata hatua za kinidhamu kwa manunuzi ya upotevu au ya udanganyifu au kushindwa kutenda kwa wakati." },
          { en: "Tenderers must allow Government inspection of bid preparation and contract execution. Must declare against fraud and corruption.", sw: "Wazabuni lazima waruhusu Serikali kukagua maandalizi ya zabuni na utekelezaji wa mkataba. Lazima watoe tamko dhidi ya rushwa na udanganyifu." },
          { en: "Mechanisms: Record keeping, audits & inspections, e-Procurement system, price caps with officers liable for inflated prices.", sw: "Mbinu: Kuweka rekodi, ukaguzi na uchunguzi, mfumo wa manunuzi ya kielektroniki, viwango vya bei ambapo maafisa wanawajibika kwa bei zilizopandishwa." },
        ]
      },
      {
        heading: "3.4 Equity and Fairness",
        headingSw: "3.4 Usawa na Haki",
        points: [
          { en: "Equality of opportunity and fairness of treatment to all parties involved.", sw: "Usawa wa fursa na haki ya matibabu kwa pande zote zinazohusika." },
          { en: "Same information and equal opportunities for all prospective tenderers.", sw: "Taarifa sawa na fursa sawa kwa wazabuni wote watarajiwa." },
          { en: "Qualification criteria must be known to and apply equally to all tenderers.", sw: "Vigezo vya kustahili lazima vijulikane na vitumike kwa usawa kwa wazabuni wote." },
          { en: "Any changes to tender/evaluation criteria must be communicated to ALL participating tenderers.", sw: "Mabadiliko yoyote ya vigezo vya zabuni/tathmini lazima yawasilishwe kwa wazabuni WOTE washiriki." },
        ]
      },
      {
        heading: "3.5 Value for Money",
        headingSw: "3.5 Thamani ya Fedha",
        points: [
          { en: "Fundamental principle: Maximum benefits from available resources relative to cost incurred.", sw: "Kanuni ya msingi: Faida za juu kutoka rasilimali zilizopo kulingana na gharama zilizotumika." },
          { en: "Considers price, quality, delivery, and adherence to specifications.", sw: "Inazingatia bei, ubora, utoaji, na uzingatiaji wa vipimo." },
          { en: "Maximizing competition, planning & aggregation of requirements, price caps, rejection of tenders above market price.", sw: "Kuongeza ushindani, kupanga na kukusanya mahitaji, viwango vya bei, kukataa zabuni zinazozidi bei ya soko." },
        ]
      },
      {
        heading: "3.6 Integrity and Ethical Conduct",
        headingSw: "3.6 Uadilifu na Mwenendo wa Maadili",
        points: [
          { en: "All procurement personnel and tenderers must ensure integrity. Subscribe to Codes of Ethical Conduct.", sw: "Wafanyakazi wote wa manunuzi na wazabuni lazima wahakikishe uadilifu. Kujisajili kwenye Kanuni za Mwenendo wa Maadili." },
          { en: "Officers with direct influence must declare interests. No inducements accepted.", sw: "Maafisa wenye ushawishi wa moja kwa moja lazima watangaze maslahi. Hakuna vishawishi vinavyokubaliwa." },
          { en: "Tender documents shall not include conditions that unfairly favor a tenderer. Awards based on inducement will be revoked and reported to PCCB.", sw: "Nyaraka za zabuni hazipaswi kujumuisha masharti yanayompendelea mzabuni kwa njia isiyo ya haki. Tuzo zinazotegemea vishawishi zitabatilishwa na kuripotiwa kwa PCCB." },
        ]
      },
      {
        heading: "3.7 Sustainable Supply Chain Management",
        headingSw: "3.7 Usimamizi Endelevu wa Mnyororo wa Ugavi",
        points: [
          { en: "Minimize harm to the environment. Prefer reuse, repair, and conservation over new purchases.", sw: "Kupunguza madhara kwa mazingira. Kupendelea matumizi tena, kurekebisha, na uhifadhi badala ya manunuzi mapya." },
          { en: "Long-term view of value: durability, environmental impact, lifecycle of assets — not just lowest immediate cost.", sw: "Mtazamo wa muda mrefu wa thamani: kudumu, athari za kimazingira, mzunguko wa maisha ya mali — si gharama ya chini tu ya papo hapo." },
          { en: "Environmental impact assessment required before works/projects. Avoid procurement of harmful chemicals, pesticides, goods harmful to people/environment/wildlife.", sw: "Tathmini ya athari za kimazingira inahitajika kabla ya kazi/miradi. Kuepuka manunuzi ya kemikali hatari, viuatilifu, bidhaa zinazoharibu watu/mazingira/wanyamapori." },
          { en: "Preference for locally manufactured or produced goods and services where practicable.", sw: "Upendeleo kwa bidhaa na huduma zinazotengenezwa au kuzalishwa ndani ya nchi inapowezekana." },
        ]
      }
    ]
  }
];

// ─── QUIZ DATA ───
const QUIZ_QUESTIONS = [
  { q: "Under Section 107, who is prohibited from engaging in corruption during tender competition?", qSw: "Chini ya Kifungu 107, nani amekatazwa kushiriki katika rushwa wakati wa ushindani wa zabuni?", options: ["Only tenderers", "Only government officials", "Tenderers, employees, agents, shareholders, partners, and subcontractors", "Only the Accounting Officer"], answer: 2, topic: "prohibitions" },
  { q: "What is the maximum debarment period for Fraud, Collusion, Coercion, or Obstructive Acts?", qSw: "Kipindi cha juu cha kufungiwa kwa Udanganyifu, Kula Njama, Kulazimisha, au Vitendo vya Kuzuia ni kipi?", options: ["5 years", "7 years", "10 years", "Life"], answer: 2, topic: "prohibitions" },
  { q: "Within how many working days must a complaint be submitted to the Accounting Officer?", qSw: "Ndani ya siku ngapi za kazi malalamiko lazima yawasilishwe kwa Afisa Masuhuli?", options: ["3 working days", "5 working days", "7 working days", "14 working days"], answer: 1, topic: "dispute" },
  { q: "What is the PPAA's timeframe to issue a decision?", qSw: "PPAA ina muda gani wa kutoa uamuzi?", options: ["14 days", "21 days", "30 days", "40 days"], answer: 3, topic: "dispute" },
  { q: "A debarment proposal must be submitted within how many days of becoming aware of the grounds?", qSw: "Pendekezo la kufungiwa lazima liwasilishwe ndani ya siku ngapi baada ya kufahamu sababu?", options: ["14 days", "21 days", "28 days", "30 days"], answer: 2, topic: "debarment" },
  { q: "What happens to a tenderer blacklisted by a foreign country?", qSw: "Nini kinatokea kwa mzabuni aliyepigwa marufuku na nchi ya kigeni?", options: ["They get a warning", "They can still bid locally", "They are automatically debarred in Tanzania", "They must reapply"], answer: 2, topic: "debarment" },
  { q: "Which is the PRIMARY method of public procurement in Tanzania?", qSw: "Ni njia ipi KUU ya manunuzi ya umma Tanzania?", options: ["Single source", "Restricted tendering", "Competitive tendering", "Emergency procurement"], answer: 2, topic: "principles" },
  { q: "For how many years must procurement records be kept?", qSw: "Rekodi za manunuzi lazima ziwekwe kwa miaka mingapi?", options: ["2 years", "3 years", "5 years", "10 years"], answer: 2, topic: "principles" },
  { q: "What is Value for Money in public procurement?", qSw: "Thamani ya Fedha katika manunuzi ya umma ni nini?", options: ["Always choosing the cheapest option", "Maximum benefits from available resources relative to cost", "Spending the entire budget", "Buying from local suppliers only"], answer: 1, topic: "principles" },
  { q: "Under Sec 108, what must public officers with influence on procurement decisions do?", qSw: "Chini ya Kifungu 108, maafisa wa umma wenye ushawishi kwenye maamuzi ya manunuzi lazima wafanye nini?", options: ["Resign from their position", "Declare any personal interests in a tenderer", "Recuse from all decisions", "Report to PPRA"], answer: 1, topic: "prohibitions" },
  { q: "When can a tenderer appeal directly to PPAA, skipping the AO?", qSw: "Mzabuni anaweza kukata rufaa moja kwa moja kwa PPAA, akiruka AO, lini?", options: ["Whenever they want", "When AO doesn't decide in time OR contract already in force", "Only for contracts above TZS 1 billion", "When the TB disagrees"], answer: 1, topic: "dispute" },
  { q: "PPRA must verify information with which agency?", qSw: "PPRA lazima ithibitishe taarifa na wakala gani?", options: ["TRA", "PCCB", "BRELA", "NBS"], answer: 2, topic: "debarment" },
  { q: "What is the penalty for a public official convicted of collusion under Sec 128?", qSw: "Adhabu ya afisa wa umma aliyetiwa hatiani kwa kula njama chini ya Kifungu 128 ni ipi?", options: ["Warning letter", "Fine ≥ TZS 10M or imprisonment ≥ 7 years or both", "Suspension for 6 months", "Transfer to another department"], answer: 1, topic: "prohibitions" },
  { q: "Which procurement method is prohibited unless for consultancy services?", qSw: "Njia ipi ya manunuzi imekatazwa isipokuwa kwa huduma za ushauri?", options: ["Emergency procurement", "Continuous contracts", "Framework agreements", "Single source"], answer: 1, topic: "prohibitions" },
  { q: "PPAA decisions are enforceable as what?", qSw: "Maamuzi ya PPAA yanatekelezeka kama nini?", options: ["Advisory opinions", "Recommendations", "Court orders", "Guidelines"], answer: 2, topic: "dispute" },
  { q: "Environmental impact assessment is required before what type of procurement?", qSw: "Tathmini ya athari za kimazingira inahitajika kabla ya aina gani ya manunuzi?", options: ["All procurement", "Works and projects", "Only goods above TZS 1B", "ICT equipment"], answer: 1, topic: "principles" },
  { q: "How many days does a tenderer have to submit written representations after receiving notice of intention to debar?", qSw: "Mzabuni ana siku ngapi za kuwasilisha maandishi ya uwakilishi baada ya kupokea notisi ya nia ya kufunga?", options: ["7 days", "14 days", "21 days", "28 days"], answer: 1, topic: "debarment" },
  { q: "What must the AO issue to ALL participating tenderers before awarding a contract?", qSw: "AO lazima atoe nini kwa wazabuni WOTE washiriki kabla ya kutoa mkataba?", options: ["Payment guarantee", "Notice of intention to award", "Technical evaluation results", "Price comparison"], answer: 1, topic: "principles" },
  { q: "Debarment period for failure to comply with bid security declaration is:", qSw: "Kipindi cha kufungiwa kwa kushindwa kutii tamko la dhamana ya zabuni ni:", options: ["1-5 years", "6 months to 2 years", "1-10 years", "3-7 years"], answer: 1, topic: "prohibitions" },
  { q: "A debarred tenderer can appeal the decision within how many days?", qSw: "Mzabuni aliyefungiwa anaweza kukata rufaa ya uamuzi ndani ya siku ngapi?", options: ["7 days", "14 days", "21 days", "30 days"], answer: 2, topic: "prohibitions" },
];

// ─── COMPONENTS ───

function Dashboard({ setActiveTab, setActiveTopic }) {
  const stats = [
    { label: "Topics", value: TOPICS.length, icon: BookOpen },
    { label: "Sections", value: TOPICS.reduce((a, t) => a + t.sections.length, 0), icon: FileText },
    { label: "Quiz Questions", value: QUIZ_QUESTIONS.length, icon: Brain },
    { label: "Languages", value: 2, icon: MessageCircle },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center py-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold tracking-wider uppercase mb-4">
          <Clock size={14} />
          Exam Day — Maandalizi ya Mtihani
        </div>
        <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          Tanzania Public Procurement
        </h2>
        <p className="text-slate-500 mt-1 text-sm">PPA 2023 & PPR 2024 — Complete Study Guide</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-white border border-slate-200 p-4 text-center hover:border-teal-400 transition-colors" style={{ borderRadius: 0 }}>
            <s.icon size={20} className="mx-auto text-teal-600 mb-2" />
            <div className="text-2xl font-bold text-slate-900">{s.value}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">Study Topics — Mada za Kusoma</h3>
        {TOPICS.map((topic) => (
          <button
            key={topic.id}
            onClick={() => { setActiveTopic(topic.id); setActiveTab("summary"); }}
            className="w-full flex items-center gap-3 p-4 bg-white border border-slate-200 hover:border-slate-400 transition-all group text-left"
            style={{ borderRadius: 0 }}
          >
            <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: topic.color + "15", color: topic.color }}>
              <topic.icon size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-900 text-sm">{topic.title}</div>
              <div className="text-xs text-slate-400">{topic.titleSw} — {topic.sections.length} sections</div>
            </div>
            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-600 transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-200 p-4" style={{ borderRadius: 0 }}>
        <div className="flex items-start gap-3">
          <Sparkles size={20} className="text-teal-600 flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-teal-900 text-sm">Vidokezo vya Mtihani — Exam Tips</div>
            <p className="text-xs text-teal-700 mt-1 leading-relaxed">
              Focus on timelines (5 days, 14 days, 21 days, 28 days, 30 days, 40 days),
              debarment durations, the dispute escalation chain (PMU → TB → AO → PPAA → High Court),
              and the 7 core principles. Kumbuka nambari na muda!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Summarizer({ activeTopic, setActiveTopic }) {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (idx) => {
    setExpandedSections(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const topic = TOPICS.find(t => t.id === activeTopic) || TOPICS[0];

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
        {TOPICS.map((t) => (
          <button
            key={t.id}
            onClick={() => { setActiveTopic(t.id); setExpandedSections({}); }}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-all border ${
              activeTopic === t.id
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
            }`}
            style={{ borderRadius: 0 }}
          >
            <t.icon size={14} />
            {t.title}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 flex items-center justify-center" style={{ backgroundColor: topic.color + "15", color: topic.color }}>
          <topic.icon size={18} />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm">{topic.title}</h3>
          <p className="text-xs text-slate-400">{topic.titleSw}</p>
        </div>
      </div>

      <div className="space-y-2">
        {topic.sections.map((section, idx) => {
          const isExpanded = expandedSections[idx] !== false;
          return (
            <div key={idx} className="bg-white border border-slate-200 overflow-hidden" style={{ borderRadius: 0 }}>
              <button
                onClick={() => toggleSection(idx)}
                className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-50 transition-colors"
              >
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{section.heading}</div>
                  <div className="text-xs text-slate-400">{section.headingSw}</div>
                </div>
                {isExpanded ? <ChevronUp size={16} className="text-slate-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-slate-400 flex-shrink-0" />}
              </button>
              {isExpanded && (
                <div className="px-3 pb-3 space-y-2 border-t border-slate-100 pt-2">
                  {section.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex gap-2 text-xs">
                      <div className="w-1 flex-shrink-0 mt-1" style={{ backgroundColor: topic.color, minHeight: '16px' }}></div>
                      <p className="text-slate-700 leading-relaxed">{point.en}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QuizMode() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [shuffled, setShuffled] = useState([]);
  const [quizFilter, setQuizFilter] = useState("all");

  const getFilteredQuestions = useCallback(() => {
    let qs = quizFilter === "all" ? [...QUIZ_QUESTIONS] : QUIZ_QUESTIONS.filter(q => q.topic === quizFilter);
    for (let i = qs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [qs[i], qs[j]] = [qs[j], qs[i]];
    }
    return qs;
  }, [quizFilter]);

  useEffect(() => {
    setShuffled(getFilteredQuestions());
    setCurrentQ(0);
    setSelected(null);
    setScore(0);
    setAnswered(0);
    setShowResult(false);
  }, [quizFilter, getFilteredQuestions]);

  const resetQuiz = () => {
    setShuffled(getFilteredQuestions());
    setCurrentQ(0);
    setSelected(null);
    setScore(0);
    setAnswered(0);
    setShowResult(false);
  };

  if (shuffled.length === 0) return <div className="text-center py-12 text-slate-400">No questions for this filter.</div>;

  if (showResult) {
    const pct = Math.round((score / shuffled.length) * 100);
    return (
      <div className="text-center py-8 space-y-6">
        <div className="w-20 h-20 mx-auto flex items-center justify-center bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-300" style={{ borderRadius: 0 }}>
          <Trophy size={36} className="text-amber-500" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">{score} / {shuffled.length}</h3>
          <p className="text-slate-500 text-sm mt-1">{pct}% — {pct >= 80 ? "Excellent! Umefaulu vizuri!" : pct >= 60 ? "Good effort! Jitahidi zaidi!" : "Keep studying! Endelea kusoma!"}</p>
        </div>
        <div className="w-full bg-slate-100 h-3" style={{ borderRadius: 0 }}>
          <div
            className="h-3 transition-all duration-700"
            style={{ width: `${pct}%`, backgroundColor: pct >= 80 ? "#2ECC71" : pct >= 60 ? "#F39C12" : "#E74C3C", borderRadius: 0 }}
          />
        </div>
        <button onClick={resetQuiz} className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors" style={{ borderRadius: 0 }}>
          <RotateCcw size={16} />
          Retry Quiz — Jaribu Tena
        </button>
      </div>
    );
  }

  const question = shuffled[currentQ];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === question.answer) setScore(s => s + 1);
    setAnswered(a => a + 1);
    setTimeout(() => {
      if (currentQ < shuffled.length - 1) {
        setCurrentQ(c => c + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {[{ id: "all", label: "All Topics" }, ...TOPICS.map(t => ({ id: t.id, label: t.title }))].map(f => (
          <button
            key={f.id}
            onClick={() => setQuizFilter(f.id)}
            className={`flex-shrink-0 px-3 py-1.5 text-xs font-semibold border transition-all ${
              quizFilter === f.id ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200"
            }`}
            style={{ borderRadius: 0 }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Question {currentQ + 1} of {shuffled.length}</span>
        <span className="flex items-center gap-1"><Target size={12} /> {score}/{answered} correct</span>
      </div>

      <div className="w-full bg-slate-100 h-1.5" style={{ borderRadius: 0 }}>
        <div className="h-1.5 bg-teal-500 transition-all duration-300" style={{ width: `${((currentQ + 1) / shuffled.length) * 100}%`, borderRadius: 0 }} />
      </div>

      <div className="bg-white border border-slate-200 p-4" style={{ borderRadius: 0 }}>
        <p className="font-semibold text-slate-900 text-sm leading-relaxed">{question.q}</p>
        <p className="text-xs text-teal-700 mt-2 italic">{question.qSw}</p>
      </div>

      <div className="space-y-2">
        {question.options.map((opt, idx) => {
          let cls = "bg-white border-slate-200 text-slate-700 hover:border-slate-400";
          if (selected !== null) {
            if (idx === question.answer) cls = "bg-emerald-50 border-emerald-400 text-emerald-800";
            else if (idx === selected) cls = "bg-red-50 border-red-400 text-red-800";
            else cls = "bg-slate-50 border-slate-100 text-slate-400";
          }
          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={selected !== null}
              className={`w-full flex items-center gap-3 p-3 border text-left text-sm transition-all ${cls}`}
              style={{ borderRadius: 0 }}
            >
              <div className={`w-6 h-6 flex items-center justify-center flex-shrink-0 border text-xs font-bold ${
                selected !== null && idx === question.answer ? "bg-emerald-500 border-emerald-500 text-white" :
                selected !== null && idx === selected ? "bg-red-500 border-red-500 text-white" :
                "border-slate-300 text-slate-400"
              }`} style={{ borderRadius: 0 }}>
                {selected !== null && idx === question.answer ? <CheckCircle2 size={14} /> :
                 selected !== null && idx === selected ? <XCircle size={14} /> :
                 String.fromCharCode(65 + idx)}
              </div>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BilingualTutor() {
  const [activeExplainer, setActiveExplainer] = useState(0);

  const explainers = [
    {
      title: "Dispute Escalation Chain",
      titleSw: "Mfuatano wa Kupandisha Mgogoro",
      icon: ArrowRight,
      content: [
        { en: "Step 1: Internal Disagreement — When organs within a Procuring Entity (PE) disagree, they resolve internally first. AO vs TB, TB vs PMU, PMU vs User Department, PMU vs Evaluation Committee.", sw: "Hatua 1: Kutokubaliana kwa Ndani — Vyombo ndani ya Taasisi Nunuzi (PE) vinapopingana, vinatatua kwa ndani kwanza. AO dhidi ya TB, TB dhidi ya PMU, PMU dhidi ya Idara ya Mtumiaji, PMU dhidi ya Kamati ya Tathmini." },
        { en: "Step 2: Complaint to AO — A tenderer who suffers loss or injury from a PE's breach of duty submits a complaint to the AO within 5 WORKING DAYS.", sw: "Hatua 2: Malalamiko kwa AO — Mzabuni anayepata hasara au jeraha kutokana na ukiukaji wa wajibu wa PE anawasilisha malalamiko kwa AO ndani ya SIKU 5 ZA KAZI." },
        { en: "Step 3: AO Decision — AO must decide within 5 working days (7 if independent panel). Decision is FINAL unless appealed.", sw: "Hatua 3: Uamuzi wa AO — AO lazima aamue ndani ya siku 5 za kazi (7 ikiwa jopo huru). Uamuzi ni WA MWISHO isipokuwa ukirufaniwa." },
        { en: "Step 4: Appeal to PPAA — File within 5 WORKING DAYS of AO's decision. OR go directly if AO missed deadline / contract already in force.", sw: "Hatua 4: Rufaa kwa PPAA — Wasilisha ndani ya SIKU 5 ZA KAZI za uamuzi wa AO. AU nenda moja kwa moja AO akichelewa / mkataba tayari umetumika." },
        { en: "Step 5: PPAA Decision — Within 40 DAYS. Binding and enforceable like a court order.", sw: "Hatua 5: Uamuzi wa PPAA — Ndani ya SIKU 40. Ni wa lazima na unatekelezeka kama amri ya mahakama." },
        { en: "Step 6: Judicial Review — Only recourse is the HIGH COURT.", sw: "Hatua 6: Mapitio ya Kimahakama — Njia pekee ni MAHAKAMA KUU." },
      ]
    },
    {
      title: "Debarment Timeline",
      titleSw: "Ratiba ya Kufungiwa",
      icon: Clock,
      content: [
        { en: "Day 0: PE or person becomes aware of grounds for debarment.", sw: "Siku 0: PE au mtu anafahamu sababu za kufungiwa." },
        { en: "Within 28 days: Submit debarment proposal to PPRA (extension up to +14 days possible).", sw: "Ndani ya siku 28: Wasilisha pendekezo la kufungiwa kwa PPRA (ugani hadi +siku 14 unawezekana)." },
        { en: "PPRA reviews: If sufficient → notice of intention to debar within 21 days. If insufficient → request more evidence within 3 working days.", sw: "PPRA inakagua: Ikitosheleza → notisi ya nia ya kufunga ndani ya siku 21. Isipotosheleza → omba ushahidi zaidi ndani ya siku 3 za kazi." },
        { en: "Tenderer responds: Written representations within 14 days. Signed before Commissioner for Oaths.", sw: "Mzabuni anajibu: Maandishi ya uwakilishi ndani ya siku 14. Kusainiwa mbele ya Kamishna wa Viapo." },
        { en: "PPRA verifies with BRELA: Request takes 5 working days, response within 7 days.", sw: "PPRA inathibitisha na BRELA: Ombi linachukua siku 5 za kazi, jibu ndani ya siku 7." },
        { en: "Final decision: Within 30 days. Published in Tanzania Procurement Journal & PPRA website.", sw: "Uamuzi wa mwisho: Ndani ya siku 30. Unachapishwa katika Jarida la Manunuzi la Tanzania na tovuti ya PPRA." },
      ]
    },
    {
      title: "The 7 Core Principles",
      titleSw: "Kanuni 7 Kuu",
      icon: Zap,
      content: [
        { en: "1. COMPETITION (Ushindani) — Open participation, competitive tendering as PRIMARY method, no tender splitting. Kumbuka: Ushindani ndio msingi!", sw: "1. USHINDANI (Competition) — Ushiriki wa wazi, zabuni za ushindani kama njia KUU, hakuna kugawanya zabuni. Remember: Competition is the foundation!" },
        { en: "2. TRANSPARENCY (Uwazi) — Public advertising, equal info, public tender opening, clear evaluation criteria, 5-year record keeping.", sw: "2. UWAZI (Transparency) — Matangazo ya umma, taarifa sawa, ufunguzi wa zabuni hadharani, vigezo wazi vya tathmini, kuweka rekodi miaka 5." },
        { en: "3. ACCOUNTABILITY (Uwajibikaji) — AO disciplinary action, tenderer declarations, e-Procurement system, price caps.", sw: "3. UWAJIBIKAJI (Accountability) — Hatua za kinidhamu za AO, tamko za wazabuni, mfumo wa manunuzi ya kielektroniki, viwango vya bei." },
        { en: "4. EQUITY & FAIRNESS (Usawa na Haki) — Equal opportunity, same info to all, criteria known and applied equally.", sw: "4. USAWA NA HAKI (Equity & Fairness) — Fursa sawa, taarifa sawa kwa wote, vigezo vinajulikana na kutumika kwa usawa." },
        { en: "5. VALUE FOR MONEY (Thamani ya Fedha) — Maximum benefits vs cost. Not just cheapest! Considers quality, delivery, specs.", sw: "5. THAMANI YA FEDHA (Value for Money) — Faida za juu dhidi ya gharama. Si ya bei nafuu tu! Inazingatia ubora, utoaji, vipimo." },
        { en: "6. INTEGRITY & ETHICS (Uadilifu na Maadili) — Codes of Ethical Conduct, declare interests, no inducements, reject awards based on bribery → report to PCCB.", sw: "6. UADILIFU NA MAADILI (Integrity & Ethics) — Kanuni za Mwenendo wa Maadili, tangaza maslahi, hakuna vishawishi, kataa tuzo za rushwa → ripoti kwa PCCB." },
        { en: "7. SUSTAINABLE SUPPLY CHAIN (Mnyororo Endelevu wa Ugavi) — Minimize environmental harm, reuse/repair, long-term value, EIA before works, prefer local goods.", sw: "7. MNYORORO ENDELEVU WA UGAVI (Sustainable Supply Chain) — Punguza madhara ya kimazingira, tumia tena/rekebisha, thamani ya muda mrefu, EIA kabla ya kazi, pendelea bidhaa za ndani." },
      ]
    },
    {
      title: "Key Numbers to Memorize",
      titleSw: "Nambari Muhimu za Kukumbuka",
      icon: Target,
      content: [
        { en: "5 working days — Deadline for complaints to AO, appeals to PPAA, and AO decision timeline.", sw: "Siku 5 za kazi — Muda wa mwisho wa malalamiko kwa AO, rufaa kwa PPAA, na ratiba ya uamuzi wa AO." },
        { en: "7 days — AO decision if independent review panel formed. Also BRELA response time.", sw: "Siku 7 — Uamuzi wa AO ikiwa jopo la mapitio huru limeundwa. Pia muda wa jibu la BRELA." },
        { en: "14 days — Tenderer's time to respond to notice of intention to debar. Also extension for debarment proposal.", sw: "Siku 14 — Muda wa mzabuni kujibu notisi ya nia ya kufunga. Pia ugani wa pendekezo la kufungiwa." },
        { en: "21 days — PPRA serves notice of intention to debar. Also debarment appeal deadline.", sw: "Siku 21 — PPRA inatoa notisi ya nia ya kufunga. Pia muda wa mwisho wa rufaa ya kufungiwa." },
        { en: "28 days — Deadline to submit debarment proposal to PPRA.", sw: "Siku 28 — Muda wa mwisho wa kuwasilisha pendekezo la kufungiwa kwa PPRA." },
        { en: "30 days — PPRA final debarment decision. Also rejection of unsupported proposals.", sw: "Siku 30 — Uamuzi wa mwisho wa kufungiwa wa PPRA. Pia kukataliwa kwa mapendekezo yasiyo na msaada." },
        { en: "40 days — PPAA decision deadline.", sw: "Siku 40 — Muda wa mwisho wa uamuzi wa PPAA." },
        { en: "5 years — Minimum record keeping period. Also max debarment for failure to execute contract.", sw: "Miaka 5 — Kipindi cha chini cha kuweka rekodi. Pia kufungiwa kwa juu kwa kushindwa kutekeleza mkataba." },
        { en: "10 years — Max debarment for corruption/fraud/collusion. Also max for false qualifications.", sw: "Miaka 10 — Kufungiwa kwa juu kwa rushwa/udanganyifu/kula njama. Pia kwa juu kwa sifa za uongo." },
        { en: "TZS 10 million — Minimum fine for major offenses (Sec 128). Also max fine for other offenses.", sw: "TZS milioni 10 — Faini ya chini kwa makosa makubwa (Kifungu 128). Pia faini ya juu kwa makosa mengine." },
      ]
    }
  ];

  const item = explainers[activeExplainer];

  return (
    <div className="space-y-4">
      <div className="text-center py-2">
        <h3 className="text-sm font-bold text-slate-900">Bilingual Tutor — Mwalimu wa Lugha Mbili</h3>
        <p className="text-xs text-slate-400 mt-0.5">Complex concepts explained in English & Kiswahili</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {explainers.map((exp, idx) => (
          <button
            key={idx}
            onClick={() => setActiveExplainer(idx)}
            className={`p-3 text-left border transition-all ${
              activeExplainer === idx
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
            }`}
            style={{ borderRadius: 0 }}
          >
            <exp.icon size={16} className={activeExplainer === idx ? "text-teal-400" : "text-slate-400"} />
            <div className="text-xs font-semibold mt-1.5 leading-tight">{exp.title}</div>
            <div className={`text-[10px] mt-0.5 ${activeExplainer === idx ? "text-slate-400" : "text-slate-400"}`}>{exp.titleSw}</div>
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {item.content.map((c, idx) => (
          <div key={idx} className="bg-white border border-slate-200 p-3" style={{ borderRadius: 0 }}>
            <p className="text-sm text-slate-800 font-medium leading-relaxed">{c.en}</p>
            <div className="mt-2 pt-2 border-t border-slate-100">
              <p className="text-xs text-teal-700 leading-relaxed italic">{c.sw}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ───
export default function StudyApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeTopic, setActiveTopic] = useState("prohibitions");

  const tabs = [
    { id: "dashboard", label: "Home", labelSw: "Nyumbani", icon: LayoutDashboard },
    { id: "summary", label: "Summary", labelSw: "Muhtasari", icon: BookOpen },
    { id: "quiz", label: "Quiz", labelSw: "Jaribio", icon: Brain },
    { id: "tutor", label: "Tutor", labelSw: "Mwalimu", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 flex items-center justify-center" style={{ borderRadius: 0 }}>
              <GraduationCap size={18} className="text-teal-400" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm leading-none">PPA Study Hub</div>
              <div className="text-[10px] text-slate-400">Procurement Act 2023</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-slate-400 font-medium">MWECAU Exam Prep</div>
            <div className="text-[10px] text-teal-600 font-semibold">Siku ya Mtihani 🎯</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-4 pb-24">
        {activeTab === "dashboard" && <Dashboard setActiveTab={setActiveTab} setActiveTopic={setActiveTopic} />}
        {activeTab === "summary" && <Summarizer activeTopic={activeTopic} setActiveTopic={setActiveTopic} />}
        {activeTab === "quiz" && <QuizMode />}
        {activeTab === "tutor" && <BilingualTutor />}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50">
        <div className="max-w-lg mx-auto flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition-colors ${
                activeTab === tab.id ? "text-slate-900" : "text-slate-400"
              }`}
            >
              <tab.icon size={20} strokeWidth={activeTab === tab.id ? 2.5 : 1.5} />
              <span className="text-[10px] font-semibold">{tab.label}</span>
              {activeTab === tab.id && <div className="w-4 h-0.5 bg-teal-500 mt-0.5" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
