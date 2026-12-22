---
title: "Prüfungsvorbereitung - Kurz-Paper und Poster"
tags:
  - ai4iot
  - iiot
  - pruefung
  - fallstudie
  - master
date: 2026-12-22
---

[[/notes/lectures/ai4iot/index|Zurück zum AI4IoT-Index]] | [[/notes/lectures/ai4iot/03-case-wartung-mit-robotern|(y-03) Case: Wartung mit Robotern an abgelegenen Orten]]

> [!note] Grundlage
> Die Aufgabenstellung aus Lerneinheit 3 und die Lerneinheiten 0 bis 5. Die Seitenangaben, das Beispiel und alle Zahlen sind eigene Vorschläge zum Üben und keine Vorgabe der Dozenten.

## So läuft die Prüfung

- Es gibt keine Klausur. Dreiergruppen geben am 27.01.2027 ein Kurz-Paper ab (etwa drei Seiten, Anhang möglich) und stellen am 03.02.2027 ein Poster vor.
- Thema ist ein Lösungsansatz für die AIoT-basierte Wartung mit Robotern an abgelegenen Orten, entlang von zehn Leitfragen.
- Eigene Schwerpunkte sind nach Absprache mit den Dozenten möglich.

## Aufbau für drei Seiten

Zehn Leitfragen auf drei Seiten heißt: etwa eine Drittelseite pro Frage. Entscheidet früh, was als Grafik oder Tabelle besser passt.

| Abschnitt                         | Leitfragen | Umfang     | Inhalt                                                                                           | Notiz           |
| :-------------------------------- | :--------- | :--------- | :----------------------------------------------------------------------------------------------- | :-------------- |
| Einsatzort und Business Viewpoint | 1          | 0,5 Seiten | Problem, Beteiligte, Wertversprechen, welche der fünf Herausforderungen gelten                   | y-03            |
| Architektur                       | 2, 3, 4    | 1 Seite    | eine Grafik mit Funktionen und Komponenten, dazu der Weg der Daten von der Quelle bis zur Aktion | y-02, y-04      |
| KI-Lösung                         | 5          | 0,5 Seiten | je Aufgabe: Modelltyp, Trainingsdaten, Qualitätsmaß, Ort der Ausführung                          | y-01            |
| Organisation und Betrieb          | 6, 7, 9    | 0,5 Seiten | Rollen mit Rechten, Einführung in Stufen, Oberfläche für die Leitstelle                          | y-04            |
| Risiken                           | 8          | Tabelle    | Risiko-Tabelle mit acht Spalten, die wichtigsten drei Zeilen im Text, der Rest im Anhang         | y-05            |
| Wirtschaftlichkeit und Grenzen    | 10         | 0,5 Seiten | Kosten gegen Nutzen mit offen genannten Annahmen                                                 | eigene Rechnung |

## Checkliste

- [ ] Der rote Faden stimmt: Jede Komponente in der Architektur löst ein Problem aus dem ersten Abschnitt.
- [ ] Zu jedem KI-Modell steht dabei, warum eine feste Regel nicht reicht.
- [ ] Für jede Funktion ist klar, ob sie auf dem Roboter, vor Ort oder zentral läuft und was bei Verbindungsabbruch passiert.
- [ ] Datenformate und Protokolle sind benannt und begründet, zum Beispiel OPC UA zur Anlage und MQTT für Statusmeldungen.
- [ ] Die Rollen sagen, wer eine Aktion freigibt und wer haftet, wenn das Modell falsch liegt.
- [ ] Safety und Security sind getrennt behandelt.
- [ ] Zahlen zur Wirtschaftlichkeit haben eine Quelle oder heißen ausdrücklich Annahme.
- [ ] Jede Person kann jeden Teil des Posters in einer Minute erklären.

## Durchgerechnetes Beispiel

> [!example] Solarpark in der Wüste (erfunden)
> Roboter fahren die Modulreihen ab, erkennen Schäden und Verschmutzung und reinigen selbst. Tauscharbeiten übernimmt ein Team, das nur bei Bedarf anreist. Die Verbindung fällt täglich für Stunden aus.

### Den Ablauf als CPS beschreiben

| Schritt           | Im Beispiel                                                                                       |
| :---------------- | :------------------------------------------------------------------------------------------------ |
| Istzustand messen | Wärmebild- und Normalkamera, Position, Akkustand, Leistung je Modulreihe                          |
| Digital abbilden  | Digital Twin des Parks: Zustand und Verlauf jedes Moduls                                          |
| Entscheiden       | Auf dem Roboter: Hindernis, Schaden ja oder nein. Zentral: Reihenfolge der Einsätze, neue Modelle |
| Handeln           | reinigen, markieren, Team anfordern                                                               |
| Rückmelden        | Ergebnis der Reinigung an der Leistung prüfen, Bilder für das Training sammeln                    |

Die Aufteilung folgt aus der schlechten Verbindung: Was sicher und sofort passieren muss, läuft auf dem Roboter. Was Daten vieler Roboter braucht, läuft zentral und darf warten.

### Risiko-Tabelle

Das Format kommt aus [[/notes/lectures/ai4iot/05-trustworthiness-iiot|y-05]], die Risiko-Arten aus der Liste der IT-Risikotypen dort. Die Zeilen sind eigene Beispiele.

| Konkretes Risiko                        | Risiko-Art       | Trust-Aspekt / KI     | Schaden | Wahrscheinlichkeit | Umgang     | Maßnahme                                               | Restrisiko                 |
| :-------------------------------------- | :--------------- | :-------------------- | :------ | :----------------- | :--------- | :----------------------------------------------------- | :------------------------- |
| Roboter erfasst eine Person nicht       | People Risk      | Safety, KI-Modell     | hoch    | gering             | Reduzieren | zweiter Sensor mit anderem Prinzip, Not-Halt, Tests    | Transfer über Versicherung |
| Gefälschte Steuerbefehle                | Security Risk    | Security              | hoch    | gering             | Reduzieren | signierte Befehle, Rollenrechte, getrennte Netze       | Akzeptanz mit Überwachung  |
| Modell übersieht Schäden nach Sandsturm | Information Risk | Reliability, KI-Daten | mittel  | hoch               | Reduzieren | Leistung als zweites Signal, Nachtraining, Stichproben | Akzeptanz                  |
| Verbindung fällt länger aus als geplant | Technology Risk  | Resilience            | mittel  | mittel             | Reduzieren | lokale Entscheidung, Puffer, sichere Ruheposition      | Akzeptanz                  |

### Wirtschaftlichkeit

Annahmen: Bisher 40 Inspektionsreisen im Jahr zu je 1.800 €. Die Lösung kostet 90.000 € einmalig und 22.000 € im Jahr. Wann rechnet sie sich, wenn alle Reisen entfallen, und wann, wenn nur 60% entfallen?

> [!success]- Antwort
> Alle Reisen: $40 \cdot 1.800 = 72.000$ € Ersparnis, minus 22.000 € Betrieb, also 50.000 € im Jahr. Die Investition ist nach $90.000/50.000 = 1{,}8$ Jahren gedeckt.
>
> 60%: $43.200 - 22.000 = 21.200$ € im Jahr, also etwa 4,2 Jahre. Der Anteil der entfallenden Reisen entscheidet stärker als der Preis des Roboters. Genau diese Annahme sollte das Paper begründen. Nicht enthalten sind vermiedene Ausfälle und weniger Gefahr für Menschen.

## Fragen am Poster

1. Warum braucht ihr hier überhaupt KI?

> [!success]- Antwortbaustein
> Trenne die Aufgaben. Ein Grenzwert für die Temperatur ist eine Regel und läuft in einer SPS. Schäden auf Bildern lassen sich nicht als Regel aufschreiben, dafür passt ein CNN. Wer für jede Aufgabe die einfachste ausreichende Technik nennt, wirkt überzeugender als mit KI überall. Siehe [[/notes/lectures/ai4iot/01-ai-methoden|y-01]].

2. Woher kommen die Trainingsdaten? Schäden sind selten.

> [!success]- Antwortbaustein
> Drei Wege aus der Vorlesung: Transfer Learning mit einem vortrainierten Netz und wenigen eigenen Bildern, Simulation, und Abweichungsanalyse, die nur den Normalzustand lernt. Nenne einen als Start und sag, wie im Betrieb neue gelabelte Fälle dazukommen.

3. Wie messt ihr die Qualität des Modells, und was tut ihr, wenn sie sinkt?

> [!success]- Antwortbaustein
> Bei seltenen Schäden sagt Accuracy wenig. Nimm Recall für übersehene Schäden und Precision für unnötige Einsätze und begründe, welcher Fehler teurer ist. Im Betrieb überwacht ihr die Verteilung der Eingaben und prüft Stichproben. Sinkt die Qualität, wird nachtrainiert, getestet und erst dann verteilt. Das ist der Kern von MLOps.

4. Edge oder Cloud?

> [!success]- Antwortbaustein
> Beides, mit Begründung je Funktion. Entscheidungen mit Zeitdruck oder Bezug zur Sicherheit laufen vor Ort, weil Verbindung und Verzögerung sonst zum Risiko werden. Training, Flottenplanung und Historie laufen zentral. Auf dem Gerät braucht ihr kleine Modelle, etwa durch Quantisierung, Pruning oder Knowledge Distillation.

5. Warum MQTT und nicht nur OPC UA?

> [!success]- Antwortbaustein
> OPC UA ist der herstellerunabhängige Standard der Fertigung und beschreibt Maschinendaten. MQTT ist ein leichtgewichtiges Publish/Subscribe-Protokoll und passt zu kleinen Geräten und schmalen Verbindungen. Die beiden schließen sich nicht aus. Kafka kommt erst dahinter ins Spiel, wenn viele Datenströme gesammelt und verteilt werden. Siehe [[/notes/lectures/ai4iot/04-daten-und-modellbereitstellung|y-04]].

6. Data Warehouse, Data Lake oder Lakehouse?

> [!success]- Antwortbaustein
> Bilder und Sensorrohdaten passen in einen Data Lake, Kennzahlen für Berichte in ein Data Warehouse. Ein Lakehouse verbindet beides. Für einen Prototyp mit einer Anlage reicht oft ein Speicher für Rohdaten und eine kleine Datenbank. Sagt, ab wann ihr mehr braucht.

7. Wie arbeiten mehrere Roboter zusammen?

> [!success]- Antwortbaustein
> Beantworte drei Dinge: Wer verteilt die Aufgaben, was passiert beim Ausfall eines Roboters, und welchen gemeinsamen Zustand sehen alle. Eine zentrale Planung ist einfacher, fällt aber mit der Verbindung aus. Deshalb brauchen die Roboter einen lokalen Plan, mit dem sie weiterarbeiten.

8. Was passiert, wenn das Modell falsch liegt und jemand verletzt wird?

> [!success]- Antwortbaustein
> Safety darf nicht allein am Modell hängen. Not-Halt und Schutzeinrichtungen arbeiten unabhängig davon und mit anderer Funktionsweise. Dazu kommen Tests, Freigabe durch Menschen bei riskanten Aktionen und ein Protokoll jeder Entscheidung. Hundertprozentige Sicherheit gibt es nicht, also benennt ihr das Restrisiko und wer es trägt.

9. Was sieht der Mensch in der Leitstelle?

> [!success]- Antwortbaustein
> Zustand, Empfehlung, Sicherheit des Modells und das Bild dazu, damit er die Empfehlung prüfen kann. Zeige eine Skizze auf dem Poster. Wichtig ist auch das Alter der Daten, weil die Verbindung verzögert ist.

10. Was ist die größte Schwäche eures Konzepts?

> [!success]- Antwortbaustein
> Nenne eine echte Annahme, an der die Lösung hängt, zum Beispiel den Anteil der vermiedenen Reisen oder die Erkennungsrate bei seltenen Schäden, und den Test, mit dem ihr sie früh prüfen würdet.

---

[[/notes/lectures/ai4iot/index|Zurück zum AI4IoT-Index]] | [[/notes/lectures/ai4iot/03-case-wartung-mit-robotern|(y-03) Case: Wartung mit Robotern an abgelegenen Orten]]
