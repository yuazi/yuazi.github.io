---
title: "Prüfungsvorbereitung - Teampräsentation und Fachdiskussion"
tags:
  - appliedmarketresearch
  - marktforschung
  - pruefung
  - master
date: 2026-12-22
---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Index]] | [[/notes/lectures/appliedmarketresearch/09-forschungsbericht-studienkritik|(y-09) Forschungsbericht und Studienkritik]]

> [!note] Grundlage
> Die Aufgabenstellung zum Teamprojekt und die Lerneinheiten 1 bis 9. Fragen, Antworten und Zahlen auf dieser Seite sind erfundene Übungsbeispiele und stammen aus keinem Teamprojekt.

## So läuft die Prüfung

- Es gibt keine schriftliche Klausur. Bewertet wird eine Teampräsentation mit Fachdiskussion am 18.01.2027.
- Plane 15 Minuten Vortrag und 5 Minuten Diskussion. Alle präsentieren, und alle müssen die zentralen Entscheidungen erklären können.
- Ihr braucht eigene empirische Daten. Simulierte oder von KI erzeugte Daten sind nur zum Üben und zum Testen des Instruments erlaubt.
- KI-Nutzung ist empfohlen. Dokumentiert, wofür ihr sie eingesetzt und wie ihr das Ergebnis geprüft habt.
- Kleine oder unklare Effekte können volle Punkte bringen. Bewertet wird, ob der Schluss zu Design und Daten passt.

## Punkte und was dafür auf die Folien muss

| Kriterium                           | Punkte | Dafür brauchst du                                                                                   | Notiz            |
| :---------------------------------- | -----: | :-------------------------------------------------------------------------------------------------- | :--------------- |
| Marktproblem und Forschungsfrage    |     15 | eine Entscheidung, die jemand treffen muss, und eine Frage mit Gegenstand, Population und Vergleich | y-01, y-02       |
| Theorie und Erwartung               |     15 | eine theoretische Annahme und daraus eine gerichtete, prüfbare Hypothese                            | y-02             |
| Design, Stichprobe und Durchführung |     25 | Variablen, Messung, Rekrutierung, Fallfluss und eine Änderung nach dem Pretest                      | y-03, y-04, y-07 |
| Auswertung und Befunde              |     25 | eine Analyse, die zur Datenstruktur passt, Effekt mit Einheit, Unsicherheit und n                   | y-05, y-06, y-07 |
| Interpretation und Empfehlung       |     15 | eine Entscheidung, die der Befund trägt, und die wichtigste Grenze                                  | y-09             |
| Vortrag und Fachdiskussion          |      5 | klare Aufteilung, Zeit eingehalten, jede Person kann jede Folie erklären                            | alle             |

Design und Auswertung machen zusammen die Hälfte der Punkte aus. Plane dafür auch etwa die Hälfte der Redezeit ein.

## Checkliste vor dem Termin

- [ ] Die Forschungsfrage steht wortgleich auf der ersten und auf der letzten Inhaltsfolie.
- [ ] Zu jedem Konstrukt sind Items, Polung, Skala und Fehlwertregel notiert.
- [ ] Der Fallfluss geht auf: begonnen, abgeschlossen, ausgeschlossen mit Grund, ausgewertet.
- [ ] Jede Kennzahl hat ihr eigenes n und ihren Nenner.
- [ ] Jede Grafik hat Aussagetitel, Einheit, Fallzahl und ein definiertes Unsicherheitsmaß.
- [ ] Kein Satz behauptet Verhalten, wenn nur Absicht gemessen wurde.
- [ ] Die Auswertung läuft mit dem Code in einem Durchgang von den Rohdaten bis zur Tabelle.
- [ ] Die KI-Nutzung ist mit Zweck und Prüfung dokumentiert.
- [ ] Probelauf mit Uhr, danach fünf Minuten Fragen aus der Liste unten. Jede Frage geht an eine andere Person als die, die die Folie vorträgt.

## Rechenübungen

### Übung 1: Skalenwert und Alpha

Eine Person antwortet auf einer Skala von 1 bis 7 mit 6, 2 und 5. Das zweite Item ist negativ formuliert. Berechne den Skalenwert. In der Stichprobe ist die Summe der drei Itemvarianzen 3,0 und die Varianz des Summenwerts 7,2. Wie groß ist Alpha?

> [!success]- Antwort
> Umpolen: $8 - 2 = 6$. Skalenwert: $(6 + 6 + 5)/3 \approx 5{,}67$.
>
> $\alpha = \frac{3}{2}\left(1 - \frac{3{,}0}{7{,}2}\right) = 0{,}875$. Die Items hängen stark zusammen. Ob sie das richtige Konstrukt messen, sagt Alpha nicht. Siehe [[/notes/lectures/appliedmarketresearch/05-reliabilitaet-validitaet|y-05]].

### Übung 2: Fallfluss

140 Personen beginnen die Befragung, 118 schließen sie ab. 9 fallen durch die Aufmerksamkeitsfrage, 5 gehören nicht zur Zielgruppe. Das Design ist 2 × 2. Wie viele Personen bleiben, und wie viele sind das etwa pro Zelle?

> [!success]- Antwort
> $118 - 9 - 5 = 104$, also etwa 26 pro Zelle. Abgeschlossen haben $118/140 \approx 84\%$. Berichte beide Ausschlussgründe und lege die Regeln fest, bevor du die Ergebnisse kennst. Siehe [[/notes/lectures/appliedmarketresearch/04-daten-aufbereitung-deskription|y-04]].

### Übung 3: Wie genau ist der Vergleich?

Die Standardabweichung ist 1,4 Skalenpunkte. Wie breit ist das 95%-Intervall einer Mittelwertdifferenz mit 26 gegen 26 Personen, und wie breit mit 52 gegen 52?

> [!success]- Antwort
> Standardfehler: $1{,}4 \cdot \sqrt{2/26} \approx 0{,}39$. Das Intervall reicht etwa 0,78 Punkte nach beiden Seiten. Mit 52 pro Gruppe ist der Standardfehler 0,27 und die halbe Breite etwa 0,54.
>
> Ein einfacher Kontrast innerhalb des 2 × 2-Designs ist also deutlich ungenauer als der Haupteffekt. Ein echter Unterschied von 0,4 Punkten bleibt in beiden Fällen leicht unsicher.

### Übung 4: Interaktion

Mittelwerte der Kaufabsicht: Botschaft A mit geplantem Bedarf 5,1, Botschaft B mit geplantem Bedarf 4,3, A ohne Bedarf 3,9, B ohne Bedarf 3,8. Berechne die einfachen Kontraste und die Interaktion.

> [!success]- Antwort
> Mit Bedarf: $5{,}1 - 4{,}3 = 0{,}8$. Ohne Bedarf: $3{,}9 - 3{,}8 = 0{,}1$. Interaktion: $0{,}8 - 0{,}1 = 0{,}7$ Skalenpunkte. Ist der erste Kontrast signifikant und der zweite nicht, ist damit noch keine Interaktion belegt. Sie braucht ihren eigenen Test. Siehe [[/notes/lectures/appliedmarketresearch/07-experimente-gruppenvergleiche|y-07]].

### Übung 5: Befundsatz

Differenz 0,4 Skalenpunkte (1 bis 7), 95%-Intervall von −0,05 bis 0,85, n = 104. Die Folie sagt: "Botschaft A wirkt nicht." Verbessere den Satz.

> [!success]- Antwort
> "Mit Botschaft A lag die gemessene Kaufabsicht um 0,4 Punkte höher als mit B (Skala 1 bis 7, 95%-Intervall −0,05 bis 0,85, n = 104). Die Daten sind mit keinem Unterschied vereinbar, aber auch mit einem Vorteil von über 0,8 Punkten." Das Muster ist unsicher. Widerlegt ist es nicht.

## Fragen für die Fachdiskussion

1. Warum habt ihr eine Befragung gemacht und kein Feldexperiment?

> [!success]- Antwortbaustein
> Nenne, welche Entscheidung die Studie stützen soll und welche Evidenz dafür reicht. Eine Befragung misst Absicht und Einstellung schnell und günstig. Verhalten im Alltag misst sie nicht. Sag selbst, dass ein Feldexperiment der nächste Schritt wäre, und was es zusätzlich zeigen würde.

2. Für wen gilt euer Ergebnis?

> [!success]- Antwortbaustein
> Trenne Zielgruppe und tatsächliche Stichprobe. Bei freiwilliger Teilnahme sind die Auswahlchancen unbekannt, also gilt der Befund zuerst für die Teilnehmenden. Zufällige Zuweisung macht die Bedingungen vergleichbar. Repräsentativ wird die Stichprobe dadurch nicht. Siehe [[/notes/lectures/appliedmarketresearch/03-befragung-stichprobe-messung|y-03]].

3. Woher wisst ihr, dass die Personen den Unterschied zwischen euren Bedingungen bemerkt haben?

> [!success]- Antwortbaustein
> Aus dem Manipulationscheck. Er prüft, ob die gewünschte Variation wahrgenommen wurde und ob sich die Bedingungen ungewollt auch in anderem unterscheiden, etwa in der Glaubwürdigkeit. Ist er schwach, kann ein fehlender Effekt an den Stimuli liegen.

4. Warum dieser Test?

> [!success]- Antwortbaustein
> Begründe mit der Datenstruktur: zwei unabhängige Gruppen, also Welch; zwei Messungen derselben Person, also gepaart; mehr als zwei Gruppen, also ANOVA; zwei Faktoren, also Interaktion. Nenne danach den Effekt mit Einheit, erst dann den p-Wert.

5. Der Effekt ist signifikant. Lohnt sich die Maßnahme?

> [!success]- Antwortbaustein
> Das entscheidet der p-Wert nicht. Vergleiche Effekt und Intervall mit einem Maßstab, den ihr vorher festgelegt habt, zum Beispiel "ab 0,5 Punkten lohnt sich die Umstellung". Liegt der Maßstab im Intervall, ist die Antwort offen.

6. Eure Mediation zeigt einen indirekten Effekt. Ist damit der Mechanismus bewiesen?

> [!success]- Antwortbaustein
> Nein. Der Bootstrap zeigt, wie unsicher $a \times b$ ist. Zufällig zugewiesen war nur die Botschaft. Der Mediator wurde gemessen, eine dritte Größe kann also Mediator und Ergebnis beeinflussen. Die Mediation passt zur Theorie, ein Experiment mit variiertem Mediator wäre stärker. Siehe [[/notes/lectures/appliedmarketresearch/06-regression-moderation-mediation|y-06]].

7. Wofür habt ihr KI genutzt, und wie habt ihr sie geprüft?

> [!success]- Antwortbaustein
> Nenne je Schritt Zweck, Prüfung und Entscheidung. Beispiel: "KI hat Items vorgeschlagen, wir haben sie gegen die Originalskala verglichen und zwei verworfen. Den Auswertungscode haben wir an einer Handrechnung mit fünf Fällen geprüft." Synthetische Antworten kamen höchstens im Test des Fragebogens vor, nicht im Datensatz. Siehe [[/notes/lectures/appliedmarketresearch/08-ki-im-forschungsprozess|y-08]].

8. Was würdet ihr beim nächsten Mal anders machen?

> [!success]- Antwortbaustein
> Nenne genau eine Entscheidung, die euer Ergebnis verändert haben könnte, und die konkrete Änderung. "Mehr Teilnehmende" zählt nur, wenn du sagst, welcher Vergleich dadurch genauer wird.

---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Index]] | [[/notes/lectures/appliedmarketresearch/09-forschungsbericht-studienkritik|(y-09) Forschungsbericht und Studienkritik]]
