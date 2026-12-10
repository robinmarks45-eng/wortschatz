const GRAMMAR = {
A1: `
<h3>Artikel &amp; Genus erkennen</h3>
<p>Lernen Sie jedes Nomen <b>mit Artikel und Plural</b>. Farben in dieser App: <b class="g-der">der</b> · <b class="g-die">die</b> · <b class="g-das">das</b>. Faustregeln (mit Ausnahmen):</p>
<table><tr><th class="g-der">der</th><td>Tage, Monate, Jahreszeiten, Himmelsrichtungen; -er (Personen/Geräte: der Lehrer, der Computer), -ling, -ismus, -or</td></tr>
<tr><th class="g-die">die</th><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ur, -ie, -enz; die meisten Nomen auf -e (die Lampe); weibliche Personen (-in)</td></tr>
<tr><th class="g-das">das</th><td>-chen, -lein (Verkleinerung), -ment, -um, -o; Infinitive als Nomen (das Essen); die meisten Metalle</td></tr></table>
<p>Komposita: Das <b>letzte</b> Wort bestimmt den Artikel: der Apfel + der Saft → <b class="g-der">der</b> Apfelsaft; das Haus + die Tür → <b class="g-die">die</b> Haustür.</p>
<h3>Kasus: Nominativ &amp; Akkusativ (A1), Dativ (ab A1.2)</h3>
<table><tr><th></th><th class="g-der">mask.</th><th class="g-das">neutr.</th><th class="g-die">fem.</th><th>Plural</th></tr>
<tr><th>Nom</th><td>der / ein</td><td>das / ein</td><td>die / eine</td><td>die / –</td></tr>
<tr><th>Akk</th><td><b>den / einen</b></td><td>das / ein</td><td>die / eine</td><td>die / –</td></tr>
<tr><th>Dat</th><td>dem / einem</td><td>dem / einem</td><td>der / einer</td><td>den / – (+n)</td></tr></table>
<p>Nur das <b>Maskulinum</b> ändert sich im Akkusativ. Negation: kein/keine/keinen wie ein/eine/einen.</p>
<h3>Verben im Präsens</h3>
<table><tr><th></th><th>regelmäßig (wohnen)</th><th>e → i (sprechen)</th><th>a → ä (fahren)</th><th>sein</th><th>haben</th></tr>
<tr><td>ich</td><td>wohne</td><td>spreche</td><td>fahre</td><td>bin</td><td>habe</td></tr>
<tr><td>du</td><td>wohnst</td><td>sprichst</td><td>fährst</td><td>bist</td><td>hast</td></tr>
<tr><td>er/sie/es</td><td>wohnt</td><td>spricht</td><td>fährt</td><td>ist</td><td>hat</td></tr>
<tr><td>wir</td><td>wohnen</td><td>sprechen</td><td>fahren</td><td>sind</td><td>haben</td></tr>
<tr><td>ihr</td><td>wohnt</td><td>sprecht</td><td>fahrt</td><td>seid</td><td>habt</td></tr>
<tr><td>sie/Sie</td><td>wohnen</td><td>sprechen</td><td>fahren</td><td>sind</td><td>haben</td></tr></table>
<p>Stamm auf -t/-d: du arbeit<b>e</b>st, er arbeit<b>e</b>t. Stamm auf -s/-ß/-z: du heißt, du tanzt.</p>
<h3>Satzbau</h3>
<ul><li><b>Verb auf Position 2:</b> Ich <u>wohne</u> in Yangon. / Heute <u>wohne</u> ich in Bangkok.</li>
<li><b>W-Frage:</b> Wo <u>wohnen</u> Sie? · <b>Ja/Nein-Frage:</b> <u>Wohnen</u> Sie in Berlin?</li>
<li><b>Trennbare Verben:</b> Ich <u>stehe</u> um 6 Uhr <u>auf</u>. (auf-, an-, ab-, ein-, mit-, vor-, zu-, aus-, fern-, zurück-)</li>
<li><b>Modalverben:</b> Ich <u>muss</u> heute <u>arbeiten</u>. (können, müssen, wollen, dürfen, sollen, möchten) – Infinitiv am Ende.</li>
<li><b>Satzklammer Perfekt:</b> Ich <u>habe</u> Deutsch <u>gelernt</u>. Bewegung/Zustandswechsel mit <b>sein</b>: Ich <u>bin</u> nach Bangkok <u>gefahren</u>.</li></ul>
<h3>Wichtige A1-Präpositionen</h3>
<p><b>Zeit:</b> am Montag, um 8 Uhr, im Mai, von … bis, seit (+Dat.). <b>Ort:</b> in, an, auf, bei, neben. <b>Richtung:</b> nach Deutschland / nach Hause, zu (+Dat.) zum Arzt, in die Stadt.</p>
<h3>Possessivartikel</h3>
<p>mein, dein, sein, ihr, unser, euer, ihr/Ihr – Endungen wie <i>ein</i>: mein<b>en</b> Bruder (Akk.), mein<b>e</b> Schwester.</p>
<h3>Imperativ (Aufforderung)</h3>
<table><tr><th>Sie</th><td>Kommen <b>Sie</b> bitte! · Machen Sie das Fenster auf!</td></tr>
<tr><th>du</th><td>Komm! · Mach das Fenster auf! (du-Form ohne <b>-st</b> und ohne <i>du</i>) · e→i bleibt: <b>Nimm</b>! <b>Lies</b>! <b>Iss</b>! – aber a→ä nicht: <b>Fahr</b>! <b>Schlaf</b>!</td></tr>
<tr><th>ihr</th><td>Kommt! · Macht das Fenster auf!</td></tr>
<tr><th>sein</th><td>Sei ruhig! · Seid leise! · Seien Sie bitte pünktlich!</td></tr></table>
<p>Höflicher mit <b>bitte, doch, mal</b>: Komm doch mal vorbei! · Gib mir bitte mal das Salz!</p>
<h3>Fragen</h3>
<table><tr><th>W-Frage</th><td>Wer? Was? Wo? Woher? Wohin? Wann? Wie? Wie viel(e)? Wie lange? Warum? Welcher/welche/welches? – Verb auf Position 2: <u>Woher kommen</u> Sie?</td></tr>
<tr><th>Ja/Nein</th><td>Verb auf Position 1: <u>Kommen</u> Sie aus Myanmar? – Ja. / Nein. · Negative Frage → <b>doch</b>: Kommst du nicht? – <b>Doch</b>, ich komme!</td></tr></table>
<h3>Negation: nicht · kein · nie</h3>
<ul><li><b>kein</b> verneint Nomen mit <i>ein</i> oder ohne Artikel: Ich habe <b>kein</b> Auto / <b>keine</b> Zeit / <b>keinen</b> Hunger.</li>
<li><b>nicht</b> verneint Verben, Adjektive, Nomen mit bestimmtem Artikel: Ich komme <b>nicht</b>. Das ist <b>nicht</b> teuer. Das ist <b>nicht</b> mein Buch.</li>
<li>Position: <b>nicht</b> meist am Ende oder vor dem Teil, den es verneint: Ich rufe dich heute <b>nicht</b> an. Ich fahre <b>nicht</b> nach Berlin.</li>
<li>nie (never) · niemand (nobody) · nichts (nothing) · nirgends (nowhere)</li></ul>
<h3>Pluralformen</h3>
<table><tr><th>-e / ¨-e</th><td>der Tisch → die Tisch<b>e</b>; der Stuhl → die St<b>ü</b>hl<b>e</b></td></tr>
<tr><th>-(e)n</th><td>die Lampe → die Lampe<b>n</b>; die Frau → die Frau<b>en</b>; die Lehrerin → die Lehrerin<b>nen</b> (fast alle Feminina)</td></tr>
<tr><th>-er / ¨-er</th><td>das Kind → die Kind<b>er</b>; das Buch → die B<b>ü</b>ch<b>er</b></td></tr>
<tr><th>– / ¨</th><td>der Lehrer → die Lehrer; die Mutter → die M<b>ü</b>tter (Nomen auf -er, -el, -en, -chen)</td></tr>
<tr><th>-s</th><td>das Auto → die Auto<b>s</b>; das Handy → die Handy<b>s</b> (Fremdwörter, Wörter auf Vokal)</td></tr></table>
<p>Plural-Artikel ist immer <b>die</b>. Dativ Plural: + <b>n</b> (mit den Kinder<b>n</b>), außer bei -s und -n.</p>
<h3>Modalverben – Formen</h3>
<table><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th><th>möchten</th></tr>
<tr><th>ich</th><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><th>du</th><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td><td>möchtest</td></tr>
<tr><th>er/sie</th><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
<tr><th>wir/sie/Sie</th><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr></table>
<p>ich- und er-Form sind gleich (ohne -t). Bedeutung: können = Fähigkeit/Möglichkeit · müssen = Pflicht · dürfen = Erlaubnis (<b>nicht dürfen</b> = Verbot) · sollen = Auftrag eines anderen · wollen = fester Wille · möchten = höflicher Wunsch. <b>nicht müssen</b> = nicht nötig (≠ must not!).</p>
<h3>Zeit: Uhrzeit, Tage, Datum</h3>
<ul><li><b>um</b> + Uhrzeit: um 8 Uhr · <b>am</b> + Tag/Tageszeit/Datum: am Montag, am Abend, am 3. Mai · <b>im</b> + Monat/Jahreszeit: im Juli, im Winter · Jahr ohne Präposition: 2026 (oder: im Jahr 2026)</li>
<li><b>von … bis</b>: von 9 bis 17 Uhr · <b>ab</b>: ab Montag · <b>vor</b>/<b>nach</b> + Dativ: vor dem Essen, nach der Arbeit</li>
<li>Inoffizielle Uhrzeit: Viertel nach drei (3:15) · halb vier (3:30!) · Viertel vor vier (3:45) · fünf vor/nach halb …</li>
<li>Ordinalzahlen: der erste, zweite, <b>dritte</b>, vierte … neunzehnte (-te), ab 20: zwanzig<b>ste</b>. Datum: Heute ist <b>der</b> erste Mai. – Ich habe <b>am</b> ersten Mai Geburtstag. Geschrieben: am 1. Mai.</li></ul>
<h3>welcher? – dieser</h3>
<p>Endungen wie der bestimmte Artikel: welch<b>er</b>/dies<b>er</b> (der), welch<b>es</b>/dies<b>es</b> (das), welch<b>e</b>/dies<b>e</b> (die, Plural); Akk. mask.: welch<b>en</b>/dies<b>en</b>. – <i>Welchen</i> Pullover nimmst du? – <i>Diesen</i> hier.</p>

<h3>Mengen &amp; Verpackungen</h3>
<p>Ohne „of“: <i>ein Kilo Äpfel, eine Packung Milch, eine Flasche Wasser, ein Glas Wein, zwei Liter Saft</i>. Maßeinheiten im Plural oft unverändert: <i>zwei Kilo, drei Liter</i>.</p>`,
A2: `
<h3>Dativ – Verben &amp; Präpositionen</h3>
<p><b>Dativ-Verben:</b> helfen, danken, gefallen, gehören, gratulieren, passen, schmecken, antworten, fehlen, wehtun. → <i>Das Essen schmeckt <b>mir</b>.</i></p>
<p><b>Immer Dativ:</b> aus, bei, mit, nach, seit, von, zu, gegenüber. <b>Immer Akkusativ:</b> durch, für, gegen, ohne, um, bis.</p>
<p><b>Wechselpräpositionen</b> (an, auf, hinter, in, neben, über, unter, vor, zwischen): <b>Wo?</b> → Dativ (Das Buch liegt auf <b>dem</b> Tisch) · <b>Wohin?</b> → Akkusativ (Ich lege das Buch auf <b>den</b> Tisch). Verbpaare: liegen/legen, stehen/stellen, sitzen/setzen, hängen/hängen.</p>
<h3>Personalpronomen</h3>
<table><tr><th>Nom</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie/Sie</td></tr>
<tr><th>Akk</th><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie/Sie</td></tr>
<tr><th>Dat</th><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen/Ihnen</td></tr></table>
<h3>Perfekt &amp; Präteritum</h3>
<p>Partizip II: regelmäßig <b>ge-…-t</b> (gemacht), unregelmäßig <b>ge-…-en</b> (gefahren), trennbar <b>an-ge-rufen</b>, ohne ge- bei be-/ver-/er-/ent-/zer-/ge- und -ieren (verstanden, telefoniert).</p>
<p>Präteritum im Alltag vor allem: war, hatte, wurde, konnte, musste, wollte, durfte, sollte, gab (es gab).</p>
<h3>Nebensätze – Verb am Ende</h3>
<p><b>weil, dass, wenn, ob, als</b> + W-Wörter: <i>Ich lerne Deutsch, <b>weil</b> ich in Deutschland arbeiten <u>möchte</u>.</i> Nebensatz zuerst → Verb-Verb: <i>Wenn ich Zeit <u>habe</u>, <u>lese</u> ich.</i></p>
<p><b>Hauptsatz-Konnektoren</b> (Position 0): und, oder, aber, denn, sondern. <b>Adverbien</b> (Position 1, Inversion): deshalb, trotzdem, dann, danach: <i>Ich bin müde, <b>deshalb</b> <u>gehe</u> ich ins Bett.</i></p>
<h3>Reflexive Verben</h3>
<p>sich freuen, sich waschen, sich interessieren für, sich ärgern über … · ich freue <b>mich</b>, du freust <b>dich</b>, er freut <b>sich</b>, wir … <b>uns</b>, ihr … <b>euch</b>. Mit Akk-Objekt → Dativ: Ich wasche <b>mir</b> die Hände.</p>
<h3>Komparation</h3>
<p>schnell – schnell<b>er</b> – am schnell<b>sten</b>; Umlaut bei vielen Einsilbern (alt – älter – am ältesten); unregelmäßig: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten, hoch – höher – am höchsten. Vergleich: so … <b>wie</b> / -er … <b>als</b>.</p>
<h3>Konjunktiv II (Höflichkeit &amp; Wünsche)</h3>
<p>würde + Infinitiv; hätte, wäre, könnte: <i>Ich <b>hätte</b> gern … · <b>Könnten</b> Sie mir helfen? · Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich reisen.</i></p>
<h3>Wechselpräpositionen: Wo? (Dativ) – Wohin? (Akkusativ)</h3>
<p><b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b></p>
<table><tr><th>Wo? → Dativ</th><td>Das Buch liegt <b>auf dem</b> Tisch. Ich bin <b>im</b> Kino. Das Bild hängt <b>an der</b> Wand.</td></tr>
<tr><th>Wohin? → Akkusativ</th><td>Ich lege das Buch <b>auf den</b> Tisch. Ich gehe <b>ins</b> Kino. Ich hänge das Bild <b>an die</b> Wand.</td></tr></table>
<p>Verbpaare: <b>liegen</b> (lag, hat gelegen) ↔ <b>legen</b> · <b>stehen</b> ↔ <b>stellen</b> · <b>sitzen</b> ↔ (sich) <b>setzen</b> · <b>hängen</b> (hing) ↔ <b>hängen</b> (hängte). Zustand + Dativ, Bewegung + Akkusativ.</p>
<h3>Lokale Präpositionen: wohin? wo? woher?</h3>
<table><tr><th></th><th>Wohin?</th><th>Wo?</th><th>Woher?</th></tr>
<tr><th>Personen / Geschäfte</th><td><b>zum</b> Arzt, <b>zur</b> Bäckerei</td><td><b>beim</b> Arzt</td><td><b>vom</b> Arzt</td></tr>
<tr><th>Gebäude / Räume</th><td><b>ins</b> Kino, <b>in die</b> Schule</td><td><b>im</b> Kino, <b>in der</b> Schule</td><td><b>aus dem</b> Kino</td></tr>
<tr><th>Städte / Länder ohne Artikel</th><td><b>nach</b> Berlin, nach Thailand</td><td><b>in</b> Berlin</td><td><b>aus</b> Berlin</td></tr>
<tr><th>Länder mit Artikel</th><td><b>in die</b> Schweiz, in die USA</td><td><b>in der</b> Schweiz</td><td><b>aus der</b> Schweiz</td></tr>
<tr><th>Wasser / Rand</th><td><b>an den</b> Strand, ans Meer</td><td><b>am</b> Strand, am Meer</td><td><b>vom</b> Strand</td></tr>
<tr><th>Inseln / Plätze / Etagen</th><td><b>auf den</b> Markt, auf die Insel</td><td><b>auf dem</b> Markt</td><td><b>vom</b> Markt</td></tr>
<tr><th>Zuhause</th><td><b>nach Hause</b></td><td><b>zu Hause</b></td><td><b>von zu Hause</b></td></tr></table>
<h3>Wo? – Wohin? als Adverb</h3>
<p>Wo: <b>oben, unten, vorne, hinten, links, rechts, drinnen, draußen, hier, da, dort</b> · Wohin: <b>nach oben/unten/vorne/hinten/links/rechts, rein/raus, hierher, dahin</b> · Ich bin oben. → Ich gehe nach oben. · Komm her! Geh hin!</p>
<h3>da- und wo- + Präposition</h3>
<p>Bei Verben mit Präposition: <b>Sachen</b> → <b>wo(r)</b>-/<b>da(r)</b>-, <b>Personen</b> → Präposition + Pronomen.</p>
<table><tr><th>Sache</th><td><b>Worauf</b> wartest du? – Auf den Bus. – Ich warte schon lange <b>darauf</b>.</td></tr>
<tr><th>Person</th><td><b>Auf wen</b> wartest du? – Auf Anna. – Ich warte schon lange <b>auf sie</b>.</td></tr></table>
<p>-r- vor Vokal: wo<b>r</b>an, da<b>r</b>über, wo<b>r</b>auf – aber womit, dafür, davon.</p>
<h3>Modalpartikeln (machen die Sprache natürlich)</h3>
<ul><li><b>denn</b> (Frage, interessiert/freundlich): Wo wohnst du <b>denn</b>?</li>
<li><b>doch</b> (Aufforderung, Widerspruch): Komm <b>doch</b> mit! – Das weißt du <b>doch</b>!</li>
<li><b>mal</b> (macht Bitten weicher): Kannst du <b>mal</b> kommen?</li>
<li><b>ja</b> (überrascht / bekannt): Das ist <b>ja</b> toll! · Du weißt <b>ja</b>, …</li>
<li><b>eigentlich</b> (übrigens / im Grunde): Was machst du <b>eigentlich</b> beruflich?</li>
<li><b>halt / eben</b> (nicht zu ändern): Das ist <b>halt</b> so.</li>
<li><b>schon</b> (beruhigend): Das schaffst du <b>schon</b>!</li></ul>
<h3>Reflexivpronomen im Dativ</h3>
<p>Wenn es schon ein Akkusativobjekt gibt, steht das Reflexivpronomen im Dativ: Ich wasche <b>mich</b>. → Ich wasche <b>mir</b> die Hände. · Du putzt <b>dir</b> die Zähne. · Ich ziehe <b>mir</b> eine Jacke an. Nur ich und du sind anders: mir/dir (Dat.) ↔ mich/dich (Akk.); sonst gleich (sich, uns, euch).</p>
<h3>Wortstellung im Mittelfeld: Dativ vor Akkusativ</h3>
<p>Zwei Nomen: <b>Dativ vor Akkusativ</b> – Ich gebe <u>dem Kind</u> <u>den Ball</u>. · Akkusativ-Pronomen zuerst: Ich gebe <b>ihn</b> dem Kind. / Ich gebe <b>ihn ihm</b>. · <b>TeKaMoLo</b>: temporal – kausal – modal – lokal: Ich fahre <u>morgen</u> <u>wegen der Arbeit</u> <u>mit dem Zug</u> <u>nach Köln</u>.</p>
<h3>Verbindungen: Hauptsatz + Hauptsatz</h3>
<p><b>Position 0</b> (Verb bleibt auf 2): und, aber, oder, denn, sondern – Ich bleibe zu Hause, <b>denn</b> ich bin krank.<br>
<b>Position 1</b> (Verb direkt danach): deshalb, darum, deswegen, trotzdem, dann, danach, sonst, außerdem – Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.<br>
<b>Nebensatz</b> (Verb am Ende): weil, dass, wenn, ob, obwohl – …, <b>weil</b> ich krank <b>bin</b>.</p>
<h3>Wortbildung</h3>
<ul><li><b>-chen / -lein</b> = klein, immer <b>das</b>: das Häus<b>chen</b>, das Brüder<b>chen</b> (oft mit Umlaut)</li>
<li><b>-in</b> = weiblich: der Lehrer → die Lehrer<b>in</b> · <b>-er</b> = Person/Gerät: lehren → der Lehr<b>er</b>, öffnen → der Öffn<b>er</b></li>
<li><b>-ung</b> (die): wohnen → die Wohn<b>ung</b> · <b>-heit/-keit</b> (die): frei → die Frei<b>heit</b>, möglich → die Möglich<b>keit</b></li>
<li><b>un-</b> = Gegenteil: freundlich → <b>un</b>freundlich · <b>-los</b> = ohne: arbeits<b>los</b> · <b>-bar</b> = man kann: trink<b>bar</b> · <b>-ig/-lich</b>: Sonne → sonn<b>ig</b>, Freund → freund<b>lich</b></li>
<li>Komposita: das <b>letzte</b> Wort trägt Artikel und Bedeutung: der Kinder<b>arzt</b> (ein Arzt für Kinder)</li></ul>
`,
B1: `
<h3>Adjektivdeklination</h3>
<table><tr><th></th><th class="g-der">mask.</th><th class="g-das">neutr.</th><th class="g-die">fem.</th><th>Plural</th></tr>
<tr><th colspan="5">nach der/das/die (bestimmt) – meist <b>-e</b> / <b>-en</b></th></tr>
<tr><td>Nom</td><td>der neu<b>e</b></td><td>das neu<b>e</b></td><td>die neu<b>e</b></td><td>die neu<b>en</b></td></tr>
<tr><td>Akk</td><td>den neu<b>en</b></td><td>das neu<b>e</b></td><td>die neu<b>e</b></td><td>die neu<b>en</b></td></tr>
<tr><td>Dat</td><td>dem neu<b>en</b></td><td>dem neu<b>en</b></td><td>der neu<b>en</b></td><td>den neu<b>en</b></td></tr>
<tr><td>Gen</td><td>des neu<b>en</b></td><td>des neu<b>en</b></td><td>der neu<b>en</b></td><td>der neu<b>en</b></td></tr>
<tr><th colspan="5">nach ein/kein/mein (unbestimmt) – Signal fehlt im Nom/Akk → Adjektiv zeigt es</th></tr>
<tr><td>Nom</td><td>ein neu<b>er</b></td><td>ein neu<b>es</b></td><td>eine neu<b>e</b></td><td>keine neu<b>en</b></td></tr>
<tr><td>Akk</td><td>einen neu<b>en</b></td><td>ein neu<b>es</b></td><td>eine neu<b>e</b></td><td>keine neu<b>en</b></td></tr>
<tr><td>Dat</td><td>einem neu<b>en</b></td><td>einem neu<b>en</b></td><td>einer neu<b>en</b></td><td>keinen neu<b>en</b></td></tr>
<tr><th colspan="5">ohne Artikel – Endung = Artikelendung (außer Gen. mask./neutr. -en)</th></tr>
<tr><td>Nom</td><td>heiß<b>er</b> Tee</td><td>kalt<b>es</b> Wasser</td><td>frisch<b>e</b> Milch</td><td>gut<b>e</b> Freunde</td></tr>
<tr><td>Dat</td><td>mit heiß<b>em</b> Tee</td><td>mit kalt<b>em</b> Wasser</td><td>mit frisch<b>er</b> Milch</td><td>mit gut<b>en</b> Freunden</td></tr></table>
<h3>Genitiv</h3>
<p>des/eines + Nomen<b>-(e)s</b> (mask./neutr.), der/einer (fem./Pl.). Präpositionen: wegen, trotz, während, statt, innerhalb, außerhalb. N-Deklination: der Kollege → den/dem/des Kolleg<b>en</b>; der Name → des Name<b>ns</b>.</p>
<h3>Relativsätze</h3>
<p>Relativpronomen = Artikel, außer Dativ Plural <b>denen</b> und Genitiv <b>dessen/deren</b>: <i>Der Patient, <b>den</b> ich gestern untersucht habe, … · Die Ärztin, <b>der</b> ich geholfen habe, … · Die Kollegen, mit <b>denen</b> ich arbeite, …</i></p>
<h3>Passiv</h3>
<p>werden + Partizip II: <i>Der Patient <b>wird</b> morgen <b>operiert</b>.</i> Präteritum: wurde operiert · Perfekt: ist operiert <b>worden</b> · mit Modalverb: muss operiert werden. Agens: von + Dativ.</p>
<h3>Konnektoren &amp; Wortstellung</h3>
<table><tr><th>Verb am Ende (Nebensatz)</th><td>obwohl, damit, nachdem, bevor, während, seitdem, bis, sobald, falls, sodass, indem, je … desto</td></tr>
<tr><th>Inversion (Adverb)</th><td>trotzdem, deshalb, deswegen, außerdem, dann, sonst, stattdessen, dagegen</td></tr>
<tr><th>Zweiteilig</th><td>sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch, zwar … aber</td></tr></table>
<p>um … zu / ohne … zu / statt … zu (gleiches Subjekt): <i>Ich lerne, <b>um</b> die Prüfung <b>zu</b> bestehen.</i> Sonst: damit.</p>
<h3>Plusquamperfekt &amp; Futur I</h3>
<p>hatte/war + Partizip II (Vorvergangenheit, oft mit <i>nachdem</i>). Futur I: werden + Infinitiv (Plan, Vermutung: <i>Er wird krank sein.</i>).</p>
<h3>Verben mit Präposition</h3>
<p>Lernen Sie die Präposition <b>mit Kasus</b>: warten auf + A, sich freuen auf + A (Zukunft) / über + A (Gegenwart), teilnehmen an + D, sich kümmern um + A, sich erinnern an + A, Angst haben vor + D, abhängen von + D. Fragen: Worauf? Woran? · Pronominaladverb: darauf, daran, dafür.</p>
<h3>Infinitiv mit zu</h3>
<p>Nach vielen Verben, Nomen und Adjektiven: Ich <b>habe vor</b>, nach Deutschland <b>zu</b> gehen. · Es ist <b>wichtig</b>, Deutsch <b>zu</b> lernen. · Ich habe <b>keine Lust</b>, heute <b>zu</b> kochen. · Er <b>hört auf</b> <b>zu</b> rauchen.</p>
<p>Trennbare Verben: an<b>zu</b>rufen, ein<b>zu</b>kaufen. – <b>Ohne zu</b>: nach Modalverben, <b>lassen</b>, <b>werden</b>, sehen, hören, gehen, lernen, bleiben (Ich gehe schwimmen.)</p>
<p>Typische Auslöser: anfangen, aufhören, beginnen, vergessen, versuchen, vorhaben, sich freuen, hoffen, planen, Lust/Zeit/Angst haben, es ist schön/schwer/wichtig/verboten.</p>
<h3>Indirekte Fragen</h3>
<p>W-Frage → Fragewort als Konnektor: Wann kommt der Zug? → Wissen Sie, <b>wann</b> der Zug <b>kommt</b>?<br>
Ja/Nein-Frage → <b>ob</b>: Kommt er? → Ich weiß nicht, <b>ob</b> er <b>kommt</b>.<br>
Höflich: Können Sie mir sagen, … · Ich möchte wissen, … · Weißt du, …</p>
<h3>wenn oder als? (Vergangenheit)</h3>
<table><tr><th>als</th><td><b>einmal</b> in der Vergangenheit: <b>Als</b> ich 10 Jahre alt war, sind wir umgezogen.</td></tr>
<tr><th>wenn</th><td><b>wiederholt</b> (immer wenn) oder Gegenwart/Zukunft: <b>(Immer) wenn</b> ich Oma besuchte, backte sie Kuchen. · <b>Wenn</b> ich Zeit habe, rufe ich dich an.</td></tr></table>
<h3>Temporale Nebensätze</h3>
<p><b>während</b> (gleichzeitig) · <b>bevor</b> (davor) · <b>nachdem</b> (danach – Zeitenfolge: Plusquamperfekt → Präteritum, Perfekt → Präsens: Nachdem ich gegessen <b>hatte</b>, <b>ging</b> ich spazieren.) · <b>seit/seitdem</b> (Beginn in der Vergangenheit bis jetzt) · <b>bis</b> (Endpunkt) · <b>sobald</b> (direkt danach)</p>
<h3>Ziel: um … zu / damit</h3>
<p>Gleiches Subjekt → <b>um … zu</b>: Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> arbeiten. · Verschiedene Subjekte → <b>damit</b>: Ich spreche langsam, <b>damit</b> du mich <b>verstehst</b>. · Frage: <b>Wozu?</b> / Wofür?</p>
<h3>Doppelkonnektoren &amp; Vergleich</h3>
<ul><li><b>entweder … oder</b> (eins von zwei) · <b>weder … noch</b> (keins) · <b>sowohl … als auch</b> (beides) · <b>nicht nur … sondern auch</b> · <b>zwar … aber</b></li>
<li><b>je</b> + Komparativ (Verb am Ende), <b>desto/umso</b> + Komparativ (Verb folgt): <b>Je</b> mehr ich übe, <b>desto</b> besser <b>spreche</b> ich.</li>
<li>Vergleich: so … <b>wie</b> (gleich) · Komparativ + <b>als</b> (ungleich): Er ist <b>so</b> alt <b>wie</b> ich, aber größer <b>als</b> du.</li></ul>
<h3>n-Deklination</h3>
<p>Maskuline Nomen auf <b>-e</b> (Personen/Tiere) und auf <b>-ent, -ant, -ist, -at, -oge</b> bekommen in <b>allen Kasus außer Nominativ Singular</b> ein <b>-(e)n</b>: der Kunde → den Kunde<b>n</b>, dem Kunde<b>n</b>, des Kunde<b>n</b> · der Student → den Student<b>en</b> · Auch: der Herr (den Herr<b>n</b>, Pl. die Herr<b>en</b>), der Mensch, der Nachbar, der Name (des Namen<b>s</b>), der Junge, der Kollege, der Patient, der Polizist, der Psychologe. – Sehr geehrter Herr Maier → Ich schreibe an Herr<b>n</b> Maier.</p>
<h3>Adjektive als Nomen</h3>
<p>Großgeschrieben, aber <b>mit Adjektivendungen</b>: der Erwachsen<b>e</b> – ein Erwachsen<b>er</b> – die Erwachsen<b>en</b> · der/die Deutsch<b>e</b> – ein Deutsch<b>er</b> · der Bekannt<b>e</b>, der Verwandt<b>e</b>, der Kranke, der Jugendliche, der Angestellte, der Arbeitslose. Neutral nach <i>etwas, nichts, viel, wenig</i>: etwas Neu<b>es</b>, nichts Besonder<b>es</b>, alles Gut<b>e</b>!</p>
<h3>Das Verb lassen</h3>
<ul><li><b>etwas machen lassen</b> (jemand anders macht es): Ich <b>lasse</b> mein Auto <b>reparieren</b>. Ich lasse mir die Haare schneiden.</li>
<li><b>erlauben</b>: Meine Eltern <b>lassen</b> mich allein reisen. · Lass mich singen!</li>
<li><b>nicht mitnehmen / liegen lassen</b>: Ich habe meinen Schirm im Bus <b>gelassen</b>. · <b>Lass</b> das! (Hör auf!)</li>
<li>Perfekt mit Infinitiv: Ich <b>habe</b> das Auto reparieren <b>lassen</b>.</li></ul>
<h3>Funktionen von werden</h3>
<table><tr><th>Vollverb</th><td>werden = become: Er <b>wird</b> Arzt. Es <b>wird</b> kalt.</td></tr>
<tr><th>Futur I</th><td>werden + Infinitiv: Ich <b>werde</b> dich <b>anrufen</b>. (Plan/Versprechen/Vermutung: Er wird wohl krank sein.)</td></tr>
<tr><th>Passiv</th><td>werden + Partizip II: Das Haus <b>wird gebaut</b>.</td></tr>
<tr><th>Konjunktiv II</th><td>würde + Infinitiv: Ich <b>würde</b> gern reisen.</td></tr></table>
<h3>Präpositionen mit Genitiv</h3>
<p><b>wegen</b> (Grund) · <b>trotz</b> (Gegengrund) · <b>während</b> (Zeit) · <b>innerhalb / außerhalb</b> (Zeit/Ort) · <b>statt</b> – Wegen <b>des</b> Regens bleiben wir zu Hause. · Innerhalb <b>einer</b> Woche. (Gesprochen oft mit Dativ: wegen dem Regen.)</p>

<h3>Wortbildung II – Wörter selbst erschließen</h3>
<table><tr><th>Muster</th><th>Bedeutung</th><th>Beispiele</th></tr>
<tr><td>un- + Adjektiv</td><td>Gegenteil</td><td>freundlich → unfreundlich, geduldig → ungeduldig</td></tr>
<tr><td>-los / -voll</td><td>ohne / mit</td><td>hoffnungslos, gedankenlos · wirkungsvoll, liebevoll</td></tr>
<tr><td>-bar / -lich</td><td>kann man …</td><td>durchführbar, erhältlich, zerbrechlich</td></tr>
<tr><td>Verb → die …ung</td><td>Vorgang/Ergebnis (immer <b class="g-die">die</b>)</td><td>verloben → die Verlobung, entzünden → die Entzündung</td></tr>
<tr><td>Adjektiv → die …heit/-keit</td><td>Eigenschaft (immer <b class="g-die">die</b>)</td><td>dumm → die Dummheit, ehrlich → die Ehrlichkeit</td></tr>
<tr><td>Schwieger-, Groß-, Enkel-</td><td>Familie</td><td>die Schwiegermutter, die Großfamilie, das Enkelkind</td></tr>
<tr><td>Kompositum</td><td>letztes Wort = Artikel</td><td>der Regen + <b class="g-der">der</b> Schirm → der Regenschirm</td></tr></table>
`,
B2: `
<h3>Nominalisierung &amp; Verbalisierung</h3>
<p>Wissenschafts- und Behördensprache bevorzugt Nomen: <i>weil er krank war</i> → <i>wegen seiner Krankheit</i>; <i>nachdem sie angekommen war</i> → <i>nach ihrer Ankunft</i>; <i>wenn man früh behandelt</i> → <i>bei früher Behandlung</i>; <i>obwohl …</i> → <i>trotz + Gen</i>.</p>
<h3>Partizipialattribute</h3>
<p><i>der <b>seit Jahren</b> an Diabetes <b>leidende</b> Patient</i> (Partizip I = aktiv/gleichzeitig) · <i>die <b>gestern</b> <b>durchgeführte</b> Untersuchung</i> (Partizip II = passiv/vorzeitig) · <i>die <b>zu beachtenden</b> Regeln</i> (zu + Partizip I = Notwendigkeit).</p>
<h3>Passiv-Ersatzformen</h3>
<p>sein + zu + Inf. (<i>Das Formular ist auszufüllen</i>), sich lassen + Inf. (<i>Das lässt sich erklären</i>), -bar/-lich (<i>behandelbar</i>), man. Zustandspassiv: sein + Partizip II (<i>Die Tür ist geschlossen</i>).</p>
<h3>Konjunktiv I (indirekte Rede)</h3>
<p>Stamm + -e: er <b>habe</b>, sei, komme, müsse, werde. Wenn Konj. I = Indikativ → Konj. II: <i>sie hätten</i>. <i>Der Patient sagte, er <b>habe</b> seit drei Tagen Fieber.</i></p>
<h3>Konjunktiv II Vergangenheit</h3>
<p>hätte/wäre + Partizip II: <i>Wenn ich das gewusst <b>hätte</b>, <b>wäre</b> ich früher gekommen.</i> Modalverb: hätte … machen <b>müssen</b> (doppelter Infinitiv).</p>
<h3>Nomen-Verb-Verbindungen</h3>
<p>in Frage kommen, zur Verfügung stehen, eine Entscheidung treffen, Kritik üben, in Kauf nehmen, zum Ausdruck bringen, Rücksicht nehmen auf + A, in Anspruch nehmen, eine Rolle spielen, Bezug nehmen auf + A.</p>
<h3>Konnektoren B2</h3>
<p>insofern (als), indem, je nachdem, es sei denn, wohingegen, zumal, geschweige denn, ungeachtet + Gen, angesichts + Gen, infolge + Gen, hinsichtlich + Gen, anstelle + Gen.</p>
<h3>Modalverben subjektiv</h3>
<p><i>Er <b>muss</b> krank sein</i> (fast sicher) · <i>dürfte</i> (wahrscheinlich) · <i>kann</i> (möglich) · <i>soll</i> (man sagt) · <i>will</i> (behauptet er selbst).</p>`,
MED: `
<h3>Fachsprache ↔ Patientensprache</h3>
<p>In der Fachsprachprüfung (FSP) bewertet man, ob Sie Fachbegriffe <b>laienverständlich</b> erklären: <i>Dyspnoe → Atemnot</i>, <i>Hypertonie → Bluthochdruck</i>, <i>Emesis → Erbrechen</i>. Üben Sie beide Richtungen in den Karteikarten (Richtung: gemischt).</p>
<h3>Anamnese-Gerüst</h3>
<ul><li>Eröffnung &amp; Personalien → aktuelle Beschwerden (Was führt Sie zu uns?)</li>
<li>Schmerz: Lokalisation, Charakter, Intensität (Skala 0–10), Ausstrahlung, Beginn/Verlauf, auslösende/lindernde Faktoren</li>
<li>Begleitsymptome (Fieber, Übelkeit, Gewichtsverlust, Nachtschweiß), vegetative Anamnese</li>
<li>Vorerkrankungen, Voroperationen, Medikamente, Allergien, Noxen (Nikotin in pack years, Alkohol, Drogen)</li>
<li>Familien- und Sozialanamnese (Beruf, Wohnsituation, Familie)</li></ul>
<h3>Arzt-Arzt-Gespräch / Übergabe</h3>
<p>Strukturiert: Patient (Name, Alter) → Leitsymptom → relevante Anamnese → Befund → Verdachtsdiagnose → Differentialdiagnosen → weiteres Vorgehen. Typisch: <i>Es handelt sich um …, Herr X stellte sich mit … vor. Ich vermute …, differentialdiagnostisch kommt … in Betracht.</i></p>
<h3>Aufklärung</h3>
<p>Ablauf erklären, Risiken nennen (<i>Mögliche Komplikationen sind …</i>), Alternativen, Rückfragen ermöglichen (<i>Haben Sie dazu noch Fragen?</i>), Einwilligung.</p>`
};

(() => {
'use strict';
const BOOT = window.__WS || {};
const DATA = BOOT.vocab;
const LEVELS = ['A1','A2','B1','B2','MED','MY'];
DATA.MY = [];
const LV_NAME = {'A1':'A1','A2':'A2','B1':'B1','B2':'B2','MED':'Clinic','MY':'My words'};
const LV_SRC = {'A1':'Beginner 1','A2':'Beginner 2','B1':'Intermediate 1','B2':'Intermediate 2','MED':'FSP / clinic','MY':'Your own words & lists'};
const GROUP = lv => lv==='MY'?'A2':lv;
const BYID = {};
for (const lv of LEVELS) if(lv!=='MED') DATA[lv].forEach((r,i) => { r.L = lv; r.o = i; BYID[r.id] = r; });
DATA.MED = (DATA.MED||[]).map(r => r.ref ? BYID[r.ref] : r).filter(Boolean);
DATA.MED.forEach((r,i) => { if(!r.L){ r.L='MED'; r.o=i; } BYID[r.id] = r; });
const REMAP = BOOT.remap || {};
/* Myanmar layer (data/my.json): r.my = meaning, r.xm = {exampleIndex: translation}, r.mys = source code */
{ const MYO = BOOT.my || {};
  for (const id in MYO){ const r=BYID[id], o=MYO[id]; if(!r) continue;
    if(o.m){ r.my=o.m; r.mys=o.s; }
    if(o.x) r.xm=o.x;
    if(o.xa && !(r.x&&r.x.length)){ r.x=[[o.xa[0], '']]; r.xm=Object.assign({}, r.xm, {'0':o.xa[1]}); } }
  for (const id in BYID){ const r=BYID[id]; r._e=r.e; if(r.x) r._x=r.x.map(x=>x[1]); } }
/* gloss language: 'both' (Myanmar / English), 'my' (Myanmar, English if none), 'en' */
function applyGloss(mode){
  for (const id in BYID){ const r=BYID[id]; if(r._e===undefined) continue;
    r.e = mode==='en' || !r.my ? r._e : mode==='my' ? r.my : r.my+' / '+r._e;
    if(r.x && r._x) r.x.forEach((x,i)=>{ const m=r.xm && r.xm[i]; const en=r._x[i]||'';
      x[1] = mode==='en' || !m ? en : mode==='my' ? m : (en ? m+' / '+en : m); }); }
}

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const searchNorm = v => String(v ?? '').toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[„“”’‘\u200b-\u200d\ufeff]/g,'').replace(/\s+/g,' ').trim();
/* Search ranking (v7.3.1). Lower score = better; -1 = no match.
   0 exact headword · 1 headword starts with · 2 word in headword · 3 inside headword
   (3 = compound ending) · 4 exact meaning (EN/MY) · 4.5 meaning starts with · 5 word in meaning · 6 other fields
   (plural, forms, topic) · 7 inside a headword mid-word
   9 example sentence only — used only as a fallback when nothing else matches. */
const SEARCH_EX = 9;
const searchVariants = q => { const v=[q]; if(/ae|oe|ue/.test(q)) v.push(q.replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u'));
  const t=q.replace(/^(to|a|an|the) /,''); if(t&&t!==q) v.push(t);
  /* "strasse"/"gross" → ß spelling; headword start/whole word only (see searchScore) */
  if(q.includes('ss')) v.push({ss:q.replace(/ss/g,'ß')}); return v; };
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const WRE = new Map();
const wordIn = (hay, q) => { let re=WRE.get(q); if(!re){ if(WRE.size>200) WRE.clear(); re=new RegExp('(^|[^a-z0-9])'+reEsc(q)); WRE.set(q,re); } return re.test(hay); };
const ARTS = /^(der|die|das|sich|zu|ein|eine) /;
/* Haystacks keep ß, so "essen" no longer hits "schließen"/"schießen"; a query with "ss"
   also tries ß, but only as a whole word or word start (strasse → Straße, gross → groß). */
const searchNormB = v => searchNorm(String(v ?? '').replace(/ß/g,'\u0001')).replace(/\u0001/g,'ß');
function searchScore(r, qs){
  const N=searchNormB, ck=r.w+'\u0002'+(r._e!==undefined?r._e:r.e)+'\u0002'+(r.my||'');
  if(!r._sk||r._sk.k!==ck){ const head=N(r.w), en=N(r._e!==undefined?r._e:r.e), my=N(r.my||'');
    r._sk={k:ck, head, bare:head.replace(ARTS,'').replace(/,.*$/,''), en, my,
      senses:(en+';'+my).split(/[;,/()၊]+/).map(x=>x.replace(/^(to|a|an|the) /,'').replace(/ ?(ပါတယ်|တယ်|သည်)$/,'').trim()).filter(Boolean),
      other:N([r.p,r.g,r.f,r.lay,r.reg,r.cat,r.ctx,r.lek,TP_NAME[r.tp]||''].filter(Boolean).join(' ')),
      ex:N((r.x||[]).map(x=>x[0]).concat(r._x||[],Object.values(r.xm||{})).join(' ')) }; }
  const {head,bare,en,my,senses,other,ex}=r._sk;
  let best=-1; const take=n=>{ if(best<0||n<best) best=n; };
  for(const q0 of qs){
    if(typeof q0==='object'){ const q=q0.ss; if(head===q||bare===q) return 0;
      if(bare.startsWith(q)||head.startsWith(q)) take(1); else if(wordIn(head,q)) take(2); continue; }
    const q=q0;
    if(head===q) return 0;
    if(bare===q){ take(0.5); continue; }   /* "essen": verb before "das Essen" */
    if(bare.startsWith(q)||head.startsWith(q)) take(1);
    else if(wordIn(head,q)) take(2);
    else if(bare.endsWith(q)) take(3);      /* compound tail: Abendessen, Einbahnstraße */
    else if(head.includes(q)) take(7);      /* mid-word (schliessen ⊃ essen): weak */
    if(best>=0&&best<4) continue;
    if(senses.includes(q)) { take(4); continue; }
    if(senses.some(x=>x.startsWith(q))) { take(4.5); continue; }
    if(wordIn(en,q)||(my&&my.includes(q))) { take(5); continue; }
    if(wordIn(other,q)) { take(6); continue; }
    if(ex.includes(q)) take(SEARCH_EX);
  }
  return best;
}
/* filter + rank: headword/meaning hits first; examples only if nothing else matched */
function searchRank(arr, q, tieSort){
  const qs=searchVariants(q), hit=[];
  for(const r of arr){ const s=searchScore(r,qs); if(s>=0) hit.push([s,r]); }
  const main=hit.filter(h=>h[0]<SEARCH_EX), use=main.length?main:hit;
  use.sort((a,b)=>a[0]-b[0]||tieSort(a[1],b[1]));
  const out=use.map(h=>h[1]); out.exOnly=!main.length&&hit.length>0; return out;
}
const LVO = r => { const i=LEVELS.indexOf(r.L); return i<0?99:i; };
const studyOrder = (a,b) => LVO(a)-LVO(b) || (a.o||0)-(b.o||0);
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset()*60000)/864e5); };
const dayKey = n => new Date(n*864e5).toISOString().slice(0,10);
const shuffle = a => { for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const isPhrase = r => r.kind === 'p';
const PHRASE_ROLE_LABEL = {chunk:'Useful phrase', pattern:'Sentence pattern', model:'Model sentence', clinical:'Clinical phrase'};
const phraseRoleLabel = r => PHRASE_ROLE_LABEL[r.role] || 'Phrase';
const PHRASE_ROLE_HINT = {
  chunk:'Learn this as a complete chunk. Say it aloud and reuse it in the same situation.',
  pattern:'This is a reusable frame. Replace the open slot with your own information.',
  model:'This is an example sentence. Adapt the details instead of memorising them literally.',
  clinical:'Practise this aloud as clinical language for patient communication, handover or FSP.'
};
const phraseRoleHint = r => PHRASE_ROLE_HINT[r.role] || '';
const phraseDisplayHTML = s => esc(s).replace(/(?:…|\.\.\.)/g,'<span class="phrase-slot">…</span>');
const kindOf = r => { if(isPhrase(r)) return 'p'; if(r.a && r.t!=='verb') return 'noun'; const t=(r.t||'').replace(/^1\) /,'').slice(0,4);
  if(t==='verb') return 'verb'; if(t.startsWith('adj')) return 'adj'; if(t.startsWith('adv')) return 'adv'; if(['prep','conj','pron','num'].includes(t)) return t; if(t==='noun') return 'noun'; return 'other'; };
const TOPICS = [["KG","Body & health"],["ES","Food & drink"],["WO","Home & household"],["FA","Family & relationships"],["ME","Character, feelings & thinking"],["KL","Clothes & appearance"],["AB","Work & jobs"],["SL","School, learning & language"],["EG","Shopping, money & economy"],["RV","Travel & transport"],["ST","State, law & society"],["NW","Nature, animals & weather"],["FS","Leisure, sport & culture"],["MC","Media, technology & communication"],["ZZ","Time, numbers & measures"],["RO","Space, place & movement"],["SP","Conversation & phrases"],["GW","Core words & grammar"]];
const TP_NAME = Object.fromEntries(TOPICS);
const ALL = () => [...new Set(LEVELS.flatMap(l=>DATA[l]))];
function topicOptions(sel, arr, allLabel){ const c={}; for(const r of arr) c[r.tp]=(c[r.tp]||0)+1; const cur=sel.value;
  sel.innerHTML=`<option value="">${allLabel}</option>`+TOPICS.filter(([k])=>c[k]).map(([k,n])=>`<option value="${k}" ${k===cur?'selected':''}>${n} (${c[k]})</option>`).join(''); }
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

/* ---------------- storage: device cache + per-user cloud docs ---------------- */
const DOCS = ['meta', 'mine', ...LEVELS.map(l => 'srs-'+l), ...LEVELS.map(l => 'notes-'+l)];
const Store = {
  db:null, uid:null, mode:'local', docs:{}, timers:{}, writing:{}, again:{},
  blank(name){ if(name==='mine') return {ts:0, items:[]}; if(name==='meta') return {ts:0, stars:{}, log:{}, q:{}, fsp:{}, settings:{newPerDay:15, rate:0.9, voice:'', ipa:true, theme:'', goal:30, retention:0.9, gloss:'both'}};
    if(name.startsWith('srs-')) return {ts:0, c:{}}; return {ts:0, w:{}, nb:''}; },
  init(){ for (const n of DOCS){ let v=null; try{ v=JSON.parse(localStorage.getItem('wsAB:'+n)); }catch(e){} this.docs[n]=Object.assign(this.blank(n), v||{}); } },
  get(n){ return this.docs[n]; },
  touch(n){ const d=this.docs[n]; d.ts=Date.now(); try{ localStorage.setItem('wsAB:'+n, JSON.stringify(d)); }catch(e){}
    if(this.db){ clearTimeout(this.timers[n]); this.timers[n]=setTimeout(()=>this.flush(n), 1800); } },
  path(n){ return 'data/users/'+this.uid+'/'+n; },
  async flush(n){ if(!this.db) return; if(this.writing[n]){ this.again[n]=true; return; }
    this.writing[n]=true; setSync('saving');
    try{ await this.db.doc(this.path(n)).set(JSON.parse(JSON.stringify(this.docs[n]))); setSync('cloud'); }
    catch(e){ const c=e&&e.code; if(c==='unavailable'){ setTimeout(()=>this.flush(n), 1500+Math.random()*1500); }
      else if(c==='quota_exceeded'){ toast('Cloud storage full – progress stays on this device.'); this.db=null; setSync('local'); }
      else { this.db=null; setSync('local'); } }
    this.writing[n]=false; if(this.again[n]){ this.again[n]=false; this.flush(n); } },
  flushAll(){ for (const n of DOCS) if(this.timers[n]){ clearTimeout(this.timers[n]); this.timers[n]=null; this.flush(n); } },
  async connect(){
    const use = window.claude && window.claude.use;
    if(!use) return;
    try{
      const [db,user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if(!db||!user) return;
      const uid = await user.id(); if(!uid) return;
      this.db=db; this.uid=uid;
      const snaps = await Promise.all(DOCS.map(n => db.doc(this.path(n)).get().catch(()=>null)));
      let pushed=false;
      snaps.forEach((s,i) => { const n=DOCS[i]; const remote = s && s.exists ? s.data() : null; const local=this.docs[n];
        if(remote && (remote.ts||0) > (local.ts||0)){ this.docs[n]=Object.assign(this.blank(n), JSON.parse(JSON.stringify(remote))); try{ localStorage.setItem('wsAB:'+n, JSON.stringify(this.docs[n])); }catch(e){} }
        else if(local.ts && (!remote || (remote.ts||0) < local.ts)){ pushed=true; this.flush(n); } });
      if(!Store.get('meta').v4cloud){ const ls=await Promise.all(LEGACY_DOCS.map(n=>db.doc(this.path(n)).get().catch(()=>null))); const src={};
        ls.forEach((sn,i)=>{ if(sn && sn.exists) src[LEGACY_DOCS[i]]=sn.data(); });
        for(const n of ['srs-B2','srs-MED','notes-B2','notes-MED']) src[n]=JSON.parse(JSON.stringify(this.docs[n]));
        const k=migrateV4(src); const m=Store.get('meta'); m.v4cloud=1; m.v4=1; this.touch('meta'); if(k) toast(k+' study records moved into the new A1–B2 levels'); }
      setSync('cloud'); loadMine(); applySettings(); renderAll();
    }catch(e){ setSync('local'); }
  }
};

/* ---------------- v4 migration: old levels (A1.1 … TH) → A1–B2 ---------------- */
const LEGACY = ['A1.1','A1.2','A2.1','A2.2','B1.1','B1.2','TH'];
const LEGACY_DOCS = [...LEGACY.map(l=>'srs-'+l), ...LEGACY.map(l=>'notes-'+l)];
function betterState(a,b){ if(!b) return true; if(!a) return false; return (a[3]||0)>(b[3]||0) || ((a[3]||0)===(b[3]||0) && (a[5]||a[0]||0)>(b[5]||b[0]||0)); }
function migrateV4(src){ // src: name -> doc (legacy docs + current B2/MED docs)
  let moved=0; const touched=new Set();
  const take=(lvName)=>{
    const sd=src['srs-'+lvName]; if(sd && sd.c){ for(const id of Object.keys(sd.c)){ const nid=REMAP[id]||id; const r=BYID[nid]; if(!r) continue;
      const tgt=Store.get('srs-'+r.L); const st=sd.c[id];
      if(!(lvName===r.L && nid===id)){ if(betterState(st, tgt.c[nid])){ tgt.c[nid]=st; moved++; touched.add('srs-'+r.L); }
        if(lvName==='B2'||lvName==='MED'){ delete Store.get('srs-'+lvName).c[id]; touched.add('srs-'+lvName); } } } }
    const nd=src['notes-'+lvName]; if(nd){ for(const id of Object.keys(nd.w||{})){ const nid=REMAP[id]||id; const r=BYID[nid]; if(!r) continue;
        if(lvName===r.L && nid===id) continue; const tgt=Store.get('notes-'+r.L); const t=nd.w[id];
        if(t && !(tgt.w[nid]||'').includes(t)){ tgt.w[nid]=tgt.w[nid]? tgt.w[nid]+'\n'+t : t; touched.add('notes-'+r.L); }
        if(lvName==='B2'||lvName==='MED'){ delete Store.get('notes-'+lvName).w[id]; touched.add('notes-'+lvName); } }
      if(nd.nb && nd.nb.trim() && LEGACY.includes(lvName)){ const nl=lvName==='TH'?'B1':lvName.slice(0,2); const tgt=Store.get('notes-'+nl);
        if(!(tgt.nb||'').includes(nd.nb.trim())){ tgt.nb=(tgt.nb?tgt.nb+'\n\n':'')+'— Notes from '+lvName+' —\n'+nd.nb.trim(); touched.add('notes-'+nl); } } }
  };
  for(const l of LEGACY) take(l);
  take('B2'); take('MED');
  const m=Store.get('meta'); let mm=false;
  for(const key of ['stars','q']){ const o=m[key]||{}; for(const id of Object.keys(o)){ const nid=REMAP[id]; if(nid && nid!==id){ if(key==='q'){ const a=o[nid]||[0,0], b=o[id]; o[nid]=[a[0]+b[0],a[1]+b[1]]; } else o[nid]=o[nid]||o[id]; delete o[id]; mm=true; } } }
  if(mm) touched.add('meta');
  for(const n of touched) Store.touch(n);
  return moved;
}

function applyCurrentRemaps(ver){
  const m=Store.get('meta'); if((m.remapV||0)>=ver) return 0;
  let moved=0; const touched=new Set();
  for(const lv of LEVELS){
    if(lv==='MY') continue;
    const sd=Store.get('srs-'+lv);
    if(sd&&sd.c){ for(const id of Object.keys(sd.c)){
      const nid=REMAP[id]; if(!nid||nid===id) continue;
      const r=BYID[nid]; if(!r) continue;
      const tgt=Store.get('srs-'+r.L), st=sd.c[id];
      if(betterState(st,tgt.c[nid])) tgt.c[nid]=st;
      delete sd.c[id]; touched.add('srs-'+lv); touched.add('srs-'+r.L); moved++;
    }}
    const nd=Store.get('notes-'+lv);
    if(nd&&nd.w){ for(const id of Object.keys(nd.w)){
      const nid=REMAP[id]; if(!nid||nid===id) continue;
      const r=BYID[nid]; if(!r) continue;
      const tgt=Store.get('notes-'+r.L), note=nd.w[id];
      if(note && !(tgt.w[nid]||'').includes(note)) tgt.w[nid]=tgt.w[nid]?tgt.w[nid]+'\n'+note:note;
      delete nd.w[id]; touched.add('notes-'+lv); touched.add('notes-'+r.L);
    }}
  }
  for(const key of ['stars','q']){
    const o=m[key]||{};
    for(const id of Object.keys(o)){
      const nid=REMAP[id]; if(!nid||nid===id) continue;
      if(key==='q'){ const a=o[nid]||[0,0], b=o[id]||[0,0]; o[nid]=[a[0]+b[0],a[1]+b[1]]; }
      else o[nid]=o[nid]||o[id];
      delete o[id];
    }
  }
  m.remapV=ver; touched.add('meta');
  for(const n of touched) Store.touch(n);
  return moved;
}

function loadLegacyLocal(){ const o={}; for(const n of LEGACY_DOCS){ try{ const v=JSON.parse(localStorage.getItem('wsAB:'+n)); if(v) o[n]=v; }catch(e){} }
  o['srs-B2']=JSON.parse(JSON.stringify(Store.get('srs-B2'))); o['srs-MED']=JSON.parse(JSON.stringify(Store.get('srs-MED')));
  o['notes-B2']=JSON.parse(JSON.stringify(Store.get('notes-B2'))); o['notes-MED']=JSON.parse(JSON.stringify(Store.get('notes-MED'))); return o; }

function setSync(m){ const p=$('#syncPill'), t=$('#syncTxt'); if(m==='saving'){ t.textContent='Saving…'; return; }
  Store.mode=m; p.className='pill '+(m==='cloud'?'cloud':'local'); t.textContent = m==='cloud' ? 'Synced to your account' : 'Saved on this device'; }
let toastT; function toast(msg){ const t=$('#toast'); t.textContent=msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>t.hidden=true, 2600); }

/* ---------------- SRS ---------------- */
// state: [due, interval, ease, reps, lapses]
const srsDoc = lv => Store.get('srs-'+lv);
const getS = r => { const c=srsDoc(r.L).c; let s=c[r.id]; if(s && s.length<6){ s=migrateState(s); c[r.id]=s; } return s; };
function status(r){ const s=getS(r); if(!s) return 'new'; if(s[1]>=21) return 'mastered'; if(s[1]>=7) return 'review'; return 'learning'; }
const ST_LABEL = {new:'new', learning:'learning', review:'reviewing', mastered:'mastered'};
function grade(r, g){ // 1 again 2 hard 3 good 4 easy
  const d=srsDoc(r.L); const t=today(); const s=getS(r); const isNew=!s;
  d.c[r.id]=fsrsNext(s, g, t);
  logDay(isNew?'n':'r', g>1, r.L); Store.touch('srs-'+r.L);
}
function logDay(kind, ok, lv){ const m=Store.get('meta'); const k=dayKey(today()); const e=m.log[k]||(m.log[k]={r:0,n:0,ok:0,bad:0,nl:{}});
  if(kind==='n'){ e.n++; e.nl=e.nl||{}; e.nl[lv]=(e.nl[lv]||0)+1; } else if(kind==='r') e.r++;
  if(ok) e.ok++; else e.bad++; Store.touch('meta'); }
function newToday(lv){ const e=Store.get('meta').log[dayKey(today())]; return e&&e.nl&&e.nl[lv]||0; }
function mark(r, ok){ const m=Store.get('meta'); const q=m.q[r.id]||[0,0,0,0]; if(ok){ q[0]++; q[3]=(q[3]||0)+1; } else { q[1]++; q[2]=today(); q[3]=0; } m.q[r.id]=q; Store.touch('meta'); }
const isWeak = r => { const q=Store.get('meta').q[r.id]; const s=getS(r); const recovered=q&&(q[3]||0)>=3; const recentMistake=q&&q[1]>0&&!recovered&&(q[2]? today()-q[2]<=30 : q[1]>=q[0]*0.5); const unstableAfterLapses=s&&s[4]>=2&&s[1]<21; return !!(recentMistake||unstableAfterLapses); };
const isStar = r => !!Store.get('meta').stars[r.id];
const dueCount = lv => { const t=today(); const c=srsDoc(lv).c; let n=0; for (const id in c) if(c[id][0]<=t && BYID[id]) n++; return n; };
function streak(){ const log=Store.get('meta').log; let n=0, t=today(); if(!log[dayKey(t)]) t--; while(log[dayKey(t)] && (log[dayKey(t)].r+log[dayKey(t)].n)>0){ n++; t--; } return n; }

/* ---------------- speech ---------------- */
const TTS = { voices:[], v:null,
  load(){ if(!('speechSynthesis' in window)) return; const all=speechSynthesis.getVoices(); this.voices=all.filter(v=>/^de(-|_|$)/i.test(v.lang));
    const want=Store.get('meta').settings.voice; this.v = this.voices.find(v=>v.name===want) || this.voices.find(v=>/de-DE/i.test(v.lang)&&/Google|Anna|Petra|Helena|Katja|Markus|Yannick/i.test(v.name)) || this.voices[0] || null; fillVoices(); },
  clean(t){ return String(t).replace(/\bj-n\b/g,'jemanden').replace(/\bj-m\b/g,'jemandem').replace(/\bj-s\b/g,'jemandes').replace(/\betw\./g,'etwas').replace(/\(.*?\)/g,'').replace(/\s*\/\s*/g,', ').replace(/[+…]/g,' ').replace(/\s+/g,' ').trim(); },
  say(t, rate){ if(!('speechSynthesis' in window)){ toast('This browser has no speech output.'); return; }
    speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(this.clean(t)); u.lang='de-DE'; if(this.v) u.voice=this.v;
    u.rate = rate || Store.get('meta').settings.rate || 0.9; speechSynthesis.speak(u); }
};
if('speechSynthesis' in window){ speechSynthesis.onvoiceschanged = () => TTS.load(); }
const sayWord = r => AUDIO.word(r);

/* ---------------- forms ---------------- */
const IRR = {
 sein:['bin','bist','ist','sind','seid','sind'], haben:['habe','hast','hat','haben','habt','haben'], werden:['werde','wirst','wird','werden','werdet','werden'],
 wissen:['weiß','weißt','weiß','wissen','wisst','wissen'], tun:['tue','tust','tut','tun','tut','tun'], können:['kann','kannst','kann','können','könnt','können'],
 müssen:['muss','musst','muss','müssen','müsst','müssen'], dürfen:['darf','darfst','darf','dürfen','dürft','dürfen'], wollen:['will','willst','will','wollen','wollt','wollen'],
 sollen:['soll','sollst','soll','sollen','sollt','sollen'], mögen:['mag','magst','mag','mögen','mögt','mögen'], möchten:['möchte','möchtest','möchte','möchten','möchtet','möchten']};
const PRON = ['ich','du','er/sie/es','wir','ihr','sie/Sie'];
const REFL = ['mich','dich','sich','uns','euch','sich'];
function verbInfo(r){
  let inf = r.w.replace(/\(.*?\)/g,'').trim(); let refl=false;
  if(/^sich /.test(inf)){ refl=true; inf=inf.slice(5).trim(); }
  if(/[\s\/,]/.test(inf)) return null;
  const vf=r.vf||{}; let er=(vf.pr||'').replace(/^(er|sie|es)\s+/,'').trim(); let part='';
  let erBase=er; const sp=er.split(/\s+/);
  if(sp.length===2){ erBase=sp[0]; part=sp[1]; if(!inf.startsWith(part)) return null; }
  else if(sp.length>2) return null;
  const base = part ? inf.slice(part.length) : inf;
  return {inf, base, part, erBase, refl, vf};
}
function presentTable(r){
  const v=verbInfo(r); if(!v) return null; const {base,part,erBase,refl}=v;
  let f;
  if(IRR[base]) f=IRR[base].slice();
  else {
    if(!erBase) return null;
    let stem, ich;
    if(/[eu]ln$|eln$/.test(base)){ stem=base.slice(0,-1); ich=base.slice(0,-3)+'le'; }
    else if(/ern$/.test(base)){ stem=base.slice(0,-1); ich=stem+'e'; }
    else if(/en$/.test(base)){ stem=base.slice(0,-2); ich=stem+'e'; }
    else return null;
    let du;
    if(/[td]$/.test(stem) && !/et$/.test(erBase)){ du = /dt$/.test(erBase)? erBase.slice(0,-1)+'st' : erBase+'st'; }
    else if(/t$/.test(erBase)){ const b=erBase.slice(0,-1); du = /(s|ß|z|x)$/.test(b) ? erBase : b+'st'; }
    else du = erBase+'st';
    const ihr = /([td]|[^aeiouäöülrh][mn])$/.test(stem) && !/(ern|eln)$/.test(base) ? stem+'et' : stem+'t';
    f=[ich,du,erBase,base,ihr,base];
  }
  return f.map((x,i)=> PRON[i]+' '+x+(refl?' '+REFL[i]:'')+(part?' '+part:''));
}
function pretTable(r){
  const v=verbInfo(r); if(!v||!v.vf.pt) return null; let pt=v.vf.pt.replace(/^(er|sie|es)\s+/,'').trim(); const sp=pt.split(/\s+/); if(sp.length>2) return null;
  const p=sp[0], part=sp[1]||'';
  let f; if(/te$/.test(p)) f=[p,p+'st',p,p+'n',p+'t',p+'n'];
  else if(/e$/.test(p)) f=[p,p+'st',p,p+'n',p+'t',p+'n'];
  else { const du=/(s|ß|z)$/.test(p)? p+'t' : (/[td]$/.test(p)? p+'est' : p+'st'); const ihr=/[td]$/.test(p)? p+'et' : p+'t'; f=[p,du,p,p+'en',ihr,p+'en']; }
  return f.map((x,i)=>PRON[i]+' '+x+(v.refl?' '+REFL[i]:'')+(part?' '+part:''));
}
function perfTable(r){
  const v=verbInfo(r); if(!v||!v.vf.pf) return null; const m=v.vf.pf.match(/^(hat|ist|hat\/ist|ist\/hat)\s+(.+)$/); if(!m) return null;
  const aux = m[1].startsWith('ist') ? ['bin','bist','ist','sind','seid','sind'] : ['habe','hast','hat','haben','habt','haben'];
  return aux.map((a,i)=>PRON[i]+' '+a+(v.refl?' '+REFL[i]:'')+' '+m[2]);
}
const NDECL = /^(Mensch|Herr|Nachbar|Bauer|Held|Prinz|Fürst|Graf|Bär|Narr|Kunde|Junge|Kollege|Affe|Löwe|Hase|Riese|Zeuge|Experte|Erbe|Bote|Name|Gedanke|Buchstabe|Glaube|Wille|Friede|Funke|Patient|Student|Präsident|Assistent|Agent|Elefant|Lieferant|Praktikant|Doktorand|Diamant|Journalist|Tourist|Polizist|Spezialist|Christ|Pianist|Biologe|Psychologe|Kollege|Pädagoge|Soldat|Kandidat|Automat|Demokrat|Diplomat|Fotograf|Philosoph|Planet|Komet|Architekt|Satellit|Chirurg|Kamerad|Pilot|Idiot|Monarch)$/;
const GEN_NS = /^(Name|Gedanke|Buchstabe|Glaube|Wille|Friede|Funke|Same|Haufe)$/;
function nounForms(r){
  if(!r.a || /[\/,]/.test(r.w)) return null;
  const sg = r.w.replace(/^(der|die|das)\s+/,'').replace(/\(.*?\)/g,'').trim(); if(!sg || /\s/.test(sg)) return null;
  let pl = (r.p||'').replace(/^die\s+/,'').split(/[,;]| or | oder /)[0].trim(); if(/kein|nur|Plural|meist|Sg\./i.test(r.p||'')) pl='';
  const a=r.a; let akk=sg, dat=sg, gen=sg; const last=sg.split('-').pop();
  const nd = a==='der' && (NDECL.test(last) || (pl && (pl===sg+'n'||pl===sg+'en') && /(e|ent|ant|ist|oge|at|af|ot|ad)$/.test(sg) && !/(Staat|See|Typ|Muskel|Nerv|Vetter|Schmerz|Strahl|Dorn|Fleck|Mast|Zeh|Bett|Monat|Salat|Apparat|Spinat|Draht|Rat|Pfad|Grad|Rad|Bad|Brot|Boot|Not|Tod|Abend|Mond|Hund|Freund)$/i.test(last)));
  const syl = (sg.match(/[aeiouäöüy]+/gi)||[]).length;
  if(a!=='die'){
    if(nd){ const add = /e$/.test(sg)? 'n' : /^Herr$/.test(last)? 'n':'en'; akk=dat=sg+add; gen = GEN_NS.test(last)? sg+'ns' : sg+add; }
    else if(/nis$/.test(sg)) gen=sg+'ses';
    else if(/(us|os|ismus)$/.test(sg) && syl>1) gen=sg;
    else if(/(s|ß|x|z|sch|tz)$/.test(sg)) gen=sg+'es';
    else if(/[aeiouy]$/i.test(sg)) gen=sg+'s';
    else gen = syl<=1 ? sg+'(e)s' : sg+'s';
  }
  const art = {der:['der','den','dem','des'], das:['das','das','dem','des'], die:['die','die','der','der']}[a];
  const rows=[['Nom',art[0]+' '+sg],['Akk',art[1]+' '+akk],['Dat',art[2]+' '+dat],['Gen',art[3]+' '+gen]];
  let plRows=null;
  if(pl){ const dpl = /[ns]$/.test(pl)? pl : pl+'n'; plRows=[['Nom','die '+pl],['Akk','die '+pl],['Dat','den '+dpl],['Gen','der '+pl]]; }
  return {rows, plRows, nd};
}
const stressHTML = s => esc(s).replace(/\[(.+?)\]/g,'<span class="sl">$1</span>').replace(/\{(.+?)\}/g,'<span class="ss">$1</span>');
function wordHTML(r){ if(r.a && !isPhrase(r)){ const rest=r.w.replace(/^(der|die|das)\s+/,''); return `<span class="g-${r.a}">${esc(r.a)}</span> ${esc(rest)}`; } return esc(r.w); }
function gclass(r){ return isPhrase(r)?'p':(r.a||''); }

/* ---------------- UI state ---------------- */
const UI = { lv:'A1', tab:'today', sel:null, limit:150 };
try{ const u=JSON.parse(localStorage.getItem('wsAB:ui')||'{}'); const OLDLV={'A1.1':'A1','A1.2':'A1','A2.1':'A2','A2.2':'A2','B1.1':'B1','B1.2':'B1','TH':'B1'}; if(OLDLV[u.lv]) u.lv=OLDLV[u.lv]; if(LEVELS.includes(u.lv)) UI.lv=u.lv; if(u.tab==='practice') u.tab='cards'; if(u.tab==='more') u.tab='notes'; if(['today','words','phrases','cards','ppractice','drills','reader','listen','fsp','notes','grammar','progress'].includes(u.tab)) UI.tab=u.tab; }catch(e){}
const saveUI = () => { try{ localStorage.setItem('wsAB:ui', JSON.stringify({lv:UI.lv, tab:UI.tab})); }catch(e){} };

function renderLevels(){
  $('#levels').innerHTML = LEVELS.map(lv => { const a=DATA[lv]; let m=0,rv=0,l=0;
    for (const r of a){ const s=getS(r); if(!s) continue; if(s[1]>=21) m++; else if(s[1]>=7) rv++; else l++; }
    const n=Math.max(1,a.length), w=x=>(x/n*100).toFixed(1)+'%';
    return `<button class="lv" data-lv="${lv}" aria-pressed="${lv===UI.lv}"><span class="n">${LV_NAME[lv]}</span><span class="s">${a.length} entries · ${dueCount(lv)} due</span>
    <span class="bar"><i style="width:${w(m)};background:var(--good)"></i><i style="width:${w(rv)};background:var(--der)"></i><i style="width:${w(l)};background:var(--warn)"></i></span></button>`; }).join('');
  $('#dueAll').textContent = LEVELS.reduce((s,l)=>s+dueCount(l),0);
  $('#streak').textContent = streak();
}
$('#levels').addEventListener('click', e => { const b=e.target.closest('.lv'); if(!b) return; UI.lv=b.dataset.lv; UI.sel=null; UI.limit=150; saveUI(); stopSession(); renderAll(); });
const PRACTICE_TABS=['cards','ppractice','drills','reader','listen'];
const navGroup = t => PRACTICE_TABS.includes(t) ? 'practice' : ['notes','grammar','progress'].includes(t) ? 'more' : t;
document.querySelectorAll('nav.tabs button').forEach(b => b.addEventListener('click', () => {
  const n=b.dataset.nav;
  UI.tab = n==='practice' ? (PRACTICE_TABS.includes(UI.tab)?UI.tab:'cards') : n==='more' ? (['notes','grammar','progress'].includes(UI.tab)?UI.tab:'notes') : n;
  UI.sel=null; saveUI(); renderTabs();
}));
document.addEventListener('click', e => { const b=e.target.closest('[data-subtab]'); if(!b) return; UI.tab=b.dataset.subtab; UI.sel=null; saveUI(); renderTabs(); });
function renderTabs(){
  const group=navGroup(UI.tab);
  document.querySelectorAll('nav.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.nav===group));
  for (const t of ['today','words','phrases','cards','ppractice','drills','reader','listen','fsp','notes','grammar','progress']) $('#v-'+t).hidden = t!==UI.tab;
  document.querySelectorAll('[data-subtab]').forEach(b=>b.setAttribute('aria-selected', b.dataset.subtab===UI.tab));
  if(UI.tab==='today') renderToday(); if(UI.tab==='fsp' && !$('#fspArea')) renderFsp();
  if(UI.tab==='words') renderList(); if(UI.tab==='phrases') renderPhrases(); if(UI.tab==='cards') renderCardsPanel(); if(UI.tab==='ppractice') renderPhrasePracticePanel(); if(UI.tab==='notes') renderNotes(); if(UI.tab==='grammar') renderGrammar(); if(UI.tab==='progress') renderProgress();
  if((UI.tab==='reader'||UI.tab==='listen') && window.WSP) WSP.render(UI.tab);
  if(UI.tab==='drills') topicOptions($('#dTopic'), $('#dAllLv').checked? ALL() : DATA[UI.lv], 'All topics');
  if(UI.tab==='drills' && !$('#drillArea').innerHTML) $('#drillArea').innerHTML = `<div class="panel empty">Choose a drill on the left. The article drill uses nouns only; verb forms only verbs with known forms.</div>`;
}
function renderAll(){ renderLevels(); renderTabs(); }

/* ---------------- word list ---------------- */
['#q','#fKind','#fStatus','#fSort','#fAll','#fLek','#fTopic','#fPri'].forEach(s => $(s).addEventListener('input', () => { UI.limit=150; renderList(); }));
function filtered(){
  const q=searchNorm($('#q').value); const all=$('#fAll').checked || !!q; const tpc=$('#fTopic').value; const pri=$('#fPri').value; const k=$('#fKind').value, st=$('#fStatus').value, sort=$('#fSort').value, lek=$('#fLek').value;
  let arr = (all ? ALL() : DATA[UI.lv]).filter(r=>!isPhrase(r));
  const notes = Store.get('notes-'+UI.lv).w;
  arr = arr.filter(r => {
    if(k!=='all' && kindOf(r)!==k) return false;
    if(tpc && r.tp!==tpc) return false;
    if(pri && r.pri!==pri) return false;
    if(lek && !all && r.lek!==lek) return false;
    if(st!=='all'){ if(st==='star'){ if(!isStar(r)) return false; } else if(st==='weak'){ if(!isWeak(r)) return false; }
      else if(st==='noted'){ if(!Store.get('notes-'+r.L).w[r.id]) return false; } else if(status(r)!==st) return false; }
    return true; });
  if(q){ const az=(a,b)=>a.w.replace(/^(der|die|das)\s+/,'').localeCompare(b.w.replace(/^(der|die|das)\s+/,''),'de'), fq=(a,b)=>(b.fq||0)-(a.fq||0);
    return searchRank(arr, q, sort==='az'?az : sort==='freq'?fq : (a,b)=>studyOrder(a,b)||fq(a,b)); }
  if(sort==='az') arr=arr.slice().sort((a,b)=>a.w.replace(/^(der|die|das)\s+/,'').localeCompare(b.w.replace(/^(der|die|das)\s+/,''),'de'));
  else if(sort==='freq') arr=arr.slice().sort((a,b)=>(b.fq||0)-(a.fq||0));
  return arr;
}
function renderList(){
  const lekSel=$('#fLek');
  const leks=[...new Set(DATA[UI.lv].map(r=>r.lek).filter(Boolean))];
  if(leks.length){ const cur=leks.includes(lekSel.value)?lekSel.value:'';
    lekSel.innerHTML=`<option value="">${UI.lv==='MY'?'All lists':'All lessons'}</option>`+leks.map(l=>`<option ${l===cur?'selected':''}>${esc(l)}</option>`).join(''); lekSel.hidden=false; }
  else { lekSel.hidden=true; lekSel.value=''; }
  topicOptions($('#fTopic'), $('#fAll').checked? ALL() : DATA[UI.lv], 'All topics');
  const priSel=$('#fPri'); priSel.hidden = !($('#fAll').checked || DATA[UI.lv].some(r=>r.pri)); if(priSel.hidden) priSel.value='';
  $('#myTools').hidden = UI.lv!=='MY';
  const arr=filtered(); const shown=arr.slice(0,UI.limit);
  const qOn=!!searchNorm($('#q').value);
  $('#count').textContent = qOn ? `${arr.length} results in all levels`+(arr.exOnly?' · found only in example sentences':'') : $('#fAll').checked ? `${arr.length} results in all levels` + ($('#fTopic').value?` · ${TP_NAME[$('#fTopic').value]}`:'') : `${arr.length} of ${DATA[UI.lv].filter(r=>!isPhrase(r)).length} · ${LV_NAME[UI.lv]} (${LV_SRC[UI.lv]})` + (DATA[UI.lv].some(r=>r.pri)?' · Core/Useful/Extended = study priority':'');
  $('#list').innerHTML = shown.length ? shown.map(r => { const s=status(r);
    return `<div class="row" role="button" tabindex="0" data-id="${r.id}" aria-current="${UI.sel===r.id}"><span class="gdot ${gclass(r)}"></span>
      <span style="min-width:0"><span class="w">${wordHTML(r)}</span> ${r.L!==UI.lv?`<span class="tag">${r.L}</span>`:''} ${r.pri?`<span class="tag pri ${r.pri}">${r.pri==='core'?'Core':r.pri==='useful'?'Useful':'Extended'}</span>`:''}<br><span class="e">${esc(r.e||'')}</span></span>
      <span class="meta"><button class="play sm row-play" type="button" data-row-say="${r.id}" aria-label="Pronounce ${esc(r.w)}" title="Pronounce">${PLAY}</button>${isStar(r)?'<span class="star">★</span>':''}<span class="st ${s}">${ST_LABEL[s]}</span></span></div>`; }).join('')
    + (arr.length>UI.limit?`<button class="more" id="moreBtn">${arr.length-UI.limit} more</button>`:'') : (UI.lv==='MY'&&!DATA.MY.length? `<div class="empty">No words of your own yet. Tap “+ Add word” or import a list (e.g. from Anki: German⇥English).</div>` : `<div class="empty">No results. Change the filters or tick “all levels”.</div>`);
  if(!UI.sel || !BYID[UI.sel]) { if(window.innerWidth>900 && shown[0]) UI.sel=shown[0].id; }
  renderDetail();
}
$('#list').addEventListener('click', e => {
  const p=e.target.closest('[data-row-say]'); if(p){ e.stopPropagation(); const r=BYID[p.dataset.rowSay]; if(r) AUDIO.word(r); return; }
  if(e.target.id==='moreBtn'){ UI.limit+=300; renderList(); return; }
  const b=e.target.closest('.row'); if(!b) return; UI.sel=b.dataset.id; document.querySelectorAll('.row[aria-current="true"]').forEach(x=>x.setAttribute('aria-current','false')); b.setAttribute('aria-current','true'); renderDetail(true); });
$('#list').addEventListener('keydown', e => {
  if(e.target.closest('[data-row-say]')) return;
  const b=e.target.closest('.row'); if(!b) return;
  if(e.key==='Enter'||e.key===' '){ e.preventDefault(); b.click(); }
});

function saveDetailNoteNow(){
  const r=BYID[UI.sel], box=$('#wNote'); if(!r||!box) return;
  const d=Store.get('notes-'+r.L), v=box.value.trim(); if(v) d.w[r.id]=v; else delete d.w[r.id]; Store.touch('notes-'+r.L);
}
function moveDetail(step){
  const arr=filtered(), i=arr.findIndex(x=>x.id===UI.sel), j=i+step;
  if(i<0||j<0||j>=arr.length) return;
  saveDetailNoteNow(); UI.sel=arr[j].id;
  if(j>=UI.limit) UI.limit=j+1;
  renderList(); renderDetail(true);
  const row=[...document.querySelectorAll('#list .row')].find(x=>x.dataset.id===UI.sel);
  if(row) row.scrollIntoView({block:'nearest'});
  const el=$('#detail'); if(el) el.scrollTop=0;
}

function formsSection(r){
  let h='';
  const k=kindOf(r);
  if(k==='noun' || (r.a && !isPhrase(r))){
    const nf=nounForms(r);
    h+=`<div class="sec"><h4>Noun</h4><div class="d-sub" style="margin-top:0"><span class="tag ${r.a}">${esc(r.a)} · ${({der:'masculine',die:'feminine',das:'neuter'})[r.a]||''}</span>${r.p?`<span>Plural: <b>${esc(r.p)}</b></span>`:''}</div>`;
    if(nf){ h+=`<div class="tbl-wrap"><table class="forms"><tr><th></th><th>Singular</th>${nf.plRows?'<th>Plural</th>':''}</tr>${nf.rows.map((x,i)=>`<tr><th>${x[0]}</th><td>${esc(x[1])}</td>${nf.plRows?`<td>${esc(nf.plRows[i][1])}</td>`:''}</tr>`).join('')}</table></div>
      <p class="hint">${nf.nd?'n-declension: ending -(e)n in all cases except nominative singular. ':''}Declension generated by rule – genitive variants (-s/-es) are often both correct.</p>`; }
    h+='</div>';
  }
  if(r.vf){
    const vf=r.vf; h+=`<div class="sec"><h4>Verb forms</h4><div class="tbl-wrap"><table class="forms"><tr><th>Present (er)</th><th>Simple past</th><th>Perfect</th></tr><tr><td>${esc(vf.pr||'–')}</td><td>${esc(vf.pt||'–')}</td><td>${esc(vf.pf||'–')}</td></tr></table></div>`;
    if(r.c) h+=`<p class="hint">Case / object: ${esc(r.c)}</p>`;
    const pr=presentTable(r), pt=pretTable(r), pf=perfTable(r);
    if(pr||pt||pf){ h+=`<details style="margin-top:6px"><summary>Show conjugation</summary><div class="tbl-wrap"><table class="forms"><tr>${pr?'<th>Present</th>':''}${pt?'<th>Simple past</th>':''}${pf?'<th>Perfect</th>':''}</tr>`;
      for(let i=0;i<6;i++) h+=`<tr>${pr?`<td>${esc(pr[i])}</td>`:''}${pt?`<td>${esc(pt[i])}</td>`:''}${pf?`<td>${esc(pf[i])}</td>`:''}</tr>`;
      h+=`</table></div><p class="hint">Tables derived from infinitive + er-form; check irregular cases in a textbook.</p></details>`; }
    h+='</div>';
  }
  if(r.k){ h+=`<div class="sec"><h4>Comparison</h4><p style="margin:0">${esc(r.w)} – <b>${esc(r.k[0])}</b> – <b>${esc(r.k[1])}</b></p><p class="hint">Generated by rule (only if the adjective can be compared).</p></div>`; }
  return h;
}
function renderDetail(open){
  const el=$('#detail'); const r=BYID[UI.sel];
  if(!r){ el.innerHTML=`<div class="empty">Select a word to see pronunciation, forms, examples and notes.</div>`; if(window.innerWidth<=900) el.hidden=true; return; }
  if(window.innerWidth<=900) el.hidden = !open && el.hidden;
  if(open) el.hidden=false;
  const note=Store.get('notes-'+r.L).w[r.id]||''; const s=getS(r);
  const nav=filtered(), navPos=nav.findIndex(x=>x.id===r.id);
  const typ = isPhrase(r)? (r.ctx||r.cat||r.lek||'Redemittel') : (r.t||'');
  el.innerHTML = `
  <div class="d-head"><div style="min-width:0"><p class="hint" style="margin:0 0 4px">${esc(LV_NAME[r.L])}${r.lek?' · '+esc(r.lek):''}${typ?' · '+esc(typ):''}${r.tp?` · <span class="tag">${esc(TP_NAME[r.tp])}</span>`:''}${r.pri?` · <span class="tag pri ${r.pri}">${r.pri==='core'?'Core':r.pri==='useful'?'Useful':'Extended'}</span>`:''}</p>
    <h2 class="d-word">${wordHTML(r)}</h2></div>
    <div style="display:flex;gap:6px"><button class="play" data-say="w" aria-label="Pronunciation">${PLAY}</button><button class="iconbtn d-close" id="dClose">Close</button></div></div>
  <div class="d-sub">${r.ipa?`<span class="ipa">/${esc(r.ipa)}/</span>`:''}${r.s?`<span class="stress" title="Stress: underlined = long, dotted = short">${stressHTML(r.s)}</span>`:''}
    <button class="btn ghost sm" data-say="slow">slow</button></div>
  <p class="en">${esc(r.e||'')}</p>
  ${r.lay?`<div class="sec"><h4>Patient-friendly German</h4><p style="margin:0"><b>${esc(r.lay)}</b></p></div>`:''}
  ${r.reg?`<p class="hint" style="margin:4px 0 0">Register: ${esc(r.reg==='patient-facing'?'patient-facing':r.reg==='doctor-to-doctor'?'doctor-to-doctor':r.reg==='medical-term'?'medical terminology':r.reg==='admin'?'administrative':r.reg==='patient-response'?'patient response':'clinical')}</p>`:''}
  ${r.mt?'<p class="hint" style="margin:0">Translation machine-assisted.</p>':''}
  ${r.g && !/^(noun|verb|adj|adv)/.test(r.g)?`<p class="hint" style="margin:4px 0 0">${esc(r.g)}</p>`:''}
  ${formsSection(r)}
  ${r.x&&r.x.length?`<div class="sec"><h4>Examples</h4>${r.x.map((x,i)=>`<div class="ex"><button class="play" data-ex="${i}" aria-label="Play example">${PLAY}</button><div><div class="de">${esc(x[0])}</div><div class="tr">${esc(x[1]||'')}</div></div></div>`).join('')}</div>`:''}
  ${r.n?`<div class="sec"><h4>Note</h4><p style="margin:0">${esc(r.n)}</p></div>`:''}
  ${r.r?`<div class="sec"><h4>Word family &amp; related</h4><p style="margin:0">${esc(r.r)}</p></div>`:''}
  ${r.i?`<details class="sec"><summary>More info</summary><p>${esc(r.i)}</p></details>`:''}
  <div class="sec"><h4>My note</h4><textarea class="note-box" id="wNote" placeholder="Memory aid, own sentence, mistakes…">${esc(note)}</textarea></div>
  <div class="actions">
    ${r.L==='MY'?'<button class="btn ghost sm" id="dEdit">Edit</button>':''}
    <button class="btn ghost sm" id="dStar">${isStar(r)?'★ Starred':'☆ Star'}</button>
    <button class="btn ghost sm" id="dKnown">${s&&s[1]>=21?'Back to learning':'I know this'}</button>
    <span class="st ${status(r)}" style="align-self:center">${ST_LABEL[status(r)]}${s?` · next review ${s[0]<=today()?'today':'in '+(s[0]-today())+' d'}`:''}</span>
  </div>
  <p class="hint" style="margin-top:10px">Source: ${esc(r.src||LV_SRC[r.L])}</p>
  <div class="d-nav"><button class="btn ghost sm" id="dPrev" aria-label="Previous word" ${navPos<=0?'disabled':''}>← Back</button><div class="d-nav-audio"><span class="hint">${navPos>=0?navPos+1+' / '+nav.length:''}</span><button class="play" data-say="w" aria-label="Pronunciation" title="Pronounce word">${PLAY}</button></div><button class="btn ghost sm" id="dNext" ${navPos<0||navPos>=nav.length-1?'disabled':''}>Next →</button></div>`;
  const dc=$('#dClose'); if(dc) dc.onclick=()=>{ if(history.state&&history.state.d) history.back(); else el.hidden=true; };
  const dp=$('#dPrev'), dn=$('#dNext'); if(dp) dp.onclick=()=>moveDetail(-1); if(dn) dn.onclick=()=>moveDetail(1);
  if(open && window.innerWidth<=900 && !(history.state&&history.state.d)) try{ history.pushState({d:1},''); }catch(e){}
  el.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>AUDIO.word(r, b.dataset.say==='slow'?0.65:undefined));
  const me=$('#dEdit'); if(me) me.onclick=()=>openWordModal(r);
  el.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>AUDIO.example(r, +b.dataset.ex));
  let nt; $('#wNote').addEventListener('input', e => { clearTimeout(nt); nt=setTimeout(()=>{ const d=Store.get('notes-'+r.L); const v=e.target.value.trim(); if(v) d.w[r.id]=v; else delete d.w[r.id]; Store.touch('notes-'+r.L); }, 600); });
  $('#dStar').onclick=()=>{ const m=Store.get('meta'); if(m.stars[r.id]) delete m.stars[r.id]; else m.stars[r.id]=1; Store.touch('meta'); renderList(); };
  $('#dKnown').onclick=()=>{ const d=srsDoc(r.L); const t=today(); if(s&&s[1]>=21) d.c[r.id]=[t,1,6,(s[3]||0),s[4]||0,t]; else d.c[r.id]=[t+30,30,3,1,0,t]; Store.touch('srs-'+r.L); renderLevels(); renderList(); };
}

/* ---------------- phrases ---------------- */
let PHRASE_ROLE='';
function phraseBase(){
  let arr=($('#pAll').checked||searchNorm($('#pq').value)?ALL():DATA[UI.lv]).filter(isPhrase);
  if(PHRASE_ROLE) arr=arr.filter(r=>r.role===PHRASE_ROLE);
  return arr;
}
function fillPhraseContexts(){
  const sel=$('#pContext'), cur=sel.value, counts={};
  for(const r of phraseBase()){ const c=r.cat||r.ctx||''; if(c) counts[c]=(counts[c]||0)+1; }
  const vals=Object.entries(counts).sort((a,b)=>a[0].localeCompare(b[0],'de'));
  sel.innerHTML='<option value="">All situations</option>'+vals.map(([c,n])=>`<option value="${esc(c)}">${esc(c)} (${n})</option>`).join('');
  if(counts[cur]) sel.value=cur;
}
function phraseFiltered(){
  const q=searchNorm($('#pq').value), tpc=$('#pTopic').value, ctx=$('#pContext').value, st=$('#pStatus').value, sort=$('#pSort').value;
  let arr=phraseBase();
  if(tpc) arr=arr.filter(r=>r.tp===tpc);
  if(ctx) arr=arr.filter(r=>(r.cat||r.ctx||'')===ctx);
  if(st!=='all') arr=arr.filter(r=> st==='star'?isStar(r) : st==='weak'?isWeak(r) : status(r)===st);
  if(q) return searchRank(arr, q, sort==='az'?(a,b)=>a.w.localeCompare(b.w,'de'):studyOrder);
  if(sort==='az') arr=arr.slice().sort((a,b)=>a.w.localeCompare(b.w,'de'));
  return arr;
}
function renderPhrases(){
  const source=$('#pAll').checked?ALL():DATA[UI.lv];
  const allP=source.filter(isPhrase);
  topicOptions($('#pTopic'), PHRASE_ROLE?allP.filter(r=>r.role===PHRASE_ROLE):allP, 'All topics');
  fillPhraseContexts();
  document.querySelectorAll('#phraseCats [data-prole]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.prole===PHRASE_ROLE)));
  document.querySelectorAll('[data-pcount]').forEach(s=>{
    const role=s.dataset.pcount;
    const n=role?allP.filter(r=>r.role===role).length:allP.length;
    s.textContent=`(${n})`;
  });
  const arr=phraseFiltered(), total=phraseBase().length;
  $('#pCount').textContent=$('#pAll').checked?`${arr.length} phrase${arr.length===1?'':'s'} in all levels`:`${arr.length} of ${total} · ${LV_NAME[UI.lv]}`;
  $('#pPracticeHint').textContent=arr.length?`${Math.min(arr.length,60)} cards from the current selection`:'No cards in this selection';
  $('#pPractice').disabled=!arr.length;
  $('#phraseList').innerHTML=arr.length?arr.slice(0,300).map(r=>{
    const sub=[phraseRoleLabel(r),r.cat||r.ctx||'',r.e||''].filter(Boolean).join(' · ');
    return `<button class="row" data-pid="${r.id}" aria-current="${UI.sel===r.id}"><span class="gdot p"></span><span style="min-width:0"><span class="w">${phraseDisplayHTML(r.w)}</span>${r.L!==UI.lv?` <span class="tag">${esc(r.L)}</span>`:''}<br><span class="e">${esc(sub)}</span></span><span class="st ${status(r)}">${ST_LABEL[status(r)]}</span></button>`;
  }).join(''):`<div class="empty">No phrases in this selection.</div>`;
  renderPhraseDetail(false);
}
['#pq','#pStatus','#pTopic','#pContext','#pSort','#pAll'].forEach(sel=>$(sel).addEventListener('input',()=>{UI.sel=null;renderPhrases();}));
$('#phraseCats').addEventListener('click',e=>{const b=e.target.closest('[data-prole]');if(!b)return;PHRASE_ROLE=b.dataset.prole;UI.sel=null;$('#pContext').value='';renderPhrases();});
$('#phraseList').addEventListener('click',e=>{const b=e.target.closest('[data-pid]');if(!b)return;UI.sel=b.dataset.pid;renderPhrases();renderPhraseDetail(true);});
$('#pPractice').addEventListener('click',()=>{
  const q=phraseFiltered().slice(0,120);
  if(!q.length)return;
  PP_PRESET=q.slice();
  UI.tab='ppractice'; saveUI(); renderTabs();
  $('#ppScope').value='current';
  startPhrasePractice(q);
});
function movePhraseDetail(d){const a=phraseFiltered(),i=a.findIndex(r=>r.id===UI.sel),n=a[i+d];if(!n)return;UI.sel=n.id;renderPhrases();renderPhraseDetail(true);}
function renderPhraseDetail(open){
  const el=$('#phraseDetail'), r=BYID[UI.sel];
  if(!r||!isPhrase(r)){el.innerHTML='<div class="empty">Select a phrase to see meaning, examples and notes.</div>';if(window.innerWidth<=900)el.hidden=true;return;}
  if(window.innerWidth<=900) el.hidden=!open&&el.hidden; if(open) el.hidden=false;
  const note=Store.get('notes-'+r.L).w[r.id]||'', s=getS(r), nav=phraseFiltered(), pos=nav.findIndex(x=>x.id===r.id);
  const context=r.cat||r.ctx||'';
  el.innerHTML=`<div class="d-head"><div style="min-width:0"><p class="hint" style="margin:0 0 4px">${esc(LV_NAME[r.L])} · ${esc(phraseRoleLabel(r))}${context?' · '+esc(context):''}${r.tp?` · <span class="tag">${esc(TP_NAME[r.tp])}</span>`:''}</p><h2 class="d-word">${phraseDisplayHTML(r.w)}</h2></div><div style="display:flex;gap:6px"><button class="play" data-psay="w" aria-label="Pronunciation">${PLAY}</button><button class="iconbtn d-close" id="pClose">Close</button></div></div>
  ${r.ipa||r.s?`<div class="d-sub">${r.ipa?`<span class="ipa">/${esc(r.ipa)}/</span>`:''}${r.s?`<span class="stress">${stressHTML(r.s)}</span>`:''}<button class="btn ghost sm" data-psay="slow">slow</button></div>`:''}
  <p class="en">${esc(r.e||'')}</p>
  <div class="phrase-rolehint"><b>${esc(phraseRoleLabel(r))}:</b> ${esc(phraseRoleHint(r))}</div>
  ${context?`<div class="sec"><h4>Situation</h4><p style="margin:0">${esc(context)}</p></div>`:''}
  ${r.x&&r.x.length?`<div class="sec"><h4>Examples</h4>${r.x.map((x,i)=>`<div class="ex"><button class="play" data-pex="${i}" aria-label="Play example">${PLAY}</button><div><div class="de">${esc(x[0])}</div><div class="tr">${esc(x[1]||'')}</div></div></div>`).join('')}</div>`:''}
  ${r.n?`<div class="sec"><h4>Note</h4><p style="margin:0">${esc(r.n)}</p></div>`:''}
  ${r.i?`<details class="sec"><summary>More info</summary><p>${esc(r.i)}</p></details>`:''}
  <div class="sec"><h4>My note</h4><textarea class="note-box" id="pNote" placeholder="Situation, own variation, memory aid…">${esc(note)}</textarea></div>
  <div class="actions"><button class="btn ghost sm" id="pStar">${isStar(r)?'★ Starred':'☆ Star'}</button><button class="btn ghost sm" id="pKnown">${s&&s[1]>=21?'Back to learning':'I know this'}</button><span class="st ${status(r)}" style="align-self:center">${ST_LABEL[status(r)]}${s?` · next review ${s[0]<=today()?'today':'in '+(s[0]-today())+' d'}`:''}</span></div>
  <p class="hint" style="margin-top:10px">Source: ${esc(r.src||LV_SRC[r.L])}</p>
  <div class="d-nav"><button class="btn ghost sm" id="pPrev" ${pos<=0?'disabled':''}>← Back</button><div class="d-nav-audio"><span class="hint">${pos>=0?pos+1+' / '+nav.length:''}</span><button class="play" data-psay="w" aria-label="Pronunciation">${PLAY}</button></div><button class="btn ghost sm" id="pNext" ${pos<0||pos>=nav.length-1?'disabled':''}>Next →</button></div>`;
  const cl=$('#pClose');if(cl)cl.onclick=()=>el.hidden=true; const pv=$('#pPrev'),nx=$('#pNext');if(pv)pv.onclick=()=>movePhraseDetail(-1);if(nx)nx.onclick=()=>movePhraseDetail(1);
  el.querySelectorAll('[data-psay]').forEach(b=>b.onclick=()=>AUDIO.word(r,b.dataset.psay==='slow'?0.65:undefined));
  el.querySelectorAll('[data-pex]').forEach(b=>b.onclick=()=>AUDIO.example(r,+b.dataset.pex));
  let nt;$('#pNote').addEventListener('input',e=>{clearTimeout(nt);nt=setTimeout(()=>{const d=Store.get('notes-'+r.L),v=e.target.value.trim();if(v)d.w[r.id]=v;else delete d.w[r.id];Store.touch('notes-'+r.L);},600);});
  $('#pStar').onclick=()=>{const m=Store.get('meta');if(m.stars[r.id])delete m.stars[r.id];else m.stars[r.id]=1;Store.touch('meta');renderPhrases();renderPhraseDetail(false);};
  $('#pKnown').onclick=()=>{const d=srsDoc(r.L),t=today();if(s&&s[1]>=21)d.c[r.id]=[t,1,6,(s[3]||0),s[4]||0,t];else d.c[r.id]=[t+30,30,3,1,0,t];Store.touch('srs-'+r.L);renderLevels();renderPhrases();renderPhraseDetail(false);};
}

/* ---------------- dedicated phrase practice ---------------- */
let PP_MODE='meaning', PP_PRESET=null, PPS=null;
function phrasePracticeBase(){
  const scope=$('#ppScope').value; let a;
  if(scope==='current') a=(PP_PRESET&&PP_PRESET.length?PP_PRESET:phraseFiltered()).slice();
  else if(scope==='all') a=ALL().filter(isPhrase);
  else a=DATA[UI.lv].filter(isPhrase);
  if(scope==='due'){ const t=today(); a=a.filter(r=>{const st=getS(r);return st&&st[0]<=t;}); }
  else if(scope==='star') a=a.filter(isStar);
  else if(scope==='weak') a=a.filter(isWeak);
  const role=$('#ppRole').value, topic=$('#ppTopic').value;
  if(role) a=a.filter(r=>r.role===role); if(topic) a=a.filter(r=>r.tp===topic);
  return a;
}
function renderPhrasePracticePanel(){
  const scope=$('#ppScope').value; let base;
  if(scope==='current') base=(PP_PRESET&&PP_PRESET.length?PP_PRESET:phraseFiltered()).slice();
  else if(scope==='all') base=ALL().filter(isPhrase); else base=DATA[UI.lv].filter(isPhrase);
  const role=$('#ppRole').value; if(role) base=base.filter(r=>r.role===role);
  topicOptions($('#ppTopic'),base,'All topics');
  document.querySelectorAll('#ppModes [data-ppmode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ppmode===PP_MODE)));
  if(!PPS) $('#ppArea').innerHTML=`<div class="panel empty"><b>${esc(LV_NAME[UI.lv])}</b>: choose a phrase mode and start. Meaning and situation train production; listening trains pronunciation; cloze trains chunks inside the phrase.</div>`;
}
$('#ppModes').addEventListener('click',e=>{const b=e.target.closest('[data-ppmode]');if(!b)return;PP_MODE=b.dataset.ppmode;PPS=null;renderPhrasePracticePanel();});
$('#ppScope').addEventListener('change',()=>{if($('#ppScope').value!=='current')PP_PRESET=null;PPS=null;renderPhrasePracticePanel();});
$('#ppRole').addEventListener('change',()=>{PPS=null;renderPhrasePracticePanel();});
$('#ppTopic').addEventListener('change',()=>{PPS=null;renderPhrasePracticePanel();});
$('#ppStart').addEventListener('click',()=>startPhrasePractice());
const PP_STOP=new Set('ich du er sie es wir ihr der die das den dem des ein eine einen einem einer und oder aber nicht kein keine keinen mit von zu auf für im in am an ist sind war waren hat haben habe kann können könnte könnten möchte möchten mir mich dir dich ihnen ihre ihren ihrer mein meine einen etwas bitte hier dort auch noch schon sehr gern gerne dann wenn wie was wo wer warum wann aus bei nach über unter vor als dass'.split(' '));
function ppCloze(r){
  const raw=r.w, toks=raw.split(/(\s+)/); const cand=[];
  toks.forEach((t,i)=>{const w=t.toLowerCase().replace(/^[^a-zäöüß]+|[^a-zäöüß]+$/gi,'');if(w.length>=4&&!PP_STOP.has(w)&&!t.includes('…'))cand.push([i,w]);});
  if(!cand.length)return null; const pick=cand[(r.id.length+(PPS?PPS.i:0))%cand.length];
  const original=toks[pick[0]], lead=(original.match(/^[^A-Za-zÄÖÜäöüß]*/)||[''])[0], tail=(original.match(/[^A-Za-zÄÖÜäöüß]*$/)||[''])[0];
  const ans=original.slice(lead.length, original.length-tail.length||undefined); toks[pick[0]]=lead+'_____'+tail;
  return {prompt:toks.join(''),ans};
}
function startPhrasePractice(queue){
  let q=(queue&&queue.length?queue.slice():phrasePracticeBase()); const n=+$('#ppLen').value||20;
  if(PP_MODE==='cloze') q=q.filter(r=>{PPS={i:0};const z=ppCloze(r);PPS=null;return !!z;});
  q=shuffle(q.slice()).slice(0,n); if(!q.length){$('#ppArea').innerHTML='<div class="panel empty">No matching phrases for this selection.</div>';PPS=null;return;}
  PPS={q,i:0,right:0,wrong:[],mode:PP_MODE,answered:false,cloze:null}; showPhrasePractice();
}
function showPhrasePractice(){
  const A=$('#ppArea'); if(!PPS)return;
  if(PPS.i>=PPS.q.length){const pct=Math.round(PPS.right/Math.max(1,PPS.q.length)*100);A.innerHTML=`<div class="panel"><h3>Phrase practice: ${PPS.right} / ${PPS.q.length} (${pct}%)</h3>${PPS.wrong.length?`<p class="hint">Review these again:</p><ul>${PPS.wrong.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p>All rated Good/Easy.</p>'}<div class="actions"><button class="btn" id="ppAgain">Again</button><button class="btn ghost" id="ppBack">Back to Phrases</button></div></div>`;$('#ppAgain').onclick=()=>startPhrasePractice(PPS.q);$('#ppBack').onclick=()=>{PPS=null;UI.tab='phrases';saveUI();renderTabs();};return;}
  const r=PPS.q[PPS.i]; PPS.answered=false; PPS.cloze=PPS.mode==='cloze'?ppCloze(r):null;
  const context=r.cat||r.ctx||(r.tp&&TP_NAME[r.tp])||phraseRoleLabel(r); let cue='', input='', extra='';
  if(PPS.mode==='meaning'){cue=`<div class="pp-cue"><div class="label">Meaning</div><div class="mid">${esc(r.e||'')}</div></div>`;input='<input class="answer" id="ppAns" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the German phrase…">';}
  else if(PPS.mode==='situation'){cue=`<div class="pp-cue"><div class="label">Situation</div><div class="mid">${esc(context)}</div>${r.e?`<div class="hint" style="margin-top:5px">${esc(r.e)}</div>`:''}</div>`;input='<input class="answer" id="ppAns" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="What would you say in German?">';}
  else if(PPS.mode==='cloze'){cue=`<div class="pp-cue"><div class="label">Complete the phrase</div><div class="pp-answer">${esc(PPS.cloze.prompt)}</div>${r.e?`<div class="hint" style="margin-top:5px">${esc(r.e)}</div>`:''}</div>`;input='<input class="answer" id="ppAns" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Missing word…">';}
  else {cue=`<div class="pp-cue"><div class="label">Listen and repeat aloud</div><div class="hint">${esc(r.e||context)}</div></div><button class="play" id="ppPlay" style="width:64px;height:64px" aria-label="Listen">${PLAY}</button>`;extra='<button class="btn ghost" id="ppReveal">Show phrase</button>'; }
  A.innerHTML=`<div class="progressline"><i style="width:${(PPS.i/PPS.q.length*100).toFixed(1)}%"></i></div><div class="card"><div class="corner"><span>${esc(phraseRoleLabel(r))} · ${esc(LV_NAME[r.L])}</span><span>${PPS.i+1} / ${PPS.q.length}</span></div><div class="face">${cue}${input}${extra}<div id="ppFb"></div></div></div>`;
  const play=$('#ppPlay'); if(play){play.onclick=()=>TTS.say(r.w);setTimeout(()=>TTS.say(r.w),120);}
  const rev=$('#ppReveal'); if(rev)rev.onclick=()=>phrasePracticeReveal(null);
  const inp=$('#ppAns'); if(inp){inp.focus();inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();phrasePracticeReveal(inp.value);}});}
}
function phrasePracticeReveal(val){
  if(!PPS||PPS.answered)return; PPS.answered=true; const r=PPS.q[PPS.i]; let ok=null, want=r.w;
  if(PPS.mode==='cloze'){want=PPS.cloze.ans;ok=normSay(val)===normSay(want);}
  else if(PPS.mode==='meaning'||PPS.mode==='situation'){
    // Templates and cards with alternatives are productive prompts, not one-string dictation.
    // Reveal the model answer and let the learner self-rate instead of marking valid variants wrong.
    ok=(r.role==='pattern'||r.w.includes(' / ')) ? null : normSay(val)===normSay(r.w);
  }
  const fb=$('#ppFb'); const verdict=ok===null?`<p class="hint">Compare your answer with the model, then rate yourself.</p>`:`<p class="verdict ${ok?'ok':'no'}">${ok?'Correct':'Compare with the phrase'}</p>`;
  fb.innerHTML=`${verdict}<div class="pp-answer">${phraseDisplayHTML(r.w)}</div><div class="hint">${esc(r.e||'')}${(r.cat||r.ctx)?' · '+esc(r.cat||r.ctx):''}</div><div class="actions" style="justify-content:center"><button class="btn ghost sm" id="ppHear">Listen</button></div><div class="grades" style="width:100%;max-width:520px">${[[1,'Again'],[2,'Hard'],[3,'Good'],[4,'Easy']].map(([g,l])=>`<button class="g${g}" data-ppg="${g}">${l}<small>${ivlLabel(r,g)}</small></button>`).join('')}</div>`;
  const inp=$('#ppAns');if(inp)inp.disabled=true; const rev=$('#ppReveal');if(rev)rev.disabled=true; $('#ppHear').onclick=()=>TTS.say(r.w); if(PPS.mode!=='listen')TTS.say(r.w);
  fb.querySelectorAll('[data-ppg]').forEach(b=>b.onclick=()=>phrasePracticeRate(+b.dataset.ppg));
}
function phrasePracticeRate(g){
  const r=PPS.q[PPS.i]; grade(r,g); mark(r,g>1); if(g>1)PPS.right++;else PPS.wrong.push(r.w); PPS.i++; renderLevels(); showPhrasePractice();
}

/* ---------------- flashcards ---------------- */
let SES=null;
function renderCardsPanel(){
  topicOptions($('#cTopic'), $('#cAllLv').checked? ALL() : DATA[UI.lv], 'All topics');
  const lv=UI.lv; const lim=Store.get('meta').settings.newPerDay; const left=Math.max(0, lim-newToday(lv));
  $('#kDue').textContent=dueCount(lv); $('#kNew').textContent=`${newToday(lv)}/${lim}`; $('#kDone').textContent=SES?SES.done:0;
  if(!SES) $('#cardArea').innerHTML=`<div class="panel empty"><b>${LV_NAME[lv]}</b>: ${dueCount(lv)} cards due, ${left} new left for today.<br>Press “Start session”.</div>`;
}
$('#cStart').onclick = () => startSession();
$('#cAllLv').onchange=()=>renderCardsPanel(); $('#dAllLv').onchange=()=>topicOptions($('#dTopic'), $('#dAllLv').checked? ALL() : DATA[UI.lv], 'All topics');
function stopSession(){ SES=null; PPS=null; }
function startSession(opts){
  if(opts && opts.queue){ const q=opts.queue; SES={q, i:0, done:0, total:q.length, flipped:false, free:false, mode:$('#cMode').value, type:$('#cType').checked, end:opts.end, label:opts.label}; showCard(); return; }
  const lv=UI.lv, scope=$('#cScope').value, t=today(); const ctp=$('#cTopic').value; const xl=$('#cAllLv').checked && ctp;
  let all=(xl? ALL() : DATA[lv]).filter(r=>!isPhrase(r)); if(ctp) all=all.filter(r=>r.tp===ctp); let q=[];
  if(scope==='due'){ const due=all.filter(r=>{const s=getS(r); return s && s[0]<=t;}).sort((a,b)=>getS(a)[0]-getS(b)[0]);
    const left=Math.max(0, Store.get('meta').settings.newPerDay - newToday(lv)); const fresh=all.filter(r=>!getS(r)).slice(0, xl? Store.get('meta').settings.newPerDay : left); q=shuffle(due).concat(fresh); }
  else if(scope==='all') q=shuffle(all.slice()).slice(0,60);
  else { q=all.filter(r=> scope==='words'? true : scope==='core'? (r.L===lv && r.pri==='core') : scope==='noun'? kindOf(r)==='noun' : scope==='verb'? kindOf(r)==='verb' : scope==='star'? isStar(r) : isWeak(r));
    const dueFirst=q.filter(r=>{const s=getS(r); return !s||s[0]<=t;}); q=shuffle(dueFirst.length?dueFirst:q).slice(0,60); }
  if(!q.length){ $('#cardArea').innerHTML=`<div class="panel empty">Nothing to do in this selection. Choose other cards or raise new cards per day in Settings.</div>`; return; }
  SES={q, i:0, done:0, total:q.length, flipped:false, free: scope==='all', mode:$('#cMode').value, type:$('#cType').checked};
  showCard();
}
function cardDir(r){ if(SES.mode==='mix') return (r.id.charCodeAt(r.id.length-1)+SES.done)%2? 'de':'en'; return SES.mode; }
function showCard(){
  renderCardsPanel();
  if(SES.end && Date.now()>SES.end && SES.done>0){ SES.i=SES.q.length; }
  if(SES.i>=SES.q.length){ $('#cardArea').innerHTML=`<div class="panel empty"><h3>${SES.label?esc(SES.label)+' done':'Done for now'}</h3><p>${SES.done} cards rated · today ${todayCount()}/${Store.get('meta').settings.goal||30}. Streak: ${streak()} days.</p><button class="btn" id="again">New session</button></div>`; $('#again').onclick=()=>startSession(); SES=null; renderLevels(); return; }
  const r=SES.q[SES.i]; SES.flipped=false; const dir=cardDir(r); SES.dir=dir; const ipa=Store.get('meta').settings.ipa;
  let front='';
  if(dir==='de') front=`<div class="big">${wordHTML(r)}</div>${ipa&&r.ipa?`<div class="ipa">/${esc(r.ipa)}/</div>`:''}<button class="play" id="cPlay" aria-label="Listen">${PLAY}</button>`;
  else if(dir==='audio') front=`<div class="mid">Listen</div><button class="play" id="cPlay" style="width:64px;height:64px" aria-label="Listen">${PLAY}</button>`;
  else front=`<div class="big" style="font-family:var(--f-body);font-weight:700">${esc(r.e||'')}</div><div class="hint">${isPhrase(r)?'phrase':kindOf(r)==='noun'?'noun – with article':r.t||''}${r.ctx?' · '+esc(r.ctx):''}</div>`;
  const typing = SES.type ? `<input class="answer" id="cAns" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${dir==='en'?'Type the German…':'Type the meaning…'}">` : '';
  $('#cardArea').innerHTML = `<div class="progressline"><i style="width:${(SES.i/SES.total*100).toFixed(1)}%"></i></div>
  <div class="card" id="card"><div class="corner"><span>${esc(LV_NAME[r.L])} · ${ST_LABEL[status(r)]}</span><span>${SES.i+1} / ${SES.total}</span></div>
    <div class="face">${front}${typing}</div><div id="back"></div></div>
  <div class="actions" id="cAct"><button class="btn" id="cFlip">Flip (Space)</button><button class="btn ghost" id="cSkip">Skip</button></div>
  <p class="kbd">1 Again · 2 Hard · 3 Good · 4 Easy</p>`;
  const pb=$('#cPlay'); if(pb) pb.onclick=()=>sayWord(r);
  if((dir==='de'||dir==='audio') && $('#cAuto').checked) setTimeout(()=>sayWord(r),150);
  $('#cFlip').onclick=flip; $('#cSkip').onclick=()=>{ SES.q.push(SES.q.splice(SES.i,1)[0]); showCard(); };
  const a=$('#cAns'); if(a){ a.focus(); a.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); flip(); } }); }
}
const normDE = s => String(s||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/^(der|die|das)\s+/,'').replace(/[.,!?;:"„“'’]/g,'').replace(/\s+/g,' ').trim();
function checkTyped(r, val){
  if(SES.dir==='en'){ const want=normDE(r.w); const got=normDE(val); const artOK = !r.a || isPhrase(r) || val.trim().toLowerCase().startsWith(r.a+' ');
    return {ok: got===want || want.split(/\s*[\/,]\s*/).includes(got), artOK}; }
  const words=(r.e||'').toLowerCase().split(/[\/,;()]| or /).map(x=>x.replace(/^(to|the|a|an)\s+/,'').trim()).filter(Boolean);
  const g=val.toLowerCase().replace(/^(to|the|a|an)\s+/,'').trim(); return {ok: !!g && words.some(w=>w===g || (g.length>3 && w.includes(g)))};
}
function backHTML(r){
  const f=[]; if(r.p) f.push('Plural: <b>'+esc(r.p)+'</b>'); if(r.vf) f.push(esc([r.vf.pr,r.vf.pt,r.vf.pf].filter(Boolean).join(' · '))); if(r.k) f.push(esc(r.k.join(' · ')));
  const x=(r.x||[])[0];
  return `<div class="back"><div style="display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div class="big" style="font-size:1.6rem">${wordHTML(r)}</div><button class="play" id="bPlay" aria-label="Listen">${PLAY}</button></div>
  <p class="en" style="margin-top:6px">${esc(r.e||'')}</p>${f.length?`<p style="margin:4px 0">${f.join('<br>')}</p>`:''}
  ${x?`<div class="ex"><button class="play" id="xPlay" aria-label="Play example">${PLAY}</button><div><div class="de">${esc(x[0])}</div><div class="tr">${esc(x[1]||'')}</div></div></div>`:''}
  ${Store.get('notes-'+r.L).w[r.id]?`<p class="hint">Note: ${esc(Store.get('notes-'+r.L).w[r.id])}</p>`:''}</div>`;
}
function ivlLabel(r,g){ const t=today(); const n=fsrsNext(getS(r), g, t)[0]-t; return n<=0?'now': n<30? n+' d' : n<365? Math.round(n/30)+' mo' : (n/365).toFixed(1)+' y'; }
function flip(){
  if(!SES||SES.flipped) return; SES.flipped=true; const r=SES.q[SES.i]; let verdict='';
  const a=$('#cAns'); if(a){ const c=checkTyped(r,a.value); a.disabled=true; verdict = c.ok ? (c.artOK===false?`<p class="verdict no">Word right, article missing/wrong → ${esc(r.a)}</p>`:'<p class="verdict ok">Correct</p>') : `<p class="verdict no">Not quite – compare below.</p>`; SES.typedOK=c.ok&&c.artOK!==false; }
  $('#back').innerHTML = verdict + backHTML(r);
  const bp=$('#bPlay'); if(bp) bp.onclick=()=>sayWord(r); const xp=$('#xPlay'); if(xp) xp.onclick=()=>AUDIO.example(r,0);
  if(SES.dir==='en' && $('#cAuto').checked) sayWord(r);
  $('#cAct').innerHTML = SES.free ? `<div class="grades" style="grid-template-columns:repeat(2,minmax(0,1fr));width:100%"><button class="g1" data-g="1">Didn't know</button><button class="g3" data-g="3">Knew it</button></div>`
   : `<div class="grades" style="width:100%">${[[1,'Again'],[2,'Hard'],[3,'Good'],[4,'Easy']].map(([g,l])=>`<button class="g${g}" data-g="${g}">${l}<small>${ivlLabel(r,g)}</small></button>`).join('')}</div>`;
  $('#cAct').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>rate(+b.dataset.g));
}
function rate(g){
  const r=SES.q[SES.i];
  if(SES.free){ mark(r, g>1); logDay('r', g>1, r.L); } else { grade(r,g); if(g===1) mark(r,false); }
  SES.done++;
  if(g===1){ const pos=Math.min(SES.q.length, SES.i+4); SES.q.splice(pos,0,r); SES.total=SES.q.length; }
  SES.i++; renderLevels(); showCard();
}
document.addEventListener('keydown', e => {
  if(UI.tab!=='cards'||!SES) return; if(e.target.matches('input,textarea,select')&&e.key!=='Enter') { if(!(SES.flipped && /^[1-4]$/.test(e.key))) return; }
  if(e.key===' '&&!SES.flipped){ e.preventDefault(); flip(); }
  else if(SES.flipped && /^[1-4]$/.test(e.key)){ const g=+e.key; if(SES.free && (g===2||g===4)) return; rate(g); }
  else if(e.key.toLowerCase()==='p' && !e.target.matches('input')) sayWord(SES.q[SES.i]);
});

/* ---------------- drills ---------------- */
let DR=null;
$('#dStart').onclick=startDrill;
function clozeOf(r){
  const clean=s=>String(s||'').toLowerCase().replace(/[.,!?;:"„“'’()\[\]]/g,'').trim();
  const skip=new Set(['sich','mich','dich','uns','euch','hat','ist','sind','war','waren','wird','werden','er','sie','es']);
  const exact=new Set(), stems=new Set();
  const addExact=s=>{ for(const raw of String(s||'').split(/\s+/)){ const w=clean(raw); if(w.length>=2&&!skip.has(w)) exact.add(w); } };
  let lemma=normDE(r.w).replace(/^sich\s+/i,'').replace(/\(.*?\)/g,'').trim();
  addExact(lemma);
  if(r.p) addExact(String(r.p).replace(/^die\s+/i,''));
  if(r.vf){ addExact(r.vf.pr); addExact(r.vf.pt); addExact(r.vf.pf); }
  if(r.k) r.k.forEach(addExact);
  if(r.t==='verb'){
    const v=verbInfo(r);
    const bases=v ? [v.base,v.inf] : (!/\s/.test(lemma)?[lemma]:[]);
    bases.forEach(x=>{ const w=clean(x); const st=w.replace(/(ern|eln|en|n)$/,''); if(st.length>=3) stems.add(st); });
  } else if(!/\s/.test(lemma)){
    const st=clean(lemma).replace(/(en|er|e|n|s)$/,''); if(st.length>=3) stems.add(st);
  }
  for(const [de] of (r.x||[])){
    const toks=de.split(/(\s+)/);
    let hit=toks.findIndex(t=>{ const w=clean(t); return w && exact.has(w); });
    if(hit<0) hit=toks.findIndex(t=>{ const w=clean(t); return w && [...stems].some(st=>w.startsWith(st)); });
    if(hit>=0){ const ans=toks[hit].replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+$/g,''); if(!ans) continue; toks[hit]=toks[hit].replace(ans,'_____'); return {text:toks.join(''), ans}; }
  }
  return null;
}
function startDrill(){
  if(['kasus','adj','vprep','order','chunk','speak','shadow'].includes($('#dType').value)) return startGenDrill($('#dType').value, +$('#dLen').value);
  const type=$('#dType').value, pool=$('#dPool').value, n=+$('#dLen').value; const dtp=$('#dTopic').value; let arr=(dtp && $('#dAllLv').checked)? ALL() : DATA[UI.lv];
  if(pool==='seen') arr=arr.filter(r=>getS(r)); else if(pool==='weak') arr=ALL().filter(isWeak); else if(pool==='star') arr=ALL().filter(isStar);
  const ok = { art:r=>!isPhrase(r)&&/^(der|die|das)$/.test(r.a||'')&&!/[\/,]/.test(r.w), plural:r=>!isPhrase(r)&&r.a&&r.p&&!/kein|nur|Plural|meist/.test(r.p)&&!/[\/,]/.test(r.w),
    verb:r=>r.vf&&(r.vf.pt||r.vf.pf), cloze:r=>!isPhrase(r)&&clozeOf(r), dict:r=>true, comp:r=>r.k }[type];
  if(dtp) arr=arr.filter(r=>r.tp===dtp);
  arr=shuffle(arr.filter(ok)).slice(0,n);
  if(!arr.length){ $('#drillArea').innerHTML=`<div class="panel empty">No matching words in this selection.</div>`; return; }
  DR={type, q:arr, i:0, right:0, wrong:[]}; showDrill();
}
function showDrill(){
  const A=$('#drillArea');
  if(DR.i>=DR.q.length){ const pct=Math.round(DR.right/DR.q.length*100);
    A.innerHTML=`<div class="panel"><h3>Result: ${DR.right} / ${DR.q.length} (${pct} %)</h3>${DR.wrong.length?`<p class="hint">These words are now marked as “weak”:</p><div class="list">${DR.wrong.map(r=>`<div class="row" style="cursor:default"><span class="gdot ${gclass(r)}"></span><span><span class="w">${wordHTML(r)}</span><br><span class="e">${esc(r.e||'')}${r.p?' · '+esc(r.p):''}</span></span><span></span></div>`).join('')}</div>`:'<p>All correct.</p>'}<div class="actions"><button class="btn" id="dAgain">Again</button></div></div>`;
    $('#dAgain').onclick=startDrill; return; }
  const r=DR.q[DR.i]; const head=`<div class="progressline"><i style="width:${(DR.i/DR.q.length*100).toFixed(1)}%"></i></div>`;
  let body='', input=true, prompt='';
  if(DR.type==='art'){ input=false; const sg=r.w.replace(/^(der|die|das)\s+/,'');
    body=`<div class="big">___ ${esc(sg)}</div><div class="hint">${esc(r.e||'')}</div><div class="artbtns">${['der','die','das'].map(a=>`<button class="${a}" data-a="${a}">${a}</button>`).join('')}</div>`; }
  else if(DR.type==='plural'){ prompt='die …'; body=`<div class="big">${wordHTML(r)}</div><div class="hint">${esc(r.e||'')}</div><div>Plural?</div>`; }
  else if(DR.type==='verb'){ DR.form = r.vf.pt && (Math.random()<.5 || !r.vf.pf) ? 'pt':'pf';
    body=`<div class="big">${esc(r.w)}</div><div class="hint">${esc(r.e||'')}</div><div class="mid">${DR.form==='pt'?'Simple past (er/sie/es)':'Perfect (er/sie/es)'}</div>`; prompt=DR.form==='pt'?'e.g. ging':'e.g. ist gegangen'; }
  else if(DR.type==='cloze'){ DR.cz=clozeOf(r); body=`<div class="mid" style="max-width:560px">${esc(DR.cz.text)}</div><div class="hint">${esc(r.e||'')}</div>`; prompt='missing word'; }
  else if(DR.type==='dict'){ body=`<div class="mid">Listen and write</div><button class="play" id="dPlay" style="width:64px;height:64px" aria-label="Listen">${PLAY}</button><button class="btn ghost sm" id="dSlow">slow</button>`; prompt='What do you hear?'; }
  else if(DR.type==='comp'){ DR.form=Math.random()<.5?0:1; body=`<div class="big">${esc(r.w)}</div><div class="mid">${DR.form?'Superlative (am …)':'Comparative'}</div>`; prompt=DR.form?'am …sten':'…er'; }
  A.innerHTML = head+`<div class="card"><div class="corner"><span>${esc(LV_NAME[r.L])}</span><span>${DR.i+1} / ${DR.q.length}</span></div><div class="face">${body}
    ${input?`<input class="answer" id="dAns" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(prompt)}"><div class="actions" style="justify-content:center"><button class="btn" id="dCheck">Check (Enter)</button></div>`:''}<div id="dFb"></div></div></div>`;
  if(DR.type==='dict'){ const say=()=>sayWord(r); $('#dPlay').onclick=say; $('#dSlow').onclick=()=>AUDIO.word(r,0.6); setTimeout(say,200); }
  A.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>answerDrill(b.dataset.a));
  const inp=$('#dAns'); if(inp){ inp.focus(); inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); if(DR.answered) nextDrill(); else answerDrill(inp.value); } }); $('#dCheck').onclick=()=> DR.answered? nextDrill() : answerDrill(inp.value); }
  DR.answered=false;
}
function answerDrill(val){
  const r=DR.q[DR.i]; let want, ok;
  const n=s=>String(s||'').toLowerCase().replace(/^(die|er|sie|es)\s+/,'').replace(/[.,!?;:"„“]/g,'').replace(/\s+/g,' ').trim();
  if(DR.type==='art'){ want=r.a; ok=val===r.a; }
  else if(DR.type==='plural'){ want=r.p; const opts=r.p.replace(/^die\s+/,'').split(/[,;\/]| or | oder /).map(x=>n(x)); ok=opts.includes(n(val)); }
  else if(DR.type==='verb'){ want=r.vf[DR.form]; const opts=want.split(/[\/]| or | oder /).map(n); ok=opts.includes(n(val)) || n(want).replace('hat/ist ','').replace('ist/hat ','')===n(val).replace(/^(hat|ist)\s+/,''); }
  else if(DR.type==='cloze'){ want=DR.cz.ans; ok=n(val)===n(want); }
  else if(DR.type==='dict'){ want=r.w; ok=normDE(val)===normDE(r.w) && (!r.a||isPhrase(r)||val.trim().toLowerCase().startsWith(r.a)); }
  else if(DR.type==='comp'){ want=r.k[DR.form]; ok=n(val).replace(/^am\s+/,'')===n(want).replace(/^am\s+/,'').split(' / ')[0] || n(want).includes(n(val).replace(/^am\s+/,'')) && n(val).length>3; }
  DR.answered=true; mark(r, ok); if(ok) DR.right++; else DR.wrong.push(r);
  $('#dFb').innerHTML = `<p class="verdict ${ok?'ok':'no'}">${ok?'Correct':'Correct answer'}: ${esc(DR.type==='art'?r.w:want)}</p>${(r.x&&r.x[0])?`<p class="hint">${esc(r.x[0][0])}</p>`:''}<div class="actions" style="justify-content:center"><button class="btn" id="dNext">Next (Enter)</button></div>`;
  if(DR.type!=='dict') TTS.say(DR.type==='art'||DR.type==='plural'? (r.w+(DR.type==='plural'?', '+r.p:'')) : DR.type==='verb'? r.vf[DR.form] : DR.type==='comp'? want : r.w);
  $('#dNext').onclick=nextDrill; const inp=$('#dAns'); if(inp) inp.readOnly=true; else $('#dNext').focus();
  document.querySelectorAll('[data-a]').forEach(b=>b.disabled=true);
}
function nextDrill(){ DR.i++; showDrill(); }
document.addEventListener('keydown', e=>{ if(UI.tab==='drills'&&DR&&DR.type==='art'&&!DR.answered&&['1','2','3'].includes(e.key)) answerDrill(['der','die','das'][+e.key-1]);
  else if(UI.tab==='drills'&&DR&&DR.type==='art'&&DR.answered&&e.key==='Enter'){ e.preventDefault(); nextDrill(); } });

/* ---------------- notes ---------------- */
function renderNotes(){
  const d=Store.get('notes-'+UI.lv); $('#nbLv').textContent='· '+LV_NAME[UI.lv]; const nb=$('#notebook'); if(document.activeElement!==nb) nb.value=d.nb||'';
  const items=LEVELS.flatMap(l=>Object.entries(Store.get('notes-'+l).w).map(([id,t])=>[BYID[id],t])).filter(x=>x[0]);
  $('#noteList').innerHTML = items.length ? items.map(([r,t])=>`<button class="row" data-id="${r.id}"><span class="gdot ${gclass(r)}"></span><span style="min-width:0"><span class="w">${wordHTML(r)}</span> <span class="tag">${r.L}</span><br><span class="e">${esc(t)}</span></span><span></span></button>`).join('') : `<div class="empty">No word notes yet. Open a word and write under “My note”.</div>`;
}
let nbT; $('#notebook').addEventListener('input', e=>{ clearTimeout(nbT); $('#nbSaved').textContent='…'; nbT=setTimeout(()=>{ const d=Store.get('notes-'+UI.lv); d.nb=e.target.value; Store.touch('notes-'+UI.lv); $('#nbSaved').textContent='Saved '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}); },700); });
$('#noteList').addEventListener('click', e=>{ const b=e.target.closest('.row'); if(!b) return; const r=BYID[b.dataset.id]; UI.lv=r.L; UI.sel=r.id; UI.tab='words'; $('#q').value=''; $('#fStatus').value='all'; $('#fKind').value='all'; saveUI(); renderAll(); renderDetail(true); });

/* ---------------- grammar & progress ---------------- */
function renderGrammar(){ const g=GROUP(UI.lv); $('#gram').innerHTML = `<p class="hint" style="margin-top:0">Grammar compass for ${g==='MED'?'clinic / FSP':g} – short and exam-focused. Switch level above for other topics. (Explanations stay in German on purpose.)</p>` + GRAMMAR[g]; }
function renderProgress(){ if(window.WSP) setTimeout(()=>WSP.progressExtra(),0);
  $('#lvlBars').innerHTML = LEVELS.map(lv=>{ const a=DATA[lv]; let m=0,rv=0,l=0; for(const r of a){ const s=getS(r); if(!s) continue; if(s[1]>=21) m++; else if(s[1]>=7) rv++; else l++; }
    const n=Math.max(1,a.length), w=x=>(x/n*100).toFixed(2)+'%';
    return `<div class="lvlrow"><b>${LV_NAME[lv]}</b><div class="stack" title="${m} mastered, ${rv} reviewing, ${l} learning, ${n-m-rv-l} new"><i style="width:${w(m)};background:var(--good)"></i><i style="width:${w(rv)};background:var(--der)"></i><i style="width:${w(l)};background:var(--warn)"></i></div><span class="num">${m+rv+l} / ${n} · ${Math.round((m+rv+l)/n*100)} %</span></div>`; }).join('');
  { const all=ALL(); const agg={}; for(const r of all){ const g=agg[r.tp]||(agg[r.tp]={n:0,m:0,s:0}); g.n++; const st=getS(r); if(st){ g.s++; if(st[1]>=21) g.m++; } }
    $('#lvlBars').insertAdjacentHTML('beforeend', `<h3 style="margin-top:18px">By topic (all levels)</h3>` + TOPICS.filter(([k])=>agg[k]).map(([k,nm])=>{ const g=agg[k], w=x=>(x/g.n*100).toFixed(2)+'%';
      return `<div class="lvlrow" style="grid-template-columns:minmax(0,170px) minmax(0,1fr) 110px"><span style="font-size:.85rem">${esc(nm)}</span><div class="stack"><i style="width:${w(g.m)};background:var(--good)"></i><i style="width:${w(g.s-g.m)};background:var(--der)"></i></div><span class="num">${g.s} / ${g.n}</span></div>`; }).join('')); }
  const log=Store.get('meta').log; const t=today(); const days=[...Array(21)].map((_,i)=>{const k=dayKey(t-20+i); const e=log[k]||{r:0,n:0}; return {k, r:e.r||0, n:e.n||0};});
  const max=Math.max(10,...days.map(d=>d.r+d.n)); const W=420,H=150,pad=24,bw=(W-pad)/21;
  const nice=Math.ceil(max/10)*10;
  let svg=`<svg class="chart" viewBox="0 0 ${W} ${H+22}" role="img" aria-label="Cards per day"><line x1="${pad}" y1="${H}" x2="${W}" y2="${H}" stroke="var(--line)"/><line x1="${pad}" y1="${H-(H-10)}" x2="${W}" y2="${H-(H-10)}" stroke="var(--line)" stroke-dasharray="3 3"/>
   <text x="${pad-4}" y="${H+4}" font-size="10" text-anchor="end" fill="var(--muted)">0</text><text x="${pad-4}" y="14" font-size="10" text-anchor="end" fill="var(--muted)">${nice}</text>`;
  days.forEach((d,i)=>{ const x=pad+i*bw+2, hr=d.r/nice*(H-10), hn=d.n/nice*(H-10);
    svg+=`<rect x="${x}" y="${H-hr}" width="${bw-4}" height="${hr}" fill="var(--der)"><title>${d.k}: ${d.r} reviews, ${d.n} new</title></rect><rect x="${x}" y="${H-hr-hn}" width="${bw-4}" height="${hn}" fill="var(--accent)"><title>${d.k}: ${d.n} new</title></rect>`;
    if(i%5===0||i===20) svg+=`<text x="${x+(bw-4)/2}" y="${H+15}" font-size="10" text-anchor="middle" fill="var(--muted)">${d.k.slice(8)}.${d.k.slice(5,7)}</text>`; });
  svg+='</svg><div class="legend"><span style="--c:var(--accent)">new</span><span style="--c:var(--der)">reviews</span></div>';
  $('#actChart').innerHTML=svg;
  let tr=0,ok=0,bad=0; Object.values(log).forEach(e=>{tr+=(e.r||0)+(e.n||0); ok+=e.ok||0; bad+=e.bad||0;});
  const learned=LEVELS.reduce((s,l)=>s+Object.keys(srsDoc(l).c).length,0);
  $('#totKpis').innerHTML=`<div class="kpi"><b>${learned}</b><span>cards started</span></div><div class="kpi"><b>${tr}</b><span>ratings total</span></div><div class="kpi"><b>${ok+bad?Math.round(ok/(ok+bad)*100):0} %</b><span>accuracy</span></div>`;
}

/* ---------------- settings ---------------- */
function fillVoices(){ const s=$('#sVoice'); if(!s) return; s.innerHTML = TTS.voices.length? TTS.voices.map(v=>`<option ${TTS.v&&v.name===TTS.v.name?'selected':''}>${esc(v.name)}</option>`).join('') : '<option value="">Default (de-DE)</option>';
  $('#voiceHint').textContent = TTS.voices.length? `${TTS.voices.length} German voice(s) found.` : 'No German voice found – the device uses its default voice. Tip: install a German voice in your system settings.'; }
function applySettings(){ const st=Store.get('meta').settings; applyGloss(st.gloss||'both'); if(st.theme) document.documentElement.setAttribute('data-theme',st.theme); else document.documentElement.removeAttribute('data-theme'); TTS.load(); }
$('#openSettings').onclick=()=>{ const st=Store.get('meta').settings; $('#sGoal').value=st.goal||30; $('#sRet').value=String(st.retention||0.9); $('#sNew').value=st.newPerDay; $('#sRate').value=st.rate; $('#sRateV').textContent=st.rate+'×'; $('#sIpa').checked=!!st.ipa; $('#sTheme').value=st.theme||''; $('#rLv').textContent=LV_NAME[UI.lv]; $('#resetConfirm').hidden=true; fillVoices(); $('#settings').hidden=false; };
$('#closeSettings').onclick=()=>{ $('#settings').hidden=true; renderCardsPanel(); };
$('#settings').addEventListener('click',e=>{ if(e.target.id==='settings') $('#settings').hidden=true; });
const setS=(k,v)=>{ Store.get('meta').settings[k]=v; Store.touch('meta'); };
$('#sNew').onchange=e=>setS('newPerDay', Math.max(0,Math.min(200,+e.target.value||0)));
$('#sRate').oninput=e=>{ setS('rate', +e.target.value); $('#sRateV').textContent=e.target.value+'×'; };
$('#sVoice').onchange=e=>{ setS('voice', e.target.value); TTS.load(); TTS.say('Guten Tag! Wie geht es Ihnen?'); };
$('#sIpa').onchange=e=>setS('ipa', e.target.checked);
$('#sGoal').onchange=e=>setS('goal', Math.max(5,Math.min(500,+e.target.value||30)));
$('#sRet').onchange=e=>setS('retention', +e.target.value);
$('#myAdd').onclick=()=>openWordModal();
$('#myImport').onclick=()=>{ $('#imText').value=''; $('#imLek').value=UI.myList||'Import '+dayKey(today()); $('#importModal').hidden=false; };
$('#wmSave').onclick=saveWordModal; $('#wmCancel').onclick=()=>$('#wordModal').hidden=true;
$('#wmDel').onclick=()=>{ const id=$('#wordModal').dataset.edit; DATA.MY=DATA.MY.filter(x=>x.id!==id); saveMine(); $('#wordModal').hidden=true; UI.sel=null; toast('Deleted'); renderAll(); };
$('#imCancel').onclick=()=>$('#importModal').hidden=true;
$('#imFile').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader(); rd.onload=()=>{ $('#imText').value=rd.result; }; rd.readAsText(f); e.target.value=''; };
$('#imGo').onclick=()=>{ const items=parseImport($('#imText').value, $('#imLek').value.trim()||'Import'); if(!items.length){ toast('No lines recognised.'); return; } DATA.MY=items.concat(DATA.MY); saveMine(); $('#importModal').hidden=true; UI.lv='MY'; UI.tab='words'; saveUI(); toast(items.length+' words imported'); renderAll(); };
$('#sTheme').onchange=e=>{ setS('theme', e.target.value); applySettings(); };
$('#bReset').onclick=()=>{ $('#resetConfirm').hidden=false; };
$('#bResetNo').onclick=()=>{ $('#resetConfirm').hidden=true; };
$('#bResetYes').onclick=()=>{ srsDoc(UI.lv).c={}; Store.touch('srs-'+UI.lv); $('#resetConfirm').hidden=true; toast('Progress for '+LV_NAME[UI.lv]+' reset'); renderAll(); };
$('#bExport').onclick=async()=>{ const blob=JSON.stringify({app:'wortschatz-a1-b2', v:1, at:new Date().toISOString(), docs:Store.docs});
  const fname='wortschatz-backup-'+dayKey(today())+'.json';
  if(!window.claude){
    try{ const file=new File([blob], fname, {type:'application/json'});
      if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:'Wortschatz Backup'}); toast('Backup shared'); return; } }catch(e){ if(e && e.name==='AbortError') return; }
    try{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([blob],{type:'application/json'})); a.download=fname; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1500); toast('Backup saved: '+fname); return; }catch(e){}
  }
  let dl=null; try{ dl = window.claude && await window.claude.use('downloads'); }catch(e){}
  if(!dl){ try{ await navigator.clipboard.writeText(blob); toast('Backup copied to clipboard'); }catch(e){ toast('Saving is not possible here'); } return; }
  try{ await dl.save({filename:'wortschatz-backup-'+dayKey(today())+'.json', data:blob}); }catch(e){ toast('Backup not saved'); } };
$('#bImport').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader(); rd.onload=()=>{ try{ const j=JSON.parse(rd.result); if(!j.docs) throw 0;
  for(const n of DOCS) if(j.docs[n]){ Store.docs[n]=Object.assign(Store.blank(n), j.docs[n]); Store.touch(n); } toast('Backup loaded'); loadMine(); applySettings(); renderAll(); }catch(err){ toast('This file is not a valid backup.'); } }; rd.readAsText(f); e.target.value=''; };

window.addEventListener('popstate', ()=>{ const det=$('#detail'); if(window.innerWidth<=900 && !det.hidden){ det.hidden=true; } else if(!$('#settings').hidden){ $('#settings').hidden=true; } });
if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(()=>{});
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') Store.flushAll(); });
window.addEventListener('resize',()=>{ $('#detail').hidden = window.innerWidth<=900; });

const FSP = {
anamnese: [
 {cat:"Eröffnung", goal:"Greet the patient, introduce yourself and your role", q:["Guten Tag, mein Name ist Dr. Aung. Ich bin der zuständige Assistenzarzt.","Ich würde Ihnen gern ein paar Fragen zu Ihren Beschwerden stellen. Ist das in Ordnung?"]},
 {cat:"Eröffnung", goal:"Ask for name and date of birth", q:["Wie ist Ihr vollständiger Name?","Wann sind Sie geboren?"]},
 {cat:"Eröffnung", goal:"Ask what brings the patient here", q:["Was führt Sie heute zu uns?","Welche Beschwerden haben Sie?","Was kann ich für Sie tun?"]},
 {cat:"Schmerz", goal:"Where exactly is the pain? (location)", q:["Wo genau haben Sie Schmerzen?","Können Sie mir mit einem Finger zeigen, wo es wehtut?"]},
 {cat:"Schmerz", goal:"When did it start? (onset)", q:["Seit wann haben Sie die Schmerzen?","Wann haben die Schmerzen angefangen?"]},
 {cat:"Schmerz", goal:"Did it start suddenly or gradually?", q:["Haben die Schmerzen plötzlich oder langsam angefangen?"]},
 {cat:"Schmerz", goal:"Character of the pain", q:["Wie würden Sie die Schmerzen beschreiben – stechend, drückend, brennend oder krampfartig?"]},
 {cat:"Schmerz", goal:"Intensity on a scale 0–10", q:["Wie stark sind die Schmerzen auf einer Skala von 0 bis 10, wobei 10 der stärkste vorstellbare Schmerz ist?"]},
 {cat:"Schmerz", goal:"Radiation of the pain", q:["Strahlen die Schmerzen irgendwohin aus, zum Beispiel in den Arm oder in den Rücken?"]},
 {cat:"Schmerz", goal:"Course over time (constant / intermittent)", q:["Sind die Schmerzen dauerhaft da oder kommen sie in Wellen?","Haben sich die Schmerzen seitdem verändert?"]},
 {cat:"Schmerz", goal:"Triggers / aggravating factors", q:["Gibt es etwas, das die Schmerzen verstärkt, zum Beispiel Bewegung, Essen oder Atmen?"]},
 {cat:"Schmerz", goal:"Relieving factors", q:["Was lindert die Schmerzen?","Haben Sie schon etwas gegen die Schmerzen eingenommen? Hat es geholfen?"]},
 {cat:"Schmerz", goal:"Had this pain before?", q:["Hatten Sie solche Schmerzen schon einmal?"]},
 {cat:"Begleitsymptome", goal:"Fever, chills, night sweats", q:["Hatten Sie Fieber, Schüttelfrost oder Nachtschweiß?"]},
 {cat:"Begleitsymptome", goal:"Nausea and vomiting", q:["Ist Ihnen übel? Mussten Sie erbrechen?","Wie sah das Erbrochene aus?"]},
 {cat:"Begleitsymptome", goal:"Shortness of breath", q:["Haben Sie Atemnot, in Ruhe oder bei Belastung?","Wie weit können Sie gehen, ohne wegen der Luftnot stehen bleiben zu müssen?"]},
 {cat:"Begleitsymptome", goal:"Chest pain / palpitations", q:["Haben Sie Brustschmerzen oder Herzrasen?","Spüren Sie Herzstolpern?"]},
 {cat:"Begleitsymptome", goal:"Cough and sputum", q:["Haben Sie Husten? Mit oder ohne Auswurf?","Welche Farbe hat der Auswurf? War Blut dabei?"]},
 {cat:"Begleitsymptome", goal:"Dizziness / fainting", q:["Ist Ihnen schwindelig? Sind Sie ohnmächtig geworden?"]},
 {cat:"Begleitsymptome", goal:"Weight loss", q:["Haben Sie in letzter Zeit ungewollt abgenommen? Wie viel und in welchem Zeitraum?"]},
 {cat:"Vegetative Anamnese", goal:"Appetite and thirst", q:["Wie ist Ihr Appetit?","Haben Sie vermehrt Durst?"]},
 {cat:"Vegetative Anamnese", goal:"Bowel movements (stool)", q:["Wie ist Ihr Stuhlgang? Haben Sie Durchfall oder Verstopfung?","Haben Sie Blut im Stuhl oder schwarzen Stuhl bemerkt?"]},
 {cat:"Vegetative Anamnese", goal:"Urination", q:["Haben Sie Probleme beim Wasserlassen? Brennen oder Schmerzen?","Müssen Sie häufiger Wasser lassen, auch nachts?"]},
 {cat:"Vegetative Anamnese", goal:"Sleep", q:["Wie schlafen Sie?","Können Sie flach liegen oder brauchen Sie mehrere Kissen?"]},
 {cat:"Vorerkrankungen", goal:"Previous / chronic illnesses", q:["Haben Sie Vorerkrankungen, zum Beispiel Bluthochdruck, Diabetes oder Herzerkrankungen?","Sind Sie wegen einer chronischen Krankheit in Behandlung?"]},
 {cat:"Vorerkrankungen", goal:"Previous operations / hospital stays", q:["Wurden Sie schon einmal operiert?","Waren Sie schon einmal im Krankenhaus? Weswegen?"]},
 {cat:"Medikamente", goal:"Regular medication incl. dose", q:["Nehmen Sie regelmäßig Medikamente ein? Welche und in welcher Dosierung?","Nehmen Sie auch Blutverdünner?"]},
 {cat:"Allergien", goal:"Allergies / intolerances", q:["Haben Sie Allergien, zum Beispiel gegen Medikamente wie Penicillin?","Wie äußert sich die Allergie?"]},
 {cat:"Noxen", goal:"Smoking (pack years)", q:["Rauchen Sie? Seit wann und wie viele Zigaretten pro Tag?"]},
 {cat:"Noxen", goal:"Alcohol", q:["Trinken Sie Alkohol? Wie viel und wie oft?"]},
 {cat:"Noxen", goal:"Drugs", q:["Nehmen Sie Drogen?"]},
 {cat:"Familienanamnese", goal:"Illnesses in the family", q:["Gibt es in Ihrer Familie bekannte Erkrankungen, zum Beispiel Herzinfarkt, Schlaganfall oder Krebs?"]},
 {cat:"Sozialanamnese", goal:"Job", q:["Was sind Sie von Beruf?"]},
 {cat:"Sozialanamnese", goal:"Living situation / support", q:["Wie wohnen Sie? Leben Sie allein?","Werden Sie zu Hause unterstützt?"]},
 {cat:"Gyn./Spezifisch", goal:"Last menstrual period / pregnancy", q:["Wann war Ihre letzte Regelblutung?","Könnten Sie schwanger sein?"]},
 {cat:"Abschluss", goal:"Anything else? / Close the history", q:["Gibt es noch etwas, das Sie mir sagen möchten?","Haben Sie noch Fragen an mich?"]},
 {cat:"Abschluss", goal:"Explain next steps (exam, blood test, imaging)", q:["Ich würde Sie jetzt gern körperlich untersuchen. Ist das in Ordnung?","Wir würden Ihnen anschließend Blut abnehmen und ein EKG schreiben.","Danach würden wir je nach Befund weitere Untersuchungen veranlassen."]},
 {cat:"Abschluss", goal:"Explain your suspected diagnosis in patient-friendly language", q:["Nach dem, was Sie mir erzählt haben, vermute ich, dass …","Im Moment denke ich am ehesten an … Ich erkläre Ihnen gern, was das bedeutet."]},
 {cat:"Abschluss", goal:"Explain planned diagnostics and how they work", q:["Um das genauer abzuklären, würde ich gern … durchführen.","Ich erkläre Ihnen vorher genau, wie die Untersuchung abläuft."]},
 {cat:"Abschluss", goal:"Explain the treatment plan and invite questions", q:["Wenn sich der Verdacht bestätigt, würden wir … behandeln.","Welche Fragen haben Sie noch dazu?"]},
 {cat:"Aufklärung", goal:"Explain the procedure in simple words", q:["Ich erkläre Ihnen kurz, wie die Untersuchung abläuft.","Dabei schauen wir mit einer kleinen Kamera in den Magen."]},
 {cat:"Aufklärung", goal:"Name risks / complications", q:["Wie bei jedem Eingriff gibt es auch Risiken, zum Beispiel Blutungen oder Infektionen.","Diese Komplikationen sind aber selten."]},
 {cat:"Aufklärung", goal:"Check understanding / consent", q:["Haben Sie das so weit verstanden?","Sind Sie mit der Untersuchung einverstanden?"]},
 {cat:"Arzt-Arzt", goal:"Introduce the patient in a handover", q:["Ich möchte Ihnen Herrn Müller vorstellen, einen 58-jährigen Patienten, der sich heute mit akuten Thoraxschmerzen vorgestellt hat."]},
 {cat:"Arzt-Arzt", goal:"Summarise the history", q:["Die Schmerzen bestehen seit etwa zwei Stunden, sind drückend und strahlen in den linken Arm aus.","An Vorerkrankungen sind ein Diabetes mellitus Typ 2 und eine arterielle Hypertonie bekannt."]},
 {cat:"Arzt-Arzt", goal:"State the suspected diagnosis + differentials", q:["Ich gehe von einem akuten Koronarsyndrom aus.","Differenzialdiagnostisch kommen eine Lungenembolie und eine Aortendissektion in Betracht."]},
 {cat:"Arzt-Arzt", goal:"Propose further procedure", q:["Ich würde ein 12-Kanal-EKG schreiben, Troponin bestimmen und den Patienten an das Monitoring anschließen.","Was meinen Sie, sollen wir den Kardiologen hinzuziehen?"]},
],
pairs: [
["die Dyspnoe","die Atemnot"],["die Hypertonie","der Bluthochdruck"],["die Hypotonie","der niedrige Blutdruck"],["die Tachykardie","das Herzrasen"],["die Bradykardie","der langsame Herzschlag"],
["die Emesis","das Erbrechen"],["die Nausea","die Übelkeit"],["die Diarrhö","der Durchfall"],["die Obstipation","die Verstopfung"],["die Hämatemesis","das Bluterbrechen"],
["die Meläna","der Teerstuhl"],["die Dysurie","die Schmerzen beim Wasserlassen"],["die Pollakisurie","der häufige Harndrang"],["die Nykturie","das nächtliche Wasserlassen"],["die Hämaturie","das Blut im Urin"],
["die Zephalgie","die Kopfschmerzen"],["der Vertigo","der Schwindel"],["die Synkope","die kurze Bewusstlosigkeit / Ohnmacht"],["der Pruritus","der Juckreiz"],["das Exanthem","der Hautausschlag"],
["das Ödem","die Wassereinlagerung / Schwellung"],["die Zyanose","die Blaufärbung der Haut"],["der Ikterus","die Gelbsucht"],["die Anämie","die Blutarmut"],["die Pyrexie","das Fieber"],
["die Hyperglykämie","der erhöhte Blutzucker"],["die Hypoglykämie","die Unterzuckerung"],["der Diabetes mellitus","die Zuckerkrankheit"],["die Adipositas","das starke Übergewicht"],["die Kachexie","die starke Abmagerung"],
["der Myokardinfarkt","der Herzinfarkt"],["der Apoplex (auch: Insult)","der Schlaganfall"],["die Angina pectoris","die Brustenge / das Druckgefühl in der Brust"],["die Herzinsuffizienz","die Herzschwäche"],["die Arrhythmie","die Herzrhythmusstörung"],
["die Thrombose","ein Blutgerinnsel in einer Vene"],["die Lungenembolie","der Verschluss eines Lungengefäßes, meist durch ein Blutgerinnsel"],["die Pneumonie","die Lungenentzündung"],["die Bronchitis","die Entzündung der Bronchien"],["das Asthma bronchiale","das Asthma"],
["die Gastritis","die Magenschleimhautentzündung"],["das Ulcus ventriculi","das Magengeschwür"],["die Appendizitis","die Blinddarmentzündung"],["die Cholezystitis","die Gallenblasenentzündung"],["die Cholelithiasis","die Gallensteine"],
["die Pankreatitis","die Bauchspeicheldrüsenentzündung"],["die Hepatitis","die Leberentzündung"],["die Leberzirrhose","die fortgeschrittene Vernarbung der Leber"],["die Zystitis","die Blasenentzündung"],["die Nephrolithiasis","die Nierensteine"],
["die Niereninsuffizienz","die Nierenschwäche / eingeschränkte Nierenfunktion"],["die Fraktur","der Knochenbruch"],["die Luxation","die Verrenkung"],["die Distorsion","die Verstauchung"],["die Arthrose","der Gelenkverschleiß"],
["die Arthritis","die Gelenkentzündung"],["die Osteoporose","der Knochenschwund / die verminderte Knochenfestigkeit"],["die Lumbalgie","die Kreuzschmerzen / Schmerzen im unteren Rücken"],["der Bandscheibenvorfall","der Bandscheibenvorfall"],["die Migräne","die Migräne (anfallsartige Kopfschmerzen)"],
["die Epilepsie","das Anfallsleiden / wiederkehrende epileptische Anfälle"],["die Demenz","der geistige Abbau"],["die Depression","die Niedergeschlagenheit / Depression"],["das Malignom","der bösartige Tumor / Krebs"],["benigne","gutartig"],
["maligne","bösartig"],["akut","plötzlich / seit kurzem"],["chronisch","lang andauernd"],["die Metastase","die Absiedlung eines Tumors"],["die Biopsie","die Entnahme einer Gewebeprobe"],
["die Sonografie","die Ultraschalluntersuchung"],["die Gastroskopie","die Magenspiegelung"],["die Koloskopie","die Darmspiegelung"],["das EKG","die Aufzeichnung der Herzströme"],["die Computertomografie (CT)","die Schichtaufnahme mit Röntgenstrahlen"],
["die Magnetresonanztomografie (MRT)","die Kernspintomografie / Untersuchung mit Magnetfeldern"],["die Narkose","die Vollnarkose"],["die Injektion","die Spritze"],["die Infusion","der Tropf"],["die Inzision","der Schnitt"],
["subkutan","unter die Haut"],["intravenös","in die Vene"],["oral","zum Einnehmen / über den Mund"],["prophylaktisch","vorbeugend"],["die Kontraindikation","ein Grund gegen eine Untersuchung oder Behandlung"],
["die Anamnese","das Gespräch über die Krankengeschichte"],["die Diagnose","die Feststellung der Krankheit"],["die Prognose","die Vorhersage des Verlaufs"],["die Therapie","die Behandlung"],["die Komplikation","die unerwünschte Folge"],
["das Abdomen","der Bauch"],["der Thorax","der Brustkorb"],["die Extremitäten","die Arme und Beine"],["die Mamma","die Brust"],["der Gastrointestinaltrakt","der Magen-Darm-Trakt"],
["die Hämorrhoiden","die Hämorrhoiden (Knoten am After)"],["die Hernie","der Bruch (z. B. Leistenbruch)"],["die Sepsis","die lebensbedrohliche Reaktion des Körpers auf eine Infektion"],["der Schock","das schwere Kreislaufversagen"],["die Exsikkose","die Austrocknung / der Flüssigkeitsmangel"],
],
documentation: [
"Patientendaten und Vorstellungsgrund",
"Aktuelle Anamnese: Beginn, Lokalisation, Charakter, Intensität, Verlauf und Begleitsymptome",
"Vegetative Anamnese",
"Vorerkrankungen und Voroperationen",
"Dauermedikation und Allergien",
"Noxen, Familien- und Sozialanamnese",
"Relevante Untersuchungsbefunde und Vitalwerte",
"Verdachtsdiagnose und wichtige Differenzialdiagnosen",
"Geplante Diagnostik, Therapie und weiteres Vorgehen"
],
docPhrases: [
"Herr/Frau …, … Jahre alt, stellte sich wegen … vor.",
"Die Beschwerden bestehen seit …",
"Begleitend bestehen …",
"An Vorerkrankungen sind … bekannt.",
"Die Dauermedikation umfasst …",
"Allergien sind … bekannt / nicht bekannt.",
"Bei der körperlichen Untersuchung zeigte sich …",
"Am ehesten handelt es sich um …",
"Differenzialdiagnostisch kommen … in Betracht.",
"Zur weiteren Diagnostik sind … vorgesehen.",
"Therapeutisch planen wir …"
],
cases: [
{
 title:"Akuter Brustschmerz",
 patient:"Herr Weber · 58 Jahre",
 opening:"Seit ungefähr zwei Stunden habe ich so einen starken Druck auf der Brust.",
 sections:[
  ["Aktuelle Anamnese",["Beginn vor ca. 2 Stunden beim Treppensteigen","retrosternaler Druck, 8/10","Ausstrahlung in den linken Arm","Übelkeit, Kaltschweißigkeit und leichte Atemnot","keine ähnlichen Beschwerden zuvor"]],
  ["Vorerkrankungen",["arterielle Hypertonie","Diabetes mellitus Typ 2","keine Voroperationen"]],
  ["Medikamente / Allergien",["Ramipril 5 mg 1-0-0","Metformin 1000 mg 1-0-1","keine bekannten Allergien"]],
  ["Noxen / Familie / Soziales",["ca. 20 Zigaretten/Tag seit 30 Jahren","Alkohol gelegentlich","Vater: Herzinfarkt mit 54 Jahren","Taxifahrer, verheiratet"]],
  ["Befunde",["blass und kaltschweißig","RR 165/95 mmHg","Puls 105/min","SpO₂ 95 % unter Raumluft"]]
 ],
 suspected:"Akutes Koronarsyndrom",
 differentials:["Lungenembolie","Aortendissektion","muskuloskelettaler Thoraxschmerz"],
 diagnostics:["12-Kanal-EKG","Troponin und Basislabor","Monitoring / Vitalparameter","zeitnahe ärztliche/kardiologische Weiterbeurteilung"],
 plan:["akute Überwachung und weitere Abklärung","Therapie nach Befund und lokalen klinischen Standards"]
},
{
 title:"Rechter Unterbauchschmerz",
 patient:"Frau Schneider · 27 Jahre",
 opening:"Seit gestern habe ich Bauchschmerzen, und jetzt tut es rechts unten ziemlich weh.",
 sections:[
  ["Aktuelle Anamnese",["Beginn gestern periumbilikal, später Wanderung in den rechten Unterbauch","kontinuierlicher Schmerz, 7/10","Übelkeit und Appetitlosigkeit","kein Erbrechen","subjektiv Fieber"]],
  ["Vegetativ / Gynäkologisch",["Stuhlgang zuletzt gestern, unauffällig","keine Dysurie","letzte Regelblutung vor etwa zwei Wochen","Schwangerschaft nicht bekannt"]],
  ["Vorerkrankungen",["keine relevanten Vorerkrankungen","keine Voroperationen"]],
  ["Medikamente / Allergien",["keine Dauermedikation","keine bekannten Allergien"]],
  ["Befunde",["Temperatur 38,1 °C","Puls 98/min","Druckschmerz im rechten Unterbauch"]]
 ],
 suspected:"Akute Appendizitis",
 differentials:["gynäkologische Ursache","Harnwegs-/Uretererkrankung","Gastroenteritis"],
 diagnostics:["körperliche Untersuchung","Blutbild/Entzündungsparameter","Urinstatus","Schwangerschaftstest bei entsprechender Möglichkeit","Abdomensonografie"],
 plan:["chirurgische Mitbeurteilung je nach Befund","weitere Behandlung nach Diagnosesicherung"]
},
{
 title:"Kolikartiger Flankenschmerz",
 patient:"Herr Kaya · 42 Jahre",
 opening:"Plötzlich hat es links in der Seite angefangen. Der Schmerz kommt in Wellen und zieht nach unten.",
 sections:[
  ["Aktuelle Anamnese",["plötzlicher Beginn vor 3 Stunden","kolikartiger linker Flankenschmerz, 9/10","Ausstrahlung in die linke Leiste","Übelkeit, einmaliges Erbrechen","kein Fieber"]],
  ["Urologisch",["häufigerer Harndrang","leichte rötliche Verfärbung des Urins bemerkt","keine bekannte Nierenerkrankung"]],
  ["Vorerkrankungen",["arterielle Hypertonie","vor 5 Jahren bereits Nierenstein"]],
  ["Medikamente / Allergien",["Amlodipin 5 mg","keine bekannten Allergien"]],
  ["Befunde",["unruhig wegen der Schmerzen","Temperatur 36,9 °C","Puls 96/min","Klopfschmerz über der linken Nierenloge"]]
 ],
 suspected:"Ureterolithiasis / Nierenkolik",
 differentials:["Pyelonephritis","muskuloskelettaler Flankenschmerz","andere akute abdominale Ursache"],
 diagnostics:["Urinstatus","Nierenwerte und Basislabor","Sonografie der Nieren/Harnwege","weitere Bildgebung je nach Befund"],
 plan:["Schmerztherapie und Flüssigkeitsmanagement nach klinischer Beurteilung","urologische Weiterbeurteilung bei kompliziertem Verlauf"]
},
{
 title:"Fieber, Husten und Atemnot",
 patient:"Frau Meier · 69 Jahre",
 opening:"Seit drei Tagen habe ich Fieber und Husten, und seit heute bekomme ich schlechter Luft.",
 sections:[
  ["Aktuelle Anamnese",["Fieber bis 39 °C seit 3 Tagen","produktiver Husten mit gelblichem Auswurf","zunehmende Atemnot","rechtsseitiger atemabhängiger Thoraxschmerz","kein Bluthusten"]],
  ["Vorerkrankungen",["arterielle Hypertonie","keine bekannte chronische Lungenerkrankung"]],
  ["Medikamente / Allergien",["Candesartan 8 mg 1-0-0","Penicillinallergie mit Hautausschlag in der Vorgeschichte"]],
  ["Noxen / Soziales",["Ex-Raucherin, ca. 20 Packungsjahre","lebt mit ihrem Ehemann"]],
  ["Befunde",["Temperatur 38,7 °C","Puls 104/min","Atemfrequenz 24/min","SpO₂ 91 % unter Raumluft","rechts basal abgeschwächtes Atemgeräusch / Rasselgeräusche"]]
 ],
 suspected:"Pneumonie",
 differentials:["viraler Atemwegsinfekt","Lungenembolie","kardiale Dekompensation"],
 diagnostics:["klinische Untersuchung und Pulsoxymetrie","Blutbild/Entzündungsparameter","Röntgen-Thorax","weitere Diagnostik je nach Schweregrad"],
 plan:["Schweregrad und Behandlungsort beurteilen","supportive und antiinfektive Therapie nach Befund, Allergien und lokalen Standards"]
}
],
handover: [
"Ich möchte Ihnen Herrn/Frau … vorstellen. Er/Sie ist … Jahre alt und stellte sich wegen … vor.",
"Die Beschwerden bestehen seit … und werden als … beschrieben.",
"Begleitend berichtet die Patientin / der Patient über …",
"An Vorerkrankungen sind … bekannt. Voroperationen: …",
"Die Dauermedikation umfasst … Allergien: … / keine bekannt.",
"Zur Noxenanamnese: Nikotinkonsum … Packungsjahre; Alkohol …",
"Die Familienanamnese ist bezüglich … positiv / unauffällig.",
"Sozialanamnestisch arbeitet die Patientin / der Patient als … und lebt …",
"Bei der körperlichen Untersuchung zeigte sich …",
"Am ehesten handelt es sich um …",
"Differenzialdiagnostisch kommen … in Betracht.",
"Zur weiteren Diagnostik würde ich … veranlassen.",
"Therapeutisch würde ich … empfehlen.",
"Die Prognose ist …",
"Zusammenfassend handelt es sich um …",
"Wie beurteilen Sie das weitere Vorgehen?"
]
};

/* ===================== EXTENSIONS v2 ===================== */

/* ---------- device pronunciation ---------- */
const AUDIO = {
  word(r, rate){
    const base=Store.get('meta').settings.rate||0.9;
    TTS.say(r.w, rate ? base*rate : undefined);
  },
  example(r, i, rate){
    const x=(r.x||[])[i||0]; if(!x) return;
    const base=Store.get('meta').settings.rate||0.9;
    TTS.say(x[0], rate ? base*rate : undefined);
  }
};

/* ---------- speech recognition (web or Android bridge) ---------- */
const SR = {
  available(){ return !!(window.AndroidBridge && AndroidBridge.listen) || !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
  listen(){ return new Promise(resolve=>{
    if(window.AndroidBridge && AndroidBridge.listen){ window.__onSpeech = t => { window.__onSpeech=null; resolve(t ? String(t).split('\n').filter(Boolean) : []); }; try{ AndroidBridge.listen(); }catch(e){ resolve([]); } return; }
    const C = window.SpeechRecognition || window.webkitSpeechRecognition; if(!C){ resolve(null); return; }
    const rec = new C(); rec.lang='de-DE'; rec.interimResults=false; rec.maxAlternatives=4; let done=false;
    rec.onresult = e => { done=true; const alts=[]; const res=e.results[0]; for(let i=0;i<res.length;i++) alts.push(res[i].transcript); resolve(alts); };
    rec.onerror = () => { if(!done){ done=true; resolve([]); } };
    rec.onend = () => { if(!done){ done=true; resolve([]); } };
    try{ rec.start(); }catch(e){ resolve([]); }
  }); }
};
const normSay = s => String(s||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[.,!?;:"„“'’…\-–]/g,' ').replace(/ß/g,'ss').replace(/\s+/g,' ').trim();
function overlapScore(said, target){ const t=normSay(target).split(' ').filter(Boolean), s=new Set(normSay(said).split(' ')); if(!t.length) return 0; return Math.round(t.filter(w=>s.has(w)).length/t.length*100); }

/* ---------- FSRS-4.5 scheduler ---------- */
const FW=[0.4872,1.4003,3.7145,13.8206,5.1618,1.2298,0.8975,0.031,1.6474,0.1367,1.0461,2.1072,0.0793,0.3246,1.587,0.2272,2.8755];
const F_DECAY=-0.5, F_FACTOR=19/81;
const clampD = d => Math.min(10, Math.max(1, d));
const fRet = (t,S) => Math.pow(1+F_FACTOR*t/S, F_DECAY);
const fD0 = g => clampD(FW[4]-FW[5]*(g-3));
function fIvl(S){ const r=Store.get('meta').settings.retention||0.9; return Math.max(1, Math.min(36500, Math.round(S/F_FACTOR*(Math.pow(r,1/F_DECAY)-1)))); }
function migrateState(s){ // old SM-2 [due,ivl,ease,reps,lapses] -> FSRS [due,S,D,reps,lapses,last]
  if(!s || s.length>=6) return s;
  const ease=s[2]||250, S=Math.max(0.5, s[1]||0.5), D=clampD(5+(250-ease)/30);
  return [s[0], S, D, s[3]||0, s[4]||0, s[0]-Math.max(1,Math.round(s[1]||1))];
}
function fsrsNext(s, g, t){
  if(!s){ const S=FW[g-1], D=fD0(g); return [g===1? t : t+fIvl(S), S, D, 1, 0, t]; }
  let [due,S,D,reps,lapses,last]=migrateState(s);
  const el=Math.max(0, t-(last??t)); const R=fRet(el, S);
  let S2;
  if(g===1){ S2=Math.min(S, FW[11]*Math.pow(D,-FW[12])*(Math.pow(S+1,FW[13])-1)*Math.exp(FW[14]*(1-R))); lapses++; }
  else S2=S*(1+Math.exp(FW[8])*(11-D)*Math.pow(S,-FW[9])*(Math.exp(FW[10]*(1-R))-1)*(g===2?FW[15]:1)*(g===4?FW[16]:1));
  S2=Math.max(0.1, S2);
  const D2=clampD(FW[7]*fD0(4)+(1-FW[7])*(D-FW[6]*(g-3)));
  return [g===1? t : t+fIvl(S2), S2, D2, reps+1, lapses, t];
}

/* ---------- own words (Meine Wörter) ---------- */
function loadMine(){
  const items=(Store.get('mine').items||[]);
  for(const id in BYID) if(BYID[id].L==='MY') delete BYID[id];
  DATA.MY = items.map((r,i)=>Object.assign({}, r, {L:'MY', o:i}));
  DATA.MY.forEach(r=>{ BYID[r.id]=r; });
}
function saveMine(){ Store.get('mine').items = DATA.MY.map(r=>{ const c=Object.assign({},r); delete c.L; delete c.o; delete c._sk; return c; }); Store.touch('mine'); loadMine(); }
function makeEntry(de, en, ex, exen, lek, tp, pl){
  de=String(de||'').trim(); en=String(en||'').trim(); if(!de) return null;
  const r={id:'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), w:de, e:en, lek:lek||'My list', tp:tp||'GW', src:'Own list'};
  const m=de.match(/^(der|die|das)\s+\S/i); if(m){ r.a=m[1].toLowerCase(); r.t='noun'; r.w=r.a+de.slice(3); }
  else if(/[.!?]$/.test(de) || de.split(/\s+/).length>=3) r.kind='p';
  if(pl) r.p=pl;
  if(ex) r.x=[[ex, exen||'']];
  const hit=Object.values(BYID).find(o=>o.L!=='MY' && normSay(o.w)===normSay(r.w));
  if(hit){ ['ipa','s','vf','k','p','a','t','au','n'].forEach(k=>{ if(hit[k]!=null && r[k]==null) r[k]=hit[k]; }); if(!r.x && hit.x) r.x=hit.x; if(!r.e) r.e=hit.e; if(r.tp==='GW' && hit.tp) r.tp=hit.tp; }
  return r;
}
function parseImport(text, lek){
  const out=[]; const lines=String(text).replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(l=>l && !l.startsWith('#'));
  for(const l of lines){
    const sep = l.includes('\t') ? '\t' : (l.includes(';') ? ';' : ',');
    const c = l.split(sep).map(x=>x.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/^"|"$/g,'').trim());
    const r = makeEntry(c[0], c[1], c[2], c[3], c[4]||lek); if(r) out.push(r);
  }
  return out;
}
function openWordModal(edit){
  const m=$('#wordModal'); const r=edit||{}; m.dataset.edit=edit?edit.id:'';
  $('#wmTitle').textContent = edit? 'Edit word' : 'Add word';
  $('#wmDe').value=r.w||''; $('#wmEn').value=r.e||''; $('#wmPl').value=r.p||''; $('#wmEx').value=(r.x&&r.x[0]&&r.x[0][0])||''; $('#wmExEn').value=(r.x&&r.x[0]&&r.x[0][1])||'';
  const leks=[...new Set(DATA.MY.map(x=>x.lek).filter(Boolean))]; $('#wmLists').innerHTML=leks.map(l=>`<option value="${esc(l)}">`).join('');
  $('#wmLek').value=r.lek||UI.myList||'My list';
  $('#wmTp').innerHTML=TOPICS.map(([k,n])=>`<option value="${k}" ${k===(r.tp||'GW')?'selected':''}>${esc(n)}</option>`).join('');
  $('#wmDel').hidden=!edit; m.hidden=false; setTimeout(()=>$('#wmDe').focus(),50);
}
function saveWordModal(){
  const m=$('#wordModal'); const de=$('#wmDe').value.trim(), en=$('#wmEn').value.trim(); if(!de){ toast('Please enter the German word.'); return; }
  const r=makeEntry(de,en,$('#wmEx').value.trim(),$('#wmExEn').value.trim(),$('#wmLek').value.trim()||'My list',$('#wmTp').value,$('#wmPl').value.trim());
  UI.myList=r.lek;
  if(m.dataset.edit){ const i=DATA.MY.findIndex(x=>x.id===m.dataset.edit); if(i>=0){ r.id=m.dataset.edit; DATA.MY[i]=r; } }
  else DATA.MY.unshift(r);
  saveMine(); m.hidden=true; UI.sel=r.id; toast(m.dataset.edit?'Saved':'Added: '+r.w); renderAll();
}

/* ---------- Heute (dashboard) ---------- */
function todayCount(){ const e=Store.get('meta').log[dayKey(today())]; return e? (e.r||0)+(e.n||0) : 0; }
function allDue(){ const t=today(); const out=[]; for(const lv of LEVELS){ const c=srsDoc(lv).c; for(const id in c){ const r=BYID[id]; if(r && c[id][0]<=t) out.push(r); } } return out.sort((a,b)=>getS(a)[0]-getS(b)[0]); }
function wordOfDay(){ const pool=DATA[UI.lv].length? DATA[UI.lv] : DATA['A1']; const words=pool.filter(r=>!isPhrase(r)&&r.x); const list=words.length?words:pool; return list[(today()*7919)%list.length]; }
function renderToday(){
  const st=Store.get('meta').settings; const goal=st.goal||30; const done=todayCount(); const due=allDue().length;
  const lv=UI.lv; const left=Math.min(DATA[lv].filter(r=>!getS(r)).length, Math.max(0, st.newPerDay - newToday(lv))); const pct=Math.min(100, Math.round(done/goal*100));
  const w=wordOfDay(); const log=Store.get('meta').log; const t=today();
  const week=[...Array(7)].map((_,i)=>{ const e=log[dayKey(t-6+i)]; return e? (e.r||0)+(e.n||0) : 0; }); const wmax=Math.max(goal, ...week);
  const fspN = FSP.anamnese.length;
  $('#v-today').innerHTML = `
  <div class="two">
    <div class="panel">
      <h3>Today</h3>
      <div class="goal"><div class="goalbar"><i style="width:${pct}%"></i></div><span><b>${done}</b> / ${goal} cards · ${pct>=100?'daily goal reached':'daily goal'}</span></div>
      <div class="kpis"><div class="kpi"><b>${streak()}</b><span>day streak</span></div><div class="kpi"><b>${due}</b><span>due (all)</span></div><div class="kpi"><b>${left}</b><span>new · ${esc(LV_NAME[lv])}</span></div></div>
      <div class="bigbtns">
        <button class="btn" data-go="five">5-minute session<small>due + new cards, stops after 5 min</small></button>
        <button class="btn ghost" data-go="due" ${due?'':'disabled'}>Review everything due<small>${due} cards from all levels</small></button>
        <button class="btn ghost" data-go="new" ${left?'':'disabled'}>Learn new words<small>${esc(LV_NAME[lv])} · ${left} left today</small></button>
        <button class="btn ghost" data-go="weak">Weak words<small>mistakes from cards and drills</small></button>
        <button class="btn ghost" data-go="speak">Practise speaking<small>hear/see a word → say it aloud</small></button>
        <button class="btn ghost" data-go="fsp">FSP training<small>${fspN} history-taking questions · medical ↔ lay terms</small></button>
      </div>
    </div>
    <div class="panel">
      <h3>Word of the day</h3>
      ${w?`<div class="wotd"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><div class="d-word" style="font-size:1.7rem">${wordHTML(w)}</div><button class="play" id="wotdPlay" aria-label="Listen">${PLAY}</button></div>
        <p class="en" style="margin:6px 0">${esc(w.e||'')}</p>${w.p?`<p class="hint" style="margin:0">Plural: ${esc(w.p)}</p>`:''}
        ${w.x&&w.x[0]?`<div class="ex"><button class="play" id="wotdEx" aria-label="Example">${PLAY}</button><div><div class="de">${esc(w.x[0][0])}</div><div class="tr">${esc(w.x[0][1]||'')}</div></div></div>`:''}
        <button class="btn ghost sm" id="wotdOpen" style="margin-top:8px">Open details</button></div>`:''}
      <h3 style="margin-top:18px">This week</h3>
      <div class="weekbars">${week.map((n,i)=>`<div><i style="height:${Math.round(n/wmax*100)}%" title="${n}"></i><span>${['Su','Mo','Tu','We','Th','Fr','Sa'][new Date((t-6+i)*864e5).getUTCDay()]}</span></div>`).join('')}</div>
      <p class="hint">Scheduling with FSRS (like Anki): cards come back just before you would forget them. Target retention and daily goal are in Settings.</p>
    </div>
  </div>`;
  const v=$('#v-today');
  v.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>goToday(b.dataset.go));
  if(w){ $('#wotdPlay').onclick=()=>sayWord(w); const ex=$('#wotdEx'); if(ex) ex.onclick=()=>AUDIO.example(w,0); $('#wotdOpen').onclick=()=>{ UI.lv=w.L; UI.sel=w.id; UI.tab='words'; saveUI(); renderAll(); renderDetail(true); }; }
  if(window.WSP) WSP.todayExtra();
}
function goToday(kind){
  if(kind==='fsp'){ UI.tab='fsp'; saveUI(); renderTabs(); return; }
  if(kind==='speak'){ UI.tab='drills'; saveUI(); renderTabs(); $('#dType').value='speak'; $('#dPool').value='level'; startDrill(); return; }
  let q=[], opts={};
  if(kind==='five'){ const st=Store.get('meta').settings; const left=Math.max(0, st.newPerDay-newToday(UI.lv)); q=shuffle(allDue().slice(0,80)).concat(DATA[UI.lv].filter(r=>!getS(r)).slice(0, Math.min(left,10))); opts={end:Date.now()+5*60*1000, label:'5-minute session'}; }
  else if(kind==='due') q=allDue().slice(0,200);
  else if(kind==='new'){ const left=Math.max(0, Store.get('meta').settings.newPerDay-newToday(UI.lv)); q=DATA[UI.lv].filter(r=>!getS(r)).slice(0,left); }
  else if(kind==='weak') q=shuffle(ALL().filter(isWeak)).slice(0,40);
  if(!q.length){ toast('Nothing to do right now – great!'); return; }
  UI.tab='cards'; saveUI(); renderTabs(); startSession(Object.assign(opts,{queue:q}));
}

/* ---------- generated grammar & speaking drills ---------- */
const VPREP = [
 ["warten","auf","Akk","Ich warte auf den Bus.","to wait for"],["sich freuen","auf","Akk","Ich freue mich auf den Urlaub.","to look forward to"],["sich freuen","über","Akk","Ich freue mich über das Geschenk.","to be pleased about"],
 ["denken","an","Akk","Ich denke oft an meine Familie.","to think of"],["sich erinnern","an","Akk","Erinnerst du dich an den Termin?","to remember"],["sich interessieren","für","Akk","Ich interessiere mich für Medizin.","to be interested in"],
 ["sich kümmern","um","Akk","Die Pflegekraft kümmert sich um den Patienten.","to take care of"],["sich bewerben","um","Akk","Ich bewerbe mich um eine Stelle.","to apply for"],["bitten","um","Akk","Ich bitte Sie um Hilfe.","to ask for"],
 ["sich ärgern","über","Akk","Er ärgert sich über den Lärm.","to be annoyed about"],["sprechen","über","Akk","Wir sprechen über die Diagnose.","to talk about"],["sich beschweren","über","Akk","Sie beschwert sich über das Essen.","to complain about"],
 ["sich gewöhnen","an","Akk","Ich gewöhne mich an das Wetter.","to get used to"],["glauben","an","Akk","Ich glaube an dich.","to believe in"],["achten","auf","Akk","Achten Sie auf Ihre Ernährung.","to pay attention to"],
 ["sich verlassen","auf","Akk","Du kannst dich auf mich verlassen.","to rely on"],["sich vorbereiten","auf","Akk","Ich bereite mich auf die Prüfung vor.","to prepare for"],["antworten","auf","Akk","Bitte antworten Sie auf die Frage.","to answer"],
 ["sich konzentrieren","auf","Akk","Ich konzentriere mich auf die Arbeit.","to concentrate on"],["reagieren","auf","Akk","Der Patient reagiert auf Ansprache.","to react to"],["sich entscheiden","für","Akk","Ich habe mich für Deutschland entschieden.","to decide on"],
 ["danken","für","Akk","Danke für Ihre Hilfe.","to thank for"],["sich entschuldigen","für","Akk","Ich entschuldige mich für die Verspätung.","to apologise for"],["sorgen","für","Akk","Wer sorgt für die Kinder?","to provide for"],
 ["teilnehmen","an","Dat","Ich nehme an dem Kurs teil.","to take part in"],["leiden","an","Dat","Er leidet an Diabetes.","to suffer from (illness)"],["sterben","an","Dat","Er ist an einem Herzinfarkt gestorben.","to die of"],
 ["arbeiten","an","Dat","Ich arbeite an meiner Aussprache.","to work on"],["zweifeln","an","Dat","Ich zweifle an der Diagnose.","to doubt"],["erkranken","an","Dat","Sie ist an Grippe erkrankt.","to fall ill with"],
 ["Angst haben","vor","Dat","Viele haben Angst vor der Spritze.","to be afraid of"],["sich fürchten","vor","Dat","Das Kind fürchtet sich vor dem Hund.","to be afraid of"],["warnen","vor","Dat","Der Arzt warnt vor den Nebenwirkungen.","to warn about"],
 ["schützen","vor","Dat","Die Impfung schützt vor der Krankheit.","to protect from"],["abhängen","von","Dat","Das hängt vom Ergebnis ab.","to depend on"],["erzählen","von","Dat","Erzählen Sie von Ihren Beschwerden.","to tell about"],
 ["träumen","von","Dat","Ich träume von einer Stelle in Berlin.","to dream of"],["sich erholen","von","Dat","Er erholt sich von der Operation.","to recover from"],["halten","von","Dat","Was halten Sie von dem Vorschlag?","to think of (opinion)"],
 ["sprechen","mit","Dat","Ich spreche mit dem Oberarzt.","to talk to"],["telefonieren","mit","Dat","Ich telefoniere mit meiner Frau.","to phone"],["anfangen","mit","Dat","Wir fangen mit der Untersuchung an.","to start with"],
 ["aufhören","mit","Dat","Hören Sie mit dem Rauchen auf!","to stop (doing)"],["sich beschäftigen","mit","Dat","Ich beschäftige mich mit Kardiologie.","to deal with"],["vergleichen","mit","Dat","Vergleichen Sie das mit dem letzten Befund.","to compare with"],
 ["sich treffen","mit","Dat","Ich treffe mich mit Freunden.","to meet with"],["fragen","nach","Dat","Er fragt nach dem Weg.","to ask about"],["suchen","nach","Dat","Wir suchen nach der Ursache.","to search for"],
 ["riechen","nach","Dat","Es riecht nach Kaffee.","to smell of"],["sich erkundigen","nach","Dat","Ich erkundige mich nach dem Termin.","to enquire about"],["gehören","zu","Dat","Das gehört zu meinen Aufgaben.","to belong to"],
 ["gratulieren","zu","Dat","Ich gratuliere dir zum Geburtstag.","to congratulate on"],["einladen","zu","Dat","Ich lade dich zum Essen ein.","to invite to"],["passen","zu","Dat","Die Symptome passen zu einer Pneumonie.","to fit"],
 ["sich bedanken","bei","Dat","Ich bedanke mich bei Ihnen.","to thank (someone)"],["helfen","bei","Dat","Kannst du mir bei der Arbeit helfen?","to help with"],["sich entschuldigen","bei","Dat","Ich entschuldige mich bei dem Patienten.","to apologise to"],
 ["bestehen","aus","Dat","Das Team besteht aus fünf Ärzten.","to consist of"],["sich verabschieden","von","Dat","Ich verabschiede mich von den Kollegen.","to say goodbye to"],["sich unterhalten","über","Akk","Wir unterhalten uns über den Fall.","to chat about"]
];
const ADJS = [["neu","neu"],["alt","alt"],["groß","groß"],["klein","klein"],["gut","gut"],["schön","schön"],["jung","jung"],["lang","lang"],["kurz","kurz"],["billig","billig"],["teuer","teur"],["interessant","interessant"],["freundlich","freundlich"],["rot","rot"],["schwarz","schwarz"],["hell","hell"],["dunkel","dunkl"],["nett","nett"],["krank","krank"],["wichtig","wichtig"],["müde","müd"],["warm","warm"]];
const ART = { def:{Nom:{der:'der',die:'die',das:'das'},Akk:{der:'den',die:'die',das:'das'},Dat:{der:'dem',die:'der',das:'dem'}},
              indef:{Nom:{der:'ein',die:'eine',das:'ein'},Akk:{der:'einen',die:'eine',das:'ein'},Dat:{der:'einem',die:'einer',das:'einem'}} };
const ADJEND = { def:{Nom:{der:'e',die:'e',das:'e'},Akk:{der:'en',die:'e',das:'e'},Dat:{der:'en',die:'en',das:'en'}},
                 indef:{Nom:{der:'er',die:'e',das:'es'},Akk:{der:'en',die:'e',das:'es'},Dat:{der:'en',die:'en',das:'en'}} };
const PREPS = { Akk:['für','ohne','gegen','durch','um'], Dat:['mit','bei','nach','zu','von','aus','seit','gegenüber'] };
const KTPL = { Nom:'Das ist {A} {X}.', Akk:'Ich sehe {A} {X}.', Dat:'Ich spreche mit {A} {X}.' };
function nounPool(){ const lvs = UI.lv==='MY'||UI.lv==='MED' ? ['A1','A2'] : LEVELS.slice(0, Math.max(2, LEVELS.indexOf(UI.lv)+1)).filter(l=>!['MED','MY'].includes(l));
  return lvs.flatMap(l=>DATA[l]).filter(r=>!isPhrase(r) && !/nur Plural|\(pl\.\)|Pl\.$|meist Pl/.test((r.p||'')+' '+r.w) && /^(der|die|das)$/.test(r.a||'') && !/[\/,(]/.test(r.w) && r.w.split(' ').length===2 && nounForms(r)); }
const pick = a => a[Math.floor(Math.random()*a.length)];
function genItem(type){
  if(type==='kasus'){
    const r=pick(nounPool()), nf=nounForms(r), cs=Math.random()<.5?'Akk':'Dat', prep=pick(PREPS[cs]), at=Math.random()<.5?'def':'indef';
    const formIdx = cs==='Akk'?1:2; const nounForm=nf.rows[formIdx][1].split(' ').slice(1).join(' ');
    const ans=ART[at][cs][r.a]; const opts = at==='def'? ['der','die','das','den','dem'] : ['ein','eine','einen','einem','einer'];
    return {type, r, prompt:`${prep} ___ ${nounForm}`, sub:`(${r.w}) · ${prep} + ${cs==='Akk'?'Akkusativ':'Dativ'}`, ans, opts, full:`${prep} ${ans} ${nounForm}`,
      why:`„${prep}“ always takes the ${cs==='Akk'?'accusative':'dative'}. ${r.a} → ${ans}${nf.nd?' · n-declension: '+nounForm:''}`};
  }
  if(type==='adj'){
    const r=pick(nounPool()), nf=nounForms(r), cs=pick(['Nom','Akk','Dat']), at=Math.random()<.5?'def':'indef', [adj,stem]=pick(ADJS);
    const nounForm=nf.rows[{Nom:0,Akk:1,Dat:2}[cs]][1].split(' ').slice(1).join(' ');
    const art=ART[at][cs][r.a], end=ADJEND[at][cs][r.a];
    const shown=KTPL[cs].replace('{A}', art.charAt(0).toUpperCase()===art.charAt(0)?art:art).replace('{X}', `${stem}___ ${nounForm}`);
    return {type, r, prompt:shown, sub:`${adj} · ${r.w} · ${{Nom:'Nominativ',Akk:'Akkusativ',Dat:'Dativ'}[cs]}`, ans:end, opts:['e','en','er','es','em'], full:KTPL[cs].replace('{A}',art).replace('{X}', stem+end+' '+nounForm),
      why: at==='def' ? `After the definite article: ${cs==='Dat'||(cs==='Akk'&&r.a==='der')?'-en':'-e'}.` : `After ein/kein: ${cs==='Dat'?'dative → -en':(cs==='Akk'&&r.a==='der'?'accusative masculine → -en':'the adjective shows the gender: der→-er, das→-es, die→-e')}.`};
  }
  if(type==='chunk'){
    const r=pick(nounPool()), nf=nounForms(r);
    const T=[['Nom','indef','Das ist ___ {N}.','This is a …'],['Nom','def','___ {N} ist hier.','The … is here.'],['Akk','indef','Ich habe ___ {N}.','I have a …'],['Akk','indef','Hast du ___ {N}?','Do you have a …?'],
      ['Akk','indef','Ich brauche ___ {N}.','I need a …'],['Akk','def','Ich suche ___ {N}.','I am looking for the …'],['Akk','kein','Ich habe ___ {N}.','I have no …'],['Dat','indef','Ich komme mit ___ {N}.','I come with a …'],['Dat','def','Ich spreche mit ___ {N}.','I speak with the …']];
    const [cs,at,tpl,en]=pick(T); const nounForm=nf.rows[{Nom:0,Akk:1,Dat:2}[cs]][1].split(' ').slice(1).join(' ');
    const art = at==='kein' ? 'k'+ART.indef[cs][r.a] : ART[at][cs][r.a];
    const opts = at==='def'? ['der','die','das','den','dem'] : at==='kein'? ['kein','keine','keinen','keinem','keiner'] : ['ein','eine','einen','einem','einer'];
    const sent=tpl.replace('{N}',nounForm), full=sent.replace('___',art);
    return {type, r, prompt:sent, sub:`${r.w} · ${r.e||''} · ${en}`, ans:art, opts, full:full.charAt(0).toUpperCase()+full.slice(1),
      why:`${r.w} → ${cs==='Nom'?'Nominativ':cs==='Akk'?'Akkusativ (haben, brauchen, suchen … + Akk.)':'Dativ (mit + Dat.)'}: ${art} ${nounForm}`};
  }
  if(type==='vprep'){
    const v=pick(VPREP); const right=`${v[1]} + ${v[2]}`;
    const others=shuffle([...new Set(VPREP.map(x=>`${x[1]} + ${x[2]}`))].filter(x=>x!==right)).slice(0,3);
    const blank=v[3].replace(new RegExp('\\b'+v[1]+'\\b'),'___');
    return {type, prompt:`${v[0]} ___`, sub:`${v[4]} · ${blank}`, ans:right, opts:shuffle([right,...others]), full:v[3], why:`${v[0]} ${v[1]} + ${v[2]==='Akk'?'Akkusativ':'Dativ'} · question word: ${v[2]==='Akk'?'wo'+(/^[aeiouäöü]/.test(v[1])?'r':'')+v[1]+'?':'wo'+(/^[aeiouäöü]/.test(v[1])?'r':'')+v[1]+'?'}`};
  }
  if(type==='order'){
    const lvs=LEVELS.slice(0, Math.max(2, LEVELS.indexOf(UI.lv)+1)).filter(l=>!['MED','MY'].includes(l));
    const pool=(UI.lv==='MED'||UI.lv==='MY'?DATA[UI.lv]:lvs.flatMap(l=>DATA[l])).filter(r=>r.x&&r.x[0]&&/^[A-ZÄÖÜ]/.test(r.x[0][0])&&!/[\/…:;()"„]/.test(r.x[0][0]));
    const cand=pool.filter(r=>{ const n=r.x[0][0].split(/\s+/).length; return n>=4 && n<=9; });
    const r=pick(cand.length?cand:pool); const sent=r.x[0][0]; const toks=sent.replace(/[.!?]$/,'').split(/\s+/);
    let sh=shuffle(toks.slice()); let guard=0; while(sh.join(' ')===toks.join(' ') && guard++<5) sh=shuffle(sh);
    return {type, r, prompt:r.x[0][1]||'', sub:'Put the words in the right order', ans:toks.join(' '), toks:sh, full:sent, end:(sent.match(/[.!?]$/)||['.'])[0]};
  }
  return null;
}
let GD=null;
function startGenDrill(type, n){
  if(type==='speak'||type==='shadow'){ return startSpeakDrill(type, n); }
  if(!nounPool().length && (type==='kasus'||type==='adj'||type==='chunk')){ $('#drillArea').innerHTML='<div class="panel empty">No matching nouns.</div>'; return; }
  GD={type, i:0, n, right:0, wrong:[], item:genItem(type)}; showGen();
}
function showGen(){
  const A=$('#drillArea');
  if(GD.i>=GD.n){ const pct=Math.round(GD.right/GD.n*100);
    A.innerHTML=`<div class="panel"><h3>Result: ${GD.right} / ${GD.n} (${pct} %)</h3>${GD.wrong.length?`<p class="hint">To review:</p><ul>${GD.wrong.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:'<p>All correct.</p>'}<div class="actions"><button class="btn" id="gAgain">Again</button></div></div>`;
    $('#gAgain').onclick=()=>startGenDrill(GD.type, GD.n); return; }
  const it=GD.item; GD.answered=false;
  const head=`<div class="progressline"><i style="width:${(GD.i/GD.n*100).toFixed(1)}%"></i></div>`;
  let body;
  if(it.type==='order'){
    GD.built=[];
    body=`<div class="hint">${esc(it.prompt)}</div><div class="mid">${esc(it.sub)}</div><div class="buildline" id="gBuild"></div><div class="chips" id="gChips">${it.toks.map((t,i)=>`<button class="chip" data-i="${i}">${esc(t)}</button>`).join('')}</div>
      <div class="actions" style="justify-content:center"><button class="btn ghost sm" id="gUndo">Undo</button><button class="btn" id="gCheck">Check</button></div>`;
  } else {
    body=`<div class="big" style="font-size:clamp(1.3rem,4.5vw,2rem)">${esc(it.prompt)}</div><div class="hint">${esc(it.sub)}</div>
      <div class="artbtns choice">${it.opts.map(o=>`<button data-o="${esc(o)}">${esc(it.type==='adj'?'-'+o:o)}</button>`).join('')}</div>`;
  }
  A.innerHTML=head+`<div class="card"><div class="corner"><span>${esc({chunk:'Word → sentence',kasus:'Article & case',adj:'Adjective endings',vprep:'Verb + preposition',order:'Word order'}[it.type])}</span><span>${GD.i+1} / ${GD.n}</span></div><div class="face">${body}<div id="gFb"></div></div></div>`;
  if(it.type==='order'){
    const upd=()=>{ $('#gBuild').innerHTML = GD.built.map(i=>`<span class="chip on">${esc(it.toks[i])}</span>`).join(' ') || '<span class="hint">Tap the words …</span>';
      A.querySelectorAll('#gChips .chip').forEach(b=>b.disabled=GD.built.includes(+b.dataset.i)); };
    A.querySelectorAll('#gChips .chip').forEach(b=>b.onclick=()=>{ if(GD.answered) return; GD.built.push(+b.dataset.i); upd(); });
    $('#gUndo').onclick=()=>{ if(GD.answered) return; GD.built.pop(); upd(); }; $('#gCheck').onclick=()=>{ if(!GD.answered) genAnswer(GD.built.map(i=>it.toks[i]).join(' ')); }; upd();
  } else A.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ if(!GD.answered) genAnswer(b.dataset.o); });
}
function genAnswer(val){
  const it=GD.item; GD.answered=true; let ok = it.type==='order' ? normSay(val)===normSay(it.ans) : val===it.ans;
  const fb=$('#gFb');
  const fin=(good)=>{ if(good) GD.right++; else GD.wrong.push(it.full); if(it.r) mark(it.r, good); };
  fb.innerHTML=`<p class="verdict ${ok?'ok':'no'}">${ok?'Correct':'Correct answer'}: ${esc(it.full)}</p>${it.why?`<p class="hint">${esc(it.why)}</p>`:''}
    <div class="actions" style="justify-content:center">${(!ok&&it.type==='order')?'<button class="btn ghost sm" id="gMine">My answer was also right</button>':''}<button class="btn ghost sm" id="gHear">Listen</button><button class="btn" id="gNext">Next</button></div>`;
  document.querySelectorAll('#drillArea [data-o]').forEach(b=>{ b.disabled=true; if(b.dataset.o===it.ans) b.classList.add('right'); else if(b.dataset.o===val) b.classList.add('wrongc'); });
  $('#gHear').onclick=()=>TTS.say(it.full);
  const m=$('#gMine'); if(m) m.onclick=()=>{ ok=true; m.remove(); };
  $('#gNext').onclick=()=>{ fin(ok); GD.i++; GD.item=genItem(GD.type); showGen(); };
}

/* speaking drills */
let SD=null;
function startSpeakDrill(type, n){
  const base = $('#dPool').value==='weak'? ALL().filter(isWeak) : $('#dPool').value==='star'? ALL().filter(isStar) : $('#dPool').value==='seen'? DATA[UI.lv].filter(r=>getS(r)) : DATA[UI.lv];
  const dtp=$('#dTopic').value;
  let pool = base.filter(r=> type==='speak' ? !/[\/…]/.test(r.w) : (r.x&&r.x[0]&&r.x[0][0].split(' ').length<=14));
  if(dtp) pool=pool.filter(r=>r.tp===dtp);
  if(!pool.length){ $('#drillArea').innerHTML='<div class="panel empty">No matching entries.</div>'; return; }
  SD={type, q:shuffle(pool.slice()).slice(0,n), i:0, right:0, wrong:[]}; showSpeak();
}
function showSpeak(){
  const A=$('#drillArea');
  if(SD.i>=SD.q.length){ A.innerHTML=`<div class="panel"><h3>Result: ${SD.right} / ${SD.q.length}</h3>${SD.wrong.length?`<p class="hint">Practise:</p><ul>${SD.wrong.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}<div class="actions"><button class="btn" id="sAgain">Again</button></div></div>`; $('#sAgain').onclick=()=>startSpeakDrill(SD.type, SD.q.length); return; }
  const r=SD.q[SD.i]; const sr=SR.available(); const target = SD.type==='speak'? r.w : r.x[0][0];
  const front = SD.type==='speak'
    ? `<div class="mid">How do you say this in German?</div><div class="big" style="font-family:var(--f-body)">${esc(r.e||'')}</div><div class="hint">${isPhrase(r)?'phrase':kindOf(r)==='noun'?'noun – say it with the article':esc(r.t||'')}</div>`
    : `<div class="mid">Listen and repeat</div><div class="hint">${esc(r.x[0][1]||'')}</div><button class="play" id="sPlay" style="width:60px;height:60px" aria-label="Listen">${PLAY}</button><button class="btn ghost sm" id="sShow">Show text</button><div id="sText" class="mid" hidden>${esc(target)}</div>`;
  A.innerHTML=`<div class="progressline"><i style="width:${(SD.i/SD.q.length*100).toFixed(1)}%"></i></div><div class="card"><div class="corner"><span>${SD.type==='speak'?'Speaking':'Repeat after'} · ${esc(LV_NAME[r.L])}</span><span>${SD.i+1} / ${SD.q.length}</span></div>
    <div class="face">${front}<button class="mic" id="sMic" type="button">${sr?'🎤 Speak':'Say it aloud, then reveal'}</button><div id="sFb"></div></div></div>
    ${sr?'':'<p class="hint">Speech recognition is not available here (e.g. inside claude.ai). Say it aloud and rate yourself.</p>'}`;
  const sp=$('#sPlay'); if(sp){ sp.onclick=()=>AUDIO.example(r,0); setTimeout(()=>AUDIO.example(r,0),250); }
  const sh=$('#sShow'); if(sh) sh.onclick=()=>{ $('#sText').hidden=false; sh.remove(); };
  $('#sMic').onclick=async()=>{
    const fb=$('#sFb');
    if(!sr){ return speakResult(null, target, r); }
    $('#sMic').disabled=true; $('#sMic').textContent='Listening …';
    const alts=await SR.listen(); $('#sMic').disabled=false; $('#sMic').textContent='🎤 Again';
    if(alts===null || !alts.length){ fb.innerHTML='<p class="hint">Nothing recognised. Try again – or check microphone permission.</p>'; return; }
    speakResult(alts, target, r);
  };
}
function speakResult(alts, target, r){
  const fb=$('#sFb');
  let score=null, best='';
  if(alts){ for(const a of alts){ const s = SD.type==='speak' ? (normSay(a)===normSay(target) || normSay(a)===normSay(target.replace(/^(der|die|das)\s+/i,''))? 100 : overlapScore(a,target)) : overlapScore(a,target); if(score===null||s>score){ score=s; best=a; } } }
  const artNote = (SD.type==='speak' && r.a && !isPhrase(r) && alts && !alts.some(a=>normSay(a).startsWith(r.a+' ')) && score>=100) ? `<p class="hint">Word right – article not heard: <b>${esc(r.a)}</b></p>` : '';
  fb.innerHTML = `${alts?`<p>Recognised: „${esc(best)}“ ${score!==null?`<b class="verdict ${score>=80?'ok':'no'}">${score} %</b>`:''}</p>`:''}
    <p class="verdict">${wordHTML(SD.type==='speak'? r : {w:target})}</p>${artNote}
    <div class="actions" style="justify-content:center"><button class="btn ghost sm" id="sHear">Listen</button>
    <button class="btn ghost sm" id="sBad">Practise</button><button class="btn" id="sGood">${alts&&score>=80?'Next':'I said it correctly'}</button></div>`;
  $('#sHear').onclick=()=> SD.type==='speak'? sayWord(r) : AUDIO.example(r,0);
  const next=(ok)=>{ mark(r, ok); if(ok) SD.right++; else SD.wrong.push(target); SD.i++; showSpeak(); };
  $('#sGood').onclick=()=>next(true); $('#sBad').onclick=()=>next(false);
  if(alts && score>=80 && SD.type==='speak') sayWord(r);
}

/* ---------- FSP trainer ---------- */
let FT=null;
function renderFsp(){
  const v=$('#v-fsp'); const st=Store.get('meta').fsp||{};
  const cats=[...new Set(FSP.anamnese.map(a=>a.cat))];
  const known=FSP.anamnese.filter((a,i)=>(st['a'+i]||[0,0])[0]>0).length;
  v.innerHTML=`<div class="fc-layout"><div class="panel">
    <h3>FSP training</h3>
    <div class="kpis"><div class="kpi"><b>${known}/${FSP.anamnese.length}</b><span>questions practised</span></div><div class="kpi"><b>${FSP.pairs.length}</b><span>medical ↔ lay</span></div><div class="kpi"><b>${DATA.MED.length}</b><span>clinic cards</span></div></div>
    <div class="field"><label for="fMode">Mode</label><select id="fMode">
      <option value="case">Hessen: full case simulation</option><option value="vocab">Hessen: written vocabulary test</option><option value="ask">Hessen: doctor–patient interview</option><option value="fl">Study: medical → patient-friendly</option><option value="lf">Study: patient-friendly → medical</option><option value="doc">Hessen: written documentation</option><option value="ho">Hessen: doctor–(senior doctor) discussion</option></select></div>
    <div class="field" id="fCatF"><label for="fCat">Area</label><select id="fCat"><option value="">All areas</option>${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
    <div class="actions"><button class="btn" id="fStart">Start</button></div>
    <p class="hint" style="margin-top:12px"><b>Current Hessen FSP:</b> Vokabeltest (20 min), doctor–patient conversation (20 min), written documentation on the provided form (up to 20 min), and doctor–(senior doctor) discussion (20 min). Use patient-friendly language with the patient. Exam structure: Landesärztekammer Hessen. The practice cases in this app are educational simulations, not official LÄKH cases.</p>
  </div><div id="fspArea"><div class="panel empty">Choose a mode and start. You can also practise clinic vocabulary as flashcards in the “Clinic” level.</div></div></div>`;
  $('#fMode').onchange=()=>{ $('#fCatF').hidden=$('#fMode').value!=='ask'; };
  $('#fStart').onclick=startFsp;
}
function fspStat(k, ok){ const m=Store.get('meta'); m.fsp=m.fsp||{}; const s=m.fsp[k]||[0,0]; s[ok?0:1]++; m.fsp[k]=s; Store.touch('meta'); logDay('r', ok, 'MED'); }
function startFsp(){
  const mode=$('#fMode').value;
  if(mode==='case'){
    const c=FSP.cases[Math.floor(Math.random()*FSP.cases.length)], A=$('#fspArea');
    A.innerHTML=`<div class="panel">
      <div class="corner"><span>Full FSP practice case</span><span>${esc(c.title)}</span></div>
      <h3>${esc(c.patient)}</h3>
      <div class="sec"><h4>Patient's opening statement</h4><div class="ex"><button class="play" id="casePlay" aria-label="Listen">${PLAY}</button><div class="de"><b>${esc(c.opening)}</b></div></div></div>
      <p class="hint">Suggested order: 20 min interview → up to 20 min written documentation → 20 min doctor–(senior doctor) discussion. The official Vokabeltest is a separate first part. This is a practice case, not an official LÄKH case.</p>

      <div class="sec"><h4>1 · Doctor–patient interview</h4>
        <textarea class="note-box" id="caseInterview" placeholder="Write brief notes while you practise the interview aloud …" style="min-height:150px"></textarea>
        <details><summary>Reveal patient information after your interview</summary>
          ${c.sections.map(s=>`<div class="sec"><h4>${esc(s[0])}</h4><ul class="ho">${s[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
        </details>
      </div>

      <div class="sec"><h4>2 · Written documentation</h4>
        <textarea class="note-box" id="caseDoc" placeholder="Document the case in concise medical German …" style="min-height:220px"></textarea>
      </div>

      <div class="sec"><h4>3 · Doctor–(senior doctor) discussion</h4>
        <textarea class="note-box" id="caseHandover" placeholder="Prepare your structured oral presentation: history, diagnosis, prognosis, diagnostics, treatment plan, epikrise …" style="min-height:180px"></textarea>
      </div>

      <details class="sec"><summary>Reveal clinical self-check</summary>
        <p><b>Working diagnosis:</b> ${esc(c.suspected)}</p>
        <p><b>Differential diagnoses:</b> ${esc(c.differentials.join(' · '))}</p>
        <p><b>Reasonable diagnostics:</b></p><ul class="ho">${c.diagnostics.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        <p><b>General management direction:</b></p><ul class="ho">${c.plan.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        <p class="hint">Self-check only. Alternative clinically sound reasoning may also be appropriate; follow current local protocols in real practice.</p>
      </details>
      <div class="actions"><button class="btn" id="caseNew">New case</button></div>
    </div>`;
    $('#casePlay').onclick=()=>TTS.say(c.opening);
    $('#caseNew').onclick=startFsp;
    return;
  }
  if(mode==='vocab'){
    const pool=shuffle(FSP.pairs.map((p,i)=>({k:'v'+i,p,rev:Math.random()<0.5}))).slice(0,20);
    FT={mode:'vocab',q:pool,i:0,right:0}; showFsp(); return;
  }
  if(mode==='doc'){ const A=$('#fspArea'); A.innerHTML=`<div class="panel"><h3>Written documentation · Hessen FSP</h3>
     <p class="hint">Official format: document the findings on the form provided by the LÄKH; current guidance allows up to 20 minutes. Use this as a structure aid and adapt it to the actual task/form.</p>
     <ol class="ho">${FSP.documentation.map(l=>`<li>${esc(l)}</li>`).join('')}</ol>
     <div class="sec"><h4>Useful report language</h4>${FSP.docPhrases.map(l=>`<div class="ex"><button class="play sm" data-dsay="${esc(l)}" aria-label="Listen">${PLAY}</button><div class="de">${esc(l)}</div></div>`).join('')}</div>
     <div class="sec"><h4>Your report</h4><textarea class="note-box" id="fDoc" placeholder="Write the case in concise medical German …" style="min-height:260px"></textarea></div>
     <p class="hint">Checklist: complete information · professional register · concise chronology · correct medical terminology · no unsupported assumptions.</p></div>`;
     A.querySelectorAll('[data-dsay]').forEach(b=>b.onclick=()=>TTS.say(b.dataset.dsay.replace(/…/g,' '))); return; }
  if(mode==='ho'){ const A=$('#fspArea'); A.innerHTML=`<div class="panel"><h3>Doctor–(senior doctor) discussion · Hessen FSP</h3><p class="hint">Current guidance gives 20 minutes. Present the history, diagnosis, prognosis, treatment plan and epikrise in a collegial discussion. Tap to listen.</p>
     <ol class="ho">${FSP.handover.map((l,i)=>`<li><button class="play sm" data-h="${i}" aria-label="Listen">${PLAY}</button> ${esc(l)}</li>`).join('')}</ol></div>`;
     A.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>TTS.say(FSP.handover[+b.dataset.h].replace(/…/g,' '))); return; }
  const st=Store.get('meta').fsp||{};
  let q;
  if(mode==='ask'){ const c=$('#fCat').value; q=FSP.anamnese.map((a,i)=>({k:'a'+i, a})).filter(x=>!c||x.a.cat===c); const sc=x=>{ const v=st[x.k]; return v? (v[0]-v[1])*100 : -10000; }; q.sort((x,y)=>sc(x)-sc(y)); q=q.slice(0,15); }
  else { q=shuffle(FSP.pairs.map((p,i)=>({k:'p'+i, p}))).slice(0,15); }
  FT={mode, q, i:0, right:0}; showFsp();
}
function showFsp(){
  const A=$('#fspArea');
  if(FT.i>=FT.q.length){ A.innerHTML=`<div class="panel"><h3>Done: ${FT.right} / ${FT.q.length}</h3><div class="actions"><button class="btn" id="fAgain">Keep practising</button></div></div>`; $('#fAgain').onclick=startFsp; return; }
  const it=FT.q[FT.i]; const head=`<div class="progressline"><i style="width:${(FT.i/FT.q.length*100).toFixed(1)}%"></i></div>`;
  if(FT.mode==='vocab'){
    const ask=it.rev?it.p[1]:it.p[0], ans=it.rev?it.p[0]:it.p[1];
    A.innerHTML=head+`<div class="card"><div class="corner"><span>Written vocabulary self-check</span><span>${FT.i+1} / ${FT.q.length}</span></div><div class="face">
      <div class="mid">${it.rev?'Write the medical term':'Write the patient-friendly equivalent'}</div>
      <div class="big" style="font-size:clamp(1.3rem,4.5vw,2rem)">${esc(ask)}</div>
      <textarea class="note-box" id="fMine" placeholder="Write your answer …" style="max-width:520px"></textarea>
      <button class="btn" id="fShow">Show model answer</button><div id="fFb" style="width:100%"></div></div></div>`;
    $('#fShow').onclick=()=>{ $('#fShow').remove(); const mine=$('#fMine').value;
      $('#fFb').innerHTML=`<div class="back"><div class="ex"><button class="play" id="fVPlay" aria-label="Listen">${PLAY}</button><div class="de">${esc(ans)}</div></div>
        ${mine?`<p class="hint">Rough word-overlap check: ${overlapScore(mine,ans)} %. Accept medically correct alternative wording.</p>`:''}
        <div class="grades" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="g1" id="fNo">Needs practice</button><button class="g3" id="fOk">I got it</button></div></div>`;
      $('#fVPlay').onclick=()=>TTS.say(it.p[0]+' – '+it.p[1]);
      $('#fOk').onclick=()=>{ fspStat(it.k,true); FT.right++; FT.i++; showFsp(); };
      $('#fNo').onclick=()=>{ fspStat(it.k,false); FT.i++; showFsp(); };
    }; return;
  }
  if(FT.mode==='ask'){
    A.innerHTML=head+`<div class="card"><div class="corner"><span>${esc(it.a.cat)}</span><span>${FT.i+1} / ${FT.q.length}</span></div><div class="face">
      <div class="mid">How do you ask the patient?</div><div class="big" style="font-family:var(--f-body);font-size:1.4rem">${esc(it.a.goal)}</div>
      <textarea class="note-box" id="fMine" placeholder="Your question (or say it aloud) …" style="max-width:520px"></textarea>
      ${SR.available()?'<button class="mic" id="fMic" type="button">🎤 Speak question</button>':''}
      <button class="btn" id="fShow">Show model questions</button><div id="fFb" style="width:100%"></div></div></div>`;
    const mic=$('#fMic'); if(mic) mic.onclick=async()=>{ mic.disabled=true; mic.textContent='Listening …'; const a=await SR.listen(); mic.disabled=false; mic.textContent='🎤 Again'; if(a&&a[0]) $('#fMine').value=a[0]; };
    $('#fShow').onclick=()=>{ $('#fShow').remove(); const mine=$('#fMine').value;
      $('#fFb').innerHTML=`<div class="back">${it.a.q.map((x,j)=>`<div class="ex"><button class="play" data-q="${j}" aria-label="Listen">${PLAY}</button><div class="de">${esc(x)}</div></div>`).join('')}
        ${mine?`<p class="hint">Match with the best model question: ${Math.max(...it.a.q.map(x=>overlapScore(mine,x)))} % (rough only – other wordings are often right too)</p>`:''}
        <div class="grades" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="g1" id="fNo">Needs practice</button><button class="g3" id="fOk">I got it</button></div></div>`;
      $('#fFb').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>TTS.say(it.a.q[+b.dataset.q]));
      $('#fOk').onclick=()=>{ fspStat(it.k,true); FT.right++; FT.i++; showFsp(); }; $('#fNo').onclick=()=>{ fspStat(it.k,false); FT.i++; showFsp(); }; };
  } else {
    const fl=FT.mode==='fl'; const ask=fl?it.p[0]:it.p[1], ans=fl?it.p[1]:it.p[0];
    const opts=shuffle([ans, ...shuffle(FSP.pairs.filter(p=>p!==it.p).map(p=>fl?p[1]:p[0])).slice(0,3)]);
    A.innerHTML=head+`<div class="card"><div class="corner"><span>${fl?'Medical → lay':'Lay → medical'}</span><span>${FT.i+1} / ${FT.q.length}</span></div><div class="face">
      <div class="big" style="font-size:clamp(1.3rem,4.5vw,2rem)">${esc(ask)}</div><button class="play" id="fPlay" aria-label="Listen">${PLAY}</button>
      <div class="optlist">${opts.map(o=>`<button data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="fFb"></div></div></div>`;
    $('#fPlay').onclick=()=>TTS.say(ask);
    A.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ const ok=b.dataset.o===ans; A.querySelectorAll('[data-o]').forEach(x=>{ x.disabled=true; if(x.dataset.o===ans) x.classList.add('right'); else if(x===b) x.classList.add('wrongc'); });
      fspStat(it.k, ok); if(ok) FT.right++; TTS.say(it.p[0]+' – '+it.p[1]);
      $('#fFb').innerHTML=`<div class="actions" style="justify-content:center"><button class="btn" id="fNext">Next</button></div>`; $('#fNext').onclick=()=>{ FT.i++; showFsp(); }; });
  }
}

/* ---------------- boot ---------------- */
Store.init(); { const m=Store.get('meta'); if(!m.v4){ const n=migrateV4(loadLegacyLocal()); m.v4=1; Store.touch('meta'); if(n) setTimeout(()=>toast(n+' study records moved into the new A1–B2 levels'),900); } }
{ const n=applyCurrentRemaps(20); if(n) setTimeout(()=>toast(n+' saved study records moved to cleaned cards'),1200); }
loadMine(); applySettings();
if(window.innerWidth<=900) $('#detail').hidden=true;
renderAll();
Store.connect();
window.WS = { DATA, BYID, LEVELS, LV_NAME, TOPICS, TP_NAME, Store, TTS, AUDIO, SR, UI, $, esc, PLAY, today, dayKey, shuffle, isPhrase, kindOf,
  getS, status, mark, logDay, grade, isWeak, wordHTML, sayWord, saveUI, renderAll, renderTabs, renderDetail, toast, applySettings, setS:(k,v)=>{ Store.get('meta').settings[k]=v; Store.touch('meta'); },
  openWordModal, fsrsNext, searchNorm, searchScore, searchRank, normDE, ALL, DOCS, startSession, loadMine };
})();
