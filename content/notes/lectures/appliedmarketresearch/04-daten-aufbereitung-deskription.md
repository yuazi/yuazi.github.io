---
title: "L04 - Datenstruktur, Aufbereitung und Deskription"
tags:
  - appliedmarketresearch
  - marktforschung
  - datenaufbereitung
  - kodierplan
  - fehlende-werte
  - deskriptive-statistik
  - korrelation
date: 2026-12-17
---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/03-befragung-stichprobe-messung|Zurück: (y-03) Befragung, Stichprobe und Messung]] | [[/notes/lectures/appliedmarketresearch/05-reliabilitaet-validitaet|Weiter: (y-05) Reliabilität und Validität]]

## Mentales Modell

- Eine Datenzeile kann eine Person oder eine Messung sein. Breite Daten haben eine Zeile pro Person, lange Daten bei Messwiederholung mehrere; die Personen-ID hält die Paarung zusammen.
- Ein Kodierplan dokumentiert jede Variable mit Bedeutung, Typ, zulässigen Werten und Fehlcode. Beim Import prüft man Trennzeichen, Dezimalzeichen, Kopfzeile, Dimension und Typ.
- Ein Fehlcode wie −99, der als Zahl mitgerechnet wird, verfälscht jede Kennzahl.
- Der Fallfluss von den Rohzeilen zu den gültigen Fällen gehört in die Auswertung, und jede Kennzahl hat ihr eigenes n.
- Ein Anteil braucht den passenden Nenner, ein Mittelwert die Streuung, ein Korrelationswert das Muster im Streudiagramm.

## 1. Eine Zeile kann eine Person oder eine Messung sein

![[pictures/appliedmarketresearch/04/Lecture04_Pg034_Breite_Und_Lange_Daten.webp]]

<p class="image-caption">Dieselben Werte im breiten und im langen Format.</p>

Wenn jede Person beide Botschaften bewertet, lassen sich die Daten auf zwei Arten speichern:

**Breit**, eine Zeile pro Person und eine Spalte pro Bedingung:

| ID  | ABSICHT_KOSTEN | ABSICHT_RESSOURCEN |
| --- | -------------- | ------------------ |
| P01 | 4              | 6                  |
| P02 | 5              | 4                  |

**Lang**, bei Messwiederholung mehrere Zeilen pro Person:

| ID  | BOTSCHAFT  | ABSICHT |
| --- | ---------- | ------- |
| P01 | Kosten     | 4       |
| P01 | Ressourcen | 6       |
| P02 | Kosten     | 5       |
| P02 | Ressourcen | 4       |

Die Leihabsicht wird auf einer Skala von 1 bis 7 gemessen. Im langen Format erhält die Personen-ID die Paarung: Ohne sie wüsste man nicht, welche zwei Zeilen zur selben Person gehören, und ein gepaarter Vergleich wäre nicht mehr möglich.

## 2. Der Kodierplan übersetzt Spalten in fachliche Variablen

![[pictures/appliedmarketresearch/04/Lecture04_Pg035_Kodierplan.webp]]

<p class="image-caption">Kodierplan mit Name, Bedeutung, Typ, zulässigen Werten und Fehlcode, dazu die Import-Kontrolle.</p>

| Variable  | Bedeutung            | Typ                 | Zulässige Werte    | Fehlcode |
| --------- | -------------------- | ------------------- | ------------------ | -------- |
| id        | Kennung der Person   | Kennung             | P01, P02, …        | –        |
| botschaft | gezeigte Botschaft   | kategorialer Faktor | Kosten, Ressourcen | −99      |
| absicht   | erklärte Leihabsicht | Bewertung           | 1 bis 7            | −99      |

Beim Import prüft man fünf Dinge: Trennzeichen, Dezimalzeichen, Kopfzeile, Dimension (Zahl der Zeilen und Spalten) und Typ jeder Variable. Ein falsches Dezimalzeichen macht aus "4,5" leicht einen Text oder zwei Spalten. Derselbe Prüfschritt gilt in R und in einer Tabellenkalkulation.

## 3. Ein Fehlcode kann eine Kennzahl verfälschen

![[pictures/appliedmarketresearch/04/Lecture04_Pg036_Fehlcode.webp]]

<p class="image-caption">Derselbe Mittelwert einmal mit −99 als Zahl, einmal mit −99 als fehlendem Wert.</p>

Drei Einträge: 3, 5 und −99.

- Alle Einträge als Zahlen behandelt: $(3 + 5 + (-99)) / 3 = -30{,}33$.
- −99 als fehlend behandelt: $(3 + 5) / 2 = 4$, mit dem gültigen Nenner $n = 2$.

Der Fehlcode liegt außerhalb jeder gültigen Antwort. −30,33 ist auf einer Skala von 1 bis 7 kein möglicher Mittelwert, und genau daran erkennt man den Fehler. Gefährlicher sind Fehlcodes, die zufällig im gültigen Bereich liegen.

## 4. Der Fallfluss gehört zur Auswertung

![[pictures/appliedmarketresearch/04/Lecture04_Pg037_Fallfluss.webp]]

<p class="image-caption">Von 18 Rohzeilen zu 16 gültigen Fällen für die Leihabsicht und 15 für die Einstellung.</p>

| Schritt                                  | Fälle                                |
| ---------------------------------------- | ------------------------------------ |
| Rohzeilen                                | 18                                   |
| − identische Dublette                    | 17 eindeutige Fälle                  |
| − protokollierter Exportfehler           | 16 gültige Fälle für die Leihabsicht |
| − fehlendes Einzelitem (nur Einstellung) | 15 für den Einstellungswert          |

Das fehlende Einzelitem betrifft nur den Einstellungswert. Deshalb hat die Leihabsicht $n = 16$, die Einstellung $n = 15$. Jede Kennzahl im Bericht braucht ihr eigenes n, und der Weg dorthin muss nachvollziehbar sein.

## 5. Ein Anteil braucht den passenden Nenner

![[pictures/appliedmarketresearch/04/Lecture04_Pg038_Anteile_Und_Nenner.webp]]

<p class="image-caption">Zwei Anteile mit verschiedenen Nennern.</p>

- **Motive (Mehrfachantworten möglich):** Kostenersparnis nennen 6 von 8 Personen mit gültiger Motivauskunft, also 75 %.
- **Barrieren:** Ungünstige Abholzeiten nennen 4 von 7 Personen mit gültiger Barrierenantwort, rund 57 %.

Der Nenner ist jeweils die Zahl der Personen mit gültiger Antwort auf genau diese Frage, nicht die Gesamtzahl der Befragten. Bei Mehrfachantworten summieren sich die Anteile der Motive außerdem über 100 %.

## 6. Gleiche Mittelwerte können verschiedene Verteilungen verdecken

![[pictures/appliedmarketresearch/04/Lecture04_Pg039_Mittelwert_Und_Streuung.webp]]

<p class="image-caption">Zwei Gruppen mit Mittelwert 4, aber sehr unterschiedlicher Streuung.</p>

| Gruppe | Werte      | M   | SD     |
| ------ | ---------- | --- | ------ |
| A      | 4, 4, 4, 4 | 4   | 0      |
| B      | 1, 3, 5, 7 | 4   | ≈ 2,58 |

In Gruppe A sind alle unentschieden. In Gruppe B reicht die Spanne von klarer Ablehnung bis zu klarer Zustimmung. Ein Bericht, der nur $M = 4$ angibt, verschweigt diesen Unterschied. Zur Kontrolle der Zahl: Die quadrierten Abweichungen in B sind $9 + 1 + 1 + 9 = 20$; geteilt durch $n - 1 = 3$ und die Wurzel gezogen ergibt das $\sqrt{6{,}67} \approx 2{,}58$.

## 7. Ein Korrelationswert braucht das Muster der Daten

![[pictures/appliedmarketresearch/04/Lecture04_Pg040_Korrelation.webp]]

<p class="image-caption">Ein positiver linearer Verlauf und eine symmetrische U-Form, schematisch ohne Koeffizienten.</p>

- **Pearson** erfasst einen linearen Zusammenhang.
- **Spearman** arbeitet mit Rängen und erfasst monotone Muster.
- Das **Streudiagramm** zeigt Richtung, Krümmung und auffällige Fälle.

Die symmetrische U-Form ist systematisch, aber weder linear noch monoton. Beide Koeffizienten können hier nahe null liegen, obwohl X und Y eng zusammenhängen. Deshalb gehört vor jede Korrelation ein Blick auf das Streudiagramm.

## Zusammenfassung

- Breite Daten: eine Zeile pro Person; lange Daten: eine Zeile pro Messung, verbunden über die Personen-ID.
- Der Kodierplan dokumentiert Variablen, Werte und Fehlcodes; der Import wird auf Trennzeichen, Dezimalzeichen, Kopfzeile, Dimension und Typ geprüft.
- Fehlcodes müssen als fehlend markiert werden, sonst entstehen unmögliche Kennzahlen.
- Der Fallfluss wird berichtet, jede Kennzahl hat ihr eigenes n.
- Anteile brauchen den passenden Nenner, Mittelwerte die Streuung, Korrelationen das Streudiagramm.

## Selbsttest

1. Warum braucht das lange Format eine Personen-ID?

> [!success]- Antwort
> Bei Messwiederholung hat jede Person mehrere Zeilen. Die ID hält fest, welche Zeilen zusammengehören, und erhält so die Paarung für gepaarte Vergleiche.

2. Was gehört in einen Kodierplan?

> [!success]- Antwort
> Name, Bedeutung, Typ, zulässige Werte und Fehlcode jeder Variable.

3. Berechnen Sie den Mittelwert von 3, 5 und −99, wenn −99 der Fehlcode ist.

> [!success]- Antwort
> $(3 + 5) / 2 = 4$ mit $n = 2$. Wer −99 mitrechnet, erhält −30,33, einen unmöglichen Wert auf einer Skala von 1 bis 7.

4. Warum hat im Beispiel die Leihabsicht $n = 16$, die Einstellung aber $n = 15$?

> [!success]- Antwort
> Ein Fall hat ein fehlendes Einzelitem. Das betrifft nur den Einstellungswert, nicht die separat gemessene Leihabsicht.

5. Zwei Gruppen haben $M = 4$. Was fehlt für einen fairen Vergleich?

> [!success]- Antwort
> Die Streuung. Gruppe A mit 4, 4, 4, 4 hat SD = 0, Gruppe B mit 1, 3, 5, 7 hat SD ≈ 2,58.

6. Warum kann eine Korrelation nahe null einen starken Zusammenhang verdecken?

> [!success]- Antwort
> Pearson erfasst nur lineare, Spearman nur monotone Zusammenhänge. Eine U-Form ist systematisch, aber weder linear noch monoton. Das Streudiagramm zeigt sie.

---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/03-befragung-stichprobe-messung|Zurück: (y-03) Befragung, Stichprobe und Messung]] | [[/notes/lectures/appliedmarketresearch/05-reliabilitaet-validitaet|Weiter: (y-05) Reliabilität und Validität]]
