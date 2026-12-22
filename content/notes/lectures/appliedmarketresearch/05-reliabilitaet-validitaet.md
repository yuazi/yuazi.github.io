---
title: "L05 - Reliabilität und Validität"
tags:
  - appliedmarketresearch
  - marktforschung
  - reliabilitaet
  - validitaet
  - cronbachs-alpha
  - skalenwert
date: 2026-12-17
---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/04-daten-aufbereitung-deskription|Zurück: (y-04) Datenstruktur, Aufbereitung und Deskription]] | [[/notes/lectures/appliedmarketresearch/06-regression-moderation-mediation|Weiter: (y-06) Regression, Moderation, Mediation und Kausalität]]

## Mentales Modell

- Ein Skalenwert ist eine Definition: welches Konstrukt, welche Items, welche Polung, welche Fehlwertregel. Erst dann wird gemittelt.
- Negativ formulierte Items werden vor dem Mitteln umgepolt, auf einer Skala von 1 bis 7 mit $8 - x$.
- Cronbachs Alpha beschreibt die interne Konsistenz: wie stark die Items eines reflektiven Konstrukts zusammenhängen. Die korrigierte Item-Gesamtwert-Korrelation prüft jedes Item gegen die übrigen.
- Reliabilität sagt, ob eine Messung verlässlich ist. Was ein Score bedeuten darf, begründet erst die Validität: inhaltlich, konvergent, diskriminant und nomologisch.

## 1. Ein Skalenwert setzt Itemzuordnung, Polung und Fehlwertregel voraus

![[pictures/appliedmarketresearch/05/Lecture05_Pg042_Skalenwert.webp]]

<p class="image-caption">Vier Schritte vom Konstrukt zum Skalenwert.</p>

1. **Konstrukt festlegen:** die Einstellung zum Verleih.
2. **Passende Items zuordnen:** drei Bewertungsitems, je 1 bis 7.
3. **Einheitlich polen:** "unattraktiv" umpolen mit $8 - x$.
4. **Gültige Einzelwerte zusammenfassen:** Mittelwert, nur wenn alle drei Items gültig sind.

Die Zahl der erforderlichen Items ist Teil der Definition des Scores. Eine andere Regel, etwa "Mittelwert aus mindestens zwei gültigen Items", ergibt einen anderen Score mit anderem n. Der Mittelwert behält den ursprünglichen Skalenbereich von 1 bis 7 bei, was die Interpretation erleichtert. Die Leihabsicht ist eine separat gemessene Variable und gehört nicht in den Einstellungsscore.

## 2. Ein negativ formuliertes Item wird vor dem Mitteln umgepolt

![[pictures/appliedmarketresearch/05/Lecture05_Pg043_Umpolen.webp]]

<p class="image-caption">Zwei positiv und ein negativ formuliertes Item; der Score nach dem Umpolen.</p>

| Item                                   | Antwort | Nach Polung |
| -------------------------------------- | ------- | ----------- |
| "Mir gefällt das Angebot"              | 4       | 4           |
| "Ich bewerte das Angebot positiv"      | 4       | 4           |
| "Das Angebot ist für mich unattraktiv" | 5       | $8 - 5 = 3$ |

Score $= (4 + 4 + 3) / 3 = 3{,}67$. Ohne Umpolen ergäbe sich $(4 + 4 + 5) / 3 = 4{,}33$: Eine Person, die das Angebot eher unattraktiv findet, erschiene positiver eingestellt.

## 3. Cronbachs Alpha beschreibt die interne Konsistenz

![[pictures/appliedmarketresearch/05/Lecture05_Pg044_Cronbachs_Alpha.webp]]

<p class="image-caption">Formel für Cronbachs Alpha und ein Lehrwert aus simulierten Daten.</p>

$$\alpha = \frac{k}{k - 1} \left(1 - \frac{\sum s_i^2}{s_X^2}\right)$$

Dabei ist $k$ die Anzahl der Items, $\sum s_i^2$ die Summe der Itemvarianzen und $s_X^2$ die Varianz des Summenwerts. Hängen die Items stark zusammen, ist die Varianz des Summenwerts groß im Verhältnis zur Summe der Einzelvarianzen, und Alpha steigt. Der Lehrwert auf der Folie ist $\alpha \approx 0{,}93$ für $k = 3$ Items und $n = 15$ vollständige Fälle aus simulierten Daten.

> [!note] Ergänzung aus Cronbach (1951) (außerhalb der Folien)
> Cronbach zeigt in der Originalarbeit, dass Alpha der Mittelwert aller Split-Half-Koeffizienten ist, die sich aus verschiedenen Aufteilungen eines Tests ergeben. Alpha schätzt damit die Korrelation zwischen zwei zufälligen Stichproben von Items aus einem Universum ähnlicher Items (Cronbach 1951, Psychometrika 16, 297–334, [doi:10.1007/BF02310555](https://doi.org/10.1007/BF02310555)).

## 4. Die korrigierte Item-Gesamtwert-Korrelation prüft ein Item gegen die übrigen

![[pictures/appliedmarketresearch/05/Lecture05_Pg045_Item_Gesamtwert_Korrelation.webp]]

<p class="image-caption">Item A wird mit dem Gesamtwert aus B und C korreliert.</p>

"Korrigiert" heißt: Das geprüfte Item steckt nicht im Gesamtwert, mit dem es korreliert wird. Item A wird also mit $B + C$ verglichen, nicht mit $A + B + C$, sonst würde A mit sich selbst korrelieren. Vorher werden die Items gegebenenfalls umgepolt.

Ein auffälliger Wert gibt Anlass, vier Dinge zu prüfen: die Polung, die Formulierung, fehlende Werte und die inhaltliche Rolle des Items. Bei einem formativen Index (siehe [[/notes/lectures/appliedmarketresearch/03-befragung-stichprobe-messung|Lerneinheit 03]]) gilt diese Logik nicht: Dort können Facetten gerade wegen ihrer Unterschiedlichkeit wichtig sein, und eine niedrige Korrelation ist kein Grund, ein Item zu streichen.

## 5. Validität begründet, was ein Score aussagen darf

![[pictures/appliedmarketresearch/05/Lecture05_Pg046_Validitaet.webp]]

<p class="image-caption">Vier Arten von Validität mit Leitfrage und Beispiel.</p>

| Validität    | Leitfrage                                                | Beispiel                                  |
| ------------ | -------------------------------------------------------- | ----------------------------------------- |
| Inhaltlich   | Sind relevante Facetten erfasst?                         | relevante Facetten der Angebotsbewertung  |
| Konvergent   | Passt der Score zu anderen Messungen desselben Merkmals? | andere Einstellungsmessung                |
| Diskriminant | Ist er von anderen Konstrukten unterscheidbar?           | separate Leihabsicht                      |
| Nomologisch  | Passt das Beziehungsmuster zur Theorie?                  | erwartete Beziehung zur Nutzungserfahrung |

Reliabilität betrifft die Verlässlichkeit einer Messung. Ein Score kann sehr konsistent sein und trotzdem etwas anderes messen als gedacht. Die Gültigkeit einer Interpretation braucht deshalb zusätzliche Evidenz.

## Zusammenfassung

- Ein Skalenwert ist definiert durch Konstrukt, Items, Polung und Fehlwertregel.
- Negative Items werden mit $8 - x$ umgepolt, bevor gemittelt wird.
- Cronbachs Alpha misst interne Konsistenz, die korrigierte Item-Gesamtwert-Korrelation prüft einzelne Items; beides passt zu reflektiven, nicht zu formativen Messungen.
- Validität (inhaltlich, konvergent, diskriminant, nomologisch) begründet, was ein Score bedeutet.

## Selbsttest

1. Welche vier Schritte führen zu einem Skalenwert?

> [!success]- Antwort
> Konstrukt festlegen, passende Items zuordnen, einheitlich polen, gültige Einzelwerte nach einer festgelegten Regel zusammenfassen.

2. Antworten 4, 4 und 5, das dritte Item ist negativ formuliert. Wie lautet der Score?

> [!success]- Antwort
> Das dritte Item wird zu $8 - 5 = 3$; Score $= (4 + 4 + 3)/3 = 3{,}67$.

3. Was misst Cronbachs Alpha, und wann steigt es?

> [!success]- Antwort
> Die interne Konsistenz der Items. Es steigt, wenn die Items stark zusammenhängen, also die Varianz des Summenwerts groß ist im Verhältnis zur Summe der Itemvarianzen.

4. Was ist an der korrigierten Item-Gesamtwert-Korrelation "korrigiert"?

> [!success]- Antwort
> Das geprüfte Item wird aus dem Gesamtwert herausgenommen, damit es nicht mit sich selbst korreliert.

5. Warum ist eine niedrige Item-Gesamtwert-Korrelation bei einem formativen Index kein Problem?

> [!success]- Antwort
> Formative Facetten müssen nicht zusammenhängen; sie können gerade wegen ihrer Unterschiedlichkeit wichtig sein.

6. Welche Validität ist betroffen, wenn der Einstellungsscore kaum von der Leihabsicht zu unterscheiden ist?

> [!success]- Antwort
> Die diskriminante Validität.

---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/04-daten-aufbereitung-deskription|Zurück: (y-04) Datenstruktur, Aufbereitung und Deskription]] | [[/notes/lectures/appliedmarketresearch/06-regression-moderation-mediation|Weiter: (y-06) Regression, Moderation, Mediation und Kausalität]]
