---
title: "L08 - KI im Forschungsprozess"
tags:
  - appliedmarketresearch
  - marktforschung
  - kuenstliche-intelligenz
  - synthetische-daten
  - silicon-samples
  - llm
date: 2026-12-17
---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/07-experimente-gruppenvergleiche|Zurück: (y-07) Experimente und statistische Gruppenvergleiche]] | [[/notes/lectures/appliedmarketresearch/09-forschungsbericht-studienkritik|Weiter: (y-09) Forschungsbericht und Studienkritik]]

## Mentales Modell

- KI kann im Forschungsprozess drei Rollen haben: Werkzeug (Items, Code, Kritik vorschlagen), Datengenerator (Antworten simulieren) oder Forschungsgegenstand (wie wirkt eine KI-Kennzeichnung?). Jede Rolle braucht ihre eigene Prüfung.
- KI-Vorschläge sind Entwürfe. Literaturangaben, Rekrutierungswege, Items und Stimuli werden fachlich geprüft, Code mit einer unabhängigen Referenzrechnung.
- Lauffähiger Code kann die falsche Frage beantworten, etwa nur nach Botschaft gruppieren statt nach Botschaft und Situation.
- Synthetische Antworten eignen sich für technische und methodische Tests, etwa von Filtern. Empirische Aussagen über Personen brauchen beobachtete Daten oder eine geeignete Validierung.
- Gleiche Gesamtmittelwerte können verdecken, dass synthetischen Daten die Teilgruppenstruktur fehlt. Werden synthetische und reale Daten kombiniert, braucht es ein dokumentiertes, validiertes Verfahren.

## 1. KI kann Werkzeug, Datengenerator oder Forschungsgegenstand sein

![[pictures/appliedmarketresearch/08/Lecture08_Pg075_Drei_Rollen_Der_KI.webp]]

<p class="image-caption">Drei Rollen der KI, jeweils mit Beispiel und Prüfung.</p>

| Rolle                | Beispiel                                                 | Prüfung          |
| -------------------- | -------------------------------------------------------- | ---------------- |
| Werkzeug             | ein Item, einen Codeentwurf oder eine Kritik vorschlagen | Fachprüfung      |
| Datengenerator       | Antworten unter vorgegebenen Annahmen simulieren         | Vergleichsdaten  |
| Forschungsgegenstand | Wirkung der KI-Kennzeichnung untersuchen                 | Forschungsdesign |

Der Prüfmaßstab folgt aus der Entscheidung, die auf das Material gestützt wird. Ein Itemvorschlag, der noch durch Pretest und Pilot geht, braucht eine andere Prüfung als simulierte Daten, aus denen jemand eine Marktprognose ableitet.

## 2. KI-Entwürfe brauchen einen fachlichen Prüfmaßstab

![[pictures/appliedmarketresearch/08/Lecture08_Pg076_KI_Entwuerfe_Pruefen.webp]]

<p class="image-caption">Vier KI-Vorschläge und die unabhängige Prüfung, die jeder braucht.</p>

| Bereich      | KI-Vorschlag                                                         | Unabhängige Prüfung                                        |
| ------------ | -------------------------------------------------------------------- | ---------------------------------------------------------- |
| Literatur    | "Laut einer Studie steigern Nachhaltigkeitsbotschaften die Nutzung." | Originalquelle und Zielgröße prüfen                        |
| Rekrutierung | "Rekrutieren Sie über den Campus-Newsletter."                        | Reichweite des Kanals plausibilisieren                     |
| Messung      | "Neutrales Item: Wie bewerten Sie das Angebot?"                      | Konstrukt, Übersetzung und Antwortanker prüfen             |
| Stimuli      | "Zwei Anzeigen: Kosten- oder Ressourcenbotschaft."                   | intendierte und unbeabsichtigte Unterschiede kontrollieren |

Zur Rekrutierung merkt die Folie an: Ein Newsletter erreicht vor allem Personen, die den Kanal bereits finden und nutzen. Das ist ein Abdeckungsproblem im Sinne von [[/notes/lectures/appliedmarketresearch/03-befragung-stichprobe-messung|Lerneinheit 03]]. Bei der Literatur kann eine Studie existieren und trotzdem etwas anderes gemessen haben, etwa Absicht statt Nutzung.

## 3. Lauffähiger Code kann die falsche Frage beantworten

![[pictures/appliedmarketresearch/08/Lecture08_Pg077_Code_Pruefen.webp]]

<p class="image-caption">Gruppierung nur nach Botschaft gegenüber Gruppierung nach Botschaft und Situation, dazu eine Prüfkette.</p>

Ein KI-Codevorschlag mit `group_by(botschaft)` läuft fehlerfrei und liefert einen durchschnittlichen Unterschied zwischen Kosten und Ressourcen. Die Forschungsfrage verlangt aber `group_by(botschaft, situation)`: vier Zellmittel, zwei einfache Kontraste und deren Differenz (siehe [[/notes/lectures/appliedmarketresearch/07-experimente-gruppenvergleiche|Lerneinheit 07]]). Eine unabhängige Handrechnung einer Zelle, etwa geplant × Ressourcen = 6, prüft, ob der Code das Richtige rechnet.

Die Prüfkette für Codevorschläge lautet: Frage, Fälle und Werte, Vergleich, Referenzrechnung, dokumentierte Entscheidung.

## 4. KI-Kritik gewinnt durch Abgleich mit den Quellen

![[pictures/appliedmarketresearch/08/Lecture08_Pg078_KI_Kritik.webp]]

<p class="image-caption">Ein KI-Vorschlag, der Abgleich mit der Messung und der überarbeitete Schluss (Vorjahresmaterial 2025/26, Folie 284).</p>

Die KI schlägt vor: "Die Botschaft verursacht mehr Ausleihen." Der Abgleich mit der Messung zeigt: Gemessen wurde die erklärte Leihabsicht, nicht die Ausleihe. Der überarbeitete Schluss benennt Schätzgröße, Datengrundlage und Reichweite präzise: "Bei geplantem Bedarf lag die erklärte Leihabsicht mit der Ressourcenbotschaft höher (simulierte Daten)."

Eine Kritik kann man begründet übernehmen, als Grenze vermerken oder verwerfen. Prüfbar wird ein Vorschlag, wenn man ihn auf Stichprobe, Messung, Alternative und Kausalaussage zurückführt.

## 5. Synthetische Antworten können Tests unterstützen

![[pictures/appliedmarketresearch/08/Lecture08_Pg079_Synthetische_Antworten.webp]]

<p class="image-caption">Persona, Prompt und Modellparameter erzeugen Modellantworten; Prüfanwendungen und Validierung (nach Sarstedt, Adler, Rau und Schmitt 2024).</p>

Ein Sprachmodell erhält eine Persona, einen Prompt und Modellparameter und erzeugt Antworten. Solche synthetischen Antworten eignen sich für Prüfanwendungen:

- Filtertests,
- Fehlerfälle,
- Hinweise für einen Pretest.

Für eine empirische Aussage über Personen reicht das nicht. Dafür braucht es beobachtete Vergleichsdaten und eine Validierung. Die Anzahl synthetischer Antworten ersetzt nicht die Abdeckung einer menschlichen Zielgruppe: 10.000 simulierte Antworten sind keine 10.000 Studierenden.

> [!note] Ergänzung aus Sarstedt et al. (2024) (außerhalb der Folien)
> Sarstedt, Adler, Rau und Schmitt sichten Studien, die Ergebnisse aus "silicon samples" mit menschlichen Stichproben vergleichen, und finden, dass die Übereinstimmung je nach Bereich stark schwankt. Besonders vielversprechend sehen sie synthetische Stichproben in frühen Phasen des Forschungsprozesses, etwa bei qualitativen Pretests und Pilotstudien (Psychology & Marketing 41, 1254–1270, [doi:10.1002/mar.21982](https://doi.org/10.1002/mar.21982)).

## 6. Gleiche Gesamtmittelwerte können eine falsche Teilgruppenstruktur verdecken

![[pictures/appliedmarketresearch/08/Lecture08_Pg080_Teilgruppenstruktur.webp]]

<p class="image-caption">Vergleichsdaten und synthetische Antworten mit demselben Gesamtmittelwert 5, aber verschiedener Teilgruppenstruktur.</p>

| Gruppe    | Vergleichsdaten | Synthetische Antworten |
| --------- | --------------- | ---------------------- |
| geplant   | 6               | 5                      |
| spontan   | 4               | 5                      |
| insgesamt | 5               | 5                      |

Bei gleich großen Gruppen haben beide Datensätze den Gesamtmittelwert 5. Den synthetischen Antworten fehlt aber der Gruppenunterschied. Wer nur den Gesamtmittelwert vergleicht, hält sie für gelungen. Eine Modellprüfung betrachtet deshalb Mittelwerte, Streuung, Teilgruppen und relevante Zusammenhänge. Die Zahlen sind ein Lehrbeispiel; den empirischen Befund zu solchen Abweichungen zitiert die Folie aus Bisbee et al. (2024).

> [!note] Ergänzung aus Bisbee et al. (2024) (außerhalb der Folien)
> Bisbee, Clinton, Dorff, Kenkel und Larson ließen ChatGPT mit verschiedenen Personas Gefühlsthermometer-Werte für 11 gesellschaftspolitische Gruppen abgeben. Die Durchschnitte lagen nahe an der American National Election Study. Für statistische Inferenz taugten die synthetischen Daten trotzdem nicht: Die Antworten streuten weniger als in echten Umfragen, Regressionskoeffizienten wichen oft deutlich ab, kleine Änderungen am Prompt veränderten die Verteilung, und derselbe Prompt lieferte über drei Monate deutlich verschiedene Ergebnisse (Political Analysis 32, 401–416, [doi:10.1017/pan.2024.5](https://doi.org/10.1017/pan.2024.5)).

## 7. Datenergänzung braucht ein dokumentiertes Verfahren

![[pictures/appliedmarketresearch/08/Lecture08_Pg081_Datenergaenzung.webp]]

<p class="image-caption">Menschliche Daten und Modellantworten werden über eine geschätzte und validierte Abweichung gemeinsam ausgewertet (nach Wang, Zhang und Zhang 2026).</p>

Synthetische und reale Daten können in einem methodisch begründeten Verfahren gemeinsam ausgewertet werden. Der Abgleich schätzt die Abweichung der Modellantworten anhand menschlicher Vergleichsdaten und validiert sie; erst dann folgt die Anwendung. Ob sich das Ergebnis übertragen lässt, hängt von Fragestellung, Population und Validierung ab.

Zu protokollieren sind Modell, Prompt, Persona, Version, Zeitpunkt und Validierung. Ohne Version und Zeitpunkt lässt sich eine Studie mit synthetischen Daten nicht wiederholen, weil sich Modelle ändern.

> [!note] Ergänzung zu Wang, Zhang und Zhang (2026) (außerhalb der Folien)
> Der zitierte Artikel heißt "Large Language Models for Market Research: A Data-Augmentation Approach" (Marketing Science 45, 728–751, [doi:10.1287/mksc.2025.0009](https://doi.org/10.1287/mksc.2025.0009)). Laut Kurzfassung schlägt er einen statistischen Ansatz vor, der LLM-generierte Daten effizient mit realen Daten in der Conjoint-Analyse verbindet.

## 8. Kennzeichnung und Inhalt lassen sich experimentell trennen

![[pictures/appliedmarketresearch/08/Lecture08_Pg082_KI_Kennzeichnung.webp]]

<p class="image-caption">Dasselbe Werk mit menschlicher oder KI-Kennzeichnung, Prozessmaße und Kaufpräferenz (Millet, Buehler, Du und Kokkoris 2023).</p>

Hier ist KI der Forschungsgegenstand. Dasselbe Werk wird einmal als "von Menschen geschaffen", einmal als "von KI geschaffen" gekennzeichnet. Weil der Inhalt identisch ist, lässt sich ein Unterschied allein der Kennzeichnung zuschreiben.

Das untersuchte Modell führt von der Kennzeichnung über die wahrgenommene Kreativität und die Ehrfurcht (zwei Prozessmaße) zur Kaufpräferenz (nachgelagerte Größe). Als Randbedingung wirkt die Überzeugung, dass Kreativität spezifisch menschlich ist; sie setzt am Pfad von der Kennzeichnung zur Kreativitätsbewertung an. Das Design verbindet damit Moderation und Mediation aus [[/notes/lectures/appliedmarketresearch/06-regression-moderation-mediation|Lerneinheit 06]].

> [!note] Ergänzung zur Quelle (außerhalb der Folien)
> Der Artikel heißt "Defending humankind: Anthropocentric bias in the appreciation of AI art" (Computers in Human Behavior 143, 107707, [doi:10.1016/j.chb.2023.107707](https://doi.org/10.1016/j.chb.2023.107707)).

## Zusammenfassung

- KI als Werkzeug braucht Fachprüfung, als Datengenerator Vergleichsdaten, als Forschungsgegenstand ein Forschungsdesign.
- KI-Vorschläge zu Literatur, Rekrutierung, Messung und Stimuli werden unabhängig geprüft; Code mit einer Referenzrechnung.
- KI-Kritik wird an Messung und Quellen abgeglichen und dann übernommen, als Grenze vermerkt oder verworfen.
- Synthetische Antworten helfen bei Filtertests und Pretests, ersetzen aber keine menschliche Zielgruppe.
- Gleiche Gesamtmittel können fehlende Teilgruppenunterschiede verdecken; Datenergänzung braucht Validierung und Protokoll.
- Kennzeichnungsexperimente trennen die Wirkung des Labels "KI" vom Inhalt.

## Selbsttest

1. Welche drei Rollen kann KI im Forschungsprozess haben, und wie prüft man jede?

> [!success]- Antwort
> Werkzeug (Fachprüfung), Datengenerator (Vergleichsdaten), Forschungsgegenstand (Forschungsdesign).

2. Ein KI-Codevorschlag gruppiert nur nach Botschaft. Was fehlt?

> [!success]- Antwort
> Die Situation. Die Frage verlangt vier Zellmittel (Botschaft × Situation), zwei einfache Kontraste und deren Differenz. Eine Handrechnung einer Zelle prüft den Code.

3. Wie überarbeitet man "Die Botschaft verursacht mehr Ausleihen"?

> [!success]- Antwort
> Gemessen wurde erklärte Leihabsicht, nicht Ausleihe. Besser: "Bei geplantem Bedarf lag die erklärte Leihabsicht mit der Ressourcenbotschaft höher (simulierte Daten)."

4. Wofür eignen sich synthetische Antworten, und wofür nicht?

> [!success]- Antwort
> Für Filtertests, Fehlerfälle und Hinweise für einen Pretest. Für empirische Aussagen über Personen braucht es beobachtete Daten oder eine geeignete Validierung.

5. Warum reicht der Vergleich von Gesamtmittelwerten nicht, um synthetische Daten zu prüfen?

> [!success]- Antwort
> Gleiche Gesamtmittel können eine falsche Teilgruppenstruktur verdecken. Man prüft Mittelwerte, Streuung, Teilgruppen und relevante Zusammenhänge.

6. Was gehört ins Protokoll einer Datenergänzung mit Modellantworten?

> [!success]- Antwort
> Modell, Prompt, Persona, Version, Zeitpunkt und Validierung.

7. Warum zeigt man in einem Kennzeichnungsexperiment dasselbe Werk?

> [!success]- Antwort
> Damit sich ein Unterschied allein der Kennzeichnung ("Mensch" oder "KI") zuschreiben lässt und nicht dem Inhalt.

---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/07-experimente-gruppenvergleiche|Zurück: (y-07) Experimente und statistische Gruppenvergleiche]] | [[/notes/lectures/appliedmarketresearch/09-forschungsbericht-studienkritik|Weiter: (y-09) Forschungsbericht und Studienkritik]]
