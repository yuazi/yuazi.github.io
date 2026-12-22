---
title: "L05 - Trustworthiness in IIoT-Umgebungen"
tags:
  - ai4iot
  - iiot
  - trustworthiness
  - security
  - safety
  - privacy
  - resilience
  - risikomanagement
date: 2026-12-16
---

[[/notes/lectures/ai4iot/index|Zurück zum AI4IoT-Index]] | [[/notes/lectures/ai4iot/04-daten-und-modellbereitstellung|Zurück: (y-04) Daten- und Modellbereitstellung]]

## Mentales Modell

- Ein IIoT-System ist vertrauenswürdig (trustworthy), wenn man sich darauf verlassen kann, dass es tut, was es soll, auch bei Angriffen, Umweltstörungen, menschlichen Fehlern und Systemfehlern. Das IIC Security Framework fasst das in fünf Eigenschaften: Safety, Security, Reliability, Resilience und Privacy.
- Die Eigenschaften hängen zusammen, decken aber Verschiedenes ab. Safety schützt Menschen vor der Maschine, Security schützt das System und seine Daten vor Angriffen und Ausfällen, Privacy schützt personenbezogene Daten, Resilience sorgt dafür, dass sich das System nach einem Ausfall selbst wieder erholt.
- Bedrohungen gibt es auf jeder Ebene einer IIoT-Architektur, vom Sensor an der Edge über die Plattform bis zu den Unternehmensanwendungen. Die Zahl der gemeldeten Störungen in kritischen Infrastrukturen zeigt, dass das kein theoretisches Problem ist.
- 100 % Sicherheit gibt es nicht, und Schutz kostet. Deshalb arbeitet man mit einem Risikomanagement-Ansatz: Risiken identifizieren, nach Schadenspotenzial und Eintrittswahrscheinlichkeit einschätzen, dann vermeiden, reduzieren, transferieren oder akzeptieren.
- Für die Prüfungsleistung heißt das: Trust by Design. Jede Gruppe erstellt für ihre Lösung aus dem [[/notes/lectures/ai4iot/03-case-wartung-mit-robotern|Case]] eine Risiko-Tabelle.

## Inhalt der Sitzung

Die Sitzung vom 16.12.2026 (Prof. Dr. Jens F. Lachenmaier, Ferdinand-Steinbeis-Institut) ist im Case-Fahrplan als "Grundlagen Trust" angekündigt. Sie hat vier Teile:

1. Bedeutung von Vertrauenswürdigkeit (kurz, Lachenmaier)
2. Bestandteile von Vertrauenswürdigkeit (Lachenmaier mit den Studierenden)
3. Risikomanagement-Ansatz (alle)
4. Transfer auf die eigenen Projekte (Studierende)

## 1. Bedeutung von Vertrauenswürdigkeit

![[pictures/ai4iot/05/Lecture05_Pg003_Bedeutung_Von_Vertrauenswuerdigkeit.webp]]

<p class="image-caption">Industrial und Consumer IoT im Vergleich, daneben die KRITIS-Meldungen aus dem BSI-Jahresbericht 2019.</p>

Der Einstieg stellt zwei Welten gegenüber. Auf der Industrial-Seite zeigt die Grafik Stadt und Verkehr, Windenergie, Bahn, Roboter, Fabriken und Landwirtschaft, auf der Consumer-Seite Smartwatch, Fernseher, Waschmaschine und Smart Home. Fällt im industriellen Teil etwas aus oder wird manipuliert, sind schnell kritische Infrastrukturen (KRITIS) betroffen. Die Folie verweist auf Sicherheitsvorfälle in KRITIS laut BSI-Jahresbericht 2019 und merkt an, dass die EU den Kreis der betroffenen Einrichtungen mit der NIS2-Regulierung inzwischen erweitert hat. Die Tabelle aus dem Bericht zählt für Juni 2018 bis Mai 2019 insgesamt 252 Meldungen: Finanzen 60, IT und TK 59, Gesundheit 47, Transport und Verkehr 41, Energie 29, Wasser 9, Ernährung 5 und kerntechnische Anlagen 2.

> [!note] Ergänzung zu NIS2 (außerhalb der Folien)
> Die NIS2-Richtlinie (EU) 2022/2555 hebt die erste NIS-Richtlinie (EU) 2016/1148 auf. Sie gilt grundsätzlich für mittlere und große Unternehmen der in ihren Anhängen genannten Arten und teilt sie in wesentliche (essential) und wichtige (important) Einrichtungen ein ([EUR-Lex](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng)). In Deutschland ist das Umsetzungsgesetz am 6. Dezember 2025 in Kraft getreten ([BSI](https://www.bsi.bund.de/DE/Themen/Regulierte-Wirtschaft/NIS-2-regulierte-Unternehmen/nis-2-regulierte-unternehmen_node.html)).

### Aktuelle Zahlen

![[pictures/ai4iot/05/Lecture05_Pg004_Aktuelle_Zahlen.webp]]

<p class="image-caption">Von KRITIS-Betreibern gemeldete Störungen nach Sektor, 3. Quartal 2024 bis 2. Quartal 2025 (BSI-Jahresbericht 2025).</p>

Die Grafik aus dem BSI-Jahresbericht 2025 zählt die Störungen, die Betreiber kritischer Infrastrukturen über vier Quartale (24|Q3 bis 25|Q2) gemeldet haben. Gesundheit (155), Energie (153) sowie Transport und Verkehr (150) liegen vorn, es folgen IT und Telekommunikation (123) und Finanz- und Versicherungswesen (68). Wasser (24), Ernährung (27) und Siedlungsabfallentsorgung (24) melden deutlich weniger. Mehrfachnennungen sind möglich, die Zahlen lassen sich also nicht einfach addieren. Auch mit den 252 Meldungen von 2018/19 sind sie nur grob vergleichbar: Die Tabelle von 2019 zählt Meldungen, die Grafik von 2025 Störungen mit Mehrfachnennungen.

### Gefahren in IIoT-Umgebungen

![[pictures/ai4iot/05/Lecture05_Pg005_Gefahren_In_IIoT_Umgebungen.webp]]

<p class="image-caption">Die dreistufige IIoT-Architektur (Edge, Platform, Enterprise Tier) mit Angriffspunkten auf jeder Stufe, angepasst aus der IIC Reference Architecture 2022.</p>

Die Blitze auf der Folie sitzen überall: an den Geräten im Proximity Network und an den Edge Gateways im Edge Tier, am Access Network zwischen Edge und Plattform, an der Service Platform (Data Transform, Analytics, Operations), am Service Network zur Enterprise-Ebene und an den Domain Applications und ihren Nutzern im Enterprise Tier. Über beide Netze laufen Daten nach oben (Data Flow) und Steuerbefehle zurück zu den Geräten (Control Flow). Es gibt also keine Ebene, die man als sicher voraussetzen kann. Für die eigene Lösung heißt das, jede Komponente der Architektur aus [[/notes/lectures/ai4iot/04-daten-und-modellbereitstellung|Lerneinheit 04]] einzeln auf Bedrohungen zu prüfen.

## 2. Was Trustworthiness bedeutet

![[pictures/ai4iot/05/Lecture05_Pg006_Definition_Trustworthiness.webp]]

<p class="image-caption">Trustworthiness eines IIoT-Systems: fünf Eigenschaften, bedroht durch Angriffe, Umweltstörungen, menschliche Fehler und Systemfehler (IIC Security Framework 2023, Figure 3-1).</p>

Die Abbildung aus dem IIC Security Framework 2023 zeigt die fünf Eigenschaften als überlappende Kreise: Privacy, Safety, Security, Reliability und Resilience. Von außen wirken vier Arten von Bedrohung darauf ein: Attacks, Disturbances aus der Umwelt (Environment), Errors von Menschen (Humans) und Faults im System selbst.

> [!note] Ergänzung aus dem IIC Security Framework (außerhalb der Folien)
> Das Industrial Internet Security Framework des IIC definiert Trustworthiness als "the degree of confidence one has that the system performs as expected" ([IIC, Industrial Internet Security Framework](https://www.digitaltwinconsortium.org/pdf/IIC_PUB_G4_V1.00_PB.pdf)). Die Abbildung zeigt, wogegen sich dieses Vertrauen bewähren muss.

### Die Bestandteile im Überblick

![[pictures/ai4iot/05/Lecture05_Pg007_Bestandteile_Von_Trustworthiness.webp]]

<p class="image-caption">Bestandteile von Trustworthiness, vereinfacht.</p>

Die vereinfachte Übersicht der Vorlesung:

| Bestandteil | Bedeutung laut Folie                                                                      |
| ----------- | ----------------------------------------------------------------------------------------- |
| Safety      | Es wird kein Mensch physisch verletzt.                                                    |
| Security    | IT-Sicherheit, also Verfügbarkeit, Integrität und Vertraulichkeit.                        |
| Reliability | „Verfügbarkeit – geplante Wartung“ (Teil von Security).                                   |
| Privacy     | Konformität mit Datenschutzgesetzen (DSGVO).                                              |
| Robustness  | Das System fällt möglichst gar nicht aus.                                                 |
| Resilience  | Das System erholt sich nach einem Ausfall oder einem erfolgreichen Angriff selbst wieder. |

Robustness und Resilience lassen sich leicht verwechseln. Ein robustes System hält eine Störung aus, ohne auszufallen. Ein resilientes System darf ausfallen, kommt aber von selbst wieder auf die Beine.

Die Folien gruppieren nicht einheitlich. Folie 6 führt Reliability als eigene Eigenschaft, Folie 7 ordnet sie vereinfacht Security zu, und bei Ratasich et al. (Folie 8) gehört sie zu Dependability. Mit „Verfügbarkeit – geplante Wartung“ ist vermutlich gemeint, dass geplante Wartungsfenster nicht als Ausfall zählen; die Folie sagt das nicht ausdrücklich.

### Als Abbildung

![[pictures/ai4iot/05/Lecture05_Pg008_Als_Abbildung.webp]]

<p class="image-caption">Beziehung der Systemattribute im Kontext von Resilience (Ratasich et al. 2019, Figure 4), ergänzt um Privacy.</p>

Ratasich et al. (2019) ordnen die Begriffe in einem Diagramm, in dem sich die Gruppen überschneiden. Dependability umfasst Reliability, Safety, Availability, Maintainability und Integrity, Security umfasst Availability, Integrity und Confidentiality; Availability und Integrity gehören also zu beiden. An der Spitze steht langfristige Dependability und Security ("scalable resilience"). Robustness schützt gegen externe Fehler, Resilience gegen alle Arten von Fehlern, und Evolvability (Weiterentwicklungsfähigkeit) kommt für die langfristige Perspektive hinzu. Die Folie ergänzt: Nimmt man Privacy dazu, erhält man Trustworthiness.

> [!note] Ergänzung aus Ratasich et al. (2019) (außerhalb der Folien)
> Im Paper übernehmen die Autoren Lapries Kurzdefinition von Resilience, "the persistence of dependability when facing changes", und definieren Robustness als "the dependability with respect to external faults" ([arXiv-Fassung](https://arxiv.org/pdf/1810.06870)). Folie 7 vereinfacht das zu: Ein robustes System fällt möglichst nicht aus, ein resilientes erholt sich danach.

## 3. Safety

![[pictures/ai4iot/05/Lecture05_Pg009_Safety_Beispiele.webp]]

<p class="image-caption">Gefährdungen und Gegenmaßnahmen für Safety, nach ISO 14121.</p>

Bei Safety geht es um die physische Unversehrtheit von Menschen. Die Folie nennt als Gefährdungen (Auszug):

- gefährliche Werkstoffe und Substanzen, etwa Abgase,
- physische Merkmale von Produkten, etwa scharfe Kanten,
- sich wiederholende Tätigkeiten und gesundheitsschädliche Körperhaltung.

Die Gefahr lässt sich zum Beispiel reduzieren durch feststehende trennende Schutzeinrichtungen (Umzäunung, Gehäuse), Bauteile zum Stillsetzen im Notfall, Maßnahmen zur Befreiung und Rettung eingeschlossener Personen und Arbeitsanweisungen wie Schulungen, Überwachung und Anleitungen. Im Robotik-Case betrifft das etwa Roboter, die neben Menschen arbeiten oder von ihnen gewartet werden.

> [!note] Ergänzung zur Norm (außerhalb der Folien)
> ISO 14121-1 ist inzwischen in EN ISO 12100 aufgegangen ("Safety of machinery – General principles for design – Risk assessment and risk reduction"). Für die Risikominderung gibt ISO 12100 eine Reihenfolge vor: zuerst inhärent sichere Konstruktion ("inherently safe design measures"), dann technische Schutzmaßnahmen ("safeguarding and complementary protective measures"), zuletzt Benutzerinformation ("information for use") für das verbleibende Risiko ([CEN-CENELEC](https://www.cencenelec.eu/media/CEN-CENELEC/AreasOfWork/CEN%20sectors/Mechanical%20and%20Machines/Intro/en_iso_12100.pdf)). Die Beispiele der Folie passen dazu: Schutzeinrichtungen und Not-Halt sind technische Schutzmaßnahmen, Arbeitsanweisungen und Schulungen gehören zur Benutzerinformation.

## 4. Security

![[pictures/ai4iot/05/Lecture05_Pg010_Security.webp]]

<p class="image-caption">Security nach den drei Schutzzielen des BSI.</p>

Security richtet sich nach den drei Grundwerten der Informationssicherheit, wie das BSI sie definiert (Textkasten auf der Folie):

- **Vertraulichkeit:** Vertrauliche Informationen müssen vor unbefugter Preisgabe geschützt werden.
- **Verfügbarkeit:** Dienstleistungen, Funktionen eines IT-Systems oder Informationen stehen dem Benutzer zum geforderten Zeitpunkt zur Verfügung.
- **Integrität:** Die Daten sind vollständig und unverändert. Zu Informationen gehören auch Attribute wie Autor oder Erstellungszeitpunkt, deshalb ist es ebenfalls ein Integritätsverlust, wenn diese Angaben verfälscht werden.

Die folgenden Folien behandeln Verfügbarkeit, dann Vertraulichkeit und Integrität zusammen, und enden beim Menschen als Sicherheitsfaktor und beim IT-Grundschutz.

### Verfügbarkeit

![[pictures/ai4iot/05/Lecture05_Pg011_Security_Verfuegbarkeit.webp]]

<p class="image-caption">Maßnahmen für Verfügbarkeit.</p>

Verfügbarkeit erreicht man in der Regel über Redundanz, und zwar auf allen Ebenen. Dazu kommen:

- vorbeugende Wartung, die die Ausfallwahrscheinlichkeit senkt,
- Business Continuity Management für Services (ITIL),
- Watchdogs,
- Hot, Warm oder Cold Stand-by,
- Backups.

Die Folie erinnert daran, dass auch das Personal verfügbar sein muss. Eine redundante Anlage nützt wenig, wenn niemand da ist, der sie bedienen oder reparieren kann.

> [!note] Ergänzung zu Watchdogs (außerhalb der Folien)
> Ein Watchdog-Timer ist laut Microchip "a special timer that will reset the microcontroller if it is periodically not cleared". Die Software muss ihn also regelmäßig zurücksetzen; hängt sie, bleibt das aus, und der Controller startet neu ([Microchip](https://onlinedocs.microchip.com/oxy/GUID-91B7EDD8-0B60-4229-AE4E-3DBF3CEA7F68-en-US-1/GUID-673C22C0-A2EE-4A33-B306-399906BD7449.html)). Hot, Warm und Cold Stand-by erklärt die Folie nicht weiter.

### Vertraulichkeit und Integrität von Daten

![[pictures/ai4iot/05/Lecture05_Pg012_Security_Vertraulichkeit_Integritaet.webp]]

<p class="image-caption">Schutz von Daten in drei Zuständen: Data at Rest, Data in Flow, Data in Use.</p>

Die Folie unterscheidet drei Zustände, in denen Daten geschützt werden müssen:

| Zustand      | Was gemeint ist                         | Schutz laut Folie                                                                                                          |
| ------------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Data at Rest | gespeicherte Daten, etwa in Datenbanken | Verschlüsselung, Zugriffsberechtigungen (Lesen/Schreiben, 2-Faktor-Authentifizierung), Sicherheitsupdates des DBMS, Backup |
| Data in Flow | Daten, die übertragen werden            | Verschlüsselung, etwa mit HTTPS; Checksummen, etwa im IP-Protokoll                                                         |
| Data in Use  | Daten, die gerade verarbeitet werden    | Heute meist lesbar, solange sie verwendet werden; erste Lösungen mit homomorpher Verschlüsselung                           |

Verschlüsselung dient der Vertraulichkeit, Checksummen der Integrität. Eine einfache Checksumme erkennt allerdings nur zufällige Übertragungsfehler, denn wer die Daten absichtlich ändert, kann sie neu berechnen. Die Prüfsumme im IPv4-Header deckt zudem nur den Header ab ([RFC 791](https://www.rfc-editor.org/rfc/rfc791.txt)).

> [!note] Ergänzung zu Data in Use (außerhalb der Folien)
> Homomorphe Verschlüsselung erlaubt es, Funktionen auf verschlüsselten Daten zu berechnen; entschlüsselt man das Ergebnis, erhält man die Funktion angewandt auf die Originaldaten ([NIST](https://csrc.nist.gov/Projects/pec/fhe)). Vollhomomorphe Verfahren sind für allgemeine Aufgaben noch teuer: Eine Untersuchung von 2025 misst Verlangsamungen von bis zu sechs Größenordnungen gegenüber unverschlüsselter Rechnung ([CryptOracle](https://arxiv.org/abs/2510.03565)). Ein zweiter Ansatz ist Confidential Computing: Die Daten werden in einer hardwarebasierten, attestierten Trusted Execution Environment verarbeitet ([Confidential Computing Consortium](https://github.com/confidential-computing/governance/blob/main/scoping.md)).

### Der Mensch

![[pictures/ai4iot/05/Lecture05_Pg013_Security_Mensch.webp]]

<p class="image-caption">Die Bedeutung des Menschen für die IT-Sicherheit.</p>

Die Folie betont die Bedeutung des Menschen für die IT-Sicherheit. Als Maßnahmen nennt sie Passwort-Regeln, Zugangsregeln, das Vier-Augen-Prinzip, Schulungen und Awareness-Tests.

### BSI IT-Grundschutz

![[pictures/ai4iot/05/Lecture05_Pg014_Security_BSI_Grundschutz.webp]]

<p class="image-caption">Auszug aus den Checklisten des BSI IT-Grundschutzes.</p>

Für die praktische Umsetzung verweist die Vorlesung auf die Checklisten des BSI IT-Grundschutzes. Der Auszug zeigt Anforderungen wie ORP.1.A1 "Festlegung von Verantwortlichkeiten und Regelungen", INF.2.A13 "Planung und Installation von Gefahrenmeldeanlagen" und APP.1.1.A3 "Sicheres Öffnen von Dokumenten aus externen Quellen". Die Kennungen ordnen jede Anforderung einem Baustein zu, sodass man eine Lösung Punkt für Punkt prüfen kann.

> [!note] Ergänzung aus dem IT-Grundschutz-Kompendium (außerhalb der Folien)
> Die Kürzel bezeichnen Schichten des Kompendiums: ORP steht für Organisation und Personal, INF für Infrastruktur, APP für Anwendungen. ORP.1 ist der Baustein "Organisation", INF.2 "Rechenzentrum sowie Serverraum", APP.1.1 "Office-Produkte", und A1 ist die erste Anforderung eines Bausteins. Jede Anforderung ist als Basis-Anforderung, Standard-Anforderung oder Anforderung bei erhöhtem Schutzbedarf gekennzeichnet ([BSI, IT-Grundschutz-Kompendium, Edition 2023](https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/IT-GS-Kompendium/IT_Grundschutz_Kompendium_Edition2023.pdf?__blob=publicationFile&v=4)).

## 5. Privacy

![[pictures/ai4iot/05/Lecture05_Pg015_Privacy.webp]]

<p class="image-caption">Was bei Privacy zu beachten ist (nach Voigt und von dem Bussche 2018).</p>

Privacy heißt hier vor allem: konform mit der DSGVO. Die Folie nennt drei Hebel:

- **Anonymisierung.** Gelingt sie, ist die DSGVO nicht mehr relevant, weil kein Personenbezug mehr besteht.
- **Pseudonymisierung.** Der Personenbezug lässt sich mit Zusatzinformationen, etwa einer Zuordnungstabelle, wiederherstellen. Die Schwachstelle ist der Prozess der Pseudonymisierung, und das Pseudonym muss gut gewählt sein.
- **Rechte der Betroffenen.** Informationspflicht bei der Erhebung, Recht auf Widerspruch, Auskunftspflicht, Recht auf Löschung, Recht auf Datenübertragung.

Auch im IIoT können personenbezogene Daten nebenbei anfallen, etwa wenn Kameras oder Wearables Mitarbeitende erfassen oder Maschinendaten einer Person zugeordnet werden können.

> [!note] Ergänzung aus der DSGVO (außerhalb der Folien)
> Art. 4 Nr. 5 DSGVO definiert Pseudonymisierung so, dass die Daten ohne zusätzliche Informationen nicht mehr einer bestimmten Person zugeordnet werden können; diese Informationen müssen gesondert aufbewahrt und geschützt werden. Nach Erwägungsgrund 26 gilt die DSGVO nicht für anonyme Informationen. Die Betroffenenrechte der Folie stehen in Art. 13 und 14 (Information), Art. 15 (Auskunft), Art. 17 (Löschung), Art. 20 (Datenübertragbarkeit) und Art. 21 (Widerspruch) ([EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)).

## 6. Resilience

![[pictures/ai4iot/05/Lecture05_Pg016_Resilience.webp]]

<p class="image-caption">Isolationstechniken für Endpunkte und Module: Process, Container, Virtual und Physical Isolation (IIC Security Framework 2023, Figure 8-5).</p>

Grundlage der Resilience sind Isolation und Redundanz mit anderer Funktionsweise. Die Abbildung zeigt vier Stufen der Isolation, mit denen man Management- und Anwendungsteile eines Geräts voneinander trennt: getrennte Prozesse, getrennte Container, virtuelle Isolation über einen Separation Kernel und physische Isolation über getrennte Hardware, etwa ein eigenes Gateway. Fällt ein isolierter Teil aus oder wird kompromittiert, bleibt der Schaden auf diesen Teil begrenzt, soweit andere Teile nicht von ihm abhängen. Redundanz mit anderer Funktionsweise heißt, dass die Ersatzkomponente nicht denselben Fehler haben soll wie das Original.

## 7. Wichtige Punkte zu Trustworthiness

![[pictures/ai4iot/05/Lecture05_Pg017_Wichtige_Punkte.webp]]

<p class="image-caption">Trust by Design und die Abwägung von Aufwand und Nutzen.</p>

- Vertrauenswürdigkeit muss von Anfang an mitgedacht werden (Trust by Design). Die Folie sagt ausdrücklich: auch Ihre Aufgabe.
- 100 % Zuverlässigkeit oder Sicherheit gibt es nicht.
- Berater, etwa über TÜV oder VDE, können unterstützen.
- Aufwand und Nutzen müssen abgewogen werden. Wie stark man das Thema priorisiert, hängt von der Einschätzung des Einzelfalls ab.

Daraus folgt der Risikomanagement-Ansatz der nächsten Folien.

## 8. Risikomanagement-Ansatz

![[pictures/ai4iot/05/Lecture05_Pg019_Risikomanagement_Ansatz.webp]]

<p class="image-caption">Der Risikomanagement-Ansatz nach ISO 31000 (2018).</p>

Der Ansatz hat vier Schritte:

1. Risiken identifizieren, zum Beispiel entlang gängiger Risikoarten.
2. Risiken einschätzen, zum Beispiel nach Schadenspotenzial und Eintrittswahrscheinlichkeit.
3. Den Umgang mit dem Risiko wählen: vermeiden, reduzieren, transferieren oder akzeptieren.
4. Gegebenenfalls neu bewerten und den Umgang mit dem verbleibenden Restrisiko wählen.

Die Folie nennt als Quelle "ISO 3100 (2018)". Gemeint ist ISO 31000:2018, die Norm für Risikomanagement.

> [!note] Ergänzung aus ISO 31000:2018 (außerhalb der Folien)
> Die Norm ("Risk management – Guidelines") ist umfassender als die Folie. Vor der Beurteilung legt sie Anwendungsbereich, Kontext und Kriterien fest. Die Beurteilung selbst besteht aus Identifikation, Analyse und Bewertung, und Kommunikation und Konsultation, Überwachung und Überprüfung sowie Dokumentation und Berichterstattung begleiten den ganzen Prozess. Für die Behandlung nennt sie unter anderem: das Risiko vermeiden, die Risikoquelle beseitigen, Wahrscheinlichkeit oder Auswirkungen ändern, das Risiko teilen und es nach informierter Entscheidung tragen. Die vier Optionen der Folie lassen sich darauf abbilden: Reduzieren heißt Wahrscheinlichkeit oder Auswirkungen senken, Transferieren entspricht dem Teilen (etwa über eine Versicherung), Akzeptieren dem bewussten Tragen.

## 9. Typische Risiken

![[pictures/ai4iot/05/Lecture05_Pg020_Typische_Risiken.webp]]

<p class="image-caption">Risikoarten nach Königs (2017) und die gängigen IT-Risikotypen aus "Critical Issues in IT Management" (2003).</p>

Für den ersten Schritt, das Identifizieren, helfen Listen typischer Risiken. Die Abbildung nach Königs (2017, Abb. 2.9) leitet Risiko-Arten aus Faktoren ab. Bedrohungen (Brand, Diebstahl, Betrug, Sabotage, menschliches Versagen, Fehlfunktionen von IT-Systemen, Unzulänglichkeiten externer Partner und Dienstleister), die Branche (etwa Chemie, Maschinenindustrie, Banken, IT-Dienstleister) und organisatorische Funktionen (Einkauf, Verkauf, Finanzen, Produktion, Entwicklung, IT-Operation) wirken auf Risiko-Objekte (Gebäude, Personal, Finanzen, Kernprozesse, Informationen und Daten, IT-Systeme). Daraus ergeben sich Markt-, Kredit-, Sach-, Informationssicherheits- und IT-, Technologie-, Projekt- und Personen-Risiken. Daneben listet die Folie die gängigen IT-Risikotypen aus "Critical Issues in IT Management" (2003): Financial Risk, Technology Risk, Security Risk, Information Risk, People Risk, Business Process Risk, Management Risk, External Risk und Success Risk.

## 10. KI-Risiken

![[pictures/ai4iot/05/Lecture05_Pg021_KI_Risiken.webp]]

<p class="image-caption">Vier Arten von KI-Risiken (Projekt WeKI-Go, Experteninterview).</p>

Für KI-Komponenten kommen eigene Risiken hinzu. Die Folie stützt sich auf ein Experteninterview aus dem Projekt WeKI-Go:

| Risiko                | Leitfrage                                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Datenrisiko           | Gibt es Bias in den Daten? Woher stammen sie, und reicht die Menge?                                                  |
| Modellrisiko          | Welches Risiko steckt im Modell selbst? Passt es zu den Anforderungen?                                               |
| Interpretationsrisiko | Tut die KI, was sie soll, oder lernt sie am eigentlichen Ziel vorbei? Kann ein Mensch die Ergebnisse nachvollziehen? |
| Risiko des Impacts    | Welchen Einfluss hat das Ergebnis potenziell auf Menschen, Prozesse und Unternehmen?                                 |

Das Interpretationsrisiko knüpft an die Modelle aus [[/notes/lectures/ai4iot/01-ai-methoden|Lerneinheit 01]] an: Ein Modell kann auf den Trainingsdaten gut abschneiden und trotzdem ein Merkmal gelernt haben, das mit dem eigentlichen Ziel wenig zu tun hat.

## 11. Ihre Aufgabe: die Risiko-Tabelle

![[pictures/ai4iot/05/Lecture05_Pg022_Risiko_Tabelle.webp]]

<p class="image-caption">Vorlage der Risiko-Tabelle mit einem ausgefüllten Beispiel.</p>

Zum Schluss überträgt jede Gruppe den Ansatz auf ihr Projekt. Die Tabelle hat acht Spalten, die den Schritten des Risikomanagements folgen:

| Konkretes Risiko                 | Risiko-Art/-Typ | Trust-Aspekt // KI | Schadenspotenzial | Wahrscheinlichkeit | Umgang mit Risiko | Konkrete Maßnahme                                       | Umgang mit Restrisiko |
| -------------------------------- | --------------- | ------------------ | ----------------- | ------------------ | ----------------- | ------------------------------------------------------- | --------------------- |
| Nicht-Erkennung von Ertrinkenden | People Risk     | Safety             | Hoch              | Gering             | Reduzieren        | Training sicherstellen, Evaluation der Maßnahme, Testen | Transfer; Akzeptanz   |

Im Beispiel werden Ertrinkende nicht erkannt. Die Tabelle stuft das als People Risk mit Bezug zu Safety ein, mit hohem Schadenspotenzial und geringer Wahrscheinlichkeit. Man reduziert es durch Training, Evaluation und Tests, und für den Rest bleibt Transfer (etwa über eine Versicherung) oder Akzeptanz. Für den Robotik-Case beantwortet die Tabelle Leitfrage 8 der Aufgabenstellung: Wie werden Sicherheit und Vertrauenswürdigkeit sichergestellt?

## Zusammenfassung

- Trustworthiness umfasst nach dem IIC Security Framework Safety, Security, Reliability, Resilience und Privacy. Bedroht wird sie durch Angriffe, Umweltstörungen, menschliche Fehler und Systemfehler, und zwar auf jeder Ebene der IIoT-Architektur.
- Safety schützt Menschen vor physischem Schaden, etwa durch Schutzeinrichtungen und Not-Halt.
- Security folgt den Schutzzielen Verfügbarkeit (Redundanz, Wartung, Stand-by, Backup), Integrität und Vertraulichkeit (Daten at Rest, in Flow, in Use). Der Mensch ist ein zentraler Faktor, der BSI IT-Grundschutz liefert Checklisten.
- Privacy heißt DSGVO-Konformität: anonymisieren, sauber pseudonymisieren, Betroffenenrechte achten.
- Resilience beruht auf Isolation und Redundanz mit anderer Funktionsweise.
- Weil es keine 100 % Sicherheit gibt, braucht es Risikomanagement nach ISO 31000: identifizieren, einschätzen, vermeiden, reduzieren, transferieren oder akzeptieren, Restrisiko bewerten. KI bringt Daten-, Modell-, Interpretations- und Impact-Risiken mit.

## Selbsttest

1. Nennen Sie die fünf Eigenschaften von Trustworthiness nach dem IIC Security Framework und die vier Arten von Bedrohungen.

> [!success]- Antwort
> Safety, Security, Reliability, Resilience und Privacy. Bedroht werden sie durch Attacks, Disturbances aus der Umwelt, Errors von Menschen und Faults im System.

2. Worin unterscheiden sich Robustness und Resilience?

> [!success]- Antwort
> Ein robustes System fällt möglichst gar nicht aus. Ein resilientes System erholt sich nach einem Ausfall oder einem erfolgreichen Angriff von selbst wieder.

3. Wie erreicht man Verfügbarkeit?

> [!success]- Antwort
> Vor allem über Redundanz auf allen Ebenen, dazu vorbeugende Wartung, Business Continuity Management (ITIL), Watchdogs, Hot, Warm oder Cold Stand-by und Backups. Auch das Personal muss verfügbar sein.

4. Welche drei Zustände von Daten unterscheidet die Vorlesung, und wie schützt man sie?

> [!success]- Antwort
> Data at Rest (Verschlüsselung, Zugriffsberechtigungen, Updates des DBMS, Backup), Data in Flow (Verschlüsselung wie HTTPS, Checksummen) und Data in Use (meist lesbar; erste Lösungen mit homomorpher Verschlüsselung).

5. Warum ist Anonymisierung aus Sicht der DSGVO attraktiver als Pseudonymisierung?

> [!success]- Antwort
> Bei erfolgreicher Anonymisierung ist die DSGVO nicht mehr relevant. Pseudonymisierte Daten bleiben personenbezogen; die Schwachstelle ist der Pseudonymisierungsprozess.

6. Worauf beruht Resilience laut IIC Security Framework?

> [!success]- Antwort
> Auf Isolation (Prozess-, Container-, virtuelle oder physische Isolation) und Redundanz mit anderer Funktionsweise.

7. Beschreiben Sie den Risikomanagement-Ansatz nach ISO 31000.

> [!success]- Antwort
> Risiken identifizieren, nach Schadenspotenzial und Eintrittswahrscheinlichkeit einschätzen, den Umgang wählen (vermeiden, reduzieren, transferieren, akzeptieren) und gegebenenfalls das Restrisiko neu bewerten.

8. Welche vier KI-Risiken nennt die Vorlesung?

> [!success]- Antwort
> Datenrisiko (Bias, Herkunft, Menge), Modellrisiko (inhärentes Risiko, Eignung), Interpretationsrisiko (lernt die KI am Ziel vorbei, ist sie nachvollziehbar) und Risiko des Impacts (Einfluss auf Menschen, Prozesse, Unternehmen).

---

[[/notes/lectures/ai4iot/index|Zurück zum AI4IoT-Index]] | [[/notes/lectures/ai4iot/04-daten-und-modellbereitstellung|Zurück: (y-04) Daten- und Modellbereitstellung]]
