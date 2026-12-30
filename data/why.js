// One line per drill, in the same order as the chapter's drills: topic | why the answer is right. The app adds what was wrong with the learner's own answer.
window.WHY = {}; const Y = (ch, text) => WHY[ch] = text.trim().split('\n').map(l => { const i = l.indexOf('|'); return [l.slice(0, i), l.slice(i + 1)]; });
Y('a1-0', `
sein|The subject is ich. With a name you can use sein (ich bin) or heißen (ich heiße).
verb|The subject is du. The stem heiß- already ends in ß, so du only adds -t: du heißt.
sein|You are saying who she is, one person, so sein takes the er/sie form: ist.
sein|wir means more than one person. The wir form of sein is sind.
formal|The verb heißen has the -en ending and the hint says formal, so the subject is Sie, with a capital S.
sein|nett describes how someone is, so you need sein. The du form is bist.`);
Y('a1-1', `
verb|The subject is du, so add -st to the stem komm-: du kommst.
verb|Emma is one person, like sie (she), so add -t to the stem wohn-: Emma wohnt.
verb|The subject is ich, so add -e to the stem lern-: ich lerne.
frage|The next question is "Aus Italien?", so you are asking about origin. Where from = woher.
verb|The subject is wir. The wir form looks like the dictionary form: wohnen.
frage|The answer is a person, Herr Klein. For people you ask wer = who.
stem|sprechen changes e to i with du: du sprichst. In a yes/no question it comes first.`);
Y('a1-2', `
haben|The subject is ich, so haben takes -e: ich habe.
haben|The subject is du. haben loses its b here: du hast. It comes first because this is a yes/no question.
formal|You are speaking to Herr Klein, so you need the formal "your": Ihr with a capital I. Telefonnummer is feminine, so it ends in -e: Ihre.
sein|German uses sein for age: er ist 30 Jahre alt. English does the same: he is 30.
zahl|sieben-und-vierzig means seven and forty. The ones come first, so it is 47.
zahl|drei-und-sechzig means three and sixty. The ones come first, so it is 63.`);
Y('a1-3', `
akk|Kaffee is masculine (der) and it is the thing you want, so it is the object. Masculine objects change ein to einen.
akk|Suppe is feminine (die) and it is the object. Feminine words do not change in the accusative: die stays die.
akk|Wasser is neuter (das) and it is the object. Neuter words do not change in the accusative: ein stays ein.
akk|Salat is masculine (der) and it is what we take, so it is the object. Masculine objects change der to den.
moechte|The subject is the formal Sie, which takes the -en form: Sie möchten.
kein|German says "I have hunger". Hunger is masculine (der) and the object of haben, so kein becomes keinen.
stem|Emma is one person. With er/sie, nehmen changes to nimmt.`);
Y('a1-4', `
war|You are talking about the past with ich. The past of sein is ich war, with no extra ending.
war|The past of haben is hatt-. With wir it is hatten.
war|du + past of sein = du warst. It comes first because this is a yes/no question.
land|The question is where he lives (wo), so use in. Switzerland has an article: in der Schweiz.
land|You are saying where Nico comes from (woher), so use aus.
war|gestern shows it is the past. Hunger goes with haben, and the ich form is hatte.`);
Y('a1-5', `
kein|Auto is a noun you could say ein with, so negate it with kein. It is neuter, and neuter objects take no ending: kein Auto.
kein|meine Tasche already has a possessive, and kein cannot stand before mein. So you need nicht.
verb|The thing, das Buch, is the subject. That is er/sie/es, so gehören ends in -t: gehört.
kein|Stift is masculine (der) and the object of haben, so kein becomes keinen.
datpron|gehören puts the owner in the dative: ich becomes mir. The phone belongs "to me".
genus|Brille is feminine and the subject: die Brille. German has one pair of glasses in the singular. It starts the sentence, so use a capital D.
kein|Bücher is plural, and kein takes -e in the plural: keine Bücher.`);
Y('a1-6', `
poss|"my" is mein. Wohnung is feminine (die), so add -e: meine Wohnung.
poss|"my" is mein. Schlüssel is masculine (der) and the object of suchen, so add -en: meinen Schlüssel.
poss|Nico is a man, so "his" = sein. Tante is feminine, so add -e: seine Tante.
poss|Emma is a woman, so "her" = ihr. Zimmer is neuter, so there is no ending: ihr Zimmer.
akk|es gibt always takes the accusative. Balkon is masculine, so ein becomes einen.
poss|"our" = unser. Haus is neuter and the subject, so there is no ending: unser Haus.`);
Y('a1-7', `
v2|Am Sonntag fills place 1, so the verb takes place 2 and ich comes after it. The ich form ends in -e: koche.
trenn|aufstehen is separable. stehe is in place 2, and the prefix auf goes to the end.
zeit|Parts of the day take am: am Abend. It starts the sentence, so use a capital A.
zeit|Nacht is the exception among the parts of the day. It is feminine, so the dative is in der Nacht.
stem|er changes the vowel of schlafen from a to ä: er schläft.
trenn|einkaufen is separable. kaufen is in place 2, and the prefix ein goes to the end.
stem|Emma is one person. With er/sie, lesen changes to liest.`);
Y('a1-8', `
zeit|Clock times always take um: um acht Uhr.
uhr|halb vier means halfway to four, which is 3.30. So name the next hour.
modal|ich and er/sie have the same form of können, with no ending: ich kann.
modal|The du form of müssen is musst. The umlaut disappears in the singular.
zeit|from ... to with times is von ... bis.
modal|können is already in place 2, so the second verb goes to the end in the dictionary form: treffen.
modal|er takes the same form as ich: er muss, with no -t.`);
Y('a1-9', `
beruf|The fixed question for someone's job is Was sind Sie von Beruf?
beruf|"works as a cook": use als for a role or job. wie would only compare him to a cook.
wo|You are saying where she is, so Büro takes the dative: in dem = im.
wo|Where do we meet? Eingang is masculine, so use the dative: an dem = am.
datum|2nd = zweit-. After im the ending is -en: im zweiten Stock.
beruf|meine Mutter is a woman, so use the -in form: Lehrerin. Jobs take no article here.`);
Y('a1-10', `
dativ|mit always takes the dative. Bus is masculine (der), so der becomes dem.
wohin|A place you go to takes zu + dative. Bahnhof is masculine: zu dem = zum.
wohin|zu takes the dative. Post is feminine: zu der = zur.
wohin|For cities, "to" is nach: nach Hamburg.
dativ|mit always takes the dative. U-Bahn is feminine (die), and die becomes der in the dative.
wohin|"going home" is always nach Hause. zu Hause means you are already there.
imp|A formal instruction is verb + Sie, and the verb comes first: Gehen Sie.`);
Y('a1-11', `
moegen|ich mag has no ending, and mögen changes ö to a in the singular.
pron|Kuchen is masculine (der) and the object of mag, so "it" is ihn, not es.
pron|anrufen takes an accusative object: ich becomes mich.
datpron|The phrase is etwas macht jemandem Spaß. The person is dative: mir.
pron|Emma is feminine and the object of suchen. The accusative of sie is still sie.
moegen|ihr is several friends. The plural keeps the ö and adds -t: ihr mögt.
pron|Brot is neuter (das) and the object of nehme. "It" is es.`);
Y('a1-12', `
viel|Ich hätte gern ... is the polite way to order at a counter: "I would like ...".
viel|You can count eggs, and Eier is plural, so use viele.
viel|You cannot count flour, so use viel with no ending.
akk|Kuchen is masculine (der) and the object of möchte, so ein becomes einen.
modal|This is a fixed question at the counter: Was darf es sein? darf is the es form of dürfen.
viel|Sonst noch etwas? is the fixed question for "anything else?".`);
Y('a1-13', `
perfekt|fliegen takes you from one place to another, so it uses sein. wir → sind.
partizip|sehen is irregular: ge + seh + en = gesehen.
perfekt|besuchen has an object (Freunde), so it uses haben. Emma → hat.
partizip|machen is regular: ge + mach + t = gemacht.
perfekt|bleiben uses sein, even though nobody moves. ich → bin.
partizip|essen is irregular and gets an extra g: gegessen.
partizip|International verbs in -ieren take no ge-. They just end in -t: fotografiert.`);
Y('a1-14', `
welcher|Pulli is masculine and the subject of gefällt: der → welcher.
welcher|Hose is feminine and the object of nehme. die stays die, so diese.
datpron|stehen in the sense of "suit" takes the dative: du becomes dir.
welcher|Mantel is masculine and the object of nehme: den → diesen.
datpron|gefallen takes the dative. Formal Sie becomes Ihnen, with a capital I.
datpron|passen takes the dative: ich becomes mir.`);
Y('a1-15', `
dativ|bei always takes the dative. Tante is feminine, so mein takes -er: meiner Tante.
dativ|mit always takes the dative. Bruder is masculine, so sein takes -em: seinem Bruder.
dativ|mit always takes the dative. Eltern is plural, so unser takes -en: unseren Eltern.
dativ|von always takes the dative. Vater is masculine, so mein takes -em: meinem Vater.
seit|You still live here, so it is seit with the present tense. vor would mean two years ago.
poss|kennen takes the accusative. Schwester is feminine, so mein takes -e: meine Schwester. There is no dative here.`);
Y('a1-16', `
modal|man takes the er/sie form. dürfen changes ü to a: man darf.
modal|Someone else, the doctor, says you should, so use sollen: ich soll.
modal|wollen = to want. The ich form is will, with no ending.
vergl|schneller shows a difference, so compare with als.
vergl|so ... wie = as ... as. They are equal, so use wie.
trenn|wehtun splits: tut is in place 2 and weh is at the end. Mein Rücken is er/sie/es, so tut.
modal|"May I ...?" is Darf ich ...? The verb comes first in a yes/no question.`);
Y('a1-17', `
imp|Formal advice is the infinitive + Sie: Trinken Sie!
imp|Take du nimmst and drop -st and du: Nimm! The vowel change stays.
imp|sein is irregular in the imperative: Sei leise!
imp|A formal imperative always keeps Sie after the verb: Bleiben Sie!
trenn|wehtun splits: tut in place 2, weh at the end.
imp|anrufen splits. The du imperative of rufen is Ruf, and an goes to the end.
seit|You have had the fever since yesterday and still have it, so use seit with the present tense.`);
Y('a1-18', `
konn|ich lebe hier keeps normal word order (subject, then verb). Only denn means "because" without moving the verb. weil would need: weil ich hier lebe.
konn|The first sentence is the reason, the second is the result, so you need "that's why". The verb follows directly: Deshalb gehe ich.
konn|After a negative (nicht aus Spanien) the correction starts with sondern.
konn|klein and schön are a contrast, but schön does not correct klein, so use aber, not sondern.
vergl|gut is irregular: gut, besser, am besten.
vergl|gern is irregular: gern, lieber, am liebsten. lieber ... als = rather ... than.`);
Y('a2-0', `
partizip|ankommen is separable, so ge goes in the middle: an-ge-kommen.
perfekt|umziehen (to move house) takes you to a new place, so it uses sein. ich → bin.
partizip|International verbs in -ieren take no ge-: studiert.
seit|The arrival is finished, and it was two years ago, so use vor.
seit|You started a year ago and are still learning, so use seit with the present tense.
partizip|passieren ends in -ieren, so there is no ge-: passiert. It forms the Perfekt with sein: ist passiert.
partizip|ver- replaces ge-. vergessen is irregular, and the participle looks like the infinitive.`);
Y('a2-1', `
neben|The verb brauche is at the end, so this is a clause with wenn = if, when.
neben|wenn sends the verb to the end. The subject is du, so haben becomes hast.
neben|The wenn part fills place 1, so the main clause starts with its verb. ich → bleibe.
neben|wenn sends the verb to the end. The subject is ich, so sein becomes bin.
neben|With two verbs, the infinitive comes first and the conjugated modal is last. er → will.
vpraep|Geld ausgeben für: the preposition for what you spend money on is für.`);
Y('a2-2', `
adjein|Mann is masculine and comes after sein, so it is nominative. ein does not show the gender, so the adjective takes the r of der: netter.
adjein|Tochter is feminine. After eine the adjective ends in -e: eine kleine Tochter.
adjein|Bart is masculine and the object of hat. After einen the adjective ends in -en.
adjein|Haus is neuter. ein does not show the gender, so the adjective takes the s of das: altes.
adjein|mit takes the dative. After meinem the adjective always ends in -en.
adjein|After meine in the plural the adjective ends in -en: meine lieben Eltern.
vpraep|sich kümmern always goes with um + accusative.`);
Y('a2-3', `
neben|The second part is the reason, and its verb is at the end, so use weil. denn would need: denn ich habe viel gearbeitet.
neben|Ich glaube, dass ... = I think that ... The conjunction has a double s.
neben|weil sends the verb to the end. The subject is die Musik, so ist.
neben|dass sends the verb to the end. The subject is du: du hast recht.
neben|With two verbs, the modal comes last. sie → muss.
neben|In the Perfekt, haben moves to the very end after the participle. ich → habe.`);
Y('a2-4', `
wechsel|Going into it is a movement (Wohin?), so use the accusative. Hotel is neuter: in das, usually shortened to ins.
wechsel|You are standing there, so it is a position (Wo?): dative. Bahnsteig is masculine: dem.
wechsel|stehen is a position (Wo?): dative. Tür is feminine: der.
wechsel|stellen puts it in a new place (Wohin?): accusative. Tür is feminine: die.
wechsel|She is there (Wo?): dative. in dem = im.
wechsel|You are travelling into it (Wohin?): accusative. Stadt is feminine: die.
wechsel|It is hanging there (Wo?): dative. Gleis is neuter: an dem = am.`);
Y('a2-5', `
reflex|The subject is ich and there is no other object, so the pronoun is mich.
reflex|The subject is wir, so the pronoun is uns.
reflex|The subject is er. For er, sie and Sie the pronoun is always sich.
reflex|The subject is du and there is no other object, so the pronoun is dich.
vpraep|sich freuen auf = to look forward to something in the future. über is for something already here.
reflex|die Hände is already the accusative object, so the pronoun becomes dative: mir.
vpraep|Lust haben always goes with auf: Lust auf Kino.`);
Y('a2-6', `
vpraep|sich interessieren always goes with für + accusative.
vpraep|You ask about a thing with wo + preposition. interessieren takes für, so wofür.
vpraep|warten always goes with auf + accusative.
vpraep|denken goes with an + accusative.
vpraep|Angst haben goes with vor + dative.
vpraep|You refer back to Sport, a thing, so use da + the preposition of the verb: dafür.
vpraep|teilnehmen goes with an + dative. Kurs is masculine: an dem = am.`);
Y('a2-7', `
konj|Könnten Sie ...? is the polite form of Können Sie ...? Note the umlaut.
konj|Ich hätte gern + noun is the polite "I would like". hatte without dots means "had".
konj|With another verb (kommen) at the end, "would" is würde: Ich würde gern kommen.
mail|A woman in a formal greeting: geehrte, with -e like die.
mail|A man in a formal greeting: geehrter, with -er like Herr and der.
mail|mit takes the dative. In the dative plural, Grüße becomes Grüßen.
mail|Emma is a woman, so Liebe. For a man it would be Lieber.`);
Y('a2-8', `
adjder|Fisch is masculine and the object of nehme. After den the adjective always ends in -en.
adjder|Suppe is feminine and the subject. After die in the singular the adjective ends in -e.
adjder|Gericht is neuter and the subject. After das the adjective ends in -e, because das already shows the s.
adjder|Brötchen is plural here (sind). After plural die the adjective ends in -en.
adjder|Wein is masculine and the object of trinke. After den the adjective always ends in -en.
modal|können is already in place 2, so the second verb goes to the end as an infinitive: empfehlen.`);
Y('a2-9', `
relativ|The clause has no other subject: the man stands there. So the pronoun is the subject, masculine: der.
relativ|The woman lives next door, so the pronoun is the subject, feminine: die.
relativ|Kind is neuter, and it is the subject of spielt: das.
relativ|ich is the subject of the clause, so the film is the object. Masculine object: den.
relativ|Leute is plural, and the plural pronoun is die for both subject and object.
relativ|The verb goes to the end of a relative clause. der refers to one partner: ist.`);
Y('a2-10', `
vergl|Two things differ, so add -er. groß also takes an umlaut: größer.
vergl|Hier ist es am ... needs the superlative: am + adjective + -sten.
vergl|höher is a comparative, so "than" is als.
vergl|gern is irregular: gern, lieber, am liebsten.
vergl|Before a noun the superlative takes an adjective ending: die beste Wohnung. gut → best-.
vergl|so ... wie = as ... as. They are equal, so use wie.
vergl|viel is irregular: viel, mehr, am meisten. mehr never takes an ending.`);
Y('a2-11', `
praet|Being a child was one period in the past, so use als. wenn would mean "every time".
praet|früher shows the past. können loses its dots: ich konnte. könnte would mean "could, would be able to".
praet|The past of müssen is musst- without dots. wir → mussten.
praet|The past of dürfen is durfte, without dots, and er has no extra ending.
praet|The past of es gibt is es gab. It stays singular, even with a plural noun.
praet|immer shows that it happened many times, so use wenn, even in the past.
praet|The past of wollen is wollte. ich and er share this form.`);
Y('a2-12', `
indir|The direct question is Ist die Stelle noch frei? It has a yes/no answer, so it becomes ob.
indir|The follow-up "Um neun?" asks about a time, so keep the question word wann.
indir|In an indirect question the verb goes to the end. das Büro → ist.
indir|ob sends the verb to the end. er → kommt.
vpraep|sich bewerben always goes with um + accusative.
indir|The verb goes to the end. man takes the er/sie form: verdient.`);
Y('a2-13', `
datum|Dates take am: am dritten Mai.
zeit|Months take im: im Juni.
akkpr|durch always takes the accusative. Park is masculine: den.
akkpr|gegenüber always takes the dative. Museum is neuter: dem.
akkpr|um always takes the accusative. Ecke is feminine, and die does not change.
akkpr|ohne always takes the accusative. Frau is feminine, so sein takes -e: seine Frau.
datum|1. = erste. After am the ending is -en: am ersten.`);
Y('a2-14', `
neben|You tidy up first and the guests come later, so use bevor = before.
neben|The wenn part fills place 1, so the main clause starts with its verb. wir → feiern.
trenn|anrufen splits in the main clause: rufe comes right after the comma, and an goes to the end.
neben|wenn sends the verb to the end. der Zug → kommt.
adjein|Jahr is neuter. ein does not show the gender, so the adjective takes the s of das: ein gutes neues Jahr.
neben|"Wait until I am ready": until = bis, with the verb at the end.`);
Y('a2-15', `
geben|The mother receives the present, so she is dative. Feminine: meiner.
geben|He receives the voucher, so he is dative: er becomes ihm.
geben|The child receives the ice cream, so it is dative. Neuter: das becomes dem.
vpraep|danken and Dank go with für for the reason: Vielen Dank für ...
dativ|Glückwunsch goes with zu + dative. Geburtstag is masculine: zu dem = zum.
datpron|gratulieren takes the dative: du becomes dir.
geben|We are the ones who get to see the photos, so we are dative: uns.`);
Y('a2-16', `
konj|The condition is not real, so use hätte in the wenn part. The other half has würde.
konj|A wish about being something: ich wäre gern ... wäre is war with dots.
konj|Friendly advice uses sollte. du → solltest.
konj|"In your place I would ...": würde + infinitive at the end. ich → würde.
konj|A suggestion: "we could" = wir könnten, with dots. konnten would mean "were able to".
konj|An unreal condition with sein: wenn ich reich wäre.`);
Y('a2-17', `
konn|You go for a walk although it rains, so use "nevertheless". The verb follows directly, so it cannot be obwohl.
neben|The verb ist is at the end, so you need a conjunction: obwohl = although.
v2|The fixed phrase is meiner Meinung nach. nach stands after the noun here.
vpraep|stolz always goes with auf + accusative.
konn|Trotzdem fills place 1, so the verb follows in place 2. ich → kaufe.
neben|obwohl sends the verb to the end. er → hat.`);
Y('a2-18', `
passiv|The coffee is being made by someone: passive = werden + participle. One coffee → wird.
passiv|die Briefe is plural, so werden stays werden.
umzu|zu + infinitive at the end shows a purpose. It starts with um.
umzu|um needs zu directly before the infinitive: zu kaufen.
passiv|The passive ends with the participle. Verbs in -ieren take no ge-: repariert.
umzu|einkaufen is separable, so zu goes in the middle: einzukaufen.`);

// Memory hooks for words that are easy to forget or mix up.
window.HOOK = {}; `
das Problem|Words from Greek in -em are usually das: das Problem, das System, das Thema.
der Buchstabe|A Buch (book) is full of Stäbe (little sticks): letters. It ends in -e but it is der, like der Name.
der Name|One of the few -e words that are der. Think: deR Name, with R for "rule breaker".
die Entschuldigung|ent = away, Schuld = guilt. You ask to have your guilt taken away.
verstehen|ver + stehen. You "stand" the meaning: under-STAND.
langsam|lang = long. Something slow takes a long time.
buchstabieren|From Buchstabe, letter. You say it letter by letter.
woher|wo = where, her = towards here. Where did you come here from?
wer|wer = who and wo = where. They are swapped compared with English.
wohnen|You wohn where your home is: the address. leben is to live your life.
leben|leben = to be alive, live a life. For your address, wohnen is more exact.
suchen|suchen is before, finden is after. You such until you find.
helfen|Helps "to" someone: always dative. Hilf mir!
die Zahl|A Zahl is on the bill you zahlen (pay). die Nummer is for phones and houses.
unterschreiben|unter = under, schreiben = write. You write your name under the text.
ausfüllen|aus = out, füllen = fill. English says fill out too.
ledig|ledig = still free. Compare: "let go", not tied to anyone.
verheiratet|From heiraten, to marry. heiraten is the wedding, verheiratet is the state afterwards.
geboren|Sounds like "born": ge-BORen.
das Amt|An Amt is an office of the state. Your Ausweis comes from there.
der Ausweis|It shows (weist) who you are.
nehmen|Related to "nimble": quick to take. With du and er the h goes and the m doubles: du nimmst, er nimmt.
bestellen|You stell (put) an order in. Do not mix it up with bezahlen, which comes at the end.
bezahlen|Zahl = number. You pay the number on the bill.
getrennt|From trennen, to separate. The opposite of zusammen.
die Rechnung|From rechnen, to calculate. The waiter calculates, you pay.
stimmen|Stimmt! = That's right. Stimmt so = Keep the change.
gern|gern goes with a verb: ich trinke gern Tee = I like drinking tea.
der Durst|German D is often English TH: Durst = thirst, danke = thank you.
schon|schon = already. schön, with dots, = beautiful. The dots are its earrings.
schön|schön with dots is beautiful. schon without dots is already.
die Heimat|Heim = home. Heimat is the place your heart calls home.
der Ausländer|aus = out, Land = country. Someone from out of the country.
der Berg|Think of an iceberg: a mountain of ice.
das Meer|das Meer = the sea, die See = also the sea, der See = the lake.
weit|weit = far and wide.
gehören|gehören = belong to, hören = hear. The ge- makes it "mine".
der Schlüssel|It closes (schließen) the door. Two words from one family.
die Brille|One Brille, singular in German. You feel brilliant when you can see.
kaputt|kaputt works just like English "kaput".
brauchen|I brauch it = I need it. Not "break".
der Schirm|A Schirm screens you from rain. Bildschirm is a screen for pictures.
der Keller|Keller sounds like cellar.
die Miete|You pay the Miete when you meet your landlord. mieten = to rent.
hell|hell means bright. Nothing scary!
ruhig|die Ruhe = quiet. ruhig = calm and quiet.
der Schrank|Everything shrinks to fit in a Schrank.
gefallen|The thing is the subject: Das Haus gefällt mir. "It pleases me."
frühstücken|früh = early, Stück = piece. The early piece of food. It never splits.
der Mittag|Mitte = middle + Tag = day. The middle of the day.
fernsehen|fern = far, sehen = see. tele-vision means exactly the same.
aufräumen|Raum = room. You clear up the room.
manchmal|manch = some, mal = times. Sometimes!
einkaufen|kaufen = to buy something. einkaufen = to do the shopping.
der Termin|A Termin ends (terminates) your free time: an appointment.
pünktlich|Punkt = point. You arrive on the point.
halb|halb vier = half of the way to four = 3.30.
dauern|Think of "duration". It does not mean "endure".
absagen|ab = off, sagen = say. You call it off.
verschieben|schieben = to push. You push the date back.
leider|Leid = sorrow. Leider = sadly, unfortunately.
die Verspätung|spät = late is inside the word.
gleich|gleich = in a moment, and also the same.
der Beruf|Your Beruf is your calling: rufen = to call.
verdienen|dienen = to serve. You serve, so you earn.
werden|werden = become. bekommen does not mean become: it means to get.
der Urlaub|Urlaub is holiday from work. Ferien is holiday from school.
der Aufzug|auf = up, Zug = pull. It pulls you up.
der Eingang|ein = in, Gang = way. The way in. Ausgang is the way out.
arbeitslos|los = without, like English -less. Work-less.
die Haltestelle|halten = to stop, Stelle = place. The stopping place.
die Kreuzung|Kreuz = cross. Two roads make a cross.
die Ampel|An Ampel gives an ample warning: red!
geradeaus|gerade = straight, aus = out. Keep going straight.
umsteigen|um = change, ein = in, aus = out. einsteigen, umsteigen, aussteigen.
aussteigen|aus = out. You step out of the train.
die Brücke|Brücke sounds like bridge with a German accent.
das Rathaus|No rats: Rat = council. The council house.
das Lebensmittel|Leben = life, Mittel = means. The means to live: food.
das Gemüse|Gemüse is das, and so is das Obst. Healthy things are neutral.
der Käse|Rule breaker: ends in -e but is der. deR Käse, der Name.
die Kartoffel|Most vegetables and fruits are die: die Kartoffel, die Tomate. But der Apfel.
schmecken|You smack your lips when it tastes good.
der Haushalt|The household. Haus + halt = keep the house.
das Angebot|From anbieten, to offer. A special offer.
genug|genug sounds like enough.
die Kasse|You leave your cash at the Kasse.
der Ausflug|aus = out, Flug = flight. A little flight out for the day.
der See|der See = the lake: think of der Bodensee, a big lake. die See = the sea, the same as das Meer.
bleiben|bleiben = stay. In the Perfekt it goes with sein: ich bin geblieben.
besuchen|You such (seek) a friend out: visit.
die Wolke|Wolke 7 is the German cloud nine.
der Rock|der Rock = skirt. It does not mean stone.
die Hose|One pair of trousers is one Hose in German. It has nothing to do with water.
anprobieren|probieren = try. an = on. Try on.
umtauschen|tauschen = swap. Swap it in the shop.
stehen|Das steht dir = it suits you. The clothes "stand" well on you.
das Mädchen|-chen makes it das, whatever the meaning.
die Geschwister|Related to Schwester, but means brothers and sisters together. Always plural.
heiraten|heiraten = the act of marrying. verheiratet = being married.
streiten|streiten = to argue. Think of strife.
kennen|kennen = to know a person or place. wissen = to know a fact.
der Bauch|Your Bauch bulges after lunch.
das Bein|das Bein = leg. Bone is der Knochen.
der Rücken|You carry a Rucksack on your Rücken.
der Hals|Hals = neck and throat. A Halstuch is a scarf.
gesund|Gesundheit! is what you say when someone sneezes: health!
dürfen|dürfen = be allowed. nicht dürfen = must not.
sollen|sollen = someone else says you should.
stark|stark = strong. It does not mean bare.
der Schmerz|Schmerz = pain. It smarts.
das Medikament|Most -ment words are das: das Medikament, das Instrument.
die Praxis|The doctor's Praxis = practice.
gute Besserung|besser is inside: "good bettering".
die Erkältung|kalt is inside. You caught a cold.
wehtun|weh = sore. Mein Kopf tut weh. Woe is me!
verschreiben|The doctor writes (schreibt) it for you: prescribe = pre-write.
vermissen|vermissen = to miss a person. verpassen = to miss a bus.
das Heimweh|Heim = home, Weh = pain. Home-ache.
der Unterschied|What separates (scheidet) one thing from another.
schwierig|schwer = heavy. Something difficult weighs on you.
leicht|leicht = light, and also easy.
die Zukunft|zu + kommen. What is coming to you.
die Prüfung|prüfen = to check. Eine Prüfung machen = take it. bestehen = pass it!
deshalb|deshalb = that's why. The verb follows immediately.
umziehen|ziehen = pull. You pull all your things to a new flat.
der Lebenslauf|Leben + Lauf = the run of your life: a CV.
fließend|fließen = flow. Fluent German flows.
übersetzen|You set the words over into another language.
der Fehler|fehlen = to be missing. Something is missing: a mistake.
das Ziel|You zero in on your Ziel: goal, destination.
passieren|Was ist passiert? = What came to pass?
das Konto|-o words are often das: das Konto, das Auto, das Büro.
überweisen|über = over. You send money over.
abheben|heben = lift. You lift money off the account.
die Schulden|Schuld = guilt and debt. Always plural for money.
leihen|leihen works both ways: lend and borrow. The dative shows who gets it.
die Steuer|die Steuer = tax. das Steuer = steering wheel. The state steers with tax.
die Gebühr|A fee you have to bear.
der Verwandte|From verwandt = related. Behaves like an adjective: ein Verwandter.
sich kümmern um|You go around (um) someone to look after them.
streng|A strict teacher is strong: streng.
ähnlich|ähnlich = similar. You look like your Ahnen (ancestors).
der Lärm|A Lärm alarms you: noise.
der Müll|Mill through the Müll: rubbish.
stören|Bitte nicht stören! hangs on hotel doors: do not disturb.
erlauben|erlauben = allow. The opposite is verbieten, verboten.
verboten|Known from signs: Rauchen verboten.
die Übernachtung|über Nacht = over night.
der Anschluss|The train that connects. From anschließen, to connect.
verpassen|The bus passed and you missed it.
der Stau|Everything stands still in a Stau.
die Auskunft|What comes out (aus) when you ask: information.
das Gleis|The rails glisten: track, platform.
sich beeilen|die Eile = hurry. Beeil dich! = Hurry up!
sich langweilen|lange Weile = a long while. Boredom takes a long while.
genießen|genießen, genoss, genossen. Enjoy it like a genius.
vorschlagen|You strike (schlagen) an idea before (vor) someone: propose.
der Verein|ein is inside: people become one. A club.
das Mitglied|mit = with, Glied = limb. A member.
teilnehmen an|Teil = part, nehmen = take. Take part in.
gewinnen|gewinnen, gewonnen: win, won.
der Mut|Mut = courage. It takes mood.
schicken|A chic letter that you send.
bekommen|bekommen = to get. It never means become.
die Datei|Data in one file. Words with the ending -ei are die: die Datei, die Bäckerei.
speichern|der Speicher = store room. You store the file.
empfehlen|er empfiehlt. A waiter fills you in on what is good.
satt|You sat and ate: now you are full.
scharf|scharf = sharp, and for food: spicy.
der Löffel|You laugh-el when soup falls off the spoon. Gabel is die, Messer is das, Löffel is der: all three genders on one table.
die Gabel|der Löffel, die Gabel, das Messer: one of each gender.
das Messer|das Messer: a messer makes a mess, so it is the knife.
zuverlässig|sich verlassen auf = to rely on. Someone you can rely on.
schüchtern|A shy person says "sch...".
kennenlernen|You learn to know someone: meet for the first time.
sich unterhalten|You hold a talk among (unter) each other.
der Vorteil|vor = in front, Teil = part. The part that puts you in front. Nachteil puts you after.
der Nachteil|nach = after, behind. The part that leaves you behind.
besichtigen|Sicht = sight. You go to see the flat.
vermieten|mieten = to rent as a tenant. vermieten = to rent out as an owner.
der Unfall|un + Fall. A fall that nobody wanted.
damals|damals = at that time, back then.
das Gesetz|Something set down: the law.
wählen|wählen = to choose, to vote, and to dial.
das Recht|das Recht = the right, the law. recht haben = to be right.
die Stelle|A place, so also a place to work: a job.
das Gehalt|What you hold at the end of the month: salary.
kündigen|You make it known (kund) that you are leaving.
das Zeugnis|der Zeuge = witness. A paper that bears witness to your marks.
der Abschluss|schließen = close. You close your studies: a degree.
wissen|ich weiß, du weißt, er weiß. wissen = facts. kennen = people and places.
stattfinden|Statt = place (as in Stadt). To take place.
ermäßigt|mäßig = moderate. A more moderate price.
die Sehenswürdigkeit|sehen + würdig (worthy) + keit: something worth seeing. -keit is always die.
das Schloss|das Schloss = castle and also lock. Both are closed (schließen).
geöffnet|offen is inside. geschlossen = closed.
feiern|die Feier = celebration. Feierabend is the end of the work day.
die Kerze|Kerze = candle. Kerzen stand on the birthday Kuchen: K and K.
bevor|bevor = before, with the verb at the end. vor is for nouns: vor dem Essen.
drinnen|drinnen = inside, draußen = outside. in and aus are hidden in them.
gratulieren|gratulieren + dative: Ich gratuliere dir.
der Gutschein|gut + Schein (note). A note that is good for something.
der Schmuck|You smuggle your jewellery past customs.
spannend|spannen = to stretch tight. The tension is high: exciting.
handeln von|Der Film handelt von ... = is about. handeln = to deal: it deals with.
der Schluss|schließen = close. The closing part: the end.
stolz|stolz auf + accusative. Think of a stolen look in the mirror.
obwohl|obwohl sends the verb to the end. trotzdem brings it forward.
trotzdem|trotz = in spite of, dem = that. In spite of that. The verb follows at once.
die Meinung|From meinen. Meiner Meinung nach = in my opinion.
der Quatsch|Sounds like squelching mud: nonsense.
böse|böse = angry, bad. The boss is böse.
die Erfindung|You find something new: an invention.
die Umwelt|um = around, Welt = world. The world around you.
der Strom|A stream of electricity.
bestehen|bestehen = to pass an exam. You are still standing at the end.
die Lösung|lösen = to loosen, solve. You loosen the knot.
das Gewitter|Ge-WITTER: Wetter gone wild.
die Unterkunft|unter = under. A roof you can come under.
das Paket|Sounds like packet.
der Zettel|A little settle-down note on the fridge.
die Baustelle|bauen = build, Stelle = place.
der Bleistift|Blei = lead, Stift = pen. A lead pen.
das Erdgeschoss|Erde = earth. The floor at earth level. German counts der erste Stock from the floor above it.
die Unterschrift|What you have written (Schrift) under (unter) the text.
bedeuten|deuten = to point. What does the word point to?
fehlen|fehlen = to be missing. Du fehlst mir = I miss you.
anfangen|er fängt an. fangen = catch. You catch the start.
aufhören|hören = hear. You stop and listen: stop.
klappen|Clap! It worked.
vergleichen|gleich = same. You look for what is the same.
renovieren|International verbs in -ieren take no ge- in the Perfekt: ich habe renoviert.
`.trim().split('\n').forEach(l => { const [k, v] = l.split('|'); HOOK[k] = v; });
