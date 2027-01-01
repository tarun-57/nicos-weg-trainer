// More practice in exam format. All texts are original.
// Ids starting with x are short versions for A1: same format as the exam, easier German. They do not count towards the A2 section points.
const MINI = 'Short version of the exam task. ';
EXAM.lesen.push(
{ id: 'xl2-1', part: 2, title: 'School board', task: MINI + 'Sie lesen die Informationstafel in einer Sprachschule. Wohin gehen Sie?',
  text: '**Raum 1** Deutsch A1 · Deutsch A2\n**Raum 2** Englisch · Spanisch\n**Büro** Anmeldung · Formulare · Informationen\n**Cafeteria** Kaffee · Tee · Wasser · Kuchen',
  items: [
    { q: 'Sie möchten einen Kaffee trinken.', o: ['Cafeteria', 'Büro', 'anderer Ort'], a: 0 },
    { q: 'Sie lernen Deutsch.', o: ['Raum 2', 'Raum 1', 'anderer Ort'], a: 1 },
    { q: 'Sie brauchen ein Formular.', o: ['Raum 1', 'Cafeteria', 'anderer Ort'], a: 2 },
    { q: 'Sie lernen Spanisch.', o: ['Raum 2', 'Büro', 'anderer Ort'], a: 0 }] },
{ id: 'xl4-1', part: 4, title: 'Matching short adverts', task: MINI + 'Welche Anzeige passt? Für eine Aufgabe gibt es keine Lösung: Wählen Sie X.',
  opts: ['a  Wohnung in Köln: zwei Zimmer, Küche, Bad und Balkon. 600 Euro.', 'b  Tisch und vier Stühle, sehr schön. Nur 50 Euro.', 'c  Café Sonne: Kaffee, Tee, Kuchen und Salat.', 'd  Deutschkurs für Anfänger. Kleine Gruppe, nette Lehrerin.', 'X  Keine Anzeige passt.'],
  items: [
    { q: 'Anna sucht einen Tisch.', a: 1 },
    { q: 'Herr Silva möchte Deutsch lernen.', a: 3 },
    { q: 'Tom braucht ein Fahrrad.', a: 4 },
    { q: 'Mia und Ben suchen eine Wohnung mit Balkon.', a: 0 }] },
{ id: 'xl3-1', part: 3, title: 'A short email', task: MINI + 'Sie lesen eine E-Mail. Wählen Sie die richtige Lösung.',
  text: 'Hallo Emma,\nwie geht es dir? Ich habe jetzt eine neue Wohnung in Bonn. Sie hat drei Zimmer und einen Balkon, aber keinen Garten. Die Küche ist klein.\nIch arbeite jetzt als Köchin in einem Hotel. Am Montag habe ich immer frei. Am Samstag muss ich leider arbeiten.\nHast du am Sonntag Zeit? Du kannst um drei Uhr zu mir kommen. Wir trinken Kaffee und essen Kuchen.\nLiebe Grüße\nLaura',
  items: [
    { q: 'Laura hat …', o: ['eine neue Wohnung.', 'einen Garten.', 'eine große Küche.'], a: 0 },
    { q: 'Laura arbeitet …', o: ['in einer Schule.', 'in einem Büro.', 'in einem Hotel.'], a: 2 },
    { q: 'Am Samstag …', o: ['hat Laura frei.', 'arbeitet Laura.', 'kommt Emma.'], a: 1 },
    { q: 'Laura möchte Emma … treffen.', o: ['am Montag', 'am Samstag', 'am Sonntag'], a: 2 }] },
{ id: 'xl1-1', part: 1, title: 'A short article', task: MINI + 'Sie lesen in einer Zeitung diesen Text. Wählen Sie die richtige Lösung.',
  text: '**Kochen mit Nachbarn**\nAnton Berg wohnt in Dresden und ist Koch. Jeden Montag ist sein Restaurant geschlossen. Dann kocht er zu Hause, aber nicht allein: Seine Nachbarn kommen und kochen mit ihm.\nMeistens sind zehn Personen in der Küche. „Meine Küche ist klein, aber das ist kein Problem“, sagt er. Die Nachbarn bringen Gemüse, Brot und Getränke mit. Geld möchte Anton nicht.\nSeine Nachbarin Frau Novak ist 82 Jahre alt. Sie kann nicht mehr lange stehen, aber sie mag die Abende sehr. „Ich esse nicht gern allein“, sagt sie.',
  items: [
    { q: 'Am Montag …', o: ['arbeitet Anton im Restaurant.', 'kocht Anton mit den Nachbarn.', 'isst Anton allein.'], a: 1 },
    { q: 'Die Nachbarn …', o: ['bringen Essen und Getränke mit.', 'bezahlen zehn Euro.', 'kochen im Restaurant.'], a: 0 },
    { q: 'Frau Novak …', o: ['ist Köchin.', 'kocht den ganzen Abend.', 'isst gern mit anderen.'], a: 2 }] },

{ id: 'l1-3', part: 1, title: 'Newspaper: a library on wheels', task: 'Sie lesen in einer Zeitung diesen Text. Wählen Sie die richtige Lösung.',
  text: '**Die Bibliothek auf drei Rädern**\nJeden Mittwoch freuen sich die Kinder in Altendorf, denn dann kommt Jonas Reuter mit seinem roten Lastenrad. Darin sind keine Pakete, sondern 150 Bücher. Die Kinder dürfen sie zwei Wochen behalten und müssen nichts bezahlen.\nJonas Reuter ist eigentlich Lehrer. Vor zwei Jahren hat die Bibliothek in Altendorf geschlossen, weil die Stadt kein Geld mehr hatte. „Viele Kinder konnten danach nicht mehr lesen, was sie wollten. Die nächste Bibliothek ist 20 Kilometer entfernt“, erzählt er. Zuerst wollte er einen alten Bus kaufen, aber der war zu teuer. Dann hat ihm eine Nachbarin ihr Lastenrad geschenkt.\nDie Bücher bekommt er von Familien und von einem Buchladen. Bei Regen steht das Rad in der Sporthalle, denn nass werden dürfen die Bücher nicht. Im Sommer liest Jonas den Kindern im Park auch Geschichten vor.\nFür das nächste Jahr hat er schon einen Plan: Er möchte auch ältere Menschen besuchen, die nicht mehr gut laufen können.',
  items: [
    { q: 'Die Kinder in Altendorf können …', o: ['Bücher kaufen.', 'Bücher kostenlos leihen.', 'Bücher verkaufen.'], a: 1 },
    { q: 'Die Bibliothek in Altendorf …', o: ['gibt es nicht mehr.', 'ist jetzt in einer Schule.', 'ist 20 Kilometer groß.'], a: 0 },
    { q: 'Das Lastenrad …', o: ['war sehr teuer.', 'gehört der Stadt.', 'war ein Geschenk.'], a: 2 },
    { q: 'Wenn es regnet, …', o: ['kommt Jonas nicht.', 'ist das Rad in der Sporthalle.', 'liest Jonas im Park vor.'], a: 1 },
    { q: 'Im nächsten Jahr möchte Jonas …', o: ['einen Bus kaufen.', 'eine neue Bibliothek bauen.', 'auch zu älteren Menschen fahren.'], a: 2 }] },
{ id: 'l2-3', part: 2, title: 'Town hall board', task: 'Sie lesen die Informationstafel im Rathaus. In welchen Stock gehen Sie?',
  text: '**4. Stock** Bürgermeisterin · Presse · Großer Saal\n**3. Stock** Schulen und Kindergärten · Sport und Vereine · Jugend\n**2. Stock** Wohnen und Bauen · Umwelt · Müll\n**1. Stock** Pässe und Ausweise · An- und Abmeldung · Führerschein\n**Erdgeschoss** Information · Kasse · Fundbüro · Café\n**Untergeschoss** Toiletten · Parkhaus',
  items: [
    { q: 'Sie sind umgezogen und möchten Ihre neue Adresse melden.', o: ['2. Stock', '1. Stock', 'anderer Stock'], a: 1 },
    { q: 'Sie suchen für Ihre Tochter einen Platz im Kindergarten.', o: ['3. Stock', '4. Stock', 'anderer Stock'], a: 0 },
    { q: 'Sie haben im Bus Ihren Schirm verloren.', o: ['1. Stock', 'Untergeschoss', 'anderer Stock'], a: 2 },
    { q: 'Ihr Pass ist nicht mehr gültig.', o: ['1. Stock', 'Erdgeschoss', 'anderer Stock'], a: 0 },
    { q: 'Sie möchten wissen, wann der Müll abgeholt wird.', o: ['3. Stock', '2. Stock', 'anderer Stock'], a: 1 }] },
{ id: 'l3-3', part: 3, title: 'Email: a new course', task: 'Sie lesen eine E-Mail. Wählen Sie die richtige Lösung.',
  text: 'Liebe Sofia,\ndanke für deine Nachricht! Es geht mir wieder gut. Ich war zwei Wochen krank, aber seit Montag arbeite ich wieder.\nStell dir vor: Ich mache jetzt einen Nähkurs! Meine Kollegin Ines hat ihn mir empfohlen. Der Kurs ist jeden Dienstagabend in der Volkshochschule. Am Anfang war es schwer, und meine erste Tasche sah schrecklich aus. Aber die Lehrerin hat viel Geduld. Jetzt nähe ich ein Kleid für meine Nichte. Sie wird im Oktober vier.\nEine eigene Nähmaschine habe ich noch nicht, weil Nähmaschinen so teuer sind. Im Kurs kann ich eine benutzen. Vielleicht finde ich bald eine gebrauchte.\nDu hast gefragt, ob wir im Herbst zusammen wegfahren. Sehr gern! Ans Meer möchte ich aber nicht, da ist es mir zu kalt. Wie wäre es mit einer Stadt, zum Beispiel Prag? Ich habe in der zweiten Oktoberwoche Urlaub.\nSchreib mir bald, dann suche ich ein Hotel.\nDeine Katrin',
  items: [
    { q: 'Katrin …', o: ['ist noch krank.', 'hat eine neue Arbeit.', 'ist wieder gesund.'], a: 2 },
    { q: 'Katrin kennt den Kurs …', o: ['von einer Kollegin.', 'aus der Zeitung.', 'von ihrer Nichte.'], a: 0 },
    { q: 'Katrin näht im Moment …', o: ['eine Tasche.', 'etwas für ein Kind.', 'ein Kleid für sich.'], a: 1 },
    { q: 'Katrin hat keine Nähmaschine, weil …', o: ['Nähmaschinen zu viel kosten.', 'sie keinen Platz hat.', 'sie nicht gern näht.'], a: 0 },
    { q: 'Im Herbst möchte Katrin …', o: ['ans Meer fahren.', 'zu Hause bleiben.', 'eine Stadt besuchen.'], a: 2 }] },
{ id: 'l4-3', part: 4, title: 'Matching adverts: leisure and home', task: 'Fünf Personen suchen im Internet nach Angeboten. Welche Anzeige passt? Für eine Aufgabe gibt es keine Lösung: Wählen Sie X.',
  opts: ['a  www.musik-fuer-alle.example · Gitarre, Klavier, Gesang. Unterricht für Erwachsene, auch bei Ihnen zu Hause.', 'b  www.hundepension-wiese.example · Urlaub ohne Hund? Wir passen auf ihn auf. Viel Platz, großer Garten.', 'c  www.moebel-zweimal.example · Gebrauchte Möbel kaufen und verkaufen. Wir holen sie auch ab.', 'd  www.fahrschule-blitz.example · Führerschein in vier Wochen. Theorie online, auch auf Englisch.', 'e  www.wandern-mit-karl.example · Jeden Sonntag Wandern in der Gruppe. Kostenlos, auch mit Hund.', 'f  www.reinigung-klar.example · Wir putzen Büros und Praxen, Mo–Fr ab 18 Uhr.', 'X  Keine Anzeige passt.'],
  items: [
    { q: 'Lea fliegt nach Spanien und kann ihren Hund nicht mitnehmen.', a: 1 },
    { q: 'Herr Braun sucht jemanden, der am Samstag seine Wohnung putzt.', a: 6 },
    { q: 'Nina ist neu in der Stadt und möchte am Wochenende Leute treffen und sich bewegen.', a: 4 },
    { q: 'Viktor zieht um und möchte sein altes Sofa verkaufen.', a: 2 },
    { q: 'Frau Aydin möchte ein Instrument lernen.', a: 0 }] });

EXAM.hoeren.push(
{ id: 'xh1-1', part: 1, plays: 2, title: 'Short messages', task: MINI + 'Sie hören vier kurze Texte. Sie hören jeden Text zweimal. Wählen Sie die richtige Lösung.',
  audio: [
    ['m', 'Hallo Emma, hier ist Max. Ich habe eine neue Telefonnummer. Sie ist null, eins, sieben, drei, vier, fünf. Bis bald!'],
    ['f', 'Guten Tag, mein Name ist Sofia Costa. Ich komme aus Portugal und wohne jetzt in Köln.'],
    ['m', 'Ich nehme eine Suppe und einen Tee, bitte. Kaffee trinke ich nicht.'],
    ['f', 'Gestern war ich in Berlin. Heute bin ich in Hamburg. Hamburg ist sehr schön!']],
  items: [
    { t: [0,0], q: 'Was ist neu?', o: ['Die Adresse.', 'Die Telefonnummer.', 'Der Name.'], a: 1 },
    { t: [1,1], q: 'Wo wohnt Sofia?', o: ['In Köln.', 'In Portugal.', 'In Berlin.'], a: 0 },
    { t: [2,2], q: 'Was trinkt der Mann?', o: ['Kaffee.', 'Wasser.', 'Tee.'], a: 2 },
    { t: [3,3], q: 'Wo ist die Frau heute?', o: ['In Berlin.', 'In Hamburg.', 'In Köln.'], a: 1 }] },
{ id: 'xh3-1', part: 3, plays: 1, title: 'Short dialogues', task: MINI + 'Sie hören drei kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie die richtige Lösung.',
  audio: [
    ['m', 'Ist das deine Tasche, Lea?'], ['f', 'Nein, meine Tasche ist blau. Die rote Tasche gehört Anna.'],
    ['f', 'Was machst du am Samstag?'], ['m', 'Am Samstag koche ich. Meine Eltern kommen. Und du?'], ['f', 'Ich kaufe ein.'],
    ['m', 'Wie ist deine neue Wohnung?'], ['f', 'Sie ist klein, aber sie hat einen Balkon. Und sie ist nicht teuer.']],
  items: [
    { t: [0,1], q: 'Wie ist Leas Tasche?', o: ['Rot.', 'Blau.', 'Grün.'], a: 1 },
    { t: [2,4], q: 'Was macht der Mann am Samstag?', o: ['Er kauft ein.', 'Er arbeitet.', 'Er kocht.'], a: 2 },
    { t: [5,6], q: 'Wie ist die Wohnung?', o: ['Klein, mit Balkon.', 'Groß und teuer.', 'Groß, mit Garten.'], a: 0 }] },
{ id: 'xh2-1', part: 2, plays: 1, title: "Paul's week", task: MINI + 'Sie hören ein Gespräch. Sie hören den Text einmal. Was macht Paul an welchem Tag? Jede Lösung passt nur einmal.',
  audio: [
    ['f', 'Hallo Paul! Hast du am Montag Zeit?'],
    ['m', 'Am Montag muss ich leider arbeiten.'],
    ['f', 'Und am Dienstag? Wir können ins Kino gehen.'],
    ['m', 'Am Dienstag habe ich einen Termin. Ich muss zum Arzt.'],
    ['f', 'Gehst du am Mittwoch einkaufen?'],
    ['m', 'Nein, am Mittwoch koche ich mit Tom.'],
    ['f', 'Hm. Und am Donnerstag?'],
    ['m', 'Am Donnerstag spiele ich Fußball. Aber am Freitag habe ich Zeit!']],
  opts: ['ins Kino gehen', 'arbeiten', 'kochen', 'zum Arzt gehen', 'einkaufen', 'Fußball spielen'],
  items: [{ q: 'Montag', a: 1 }, { q: 'Dienstag', a: 3 }, { q: 'Mittwoch', a: 2 }, { q: 'Donnerstag', a: 5 }] },
{ id: 'xh4-1', part: 4, plays: 2, title: 'A short interview', task: MINI + 'Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie Ja oder Nein.',
  audio: [
    ['f', 'Hallo Herr Santos! Sie waren im Urlaub. Wohin sind Sie gefahren?'],
    ['m', 'Ich bin mit dem Zug nach Österreich gefahren. Ich war eine Woche in Wien.'],
    ['f', 'Wie war das Wetter?'],
    ['m', 'Leider nicht so gut. Es hat viel geregnet. Aber ich habe viele Museen gesehen.'],
    ['f', 'Und was haben Sie gegessen?'],
    ['m', 'Jeden Tag Kuchen! Der Kuchen in Wien ist sehr gut.']],
  items: [
    { q: 'Herr Santos ist mit dem Auto gefahren.', o: ['Ja', 'Nein'], a: 1 },
    { q: 'Er war sieben Tage in Wien.', o: ['Ja', 'Nein'], a: 0 },
    { q: 'Das Wetter war sehr gut.', o: ['Ja', 'Nein'], a: 1 },
    { q: 'Er hat viel Kuchen gegessen.', o: ['Ja', 'Nein'], a: 0 }] },

{ id: 'h1-3', part: 1, plays: 2, title: 'Five more messages', task: 'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie die richtige Lösung.',
  audio: [
    ['f', 'Sehr geehrte Fahrgäste, wegen Bauarbeiten hält die Linie sechs heute nicht am Rathaus. Bitte steigen Sie am Marktplatz aus und gehen Sie fünf Minuten zu Fuß.'],
    ['m', 'Hallo Frau Peters, hier ist Martin Wolf von der Firma Lang. Unser Gespräch am Donnerstag müssen wir leider verschieben. Passt es Ihnen am Freitag um zehn? Bitte rufen Sie mich zurück.'],
    ['f', 'Guten Morgen! In den Bergen schneit es heute den ganzen Tag. Im Norden bleibt es trocken, aber es wird sehr windig.'],
    ['m', 'Hi Nina, ich bin es, Oskar. Ich stehe vor deiner Tür, aber du bist nicht da. Ich habe dein Buch dabei. Ich gebe es einfach deinem Nachbarn, okay?'],
    ['f', 'Liebe Gäste, unser Schwimmbad schließt in einer halben Stunde. Bitte vergessen Sie nicht, den Schlüssel an der Kasse abzugeben. Morgen öffnen wir wieder um sieben Uhr.']],
  items: [
    { t: [0,0], q: 'Wo sollen die Fahrgäste aussteigen?', o: ['Am Rathaus.', 'Am Bahnhof.', 'Am Marktplatz.'], a: 2 },
    { t: [1,1], q: 'Was möchte Herr Wolf?', o: ['Einen neuen Termin.', 'Eine neue Stelle.', 'Eine Rechnung.'], a: 0 },
    { t: [2,2], q: 'Wie wird das Wetter im Norden?', o: ['Es schneit.', 'Es ist windig.', 'Es regnet.'], a: 1 },
    { t: [3,3], q: 'Wo ist das Buch später?', o: ['Beim Nachbarn.', 'Vor der Tür.', 'Bei Oskar.'], a: 0 },
    { t: [4,4], q: 'Was sollen die Gäste tun?', o: ['Um sieben Uhr gehen.', 'An der Kasse bezahlen.', 'Den Schlüssel abgeben.'], a: 2 }] },
{ id: 'h2-3', part: 2, plays: 1, title: 'Who does what in the office?', task: 'Sie hören ein Gespräch. Sie hören den Text einmal. Wer macht was für das Sommerfest? Jede Lösung passt nur einmal.',
  audio: [
    ['m', 'So, Frau Kern, nächste Woche ist unser Sommerfest. Wer macht denn was?'],
    ['f', 'Also, Herr Maier wollte grillen, aber er hat sich am Arm verletzt. Er schreibt jetzt die Einladungen.'],
    ['m', 'Oh, der Arme. Und wer grillt dann?'],
    ['f', 'Das macht Frau Yilmaz. Sie grillt zu Hause auch immer.'],
    ['m', 'Schön. Und die Getränke? Kauft die wieder Herr Otto?'],
    ['f', 'Nein, die Getränke bringt diesmal eine Firma. Herr Otto macht die Musik.'],
    ['m', 'Sehr gut. Und die neue Kollegin, Frau Sander?'],
    ['f', 'Sie hat gefragt, ob sie Fotos machen darf. Das ist eine gute Idee.'],
    ['m', 'Ja, sehr schön. Und was macht der Chef?'],
    ['f', 'Der Chef räumt am Ende auf! Das hat er versprochen.']],
  opts: ['grillen', 'Getränke kaufen', 'Musik machen', 'Einladungen schreiben', 'Salat machen', 'aufräumen', 'Fotos machen', 'Tische holen', 'Spiele organisieren'],
  items: [{ q: 'Herr Maier', a: 3 }, { q: 'Frau Yilmaz', a: 0 }, { q: 'Herr Otto', a: 2 }, { q: 'Frau Sander', a: 6 }, { q: 'der Chef', a: 5 }] },
{ id: 'h3-3', part: 3, plays: 1, title: 'Five more dialogues', task: 'Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie die richtige Lösung.',
  audio: [
    ['f', 'Guten Tag, ich habe gestern bei Ihnen diese Schuhe gekauft.'], ['m', 'Ja, und? Gibt es ein Problem?'], ['f', 'Sie sind mir zu klein. Haben Sie sie auch eine Nummer größer?'], ['m', 'Einen Moment, ich sehe nach.'],
    ['m', 'Fahren wir mit dem Auto in die Stadt?'], ['f', 'Nein, da finden wir keinen Parkplatz. Und für das Rad ist es zu kalt.'], ['m', 'Dann nehmen wir die Straßenbahn.'], ['f', 'Ja, gut.'],
    ['f', 'Was hat der Arzt gesagt? Musst du im Bett bleiben?'], ['m', 'Nein, zum Glück nicht. Aber ich soll viel trinken und keinen Sport machen.'],
    ['m', 'Hast du schon etwas für das Abendessen?'], ['f', 'Ich wollte Nudeln machen, aber wir haben keine Tomaten mehr.'], ['m', 'Dann mache ich uns eine Kartoffelsuppe.'], ['f', 'Oh ja, die schmeckt mir immer.'],
    ['f', 'Wie war das Konzert am Samstag?'], ['m', 'Die Musik war toll, aber es war sehr laut. Und die Karten waren teuer.'], ['f', 'Gehst du wieder hin?'], ['m', 'Auf jeden Fall!']],
  items: [
    { t: [0,3], q: 'Was möchte die Frau?', o: ['Größere Schuhe.', 'Das Geld zurück.', 'Andere Farben.'], a: 0 },
    { t: [4,7], q: 'Wie fahren sie in die Stadt?', o: ['Mit dem Auto.', 'Mit dem Rad.', 'Mit der Straßenbahn.'], a: 2 },
    { t: [8,9], q: 'Was soll der Mann tun?', o: ['Im Bett bleiben.', 'Viel trinken.', 'Sport machen.'], a: 1 },
    { t: [10,13], q: 'Was essen sie heute?', o: ['Suppe.', 'Nudeln.', 'Tomatensalat.'], a: 0 },
    { t: [14,17], q: 'Wie findet der Mann das Konzert?', o: ['Langweilig.', 'Zu kurz.', 'Gut.'], a: 2 }] },
{ id: 'h4-3', part: 4, plays: 2, title: 'Interview: living on a boat', task: 'Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie Ja oder Nein.',
  audio: [
    ['f', 'Heute spreche ich mit Finn Jessen. Er wohnt auf einem Boot in Hamburg. Herr Jessen, wie sind Sie auf diese Idee gekommen?'],
    ['m', 'Ich habe lange eine Wohnung gesucht, aber alles war zu teuer. Dann hat mir ein Freund sein altes Boot verkauft.'],
    ['f', 'Konnten Sie sofort einziehen?'],
    ['m', 'Nein, zuerst musste ich viel reparieren. Das hat fast ein Jahr gedauert. Mein Vater hat mir geholfen, er ist Tischler.'],
    ['f', 'Ist es im Winter nicht sehr kalt?'],
    ['m', 'Das fragen alle! Nein, ich habe einen guten Ofen. Im Winter ist es sogar besonders gemütlich.'],
    ['f', 'Und was ist nicht so schön?'],
    ['m', 'Der Platz. Ich habe zum Beispiel nur wenige Bücher, und meine Winterkleidung liegt bei meinen Eltern.'],
    ['f', 'Möchten Sie irgendwann wieder in einer Wohnung leben?'],
    ['m', 'Im Moment nicht. Aber wenn ich einmal Kinder habe, vielleicht schon.']],
  items: [
    { q: 'Finn Jessen hat das Boot von einem Freund gekauft.', o: ['Ja', 'Nein'], a: 0 },
    { q: 'Er konnte sofort auf dem Boot wohnen.', o: ['Ja', 'Nein'], a: 1 },
    { q: 'Im Winter findet er es auf dem Boot zu kalt.', o: ['Ja', 'Nein'], a: 1 },
    { q: 'Er hat auf dem Boot nicht viel Platz.', o: ['Ja', 'Nein'], a: 0 },
    { q: 'Er sucht jetzt eine Wohnung.', o: ['Ja', 'Nein'], a: 1 }] });

EXAM.schreiben.push(
  { id: 'w1-8', part: 1, title: 'Getting well soon', sit: 'Ihre Freundin Nora ist krank. Schreiben Sie Nora eine SMS.', pts: ['Fragen Sie, wie es ihr geht.', 'Bieten Sie Hilfe an.', 'Schreiben Sie, wann Sie sie besuchen können.'],
    model: 'Liebe Nora, wie geht es dir heute? Hast du noch Fieber? Ich kann für dich einkaufen oder dir eine Suppe kochen. Morgen um fünf kann ich dich besuchen. Gute Besserung!' },
  { id: 'w1-9', part: 1, title: 'A lost item', sit: 'Sie waren gestern bei Ihrem Freund Emil. Sie haben dort Ihre Jacke vergessen. Schreiben Sie Emil eine SMS.', pts: ['Bedanken Sie sich für den Abend.', 'Beschreiben Sie die Jacke.', 'Fragen Sie, wann Sie sie abholen können.'],
    model: 'Hallo Emil, vielen Dank für den schönen Abend! Ich habe meine Jacke bei dir vergessen. Sie ist blau und hat eine Kapuze. Wann kann ich sie abholen? Viele Grüße' },
  { id: 'w1-10', part: 1, title: 'A trip on Sunday', sit: 'Sie möchten am Sonntag einen Ausflug machen. Schreiben Sie Ihrer Freundin Klara eine SMS.', pts: ['Schreiben Sie, wohin Sie fahren möchten.', 'Fragen Sie Klara, ob sie mitkommt.', 'Schreiben Sie, was sie mitbringen soll.'],
    model: 'Hallo Klara, am Sonntag möchte ich an den See fahren. Hast du Lust mitzukommen? Der Zug fährt um zehn Uhr. Bring bitte Essen und ein Handtuch mit. Liebe Grüße' },
  { id: 'w2-8', part: 2, title: 'Asking about a course', sit: 'Sie möchten einen Computerkurs an der Volkshochschule machen. Schreiben Sie der Leiterin, Frau Albers, eine E-Mail.', pts: ['Schreiben Sie, warum Sie den Kurs machen möchten.', 'Fragen Sie nach den Kurszeiten.', 'Fragen Sie, wie Sie sich anmelden können.'],
    model: 'Sehr geehrte Frau Albers,\nich interessiere mich für Ihren Computerkurs, weil ich bei der Arbeit viele E-Mails schreiben muss. Können Sie mir bitte sagen, wann der Kurs stattfindet? Und wie kann ich mich anmelden?\nMit freundlichen Grüßen\nLena Kaya' },
  { id: 'w2-9', part: 2, title: 'Asking for a day off', sit: 'Sie brauchen am Freitag einen freien Tag. Schreiben Sie Ihrem Chef, Herrn Lindner, eine E-Mail.', pts: ['Bitten Sie um einen freien Tag.', 'Schreiben Sie, warum Sie frei brauchen.', 'Schreiben Sie, wer Ihre Arbeit macht.'],
    model: 'Sehr geehrter Herr Lindner,\nkönnte ich am Freitag bitte frei haben? Ich ziehe an diesem Tag um und muss die neue Wohnung übernehmen. Meine Kollegin Frau Demir kann meine Arbeit machen. Vielen Dank im Voraus.\nMit freundlichen Grüßen\nLena Kaya' },
  { id: 'w2-10', part: 2, title: 'Noise from the neighbour', sit: 'Ihr Nachbar, Herr Pohl, hört abends oft laute Musik. Schreiben Sie ihm eine E-Mail.', pts: ['Beschreiben Sie das Problem.', 'Schreiben Sie, warum das für Sie schwierig ist.', 'Machen Sie einen Vorschlag.'],
    model: 'Sehr geehrter Herr Pohl,\nleider höre ich abends oft Ihre Musik. Sie ist sehr laut. Ich kann nicht schlafen und muss um fünf Uhr aufstehen. Könnten Sie die Musik bitte nach 22 Uhr leiser machen?\nMit freundlichen Grüßen\nLena Kaya' });

Object.assign(NEED, { 'xl2-1': 4, 'xh1-1': 5, 'xl4-1': 7, 'xh3-1': 8, 'xh2-1': 9, 'xl3-1': 10, 'xl1-1': 12, 'xh4-1': 14,
  'l2-3': 17, 'h1-3': 19, 'h2-3': 20, 'h3-3': 25, 'l4-3': 30, 'l1-3': 32, 'h4-3': 35, 'l3-3': 37,
  'w1-8': 22, 'w1-9': 24, 'w1-10': 26, 'w2-8': 33, 'w2-9': 29, 'w2-10': 31 });
