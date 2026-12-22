---
title: "L06 - Regression, Moderation, Mediation und Kausalität"
tags:
  - appliedmarketresearch
  - marktforschung
  - inferenz
  - regression
  - moderation
  - mediation
  - bootstrap
  - kausalitaet
date: 2026-12-17
---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/05-reliabilitaet-validitaet|Zurück: (y-05) Reliabilität und Validität]] | [[/notes/lectures/appliedmarketresearch/07-experimente-gruppenvergleiche|Weiter: (y-07) Experimente und statistische Gruppenvergleiche]]

## Mentales Modell

- Fragestellung, Datentyp und Design bestimmen die Analyse. Deskription fasst die beobachteten Fälle zusammen, Inferenz quantifiziert Unsicherheit unter Modellannahmen.
- Der p-Wert sagt, wie extrem die Daten unter der Nullhypothese wären. Ob ein Effekt praktisch zählt, zeigen erst Effektgröße, Konfidenzintervall und ein vorab festgelegter Maßstab.
- Eine Regressionssteigung hat eine Einheit: Änderung von Y pro Einheit X. In der multiplen Regression gilt sie bei Konstanz der übrigen Prädiktoren. Ausgelassene Größen und ähnliche Prädiktoren verändern die Interpretation.
- Moderation heißt, dass ein Kontrast von einer Bedingung abhängt (Interaktionsterm). Spotlight prüft ausgewählte Werte des Moderators, Floodlight einen ganzen Bereich.
- Mediation modelliert einen Vermittlungsweg $a \times b$; der Bootstrap zeigt seine Unsicherheit.
- Ein Zusammenhang ist noch keine Ursache: Er kann auch umgekehrt laufen oder eine gemeinsame Ursache haben. Das Design entscheidet, welche Erklärung sich prüfen lässt.

## 1. Fragestellung, Datentyp und Design bestimmen die Analyse

![[pictures/appliedmarketresearch/06/Lecture06_Pg048_Analysewahl.webp]]

<p class="image-caption">Drei Datentypen mit Fragestellung und passender Analyse.</p>

| Datentyp                               | Fragestellung                                 | Geeignete Analyse           |
| -------------------------------------- | --------------------------------------------- | --------------------------- |
| binärer Klick (0/1)                    | Wie hoch ist der Anteil?                      | Anteile oder binäres Modell |
| metrische Zielgröße, z. B. Leihabsicht | Unterscheiden sich die Gruppen im Mittel?     | Vergleich über Mittelwerte  |
| geordnete Nutzungshäufigkeit (Stufen)  | Wie verteilen sich die Fälle über die Stufen? | ordinales Modell            |

Dazu kommt eine Designentscheidung: Sind die Daten unabhängig (verschiedene Personen je Gruppe) oder gepaart (dieselbe Person in mehreren Bedingungen)? **Deskription** fasst die beobachteten Fälle zusammen. **Inferenz** quantifiziert die Unsicherheit, wenn man von ihnen auf eine Population schließt, und gilt nur unter Modellannahmen.

## 2. Der p-Wert setzt die Daten zur Nullhypothese in Beziehung

![[pictures/appliedmarketresearch/06/Lecture06_Pg049_P_Wert.webp]]

<p class="image-caption">Verteilung der Teststatistik unter der Nullhypothese; beide Randflächen zusammen ergeben den p-Wert.</p>

Unter der Nullhypothese und den Modellannahmen gibt der p-Wert die Wahrscheinlichkeit an, eine mindestens so extreme Teststatistik zu beobachten wie die tatsächlich beobachtete. Beim zweiseitigen Test zählen beide Ränder: Werte kleiner als $-|t|$ und größer als $+|t|$.

Den p-Wert beeinflussen Fallzahl, Streuung, Effekt und der gewählte Test. Ein kleiner p-Wert kann deshalb auch durch eine große Fallzahl bei winzigem Effekt entstehen. Er sagt nicht, wie wahrscheinlich die Nullhypothese ist, und nicht, wie groß oder wichtig ein Effekt ist.

## 3. Praktische Relevanz braucht eine Effektgröße und einen Maßstab

![[pictures/appliedmarketresearch/06/Lecture06_Pg050_Effektgroesse.webp]]

<p class="image-caption">Geschätzter Vorteil +0,4 Punkte mit 95-%-Konfidenzintervall von +0,1 bis +0,7 und einem Planungsmaßstab von +0,5.</p>

Der geschätzte Vorteil beträgt +0,4 Punkte, das 95-%-Konfidenzintervall reicht von +0,1 bis +0,7, und der Planungsmaßstab liegt bei +0,5 Punkten. Das Intervall schließt null aus, ein Vorteil ist also statistisch erkennbar. Es enthält aber Werte unter und über dem Maßstab: Der tatsächliche Vorteil kann praktisch zu klein oder groß genug sein. Ob sich der Unterschied lohnt, bleibt offen. Ohne den vorab festgelegten Maßstab ließe sich diese Frage gar nicht stellen.

## 4. Die Regressionssteigung hat eine Einheit

![[pictures/appliedmarketresearch/06/Lecture06_Pg051_Regressionssteigung.webp]]

<p class="image-caption">Achsenabschnitt, Steigung und Residuum der einfachen Regression.</p>

$$Y = b_0 + b_1 X + \varepsilon$$

- $b_0$ ist der modellierte Erwartungswert bei $X = 0$.
- $b_1$ ist die modellierte Änderung von $Y$ pro Einheit $X$.
- $\varepsilon$ ist das Residuum, der Abstand eines Falls von der Geraden.

Ist $X$ ein binärer Prädiktor (0/1), beschreibt $b_1$ einen Gruppenunterschied: den Mittelwert der Gruppe 1 minus den der Gruppe 0. Eine Steigung ohne Einheit ("0,4") ist deshalb nicht interpretierbar.

## 5. Multiple Regression liefert bedingte Schätzungen

![[pictures/appliedmarketresearch/06/Lecture06_Pg052_Multiple_Regression.webp]]

<p class="image-caption">Ein vollständig interpretierter Koeffizient: Einheit des Prädiktors, Einheit der Zielgröße, modellierte Bedingung.</p>

Ein vollständiger Satz lautet: "Pro Stufe mehr Vertrautheit liegt die vorhergesagte Leihabsicht um 0,4 Punkte höher, bei gleicher im Modell erfasster Entfernung." Er enthält drei Teile:

- die Einheit des Prädiktors: eine Stufe Vertrautheit,
- die Einheit der Zielgröße: Punkte der Leihabsicht,
- die modellierte Bedingung: Entfernung im Modell gleich gehalten.

Ein vollständiger Bericht nennt zusätzlich die Fallzahl, die Unsicherheit und die Datenherkunft.

## 6. Ausgelassene Größen und ähnliche Prädiktoren

![[pictures/appliedmarketresearch/06/Lecture06_Pg053_Ausgelassene_Groessen.webp]]

<p class="image-caption">Eine ausgelassene Größe als gemeinsame Ursache und zwei stark verbundene Prädiktoren.</p>

- **Ausgelassene Größe:** Die Entfernung zum Campus kann sowohl die Leih-Erfahrung als auch die Leihabsicht beeinflussen. Fehlt sie im Modell, schreibt man ihren Einfluss teilweise der Leih-Erfahrung zu.
- **Ähnliche Prädiktoren:** Wegzeit und Entfernung sind stark verbunden und tragen ähnliche Information. Nimmt man beide auf, kann das Modell schlecht trennen, welcher wirkt, und die einzelnen Koeffizienten werden unpräzise.

## 7. Moderation: Ein Kontrast hängt von einer Bedingung ab

![[pictures/appliedmarketresearch/06/Lecture06_Pg054_Moderation.webp]]

<p class="image-caption">Verschiedene Steigungen von X auf Y bei niedrigem und hohem W.</p>

$$Y = b_0 + b_1 X + b_2 W + b_3 XW + \varepsilon$$

Der Zusammenhang von $X$ mit $Y$ beim Moderatorwert $W = w$ ist $b_1 + b_3 w$. Ist $b_3 \neq 0$, haben die Geraden für niedriges und hohes $W$ verschiedene Steigungen. $b_1$ allein ist dann nur der Zusammenhang bei $W = 0$. Die **Zentrierung** legt fest, welcher Wert des Moderators die Referenz ist: Zentriert man $W$ am Mittelwert, ist $b_1$ der Zusammenhang bei durchschnittlichem $W$.

## 8. Spotlight und Floodlight prüfen bedingte Vergleiche

![[pictures/appliedmarketresearch/06/Lecture06_Pg055_Spotlight_Floodlight.webp]]

<p class="image-caption">Geschätzter Unterschied Ressourcen minus Kosten bei Dringlichkeit 1, 3 und 5: 2,0, 1,2 und 0,4 Punkte.</p>

Die Grafik zeigt den geschätzten Unterschied "Ressourcen minus Kosten" in Abhängigkeit von der Dringlichkeit: 2,0 Punkte bei Dringlichkeit 1, 1,2 bei 3 und 0,4 bei 5. Je dringender der Bedarf, desto kleiner der Vorteil der Ressourcenbotschaft, wie es die Hypothese aus [[/notes/lectures/appliedmarketresearch/02-forschungsfragen-theorie-design|Lerneinheit 02]] erwartet.

- **Spotlight** prüft den Kontrast an ausgewählten Werten des Moderators, hier 1, 3 und 5.
- **Floodlight** bestimmt modellbasiert den Bereich des Moderators, in dem der Kontrast statistisch von null abgrenzbar ist.

Die Folie zeigt nur Punktschätzungen. Für ein Intervallband wären zusätzliche Unsicherheitswerte nötig.

> [!note] Ergänzung aus Spiller et al. (2013) (außerhalb der Folien)
> Die Begriffe stammen aus Spiller, Fitzsimons, Lynch und McClelland (2013, Journal of Marketing Research 50, 277–288, [doi:10.1509/jmr.12.0420](https://doi.org/10.1509/jmr.12.0420)). Die Autoren empfehlen, Spotlight-Tests an inhaltlich bedeutsamen Werten des Moderators zu berichten statt routinemäßig eine Standardabweichung über und unter dem Mittelwert. Hat der Moderator keine solchen Werte, sollen Forschende Signifikanzbereiche mit einer Variante des Johnson-Neyman-Tests berichten, die sie "Floodlight" nennen.

## 9. Mediation modelliert einen Vermittlungsweg

![[pictures/appliedmarketresearch/06/Lecture06_Pg056_Mediation.webp]]

<p class="image-caption">Botschaft, Bequemlichkeit und Leihabsicht mit den Pfaden a, b und c′.</p>

Die Botschaft wirkt auf die wahrgenommene Bequemlichkeit (Pfad $a$), die Bequemlichkeit wirkt auf die Leihabsicht (Pfad $b$), und es bleibt ein direkter Pfad $c'$ von der Botschaft zur Leihabsicht. Im einfachen linearen Modell ist der indirekte Pfad $a \times b$, der direkte Pfad $c'$. Der indirekte Pfad bildet den vermuteten Mechanismus ab.

Die Interpretation hat Grenzen. Die zeitliche Reihenfolge muss passen (die Bequemlichkeit muss nach der Botschaft und vor der Absicht entstehen), und gemeinsame Ursachen von Mediator und Zielgröße können einen indirekten Pfad vortäuschen.

## 10. Bootstrap macht die Unsicherheit eines indirekten Pfads sichtbar

![[pictures/appliedmarketresearch/06/Lecture06_Pg057_Bootstrap.webp]]

<p class="image-caption">Bootstrap-Schätzungen von a × b = 0,20 mit einem illustrativen Intervall von −0,05 bis 0,52.</p>

Das Verfahren wiederholt drei Schritte viele Male: Einheiten mit Zurücklegen ziehen, den Pfad $a \times b$ neu schätzen und aus allen Schätzungen ein Intervall bilden. Im Beispiel ist $a = 0{,}50$ und $b = 0{,}40$, also $a \times b = 0{,}20$. Das illustrative Intervall reicht von −0,05 bis 0,52 und schließt null ein. Der indirekte Pfad ist in diesem Beispiel also nicht von null abgrenzbar, obwohl die Punktschätzung positiv ist.

**Moderierte Mediation** fragt, ob der indirekte Pfad je nach Situation anders ausfällt, etwa bei geplantem und spontanem Bedarf. [[/notes/lectures/appliedmarketresearch/09-forschungsbericht-studienkritik|Lerneinheit 09]] zeigt, wie man zwei solche Pfade richtig vergleicht.

## 11. Ein gekrümmter Zusammenhang kann die Empfehlung ändern

![[pictures/appliedmarketresearch/06/Lecture06_Pg058_Quadratischer_Zusammenhang.webp]]

<p class="image-caption">Vorhergesagte Leihabsicht in Abhängigkeit vom Vorlauf in Tagen, mit Maximum bei 2 Tagen.</p>

$$\hat{Y} = 4 + 1{,}2X - 0{,}3X^2$$

| Vorlauf (Tage) | 0   | 1   | 2   | 3   | 4   |
| -------------- | --- | --- | --- | --- | --- |
| $\hat{Y}$      | 4,0 | 4,9 | 5,2 | 4,9 | 4,0 |

Ein quadratisches Modell erlaubt eine wechselnde Steigung. Hier steigt die vorhergesagte Leihabsicht bis zu einem Vorlauf von 2 Tagen und fällt danach. Das Maximum liegt bei $X = 1{,}2 / (2 \cdot 0{,}3) = 2$. Ein lineares Modell hätte diese Kurve als nahezu flache Gerade beschrieben, und die Empfehlung "2 Tage Vorlauf" wäre verloren gegangen.

## 12. Kausalität braucht mehr als einen Zusammenhang

![[pictures/appliedmarketresearch/06/Lecture06_Pg059_Kausalitaet.webp]]

<p class="image-caption">Drei Erklärungen für einen Zusammenhang zwischen Vertrautheit und Nutzung.</p>

Vertrautheit und Nutzung können aus drei Gründen zusammenhängen:

- **Erwartete Richtung:** Vertrautheit fördert Nutzung.
- **Umgekehrte Richtung:** Nutzung schafft Vertrautheit.
- **Gemeinsame Ursache:** Ein drittes Merkmal beeinflusst beides.

Das Design entscheidet, welche Erklärung plausibel geprüft werden kann. Eine einmalige Befragung kann die drei kaum trennen; ein Experiment, das Vertrautheit gezielt verändert, kann es.

## Zusammenfassung

- Datentyp, Frage und Design (unabhängig oder gepaart) bestimmen die Analyse.
- Der p-Wert misst die Verträglichkeit der Daten mit der Nullhypothese; praktische Relevanz braucht Effektgröße, Intervall und Maßstab.
- Regressionskoeffizienten haben Einheiten und gelten unter den Bedingungen des Modells; ausgelassene Größen und stark verbundene Prädiktoren verzerren oder verunsichern sie.
- Moderation: Interaktionsterm $b_3 XW$, bedingter Effekt $b_1 + b_3 w$, geprüft mit Spotlight oder Floodlight.
- Mediation: indirekter Pfad $a \times b$, Unsicherheit per Bootstrap.
- Ein quadratischer Term erlaubt Kurven. Kausalität braucht ein passendes Design.

## Selbsttest

1. Was sagt ein p-Wert, und was sagt er nicht?

> [!success]- Antwort
> Er gibt unter der Nullhypothese und den Modellannahmen die Wahrscheinlichkeit einer mindestens so extremen Teststatistik an. Er sagt nicht, wie groß oder praktisch wichtig ein Effekt ist.

2. Geschätzter Vorteil +0,4 Punkte, 95-%-KI +0,1 bis +0,7, Planungsmaßstab +0,5. Wie lautet das Fazit?

> [!success]- Antwort
> Der Vorteil ist von null abgrenzbar, aber das Intervall enthält Werte unter und über dem Maßstab. Ob er praktisch ausreicht, bleibt offen.

3. Formulieren Sie einen Koeffizienten der multiplen Regression vollständig.

> [!success]- Antwort
> "Pro Stufe mehr Vertrautheit liegt die vorhergesagte Leihabsicht um 0,4 Punkte höher, bei gleicher im Modell erfasster Entfernung." Dazu gehören Fallzahl, Unsicherheit und Datenherkunft.

4. Wie lautet der Effekt von $X$ bei $W = w$ im Moderationsmodell?

> [!success]- Antwort
> $b_1 + b_3 w$.

5. Was unterscheidet Spotlight und Floodlight?

> [!success]- Antwort
> Spotlight prüft den Kontrast an ausgewählten Moderatorwerten. Floodlight bestimmt den Bereich des Moderators, in dem der Kontrast statistisch von null abgrenzbar ist.

6. $a = 0{,}5$, $b = 0{,}4$, Bootstrap-Intervall −0,05 bis 0,52. Was folgt?

> [!success]- Antwort
> Der indirekte Pfad ist $a \times b = 0{,}20$, aber das Intervall schließt null ein. Er ist nicht von null abgrenzbar.

7. Wo liegt das Maximum von $\hat{Y} = 4 + 1{,}2X - 0{,}3X^2$?

> [!success]- Antwort
> Bei $X = 1{,}2 / 0{,}6 = 2$ Tagen, mit $\hat{Y} = 5{,}2$.

8. Nennen Sie drei Erklärungen für einen Zusammenhang zwischen Vertrautheit und Nutzung.

> [!success]- Antwort
> Vertrautheit fördert Nutzung, Nutzung schafft Vertrautheit, oder ein drittes Merkmal beeinflusst beides.

---

[[/notes/lectures/appliedmarketresearch/index|Zurück zum Applied-Market-Research-Index]] | [[/notes/lectures/appliedmarketresearch/05-reliabilitaet-validitaet|Zurück: (y-05) Reliabilität und Validität]] | [[/notes/lectures/appliedmarketresearch/07-experimente-gruppenvergleiche|Weiter: (y-07) Experimente und statistische Gruppenvergleiche]]
