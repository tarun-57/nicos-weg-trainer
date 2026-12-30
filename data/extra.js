// Words from Goethe's official A2 list that the chapters did not cover. Added to the END of a chapter, so saved progress and audio positions stay valid.
// Always append here too: never insert or reorder.
CHAPTERS.forEach(c => c.n0 = c.words.length);
const MORE = (id, text) => { const c = CHAPTERS.find(x => x.id === id); text.trim().split('\n').forEach(l => { const r = l.split('|').map(x => x.trim()); c.words.push({ id: id + '-w' + c.words.length, de: r[0], pl: r[1], en: r[2], ex: r[3], exEn: r[4], extra: 1 }); }); };
MORE('a1-1', `
machen||to do, to make|Was machst du heute?|What are you doing today?
die Dame|Damen|lady|Die Dame kommt aus Wien.|The lady comes from Vienna.
der Satz|Sätze|sentence|Der Satz ist sehr lang.|The sentence is very long.`);
MORE('a1-2', `
schreiben||to write|Schreiben Sie hier Ihren Namen.|Write your name here.
bedeuten||to mean|Was bedeutet das Wort?|What does the word mean?
die Unterschrift|Unterschriften|signature|Hier fehlt Ihre Unterschrift.|Your signature is missing here.
fehlen||to be missing|Die Hausnummer fehlt.|The house number is missing.
der Ort|Orte|place, town|Der Ort ist sehr klein.|The place is very small.`);
MORE('a1-3', `
die Tasse|Tassen|cup|Ich möchte eine Tasse Tee.|I would like a cup of tea.
zahlen||to pay|Wir möchten bitte zahlen.|We would like to pay, please.
die Cafeteria|Cafeterias|cafeteria|Die Cafeteria ist heute offen.|The cafeteria is open today.`);
MORE('a1-4', `
die Insel|Inseln|island|Mallorca ist eine Insel.|Mallorca is an island.
das Schiff|Schiffe|ship|Das Schiff ist sehr groß.|The ship is very big.
der Tourist|Touristen|tourist (male)|Der Tourist war in Berlin.|The tourist was in Berlin.
die Landschaft|Landschaften|landscape|Die Landschaft ist schön.|The landscape is beautiful.`);
MORE('a1-5', `
die Sache|Sachen|thing, matter|Das sind meine Sachen.|Those are my things.
der Bleistift|Bleistifte|pencil|Hast du einen Bleistift?|Do you have a pencil?
der Zettel|Zettel|piece of paper, note|Wo ist der Zettel?|Where is the note?
die Schere|Scheren|scissors|Die Schere ist kaputt.|The scissors are broken.
die Geldbörse|Geldbörsen|purse, wallet|Meine Geldbörse ist schwarz.|My wallet is black.
der Drucker|Drucker|printer|Der Drucker ist neu.|The printer is new.
das Blatt|Blätter|sheet of paper; leaf|Ich brauche ein Blatt Papier.|I need a sheet of paper.`);
MORE('a1-6', `
das Erdgeschoss|Erdgeschosse|ground floor|Wir wohnen im Erdgeschoss.|We live on the ground floor.
die Dusche|Duschen|shower|Das Bad hat eine Dusche.|The bathroom has a shower.
das Stockwerk|Stockwerke|floor, storey|Das Haus hat fünf Stockwerke.|The house has five floors.
sitzen||to sit|Wir sitzen auf dem Balkon.|We're sitting on the balcony.
hängen||to hang|Das Bild hängt im Wohnzimmer.|The picture is hanging in the living room.`);
MORE('a1-7', `
anfangen||to start|Der Kurs fängt um neun Uhr an.|The course starts at nine o'clock.
aufhören||to stop|Ich höre um fünf Uhr auf.|I stop at five o'clock.
aufmachen||to open|Er macht das Fenster auf.|He opens the window.
zumachen||to close|Sie macht die Tür zu.|She closes the door.
anmachen||to switch on|Ich mache das Licht an.|I switch on the light.
ausmachen||to switch off|Mach bitte das Radio aus.|Please switch off the radio.
hören||to hear, listen|Am Abend höre ich Musik.|In the evening I listen to music.
ausgehen||to go out|Am Samstag gehen wir aus.|We're going out on Saturday.
ansehen||to look at, watch|Ich sehe mir den Film an.|I'm watching the film.`);
MORE('a1-8', `
abholen||to pick up|Kannst du mich um acht abholen?|Can you pick me up at eight?
vereinbaren||to arrange|Ich möchte einen Termin vereinbaren.|I would like to make an appointment.
der Anruf|Anrufe|phone call|Ich warte auf einen Anruf.|I'm waiting for a call.
auf Wiederhören||goodbye (on the phone)|Vielen Dank, auf Wiederhören!|Many thanks, goodbye!
telefonieren||to be on the phone|Sie telefoniert mit dem Chef.|She's on the phone with the boss.
die Notiz|Notizen|note|Ich mache mir eine Notiz.|I'm making a note.
klappen||to work out|Das klappt leider nicht.|Unfortunately that won't work out.`);
MORE('a1-9', `
die Chefin|Chefinnen|boss (female)|Meine Chefin ist sehr nett.|My boss is very nice.
die Kollegin|Kolleginnen|colleague (female)|Die Kollegin arbeitet im Büro.|The colleague works in the office.
der Schüler|Schüler|pupil|Der Schüler lernt Englisch.|The pupil is learning English.
die Rentnerin|Rentnerinnen|pensioner (female)|Meine Oma ist Rentnerin.|My grandma is a pensioner.
die Werkstatt|Werkstätten|workshop, garage|Das Auto ist in der Werkstatt.|The car is at the garage.
verkaufen||to sell|Er verkauft Autos.|He sells cars.
die Halle|Hallen|hall|Wir treffen uns in der Halle.|We're meeting in the hall.`);
MORE('a1-10', `
das Taxi|Taxis|taxi|Wir fahren mit dem Taxi.|We're going by taxi.
der Wagen|Wagen|car|Der Wagen steht vor der Tür.|The car is outside the door.
die Bibliothek|Bibliotheken|library|Ich gehe zur Bibliothek.|I'm going to the library.
das Schild|Schilder|sign|Auf dem Schild steht der Name.|The name is on the sign.
halten||to stop|Der Bus hält vor der Schule.|The bus stops in front of the school.
die Baustelle|Baustellen|building site, roadworks|Hier ist eine Baustelle.|There are roadworks here.
das Reisebüro|Reisebüros|travel agency|Das Reisebüro ist am Markt.|The travel agency is at the market square.`);
MORE('a1-11', `
grillen||to barbecue|Am Sonntag grillen wir im Park.|On Sunday we're having a barbecue in the park.
joggen||to jog|Sie joggt jeden Morgen.|She jogs every morning.
das Lied|Lieder|song|Ich mag das Lied.|I like the song.
das Klavier|Klaviere|piano|Mein Bruder spielt Klavier.|My brother plays the piano.
der Volleyball|Volleybälle|volleyball|Wir spielen gern Volleyball.|We like playing volleyball.
das Rätsel|Rätsel|puzzle, riddle|Ich mag Rätsel.|I like puzzles.
sammeln||to collect|Er sammelt alte Bücher.|He collects old books.`);
MORE('a1-12', `
die Portion|Portionen|portion|Eine Portion Reis, bitte.|A portion of rice, please.
die Menge|Mengen|amount|Die Menge ist zu klein.|The amount is too small.
der Rest|Reste|rest, remainder|Den Rest essen wir morgen.|We'll eat the rest tomorrow.
die Torte|Torten|cream cake|Die Torte ist für Emma.|The cake is for Emma.
anbieten||to offer|Darf ich Ihnen einen Kaffee anbieten?|May I offer you a coffee?`);
MORE('a1-13', `
das Gewitter|Gewitter|thunderstorm|Gestern gab es ein Gewitter.|There was a thunderstorm yesterday.
scheinen||to shine; to seem|Die Sonne hat den ganzen Tag geschienen.|The sun shone all day.
baden||to bathe, swim|Wir haben im See gebadet.|We swam in the lake.
verreisen||to go away (on a trip)|Sie sind letzte Woche verreist.|They went away last week.
der Vogel|Vögel|bird|Ich habe einen Vogel fotografiert.|I photographed a bird.
der Reiseführer|Reiseführer|travel guide|Ich habe einen Reiseführer gekauft.|I bought a travel guide.
packen||to pack|Hast du den Koffer gepackt?|Have you packed the suitcase?
übernachten||to stay overnight|Wir haben im Hotel übernachtet.|We stayed at a hotel.
sehen||to see|Hast du das Meer gesehen?|Did you see the sea?`);
MORE('a1-14', `
der Stiefel|Stiefel|boot|Welche Stiefel gefallen dir?|Which boots do you like?
die Mode|Moden|fashion|Ich interessiere mich für Mode.|I'm interested in fashion.
die Kette|Ketten|necklace, chain|Diese Kette steht dir gut.|This necklace suits you.
das Paar|Paare|pair; couple|Ich brauche ein Paar Schuhe.|I need a pair of shoes.`);
MORE('a1-15', `
die Ehefrau|Ehefrauen|wife|Er wohnt mit seiner Ehefrau in Ulm.|He lives with his wife in Ulm.
der Ehemann|Ehemänner|husband|Das ist mein Ehemann.|This is my husband.
der Besuch|Besuche|visit, visitors|Wir haben heute Besuch.|We have visitors today.
sterben||to die|Mein Großvater ist letztes Jahr gestorben.|My grandfather died last year.`);
MORE('a1-16', `
der Magen|Mägen|stomach|Mein Magen tut weh.|My stomach hurts.
das Training|Trainings|training|Das Training beginnt um sechs.|The training starts at six.
der Sportplatz|Sportplätze|sports ground|Wir laufen auf dem Sportplatz.|We run on the sports ground.
reiten||to ride (a horse)|Meine Tochter will reiten lernen.|My daughter wants to learn to ride.`);
MORE('a1-17', `
das Mittel|Mittel|remedy, means|Das Mittel hilft gegen Husten.|The remedy helps against coughs.
die Seife|Seifen|soap|Waschen Sie sich die Hände mit Seife!|Wash your hands with soap!
legen||to lay, put down|Legen Sie sich bitte ins Bett!|Please lie down in bed!`);
MORE('a1-18', `
der Text|Texte|text|Der Text ist leicht.|The text is easy.
die Seite|Seiten|page; side|Lesen Sie bitte Seite zehn.|Please read page ten.
wiederholen||to repeat|Können Sie das bitte wiederholen?|Can you repeat that, please?
aussprechen||to pronounce|Das Wort kann ich nicht aussprechen.|I can't pronounce that word.
versuchen||to try|Ich versuche es noch einmal.|I'll try again.
meinen||to mean, think|Was meinst du?|What do you think?
bitten||to ask (for), request|Ich bitte dich um Hilfe.|I'm asking you for help.
danken||to thank|Ich danke dir für alles.|I thank you for everything.
reden||to talk|Wir reden oft über die Heimat.|We often talk about home.`);
MORE('a2-0', `
das Projekt|Projekte|project|Das Projekt hat gestern begonnen.|The project began yesterday.
berichten||to report|Sie hat von ihrer Reise berichtet.|She talked about her trip.
nennen||to name, call|Nennen Sie bitte drei Beispiele.|Please name three examples.
beenden||to finish|Er hat die Schule beendet.|He finished school.
erreichen||to reach|Ich habe mein Ziel erreicht.|I've reached my goal.`);
MORE('a2-1', `
abschließen||to lock; to complete, sign|Schließ bitte die Tür ab.|Please lock the door.
prüfen||to check|Prüfen Sie bitte die Rechnung.|Please check the bill.
bestätigen||to confirm|Bitte bestätigen Sie die Überweisung.|Please confirm the transfer.`);
MORE('a2-2', `
der Jugendliche|Jugendlichen|teenager, young person|Viele Jugendliche wohnen bei den Eltern.|Many teenagers live with their parents.
merken||to notice|Ich habe nichts gemerkt.|I didn't notice anything.`);
MORE('a2-3', `
die Nachbarin|Nachbarinnen|neighbour (female)|Unsere Nachbarin ist sehr freundlich.|Our neighbour is very friendly.
die Situation|Situationen|situation|Die Situation ist schwierig.|The situation is difficult.
schimpfen||to scold, grumble|Er schimpft, weil es zu laut ist.|He's grumbling because it's too loud.
wecken||to wake (someone)|Bitte weck mich um sieben.|Please wake me at seven.
stellen||to put (upright)|Ich stelle das Glas auf den Tisch.|I'm putting the glass on the table.`);
MORE('a2-4', `
die Abfahrt|Abfahrten|departure|Die Abfahrt ist um acht Uhr.|Departure is at eight o'clock.
die Ankunft|Ankünfte|arrival|Die Ankunft in Köln ist um elf.|Arrival in Cologne is at eleven.
die Unterkunft|Unterkünfte|accommodation|Wir suchen noch eine Unterkunft.|We're still looking for accommodation.
buchen||to book|Ich habe das Zimmer online gebucht.|I booked the room online.
der Reifen|Reifen|tyre|Der Reifen ist kaputt.|The tyre is broken.
kontrollieren||to check, inspect|Er kontrolliert die Fahrkarten.|He's checking the tickets.`);
MORE('a2-5', `
unternehmen||to do (an activity)|Wollen wir am Samstag etwas unternehmen?|Shall we do something on Saturday?
die Disco|Discos|disco|Am Freitag gehen wir in die Disco.|On Friday we're going to the disco.`);
MORE('a2-6', `
das Interesse|Interessen|interest|Ich habe Interesse an dem Kurs.|I'm interested in the course.
der Wettbewerb|Wettbewerbe|competition|Sie hat den Wettbewerb gewonnen.|She won the competition.
der Workshop|Workshops|workshop (course)|Der Workshop dauert zwei Tage.|The workshop lasts two days.`);
MORE('a2-7', `
die Webseite|Webseiten|website|Die Webseite funktioniert nicht.|The website doesn't work.
der Link|Links|link|Klicken Sie bitte auf den Link.|Please click on the link.
das Tablet|Tablets|tablet (device)|Ich lese auf dem Tablet.|I read on the tablet.
das Paket|Pakete|parcel|Das Paket ist heute angekommen.|The parcel arrived today.
liefern||to deliver|Wann können Sie das Paket liefern?|When can you deliver the parcel?
die Information|Informationen|information|Ich brauche mehr Informationen.|I need more information.
surfen||to surf|Er surft oft im Internet.|He often surfs the internet.
chatten||to chat (online)|Sie chattet mit ihren Freunden.|She's chatting with her friends.`);
MORE('a2-8', `
der Tipp|Tipps|tip, advice|Das ist ein guter Tipp.|That's a good tip.`);
MORE('a2-9', `
die Partnerin|Partnerinnen|partner (female)|Das ist die Partnerin, die ich meine.|That's the partner I mean.
die Rose|Rosen|rose|Er hat mir eine Rose geschenkt.|He gave me a rose.`);
MORE('a2-10', `
renovieren||to renovate|Wir renovieren die Küche.|We're renovating the kitchen.
vergleichen||to compare|Vergleichen Sie die Preise!|Compare the prices!`);
MORE('a2-12', `
beraten||to advise|Sie berät die Kunden sehr gut.|She advises the customers very well.
begründen||to give reasons for|Können Sie das bitte begründen?|Can you give reasons for that, please?
die Kundin|Kundinnen|customer (female)|Die Kundin möchte wissen, ob es billiger geht.|The customer wants to know if it can be cheaper.`);
MORE('a2-13', `
die Ermäßigung|Ermäßigungen|discount, reduction|Gibt es eine Ermäßigung für Studenten?|Is there a discount for students?
das Festival|Festivals|festival|Das Festival ist im Juli.|The festival is in July.
die Messe|Messen|trade fair; mass|Die Messe ist im Oktober.|The trade fair is in October.
der Prospekt|Prospekte|brochure|Im Prospekt stehen alle Termine.|All the dates are in the brochure.
der Rundgang|Rundgänge|tour (on foot)|Der Rundgang beginnt am Dom.|The tour starts at the cathedral.`);
MORE('a2-16', `
der Titel|Titel|title|Wie ist der Titel von dem Film?|What's the title of the film?`);
MORE('a2-17', `
raten||to advise; to guess|Was rätst du mir?|What do you advise me to do?`);
