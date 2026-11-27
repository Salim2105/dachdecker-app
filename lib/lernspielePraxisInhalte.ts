import type { LernspielDefinition } from "@/lib/lernspieleTypen";

export const PRAXIS_SPIELE: LernspielDefinition[] = [
  {
    "id": "lf02-praxis",
    "version": 1,
    "lfId": "lf02",
    "art": "praxis",
    "titel": "Das Ziegeldach selbst eindecken",
    "kurz": "Latten am Sparren einteilen · Ziegel tatsächlich einsetzen · Passstück anzeichnen und schneiden",
    "lernziel": "Du teilst eine Dachfläche ein, setzt überdeckende Ziegel ein und planst ein passendes Schnittstück.",
    "minuten": 15,
    "einheitIds": [
      "lf02-l06-e01",
      "lf02-l01-e01",
      "lf02-l08-e01"
    ],
    "auftraege": [
      {
        "id": "lf02-praxis-1",
        "titel": "Latten am Sparren einteilen",
        "lernziel": "Du übst den Arbeitsschritt „Latten am Sparren einteilen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf02-praxis-1-a",
            "art": "praxis",
            "titel": "Latten am Sparren einteilen",
            "auftrag": "Verändere den Lattenabstand. Schau, wie die Reihen über das ganze Dach wandern.",
            "gegeben": [
              "Die Einteilungsstrecke dieses Schulmodells beträgt 335 cm bei zehn gleichen Abständen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Bezug an der Traufe",
                "erklaerung": "Die Einteilungsstrecke dieses Schulmodells beträgt 335 cm bei zehn gleichen Abständen."
              },
              {
                "titel": "Latten anlegen",
                "erklaerung": "Verändere den Lattenabstand. Schau, wie die Reihen über das ganze Dach wandern."
              },
              {
                "titel": "Reihen bis oben prüfen",
                "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände."
              },
              {
                "titel": "Einteilung gegenprüfen",
                "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände."
              }
            ]
          },
          {
            "id": "lf02-praxis-1-b",
            "art": "praxis",
            "titel": "Latten am Sparren einteilen",
            "auftrag": "Verändere den Lattenabstand. Schau, wie die Reihen über das ganze Dach wandern.",
            "gegeben": [
              "Die Einteilungsstrecke dieses Schulmodells beträgt 340 cm bei zehn gleichen Abständen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Bezug an der Traufe",
                "erklaerung": "Die Einteilungsstrecke dieses Schulmodells beträgt 340 cm bei zehn gleichen Abständen."
              },
              {
                "titel": "Latten anlegen",
                "erklaerung": "Verändere den Lattenabstand. Schau, wie die Reihen über das ganze Dach wandern."
              },
              {
                "titel": "Reihen bis oben prüfen",
                "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände."
              },
              {
                "titel": "Einteilung gegenprüfen",
                "erklaerung": "Einteilungsstrecke durch zehn teilen. Die Darstellung zeigt zehn gleich große Abstände."
              }
            ]
          }
        ]
      },
      {
        "id": "lf02-praxis-2",
        "titel": "Ziegel tatsächlich einsetzen",
        "lernziel": "Du übst den Arbeitsschritt „Ziegel tatsächlich einsetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf02-praxis-2-a",
            "art": "praxis",
            "titel": "Ziegel tatsächlich einsetzen",
            "auftrag": "Tippe die leeren Dachplätze an und baue die Deckfläche Reihe für Reihe auf.",
            "gegeben": [
              "Zwölf Plätze werden vom unteren Rand nach oben mit passenden Ziegeln geschlossen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Untere Reihe einhängen",
                "erklaerung": "Zwölf Plätze werden vom unteren Rand nach oben mit passenden Ziegeln geschlossen."
              },
              {
                "titel": "Nächste Reihe überdecken",
                "erklaerung": "Tippe die leeren Dachplätze an und baue die Deckfläche Reihe für Reihe auf."
              },
              {
                "titel": "Falze und Fugen ansehen",
                "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere."
              },
              {
                "titel": "Wasser über die Fläche führen",
                "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere."
              }
            ]
          },
          {
            "id": "lf02-praxis-2-b",
            "art": "praxis",
            "titel": "Ziegel tatsächlich einsetzen",
            "auftrag": "Tippe die leeren Dachplätze an und baue die Deckfläche Reihe für Reihe auf.",
            "gegeben": [
              "Zwölf Plätze werden vom unteren Rand nach oben mit passenden Ziegeln geschlossen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Untere Reihe einhängen",
                "erklaerung": "Zwölf Plätze werden vom unteren Rand nach oben mit passenden Ziegeln geschlossen."
              },
              {
                "titel": "Nächste Reihe überdecken",
                "erklaerung": "Tippe die leeren Dachplätze an und baue die Deckfläche Reihe für Reihe auf."
              },
              {
                "titel": "Falze und Fugen ansehen",
                "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere."
              },
              {
                "titel": "Wasser über die Fläche führen",
                "erklaerung": "Alle zwölf vorgesehenen Plätze sind geschlossen. Die obere Reihe überdeckt im Modell die untere."
              }
            ]
          }
        ]
      },
      {
        "id": "lf02-praxis-3",
        "titel": "Passstück anzeichnen und schneiden",
        "lernziel": "Du übst den Arbeitsschritt „Passstück anzeichnen und schneiden“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf02-praxis-3-a",
            "art": "praxis",
            "titel": "Passstück anzeichnen und schneiden",
            "auftrag": "Verschiebe den Anriss am Einzelziegel. Beim Test fährt die virtuelle Säge entlang deiner Linie und das Reststück löst sich.",
            "gegeben": [
              "Die Anschlussschablone trifft im Schulmodell bei 62 Prozent der Ziegelbreite auf die Bezugskante.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante finden",
                "erklaerung": "Die Anschlussschablone trifft im Schulmodell bei 62 Prozent der Ziegelbreite auf die Bezugskante."
              },
              {
                "titel": "Anriss mit Schablone vergleichen",
                "erklaerung": "Verschiebe den Anriss am Einzelziegel. Beim Test fährt die virtuelle Säge entlang deiner Linie und das Reststück löst sich."
              },
              {
                "titel": "Virtuellen Schnitt verfolgen",
                "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben."
              },
              {
                "titel": "Nutzstück und Reststück trennen",
                "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben."
              }
            ]
          },
          {
            "id": "lf02-praxis-3-b",
            "art": "praxis",
            "titel": "Passstück anzeichnen und schneiden",
            "auftrag": "Verschiebe den Anriss am Einzelziegel. Beim Test fährt die virtuelle Säge entlang deiner Linie und das Reststück löst sich.",
            "gegeben": [
              "Die Anschlussschablone trifft im Schulmodell bei 58 Prozent der Ziegelbreite auf die Bezugskante.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante finden",
                "erklaerung": "Die Anschlussschablone trifft im Schulmodell bei 58 Prozent der Ziegelbreite auf die Bezugskante."
              },
              {
                "titel": "Anriss mit Schablone vergleichen",
                "erklaerung": "Verschiebe den Anriss am Einzelziegel. Beim Test fährt die virtuelle Säge entlang deiner Linie und das Reststück löst sich."
              },
              {
                "titel": "Virtuellen Schnitt verfolgen",
                "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben."
              },
              {
                "titel": "Nutzstück und Reststück trennen",
                "erklaerung": "Der Anriss muss an der vorgegebenen Schablone liegen. Kein reales Produktmaß oder Bearbeitungsverfahren wird dadurch freigegeben."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf03-praxis",
    "version": 1,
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
        "varianten": [
          {
            "id": "lf03-praxis-1-a",
            "art": "praxis",
            "titel": "Stoßfugen versetzen",
            "auftrag": "Verschiebe jede zweite Steinreihe und vergleiche die Fugenlinien.",
            "gegeben": [
              "Der dargestellte Halbverband verlangt einen Versatz von einer halben Steinlänge.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Erste Schicht ansehen",
                "erklaerung": "Der dargestellte Halbverband verlangt einen Versatz von einer halben Steinlänge."
              },
              {
                "titel": "Zweite Schicht verschieben",
                "erklaerung": "Verschiebe jede zweite Steinreihe und vergleiche die Fugenlinien."
              },
              {
                "titel": "Stoßfugen verfolgen",
                "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt."
              },
              {
                "titel": "Verband über alle Reihen prüfen",
                "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt."
              }
            ]
          },
          {
            "id": "lf03-praxis-1-b",
            "art": "praxis",
            "titel": "Stoßfugen versetzen",
            "auftrag": "Verschiebe jede zweite Steinreihe und vergleiche die Fugenlinien.",
            "gegeben": [
              "Der dargestellte Halbverband verlangt einen Versatz von einer halben Steinlänge.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Erste Schicht ansehen",
                "erklaerung": "Der dargestellte Halbverband verlangt einen Versatz von einer halben Steinlänge."
              },
              {
                "titel": "Zweite Schicht verschieben",
                "erklaerung": "Verschiebe jede zweite Steinreihe und vergleiche die Fugenlinien."
              },
              {
                "titel": "Stoßfugen verfolgen",
                "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt."
              },
              {
                "titel": "Verband über alle Reihen prüfen",
                "erklaerung": "Beim dargestellten Halbverband sind die Stoßfugen um eine halbe Steinlänge versetzt."
              }
            ]
          }
        ]
      },
      {
        "id": "lf03-praxis-2",
        "titel": "Mörtelbett mit der Kelle herstellen",
        "lernziel": "Du übst den Arbeitsschritt „Mörtelbett mit der Kelle herstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf03-praxis-2-a",
            "art": "praxis",
            "titel": "Mörtelbett mit der Kelle herstellen",
            "auftrag": "Tippe die neun Bereiche des Mörtelbetts an. Die Kelle zieht darüber und die Lücken werden gefüllt.",
            "gegeben": [
              "Das vorgegebene Lager dieses Modells wird vollflächig vorbereitet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lagerfläche vorbereiten",
                "erklaerung": "Das vorgegebene Lager dieses Modells wird vollflächig vorbereitet."
              },
              {
                "titel": "Mörtel mit der Kelle verteilen",
                "erklaerung": "Tippe die neun Bereiche des Mörtelbetts an. Die Kelle zieht darüber und die Lücken werden gefüllt."
              },
              {
                "titel": "Steine in das Bett setzen",
                "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen."
              },
              {
                "titel": "Lagerfuge kontrollieren",
                "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen."
              }
            ]
          },
          {
            "id": "lf03-praxis-2-b",
            "art": "praxis",
            "titel": "Mörtelbett mit der Kelle herstellen",
            "auftrag": "Tippe die neun Bereiche des Mörtelbetts an. Die Kelle zieht darüber und die Lücken werden gefüllt.",
            "gegeben": [
              "Das vorgegebene Lager dieses Modells wird vollflächig vorbereitet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lagerfläche vorbereiten",
                "erklaerung": "Das vorgegebene Lager dieses Modells wird vollflächig vorbereitet."
              },
              {
                "titel": "Mörtel mit der Kelle verteilen",
                "erklaerung": "Tippe die neun Bereiche des Mörtelbetts an. Die Kelle zieht darüber und die Lücken werden gefüllt."
              },
              {
                "titel": "Steine in das Bett setzen",
                "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen."
              },
              {
                "titel": "Lagerfuge kontrollieren",
                "erklaerung": "Im vereinbarten vollflächigen Schulmodell bleiben keine unbeabsichtigten Fehlstellen."
              }
            ]
          }
        ]
      },
      {
        "id": "lf03-praxis-3",
        "titel": "Wand mit dem Lot prüfen",
        "lernziel": "Du übst den Arbeitsschritt „Wand mit dem Lot prüfen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf03-praxis-3-a",
            "art": "praxis",
            "titel": "Wand mit dem Lot prüfen",
            "auftrag": "Neige die Wand und bringe sie wieder ins Lot. Das Lot bleibt unabhängig davon senkrecht hängen.",
            "gegeben": [
              "Die Kontrollwand soll lotrecht stehen; Sollabweichung 0 Grad.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lot ansetzen",
                "erklaerung": "Die Kontrollwand soll lotrecht stehen; Sollabweichung 0 Grad."
              },
              {
                "titel": "Wand und Lotschnur vergleichen",
                "erklaerung": "Neige die Wand und bringe sie wieder ins Lot. Das Lot bleibt unabhängig davon senkrecht hängen."
              },
              {
                "titel": "Neigung korrigieren",
                "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung."
              },
              {
                "titel": "Senkrechte kontrollieren",
                "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung."
              }
            ]
          },
          {
            "id": "lf03-praxis-3-b",
            "art": "praxis",
            "titel": "Wand mit dem Lot prüfen",
            "auftrag": "Neige die Wand und bringe sie wieder ins Lot. Das Lot bleibt unabhängig davon senkrecht hängen.",
            "gegeben": [
              "Die Kontrollwand soll lotrecht stehen; Sollabweichung 0 Grad.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lot ansetzen",
                "erklaerung": "Die Kontrollwand soll lotrecht stehen; Sollabweichung 0 Grad."
              },
              {
                "titel": "Wand und Lotschnur vergleichen",
                "erklaerung": "Neige die Wand und bringe sie wieder ins Lot. Das Lot bleibt unabhängig davon senkrecht hängen."
              },
              {
                "titel": "Neigung korrigieren",
                "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung."
              },
              {
                "titel": "Senkrechte kontrollieren",
                "erklaerung": "Die Wand steht senkrecht. Das frei hängende Lot zeigt die Schwerkraftrichtung."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf04-praxis",
    "version": 1,
    "lfId": "lf04",
    "art": "praxis",
    "titel": "Bewehrung, Beton und Nachbehandlung",
    "kurz": "Betondeckung mit Abstandhaltern sichern · Vier Betonierbereiche verdichten · Jungen Beton schützen",
    "lernziel": "Du ordnest Bewehrung und Abstandhalter an, bearbeitest Betonierbereiche und schützt den jungen Beton.",
    "minuten": 15,
    "einheitIds": [
      "lf04-l04-e01",
      "lf04-l03-e01",
      "lf04-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf04-praxis-1",
        "titel": "Betondeckung mit Abstandhaltern sichern",
        "lernziel": "Du übst den Arbeitsschritt „Betondeckung mit Abstandhaltern sichern“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf04-praxis-1-a",
            "art": "praxis",
            "titel": "Betondeckung mit Abstandhaltern sichern",
            "auftrag": "Hebe die Bewehrung mit den Abstandhaltern an. Der Schnitt zeigt den Abstand zur Schalung.",
            "gegeben": [
              "Der Bewehrungsplan dieses Beispiels schreibt 30 mm untere Betondeckung vor. Die Dicke ist zur Sichtbarkeit überhöht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Schalungsboden ansehen",
                "erklaerung": "Der Bewehrungsplan dieses Beispiels schreibt 30 mm untere Betondeckung vor. Die Dicke ist zur Sichtbarkeit überhöht."
              },
              {
                "titel": "Abstandhalter einstellen",
                "erklaerung": "Hebe die Bewehrung mit den Abstandhaltern an. Der Schnitt zeigt den Abstand zur Schalung."
              },
              {
                "titel": "Bewehrungslage kontrollieren",
                "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung."
              },
              {
                "titel": "Beton im Schnitt einbauen",
                "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung."
              }
            ]
          },
          {
            "id": "lf04-praxis-1-b",
            "art": "praxis",
            "titel": "Betondeckung mit Abstandhaltern sichern",
            "auftrag": "Hebe die Bewehrung mit den Abstandhaltern an. Der Schnitt zeigt den Abstand zur Schalung.",
            "gegeben": [
              "Der Bewehrungsplan dieses Beispiels schreibt 35 mm untere Betondeckung vor. Die Dicke ist zur Sichtbarkeit überhöht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Schalungsboden ansehen",
                "erklaerung": "Der Bewehrungsplan dieses Beispiels schreibt 35 mm untere Betondeckung vor. Die Dicke ist zur Sichtbarkeit überhöht."
              },
              {
                "titel": "Abstandhalter einstellen",
                "erklaerung": "Hebe die Bewehrung mit den Abstandhaltern an. Der Schnitt zeigt den Abstand zur Schalung."
              },
              {
                "titel": "Bewehrungslage kontrollieren",
                "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung."
              },
              {
                "titel": "Beton im Schnitt einbauen",
                "erklaerung": "Der Abstand folgt genau diesem Bewehrungsplan; er ist keine allgemeine Mindestbetondeckung."
              }
            ]
          }
        ]
      },
      {
        "id": "lf04-praxis-2",
        "titel": "Vier Betonierbereiche verdichten",
        "lernziel": "Du übst den Arbeitsschritt „Vier Betonierbereiche verdichten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf04-praxis-2-a",
            "art": "praxis",
            "titel": "Vier Betonierbereiche verdichten",
            "auftrag": "Wähle die vier gezeigten Einbaubereiche nacheinander an. Die virtuelle Rüttelnadel taucht ein und Lufteinschlüsse verschwinden.",
            "gegeben": [
              "Alle vier vorgegebenen Bereiche des Schulbauteils werden mit dem dargestellten geeigneten Verfahren erfasst.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Frischbeton einbauen",
                "erklaerung": "Alle vier vorgegebenen Bereiche des Schulbauteils werden mit dem dargestellten geeigneten Verfahren erfasst."
              },
              {
                "titel": "Rüttelnadel zum Bereich führen",
                "erklaerung": "Wähle die vier gezeigten Einbaubereiche nacheinander an. Die virtuelle Rüttelnadel taucht ein und Lufteinschlüsse verschwinden."
              },
              {
                "titel": "Lufteinschlüsse vermindern",
                "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest."
              },
              {
                "titel": "Oberfläche prüfen",
                "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest."
              }
            ]
          },
          {
            "id": "lf04-praxis-2-b",
            "art": "praxis",
            "titel": "Vier Betonierbereiche verdichten",
            "auftrag": "Wähle die vier gezeigten Einbaubereiche nacheinander an. Die virtuelle Rüttelnadel taucht ein und Lufteinschlüsse verschwinden.",
            "gegeben": [
              "Alle vier vorgegebenen Bereiche des Schulbauteils werden mit dem dargestellten geeigneten Verfahren erfasst.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Frischbeton einbauen",
                "erklaerung": "Alle vier vorgegebenen Bereiche des Schulbauteils werden mit dem dargestellten geeigneten Verfahren erfasst."
              },
              {
                "titel": "Rüttelnadel zum Bereich führen",
                "erklaerung": "Wähle die vier gezeigten Einbaubereiche nacheinander an. Die virtuelle Rüttelnadel taucht ein und Lufteinschlüsse verschwinden."
              },
              {
                "titel": "Lufteinschlüsse vermindern",
                "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest."
              },
              {
                "titel": "Oberfläche prüfen",
                "erklaerung": "Jeder vorgesehene Bereich ist erfasst. Das Spiel legt keine realen Rüttelzeiten oder Eintauchabstände fest."
              }
            ]
          }
        ]
      },
      {
        "id": "lf04-praxis-3",
        "titel": "Jungen Beton schützen",
        "lernziel": "Du übst den Arbeitsschritt „Jungen Beton schützen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf04-praxis-3-a",
            "art": "praxis",
            "titel": "Jungen Beton schützen",
            "auftrag": "Lege die Schutzfolie auf und aktiviere die im Schulfall vorgesehene Feuchthaltung.",
            "gegeben": [
              "Für diesen Fall sind Abdeckung und Feuchthaltung als Nachbehandlung festgelegt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Frische Oberfläche prüfen",
                "erklaerung": "Für diesen Fall sind Abdeckung und Feuchthaltung als Nachbehandlung festgelegt."
              },
              {
                "titel": "Abdeckung auflegen",
                "erklaerung": "Lege die Schutzfolie auf und aktiviere die im Schulfall vorgesehene Feuchthaltung."
              },
              {
                "titel": "Feuchthaltung zeigen",
                "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton."
              },
              {
                "titel": "Geschützte Oberfläche vergleichen",
                "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton. Die Nachbehandlung richtet sich nach dem festgelegten Verfahren und den Umgebungsbedingungen."
              }
            ]
          },
          {
            "id": "lf04-praxis-3-b",
            "art": "praxis",
            "titel": "Jungen Beton schützen",
            "auftrag": "Lege die Schutzfolie auf und aktiviere die im Schulfall vorgesehene Feuchthaltung.",
            "gegeben": [
              "Für diesen Fall sind Abdeckung und Feuchthaltung als Nachbehandlung festgelegt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Frische Oberfläche prüfen",
                "erklaerung": "Für diesen Fall sind Abdeckung und Feuchthaltung als Nachbehandlung festgelegt."
              },
              {
                "titel": "Abdeckung auflegen",
                "erklaerung": "Lege die Schutzfolie auf und aktiviere die im Schulfall vorgesehene Feuchthaltung."
              },
              {
                "titel": "Feuchthaltung zeigen",
                "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton."
              },
              {
                "titel": "Geschützte Oberfläche vergleichen",
                "erklaerung": "Die vorgesehene Abdeckung schützt den jungen Beton. Die Nachbehandlung richtet sich nach dem festgelegten Verfahren und den Umgebungsbedingungen."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf05-praxis",
    "version": 1,
    "lfId": "lf05",
    "art": "praxis",
    "titel": "Anreißen und Sägen am Holzmodell",
    "kurz": "Längenmaß am Balken anreißen · Gespanntes Musterstück virtuell sägen · Holz von nasser Fläche abrücken",
    "lernziel": "Du überträgst ein Maß auf Holz, spannst das virtuelle Werkstück und führst einen kontrollierten Schnitt aus.",
    "minuten": 15,
    "einheitIds": [
      "lf05-l08-e01",
      "lf05-l03-e01",
      "lf05-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf05-praxis-1",
        "titel": "Längenmaß am Balken anreißen",
        "lernziel": "Du übst den Arbeitsschritt „Längenmaß am Balken anreißen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf05-praxis-1-a",
            "art": "praxis",
            "titel": "Längenmaß am Balken anreißen",
            "auftrag": "Verschiebe den Winkel mit dem Anriss entlang des Balkens.",
            "gegeben": [
              "Das Nutzstück soll im Schulmodell 62 cm lang sein. Gemessen wird von der linken Bezugskante.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
                "max": 85,
                "schritt": 1,
                "start": 30,
                "zielVon": 62,
                "zielBis": 62,
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante festlegen",
                "erklaerung": "Das Nutzstück soll im Schulmodell 62 cm lang sein. Gemessen wird von der linken Bezugskante."
              },
              {
                "titel": "Winkel verschieben",
                "erklaerung": "Verschiebe den Winkel mit dem Anriss entlang des Balkens."
              },
              {
                "titel": "Anriss ziehen",
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft."
              },
              {
                "titel": "Nutzstück gegenprüfen",
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft."
              }
            ]
          },
          {
            "id": "lf05-praxis-1-b",
            "art": "praxis",
            "titel": "Längenmaß am Balken anreißen",
            "auftrag": "Verschiebe den Winkel mit dem Anriss entlang des Balkens.",
            "gegeben": [
              "Das Nutzstück soll im Schulmodell 68 cm lang sein. Gemessen wird von der linken Bezugskante.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
                "max": 85,
                "schritt": 1,
                "start": 30,
                "zielVon": 68,
                "zielBis": 68,
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Bezugskante festlegen",
                "erklaerung": "Das Nutzstück soll im Schulmodell 68 cm lang sein. Gemessen wird von der linken Bezugskante."
              },
              {
                "titel": "Winkel verschieben",
                "erklaerung": "Verschiebe den Winkel mit dem Anriss entlang des Balkens."
              },
              {
                "titel": "Anriss ziehen",
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft."
              },
              {
                "titel": "Nutzstück gegenprüfen",
                "erklaerung": "Der Schnitt wird vom festgelegten Bezug aus übertragen und vor dem Bearbeiten geprüft."
              }
            ]
          }
        ]
      },
      {
        "id": "lf05-praxis-2",
        "titel": "Gespanntes Musterstück virtuell sägen",
        "lernziel": "Du übst den Arbeitsschritt „Gespanntes Musterstück virtuell sägen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf05-praxis-2-a",
            "art": "praxis",
            "titel": "Gespanntes Musterstück virtuell sägen",
            "auftrag": "Spanne zuerst das virtuelle Werkstück. Führe dann vier Sägehübe aus; Säge und Schnittspalt reagieren auf jeden Hub.",
            "gegeben": [
              "Dies ist ein animiertes Handwerkzeugmodell. Reale Werkzeugbedienung erfolgt nach Einweisung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt.",
            "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt. Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 1,
            "dauer": 12,
            "felder": [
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
              }
            ],
            "schritte": [
              {
                "titel": "Auflage und Spannung prüfen",
                "erklaerung": "Dies ist ein animiertes Handwerkzeugmodell. Reale Werkzeugbedienung erfolgt nach Einweisung."
              },
              {
                "titel": "Säge am Anriss ansetzen",
                "erklaerung": "Spanne zuerst das virtuelle Werkstück. Führe dann vier Sägehübe aus; Säge und Schnittspalt reagieren auf jeden Hub."
              },
              {
                "titel": "Schnitt mit Hüben fortsetzen",
                "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt."
              },
              {
                "titel": "Abgetrenntes Stück kontrollieren",
                "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt. Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt."
              }
            ]
          },
          {
            "id": "lf05-praxis-2-b",
            "art": "praxis",
            "titel": "Gespanntes Musterstück virtuell sägen",
            "auftrag": "Spanne zuerst das virtuelle Werkstück. Führe dann vier Sägehübe aus; Säge und Schnittspalt reagieren auf jeden Hub.",
            "gegeben": [
              "Dies ist ein animiertes Handwerkzeugmodell. Reale Werkzeugbedienung erfolgt nach Einweisung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt.",
            "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt. Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf05",
            "station": 1,
            "dauer": 12,
            "felder": [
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
              }
            ],
            "schritte": [
              {
                "titel": "Auflage und Spannung prüfen",
                "erklaerung": "Dies ist ein animiertes Handwerkzeugmodell. Reale Werkzeugbedienung erfolgt nach Einweisung."
              },
              {
                "titel": "Säge am Anriss ansetzen",
                "erklaerung": "Spanne zuerst das virtuelle Werkstück. Führe dann vier Sägehübe aus; Säge und Schnittspalt reagieren auf jeden Hub."
              },
              {
                "titel": "Schnitt mit Hüben fortsetzen",
                "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt."
              },
              {
                "titel": "Abgetrenntes Stück kontrollieren",
                "erklaerung": "Die geeignete Auflage und Fixierung werden vor der Bearbeitung hergestellt. Der dargestellte Schnitt wird am gesicherten Musterstück vollständig ausgeführt."
              }
            ]
          }
        ]
      },
      {
        "id": "lf05-praxis-3",
        "titel": "Holz von nasser Fläche abrücken",
        "lernziel": "Du übst den Arbeitsschritt „Holz von nasser Fläche abrücken“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf05-praxis-3-a",
            "art": "praxis",
            "titel": "Holz von nasser Fläche abrücken",
            "auftrag": "Hebe die Holzauflage vom nassen Boden ab. Beobachte den Abstand im Detail.",
            "gegeben": [
              "Der Beispielplan sieht 30 mm Abstand zur nassen Kontaktfläche vor.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Nasse Kontaktzone erkennen",
                "erklaerung": "Der Beispielplan sieht 30 mm Abstand zur nassen Kontaktfläche vor."
              },
              {
                "titel": "Auflager anheben",
                "erklaerung": "Hebe die Holzauflage vom nassen Boden ab. Beobachte den Abstand im Detail."
              },
              {
                "titel": "Abstand im Schnitt sehen",
                "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung."
              },
              {
                "titel": "Feuchtekontakt vergleichen",
                "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung."
              }
            ]
          },
          {
            "id": "lf05-praxis-3-b",
            "art": "praxis",
            "titel": "Holz von nasser Fläche abrücken",
            "auftrag": "Hebe die Holzauflage vom nassen Boden ab. Beobachte den Abstand im Detail.",
            "gegeben": [
              "Der Beispielplan sieht 40 mm Abstand zur nassen Kontaktfläche vor.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Nasse Kontaktzone erkennen",
                "erklaerung": "Der Beispielplan sieht 40 mm Abstand zur nassen Kontaktfläche vor."
              },
              {
                "titel": "Auflager anheben",
                "erklaerung": "Hebe die Holzauflage vom nassen Boden ab. Beobachte den Abstand im Detail."
              },
              {
                "titel": "Abstand im Schnitt sehen",
                "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung."
              },
              {
                "titel": "Feuchtekontakt vergleichen",
                "erklaerung": "Der vorgegebene Abstand verhindert in diesem Detail den direkten Feuchtekontakt; reale Details erfordern die vollständige Planung."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf06-praxis",
    "version": 1,
    "lfId": "lf06",
    "art": "praxis",
    "titel": "Untergrund und Putz mit der Kelle",
    "kurz": "Lose Stellen am Untergrund entfernen · Putzfläche bearbeiten · Schichtdicke am Schnitt einstellen",
    "lernziel": "Du bereitest einen Putzgrund vor, bearbeitest die Fläche mit der Kelle und kontrollierst die Schichtdicke.",
    "minuten": 15,
    "einheitIds": [
      "lf06-l06-e01",
      "lf06-l05-e01",
      "lf06-l12-e01"
    ],
    "auftraege": [
      {
        "id": "lf06-praxis-1",
        "titel": "Lose Stellen am Untergrund entfernen",
        "lernziel": "Du übst den Arbeitsschritt „Lose Stellen am Untergrund entfernen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf06-praxis-1-a",
            "art": "praxis",
            "titel": "Lose Stellen am Untergrund entfernen",
            "auftrag": "Tippe die vier losen, dunklen Stellen an der Wand an. Die Oberfläche wird dort vorbereitet.",
            "gegeben": [
              "Im Schulfall sind diese vier markierten Stellen nicht tragfähig und müssen vor dem Auftrag bearbeitet werden.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
                "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt.",
                "steuerung": "maske",
                "spalten": 2
              }
            ],
            "schritte": [
              {
                "titel": "Untergrund ansehen",
                "erklaerung": "Im Schulfall sind diese vier markierten Stellen nicht tragfähig und müssen vor dem Auftrag bearbeitet werden."
              },
              {
                "titel": "Lose Stellen finden",
                "erklaerung": "Tippe die vier losen, dunklen Stellen an der Wand an. Die Oberfläche wird dort vorbereitet."
              },
              {
                "titel": "Stellen vorbereiten",
                "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt."
              },
              {
                "titel": "Tragfähige Fläche prüfen",
                "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt."
              }
            ]
          },
          {
            "id": "lf06-praxis-1-b",
            "art": "praxis",
            "titel": "Lose Stellen am Untergrund entfernen",
            "auftrag": "Tippe die vier losen, dunklen Stellen an der Wand an. Die Oberfläche wird dort vorbereitet.",
            "gegeben": [
              "Im Schulfall sind diese vier markierten Stellen nicht tragfähig und müssen vor dem Auftrag bearbeitet werden.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
                "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt.",
                "steuerung": "maske",
                "spalten": 2
              }
            ],
            "schritte": [
              {
                "titel": "Untergrund ansehen",
                "erklaerung": "Im Schulfall sind diese vier markierten Stellen nicht tragfähig und müssen vor dem Auftrag bearbeitet werden."
              },
              {
                "titel": "Lose Stellen finden",
                "erklaerung": "Tippe die vier losen, dunklen Stellen an der Wand an. Die Oberfläche wird dort vorbereitet."
              },
              {
                "titel": "Stellen vorbereiten",
                "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt."
              },
              {
                "titel": "Tragfähige Fläche prüfen",
                "erklaerung": "Die losen Bestandteile an allen vier markierten Stellen wurden entfernt."
              }
            ]
          }
        ]
      },
      {
        "id": "lf06-praxis-2",
        "titel": "Putzfläche bearbeiten",
        "lernziel": "Du übst den Arbeitsschritt „Putzfläche bearbeiten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf06-praxis-2-a",
            "art": "praxis",
            "titel": "Putzfläche bearbeiten",
            "auftrag": "Fahre die zwölf Wandfelder mit der virtuellen Kelle ab. Jede bearbeitete Stelle bekommt eine sichtbare Putzlage.",
            "gegeben": [
              "Die ausgewiesene Übungsfläche wird vollständig bearbeitet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet.",
            "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet.",
                "steuerung": "maske",
                "spalten": 4
              }
            ],
            "schritte": [
              {
                "titel": "Material an die Wand bringen",
                "erklaerung": "Die ausgewiesene Übungsfläche wird vollständig bearbeitet."
              },
              {
                "titel": "Kelle über die Felder führen",
                "erklaerung": "Fahre die zwölf Wandfelder mit der virtuellen Kelle ab. Jede bearbeitete Stelle bekommt eine sichtbare Putzlage."
              },
              {
                "titel": "Fläche schließen",
                "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet."
              },
              {
                "titel": "Oberfläche abziehen",
                "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet."
              }
            ]
          },
          {
            "id": "lf06-praxis-2-b",
            "art": "praxis",
            "titel": "Putzfläche bearbeiten",
            "auftrag": "Fahre die zwölf Wandfelder mit der virtuellen Kelle ab. Jede bearbeitete Stelle bekommt eine sichtbare Putzlage.",
            "gegeben": [
              "Die ausgewiesene Übungsfläche wird vollständig bearbeitet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet.",
            "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet.",
                "steuerung": "maske",
                "spalten": 4
              }
            ],
            "schritte": [
              {
                "titel": "Material an die Wand bringen",
                "erklaerung": "Die ausgewiesene Übungsfläche wird vollständig bearbeitet."
              },
              {
                "titel": "Kelle über die Felder führen",
                "erklaerung": "Fahre die zwölf Wandfelder mit der virtuellen Kelle ab. Jede bearbeitete Stelle bekommt eine sichtbare Putzlage."
              },
              {
                "titel": "Fläche schließen",
                "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet."
              },
              {
                "titel": "Oberfläche abziehen",
                "erklaerung": "Die gesamte vorgegebene Übungsfläche ist ohne offene Fehlstelle bearbeitet."
              }
            ]
          }
        ]
      },
      {
        "id": "lf06-praxis-3",
        "titel": "Schichtdicke am Schnitt einstellen",
        "lernziel": "Du übst den Arbeitsschritt „Schichtdicke am Schnitt einstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf06-praxis-3-a",
            "art": "praxis",
            "titel": "Schichtdicke am Schnitt einstellen",
            "auftrag": "Verändere die Putzdicke und sieh die Kante im seitlichen Schnitt.",
            "gegeben": [
              "Die Vorgabe dieses Übungsaufbaus ist 10 mm; die Darstellung überhöht die Dicke.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Schnittkante öffnen",
                "erklaerung": "Die Vorgabe dieses Übungsaufbaus ist 10 mm; die Darstellung überhöht die Dicke."
              },
              {
                "titel": "Dicke vergleichen",
                "erklaerung": "Verändere die Putzdicke und sieh die Kante im seitlichen Schnitt."
              },
              {
                "titel": "Vorgegebenes Maß einstellen",
                "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz."
              },
              {
                "titel": "Lage im Aufbau kontrollieren",
                "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz."
              }
            ]
          },
          {
            "id": "lf06-praxis-3-b",
            "art": "praxis",
            "titel": "Schichtdicke am Schnitt einstellen",
            "auftrag": "Verändere die Putzdicke und sieh die Kante im seitlichen Schnitt.",
            "gegeben": [
              "Die Vorgabe dieses Übungsaufbaus ist 12 mm; die Darstellung überhöht die Dicke.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Schnittkante öffnen",
                "erklaerung": "Die Vorgabe dieses Übungsaufbaus ist 12 mm; die Darstellung überhöht die Dicke."
              },
              {
                "titel": "Dicke vergleichen",
                "erklaerung": "Verändere die Putzdicke und sieh die Kante im seitlichen Schnitt."
              },
              {
                "titel": "Vorgegebenes Maß einstellen",
                "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz."
              },
              {
                "titel": "Lage im Aufbau kontrollieren",
                "erklaerung": "Die Dicke entspricht dem vorgegebenen Übungssystem, nicht einer allgemeinen Vorgabe für jeden Putz."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf07-praxis",
    "version": 1,
    "lfId": "lf07",
    "art": "praxis",
    "titel": "Rinne montieren und Wasser laufen lassen",
    "kurz": "Rinnenenden nach Plan ausrichten · Fallrohr unter dem Stutzen ausrichten · Laubstau selbst beseitigen",
    "lernziel": "Du richtest Rinne, Stutzen und Fallrohr zueinander aus und beobachtest den Wasserweg mit und ohne Laubstau.",
    "minuten": 15,
    "einheitIds": [
      "lf07-k01-e01",
      "lf07-k05-e01",
      "lf07-k01-e03"
    ],
    "auftraege": [
      {
        "id": "lf07-praxis-1",
        "titel": "Rinnenenden nach Plan ausrichten",
        "lernziel": "Du übst den Arbeitsschritt „Rinnenenden nach Plan ausrichten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf07-praxis-1-a",
            "art": "praxis",
            "titel": "Rinnenenden nach Plan ausrichten",
            "auftrag": "Verändere den Höhenunterschied der Rinnenenden. Das Wasser bewegt sich beim Test zum niedrigeren Ende.",
            "gegeben": [
              "Die Montagezeichnung gibt für dieses Rinnenstück 20 mm Höhenunterschied zum Stutzen vor; überhöhte Darstellung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Halterlinie ansehen",
                "erklaerung": "Die Montagezeichnung gibt für dieses Rinnenstück 20 mm Höhenunterschied zum Stutzen vor; überhöhte Darstellung."
              },
              {
                "titel": "Höhenunterschied einstellen",
                "erklaerung": "Verändere den Höhenunterschied der Rinnenenden. Das Wasser bewegt sich beim Test zum niedrigeren Ende."
              },
              {
                "titel": "Rinne einsetzen",
                "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle."
              },
              {
                "titel": "Wasser zum Stutzen verfolgen",
                "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle."
              }
            ]
          },
          {
            "id": "lf07-praxis-1-b",
            "art": "praxis",
            "titel": "Rinnenenden nach Plan ausrichten",
            "auftrag": "Verändere den Höhenunterschied der Rinnenenden. Das Wasser bewegt sich beim Test zum niedrigeren Ende.",
            "gegeben": [
              "Die Montagezeichnung gibt für dieses Rinnenstück 30 mm Höhenunterschied zum Stutzen vor; überhöhte Darstellung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Halterlinie ansehen",
                "erklaerung": "Die Montagezeichnung gibt für dieses Rinnenstück 30 mm Höhenunterschied zum Stutzen vor; überhöhte Darstellung."
              },
              {
                "titel": "Höhenunterschied einstellen",
                "erklaerung": "Verändere den Höhenunterschied der Rinnenenden. Das Wasser bewegt sich beim Test zum niedrigeren Ende."
              },
              {
                "titel": "Rinne einsetzen",
                "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle."
              },
              {
                "titel": "Wasser zum Stutzen verfolgen",
                "erklaerung": "Die Rinne folgt der vorgegebenen Montagezeichnung. Das Spiel behauptet kein allgemein vorgeschriebenes Rinnengefälle."
              }
            ]
          }
        ]
      },
      {
        "id": "lf07-praxis-2",
        "titel": "Fallrohr unter dem Stutzen ausrichten",
        "lernziel": "Du übst den Arbeitsschritt „Fallrohr unter dem Stutzen ausrichten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf07-praxis-2-a",
            "art": "praxis",
            "titel": "Fallrohr unter dem Stutzen ausrichten",
            "auftrag": "Verschiebe den Stutzen und verlängere das Fallrohr bis zur eingezeichneten Anschlussmarke.",
            "gegeben": [
              "Stutzenposition im Schulplan: 1.5 m ab Mitte. Anschlusslänge: 3 m.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Stutzenlage finden",
                "erklaerung": "Stutzenposition im Schulplan: 1.5 m ab Mitte. Anschlusslänge: 3 m."
              },
              {
                "titel": "Rohr verschieben",
                "erklaerung": "Verschiebe den Stutzen und verlängere das Fallrohr bis zur eingezeichneten Anschlussmarke."
              },
              {
                "titel": "Anschlusslänge einstellen",
                "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr."
              },
              {
                "titel": "Durchgehenden Wasserweg prüfen",
                "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr. Das Rohr erreicht die eingezeichnete Anschlussmarke."
              }
            ]
          },
          {
            "id": "lf07-praxis-2-b",
            "art": "praxis",
            "titel": "Fallrohr unter dem Stutzen ausrichten",
            "auftrag": "Verschiebe den Stutzen und verlängere das Fallrohr bis zur eingezeichneten Anschlussmarke.",
            "gegeben": [
              "Stutzenposition im Schulplan: -1.5 m ab Mitte. Anschlusslänge: 3 m.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Stutzenlage finden",
                "erklaerung": "Stutzenposition im Schulplan: -1.5 m ab Mitte. Anschlusslänge: 3 m."
              },
              {
                "titel": "Rohr verschieben",
                "erklaerung": "Verschiebe den Stutzen und verlängere das Fallrohr bis zur eingezeichneten Anschlussmarke."
              },
              {
                "titel": "Anschlusslänge einstellen",
                "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr."
              },
              {
                "titel": "Durchgehenden Wasserweg prüfen",
                "erklaerung": "Der Stutzen liegt am vorgegebenen Übergang zum Fallrohr. Das Rohr erreicht die eingezeichnete Anschlussmarke."
              }
            ]
          }
        ]
      },
      {
        "id": "lf07-praxis-3",
        "titel": "Laubstau selbst beseitigen",
        "lernziel": "Du übst den Arbeitsschritt „Laubstau selbst beseitigen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf07-praxis-3-a",
            "art": "praxis",
            "titel": "Laubstau selbst beseitigen",
            "auftrag": "Entferne das Laub aus den vier Rinnenabschnitten und wiederhole den Wassertest.",
            "gegeben": [
              "Dunkle Blätter behindern im Modell den Abfluss zum freien Stutzen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen.",
            "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "laub",
                "label": "Verbleibendes Laub",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 15,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen.",
                "steuerung": "maske",
                "spalten": 4
              }
            ],
            "schritte": [
              {
                "titel": "Regen in die Rinne leiten",
                "erklaerung": "Dunkle Blätter behindern im Modell den Abfluss zum freien Stutzen."
              },
              {
                "titel": "Stelle mit Rückstau sehen",
                "erklaerung": "Entferne das Laub aus den vier Rinnenabschnitten und wiederhole den Wassertest."
              },
              {
                "titel": "Laub entfernen",
                "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen."
              },
              {
                "titel": "Abfluss erneut testen",
                "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen."
              }
            ]
          },
          {
            "id": "lf07-praxis-3-b",
            "art": "praxis",
            "titel": "Laubstau selbst beseitigen",
            "auftrag": "Entferne das Laub aus den vier Rinnenabschnitten und wiederhole den Wassertest.",
            "gegeben": [
              "Dunkle Blätter behindern im Modell den Abfluss zum freien Stutzen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen.",
            "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf07",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "laub",
                "label": "Verbleibendes Laub",
                "einheit": "Felder",
                "min": 0,
                "max": 15,
                "schritt": 1,
                "start": 15,
                "zielVon": 0,
                "zielBis": 0,
                "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen.",
                "steuerung": "maske",
                "spalten": 4
              }
            ],
            "schritte": [
              {
                "titel": "Regen in die Rinne leiten",
                "erklaerung": "Dunkle Blätter behindern im Modell den Abfluss zum freien Stutzen."
              },
              {
                "titel": "Stelle mit Rückstau sehen",
                "erklaerung": "Entferne das Laub aus den vier Rinnenabschnitten und wiederhole den Wassertest."
              },
              {
                "titel": "Laub entfernen",
                "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen."
              },
              {
                "titel": "Abfluss erneut testen",
                "erklaerung": "Die vier Abschnitte sind frei. Erst danach kann das Wasser im Modell ungehindert weiterlaufen."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf08-praxis",
    "version": 1,
    "lfId": "lf08",
    "art": "praxis",
    "titel": "Dämmung und Luftdichtheit im Dach",
    "kurz": "Sparrengefache dämmen · Luftdichtheitsfugen schließen · Dämmstärke im Schnitt verändern",
    "lernziel": "Du füllst Sparrengefache, schließt Luftdichtheitsfugen und vergleichst die Wirkung verschiedener Dämmstärken.",
    "minuten": 15,
    "einheitIds": [
      "lf08-l01-e01",
      "lf08-l08-e01",
      "lf08-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf08-praxis-1",
        "titel": "Sparrengefache dämmen",
        "lernziel": "Du übst den Arbeitsschritt „Sparrengefache dämmen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf08-praxis-1-a",
            "art": "praxis",
            "titel": "Sparrengefache dämmen",
            "auftrag": "Fülle die sechs offenen Gefache. Nicht gedämmte Stellen bleiben im Wärmetest als rote Wärmewege sichtbar.",
            "gegeben": [
              "Im vereinbarten Beispielaufbau werden alle sechs Gefache ohne ungeplante Lücken gedämmt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
                "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen.",
                "steuerung": "maske",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Offene Gefache ansehen",
                "erklaerung": "Im vereinbarten Beispielaufbau werden alle sechs Gefache ohne ungeplante Lücken gedämmt."
              },
              {
                "titel": "Dämmstoff einsetzen",
                "erklaerung": "Fülle die sechs offenen Gefache. Nicht gedämmte Stellen bleiben im Wärmetest als rote Wärmewege sichtbar."
              },
              {
                "titel": "Lücken erkennen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen."
              },
              {
                "titel": "Wärmewege vergleichen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen."
              }
            ]
          },
          {
            "id": "lf08-praxis-1-b",
            "art": "praxis",
            "titel": "Sparrengefache dämmen",
            "auftrag": "Fülle die sechs offenen Gefache. Nicht gedämmte Stellen bleiben im Wärmetest als rote Wärmewege sichtbar.",
            "gegeben": [
              "Im vereinbarten Beispielaufbau werden alle sechs Gefache ohne ungeplante Lücken gedämmt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
                "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen.",
                "steuerung": "maske",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Offene Gefache ansehen",
                "erklaerung": "Im vereinbarten Beispielaufbau werden alle sechs Gefache ohne ungeplante Lücken gedämmt."
              },
              {
                "titel": "Dämmstoff einsetzen",
                "erklaerung": "Fülle die sechs offenen Gefache. Nicht gedämmte Stellen bleiben im Wärmetest als rote Wärmewege sichtbar."
              },
              {
                "titel": "Lücken erkennen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen."
              },
              {
                "titel": "Wärmewege vergleichen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind ohne ungeplante Dämmstofflücke geschlossen."
              }
            ]
          }
        ]
      },
      {
        "id": "lf08-praxis-2",
        "titel": "Luftdichtheitsfugen schließen",
        "lernziel": "Du übst den Arbeitsschritt „Luftdichtheitsfugen schließen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf08-praxis-2-a",
            "art": "praxis",
            "titel": "Luftdichtheitsfugen schließen",
            "auftrag": "Klebe die vier markierten Fugen ab. Die Luftströmungen gehen nur an geschlossenen Fugen zurück.",
            "gegeben": [
              "Die gezeigten vier Fugen sind im Schuldetail Teil der durchgehenden Luftdichtheitsschicht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Alle vier markierten Übergänge sind im Schuldetail geschlossen.",
            "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen.",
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
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen.",
                "steuerung": "maske",
                "spalten": 4
              }
            ],
            "schritte": [
              {
                "titel": "Raumseitige Ebene ansehen",
                "erklaerung": "Die gezeigten vier Fugen sind im Schuldetail Teil der durchgehenden Luftdichtheitsschicht."
              },
              {
                "titel": "Luftwege sichtbar machen",
                "erklaerung": "Klebe die vier markierten Fugen ab. Die Luftströmungen gehen nur an geschlossenen Fugen zurück."
              },
              {
                "titel": "Fugen abkleben",
                "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen."
              },
              {
                "titel": "Luftwege erneut vergleichen",
                "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen."
              }
            ]
          },
          {
            "id": "lf08-praxis-2-b",
            "art": "praxis",
            "titel": "Luftdichtheitsfugen schließen",
            "auftrag": "Klebe die vier markierten Fugen ab. Die Luftströmungen gehen nur an geschlossenen Fugen zurück.",
            "gegeben": [
              "Die gezeigten vier Fugen sind im Schuldetail Teil der durchgehenden Luftdichtheitsschicht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Alle vier markierten Übergänge sind im Schuldetail geschlossen.",
            "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen.",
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
                "max": 15,
                "schritt": 1,
                "start": 0,
                "zielVon": 15,
                "zielBis": 15,
                "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen.",
                "steuerung": "maske",
                "spalten": 4
              }
            ],
            "schritte": [
              {
                "titel": "Raumseitige Ebene ansehen",
                "erklaerung": "Die gezeigten vier Fugen sind im Schuldetail Teil der durchgehenden Luftdichtheitsschicht."
              },
              {
                "titel": "Luftwege sichtbar machen",
                "erklaerung": "Klebe die vier markierten Fugen ab. Die Luftströmungen gehen nur an geschlossenen Fugen zurück."
              },
              {
                "titel": "Fugen abkleben",
                "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen."
              },
              {
                "titel": "Luftwege erneut vergleichen",
                "erklaerung": "Alle vier markierten Übergänge sind im Schuldetail geschlossen."
              }
            ]
          }
        ]
      },
      {
        "id": "lf08-praxis-3",
        "titel": "Dämmstärke im Schnitt verändern",
        "lernziel": "Du übst den Arbeitsschritt „Dämmstärke im Schnitt verändern“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf08-praxis-3-a",
            "art": "praxis",
            "titel": "Dämmstärke im Schnitt verändern",
            "auftrag": "Verändere die Dämmstärke und beobachte den eingeblendeten U-Wert des vereinfachten Rechenmodells.",
            "gegeben": [
              "Vorgabe: 18 cm Dämmstoff, λ = 0,035 W/(m·K). Nur Rsi + Rse = 0,17 m²K/W und der Dämmstoff werden hier berechnet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
              }
            ],
            "schritte": [
              {
                "titel": "Aufbau im Schnitt ansehen",
                "erklaerung": "Vorgabe: 18 cm Dämmstoff, λ = 0,035 W/(m·K). Nur Rsi + Rse = 0,17 m²K/W und der Dämmstoff werden hier berechnet."
              },
              {
                "titel": "Dämmstärke verändern",
                "erklaerung": "Verändere die Dämmstärke und beobachte den eingeblendeten U-Wert des vereinfachten Rechenmodells."
              },
              {
                "titel": "Wärmestrom vergleichen",
                "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell."
              },
              {
                "titel": "Modell-U-Wert ablesen",
                "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell."
              }
            ]
          },
          {
            "id": "lf08-praxis-3-b",
            "art": "praxis",
            "titel": "Dämmstärke im Schnitt verändern",
            "auftrag": "Verändere die Dämmstärke und beobachte den eingeblendeten U-Wert des vereinfachten Rechenmodells.",
            "gegeben": [
              "Vorgabe: 20 cm Dämmstoff, λ = 0,035 W/(m·K). Nur Rsi + Rse = 0,17 m²K/W und der Dämmstoff werden hier berechnet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
              }
            ],
            "schritte": [
              {
                "titel": "Aufbau im Schnitt ansehen",
                "erklaerung": "Vorgabe: 20 cm Dämmstoff, λ = 0,035 W/(m·K). Nur Rsi + Rse = 0,17 m²K/W und der Dämmstoff werden hier berechnet."
              },
              {
                "titel": "Dämmstärke verändern",
                "erklaerung": "Verändere die Dämmstärke und beobachte den eingeblendeten U-Wert des vereinfachten Rechenmodells."
              },
              {
                "titel": "Wärmestrom vergleichen",
                "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell."
              },
              {
                "titel": "Modell-U-Wert ablesen",
                "erklaerung": "Die eingegebene Dicke folgt dem Beispielplan. U = 1 / (0,17 + d/0,035) im ausdrücklich vereinfachten Modell."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf09-praxis",
    "version": 1,
    "lfId": "lf09",
    "art": "praxis",
    "titel": "Schiefer decken und richtig befestigen",
    "kurz": "Deckrichtung am Schieferfeld wählen · Gebindesteigung einstellen · Befestigungspunkt im geschützten Bereich setzen",
    "lernziel": "Du veränderst Deckrichtung und Gebindesteigung und setzt eine Befestigung im geschützten Bereich.",
    "minuten": 15,
    "einheitIds": [
      "lf09-l03-e01",
      "lf09-l04-e01",
      "lf09-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf09-praxis-1",
        "titel": "Deckrichtung am Schieferfeld wählen",
        "lernziel": "Du übst den Arbeitsschritt „Deckrichtung am Schieferfeld wählen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf09-praxis-1-a",
            "art": "praxis",
            "titel": "Deckrichtung am Schieferfeld wählen",
            "auftrag": "Wechsle die Deckrichtung. Die seitlichen Überdeckungen drehen sich sichtbar mit.",
            "gegeben": [
              "Der Deckplan dieses Schulmodells verlangt die Richtung nach rechts.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Deckplan ansehen",
                "erklaerung": "Der Deckplan dieses Schulmodells verlangt die Richtung nach rechts."
              },
              {
                "titel": "Steine ausrichten",
                "erklaerung": "Wechsle die Deckrichtung. Die seitlichen Überdeckungen drehen sich sichtbar mit."
              },
              {
                "titel": "Seitliche Überdeckung prüfen",
                "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung."
              },
              {
                "titel": "Wasserweg verfolgen",
                "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung."
              }
            ]
          },
          {
            "id": "lf09-praxis-1-b",
            "art": "praxis",
            "titel": "Deckrichtung am Schieferfeld wählen",
            "auftrag": "Wechsle die Deckrichtung. Die seitlichen Überdeckungen drehen sich sichtbar mit.",
            "gegeben": [
              "Der Deckplan dieses Schulmodells verlangt die Richtung nach links.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Deckplan ansehen",
                "erklaerung": "Der Deckplan dieses Schulmodells verlangt die Richtung nach links."
              },
              {
                "titel": "Steine ausrichten",
                "erklaerung": "Wechsle die Deckrichtung. Die seitlichen Überdeckungen drehen sich sichtbar mit."
              },
              {
                "titel": "Seitliche Überdeckung prüfen",
                "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung."
              },
              {
                "titel": "Wasserweg verfolgen",
                "erklaerung": "Die Elemente folgen der ausdrücklich vorgegebenen Deckrichtung."
              }
            ]
          }
        ]
      },
      {
        "id": "lf09-praxis-2",
        "titel": "Gebindesteigung einstellen",
        "lernziel": "Du übst den Arbeitsschritt „Gebindesteigung einstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf09-praxis-2-a",
            "art": "praxis",
            "titel": "Gebindesteigung einstellen",
            "auftrag": "Verändere die Gebindesteigung und verfolge die Reihenlinie über die Dachfläche.",
            "gegeben": [
              "Für dieses Schuldeckbild sind 10 Grad Gebindesteigung vorgegeben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
            "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Bezugslinie finden",
                "erklaerung": "Für dieses Schuldeckbild sind 10 Grad Gebindesteigung vorgegeben."
              },
              {
                "titel": "Gebinde anheben",
                "erklaerung": "Verändere die Gebindesteigung und verfolge die Reihenlinie über die Dachfläche."
              },
              {
                "titel": "Reihenlinie verfolgen",
                "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart."
              },
              {
                "titel": "Vorgegebenen Winkel kontrollieren",
                "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart."
              }
            ]
          },
          {
            "id": "lf09-praxis-2-b",
            "art": "praxis",
            "titel": "Gebindesteigung einstellen",
            "auftrag": "Verändere die Gebindesteigung und verfolge die Reihenlinie über die Dachfläche.",
            "gegeben": [
              "Für dieses Schuldeckbild sind 15 Grad Gebindesteigung vorgegeben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
            "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Bezugslinie finden",
                "erklaerung": "Für dieses Schuldeckbild sind 15 Grad Gebindesteigung vorgegeben."
              },
              {
                "titel": "Gebinde anheben",
                "erklaerung": "Verändere die Gebindesteigung und verfolge die Reihenlinie über die Dachfläche."
              },
              {
                "titel": "Reihenlinie verfolgen",
                "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart."
              },
              {
                "titel": "Vorgegebenen Winkel kontrollieren",
                "erklaerung": "Die Reihen folgen dem vorgegebenen Deckschema; das Maß ist keine allgemeine Vorgabe für jede Deckart."
              }
            ]
          }
        ]
      },
      {
        "id": "lf09-praxis-3",
        "titel": "Befestigungspunkt im geschützten Bereich setzen",
        "lernziel": "Du übst den Arbeitsschritt „Befestigungspunkt im geschützten Bereich setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf09-praxis-3-a",
            "art": "praxis",
            "titel": "Befestigungspunkt im geschützten Bereich setzen",
            "auftrag": "Verschiebe den Befestigungspunkt am Einzelstein. Die Schablone zeigt die im Schuldetail vorgesehene Lage.",
            "gegeben": [
              "Markierung dieses Beispiels: x = 35 %, y = 75 % ab der unteren Bezugskante.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der Punkt liegt auf der eingezeichneten Schablonenmarke.",
            "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke. Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke.",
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
                "erklaerung": "Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Einzelstein ansehen",
                "erklaerung": "Markierung dieses Beispiels: x = 35 %, y = 75 % ab der unteren Bezugskante."
              },
              {
                "titel": "Schablone auflegen",
                "erklaerung": "Verschiebe den Befestigungspunkt am Einzelstein. Die Schablone zeigt die im Schuldetail vorgesehene Lage."
              },
              {
                "titel": "Befestigungspunkt setzen",
                "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke."
              },
              {
                "titel": "Überdeckung darüber zeigen",
                "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke. Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen."
              }
            ]
          },
          {
            "id": "lf09-praxis-3-b",
            "art": "praxis",
            "titel": "Befestigungspunkt im geschützten Bereich setzen",
            "auftrag": "Verschiebe den Befestigungspunkt am Einzelstein. Die Schablone zeigt die im Schuldetail vorgesehene Lage.",
            "gegeben": [
              "Markierung dieses Beispiels: x = 65 %, y = 75 % ab der unteren Bezugskante.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der Punkt liegt auf der eingezeichneten Schablonenmarke.",
            "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke. Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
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
                "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke.",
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
                "erklaerung": "Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Einzelstein ansehen",
                "erklaerung": "Markierung dieses Beispiels: x = 65 %, y = 75 % ab der unteren Bezugskante."
              },
              {
                "titel": "Schablone auflegen",
                "erklaerung": "Verschiebe den Befestigungspunkt am Einzelstein. Die Schablone zeigt die im Schuldetail vorgesehene Lage."
              },
              {
                "titel": "Befestigungspunkt setzen",
                "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke."
              },
              {
                "titel": "Überdeckung darüber zeigen",
                "erklaerung": "Der Punkt liegt auf der eingezeichneten Schablonenmarke. Die Befestigung liegt im vorgegebenen geschützten Bereich; die echte Deckart und Befestigung sind gesondert festzulegen."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf10-praxis",
    "version": 1,
    "lfId": "lf10",
    "art": "praxis",
    "titel": "Flüssigabdichtung wirklich auftragen",
    "kurz": "Anschlussgrund vorbereiten · Vlies auslegen und mit Harz sättigen · Blasen und trockene Decklage verbessern",
    "lernziel": "Du bereitest einen Anschlussgrund vor, bettest Vlies in Harz ein und beseitigst trockene Stellen und Blasen.",
    "minuten": 15,
    "einheitIds": [
      "lf10-l03-e01",
      "lf10-l11-e01",
      "lf10-l10-e01"
    ],
    "auftraege": [
      {
        "id": "lf10-praxis-1",
        "titel": "Anschlussgrund vorbereiten",
        "lernziel": "Du übst den Arbeitsschritt „Anschlussgrund vorbereiten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf10-praxis-1-a",
            "art": "praxis",
            "titel": "Anschlussgrund vorbereiten",
            "auftrag": "Bearbeite die vier sichtbaren ungeeigneten Stellen am Anschlussgrund.",
            "gegeben": [
              "Das gewählte Schuldetail verlangt einen geeigneten, vorbereiteten Untergrund vor dem Harzauftrag.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Anschlussgrund ansehen",
                "erklaerung": "Das gewählte Schuldetail verlangt einen geeigneten, vorbereiteten Untergrund vor dem Harzauftrag."
              },
              {
                "titel": "Ungeeignete Stellen erkennen",
                "erklaerung": "Bearbeite die vier sichtbaren ungeeigneten Stellen am Anschlussgrund."
              },
              {
                "titel": "Untergrund vorbereiten",
                "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System."
              },
              {
                "titel": "Vorlage erst auf geeignetem Grund zeigen",
                "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System."
              }
            ]
          },
          {
            "id": "lf10-praxis-1-b",
            "art": "praxis",
            "titel": "Anschlussgrund vorbereiten",
            "auftrag": "Bearbeite die vier sichtbaren ungeeigneten Stellen am Anschlussgrund.",
            "gegeben": [
              "Das gewählte Schuldetail verlangt einen geeigneten, vorbereiteten Untergrund vor dem Harzauftrag.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Anschlussgrund ansehen",
                "erklaerung": "Das gewählte Schuldetail verlangt einen geeigneten, vorbereiteten Untergrund vor dem Harzauftrag."
              },
              {
                "titel": "Ungeeignete Stellen erkennen",
                "erklaerung": "Bearbeite die vier sichtbaren ungeeigneten Stellen am Anschlussgrund."
              },
              {
                "titel": "Untergrund vorbereiten",
                "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System."
              },
              {
                "titel": "Vorlage erst auf geeignetem Grund zeigen",
                "erklaerung": "Die vier markierten Fehlstellen wurden vorbereitet. Eignung und Grundierung richten sich nach dem tatsächlichen System."
              }
            ]
          }
        ]
      },
      {
        "id": "lf10-praxis-2",
        "titel": "Vlies auslegen und mit Harz sättigen",
        "lernziel": "Du übst den Arbeitsschritt „Vlies auslegen und mit Harz sättigen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf10-praxis-2-a",
            "art": "praxis",
            "titel": "Vlies auslegen und mit Harz sättigen",
            "auftrag": "Stelle die Vlieslage passend ein und bearbeite die sechs Bereiche mit dem virtuellen Harzroller. Trockene Stellen bleiben weiß.",
            "gegeben": [
              "Die Schablone verlangt 100 % der eingezeichneten Modellfläche. Alle sechs Vliesbereiche werden systemgerecht eingebettet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Harzvorlage darstellen",
                "erklaerung": "Die Schablone verlangt 100 % der eingezeichneten Modellfläche. Alle sechs Vliesbereiche werden systemgerecht eingebettet."
              },
              {
                "titel": "Vlies auslegen",
                "erklaerung": "Stelle die Vlieslage passend ein und bearbeite die sechs Bereiche mit dem virtuellen Harzroller. Trockene Stellen bleiben weiß."
              },
              {
                "titel": "Mit dem Roller einbetten",
                "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab."
              },
              {
                "titel": "Trockene Stellen kontrollieren",
                "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab. Alle dargestellten Vliesbereiche sind eingebettet; trockene Stellen bleiben im Modell erkennbar."
              }
            ]
          },
          {
            "id": "lf10-praxis-2-b",
            "art": "praxis",
            "titel": "Vlies auslegen und mit Harz sättigen",
            "auftrag": "Stelle die Vlieslage passend ein und bearbeite die sechs Bereiche mit dem virtuellen Harzroller. Trockene Stellen bleiben weiß.",
            "gegeben": [
              "Die Schablone verlangt 100 % der eingezeichneten Modellfläche. Alle sechs Vliesbereiche werden systemgerecht eingebettet.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Harzvorlage darstellen",
                "erklaerung": "Die Schablone verlangt 100 % der eingezeichneten Modellfläche. Alle sechs Vliesbereiche werden systemgerecht eingebettet."
              },
              {
                "titel": "Vlies auslegen",
                "erklaerung": "Stelle die Vlieslage passend ein und bearbeite die sechs Bereiche mit dem virtuellen Harzroller. Trockene Stellen bleiben weiß."
              },
              {
                "titel": "Mit dem Roller einbetten",
                "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab."
              },
              {
                "titel": "Trockene Stellen kontrollieren",
                "erklaerung": "Das Vlies deckt die festgelegte Schablone passend ab. Alle dargestellten Vliesbereiche sind eingebettet; trockene Stellen bleiben im Modell erkennbar."
              }
            ]
          }
        ]
      },
      {
        "id": "lf10-praxis-3",
        "titel": "Blasen und trockene Decklage verbessern",
        "lernziel": "Du übst den Arbeitsschritt „Blasen und trockene Decklage verbessern“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf10-praxis-3-a",
            "art": "praxis",
            "titel": "Blasen und trockene Decklage verbessern",
            "auftrag": "Entferne die drei gezeigten Lufteinschlüsse und vervollständige die vorgesehene Decklage.",
            "gegeben": [
              "Alle drei dargestellten Blasen werden im Schulfall bearbeitet. Die Decklage wird vollständig nach dem gewählten System ausgeführt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lufteinschlüsse ansehen",
                "erklaerung": "Alle drei dargestellten Blasen werden im Schulfall bearbeitet. Die Decklage wird vollständig nach dem gewählten System ausgeführt."
              },
              {
                "titel": "Bereiche nacharbeiten",
                "erklaerung": "Entferne die drei gezeigten Lufteinschlüsse und vervollständige die vorgesehene Decklage."
              },
              {
                "titel": "Decklage ergänzen",
                "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen."
              },
              {
                "titel": "Wasser am Anschluss testen",
                "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen. Das Vlies ist im gezeigten Modell auch an der Oberfläche vollständig systemgerecht gesättigt."
              }
            ]
          },
          {
            "id": "lf10-praxis-3-b",
            "art": "praxis",
            "titel": "Blasen und trockene Decklage verbessern",
            "auftrag": "Entferne die drei gezeigten Lufteinschlüsse und vervollständige die vorgesehene Decklage.",
            "gegeben": [
              "Alle drei dargestellten Blasen werden im Schulfall bearbeitet. Die Decklage wird vollständig nach dem gewählten System ausgeführt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lufteinschlüsse ansehen",
                "erklaerung": "Alle drei dargestellten Blasen werden im Schulfall bearbeitet. Die Decklage wird vollständig nach dem gewählten System ausgeführt."
              },
              {
                "titel": "Bereiche nacharbeiten",
                "erklaerung": "Entferne die drei gezeigten Lufteinschlüsse und vervollständige die vorgesehene Decklage."
              },
              {
                "titel": "Decklage ergänzen",
                "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen."
              },
              {
                "titel": "Wasser am Anschluss testen",
                "erklaerung": "Keine der drei dargestellten Blasen bleibt bestehen. Das Vlies ist im gezeigten Modell auch an der Oberfläche vollständig systemgerecht gesättigt."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf11-praxis",
    "version": 1,
    "lfId": "lf11",
    "art": "praxis",
    "titel": "Hinterlüftete Fassade aufbauen",
    "kurz": "Konsolen am tragenden Grund befestigen · Hinterlüftungsraum einstellen · Zuluft und Abluft öffnen",
    "lernziel": "Du befestigst Konsolen am Untergrund und untersuchst den durchgängigen Luftweg hinter der Bekleidung.",
    "minuten": 15,
    "einheitIds": [
      "lf11-l01-e01",
      "lf11-l02-e01",
      "lf11-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf11-praxis-1",
        "titel": "Konsolen am tragenden Grund befestigen",
        "lernziel": "Du übst den Arbeitsschritt „Konsolen am tragenden Grund befestigen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf11-praxis-1-a",
            "art": "praxis",
            "titel": "Konsolen am tragenden Grund befestigen",
            "auftrag": "Setze die vier vorgesehenen Konsolen an die markierten Tragpunkte der Wand.",
            "gegeben": [
              "Vier Tragpunkte sind im Schulplan vorgegeben. Die Bekleidung wird nicht nur im weichen Dämmstoff befestigt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Tragende Wand ansehen",
                "erklaerung": "Vier Tragpunkte sind im Schulplan vorgegeben. Die Bekleidung wird nicht nur im weichen Dämmstoff befestigt."
              },
              {
                "titel": "Konsolen einsetzen",
                "erklaerung": "Setze die vier vorgesehenen Konsolen an die markierten Tragpunkte der Wand."
              },
              {
                "titel": "Unterkonstruktion zeigen",
                "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund."
              },
              {
                "titel": "Lastweg zur Wand verfolgen",
                "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund."
              }
            ]
          },
          {
            "id": "lf11-praxis-1-b",
            "art": "praxis",
            "titel": "Konsolen am tragenden Grund befestigen",
            "auftrag": "Setze die vier vorgesehenen Konsolen an die markierten Tragpunkte der Wand.",
            "gegeben": [
              "Vier Tragpunkte sind im Schulplan vorgegeben. Die Bekleidung wird nicht nur im weichen Dämmstoff befestigt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Tragende Wand ansehen",
                "erklaerung": "Vier Tragpunkte sind im Schulplan vorgegeben. Die Bekleidung wird nicht nur im weichen Dämmstoff befestigt."
              },
              {
                "titel": "Konsolen einsetzen",
                "erklaerung": "Setze die vier vorgesehenen Konsolen an die markierten Tragpunkte der Wand."
              },
              {
                "titel": "Unterkonstruktion zeigen",
                "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund."
              },
              {
                "titel": "Lastweg zur Wand verfolgen",
                "erklaerung": "Die vier vorgegebenen Konsolen leiten Lasten in den geplanten tragenden Grund."
              }
            ]
          }
        ]
      },
      {
        "id": "lf11-praxis-2",
        "titel": "Hinterlüftungsraum einstellen",
        "lernziel": "Du übst den Arbeitsschritt „Hinterlüftungsraum einstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf11-praxis-2-a",
            "art": "praxis",
            "titel": "Hinterlüftungsraum einstellen",
            "auftrag": "Rücke die Bekleidung von der Dämmung ab und sieh den Luftspalt im seitlichen Schnitt.",
            "gegeben": [
              "Der Beispielplan verlangt 30 mm freien Hinterlüftungsraum; die Darstellung ist überhöht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Schichten im Schnitt ansehen",
                "erklaerung": "Der Beispielplan verlangt 30 mm freien Hinterlüftungsraum; die Darstellung ist überhöht."
              },
              {
                "titel": "Bekleidung abrücken",
                "erklaerung": "Rücke die Bekleidung von der Dämmung ab und sieh den Luftspalt im seitlichen Schnitt."
              },
              {
                "titel": "Luftspalt messen",
                "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich."
              },
              {
                "titel": "Durchgängigen Kanal zeigen",
                "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich."
              }
            ]
          },
          {
            "id": "lf11-praxis-2-b",
            "art": "praxis",
            "titel": "Hinterlüftungsraum einstellen",
            "auftrag": "Rücke die Bekleidung von der Dämmung ab und sieh den Luftspalt im seitlichen Schnitt.",
            "gegeben": [
              "Der Beispielplan verlangt 40 mm freien Hinterlüftungsraum; die Darstellung ist überhöht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Schichten im Schnitt ansehen",
                "erklaerung": "Der Beispielplan verlangt 40 mm freien Hinterlüftungsraum; die Darstellung ist überhöht."
              },
              {
                "titel": "Bekleidung abrücken",
                "erklaerung": "Rücke die Bekleidung von der Dämmung ab und sieh den Luftspalt im seitlichen Schnitt."
              },
              {
                "titel": "Luftspalt messen",
                "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich."
              },
              {
                "titel": "Durchgängigen Kanal zeigen",
                "erklaerung": "Der Spalt folgt diesem Beispielplan. Die gesamte Fassadenplanung bleibt erforderlich."
              }
            ]
          }
        ]
      },
      {
        "id": "lf11-praxis-3",
        "titel": "Zuluft und Abluft öffnen",
        "lernziel": "Du übst den Arbeitsschritt „Zuluft und Abluft öffnen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf11-praxis-3-a",
            "art": "praxis",
            "titel": "Zuluft und Abluft öffnen",
            "auftrag": "Öffne den unteren Eintritt und den oberen Austritt. Erst dann kann die Luft den gezeigten Weg vollständig durchlaufen.",
            "gegeben": [
              "Beide im Plan vorgesehenen Öffnungen müssen funktionsfähig bleiben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lufteintritt prüfen",
                "erklaerung": "Beide im Plan vorgesehenen Öffnungen müssen funktionsfähig bleiben."
              },
              {
                "titel": "Luft im Kanal verfolgen",
                "erklaerung": "Öffne den unteren Eintritt und den oberen Austritt. Erst dann kann die Luft den gezeigten Weg vollständig durchlaufen."
              },
              {
                "titel": "Austritt freigeben",
                "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten."
              },
              {
                "titel": "Durchgehenden Luftweg testen",
                "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten. Luft kann am oberen Abschluss wieder austreten."
              }
            ]
          },
          {
            "id": "lf11-praxis-3-b",
            "art": "praxis",
            "titel": "Zuluft und Abluft öffnen",
            "auftrag": "Öffne den unteren Eintritt und den oberen Austritt. Erst dann kann die Luft den gezeigten Weg vollständig durchlaufen.",
            "gegeben": [
              "Beide im Plan vorgesehenen Öffnungen müssen funktionsfähig bleiben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Lufteintritt prüfen",
                "erklaerung": "Beide im Plan vorgesehenen Öffnungen müssen funktionsfähig bleiben."
              },
              {
                "titel": "Luft im Kanal verfolgen",
                "erklaerung": "Öffne den unteren Eintritt und den oberen Austritt. Erst dann kann die Luft den gezeigten Weg vollständig durchlaufen."
              },
              {
                "titel": "Austritt freigeben",
                "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten."
              },
              {
                "titel": "Durchgehenden Luftweg testen",
                "erklaerung": "Luft kann unten in den geplanten Hinterlüftungsraum eintreten. Luft kann am oberen Abschluss wieder austreten."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf12-praxis",
    "version": 1,
    "lfId": "lf12",
    "art": "praxis",
    "titel": "Metallfalz und Wärmedehnung",
    "kurz": "Scharenkante aufstellen · Festbereich am Haftplan setzen · Dehnweg am warmen Blech freihalten",
    "lernziel": "Du stellst eine Blechkante auf, liest einen Haftplan und hältst einen vorgegebenen Dehnweg frei.",
    "minuten": 15,
    "einheitIds": [
      "lf12-l01-e01",
      "lf12-l02-e01",
      "lf12-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf12-praxis-1",
        "titel": "Scharenkante aufstellen",
        "lernziel": "Du übst den Arbeitsschritt „Scharenkante aufstellen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf12-praxis-1-a",
            "art": "praxis",
            "titel": "Scharenkante aufstellen",
            "auftrag": "Verändere den Biegewinkel. Die Blechkante wird wirklich um ihre Biegelinie gedreht.",
            "gegeben": [
              "Die erste Aufkantung des Schulmusters soll 90 Grad betragen. Das ist noch kein fertig geschlossener Doppelstehfalz.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Flache Schar ansehen",
                "erklaerung": "Die erste Aufkantung des Schulmusters soll 90 Grad betragen. Das ist noch kein fertig geschlossener Doppelstehfalz."
              },
              {
                "titel": "Biegelinie verfolgen",
                "erklaerung": "Verändere den Biegewinkel. Die Blechkante wird wirklich um ihre Biegelinie gedreht."
              },
              {
                "titel": "Kante aufstellen",
                "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung."
              },
              {
                "titel": "Winkel am Muster prüfen",
                "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung."
              }
            ]
          },
          {
            "id": "lf12-praxis-1-b",
            "art": "praxis",
            "titel": "Scharenkante aufstellen",
            "auftrag": "Verändere den Biegewinkel. Die Blechkante wird wirklich um ihre Biegelinie gedreht.",
            "gegeben": [
              "Die erste Aufkantung des Schulmusters soll 90 Grad betragen. Das ist noch kein fertig geschlossener Doppelstehfalz.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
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
              }
            ],
            "schritte": [
              {
                "titel": "Flache Schar ansehen",
                "erklaerung": "Die erste Aufkantung des Schulmusters soll 90 Grad betragen. Das ist noch kein fertig geschlossener Doppelstehfalz."
              },
              {
                "titel": "Biegelinie verfolgen",
                "erklaerung": "Verändere den Biegewinkel. Die Blechkante wird wirklich um ihre Biegelinie gedreht."
              },
              {
                "titel": "Kante aufstellen",
                "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung."
              },
              {
                "titel": "Winkel am Muster prüfen",
                "erklaerung": "Die Musterkante erreicht die vorgegebene rechtwinklige Aufkantung."
              }
            ]
          }
        ]
      },
      {
        "id": "lf12-praxis-2",
        "titel": "Festbereich am Haftplan setzen",
        "lernziel": "Du übst den Arbeitsschritt „Festbereich am Haftplan setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf12-praxis-2-a",
            "art": "praxis",
            "titel": "Festbereich am Haftplan setzen",
            "auftrag": "Verschiebe den Festhaft auf die im Schulplan markierte mittlere Haftstelle. Die übrigen Stellen bleiben gleitfähig.",
            "gegeben": [
              "Die fünf Haftstellen sind von links mit 1 bis 5 bezeichnet. Festbereich dieses Modells: Stelle 3.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte.",
            "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte.",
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
                "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Haftstellen ansehen",
                "erklaerung": "Die fünf Haftstellen sind von links mit 1 bis 5 bezeichnet. Festbereich dieses Modells: Stelle 3."
              },
              {
                "titel": "Festzone positionieren",
                "erklaerung": "Verschiebe den Festhaft auf die im Schulplan markierte mittlere Haftstelle. Die übrigen Stellen bleiben gleitfähig."
              },
              {
                "titel": "Schiebehafte unterscheiden",
                "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte."
              },
              {
                "titel": "Längsbewegung verfolgen",
                "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte."
              }
            ]
          },
          {
            "id": "lf12-praxis-2-b",
            "art": "praxis",
            "titel": "Festbereich am Haftplan setzen",
            "auftrag": "Verschiebe den Festhaft auf die im Schulplan markierte mittlere Haftstelle. Die übrigen Stellen bleiben gleitfähig.",
            "gegeben": [
              "Die fünf Haftstellen sind von links mit 1 bis 5 bezeichnet. Festbereich dieses Modells: Stelle 3.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte.",
            "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte.",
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
                "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Haftstellen ansehen",
                "erklaerung": "Die fünf Haftstellen sind von links mit 1 bis 5 bezeichnet. Festbereich dieses Modells: Stelle 3."
              },
              {
                "titel": "Festzone positionieren",
                "erklaerung": "Verschiebe den Festhaft auf die im Schulplan markierte mittlere Haftstelle. Die übrigen Stellen bleiben gleitfähig."
              },
              {
                "titel": "Schiebehafte unterscheiden",
                "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte."
              },
              {
                "titel": "Längsbewegung verfolgen",
                "erklaerung": "Die Festzone entspricht dem vorgegebenen Haftplan. Die übrigen gezeigten Hafte sind Schiebehafte."
              }
            ]
          }
        ]
      },
      {
        "id": "lf12-praxis-3",
        "titel": "Dehnweg am warmen Blech freihalten",
        "lernziel": "Du übst den Arbeitsschritt „Dehnweg am warmen Blech freihalten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf12-praxis-3-a",
            "art": "praxis",
            "titel": "Dehnweg am warmen Blech freihalten",
            "auftrag": "Stelle den verfügbaren Gleitweg ein. Beim Test erwärmt sich die Modellschare und verlängert sich sichtbar überhöht.",
            "gegeben": [
              "Übungswerkstoff: α = 0,000022/K, Länge 2,5 m, ΔT = 60 K. Daraus folgen 3,3 mm Längenänderung. Vorgabe für diesen freien Modellweg: 4 mm.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan.",
            "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "gleitweg",
                "label": "Freier Gleitweg",
                "einheit": "mm",
                "min": 0,
                "max": 10,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 4,
                "zielBis": 4,
                "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Kalte Schar ansehen",
                "erklaerung": "Übungswerkstoff: α = 0,000022/K, Länge 2,5 m, ΔT = 60 K. Daraus folgen 3,3 mm Längenänderung. Vorgabe für diesen freien Modellweg: 4 mm."
              },
              {
                "titel": "Temperatur erhöhen",
                "erklaerung": "Stelle den verfügbaren Gleitweg ein. Beim Test erwärmt sich die Modellschare und verlängert sich sichtbar überhöht."
              },
              {
                "titel": "Längenzunahme verfolgen",
                "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan."
              },
              {
                "titel": "Freien Weg kontrollieren",
                "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan."
              }
            ]
          },
          {
            "id": "lf12-praxis-3-b",
            "art": "praxis",
            "titel": "Dehnweg am warmen Blech freihalten",
            "auftrag": "Stelle den verfügbaren Gleitweg ein. Beim Test erwärmt sich die Modellschare und verlängert sich sichtbar überhöht.",
            "gegeben": [
              "Übungswerkstoff: α = 0,000022/K, Länge 2,5 m, ΔT = 60 K. Daraus folgen 3,3 mm Längenänderung. Vorgabe für diesen freien Modellweg: 4 mm.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan.",
            "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf12",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "gleitweg",
                "label": "Freier Gleitweg",
                "einheit": "mm",
                "min": 0,
                "max": 10,
                "schritt": 0.5,
                "start": 0,
                "zielVon": 4,
                "zielBis": 4,
                "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan.",
                "steuerung": "regler",
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Kalte Schar ansehen",
                "erklaerung": "Übungswerkstoff: α = 0,000022/K, Länge 2,5 m, ΔT = 60 K. Daraus folgen 3,3 mm Längenänderung. Vorgabe für diesen freien Modellweg: 4 mm."
              },
              {
                "titel": "Temperatur erhöhen",
                "erklaerung": "Stelle den verfügbaren Gleitweg ein. Beim Test erwärmt sich die Modellschare und verlängert sich sichtbar überhöht."
              },
              {
                "titel": "Längenzunahme verfolgen",
                "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan."
              },
              {
                "titel": "Freien Weg kontrollieren",
                "erklaerung": "Der vorgesehene freie Weg ist größer als die berechneten 3,3 mm. Das Spiel ersetzt keinen realen Haft- oder Anschlussplan."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf13a-praxis",
    "version": 1,
    "lfId": "lf13a",
    "art": "praxis",
    "titel": "Wasser um den Schornstein führen",
    "kurz": "Traufseitige Schürze auslegen · Seitliche Nocken einsetzen · Wasser hinter dem Schornstein ableiten",
    "lernziel": "Du baust Schürze, seitliche Nocken und rückseitige Wasserführung am Schornsteinmodell auf.",
    "minuten": 15,
    "einheitIds": [
      "lf13a-l01-e01",
      "lf13a-l03-e01",
      "lf13a-l09-e01"
    ],
    "auftraege": [
      {
        "id": "lf13a-praxis-1",
        "titel": "Traufseitige Schürze auslegen",
        "lernziel": "Du übst den Arbeitsschritt „Traufseitige Schürze auslegen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf13a-praxis-1-a",
            "art": "praxis",
            "titel": "Traufseitige Schürze auslegen",
            "auftrag": "Verschiebe die untere Anschlussschürze bis zur Schablonenmarkierung auf der Deckung.",
            "gegeben": [
              "Die Schulschablone verlangt 50 Prozent Überdeckung ihrer markierten Musterfläche.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Unterseite des Schornsteins ansehen",
                "erklaerung": "Die Schulschablone verlangt 50 Prozent Überdeckung ihrer markierten Musterfläche."
              },
              {
                "titel": "Schürze auslegen",
                "erklaerung": "Verschiebe die untere Anschlussschürze bis zur Schablonenmarkierung auf der Deckung."
              },
              {
                "titel": "Überdeckung prüfen",
                "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche."
              },
              {
                "titel": "Auslauf auf die Deckung zeigen",
                "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche."
              }
            ]
          },
          {
            "id": "lf13a-praxis-1-b",
            "art": "praxis",
            "titel": "Traufseitige Schürze auslegen",
            "auftrag": "Verschiebe die untere Anschlussschürze bis zur Schablonenmarkierung auf der Deckung.",
            "gegeben": [
              "Die Schulschablone verlangt 60 Prozent Überdeckung ihrer markierten Musterfläche.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Unterseite des Schornsteins ansehen",
                "erklaerung": "Die Schulschablone verlangt 60 Prozent Überdeckung ihrer markierten Musterfläche."
              },
              {
                "titel": "Schürze auslegen",
                "erklaerung": "Verschiebe die untere Anschlussschürze bis zur Schablonenmarkierung auf der Deckung."
              },
              {
                "titel": "Überdeckung prüfen",
                "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche."
              },
              {
                "titel": "Auslauf auf die Deckung zeigen",
                "erklaerung": "Die Schürze führt das Wasser auf die vorgesehene darunterliegende Deckfläche."
              }
            ]
          }
        ]
      },
      {
        "id": "lf13a-praxis-2",
        "titel": "Seitliche Nocken einsetzen",
        "lernziel": "Du übst den Arbeitsschritt „Seitliche Nocken einsetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf13a-praxis-2-a",
            "art": "praxis",
            "titel": "Seitliche Nocken einsetzen",
            "auftrag": "Setze die sechs seitlichen Anschlussstücke ein. Die Stücke werden am Schornstein sichtbar übereinander geführt.",
            "gegeben": [
              "Je drei gezeigte Anschlussstücke werden auf beiden Seiten nach dem vorgegebenen Schema eingesetzt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 1,
            "dauer": 12,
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
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Unteres Seitenstück setzen",
                "erklaerung": "Je drei gezeigte Anschlussstücke werden auf beiden Seiten nach dem vorgegebenen Schema eingesetzt."
              },
              {
                "titel": "Weitere Stücke überdecken",
                "erklaerung": "Setze die sechs seitlichen Anschlussstücke ein. Die Stücke werden am Schornstein sichtbar übereinander geführt."
              },
              {
                "titel": "Beide Seiten schließen",
                "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden."
              },
              {
                "titel": "Seitlichen Wasserweg zeigen",
                "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden."
              }
            ]
          },
          {
            "id": "lf13a-praxis-2-b",
            "art": "praxis",
            "titel": "Seitliche Nocken einsetzen",
            "auftrag": "Setze die sechs seitlichen Anschlussstücke ein. Die Stücke werden am Schornstein sichtbar übereinander geführt.",
            "gegeben": [
              "Je drei gezeigte Anschlussstücke werden auf beiden Seiten nach dem vorgegebenen Schema eingesetzt.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 1,
            "dauer": 12,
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
                "spalten": 3
              }
            ],
            "schritte": [
              {
                "titel": "Unteres Seitenstück setzen",
                "erklaerung": "Je drei gezeigte Anschlussstücke werden auf beiden Seiten nach dem vorgegebenen Schema eingesetzt."
              },
              {
                "titel": "Weitere Stücke überdecken",
                "erklaerung": "Setze die sechs seitlichen Anschlussstücke ein. Die Stücke werden am Schornstein sichtbar übereinander geführt."
              },
              {
                "titel": "Beide Seiten schließen",
                "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden."
              },
              {
                "titel": "Seitlichen Wasserweg zeigen",
                "erklaerung": "Alle sechs dargestellten Stücke sind in das vorgegebene seitliche Anschlussschema eingebunden."
              }
            ]
          }
        ]
      },
      {
        "id": "lf13a-praxis-3",
        "titel": "Wasser hinter dem Schornstein ableiten",
        "lernziel": "Du übst den Arbeitsschritt „Wasser hinter dem Schornstein ableiten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf13a-praxis-3-a",
            "art": "praxis",
            "titel": "Wasser hinter dem Schornstein ableiten",
            "auftrag": "Verändere den seitlichen Ablauf des oberen Anschlusses und starte den Regentest.",
            "gegeben": [
              "Der Schulplan verlangt 2 Prozent Gefälle vom oberen Anschluss zu den Seiten.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Wasser oberhalb auffangen",
                "erklaerung": "Der Schulplan verlangt 2 Prozent Gefälle vom oberen Anschluss zu den Seiten."
              },
              {
                "titel": "Seitlichen Ablauf einstellen",
                "erklaerung": "Verändere den seitlichen Ablauf des oberen Anschlusses und starte den Regentest."
              },
              {
                "titel": "Wasser an den Seiten führen",
                "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet."
              },
              {
                "titel": "Unteren Auslauf prüfen",
                "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet."
              }
            ]
          },
          {
            "id": "lf13a-praxis-3-b",
            "art": "praxis",
            "titel": "Wasser hinter dem Schornstein ableiten",
            "auftrag": "Verändere den seitlichen Ablauf des oberen Anschlusses und starte den Regentest.",
            "gegeben": [
              "Der Schulplan verlangt 3 Prozent Gefälle vom oberen Anschluss zu den Seiten.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13a",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Wasser oberhalb auffangen",
                "erklaerung": "Der Schulplan verlangt 3 Prozent Gefälle vom oberen Anschluss zu den Seiten."
              },
              {
                "titel": "Seitlichen Ablauf einstellen",
                "erklaerung": "Verändere den seitlichen Ablauf des oberen Anschlusses und starte den Regentest."
              },
              {
                "titel": "Wasser an den Seiten führen",
                "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet."
              },
              {
                "titel": "Unteren Auslauf prüfen",
                "erklaerung": "Ankommendes Wasser wird seitlich um den Schornstein und auf die Deckung geleitet."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf13b-praxis",
    "version": 1,
    "lfId": "lf13b",
    "art": "praxis",
    "titel": "Reetbunde prüfen und die Fläche formen",
    "kurz": "Reetbunde nach sichtbarem Zustand sortieren · Decklage mit Reet füllen · Ausrichtung und Befestigung kontrollieren",
    "lernziel": "Du sortierst Reetbunde nach sichtbarem Zustand und kontrollierst Dicke, Ausrichtung und Bindung der Decklage.",
    "minuten": 15,
    "einheitIds": [
      "lf13b-l06-e01",
      "lf13b-l08-e01",
      "lf13b-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf13b-praxis-1",
        "titel": "Reetbunde nach sichtbarem Zustand sortieren",
        "lernziel": "Du übst den Arbeitsschritt „Reetbunde nach sichtbarem Zustand sortieren“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf13b-praxis-1-a",
            "art": "praxis",
            "titel": "Reetbunde nach sichtbarem Zustand sortieren",
            "auftrag": "Wähle nur die trockenen, unbeschädigten Bunde. Dunkle oder geknickte Bunde sind im Schulfall ungeeignet.",
            "gegeben": [
              "Die fünf Bunde zeigen unterschiedliche Zustände. Eine Sichtprüfung im Spiel ersetzt keine vollständige Materialprüfung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Bunde einzeln ansehen",
                "erklaerung": "Die fünf Bunde zeigen unterschiedliche Zustände. Eine Sichtprüfung im Spiel ersetzt keine vollständige Materialprüfung."
              },
              {
                "titel": "Verfärbungen erkennen",
                "erklaerung": "Wähle nur die trockenen, unbeschädigten Bunde. Dunkle oder geknickte Bunde sind im Schulfall ungeeignet."
              },
              {
                "titel": "Geknickte Halme aussortieren",
                "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt."
              },
              {
                "titel": "Geeignete Bunde markieren",
                "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt."
              }
            ]
          },
          {
            "id": "lf13b-praxis-1-b",
            "art": "praxis",
            "titel": "Reetbunde nach sichtbarem Zustand sortieren",
            "auftrag": "Wähle nur die trockenen, unbeschädigten Bunde. Dunkle oder geknickte Bunde sind im Schulfall ungeeignet.",
            "gegeben": [
              "Die fünf Bunde zeigen unterschiedliche Zustände. Eine Sichtprüfung im Spiel ersetzt keine vollständige Materialprüfung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Bunde einzeln ansehen",
                "erklaerung": "Die fünf Bunde zeigen unterschiedliche Zustände. Eine Sichtprüfung im Spiel ersetzt keine vollständige Materialprüfung."
              },
              {
                "titel": "Verfärbungen erkennen",
                "erklaerung": "Wähle nur die trockenen, unbeschädigten Bunde. Dunkle oder geknickte Bunde sind im Schulfall ungeeignet."
              },
              {
                "titel": "Geknickte Halme aussortieren",
                "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt."
              },
              {
                "titel": "Geeignete Bunde markieren",
                "erklaerung": "Nur die im Schulmodell hellen, unbeschädigten Bunde sind ausgewählt."
              }
            ]
          }
        ]
      },
      {
        "id": "lf13b-praxis-2",
        "titel": "Decklage mit Reet füllen",
        "lernziel": "Du übst den Arbeitsschritt „Decklage mit Reet füllen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf13b-praxis-2-a",
            "art": "praxis",
            "titel": "Decklage mit Reet füllen",
            "auftrag": "Lege die sechs Reetbereiche auf das Übungsdach. Verändere außerdem die sichtbare Deckdicke.",
            "gegeben": [
              "Der Beispielaufbau verlangt 30 cm Modell-Deckdicke und sechs geschlossene Bereiche.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt.",
            "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt. Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Unterkonstruktion ansehen",
                "erklaerung": "Der Beispielaufbau verlangt 30 cm Modell-Deckdicke und sechs geschlossene Bereiche."
              },
              {
                "titel": "Bunde verteilen",
                "erklaerung": "Lege die sechs Reetbereiche auf das Übungsdach. Verändere außerdem die sichtbare Deckdicke."
              },
              {
                "titel": "Decklage aufbauen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt."
              },
              {
                "titel": "Dicke am Schnitt prüfen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt. Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel."
              }
            ]
          },
          {
            "id": "lf13b-praxis-2-b",
            "art": "praxis",
            "titel": "Decklage mit Reet füllen",
            "auftrag": "Lege die sechs Reetbereiche auf das Übungsdach. Verändere außerdem die sichtbare Deckdicke.",
            "gegeben": [
              "Der Beispielaufbau verlangt 35 cm Modell-Deckdicke und sechs geschlossene Bereiche.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt.",
            "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt. Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Unterkonstruktion ansehen",
                "erklaerung": "Der Beispielaufbau verlangt 35 cm Modell-Deckdicke und sechs geschlossene Bereiche."
              },
              {
                "titel": "Bunde verteilen",
                "erklaerung": "Lege die sechs Reetbereiche auf das Übungsdach. Verändere außerdem die sichtbare Deckdicke."
              },
              {
                "titel": "Decklage aufbauen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt."
              },
              {
                "titel": "Dicke am Schnitt prüfen",
                "erklaerung": "Die sechs vorgesehenen Bereiche sind mit ausgerichtetem Modellreet belegt. Die Dicke folgt dem gewählten Schulaufbau; sie ist keine allgemeine Reetdeckregel."
              }
            ]
          }
        ]
      },
      {
        "id": "lf13b-praxis-3",
        "titel": "Ausrichtung und Befestigung kontrollieren",
        "lernziel": "Du übst den Arbeitsschritt „Ausrichtung und Befestigung kontrollieren“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf13b-praxis-3-a",
            "art": "praxis",
            "titel": "Ausrichtung und Befestigung kontrollieren",
            "auftrag": "Richte die Halme mit dem virtuellen Klopfer aus und setze die drei im Schema vorgesehenen Befestigungsbereiche.",
            "gegeben": [
              "Sollabweichung der gezeigten Halme: 0 Grad. Drei Befestigungsbereiche sind vorgegeben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung.",
            "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung. Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Unruhige Halmenden ansehen",
                "erklaerung": "Sollabweichung der gezeigten Halme: 0 Grad. Drei Befestigungsbereiche sind vorgegeben."
              },
              {
                "titel": "Mit dem Klopfer ausrichten",
                "erklaerung": "Richte die Halme mit dem virtuellen Klopfer aus und setze die drei im Schema vorgesehenen Befestigungsbereiche."
              },
              {
                "titel": "Befestigungsschema zeigen",
                "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung."
              },
              {
                "titel": "Deckfläche kontrollieren",
                "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung. Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt."
              }
            ]
          },
          {
            "id": "lf13b-praxis-3-b",
            "art": "praxis",
            "titel": "Ausrichtung und Befestigung kontrollieren",
            "auftrag": "Richte die Halme mit dem virtuellen Klopfer aus und setze die drei im Schema vorgesehenen Befestigungsbereiche.",
            "gegeben": [
              "Sollabweichung der gezeigten Halme: 0 Grad. Drei Befestigungsbereiche sind vorgegeben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung.",
            "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung. Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf13b",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Unruhige Halmenden ansehen",
                "erklaerung": "Sollabweichung der gezeigten Halme: 0 Grad. Drei Befestigungsbereiche sind vorgegeben."
              },
              {
                "titel": "Mit dem Klopfer ausrichten",
                "erklaerung": "Richte die Halme mit dem virtuellen Klopfer aus und setze die drei im Schema vorgesehenen Befestigungsbereiche."
              },
              {
                "titel": "Befestigungsschema zeigen",
                "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung."
              },
              {
                "titel": "Deckfläche kontrollieren",
                "erklaerung": "Die gezeigten Halme folgen der vorgegebenen Ausrichtung. Die drei vorgegebenen Bereiche der gewählten Schul-Befestigung sind hergestellt."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf14-praxis",
    "version": 1,
    "lfId": "lf14",
    "art": "praxis",
    "titel": "Dachablauf und Notentwässerung bauen",
    "kurz": "Dachablauf am Tiefpunkt setzen · Manschette umlaufend anschließen · Notwasserweg freihalten",
    "lernziel": "Du setzt einen Ablauf am Tiefpunkt, schließt die Manschette an und hältst den Notwasserweg offen.",
    "minuten": 15,
    "einheitIds": [
      "lf14-l01-e01",
      "lf14-l02-e01",
      "lf14-l07-e01"
    ],
    "auftraege": [
      {
        "id": "lf14-praxis-1",
        "titel": "Dachablauf am Tiefpunkt setzen",
        "lernziel": "Du übst den Arbeitsschritt „Dachablauf am Tiefpunkt setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf14-praxis-1-a",
            "art": "praxis",
            "titel": "Dachablauf am Tiefpunkt setzen",
            "auftrag": "Verschiebe den Ablauf auf der Gefällefläche. Beim Test zeigt sich, ob Wasser den Einlauf erreichen kann.",
            "gegeben": [
              "Tiefpunkt dieses Schulmodells: x = -2 m. Die Schnittdarstellung überhöht das Gefälle.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Gefällefläche ansehen",
                "erklaerung": "Tiefpunkt dieses Schulmodells: x = -2 m. Die Schnittdarstellung überhöht das Gefälle."
              },
              {
                "titel": "Tiefpunkt finden",
                "erklaerung": "Verschiebe den Ablauf auf der Gefällefläche. Beim Test zeigt sich, ob Wasser den Einlauf erreichen kann."
              },
              {
                "titel": "Ablauf versetzen",
                "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells."
              },
              {
                "titel": "Wasser zum Einlauf testen",
                "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells."
              }
            ]
          },
          {
            "id": "lf14-praxis-1-b",
            "art": "praxis",
            "titel": "Dachablauf am Tiefpunkt setzen",
            "auftrag": "Verschiebe den Ablauf auf der Gefällefläche. Beim Test zeigt sich, ob Wasser den Einlauf erreichen kann.",
            "gegeben": [
              "Tiefpunkt dieses Schulmodells: x = 2 m. Die Schnittdarstellung überhöht das Gefälle.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Gefällefläche ansehen",
                "erklaerung": "Tiefpunkt dieses Schulmodells: x = 2 m. Die Schnittdarstellung überhöht das Gefälle."
              },
              {
                "titel": "Tiefpunkt finden",
                "erklaerung": "Verschiebe den Ablauf auf der Gefällefläche. Beim Test zeigt sich, ob Wasser den Einlauf erreichen kann."
              },
              {
                "titel": "Ablauf versetzen",
                "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells."
              },
              {
                "titel": "Wasser zum Einlauf testen",
                "erklaerung": "Der Einlauf liegt am vorgegebenen Tiefpunkt des Schulmodells."
              }
            ]
          }
        ]
      },
      {
        "id": "lf14-praxis-2",
        "titel": "Manschette umlaufend anschließen",
        "lernziel": "Du übst den Arbeitsschritt „Manschette umlaufend anschließen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf14-praxis-2-a",
            "art": "praxis",
            "titel": "Manschette umlaufend anschließen",
            "auftrag": "Schließe die Manschette um das Rohr herum und stelle die Höhe nach der Schulzeichnung ein.",
            "gegeben": [
              "Die Mustermanschette wird über 360 Grad geschlossen; Höhe laut Schulzeichnung: 150 mm.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der dargestellte Anschluss ist umlaufend geschlossen.",
            "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen. Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Rohrdurchdringung ansehen",
                "erklaerung": "Die Mustermanschette wird über 360 Grad geschlossen; Höhe laut Schulzeichnung: 150 mm."
              },
              {
                "titel": "Manschette umlaufend schließen",
                "erklaerung": "Schließe die Manschette um das Rohr herum und stelle die Höhe nach der Schulzeichnung ein."
              },
              {
                "titel": "Aufkantung prüfen",
                "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen."
              },
              {
                "titel": "Wasser vom Anschluss ableiten",
                "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen. Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen."
              }
            ]
          },
          {
            "id": "lf14-praxis-2-b",
            "art": "praxis",
            "titel": "Manschette umlaufend anschließen",
            "auftrag": "Schließe die Manschette um das Rohr herum und stelle die Höhe nach der Schulzeichnung ein.",
            "gegeben": [
              "Die Mustermanschette wird über 360 Grad geschlossen; Höhe laut Schulzeichnung: 180 mm.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der dargestellte Anschluss ist umlaufend geschlossen.",
            "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen. Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Rohrdurchdringung ansehen",
                "erklaerung": "Die Mustermanschette wird über 360 Grad geschlossen; Höhe laut Schulzeichnung: 180 mm."
              },
              {
                "titel": "Manschette umlaufend schließen",
                "erklaerung": "Schließe die Manschette um das Rohr herum und stelle die Höhe nach der Schulzeichnung ein."
              },
              {
                "titel": "Aufkantung prüfen",
                "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen."
              },
              {
                "titel": "Wasser vom Anschluss ableiten",
                "erklaerung": "Der dargestellte Anschluss ist umlaufend geschlossen. Das Maß entspricht nur diesem vorgegebenen Schuldetail; reale Anschlusshöhen sind gesondert festzulegen."
              }
            ]
          }
        ]
      },
      {
        "id": "lf14-praxis-3",
        "titel": "Notwasserweg freihalten",
        "lernziel": "Du übst den Arbeitsschritt „Notwasserweg freihalten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf14-praxis-3-a",
            "art": "praxis",
            "titel": "Notwasserweg freihalten",
            "auftrag": "Stelle die Unterkante des Notüberlaufs ein und öffne den vorgesehenen Auslauf. Im Test wird der Hauptablauf blockiert.",
            "gegeben": [
              "Schulplan: Unterkante des Notüberlaufs bei 10 cm über dem Modell-Tiefpunkt. Das ist keine allgemeine Bemessungsvorgabe.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Unterkante entspricht der vorgegebenen Schulplanung.",
            "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung. Der separat vorgesehene Notwasserweg wird nicht verschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Hauptablauf blockiert zeigen",
                "erklaerung": "Schulplan: Unterkante des Notüberlaufs bei 10 cm über dem Modell-Tiefpunkt. Das ist keine allgemeine Bemessungsvorgabe."
              },
              {
                "titel": "Wasserstand steigen lassen",
                "erklaerung": "Stelle die Unterkante des Notüberlaufs ein und öffne den vorgesehenen Auslauf. Im Test wird der Hauptablauf blockiert."
              },
              {
                "titel": "Notüberlauf erreichen",
                "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung."
              },
              {
                "titel": "Wasser durch freien Notweg ableiten",
                "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung. Der separat vorgesehene Notwasserweg wird nicht verschlossen."
              }
            ]
          },
          {
            "id": "lf14-praxis-3-b",
            "art": "praxis",
            "titel": "Notwasserweg freihalten",
            "auftrag": "Stelle die Unterkante des Notüberlaufs ein und öffne den vorgesehenen Auslauf. Im Test wird der Hauptablauf blockiert.",
            "gegeben": [
              "Schulplan: Unterkante des Notüberlaufs bei 12 cm über dem Modell-Tiefpunkt. Das ist keine allgemeine Bemessungsvorgabe.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Unterkante entspricht der vorgegebenen Schulplanung.",
            "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung. Der separat vorgesehene Notwasserweg wird nicht verschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf14",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Hauptablauf blockiert zeigen",
                "erklaerung": "Schulplan: Unterkante des Notüberlaufs bei 12 cm über dem Modell-Tiefpunkt. Das ist keine allgemeine Bemessungsvorgabe."
              },
              {
                "titel": "Wasserstand steigen lassen",
                "erklaerung": "Stelle die Unterkante des Notüberlaufs ein und öffne den vorgesehenen Auslauf. Im Test wird der Hauptablauf blockiert."
              },
              {
                "titel": "Notüberlauf erreichen",
                "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung."
              },
              {
                "titel": "Wasser durch freien Notweg ableiten",
                "erklaerung": "Die Unterkante entspricht der vorgegebenen Schulplanung. Der separat vorgesehene Notwasserweg wird nicht verschlossen."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf15-praxis",
    "version": 1,
    "lfId": "lf15",
    "art": "praxis",
    "titel": "Fensterbank und Fassadenanschluss",
    "kurz": "Fensterbank nach außen neigen · Seitliche Endstücke einsetzen · Tropfkante von der Fassade abrücken",
    "lernziel": "Du untersuchst Neigung, Endstücke und Tropfkante einer Fensterbank und ihren Einfluss auf die Wasserführung.",
    "minuten": 15,
    "einheitIds": [
      "lf15-l03-e01",
      "lf15-l01-e01",
      "lf15-l02-e01"
    ],
    "auftraege": [
      {
        "id": "lf15-praxis-1",
        "titel": "Fensterbank nach außen neigen",
        "lernziel": "Du übst den Arbeitsschritt „Fensterbank nach außen neigen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf15-praxis-1-a",
            "art": "praxis",
            "titel": "Fensterbank nach außen neigen",
            "auftrag": "Verändere die Neigung der Fensterbank. Das Wasser läuft abhängig von deiner Einstellung nach außen oder zur Wand.",
            "gegeben": [
              "Die Zeichnung dieses Schuldetails verlangt 5 Grad Neigung nach außen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Fensterdetail öffnen",
                "erklaerung": "Die Zeichnung dieses Schuldetails verlangt 5 Grad Neigung nach außen."
              },
              {
                "titel": "Bankneigung einstellen",
                "erklaerung": "Verändere die Neigung der Fensterbank. Das Wasser läuft abhängig von deiner Einstellung nach außen oder zur Wand."
              },
              {
                "titel": "Wassertropfen verfolgen",
                "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand."
              },
              {
                "titel": "Äußeren Ablauf kontrollieren",
                "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand."
              }
            ]
          },
          {
            "id": "lf15-praxis-1-b",
            "art": "praxis",
            "titel": "Fensterbank nach außen neigen",
            "auftrag": "Verändere die Neigung der Fensterbank. Das Wasser läuft abhängig von deiner Einstellung nach außen oder zur Wand.",
            "gegeben": [
              "Die Zeichnung dieses Schuldetails verlangt 7 Grad Neigung nach außen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Fensterdetail öffnen",
                "erklaerung": "Die Zeichnung dieses Schuldetails verlangt 7 Grad Neigung nach außen."
              },
              {
                "titel": "Bankneigung einstellen",
                "erklaerung": "Verändere die Neigung der Fensterbank. Das Wasser läuft abhängig von deiner Einstellung nach außen oder zur Wand."
              },
              {
                "titel": "Wassertropfen verfolgen",
                "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand."
              },
              {
                "titel": "Äußeren Ablauf kontrollieren",
                "erklaerung": "Die Fensterbank folgt dem vorgegebenen Außenneigungswinkel; negative Werte leiten im Modell zur Wand."
              }
            ]
          }
        ]
      },
      {
        "id": "lf15-praxis-2",
        "titel": "Seitliche Endstücke einsetzen",
        "lernziel": "Du übst den Arbeitsschritt „Seitliche Endstücke einsetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf15-praxis-2-a",
            "art": "praxis",
            "titel": "Seitliche Endstücke einsetzen",
            "auftrag": "Schließe die beiden offenen Enden der Fensterbank. Beobachte den Anschluss an die Laibung.",
            "gegeben": [
              "Für dieses Systemdetail sind beide passenden Endstücke vorgesehen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Offene Bankenden ansehen",
                "erklaerung": "Für dieses Systemdetail sind beide passenden Endstücke vorgesehen."
              },
              {
                "titel": "Linkes Endstück einsetzen",
                "erklaerung": "Schließe die beiden offenen Enden der Fensterbank. Beobachte den Anschluss an die Laibung."
              },
              {
                "titel": "Rechtes Endstück einsetzen",
                "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt."
              },
              {
                "titel": "Seitlichen Übergang kontrollieren",
                "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt."
              }
            ]
          },
          {
            "id": "lf15-praxis-2-b",
            "art": "praxis",
            "titel": "Seitliche Endstücke einsetzen",
            "auftrag": "Schließe die beiden offenen Enden der Fensterbank. Beobachte den Anschluss an die Laibung.",
            "gegeben": [
              "Für dieses Systemdetail sind beide passenden Endstücke vorgesehen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Offene Bankenden ansehen",
                "erklaerung": "Für dieses Systemdetail sind beide passenden Endstücke vorgesehen."
              },
              {
                "titel": "Linkes Endstück einsetzen",
                "erklaerung": "Schließe die beiden offenen Enden der Fensterbank. Beobachte den Anschluss an die Laibung."
              },
              {
                "titel": "Rechtes Endstück einsetzen",
                "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt."
              },
              {
                "titel": "Seitlichen Übergang kontrollieren",
                "erklaerung": "Beide vorgesehenen seitlichen Endstücke sind im Schuldetail eingesetzt."
              }
            ]
          }
        ]
      },
      {
        "id": "lf15-praxis-3",
        "titel": "Tropfkante von der Fassade abrücken",
        "lernziel": "Du übst den Arbeitsschritt „Tropfkante von der Fassade abrücken“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf15-praxis-3-a",
            "art": "praxis",
            "titel": "Tropfkante von der Fassade abrücken",
            "auftrag": "Verändere den Abstand der vorderen Tropfkante. Im Regentest siehst du den freien Abtropfweg vor der Fassade.",
            "gegeben": [
              "Das Schuldetail sieht 30 mm Abstand der Tropfkante vor; die Ansicht ist überhöht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Vordere Bankkante ansehen",
                "erklaerung": "Das Schuldetail sieht 30 mm Abstand der Tropfkante vor; die Ansicht ist überhöht."
              },
              {
                "titel": "Abstand einstellen",
                "erklaerung": "Verändere den Abstand der vorderen Tropfkante. Im Regentest siehst du den freien Abtropfweg vor der Fassade."
              },
              {
                "titel": "Wassertropfen ablösen lassen",
                "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab."
              },
              {
                "titel": "Fassade hinter der Kante prüfen",
                "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab."
              }
            ]
          },
          {
            "id": "lf15-praxis-3-b",
            "art": "praxis",
            "titel": "Tropfkante von der Fassade abrücken",
            "auftrag": "Verändere den Abstand der vorderen Tropfkante. Im Regentest siehst du den freien Abtropfweg vor der Fassade.",
            "gegeben": [
              "Das Schuldetail sieht 40 mm Abstand der Tropfkante vor; die Ansicht ist überhöht.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf15",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Vordere Bankkante ansehen",
                "erklaerung": "Das Schuldetail sieht 40 mm Abstand der Tropfkante vor; die Ansicht ist überhöht."
              },
              {
                "titel": "Abstand einstellen",
                "erklaerung": "Verändere den Abstand der vorderen Tropfkante. Im Regentest siehst du den freien Abtropfweg vor der Fassade."
              },
              {
                "titel": "Wassertropfen ablösen lassen",
                "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab."
              },
              {
                "titel": "Fassade hinter der Kante prüfen",
                "erklaerung": "Die Tropfkante leitet Wasser im gewählten Detail vor der Fassade ab."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf16-praxis",
    "version": 1,
    "lfId": "lf16",
    "art": "praxis",
    "titel": "PV auf Tragpunkten statt auf Ziegeln",
    "kurz": "Dachhaken am Tragplan setzen · Montageschienen von der Deckung freihalten · Modulneigung im Sonnenmodell untersuchen",
    "lernziel": "Du setzt Dachhaken nach Tragplan, hältst Schienen von der Deckung frei und untersuchst die Modulneigung.",
    "minuten": 15,
    "einheitIds": [
      "lf16-l01-e01",
      "lf16-l04-e01",
      "lf16-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf16-praxis-1",
        "titel": "Dachhaken am Tragplan setzen",
        "lernziel": "Du übst den Arbeitsschritt „Dachhaken am Tragplan setzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf16-praxis-1-a",
            "art": "praxis",
            "titel": "Dachhaken am Tragplan setzen",
            "auftrag": "Wähle die vier vorgegebenen Tragpunkte im 3×3-Raster. Die Haken greifen in das sichtbare Tragwerk ein.",
            "gegeben": [
              "Schulplan: Tragpunkte an den vier äußeren Rasterecken; die übrigen fünf Punkte sind hier nicht freigegeben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Tragwerk unter der Deckung ansehen",
                "erklaerung": "Schulplan: Tragpunkte an den vier äußeren Rasterecken; die übrigen fünf Punkte sind hier nicht freigegeben."
              },
              {
                "titel": "Freigegebene Punkte finden",
                "erklaerung": "Wähle die vier vorgegebenen Tragpunkte im 3×3-Raster. Die Haken greifen in das sichtbare Tragwerk ein."
              },
              {
                "titel": "Haken einsetzen",
                "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel."
              },
              {
                "titel": "Lastweg in die Sparren verfolgen",
                "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel."
              }
            ]
          },
          {
            "id": "lf16-praxis-1-b",
            "art": "praxis",
            "titel": "Dachhaken am Tragplan setzen",
            "auftrag": "Wähle die vier vorgegebenen Tragpunkte im 3×3-Raster. Die Haken greifen in das sichtbare Tragwerk ein.",
            "gegeben": [
              "Schulplan: Tragpunkte an den vier äußeren Rasterecken; die übrigen fünf Punkte sind hier nicht freigegeben.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Tragwerk unter der Deckung ansehen",
                "erklaerung": "Schulplan: Tragpunkte an den vier äußeren Rasterecken; die übrigen fünf Punkte sind hier nicht freigegeben."
              },
              {
                "titel": "Freigegebene Punkte finden",
                "erklaerung": "Wähle die vier vorgegebenen Tragpunkte im 3×3-Raster. Die Haken greifen in das sichtbare Tragwerk ein."
              },
              {
                "titel": "Haken einsetzen",
                "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel."
              },
              {
                "titel": "Lastweg in die Sparren verfolgen",
                "erklaerung": "Die vier geplanten Eck-Tragpunkte sind getroffen. Die Befestigung erfolgt nicht allein im Ziegel."
              }
            ]
          }
        ]
      },
      {
        "id": "lf16-praxis-2",
        "titel": "Montageschienen von der Deckung freihalten",
        "lernziel": "Du übst den Arbeitsschritt „Montageschienen von der Deckung freihalten“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf16-praxis-2-a",
            "art": "praxis",
            "titel": "Montageschienen von der Deckung freihalten",
            "auftrag": "Verändere die Höhe der Schienen auf den Dachhaken. Die Deckung soll nicht unbeabsichtigt belastet werden.",
            "gegeben": [
              "Die Schulzeichnung gibt 40 mm freien Modellabstand vor; überhöhte Darstellung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Dachhaken ansehen",
                "erklaerung": "Die Schulzeichnung gibt 40 mm freien Modellabstand vor; überhöhte Darstellung."
              },
              {
                "titel": "Schienen einstellen",
                "erklaerung": "Verändere die Höhe der Schienen auf den Dachhaken. Die Deckung soll nicht unbeabsichtigt belastet werden."
              },
              {
                "titel": "Abstand zur Deckung kontrollieren",
                "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis."
              },
              {
                "titel": "Modul auf den Schienen zeigen",
                "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis."
              }
            ]
          },
          {
            "id": "lf16-praxis-2-b",
            "art": "praxis",
            "titel": "Montageschienen von der Deckung freihalten",
            "auftrag": "Verändere die Höhe der Schienen auf den Dachhaken. Die Deckung soll nicht unbeabsichtigt belastet werden.",
            "gegeben": [
              "Die Schulzeichnung gibt 50 mm freien Modellabstand vor; überhöhte Darstellung.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Dachhaken ansehen",
                "erklaerung": "Die Schulzeichnung gibt 50 mm freien Modellabstand vor; überhöhte Darstellung."
              },
              {
                "titel": "Schienen einstellen",
                "erklaerung": "Verändere die Höhe der Schienen auf den Dachhaken. Die Deckung soll nicht unbeabsichtigt belastet werden."
              },
              {
                "titel": "Abstand zur Deckung kontrollieren",
                "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis."
              },
              {
                "titel": "Modul auf den Schienen zeigen",
                "erklaerung": "Der Abstand entspricht dem Schulplan. Reale Lasten und Befestigungen erfordern den vollständigen Systemnachweis."
              }
            ]
          }
        ]
      },
      {
        "id": "lf16-praxis-3",
        "titel": "Modulneigung im Sonnenmodell untersuchen",
        "lernziel": "Du übst den Arbeitsschritt „Modulneigung im Sonnenmodell untersuchen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf16-praxis-3-a",
            "art": "praxis",
            "titel": "Modulneigung im Sonnenmodell untersuchen",
            "auftrag": "Verändere die Neigung des Moduls und beobachte den geometrischen Vergleich zur Sonnenrichtung.",
            "gegeben": [
              "Die Beispiel-Sonnenrichtung steht im vereinfachten Modell senkrecht zum Modul bei 30 Grad Neigung. Das ist keine Ertragsprognose.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Sonnenrichtung ansehen",
                "erklaerung": "Die Beispiel-Sonnenrichtung steht im vereinfachten Modell senkrecht zum Modul bei 30 Grad Neigung. Das ist keine Ertragsprognose."
              },
              {
                "titel": "Modul neigen",
                "erklaerung": "Verändere die Neigung des Moduls und beobachte den geometrischen Vergleich zur Sonnenrichtung."
              },
              {
                "titel": "Einfallswinkel vergleichen",
                "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben."
              },
              {
                "titel": "Befestigte Anlage im Modell prüfen",
                "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben."
              }
            ]
          },
          {
            "id": "lf16-praxis-3-b",
            "art": "praxis",
            "titel": "Modulneigung im Sonnenmodell untersuchen",
            "auftrag": "Verändere die Neigung des Moduls und beobachte den geometrischen Vergleich zur Sonnenrichtung.",
            "gegeben": [
              "Die Beispiel-Sonnenrichtung steht im vereinfachten Modell senkrecht zum Modul bei 35 Grad Neigung. Das ist keine Ertragsprognose.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf16",
            "station": 2,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Sonnenrichtung ansehen",
                "erklaerung": "Die Beispiel-Sonnenrichtung steht im vereinfachten Modell senkrecht zum Modul bei 35 Grad Neigung. Das ist keine Ertragsprognose."
              },
              {
                "titel": "Modul neigen",
                "erklaerung": "Verändere die Neigung des Moduls und beobachte den geometrischen Vergleich zur Sonnenrichtung."
              },
              {
                "titel": "Einfallswinkel vergleichen",
                "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben."
              },
              {
                "titel": "Befestigte Anlage im Modell prüfen",
                "erklaerung": "Die Modulfläche passt zur vorgegebenen geometrischen Sonnenrichtung. Elektrische Arbeiten werden nicht simuliert oder freigegeben."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lf17-praxis",
    "version": 1,
    "lfId": "lf17",
    "art": "praxis",
    "titel": "Schäden finden, ersetzen und nachprüfen",
    "kurz": "Schadhafte Ziegel am Dach finden · Defekte Teile im Modell ersetzen · Rinne reinigen und Regen nachprüfen",
    "lernziel": "Du findest schadhafte Ziegel, ersetzt die betroffenen Teile und prüfst den Wasserweg nach der Reinigung.",
    "minuten": 15,
    "einheitIds": [
      "lf17-l01-e01",
      "lf17-l02-e01",
      "lf17-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf17-praxis-1",
        "titel": "Schadhafte Ziegel am Dach finden",
        "lernziel": "Du übst den Arbeitsschritt „Schadhafte Ziegel am Dach finden“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf17-praxis-1-a",
            "art": "praxis",
            "titel": "Schadhafte Ziegel am Dach finden",
            "auftrag": "Markiere nur die drei sichtbar gebrochenen oder fehlenden Ziegel im 3×3-Feld.",
            "gegeben": [
              "Nicht jedes farblich leicht abweichende, unbeschädigte Teil ist ein Schaden. Das Modell zeigt die konkreten Bruchstellen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Dachfläche absuchen",
                "erklaerung": "Nicht jedes farblich leicht abweichende, unbeschädigte Teil ist ein Schaden. Das Modell zeigt die konkreten Bruchstellen."
              },
              {
                "titel": "Bruchstellen erkennen",
                "erklaerung": "Markiere nur die drei sichtbar gebrochenen oder fehlenden Ziegel im 3×3-Feld."
              },
              {
                "titel": "Betroffene Ziegel markieren",
                "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert."
              },
              {
                "titel": "Befund vollständig prüfen",
                "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert."
              }
            ]
          },
          {
            "id": "lf17-praxis-1-b",
            "art": "praxis",
            "titel": "Schadhafte Ziegel am Dach finden",
            "auftrag": "Markiere nur die drei sichtbar gebrochenen oder fehlenden Ziegel im 3×3-Feld.",
            "gegeben": [
              "Nicht jedes farblich leicht abweichende, unbeschädigte Teil ist ein Schaden. Das Modell zeigt die konkreten Bruchstellen.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 0,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Dachfläche absuchen",
                "erklaerung": "Nicht jedes farblich leicht abweichende, unbeschädigte Teil ist ein Schaden. Das Modell zeigt die konkreten Bruchstellen."
              },
              {
                "titel": "Bruchstellen erkennen",
                "erklaerung": "Markiere nur die drei sichtbar gebrochenen oder fehlenden Ziegel im 3×3-Feld."
              },
              {
                "titel": "Betroffene Ziegel markieren",
                "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert."
              },
              {
                "titel": "Befund vollständig prüfen",
                "erklaerung": "Alle drei sichtbaren Schadstellen sind erfasst; unbeschädigte Teile bleiben unmarkiert."
              }
            ]
          }
        ]
      },
      {
        "id": "lf17-praxis-2",
        "titel": "Defekte Teile im Modell ersetzen",
        "lernziel": "Du übst den Arbeitsschritt „Defekte Teile im Modell ersetzen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf17-praxis-2-a",
            "art": "praxis",
            "titel": "Defekte Teile im Modell ersetzen",
            "auftrag": "Ersetze die drei markierten schadhaften Ziegel durch passende virtuelle Ersatzteile.",
            "gegeben": [
              "Die drei gebrochenen Teile aus diesem Schulfall werden ersetzt; gesunde Nachbarteile bleiben erhalten.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Defekte Teile ansehen",
                "erklaerung": "Die drei gebrochenen Teile aus diesem Schulfall werden ersetzt; gesunde Nachbarteile bleiben erhalten."
              },
              {
                "titel": "Betroffene Teile herausnehmen",
                "erklaerung": "Ersetze die drei markierten schadhaften Ziegel durch passende virtuelle Ersatzteile."
              },
              {
                "titel": "Passende Teile einsetzen",
                "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen."
              },
              {
                "titel": "Geschlossene Deckung prüfen",
                "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen."
              }
            ]
          },
          {
            "id": "lf17-praxis-2-b",
            "art": "praxis",
            "titel": "Defekte Teile im Modell ersetzen",
            "auftrag": "Ersetze die drei markierten schadhaften Ziegel durch passende virtuelle Ersatzteile.",
            "gegeben": [
              "Die drei gebrochenen Teile aus diesem Schulfall werden ersetzt; gesunde Nachbarteile bleiben erhalten.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 1,
            "dauer": 12,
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
              }
            ],
            "schritte": [
              {
                "titel": "Defekte Teile ansehen",
                "erklaerung": "Die drei gebrochenen Teile aus diesem Schulfall werden ersetzt; gesunde Nachbarteile bleiben erhalten."
              },
              {
                "titel": "Betroffene Teile herausnehmen",
                "erklaerung": "Ersetze die drei markierten schadhaften Ziegel durch passende virtuelle Ersatzteile."
              },
              {
                "titel": "Passende Teile einsetzen",
                "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen."
              },
              {
                "titel": "Geschlossene Deckung prüfen",
                "erklaerung": "Die drei vorgesehenen Schadstellen sind mit passenden virtuellen Ersatzteilen geschlossen."
              }
            ]
          }
        ]
      },
      {
        "id": "lf17-praxis-3",
        "titel": "Rinne reinigen und Regen nachprüfen",
        "lernziel": "Du übst den Arbeitsschritt „Rinne reinigen und Regen nachprüfen“ am Modell und kontrollierst seine sichtbare Wirkung.",
        "varianten": [
          {
            "id": "lf17-praxis-3-a",
            "art": "praxis",
            "titel": "Rinne reinigen und Regen nachprüfen",
            "auftrag": "Entferne das Laub aus den drei Rinnenabschnitten und starte die Nachkontrolle.",
            "gegeben": [
              "Die Dachdeckung ist für diese Station bereits vorgegeben instandgesetzt; hier wird der freie Abfluss kontrolliert.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "wartung",
                "label": "Verbleibendes Laub in der Rinne",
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
              }
            ],
            "schritte": [
              {
                "titel": "Instandgesetzte Fläche ansehen",
                "erklaerung": "Die Dachdeckung ist für diese Station bereits vorgegeben instandgesetzt; hier wird der freie Abfluss kontrolliert."
              },
              {
                "titel": "Abflussbehinderung finden",
                "erklaerung": "Entferne das Laub aus den drei Rinnenabschnitten und starte die Nachkontrolle."
              },
              {
                "titel": "Rinne reinigen",
                "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert."
              },
              {
                "titel": "Regentest zur Nachkontrolle",
                "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert."
              }
            ]
          },
          {
            "id": "lf17-praxis-3-b",
            "art": "praxis",
            "titel": "Rinne reinigen und Regen nachprüfen",
            "auftrag": "Entferne das Laub aus den drei Rinnenabschnitten und starte die Nachkontrolle.",
            "gegeben": [
              "Die Dachdeckung ist für diese Station bereits vorgegeben instandgesetzt; hier wird der freie Abfluss kontrolliert.",
              "Diese Station beginnt mit der hier gezeigten eigenen Ausgangslage. Vorherige falsche Eingaben werden nicht ungekennzeichnet weiterverwendet."
            ],
            "hinweis": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert.",
            "modellgrenze": "Eigenes Schulmodell mit vorgegebenen Beispielmaßen. Schichtdicken und Bewegungen können zur Sichtbarkeit überhöht sein. Es ersetzt keine Montagezeichnung, Produktschulung, Arbeitsschutzmaßnahme oder praktische Ausführung.",
            "modell": "lf17",
            "station": 2,
            "dauer": 12,
            "felder": [
              {
                "id": "wartung",
                "label": "Verbleibendes Laub in der Rinne",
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
              }
            ],
            "schritte": [
              {
                "titel": "Instandgesetzte Fläche ansehen",
                "erklaerung": "Die Dachdeckung ist für diese Station bereits vorgegeben instandgesetzt; hier wird der freie Abfluss kontrolliert."
              },
              {
                "titel": "Abflussbehinderung finden",
                "erklaerung": "Entferne das Laub aus den drei Rinnenabschnitten und starte die Nachkontrolle."
              },
              {
                "titel": "Rinne reinigen",
                "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert."
              },
              {
                "titel": "Regentest zur Nachkontrolle",
                "erklaerung": "Die drei vorgesehenen Rinnenabschnitte sind frei. Zustand und Maßnahme werden im echten Betrieb dokumentiert."
              }
            ]
          }
        ]
      }
    ]
  }
];
