import { defineGuide } from '../../lib/guide-types';
import { foerderung, hoechstbetrag, type FoerderEingabe } from '../../lib/engine/foerderung';
import { P, DE, EN } from '../../lib/fmt';

/**
 * Heizungsförderung 2027 (Kampagne 2027, 2. Durchgang, 2026-12-17): alle Stichtage des Jahres 2027 auf einer Seite.
 * Nur Werte aus der Richtlinie BEG EM vom 17.08.2026 und der Produktseite kfw.de/458 (gelesen 2026-12-17):
 * Klimabonus 12 % ab 01.02.2027 und 8 % ab 01.08.2027, Höchstbetrag 27.250 € und 26.500 €, Wärmepumpe 15 % + 15 %
 * Wertschöpfungsbonus „im 1. Quartal 2027“ (Starttag nicht veröffentlicht), Einkommensjahre 2024 und 2025.
 */
const F = P.foerderung;
const k = F.kgb_stufen;
const k27 = P.co2.korridor_2027_beschlossen;
const fall: FoerderEingabe = { antrag: '2027-01-15', gebaeude: 'efh', einheiten: 1, kosten: 32000, selbstnutzer: true, alt: 'oel', altJahre: 25, neu: 'wp', wpEU: true, zve: 90000, kind: false };
const daten = ['2027-01-15', '2027-02-01', '2027-04-01', '2027-08-01'];
const wpEU = daten.map((d) => foerderung({ ...fall, antrag: d }));
const wpNonEU = daten.map((d) => foerderung({ ...fall, antrag: d, wpEU: false }));
const pellet = daten.map((d) => foerderung({ ...fall, antrag: d, neu: 'biomasse' }));
const familie = daten.map((d) => foerderung({ ...fall, antrag: d, zve: 40000, kind: true }));
const vermieter = daten.map((d) => foerderung({ ...fall, antrag: d, selbstnutzer: false }));
const vermieterNonEU = foerderung({ ...fall, antrag: '2027-04-01', selbstnutzer: false, wpEU: false });
const H = daten.map((d) => hoechstbetrag(d, 1));
const verlustFeb = wpEU[0].zuschuss - wpEU[1].zuschuss;
const verlustAug = wpEU[0].zuschuss - wpEU[3].zuschuss;

export default defineGuide({
  id: 'heizungsfoerderung-2027',
  group: 'foerderung',
  order: 106,
  mini: 'warten',
  miniHref: 'waermepumpe-foerderung',
  related: ['waermepumpe-foerderung', 'klimageschwindigkeitsbonus', 'kfw-458', 'einkommensbonus', 'foerderantrag', 'co2-preis-2027'],
  sources: ['begem2026', 'kfw458', 'merkblatt458', 'bgblBehg', 'co2kostaufg'],
  de: {
    slug: 'heizungsfoerderung-neuerungen',
    nav: 'Heizungsförderung 2027',
    card: 'Alle Stichtage 2027 auf einen Blick: Klimabonus, Höchstbetrag, Wärmepumpe aus der EU, Einkommensjahre und was der Antragstag kostet.',
    title: 'Heizungsförderung 2027: Stichtage, Sätze und Höchstbeträge',
    description: 'Heizungsförderung 2027: Klimabonus 12 % ab 1. Februar, 8 % ab 1. August, Höchstbetrag 27.250 €, Wärmepumpe 15 % plus EU-Bonus. Ihr Zuschuss je Antragstag.',
    h1: 'Heizungsförderung 2027: was sich am Antragstag ändert',
    intro: 'Die Richtlinie vom 17. August 2026 gilt auch 2027 weiter. Neu sind keine Gesetze, sondern Stichtage: Wer wann beantragt, bekommt mehr oder weniger.',
    resume: `Die Heizungsförderung 2027 läuft nach derselben Richtlinie BEG EM wie seit dem 21. Juli 2026, die Grundförderung bleibt ${DE.pct(F.grund)}, der Deckel ${DE.pct(F.deckel_standard)} und für Haushalte bis ${DE.eur(F.deckel_niedrig_zve)} Einkommen ${DE.pct(F.deckel_niedrig)}. Was sich 2027 ändert, hängt am Tag, an dem der Antrag bei der KfW eingeht. Am 1. Februar 2027 sinkt der Klimageschwindigkeitsbonus von ${DE.pct(k[0].satz)} auf ${DE.pct(k[1].satz)} und der Höchstbetrag der förderfähigen Kosten für die erste Wohnung von ${DE.eur(H[0])} auf ${DE.eur(H[1])}. Am 1. August 2027 folgen ${DE.pct(k[2].satz)} und ${DE.eur(H[3])}. Im ersten Quartal 2027 soll außerdem die Grundförderung für Wärmepumpen auf ${DE.pct(F.q1_2027.wp_grund)} sinken, mit ${DE.pct(F.q1_2027.wertschoepfung)} Wertschöpfungsbonus für Geräte aus der EU; den Starttag hat die KfW bis zum 17. Dezember 2026 nicht veröffentlicht. Für das Einkommen zählen bei einem Antrag 2027 die Steuerbescheide 2024 und 2025. Beispiel: Ölheizung raus, Wärmepumpe aus der EU für ${DE.eur(32000)}, Einkommen ${DE.eur(90000)}: ${DE.eur(wpEU[0].zuschuss)} bei Antrag im Januar 2027, ${DE.eur(wpEU[1].zuschuss)} ab Februar und ${DE.eur(wpEU[3].zuschuss)} ab August.`,
    faqs: [
      { q: 'Gibt es die Heizungsförderung 2027 noch?', a: `Ja. Die Richtlinie für die Bundesförderung für effiziente Gebäude, Einzelmaßnahmen, gilt bis zum 31. Dezember 2030, und die KfW nimmt Anträge für den Zuschuss 458 auch 2027 an. Es ändern sich nur Sätze und Höchstbeträge an festen Stichtagen, vor allem am 1. Februar und am 1. August 2027.` },
      { q: 'Welches Einkommen zählt für einen Antrag 2027?', a: `Der Durchschnitt der zu versteuernden Haushaltseinkommen aus dem zweiten und dritten Jahr vor dem Antrag, also aus den Steuerbescheiden 2024 und 2025. Bis ${DE.eur(F.einkommen_stufen[0].bis)} gibt es ${DE.pct(F.einkommen_stufen[0].bonus)} Einkommensbonus, bis ${DE.eur(F.einkommen_stufen[1].bis)} ${DE.pct(F.einkommen_stufen[1].bonus)}, bis ${DE.eur(F.einkommen_stufen[2].bis)} ${DE.pct(F.einkommen_stufen[2].bonus)}. Für jedes Kind unter 18 mit Kindergeld zieht die KfW ${DE.eur(F.familienzuschlag)} ab.` },
      { q: 'Lohnt es sich, den Antrag noch im Januar 2027 zu stellen?', a: `Für Selbstnutzer, die eine Öl-, Kohle-, Nachtspeicher- oder Gasetagenheizung oder eine mindestens 20 Jahre alte Gasheizung ersetzen: ja. Im Beispiel mit ${DE.eur(90000)} Einkommen kostet ein Antrag ab dem 1. Februar statt im Januar ${DE.eur(verlustFeb)}. Haushalte mit kleinem Einkommen verlieren weniger, weil der Deckel einen Teil des Bonus ohnehin abschneidet. Vermieter verlieren nur den Effekt des kleineren Höchstbetrags.` },
      { q: 'Was bedeutet der Wertschöpfungsbonus für meine Wärmepumpe?', a: `Laut Richtlinie und KfW soll die Grundförderung für Wärmepumpen im ersten Quartal 2027 auf ${DE.pct(F.q1_2027.wp_grund)} sinken. Wer ein Gerät mit Ursprung in der EU einbaut, erhält ${DE.pct(F.q1_2027.wertschoepfung)} Wertschöpfungsbonus und bleibt bei ${DE.pct(F.grund)}. Für ein Gerät von außerhalb der EU sinkt der Zuschuss. Starttag und Nachweis der Herkunft waren am 17. Dezember 2026 noch nicht veröffentlicht. Bis dahin rechnet unser Rechner im ersten Quartal mit dem heutigen Satz und kennzeichnet das Ergebnis.` },
    ],
    body: (h) => `
<h2>Der Kalender der Heizungsförderung 2027</h2>
<p>Die Stichtage stehen in der ${h.src('begem2026', 'Richtlinie BEG EM vom 17. August 2026')} und auf der ${h.src('kfw458', 'Produktseite der KfW')}. Maßgeblich ist immer der Tag, an dem der Antrag im Portal „Meine KfW“ eingeht, nicht der Vertrag und nicht der Einbau.</p>
${h.table(['Antrag ab', 'Was sich ändert', 'Stand'], [
  [h.date('2027-01-01'), `Klimabonus ${h.pct(k[0].satz)}, Höchstbetrag ${h.eur(H[0])}, Einkommen aus 2024 und 2025`, 'geltendes Recht'],
  [h.date(k[1].ab), `Klimabonus ${h.pct(k[1].satz)}, Höchstbetrag ${h.eur(H[1])}`, 'geltendes Recht'],
  ['1. Quartal 2027', `Wärmepumpe: Grundförderung ${h.pct(F.q1_2027.wp_grund)}, ${h.pct(F.q1_2027.wertschoepfung)} Bonus bei EU-Ursprung`, 'beschlossen, Starttag offen'],
  [h.date(k[2].ab), `Klimabonus ${h.pct(k[2].satz)}, Höchstbetrag ${h.eur(H[3])}`, 'geltendes Recht'],
  [h.date(k[3].ab), `Klimabonus ${h.pct(k[3].satz)}, Höchstbetrag ${h.eur(hoechstbetrag(k[3].ab, 1))}`, 'geltendes Recht'],
], 'Erste Wohnung; jede weitere Wohnung bis zur sechsten ' + h.eur(F.hoechst_we_2_bis_6) + ', ab der siebten ' + h.eur(F.hoechst_we_ab_7), ['l', 'l', 'l'])}
<p>Gleich bleiben 2027 die Grundförderung von ${h.pct(F.grund)} für alle Techniken außer der Wärmepumpe, der Einkommensbonus mit seinen drei Stufen, der Deckel von ${h.pct(F.deckel_standard)} und ${h.pct(F.deckel_niedrig)} sowie die Fristen: ${F.bewilligung_monate} Monate für den Einbau nach der Zusage, ${F.nachweis_monate} Monate für die Nachweise. Die Richtlinie läuft bis Ende 2030.</p>

<h2>Was der Antragstag 2027 kostet</h2>
<p>Das Beispiel: Einfamilienhaus, selbst bewohnt, Ölheizung, Luft-Wärmepumpe für ${h.eur(32000)}. Wir rechnen vier Haushalte über die vier Tage, an denen sich 2027 etwas ändert. Für April nehmen wir an, dass die neue Regel für Wärmepumpen dann gilt, denn die Richtlinie verlangt ihren Start spätestens im ersten Quartal.</p>
${h.table(['Antrag am', 'WP aus der EU, 90.000 €', 'WP nicht aus der EU', 'Pellets', 'Familie, 40.000 €'], daten.map((d, i) => [
  h.date(d), h.eur(wpEU[i].zuschuss), h.eur(wpNonEU[i].zuschuss), h.eur(pellet[i].zuschuss), h.eur(familie[i].zuschuss),
]), 'Zuschuss in Euro, Ölheizung ersetzt, Kosten 32.000 €; Familie mit einem Kind', ['l', 'r', 'r', 'r', 'r'])}
<p>Wer gut verdient und eine Ölheizung ersetzt, verliert am 1. Februar ${h.eur(verlustFeb)} und bis zum 1. August ${h.eur(verlustAug)}. Bei der Familie mit ${h.eur(40000)} Einkommen und einem Kind greift der Deckel von ${h.pct(F.deckel_niedrig)}: Der kleinere Klimabonus wird vom Einkommensbonus zum Teil aufgefangen, sie verliert vor allem durch den kleineren Höchstbetrag. Am stärksten trifft 2027 eine Wärmepumpe ohne EU-Ursprung, sobald die neue Grundförderung gilt.</p>
<!--mini:einkommen-->

<h2>Vermieter und Wärmepumpen ohne EU-Ursprung</h2>
<p>Vermieter erhalten keine Boni, nur die Grundförderung auf den Höchstbetrag. Im selben Haus sind das ${h.eur(vermieter[0].zuschuss)} im Januar und ${h.eur(vermieter[1].zuschuss)} ab Februar 2027. Mit einer Wärmepumpe von außerhalb der EU wären es ab dem Start der neuen Regel nur noch ${h.eur(vermieterNonEU.zuschuss)}. Für sie lohnt es sich besonders, die Herkunft des Geräts vor dem Vertrag zu klären. Mehr dazu unter ${h.a('vermieter', 'Heizungsförderung für Vermieter')}.</p>
<p>Wie die KfW den Ursprung in der EU prüfen will, steht noch nicht fest. Die ${h.src('kfw458', 'KfW')} schreibt nur, der Wertschöpfungsbonus solle im ersten Quartal 2027 eingeführt werden; die Einzelheiten gibt das Bundeswirtschaftsministerium bekannt. Bis dahin gilt: Der Antrag zählt mit dem Tag seines Eingangs, ein Antrag vor dem Starttag läuft nach dem alten Satz.</p>

<h2>Wie Sie den richtigen Antragstag wählen</h2>
<p>Drei Fragen entscheiden, ob sich Eile lohnt. Erstens: Wohnen Sie selbst im Haus und ersetzen Sie eine Heizung, die den Klimageschwindigkeitsbonus auslöst? Dann zählt jeder Stichtag, und der Antrag vor dem 1. Februar 2027 bringt im Beispiel ${h.eur(verlustFeb)} mehr. Zweitens: Liegt Ihr Einkommen unter ${h.eur(F.deckel_niedrig_zve)}? Dann begrenzt der Deckel von ${h.pct(F.deckel_niedrig)} den Zuschuss ohnehin, und Sie verlieren vor allem über den kleineren Höchstbetrag. Drittens: Kommt Ihre Wärmepumpe aus der EU? Wenn nicht, ist ein Antrag vor dem Start der neuen Grundförderung im ersten Quartal der wichtigste Schritt, sofern der Liefervertrag mit Förderklausel schon unterschrieben ist.</p>
<p>Vor dem Antrag braucht es immer den Vertrag mit aufschiebender oder auflösender Bedingung und die Bestätigung zum Antrag vom Fachbetrieb oder vom Energieeffizienz-Experten. Wer beides erst im Januar beschafft, sollte das Angebot früh anfragen: Der Stichtag zählt nach dem Eingang des Antrags, nicht nach dem Tag, an dem der Handwerker Zeit hat. Der Einbau selbst darf danach folgen, innerhalb von ${F.bewilligung_monate} Monaten nach der Zusage.</p>

<h2>Was 2027 sonst für Heizung und Förderung gilt</h2>
<p>Der CO₂-Preis auf Heizöl und Gas bleibt 2027 im Korridor von ${h.eur(k27.min)} bis ${h.eur(k27.max)} je Tonne (${h.src('bgblBehg', k27.bgbl)}), Einzelheiten unter ${h.a('co2-preis-2027', 'CO₂-Preis 2027')}. Für die Rechnung und die Aufteilung zwischen Mieter und Vermieter zählt nach ${h.src('co2kostaufg', '§ 4 CO2KostAufG')} der Durchschnitt der Versteigerungen vom 1. Juli bis 30. November 2026, den das Umweltbundesamt spätestens zehn Werktage vor dem 1. Januar 2027 veröffentlicht. Wer statt des Zuschusses die Steuerermäßigung nach ${h.a('steuerbonus-35c', '§ 35c EStG')} nutzt, rechnet 2027 mit denselben Sätzen wie 2026; beides zusammen für dieselbe Heizung geht nicht.</p>
<p>Den Zuschuss für Ihr Haus und Ihren Antragstag rechnet der ${h.a('waermepumpe-foerderung', 'Förderrechner')}, auch für Daten im Jahr 2027. Die Schritte vom Vertrag bis zum Nachweis stehen unter ${h.a('foerderantrag', 'Heizungsförderung beantragen')}.</p>`,
  },
  en: {
    slug: 'heating-grant-changes',
    nav: 'Heating grant 2027',
    card: 'Every 2027 cut-off date in one place: climate bonus, cost cap, EU-made heat pumps, income years and what your application date costs.',
    title: 'Heating Grant Germany 2027: Cut-off Dates and Rates',
    description: 'Heating grant Germany 2027: climate bonus 12% from 1 February, 8% from 1 August, cost cap €27,250, heat pumps 15% plus EU bonus. Your grant by application date.',
    h1: 'Heating grant Germany 2027: what changes with your application date',
    intro: 'The guideline of 17 August 2026 stays in force in 2027. What changes are not laws but cut-off dates: when you apply decides how much you get.',
    resume: `Germany’s heating grant in 2027 runs under the same BEG EM guideline that has applied since 21 July 2026. The basic grant stays at ${EN.pct(F.grund)}, the ceiling at ${EN.pct(F.deckel_standard)}, and ${EN.pct(F.deckel_niedrig)} for households with income up to ${EN.eur(F.deckel_niedrig_zve)}. What changes in 2027 depends on the day KfW receives your application. On 1 February 2027 the climate speed bonus falls from ${EN.pct(k[0].satz)} to ${EN.pct(k[1].satz)} and the cap on eligible costs for the first home from ${EN.eur(H[0])} to ${EN.eur(H[1])}. On 1 August 2027 they drop to ${EN.pct(k[2].satz)} and ${EN.eur(H[3])}. In the first quarter of 2027 the basic grant for heat pumps is also due to fall to ${EN.pct(F.q1_2027.wp_grund)}, with a ${EN.pct(F.q1_2027.wertschoepfung)} value-added bonus for units made in the EU; KfW had not published the start date by 17 December 2026. For income, a 2027 application uses the 2024 and 2025 tax assessments. Example: oil boiler out, EU-made heat pump for ${EN.eur(32000)}, income ${EN.eur(90000)}: ${EN.eur(wpEU[0].zuschuss)} if you apply in January 2027, ${EN.eur(wpEU[1].zuschuss)} from February and ${EN.eur(wpEU[3].zuschuss)} from August.`,
    faqs: [
      { q: 'Is there still a heating grant in Germany in 2027?', a: 'Yes. The federal guideline for efficient buildings (BEG EM) runs until 31 December 2030, and KfW keeps accepting applications for grant 458 in 2027. Only rates and caps change, on fixed dates, mainly 1 February and 1 August 2027. The application date decides which rates apply to you.' },
      { q: 'Which income counts for a 2027 application?', a: `The average taxable household income of the second and third year before the application, so the 2024 and 2025 tax assessments. Up to ${EN.eur(F.einkommen_stufen[0].bis)} the income bonus is ${EN.pct(F.einkommen_stufen[0].bonus)}, up to ${EN.eur(F.einkommen_stufen[1].bis)} ${EN.pct(F.einkommen_stufen[1].bonus)}, up to ${EN.eur(F.einkommen_stufen[2].bis)} ${EN.pct(F.einkommen_stufen[2].bonus)}. KfW deducts ${EN.eur(F.familienzuschlag)} for each child under 18 receiving child benefit.` },
      { q: 'Is it worth applying in January 2027?', a: `For owner-occupiers replacing an oil, coal, night storage or gas flat heater, or a gas boiler at least 20 years old: yes. In our example with ${EN.eur(90000)} income, applying from 1 February instead of January costs ${EN.eur(verlustFeb)}. Lower-income households lose less, because the ceiling already trims part of the bonus. Landlords only lose the effect of the lower cost cap.` },
      { q: 'What does the value-added bonus mean for my heat pump?', a: `According to the guideline and KfW, the basic grant for heat pumps is due to fall to ${EN.pct(F.q1_2027.wp_grund)} in the first quarter of 2027. A unit originating in the EU earns a ${EN.pct(F.q1_2027.wertschoepfung)} value-added bonus and stays at ${EN.pct(F.grund)}. For a unit from outside the EU the grant falls. The start date and how origin is proven had not been published on 17 December 2026. Until then our calculator uses today’s rate in the first quarter and flags the result.` },
    ],
    body: (h) => `
<h2>The 2027 heating grant calendar</h2>
<p>The cut-off dates are set in the ${h.src('begem2026', 'BEG EM guideline of 17 August 2026')} and on the ${h.src('kfw458', 'KfW product page')}. What counts is always the day the application arrives in the “Meine KfW” portal, not the contract and not the installation.</p>
${h.table(['Application from', 'What changes', 'Status'], [
  [h.date('2027-01-01'), `Climate bonus ${h.pct(k[0].satz)}, cost cap ${h.eur(H[0])}, income from 2024 and 2025`, 'in force'],
  [h.date(k[1].ab), `Climate bonus ${h.pct(k[1].satz)}, cost cap ${h.eur(H[1])}`, 'in force'],
  ['Q1 2027', `Heat pumps: basic grant ${h.pct(F.q1_2027.wp_grund)}, ${h.pct(F.q1_2027.wertschoepfung)} bonus if made in the EU`, 'adopted, start date open'],
  [h.date(k[2].ab), `Climate bonus ${h.pct(k[2].satz)}, cost cap ${h.eur(H[3])}`, 'in force'],
  [h.date(k[3].ab), `Climate bonus ${h.pct(k[3].satz)}, cost cap ${h.eur(hoechstbetrag(k[3].ab, 1))}`, 'in force'],
], 'First home; each further home up to the sixth ' + h.eur(F.hoechst_we_2_bis_6) + ', from the seventh ' + h.eur(F.hoechst_we_ab_7), ['l', 'l', 'l'])}
<p>Unchanged in 2027: the ${h.pct(F.grund)} basic grant for every technology except heat pumps, the three income bonus bands, the ${h.pct(F.deckel_standard)} and ${h.pct(F.deckel_niedrig)} ceilings, and the deadlines of ${F.bewilligung_monate} months for installation after approval and ${F.nachweis_monate} months for proof. The guideline runs until the end of 2030.</p>

<h2>What your application date costs in 2027</h2>
<p>The example: a detached house you live in, an oil boiler, an air-source heat pump for ${h.eur(32000)}. We run four households across the four dates on which something changes in 2027. For April we assume the new heat pump rule applies by then, since the guideline requires it to start in the first quarter at the latest.</p>
${h.table(['Applying on', 'EU heat pump, €90,000', 'Non-EU heat pump', 'Pellets', 'Family, €40,000'], daten.map((d, i) => [
  h.date(d), h.eur(wpEU[i].zuschuss), h.eur(wpNonEU[i].zuschuss), h.eur(pellet[i].zuschuss), h.eur(familie[i].zuschuss),
]), 'Grant in euros, oil boiler replaced, cost €32,000; family with one child', ['l', 'r', 'r', 'r', 'r'])}
<p>A higher earner replacing an oil boiler loses ${h.eur(verlustFeb)} on 1 February and ${h.eur(verlustAug)} by 1 August. For the family on ${h.eur(40000)} with one child the ${h.pct(F.deckel_niedrig)} ceiling applies: the income bonus partly absorbs the smaller climate bonus, so they mainly lose through the lower cost cap. The hardest hit in 2027 is a heat pump made outside the EU, once the new basic grant applies.</p>
<!--mini:einkommen-->

<h2>Landlords and heat pumps made outside the EU</h2>
<p>Landlords get no bonuses, only the basic grant on the cost cap. In the same house that is ${h.eur(vermieter[0].zuschuss)} in January and ${h.eur(vermieter[1].zuschuss)} from February 2027. With a heat pump from outside the EU it would be only ${h.eur(vermieterNonEU.zuschuss)} once the new rule starts. For them it pays to check the unit’s origin before signing. More under ${h.a('vermieter', 'grants for landlords')}.</p>
<p>How KfW will check EU origin has not been settled. ${h.src('kfw458', 'KfW')} only says the value-added bonus is to be introduced in the first quarter of 2027; the economy ministry will announce the details. Until then, an application counts from the day it arrives, and one filed before the start date is assessed at the old rate.</p>

<h2>How to pick the right application date</h2>
<p>Three questions decide whether hurrying pays. First: do you live in the house and replace a system that triggers the climate speed bonus? Then every cut-off date matters, and applying before 1 February 2027 brings ${h.eur(verlustFeb)} more in the example. Second: is your income below ${h.eur(F.deckel_niedrig_zve)}? Then the ${h.pct(F.deckel_niedrig)} ceiling limits the grant anyway, and you mainly lose through the lower cost cap. Third: is your heat pump made in the EU? If not, applying before the new basic grant starts in the first quarter is the key step, provided the supply contract with a grant clause is already signed.</p>
<p>Before applying you always need the contract with a condition tied to the grant and the confirmation from the installer or an energy efficiency expert. If you only arrange both in January, ask for the quote early: the cut-off counts from the day the application arrives, not from the day the installer is free. Installation can follow afterwards, within ${F.bewilligung_monate} months of approval.</p>

<h2>What else applies to heating in 2027</h2>
<p>The CO₂ price on heating oil and gas stays within a corridor of ${h.eur(k27.min)} to ${h.eur(k27.max)} per tonne in 2027 (${h.src('bgblBehg', k27.bgbl)}); details under ${h.a('co2-preis-2027', 'CO₂ price 2027')}. For bills and the landlord-tenant split, ${h.src('co2kostaufg', 'section 4 CO2KostAufG')} uses the average auction price from 1 July to 30 November 2026, which the Federal Environment Agency publishes no later than ten working days before 1 January 2027. If you use the ${h.a('steuerbonus-35c', 'section 35c tax credit')} instead of the grant, the 2027 rates are the same as in 2026; you cannot claim both for the same system.</p>
<p>The ${h.a('waermepumpe-foerderung', 'grant calculator')} works out the grant for your house and application date, including dates in 2027. The steps from contract to proof are under ${h.a('foerderantrag', 'how to apply')}.</p>`,
  },
});
