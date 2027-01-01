// Whole-sentence writing, six tasks per chapter, using only grammar covered by then. Always append to a chapter: audio uses positions.
// type | prompt | correct sentences separated by " / " | topic | note shown after a mistake (optional)
// c = build it from the words, r = rewrite as told, f = find and fix the mistake, q = answer in a full sentence
window.SENT = {};
const SE = (ch, text) => SENT[ch] = text.trim().split('\n').map((l, i) => { const [t, p, a, skill, note] = l.split('|').map(x => x.trim()); return { id: `z-${ch}-${i}`, sent: t, p, a: a.split(' / '), skill, note: note || '', ch, i }; });

SE('a1-0', `
c|ich / heißen / Lara|Ich heiße Lara.|verb
c|wie / heißen / Sie / ?|Wie heißen Sie?|formal
q|Wie heißt du? (Nico)|Ich heiße Nico. / Ich bin Nico. / Mein Name ist Nico.|verb
f|Ich ist müde.|Ich bin müde.|sein
f|Wie heißen du?|Wie heißt du? / Wie heißen Sie?|verb
r|Ask it formally, with Sie: Wie heißt du?|Wie heißen Sie?|formal`);
SE('a1-1', `
c|woher / kommen / du / ?|Woher kommst du?|frage
c|wir / wohnen / in Köln|Wir wohnen in Köln.|verb
q|Woher kommen Sie? (Indien)|Ich komme aus Indien.|verb
f|Er wohnen in Berlin.|Er wohnt in Berlin.|verb
r|Make it a yes/no question: Du kommst aus Spanien.|Kommst du aus Spanien?|frage|A yes/no question starts with the verb.
f|Woher du kommst?|Woher kommst du?|frage|After the question word comes the verb, then the person.`);
SE('a1-2', `
c|ich / sein / 28 Jahre alt|Ich bin 28 Jahre alt.|sein|Age takes sein in German, not haben.
c|wie / sein / Ihre Adresse / ?|Wie ist Ihre Adresse?|frage
q|Wie alt ist Emma? (31)|Sie ist 31 Jahre alt. / Emma ist 31 Jahre alt. / Sie ist 31. / Emma ist 31.|sein
f|Ich habe 25 Jahre alt.|Ich bin 25 Jahre alt.|sein|Age takes sein in German, not haben.
f|Er habt eine E-Mail-Adresse.|Er hat eine E-Mail-Adresse.|haben
r|Ask it formally, with Ihre: Wie ist deine Telefonnummer?|Wie ist Ihre Telefonnummer?|formal`);
SE('a1-3', `
c|ich / möchten / ein Kaffee|Ich möchte einen Kaffee.|akk
c|was / möchten / du / trinken / ?|Was möchtest du trinken?|moechte
q|Was trinkst du? (ein Tee)|Ich trinke einen Tee. / Ich möchte einen Tee. / Ich nehme einen Tee.|akk
f|Ich nehme ein Salat.|Ich nehme einen Salat.|akk|der Salat is the object here, so ein becomes einen.
f|Emma nehmt eine Cola.|Emma nimmt eine Cola.|stem
r|Make it negative, with kein: Ich habe Hunger.|Ich habe keinen Hunger. / Nein, ich habe keinen Hunger.|kein|der Hunger, and it is the object: keinen.`);
SE('a1-4', `
c|gestern / ich / sein / in Berlin|Gestern war ich in Berlin. / Ich war gestern in Berlin.|war
r|Put it in the past: Wir haben keine Zeit.|Wir hatten keine Zeit.|war
q|Wo warst du? (Hamburg)|Ich war in Hamburg.|war
f|Ich komme von Indien.|Ich komme aus Indien.|land|The country or city you come from takes aus.
f|Wo warst ihr?|Wo wart ihr? / Wo warst du?|war
r|Put it in the past: Emma ist in Spanien.|Emma war in Spanien.|war`);
SE('a1-5', `
r|Make it negative, with kein: Ich habe ein Auto.|Ich habe kein Auto. / Nein, ich habe kein Auto.|kein
r|Make it negative, with nicht: Das ist meine Tasche.|Das ist nicht meine Tasche. / Nein, das ist nicht meine Tasche.|kein
c|das Buch / gehören / ich|Das Buch gehört mir.|datpron
q|Haben Sie einen Stift? (nein)|Nein, ich habe keinen Stift. / Nein, ich habe keinen.|kein
f|Ich habe nicht ein Handy.|Ich habe kein Handy.|kein|To negate a noun with ein, use kein, not nicht ein.
f|Die Tasche gehört ich.|Die Tasche gehört mir.|datpron`);
SE('a1-6', `
c|ich / suchen / mein Schlüssel|Ich suche meinen Schlüssel.|poss
c|meine Wohnung / haben / zwei Zimmer|Meine Wohnung hat zwei Zimmer.|haben
r|It belongs to Emma. Use ihr or ihre: Das ist die Lampe von Emma.|Das ist ihre Lampe.|poss
f|Es gibt ein Balkon.|Es gibt einen Balkon.|akk|es gibt always takes the accusative: einen Balkon.
f|Das ist mein Küche.|Das ist meine Küche.|poss
q|Gibt es einen Garten? (nein)|Nein, es gibt keinen Garten. / Nein, es gibt keinen.|kein`);
SE('a1-7', `
r|Start with Am Sonntag: Ich koche am Sonntag.|Am Sonntag koche ich.|v2
c|ich / um sieben Uhr / aufstehen|Ich stehe um sieben Uhr auf. / Um sieben Uhr stehe ich auf.|trenn
r|Start with Heute: Wir kaufen heute ein.|Heute kaufen wir ein.|v2
f|Am Montag ich arbeite.|Am Montag arbeite ich. / Ich arbeite am Montag.|v2
f|Ich aufstehe um acht Uhr.|Ich stehe um acht Uhr auf. / Um acht Uhr stehe ich auf.|trenn
q|Was machst du am Abend? (Musik hören)|Am Abend höre ich Musik. / Ich höre am Abend Musik. / Ich höre Musik.|v2`);
SE('a1-8', `
c|ich / heute / nicht / kommen / können|Ich kann heute nicht kommen. / Heute kann ich nicht kommen.|modal
r|Add müssen: Ich arbeite am Samstag.|Ich muss am Samstag arbeiten. / Am Samstag muss ich arbeiten.|modal
q|Wann beginnt der Kurs? (9.30 Uhr, use halb)|Der Kurs beginnt um halb zehn. / Er beginnt um halb zehn. / Um halb zehn beginnt der Kurs.|uhr
f|Ich muss gehen zum Arzt.|Ich muss zum Arzt gehen.|modal
f|Der Termin ist am drei Uhr.|Der Termin ist um drei Uhr.|zeit
c|können / du / am Dienstag / kommen / ?|Kannst du am Dienstag kommen?|modal`);
SE('a1-9', `
c|Emma / sein / Lehrerin / von Beruf|Emma ist Lehrerin von Beruf. / Emma ist von Beruf Lehrerin.|beruf
f|Ich bin ein Ingenieur.|Ich bin Ingenieur.|beruf
q|Wo ist die Kantine? (der dritte Stock)|Die Kantine ist im dritten Stock. / Sie ist im dritten Stock.|wo
c|ich / arbeiten / in / die Kantine|Ich arbeite in der Kantine.|wo
f|Der Chef ist in das Büro.|Der Chef ist im Büro. / Der Chef ist in dem Büro.|wo
q|Was sind Sie von Beruf? (Koch)|Ich bin Koch. / Ich bin Koch von Beruf. / Ich bin von Beruf Koch. / Ich arbeite als Koch.|beruf`);
SE('a1-10', `
c|ich / fahren / mit / der Bus / zu / der Bahnhof|Ich fahre mit dem Bus zum Bahnhof.|dativ
r|Tell a stranger to do it, with Sie: geradeaus gehen|Gehen Sie geradeaus. / Gehen Sie bitte geradeaus. / Bitte gehen Sie geradeaus.|imp
q|Wie kommst du zur Arbeit? (das Fahrrad)|Ich komme mit dem Fahrrad zur Arbeit. / Ich fahre mit dem Fahrrad zur Arbeit. / Ich fahre mit dem Fahrrad. / Ich komme mit dem Fahrrad.|dativ
f|Ich gehe zu Hause. (You are on your way.)|Ich gehe nach Hause.|wohin|zu Hause is where you are. nach Hause is where you go.
f|Wir fahren mit die Bahn.|Wir fahren mit der Bahn.|dativ
c|wir / fahren / morgen / nach Köln|Wir fahren morgen nach Köln. / Morgen fahren wir nach Köln.|wohin`);
SE('a1-11', `
r|Replace the noun with a pronoun: Ich mag den Käse.|Ich mag ihn.|pron
c|du / mögen / Fisch / ?|Magst du Fisch?|moegen
q|Was macht dir Spaß? (Kochen)|Kochen macht mir Spaß. / Mir macht Kochen Spaß.|datpron
f|Ich gern schwimme.|Ich schwimme gern.|moegen|gern comes after the verb.
f|Kennst du Max? Ich kenne er gut.|Kennst du Max? Ich kenne ihn gut.|pron
c|wir / essen / gern / Pizza|Wir essen gern Pizza.|moegen`);
SE('a1-12', `
c|ich / möchten / ein Kilo / Tomaten|Ich möchte ein Kilo Tomaten.|viel
r|Order it politely, with Ich hätte gern: 200 Gramm Käse|Ich hätte gern 200 Gramm Käse. / Ich hätte gern 200 Gramm Käse, bitte.|viel
f|Ich brauche zwei Kilo von Kartoffeln.|Ich brauche zwei Kilo Kartoffeln.|viel
f|Wir haben viel Eier.|Wir haben viele Eier.|viel
q|Was brauchst du? (eine Flasche Milch)|Ich brauche eine Flasche Milch.|viel
c|wie viel / kosten / der Kuchen / ?|Wie viel kostet der Kuchen?|frage`);
SE('a1-13', `
r|Put it in the Perfekt: Ich kaufe Brot.|Ich habe Brot gekauft.|perfekt
r|Put it in the Perfekt: Wir fahren ans Meer.|Wir sind ans Meer gefahren.|perfekt
q|Was hast du gestern gemacht? (Pizza essen)|Ich habe gestern Pizza gegessen. / Gestern habe ich Pizza gegessen. / Ich habe Pizza gegessen. / Ich habe gestern eine Pizza gegessen. / Gestern habe ich eine Pizza gegessen. / Ich habe eine Pizza gegessen.|perfekt
f|Ich habe nach Berlin gefahren.|Ich bin nach Berlin gefahren.|perfekt
f|Er hat einen Film sehen.|Er hat einen Film gesehen.|partizip
c|am Sonntag / wir / haben / viel / schlafen (Perfekt)|Am Sonntag haben wir viel geschlafen. / Wir haben am Sonntag viel geschlafen.|perfekt`);
SE('a1-14', `
c|welcher / Pullover / gefallen / du / ?|Welcher Pullover gefällt dir?|welcher
r|Use a pronoun for Emma: Das Kleid gefällt Emma.|Das Kleid gefällt ihr.|datpron
q|Welche Jacke nimmst du? (diese)|Ich nehme diese Jacke. / Ich nehme diese. / Diese Jacke nehme ich.|welcher
f|Die Hose passt mich nicht.|Die Hose passt mir nicht.|datpron
f|Ich nehme dieser Mantel.|Ich nehme diesen Mantel.|welcher
c|das Hemd / stehen / du / gut|Das Hemd steht dir gut.|datpron`);
SE('a1-15', `
c|ich / wohnen / bei / meine Eltern|Ich wohne bei meinen Eltern.|dativ
c|ich / lernen / seit / ein Jahr / Deutsch|Ich lerne seit einem Jahr Deutsch. / Seit einem Jahr lerne ich Deutsch. / Ich lerne Deutsch seit einem Jahr.|seit
q|Mit wem fährst du in den Urlaub? (meine Schwester)|Ich fahre mit meiner Schwester in den Urlaub. / Ich fahre mit meiner Schwester.|dativ
f|Ich habe seit drei Jahren hier gewohnt. (You still live here.)|Ich wohne seit drei Jahren hier. / Ich wohne hier seit drei Jahren. / Seit drei Jahren wohne ich hier.|seit|With seit, German uses the present if it is still true.
f|Sie spricht mit ihr Bruder.|Sie spricht mit ihrem Bruder.|dativ
r|Say whose brother he is, with von (meine Mutter): Das ist ihr Bruder.|Das ist der Bruder von meiner Mutter.|dativ`);
SE('a1-16', `
r|The doctor says so. Use sollen: Ich schlafe mehr.|Ich soll mehr schlafen. / Der Arzt sagt, ich soll mehr schlafen.|modal
c|hier / man / nicht / rauchen / dürfen|Hier darf man nicht rauchen. / Man darf hier nicht rauchen.|modal
q|Was willst du am Wochenende machen? (Fußball spielen)|Ich will am Wochenende Fußball spielen. / Am Wochenende will ich Fußball spielen. / Ich will Fußball spielen.|modal
f|Nico ist schneller wie Max.|Nico ist schneller als Max.|vergl
f|Er willt schwimmen gehen.|Er will schwimmen gehen.|modal
c|Emma / sein / so groß / ihre Schwester (same height)|Emma ist so groß wie ihre Schwester. / Emma ist genauso groß wie ihre Schwester.|vergl`);
SE('a1-17', `
r|Tell a friend to do it: viel Wasser trinken|Trink viel Wasser! / Trink bitte viel Wasser! / Trinke viel Wasser! / Bitte trink viel Wasser!|imp
r|Tell a patient to do it, with Sie: diese Tabletten nehmen|Nehmen Sie diese Tabletten! / Nehmen Sie bitte diese Tabletten! / Bitte nehmen Sie diese Tabletten!|imp
q|Was tut Ihnen weh? (der Kopf)|Mir tut der Kopf weh. / Der Kopf tut mir weh. / Mein Kopf tut weh. / Mein Kopf tut mir weh. / Ich habe Kopfschmerzen.|datpron
f|Nehm eine Tablette! (to one friend)|Nimm eine Tablette!|imp
f|Ich habe Fieber seit zwei Tage.|Ich habe seit zwei Tagen Fieber. / Ich habe Fieber seit zwei Tagen. / Seit zwei Tagen habe ich Fieber.|seit
c|ich / sein / seit gestern / krank|Ich bin seit gestern krank. / Seit gestern bin ich krank.|seit`);
SE('a1-18', `
r|Join them with denn: Ich bleibe zu Hause. Ich bin krank.|Ich bleibe zu Hause, denn ich bin krank.|konn
r|Join them with deshalb: Ich bin müde. Ich gehe ins Bett.|Ich bin müde, deshalb gehe ich ins Bett. / Ich bin müde. Deshalb gehe ich ins Bett. / Ich bin müde. Ich gehe deshalb ins Bett.|konn
r|Join them with aber: Die Wohnung ist schön. Sie ist teuer.|Die Wohnung ist schön, aber sie ist teuer. / Die Wohnung ist schön, aber teuer.|konn
f|Ich habe Hunger, deshalb ich koche.|Ich habe Hunger, deshalb koche ich.|konn
f|Ich lerne Deutsch, denn arbeite ich hier.|Ich lerne Deutsch, denn ich arbeite hier.|konn
q|Was trinkst du lieber, Kaffee oder Tee? (Tee)|Ich trinke lieber Tee. / Ich trinke lieber Tee als Kaffee.|vergl`);
SE('a2-0', `
r|Put it in the Perfekt: Ich stehe früh auf.|Ich bin früh aufgestanden.|partizip
r|Put it in the Perfekt: Emma kommt in Köln an.|Emma ist in Köln angekommen.|perfekt
c|vor / zwei Jahre / ich / nach Deutschland / kommen (Perfekt)|Vor zwei Jahren bin ich nach Deutschland gekommen. / Ich bin vor zwei Jahren nach Deutschland gekommen.|seit
f|Zuerst ich habe in Pune studiert.|Zuerst habe ich in Pune studiert. / Ich habe zuerst in Pune studiert.|perfekt
f|Wir haben gestern geeinkauft.|Wir haben gestern eingekauft.|partizip
q|Seit wann lernen Sie Deutsch? (drei Monate)|Ich lerne seit drei Monaten Deutsch. / Seit drei Monaten lerne ich Deutsch. / Ich lerne Deutsch seit drei Monaten.|seit`);
SE('a2-1', `
r|Join them, starting with Wenn: Ich habe Geld. Ich mache eine Reise.|Wenn ich Geld habe, mache ich eine Reise.|neben
r|Join them with wenn in the middle: Ich gehe zur Bank. Ich brauche Geld.|Ich gehe zur Bank, wenn ich Geld brauche.|neben
c|ich / müssen / morgen / Geld / abheben|Ich muss morgen Geld abheben. / Morgen muss ich Geld abheben.|modal
f|Wenn ich habe Zeit, koche ich.|Wenn ich Zeit habe, koche ich.|neben
f|Wenn es regnet, ich bleibe zu Hause.|Wenn es regnet, bleibe ich zu Hause. / Ich bleibe zu Hause, wenn es regnet.|neben|The whole wenn-part is position 1, so the verb comes straight after the comma.
q|Sparst du für ein Auto oder für eine Reise? (ein Auto)|Ich spare für ein Auto. / Ich spare auf ein Auto.|vpraep`);
SE('a2-2', `
c|ich / haben / ein / klein / Bruder|Ich habe einen kleinen Bruder.|adjein
c|mein / neu / Nachbarin / sein / nett|Meine neue Nachbarin ist nett.|adjein
q|Was für ein Haus haben deine Eltern? (groß)|Meine Eltern haben ein großes Haus. / Sie haben ein großes Haus.|adjein
f|Er hat ein neue Freundin.|Er hat eine neue Freundin.|adjein
f|Ich wohne mit einem nette Mann zusammen.|Ich wohne mit einem netten Mann zusammen.|adjein
r|Put alt in front of the noun: Das ist ein Foto.|Das ist ein altes Foto.|adjein`);
SE('a2-3', `
r|Join them with weil: Ich ziehe um. Die Wohnung ist zu klein.|Ich ziehe um, weil die Wohnung zu klein ist.|neben
r|Start with Ich finde, dass: Die Nachbarn sind nett.|Ich finde, dass die Nachbarn nett sind.|neben
q|Warum kommst du nicht? (ich muss arbeiten, use weil)|Ich komme nicht, weil ich arbeiten muss. / Ich kann nicht kommen, weil ich arbeiten muss.|neben
f|Ich bin müde, weil ich habe viel gearbeitet.|Ich bin müde, weil ich viel gearbeitet habe.|neben
f|Er sagt, dass er kommt morgen.|Er sagt, dass er morgen kommt.|neben
r|Use weil instead of denn: Ich bleibe zu Hause, denn ich bin krank.|Ich bleibe zu Hause, weil ich krank bin.|neben`);
SE('a2-4', `
c|ich / gehen / in / die Stadt|Ich gehe in die Stadt.|wechsel
c|das Auto / stehen / vor / das Haus|Das Auto steht vor dem Haus. / Vor dem Haus steht das Auto.|wechsel
q|Wohin gehst du? (das Kino)|Ich gehe ins Kino. / Ich gehe in das Kino.|wechsel
f|Ich bin in die Stadt. (You are there now.)|Ich bin in der Stadt.|wechsel
f|Ich lege das Buch auf dem Tisch.|Ich lege das Buch auf den Tisch.|wechsel
r|Say where it is now, with liegen: Ich lege das Ticket auf den Tisch.|Das Ticket liegt auf dem Tisch. / Jetzt liegt das Ticket auf dem Tisch. / Das Ticket liegt jetzt auf dem Tisch. / Es liegt auf dem Tisch. / Jetzt liegt es auf dem Tisch. / Es liegt jetzt auf dem Tisch.|wechsel`);
SE('a2-5', `
c|ich / sich freuen / auf / das Wochenende|Ich freue mich auf das Wochenende. / Ich freue mich aufs Wochenende.|reflex
r|Start with Heute: Ich fühle mich gut.|Heute fühle ich mich gut.|reflex
q|Wann trefft ihr euch? (um acht)|Wir treffen uns um acht. / Wir treffen uns um acht Uhr.|reflex
f|Wir treffen sich am Bahnhof.|Wir treffen uns am Bahnhof.|reflex
f|Ich wasche mich die Hände.|Ich wasche mir die Hände.|reflex
c|warum / du / sich ärgern / ?|Warum ärgerst du dich?|reflex`);
SE('a2-6', `
c|ich / sich interessieren / für / Musik|Ich interessiere mich für Musik.|vpraep
r|Ask a friend about the thing (auf den Bus): Ich warte auf den Bus.|Worauf wartest du?|vpraep
q|Woran denkst du? (der Urlaub)|Ich denke an den Urlaub.|vpraep
f|Ich warte für den Bus.|Ich warte auf den Bus.|vpraep
f|Worauf interessierst du dich?|Wofür interessierst du dich?|vpraep|sich interessieren always goes with für: wofür.
r|Ask a friend about the person (auf Emma): Ich warte auf Emma.|Auf wen wartest du?|vpraep|With people: preposition + wen or wem. Worauf is only for things.`);
SE('a2-7', `
r|Make it polite, with Könnten: Helfen Sie mir!|Könnten Sie mir bitte helfen? / Könnten Sie mir helfen? / Könnten Sie mir helfen, bitte?|konj
r|Make it polite, with Ich hätte gern: Ich will eine Antwort.|Ich hätte gern eine Antwort.|konj
c|ich / würde / gern / kommen|Ich würde gern kommen.|konj
f|Sehr geehrter Frau Weber,|Sehr geehrte Frau Weber, / Sehr geehrter Herr Weber,|mail
f|Könnten Sie schicken mir das Formular?|Könnten Sie mir das Formular schicken? / Könnten Sie mir bitte das Formular schicken? / Könnten Sie mir das Formular bitte schicken?|konj
r|Write the formal ending: Viele Grüße|Mit freundlichen Grüßen / Freundliche Grüße / Mit freundlichem Gruß|mail`);
SE('a2-8', `
c|ich / nehmen / der / frisch / Fisch|Ich nehme den frischen Fisch.|adjder
c|die / heiß / Suppe / schmecken / gut|Die heiße Suppe schmeckt gut.|adjder
q|Welchen Wein möchten Sie? (rot)|Ich möchte den roten Wein. / Ich nehme den roten Wein. / Ich möchte den roten. / Ich hätte gern den roten Wein. / Ich nehme den roten.|adjder
f|Ich möchte das vegetarischen Gericht.|Ich möchte das vegetarische Gericht.|adjder
f|Der kalten Kaffee schmeckt nicht.|Der kalte Kaffee schmeckt nicht.|adjder
r|Complain politely, starting with Leider: Die Suppe ist kalt.|Leider ist die Suppe kalt.|v2`);
SE('a2-9', `
r|Make it one sentence: Das ist der Mann. Er wohnt nebenan.|Das ist der Mann, der nebenan wohnt.|relativ
r|Make it one sentence: Das ist der Film. Ich habe ihn gesehen.|Das ist der Film, den ich gesehen habe.|relativ
r|Make it one sentence: Ich habe eine Freundin. Sie spricht Spanisch.|Ich habe eine Freundin, die Spanisch spricht.|relativ
f|Das ist der Kollege, der ich gut kenne.|Das ist der Kollege, den ich gut kenne.|relativ
f|Das ist das Kind, das spielt Gitarre.|Das ist das Kind, das Gitarre spielt.|relativ
c|ich / suchen / ein / nett / Mitbewohner|Ich suche einen netten Mitbewohner.|adjein`);
SE('a2-10', `
c|die Stadt / sein / laut / das Dorf (compare)|Die Stadt ist lauter als das Dorf.|vergl
r|Use the highest form, with am: Hier ist es ruhig.|Hier ist es am ruhigsten. / Am ruhigsten ist es hier.|vergl
q|Wo wohnst du lieber, in der Stadt oder auf dem Land? (die Stadt)|Ich wohne lieber in der Stadt. / Ich wohne lieber in der Stadt als auf dem Land.|vergl
f|Meine Wohnung ist mehr groß als deine.|Meine Wohnung ist größer als deine.|vergl
f|Das Haus ist am teuersten als die Wohnung.|Das Haus ist teurer als die Wohnung.|vergl
c|ich / finden / das Zimmer / schön / als / das Bad|Ich finde das Zimmer schöner als das Bad.|vergl`);
SE('a2-11', `
r|Put it in the past: Ich muss früh aufstehen.|Ich musste früh aufstehen.|praet
r|Join them with als: Ich war ein Kind. Ich wollte Arzt werden.|Als ich ein Kind war, wollte ich Arzt werden. / Ich wollte Arzt werden, als ich ein Kind war.|praet
q|Was wolltest du als Kind werden? (Pilot)|Ich wollte Pilot werden. / Als Kind wollte ich Pilot werden. / Ich wollte als Kind Pilot werden. / Als ich ein Kind war, wollte ich Pilot werden.|praet
f|Wenn ich fünf Jahre alt war, hatte ich einen Hund.|Als ich fünf Jahre alt war, hatte ich einen Hund.|praet
f|Wir könnten gestern nicht kommen.|Wir konnten gestern nicht kommen.|praet
r|Put it in the past: Hier gibt es einen Markt.|Hier gab es einen Markt.|praet`);
SE('a2-12', `
r|Start with Ich möchte wissen: Ist die Stelle noch frei?|Ich möchte wissen, ob die Stelle noch frei ist.|indir
r|Start with Können Sie mir sagen: Wann beginnt die Arbeit?|Können Sie mir sagen, wann die Arbeit beginnt?|indir
c|ich / sich bewerben / um / die Stelle|Ich bewerbe mich um die Stelle.|vpraep
f|Können Sie mir sagen, wo ist das Büro?|Können Sie mir sagen, wo das Büro ist?|indir
f|Ich weiß nicht, wenn er heute kommt. (You don't know whether.)|Ich weiß nicht, ob er heute kommt.|indir
r|Start with Wissen Sie: Wie lange dauert das Praktikum?|Wissen Sie, wie lange das Praktikum dauert?|indir`);
SE('a2-13', `
c|das Konzert / sein / an / der 3. Mai|Das Konzert ist am 3. Mai. / Das Konzert ist am dritten Mai. / Am 3. Mai ist das Konzert. / Am dritten Mai ist das Konzert.|datum
c|wir / gehen / durch / der Park|Wir gehen durch den Park.|akkpr
q|Wo ist das Theater? (gegenüber, das Museum)|Das Theater ist gegenüber dem Museum. / Es ist gegenüber dem Museum. / Das Theater ist gegenüber vom Museum. / Es ist gegenüber vom Museum.|dativ
f|Ich gehe ohne meinem Bruder ins Kino.|Ich gehe ohne meinen Bruder ins Kino.|akkpr
f|Die Ausstellung beginnt in Mai.|Die Ausstellung beginnt im Mai.|zeit
c|das Geschenk / sein / für / meine Schwester|Das Geschenk ist für meine Schwester.|akkpr`);
SE('a2-14', `
r|Start with Bevor: Die Gäste kommen. Ich räume auf.|Bevor die Gäste kommen, räume ich auf.|neben
r|Start with Wenn: Es regnet. Wir feiern drinnen.|Wenn es regnet, feiern wir drinnen.|neben
q|Was machst du, wenn du Geburtstag hast? (Freunde einladen)|Wenn ich Geburtstag habe, lade ich Freunde ein. / Ich lade Freunde ein, wenn ich Geburtstag habe. / Ich lade Freunde ein. / Dann lade ich Freunde ein.|trenn
f|Wir warten, bis alle Gäste sind da.|Wir warten, bis alle Gäste da sind.|neben
f|Ich lade dich zu meine Party ein.|Ich lade dich zu meiner Party ein.|dativ
c|können / du / eine Flasche Saft / mitbringen / ?|Kannst du eine Flasche Saft mitbringen?|trenn`);
SE('a2-15', `
c|ich / schenken / meine Mutter / ein Buch|Ich schenke meiner Mutter ein Buch. / Meiner Mutter schenke ich ein Buch.|geben
r|Use a pronoun for the person: Ich schenke meinem Bruder einen Ball.|Ich schenke ihm einen Ball.|datpron
r|Decline politely, starting with Leider: Ich kann nicht kommen.|Leider kann ich nicht kommen.|v2
f|Ich gebe mein Freund das Geld.|Ich gebe meinem Freund das Geld.|geben
f|Danke für der Einladung.|Danke für die Einladung.|akkpr
q|Was schenkst du deiner Schwester? (eine Kette)|Ich schenke ihr eine Kette. / Ich schenke meiner Schwester eine Kette. / Meiner Schwester schenke ich eine Kette.|geben`);
SE('a2-16', `
r|Say it as an unreal wish, starting with Wenn: Ich habe keine Zeit. Ich gehe nicht ins Kino.|Wenn ich Zeit hätte, würde ich ins Kino gehen.|konj
r|Give a tip, with Du solltest: den Film sehen|Du solltest den Film sehen.|konj
c|wir / könnten / zusammen / eine Serie / sehen|Wir könnten zusammen eine Serie sehen.|konj
f|Wenn ich reich bin, würde ich viel reisen.|Wenn ich reich wäre, würde ich viel reisen.|konj
f|An deiner Stelle ich würde warten.|An deiner Stelle würde ich warten. / Ich würde an deiner Stelle warten.|konj
q|Was würdest du gern machen? (nach Wien reisen)|Ich würde gern nach Wien reisen.|konj`);
SE('a2-17', `
r|Join them with trotzdem: Es regnet. Ich gehe raus.|Es regnet. Trotzdem gehe ich raus. / Es regnet, trotzdem gehe ich raus. / Es regnet. Ich gehe trotzdem raus.|konn
r|Start with Obwohl: Es regnet. Ich gehe raus.|Obwohl es regnet, gehe ich raus.|neben
c|ich / glauben / dass / er / recht / haben|Ich glaube, dass er recht hat.|neben
f|Meiner Meinung nach das ist falsch.|Meiner Meinung nach ist das falsch. / Das ist meiner Meinung nach falsch.|v2
f|Obwohl ich bin müde, lerne ich Deutsch.|Obwohl ich müde bin, lerne ich Deutsch.|neben
r|Use trotzdem instead of obwohl: Obwohl die Arbeit schwer ist, macht sie Spaß.|Die Arbeit ist schwer. Trotzdem macht sie Spaß. / Die Arbeit ist schwer, trotzdem macht sie Spaß. / Die Arbeit ist schwer. Sie macht trotzdem Spaß.|konn`);
SE('a2-18', `
r|Put it in the passive: Man macht den Kaffee frisch.|Der Kaffee wird frisch gemacht.|passiv
r|Use um ... zu: Ich lerne. Ich möchte die Prüfung bestehen.|Ich lerne, um die Prüfung zu bestehen. / Um die Prüfung zu bestehen, lerne ich.|umzu
c|die Briefe / werden / morgen / schicken (passive)|Die Briefe werden morgen geschickt. / Morgen werden die Briefe geschickt.|passiv
f|Ich gehe in den Supermarkt, um zu einkaufen.|Ich gehe in den Supermarkt, um einzukaufen.|umzu
f|Das Auto wird reparieren.|Das Auto wird repariert.|passiv
q|Wozu brauchst du das Handy? (Musik hören)|Ich brauche das Handy, um Musik zu hören. / Ich brauche es, um Musik zu hören.|umzu`);
