---
title: "L07 - Experimente und statistische Gruppenvergleiche"
tags:
  - appliedmarketresearch
  - marktforschung
  - experiment
  - randomisierung
  - t-test
  - anova
  - interaktion
date: 2026-12-17
---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/06-regression-moderation-mediation|Zurück: (y-06) Regression, Moderation, Mediation und Kausalität]] | [[/notes/lectures/appliedmarketresearch/08-ki-im-forschungsprozess|Weiter: (y-08) KI im Forschungsprozess]]

## Mentales Modell

- Ein Experiment übersetzt eine Wirkungsfrage in Bedingungen: Faktoren mit Stufen, eine Vergleichsbedingung, oft vollständig gekreuzt. Beim Campus-Verleih: Botschaft (Kosten, Ressourcen) × Bedarf (geplant, spontan).
- Rekrutierung entscheidet, wer teilnimmt. Randomisierung entscheidet, wer was sieht, und macht die Bedingungen im Erwartungswert vergleichbar.
- Die Stimuli unterscheiden sich nur in den variierten Bausteinen. Ein Manipulationscheck prüft, ob die Variation wahrgenommen wurde und ob etwas anderes mitverändert wurde.
- Labor, Online-Szenario und Feld tauschen Kontrolle gegen Realitätsnähe (interne gegen externe Validität). Between- und Within-Designs tauschen Unabhängigkeit gegen Präzision.
- Der t-Test folgt der Datenstruktur (unabhängig oder gepaart), die ANOVA vergleicht mehrere Gruppenmittel. Eine Interaktion vergleicht zwei Kontraste und braucht ihren eigenen Test.
- Eine Studienfolge prüft Wirkung, Mechanismus, Replikation und Feldverhalten nacheinander.

## 1. Ein Experiment setzt eine Wirkungsfrage in Bedingungen um

![[pictures/appliedmarketresearch/07/Lecture07_Pg061_Experimentelle_Faktoren.webp]]

<p class="image-caption">Faktor, Stufen, Vergleichsbedingung und ein vollständig gekreuztes 2 × 2-Design.</p>

- Ein **Faktor** ist die gezielt variierte Größe, seine **Stufen** sind die Ausprägungen.
- Die **Vergleichsbedingung** kann ein Standard sein, eine alternative Botschaft oder das Ausbleiben einer Maßnahme.
- **Vollständig gekreuzt** heißt, dass jede Stufenkombination vorkommt.

|                  | Kosten           | Ressourcen           |
| ---------------- | ---------------- | -------------------- |
| geplanter Bedarf | geplant · Kosten | geplant · Ressourcen |
| spontaner Bedarf | spontan · Kosten | spontan · Ressourcen |

Die Zielgröße ist die erklärte Leihabsicht. Nur das gekreuzte Design kann die Hypothese aus [[/notes/lectures/appliedmarketresearch/02-forschungsfragen-theorie-design|Lerneinheit 02]] prüfen, weil sie den Botschaftsunterschied in beiden Bedarfssituationen braucht.

## 2. Rekrutierung und Randomisierung haben verschiedene Aufgaben

![[pictures/appliedmarketresearch/07/Lecture07_Pg062_Rekrutierung_Und_Randomisierung.webp]]

<p class="image-caption">Von der Zielgruppe über die Rekrutierung zur zufälligen Zuweisung auf zwei Varianten.</p>

- **Rekrutierung** bestimmt, wer teilnimmt, also die beobachtete Stichprobe. Sie entscheidet darüber, auf wen sich ein Ergebnis übertragen lässt.
- **Zufallszuweisung** bestimmt, wer welche Variante sieht. Sie macht die Bedingungen im Erwartungswert vergleichbar, sodass ein Unterschied in der Zielgröße der Variation zugeschrieben werden kann.

Die Zuweisung kann auf Personen- oder auf Standortebene stattfinden. Wird nach Standort zugewiesen, ist der Standort die Einheit, die zufällig verteilt wurde.

## 3. In allen vier Varianten bleibt das Angebot gleich

![[pictures/appliedmarketresearch/07/Lecture07_Pg063_Vier_Varianten.webp]]

<p class="image-caption">2 Situationen × 2 Botschaften = 4 Varianten, alles andere konstant.</p>

| Baustein  | Stufen                                                                  |
| --------- | ----------------------------------------------------------------------- |
| Situation | Bedarf seit einigen Tagen bekannt; Bedarf erst heute erkannt            |
| Botschaft | "Eigene Ausgaben sparen"; "Gemeinsame Ressourcen schonen"               |
| Konstant  | derselbe Preis, drei Tage Ausleihe, Reservierung und Abholung am Campus |

Die Stimuli unterscheiden sich nur in diesen beiden Bausteinen. Würde eine Variante zusätzlich einen anderen Preis nennen, ließe sich ein Unterschied nicht mehr der Botschaft zuschreiben.

## 4. Ein Manipulationscheck prüft, welche Variation wahrgenommen wurde

![[pictures/appliedmarketresearch/07/Lecture07_Pg064_Manipulationscheck.webp]]

<p class="image-caption">Manipulationscheck, Prüfung auf unbeabsichtigte Unterschiede und die Zielgröße.</p>

Drei Messungen gehören zusammen:

- **Intendierte Variation:** Haben die Teilnehmenden das Nutzenargument und die Bedarfssituation erkannt? Beispiel: "Welches Argument stand in der Anzeige im Vordergrund?" (Ausgaben sparen, Ressourcen schonen)
- **Unbeabsichtigter Unterschied:** Wurde ein weiteres Merkmal mitverändert? Beispiel: "Wie dringend wirkte das Angebot?" (1–7). Wirkt die Ressourcenanzeige weniger dringend, vermischen sich zwei Effekte.
- **Ergebnis:** die erklärte Leihabsicht, "Wie wahrscheinlich ist es, dass Sie ein Gerät ausleihen?" (1–7).

Die Reihenfolge der Checks kann Teilnehmende auf den Zweck der Studie aufmerksam machen. Fragt man vor der Zielgröße nach dem Argument der Anzeige, denken sie womöglich gezielter darüber nach.

## 5. Labor, Online-Szenario und Feld liefern verschiedene Evidenz

![[pictures/appliedmarketresearch/07/Lecture07_Pg065_Labor_Online_Feld.webp]]

<p class="image-caption">Drei Settings mit Kontrolle, beobachtbarer Reaktion und Reichweite.</p>

| Setting         | Umsetzung                              | Kontrolle                                    | Beobachtbare Reaktion                  | Reichweite                                           |
| --------------- | -------------------------------------- | -------------------------------------------- | -------------------------------------- | ---------------------------------------------------- |
| Labor           | Anzeige am Laborrechner, fester Ablauf | hoch: Umgebung festgelegt                    | erklärte Absicht im Szenario           | auf die Laborsituation begrenzt                      |
| Online-Szenario | Anzeige im Online-Fragebogen           | standardisierte Variation, Umgebung variiert | erklärte Leihabsicht                   | breitere Teilnahme, Szenario statt realem Bedarf     |
| Feld            | echte Anzeige, reale Reservierungen    | geringer: natürlicher Ablauf                 | beobachtetes Verhalten: Reservierungen | natürlicher Ablauf; Bestand und Nachfrage wirken mit |

**Interne Validität** meint, dass sich die Wirkung der Variation zuordnen lässt. **Externe Validität** meint die Übertragbarkeit auf andere Situationen. Das Labor ist stark in der ersten, das Feld in der zweiten.

## 6. Eine Bedingung pro Person oder mehrere?

![[pictures/appliedmarketresearch/07/Lecture07_Pg066_Between_Within.webp]]

<p class="image-caption">Between-Subjects mit getrennten Personen je Bedingung, Within-Subjects mit mehreren Bedingungen pro Person.</p>

- **Between-Subjects:** Jede Person sieht genau eine Bedingung; die Gruppen bestehen aus verschiedenen Personen.
- **Within-Subjects:** Jede Person sieht mehrere Bedingungen; man vergleicht gepaart innerhalb derselben Person.

Within-Designs sparen Personen, weil jede Person ihre eigene Vergleichsbasis ist. Die Wiederholung kann aber Reihenfolge-, Übungs- und Übertragungseffekte erzeugen: Wer zuerst die Kostenbotschaft sieht, bewertet die Ressourcenbotschaft womöglich anders.

## 7. Historischer Smoothie-Fall

![[pictures/appliedmarketresearch/07/Lecture07_Pg067_Smoothie_Fall.webp]]

<p class="image-caption">Nutzenversprechen und Konsumkontext gekreuzt (Vorjahresmaterial 2025/26, Folien 241–245, Schema neu gezeichnet).</p>

Das Vorjahresbeispiel kreuzt zwei Faktoren:

|                     | Gesundheitsnutzen       | Umweltnutzen        |
| ------------------- | ----------------------- | ------------------- |
| privater Konsum     | Gesundheit · privat     | Umwelt · privat     |
| öffentlicher Konsum | Gesundheit · öffentlich | Umwelt · öffentlich |

Die Kennzeichnung verspricht einen eigenen Gesundheitsnutzen oder einen Umweltnutzen, der Konsumkontext ist privat oder öffentlich. Zielgröße ist die Einstellung zum Produkt, und Checks prüfen die Wahrnehmung von Kennzeichnung und Kontext. Das Originalmaterial zeigt nur zwei Stimulusbeispiele; das Raster bildet die geplanten vier Zellen ab.

## 8. Der t-Test folgt der Datenstruktur

![[pictures/appliedmarketresearch/07/Lecture07_Pg068_T_Test.webp]]

<p class="image-caption">Unabhängige Gruppen mit Welch-Standardfehler und gepaarter Vergleich über Differenzen innerhalb derselben Personen.</p>

**Unabhängige Gruppen** vergleicht man mit dem Welch-Standardfehler, der verschiedene Varianzen und Gruppengrößen zulässt:

$$SE = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$$

**Gepaarte Daten** vergleicht man über die Differenzen innerhalb derselben Person. Im Beispiel: P01 $d = +2$, P02 $d = -1$, P03 $d = 0$, also $\bar{d} = (2 - 1 + 0) / 3 = +0{,}33$ Punkte. Der Test fragt dann, ob das Mittel der Differenzen von null abweicht. Welcher Test passt, folgt aus dem Design.

## 9. Die einfaktorielle ANOVA prüft Unterschiede zwischen Gruppenmitteln

![[pictures/appliedmarketresearch/07/Lecture07_Pg069_Anova.webp]]

<p class="image-caption">Streuung zwischen den Gruppenmitteln und innerhalb der Gruppen.</p>

$$F = \frac{MQ_\text{zwischen}}{MQ_\text{innerhalb}}$$

$MQ$ ist die mittlere Quadratsumme. "Zwischen" misst die Abstände der Gruppenmittel zum Gesamtmittel, "innerhalb" die Abweichungen der Werte vom eigenen Gruppenmittel. Ist die Streuung zwischen den Gruppen groß im Verhältnis zur Streuung innerhalb, wird $F$ groß. Bei drei Gruppen prüft der Gesamt-F-Test nur, ob sich mindestens ein Mittelwert unterscheidet. Welche Gruppen sich unterscheiden, prüfen Kontraste.

## 10. Eine Interaktion vergleicht zwei Botschaftsunterschiede

![[pictures/appliedmarketresearch/07/Lecture07_Pg070_Interaktion.webp]]

<p class="image-caption">Zellmittel der Leihabsicht im 2 × 2-Design mit n = 4 je Zelle.</p>

| Bedarf  | Kosten | Ressourcen | Ressourcen − Kosten |
| ------- | ------ | ---------- | ------------------- |
| geplant | 4      | 6          | $6 - 4 = +2$        |
| spontan | 5      | 5          | $5 - 5 = 0$         |

Bei gleich großen Zellen beträgt der durchschnittliche Botschaftsunterschied $(2 + 0)/2 = +1$ Punkt. Diese Zahl verdeckt das eigentliche Muster. Die **Interaktion** ist die Differenz der beiden Kontraste: spontan minus geplant, $0 - 2 = -2$ Punkte. Das Muster passt zur Hypothese aus Lerneinheit 02: Bei geplantem Bedarf hat die Ressourcenbotschaft einen Vorsprung, bei spontanem nicht.

## 11. Einfacher Kontrast und Interaktion haben eigene Tests

![[pictures/appliedmarketresearch/07/Lecture07_Pg071_Kontrast_Und_Interaktion_Tests.webp]]

<p class="image-caption">Der einfache Kontrast bei geplantem Bedarf mit Konfidenzintervall und die Interaktion mit ANOVA-Test.</p>

| Schätzfrage                                      | Schätzung    | Unsicherheit                                     |
| ------------------------------------------------ | ------------ | ------------------------------------------------ |
| Einfacher Kontrast: geplant, Ressourcen − Kosten | +2,00 Punkte | 95-%-KI 0,59 bis 3,41; Welch $p \approx 0{,}013$ |
| Interaktion: Kontrast spontan minus geplant      | −2,00 Punkte | ANOVA $F(1, 12) = 6{,}0$; $p \approx 0{,}031$    |

Beides sind verschiedene Fragen. Der einfache Kontrast fragt, ob die Ressourcenbotschaft bei geplantem Bedarf besser abschneidet. Die Interaktion fragt, ob sich die beiden Kontraste unterscheiden. Dass der eine Kontrast signifikant ist und der andere nicht, beweist noch keine Interaktion; sie braucht ihren eigenen Test. Die Freiheitsgrade passen zum Design: 16 Personen in 4 Zellen ergeben $16 - 4 = 12$ Fehlerfreiheitsgrade.

## 12. Kovariaten und mehrere Zielgrößen ändern die Modellfrage

![[pictures/appliedmarketresearch/07/Lecture07_Pg072_Ancova_Manova.webp]]

<p class="image-caption">ANCOVA, MANOVA, MANCOVA und Messwiederholungsmodell.</p>

| Design                  | Zielgrößen                                       | Zusätzliche Struktur               | Beispiel                                     |
| ----------------------- | ------------------------------------------------ | ---------------------------------- | -------------------------------------------- |
| ANCOVA                  | eine metrische Zielgröße                         | Faktoren plus begründete Kovariate | vorherige Leih-Erfahrung                     |
| MANOVA                  | mehrere metrische Zielgrößen, gemeinsam getestet | –                                  | Einstellung und Absicht gemeinsam            |
| MANCOVA                 | mehrere metrische Zielgrößen                     | gemeinsamer Test mit Kovariaten    | Einstellung und Absicht, plus Leih-Erfahrung |
| Messwiederholungsmodell | wiederholte Messung derselben Person             | verbundene Messungen               | wiederholte Versionen                        |

Eine Warnung der Folie: Eine Kovariate, die nach der Manipulation gemessen wird, kann selbst vom Faktor beeinflusst sein. Kontrolliert man sie, entfernt man womöglich einen Teil der Wirkung, die man messen will.

## 13. Eine Studienfolge kann Wirkung, Mechanismus und Übertragung prüfen

![[pictures/appliedmarketresearch/07/Lecture07_Pg073_Studienfolge.webp]]

<p class="image-caption">Vier Studien von der Online-Erststudie bis zur Feldstudie.</p>

| Studie | Art               | Frage                                     | Zielgröße            |
| ------ | ----------------- | ----------------------------------------- | -------------------- |
| 1      | Online-Erststudie | Botschaft und Absicht                     | erklärte Leihabsicht |
| 2      | Mechanismusstudie | Bequemlichkeit der Reservierung variieren | Leihabsicht          |
| 3      | Replikation       | anderen Campus untersuchen                | Leihabsicht          |
| 4      | Feldstudie        | tatsächliche Buchungen erfassen           | Buchungen            |

In der Replikation bleiben Stimuli, Messung und Ablauf konstant; bewusst verändert werden der Campus und damit die Population. Erst die Feldstudie misst tatsächliches Verhalten statt erklärter Absicht.

## Zusammenfassung

- Faktoren, Stufen und Vergleichsbedingung definieren ein Experiment; das gekreuzte 2 × 2-Design prüft Botschaft × Bedarf.
- Rekrutierung bestimmt die Stichprobe, Randomisierung die Vergleichbarkeit der Bedingungen.
- Stimuli unterscheiden sich nur in den variierten Bausteinen; Manipulationschecks prüfen Wahrnehmung und unbeabsichtigte Unterschiede.
- Labor, Online und Feld tauschen interne gegen externe Validität; Within-Designs sparen Personen, riskieren aber Reihenfolgeeffekte.
- t-Test nach Datenstruktur (Welch oder gepaart), ANOVA für mehrere Gruppen, Interaktion als eigener Test.
- ANCOVA, MANOVA, MANCOVA und Messwiederholung erweitern die Modellfrage; Studienfolgen bauen Evidenz schrittweise auf.

## Selbsttest

1. Was unterscheidet Rekrutierung und Randomisierung?

> [!success]- Antwort
> Rekrutierung bestimmt, wer teilnimmt. Randomisierung bestimmt, wer welche Bedingung sieht, und macht die Bedingungen im Erwartungswert vergleichbar.

2. Wozu dient ein Manipulationscheck, und was prüft man zusätzlich?

> [!success]- Antwort
> Er prüft, ob die intendierte Variation wahrgenommen wurde. Zusätzlich prüft man, ob ein unbeabsichtigtes Merkmal mitverändert wurde, etwa die wahrgenommene Dringlichkeit.

3. Vergleichen Sie Labor und Feld nach interner und externer Validität.

> [!success]- Antwort
> Das Labor hat hohe Kontrolle und damit hohe interne Validität, ist aber auf die Laborsituation begrenzt. Das Feld zeigt echtes Verhalten mit hoher externer Validität, aber Bestand und Nachfrage wirken mit, die Kontrolle ist geringer.

4. Wann nimmt man den Welch-Test, wann den gepaarten t-Test?

> [!success]- Antwort
> Welch für unabhängige Gruppen (verschiedene Personen je Bedingung), den gepaarten Test, wenn dieselben Personen mehrere Bedingungen bewerten.

5. Zellmittel geplant: Kosten 4, Ressourcen 6; spontan: Kosten 5, Ressourcen 5. Berechnen Sie die beiden Kontraste und die Interaktion.

> [!success]- Antwort
> Geplant $+2$, spontan $0$, Interaktion (spontan minus geplant) $-2$ Punkte. Der durchschnittliche Botschaftsunterschied von $+1$ verdeckt dieses Muster.

6. Warum ist eine nach der Manipulation gemessene Kovariate problematisch?

> [!success]- Antwort
> Sie kann selbst vom Faktor beeinflusst sein. Kontrolliert man sie, entfernt man womöglich einen Teil der Wirkung.

7. Was verändert eine Replikation bewusst, und was hält sie konstant?

> [!success]- Antwort
> Sie verändert den Campus und damit die Population und hält Stimuli, Messung und Ablauf konstant.

---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/06-regression-moderation-mediation|Zurück: (y-06) Regression, Moderation, Mediation und Kausalität]] | [[/notes/lectures/appliedmarketresearch/08-ki-im-forschungsprozess|Weiter: (y-08) KI im Forschungsprozess]]
