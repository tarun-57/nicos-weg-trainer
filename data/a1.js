// A1 chapters. Original study content, matched to the topics of DW's "Nicos Weg".
// CH(id, German title, English title, grammar tag, grammar heading, grammar notes, words, drills)
// words:  German | plural | English | example | example in English
// drills: sentence with ___ | answer (alternatives with /) | hint
window.CHAPTERS = window.CHAPTERS || [];
window.CH = (id, de, en, tag, gt, gram, words, drills) => {
  const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
  CHAPTERS.push({ id, de, en, tag, gt, gram: gram.trim().split('\n').map(x => x.trim()),
    words: rows(words).map((r, i) => ({ id: id + '-w' + i, de: r[0], pl: r[1], en: r[2], ex: r[3], exEn: r[4] })),
    drills: rows(drills).map((r, i) => ({ id: id + '-g' + i, q: r[0], a: r[1], hint: r[2] || '' })) });
};

CH('a1-0', 'Willkommen', 'Welcome', 'Verbs: present', 'Saying who you are: sein and heißen', `
ich bin, du bist, er/sie ist, wir sind, ihr seid, sie/Sie sind
ich heiße, du heißt, er/sie heißt, Sie heißen
Use du with friends and family. Use Sie (capital S) with strangers, at work and in offices.`, `
hallo||hello|Hallo, ich bin Nico.|Hello, I'm Nico.
tschüss||bye|Tschüss, bis morgen!|Bye, see you tomorrow!
auf Wiedersehen||goodbye|Auf Wiedersehen, Frau Weber!|Goodbye, Ms Weber!
guten Morgen||good morning|Guten Morgen, Herr Klein!|Good morning, Mr Klein!
guten Abend||good evening|Guten Abend, wie geht es Ihnen?|Good evening, how are you?
gute Nacht||good night|Ich bin müde. Gute Nacht!|I'm tired. Good night!
danke||thank you|Danke, sehr gut.|Thank you, very well.
bitte||please; you're welcome|Einen Kaffee, bitte.|A coffee, please.
ja||yes|Ja, das ist richtig.|Yes, that's right.
nein||no|Nein, ich heiße nicht Max.|No, my name isn't Max.
heißen||to be called|Wie heißen Sie?|What is your name?
der Name|Namen|name|Mein Name ist Lara.|My name is Lara.
das Problem|Probleme|problem|Kein Problem, ich helfe dir.|No problem, I'll help you.
die Entschuldigung|Entschuldigungen|apology; excuse me|Entschuldigung, wie heißen Sie?|Excuse me, what's your name?
buchstabieren||to spell|Können Sie das bitte buchstabieren?|Can you spell that, please?
der Buchstabe|Buchstaben|letter (of the alphabet)|Mein Name hat fünf Buchstaben.|My name has five letters.
verstehen||to understand|Ich verstehe das nicht.|I don't understand that.
langsam||slow(ly)|Bitte sprechen Sie langsam.|Please speak slowly.
bis bald||see you soon|Ich muss gehen. Bis bald!|I have to go. See you soon!
willkommen||welcome|Willkommen in Deutschland!|Welcome to Germany!`, `
Ich ___ Nico.|bin/heiße|I am / am called
Wie ___ du?|heißt|heißen
Das ___ Frau Weber.|ist|sein
Wir ___ neu hier.|sind|sein
Wie heißen ___? (formal)|Sie|formal you
Du ___ sehr nett.|bist|sein`);

CH('a1-1', 'Leute kennenlernen', 'Meeting people', 'Verbs: present', 'Regular verbs and W-questions', `
Take off -en and add: ich -e, du -st, er/sie -t, wir -en, ihr -t, sie/Sie -en
ich komme, du kommst, er kommt, wir kommen, ihr kommt, sie kommen
W-question: question word + verb + subject. Woher kommst du?
Yes/no question: verb first. Kommst du aus Spanien?`, `
kommen||to come|Ich komme aus Indien.|I come from India.
woher||where from|Woher kommen Sie?|Where do you come from?
wohnen||to live (at a place)|Meine Schwester wohnt in Köln.|My sister lives in Cologne.
leben||to live|Wir leben seit einem Jahr hier.|We have been living here for a year.
wer||who|Wer ist das?|Who is that?
wie||how|Wie geht es dir?|How are you?
was||what|Was machst du hier?|What are you doing here?
wo||where|Wo wohnst du?|Where do you live?
das Land|Länder|country|Indien ist ein großes Land.|India is a big country.
die Stadt|Städte|city, town|Berlin ist eine schöne Stadt.|Berlin is a beautiful city.
die Sprache|Sprachen|language|Ich spreche drei Sprachen.|I speak three languages.
sprechen||to speak|Sprichst du Englisch?|Do you speak English?
lernen||to learn|Ich lerne jeden Tag Deutsch.|I learn German every day.
der Freund|Freunde|friend (male), boyfriend|Das ist mein Freund Tarek.|That's my friend Tarek.
die Freundin|Freundinnen|friend (female), girlfriend|Meine Freundin heißt Emma.|My friend is called Emma.
der Herr|Herren|Mr; gentleman|Guten Tag, Herr Yilmaz.|Hello, Mr Yilmaz.
die Frau|Frauen|Mrs, Ms; woman|Die Frau kommt aus Polen.|The woman comes from Poland.
der Mann|Männer|man; husband|Der Mann wohnt in Bonn.|The man lives in Bonn.
die Tasche|Taschen|bag|Wo ist meine Tasche?|Where is my bag?
suchen||to look for|Ich suche meine Tasche.|I'm looking for my bag.
finden||to find|Ich finde mein Handy nicht.|I can't find my mobile phone.
helfen||to help|Können Sie mir helfen?|Can you help me?
neu||new|Ich bin neu in der Stadt.|I'm new in the city.
jung||young|Das Mädchen ist sehr jung.|The girl is very young.`, `
Woher ___ du?|kommst|kommen
Emma ___ in Köln.|wohnt/lebt|wohnen
Ich ___ Deutsch.|lerne/spreche|lernen
___ kommen Sie? Aus Italien?|Woher|question word
Wir ___ in Berlin.|wohnen/leben|wohnen
___ ist das? Das ist Herr Klein.|Wer|question word
___ du Englisch?|Sprichst|sprechen`);

CH('a1-2', 'Kontaktdaten', 'Contact details', 'Verbs: present', 'Numbers, haben and formal questions', `
ich habe, du hast, er/sie hat, wir haben, ihr habt, sie/Sie haben
21 to 99: say the ones first. 47 = siebenundvierzig (seven-and-forty)
Wie ist Ihre Adresse? Wie ist deine Telefonnummer?
With numbers and years: Ich bin 28 Jahre alt.`, `
die Zahl|Zahlen|number, figure|Die Zahl ist zu groß.|The number is too big.
die Nummer|Nummern|number|Ich habe eine neue Nummer.|I have a new number.
die Telefonnummer|Telefonnummern|phone number|Wie ist Ihre Telefonnummer?|What is your phone number?
das Handy|Handys|mobile phone|Mein Handy ist kaputt.|My mobile phone is broken.
die Adresse|Adressen|address|Meine Adresse ist Gartenstraße 12.|My address is Gartenstraße 12.
die Straße|Straßen|street|In welcher Straße wohnst du?|Which street do you live in?
die Hausnummer|Hausnummern|house number|Die Hausnummer ist 47.|The house number is 47.
die Postleitzahl|Postleitzahlen|postcode|Die Postleitzahl ist 50667.|The postcode is 50667.
der Wohnort|Wohnorte|place of residence|Mein Wohnort ist Hamburg.|My place of residence is Hamburg.
das Formular|Formulare|form|Bitte füllen Sie das Formular aus.|Please fill in the form.
ausfüllen||to fill in|Ich fülle das Formular aus.|I'm filling in the form.
unterschreiben||to sign|Bitte unterschreiben Sie hier.|Please sign here.
der Vorname|Vornamen|first name|Mein Vorname ist Lena.|My first name is Lena.
der Familienname|Familiennamen|surname|Wie ist Ihr Familienname?|What is your surname?
das Alter||age|Schreiben Sie bitte Ihr Alter.|Please write your age.
alt||old|Wie alt sind Sie?|How old are you?
der Geburtstag|Geburtstage|birthday|Mein Geburtstag ist im Mai.|My birthday is in May.
geboren||born|Ich bin in Delhi geboren.|I was born in Delhi.
der Pass|Pässe|passport|Haben Sie Ihren Pass dabei?|Do you have your passport with you?
der Ausweis|Ausweise|ID card|Zeigen Sie bitte Ihren Ausweis.|Please show your ID.
das Amt|Ämter|government office|Das Amt ist heute geschlossen.|The office is closed today.
verheiratet||married|Sind Sie verheiratet?|Are you married?
ledig||single|Nein, ich bin ledig.|No, I'm single.
anrufen||to call, phone|Ich rufe dich morgen an.|I'll call you tomorrow.
die Polizei||police|Rufen Sie bitte die Polizei!|Please call the police!`, `
Ich ___ keine E-Mail-Adresse.|habe|haben
___ du ein Handy?|Hast|haben
Wie ist ___ Telefonnummer, Herr Klein?|Ihre|formal your
Er ___ 30 Jahre alt.|ist|sein
siebenundvierzig = ___ (digits)|47|the ones come first
dreiundsechzig = ___ (digits)|63|the ones come first`);

CH('a1-3', 'In Gesellschaft', 'In company', 'Accusative', 'Accusative: what you order, have and want', `
The object of haben, möchten, nehmen, trinken and most verbs is accusative.
Only masculine changes: der/ein becomes den/einen. die, das, eine, ein stay the same.
Ich möchte einen Kaffee, eine Cola und ein Wasser.
ich möchte, du möchtest, er/sie möchte, wir möchten, ihr möchtet, sie/Sie möchten`, `
trinken||to drink|Was möchten Sie trinken?|What would you like to drink?
essen||to eat|Wir essen heute Pizza.|We're eating pizza today.
möchten||would like|Ich möchte einen Tee, bitte.|I would like a tea, please.
nehmen||to take|Ich nehme die Suppe.|I'll take the soup.
bestellen||to order|Wir möchten bitte bestellen.|We would like to order, please.
bezahlen||to pay|Kann ich mit Karte bezahlen?|Can I pay by card?
zusammen||together|Zahlen Sie zusammen oder getrennt?|Are you paying together or separately?
getrennt||separate(ly)|Wir zahlen getrennt.|We're paying separately.
der Kaffee|Kaffees|coffee|Der Kaffee ist sehr heiß.|The coffee is very hot.
der Tee|Tees|tea|Ich trinke Tee mit Milch.|I drink tea with milk.
das Wasser||water|Ein Wasser ohne Gas, bitte.|A still water, please.
der Saft|Säfte|juice|Der Saft schmeckt gut.|The juice tastes good.
das Bier|Biere|beer|Mein Vater trinkt ein Bier.|My father is drinking a beer.
die Milch||milk|Ist noch Milch da?|Is there any milk left?
der Zucker||sugar|Ich nehme keinen Zucker.|I don't take sugar.
die Pizza|Pizzen|pizza|Eine Pizza mit Käse, bitte.|A pizza with cheese, please.
der Salat|Salate|salad; lettuce|Ich möchte einen kleinen Salat.|I'd like a small salad.
das Restaurant|Restaurants|restaurant|Das Restaurant ist heute voll.|The restaurant is full today.
die Rechnung|Rechnungen|bill, invoice|Die Rechnung, bitte!|The bill, please!
der Durst||thirst|Ich habe großen Durst.|I'm very thirsty.
der Hunger||hunger|Hast du Hunger?|Are you hungry?
kosten||to cost|Was kostet der Salat?|How much is the salad?
der Euro|Euro|euro|Das macht zwölf Euro.|That's twelve euros.
stimmen||to be right|Stimmt so, danke!|Keep the change, thanks!
gern||gladly, like to|Ich trinke gern Kaffee.|I like drinking coffee.`, `
Ich möchte ___ Kaffee. (a)|einen|der Kaffee
Nimmst du ___ Suppe? (the)|die|die Suppe
Er trinkt ___ Wasser. (a)|ein|das Wasser
Wir nehmen ___ Salat. (the)|den|der Salat
Was ___ Sie trinken?|möchten|would like
Ich habe ___ Hunger. (no)|keinen|der Hunger
Sie ___ eine Pizza. (Emma)|nimmt/möchte|nehmen`);

CH('a1-4', 'In aller Welt', 'Around the world', 'Past: war / hatte', 'I was, I had', `
sein: ich war, du warst, er/sie war, wir waren, ihr wart, sie/Sie waren
haben: ich hatte, du hattest, er/sie hatte, wir hatten, ihr hattet, sie/Sie hatten
Cities and most countries use in and aus with no article: in Indien, aus Berlin
Some countries have an article: in der Schweiz, in der Türkei, in den USA`, `
schon||already|Ich war schon in Berlin.|I've been to Berlin already.
noch nie||never (so far)|Ich war noch nie in Wien.|I've never been to Vienna.
die Welt||world|Er reist um die Welt.|He travels around the world.
Europa||Europe|Portugal liegt in Europa.|Portugal is in Europe.
liegen||to lie, be located|Wo liegt Hamburg?|Where is Hamburg?
der Norden||north|Kiel liegt im Norden.|Kiel is in the north.
der Süden||south|München liegt im Süden.|Munich is in the south.
der Osten||east|Dresden liegt im Osten.|Dresden is in the east.
der Westen||west|Köln liegt im Westen.|Cologne is in the west.
die Hauptstadt|Hauptstädte|capital city|Die Hauptstadt von Österreich ist Wien.|The capital of Austria is Vienna.
die Grenze|Grenzen|border|Die Stadt liegt an der Grenze.|The town is on the border.
die Schweiz||Switzerland|Wir waren in der Schweiz.|We were in Switzerland.
Österreich||Austria|Meine Tante lebt in Österreich.|My aunt lives in Austria.
Deutschland||Germany|Seit wann leben Sie in Deutschland?|How long have you been living in Germany?
reisen||to travel|Ich reise gern allein.|I like travelling alone.
die Reise|Reisen|trip, journey|Gute Reise!|Have a good trip!
der Berg|Berge|mountain|Der Berg ist sehr hoch.|The mountain is very high.
das Meer|Meere|sea|Im Sommer fahren wir ans Meer.|In summer we go to the sea.
der Fluss|Flüsse|river|Der Rhein ist ein langer Fluss.|The Rhine is a long river.
schön||beautiful, nice|Es war sehr schön dort.|It was very nice there.
interessant||interesting|Das Museum war interessant.|The museum was interesting.
weit||far|Ist das weit von hier?|Is that far from here?
die Heimat||home (country)|Meine Heimat ist Indien.|My home is India.
der Ausländer|Ausländer|foreigner|Viele Ausländer lernen hier Deutsch.|Many foreigners learn German here.`, `
Ich ___ schon in Wien.|war|past of sein
Wir ___ keine Zeit.|hatten|past of haben
___ du schon in Berlin?|Warst|past of sein
Er wohnt ___ der Schweiz.|in|preposition
Nico kommt ___ Spanien.|aus|preposition
Gestern ___ ich Hunger.|hatte|past of haben`);

CH('a1-5', 'Dinge', 'Things', 'Articles', 'Articles, kein and whose is it', `
der (masculine), die (feminine), das (neuter), die (all plurals)
kein negates nouns with ein or no article: Ich habe kein Auto. nicht negates the rest: Das ist nicht rot. Das ist nicht mein Auto.
kein changes like ein: keinen Stift, keine Tasche, kein Buch, keine Bücher
Wem gehört das? Das gehört mir / dir / ihm / ihr / Ihnen.`, `
das Ding|Dinge|thing|Was ist das für ein Ding?|What kind of thing is that?
gehören||to belong to|Das Buch gehört mir.|The book belongs to me.
das Auto|Autos|car|Das Auto ist rot.|The car is red.
das Buch|Bücher|book|Ich lese ein gutes Buch.|I'm reading a good book.
der Schlüssel|Schlüssel|key|Wo ist mein Schlüssel?|Where is my key?
die Brille|Brillen|glasses|Ich brauche eine neue Brille.|I need new glasses.
der Stift|Stifte|pen|Hast du einen Stift für mich?|Do you have a pen for me?
das Papier|Papiere|paper|Ich brauche Papier zum Schreiben.|I need paper to write on.
der Koffer|Koffer|suitcase|Der Koffer ist sehr schwer.|The suitcase is very heavy.
die Uhr|Uhren|clock, watch|Die Uhr war teuer.|The watch was expensive.
der Computer|Computer|computer|Mein Computer ist langsam.|My computer is slow.
der Schirm|Schirme|umbrella|Nimm einen Schirm mit!|Take an umbrella with you!
das Geld||money|Ich habe kein Geld dabei.|I don't have any money on me.
brauchen||to need|Brauchst du Hilfe?|Do you need help?
die Farbe|Farben|colour|Welche Farbe hat dein Auto?|What colour is your car?
rot||red|Die Tasche ist rot.|The bag is red.
blau||blue|Ich mag Blau.|I like blue.
grün||green|Der Baum ist grün.|The tree is green.
schwarz||black|Der Koffer ist schwarz.|The suitcase is black.
weiß||white|Das Papier ist weiß.|The paper is white.
groß||big, tall|Der Tisch ist zu groß.|The table is too big.
klein||small|Mein Zimmer ist klein.|My room is small.
kaputt||broken|Die Lampe ist kaputt.|The lamp is broken.
praktisch||practical|Die Tasche ist sehr praktisch.|The bag is very practical.
verlieren||to lose|Ich verliere immer meinen Schlüssel.|I always lose my key.`, `
Ich habe ___ Auto. (no)|kein|das Auto
Das ist ___ meine Tasche. (not)|nicht|kein or nicht?
Wem ___ das Buch?|gehört|gehören
Er hat ___ Stift. (no)|keinen|der Stift, accusative
Das Handy gehört ___. (me)|mir|dative
___ Brille ist neu. (the)|Die|die Brille
Wir haben ___ Bücher. (no)|keine|plural`);

CH('a1-6', 'Wohnen', 'Living', 'Articles', 'Possessives: mein, dein, sein, ihr', `
mein, dein, sein (his), ihr (her), unser, euer, ihr (their), Ihr (formal)
Endings follow ein: mein Tisch, meine Lampe, mein Bett, meine Möbel (plural)
Accusative masculine takes -en: Ich suche meinen Schlüssel.
es gibt + accusative: Es gibt einen Balkon.`, `
die Wohnung|Wohnungen|flat, apartment|Meine Wohnung hat drei Zimmer.|My flat has three rooms.
das Haus|Häuser|house|Unser Haus ist alt.|Our house is old.
das Zimmer|Zimmer|room|Das Zimmer ist hell.|The room is bright.
die Küche|Küchen|kitchen|Die Küche ist klein.|The kitchen is small.
das Bad|Bäder|bathroom|Das Bad hat kein Fenster.|The bathroom has no window.
das Schlafzimmer|Schlafzimmer|bedroom|Im Schlafzimmer steht ein Bett.|There's a bed in the bedroom.
das Wohnzimmer|Wohnzimmer|living room|Wir sitzen im Wohnzimmer.|We're sitting in the living room.
der Balkon|Balkone|balcony|Es gibt einen Balkon.|There is a balcony.
der Garten|Gärten|garden|Die Kinder spielen im Garten.|The children are playing in the garden.
der Keller|Keller|cellar, basement|Mein Fahrrad steht im Keller.|My bike is in the basement.
die Treppe|Treppen|stairs|Die Treppe ist kaputt.|The stairs are broken.
die Tür|Türen|door|Mach bitte die Tür zu!|Please close the door!
das Fenster|Fenster|window|Das Fenster ist offen.|The window is open.
der Tisch|Tische|table|Der Tisch steht in der Küche.|The table is in the kitchen.
der Stuhl|Stühle|chair|Wir brauchen vier Stühle.|We need four chairs.
das Bett|Betten|bed|Das Bett ist bequem.|The bed is comfortable.
das Sofa|Sofas|sofa|Das Sofa ist neu.|The sofa is new.
der Schrank|Schränke|cupboard, wardrobe|Der Schrank ist zu groß.|The wardrobe is too big.
die Lampe|Lampen|lamp|Die Lampe war billig.|The lamp was cheap.
die Möbel||furniture (plural)|Die Möbel sind modern.|The furniture is modern.
die Miete|Mieten|rent|Die Miete ist hoch.|The rent is high.
der Stock|Stockwerke|floor, storey|Ich wohne im dritten Stock.|I live on the third floor.
hell||bright|Die Wohnung ist hell und ruhig.|The flat is bright and quiet.
ruhig||quiet|Die Straße ist sehr ruhig.|The street is very quiet.
bequem||comfortable|Der Stuhl ist nicht bequem.|The chair isn't comfortable.
gefallen||to please; to like|Die Wohnung gefällt mir.|I like the flat.`, `
Das ist ___ Wohnung. (my)|meine|die Wohnung
Ich suche ___ Schlüssel. (my)|meinen|accusative
Nico und ___ Tante (his)|seine|die Tante
Emma mag ___ Zimmer. (her)|ihr|das Zimmer
Es gibt ___ Balkon. (a)|einen|accusative
___ Haus hat einen Garten. (our)|Unser|das Haus`);

CH('a1-7', 'Tage und Zeiten', 'Days and times', 'Word order', 'Verb in second place', `
The verb is always the second element. If time comes first, the subject moves behind the verb.
Ich koche am Sonntag. Am Sonntag koche ich.
am + day or time of day: am Montag, am Abend (but: in der Nacht)
Separable verbs split: aufstehen, Ich stehe um sieben Uhr auf.`, `
der Tag|Tage|day|Der Tag war lang.|The day was long.
die Woche|Wochen|week|Die Woche hat sieben Tage.|The week has seven days.
das Wochenende|Wochenenden|weekend|Am Wochenende schlafe ich lange.|At the weekend I sleep in.
der Montag|Montage|Monday|Am Montag arbeite ich.|I work on Monday.
der Sonntag|Sonntage|Sunday|Am Sonntag koche ich.|I cook on Sunday.
der Morgen|Morgen|morning|Am Morgen trinke ich Kaffee.|In the morning I drink coffee.
der Mittag|Mittage|noon, midday|Am Mittag essen wir zusammen.|At noon we eat together.
der Nachmittag|Nachmittage|afternoon|Am Nachmittag habe ich Zeit.|I have time in the afternoon.
der Abend|Abende|evening|Am Abend sehe ich fern.|In the evening I watch TV.
die Nacht|Nächte|night|In der Nacht ist es ruhig.|It's quiet at night.
aufstehen||to get up|Ich stehe um sechs Uhr auf.|I get up at six o'clock.
frühstücken||to have breakfast|Wir frühstücken um acht Uhr.|We have breakfast at eight.
arbeiten||to work|Er arbeitet bis fünf Uhr.|He works until five.
schlafen||to sleep|Das Baby schläft schon.|The baby is already asleep.
kochen||to cook|Mein Bruder kocht sehr gut.|My brother cooks very well.
fernsehen||to watch TV|Am Abend sehen wir fern.|In the evening we watch TV.
einkaufen||to shop (for groceries)|Samstags kaufe ich ein.|I go shopping on Saturdays.
aufräumen||to tidy up|Du räumst heute dein Zimmer auf.|You're tidying your room today.
lesen||to read|Sie liest gern Bücher.|She likes reading books.
immer||always|Ich trinke immer Tee.|I always drink tea.
oft||often|Wir gehen oft ins Kino.|We often go to the cinema.
manchmal||sometimes|Manchmal koche ich indisch.|Sometimes I cook Indian food.
nie||never|Er kommt nie zu spät.|He's never late.
heute||today|Heute habe ich frei.|I'm off today.
morgen||tomorrow|Morgen gehe ich zum Arzt.|I'm going to the doctor's tomorrow.
gestern||yesterday|Gestern war ich krank.|Yesterday I was ill.`, `
Am Sonntag ___ ich. (cook)|koche|verb second
Ich stehe um sieben Uhr ___.|auf|aufstehen
___ Abend sehe ich fern.|Am|preposition
In ___ Nacht schlafe ich.|der|die Nacht, dative
Heute ___ er lange. (sleep)|schläft|schlafen
Samstags kaufen wir ___.|ein|einkaufen
Sie ___ gern Bücher. (Emma, read)|liest|lesen`);

CH('a1-8', 'Termine', 'Appointments', 'Modal verbs', 'Clock times, können and müssen', `
um + clock time: um 15 Uhr. von ... bis: von neun bis zwölf
halb vier = 3.30 (halfway to four). Viertel nach drei = 3.15. Viertel vor vier = 3.45
können: ich kann, du kannst, er kann, wir können. müssen: ich muss, du musst, er muss, wir müssen
The second verb goes to the end: Ich kann heute nicht kommen.`, `
der Termin|Termine|appointment|Ich habe um zehn einen Termin.|I have an appointment at ten.
die Zeit|Zeiten|time|Hast du morgen Zeit?|Do you have time tomorrow?
spät||late|Wie spät ist es?|What time is it?
früh||early|Der Zug kommt zu früh.|The train is coming too early.
pünktlich||punctual, on time|Bitte seien Sie pünktlich.|Please be on time.
die Uhrzeit|Uhrzeiten|time (of day)|Welche Uhrzeit passt Ihnen?|What time suits you?
halb||half (to)|Wir treffen uns um halb vier.|We're meeting at half past three.
das Viertel|Viertel|quarter|Es ist Viertel nach zwei.|It's quarter past two.
die Stunde|Stunden|hour|Der Film dauert zwei Stunden.|The film lasts two hours.
die Minute|Minuten|minute|Ich komme in zehn Minuten.|I'll be there in ten minutes.
dauern||to last, take (time)|Wie lange dauert der Kurs?|How long does the course last?
treffen||to meet|Wir treffen uns am Bahnhof.|We're meeting at the station.
können||can, to be able to|Ich kann am Dienstag kommen.|I can come on Tuesday.
müssen||must, to have to|Ich muss heute arbeiten.|I have to work today.
wollen||to want|Wollen wir Tennis spielen?|Shall we play tennis?
der Kalender|Kalender|calendar|Der Termin steht im Kalender.|The appointment is in the calendar.
absagen||to cancel|Ich muss den Termin leider absagen.|Unfortunately I have to cancel the appointment.
verschieben||to postpone|Können wir den Termin verschieben?|Can we postpone the appointment?
leider||unfortunately|Leider habe ich keine Zeit.|Unfortunately I don't have time.
vielleicht||maybe|Vielleicht am Freitag?|Maybe on Friday?
passen||to suit, fit|Passt dir Donnerstag?|Does Thursday suit you?
die Verspätung|Verspätungen|delay|Entschuldigung für die Verspätung!|Sorry for being late!
warten||to wait|Ich warte vor dem Kino.|I'm waiting in front of the cinema.
beginnen||to begin|Der Kurs beginnt um neun.|The course begins at nine.
gleich||right away; same|Ich komme gleich!|I'm just coming!`, `
Der Film beginnt ___ acht Uhr. (at)|um|preposition
3.30 Uhr = halb ___|vier/4|halfway to the next hour
Ich ___ heute nicht kommen. (can)|kann|können
Du ___ pünktlich sein. (must)|musst|müssen
Der Kurs geht von neun ___ zwölf Uhr.|bis|until
Können wir uns morgen ___? (meet)|treffen|infinitive at the end
Er ___ am Samstag arbeiten. (must)|muss|müssen`);

CH('a1-9', 'Arbeitsleben', 'Working life', 'Prepositions', 'Jobs, and where things are', `
Jobs take no article: Ich bin Lehrerin. Er arbeitet als Koch.
Most female forms add -in: der Lehrer, die Lehrerin
Wo? takes the dative: im Büro (in dem), am Eingang (an dem), in der Kantine
Ordinals for floors: im ersten, zweiten, dritten Stock`, `
der Beruf|Berufe|job, profession|Was sind Sie von Beruf?|What do you do for a living?
die Arbeit|Arbeiten|work|Die Arbeit macht mir Spaß.|I enjoy the work.
der Lehrer|Lehrer|teacher (male)|Der Lehrer erklärt die Regel.|The teacher explains the rule.
die Lehrerin|Lehrerinnen|teacher (female)|Meine Schwester ist Lehrerin.|My sister is a teacher.
der Arzt|Ärzte|doctor (male)|Der Arzt arbeitet im Krankenhaus.|The doctor works at the hospital.
der Verkäufer|Verkäufer|sales assistant (male)|Der Verkäufer ist freundlich.|The sales assistant is friendly.
der Ingenieur|Ingenieure|engineer (male)|Er arbeitet als Ingenieur.|He works as an engineer.
der Student|Studenten|student (male)|Der Student lernt viel.|The student studies a lot.
der Kollege|Kollegen|colleague (male)|Mein Kollege kommt aus Köln.|My colleague is from Cologne.
der Chef|Chefs|boss (male)|Der Chef ist heute nicht da.|The boss isn't here today.
die Firma|Firmen|company|Die Firma hat 200 Mitarbeiter.|The company has 200 employees.
das Büro|Büros|office|Sie ist gerade im Büro.|She's in the office right now.
der Aufzug|Aufzüge|lift, elevator|Der Aufzug ist dort links.|The lift is there on the left.
der Eingang|Eingänge|entrance|Wir treffen uns am Eingang.|We're meeting at the entrance.
der Ausgang|Ausgänge|exit|Wo ist der Ausgang?|Where is the exit?
die Toilette|Toiletten|toilet|Die Toiletten sind im ersten Stock.|The toilets are on the first floor.
das Krankenhaus|Krankenhäuser|hospital|Er muss ins Krankenhaus.|He has to go to hospital.
verdienen||to earn|Sie verdient gut.|She earns well.
die Pause|Pausen|break|Wir machen jetzt eine Pause.|We're taking a break now.
werden||to become|Ich möchte Ärztin werden.|I want to become a doctor.
der Traum|Träume|dream|Das ist mein Traum.|That's my dream.
arbeitslos||unemployed|Er ist seit März arbeitslos.|He has been unemployed since March.
der Urlaub|Urlaube|holiday (from work)|Ich habe im August Urlaub.|I'm on holiday in August.
fertig||finished, ready|Ich bin um fünf fertig.|I'm finished at five.`, `
Was sind Sie ___ Beruf?|von|fixed phrase
Er arbeitet ___ Koch.|als|as
Sie ist ___ Büro.|im|in dem
Wir treffen uns ___ Eingang.|am|an dem
Die Kantine ist im ___ Stock. (2nd)|zweiten|ordinal
Meine Mutter ist ___. (Lehrer)|Lehrerin|female form`);

CH('a1-10', 'Orientierung', 'Orientation', 'Dative', 'Getting around: mit, zu, nach', `
mit, zu, von, aus, bei, nach, seit always take the dative.
mit dem Bus, mit der Bahn, mit dem Auto. zum Bahnhof (zu dem), zur Post (zu der)
nach + city, most countries, or Hause: nach Köln, nach Hause
Directions use Sie + imperative: Gehen Sie geradeaus. Biegen Sie links ab.`, `
der Bahnhof|Bahnhöfe|train station|Wie komme ich zum Bahnhof?|How do I get to the station?
der Bus|Busse|bus|Ich fahre mit dem Bus.|I go by bus.
die Bahn|Bahnen|train, railway|Die Bahn hat Verspätung.|The train is delayed.
die U-Bahn|U-Bahnen|underground|Nehmen Sie die U-Bahn!|Take the underground!
der Zug|Züge|train|Der Zug fährt um 9.15 Uhr ab.|The train leaves at 9.15.
das Fahrrad|Fahrräder|bicycle|Sie fährt mit dem Fahrrad.|She goes by bike.
zu Fuß||on foot|Ich gehe zu Fuß zur Arbeit.|I walk to work.
die Haltestelle|Haltestellen|stop (bus, tram)|Die Haltestelle ist dort drüben.|The stop is over there.
die Ampel|Ampeln|traffic light|An der Ampel gehen Sie links.|At the traffic light, go left.
die Kreuzung|Kreuzungen|crossroads|Biegen Sie an der Kreuzung ab.|Turn at the crossroads.
links||left|Die Post ist links.|The post office is on the left.
rechts||right|Gehen Sie hier rechts.|Go right here.
geradeaus||straight ahead|Gehen Sie immer geradeaus.|Keep going straight ahead.
der Weg|Wege|way, path|Können Sie mir den Weg zeigen?|Can you show me the way?
der Platz|Plätze|square; seat; space|Der Platz ist schön.|The square is nice.
die Brücke|Brücken|bridge|Gehen Sie über die Brücke.|Go over the bridge.
die Post||post office; post|Die Post ist neben der Bank.|The post office is next to the bank.
die Bank|Banken|bank|Die Bank ist gegenüber.|The bank is opposite.
die Apotheke|Apotheken|pharmacy|Gibt es hier eine Apotheke?|Is there a pharmacy here?
das Rathaus|Rathäuser|town hall|Das Rathaus ist am Markt.|The town hall is at the market square.
in der Nähe||nearby|Ist hier ein Hotel in der Nähe?|Is there a hotel nearby?
fahren||to drive, go (by vehicle)|Wir fahren nach Hamburg.|We're going to Hamburg.
gehen||to go, walk|Ich gehe nach Hause.|I'm going home.
umsteigen||to change (trains)|Sie müssen in Köln umsteigen.|You have to change in Cologne.
aussteigen||to get off|Wo muss ich aussteigen?|Where do I have to get off?
die Fahrkarte|Fahrkarten|ticket (transport)|Ich brauche noch eine Fahrkarte.|I still need a ticket.`, `
Ich fahre mit ___ Bus.|dem|der Bus, dative
Wie komme ich ___ Bahnhof?|zum|zu dem
Sie geht ___ Post.|zur|zu der
Wir fahren ___ Hamburg.|nach|to a city
Fahren Sie mit ___ U-Bahn!|der|die U-Bahn, dative
Ich gehe jetzt ___ Hause.|nach|going home
___ Sie geradeaus! (gehen)|Gehen|imperative`);

CH('a1-11', 'Essen und Freizeit', 'Eating and leisure', 'Pronouns', 'Likes, and pronouns in the accusative', `
mögen: ich mag, du magst, er/sie mag, wir mögen, ihr mögt, sie/Sie mögen
Accusative pronouns: mich, dich, ihn, sie, es, uns, euch, sie/Sie
Magst du den Käse? Ja, ich mag ihn.
Was macht dir Spaß? Kochen macht mir Spaß.`, `
das Lebensmittel|Lebensmittel|food, grocery item|Wir kaufen Lebensmittel im Supermarkt.|We buy groceries at the supermarket.
mögen||to like|Ich mag keinen Fisch.|I don't like fish.
das Brot|Brote|bread|Das Brot ist frisch.|The bread is fresh.
der Käse||cheese|Magst du Käse?|Do you like cheese?
das Ei|Eier|egg|Ich esse jeden Morgen ein Ei.|I eat an egg every morning.
das Fleisch||meat|Sie isst kein Fleisch.|She doesn't eat meat.
der Fisch|Fische|fish|Freitags gibt es Fisch.|There's fish on Fridays.
das Gemüse||vegetables|Gemüse ist gesund.|Vegetables are healthy.
das Obst||fruit|Ich esse viel Obst.|I eat a lot of fruit.
der Apfel|Äpfel|apple|Der Apfel ist süß.|The apple is sweet.
die Kartoffel|Kartoffeln|potato|Die Kartoffeln sind fertig.|The potatoes are ready.
der Reis||rice|Wir essen Reis mit Gemüse.|We're eating rice with vegetables.
die Wurst|Würste|sausage|Die Wurst kommt aus Bayern.|The sausage is from Bavaria.
der Kuchen|Kuchen|cake|Der Kuchen schmeckt sehr gut.|The cake tastes very good.
schmecken||to taste (good)|Schmeckt es dir?|Do you like it (the food)?
putzen||to clean|Ich putze heute das Bad.|I'm cleaning the bathroom today.
waschen||to wash|Er wäscht die Wäsche.|He's doing the laundry.
der Haushalt|Haushalte|household|Wer macht den Haushalt?|Who does the housework?
spülen||to wash up|Kannst du bitte spülen?|Can you wash up, please?
der Spaß||fun|Viel Spaß im Kino!|Have fun at the cinema!
das Hobby|Hobbys|hobby|Mein Hobby ist Fotografieren.|My hobby is photography.
schwimmen||to swim|Im Sommer schwimmen wir im See.|In summer we swim in the lake.
tanzen||to dance|Tanzen Sie gern?|Do you like dancing?
die Musik||music|Ich höre gern Musik.|I like listening to music.
spielen||to play|Er spielt gut Gitarre.|He plays the guitar well.
die Freizeit||free time|Was machst du in deiner Freizeit?|What do you do in your free time?`, `
Ich ___ keinen Käse. (like)|mag|mögen
Der Kuchen ist gut. Ich mag ___.|ihn|der Kuchen
Rufst du ___ an? (me)|mich|accusative
Kochen macht ___ Spaß. (me)|mir|dative
Wo ist Emma? Ich suche ___.|sie|accusative
___ ihr Fisch?|Mögt|mögen
Das Brot ist frisch. Ich nehme ___.|es|das Brot`);

CH('a1-12', 'Lebensmittel', 'Food shopping', 'Accusative', 'Quantities and asking politely', `
Quantity words come straight before the noun: ein Kilo Tomaten, 200 Gramm Käse
viel/wenig (uncountable) and viele/wenige (countable): viel Mehl, viele Eier
At the counter: Was darf es sein? Ich hätte gern ... Sonst noch etwas? Das ist alles.
Prices: 2,50 € = zwei Euro fünfzig`, `
das Kilo|Kilos|kilo|Ein Kilo Kartoffeln, bitte.|A kilo of potatoes, please.
das Gramm|Gramm|gram|Ich möchte 200 Gramm Käse.|I'd like 200 grams of cheese.
der Liter|Liter|litre|Ein Liter Milch kostet einen Euro.|A litre of milk costs one euro.
die Flasche|Flaschen|bottle|Zwei Flaschen Wasser, bitte.|Two bottles of water, please.
die Packung|Packungen|packet|Ich brauche eine Packung Nudeln.|I need a packet of pasta.
die Dose|Dosen|tin, can|In der Dose sind Tomaten.|There are tomatoes in the tin.
das Stück|Stücke|piece|Ein Stück Kuchen, bitte.|A piece of cake, please.
der Preis|Preise|price|Der Preis ist gut.|The price is good.
teuer||expensive|Das Fleisch ist teuer.|The meat is expensive.
billig||cheap|Heute sind die Äpfel billig.|Apples are cheap today.
der Markt|Märkte|market|Am Samstag ist Markt.|There's a market on Saturday.
der Supermarkt|Supermärkte|supermarket|Der Supermarkt schließt um zehn.|The supermarket closes at ten.
die Bäckerei|Bäckereien|bakery|Die Bäckerei öffnet um sechs.|The bakery opens at six.
die Metzgerei|Metzgereien|butcher's|In der Metzgerei gibt es Wurst.|You can get sausage at the butcher's.
kaufen||to buy|Ich kaufe drei Tomaten.|I'm buying three tomatoes.
die Tomate|Tomaten|tomato|Die Tomaten sind reif.|The tomatoes are ripe.
die Butter||butter|Die Butter ist im Kühlschrank.|The butter is in the fridge.
das Mehl||flour|Wie viel Mehl brauchen wir?|How much flour do we need?
das Salz||salt|In der Suppe fehlt Salz.|The soup needs salt.
das Rezept|Rezepte|recipe; prescription|Das Rezept ist einfach.|The recipe is simple.
frisch||fresh|Sind die Brötchen frisch?|Are the rolls fresh?
das Brötchen|Brötchen|bread roll|Vier Brötchen, bitte.|Four rolls, please.
genug||enough|Haben wir genug Eier?|Do we have enough eggs?
etwas||something; some|Möchten Sie noch etwas?|Would you like anything else?
das Angebot|Angebote|offer|Der Käse ist im Angebot.|The cheese is on offer.
die Kasse|Kassen|checkout, till|Bezahlen Sie bitte an der Kasse.|Please pay at the checkout.`, `
Ich hätte ___ 200 Gramm Käse.|gern/gerne|polite request
Wie ___ Eier brauchen wir?|viele|countable
Wie ___ Mehl brauchen wir?|viel|uncountable
Ich möchte ___ Kuchen. (a, whole)|einen|accusative
Was ___ es sein?|darf/soll|at the counter
Sonst noch ___?|etwas/was|anything else`);

CH('a1-13', 'Wetter und Urlaub', 'Weather and holiday', 'Perfekt', 'Perfekt: talking about the past', `
haben/sein in second place + participle at the end: Ich habe viel gesehen.
Regular: ge- + stem + -t (gemacht, gekauft). Irregular: ge- + -en (gesehen, gegessen)
Movement and change use sein: Ich bin gefahren, gegangen, geflogen, aufgestanden. So does bleiben: Ich bin geblieben.
No ge- for be-, ver-, er- and -ieren verbs: besucht, verstanden, fotografiert`, `
das Wetter||weather|Wie wird das Wetter morgen?|What will the weather be like tomorrow?
die Sonne|Sonnen|sun|Die Sonne scheint.|The sun is shining.
der Regen||rain|Ich mag keinen Regen.|I don't like rain.
regnen||to rain|Es regnet seit drei Tagen.|It's been raining for three days.
der Schnee||snow|In den Bergen liegt Schnee.|There's snow in the mountains.
schneien||to snow|Im Januar schneit es oft.|It often snows in January.
der Wind|Winde|wind|Der Wind ist heute stark.|The wind is strong today.
die Wolke|Wolken|cloud|Am Himmel sind viele Wolken.|There are many clouds in the sky.
warm||warm|Morgen wird es warm.|It will be warm tomorrow.
kalt||cold|Mir ist kalt.|I'm cold.
der Grad|Grad|degree|Es sind nur fünf Grad.|It's only five degrees.
der Frühling||spring|Im Frühling blühen die Blumen.|The flowers bloom in spring.
der Sommer|Sommer|summer|Der Sommer war heiß.|The summer was hot.
der Herbst||autumn|Im Herbst ist es windig.|It's windy in autumn.
der Winter|Winter|winter|Im Winter fahren wir Ski.|We go skiing in winter.
der Ausflug|Ausflüge|excursion, day trip|Wir machen einen Ausflug.|We're going on a day trip.
der See|Seen|lake|Wir waren am See.|We were at the lake.
der Strand|Strände|beach|Der Strand war leer.|The beach was empty.
wandern||to hike|Wir sind in den Bergen gewandert.|We hiked in the mountains.
fliegen||to fly|Sie ist nach Spanien geflogen.|She flew to Spain.
das Flugzeug|Flugzeuge|aeroplane|Das Flugzeug landet gleich.|The plane is about to land.
der Flughafen|Flughäfen|airport|Wir fahren zum Flughafen.|We're driving to the airport.
fotografieren||to take photos|Ich habe viel fotografiert.|I took a lot of photos.
besuchen||to visit|Wir haben Freunde besucht.|We visited friends.
bleiben||to stay|Wir sind zwei Wochen geblieben.|We stayed two weeks.
letzte Woche||last week|Letzte Woche war ich in Rom.|Last week I was in Rome.`, `
Wir ___ nach Spanien geflogen.|sind|haben or sein?
Ich habe viel ___. (sehen)|gesehen|participle
Sie ___ Freunde besucht. (Emma)|hat|haben or sein?
Was hast du gestern ___? (machen)|gemacht|participle
Ich ___ zu Hause geblieben.|bin|haben or sein?
Er hat eine Pizza ___. (essen)|gegessen|participle
Wir haben viel ___. (fotografieren)|fotografiert|no ge-`);

CH('a1-14', 'Kleidung', 'Clothing', 'Pronouns', 'welcher, dieser and dative pronouns', `
welcher/dieser take the endings of der: welcher Pulli, diese Hose, dieses Kleid
Accusative masculine: welchen, diesen. Diesen Pulli nehme ich.
Dative pronouns: mir, dir, ihm, ihr, uns, euch, ihnen/Ihnen
gefallen, passen, stehen + dative: Das Kleid steht dir gut.`, `
die Kleidung||clothes, clothing|Ich brauche warme Kleidung.|I need warm clothes.
die Hose|Hosen|trousers|Die Hose ist zu lang.|The trousers are too long.
das Hemd|Hemden|shirt|Er trägt ein weißes Hemd.|He's wearing a white shirt.
der Pullover|Pullover|jumper|Der Pullover ist warm.|The jumper is warm.
das T-Shirt|T-Shirts|T-shirt|Das T-Shirt kostet zehn Euro.|The T-shirt costs ten euros.
das Kleid|Kleider|dress|Das Kleid steht dir gut.|The dress suits you.
der Rock|Röcke|skirt|Der Rock ist sehr kurz.|The skirt is very short.
die Jacke|Jacken|jacket|Zieh deine Jacke an!|Put your jacket on!
der Mantel|Mäntel|coat|Im Winter trage ich einen Mantel.|In winter I wear a coat.
der Schuh|Schuhe|shoe|Die Schuhe passen nicht.|The shoes don't fit.
die Mütze|Mützen|hat, cap|Es ist kalt, nimm eine Mütze!|It's cold, take a hat!
tragen||to wear; carry|Sie trägt gern Schwarz.|She likes wearing black.
anziehen||to put on|Was ziehst du heute an?|What are you putting on today?
anprobieren||to try on|Kann ich die Hose anprobieren?|Can I try the trousers on?
die Größe|Größen|size|Welche Größe haben Sie?|What size are you?
eng||tight, narrow|Das Hemd ist zu eng.|The shirt is too tight.
kurz||short|Die Ärmel sind zu kurz.|The sleeves are too short.
lang||long|Der Mantel ist lang.|The coat is long.
schick||smart, stylish|Du siehst schick aus!|You look smart!
modern||modern, fashionable|Das ist jetzt modern.|That's in fashion now.
stehen||to suit; to stand|Die Farbe steht Ihnen.|The colour suits you.
umtauschen||to exchange|Ich möchte die Jacke umtauschen.|I'd like to exchange the jacket.
das Kaufhaus|Kaufhäuser|department store|Das Kaufhaus hat fünf Etagen.|The department store has five floors.
das Geschäft|Geschäfte|shop; business|Das Geschäft ist schon zu.|The shop is already closed.
aussehen||to look (appear)|Das sieht gut aus.|That looks good.
hässlich||ugly|Ich finde den Rock hässlich.|I think the skirt is ugly.`, `
___ Pulli gefällt dir? (which)|Welcher|der Pulli
___ Hose nehme ich. (this)|Diese|die Hose
Das Kleid steht ___ gut. (you, du)|dir|dative
Ich nehme ___ Mantel. (this)|diesen|accusative
Gefällt ___ die Jacke? (you, Sie)|Ihnen|dative
Die Schuhe passen ___ nicht. (me)|mir|dative`);

CH('a1-15', 'Familie', 'Family', 'Dative', 'Possessives after mit, von, bei', `
Dative endings: dem/der/dem, plural den + n. einem/einer/einem
Possessives follow the same pattern: mit meinem Bruder, mit meiner Schwester, mit meinen Eltern
von shows belonging: die Schwester von meinem Vater
Seit + dative for things still going on: Ich wohne seit zwei Jahren hier.`, `
die Familie|Familien|family|Meine Familie ist groß.|My family is big.
die Eltern||parents (plural)|Meine Eltern leben in Indien.|My parents live in India.
der Vater|Väter|father|Mein Vater ist 60 Jahre alt.|My father is 60 years old.
die Mutter|Mütter|mother|Ihre Mutter arbeitet noch.|Her mother still works.
der Bruder|Brüder|brother|Mein Bruder ist jünger als ich.|My brother is younger than me.
die Schwester|Schwestern|sister|Hast du eine Schwester?|Do you have a sister?
die Geschwister||siblings (plural)|Haben Sie Geschwister?|Do you have any siblings?
der Sohn|Söhne|son|Ihr Sohn ist fünf.|Her son is five.
die Tochter|Töchter|daughter|Unsere Tochter geht zur Schule.|Our daughter goes to school.
das Kind|Kinder|child|Das Kind spielt draußen.|The child is playing outside.
das Baby|Babys|baby|Das Baby hat Hunger.|The baby is hungry.
der Onkel|Onkel|uncle|Mein Onkel hat ein Restaurant.|My uncle has a restaurant.
die Tante|Tanten|aunt|Ich wohne bei meiner Tante.|I live at my aunt's.
der Großvater|Großväter|grandfather|Mein Großvater erzählt gern.|My grandfather likes telling stories.
die Großmutter|Großmütter|grandmother|Die Großmutter backt einen Kuchen.|The grandmother is baking a cake.
die Großeltern||grandparents (plural)|Wir besuchen unsere Großeltern.|We're visiting our grandparents.
der Cousin|Cousins|cousin (male)|Mein Cousin studiert in Wien.|My cousin is studying in Vienna.
die Hochzeit|Hochzeiten|wedding|Die Hochzeit ist im Juni.|The wedding is in June.
heiraten||to marry|Sie heiraten im Sommer.|They're getting married in summer.
geschieden||divorced|Meine Tante ist geschieden.|My aunt is divorced.
tot||dead|Mein Großvater ist schon tot.|My grandfather is already dead.
kennen||to know (people, places)|Kennst du meinen Bruder?|Do you know my brother?
das Foto|Fotos|photo|Auf dem Foto ist meine Familie.|My family is in the photo.
lieben||to love|Er liebt seine Kinder.|He loves his children.
streiten||to argue|Die Brüder streiten oft.|The brothers often argue.
das Mädchen|Mädchen|girl|Das Mädchen heißt Mia.|The girl is called Mia.`, `
Ich wohne bei ___ Tante. (my)|meiner|die Tante, dative
Er spielt mit ___ Bruder. (his)|seinem|der Bruder, dative
Wir fahren mit ___ Eltern. (our)|unseren|plural, dative
Das ist das Auto von ___ Vater. (my)|meinem|der Vater, dative
Ich wohne ___ zwei Jahren hier.|seit|still going on
Kennst du ___ Schwester? (my)|meine|accusative`);

CH('a1-16', 'Sport und Bewegung', 'Sports and exercise', 'Modal verbs', 'sollen, wollen, dürfen', `
wollen: ich will, du willst, er will. dürfen: ich darf, du darfst, er darf
sollen (someone says you should): Der Arzt sagt, ich soll mehr schlafen.
nicht dürfen = must not. Hier darf man nicht rauchen.
Comparisons: schneller als (faster than), so schnell wie (as fast as)`, `
der Körper|Körper|body|Sport ist gut für den Körper.|Sport is good for the body.
der Kopf|Köpfe|head|Mein Kopf tut weh.|My head hurts.
das Auge|Augen|eye|Sie hat blaue Augen.|She has blue eyes.
das Ohr|Ohren|ear|Mein Ohr tut weh.|My ear hurts.
der Mund|Münder|mouth|Machen Sie den Mund auf!|Open your mouth!
die Nase|Nasen|nose|Meine Nase läuft.|My nose is running.
der Hals|Hälse|neck, throat|Mein Hals ist rot.|My throat is red.
der Arm|Arme|arm|Der Arm ist gebrochen.|The arm is broken.
die Hand|Hände|hand|Wasch dir die Hände!|Wash your hands!
der Rücken|Rücken|back|Mein Rücken tut seit gestern weh.|My back has hurt since yesterday.
der Bauch|Bäuche|stomach, belly|Mir tut der Bauch weh.|My stomach hurts.
das Bein|Beine|leg|Er hat lange Beine.|He has long legs.
der Fuß|Füße|foot|Der Fuß tut noch weh.|The foot still hurts.
der Sport||sport|Machst du gern Sport?|Do you like doing sport?
fit||fit|Ich möchte fit bleiben.|I want to stay fit.
laufen||to run, walk|Ich laufe jeden Morgen im Park.|I run in the park every morning.
der Fußball|Fußbälle|football|Er spielt gern Fußball.|He likes playing football.
trainieren||to train, work out|Sie trainiert dreimal pro Woche.|She trains three times a week.
das Fitnessstudio|Fitnessstudios|gym|Das Fitnessstudio ist teuer.|The gym is expensive.
gesund||healthy|Ist das wirklich gesund?|Is that really healthy?
sollen||should, to be supposed to|Du sollst mehr Wasser trinken.|You're supposed to drink more water.
dürfen||may, to be allowed to|Hier darf man nicht rauchen.|You're not allowed to smoke here.
rauchen||to smoke|Er raucht nicht mehr.|He doesn't smoke any more.
schnell||fast|Du läufst sehr schnell.|You run very fast.
stark||strong|Sie ist sehr stark.|She's very strong.
die Bewegung|Bewegungen|exercise, movement|Du brauchst mehr Bewegung.|You need more exercise.`, `
Hier ___ man nicht rauchen. (allowed)|darf|dürfen
Der Arzt sagt, ich ___ viel trinken.|soll|sollen
Ich ___ fit bleiben. (want)|will|wollen
Er läuft schneller ___ ich.|als|comparison
Sie ist so groß ___ ihr Bruder.|wie|comparison
Mein Rücken ___ weh.|tut|to hurt
___ ich hier parken? (allowed)|Darf|dürfen`);

CH('a1-17', 'Gesundheit', 'Health', 'Imperative', 'Giving advice: the imperative', `
Sie: Nehmen Sie die Tabletten! ihr: Trinkt Tee!
du: drop du and -st: Komm! Trink! Nimm! Schlaf! (no umlaut: fahren, Fahr!)
sein is irregular: Sei leise! Seid leise! Seien Sie leise!
bitte or mal makes it friendlier: Ruf mich mal an!`, `
krank||ill|Ich bin heute krank.|I'm ill today.
die Krankheit|Krankheiten|illness|Die Krankheit ist nicht schlimm.|The illness isn't serious.
der Schmerz|Schmerzen|pain|Ich habe starke Schmerzen.|I'm in a lot of pain.
die Kopfschmerzen||headache (plural)|Ich habe seit gestern Kopfschmerzen.|I've had a headache since yesterday.
das Fieber||fever|Das Kind hat Fieber.|The child has a fever.
der Husten||cough|Der Husten ist schlimm.|The cough is bad.
der Schnupfen||cold (runny nose)|Ich habe nur Schnupfen.|I just have a cold.
die Erkältung|Erkältungen|cold|Bei einer Erkältung trinke ich Tee.|When I have a cold, I drink tea.
wehtun||to hurt|Wo tut es weh?|Where does it hurt?
die Praxis|Praxen|doctor's surgery|Die Praxis öffnet um acht Uhr.|The surgery opens at eight.
der Patient|Patienten|patient|Der Patient wartet schon.|The patient is already waiting.
das Medikament|Medikamente|medicine|Nehmen Sie das Medikament nach dem Essen.|Take the medicine after eating.
die Tablette|Tabletten|tablet, pill|Nimm dreimal am Tag eine Tablette!|Take one tablet three times a day!
die Salbe|Salben|ointment|Die Salbe hilft gut.|The ointment helps a lot.
gute Besserung||get well soon|Gute Besserung und bis bald!|Get well soon and see you!
die Versicherung|Versicherungen|insurance|Haben Sie eine Versicherung?|Do you have insurance?
die Karte|Karten|card; map; menu|Hier ist meine Karte.|Here's my card.
der Zahnarzt|Zahnärzte|dentist|Ich habe Angst vor dem Zahnarzt.|I'm afraid of the dentist.
der Zahn|Zähne|tooth|Der Zahn tut weh.|The tooth hurts.
schlimm||bad, serious|Es ist nicht so schlimm.|It's not that bad.
müde||tired|Ich bin immer müde.|I'm always tired.
untersuchen||to examine|Die Ärztin untersucht das Kind.|The doctor examines the child.
verschreiben||to prescribe|Ich verschreibe Ihnen Tabletten.|I'll prescribe you some tablets.
sich ausruhen||to rest|Du musst dich ausruhen.|You need to rest.
der Notfall|Notfälle|emergency|Das ist ein Notfall!|This is an emergency!`, `
___ Sie viel Wasser! (trinken)|Trinken|Sie imperative
___ eine Tablette! (nehmen, du)|Nimm|du imperative
___ leise! (sein, du)|Sei|du imperative
Bleiben ___ bitte im Bett! (formal)|Sie|Sie imperative
Mir tut der Kopf ___.|weh|to hurt
___ mich bitte an! (anrufen, du)|Ruf/Rufe|du imperative
Ich habe ___ gestern Fieber.|seit|still going on`);

CH('a1-18', 'Heimat', 'Home', 'Connectors', 'Linking ideas: denn, aber, deshalb', `
und, oder, aber, denn, sondern do not change the word order: ..., denn ich habe Zeit.
deshalb takes first place, so the verb follows: Deshalb lerne ich Deutsch.
nicht ... sondern: Ich komme nicht aus Spanien, sondern aus Portugal.
Comparatives: groß, größer; gut, besser; viel, mehr; gern, lieber`, `
das Heimweh||homesickness|Manchmal habe ich Heimweh.|Sometimes I'm homesick.
vermissen||to miss|Ich vermisse meine Familie.|I miss my family.
anders||different(ly)|Hier ist alles anders.|Everything is different here.
der Unterschied|Unterschiede|difference|Der Unterschied ist groß.|The difference is big.
das Leben|Leben|life|Das Leben hier gefällt mir.|I like life here.
der Mensch|Menschen|person, human being|Die Menschen sind freundlich.|The people are friendly.
freundlich||friendly|Die Nachbarn sind sehr freundlich.|The neighbours are very friendly.
träumen||to dream|Ich träume von einem Haus am Meer.|I dream of a house by the sea.
der Wunsch|Wünsche|wish|Das ist mein größter Wunsch.|That's my biggest wish.
das Glück||luck; happiness|Viel Glück bei der Prüfung!|Good luck in the exam!
glücklich||happy|Ich bin hier sehr glücklich.|I'm very happy here.
traurig||sad|Warum bist du traurig?|Why are you sad?
die Prüfung|Prüfungen|exam|Die Prüfung ist im Februar.|The exam is in February.
der Kurs|Kurse|course|Der Kurs macht Spaß.|The course is fun.
die Schule|Schulen|school|Die Kinder gehen in die Schule.|The children go to school.
warum||why|Warum lernst du Deutsch?|Why are you learning German?
denn||because|Ich lerne viel, denn ich habe eine Prüfung.|I study a lot because I have an exam.
deshalb||that's why|Ich bin krank. Deshalb bleibe ich zu Hause.|I'm ill. That's why I'm staying at home.
aber||but|Das Zimmer ist klein, aber schön.|The room is small but nice.
wichtig||important|Freunde sind mir wichtig.|Friends are important to me.
leicht||easy; light|Die Aufgabe ist leicht.|The task is easy.
schwierig||difficult|Die Grammatik ist schwierig.|The grammar is difficult.
besser||better|Mein Deutsch wird besser.|My German is getting better.
die Zukunft||future|Was sind deine Pläne für die Zukunft?|What are your plans for the future?
zurück||back|Ich möchte nicht zurück.|I don't want to go back.
hoffen||to hope|Ich hoffe, du kommst bald.|I hope you'll come soon.`, `
Ich lerne Deutsch, ___ ich lebe hier. (because)|denn|no change in word order
Ich bin müde. ___ gehe ich ins Bett.|Deshalb/Deswegen/Darum/Daher|that's why
Er kommt nicht aus Spanien, ___ aus Portugal.|sondern|but rather
Das Zimmer ist klein, ___ schön. (but)|aber|but
Mein Deutsch ist ___ als früher. (gut)|besser|comparative
Ich trinke ___ Tee als Kaffee. (gern)|lieber|comparative`);
