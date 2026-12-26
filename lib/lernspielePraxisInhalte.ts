import type { LernspielDefinition } from "@/lib/lernspieleTypen";

const grundformen: LernspielDefinition[] = [
  {
    "id": "lf02-praxis",
    "version": 3,
    "lfId": "lf02",
    "art": "praxis",
    "titel": "Das Ziegeldach selbst eindecken",
    "kurz": "Latten am Sparren einteilen · Ziegel tatsächlich einsetzen · Passstück anzeichnen und schneiden",
    "lernziel": "Du teilst eine Dachfläche ein, setzt überdeckende Ziegel ein und planst ein passendes Schnittstück.",
    "minuten": 15,
    "einheitIds": [
      "lf02-l06-e01",
      "lf02-l13-e01",
      "lf02-l08-e01",
      "lf02-l01-e01"
    ],
    "auftraege": [
      {
        "id": "lf02-praxis-1",
        "titel": "Latten am Sparren einteilen",
        "lernziel": "Du übst den Arbeitsschritt „Latten am Sparren einteilen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf02-l06-e01",
        "varianten": [
          {
            "id": "lf02-praxis-1-a",
            "art": "praxis",
            "titel": "Latten am Sparren einteilen",
            "auftrag": "Verändere den Lattenabstand. Schau, wie die Reihen über das ganze Dach wandern.",
            "gegeben": [
              "Die Einteilungsstrecke dieses Schulmodells beträgt 335 cm bei zehn gleichen Abständen."
            ],
            "hinweis": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände.",
            "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf02",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "latte",
                "label": "Lattenabstand",
                "einheit": "cm",
                "min": 28,
                "max": 40,
                "schritt": 0.5,
                "start": 29,
                "zielVon": 33.5,
                "zielBis": 33.5,
                "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum werden gleichmäßige Lattenabstände vor dem Eindecken geprüft?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die zulässige Decklänge verbindet Einteilung und Überdeckung. Eine falsche Einteilung kann sich über viele Reihen fortsetzen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Decklänge und Reihen zur Einteilungsstrecke passen",
                  "Damit jeder Ziegel auf Stoß ohne Überdeckung liegt",
                  "Damit keine Befestigung mehr gebraucht wird"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezug an der Traufe",
                "erklaerung": ""
              },
              {
                "titel": "Latten anlegen",
                "erklaerung": ""
              },
              {
                "titel": "Reihen bis oben prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Einteilung gegenprüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die zulässige Decklänge verbindet Einteilung und Überdeckung. Eine falsche Einteilung kann sich über viele Reihen fortsetzen."
          },
          {
            "id": "lf02-praxis-1-b",
            "art": "praxis",
            "titel": "Latten am Sparren einteilen",
            "auftrag": "Verändere den Lattenabstand. Schau, wie die Reihen über das ganze Dach wandern.",
            "gegeben": [
              "Die Einteilungsstrecke dieses Schulmodells beträgt 340 cm bei zehn gleichen Abständen."
            ],
            "hinweis": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände.",
            "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf02",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "latte",
                "label": "Lattenabstand",
                "einheit": "cm",
                "min": 28,
                "max": 40,
                "schritt": 0.5,
                "start": 29,
                "zielVon": 34,
                "zielBis": 34,
                "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum werden gleichmäßige Lattenabstände vor dem Eindecken geprüft?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die zulässige Decklänge verbindet Einteilung und Überdeckung. Eine falsche Einteilung kann sich über viele Reihen fortsetzen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit keine Befestigung mehr gebraucht wird",
                  "Damit Decklänge und Reihen zur Einteilungsstrecke passen",
                  "Damit jeder Ziegel auf Stoß ohne Überdeckung liegt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezug an der Traufe",
                "erklaerung": ""
              },
              {
                "titel": "Latten anlegen",
                "erklaerung": ""
              },
              {
                "titel": "Reihen bis oben prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Einteilung gegenprüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die zulässige Decklänge verbindet Einteilung und Überdeckung. Eine falsche Einteilung kann sich über viele Reihen fortsetzen."
          }
        ]
      },
      {
        "id": "lf02-praxis-2",
        "titel": "Ziegel tatsächlich einsetzen",
        "lernziel": "Du übst den Arbeitsschritt „Ziegel tatsächlich einsetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf02-l13-e01",
        "varianten": [
          {
            "id": "lf02-praxis-2-a",
            "art": "praxis",
            "titel": "Ziegel tatsächlich einsetzen",
            "auftrag": "Tippe die leeren Dachplätze an und baue die Deckfläche Reihe für Reihe auf.",
            "gegeben": [
              "Zwölf Plätze werden vom unteren Rand nach oben mit passenden Ziegeln geschlossen."
            ],
            "hinweis": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere.",
            "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf02",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "ziegel",
                "label": "Ziegel einsetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 4095,
                "schritt": 1,
                "start": 0,
                "zielVon": 4095,
                "zielBis": 4095,
                "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere.",
                "steuerung": "maske",
                "spalten": 4
              },
              {
                "id": "begruendung",
                "label": "Warum überdeckt im Modell die obere Ziegelreihe die untere?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Deckelemente führen Wasser von oben nach unten. Ihre Überdeckung und ihr Sitz gehören zusammen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Wasser unter die Lattung geleitet wird",
                  "Nur damit weniger Farbe sichtbar ist",
                  "Damit ablaufendes Wasser auf die nächste Deckreihe gelangt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Untere Reihe einhängen",
                "erklaerung": ""
              },
              {
                "titel": "Nächste Reihe überdecken",
                "erklaerung": ""
              },
              {
                "titel": "Falze und Fugen ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Wasser über die Fläche führen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Deckelemente führen Wasser von oben nach unten. Ihre Überdeckung und ihr Sitz gehören zusammen."
          },
          {
            "id": "lf02-praxis-2-b",
            "art": "praxis",
            "titel": "Ziegel tatsächlich einsetzen",
            "auftrag": "Tippe die leeren Dachplätze an und baue die Deckfläche Reihe für Reihe auf.",
            "gegeben": [
              "Zwölf Plätze werden vom unteren Rand nach oben mit passenden Ziegeln geschlossen."
            ],
            "hinweis": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere.",
            "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf02",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "ziegel",
                "label": "Ziegel einsetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 4095,
                "schritt": 1,
                "start": 0,
                "zielVon": 4095,
                "zielBis": 4095,
                "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere.",
                "steuerung": "maske",
                "spalten": 4
              },
              {
                "id": "begruendung",
                "label": "Warum überdeckt im Modell die obere Ziegelreihe die untere?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Deckelemente führen Wasser von oben nach unten. Ihre Überdeckung und ihr Sitz gehören zusammen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit ablaufendes Wasser auf die nächste Deckreihe gelangt",
                  "Damit Wasser unter die Lattung geleitet wird",
                  "Nur damit weniger Farbe sichtbar ist"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Untere Reihe einhängen",
                "erklaerung": ""
              },
              {
                "titel": "Nächste Reihe überdecken",
                "erklaerung": ""
              },
              {
                "titel": "Falze und Fugen ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Wasser über die Fläche führen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Deckelemente führen Wasser von oben nach unten. Ihre Überdeckung und ihr Sitz gehören zusammen."
          }
        ]
      },
      {
        "id": "lf02-praxis-3",
        "titel": "Passstück anzeichnen und schneiden",
        "lernziel": "Du übst den Arbeitsschritt „Passstück anzeichnen und schneiden“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf02-l08-e01",
        "varianten": [
          {
            "id": "lf02-praxis-3-a",
            "art": "praxis",
            "titel": "Passstück anzeichnen und schneiden",
            "auftrag": "Verschiebe den Anriss am Einzelziegel. Beim Test fährt die virtuelle Säge entlang deiner Linie und das Reststück löst sich.",
            "gegeben": [
              "Die 100 Teile breite Messskala am Muster zeigt von rechts 38 Teile bis zur Anschlusslinie. Bestimme den Anriss von links."
            ],
            "hinweis": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben.",
            "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf02",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "schnitt",
                "label": "Anriss ab linker Kante",
                "einheit": "%",
                "min": 20,
                "max": 85,
                "schritt": 1,
                "start": 35,
                "zielVon": 62,
                "zielBis": 62,
                "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was musst du am verbleibenden Passstück zusätzlich zum Anriss prüfen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Eine passende Kontur genügt nicht. Das Nutzstück braucht die im Detail erforderlichen Funktions- und Befestigungsbereiche.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Ob jeder Falz vollständig entfernt wurde",
                  "Ob Auflage, Wasserführung und Befestigung erhalten bleiben",
                  "Nur ob das Reststück möglichst groß ist"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante finden",
                "erklaerung": ""
              },
              {
                "titel": "Anriss mit Schablone vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Virtuellen Schnitt verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Nutzstück und Reststück trennen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Eine passende Kontur genügt nicht. Das Nutzstück braucht die im Detail erforderlichen Funktions- und Befestigungsbereiche."
          },
          {
            "id": "lf02-praxis-3-b",
            "art": "praxis",
            "titel": "Passstück anzeichnen und schneiden",
            "auftrag": "Verschiebe den Anriss am Einzelziegel. Beim Test fährt die virtuelle Säge entlang deiner Linie und das Reststück löst sich.",
            "gegeben": [
              "Die 100 Teile breite Messskala am Muster zeigt von rechts 42 Teile bis zur Anschlusslinie. Bestimme den Anriss von links."
            ],
            "hinweis": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben.",
            "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf02",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "schnitt",
                "label": "Anriss ab linker Kante",
                "einheit": "%",
                "min": 20,
                "max": 85,
                "schritt": 1,
                "start": 35,
                "zielVon": 58,
                "zielBis": 58,
                "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was musst du am verbleibenden Passstück zusätzlich zum Anriss prüfen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Eine passende Kontur genügt nicht. Das Nutzstück braucht die im Detail erforderlichen Funktions- und Befestigungsbereiche.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Nur ob das Reststück möglichst groß ist",
                  "Ob jeder Falz vollständig entfernt wurde",
                  "Ob Auflage, Wasserführung und Befestigung erhalten bleiben"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante finden",
                "erklaerung": ""
              },
              {
                "titel": "Anriss mit Schablone vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Virtuellen Schnitt verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Nutzstück und Reststück trennen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Eine passende Kontur genügt nicht. Das Nutzstück braucht die im Detail erforderlichen Funktions- und Befestigungsbereiche."
          }
        ]
      }
    ]
  },
  {
    "id": "lf03-praxis",
    "version": 4,
    "lfId": "lf03",
    "art": "praxis",
    "titel": "Mauerverband und frisches Mörtelbett",
    "kurz": "Stoßfugen versetzen · Mörtelbett mit der Kelle herstellen · Wand mit dem Lot prüfen",
    "lernziel": "Du stellst einen Mauerverband und ein Mörtelbett her und vergleichst die Wand mit einem senkrechten Lot.",
    "minuten": 15,
    "einheitIds": [
      "lf03-l03-e01",
      "lf03-l04-e01",
      "lf03-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf03-praxis-1",
        "titel": "Stoßfugen versetzen",
        "lernziel": "Du übst den Arbeitsschritt „Stoßfugen versetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf03-l03-e01",
        "varianten": [
          {
            "id": "lf03-praxis-1-a",
            "art": "praxis",
            "titel": "Stoßfugen versetzen",
            "auftrag": "Verschiebe jede zweite Steinreihe und vergleiche die Fugenlinien.",
            "gegeben": [
              "Der dargestellte Halbverband verlangt einen Versatz von einer halben Steinlänge."
            ],
            "hinweis": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt.",
            "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf03",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "versatz",
                "label": "Versatz jeder zweiten Reihe",
                "einheit": "%",
                "min": 0,
                "max": 50,
                "schritt": 5,
                "start": 0,
                "zielVon": 50,
                "zielBis": 50,
                "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum ist eine durchgehende senkrechte Stoßfuge hier ungeeignet?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Im Halbverband greifen die versetzten Steine über die Fugen der Nachbarreihe.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Sie verbessert immer die Verzahnung",
                  "Sie macht den Mörtel überflüssig",
                  "Sie unterbricht den vorgesehenen Verband"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Erste Schicht ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Zweite Schicht verschieben",
                "erklaerung": ""
              },
              {
                "titel": "Stoßfugen verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Verband über alle Reihen prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Im Halbverband greifen die versetzten Steine über die Fugen der Nachbarreihe."
          },
          {
            "id": "lf03-praxis-1-b",
            "art": "praxis",
            "titel": "Stoßfugen versetzen",
            "auftrag": "Verschiebe jede zweite Steinreihe und vergleiche die Fugenlinien.",
            "gegeben": [
              "Der dargestellte Halbverband verlangt einen Versatz von einer halben Steinlänge."
            ],
            "hinweis": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt.",
            "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf03",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "versatz",
                "label": "Versatz jeder zweiten Reihe",
                "einheit": "%",
                "min": 0,
                "max": 50,
                "schritt": 5,
                "start": 0,
                "zielVon": 50,
                "zielBis": 50,
                "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum ist eine durchgehende senkrechte Stoßfuge hier ungeeignet?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Im Halbverband greifen die versetzten Steine über die Fugen der Nachbarreihe.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Sie unterbricht den vorgesehenen Verband",
                  "Sie verbessert immer die Verzahnung",
                  "Sie macht den Mörtel überflüssig"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Erste Schicht ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Zweite Schicht verschieben",
                "erklaerung": ""
              },
              {
                "titel": "Stoßfugen verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Verband über alle Reihen prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Im Halbverband greifen die versetzten Steine über die Fugen der Nachbarreihe."
          }
        ]
      },
      {
        "id": "lf03-praxis-2",
        "titel": "Mörtelbett mit der Kelle herstellen",
        "lernziel": "Du übst den Arbeitsschritt „Mörtelbett mit der Kelle herstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf03-l04-e01",
        "varianten": [
          {
            "id": "lf03-praxis-2-a",
            "art": "praxis",
            "titel": "Mörtelbett mit der Kelle herstellen",
            "auftrag": "Verteile den Mörtel mit der Kelle oder wähle einzelne Bereiche. Kontrolliere beim Test die Auflage für die nächste Schicht.",
            "gegeben": [
              "Das vorgegebene Lager dieses Modells wird vollflächig vorbereitet."
            ],
            "hinweis": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen.",
            "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf03",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "moertel",
                "label": "Mörtelbett bearbeiten",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 511,
                "zielBis": 511,
                "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Folge kann eine Fehlstelle im vorgesehenen Mörtelbett haben?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Das Lagerbett verbindet die vorgesehenen Auflageflächen. Ungeplante Hohlstellen verändern die Auflagerung.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Eine Hohlstelle ersetzt die Stoßfuge",
                  "Der Stein liegt im vorgesehenen Bereich nicht gleichmäßig auf",
                  "Die Tragfähigkeit steigt dadurch automatisch"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lagerfläche vorbereiten",
                "erklaerung": ""
              },
              {
                "titel": "Mörtel mit der Kelle verteilen",
                "erklaerung": ""
              },
              {
                "titel": "Steine in das Bett setzen",
                "erklaerung": ""
              },
              {
                "titel": "Lagerfuge kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Das Lagerbett verbindet die vorgesehenen Auflageflächen. Ungeplante Hohlstellen verändern die Auflagerung."
          },
          {
            "id": "lf03-praxis-2-b",
            "art": "praxis",
            "titel": "Mörtelbett mit der Kelle herstellen",
            "auftrag": "Verteile den Mörtel mit der Kelle oder wähle einzelne Bereiche. Kontrolliere beim Test die Auflage für die nächste Schicht.",
            "gegeben": [
              "Das vorgegebene Lager dieses Modells wird vollflächig vorbereitet."
            ],
            "hinweis": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen.",
            "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf03",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "moertel",
                "label": "Mörtelbett bearbeiten",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 511,
                "zielBis": 511,
                "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Folge kann eine Fehlstelle im vorgesehenen Mörtelbett haben?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Das Lagerbett verbindet die vorgesehenen Auflageflächen. Ungeplante Hohlstellen verändern die Auflagerung.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die Tragfähigkeit steigt dadurch automatisch",
                  "Eine Hohlstelle ersetzt die Stoßfuge",
                  "Der Stein liegt im vorgesehenen Bereich nicht gleichmäßig auf"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lagerfläche vorbereiten",
                "erklaerung": ""
              },
              {
                "titel": "Mörtel mit der Kelle verteilen",
                "erklaerung": ""
              },
              {
                "titel": "Steine in das Bett setzen",
                "erklaerung": ""
              },
              {
                "titel": "Lagerfuge kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Das Lagerbett verbindet die vorgesehenen Auflageflächen. Ungeplante Hohlstellen verändern die Auflagerung."
          }
        ]
      },
      {
        "id": "lf03-praxis-3",
        "titel": "Wand mit dem Lot prüfen",
        "lernziel": "Du übst den Arbeitsschritt „Wand mit dem Lot prüfen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf03-l11-e01",
        "varianten": [
          {
            "id": "lf03-praxis-3-a",
            "art": "praxis",
            "titel": "Wand mit dem Lot prüfen",
            "auftrag": "Neige die Wand und bringe sie wieder ins Lot. Das Lot bleibt unabhängig davon senkrecht hängen.",
            "gegeben": [
              "Vergleiche die Wandkante mit dem frei hängenden Lot. Richte die Wand so aus, dass beide parallel verlaufen."
            ],
            "hinweis": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung.",
            "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf03",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "neigung",
                "label": "Neigung der Wand",
                "einheit": "°",
                "min": -8,
                "max": 8,
                "schritt": 1,
                "start": 5,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was zeigt das frei hängende Lot unabhängig von deiner Wand?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Das Lot richtet sich nach der Schwerkraft. Zum Prüfen wird die Bauteilkante mit dieser Richtung verglichen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die senkrechte Richtung",
                  "Den gewünschten Fugenabstand",
                  "Die waagerechte Richtung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lot ansetzen",
                "erklaerung": ""
              },
              {
                "titel": "Wand und Lotschnur vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Neigung korrigieren",
                "erklaerung": ""
              },
              {
                "titel": "Senkrechte kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Das Lot richtet sich nach der Schwerkraft. Zum Prüfen wird die Bauteilkante mit dieser Richtung verglichen."
          },
          {
            "id": "lf03-praxis-3-b",
            "art": "praxis",
            "titel": "Wand mit dem Lot prüfen",
            "auftrag": "Neige die Wand und bringe sie wieder ins Lot. Das Lot bleibt unabhängig davon senkrecht hängen.",
            "gegeben": [
              "Vergleiche die Wandkante mit dem frei hängenden Lot. Richte die Wand so aus, dass beide parallel verlaufen."
            ],
            "hinweis": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung.",
            "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf03",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "neigung",
                "label": "Neigung der Wand",
                "einheit": "°",
                "min": -8,
                "max": 8,
                "schritt": 1,
                "start": 5,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was zeigt das frei hängende Lot unabhängig von deiner Wand?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Das Lot richtet sich nach der Schwerkraft. Zum Prüfen wird die Bauteilkante mit dieser Richtung verglichen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die waagerechte Richtung",
                  "Die senkrechte Richtung",
                  "Den gewünschten Fugenabstand"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lot ansetzen",
                "erklaerung": ""
              },
              {
                "titel": "Wand und Lotschnur vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Neigung korrigieren",
                "erklaerung": ""
              },
              {
                "titel": "Senkrechte kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Das Lot richtet sich nach der Schwerkraft. Zum Prüfen wird die Bauteilkante mit dieser Richtung verglichen."
          }
        ]
      }
    ]
  },
  {
    "id": "lf04-praxis",
    "version": 4,
    "lfId": "lf04",
    "art": "praxis",
    "titel": "Bewehrung, Beton und Nachbehandlung",
    "kurz": "Betondeckung mit Abstandhaltern sichern · Vier Betonierbereiche verdichten · Jungen Beton schützen",
    "lernziel": "Du ordnest Bewehrung und Abstandhalter an, bearbeitest Betonierbereiche und schützt den jungen Beton.",
    "minuten": 15,
    "einheitIds": [
      "lf04-l11-e01",
      "lf04-l04-e01",
      "lf04-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf04-praxis-1",
        "titel": "Betondeckung mit Abstandhaltern sichern",
        "lernziel": "Du übst den Arbeitsschritt „Betondeckung mit Abstandhaltern sichern“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf04-l11-e01",
        "varianten": [
          {
            "id": "lf04-praxis-1-a",
            "art": "praxis",
            "titel": "Betondeckung mit Abstandhaltern sichern",
            "auftrag": "Hebe die Bewehrung mit den Abstandhaltern an. Der Schnitt zeigt den Abstand zur Schalung.",
            "gegeben": [
              "Im Bewehrungsplan liegt die Achse des unteren Stabs 35 mm über der Betonunterseite; der Stabdurchmesser beträgt 10 mm. Gesucht ist die freie Betondeckung bis zur Staboberfläche."
            ],
            "hinweis": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung.",
            "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf04",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "deckung",
                "label": "Untere Betondeckung",
                "einheit": "mm",
                "min": 10,
                "max": 60,
                "schritt": 5,
                "start": 10,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum liegt die Bewehrung auf Abstandhaltern?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Betondeckung ist der Abstand von der Betonoberfläche zur äußeren Bewehrungsoberfläche. Sie folgt dem Bewehrungsplan.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Beton nur oberhalb der Stäbe gebraucht wird",
                  "Damit die geplante Betondeckung eingehalten wird",
                  "Damit die Bewehrung unten aus dem Beton ragt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Schalungsboden ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Abstandhalter einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Bewehrungslage kontrollieren",
                "erklaerung": ""
              },
              {
                "titel": "Beton im Schnitt einbauen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Betondeckung ist der Abstand von der Betonoberfläche zur äußeren Bewehrungsoberfläche. Sie folgt dem Bewehrungsplan."
          },
          {
            "id": "lf04-praxis-1-b",
            "art": "praxis",
            "titel": "Betondeckung mit Abstandhaltern sichern",
            "auftrag": "Hebe die Bewehrung mit den Abstandhaltern an. Der Schnitt zeigt den Abstand zur Schalung.",
            "gegeben": [
              "Im Bewehrungsplan liegt die Achse des unteren Stabs 40 mm über der Betonunterseite; der Stabdurchmesser beträgt 10 mm. Gesucht ist die freie Betondeckung bis zur Staboberfläche."
            ],
            "hinweis": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung.",
            "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf04",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "deckung",
                "label": "Untere Betondeckung",
                "einheit": "mm",
                "min": 10,
                "max": 60,
                "schritt": 5,
                "start": 10,
                "zielVon": 35,
                "zielBis": 35,
                "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum liegt die Bewehrung auf Abstandhaltern?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Betondeckung ist der Abstand von der Betonoberfläche zur äußeren Bewehrungsoberfläche. Sie folgt dem Bewehrungsplan.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit die Bewehrung unten aus dem Beton ragt",
                  "Damit Beton nur oberhalb der Stäbe gebraucht wird",
                  "Damit die geplante Betondeckung eingehalten wird"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Schalungsboden ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Abstandhalter einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Bewehrungslage kontrollieren",
                "erklaerung": ""
              },
              {
                "titel": "Beton im Schnitt einbauen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Betondeckung ist der Abstand von der Betonoberfläche zur äußeren Bewehrungsoberfläche. Sie folgt dem Bewehrungsplan."
          }
        ]
      },
      {
        "id": "lf04-praxis-2",
        "titel": "Vier Betonierbereiche verdichten",
        "lernziel": "Du übst den Arbeitsschritt „Vier Betonierbereiche verdichten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf04-l04-e01",
        "varianten": [
          {
            "id": "lf04-praxis-2-a",
            "art": "praxis",
            "titel": "Vier Betonierbereiche verdichten",
            "auftrag": "Wähle die Einsatzstellen auf der Oberfläche. Starte die Probe und kontrolliere, wo nach dem Herausziehen der Rüttelnadel noch Lufteinschlüsse zu sehen sind.",
            "gegeben": [
              "Alle vier vorgegebenen Bereiche des Schulbauteils werden mit dem dargestellten geeigneten Verfahren erfasst."
            ],
            "hinweis": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest.",
            "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf04",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "verdichtet",
                "label": "Verdichtungsbereiche",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum werden die vorgesehenen Betonierbereiche verdichtet?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Verdichten soll Lufteinschlüsse vermindern und den Beton im Bauteil verteilen. Die Ausführung folgt dem Verfahren.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit ungewollte Hohlräume vermindert werden",
                  "Damit das Bauteil absichtlich große Luftlöcher erhält",
                  "Damit die Bewehrung verschoben wird"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Frischbeton einbauen",
                "erklaerung": ""
              },
              {
                "titel": "Rüttelnadel zum Bereich führen",
                "erklaerung": ""
              },
              {
                "titel": "Lufteinschlüsse vermindern",
                "erklaerung": ""
              },
              {
                "titel": "Oberfläche prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Verdichten soll Lufteinschlüsse vermindern und den Beton im Bauteil verteilen. Die Ausführung folgt dem Verfahren."
          },
          {
            "id": "lf04-praxis-2-b",
            "art": "praxis",
            "titel": "Vier Betonierbereiche verdichten",
            "auftrag": "Wähle die Einsatzstellen auf der Oberfläche. Starte die Probe und kontrolliere, wo nach dem Herausziehen der Rüttelnadel noch Lufteinschlüsse zu sehen sind.",
            "gegeben": [
              "Alle vier vorgegebenen Bereiche des Schulbauteils werden mit dem dargestellten geeigneten Verfahren erfasst."
            ],
            "hinweis": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest.",
            "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf04",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "verdichtet",
                "label": "Verdichtungsbereiche",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum werden die vorgesehenen Betonierbereiche verdichtet?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Verdichten soll Lufteinschlüsse vermindern und den Beton im Bauteil verteilen. Die Ausführung folgt dem Verfahren.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit die Bewehrung verschoben wird",
                  "Damit ungewollte Hohlräume vermindert werden",
                  "Damit das Bauteil absichtlich große Luftlöcher erhält"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Frischbeton einbauen",
                "erklaerung": ""
              },
              {
                "titel": "Rüttelnadel zum Bereich führen",
                "erklaerung": ""
              },
              {
                "titel": "Lufteinschlüsse vermindern",
                "erklaerung": ""
              },
              {
                "titel": "Oberfläche prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Verdichten soll Lufteinschlüsse vermindern und den Beton im Bauteil verteilen. Die Ausführung folgt dem Verfahren."
          }
        ]
      },
      {
        "id": "lf04-praxis-3",
        "titel": "Jungen Beton schützen",
        "lernziel": "Du übst den Arbeitsschritt „Jungen Beton schützen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf04-l04-e01",
        "varianten": [
          {
            "id": "lf04-praxis-3-a",
            "art": "praxis",
            "titel": "Jungen Beton schützen",
            "auftrag": "Lege die Schutzfolie auf und aktiviere die im Schulfall vorgesehene Feuchthaltung.",
            "gegeben": [
              "Für diesen Fall sind Abdeckung und Feuchthaltung als Nachbehandlung festgelegt."
            ],
            "hinweis": "Die vorgesehene Abdeckung schützt den jungen Beton.",
            "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton. Die Nachbehandlung richtet sich nach dem festgelegten Verfahren und den Umgebungsbedingungen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf04",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "folie",
                "label": "Schutzabdeckung auflegen",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "feuchte",
                "label": "Vorgesehene Feuchthaltung",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Nachbehandlung richtet sich nach dem festgelegten Verfahren und den Umgebungsbedingungen.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Warum braucht junger Beton eine passende Nachbehandlung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Frischer Beton muss vor schädlichen Einwirkungen und zu schnellem Feuchteverlust geschützt werden.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit die Oberfläche möglichst schnell vollständig austrocknet",
                  "Damit die Bewehrung schneller rostet",
                  "Damit er nicht zu schnell austrocknet"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Frische Oberfläche prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Abdeckung auflegen",
                "erklaerung": ""
              },
              {
                "titel": "Feuchthaltung zeigen",
                "erklaerung": ""
              },
              {
                "titel": "Geschützte Oberfläche vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Frischer Beton muss vor schädlichen Einwirkungen und zu schnellem Feuchteverlust geschützt werden."
          },
          {
            "id": "lf04-praxis-3-b",
            "art": "praxis",
            "titel": "Jungen Beton schützen",
            "auftrag": "Lege die Schutzfolie auf und aktiviere die im Schulfall vorgesehene Feuchthaltung.",
            "gegeben": [
              "Für diesen Fall sind Abdeckung und Feuchthaltung als Nachbehandlung festgelegt."
            ],
            "hinweis": "Die vorgesehene Abdeckung schützt den jungen Beton.",
            "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton. Die Nachbehandlung richtet sich nach dem festgelegten Verfahren und den Umgebungsbedingungen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf04",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "folie",
                "label": "Schutzabdeckung auflegen",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "feuchte",
                "label": "Vorgesehene Feuchthaltung",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Nachbehandlung richtet sich nach dem festgelegten Verfahren und den Umgebungsbedingungen.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Warum braucht junger Beton eine passende Nachbehandlung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Frischer Beton muss vor schädlichen Einwirkungen und zu schnellem Feuchteverlust geschützt werden.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit er nicht zu schnell austrocknet",
                  "Damit die Oberfläche möglichst schnell vollständig austrocknet",
                  "Damit die Bewehrung schneller rostet"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Frische Oberfläche prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Abdeckung auflegen",
                "erklaerung": ""
              },
              {
                "titel": "Feuchthaltung zeigen",
                "erklaerung": ""
              },
              {
                "titel": "Geschützte Oberfläche vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Frischer Beton muss vor schädlichen Einwirkungen und zu schnellem Feuchteverlust geschützt werden."
          }
        ]
      }
    ]
  },
  {
    "id": "lf05-praxis",
    "version": 4,
    "lfId": "lf05",
    "art": "praxis",
    "titel": "Anreißen und Sägen am Holzmodell",
    "kurz": "Längenmaß am Balken anreißen · Gespanntes Musterstück virtuell sägen · Holz von nasser Fläche abrücken",
    "lernziel": "Du überträgst ein Maß auf Holz, spannst das virtuelle Werkstück und führst einen kontrollierten Schnitt aus.",
    "minuten": 15,
    "einheitIds": [
      "lf05-l08-e01",
      "lf05-l03-e01",
      "lf05-l22-e01"
    ],
    "auftraege": [
      {
        "id": "lf05-praxis-1",
        "titel": "Längenmaß am Balken anreißen",
        "lernziel": "Du übst den Arbeitsschritt „Längenmaß am Balken anreißen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf05-l08-e01",
        "varianten": [
          {
            "id": "lf05-praxis-1-a",
            "art": "praxis",
            "titel": "Längenmaß am Balken anreißen",
            "auftrag": "Ziehe den Anschlagwinkel auf das berechnete Maß. Prüfe den Anriss vom linken Ende aus und nimm ihn zum Sägen mit.",
            "gegeben": [
              "Das vorhandene Musterstück misst 80 cm. Der Plan lässt 18 cm Restlänge rechts der Anrisslinie. Bestimme das Maß von der linken Bezugskante bis zur Linie. Die reale Schnittbreite ist hier noch nicht berücksichtigt.",
              "Der Winkel braucht im Modell rechts 5 cm Platz. Du kannst bis auf einen Millimeter genau eingeben."
            ],
            "hinweis": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
            "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "anriss",
                "label": "Anriss ab Bezugskante",
                "einheit": "cm",
                "min": 15,
                "max": 75,
                "schritt": 1,
                "start": 30,
                "zielVon": 62,
                "zielBis": 62,
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum misst du vom festgelegten Bezug aus?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Maße beziehen sich auf festgelegte Kanten. Ein wechselnder Bezug kann mehrere richtige Einzelmaße zu einem falschen Werkstück machen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit das übertragene Maß dieselbe Bezugskante wie der Plan hat",
                  "Damit die Schnittbreite immer null wird",
                  "Damit eine Gegenprüfung entfallen kann"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante festlegen",
                "erklaerung": ""
              },
              {
                "titel": "Winkel verschieben",
                "erklaerung": ""
              },
              {
                "titel": "Anriss ziehen",
                "erklaerung": ""
              },
              {
                "titel": "Nutzstück gegenprüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Maße beziehen sich auf festgelegte Kanten. Ein wechselnder Bezug kann mehrere richtige Einzelmaße zu einem falschen Werkstück machen."
          },
          {
            "id": "lf05-praxis-1-b",
            "art": "praxis",
            "titel": "Längenmaß am Balken anreißen",
            "auftrag": "Ziehe den Anschlagwinkel auf das berechnete Maß. Prüfe den Anriss vom linken Ende aus und nimm ihn zum Sägen mit.",
            "gegeben": [
              "Das vorhandene Musterstück misst 86 cm. Der Plan lässt 18 cm Restlänge rechts der Anrisslinie. Bestimme das Maß von der linken Bezugskante bis zur Linie. Die reale Schnittbreite ist hier noch nicht berücksichtigt.",
              "Der Winkel braucht im Modell rechts 5 cm Platz. Du kannst bis auf einen Millimeter genau eingeben."
            ],
            "hinweis": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
            "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "anriss",
                "label": "Anriss ab Bezugskante",
                "einheit": "cm",
                "min": 15,
                "max": 81,
                "schritt": 1,
                "start": 30,
                "zielVon": 68,
                "zielBis": 68,
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum misst du vom festgelegten Bezug aus?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Maße beziehen sich auf festgelegte Kanten. Ein wechselnder Bezug kann mehrere richtige Einzelmaße zu einem falschen Werkstück machen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit eine Gegenprüfung entfallen kann",
                  "Damit das übertragene Maß dieselbe Bezugskante wie der Plan hat",
                  "Damit die Schnittbreite immer null wird"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante festlegen",
                "erklaerung": ""
              },
              {
                "titel": "Winkel verschieben",
                "erklaerung": ""
              },
              {
                "titel": "Anriss ziehen",
                "erklaerung": ""
              },
              {
                "titel": "Nutzstück gegenprüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Maße beziehen sich auf festgelegte Kanten. Ein wechselnder Bezug kann mehrere richtige Einzelmaße zu einem falschen Werkstück machen."
          }
        ]
      },
      {
        "id": "lf05-praxis-2",
        "titel": "Gespanntes Musterstück virtuell sägen",
        "lernziel": "Du übst den Arbeitsschritt „Gespanntes Musterstück virtuell sägen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf05-l08-e01",
        "varianten": [
          {
            "id": "lf05-praxis-2-a",
            "art": "praxis",
            "titel": "Gespanntes Musterstück virtuell sägen",
            "auftrag": "Übernimm deinen Anriss, wähle die Schnittseite und spanne das Holz. Führe vier Hübe aus und prüfe beide Teile.",
            "gegeben": [
              "Das Brett ist 80 cm lang. Das linke Nutzstück soll nach dem Schnitt das Planmaß aus Auftrag 1 behalten. Die Säge nimmt im Modell 3 mm Material weg.",
              "Die Schnittfuge ist zur Kontrolle vergrößert. Die Werkzeugübung setzt eine praktische Einweisung voraus."
            ],
            "hinweis": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt.",
            "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt. Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "schnittmass",
                "label": "Anriss aus Auftrag 1",
                "einheit": "mm",
                "min": 0,
                "max": 750,
                "schritt": 1,
                "start": 0,
                "zielVon": 620,
                "zielBis": 620,
                "erklaerung": "Prüfe in Auftrag 1 die verbleibenden 18 cm und übernimm deinen korrigierten Anriss.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "schnittseite",
                "label": "Wo soll die Schnittfuge liegen?",
                "einheit": "",
                "min": 0,
                "max": 2,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Schnittfuge muss im Reststück liegen, damit das Nutzstück sein Maß behält.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Links vom Anriss",
                  "Rechts vom Anriss"
                ]
              },
              {
                "id": "gespannt",
                "label": "Virtuelles Werkstück spannen",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "saege",
                "label": "Virtuelle Sägehübe",
                "einheit": "%",
                "min": 0,
                "max": 100,
                "schritt": 25,
                "start": 0,
                "zielVon": 100,
                "zielBis": 100,
                "erklaerung": "Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt.",
                "steuerung": "hub",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was ist vor dem virtuellen Sägehub herzustellen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Geeignete Auflage und Fixierung verhindern, dass das Werkstück während der Bearbeitung unkontrolliert verrutscht.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Ein möglichst frei schwebendes Werkstück",
                  "Eine Fixierung erst nach dem letzten Schnitt",
                  "Eine geeignete Auflage und Fixierung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Anriss und Schnittseite prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Erste Hübe verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Schnitt vertiefen",
                "erklaerung": ""
              },
              {
                "titel": "Nutzstück und Rest nachmessen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die 3 mm breite Schnittfuge im Schulmodell gehen auf der gewählten Seite verloren. Vergleiche das Istmaß mit dem Planmaß und kontrolliere die Summe aus Nutzstück, Schnittfuge und Rest."
          },
          {
            "id": "lf05-praxis-2-b",
            "art": "praxis",
            "titel": "Gespanntes Musterstück virtuell sägen",
            "auftrag": "Übernimm deinen Anriss, wähle die Schnittseite und spanne das Holz. Führe vier Hübe aus und prüfe beide Teile.",
            "gegeben": [
              "Das Brett ist 86 cm lang. Das linke Nutzstück soll nach dem Schnitt das Planmaß aus Auftrag 1 behalten. Die Säge nimmt im Modell 3 mm Material weg.",
              "Die Schnittfuge ist zur Kontrolle vergrößert. Die Werkzeugübung setzt eine praktische Einweisung voraus."
            ],
            "hinweis": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt.",
            "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt. Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "schnittmass",
                "label": "Anriss aus Auftrag 1",
                "einheit": "mm",
                "min": 0,
                "max": 810,
                "schritt": 1,
                "start": 0,
                "zielVon": 680,
                "zielBis": 680,
                "erklaerung": "Prüfe in Auftrag 1 die verbleibenden 18 cm und übernimm deinen korrigierten Anriss.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "schnittseite",
                "label": "Wo soll die Schnittfuge liegen?",
                "einheit": "",
                "min": 0,
                "max": 2,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Schnittfuge muss im Reststück liegen, damit das Nutzstück sein Maß behält.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Links vom Anriss",
                  "Rechts vom Anriss"
                ]
              },
              {
                "id": "gespannt",
                "label": "Virtuelles Werkstück spannen",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "saege",
                "label": "Virtuelle Sägehübe",
                "einheit": "%",
                "min": 0,
                "max": 100,
                "schritt": 25,
                "start": 0,
                "zielVon": 100,
                "zielBis": 100,
                "erklaerung": "Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt.",
                "steuerung": "hub",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was ist vor dem virtuellen Sägehub herzustellen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Geeignete Auflage und Fixierung verhindern, dass das Werkstück während der Bearbeitung unkontrolliert verrutscht.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Eine geeignete Auflage und Fixierung",
                  "Ein möglichst frei schwebendes Werkstück",
                  "Eine Fixierung erst nach dem letzten Schnitt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Anriss und Schnittseite prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Erste Hübe verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Schnitt vertiefen",
                "erklaerung": ""
              },
              {
                "titel": "Nutzstück und Rest nachmessen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die 3 mm breite Schnittfuge im Schulmodell gehen auf der gewählten Seite verloren. Vergleiche das Istmaß mit dem Planmaß und kontrolliere die Summe aus Nutzstück, Schnittfuge und Rest."
          }
        ]
      },
      {
        "id": "lf05-praxis-3",
        "titel": "Holz von nasser Fläche abrücken",
        "lernziel": "Du übst den Arbeitsschritt „Holz von nasser Fläche abrücken“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf05-l03-e01",
        "varianten": [
          {
            "id": "lf05-praxis-3-a",
            "art": "praxis",
            "titel": "Holz von nasser Fläche abrücken",
            "auftrag": "Ziehe die Auflager am Griff auf die berechnete Höhe. Kontrolliere den freien Abstand zwischen Wasser und Holz von vorn.",
            "gegeben": [
              "Die Unterkante des Holzes liegt im Planschnitt 42 mm über der Bezugsebene, die nasse Oberfläche 12 mm darüber. Bestimme den freien Abstand."
            ],
            "hinweis": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung.",
            "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "abstand",
                "label": "Abstand zur Kontaktfläche",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 5,
                "start": 0,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was bewirkt der vorgesehene Abstand zur nassen Fläche?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Direkter Kontakt kann Feuchte an das Holz übertragen. Der Abstand ist nur ein Teil des geplanten Feuchteschutzes.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Er ersetzt sämtliche weiteren Anschlussdetails",
                  "Er vermeidet den direkten Feuchtekontakt an dieser Stelle",
                  "Er macht jedes Holz dauerhaft wasserdicht"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Nasse Kontaktzone erkennen",
                "erklaerung": ""
              },
              {
                "titel": "Auflager anheben",
                "erklaerung": ""
              },
              {
                "titel": "Abstand im Schnitt sehen",
                "erklaerung": ""
              },
              {
                "titel": "Feuchtekontakt vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Direkter Kontakt kann Feuchte an das Holz übertragen. Der Abstand ist nur ein Teil des geplanten Feuchteschutzes."
          },
          {
            "id": "lf05-praxis-3-b",
            "art": "praxis",
            "titel": "Holz von nasser Fläche abrücken",
            "auftrag": "Ziehe die Auflager am Griff auf die berechnete Höhe. Kontrolliere den freien Abstand zwischen Wasser und Holz von vorn.",
            "gegeben": [
              "Die Unterkante des Holzes liegt im Planschnitt 52 mm über der Bezugsebene, die nasse Oberfläche 12 mm darüber. Bestimme den freien Abstand."
            ],
            "hinweis": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung.",
            "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "abstand",
                "label": "Abstand zur Kontaktfläche",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 5,
                "start": 0,
                "zielVon": 40,
                "zielBis": 40,
                "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was bewirkt der vorgesehene Abstand zur nassen Fläche?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Direkter Kontakt kann Feuchte an das Holz übertragen. Der Abstand ist nur ein Teil des geplanten Feuchteschutzes.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Er macht jedes Holz dauerhaft wasserdicht",
                  "Er ersetzt sämtliche weiteren Anschlussdetails",
                  "Er vermeidet den direkten Feuchtekontakt an dieser Stelle"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Nasse Kontaktzone erkennen",
                "erklaerung": ""
              },
              {
                "titel": "Auflager anheben",
                "erklaerung": ""
              },
              {
                "titel": "Abstand im Schnitt sehen",
                "erklaerung": ""
              },
              {
                "titel": "Feuchtekontakt vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Direkter Kontakt kann Feuchte an das Holz übertragen. Der Abstand ist nur ein Teil des geplanten Feuchteschutzes."
          }
        ]
      }
    ]
  },
  {
    "id": "lf06-praxis",
    "version": 4,
    "lfId": "lf06",
    "art": "praxis",
    "titel": "Untergrund und Putz mit der Kelle",
    "kurz": "Lose Stellen am Untergrund entfernen · Putzfläche bearbeiten · Schichtdicke am Schnitt einstellen",
    "lernziel": "Du bereitest einen Putzgrund vor, bearbeitest die Fläche mit der Kelle und kontrollierst die Schichtdicke.",
    "minuten": 15,
    "einheitIds": [
      "lf06-l06-e01",
      "lf06-l05-e01"
    ],
    "auftraege": [
      {
        "id": "lf06-praxis-1",
        "titel": "Lose Stellen am Untergrund entfernen",
        "lernziel": "Du übst den Arbeitsschritt „Lose Stellen am Untergrund entfernen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf06-l06-e01",
        "varianten": [
          {
            "id": "lf06-praxis-1-a",
            "art": "praxis",
            "titel": "Lose Stellen am Untergrund entfernen",
            "auftrag": "Entferne die vier dunklen, losen Stellen. Nur dort, wo du den Untergrund vorbereitet hast, hält später die Putzschicht im Modell.",
            "gegeben": [
              "Im Schulfall sind diese vier markierten Stellen nicht tragfähig und müssen vor dem Auftrag bearbeitet werden."
            ],
            "hinweis": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt.",
            "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf06",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "sauber",
                "label": "Untergrundstellen vorbereiten",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Alle vier markierten Stellen müssen vor dem Aufziehen tragfähig sein.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum werden lose Stellen vor dem Putzauftrag entfernt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die neue Schicht braucht einen geeigneten tragfähigen Untergrund. Eine lose Schicht kann sich zusammen mit dem neuen Auftrag lösen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit möglichst viel Staub unter dem Putz bleibt",
                  "Weil Putz auf losem Material grundsätzlich besser haftet",
                  "Weil die neue Schicht auf einem tragfähigen Grund haften muss"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Untergrund ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Lose Stellen finden",
                "erklaerung": ""
              },
              {
                "titel": "Stellen vorbereiten",
                "erklaerung": ""
              },
              {
                "titel": "Tragfähige Fläche prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die neue Schicht braucht einen geeigneten tragfähigen Untergrund. Eine lose Schicht kann sich zusammen mit dem neuen Auftrag lösen."
          },
          {
            "id": "lf06-praxis-1-b",
            "art": "praxis",
            "titel": "Lose Stellen am Untergrund entfernen",
            "auftrag": "Entferne die vier dunklen, losen Stellen. Nur dort, wo du den Untergrund vorbereitet hast, hält später die Putzschicht im Modell.",
            "gegeben": [
              "Im Schulfall sind diese vier markierten Stellen nicht tragfähig und müssen vor dem Auftrag bearbeitet werden."
            ],
            "hinweis": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt.",
            "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf06",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "sauber",
                "label": "Untergrundstellen vorbereiten",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Alle vier markierten Stellen müssen vor dem Aufziehen tragfähig sein.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum werden lose Stellen vor dem Putzauftrag entfernt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die neue Schicht braucht einen geeigneten tragfähigen Untergrund. Eine lose Schicht kann sich zusammen mit dem neuen Auftrag lösen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil die neue Schicht auf einem tragfähigen Grund haften muss",
                  "Damit möglichst viel Staub unter dem Putz bleibt",
                  "Weil Putz auf losem Material grundsätzlich besser haftet"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Untergrund ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Lose Stellen finden",
                "erklaerung": ""
              },
              {
                "titel": "Stellen vorbereiten",
                "erklaerung": ""
              },
              {
                "titel": "Tragfähige Fläche prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die neue Schicht braucht einen geeigneten tragfähigen Untergrund. Eine lose Schicht kann sich zusammen mit dem neuen Auftrag lösen."
          }
        ]
      },
      {
        "id": "lf06-praxis-2",
        "titel": "Putzfläche bearbeiten",
        "lernziel": "Du übst den Arbeitsschritt „Putzfläche bearbeiten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf06-l05-e01",
        "varianten": [
          {
            "id": "lf06-praxis-2-a",
            "art": "praxis",
            "titel": "Putzfläche bearbeiten",
            "auftrag": "Ziehe die Kelle am Plus über die Wand. Prüfe danach die Haftung. Entferne lose Bereiche, bereite den Grund in Auftrag 1 nach und verputze die offenen Felder erneut.",
            "gegeben": [
              "Die ausgewiesene Übungsfläche wird vollständig bearbeitet."
            ],
            "hinweis": "Mit dem Plus trägst du auf. Antippen wechselt zum Abnehmen. Die vier Eckfelder übernehmen den Untergrund beim Aufziehen. Eine geschlossene Fläche kann sich bei der Probe lösen.",
            "erklaerung": "Eine geschlossene Fläche kann auf losem Grund versagen. Nimm die betroffene Schicht ab, bereite den Untergrund vor und stelle die Schicht erneut her.",
            "modellgrenze": "Vereinfachte Haftprobe am Schulmodell. Die Ablösung zeigt die Folge eines losen Untergrunds. Reale Untergrundbeurteilung, Materialwahl, Standzeiten und Prüfverfahren sind gesondert zu klären.",
            "modell": "lf06",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "putz",
                "label": "Putz aufziehen",
                "einheit": "Felder",
                "min": 0,
                "max": 4095,
                "schritt": 1,
                "start": 0,
                "zielVon": 4095,
                "zielBis": 4095,
                "erklaerung": "Die Kelle muss alle zwölf Felder erreichen.",
                "steuerung": "maske",
                "spalten": 4
              },
              {
                "id": "haftgrund",
                "label": "Untergrund beim Aufziehen",
                "einheit": "",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Die vier Eckstellen müssen beim Auftragen frei von losen Teilen sein.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "haftprobe",
                "label": "Haftprobe am Modell",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Prüfe die geschlossene Fläche nach jeder Ausbesserung erneut.",
                "steuerung": "schalter",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum reicht eine geschlossene Oberfläche allein zur Kontrolle nicht aus?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Neben der sichtbaren Fläche gehören Untergrund, Haftung und vorgesehene Schichtdicke zur Kontrolle.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil ein geschlossener Putz jede Untergrundprüfung ersetzt",
                  "Auch Haftung und Schichtaufbau müssen zum System passen",
                  "Weil nur die Farbe über die Eignung entscheidet"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Material an die Wand bringen",
                "erklaerung": ""
              },
              {
                "titel": "Kelle über die Felder führen",
                "erklaerung": ""
              },
              {
                "titel": "Fläche schließen",
                "erklaerung": ""
              },
              {
                "titel": "Oberfläche abziehen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Neben der sichtbaren Fläche gehören Untergrund, Haftung und vorgesehene Schichtdicke zur Kontrolle."
          },
          {
            "id": "lf06-praxis-2-b",
            "art": "praxis",
            "titel": "Putzfläche bearbeiten",
            "auftrag": "Ziehe die Kelle am Plus über die Wand. Prüfe danach die Haftung. Entferne lose Bereiche, bereite den Grund in Auftrag 1 nach und verputze die offenen Felder erneut.",
            "gegeben": [
              "Die ausgewiesene Übungsfläche wird vollständig bearbeitet."
            ],
            "hinweis": "Mit dem Plus trägst du auf. Antippen wechselt zum Abnehmen. Die vier Eckfelder übernehmen den Untergrund beim Aufziehen. Eine geschlossene Fläche kann sich bei der Probe lösen.",
            "erklaerung": "Eine geschlossene Fläche kann auf losem Grund versagen. Nimm die betroffene Schicht ab, bereite den Untergrund vor und stelle die Schicht erneut her.",
            "modellgrenze": "Vereinfachte Haftprobe am Schulmodell. Die Ablösung zeigt die Folge eines losen Untergrunds. Reale Untergrundbeurteilung, Materialwahl, Standzeiten und Prüfverfahren sind gesondert zu klären.",
            "modell": "lf06",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "putz",
                "label": "Putz aufziehen",
                "einheit": "Felder",
                "min": 0,
                "max": 4095,
                "schritt": 1,
                "start": 0,
                "zielVon": 4095,
                "zielBis": 4095,
                "erklaerung": "Die Kelle muss alle zwölf Felder erreichen.",
                "steuerung": "maske",
                "spalten": 4
              },
              {
                "id": "haftgrund",
                "label": "Untergrund beim Aufziehen",
                "einheit": "",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Die vier Eckstellen müssen beim Auftragen frei von losen Teilen sein.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "haftprobe",
                "label": "Haftprobe am Modell",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Prüfe die geschlossene Fläche nach jeder Ausbesserung erneut.",
                "steuerung": "schalter",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum reicht eine geschlossene Oberfläche allein zur Kontrolle nicht aus?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Neben der sichtbaren Fläche gehören Untergrund, Haftung und vorgesehene Schichtdicke zur Kontrolle.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil nur die Farbe über die Eignung entscheidet",
                  "Weil ein geschlossener Putz jede Untergrundprüfung ersetzt",
                  "Auch Haftung und Schichtaufbau müssen zum System passen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Material an die Wand bringen",
                "erklaerung": ""
              },
              {
                "titel": "Kelle über die Felder führen",
                "erklaerung": ""
              },
              {
                "titel": "Fläche schließen",
                "erklaerung": ""
              },
              {
                "titel": "Oberfläche abziehen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Neben der sichtbaren Fläche gehören Untergrund, Haftung und vorgesehene Schichtdicke zur Kontrolle."
          }
        ]
      },
      {
        "id": "lf06-praxis-3",
        "titel": "Schichtdicke am Schnitt einstellen",
        "lernziel": "Du übst den Arbeitsschritt „Schichtdicke am Schnitt einstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf06-l05-e01",
        "varianten": [
          {
            "id": "lf06-praxis-3-a",
            "art": "praxis",
            "titel": "Schichtdicke am Schnitt einstellen",
            "auftrag": "Verändere die Putzdicke und sieh die Kante im seitlichen Schnitt.",
            "gegeben": [
              "Die Untergrundebene liegt auf der Messskala bei 2 mm, die fertige Oberfläche bei 12 mm. Bestimme die Schichtdicke."
            ],
            "hinweis": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz.",
            "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf06",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "dicke",
                "label": "Putzdicke",
                "einheit": "mm",
                "min": 2,
                "max": 25,
                "schritt": 1,
                "start": 3,
                "zielVon": 10,
                "zielBis": 10,
                "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Vorgabe bestimmt die Putzdicke dieses Falls?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Schichtdicken werden aus dem gewählten Aufbau abgeleitet. Ein einzelner Übungswert gilt nicht für alle Putzsysteme.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der vorgegebene Aufbau dieses Systems",
                  "Immer derselbe Wert bei jedem Putz",
                  "Die gewünschte Helligkeit der Oberfläche"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Schnittkante öffnen",
                "erklaerung": ""
              },
              {
                "titel": "Dicke vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Vorgegebenes Maß einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Lage im Aufbau kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Schichtdicken werden aus dem gewählten Aufbau abgeleitet. Ein einzelner Übungswert gilt nicht für alle Putzsysteme."
          },
          {
            "id": "lf06-praxis-3-b",
            "art": "praxis",
            "titel": "Schichtdicke am Schnitt einstellen",
            "auftrag": "Verändere die Putzdicke und sieh die Kante im seitlichen Schnitt.",
            "gegeben": [
              "Die Untergrundebene liegt auf der Messskala bei 2 mm, die fertige Oberfläche bei 14 mm. Bestimme die Schichtdicke."
            ],
            "hinweis": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz.",
            "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf06",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "dicke",
                "label": "Putzdicke",
                "einheit": "mm",
                "min": 2,
                "max": 25,
                "schritt": 1,
                "start": 3,
                "zielVon": 12,
                "zielBis": 12,
                "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Vorgabe bestimmt die Putzdicke dieses Falls?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Schichtdicken werden aus dem gewählten Aufbau abgeleitet. Ein einzelner Übungswert gilt nicht für alle Putzsysteme.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die gewünschte Helligkeit der Oberfläche",
                  "Der vorgegebene Aufbau dieses Systems",
                  "Immer derselbe Wert bei jedem Putz"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Schnittkante öffnen",
                "erklaerung": ""
              },
              {
                "titel": "Dicke vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Vorgegebenes Maß einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Lage im Aufbau kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Schichtdicken werden aus dem gewählten Aufbau abgeleitet. Ein einzelner Übungswert gilt nicht für alle Putzsysteme."
          }
        ]
      }
    ]
  },
  {
    "id": "lf07-praxis",
    "version": 3,
    "lfId": "lf07",
    "art": "praxis",
    "titel": "Rinne montieren und Wasser laufen lassen",
    "kurz": "Gefälle aus Planmaßen ermitteln · Stutzen und Fallrohr ausrichten · Entwässerung selbst montieren",
    "lernziel": "Du leitest Maße aus dem Plan ab, unterscheidest Halter und Stutzen und montierst einen durchgängigen Wasserweg.",
    "minuten": 15,
    "einheitIds": [
      "lf07-k05-e01",
      "lf07-k05-e03",
      "lf07-k01-e01"
    ],
    "auftraege": [
      {
        "id": "lf07-praxis-1",
        "titel": "Rinnenenden nach Plan ausrichten",
        "lernziel": "Du übst den Arbeitsschritt „Rinnenenden nach Plan ausrichten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf07-k05-e01",
        "varianten": [
          {
            "id": "lf07-praxis-1-a",
            "art": "praxis",
            "titel": "Rinnenenden nach Plan ausrichten",
            "auftrag": "Verändere den Höhenunterschied der Rinnenenden. Das Wasser bewegt sich beim Test zum niedrigeren Ende.",
            "gegeben": [
              "Im vorhandenen Übungsplan: Höhe am Anfang 250 mm, Höhe am Stutzen 230 mm über derselben Bezugslinie. Wie groß ist der Höhenunterschied in Richtung Stutzen?"
            ],
            "hinweis": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle.",
            "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "gefaelle",
                "label": "Höhenunterschied zum Stutzen",
                "einheit": "mm",
                "min": -20,
                "max": 60,
                "schritt": 5,
                "start": -10,
                "zielVon": 20,
                "zielBis": 20,
                "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Aufgabe haben die Rinnenhalter?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Rinnenhalter beziehungsweise Rinneneisen tragen und positionieren die Rinne. Der Ablaufstutzen stellt dagegen die Verbindung zum Fallrohr her.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Sie ersetzen das Fallrohr",
                  "Sie tragen die Rinne in der geplanten Lage",
                  "Sie sind die Auslauföffnung zum Fallrohr"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Halterlinie ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Höhenunterschied einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Rinne einsetzen",
                "erklaerung": ""
              },
              {
                "titel": "Wasser zum Stutzen verfolgen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Rinnenhalter beziehungsweise Rinneneisen tragen und positionieren die Rinne. Der Ablaufstutzen stellt dagegen die Verbindung zum Fallrohr her."
          },
          {
            "id": "lf07-praxis-1-b",
            "art": "praxis",
            "titel": "Rinnenenden nach Plan ausrichten",
            "auftrag": "Verändere den Höhenunterschied der Rinnenenden. Das Wasser bewegt sich beim Test zum niedrigeren Ende.",
            "gegeben": [
              "Im vorhandenen Übungsplan: Höhe am Anfang 250 mm, Höhe am Stutzen 220 mm über derselben Bezugslinie. Wie groß ist der Höhenunterschied in Richtung Stutzen?"
            ],
            "hinweis": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle.",
            "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "gefaelle",
                "label": "Höhenunterschied zum Stutzen",
                "einheit": "mm",
                "min": -20,
                "max": 60,
                "schritt": 5,
                "start": -10,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Aufgabe haben die Rinnenhalter?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Rinnenhalter beziehungsweise Rinneneisen tragen und positionieren die Rinne. Der Ablaufstutzen stellt dagegen die Verbindung zum Fallrohr her.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Sie sind die Auslauföffnung zum Fallrohr",
                  "Sie ersetzen das Fallrohr",
                  "Sie tragen die Rinne in der geplanten Lage"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Halterlinie ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Höhenunterschied einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Rinne einsetzen",
                "erklaerung": ""
              },
              {
                "titel": "Wasser zum Stutzen verfolgen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Rinnenhalter beziehungsweise Rinneneisen tragen und positionieren die Rinne. Der Ablaufstutzen stellt dagegen die Verbindung zum Fallrohr her."
          }
        ]
      },
      {
        "id": "lf07-praxis-2",
        "titel": "Fallrohr unter dem Stutzen ausrichten",
        "lernziel": "Du übst den Arbeitsschritt „Fallrohr unter dem Stutzen ausrichten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf07-k05-e03",
        "varianten": [
          {
            "id": "lf07-praxis-2-a",
            "art": "praxis",
            "titel": "Fallrohr unter dem Stutzen ausrichten",
            "auftrag": "Verschiebe den Stutzen und verlängere das Fallrohr bis zur eingezeichneten Anschlussmarke.",
            "gegeben": [
              "Die linke Bezugskante liegt bei x = −3 m. Von dort sind es 4,5 m bis zur Stutzenachse. Rohrbeginn: Höhe 3,5 m; Anschluss: Höhe 0,5 m. Ermittle die x-Position und die senkrechte Rohrstrecke ohne Formstückzuschläge."
            ],
            "hinweis": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr.",
            "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr. Das Rohr erreicht die eingezeichnete Anschlussmarke.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "stutzen",
                "label": "Stutzenposition",
                "einheit": "m",
                "min": -2,
                "max": 2,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 1.5,
                "zielBis": 1.5,
                "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "rohr",
                "label": "Fallrohrlänge im Modell",
                "einheit": "m",
                "min": 1,
                "max": 4,
                "schritt": 0.5,
                "start": 1,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Das Rohr erreicht die eingezeichnete Anschlussmarke.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum muss das Fallrohr zur Anschlussmarke passen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Der Wasserweg endet nicht unter dem Stutzen. Rohrlage und Länge müssen den geplanten weiteren Anschluss erreichen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Wasser den vorgesehenen Anschluss erreicht",
                  "Damit Wasser neben der Wand frei versickert",
                  "Damit die Rinne keine Halter mehr braucht"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Stutzenlage finden",
                "erklaerung": ""
              },
              {
                "titel": "Rohr verschieben",
                "erklaerung": ""
              },
              {
                "titel": "Anschlusslänge einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Durchgehenden Wasserweg prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Der Wasserweg endet nicht unter dem Stutzen. Rohrlage und Länge müssen den geplanten weiteren Anschluss erreichen."
          },
          {
            "id": "lf07-praxis-2-b",
            "art": "praxis",
            "titel": "Fallrohr unter dem Stutzen ausrichten",
            "auftrag": "Verschiebe den Stutzen und verlängere das Fallrohr bis zur eingezeichneten Anschlussmarke.",
            "gegeben": [
              "Die linke Bezugskante liegt bei x = −3 m. Von dort sind es 1,5 m bis zur Stutzenachse. Rohrbeginn: Höhe 3,5 m; Anschluss: Höhe 0,5 m. Ermittle die x-Position und die senkrechte Rohrstrecke ohne Formstückzuschläge."
            ],
            "hinweis": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr.",
            "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr. Das Rohr erreicht die eingezeichnete Anschlussmarke.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "stutzen",
                "label": "Stutzenposition",
                "einheit": "m",
                "min": -2,
                "max": 2,
                "schritt": 0.5,
                "start": 0,
                "zielVon": -1.5,
                "zielBis": -1.5,
                "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "rohr",
                "label": "Fallrohrlänge im Modell",
                "einheit": "m",
                "min": 1,
                "max": 4,
                "schritt": 0.5,
                "start": 1,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Das Rohr erreicht die eingezeichnete Anschlussmarke.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum muss das Fallrohr zur Anschlussmarke passen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Der Wasserweg endet nicht unter dem Stutzen. Rohrlage und Länge müssen den geplanten weiteren Anschluss erreichen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit die Rinne keine Halter mehr braucht",
                  "Damit Wasser den vorgesehenen Anschluss erreicht",
                  "Damit Wasser neben der Wand frei versickert"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Stutzenlage finden",
                "erklaerung": ""
              },
              {
                "titel": "Rohr verschieben",
                "erklaerung": ""
              },
              {
                "titel": "Anschlusslänge einstellen",
                "erklaerung": ""
              },
              {
                "titel": "Durchgehenden Wasserweg prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Der Wasserweg endet nicht unter dem Stutzen. Rohrlage und Länge müssen den geplanten weiteren Anschluss erreichen."
          }
        ]
      },
      {
        "id": "lf07-praxis-3",
        "titel": "Entwässerung am Übungsdach montieren",
        "lernziel": "Du unterscheidest Montagefolge, tragende Teile und Wasserweg.",
        "einheitId": "lf07-k01-e01",
        "varianten": [
          {
            "id": "lf07-praxis-3-a",
            "art": "praxis",
            "titel": "Entwässerung am Übungsdach montieren",
            "auftrag": "Ordne die Bauteile am Materialplatz. Spiele deine Montage ab und prüfe den Übergang vom Dach bis zum Anschluss.",
            "gegeben": [
              "Das Übungsdach und seine Traufkante stehen. Auf dem Materialplatz liegen Rinnenhalter, eine vorbereitete Rinne mit Öffnung, ein Ablaufstutzen sowie Fallrohr und Schellen. Baue daraus einen getragenen und durchgängig verbundenen Wasserweg. Dieses Steckmodell verbindet den Stutzen an der bereits eingelegten Rinne."
            ],
            "hinweis": "Unterscheide zuerst Befestigungen und wasserführende Bauteile. Was trägt die Rinne? Was braucht eine Rinnenöffnung?",
            "erklaerung": "In diesem festgelegten Steckmodell: Rinnenhalter → vorbereitete Rinne → Stutzen → Fallrohr mit Schellen. Die Dachfläche ist bereits vorhanden. Der Stutzen ist kein Halter.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "montage",
                "label": "Deine Montagefolge",
                "einheit": "",
                "min": 0,
                "max": 9999,
                "schritt": 1,
                "start": 0,
                "zielVon": 1234,
                "zielBis": 1234,
                "erklaerung": "In diesem festgelegten Steckmodell: Rinnenhalter → vorbereitete Rinne → Stutzen → Fallrohr mit Schellen. Die Dachfläche ist bereits vorhanden. Der Stutzen ist kein Halter.",
                "steuerung": "folge",
                "spalten": 1,
                "optionen": [
                  "Rinnenhalter",
                  "Vorbereitete Rinne",
                  "Ablaufstutzen",
                  "Fallrohr mit Schellen"
                ]
              },
              {
                "id": "begruendung",
                "label": "Was unterscheidet Wasserweg und Montagefolge?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Dachfläche, Rinne, Stutzen und Fallrohr beschreiben die Stationen des ablaufenden Wassers. Halter und Schellen sind Befestigungen. Die Montage folgt einem festgelegten Systemablauf.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der Wasserweg ist immer die vollständige Montageanleitung",
                  "Rinnenhalter und Ablaufstutzen sind dasselbe Bauteil",
                  "Der Wasserweg beschreibt den Fluss; Halter und Montagevorbereitung gehören zusätzlich zum Einbau"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Erstes Bauteil montieren",
                "erklaerung": ""
              },
              {
                "titel": "Verbindung aufbauen",
                "erklaerung": ""
              },
              {
                "titel": "Auslauf verbinden",
                "erklaerung": ""
              },
              {
                "titel": "Rohr und Wasserweg prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Dachfläche, Rinne, Stutzen und Fallrohr beschreiben die Stationen des ablaufenden Wassers. Halter und Schellen sind Befestigungen. Die Montage folgt einem festgelegten Systemablauf. In diesem Steckmodell: Halter ausrichten, vorbereitete Rinne einlegen, Stutzen an ihrer Öffnung verbinden und das Rohr mit Schellen befestigen. Andere Systeme können eine andere Vorbereitung verlangen."
          },
          {
            "id": "lf07-praxis-3-b",
            "art": "praxis",
            "titel": "Entwässerung am Übungsdach montieren",
            "auftrag": "Ordne die Bauteile am Materialplatz. Spiele deine Montage ab und prüfe den Übergang vom Dach bis zum Anschluss.",
            "gegeben": [
              "Das Übungsdach und seine Traufkante stehen. Auf dem Materialplatz liegen Rinnenhalter, eine vorbereitete Rinne mit Öffnung, ein Ablaufstutzen sowie Fallrohr und Schellen. Baue daraus einen getragenen und durchgängig verbundenen Wasserweg. Dieses Steckmodell verbindet den Stutzen an der bereits eingelegten Rinne."
            ],
            "hinweis": "Unterscheide zuerst Befestigungen und wasserführende Bauteile. Was trägt die Rinne? Was braucht eine Rinnenöffnung?",
            "erklaerung": "In diesem festgelegten Steckmodell: Rinnenhalter → vorbereitete Rinne → Stutzen → Fallrohr mit Schellen. Die Dachfläche ist bereits vorhanden. Der Stutzen ist kein Halter.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "montage",
                "label": "Deine Montagefolge",
                "einheit": "",
                "min": 0,
                "max": 9999,
                "schritt": 1,
                "start": 0,
                "zielVon": 1234,
                "zielBis": 1234,
                "erklaerung": "In diesem festgelegten Steckmodell: Rinnenhalter → vorbereitete Rinne → Stutzen → Fallrohr mit Schellen. Die Dachfläche ist bereits vorhanden. Der Stutzen ist kein Halter.",
                "steuerung": "folge",
                "spalten": 1,
                "optionen": [
                  "Rinnenhalter",
                  "Vorbereitete Rinne",
                  "Ablaufstutzen",
                  "Fallrohr mit Schellen"
                ]
              },
              {
                "id": "begruendung",
                "label": "Was unterscheidet Wasserweg und Montagefolge?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Dachfläche, Rinne, Stutzen und Fallrohr beschreiben die Stationen des ablaufenden Wassers. Halter und Schellen sind Befestigungen. Die Montage folgt einem festgelegten Systemablauf.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der Wasserweg beschreibt den Fluss; Halter und Montagevorbereitung gehören zusätzlich zum Einbau",
                  "Der Wasserweg ist immer die vollständige Montageanleitung",
                  "Rinnenhalter und Ablaufstutzen sind dasselbe Bauteil"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Erstes Bauteil montieren",
                "erklaerung": ""
              },
              {
                "titel": "Verbindung aufbauen",
                "erklaerung": ""
              },
              {
                "titel": "Auslauf verbinden",
                "erklaerung": ""
              },
              {
                "titel": "Rohr und Wasserweg prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Dachfläche, Rinne, Stutzen und Fallrohr beschreiben die Stationen des ablaufenden Wassers. Halter und Schellen sind Befestigungen. Die Montage folgt einem festgelegten Systemablauf. In diesem Steckmodell: Halter ausrichten, vorbereitete Rinne einlegen, Stutzen an ihrer Öffnung verbinden und das Rohr mit Schellen befestigen. Andere Systeme können eine andere Vorbereitung verlangen."
          }
        ]
      }
    ]
  },
  {
    "id": "lf08-praxis",
    "version": 4,
    "lfId": "lf08",
    "art": "praxis",
    "titel": "Dämmung und Luftdichtheit im Dach",
    "kurz": "Dämmmatten einpassen · Luftdichte Ebene abkleben · Eigenes Dach im Schnitt prüfen",
    "lernziel": "Du füllst Sparrengefache, schließt Luftdichtheitsfugen und vergleichst die Wirkung verschiedener Dämmstärken.",
    "minuten": 15,
    "einheitIds": [
      "lf08-l01-e01",
      "lf08-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf08-praxis-1",
        "titel": "Sparrengefache dämmen",
        "lernziel": "Du übst den Arbeitsschritt „Sparrengefache dämmen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf08-l01-e01",
        "varianten": [
          {
            "id": "lf08-praxis-1-a",
            "art": "praxis",
            "titel": "Sparrengefache dämmen",
            "auftrag": "Ziehe eine Matte am Plus in ein freies Gefach. Du kannst jedes Feld auch antippen. Prüfe, welche Lücken im Wärmetest auffallen.",
            "gegeben": [
              "Im vereinbarten Beispielaufbau werden alle sechs Gefache ohne ungeplante Lücken gedämmt."
            ],
            "hinweis": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen.",
            "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf08",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "daemmung",
                "label": "Gefache dämmen",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Ein fehlendes Stück kann den Wärmestrom örtlich erhöhen. Prüfe alle sechs Bereiche des Modells.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was kann eine ungeplante Lücke in der Dämmebene bewirken?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Dämmung begrenzt den Wärmestrom. Unterbrechungen verändern die örtliche Wärmedämmung.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Örtlich kann mehr Wärme abfließen",
                  "Die Lücke verbessert immer die Dämmung",
                  "Die Lücke ersetzt die Luftdichtheitsschicht"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Offene Gefache ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Dämmstoff einsetzen",
                "erklaerung": ""
              },
              {
                "titel": "Lücken erkennen",
                "erklaerung": ""
              },
              {
                "titel": "Wärmewege vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Dämmung begrenzt den Wärmestrom. Unterbrechungen verändern die örtliche Wärmedämmung."
          },
          {
            "id": "lf08-praxis-1-b",
            "art": "praxis",
            "titel": "Sparrengefache dämmen",
            "auftrag": "Ziehe eine Matte am Plus in ein freies Gefach. Du kannst jedes Feld auch antippen. Prüfe, welche Lücken im Wärmetest auffallen.",
            "gegeben": [
              "Im vereinbarten Beispielaufbau werden alle sechs Gefache ohne ungeplante Lücken gedämmt."
            ],
            "hinweis": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen.",
            "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf08",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "daemmung",
                "label": "Gefache dämmen",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Ein fehlendes Stück kann den Wärmestrom örtlich erhöhen. Prüfe alle sechs Bereiche des Modells.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was kann eine ungeplante Lücke in der Dämmebene bewirken?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Dämmung begrenzt den Wärmestrom. Unterbrechungen verändern die örtliche Wärmedämmung.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die Lücke ersetzt die Luftdichtheitsschicht",
                  "Örtlich kann mehr Wärme abfließen",
                  "Die Lücke verbessert immer die Dämmung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Offene Gefache ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Dämmstoff einsetzen",
                "erklaerung": ""
              },
              {
                "titel": "Lücken erkennen",
                "erklaerung": ""
              },
              {
                "titel": "Wärmewege vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Dämmung begrenzt den Wärmestrom. Unterbrechungen verändern die örtliche Wärmedämmung."
          }
        ]
      },
      {
        "id": "lf08-praxis-2",
        "titel": "Luftdichtheitsfugen schließen",
        "lernziel": "Du übst den Arbeitsschritt „Luftdichtheitsfugen schließen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf08-l04-e01",
        "varianten": [
          {
            "id": "lf08-praxis-2-a",
            "art": "praxis",
            "titel": "Luftdichtheitsfugen schließen",
            "auftrag": "Führe die Rolle am Plus längs einer Fuge. Prüfe danach mit dem Lufttest, an welchen Abschnitten die Ebene noch offen ist. Die Dämmung aus Auftrag 1 bleibt im Dach.",
            "gegeben": [
              "Du blickst von der Raumseite auf eine eigene Luftdichtheitsebene. Die vier Fugen werden je in drei Abschnitten geprüft. Im Modell herrscht innen ein höherer Luftdruck als außen."
            ],
            "hinweis": "Pro Fuge gehören drei Abschnitte zusammen. Ziehe ohne Unterbrechung von einem Ende zum anderen. Die nummerierten Felder lassen sich einzeln ein- und ausschalten.",
            "erklaerung": "Luft kann bei Druckunterschieden durch eine offene Fuge strömen, auch wenn dahinter Dämmstoff liegt. Eine geschlossene Fuge ersetzt ihrerseits keinen fehlenden Dämmstoff.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf08",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "luftdicht",
                "label": "Fugen abkleben",
                "einheit": "Felder",
                "min": 0,
                "max": 4095,
                "schritt": 1,
                "start": 0,
                "zielVon": 4095,
                "zielBis": 4095,
                "erklaerung": "Prüfe bei jeder der vier Fugen den oberen, mittleren und unteren Abschnitt. Die dritte Reihe liegt an der unteren Kante.",
                "steuerung": "maske",
                "spalten": 4
              },
              {
                "id": "begruendung",
                "label": "Warum genügt das Einlegen von Dämmstoff nicht zur Luftdichtheit?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Dämmung und Luftdichtheit haben verschiedene Aufgaben. Die Luftdichtheitsebene braucht durchgängige Anschlüsse.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil Dämmung jede Fuge automatisch luftdicht verklebt",
                  "Weil Luftdichtheit nur von der Ziegelfarbe abhängt",
                  "Weil Anschlüsse der Luftdichtheitsschicht zusätzlich geschlossen sein müssen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Raumseitige Ebene ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Luftwege sichtbar machen",
                "erklaerung": ""
              },
              {
                "titel": "Fugen abkleben",
                "erklaerung": ""
              },
              {
                "titel": "Luftwege erneut vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Dämmung und Luftdichtheit haben verschiedene Aufgaben. Die Luftdichtheitsebene braucht durchgängige Anschlüsse."
          },
          {
            "id": "lf08-praxis-2-b",
            "art": "praxis",
            "titel": "Luftdichtheitsfugen schließen",
            "auftrag": "Führe die Rolle am Plus längs einer Fuge. Prüfe danach mit dem Lufttest, an welchen Abschnitten die Ebene noch offen ist. Die Dämmung aus Auftrag 1 bleibt im Dach.",
            "gegeben": [
              "Du blickst von der Raumseite auf eine eigene Luftdichtheitsebene. Die vier Fugen werden je in drei Abschnitten geprüft. Im Modell herrscht innen ein höherer Luftdruck als außen."
            ],
            "hinweis": "Pro Fuge gehören drei Abschnitte zusammen. Ziehe ohne Unterbrechung von einem Ende zum anderen. Die nummerierten Felder lassen sich einzeln ein- und ausschalten.",
            "erklaerung": "Luft kann bei Druckunterschieden durch eine offene Fuge strömen, auch wenn dahinter Dämmstoff liegt. Eine geschlossene Fuge ersetzt ihrerseits keinen fehlenden Dämmstoff.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf08",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "luftdicht",
                "label": "Fugen abkleben",
                "einheit": "Felder",
                "min": 0,
                "max": 4095,
                "schritt": 1,
                "start": 0,
                "zielVon": 4095,
                "zielBis": 4095,
                "erklaerung": "Prüfe bei jeder der vier Fugen den oberen, mittleren und unteren Abschnitt. Die dritte Reihe liegt an der unteren Kante.",
                "steuerung": "maske",
                "spalten": 4
              },
              {
                "id": "begruendung",
                "label": "Warum genügt das Einlegen von Dämmstoff nicht zur Luftdichtheit?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Dämmung und Luftdichtheit haben verschiedene Aufgaben. Die Luftdichtheitsebene braucht durchgängige Anschlüsse.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil Anschlüsse der Luftdichtheitsschicht zusätzlich geschlossen sein müssen",
                  "Weil Dämmung jede Fuge automatisch luftdicht verklebt",
                  "Weil Luftdichtheit nur von der Ziegelfarbe abhängt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Raumseitige Ebene ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Luftwege sichtbar machen",
                "erklaerung": ""
              },
              {
                "titel": "Fugen abkleben",
                "erklaerung": ""
              },
              {
                "titel": "Luftwege erneut vergleichen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Dämmung und Luftdichtheit haben verschiedene Aufgaben. Die Luftdichtheitsebene braucht durchgängige Anschlüsse."
          }
        ]
      },
      {
        "id": "lf08-praxis-3",
        "titel": "Dämmstärke im Schnitt verändern",
        "lernziel": "Du übst den Arbeitsschritt „Dämmstärke im Schnitt verändern“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf08-l01-e01",
        "varianten": [
          {
            "id": "lf08-praxis-3-a",
            "art": "praxis",
            "titel": "Dämmstärke im Schnitt verändern",
            "auftrag": "Verschiebe die Messmarke am Schnitt auf die berechnete Dicke. Vergleiche den Rechenwert der ungestörten Schicht mit den offenen Stellen in deinem Dach.",
            "gegeben": [
              "Gesamte Modellhöhe im Schnitt: 22 cm; davon entfallen 4 cm auf die hier nicht gerechnete Hilfsebene. Bestimme die Dämmstärke. Für den vereinfachten U-Wert gelten λ = 0,035 W/(m·K) und Rsi + Rse = 0,17 m²K/W."
            ],
            "hinweis": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "modellgrenze": "Eindimensionales Schulmodell einer homogenen Dämmschicht. Der angezeigte U-Wert gilt nur für diese Rechenschicht mit den vorgegebenen Übergangswiderständen. Holzanteile, Fehlstellen und Luftströmungen werden nicht eingerechnet. Kein Nachweis des gesamten Dachs.",
            "modell": "lf08",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "daemmstaerke",
                "label": "Dämmstoffdicke",
                "einheit": "cm",
                "min": 6,
                "max": 30,
                "schritt": 1,
                "start": 8,
                "zielVon": 18,
                "zielBis": 18,
                "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was passiert im vereinfachten Modell bei mehr Dämmstärke und gleicher Wärmeleitfähigkeit?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Der Wärmewiderstand des Dämmstoffs ist d/λ. Mehr Dicke erhöht diesen Widerstand.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der U-Wert ist unabhängig von der Dicke",
                  "Der U-Wert sinkt",
                  "Der U-Wert steigt immer"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Aufbau im Schnitt ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Dämmstärke verändern",
                "erklaerung": ""
              },
              {
                "titel": "Wärmestrom vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Modell-U-Wert ablesen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Der Wärmewiderstand des Dämmstoffs ist d/λ. Mehr Dicke erhöht diesen Widerstand."
          },
          {
            "id": "lf08-praxis-3-b",
            "art": "praxis",
            "titel": "Dämmstärke im Schnitt verändern",
            "auftrag": "Verschiebe die Messmarke am Schnitt auf die berechnete Dicke. Vergleiche den Rechenwert der ungestörten Schicht mit den offenen Stellen in deinem Dach.",
            "gegeben": [
              "Gesamte Modellhöhe im Schnitt: 24 cm; davon entfallen 4 cm auf die hier nicht gerechnete Hilfsebene. Bestimme die Dämmstärke. Für den vereinfachten U-Wert gelten λ = 0,035 W/(m·K) und Rsi + Rse = 0,17 m²K/W."
            ],
            "hinweis": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "modellgrenze": "Eindimensionales Schulmodell einer homogenen Dämmschicht. Der angezeigte U-Wert gilt nur für diese Rechenschicht mit den vorgegebenen Übergangswiderständen. Holzanteile, Fehlstellen und Luftströmungen werden nicht eingerechnet. Kein Nachweis des gesamten Dachs.",
            "modell": "lf08",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "daemmstaerke",
                "label": "Dämmstoffdicke",
                "einheit": "cm",
                "min": 6,
                "max": 30,
                "schritt": 1,
                "start": 8,
                "zielVon": 20,
                "zielBis": 20,
                "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was passiert im vereinfachten Modell bei mehr Dämmstärke und gleicher Wärmeleitfähigkeit?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Der Wärmewiderstand des Dämmstoffs ist d/λ. Mehr Dicke erhöht diesen Widerstand.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der U-Wert steigt immer",
                  "Der U-Wert ist unabhängig von der Dicke",
                  "Der U-Wert sinkt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Aufbau im Schnitt ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Dämmstärke verändern",
                "erklaerung": ""
              },
              {
                "titel": "Wärmestrom vergleichen",
                "erklaerung": ""
              },
              {
                "titel": "Modell-U-Wert ablesen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Der Wärmewiderstand des Dämmstoffs ist d/λ. Mehr Dicke erhöht diesen Widerstand."
          }
        ]
      }
    ]
  },
  {
    "id": "lf09-praxis",
    "version": 4,
    "lfId": "lf09",
    "art": "praxis",
    "titel": "Schiefer decken und richtig befestigen",
    "kurz": "Seitendeckung wechseln · Gebinde nach Plan drehen · Befestigung auf der Schablone setzen",
    "lernziel": "Du veränderst Deckrichtung und Gebindesteigung und setzt eine Befestigung im geschützten Bereich.",
    "minuten": 15,
    "einheitIds": [
      "lf09-l04-e01",
      "lf09-l18-e01",
      "lf09-l17-e01",
      "lf09-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf09-praxis-1",
        "titel": "Deckrichtung am Schieferfeld wählen",
        "lernziel": "Du übst den Arbeitsschritt „Deckrichtung am Schieferfeld wählen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf09-l04-e01",
        "varianten": [
          {
            "id": "lf09-praxis-1-a",
            "art": "praxis",
            "titel": "Deckrichtung am Schieferfeld wählen",
            "auftrag": "Tippe den Richtungspfeil an. Vergleiche an den Kanten, welcher Stein auf seinem Nachbarn liegt. Folge der Deckrichtung aus dem Plan.",
            "gegeben": [
              "Der Deckplan dieses Schulmodells verlangt die Richtung nach rechts."
            ],
            "hinweis": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "modellgrenze": "Vereinfachte Übung an einem rechteckigen Deckschema. Richtung, Winkel und die normierte Lage eines einzelnen Punkts stammen aus dem Schulplan. Die Überdeckung im Modell ist keine Vorgabe für eine reale Deckart oder die Zahl und Lage der Befestiger.",
            "modell": "lf09",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "richtung",
                "label": "Deckrichtung: 1 rechts, −1 links",
                "einheit": "",
                "min": -1,
                "max": 1,
                "schritt": 2,
                "start": -1,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Deckrichtung ergibt sich hier aus dem Plan. Die folgende Platte liegt im Schulmodell jeweils auf dem Rand der vorigen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Woran orientierst du die Deckrichtung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Deckrichtung und Überdeckungen gehören zur gewählten Deckart und zum konkreten Deckschema.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Ausschließlich daran, mit welcher Hand du schreibst",
                  "An einer beliebigen Richtung ohne Bezug zum Anschluss",
                  "Am vorgegebenen Deckschema und seinen Überdeckungen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Deckplan ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Steine ausrichten",
                "erklaerung": ""
              },
              {
                "titel": "Seitliche Überdeckung prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Wasserweg verfolgen",
                "erklaerung": "Die blauen Tropfen folgen dem Gefälle zur unteren Kante. Die Verlegerichtung ist kein Pfeil für den Wasserlauf."
              }
            ],
            "verstehen": "Deckrichtung und Überdeckungen gehören zur gewählten Deckart und zum konkreten Deckschema."
          },
          {
            "id": "lf09-praxis-1-b",
            "art": "praxis",
            "titel": "Deckrichtung am Schieferfeld wählen",
            "auftrag": "Tippe den Richtungspfeil an. Vergleiche an den Kanten, welcher Stein auf seinem Nachbarn liegt. Folge der Deckrichtung aus dem Plan.",
            "gegeben": [
              "Der Deckplan dieses Schulmodells verlangt die Richtung nach links."
            ],
            "hinweis": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "modellgrenze": "Vereinfachte Übung an einem rechteckigen Deckschema. Richtung, Winkel und die normierte Lage eines einzelnen Punkts stammen aus dem Schulplan. Die Überdeckung im Modell ist keine Vorgabe für eine reale Deckart oder die Zahl und Lage der Befestiger.",
            "modell": "lf09",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "richtung",
                "label": "Deckrichtung: 1 rechts, −1 links",
                "einheit": "",
                "min": -1,
                "max": 1,
                "schritt": 2,
                "start": 1,
                "zielVon": -1,
                "zielBis": -1,
                "erklaerung": "Die Deckrichtung ergibt sich hier aus dem Plan. Die folgende Platte liegt im Schulmodell jeweils auf dem Rand der vorigen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Woran orientierst du die Deckrichtung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Deckrichtung und Überdeckungen gehören zur gewählten Deckart und zum konkreten Deckschema.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Am vorgegebenen Deckschema und seinen Überdeckungen",
                  "Ausschließlich daran, mit welcher Hand du schreibst",
                  "An einer beliebigen Richtung ohne Bezug zum Anschluss"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Deckplan ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Steine ausrichten",
                "erklaerung": ""
              },
              {
                "titel": "Seitliche Überdeckung prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Wasserweg verfolgen",
                "erklaerung": "Die blauen Tropfen folgen dem Gefälle zur unteren Kante. Die Verlegerichtung ist kein Pfeil für den Wasserlauf."
              }
            ],
            "verstehen": "Deckrichtung und Überdeckungen gehören zur gewählten Deckart und zum konkreten Deckschema."
          }
        ]
      },
      {
        "id": "lf09-praxis-2",
        "titel": "Gebindesteigung einstellen",
        "lernziel": "Du übst den Arbeitsschritt „Gebindesteigung einstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf09-l18-e01",
        "varianten": [
          {
            "id": "lf09-praxis-2-a",
            "art": "praxis",
            "titel": "Gebindesteigung einstellen",
            "auftrag": "Ziehe den Griff am Ende der gelben Linie. Die Bezugslinie des Plans liegt auf dem Tisch waagerecht. Stelle die Differenz der Planwinkel ein.",
            "gegeben": [
              "Die Bezugslinie im Deckplan steht bei 4°, die Gebindelinie bei 14°. Stelle die Winkeldifferenz ein."
            ],
            "hinweis": "Die helle Linie ist dein Nullpunkt. Ziehe den gelben Arm nach oben oder nutze die Pfeiltasten. Die Deckrichtung stammt aus Auftrag 1.",
            "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
            "modellgrenze": "Vereinfachte Übung an einem rechteckigen Deckschema. Richtung, Winkel und die normierte Lage eines einzelnen Punkts stammen aus dem Schulplan. Die Überdeckung im Modell ist keine Vorgabe für eine reale Deckart oder die Zahl und Lage der Befestiger.",
            "modell": "lf09",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "steigung",
                "label": "Gebindesteigung",
                "einheit": "°",
                "min": 0,
                "max": 25,
                "schritt": 1,
                "start": 0,
                "zielVon": 10,
                "zielBis": 10,
                "erklaerung": "Entscheidend ist der Unterschied beider Planwinkel. Die Werte gelten für dieses Rechenbeispiel.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum muss die Gebindesteigung zum Deckbild passen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Gebindesteigung beeinflusst den Verlauf der Reihen und ihre Anschlüsse. Sie wird im Zusammenhang mit der Deckart geplant.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil jede Deckart zwingend denselben Winkel hat",
                  "Damit Reihen und Anschlüsse zum vorgesehenen Schema passen",
                  "Damit alle Überdeckungen verschwinden"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezugslinie finden",
                "erklaerung": ""
              },
              {
                "titel": "Gebinde anheben",
                "erklaerung": ""
              },
              {
                "titel": "Reihenlinie verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Vorgegebenen Winkel kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Gebindesteigung beeinflusst den Verlauf der Reihen und ihre Anschlüsse. Sie wird im Zusammenhang mit der Deckart geplant."
          },
          {
            "id": "lf09-praxis-2-b",
            "art": "praxis",
            "titel": "Gebindesteigung einstellen",
            "auftrag": "Ziehe den Griff am Ende der gelben Linie. Die Bezugslinie des Plans liegt auf dem Tisch waagerecht. Stelle die Differenz der Planwinkel ein.",
            "gegeben": [
              "Die Bezugslinie im Deckplan steht bei 4°, die Gebindelinie bei 19°. Stelle die Winkeldifferenz ein."
            ],
            "hinweis": "Die helle Linie ist dein Nullpunkt. Ziehe den gelben Arm nach oben oder nutze die Pfeiltasten. Die Deckrichtung stammt aus Auftrag 1.",
            "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
            "modellgrenze": "Vereinfachte Übung an einem rechteckigen Deckschema. Richtung, Winkel und die normierte Lage eines einzelnen Punkts stammen aus dem Schulplan. Die Überdeckung im Modell ist keine Vorgabe für eine reale Deckart oder die Zahl und Lage der Befestiger.",
            "modell": "lf09",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "steigung",
                "label": "Gebindesteigung",
                "einheit": "°",
                "min": 0,
                "max": 25,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Entscheidend ist der Unterschied beider Planwinkel. Die Werte gelten für dieses Rechenbeispiel.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum muss die Gebindesteigung zum Deckbild passen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Gebindesteigung beeinflusst den Verlauf der Reihen und ihre Anschlüsse. Sie wird im Zusammenhang mit der Deckart geplant.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit alle Überdeckungen verschwinden",
                  "Weil jede Deckart zwingend denselben Winkel hat",
                  "Damit Reihen und Anschlüsse zum vorgesehenen Schema passen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bezugslinie finden",
                "erklaerung": ""
              },
              {
                "titel": "Gebinde anheben",
                "erklaerung": ""
              },
              {
                "titel": "Reihenlinie verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Vorgegebenen Winkel kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Gebindesteigung beeinflusst den Verlauf der Reihen und ihre Anschlüsse. Sie wird im Zusammenhang mit der Deckart geplant."
          }
        ]
      },
      {
        "id": "lf09-praxis-3",
        "titel": "Befestigungspunkt im geschützten Bereich setzen",
        "lernziel": "Du übst den Arbeitsschritt „Befestigungspunkt im geschützten Bereich setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf09-l17-e01",
        "varianten": [
          {
            "id": "lf09-praxis-3-a",
            "art": "praxis",
            "titel": "Befestigungspunkt im geschützten Bereich setzen",
            "auftrag": "Ziehe die Markierung auf dem vergrößerten Stein an die Planposition. Beachte die mitgedrehten Achsen. Prüfe mit der Deckschablone, ob die nächste Lage den Punkt schützt.",
            "gegeben": [
              "Die Schablone misst 100 Teile in beiden Richtungen. Der Befestigungspunkt liegt 65 Teile vom rechten Rand und 25 Teile von oben. Bestimme x von links und y von unten."
            ],
            "hinweis": "Die Skala zählt von der linken unteren Ecke aus. Ziehe die Abstände von rechts und von oben jeweils von 100 ab.",
            "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke. Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen.",
            "modellgrenze": "Vereinfachte Übung an einem rechteckigen Deckschema. Richtung, Winkel und die normierte Lage eines einzelnen Punkts stammen aus dem Schulplan. Die Überdeckung im Modell ist keine Vorgabe für eine reale Deckart oder die Zahl und Lage der Befestiger.",
            "modell": "lf09",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "nagelx",
                "label": "Befestigung x",
                "einheit": "%",
                "min": 15,
                "max": 85,
                "schritt": 5,
                "start": 50,
                "zielVon": 35,
                "zielBis": 35,
                "erklaerung": "Die x-Koordinate wird von links gemessen. Die Vorgabe von rechts musst du umrechnen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "nagely",
                "label": "Befestigung y",
                "einheit": "%",
                "min": 15,
                "max": 90,
                "schritt": 5,
                "start": 30,
                "zielVon": 75,
                "zielBis": 75,
                "erklaerung": "Die y-Koordinate wird von unten gemessen. Ein Punkt unter der Überdeckung kann trotzdem vom Planmaß abweichen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was muss beim Befestigungspunkt zusätzlich zur Position passen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Ein Befestigungspunkt muss zur Deckart, zum Untergrund und zum geschützten Bereich des Details passen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der vorgesehene Untergrund und der Schutz durch den Aufbau",
                  "Nur eine auffällige Farbe",
                  "Ein beliebiges Loch ganz am freien Rand"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Einzelstein ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Schablone auflegen",
                "erklaerung": ""
              },
              {
                "titel": "Befestigungspunkt setzen",
                "erklaerung": ""
              },
              {
                "titel": "Überdeckung darüber zeigen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Ein Befestigungspunkt muss zur Deckart, zum Untergrund und zum geschützten Bereich des Details passen."
          },
          {
            "id": "lf09-praxis-3-b",
            "art": "praxis",
            "titel": "Befestigungspunkt im geschützten Bereich setzen",
            "auftrag": "Ziehe die Markierung auf dem vergrößerten Stein an die Planposition. Beachte die mitgedrehten Achsen. Prüfe mit der Deckschablone, ob die nächste Lage den Punkt schützt.",
            "gegeben": [
              "Die Schablone misst 100 Teile in beiden Richtungen. Der Befestigungspunkt liegt 35 Teile vom rechten Rand und 25 Teile von oben. Bestimme x von links und y von unten."
            ],
            "hinweis": "Die Skala zählt von der linken unteren Ecke aus. Ziehe die Abstände von rechts und von oben jeweils von 100 ab.",
            "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke. Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen.",
            "modellgrenze": "Vereinfachte Übung an einem rechteckigen Deckschema. Richtung, Winkel und die normierte Lage eines einzelnen Punkts stammen aus dem Schulplan. Die Überdeckung im Modell ist keine Vorgabe für eine reale Deckart oder die Zahl und Lage der Befestiger.",
            "modell": "lf09",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "nagelx",
                "label": "Befestigung x",
                "einheit": "%",
                "min": 15,
                "max": 85,
                "schritt": 5,
                "start": 50,
                "zielVon": 65,
                "zielBis": 65,
                "erklaerung": "Die x-Koordinate wird von links gemessen. Die Vorgabe von rechts musst du umrechnen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "nagely",
                "label": "Befestigung y",
                "einheit": "%",
                "min": 15,
                "max": 90,
                "schritt": 5,
                "start": 30,
                "zielVon": 75,
                "zielBis": 75,
                "erklaerung": "Die y-Koordinate wird von unten gemessen. Ein Punkt unter der Überdeckung kann trotzdem vom Planmaß abweichen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was muss beim Befestigungspunkt zusätzlich zur Position passen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Ein Befestigungspunkt muss zur Deckart, zum Untergrund und zum geschützten Bereich des Details passen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Ein beliebiges Loch ganz am freien Rand",
                  "Der vorgesehene Untergrund und der Schutz durch den Aufbau",
                  "Nur eine auffällige Farbe"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Einzelstein ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Schablone auflegen",
                "erklaerung": ""
              },
              {
                "titel": "Befestigungspunkt setzen",
                "erklaerung": ""
              },
              {
                "titel": "Überdeckung darüber zeigen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Ein Befestigungspunkt muss zur Deckart, zum Untergrund und zum geschützten Bereich des Details passen."
          }
        ]
      }
    ]
  },
  {
    "id": "lf10-praxis",
    "version": 4,
    "lfId": "lf10",
    "art": "praxis",
    "titel": "Flüssigabdichtung wirklich auftragen",
    "kurz": "Grund vorbereiten · Vlies über die Ecke rollen · Blasen und trockene Stellen am Anschluss prüfen",
    "lernziel": "Du bereitest einen Anschlussgrund vor, bettest Vlies in Harz ein und beseitigst trockene Stellen und Blasen.",
    "minuten": 15,
    "einheitIds": [
      "lf10-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf10-praxis-1",
        "titel": "Anschlussgrund vorbereiten",
        "lernziel": "Du übst den Arbeitsschritt „Anschlussgrund vorbereiten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf10-l11-e01",
        "varianten": [
          {
            "id": "lf10-praxis-1-a",
            "art": "praxis",
            "titel": "Anschlussgrund vorbereiten",
            "auftrag": "Bereite die beiden Stellen an der Wand und die beiden Stellen auf der Fläche vor. Tippe die dunklen Markierungen an.",
            "gegeben": [
              "Das gewählte Schuldetail verlangt einen geeigneten, vorbereiteten Untergrund vor dem Harzauftrag."
            ],
            "hinweis": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System.",
            "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf10",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "grund",
                "label": "Untergrund vorbereiten",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum wird der Untergrund vor der Flüssigabdichtung geprüft?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Haftung und Verträglichkeit hängen vom Untergrund und dem vollständigen gewählten System ab.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil das Vlies jede ungeeignete Grundierung ersetzt",
                  "Weil Eignung, Zustand und Vorbereitung für die Haftung wichtig sind",
                  "Weil Flüssigkunststoff auf jedem Schmutz gleich haftet"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Anschlussgrund ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Ungeeignete Stellen erkennen",
                "erklaerung": ""
              },
              {
                "titel": "Untergrund vorbereiten",
                "erklaerung": ""
              },
              {
                "titel": "Vorlage erst auf geeignetem Grund zeigen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Haftung und Verträglichkeit hängen vom Untergrund und dem vollständigen gewählten System ab."
          },
          {
            "id": "lf10-praxis-1-b",
            "art": "praxis",
            "titel": "Anschlussgrund vorbereiten",
            "auftrag": "Bereite die beiden Stellen an der Wand und die beiden Stellen auf der Fläche vor. Tippe die dunklen Markierungen an.",
            "gegeben": [
              "Das gewählte Schuldetail verlangt einen geeigneten, vorbereiteten Untergrund vor dem Harzauftrag."
            ],
            "hinweis": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System.",
            "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf10",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "grund",
                "label": "Untergrund vorbereiten",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum wird der Untergrund vor der Flüssigabdichtung geprüft?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Haftung und Verträglichkeit hängen vom Untergrund und dem vollständigen gewählten System ab.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil Flüssigkunststoff auf jedem Schmutz gleich haftet",
                  "Weil das Vlies jede ungeeignete Grundierung ersetzt",
                  "Weil Eignung, Zustand und Vorbereitung für die Haftung wichtig sind"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Anschlussgrund ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Ungeeignete Stellen erkennen",
                "erklaerung": ""
              },
              {
                "titel": "Untergrund vorbereiten",
                "erklaerung": ""
              },
              {
                "titel": "Vorlage erst auf geeignetem Grund zeigen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Haftung und Verträglichkeit hängen vom Untergrund und dem vollständigen gewählten System ab."
          }
        ]
      },
      {
        "id": "lf10-praxis-2",
        "titel": "Vlies auslegen und mit Harz sättigen",
        "lernziel": "Du übst den Arbeitsschritt „Vlies auslegen und mit Harz sättigen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf10-l11-e01",
        "varianten": [
          {
            "id": "lf10-praxis-2-a",
            "art": "praxis",
            "titel": "Vlies auslegen und mit Harz sättigen",
            "auftrag": "Passe die Vliesbreite an die gelben Randlinien an. Ziehe den Roller vom Griff aus über Wand und Fläche. Helle Felder sind noch trocken.",
            "gegeben": [
              "Die Schablone verlangt 100 % der eingezeichneten Modellfläche. Alle sechs Vliesbereiche werden systemgerecht eingebettet."
            ],
            "hinweis": "Das Vlies deckt die festgelegte Schablone passend ab.",
            "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab. Alle dargestellten Vliesbereiche sind eingebettet; trockene Stellen bleiben im Modell erkennbar.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf10",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "vlies",
                "label": "Abdeckung der Schablonenfläche",
                "einheit": "%",
                "min": 60,
                "max": 120,
                "schritt": 5,
                "start": 70,
                "zielVon": 100,
                "zielBis": 100,
                "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "harz",
                "label": "Vliesbereiche mit Harz bearbeiten",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Alle dargestellten Vliesbereiche sind eingebettet; trockene Stellen bleiben im Modell erkennbar.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "vorbereitung",
                "label": "Grund aus Auftrag 1",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Prüfe alle vier markierten Stellen in Auftrag 1. Eine Decklage behebt keinen ungeeigneten Untergrund.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Wie muss das Vlies im hier beschriebenen System eingebettet sein?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Einlage wird nach Systemvorgabe in das Material eingebettet. Trockene oder unbenetzte Stellen erfüllen diese Funktion nicht.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Vollständig und ohne trockene Stellen eingebettet",
                  "Nur lose auf die fertige Oberfläche gelegt",
                  "Nur an den vier Ecken benetzt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Harzvorlage darstellen",
                "erklaerung": ""
              },
              {
                "titel": "Vlies auslegen",
                "erklaerung": ""
              },
              {
                "titel": "Mit dem Roller einbetten",
                "erklaerung": ""
              },
              {
                "titel": "Trockene Stellen kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Einlage wird nach Systemvorgabe in das Material eingebettet. Trockene oder unbenetzte Stellen erfüllen diese Funktion nicht."
          },
          {
            "id": "lf10-praxis-2-b",
            "art": "praxis",
            "titel": "Vlies auslegen und mit Harz sättigen",
            "auftrag": "Passe die Vliesbreite an die gelben Randlinien an. Ziehe den Roller vom Griff aus über Wand und Fläche. Helle Felder sind noch trocken.",
            "gegeben": [
              "Die Schablone verlangt 100 % der eingezeichneten Modellfläche. Alle sechs Vliesbereiche werden systemgerecht eingebettet."
            ],
            "hinweis": "Das Vlies deckt die festgelegte Schablone passend ab.",
            "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab. Alle dargestellten Vliesbereiche sind eingebettet; trockene Stellen bleiben im Modell erkennbar.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf10",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "vlies",
                "label": "Abdeckung der Schablonenfläche",
                "einheit": "%",
                "min": 60,
                "max": 120,
                "schritt": 5,
                "start": 110,
                "zielVon": 100,
                "zielBis": 100,
                "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "harz",
                "label": "Vliesbereiche mit Harz bearbeiten",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Alle dargestellten Vliesbereiche sind eingebettet; trockene Stellen bleiben im Modell erkennbar.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "vorbereitung",
                "label": "Grund aus Auftrag 1",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Prüfe alle vier markierten Stellen in Auftrag 1. Eine Decklage behebt keinen ungeeigneten Untergrund.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Wie muss das Vlies im hier beschriebenen System eingebettet sein?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Einlage wird nach Systemvorgabe in das Material eingebettet. Trockene oder unbenetzte Stellen erfüllen diese Funktion nicht.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Nur an den vier Ecken benetzt",
                  "Vollständig und ohne trockene Stellen eingebettet",
                  "Nur lose auf die fertige Oberfläche gelegt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Harzvorlage darstellen",
                "erklaerung": ""
              },
              {
                "titel": "Vlies auslegen",
                "erklaerung": ""
              },
              {
                "titel": "Mit dem Roller einbetten",
                "erklaerung": ""
              },
              {
                "titel": "Trockene Stellen kontrollieren",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Einlage wird nach Systemvorgabe in das Material eingebettet. Trockene oder unbenetzte Stellen erfüllen diese Funktion nicht."
          }
        ]
      },
      {
        "id": "lf10-praxis-3",
        "titel": "Blasen und trockene Decklage verbessern",
        "lernziel": "Du übst den Arbeitsschritt „Blasen und trockene Decklage verbessern“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf10-l11-e01",
        "varianten": [
          {
            "id": "lf10-praxis-3-a",
            "art": "praxis",
            "titel": "Blasen und trockene Decklage verbessern",
            "auftrag": "Prüfe zuerst den Aufbau aus den ersten beiden Aufträgen. Arbeite die drei Lufteinschlüsse nach und ergänze die Decklage.",
            "gegeben": [
              "Alle drei dargestellten Blasen werden im Schulfall bearbeitet. Die Decklage wird vollständig nach dem gewählten System ausgeführt."
            ],
            "hinweis": "Keine der drei dargestellten Blasen bleibt bestehen.",
            "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen. Das Vlies ist im gezeigten Modell auch an der Oberfläche vollständig systemgerecht gesättigt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf10",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "blasen",
                "label": "Verbleibende Blasen",
                "einheit": "Felder",
                "min": 0,
                "max": 7,
                "schritt": 1,
                "start": 7,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "deckharz",
                "label": "Vollständigkeit der Decklage",
                "einheit": "%",
                "min": 0,
                "max": 100,
                "schritt": 10,
                "start": 20,
                "zielVon": 100,
                "zielBis": 100,
                "erklaerung": "Das Vlies ist im gezeigten Modell auch an der Oberfläche vollständig systemgerecht gesättigt.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "vorbereitung",
                "label": "Grund aus Auftrag 1",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Prüfe alle vier markierten Stellen in Auftrag 1. Eine Decklage behebt keinen ungeeigneten Untergrund.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "einbettung",
                "label": "Vlies aus Auftrag 2",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Prüfe in Auftrag 2 die Breite am gelben Rand und rolle alle sechs Bereiche. Eine vollständige Decklage allein reicht nicht.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum ist eine überdeckte Blase nicht automatisch behoben?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Ein verdeckter Fehlbereich bleibt ein Fehlbereich. Ursache und geeignete Nacharbeit werden vor dem weiteren Aufbau geklärt.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil jede Decklage den Hohlraum sicher entfernt",
                  "Weil nur die Farbe bewertet werden muss",
                  "Weil die Fehlstelle darunter bestehen bleiben kann"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lufteinschlüsse ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Bereiche nacharbeiten",
                "erklaerung": ""
              },
              {
                "titel": "Decklage ergänzen",
                "erklaerung": ""
              },
              {
                "titel": "Aufbau am Anschluss prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Ein verdeckter Fehlbereich bleibt ein Fehlbereich. Ursache und geeignete Nacharbeit werden vor dem weiteren Aufbau geklärt."
          },
          {
            "id": "lf10-praxis-3-b",
            "art": "praxis",
            "titel": "Blasen und trockene Decklage verbessern",
            "auftrag": "Prüfe zuerst den Aufbau aus den ersten beiden Aufträgen. Arbeite die drei Lufteinschlüsse nach und ergänze die Decklage.",
            "gegeben": [
              "Alle drei dargestellten Blasen werden im Schulfall bearbeitet. Die Decklage wird vollständig nach dem gewählten System ausgeführt."
            ],
            "hinweis": "Keine der drei dargestellten Blasen bleibt bestehen.",
            "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen. Das Vlies ist im gezeigten Modell auch an der Oberfläche vollständig systemgerecht gesättigt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf10",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "blasen",
                "label": "Verbleibende Blasen",
                "einheit": "Felder",
                "min": 0,
                "max": 7,
                "schritt": 1,
                "start": 7,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "deckharz",
                "label": "Vollständigkeit der Decklage",
                "einheit": "%",
                "min": 0,
                "max": 100,
                "schritt": 10,
                "start": 20,
                "zielVon": 100,
                "zielBis": 100,
                "erklaerung": "Das Vlies ist im gezeigten Modell auch an der Oberfläche vollständig systemgerecht gesättigt.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "vorbereitung",
                "label": "Grund aus Auftrag 1",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Prüfe alle vier markierten Stellen in Auftrag 1. Eine Decklage behebt keinen ungeeigneten Untergrund.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "einbettung",
                "label": "Vlies aus Auftrag 2",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Prüfe in Auftrag 2 die Breite am gelben Rand und rolle alle sechs Bereiche. Eine vollständige Decklage allein reicht nicht.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum ist eine überdeckte Blase nicht automatisch behoben?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Ein verdeckter Fehlbereich bleibt ein Fehlbereich. Ursache und geeignete Nacharbeit werden vor dem weiteren Aufbau geklärt.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil die Fehlstelle darunter bestehen bleiben kann",
                  "Weil jede Decklage den Hohlraum sicher entfernt",
                  "Weil nur die Farbe bewertet werden muss"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lufteinschlüsse ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Bereiche nacharbeiten",
                "erklaerung": ""
              },
              {
                "titel": "Decklage ergänzen",
                "erklaerung": ""
              },
              {
                "titel": "Aufbau am Anschluss prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Ein verdeckter Fehlbereich bleibt ein Fehlbereich. Ursache und geeignete Nacharbeit werden vor dem weiteren Aufbau geklärt."
          }
        ]
      }
    ]
  },
  {
    "id": "lf11-praxis",
    "version": 4,
    "lfId": "lf11",
    "art": "praxis",
    "titel": "Hinterlüftete Fassade aufbauen",
    "kurz": "Konsolen befestigen · Bekleidung verschieben · Hindernis finden und Luftweg testen",
    "lernziel": "Du befestigst Konsolen am Untergrund und untersuchst den durchgängigen Luftweg hinter der Bekleidung.",
    "minuten": 15,
    "einheitIds": [
      "lf11-l03-e01",
      "lf11-l02-e01",
      "lf11-l01-e01"
    ],
    "auftraege": [
      {
        "id": "lf11-praxis-1",
        "titel": "Konsolen am tragenden Grund befestigen",
        "lernziel": "Du übst den Arbeitsschritt „Konsolen am tragenden Grund befestigen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf11-l03-e01",
        "varianten": [
          {
            "id": "lf11-praxis-1-a",
            "art": "praxis",
            "titel": "Konsolen am tragenden Grund befestigen",
            "auftrag": "Befestige vier Konsolen am tragenden Grund. Tippe auf die nummerierten Stellen. Beim Wechsel in den Schnitt bleiben fehlende Konsolen erkennbar.",
            "gegeben": [
              "Vier Tragpunkte sind im Schulplan vorgegeben. Die Bekleidung wird nicht nur im weichen Dämmstoff befestigt."
            ],
            "hinweis": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund.",
            "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf11",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "anker",
                "label": "Konsolen einsetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Wohin müssen die Konsolen ihre Lasten ableiten?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Unterkonstruktion verbindet die Bekleidung mit dem vorgesehenen tragenden Untergrund. Dämmstoff allein ist kein solcher Befestigungsgrund.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "In den vorgesehenen tragenden Untergrund",
                  "Ausschließlich in weichen Dämmstoff",
                  "In den freien Luftspalt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Tragende Wand ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Konsolen einsetzen",
                "erklaerung": ""
              },
              {
                "titel": "Unterkonstruktion zeigen",
                "erklaerung": ""
              },
              {
                "titel": "Lastweg zur Wand verfolgen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Unterkonstruktion verbindet die Bekleidung mit dem vorgesehenen tragenden Untergrund. Dämmstoff allein ist kein solcher Befestigungsgrund."
          },
          {
            "id": "lf11-praxis-1-b",
            "art": "praxis",
            "titel": "Konsolen am tragenden Grund befestigen",
            "auftrag": "Befestige vier Konsolen am tragenden Grund. Tippe auf die nummerierten Stellen. Beim Wechsel in den Schnitt bleiben fehlende Konsolen erkennbar.",
            "gegeben": [
              "Vier Tragpunkte sind im Schulplan vorgegeben. Die Bekleidung wird nicht nur im weichen Dämmstoff befestigt."
            ],
            "hinweis": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund.",
            "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf11",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "anker",
                "label": "Konsolen einsetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Wohin müssen die Konsolen ihre Lasten ableiten?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Unterkonstruktion verbindet die Bekleidung mit dem vorgesehenen tragenden Untergrund. Dämmstoff allein ist kein solcher Befestigungsgrund.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "In den freien Luftspalt",
                  "In den vorgesehenen tragenden Untergrund",
                  "Ausschließlich in weichen Dämmstoff"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Tragende Wand ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Konsolen einsetzen",
                "erklaerung": ""
              },
              {
                "titel": "Unterkonstruktion zeigen",
                "erklaerung": ""
              },
              {
                "titel": "Lastweg zur Wand verfolgen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Die Unterkonstruktion verbindet die Bekleidung mit dem vorgesehenen tragenden Untergrund. Dämmstoff allein ist kein solcher Befestigungsgrund."
          }
        ]
      },
      {
        "id": "lf11-praxis-2",
        "titel": "Hinterlüftungsraum einstellen",
        "lernziel": "Du übst den Arbeitsschritt „Hinterlüftungsraum einstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf11-l02-e01",
        "varianten": [
          {
            "id": "lf11-praxis-2-a",
            "art": "praxis",
            "titel": "Hinterlüftungsraum einstellen",
            "auftrag": "Ziehe die Bekleidung am Pfeil nach außen. Ermittle das Maß aus dem Plan. Entferne das orange Reststück aus dem Hinterlüftungsraum.",
            "gegeben": [
              "Im Schnitt liegt die Rückseite der Bekleidung 110 mm vor dem Grund, die Vorderseite der Dämmung 80 mm. Bestimme den freien Spalt."
            ],
            "hinweis": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich.",
            "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf11",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "luftspalt",
                "label": "Freier Luftspalt",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 5,
                "start": 0,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "kanalfrei",
                "label": "Reststück aus dem Luftweg entfernen",
                "einheit": "Stellen",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Ein durchgehendes Reststück kann den Spalt vollständig versperren. Prüfe den Weg über die gesamte Höhe.",
                "steuerung": "schalter",
                "spalten": 2
              },
              {
                "id": "konsolen",
                "label": "Konsolen aus Auftrag 1",
                "einheit": "Stellen",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Kontrolliere in Auftrag 1 alle vier Befestigungen. Ein freier Luftweg sagt nichts über die Tragfähigkeit aus.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum ist ein örtlich offener Spalt allein noch keine Hinterlüftung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Der Hinterlüftungsraum braucht einen funktionsfähigen Weg zwischen den geplanten Eintritts- und Austrittsöffnungen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil Luft nur in vollkommen geschlossenen Hohlräumen strömt",
                  "Weil die Bekleidungsfarbe den Luftweg ersetzt",
                  "Weil der Luftweg zusammenhängend funktionieren muss"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Schichten im Schnitt ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Bekleidung abrücken",
                "erklaerung": ""
              },
              {
                "titel": "Hindernis im Spalt suchen",
                "erklaerung": ""
              },
              {
                "titel": "Freien Weg prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Der Hinterlüftungsraum braucht einen funktionsfähigen Weg zwischen den geplanten Eintritts- und Austrittsöffnungen."
          },
          {
            "id": "lf11-praxis-2-b",
            "art": "praxis",
            "titel": "Hinterlüftungsraum einstellen",
            "auftrag": "Ziehe die Bekleidung am Pfeil nach außen. Ermittle das Maß aus dem Plan. Entferne das orange Reststück aus dem Hinterlüftungsraum.",
            "gegeben": [
              "Im Schnitt liegt die Rückseite der Bekleidung 120 mm vor dem Grund, die Vorderseite der Dämmung 80 mm. Bestimme den freien Spalt."
            ],
            "hinweis": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich.",
            "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf11",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "luftspalt",
                "label": "Freier Luftspalt",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 5,
                "start": 0,
                "zielVon": 40,
                "zielBis": 40,
                "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "kanalfrei",
                "label": "Reststück aus dem Luftweg entfernen",
                "einheit": "Stellen",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Ein durchgehendes Reststück kann den Spalt vollständig versperren. Prüfe den Weg über die gesamte Höhe.",
                "steuerung": "schalter",
                "spalten": 2
              },
              {
                "id": "konsolen",
                "label": "Konsolen aus Auftrag 1",
                "einheit": "Stellen",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Kontrolliere in Auftrag 1 alle vier Befestigungen. Ein freier Luftweg sagt nichts über die Tragfähigkeit aus.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum ist ein örtlich offener Spalt allein noch keine Hinterlüftung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Der Hinterlüftungsraum braucht einen funktionsfähigen Weg zwischen den geplanten Eintritts- und Austrittsöffnungen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil der Luftweg zusammenhängend funktionieren muss",
                  "Weil Luft nur in vollkommen geschlossenen Hohlräumen strömt",
                  "Weil die Bekleidungsfarbe den Luftweg ersetzt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Schichten im Schnitt ansehen",
                "erklaerung": ""
              },
              {
                "titel": "Bekleidung abrücken",
                "erklaerung": ""
              },
              {
                "titel": "Hindernis im Spalt suchen",
                "erklaerung": ""
              },
              {
                "titel": "Freien Weg prüfen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Der Hinterlüftungsraum braucht einen funktionsfähigen Weg zwischen den geplanten Eintritts- und Austrittsöffnungen."
          }
        ]
      },
      {
        "id": "lf11-praxis-3",
        "titel": "Zuluft und Abluft öffnen",
        "lernziel": "Du übst den Arbeitsschritt „Zuluft und Abluft öffnen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf11-l02-e01",
        "varianten": [
          {
            "id": "lf11-praxis-3-a",
            "art": "praxis",
            "titel": "Zuluft und Abluft öffnen",
            "auftrag": "Öffne unten den Eintritt und oben den Austritt. Kontrolliere den Weg dazwischen und die Befestigung aus dem ersten Auftrag.",
            "gegeben": [
              "Beide im Plan vorgesehenen Öffnungen müssen funktionsfähig bleiben.",
              "Es gelten dieselben Konsolen und dieselbe Spaltbreite wie in den ersten beiden Aufträgen."
            ],
            "hinweis": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten.",
            "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten. Luft kann am oberen Abschluss wieder austreten.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf11",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "unten",
                "label": "Vorgesehene Zuluftöffnung frei",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "oben",
                "label": "Vorgesehene Abluftöffnung frei",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Luft kann am oberen Abschluss wieder austreten.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "konsolen",
                "label": "Konsolen aus Auftrag 1",
                "einheit": "Stellen",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Kontrolliere in Auftrag 1 alle vier Befestigungen. Ein freier Luftweg sagt nichts über die Tragfähigkeit aus.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "durchlass",
                "label": "Freie Spaltbreite aus Auftrag 2",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 1,
                "start": 0,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Kontrolliere Maß und Reststück in Auftrag 2. Der Spalt muss im gesamten Schuldetail frei sein und zum gewählten Plan passen.",
                "steuerung": "regler",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Welche Folge hat eine verschlossene obere Öffnung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Eine blockierte Öffnung unterbricht den geplanten Luftaustausch, auch wenn unten ein Eintritt offen ist.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die untere Öffnung wird dadurch überflüssig",
                  "Der geplante Luftaustritt wird behindert",
                  "Die Hinterlüftung funktioniert dadurch immer besser"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lufteintritt prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Luft im Kanal verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Austritt freigeben",
                "erklaerung": ""
              },
              {
                "titel": "Durchgehenden Luftweg testen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Eine blockierte Öffnung unterbricht den geplanten Luftaustausch, auch wenn unten ein Eintritt offen ist."
          },
          {
            "id": "lf11-praxis-3-b",
            "art": "praxis",
            "titel": "Zuluft und Abluft öffnen",
            "auftrag": "Öffne unten den Eintritt und oben den Austritt. Kontrolliere den Weg dazwischen und die Befestigung aus dem ersten Auftrag.",
            "gegeben": [
              "Beide im Plan vorgesehenen Öffnungen müssen funktionsfähig bleiben.",
              "Es gelten dieselben Konsolen und dieselbe Spaltbreite wie in den ersten beiden Aufträgen."
            ],
            "hinweis": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten.",
            "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten. Luft kann am oberen Abschluss wieder austreten.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf11",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "unten",
                "label": "Vorgesehene Zuluftöffnung frei",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "oben",
                "label": "Vorgesehene Abluftöffnung frei",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Luft kann am oberen Abschluss wieder austreten.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "konsolen",
                "label": "Konsolen aus Auftrag 1",
                "einheit": "Stellen",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Kontrolliere in Auftrag 1 alle vier Befestigungen. Ein freier Luftweg sagt nichts über die Tragfähigkeit aus.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "durchlass",
                "label": "Freie Spaltbreite aus Auftrag 2",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 1,
                "start": 0,
                "zielVon": 40,
                "zielBis": 40,
                "erklaerung": "Kontrolliere Maß und Reststück in Auftrag 2. Der Spalt muss im gesamten Schuldetail frei sein und zum gewählten Plan passen.",
                "steuerung": "regler",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Welche Folge hat eine verschlossene obere Öffnung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Eine blockierte Öffnung unterbricht den geplanten Luftaustausch, auch wenn unten ein Eintritt offen ist.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die Hinterlüftung funktioniert dadurch immer besser",
                  "Die untere Öffnung wird dadurch überflüssig",
                  "Der geplante Luftaustritt wird behindert"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Lufteintritt prüfen",
                "erklaerung": ""
              },
              {
                "titel": "Luft im Kanal verfolgen",
                "erklaerung": ""
              },
              {
                "titel": "Austritt freigeben",
                "erklaerung": ""
              },
              {
                "titel": "Durchgehenden Luftweg testen",
                "erklaerung": ""
              }
            ],
            "verstehen": "Eine blockierte Öffnung unterbricht den geplanten Luftaustausch, auch wenn unten ein Eintritt offen ist."
          }
        ]
      }
    ]
  },
  {
    "id": "lf12-praxis",
    "version": 4,
    "lfId": "lf12",
    "art": "praxis",
    "titel": "Metallfalz und Wärmedehnung",
    "kurz": "Blechkante biegen · Festhaft wählen · Bewegung zu beiden Enden prüfen",
    "lernziel": "Du stellst eine Blechkante auf, liest einen Haftplan und hältst einen vorgegebenen Dehnweg frei.",
    "minuten": 15,
    "einheitIds": [
      "lf12-l01-e01",
      "lf12-l02-e01"
    ],
    "auftraege": [
      {
        "id": "lf12-praxis-1",
        "titel": "Scharenkante aufstellen",
        "lernziel": "Du übst den Arbeitsschritt „Scharenkante aufstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf12-l01-e01",
        "varianten": [
          {
            "id": "lf12-praxis-1-a",
            "art": "praxis",
            "titel": "Scharenkante aufstellen",
            "auftrag": "Ziehe den Griff an der Blechkante nach oben, bis die Aufkantung rechtwinklig steht. Die Kante dreht sich um die Biegelinie.",
            "gegeben": [
              "Stelle die erste Kante rechtwinklig zur Fläche auf. Ein fertiger Doppelstehfalz benötigt anschließend weitere Bearbeitungsschritte."
            ],
            "hinweis": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung.",
            "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "winkel",
                "label": "Biegewinkel der Musterkante",
                "einheit": "°",
                "min": 0,
                "max": 90,
                "schritt": 5,
                "start": 20,
                "zielVon": 90,
                "zielBis": 90,
                "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Ist eine einzelne rechtwinklige Aufkantung bereits ein geschlossener Doppelstehfalz?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Ein Falz entsteht aus zusammengehörenden Kanten und mehreren Bearbeitungsschritten. Die erste Aufkantung ist nur ein Teil davon.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Ja, jeder rechte Winkel ist ein fertiger Doppelstehfalz",
                  "Ja, solange das Blech glänzt",
                  "Nein, weitere zusammengehörende Falzschritte fehlen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Flache Schar ansehen",
                "erklaerung": "Die Schar liegt auf der Werkbank. Beim Biegen bleibt der breite Teil flach liegen."
              },
              {
                "titel": "Biegelinie verfolgen",
                "erklaerung": "Die Kante dreht sich um die gelbe Linie. Beobachte den freien Rand."
              },
              {
                "titel": "Kante aufstellen",
                "erklaerung": "Vergleiche den eingestellten Winkel mit dem Winkel zwischen einer Wand und einem ebenen Boden."
              },
              {
                "titel": "Winkel am Muster prüfen",
                "erklaerung": "Die Aufkantung ist ein erster Arbeitsschritt. Zum Schließen des Falzes brauchst du die benachbarte Schar."
              }
            ],
            "verstehen": "Ein Falz entsteht aus zusammengehörenden Kanten und mehreren Bearbeitungsschritten. Die erste Aufkantung ist nur ein Teil davon."
          },
          {
            "id": "lf12-praxis-1-b",
            "art": "praxis",
            "titel": "Scharenkante aufstellen",
            "auftrag": "Ziehe den Griff an der Blechkante nach oben, bis die Aufkantung rechtwinklig steht. Die Kante dreht sich um die Biegelinie.",
            "gegeben": [
              "Stelle die erste Kante rechtwinklig zur Fläche auf. Ein fertiger Doppelstehfalz benötigt anschließend weitere Bearbeitungsschritte."
            ],
            "hinweis": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung.",
            "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 0,
            "dauer": 12,
            "felder": [
              {
                "id": "winkel",
                "label": "Biegewinkel der Musterkante",
                "einheit": "°",
                "min": 0,
                "max": 90,
                "schritt": 5,
                "start": 20,
                "zielVon": 90,
                "zielBis": 90,
                "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Ist eine einzelne rechtwinklige Aufkantung bereits ein geschlossener Doppelstehfalz?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Ein Falz entsteht aus zusammengehörenden Kanten und mehreren Bearbeitungsschritten. Die erste Aufkantung ist nur ein Teil davon.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Nein, weitere zusammengehörende Falzschritte fehlen",
                  "Ja, jeder rechte Winkel ist ein fertiger Doppelstehfalz",
                  "Ja, solange das Blech glänzt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Flache Schar ansehen",
                "erklaerung": "Die Schar liegt auf der Werkbank. Beim Biegen bleibt der breite Teil flach liegen."
              },
              {
                "titel": "Biegelinie verfolgen",
                "erklaerung": "Die Kante dreht sich um die gelbe Linie. Beobachte den freien Rand."
              },
              {
                "titel": "Kante aufstellen",
                "erklaerung": "Vergleiche den eingestellten Winkel mit dem Winkel zwischen einer Wand und einem ebenen Boden."
              },
              {
                "titel": "Winkel am Muster prüfen",
                "erklaerung": "Die Aufkantung ist ein erster Arbeitsschritt. Zum Schließen des Falzes brauchst du die benachbarte Schar."
              }
            ],
            "verstehen": "Ein Falz entsteht aus zusammengehörenden Kanten und mehreren Bearbeitungsschritten. Die erste Aufkantung ist nur ein Teil davon."
          }
        ]
      },
      {
        "id": "lf12-praxis-2",
        "titel": "Festbereich am Haftplan setzen",
        "lernziel": "Du übst den Arbeitsschritt „Festbereich am Haftplan setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf12-l02-e01",
        "varianten": [
          {
            "id": "lf12-praxis-2-a",
            "art": "praxis",
            "titel": "Festbereich am Haftplan setzen",
            "auftrag": "Tippe die im Plan vorgesehene Haftstelle an. Der orange Festhaft bleibt beim Erwärmen am Ort. Die anderen Hafte erlauben eine Längsbewegung.",
            "gegeben": [
              "Die Schar ist 5 m lang. Der Festhaft sitzt im Übungsplan bei 2,5 m vom linken Ende. Die fünf Stellen liegen bei 10, 30, 50, 70 und 90 Prozent der Länge."
            ],
            "hinweis": "Teile den Abstand vom linken Rand durch die gesamte Länge. Vergleiche den Anteil mit den fünf Haftstellen.",
            "erklaerung": "Der Plan legt Stelle 3 fest. Von dort bleiben links 2,5 m und rechts 2,5 m bewegliche Länge.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "fest",
                "label": "Festhaft an Stelle",
                "einheit": "",
                "min": 1,
                "max": 5,
                "schritt": 1,
                "start": 1,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Der Plan legt Stelle 3 fest. Von dort bleiben links 2,5 m und rechts 2,5 m bewegliche Länge.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "blechkante",
                "label": "Aufkantung aus Auftrag 1",
                "einheit": "°",
                "min": 0,
                "max": 90,
                "schritt": 1,
                "start": 20,
                "zielVon": 90,
                "zielBis": 90,
                "erklaerung": "Kontrolliere in Auftrag 1 den rechten Winkel an der Scharenkante.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Warum werden Fest- und Schiebehafte unterschieden?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Der Festbereich legt die Lage fest. Gleitmöglichkeiten ermöglichen die geplanten temperaturbedingten Längenänderungen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil Schiebehafte keine Befestigung sind",
                  "Weil Lagefestlegung und Bewegungsmöglichkeit verschiedene Aufgaben sind",
                  "Weil alle Hafte das Blech an jeder Stelle starr halten sollen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Haftstellen ansehen",
                "erklaerung": "Lies im Plan ab, wie weit der Festhaft vom linken Ende entfernt sein soll."
              },
              {
                "titel": "Festzone positionieren",
                "erklaerung": "Die Nummern bezeichnen die fünf möglichen Stellen. Die Wahl verändert beide beweglichen Längen."
              },
              {
                "titel": "Schiebehafte unterscheiden",
                "erklaerung": "Am Festhaft bleibt das Blech an seinem Platz. An den anderen Haften darf es in Längsrichtung gleiten."
              },
              {
                "titel": "Längsbewegung verfolgen",
                "erklaerung": "Vergleiche die Enden mit den gelben Markierungen. Die längere Seite dehnt sich stärker aus."
              }
            ],
            "verstehen": "Der Festbereich legt die Lage fest. Gleitmöglichkeiten ermöglichen die geplanten temperaturbedingten Längenänderungen."
          },
          {
            "id": "lf12-praxis-2-b",
            "art": "praxis",
            "titel": "Festbereich am Haftplan setzen",
            "auftrag": "Tippe die im Plan vorgesehene Haftstelle an. Der orange Festhaft bleibt beim Erwärmen am Ort. Die anderen Hafte erlauben eine Längsbewegung.",
            "gegeben": [
              "Die Schar ist 6 m lang. Der Festhaft sitzt im Übungsplan bei 4,2 m vom linken Ende. Die fünf Stellen liegen bei 10, 30, 50, 70 und 90 Prozent der Länge."
            ],
            "hinweis": "Teile den Abstand vom linken Rand durch die gesamte Länge. Vergleiche den Anteil mit den fünf Haftstellen.",
            "erklaerung": "Der Plan legt Stelle 4 fest. Von dort bleiben links 4,2 m und rechts 1,8 m bewegliche Länge.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 1,
            "dauer": 12,
            "felder": [
              {
                "id": "fest",
                "label": "Festhaft an Stelle",
                "einheit": "",
                "min": 1,
                "max": 5,
                "schritt": 1,
                "start": 1,
                "zielVon": 4,
                "zielBis": 4,
                "erklaerung": "Der Plan legt Stelle 4 fest. Von dort bleiben links 4,2 m und rechts 1,8 m bewegliche Länge.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "blechkante",
                "label": "Aufkantung aus Auftrag 1",
                "einheit": "°",
                "min": 0,
                "max": 90,
                "schritt": 1,
                "start": 20,
                "zielVon": 90,
                "zielBis": 90,
                "erklaerung": "Kontrolliere in Auftrag 1 den rechten Winkel an der Scharenkante.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Warum werden Fest- und Schiebehafte unterschieden?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Der Festbereich legt die Lage fest. Gleitmöglichkeiten ermöglichen die geplanten temperaturbedingten Längenänderungen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil alle Hafte das Blech an jeder Stelle starr halten sollen",
                  "Weil Schiebehafte keine Befestigung sind",
                  "Weil Lagefestlegung und Bewegungsmöglichkeit verschiedene Aufgaben sind"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Haftstellen ansehen",
                "erklaerung": "Lies im Plan ab, wie weit der Festhaft vom linken Ende entfernt sein soll."
              },
              {
                "titel": "Festzone positionieren",
                "erklaerung": "Die Nummern bezeichnen die fünf möglichen Stellen. Die Wahl verändert beide beweglichen Längen."
              },
              {
                "titel": "Schiebehafte unterscheiden",
                "erklaerung": "Am Festhaft bleibt das Blech an seinem Platz. An den anderen Haften darf es in Längsrichtung gleiten."
              },
              {
                "titel": "Längsbewegung verfolgen",
                "erklaerung": "Vergleiche die Enden mit den gelben Markierungen. Die längere Seite dehnt sich stärker aus."
              }
            ],
            "verstehen": "Der Festbereich legt die Lage fest. Gleitmöglichkeiten ermöglichen die geplanten temperaturbedingten Längenänderungen."
          }
        ]
      },
      {
        "id": "lf12-praxis-3",
        "titel": "Dehnweg am warmen Blech freihalten",
        "lernziel": "Du übst den Arbeitsschritt „Dehnweg am warmen Blech freihalten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf12-l02-e01",
        "varianten": [
          {
            "id": "lf12-praxis-3-a",
            "art": "praxis",
            "titel": "Dehnweg am warmen Blech freihalten",
            "auftrag": "Stelle an beiden Enden denselben freien Weg ein. Starte die Wärmeprobe und vergleiche die beiden Blechenden mit den Anschlägen.",
            "gegeben": [
              "Gesamtlänge 5 m. Vom geplanten Festhaft bis zum linken Ende sind es 2,5 m, bis zum rechten 2,5 m. Für beide Seiten gelten α = 0,000022/K und ΔT = 60 K.",
              "Berechne für jede Seite ΔL = α · L · ΔT. Wähle für beide Anschläge gemeinsam die nächste ganze Millimeterzahl über dem größeren Wert. Diese Rundung gilt nur im Übungsplan."
            ],
            "hinweis": "Rechne mit den beiden Teillängen in Millimetern. Das längere Teilstück bestimmt den hier verlangten gemeinsamen Weg.",
            "erklaerung": "Links werden 3,3 mm und rechts 3,3 mm benötigt. Im Schulplan sind daher 4 mm an jedem Ende einzustellen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "gleitweg",
                "label": "Freier Weg je Ende",
                "einheit": "mm",
                "min": 0,
                "max": 10,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 4,
                "zielBis": 4,
                "erklaerung": "Links werden 3,3 mm und rechts 3,3 mm benötigt. Im Schulplan sind daher 4 mm an jedem Ende einzustellen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "blechkante",
                "label": "Aufkantung aus Auftrag 1",
                "einheit": "°",
                "min": 0,
                "max": 90,
                "schritt": 1,
                "start": 20,
                "zielVon": 90,
                "zielBis": 90,
                "erklaerung": "Kontrolliere in Auftrag 1 den rechten Winkel an der Scharenkante.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "festpunkt",
                "label": "Festhaft aus Auftrag 2",
                "einheit": "Nr.",
                "min": 0,
                "max": 5,
                "schritt": 1,
                "start": 1,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Prüfe die Abstände zu den beiden Enden anhand des Haftplans in Auftrag 2.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Was kann passieren, wenn der vorgesehene Dehnweg blockiert wird?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Ein Blech ändert bei Temperaturänderung seine Länge. Behinderung kann Kräfte und Verformungen verursachen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Es können Zwängungen und Verformungen entstehen",
                  "Das Blech hört dadurch auf, sich auszudehnen",
                  "Die Temperaturänderung wird automatisch kleiner"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Kalte Schar ansehen",
                "erklaerung": "Die gelben Striche markieren beide Enden vor dem Erwärmen."
              },
              {
                "titel": "Temperatur erhöhen",
                "erklaerung": "Bei gleichem Werkstoff und Temperaturanstieg bestimmt die Länge vom Festhaft zum Ende den benötigten Weg."
              },
              {
                "titel": "Längenzunahme verfolgen",
                "erklaerung": "Das Blech bewegt sich vom Festhaft aus nach links und rechts. Beobachte beide Enden getrennt."
              },
              {
                "titel": "Anschläge links und rechts prüfen",
                "erklaerung": "Ein roter Anschlag zeigt, dass der Platz auf dieser Seite nicht reicht. Prüfe bei einem einseitigen Engpass auch die Lage des Festhafts."
              }
            ],
            "verstehen": "Ein Blech ändert bei Temperaturänderung seine Länge. Behinderung kann Kräfte und Verformungen verursachen."
          },
          {
            "id": "lf12-praxis-3-b",
            "art": "praxis",
            "titel": "Dehnweg am warmen Blech freihalten",
            "auftrag": "Stelle an beiden Enden denselben freien Weg ein. Starte die Wärmeprobe und vergleiche die beiden Blechenden mit den Anschlägen.",
            "gegeben": [
              "Gesamtlänge 6 m. Vom geplanten Festhaft bis zum linken Ende sind es 4,2 m, bis zum rechten 1,8 m. Für beide Seiten gelten α = 0,000022/K und ΔT = 60 K.",
              "Berechne für jede Seite ΔL = α · L · ΔT. Wähle für beide Anschläge gemeinsam die nächste ganze Millimeterzahl über dem größeren Wert. Diese Rundung gilt nur im Übungsplan."
            ],
            "hinweis": "Rechne mit den beiden Teillängen in Millimetern. Das längere Teilstück bestimmt den hier verlangten gemeinsamen Weg.",
            "erklaerung": "Links werden 5,544 mm und rechts 2,376 mm benötigt. Im Schulplan sind daher 6 mm an jedem Ende einzustellen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "gleitweg",
                "label": "Freier Weg je Ende",
                "einheit": "mm",
                "min": 0,
                "max": 10,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 6,
                "zielBis": 6,
                "erklaerung": "Links werden 5,544 mm und rechts 2,376 mm benötigt. Im Schulplan sind daher 6 mm an jedem Ende einzustellen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "blechkante",
                "label": "Aufkantung aus Auftrag 1",
                "einheit": "°",
                "min": 0,
                "max": 90,
                "schritt": 1,
                "start": 20,
                "zielVon": 90,
                "zielBis": 90,
                "erklaerung": "Kontrolliere in Auftrag 1 den rechten Winkel an der Scharenkante.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "festpunkt",
                "label": "Festhaft aus Auftrag 2",
                "einheit": "Nr.",
                "min": 0,
                "max": 5,
                "schritt": 1,
                "start": 1,
                "zielVon": 4,
                "zielBis": 4,
                "erklaerung": "Prüfe die Abstände zu den beiden Enden anhand des Haftplans in Auftrag 2.",
                "steuerung": "regler",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Was kann passieren, wenn der vorgesehene Dehnweg blockiert wird?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Ein Blech ändert bei Temperaturänderung seine Länge. Behinderung kann Kräfte und Verformungen verursachen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die Temperaturänderung wird automatisch kleiner",
                  "Es können Zwängungen und Verformungen entstehen",
                  "Das Blech hört dadurch auf, sich auszudehnen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Kalte Schar ansehen",
                "erklaerung": "Die gelben Striche markieren beide Enden vor dem Erwärmen."
              },
              {
                "titel": "Temperatur erhöhen",
                "erklaerung": "Bei gleichem Werkstoff und Temperaturanstieg bestimmt die Länge vom Festhaft zum Ende den benötigten Weg."
              },
              {
                "titel": "Längenzunahme verfolgen",
                "erklaerung": "Das Blech bewegt sich vom Festhaft aus nach links und rechts. Beobachte beide Enden getrennt."
              },
              {
                "titel": "Anschläge links und rechts prüfen",
                "erklaerung": "Ein roter Anschlag zeigt, dass der Platz auf dieser Seite nicht reicht. Prüfe bei einem einseitigen Engpass auch die Lage des Festhafts."
              }
            ],
            "verstehen": "Ein Blech ändert bei Temperaturänderung seine Länge. Behinderung kann Kräfte und Verformungen verursachen."
          }
        ]
      }
    ]
  },
  {
    "id": "lf13a-praxis",
    "version": 4,
    "lfId": "lf13a",
    "art": "praxis",
    "titel": "Wasser um den Schornstein führen",
    "kurz": "Traufseitige Schürze auslegen · Seitliche Nocken einsetzen · Wasser hinter dem Schornstein ableiten",
    "lernziel": "Du baust Schürze, seitliche Nocken und rückseitige Wasserführung am Schornsteinmodell auf.",
    "minuten": 15,
    "einheitIds": [
      "lf13a-l09-e01",
      "lf13a-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf13a-praxis-1",
        "titel": "Traufseitige Schürze auslegen",
        "lernziel": "Du übst den Arbeitsschritt „Traufseitige Schürze auslegen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf13a-l09-e01",
        "varianten": [
          {
            "id": "lf13a-praxis-1-a",
            "art": "praxis",
            "titel": "Traufseitige Schürze auslegen",
            "auftrag": "Ziehe die Schürze an der Vorderkante zur Traufe. Decke den im Plan geforderten Anteil des Messfelds ab.",
            "gegeben": [
              "Die Schablonenfläche misst 100 Teile; 50 Teile bleiben außerhalb der vorgesehenen Schürzenüberdeckung. Bestimme den überdeckten Anteil."
            ],
            "hinweis": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "schuerze",
                "label": "Abdeckung der Musterfläche",
                "einheit": "%",
                "min": 20,
                "max": 80,
                "schritt": 5,
                "start": 25,
                "zielVon": 50,
                "zielBis": 50,
                "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Wohin soll die traufseitige Schürze das Wasser führen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Das Anschlussdetail muss Wasser auf die dafür vorgesehene Deckfläche zurückführen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "In den Schornstein",
                  "Auf die darunterliegende wasserführende Deckfläche",
                  "Unter die Deckung ohne weitere Ableitung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unterseite des Schornsteins ansehen",
                "erklaerung": "Die Traufe liegt unten."
              },
              {
                "titel": "Schürze auslegen",
                "erklaerung": "Die obere Kante bleibt am Schornstein."
              },
              {
                "titel": "Überdeckung prüfen",
                "erklaerung": "Die seitlichen Teilstriche gliedern die Messfläche."
              },
              {
                "titel": "Auslauf auf die Deckung zeigen",
                "erklaerung": "Vergleiche das Ende der Schürze mit deinem Rechenergebnis."
              }
            ],
            "verstehen": "Das Anschlussdetail muss Wasser auf die dafür vorgesehene Deckfläche zurückführen."
          },
          {
            "id": "lf13a-praxis-1-b",
            "art": "praxis",
            "titel": "Traufseitige Schürze auslegen",
            "auftrag": "Ziehe die Schürze an der Vorderkante zur Traufe. Decke den im Plan geforderten Anteil des Messfelds ab.",
            "gegeben": [
              "Die Schablonenfläche misst 100 Teile; 40 Teile bleiben außerhalb der vorgesehenen Schürzenüberdeckung. Bestimme den überdeckten Anteil."
            ],
            "hinweis": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "schuerze",
                "label": "Abdeckung der Musterfläche",
                "einheit": "%",
                "min": 20,
                "max": 80,
                "schritt": 5,
                "start": 25,
                "zielVon": 60,
                "zielBis": 60,
                "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Wohin soll die traufseitige Schürze das Wasser führen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Das Anschlussdetail muss Wasser auf die dafür vorgesehene Deckfläche zurückführen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Unter die Deckung ohne weitere Ableitung",
                  "In den Schornstein",
                  "Auf die darunterliegende wasserführende Deckfläche"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unterseite des Schornsteins ansehen",
                "erklaerung": "Die Traufe liegt unten."
              },
              {
                "titel": "Schürze auslegen",
                "erklaerung": "Die obere Kante bleibt am Schornstein."
              },
              {
                "titel": "Überdeckung prüfen",
                "erklaerung": "Die seitlichen Teilstriche gliedern die Messfläche."
              },
              {
                "titel": "Auslauf auf die Deckung zeigen",
                "erklaerung": "Vergleiche das Ende der Schürze mit deinem Rechenergebnis."
              }
            ],
            "verstehen": "Das Anschlussdetail muss Wasser auf die dafür vorgesehene Deckfläche zurückführen."
          }
        ]
      },
      {
        "id": "lf13a-praxis-2",
        "titel": "Seitliche Nocken einsetzen",
        "lernziel": "Du übst den Arbeitsschritt „Seitliche Nocken einsetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf13a-l09-e01",
        "varianten": [
          {
            "id": "lf13a-praxis-2-a",
            "art": "praxis",
            "titel": "Seitliche Nocken einsetzen",
            "auftrag": "Setze links und rechts je drei Nocken ein. Beginne traufseitig und arbeite nach oben. Tippe auf die Nummern, um ein Stück einzusetzen oder abzunehmen.",
            "gegeben": [
              "Die Paare 1 und 2, 3 und 4 sowie 5 und 6 liegen von der Traufe zum First. Die ungeraden Nummern liegen links."
            ],
            "hinweis": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "nocken",
                "label": "Seitliche Anschlussstücke",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum gehören die seitlichen Anschlussstücke zum Deckschema?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Seitliche Anschlüsse und Deckelemente greifen entsprechend dem gewählten Detail ineinander.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit ihre Überdeckungen das Wasser kontrolliert weiterführen",
                  "Damit die seitlichen Fugen offen bleiben",
                  "Damit die Dachfläche überall ihre Neigung verliert"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unteres Seitenstück setzen",
                "erklaerung": "Beginne über der Schürze."
              },
              {
                "titel": "Weitere Stücke überdecken",
                "erklaerung": "Jedes obere Blech überdeckt das darunterliegende."
              },
              {
                "titel": "Beide Seiten schließen",
                "erklaerung": "Kontrolliere beide Seiten getrennt."
              },
              {
                "titel": "Seitlichen Wasserweg zeigen",
                "erklaerung": "Eine Öffnung unterbricht den geschützten Wasserweg."
              }
            ],
            "verstehen": "Seitliche Anschlüsse und Deckelemente greifen entsprechend dem gewählten Detail ineinander."
          },
          {
            "id": "lf13a-praxis-2-b",
            "art": "praxis",
            "titel": "Seitliche Nocken einsetzen",
            "auftrag": "Setze links und rechts je drei Nocken ein. Beginne traufseitig und arbeite nach oben. Tippe auf die Nummern, um ein Stück einzusetzen oder abzunehmen.",
            "gegeben": [
              "Die Paare 1 und 2, 3 und 4 sowie 5 und 6 liegen von der Traufe zum First. Die ungeraden Nummern liegen links."
            ],
            "hinweis": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "nocken",
                "label": "Seitliche Anschlussstücke",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Warum gehören die seitlichen Anschlussstücke zum Deckschema?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Seitliche Anschlüsse und Deckelemente greifen entsprechend dem gewählten Detail ineinander.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit die Dachfläche überall ihre Neigung verliert",
                  "Damit ihre Überdeckungen das Wasser kontrolliert weiterführen",
                  "Damit die seitlichen Fugen offen bleiben"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unteres Seitenstück setzen",
                "erklaerung": "Beginne über der Schürze."
              },
              {
                "titel": "Weitere Stücke überdecken",
                "erklaerung": "Jedes obere Blech überdeckt das darunterliegende."
              },
              {
                "titel": "Beide Seiten schließen",
                "erklaerung": "Kontrolliere beide Seiten getrennt."
              },
              {
                "titel": "Seitlichen Wasserweg zeigen",
                "erklaerung": "Eine Öffnung unterbricht den geschützten Wasserweg."
              }
            ],
            "verstehen": "Seitliche Anschlüsse und Deckelemente greifen entsprechend dem gewählten Detail ineinander."
          }
        ]
      },
      {
        "id": "lf13a-praxis-3",
        "titel": "Wasser hinter dem Schornstein ableiten",
        "lernziel": "Du übst den Arbeitsschritt „Wasser hinter dem Schornstein ableiten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf13a-l03-e01",
        "varianten": [
          {
            "id": "lf13a-praxis-3-a",
            "art": "praxis",
            "titel": "Wasser hinter dem Schornstein ableiten",
            "auftrag": "Stelle das Gefälle der rückseitigen Wasserführung ein. Starte die Regenprobe und verfolge beide Wege bis zur Schürze.",
            "gegeben": [
              "Der Schulplan zeigt 20 mm Höhenunterschied auf 1 m Weg zum seitlichen Abfluss. Bestimme das Gefälle in Prozent."
            ],
            "hinweis": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "ruecken",
                "label": "Seitliches Gefälle im Schuldetail",
                "einheit": "%",
                "min": 0,
                "max": 6,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum braucht die Rückseite eine geplante Wasserführung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Auf der bergseitigen Seite trifft Wasser auf ein Hindernis. Es muss kontrolliert an diesem vorbeigeführt werden.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Wasser dauerhaft hinter ihm stehen bleibt",
                  "Damit das Fallrohr am Schornstein endet",
                  "Damit Wasser seitlich um den Schornstein geführt wird"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Wasser oberhalb auffangen",
                "erklaerung": "Der Regen trifft oberhalb des Schornsteins auf die Rückseite."
              },
              {
                "titel": "Seitlichen Ablauf einstellen",
                "erklaerung": "Die Mitte ist bei positivem Gefälle höher als die beiden Ausläufe."
              },
              {
                "titel": "Wasser an den Seiten führen",
                "erklaerung": "Folge den blauen Tropfen an beiden Seiten. Rot markiert die erste Störung."
              },
              {
                "titel": "Unteren Auslauf prüfen",
                "erklaerung": "Prüfe, ob beide Wege auf der Deckung enden und die Maße zum Plan passen."
              }
            ],
            "verstehen": "Auf der bergseitigen Seite trifft Wasser auf ein Hindernis. Es muss kontrolliert an diesem vorbeigeführt werden."
          },
          {
            "id": "lf13a-praxis-3-b",
            "art": "praxis",
            "titel": "Wasser hinter dem Schornstein ableiten",
            "auftrag": "Stelle das Gefälle der rückseitigen Wasserführung ein. Starte die Regenprobe und verfolge beide Wege bis zur Schürze.",
            "gegeben": [
              "Der Schulplan zeigt 30 mm Höhenunterschied auf 1 m Weg zum seitlichen Abfluss. Bestimme das Gefälle in Prozent."
            ],
            "hinweis": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "ruecken",
                "label": "Seitliches Gefälle im Schuldetail",
                "einheit": "%",
                "min": 0,
                "max": 6,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum braucht die Rückseite eine geplante Wasserführung?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Auf der bergseitigen Seite trifft Wasser auf ein Hindernis. Es muss kontrolliert an diesem vorbeigeführt werden.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Wasser seitlich um den Schornstein geführt wird",
                  "Damit Wasser dauerhaft hinter ihm stehen bleibt",
                  "Damit das Fallrohr am Schornstein endet"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Wasser oberhalb auffangen",
                "erklaerung": "Der Regen trifft oberhalb des Schornsteins auf die Rückseite."
              },
              {
                "titel": "Seitlichen Ablauf einstellen",
                "erklaerung": "Die Mitte ist bei positivem Gefälle höher als die beiden Ausläufe."
              },
              {
                "titel": "Wasser an den Seiten führen",
                "erklaerung": "Folge den blauen Tropfen an beiden Seiten. Rot markiert die erste Störung."
              },
              {
                "titel": "Unteren Auslauf prüfen",
                "erklaerung": "Prüfe, ob beide Wege auf der Deckung enden und die Maße zum Plan passen."
              }
            ],
            "verstehen": "Auf der bergseitigen Seite trifft Wasser auf ein Hindernis. Es muss kontrolliert an diesem vorbeigeführt werden."
          }
        ]
      }
    ]
  },
  {
    "id": "lf13b-praxis",
    "version": 4,
    "lfId": "lf13b",
    "art": "praxis",
    "titel": "Reetbunde prüfen und die Fläche formen",
    "kurz": "Reetbunde nach sichtbarem Zustand sortieren · Decklage mit Reet füllen · Ausrichtung und Befestigung kontrollieren",
    "lernziel": "Du sortierst Reetbunde nach sichtbarem Zustand und kontrollierst Dicke, Ausrichtung und Bindung der Decklage.",
    "minuten": 15,
    "einheitIds": [
      "lf13b-l06-e01",
      "lf13b-l11-e01",
      "lf13b-l08-e01"
    ],
    "auftraege": [
      {
        "id": "lf13b-praxis-1",
        "titel": "Reetbunde nach sichtbarem Zustand sortieren",
        "lernziel": "Du übst den Arbeitsschritt „Reetbunde nach sichtbarem Zustand sortieren“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf13b-l06-e01",
        "varianten": [
          {
            "id": "lf13b-praxis-1-a",
            "art": "praxis",
            "titel": "Reetbunde nach sichtbarem Zustand sortieren",
            "auftrag": "Prüfe die fünf Bunde am Sortiertisch. Wähle im Schulfall nur helle, gerade und unbeschädigte Bunde.",
            "gegeben": [
              "Die fünf Bunde zeigen unterschiedliche Zustände. Eine Sichtprüfung im Spiel ersetzt keine vollständige Materialprüfung."
            ],
            "hinweis": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "bunde",
                "label": "Geeignete Bunde auswählen",
                "einheit": "Felder",
                "min": 0,
                "max": 31,
                "schritt": 1,
                "start": 0,
                "zielVon": 21,
                "zielBis": 21,
                "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was lässt sich durch die vereinfachte Sichtsortierung nicht nachweisen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Sichtbare Auffälligkeiten helfen beim Aussortieren. Eine vollständige Materialprüfung umfasst weitere Eigenschaften.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die vollständige Eignung des Reetmaterials",
                  "Ob ein gezeigter Bund stark geknickt ist",
                  "Ob ein im Modell dunkler Bund dunkel dargestellt ist"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bunde einzeln ansehen",
                "erklaerung": "Überblicke zuerst alle fünf Bunde."
              },
              {
                "titel": "Verfärbungen erkennen",
                "erklaerung": "Vergleiche die Farbe der Halme."
              },
              {
                "titel": "Geknickte Halme aussortieren",
                "erklaerung": "Prüfe, ob die oberen Enden abgeknickt sind."
              },
              {
                "titel": "Geeignete Bunde markieren",
                "erklaerung": "Die grünen Bänder markieren deine Auswahl."
              }
            ],
            "verstehen": "Sichtbare Auffälligkeiten helfen beim Aussortieren. Eine vollständige Materialprüfung umfasst weitere Eigenschaften."
          },
          {
            "id": "lf13b-praxis-1-b",
            "art": "praxis",
            "titel": "Reetbunde nach sichtbarem Zustand sortieren",
            "auftrag": "Prüfe die fünf Bunde am Sortiertisch. Wähle im Schulfall nur helle, gerade und unbeschädigte Bunde.",
            "gegeben": [
              "Die fünf Bunde zeigen unterschiedliche Zustände. Eine Sichtprüfung im Spiel ersetzt keine vollständige Materialprüfung."
            ],
            "hinweis": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "bunde",
                "label": "Geeignete Bunde auswählen",
                "einheit": "Felder",
                "min": 0,
                "max": 31,
                "schritt": 1,
                "start": 0,
                "zielVon": 10,
                "zielBis": 10,
                "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was lässt sich durch die vereinfachte Sichtsortierung nicht nachweisen?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Sichtbare Auffälligkeiten helfen beim Aussortieren. Eine vollständige Materialprüfung umfasst weitere Eigenschaften.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Ob ein im Modell dunkler Bund dunkel dargestellt ist",
                  "Die vollständige Eignung des Reetmaterials",
                  "Ob ein gezeigter Bund stark geknickt ist"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Bunde einzeln ansehen",
                "erklaerung": "Überblicke zuerst alle fünf Bunde."
              },
              {
                "titel": "Verfärbungen erkennen",
                "erklaerung": "Vergleiche die Farbe der Halme."
              },
              {
                "titel": "Geknickte Halme aussortieren",
                "erklaerung": "Prüfe, ob die oberen Enden abgeknickt sind."
              },
              {
                "titel": "Geeignete Bunde markieren",
                "erklaerung": "Die grünen Bänder markieren deine Auswahl."
              }
            ],
            "verstehen": "Sichtbare Auffälligkeiten helfen beim Aussortieren. Eine vollständige Materialprüfung umfasst weitere Eigenschaften."
          }
        ]
      },
      {
        "id": "lf13b-praxis-2",
        "titel": "Decklage mit Reet füllen",
        "lernziel": "Du übst den Arbeitsschritt „Decklage mit Reet füllen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf13b-l11-e01",
        "varianten": [
          {
            "id": "lf13b-praxis-2-a",
            "art": "praxis",
            "titel": "Decklage mit Reet füllen",
            "auftrag": "Lege die sechs Abschnitte ein. Ziehe die Messlatte auf die geforderte Dicke und vergleiche die Stirnseite der Decklage.",
            "gegeben": [
              "Die obere Deckkante liegt im Schnitt 35 cm über dem Bezug, die Unterkante 5 cm. Bestimme die Deckdicke und belege die sechs vorgesehenen Bereiche."
            ],
            "hinweis": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt.",
            "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt. Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "reet",
                "label": "Reetbereiche einsetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "reetdicke",
                "label": "Deckdicke des Schulmodells",
                "einheit": "cm",
                "min": 15,
                "max": 40,
                "schritt": 5,
                "start": 15,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum werden Deckdicke und Ausrichtung zusammen geprüft?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Der Aufbau funktioniert durch das Zusammenwirken von Material, Anordnung und Befestigung. Eine Dicke allein beweist keine richtige Deckung.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil die Dicke allein alle anderen Kriterien ersetzt",
                  "Weil dickes Reet keine Befestigung braucht",
                  "Weil eine passende Dicke eine falsche Anordnung nicht ausgleicht"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unterkonstruktion ansehen",
                "erklaerung": "Die Lattung ist die Unterlage."
              },
              {
                "titel": "Bunde verteilen",
                "erklaerung": "Decke die untere und die obere Reihe."
              },
              {
                "titel": "Decklage aufbauen",
                "erklaerung": "Die Halmenden zeigen zur Traufe."
              },
              {
                "titel": "Dicke am Schnitt prüfen",
                "erklaerung": "An der Vorderkante lässt sich die modellierte Dicke vergleichen."
              }
            ],
            "verstehen": "Der Aufbau funktioniert durch das Zusammenwirken von Material, Anordnung und Befestigung. Eine Dicke allein beweist keine richtige Deckung."
          },
          {
            "id": "lf13b-praxis-2-b",
            "art": "praxis",
            "titel": "Decklage mit Reet füllen",
            "auftrag": "Lege die sechs Abschnitte ein. Ziehe die Messlatte auf die geforderte Dicke und vergleiche die Stirnseite der Decklage.",
            "gegeben": [
              "Die obere Deckkante liegt im Schnitt 40 cm über dem Bezug, die Unterkante 5 cm. Bestimme die Deckdicke und belege die sechs vorgesehenen Bereiche."
            ],
            "hinweis": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt.",
            "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt. Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "reet",
                "label": "Reetbereiche einsetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 63,
                "schritt": 1,
                "start": 0,
                "zielVon": 63,
                "zielBis": 63,
                "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "reetdicke",
                "label": "Deckdicke des Schulmodells",
                "einheit": "cm",
                "min": 15,
                "max": 40,
                "schritt": 5,
                "start": 15,
                "zielVon": 35,
                "zielBis": 35,
                "erklaerung": "Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum werden Deckdicke und Ausrichtung zusammen geprüft?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Der Aufbau funktioniert durch das Zusammenwirken von Material, Anordnung und Befestigung. Eine Dicke allein beweist keine richtige Deckung.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil eine passende Dicke eine falsche Anordnung nicht ausgleicht",
                  "Weil die Dicke allein alle anderen Kriterien ersetzt",
                  "Weil dickes Reet keine Befestigung braucht"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unterkonstruktion ansehen",
                "erklaerung": "Die Lattung ist die Unterlage."
              },
              {
                "titel": "Bunde verteilen",
                "erklaerung": "Decke die untere und die obere Reihe."
              },
              {
                "titel": "Decklage aufbauen",
                "erklaerung": "Die Halmenden zeigen zur Traufe."
              },
              {
                "titel": "Dicke am Schnitt prüfen",
                "erklaerung": "An der Vorderkante lässt sich die modellierte Dicke vergleichen."
              }
            ],
            "verstehen": "Der Aufbau funktioniert durch das Zusammenwirken von Material, Anordnung und Befestigung. Eine Dicke allein beweist keine richtige Deckung."
          }
        ]
      },
      {
        "id": "lf13b-praxis-3",
        "titel": "Ausrichtung und Befestigung kontrollieren",
        "lernziel": "Du übst den Arbeitsschritt „Ausrichtung und Befestigung kontrollieren“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf13b-l08-e01",
        "varianten": [
          {
            "id": "lf13b-praxis-3-a",
            "art": "praxis",
            "titel": "Ausrichtung und Befestigung kontrollieren",
            "auftrag": "Ziehe den Klopfer quer zur Traufe, bis die Halme parallel zur Bezugslinie liegen. Schließe die drei Bindungen und starte die Kontrolle.",
            "gegeben": [
              "Richte die gezeigten Halme parallel zur Bezugslinie aus und sichere die drei vorgesehenen Befestigungsbereiche."
            ],
            "hinweis": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung.",
            "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung. Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "halme",
                "label": "Abweichung der Halmausrichtung",
                "einheit": "°",
                "min": -15,
                "max": 15,
                "schritt": 1,
                "start": 10,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "bindung",
                "label": "Befestigungsbereiche herstellen",
                "einheit": "Felder",
                "min": 0,
                "max": 7,
                "schritt": 1,
                "start": 0,
                "zielVon": 7,
                "zielBis": 7,
                "erklaerung": "Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Aussage zur Befestigung passt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Decklage muss entsprechend dem vorgesehenen System angeordnet und befestigt sein.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Bindungen sind ausschließlich Dekoration",
                  "Eine richtig ausgerichtete Decklage braucht weiterhin die vorgesehene Befestigung",
                  "Ausrichtung ersetzt jede Bindung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unruhige Halmenden ansehen",
                "erklaerung": "Die gelbe Linie zeigt die Richtung."
              },
              {
                "titel": "Mit dem Klopfer ausrichten",
                "erklaerung": "Beobachte die Halme beim Ausrichten."
              },
              {
                "titel": "Befestigungsschema zeigen",
                "erklaerung": "Vergleiche die Bindungen der drei Bahnen."
              },
              {
                "titel": "Deckfläche kontrollieren",
                "erklaerung": "Die Probe hebt ungesicherte Bahnen im Modell leicht an."
              }
            ],
            "verstehen": "Die Decklage muss entsprechend dem vorgesehenen System angeordnet und befestigt sein."
          },
          {
            "id": "lf13b-praxis-3-b",
            "art": "praxis",
            "titel": "Ausrichtung und Befestigung kontrollieren",
            "auftrag": "Ziehe den Klopfer quer zur Traufe, bis die Halme parallel zur Bezugslinie liegen. Schließe die drei Bindungen und starte die Kontrolle.",
            "gegeben": [
              "Richte die gezeigten Halme parallel zur Bezugslinie aus und sichere die drei vorgesehenen Befestigungsbereiche."
            ],
            "hinweis": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung.",
            "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung. Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "halme",
                "label": "Abweichung der Halmausrichtung",
                "einheit": "°",
                "min": -15,
                "max": 15,
                "schritt": 1,
                "start": 10,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "bindung",
                "label": "Befestigungsbereiche herstellen",
                "einheit": "Felder",
                "min": 0,
                "max": 7,
                "schritt": 1,
                "start": 0,
                "zielVon": 7,
                "zielBis": 7,
                "erklaerung": "Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Aussage zur Befestigung passt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Decklage muss entsprechend dem vorgesehenen System angeordnet und befestigt sein.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Ausrichtung ersetzt jede Bindung",
                  "Bindungen sind ausschließlich Dekoration",
                  "Eine richtig ausgerichtete Decklage braucht weiterhin die vorgesehene Befestigung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Unruhige Halmenden ansehen",
                "erklaerung": "Die gelbe Linie zeigt die Richtung."
              },
              {
                "titel": "Mit dem Klopfer ausrichten",
                "erklaerung": "Beobachte die Halme beim Ausrichten."
              },
              {
                "titel": "Befestigungsschema zeigen",
                "erklaerung": "Vergleiche die Bindungen der drei Bahnen."
              },
              {
                "titel": "Deckfläche kontrollieren",
                "erklaerung": "Die Probe hebt ungesicherte Bahnen im Modell leicht an."
              }
            ],
            "verstehen": "Die Decklage muss entsprechend dem vorgesehenen System angeordnet und befestigt sein."
          }
        ]
      }
    ]
  },
  {
    "id": "lf14-praxis",
    "version": 4,
    "lfId": "lf14",
    "art": "praxis",
    "titel": "Dachablauf und Notentwässerung bauen",
    "kurz": "Dachablauf am Tiefpunkt setzen · Manschette umlaufend anschließen · Notwasserweg freihalten",
    "lernziel": "Du setzt einen Ablauf am Tiefpunkt, schließt die Manschette an und hältst den Notwasserweg offen.",
    "minuten": 15,
    "einheitIds": [
      "lf14-l05-e01",
      "lf14-l02-e01",
      "lf14-l15-e01"
    ],
    "auftraege": [
      {
        "id": "lf14-praxis-1",
        "titel": "Dachablauf am Tiefpunkt setzen",
        "lernziel": "Du übst den Arbeitsschritt „Dachablauf am Tiefpunkt setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf14-l05-e01",
        "varianten": [
          {
            "id": "lf14-praxis-1-a",
            "art": "praxis",
            "titel": "Dachablauf am Tiefpunkt setzen",
            "auftrag": "Ziehe den Einlauf quer über die Dachfläche. Starte die Wasserprobe und vergleiche die Position mit dem Tiefpunkt.",
            "gegeben": [
              "Die linke Messkante liegt bei x = −3 m. Im Gefälleplan liegt der Tiefpunkt 1 m rechts davon. Bestimme seine Koordinate."
            ],
            "hinweis": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "ablauf",
                "label": "Ablaufposition x",
                "einheit": "m",
                "min": -3,
                "max": 3,
                "schritt": 0.5,
                "start": 0,
                "zielVon": -2,
                "zielBis": -2,
                "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum liegt der Ablauf am geplanten Tiefpunkt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Wasser folgt dem Gefälle. Ein höher liegender Ablauf kann tieferes Wasser nicht vollständig erfassen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Wasser erst über die Attika steigen muss",
                  "Damit Gefälle keine Bedeutung mehr hat",
                  "Damit das zufließende Wasser den Einlauf erreicht"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Gefällefläche ansehen",
                "erklaerung": "Der Nullpunkt liegt in der Mitte."
              },
              {
                "titel": "Tiefpunkt finden",
                "erklaerung": "Das Wasser läuft entlang der Gefällefläche."
              },
              {
                "titel": "Ablauf versetzen",
                "erklaerung": "Am Tiefpunkt treffen die Wege zusammen."
              },
              {
                "titel": "Wasser zum Einlauf testen",
                "erklaerung": "Nur ein passend gesetzter Einlauf nimmt das Wasser dort auf."
              }
            ],
            "verstehen": "Wasser folgt dem Gefälle. Ein höher liegender Ablauf kann tieferes Wasser nicht vollständig erfassen."
          },
          {
            "id": "lf14-praxis-1-b",
            "art": "praxis",
            "titel": "Dachablauf am Tiefpunkt setzen",
            "auftrag": "Ziehe den Einlauf quer über die Dachfläche. Starte die Wasserprobe und vergleiche die Position mit dem Tiefpunkt.",
            "gegeben": [
              "Die linke Messkante liegt bei x = −3 m. Im Gefälleplan liegt der Tiefpunkt 5 m rechts davon. Bestimme seine Koordinate."
            ],
            "hinweis": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "ablauf",
                "label": "Ablaufposition x",
                "einheit": "m",
                "min": -3,
                "max": 3,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum liegt der Ablauf am geplanten Tiefpunkt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Wasser folgt dem Gefälle. Ein höher liegender Ablauf kann tieferes Wasser nicht vollständig erfassen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit das zufließende Wasser den Einlauf erreicht",
                  "Damit Wasser erst über die Attika steigen muss",
                  "Damit Gefälle keine Bedeutung mehr hat"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Gefällefläche ansehen",
                "erklaerung": "Der Nullpunkt liegt in der Mitte."
              },
              {
                "titel": "Tiefpunkt finden",
                "erklaerung": "Das Wasser läuft entlang der Gefällefläche."
              },
              {
                "titel": "Ablauf versetzen",
                "erklaerung": "Am Tiefpunkt treffen die Wege zusammen."
              },
              {
                "titel": "Wasser zum Einlauf testen",
                "erklaerung": "Nur ein passend gesetzter Einlauf nimmt das Wasser dort auf."
              }
            ],
            "verstehen": "Wasser folgt dem Gefälle. Ein höher liegender Ablauf kann tieferes Wasser nicht vollständig erfassen."
          }
        ]
      },
      {
        "id": "lf14-praxis-2",
        "titel": "Manschette umlaufend anschließen",
        "lernziel": "Du übst den Arbeitsschritt „Manschette umlaufend anschließen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf14-l02-e01",
        "varianten": [
          {
            "id": "lf14-praxis-2-a",
            "art": "praxis",
            "titel": "Manschette umlaufend anschließen",
            "auftrag": "Schließe die Manschette mit dem Drehgriff. Ziehe die Oberkante der Aufkantung auf das berechnete Maß.",
            "gegeben": [
              "Der Anschluss muss einmal vollständig um die Öffnung führen. Fertige Abdichtungsebene: 50 mm über Bezug; Oberkante laut Plan: 200 mm. Bestimme Anschlusswinkel und wirksame Aufkantungshöhe."
            ],
            "hinweis": "Der dargestellte Anschluss ist umlaufend geschlossen.",
            "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen. Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "manschette",
                "label": "Geschlossener Umfang",
                "einheit": "°",
                "min": 60,
                "max": 360,
                "schritt": 30,
                "start": 90,
                "zielVon": 360,
                "zielBis": 360,
                "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "aufkantung",
                "label": "Höhe nach Schulzeichnung",
                "einheit": "mm",
                "min": 50,
                "max": 200,
                "schritt": 10,
                "start": 50,
                "zielVon": 150,
                "zielBis": 150,
                "erklaerung": "Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Folge kann eine Lücke im umlaufenden Anschluss haben?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Abdichtungsebene muss auch am Übergang durchgängig angeschlossen sein.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Eine hohe Aufkantung verschließt jede seitliche Lücke",
                  "Wasser kann an der Unterbrechung in den Aufbau gelangen",
                  "Der Anschluss wird dadurch dichter"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Rohrdurchdringung ansehen",
                "erklaerung": "Die Manschette umfasst das Rohr neben dem Ablauf."
              },
              {
                "titel": "Manschette umlaufend schließen",
                "erklaerung": "Eine Unterbrechung lässt eine offene Stelle zurück."
              },
              {
                "titel": "Aufkantung prüfen",
                "erklaerung": "Die Höhe wird ab der fertigen Ebene gemessen."
              },
              {
                "titel": "Wasser vom Anschluss ableiten",
                "erklaerung": "Prüfe den gesamten Umfang und die Höhe getrennt."
              }
            ],
            "verstehen": "Die Abdichtungsebene muss auch am Übergang durchgängig angeschlossen sein."
          },
          {
            "id": "lf14-praxis-2-b",
            "art": "praxis",
            "titel": "Manschette umlaufend anschließen",
            "auftrag": "Schließe die Manschette mit dem Drehgriff. Ziehe die Oberkante der Aufkantung auf das berechnete Maß.",
            "gegeben": [
              "Der Anschluss muss einmal vollständig um die Öffnung führen. Fertige Abdichtungsebene: 50 mm über Bezug; Oberkante laut Plan: 230 mm. Bestimme Anschlusswinkel und wirksame Aufkantungshöhe."
            ],
            "hinweis": "Der dargestellte Anschluss ist umlaufend geschlossen.",
            "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen. Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "manschette",
                "label": "Geschlossener Umfang",
                "einheit": "°",
                "min": 60,
                "max": 360,
                "schritt": 30,
                "start": 90,
                "zielVon": 360,
                "zielBis": 360,
                "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "aufkantung",
                "label": "Höhe nach Schulzeichnung",
                "einheit": "mm",
                "min": 50,
                "max": 200,
                "schritt": 10,
                "start": 50,
                "zielVon": 180,
                "zielBis": 180,
                "erklaerung": "Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Welche Folge kann eine Lücke im umlaufenden Anschluss haben?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Abdichtungsebene muss auch am Übergang durchgängig angeschlossen sein.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der Anschluss wird dadurch dichter",
                  "Eine hohe Aufkantung verschließt jede seitliche Lücke",
                  "Wasser kann an der Unterbrechung in den Aufbau gelangen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Rohrdurchdringung ansehen",
                "erklaerung": "Die Manschette umfasst das Rohr neben dem Ablauf."
              },
              {
                "titel": "Manschette umlaufend schließen",
                "erklaerung": "Eine Unterbrechung lässt eine offene Stelle zurück."
              },
              {
                "titel": "Aufkantung prüfen",
                "erklaerung": "Die Höhe wird ab der fertigen Ebene gemessen."
              },
              {
                "titel": "Wasser vom Anschluss ableiten",
                "erklaerung": "Prüfe den gesamten Umfang und die Höhe getrennt."
              }
            ],
            "verstehen": "Die Abdichtungsebene muss auch am Übergang durchgängig angeschlossen sein."
          }
        ]
      },
      {
        "id": "lf14-praxis-3",
        "titel": "Notwasserweg freihalten",
        "lernziel": "Du übst den Arbeitsschritt „Notwasserweg freihalten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf14-l05-e01",
        "varianten": [
          {
            "id": "lf14-praxis-3-a",
            "art": "praxis",
            "titel": "Notwasserweg freihalten",
            "auftrag": "Stelle die Schwelle ein und öffne den Auslauf. Starte die Stauprobe mit verschlossenem Hauptablauf.",
            "gegeben": [
              "Der Tiefpunkt liegt 2 cm über der Bezugsebene; die Unterkante des Notüberlaufs 12 cm. Ermittle die Höhendifferenz. Prüfe zusätzlich, ob der Austritt frei ist.",
              "Der Test zeigt den Anstau schematisch und setzt eine dichte Fläche für die Wasserstandsanzeige voraus. Offene Anschlussstellen werden separat geprüft."
            ],
            "hinweis": "Die Unterkante entspricht der vorgegebenen Schulplanung.",
            "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung. Der separat vorgesehene Notwasserweg wird nicht verschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "nothoehe",
                "label": "Unterkante Notüberlauf",
                "einheit": "cm",
                "min": 2,
                "max": 20,
                "schritt": 1,
                "start": 4,
                "zielVon": 10,
                "zielBis": 10,
                "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "notfrei",
                "label": "Notwasserweg offen",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Der separat vorgesehene Notwasserweg wird nicht verschlossen.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Warum braucht der Notwasserweg einen eigenen funktionsfähigen Austritt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Notentwässerung muss im vorgesehenen Fall Wasser kontrolliert ableiten, auch wenn die Hauptentwässerung nicht ausreicht.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit er seine zusätzliche Entwässerungsaufgabe erfüllen kann",
                  "Damit er grundsätzlich verschlossen bleiben kann",
                  "Damit die Hauptentwässerung nicht mehr nötig ist"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Hauptablauf blockiert zeigen",
                "erklaerung": "Der Hauptablauf ist bei dieser Probe blockiert."
              },
              {
                "titel": "Wasserstand steigen lassen",
                "erklaerung": "Der Wasserspiegel steigt bis zur Schwelle."
              },
              {
                "titel": "Notüberlauf erreichen",
                "erklaerung": "Bei freiem Notüberlauf tritt Wasser am separaten Auslauf aus."
              },
              {
                "titel": "Wasser durch freien Notweg ableiten",
                "erklaerung": "Vergleiche den Stau mit der Aufkantung. Prüfe auch die Manschette."
              }
            ],
            "verstehen": "Notentwässerung muss im vorgesehenen Fall Wasser kontrolliert ableiten, auch wenn die Hauptentwässerung nicht ausreicht."
          },
          {
            "id": "lf14-praxis-3-b",
            "art": "praxis",
            "titel": "Notwasserweg freihalten",
            "auftrag": "Stelle die Schwelle ein und öffne den Auslauf. Starte die Stauprobe mit verschlossenem Hauptablauf.",
            "gegeben": [
              "Der Tiefpunkt liegt 2 cm über der Bezugsebene; die Unterkante des Notüberlaufs 14 cm. Ermittle die Höhendifferenz. Prüfe zusätzlich, ob der Austritt frei ist.",
              "Der Test zeigt den Anstau schematisch und setzt eine dichte Fläche für die Wasserstandsanzeige voraus. Offene Anschlussstellen werden separat geprüft."
            ],
            "hinweis": "Die Unterkante entspricht der vorgegebenen Schulplanung.",
            "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung. Der separat vorgesehene Notwasserweg wird nicht verschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "nothoehe",
                "label": "Unterkante Notüberlauf",
                "einheit": "cm",
                "min": 2,
                "max": 20,
                "schritt": 1,
                "start": 4,
                "zielVon": 12,
                "zielBis": 12,
                "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "notfrei",
                "label": "Notwasserweg offen",
                "einheit": "",
                "min": 0,
                "max": 1,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Der separat vorgesehene Notwasserweg wird nicht verschlossen.",
                "steuerung": "schalter",
                "spalten": 1
              },
              {
                "id": "begruendung",
                "label": "Warum braucht der Notwasserweg einen eigenen funktionsfähigen Austritt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Notentwässerung muss im vorgesehenen Fall Wasser kontrolliert ableiten, auch wenn die Hauptentwässerung nicht ausreicht.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit die Hauptentwässerung nicht mehr nötig ist",
                  "Damit er seine zusätzliche Entwässerungsaufgabe erfüllen kann",
                  "Damit er grundsätzlich verschlossen bleiben kann"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Hauptablauf blockiert zeigen",
                "erklaerung": "Der Hauptablauf ist bei dieser Probe blockiert."
              },
              {
                "titel": "Wasserstand steigen lassen",
                "erklaerung": "Der Wasserspiegel steigt bis zur Schwelle."
              },
              {
                "titel": "Notüberlauf erreichen",
                "erklaerung": "Bei freiem Notüberlauf tritt Wasser am separaten Auslauf aus."
              },
              {
                "titel": "Wasser durch freien Notweg ableiten",
                "erklaerung": "Vergleiche den Stau mit der Aufkantung. Prüfe auch die Manschette."
              }
            ],
            "verstehen": "Notentwässerung muss im vorgesehenen Fall Wasser kontrolliert ableiten, auch wenn die Hauptentwässerung nicht ausreicht."
          }
        ]
      }
    ]
  },
  {
    "id": "lf15-praxis",
    "version": 4,
    "lfId": "lf15",
    "art": "praxis",
    "titel": "Fensterbank und Fassadenanschluss",
    "kurz": "Fensterbank nach außen neigen · Seitliche Endstücke einsetzen · Tropfkante von der Fassade abrücken",
    "lernziel": "Du untersuchst Neigung, Endstücke und Tropfkante einer Fensterbank und ihren Einfluss auf die Wasserführung.",
    "minuten": 15,
    "einheitIds": [
      "lf15-l03-e01",
      "lf15-l01-e01"
    ],
    "auftraege": [
      {
        "id": "lf15-praxis-1",
        "titel": "Fensterbank nach außen neigen",
        "lernziel": "Du übst den Arbeitsschritt „Fensterbank nach außen neigen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf15-l03-e01",
        "varianten": [
          {
            "id": "lf15-praxis-1-a",
            "art": "praxis",
            "titel": "Fensterbank nach außen neigen",
            "auftrag": "Ziehe die Vorderkante der Fensterbank nach unten und beobachte den Wasserlauf. Bestimme den Winkel aus dem Plan.",
            "gegeben": [
              "Die Winkelmarke der Fensterbank liegt 7° gegenüber einer Hilfslinie, die um 2° zur Gegenseite geneigt ist. Bestimme die resultierende Neigung nach außen."
            ],
            "hinweis": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "bankwinkel",
                "label": "Neigung nach außen",
                "einheit": "°",
                "min": -5,
                "max": 10,
                "schritt": 1,
                "start": -3,
                "zielVon": 5,
                "zielBis": 5,
                "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was bewirkt eine Neigung der Fensterbank zur Wand?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Neigungsrichtung bestimmt, wohin Oberflächenwasser läuft.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die Neigung hat keinen Einfluss auf den Wasserweg",
                  "Wasser wird zur Anschlussseite an der Wand geführt",
                  "Wasser wird immer sicher nach außen geführt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Fensterdetail öffnen",
                "erklaerung": "Die Wand steht hinten."
              },
              {
                "titel": "Bankneigung einstellen",
                "erklaerung": "Beobachte die Vorderkante von der Seite."
              },
              {
                "titel": "Wassertropfen verfolgen",
                "erklaerung": "Bei Gefälle zur Wand läuft Wasser zurück."
              },
              {
                "titel": "Äußeren Ablauf kontrollieren",
                "erklaerung": "Bei waagerechter Bank bleibt es stehen."
              }
            ],
            "verstehen": "Die Neigungsrichtung bestimmt, wohin Oberflächenwasser läuft."
          },
          {
            "id": "lf15-praxis-1-b",
            "art": "praxis",
            "titel": "Fensterbank nach außen neigen",
            "auftrag": "Ziehe die Vorderkante der Fensterbank nach unten und beobachte den Wasserlauf. Bestimme den Winkel aus dem Plan.",
            "gegeben": [
              "Die Winkelmarke der Fensterbank liegt 9° gegenüber einer Hilfslinie, die um 2° zur Gegenseite geneigt ist. Bestimme die resultierende Neigung nach außen."
            ],
            "hinweis": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "bankwinkel",
                "label": "Neigung nach außen",
                "einheit": "°",
                "min": -5,
                "max": 10,
                "schritt": 1,
                "start": -3,
                "zielVon": 7,
                "zielBis": 7,
                "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was bewirkt eine Neigung der Fensterbank zur Wand?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Neigungsrichtung bestimmt, wohin Oberflächenwasser läuft.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Wasser wird immer sicher nach außen geführt",
                  "Die Neigung hat keinen Einfluss auf den Wasserweg",
                  "Wasser wird zur Anschlussseite an der Wand geführt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Fensterdetail öffnen",
                "erklaerung": "Die Wand steht hinten."
              },
              {
                "titel": "Bankneigung einstellen",
                "erklaerung": "Beobachte die Vorderkante von der Seite."
              },
              {
                "titel": "Wassertropfen verfolgen",
                "erklaerung": "Bei Gefälle zur Wand läuft Wasser zurück."
              },
              {
                "titel": "Äußeren Ablauf kontrollieren",
                "erklaerung": "Bei waagerechter Bank bleibt es stehen."
              }
            ],
            "verstehen": "Die Neigungsrichtung bestimmt, wohin Oberflächenwasser läuft."
          }
        ]
      },
      {
        "id": "lf15-praxis-2",
        "titel": "Seitliche Endstücke einsetzen",
        "lernziel": "Du übst den Arbeitsschritt „Seitliche Endstücke einsetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf15-l03-e01",
        "varianten": [
          {
            "id": "lf15-praxis-2-a",
            "art": "praxis",
            "titel": "Seitliche Endstücke einsetzen",
            "auftrag": "Setze die Endstücke links und rechts ein und beobachte die Wasserwege an der Laibung.",
            "gegeben": [
              "Für dieses Systemdetail sind beide passenden Endstücke vorgesehen."
            ],
            "hinweis": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "endstuecke",
                "label": "Seitliche Endstücke",
                "einheit": "Felder",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Wozu dienen passende Endstücke im dargestellten System?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die seitlichen Abschlüsse gehören zur vorgesehenen Führung und Begrenzung des Wasserwegs.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Sie begrenzen den seitlichen Wasserweg entsprechend dem Detail",
                  "Sie ersetzen jedes Gefälle",
                  "Sie sind lediglich farbliche Markierungen"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Offene Bankenden ansehen",
                "erklaerung": "Die Enden grenzen an die Laibung."
              },
              {
                "titel": "Linkes Endstück einsetzen",
                "erklaerung": "Ein fehlendes Stück lässt eine Seite offen."
              },
              {
                "titel": "Rechtes Endstück einsetzen",
                "erklaerung": "Prüfe die andere Seite unabhängig davon."
              },
              {
                "titel": "Seitlichen Übergang kontrollieren",
                "erklaerung": "Beide Enden sollen das Wasser auf der Bank halten."
              }
            ],
            "verstehen": "Die seitlichen Abschlüsse gehören zur vorgesehenen Führung und Begrenzung des Wasserwegs."
          },
          {
            "id": "lf15-praxis-2-b",
            "art": "praxis",
            "titel": "Seitliche Endstücke einsetzen",
            "auftrag": "Setze die Endstücke links und rechts ein und beobachte die Wasserwege an der Laibung.",
            "gegeben": [
              "Für dieses Systemdetail sind beide passenden Endstücke vorgesehen."
            ],
            "hinweis": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "endstuecke",
                "label": "Seitliche Endstücke",
                "einheit": "Felder",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
                "steuerung": "maske",
                "spalten": 2
              },
              {
                "id": "begruendung",
                "label": "Wozu dienen passende Endstücke im dargestellten System?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die seitlichen Abschlüsse gehören zur vorgesehenen Führung und Begrenzung des Wasserwegs.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Sie sind lediglich farbliche Markierungen",
                  "Sie begrenzen den seitlichen Wasserweg entsprechend dem Detail",
                  "Sie ersetzen jedes Gefälle"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Offene Bankenden ansehen",
                "erklaerung": "Die Enden grenzen an die Laibung."
              },
              {
                "titel": "Linkes Endstück einsetzen",
                "erklaerung": "Ein fehlendes Stück lässt eine Seite offen."
              },
              {
                "titel": "Rechtes Endstück einsetzen",
                "erklaerung": "Prüfe die andere Seite unabhängig davon."
              },
              {
                "titel": "Seitlichen Übergang kontrollieren",
                "erklaerung": "Beide Enden sollen das Wasser auf der Bank halten."
              }
            ],
            "verstehen": "Die seitlichen Abschlüsse gehören zur vorgesehenen Führung und Begrenzung des Wasserwegs."
          }
        ]
      },
      {
        "id": "lf15-praxis-3",
        "titel": "Tropfkante von der Fassade abrücken",
        "lernziel": "Du übst den Arbeitsschritt „Tropfkante von der Fassade abrücken“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf15-l01-e01",
        "varianten": [
          {
            "id": "lf15-praxis-3-a",
            "art": "praxis",
            "titel": "Tropfkante von der Fassade abrücken",
            "auftrag": "Ziehe die Tropfkante nach außen. Starte die Regenprobe und prüfe den Abstand vor der fertigen Fassade.",
            "gegeben": [
              "Vorderkante im Schulplan: 230 mm vor Bezug. Fertige Fassadenfläche: 200 mm vor Bezug. Bestimme den freien Überstand."
            ],
            "hinweis": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "tropf",
                "label": "Abstand der Tropfkante",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 5,
                "start": 0,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum liegt die Tropfkante vor der Fassade?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Abtropfstelle soll Wasser von der Fassadenfläche lösen und kontrolliert abgeben.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Wasser gezielt an der Fassade zurückläuft",
                  "Damit kein Fensteranschluss mehr nötig ist",
                  "Damit Wasser vor der Fassadenfläche abtropfen kann"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Vordere Bankkante ansehen",
                "erklaerung": "Das Wasser trifft auf die Fensterbank."
              },
              {
                "titel": "Abstand einstellen",
                "erklaerung": "Die Neigung gibt die Fließrichtung vor."
              },
              {
                "titel": "Wassertropfen ablösen lassen",
                "erklaerung": "Die Abschlüsse begrenzen den seitlichen Weg."
              },
              {
                "titel": "Fassade hinter der Kante prüfen",
                "erklaerung": "Verfolge die Tropfen bis vor die Wand."
              }
            ],
            "verstehen": "Die Abtropfstelle soll Wasser von der Fassadenfläche lösen und kontrolliert abgeben."
          },
          {
            "id": "lf15-praxis-3-b",
            "art": "praxis",
            "titel": "Tropfkante von der Fassade abrücken",
            "auftrag": "Ziehe die Tropfkante nach außen. Starte die Regenprobe und prüfe den Abstand vor der fertigen Fassade.",
            "gegeben": [
              "Vorderkante im Schulplan: 240 mm vor Bezug. Fertige Fassadenfläche: 200 mm vor Bezug. Bestimme den freien Überstand."
            ],
            "hinweis": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "tropf",
                "label": "Abstand der Tropfkante",
                "einheit": "mm",
                "min": 0,
                "max": 60,
                "schritt": 5,
                "start": 0,
                "zielVon": 40,
                "zielBis": 40,
                "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum liegt die Tropfkante vor der Fassade?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Abtropfstelle soll Wasser von der Fassadenfläche lösen und kontrolliert abgeben.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Damit Wasser vor der Fassadenfläche abtropfen kann",
                  "Damit Wasser gezielt an der Fassade zurückläuft",
                  "Damit kein Fensteranschluss mehr nötig ist"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Vordere Bankkante ansehen",
                "erklaerung": "Das Wasser trifft auf die Fensterbank."
              },
              {
                "titel": "Abstand einstellen",
                "erklaerung": "Die Neigung gibt die Fließrichtung vor."
              },
              {
                "titel": "Wassertropfen ablösen lassen",
                "erklaerung": "Die Abschlüsse begrenzen den seitlichen Weg."
              },
              {
                "titel": "Fassade hinter der Kante prüfen",
                "erklaerung": "Verfolge die Tropfen bis vor die Wand."
              }
            ],
            "verstehen": "Die Abtropfstelle soll Wasser von der Fassadenfläche lösen und kontrolliert abgeben."
          }
        ]
      }
    ]
  },
  {
    "id": "lf16-praxis",
    "version": 4,
    "lfId": "lf16",
    "art": "praxis",
    "titel": "PV auf Tragpunkten statt auf Ziegeln",
    "kurz": "Dachhaken am Tragplan setzen · Montageschienen von der Deckung freihalten · Modulneigung im Sonnenmodell untersuchen",
    "lernziel": "Du setzt Dachhaken nach Tragplan, hältst Schienen von der Deckung frei und untersuchst die Modulneigung.",
    "minuten": 15,
    "einheitIds": [
      "lf16-l04-e01",
      "lf16-l16-e01",
      "lf16-l01-e01"
    ],
    "auftraege": [
      {
        "id": "lf16-praxis-1",
        "titel": "Dachhaken am Tragplan setzen",
        "lernziel": "Du übst den Arbeitsschritt „Dachhaken am Tragplan setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf16-l04-e01",
        "varianten": [
          {
            "id": "lf16-praxis-1-a",
            "art": "praxis",
            "titel": "Dachhaken am Tragplan setzen",
            "auftrag": "Setze die Haken anhand des Tragplans. Die Nummern entsprechen den neun Feldern von oben links nach unten rechts.",
            "gegeben": [
              "Schulplan: Tragpunkte an den vier äußeren Rasterecken; die übrigen fünf Punkte sind hier nicht freigegeben."
            ],
            "hinweis": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "haken",
                "label": "Dachhaken setzen",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 325,
                "zielBis": 325,
                "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum darf ein Dachhaken seine Last nicht nur in den Ziegel leiten?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Die Befestigung muss ihre Last über die vorgesehenen Bauteile in die tragende Konstruktion übertragen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil der geplante Lastweg bis in die Tragkonstruktion reichen muss",
                  "Weil ein beliebiger Ziegel jede PV-Last tragen kann",
                  "Weil die Modulfarbe die Last aufnimmt"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Tragwerk unter der Deckung ansehen",
                "erklaerung": "Die Traghölzer verlaufen unter der Deckung."
              },
              {
                "titel": "Freigegebene Punkte finden",
                "erklaerung": "Die Planpunkte sind für die Lastübertragung vorgesehen."
              },
              {
                "titel": "Haken einsetzen",
                "erklaerung": "Ein gesetzter Haken bleibt für die Schienen erhalten."
              },
              {
                "titel": "Lastweg in die Sparren verfolgen",
                "erklaerung": "Vergleiche die Auflager mit dem Plan."
              }
            ],
            "verstehen": "Die Befestigung muss ihre Last über die vorgesehenen Bauteile in die tragende Konstruktion übertragen."
          },
          {
            "id": "lf16-praxis-1-b",
            "art": "praxis",
            "titel": "Dachhaken am Tragplan setzen",
            "auftrag": "Setze die Haken anhand des Tragplans. Die Nummern entsprechen den neun Feldern von oben links nach unten rechts.",
            "gegeben": [
              "Schulplan: Tragpunkte an den vier äußeren Rasterecken; die übrigen fünf Punkte sind hier nicht freigegeben."
            ],
            "hinweis": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "haken",
                "label": "Dachhaken setzen",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 325,
                "zielBis": 325,
                "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum darf ein Dachhaken seine Last nicht nur in den Ziegel leiten?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Befestigung muss ihre Last über die vorgesehenen Bauteile in die tragende Konstruktion übertragen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil die Modulfarbe die Last aufnimmt",
                  "Weil der geplante Lastweg bis in die Tragkonstruktion reichen muss",
                  "Weil ein beliebiger Ziegel jede PV-Last tragen kann"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Tragwerk unter der Deckung ansehen",
                "erklaerung": "Die Traghölzer verlaufen unter der Deckung."
              },
              {
                "titel": "Freigegebene Punkte finden",
                "erklaerung": "Die Planpunkte sind für die Lastübertragung vorgesehen."
              },
              {
                "titel": "Haken einsetzen",
                "erklaerung": "Ein gesetzter Haken bleibt für die Schienen erhalten."
              },
              {
                "titel": "Lastweg in die Sparren verfolgen",
                "erklaerung": "Vergleiche die Auflager mit dem Plan."
              }
            ],
            "verstehen": "Die Befestigung muss ihre Last über die vorgesehenen Bauteile in die tragende Konstruktion übertragen."
          }
        ]
      },
      {
        "id": "lf16-praxis-2",
        "titel": "Montageschienen von der Deckung freihalten",
        "lernziel": "Du übst den Arbeitsschritt „Montageschienen von der Deckung freihalten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf16-l16-e01",
        "varianten": [
          {
            "id": "lf16-praxis-2-a",
            "art": "praxis",
            "titel": "Montageschienen von der Deckung freihalten",
            "auftrag": "Hebe die Schienen am Griff an. Prüfe die Luft zwischen Deckung und Unterkante sowie die Auflager der Schienen.",
            "gegeben": [
              "Unterkante der Schiene: 100 mm über Bezug. Höchster Deckpunkt: 60 mm über Bezug. Bestimme den freien Abstand."
            ],
            "hinweis": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "schiene",
                "label": "Freier Modellabstand",
                "einheit": "mm",
                "min": 0,
                "max": 100,
                "schritt": 5,
                "start": 0,
                "zielVon": 40,
                "zielBis": 40,
                "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was muss außer dem freien Schienenabstand geprüft werden?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Ein freier Abstand ist nur ein Detail. Befestigung, Lastabtragung und Systemausführung bleiben erforderlich.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Nur ob die Schiene blank ist",
                  "Nichts, der Abstand beweist bereits die ganze Standsicherheit",
                  "Der vollständige Befestigungs- und Lastabtragungsplan"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Dachhaken ansehen",
                "erklaerung": "Die Haken bilden die Auflager."
              },
              {
                "titel": "Schienen einstellen",
                "erklaerung": "Die Schienen überspannen die Deckung."
              },
              {
                "titel": "Abstand zur Deckung kontrollieren",
                "erklaerung": "Prüfe die Unterkante an der höchsten Stelle."
              },
              {
                "titel": "Modul auf den Schienen zeigen",
                "erklaerung": "Auch bei ausreichendem Abstand müssen alle Auflager vorhanden sein."
              }
            ],
            "verstehen": "Ein freier Abstand ist nur ein Detail. Befestigung, Lastabtragung und Systemausführung bleiben erforderlich."
          },
          {
            "id": "lf16-praxis-2-b",
            "art": "praxis",
            "titel": "Montageschienen von der Deckung freihalten",
            "auftrag": "Hebe die Schienen am Griff an. Prüfe die Luft zwischen Deckung und Unterkante sowie die Auflager der Schienen.",
            "gegeben": [
              "Unterkante der Schiene: 110 mm über Bezug. Höchster Deckpunkt: 60 mm über Bezug. Bestimme den freien Abstand."
            ],
            "hinweis": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "schiene",
                "label": "Freier Modellabstand",
                "einheit": "mm",
                "min": 0,
                "max": 100,
                "schritt": 5,
                "start": 0,
                "zielVon": 50,
                "zielBis": 50,
                "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was muss außer dem freien Schienenabstand geprüft werden?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Ein freier Abstand ist nur ein Detail. Befestigung, Lastabtragung und Systemausführung bleiben erforderlich.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Der vollständige Befestigungs- und Lastabtragungsplan",
                  "Nur ob die Schiene blank ist",
                  "Nichts, der Abstand beweist bereits die ganze Standsicherheit"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Dachhaken ansehen",
                "erklaerung": "Die Haken bilden die Auflager."
              },
              {
                "titel": "Schienen einstellen",
                "erklaerung": "Die Schienen überspannen die Deckung."
              },
              {
                "titel": "Abstand zur Deckung kontrollieren",
                "erklaerung": "Prüfe die Unterkante an der höchsten Stelle."
              },
              {
                "titel": "Modul auf den Schienen zeigen",
                "erklaerung": "Auch bei ausreichendem Abstand müssen alle Auflager vorhanden sein."
              }
            ],
            "verstehen": "Ein freier Abstand ist nur ein Detail. Befestigung, Lastabtragung und Systemausführung bleiben erforderlich."
          }
        ]
      },
      {
        "id": "lf16-praxis-3",
        "titel": "Modulneigung im Sonnenmodell untersuchen",
        "lernziel": "Du übst den Arbeitsschritt „Modulneigung im Sonnenmodell untersuchen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf16-l01-e01",
        "varianten": [
          {
            "id": "lf16-praxis-3-a",
            "art": "praxis",
            "titel": "Modulneigung im Sonnenmodell untersuchen",
            "auftrag": "Neige das Modul am Griff. Vergleiche die blaue Flächennormale mit der gelben Sonnenrichtung. Kontrolliere auch die Unterkonstruktion.",
            "gegeben": [
              "Die Sonnenrichtung steht im Schulmodell 60° über der Waagerechten. Stelle das Modul so ein, dass seine Flächennormale in diese Richtung zeigt. Keine Ertragsprognose.",
              "Die Neigung bezieht sich auf die Waagerechte. Die Neigung am Scharnier ist ein Versuchsaufbau."
            ],
            "hinweis": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "modul",
                "label": "Modulneigung",
                "einheit": "°",
                "min": 0,
                "max": 70,
                "schritt": 5,
                "start": 0,
                "zielVon": 30,
                "zielBis": 30,
                "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was lässt sich aus diesem Sonnenmodell allein nicht ableiten?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Die Darstellung vergleicht einen geometrischen Einfallswinkel. Wetter, Verschattung und weitere Einflüsse fehlen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die dargestellte Richtung der Sonne",
                  "Der tatsächliche Jahresertrag einer PV-Anlage",
                  "Die eingestellte Modulneigung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Sonnenrichtung ansehen",
                "erklaerung": "Die gelbe Linie zeigt zur Sonne."
              },
              {
                "titel": "Modul neigen",
                "erklaerung": "Die blaue Linie steht senkrecht auf dem Modul."
              },
              {
                "titel": "Einfallswinkel vergleichen",
                "erklaerung": "Je kleiner der Winkel dazwischen, desto frontaler trifft das Licht auf."
              },
              {
                "titel": "Befestigte Anlage im Modell prüfen",
                "erklaerung": "Das Modell zeigt die Geometrie ohne Berechnung des Stromertrags."
              }
            ],
            "verstehen": "Die Darstellung vergleicht einen geometrischen Einfallswinkel. Wetter, Verschattung und weitere Einflüsse fehlen."
          },
          {
            "id": "lf16-praxis-3-b",
            "art": "praxis",
            "titel": "Modulneigung im Sonnenmodell untersuchen",
            "auftrag": "Neige das Modul am Griff. Vergleiche die blaue Flächennormale mit der gelben Sonnenrichtung. Kontrolliere auch die Unterkonstruktion.",
            "gegeben": [
              "Die Sonnenrichtung steht im Schulmodell 55° über der Waagerechten. Stelle das Modul so ein, dass seine Flächennormale in diese Richtung zeigt. Keine Ertragsprognose.",
              "Die Neigung bezieht sich auf die Waagerechte. Die Neigung am Scharnier ist ein Versuchsaufbau."
            ],
            "hinweis": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "modul",
                "label": "Modulneigung",
                "einheit": "°",
                "min": 0,
                "max": 70,
                "schritt": 5,
                "start": 0,
                "zielVon": 35,
                "zielBis": 35,
                "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
                "steuerung": "regler",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was lässt sich aus diesem Sonnenmodell allein nicht ableiten?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Die Darstellung vergleicht einen geometrischen Einfallswinkel. Wetter, Verschattung und weitere Einflüsse fehlen.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Die eingestellte Modulneigung",
                  "Die dargestellte Richtung der Sonne",
                  "Der tatsächliche Jahresertrag einer PV-Anlage"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Sonnenrichtung ansehen",
                "erklaerung": "Die gelbe Linie zeigt zur Sonne."
              },
              {
                "titel": "Modul neigen",
                "erklaerung": "Die blaue Linie steht senkrecht auf dem Modul."
              },
              {
                "titel": "Einfallswinkel vergleichen",
                "erklaerung": "Je kleiner der Winkel dazwischen, desto frontaler trifft das Licht auf."
              },
              {
                "titel": "Befestigte Anlage im Modell prüfen",
                "erklaerung": "Das Modell zeigt die Geometrie ohne Berechnung des Stromertrags."
              }
            ],
            "verstehen": "Die Darstellung vergleicht einen geometrischen Einfallswinkel. Wetter, Verschattung und weitere Einflüsse fehlen."
          }
        ]
      }
    ]
  },
  {
    "id": "lf17-praxis",
    "version": 4,
    "lfId": "lf17",
    "art": "praxis",
    "titel": "Schäden finden, ersetzen und nachprüfen",
    "kurz": "Schadhafte Ziegel am Dach finden · Defekte Teile im Modell ersetzen · Rinne reinigen und Regen nachprüfen",
    "lernziel": "Du findest schadhafte Ziegel, ersetzt die betroffenen Teile und prüfst den Wasserweg nach der Reinigung.",
    "minuten": 15,
    "einheitIds": [
      "lf17-l02-e01",
      "lf17-l01-e01",
      "lf17-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf17-praxis-1",
        "titel": "Schadhafte Ziegel am Dach finden",
        "lernziel": "Du übst den Arbeitsschritt „Schadhafte Ziegel am Dach finden“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf17-l02-e01",
        "varianten": [
          {
            "id": "lf17-praxis-1-a",
            "art": "praxis",
            "titel": "Schadhafte Ziegel am Dach finden",
            "auftrag": "Untersuche das Dach. Wähle nur gebrochene oder fehlende Ziegel. Helle Linien mit dunkler Bruchkante kennzeichnen Risse.",
            "gegeben": [
              "Nicht jedes farblich leicht abweichende, unbeschädigte Teil ist ein Schaden. Das Modell zeigt die konkreten Bruchstellen."
            ],
            "hinweis": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "schaden",
                "label": "Schadstellen markieren",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 290,
                "zielBis": 290,
                "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum wird nicht jeder farblich andere Ziegel ersetzt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Eine sichtbare Farbabweichung allein beweist keinen Funktionsschaden. Der Befund muss konkret beurteilt werden.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil gebrochene Ziegel nie Schäden sind",
                  "Weil ausschließlich die Farbe ein Schadenkriterium ist",
                  "Weil der konkrete Zustand und die Funktion entscheidend sind"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Dachfläche absuchen",
                "erklaerung": "Betrachte das ganze Feld."
              },
              {
                "titel": "Bruchstellen erkennen",
                "erklaerung": "Suche nach Brüchen und offenen Stellen."
              },
              {
                "titel": "Betroffene Ziegel markieren",
                "erklaerung": "Ein Farbunterschied allein ist kein Bruch."
              },
              {
                "titel": "Befund vollständig prüfen",
                "erklaerung": "Die Markierungen bilden deinen Befund."
              }
            ],
            "verstehen": "Eine sichtbare Farbabweichung allein beweist keinen Funktionsschaden. Der Befund muss konkret beurteilt werden."
          },
          {
            "id": "lf17-praxis-1-b",
            "art": "praxis",
            "titel": "Schadhafte Ziegel am Dach finden",
            "auftrag": "Untersuche das Dach. Wähle nur gebrochene oder fehlende Ziegel. Helle Linien mit dunkler Bruchkante kennzeichnen Risse.",
            "gegeben": [
              "Nicht jedes farblich leicht abweichende, unbeschädigte Teil ist ein Schaden. Das Modell zeigt die konkreten Bruchstellen."
            ],
            "hinweis": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 0,
            "dauer": 8,
            "felder": [
              {
                "id": "schaden",
                "label": "Schadstellen markieren",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 81,
                "zielBis": 81,
                "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum wird nicht jeder farblich andere Ziegel ersetzt?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Eine sichtbare Farbabweichung allein beweist keinen Funktionsschaden. Der Befund muss konkret beurteilt werden.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil der konkrete Zustand und die Funktion entscheidend sind",
                  "Weil gebrochene Ziegel nie Schäden sind",
                  "Weil ausschließlich die Farbe ein Schadenkriterium ist"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Dachfläche absuchen",
                "erklaerung": "Betrachte das ganze Feld."
              },
              {
                "titel": "Bruchstellen erkennen",
                "erklaerung": "Suche nach Brüchen und offenen Stellen."
              },
              {
                "titel": "Betroffene Ziegel markieren",
                "erklaerung": "Ein Farbunterschied allein ist kein Bruch."
              },
              {
                "titel": "Befund vollständig prüfen",
                "erklaerung": "Die Markierungen bilden deinen Befund."
              }
            ],
            "verstehen": "Eine sichtbare Farbabweichung allein beweist keinen Funktionsschaden. Der Befund muss konkret beurteilt werden."
          }
        ]
      },
      {
        "id": "lf17-praxis-2",
        "titel": "Defekte Teile im Modell ersetzen",
        "lernziel": "Du übst den Arbeitsschritt „Defekte Teile im Modell ersetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf17-l01-e01",
        "varianten": [
          {
            "id": "lf17-praxis-2-a",
            "art": "praxis",
            "titel": "Defekte Teile im Modell ersetzen",
            "auftrag": "Vergleiche deinen Befund mit der Deckung. Setze Ersatz nur an den Schadstellen ein. Ein zweites Antippen nimmt das Ersatzteil zurück.",
            "gegeben": [
              "Ersetze im Schulfall genau die drei Schadstellen. Intakte Nachbarteile bleiben erhalten."
            ],
            "hinweis": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "ersetzt",
                "label": "Schadhafte Teile ersetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 290,
                "zielBis": 290,
                "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was gehört nach dem Ersetzen zur Kontrolle?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Ein Ersatzteil muss zum Bestand passen und richtig sitzen. Danach werden Anschluss, Wasserweg und Befestigung kontrolliert.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Nur die Farbe der Verpackung",
                  "Sitz, Anschlüsse, Wasserführung und vorgesehene Befestigung",
                  "Nur die Anzahl übrig gebliebener Ziegel"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Defekte Teile ansehen",
                "erklaerung": "Die Markierungen zeigen deinen Befund."
              },
              {
                "titel": "Betroffene Teile herausnehmen",
                "erklaerung": "Neue Teile tragen eine helle Kennzeichnung."
              },
              {
                "titel": "Passende Teile einsetzen",
                "erklaerung": "Ein unerkannter Schaden bleibt im Modell erhalten."
              },
              {
                "titel": "Geschlossene Deckung prüfen",
                "erklaerung": "Prüfe auch, ob du intakte Teile unnötig ersetzt hast."
              }
            ],
            "verstehen": "Ein Ersatzteil muss zum Bestand passen und richtig sitzen. Danach werden Anschluss, Wasserweg und Befestigung kontrolliert."
          },
          {
            "id": "lf17-praxis-2-b",
            "art": "praxis",
            "titel": "Defekte Teile im Modell ersetzen",
            "auftrag": "Vergleiche deinen Befund mit der Deckung. Setze Ersatz nur an den Schadstellen ein. Ein zweites Antippen nimmt das Ersatzteil zurück.",
            "gegeben": [
              "Ersetze im Schulfall genau die drei Schadstellen. Intakte Nachbarteile bleiben erhalten."
            ],
            "hinweis": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 1,
            "dauer": 8,
            "felder": [
              {
                "id": "ersetzt",
                "label": "Schadhafte Teile ersetzen",
                "einheit": "Felder",
                "min": 0,
                "max": 511,
                "schritt": 1,
                "start": 0,
                "zielVon": 81,
                "zielBis": 81,
                "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Was gehört nach dem Ersetzen zur Kontrolle?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 3,
                "zielBis": 3,
                "erklaerung": "Ein Ersatzteil muss zum Bestand passen und richtig sitzen. Danach werden Anschluss, Wasserweg und Befestigung kontrolliert.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Nur die Anzahl übrig gebliebener Ziegel",
                  "Nur die Farbe der Verpackung",
                  "Sitz, Anschlüsse, Wasserführung und vorgesehene Befestigung"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Defekte Teile ansehen",
                "erklaerung": "Die Markierungen zeigen deinen Befund."
              },
              {
                "titel": "Betroffene Teile herausnehmen",
                "erklaerung": "Neue Teile tragen eine helle Kennzeichnung."
              },
              {
                "titel": "Passende Teile einsetzen",
                "erklaerung": "Ein unerkannter Schaden bleibt im Modell erhalten."
              },
              {
                "titel": "Geschlossene Deckung prüfen",
                "erklaerung": "Prüfe auch, ob du intakte Teile unnötig ersetzt hast."
              }
            ],
            "verstehen": "Ein Ersatzteil muss zum Bestand passen und richtig sitzen. Danach werden Anschluss, Wasserweg und Befestigung kontrolliert."
          }
        ]
      },
      {
        "id": "lf17-praxis-3",
        "titel": "Rinne reinigen und Regen nachprüfen",
        "lernziel": "Du übst den Arbeitsschritt „Rinne reinigen und Regen nachprüfen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "einheitId": "lf17-l01-e01",
        "varianten": [
          {
            "id": "lf17-praxis-3-a",
            "art": "praxis",
            "titel": "Rinne reinigen und Regen nachprüfen",
            "auftrag": "Entferne das Laub abschnittsweise. Starte die Regenprobe und prüfe die reparierte Deckung sowie den Weg zum Ablauf rechts.",
            "gegeben": [
              "Du übernimmst deine Deckung aus den ersten beiden Aufträgen. Der Ablauf liegt rechts. Eine markierte Zahl an der Rinne bedeutet, dass dort noch Laub liegt."
            ],
            "hinweis": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "wartung",
                "label": "Abschnitte mit Laub",
                "einheit": "Felder",
                "min": 0,
                "max": 7,
                "schritt": 1,
                "start": 7,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum folgt auf die Reinigung noch eine Funktionskontrolle?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 1,
                "zielBis": 1,
                "erklaerung": "Entfernte Verschmutzung beweist noch keinen durchgängigen intakten Wasserweg.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil Übergänge und Abfluss danach weiterhin fehlerhaft sein können",
                  "Weil leere Rinnen automatisch dicht und richtig angeschlossen sind",
                  "Weil jede Reinigung alle Schäden repariert"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Instandgesetzte Fläche ansehen",
                "erklaerung": "Regen trifft auf die drei Ziegelbahnen."
              },
              {
                "titel": "Abflussbehinderung finden",
                "erklaerung": "Offene Schäden lassen Wasser unter die Deckung gelangen."
              },
              {
                "titel": "Rinne reinigen",
                "erklaerung": "An der Traufe fließt das Wasser nach rechts."
              },
              {
                "titel": "Regentest zur Nachkontrolle",
                "erklaerung": "Verfolge den Weg bis zum Fallrohr und prüfe auf Rückstau."
              }
            ],
            "verstehen": "Entfernte Verschmutzung beweist noch keinen durchgängigen intakten Wasserweg."
          },
          {
            "id": "lf17-praxis-3-b",
            "art": "praxis",
            "titel": "Rinne reinigen und Regen nachprüfen",
            "auftrag": "Entferne das Laub abschnittsweise. Starte die Regenprobe und prüfe die reparierte Deckung sowie den Weg zum Ablauf rechts.",
            "gegeben": [
              "Du übernimmst deine Deckung aus den ersten beiden Aufträgen. Der Ablauf liegt rechts. Eine markierte Zahl an der Rinne bedeutet, dass dort noch Laub liegt."
            ],
            "hinweis": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 2,
            "dauer": 8,
            "felder": [
              {
                "id": "wartung",
                "label": "Abschnitte mit Laub",
                "einheit": "Felder",
                "min": 0,
                "max": 7,
                "schritt": 1,
                "start": 7,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
                "steuerung": "maske",
                "spalten": 3
              },
              {
                "id": "begruendung",
                "label": "Warum folgt auf die Reinigung noch eine Funktionskontrolle?",
                "einheit": "",
                "min": 0,
                "max": 3,
                "schritt": 1,
                "start": 0,
                "zielVon": 2,
                "zielBis": 2,
                "erklaerung": "Entfernte Verschmutzung beweist noch keinen durchgängigen intakten Wasserweg.",
                "steuerung": "auswahl",
                "spalten": 1,
                "optionen": [
                  "Weil jede Reinigung alle Schäden repariert",
                  "Weil Übergänge und Abfluss danach weiterhin fehlerhaft sein können",
                  "Weil leere Rinnen automatisch dicht und richtig angeschlossen sind"
                ]
              }
            ],
            "schritte": [
              {
                "titel": "Instandgesetzte Fläche ansehen",
                "erklaerung": "Regen trifft auf die drei Ziegelbahnen."
              },
              {
                "titel": "Abflussbehinderung finden",
                "erklaerung": "Offene Schäden lassen Wasser unter die Deckung gelangen."
              },
              {
                "titel": "Rinne reinigen",
                "erklaerung": "An der Traufe fließt das Wasser nach rechts."
              },
              {
                "titel": "Regentest zur Nachkontrolle",
                "erklaerung": "Verfolge den Weg bis zum Fallrohr und prüfe auf Rückstau."
              }
            ],
            "verstehen": "Entfernte Verschmutzung beweist noch keinen durchgängigen intakten Wasserweg."
          }
        ]
      }
    ]
  }
];

// Frühere Bauteile werden aus derselben Planvariante übernommen. Die
// Momentaufnahme enthält Originalmaße und Belegungen, keine alten Punkte.
function mitWerkstueck(d: LernspielDefinition): LernspielDefinition {
  if (!["lf13a","lf13b","lf14","lf15","lf16","lf17"].includes(d.lfId) || d.version !== 4) return d;
  return {...d, auftraege:d.auftraege.map((a,i)=>({
    ...a, varianten:a.varianten.map((v,plan)=>{
      if (v.art!=="praxis") return v;
      const teile=d.auftraege.slice(0,i).flatMap((vorher,j)=>{
        const quelle=vorher.varianten[plan];
        if (quelle.art!=="praxis") return [];
        return quelle.felder.filter(f=>f.id!=="begruendung").map(f=>({
          ...f, id:"vor"+(j+1)+"-"+f.id, label:f.label+" aus Auftrag "+(j+1),
          erklaerung:"Prüfe in Auftrag "+(j+1)+" das Feld „"+f.label+"“. "+f.erklaerung,
        }));
      });
      return {...v, felder:[...v.felder,...teile]};
    }),
  }))};
}

export const PRAXIS_SPIELE = grundformen.map(mitWerkstueck);
