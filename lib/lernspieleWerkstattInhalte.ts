import type { LernspielDefinition } from "@/lib/lernspieleTypen";

// Eigene, redaktionell formulierte Schulmodelle. Keine Hersteller- oder Maschinenfreigaben.
export const WERKSTATT_SPIELE: LernspielDefinition[] = [
  {
    "id": "lf02-werkbank",
    "version": 1,
    "lfId": "lf02",
    "art": "werkbank",
    "titel": "Dein erstes Ziegeldach",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf02-l06-e01",
      "lf02-l01-e01",
      "lf02-l08-e01"
    ],
    "auftraege": [
      {
        "id": "lf02-werkbank-1",
        "titel": "Deckunterlage aufbauen",
        "lernziel": "Du kannst deckunterlage aufbauen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf02-werkbank-1-a",
            "art": "werkbank",
            "titel": "Deckunterlage aufbauen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Trägt den gezeigten Aufbau.",
            "erklaerung": "Sparren → Unterdeckbahn → Konterlatten → Traglatten. Trägt den gezeigten Aufbau. Führt eingedrungenes Wasser unter der Deckung ab. Schaffen im dargestellten Modell den Abstand längs der Sparren. Tragen die eingehängten Dachziegel quer zur Sparrenrichtung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Trägt den gezeigten Aufbau."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Führt eingedrungenes Wasser unter der Deckung ab."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Schaffen im dargestellten Modell den Abstand längs der Sparren."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Tragen die eingehängten Dachziegel quer zur Sparrenrichtung."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Ziegel direkt auf Dämmstoff",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Traglatten",
                "form": "holz",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Konterlatten",
                "form": "holz",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Unterdeckbahn",
                "form": "vlies",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Sparren",
                "form": "holz",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf02-werkbank-1-b",
            "art": "werkbank",
            "titel": "Deckunterlage aufbauen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Trägt den gezeigten Aufbau.",
            "erklaerung": "Sparren → Unterdeckbahn → Konterlatten → Traglatten. Trägt den gezeigten Aufbau. Führt eingedrungenes Wasser unter der Deckung ab. Schaffen im dargestellten Modell den Abstand längs der Sparren. Tragen die eingehängten Dachziegel quer zur Sparrenrichtung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Trägt den gezeigten Aufbau."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Führt eingedrungenes Wasser unter der Deckung ab."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Schaffen im dargestellten Modell den Abstand längs der Sparren."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Tragen die eingehängten Dachziegel quer zur Sparrenrichtung."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Konterlatten",
                "form": "holz",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Traglatten",
                "form": "holz",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Ziegel direkt auf Dämmstoff",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Sparren",
                "form": "holz",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Unterdeckbahn",
                "form": "vlies",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf02-werkbank-2",
        "titel": "Dachkanten zuordnen",
        "lernziel": "Du kannst dachkanten zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf02-werkbank-2-a",
            "art": "werkbank",
            "titel": "Dachkanten zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Obere waagerechte Dachkante.",
            "erklaerung": "Firstabschluss → Traufziegel → Ortgangziegel. Obere waagerechte Dachkante. Unterer Abschluss zur Rinne. Seitlicher Abschluss an der Giebelseite.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Obere waagerechte Dachkante."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Unterer Abschluss zur Rinne."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Seitlicher Abschluss an der Giebelseite."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Gratstein für die gerade Traufe",
                "form": "ziegel",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Ortgangziegel",
                "form": "ziegel",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Traufziegel",
                "form": "ziegel",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Firstabschluss",
                "form": "ziegel",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf02-werkbank-2-b",
            "art": "werkbank",
            "titel": "Dachkanten zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Obere waagerechte Dachkante.",
            "erklaerung": "Firstabschluss → Traufziegel → Ortgangziegel. Obere waagerechte Dachkante. Unterer Abschluss zur Rinne. Seitlicher Abschluss an der Giebelseite.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Obere waagerechte Dachkante."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Unterer Abschluss zur Rinne."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Seitlicher Abschluss an der Giebelseite."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Ortgangziegel",
                "form": "ziegel",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Gratstein für die gerade Traufe",
                "form": "ziegel",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Firstabschluss",
                "form": "ziegel",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Traufziegel",
                "form": "ziegel",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf02-werkbank-3",
        "titel": "Wasserweg reparieren",
        "lernziel": "Du kannst wasserweg reparieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf02-werkbank-3-a",
            "art": "werkbank",
            "titel": "Wasserweg reparieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die obere Reihe überdeckt die untere in Fließrichtung.",
            "erklaerung": "Überdeckender Ziegel → Geschlossene Falzverbindung → Freier Auslauf zur Rinne. Die obere Reihe überdeckt die untere in Fließrichtung. Die zueinander gehörenden Falze greifen ohne aufliegenden Schutt ineinander. Niederschlagswasser kann die Deckung verlassen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die obere Reihe überdeckt die untere in Fließrichtung."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die zueinander gehörenden Falze greifen ohne aufliegenden Schutt ineinander."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Niederschlagswasser kann die Deckung verlassen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Offener Stoß gegen die Fließrichtung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Freier Auslauf zur Rinne",
                "form": "rinne",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Geschlossene Falzverbindung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Überdeckender Ziegel",
                "form": "ziegel",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf02-werkbank-3-b",
            "art": "werkbank",
            "titel": "Wasserweg reparieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die obere Reihe überdeckt die untere in Fließrichtung.",
            "erklaerung": "Überdeckender Ziegel → Geschlossene Falzverbindung → Freier Auslauf zur Rinne. Die obere Reihe überdeckt die untere in Fließrichtung. Die zueinander gehörenden Falze greifen ohne aufliegenden Schutt ineinander. Niederschlagswasser kann die Deckung verlassen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die obere Reihe überdeckt die untere in Fließrichtung."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die zueinander gehörenden Falze greifen ohne aufliegenden Schutt ineinander."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Niederschlagswasser kann die Deckung verlassen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Freier Auslauf zur Rinne",
                "form": "rinne",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Offener Stoß gegen die Fließrichtung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Überdeckender Ziegel",
                "form": "ziegel",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Geschlossene Falzverbindung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf03-werkbank",
    "version": 1,
    "lfId": "lf03",
    "art": "werkbank",
    "titel": "Mauerverband statt Fugenstapel",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf03-l03-e01",
      "lf03-l04-e01",
      "lf03-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf03-werkbank-1",
        "titel": "Eine Übungsschicht mauern",
        "lernziel": "Du kannst eine Übungsschicht mauern und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf03-werkbank-1-a",
            "art": "werkbank",
            "titel": "Eine Übungsschicht mauern",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Vor dem Mauern Tragfähigkeit und Lage der vorgesehenen Unterlage prüfen.",
            "erklaerung": "Untergrund prüfen → Mörtelbett → Steine ausrichten → Fugen kontrollieren. Vor dem Mauern Tragfähigkeit und Lage der vorgesehenen Unterlage prüfen. Gleichmäßiges vorgesehenes Lager herstellen. Mit Schnur, Wasserwaage und Lot die vorgegebene Lage einhalten. Vorgegebene Fugenfüllung und Verband prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Vor dem Mauern Tragfähigkeit und Lage der vorgesehenen Unterlage prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Gleichmäßiges vorgesehenes Lager herstellen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Mit Schnur, Wasserwaage und Lot die vorgegebene Lage einhalten."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Vorgegebene Fugenfüllung und Verband prüfen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Lose Steine ohne Mörtel stapeln",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Fugen kontrollieren",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Steine ausrichten",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Mörtelbett",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Untergrund prüfen",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf03-werkbank-1-b",
            "art": "werkbank",
            "titel": "Eine Übungsschicht mauern · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Vor dem Mauern Tragfähigkeit und Lage der vorgesehenen Unterlage prüfen.",
            "erklaerung": "Untergrund prüfen → Mörtelbett → Steine ausrichten → Fugen kontrollieren. Vor dem Mauern Tragfähigkeit und Lage der vorgesehenen Unterlage prüfen. Gleichmäßiges vorgesehenes Lager herstellen. Mit Schnur, Wasserwaage und Lot die vorgegebene Lage einhalten. Vorgegebene Fugenfüllung und Verband prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Vor dem Mauern Tragfähigkeit und Lage der vorgesehenen Unterlage prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Gleichmäßiges vorgesehenes Lager herstellen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Mit Schnur, Wasserwaage und Lot die vorgegebene Lage einhalten."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Vorgegebene Fugenfüllung und Verband prüfen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Steine ausrichten",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Fugen kontrollieren",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Lose Steine ohne Mörtel stapeln",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Untergrund prüfen",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Mörtelbett",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf03-werkbank-2",
        "titel": "Werkzeuge richtig einsetzen",
        "lernziel": "Du kannst werkzeuge richtig einsetzen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf03-werkbank-2-a",
            "art": "werkbank",
            "titel": "Werkzeuge richtig einsetzen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Mörtel am dargestellten Arbeitsplatz auftragen.",
            "erklaerung": "Maurerkelle → Wasserwaage → Lot. Mörtel am dargestellten Arbeitsplatz auftragen. Waagerechte Lage der Schicht prüfen. Senkrechte Lage der Wand prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Mörtel am dargestellten Arbeitsplatz auftragen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Waagerechte Lage der Schicht prüfen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Senkrechte Lage der Wand prüfen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Schlagschnur als Ersatz für das Lot",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Lot",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Wasserwaage",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Maurerkelle",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf03-werkbank-2-b",
            "art": "werkbank",
            "titel": "Werkzeuge richtig einsetzen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Mörtel am dargestellten Arbeitsplatz auftragen.",
            "erklaerung": "Maurerkelle → Wasserwaage → Lot. Mörtel am dargestellten Arbeitsplatz auftragen. Waagerechte Lage der Schicht prüfen. Senkrechte Lage der Wand prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Mörtel am dargestellten Arbeitsplatz auftragen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Waagerechte Lage der Schicht prüfen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Senkrechte Lage der Wand prüfen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Lot",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Schlagschnur als Ersatz für das Lot",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Maurerkelle",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Wasserwaage",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf03-werkbank-3",
        "titel": "Verband kontrollieren",
        "lernziel": "Du kannst verband kontrollieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf03-werkbank-3-a",
            "art": "werkbank",
            "titel": "Verband kontrollieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Stoßfugen benachbarter Schichten stehen im Modell nicht übereinander.",
            "erklaerung": "Versetzte Stoßfugen → Vollständige Lagerfuge → Saubere Anschlussfläche. Die Stoßfugen benachbarter Schichten stehen im Modell nicht übereinander. Die horizontale Fuge überträgt Last nach dem festgelegten Mauerwerksaufbau. Lose Reste am Anschluss entfernen und den vorgesehenen Anschluss prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Stoßfugen benachbarter Schichten stehen im Modell nicht übereinander."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die horizontale Fuge überträgt Last nach dem festgelegten Mauerwerksaufbau."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Lose Reste am Anschluss entfernen und den vorgesehenen Anschluss prüfen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Durchgehende Stoßfuge über mehrere Schichten",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Saubere Anschlussfläche",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Vollständige Lagerfuge",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Versetzte Stoßfugen",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf03-werkbank-3-b",
            "art": "werkbank",
            "titel": "Verband kontrollieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Stoßfugen benachbarter Schichten stehen im Modell nicht übereinander.",
            "erklaerung": "Versetzte Stoßfugen → Vollständige Lagerfuge → Saubere Anschlussfläche. Die Stoßfugen benachbarter Schichten stehen im Modell nicht übereinander. Die horizontale Fuge überträgt Last nach dem festgelegten Mauerwerksaufbau. Lose Reste am Anschluss entfernen und den vorgesehenen Anschluss prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Stoßfugen benachbarter Schichten stehen im Modell nicht übereinander."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die horizontale Fuge überträgt Last nach dem festgelegten Mauerwerksaufbau."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Lose Reste am Anschluss entfernen und den vorgesehenen Anschluss prüfen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Saubere Anschlussfläche",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Durchgehende Stoßfuge über mehrere Schichten",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Versetzte Stoßfugen",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Vollständige Lagerfuge",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf04-werkbank",
    "version": 1,
    "lfId": "lf04",
    "art": "werkbank",
    "titel": "Betonbauteil unter Kontrolle",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf04-l04-e01",
      "lf04-l03-e01",
      "lf04-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf04-werkbank-1",
        "titel": "Stahlbeton vorbereiten",
        "lernziel": "Du kannst stahlbeton vorbereiten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf04-werkbank-1-a",
            "art": "werkbank",
            "titel": "Stahlbeton vorbereiten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Form, Standsicherheit und Dichtheit der Schalung vor dem Einbau prüfen.",
            "erklaerung": "Schalung prüfen → Abstandhalter → Bewehrung nach Plan → Beton einbauen. Form, Standsicherheit und Dichtheit der Schalung vor dem Einbau prüfen. Sichern die im Bewehrungsplan vorgegebene Betondeckung. Die Lage und Verbindungen richten sich nach dem Bewehrungsplan. Nach Freigabe einbauen und fachgerecht verdichten.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Form, Standsicherheit und Dichtheit der Schalung vor dem Einbau prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Sichern die im Bewehrungsplan vorgegebene Betondeckung."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Die Lage und Verbindungen richten sich nach dem Bewehrungsplan."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Nach Freigabe einbauen und fachgerecht verdichten."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Bewehrung auf dem Schalungsboden",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Beton einbauen",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Bewehrung nach Plan",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Abstandhalter",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Schalung prüfen",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf04-werkbank-1-b",
            "art": "werkbank",
            "titel": "Stahlbeton vorbereiten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Form, Standsicherheit und Dichtheit der Schalung vor dem Einbau prüfen.",
            "erklaerung": "Schalung prüfen → Abstandhalter → Bewehrung nach Plan → Beton einbauen. Form, Standsicherheit und Dichtheit der Schalung vor dem Einbau prüfen. Sichern die im Bewehrungsplan vorgegebene Betondeckung. Die Lage und Verbindungen richten sich nach dem Bewehrungsplan. Nach Freigabe einbauen und fachgerecht verdichten.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Form, Standsicherheit und Dichtheit der Schalung vor dem Einbau prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Sichern die im Bewehrungsplan vorgegebene Betondeckung."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Die Lage und Verbindungen richten sich nach dem Bewehrungsplan."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Nach Freigabe einbauen und fachgerecht verdichten."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Bewehrung nach Plan",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Beton einbauen",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Bewehrung auf dem Schalungsboden",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Schalung prüfen",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Abstandhalter",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf04-werkbank-2",
        "titel": "Bauteilfunktionen zuordnen",
        "lernziel": "Du kannst bauteilfunktionen zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf04-werkbank-2-a",
            "art": "werkbank",
            "titel": "Bauteilfunktionen zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Gibt dem frischen Beton seine Form.",
            "erklaerung": "Schalung → Betonstahl → Nachbehandlung. Gibt dem frischen Beton seine Form. Übernimmt die planmäßig zugewiesenen Zugkräfte. Schützt jungen Beton gegen schädliche Einwirkungen und Austrocknung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Gibt dem frischen Beton seine Form."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Übernimmt die planmäßig zugewiesenen Zugkräfte."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Schützt jungen Beton gegen schädliche Einwirkungen und Austrocknung."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Mehr Wasser als Ersatz für Verdichtung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Nachbehandlung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Betonstahl",
                "form": "metall",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Schalung",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf04-werkbank-2-b",
            "art": "werkbank",
            "titel": "Bauteilfunktionen zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Gibt dem frischen Beton seine Form.",
            "erklaerung": "Schalung → Betonstahl → Nachbehandlung. Gibt dem frischen Beton seine Form. Übernimmt die planmäßig zugewiesenen Zugkräfte. Schützt jungen Beton gegen schädliche Einwirkungen und Austrocknung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Gibt dem frischen Beton seine Form."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Übernimmt die planmäßig zugewiesenen Zugkräfte."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Schützt jungen Beton gegen schädliche Einwirkungen und Austrocknung."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Nachbehandlung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Mehr Wasser als Ersatz für Verdichtung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Schalung",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Betonstahl",
                "form": "metall",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf04-werkbank-3",
        "titel": "Einbaufehler korrigieren",
        "lernziel": "Du kannst einbaufehler korrigieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf04-werkbank-3-a",
            "art": "werkbank",
            "titel": "Einbaufehler korrigieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Bewehrung bleibt auf den vorgesehenen Abstandhaltern.",
            "erklaerung": "Gesicherte Betondeckung → Verdichteter Beton → Geschützte Oberfläche. Bewehrung bleibt auf den vorgesehenen Abstandhaltern. Lufteinschlüsse werden mit dem passenden Verfahren vermindert. Die vereinbarte Nachbehandlung setzt rechtzeitig ein.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Bewehrung bleibt auf den vorgesehenen Abstandhaltern."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Lufteinschlüsse werden mit dem passenden Verfahren vermindert."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Die vereinbarte Nachbehandlung setzt rechtzeitig ein."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Offene Oberfläche sofort austrocknen lassen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Geschützte Oberfläche",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Verdichteter Beton",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Gesicherte Betondeckung",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf04-werkbank-3-b",
            "art": "werkbank",
            "titel": "Einbaufehler korrigieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Bewehrung bleibt auf den vorgesehenen Abstandhaltern.",
            "erklaerung": "Gesicherte Betondeckung → Verdichteter Beton → Geschützte Oberfläche. Bewehrung bleibt auf den vorgesehenen Abstandhaltern. Lufteinschlüsse werden mit dem passenden Verfahren vermindert. Die vereinbarte Nachbehandlung setzt rechtzeitig ein.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Bewehrung bleibt auf den vorgesehenen Abstandhaltern."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Lufteinschlüsse werden mit dem passenden Verfahren vermindert."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Die vereinbarte Nachbehandlung setzt rechtzeitig ein."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Geschützte Oberfläche",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Offene Oberfläche sofort austrocknen lassen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Gesicherte Betondeckung",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Verdichteter Beton",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf05-werkbank",
    "version": 1,
    "lfId": "lf05",
    "art": "werkbank",
    "titel": "Holzverbindung auf der Werkbank",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf05-l08-e01",
      "lf05-l03-e01",
      "lf05-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf05-werkbank-1",
        "titel": "Ein Werkstück vorbereiten",
        "lernziel": "Du kannst ein Werkstück vorbereiten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf05-werkbank-1-a",
            "art": "werkbank",
            "titel": "Ein Werkstück vorbereiten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Von einer festgelegten Kante aus messen.",
            "erklaerung": "Bezugskante → Maß übertragen → Anriss gegenprüfen → Werkstück sichern. Von einer festgelegten Kante aus messen. Das Zeichnungsmaß mit passendem Messwerkzeug übertragen. Lage und Nutzstück vor der Bearbeitung kontrollieren. Vor dem freigegebenen Bearbeitungsverfahren eine geeignete Auflage und Fixierung herstellen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "holz",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Von einer festgelegten Kante aus messen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Das Zeichnungsmaß mit passendem Messwerkzeug übertragen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Lage und Nutzstück vor der Bearbeitung kontrollieren."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Vor dem freigegebenen Bearbeitungsverfahren eine geeignete Auflage und Fixierung herstellen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Freihändig ohne Auflage sägen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Werkstück sichern",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Anriss gegenprüfen",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Maß übertragen",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Bezugskante",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf05-werkbank-1-b",
            "art": "werkbank",
            "titel": "Ein Werkstück vorbereiten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Von einer festgelegten Kante aus messen.",
            "erklaerung": "Bezugskante → Maß übertragen → Anriss gegenprüfen → Werkstück sichern. Von einer festgelegten Kante aus messen. Das Zeichnungsmaß mit passendem Messwerkzeug übertragen. Lage und Nutzstück vor der Bearbeitung kontrollieren. Vor dem freigegebenen Bearbeitungsverfahren eine geeignete Auflage und Fixierung herstellen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "holz",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Von einer festgelegten Kante aus messen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Das Zeichnungsmaß mit passendem Messwerkzeug übertragen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Lage und Nutzstück vor der Bearbeitung kontrollieren."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Vor dem freigegebenen Bearbeitungsverfahren eine geeignete Auflage und Fixierung herstellen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Anriss gegenprüfen",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Werkstück sichern",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Freihändig ohne Auflage sägen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Bezugskante",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Maß übertragen",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf05-werkbank-2",
        "titel": "Holzschutz zuordnen",
        "lernziel": "Du kannst holzschutz zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf05-werkbank-2-a",
            "art": "werkbank",
            "titel": "Holzschutz zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Gelagertes Holz gegen Regen schützen und Luftzirkulation ermöglichen.",
            "erklaerung": "Abdeckung mit Luftabstand → Abstand zum nassen Untergrund → Wasserableitendes Detail. Gelagertes Holz gegen Regen schützen und Luftzirkulation ermöglichen. Direkten dauerhaften Feuchtekontakt vermeiden. Stehendes Wasser an der dargestellten Verbindung vermeiden.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "holz",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Gelagertes Holz gegen Regen schützen und Luftzirkulation ermöglichen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Direkten dauerhaften Feuchtekontakt vermeiden."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Stehendes Wasser an der dargestellten Verbindung vermeiden."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Nasses Holz luftdicht verpacken",
                "form": "holz",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Wasserableitendes Detail",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Abstand zum nassen Untergrund",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Abdeckung mit Luftabstand",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf05-werkbank-2-b",
            "art": "werkbank",
            "titel": "Holzschutz zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Gelagertes Holz gegen Regen schützen und Luftzirkulation ermöglichen.",
            "erklaerung": "Abdeckung mit Luftabstand → Abstand zum nassen Untergrund → Wasserableitendes Detail. Gelagertes Holz gegen Regen schützen und Luftzirkulation ermöglichen. Direkten dauerhaften Feuchtekontakt vermeiden. Stehendes Wasser an der dargestellten Verbindung vermeiden.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "holz",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Gelagertes Holz gegen Regen schützen und Luftzirkulation ermöglichen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Direkten dauerhaften Feuchtekontakt vermeiden."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Stehendes Wasser an der dargestellten Verbindung vermeiden."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Wasserableitendes Detail",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Nasses Holz luftdicht verpacken",
                "form": "holz",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Abdeckung mit Luftabstand",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Abstand zum nassen Untergrund",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf05-werkbank-3",
        "titel": "Verbindung kontrollieren",
        "lernziel": "Du kannst verbindung kontrollieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf05-werkbank-3-a",
            "art": "werkbank",
            "titel": "Verbindung kontrollieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die vorgegebenen Flächen liegen passend aneinander.",
            "erklaerung": "Passende Anlageflächen → Verbindungsmittel nach Plan → Unbeschädigter Restquerschnitt. Die vorgegebenen Flächen liegen passend aneinander. Art, Zahl und Lage der Mittel stammen aus dem vorgegebenen Verbindungsplan. Ungeplante Ausklinkungen oder Spaltungen melden.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "holz",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die vorgegebenen Flächen liegen passend aneinander."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Art, Zahl und Lage der Mittel stammen aus dem vorgegebenen Verbindungsplan."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Ungeplante Ausklinkungen oder Spaltungen melden."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Beliebig tiefe zusätzliche Ausklinkung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Unbeschädigter Restquerschnitt",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Verbindungsmittel nach Plan",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Passende Anlageflächen",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf05-werkbank-3-b",
            "art": "werkbank",
            "titel": "Verbindung kontrollieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die vorgegebenen Flächen liegen passend aneinander.",
            "erklaerung": "Passende Anlageflächen → Verbindungsmittel nach Plan → Unbeschädigter Restquerschnitt. Die vorgegebenen Flächen liegen passend aneinander. Art, Zahl und Lage der Mittel stammen aus dem vorgegebenen Verbindungsplan. Ungeplante Ausklinkungen oder Spaltungen melden.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "holz",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die vorgegebenen Flächen liegen passend aneinander."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Art, Zahl und Lage der Mittel stammen aus dem vorgegebenen Verbindungsplan."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Ungeplante Ausklinkungen oder Spaltungen melden."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Unbeschädigter Restquerschnitt",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Beliebig tiefe zusätzliche Ausklinkung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Passende Anlageflächen",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Verbindungsmittel nach Plan",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf06-werkbank",
    "version": 1,
    "lfId": "lf06",
    "art": "werkbank",
    "titel": "Beschichtung mit gutem Untergrund",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf06-l06-e01",
      "lf06-l05-e01",
      "lf06-l12-e01"
    ],
    "auftraege": [
      {
        "id": "lf06-werkbank-1",
        "titel": "Putzaufbau vorbereiten",
        "lernziel": "Du kannst putzaufbau vorbereiten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf06-werkbank-1-a",
            "art": "werkbank",
            "titel": "Putzaufbau vorbereiten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Festigkeit, Sauberkeit, Feuchte und Eignung vor der Arbeit prüfen.",
            "erklaerung": "Untergrundprüfung → Vorgesehene Vorbehandlung → Unterputz → Oberputz. Festigkeit, Sauberkeit, Feuchte und Eignung vor der Arbeit prüfen. Die zum System passende Behandlung nach Vorgabe ausführen. Die tragende Putzlage mit den vorgeschriebenen Standzeiten herstellen. Den dafür vorgesehenen Oberputz passend zum System aufbringen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Festigkeit, Sauberkeit, Feuchte und Eignung vor der Arbeit prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die zum System passende Behandlung nach Vorgabe ausführen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Die tragende Putzlage mit den vorgeschriebenen Standzeiten herstellen."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Den dafür vorgesehenen Oberputz passend zum System aufbringen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Oberputz auf losem Staub",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Oberputz",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Unterputz",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Vorgesehene Vorbehandlung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Untergrundprüfung",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf06-werkbank-1-b",
            "art": "werkbank",
            "titel": "Putzaufbau vorbereiten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Festigkeit, Sauberkeit, Feuchte und Eignung vor der Arbeit prüfen.",
            "erklaerung": "Untergrundprüfung → Vorgesehene Vorbehandlung → Unterputz → Oberputz. Festigkeit, Sauberkeit, Feuchte und Eignung vor der Arbeit prüfen. Die zum System passende Behandlung nach Vorgabe ausführen. Die tragende Putzlage mit den vorgeschriebenen Standzeiten herstellen. Den dafür vorgesehenen Oberputz passend zum System aufbringen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Festigkeit, Sauberkeit, Feuchte und Eignung vor der Arbeit prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die zum System passende Behandlung nach Vorgabe ausführen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Die tragende Putzlage mit den vorgeschriebenen Standzeiten herstellen."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Den dafür vorgesehenen Oberputz passend zum System aufbringen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Unterputz",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Oberputz",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Oberputz auf losem Staub",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Untergrundprüfung",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Vorgesehene Vorbehandlung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf06-werkbank-2",
        "titel": "Materialfunktionen zuordnen",
        "lernziel": "Du kannst materialfunktionen zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf06-werkbank-2-a",
            "art": "werkbank",
            "titel": "Materialfunktionen zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Verringert den Wärmedurchgang im dafür geplanten Aufbau.",
            "erklaerung": "Dämmstoff → Putzträger → Armierungslage. Verringert den Wärmedurchgang im dafür geplanten Aufbau. Unterstützt den Putz an dafür vorgesehenen Untergründen. Nimmt im dargestellten Putzsystem die vorgesehene Bewehrung auf.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Verringert den Wärmedurchgang im dafür geplanten Aufbau."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Unterstützt den Putz an dafür vorgesehenen Untergründen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Nimmt im dargestellten Putzsystem die vorgesehene Bewehrung auf."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Beliebiges Gewebe ohne Systemfreigabe",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Armierungslage",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Putzträger",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Dämmstoff",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf06-werkbank-2-b",
            "art": "werkbank",
            "titel": "Materialfunktionen zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Verringert den Wärmedurchgang im dafür geplanten Aufbau.",
            "erklaerung": "Dämmstoff → Putzträger → Armierungslage. Verringert den Wärmedurchgang im dafür geplanten Aufbau. Unterstützt den Putz an dafür vorgesehenen Untergründen. Nimmt im dargestellten Putzsystem die vorgesehene Bewehrung auf.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Verringert den Wärmedurchgang im dafür geplanten Aufbau."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Unterstützt den Putz an dafür vorgesehenen Untergründen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Nimmt im dargestellten Putzsystem die vorgesehene Bewehrung auf."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Armierungslage",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Beliebiges Gewebe ohne Systemfreigabe",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Dämmstoff",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Putzträger",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf06-werkbank-3",
        "titel": "Ausführung kontrollieren",
        "lernziel": "Du kannst ausführung kontrollieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf06-werkbank-3-a",
            "art": "werkbank",
            "titel": "Ausführung kontrollieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Nicht tragfähige Bestandteile vor der Beschichtung beseitigen.",
            "erklaerung": "Fester Untergrund → Eingehaltene Standzeit → Systemgerechte Anschlüsse. Nicht tragfähige Bestandteile vor der Beschichtung beseitigen. Die nächste Lage erst nach den vorgegebenen Bedingungen ausführen. Bewegung und Wasserführung an Bauteilwechseln berücksichtigen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Nicht tragfähige Bestandteile vor der Beschichtung beseitigen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die nächste Lage erst nach den vorgegebenen Bedingungen ausführen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Bewegung und Wasserführung an Bauteilwechseln berücksichtigen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Feuchten Untergrund sofort verschließen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Systemgerechte Anschlüsse",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Eingehaltene Standzeit",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Fester Untergrund",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf06-werkbank-3-b",
            "art": "werkbank",
            "titel": "Ausführung kontrollieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Nicht tragfähige Bestandteile vor der Beschichtung beseitigen.",
            "erklaerung": "Fester Untergrund → Eingehaltene Standzeit → Systemgerechte Anschlüsse. Nicht tragfähige Bestandteile vor der Beschichtung beseitigen. Die nächste Lage erst nach den vorgegebenen Bedingungen ausführen. Bewegung und Wasserführung an Bauteilwechseln berücksichtigen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Nicht tragfähige Bestandteile vor der Beschichtung beseitigen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die nächste Lage erst nach den vorgegebenen Bedingungen ausführen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Bewegung und Wasserführung an Bauteilwechseln berücksichtigen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Systemgerechte Anschlüsse",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Feuchten Untergrund sofort verschließen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Fester Untergrund",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Eingehaltene Standzeit",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf07-werkbank",
    "version": 1,
    "lfId": "lf07",
    "art": "werkbank",
    "titel": "Bring das Wasser in die Rinne",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf07-k01-e01",
      "lf07-k05-e01",
      "lf07-k01-e03"
    ],
    "auftraege": [
      {
        "id": "lf07-werkbank-1",
        "titel": "Wasserweg zusammenbauen",
        "lernziel": "Du kannst wasserweg zusammenbauen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf07-werkbank-1-a",
            "art": "werkbank",
            "titel": "Wasserweg zusammenbauen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Sammelt Wasser an der Traufe.",
            "erklaerung": "Dachrinne → Rinnenstutzen → Fallrohr → Vorgesehener Ablaufanschluss. Sammelt Wasser an der Traufe. Leitet das Rinnenwasser in das Fallrohr. Führt Wasser senkrecht weiter. Leitet nach dem Entwässerungsplan weiter; nicht beliebig ins Gelände.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "rinne",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Sammelt Wasser an der Traufe."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Leitet das Rinnenwasser in das Fallrohr."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Führt Wasser senkrecht weiter."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Leitet nach dem Entwässerungsplan weiter; nicht beliebig ins Gelände."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Verschlossener Stutzen",
                "form": "rohr",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Vorgesehener Ablaufanschluss",
                "form": "rohr",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Fallrohr",
                "form": "rohr",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Rinnenstutzen",
                "form": "rohr",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Dachrinne",
                "form": "rinne",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf07-werkbank-1-b",
            "art": "werkbank",
            "titel": "Wasserweg zusammenbauen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Sammelt Wasser an der Traufe.",
            "erklaerung": "Dachrinne → Rinnenstutzen → Fallrohr → Vorgesehener Ablaufanschluss. Sammelt Wasser an der Traufe. Leitet das Rinnenwasser in das Fallrohr. Führt Wasser senkrecht weiter. Leitet nach dem Entwässerungsplan weiter; nicht beliebig ins Gelände.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "rinne",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Sammelt Wasser an der Traufe."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Leitet das Rinnenwasser in das Fallrohr."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Führt Wasser senkrecht weiter."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Leitet nach dem Entwässerungsplan weiter; nicht beliebig ins Gelände."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Fallrohr",
                "form": "rohr",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Vorgesehener Ablaufanschluss",
                "form": "rohr",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Verschlossener Stutzen",
                "form": "rohr",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Dachrinne",
                "form": "rinne",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Rinnenstutzen",
                "form": "rohr",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf07-werkbank-2",
        "titel": "Rinnenmontage planen",
        "lernziel": "Du kannst rinnenmontage planen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf07-werkbank-2-a",
            "art": "werkbank",
            "titel": "Rinnenmontage planen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Positionen und Höhen ergeben sich aus dem festgelegten Montageplan.",
            "erklaerung": "Halter nach Montageplan → Rinnenelemente → Stutzenanschluss. Positionen und Höhen ergeben sich aus dem festgelegten Montageplan. Werden mit den vorgesehenen Verbindungen und Dehnmöglichkeiten eingelegt. Wird passend zum Rohrsystem hergestellt und kontrolliert.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "rinne",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Positionen und Höhen ergeben sich aus dem festgelegten Montageplan."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Werden mit den vorgesehenen Verbindungen und Dehnmöglichkeiten eingelegt."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Wird passend zum Rohrsystem hergestellt und kontrolliert."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Starre Verbindung über jede Dehnstelle",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Stutzenanschluss",
                "form": "rohr",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Rinnenelemente",
                "form": "rinne",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Halter nach Montageplan",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf07-werkbank-2-b",
            "art": "werkbank",
            "titel": "Rinnenmontage planen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Positionen und Höhen ergeben sich aus dem festgelegten Montageplan.",
            "erklaerung": "Halter nach Montageplan → Rinnenelemente → Stutzenanschluss. Positionen und Höhen ergeben sich aus dem festgelegten Montageplan. Werden mit den vorgesehenen Verbindungen und Dehnmöglichkeiten eingelegt. Wird passend zum Rohrsystem hergestellt und kontrolliert.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "rinne",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Positionen und Höhen ergeben sich aus dem festgelegten Montageplan."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Werden mit den vorgesehenen Verbindungen und Dehnmöglichkeiten eingelegt."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Wird passend zum Rohrsystem hergestellt und kontrolliert."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Stutzenanschluss",
                "form": "rohr",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Starre Verbindung über jede Dehnstelle",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Halter nach Montageplan",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Rinnenelemente",
                "form": "rinne",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf07-werkbank-3",
        "titel": "Entwässerung korrigieren",
        "lernziel": "Du kannst entwässerung korrigieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf07-werkbank-3-a",
            "art": "werkbank",
            "titel": "Entwässerung korrigieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Laub und Montagereste behindern den Abfluss nicht.",
            "erklaerung": "Freier Rinnenquerschnitt → Offener Stutzen → Geplante Dehnmöglichkeit. Laub und Montagereste behindern den Abfluss nicht. Der Übergang ins Fallrohr bleibt frei. Längenänderungen werden nach Systemvorgabe aufgenommen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "rinne",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Laub und Montagereste behindern den Abfluss nicht."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Der Übergang ins Fallrohr bleibt frei."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Längenänderungen werden nach Systemvorgabe aufgenommen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Mit Dichtstoff verschlossener Abfluss",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Geplante Dehnmöglichkeit",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Offener Stutzen",
                "form": "rohr",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Freier Rinnenquerschnitt",
                "form": "rinne",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf07-werkbank-3-b",
            "art": "werkbank",
            "titel": "Entwässerung korrigieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Laub und Montagereste behindern den Abfluss nicht.",
            "erklaerung": "Freier Rinnenquerschnitt → Offener Stutzen → Geplante Dehnmöglichkeit. Laub und Montagereste behindern den Abfluss nicht. Der Übergang ins Fallrohr bleibt frei. Längenänderungen werden nach Systemvorgabe aufgenommen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "rinne",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Laub und Montagereste behindern den Abfluss nicht."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Der Übergang ins Fallrohr bleibt frei."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Längenänderungen werden nach Systemvorgabe aufgenommen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Geplante Dehnmöglichkeit",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Mit Dichtstoff verschlossener Abfluss",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Freier Rinnenquerschnitt",
                "form": "rinne",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Offener Stutzen",
                "form": "rohr",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf08-werkbank",
    "version": 1,
    "lfId": "lf08",
    "art": "werkbank",
    "titel": "Steildach Schicht für Schicht",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf08-l01-e01",
      "lf08-l08-e01",
      "lf08-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf08-werkbank-1",
        "titel": "Gedämmten Beispielaufbau legen",
        "lernziel": "Du kannst gedämmten Beispielaufbau legen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf08-werkbank-1-a",
            "art": "werkbank",
            "titel": "Gedämmten Beispielaufbau legen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Liegt im gewählten Beispiel raumseitig und wird an Anschlüssen durchgehend hergestellt.",
            "erklaerung": "Luftdichtheitsschicht → Zwischensparrendämmung → Unterdeckbahn → Konterlatten und Traglatten. Liegt im gewählten Beispiel raumseitig und wird an Anschlüssen durchgehend hergestellt. Füllt die vorgesehenen Gefache ohne ungeplante Lücken. Ist die zusätzliche wasserführende Ebene unter der Deckung. Tragen die Ziegel und bilden den vorgesehenen Abstand oberhalb der Unterdeckung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Liegt im gewählten Beispiel raumseitig und wird an Anschlüssen durchgehend hergestellt."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Füllt die vorgesehenen Gefache ohne ungeplante Lücken."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Ist die zusätzliche wasserführende Ebene unter der Deckung."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Tragen die Ziegel und bilden den vorgesehenen Abstand oberhalb der Unterdeckung."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Luftdichter Abschluss über der Dachrinne",
                "form": "rinne",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Konterlatten und Traglatten",
                "form": "holz",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Unterdeckbahn",
                "form": "vlies",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Zwischensparrendämmung",
                "form": "holz",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Luftdichtheitsschicht",
                "form": "vlies",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf08-werkbank-1-b",
            "art": "werkbank",
            "titel": "Gedämmten Beispielaufbau legen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Liegt im gewählten Beispiel raumseitig und wird an Anschlüssen durchgehend hergestellt.",
            "erklaerung": "Luftdichtheitsschicht → Zwischensparrendämmung → Unterdeckbahn → Konterlatten und Traglatten. Liegt im gewählten Beispiel raumseitig und wird an Anschlüssen durchgehend hergestellt. Füllt die vorgesehenen Gefache ohne ungeplante Lücken. Ist die zusätzliche wasserführende Ebene unter der Deckung. Tragen die Ziegel und bilden den vorgesehenen Abstand oberhalb der Unterdeckung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Liegt im gewählten Beispiel raumseitig und wird an Anschlüssen durchgehend hergestellt."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Füllt die vorgesehenen Gefache ohne ungeplante Lücken."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Ist die zusätzliche wasserführende Ebene unter der Deckung."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Tragen die Ziegel und bilden den vorgesehenen Abstand oberhalb der Unterdeckung."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Unterdeckbahn",
                "form": "vlies",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Konterlatten und Traglatten",
                "form": "holz",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Luftdichter Abschluss über der Dachrinne",
                "form": "rinne",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Luftdichtheitsschicht",
                "form": "vlies",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Zwischensparrendämmung",
                "form": "holz",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf08-werkbank-2",
        "titel": "Dachabschlüsse ausstatten",
        "lernziel": "Du kannst dachabschlüsse ausstatten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf08-werkbank-2-a",
            "art": "werkbank",
            "titel": "Dachabschlüsse ausstatten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Schließt die obere Dachkante nach Systemplan.",
            "erklaerung": "Firstsystem → Ortgangsystem → Traufdetail. Schließt die obere Dachkante nach Systemplan. Sichert den seitlichen Dachabschluss nach Systemplan. Leitet das Wasser an der unteren Dachkante weiter.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Schließt die obere Dachkante nach Systemplan."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Sichert den seitlichen Dachabschluss nach Systemplan."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Leitet das Wasser an der unteren Dachkante weiter."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Offene Ziegelfuge als Ortgangabschluss",
                "form": "ziegel",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Traufdetail",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Ortgangsystem",
                "form": "ziegel",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Firstsystem",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf08-werkbank-2-b",
            "art": "werkbank",
            "titel": "Dachabschlüsse ausstatten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Schließt die obere Dachkante nach Systemplan.",
            "erklaerung": "Firstsystem → Ortgangsystem → Traufdetail. Schließt die obere Dachkante nach Systemplan. Sichert den seitlichen Dachabschluss nach Systemplan. Leitet das Wasser an der unteren Dachkante weiter.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Schließt die obere Dachkante nach Systemplan."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Sichert den seitlichen Dachabschluss nach Systemplan."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Leitet das Wasser an der unteren Dachkante weiter."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Traufdetail",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Offene Ziegelfuge als Ortgangabschluss",
                "form": "ziegel",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Firstsystem",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Ortgangsystem",
                "form": "ziegel",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf08-werkbank-3",
        "titel": "Feuchtepfad korrigieren",
        "lernziel": "Du kannst feuchtepfad korrigieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf08-werkbank-3-a",
            "art": "werkbank",
            "titel": "Feuchtepfad korrigieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Verhindert im Beispiel ungeplante Luftströmungen aus dem Innenraum.",
            "erklaerung": "Geschlossener Luftdichtheitsanschluss → Lückenlose Dämmung → Funktionsfähige Wasserführung. Verhindert im Beispiel ungeplante Luftströmungen aus dem Innenraum. Vermeidet die dargestellte offene Dämmfuge. Hält Unterdeckung und Deckung an den Anschlüssen funktionsfähig.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Verhindert im Beispiel ungeplante Luftströmungen aus dem Innenraum."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Vermeidet die dargestellte offene Dämmfuge."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Hält Unterdeckung und Deckung an den Anschlüssen funktionsfähig."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Offene Fuge zur Raumluft",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Funktionsfähige Wasserführung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Lückenlose Dämmung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Geschlossener Luftdichtheitsanschluss",
                "form": "vlies",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf08-werkbank-3-b",
            "art": "werkbank",
            "titel": "Feuchtepfad korrigieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Verhindert im Beispiel ungeplante Luftströmungen aus dem Innenraum.",
            "erklaerung": "Geschlossener Luftdichtheitsanschluss → Lückenlose Dämmung → Funktionsfähige Wasserführung. Verhindert im Beispiel ungeplante Luftströmungen aus dem Innenraum. Vermeidet die dargestellte offene Dämmfuge. Hält Unterdeckung und Deckung an den Anschlüssen funktionsfähig.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Verhindert im Beispiel ungeplante Luftströmungen aus dem Innenraum."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Vermeidet die dargestellte offene Dämmfuge."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Hält Unterdeckung und Deckung an den Anschlüssen funktionsfähig."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Funktionsfähige Wasserführung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Offene Fuge zur Raumluft",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Geschlossener Luftdichtheitsanschluss",
                "form": "vlies",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Lückenlose Dämmung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf09-werkbank",
    "version": 1,
    "lfId": "lf09",
    "art": "werkbank",
    "titel": "Schieferfläche selbst aufbauen",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf09-l03-e01",
      "lf09-l04-e01",
      "lf09-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf09-werkbank-1",
        "titel": "Deckunterlage vorbereiten",
        "lernziel": "Du kannst deckunterlage vorbereiten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf09-werkbank-1-a",
            "art": "werkbank",
            "titel": "Deckunterlage vorbereiten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die gewählte Deckart bestimmt die dafür geeignete Unterlage.",
            "erklaerung": "Tragende Unterlage → Vorgesehene Vordeckung → Einteilung → Schieferdeckung. Die gewählte Deckart bestimmt die dafür geeignete Unterlage. Die für dieses Modell festgelegte zusätzliche Lage liegt unter der Deckung. Gebinde und Anschlüsse werden vor dem Decken eingeteilt. Die Elemente folgen dem vorgegebenen Deckschema.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "schiefer",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Die gewählte Deckart bestimmt die dafür geeignete Unterlage."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die für dieses Modell festgelegte zusätzliche Lage liegt unter der Deckung."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Gebinde und Anschlüsse werden vor dem Decken eingeteilt."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Die Elemente folgen dem vorgegebenen Deckschema."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Deckung ohne festgelegtes Schema",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Schieferdeckung",
                "form": "schiefer",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Einteilung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Vorgesehene Vordeckung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Tragende Unterlage",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf09-werkbank-1-b",
            "art": "werkbank",
            "titel": "Deckunterlage vorbereiten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die gewählte Deckart bestimmt die dafür geeignete Unterlage.",
            "erklaerung": "Tragende Unterlage → Vorgesehene Vordeckung → Einteilung → Schieferdeckung. Die gewählte Deckart bestimmt die dafür geeignete Unterlage. Die für dieses Modell festgelegte zusätzliche Lage liegt unter der Deckung. Gebinde und Anschlüsse werden vor dem Decken eingeteilt. Die Elemente folgen dem vorgegebenen Deckschema.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "schiefer",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Die gewählte Deckart bestimmt die dafür geeignete Unterlage."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die für dieses Modell festgelegte zusätzliche Lage liegt unter der Deckung."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Gebinde und Anschlüsse werden vor dem Decken eingeteilt."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Die Elemente folgen dem vorgegebenen Deckschema."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Einteilung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Schieferdeckung",
                "form": "schiefer",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Deckung ohne festgelegtes Schema",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Tragende Unterlage",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Vorgesehene Vordeckung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf09-werkbank-2",
        "titel": "Schieferarbeit zuordnen",
        "lernziel": "Du kannst schieferarbeit zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf09-werkbank-2-a",
            "art": "werkbank",
            "titel": "Schieferarbeit zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Wird für geeignete Schieferarbeiten nach Einweisung verwendet.",
            "erklaerung": "Schieferhammer → Haubrücke → Vorgesehene Befestigung. Wird für geeignete Schieferarbeiten nach Einweisung verwendet. Unterstützt das Werkstück bei der vorgesehenen Bearbeitung. Art, Material und Lage folgen Deckart und Plan.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "schiefer",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Wird für geeignete Schieferarbeiten nach Einweisung verwendet."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Unterstützt das Werkstück bei der vorgesehenen Bearbeitung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Art, Material und Lage folgen Deckart und Plan."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Beliebiger rostender Nagel",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Vorgesehene Befestigung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Haubrücke",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Schieferhammer",
                "form": "schiefer",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf09-werkbank-2-b",
            "art": "werkbank",
            "titel": "Schieferarbeit zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Wird für geeignete Schieferarbeiten nach Einweisung verwendet.",
            "erklaerung": "Schieferhammer → Haubrücke → Vorgesehene Befestigung. Wird für geeignete Schieferarbeiten nach Einweisung verwendet. Unterstützt das Werkstück bei der vorgesehenen Bearbeitung. Art, Material und Lage folgen Deckart und Plan.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "schiefer",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Wird für geeignete Schieferarbeiten nach Einweisung verwendet."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Unterstützt das Werkstück bei der vorgesehenen Bearbeitung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Art, Material und Lage folgen Deckart und Plan."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Vorgesehene Befestigung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Beliebiger rostender Nagel",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Schieferhammer",
                "form": "schiefer",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Haubrücke",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf09-werkbank-3",
        "titel": "Deckbild korrigieren",
        "lernziel": "Du kannst deckbild korrigieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf09-werkbank-3-a",
            "art": "werkbank",
            "titel": "Deckbild korrigieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die dargestellte Überdeckung folgt dem vorgegebenen Deckschema.",
            "erklaerung": "Überdeckte Fugen → Befestigung im geschützten Bereich → Unbeschädigtes Passstück. Die dargestellte Überdeckung folgt dem vorgegebenen Deckschema. Befestigungen liegen an den für diese Deckart vorgesehenen Stellen. Gerissene oder ungeeignet zugeschnittene Stücke ersetzen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "schiefer",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die dargestellte Überdeckung folgt dem vorgegebenen Deckschema."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Befestigungen liegen an den für diese Deckart vorgesehenen Stellen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Gerissene oder ungeeignet zugeschnittene Stücke ersetzen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Offene durchgehende Wasserfuge",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Unbeschädigtes Passstück",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Befestigung im geschützten Bereich",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Überdeckte Fugen",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf09-werkbank-3-b",
            "art": "werkbank",
            "titel": "Deckbild korrigieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die dargestellte Überdeckung folgt dem vorgegebenen Deckschema.",
            "erklaerung": "Überdeckte Fugen → Befestigung im geschützten Bereich → Unbeschädigtes Passstück. Die dargestellte Überdeckung folgt dem vorgegebenen Deckschema. Befestigungen liegen an den für diese Deckart vorgesehenen Stellen. Gerissene oder ungeeignet zugeschnittene Stücke ersetzen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "schiefer",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die dargestellte Überdeckung folgt dem vorgegebenen Deckschema."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Befestigungen liegen an den für diese Deckart vorgesehenen Stellen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Gerissene oder ungeeignet zugeschnittene Stücke ersetzen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Unbeschädigtes Passstück",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Offene durchgehende Wasserfuge",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Überdeckte Fugen",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Befestigung im geschützten Bereich",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf10-werkbank",
    "version": 1,
    "lfId": "lf10",
    "art": "werkbank",
    "titel": "Warmdach und Flüssigabdichtung",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf10-l03-e01",
      "lf10-l11-e01",
      "lf10-l10-e01"
    ],
    "auftraege": [
      {
        "id": "lf10-werkbank-1",
        "titel": "Warmdach aufbauen",
        "lernziel": "Du kannst warmdach aufbauen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf10-werkbank-1-a",
            "art": "werkbank",
            "titel": "Warmdach aufbauen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Trägt den festgelegten Warmdachaufbau.",
            "erklaerung": "Tragende Unterlage → Dampfsperre → Wärmedämmung → Abdichtung. Trägt den festgelegten Warmdachaufbau. Liegt im Beispiel unter der Dämmung und wird systemgerecht angeschlossen. Liegt im gewählten Warmdach unter der Abdichtung. Ist die äußere wasserführende Schicht dieses Aufbaus.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Trägt den festgelegten Warmdachaufbau."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Liegt im Beispiel unter der Dämmung und wird systemgerecht angeschlossen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Liegt im gewählten Warmdach unter der Abdichtung."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Ist die äußere wasserführende Schicht dieses Aufbaus."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Offene Dämmstoffoberfläche als Abdichtung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Abdichtung",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Wärmedämmung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Dampfsperre",
                "form": "vlies",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Tragende Unterlage",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf10-werkbank-1-b",
            "art": "werkbank",
            "titel": "Warmdach aufbauen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Trägt den festgelegten Warmdachaufbau.",
            "erklaerung": "Tragende Unterlage → Dampfsperre → Wärmedämmung → Abdichtung. Trägt den festgelegten Warmdachaufbau. Liegt im Beispiel unter der Dämmung und wird systemgerecht angeschlossen. Liegt im gewählten Warmdach unter der Abdichtung. Ist die äußere wasserführende Schicht dieses Aufbaus.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Trägt den festgelegten Warmdachaufbau."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Liegt im Beispiel unter der Dämmung und wird systemgerecht angeschlossen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Liegt im gewählten Warmdach unter der Abdichtung."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Ist die äußere wasserführende Schicht dieses Aufbaus."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Wärmedämmung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Abdichtung",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Offene Dämmstoffoberfläche als Abdichtung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Tragende Unterlage",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Dampfsperre",
                "form": "vlies",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf10-werkbank-2",
        "titel": "Vlies im Schuldetail einbetten",
        "lernziel": "Du kannst vlies im Schuldetail einbetten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf10-werkbank-2-a",
            "art": "werkbank",
            "titel": "Vlies im Schuldetail einbetten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Untergrund und gegebenenfalls Grundierung müssen zum gewählten System passen.",
            "erklaerung": "Vorbereiteter Untergrund → Harzvorlage → Eingebettetes Vlies → Sättigende Decklage. Untergrund und gegebenenfalls Grundierung müssen zum gewählten System passen. Das freigegebene Harz wird nach Systemvorgabe vorgelegt. Das vorgesehene Vlies wird ohne Falten und trockene Stellen eingebettet. Die weitere Harzlage sättigt das Vlies nach der Systemanweisung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Untergrund und gegebenenfalls Grundierung müssen zum gewählten System passen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Das freigegebene Harz wird nach Systemvorgabe vorgelegt."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Das vorgesehene Vlies wird ohne Falten und trockene Stellen eingebettet."
              },
              {
                "id": "platz-4",
                "label": "Platz 4",
                "funktion": "Die weitere Harzlage sättigt das Vlies nach der Systemanweisung."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Trockenes Vlies als fertige Abdichtung",
                "form": "vlies",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Sättigende Decklage",
                "form": "vlies",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Eingebettetes Vlies",
                "form": "vlies",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Harzvorlage",
                "form": "vlies",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Vorbereiteter Untergrund",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf10-werkbank-2-b",
            "art": "werkbank",
            "titel": "Vlies im Schuldetail einbetten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Untergrund und gegebenenfalls Grundierung müssen zum gewählten System passen.",
            "erklaerung": "Vorbereiteter Untergrund → Harzvorlage → Eingebettetes Vlies → Sättigende Decklage. Untergrund und gegebenenfalls Grundierung müssen zum gewählten System passen. Das freigegebene Harz wird nach Systemvorgabe vorgelegt. Das vorgesehene Vlies wird ohne Falten und trockene Stellen eingebettet. Die weitere Harzlage sättigt das Vlies nach der Systemanweisung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Untergrund und gegebenenfalls Grundierung müssen zum gewählten System passen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Das freigegebene Harz wird nach Systemvorgabe vorgelegt."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Das vorgesehene Vlies wird ohne Falten und trockene Stellen eingebettet."
              },
              {
                "id": "platz-4",
                "label": "Platz 4",
                "funktion": "Die weitere Harzlage sättigt das Vlies nach der Systemanweisung."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Eingebettetes Vlies",
                "form": "vlies",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Sättigende Decklage",
                "form": "vlies",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Trockenes Vlies als fertige Abdichtung",
                "form": "vlies",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Vorbereiteter Untergrund",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Harzvorlage",
                "form": "vlies",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf10-werkbank-3",
        "titel": "Abdichtung kontrollieren",
        "lernziel": "Du kannst abdichtung kontrollieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf10-werkbank-3-a",
            "art": "werkbank",
            "titel": "Abdichtung kontrollieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Naht ist nach dem zum Bahnentyp passenden Verfahren geprüft.",
            "erklaerung": "Geschlossene Naht → Vollständig eingebettetes Vlies → Freier Ablauf. Die Naht ist nach dem zum Bahnentyp passenden Verfahren geprüft. Im gezeigten Detail bleiben keine trockenen oder abgelösten Vliesstellen. Das geplante Wasser kann den Ablauf erreichen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Naht ist nach dem zum Bahnentyp passenden Verfahren geprüft."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Im gezeigten Detail bleiben keine trockenen oder abgelösten Vliesstellen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Das geplante Wasser kann den Ablauf erreichen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Lose Vlieskante im Wasserweg",
                "form": "vlies",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Freier Ablauf",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Vollständig eingebettetes Vlies",
                "form": "vlies",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Geschlossene Naht",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf10-werkbank-3-b",
            "art": "werkbank",
            "titel": "Abdichtung kontrollieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Naht ist nach dem zum Bahnentyp passenden Verfahren geprüft.",
            "erklaerung": "Geschlossene Naht → Vollständig eingebettetes Vlies → Freier Ablauf. Die Naht ist nach dem zum Bahnentyp passenden Verfahren geprüft. Im gezeigten Detail bleiben keine trockenen oder abgelösten Vliesstellen. Das geplante Wasser kann den Ablauf erreichen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Naht ist nach dem zum Bahnentyp passenden Verfahren geprüft."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Im gezeigten Detail bleiben keine trockenen oder abgelösten Vliesstellen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Das geplante Wasser kann den Ablauf erreichen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Freier Ablauf",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Lose Vlieskante im Wasserweg",
                "form": "vlies",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Geschlossene Naht",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Vollständig eingebettetes Vlies",
                "form": "vlies",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf11-werkbank",
    "version": 1,
    "lfId": "lf11",
    "art": "werkbank",
    "titel": "Fassade mit Luft dahinter",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf11-l01-e01",
      "lf11-l02-e01",
      "lf11-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf11-werkbank-1",
        "titel": "Vorgehängte Fassade bauen",
        "lernziel": "Du kannst vorgehängte Fassade bauen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf11-werkbank-1-a",
            "art": "werkbank",
            "titel": "Vorgehängte Fassade bauen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Nimmt die dafür geplanten Verankerungen auf.",
            "erklaerung": "Tragende Wand → Wärmedämmung → Hinterlüftungsraum → Bekleidung. Nimmt die dafür geplanten Verankerungen auf. Liegt im gewählten Modell vor der Wand; die Unterkonstruktion ist gesondert geplant. Bleibt im Beispiel zwischen Dämmung und Bekleidung durchgängig. Ist die äußere Wetterschutzschicht.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Nimmt die dafür geplanten Verankerungen auf."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Liegt im gewählten Modell vor der Wand; die Unterkonstruktion ist gesondert geplant."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Bleibt im Beispiel zwischen Dämmung und Bekleidung durchgängig."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Ist die äußere Wetterschutzschicht."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Mörtelstopfen im Luftweg",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Bekleidung",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Hinterlüftungsraum",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Wärmedämmung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Tragende Wand",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf11-werkbank-1-b",
            "art": "werkbank",
            "titel": "Vorgehängte Fassade bauen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Nimmt die dafür geplanten Verankerungen auf.",
            "erklaerung": "Tragende Wand → Wärmedämmung → Hinterlüftungsraum → Bekleidung. Nimmt die dafür geplanten Verankerungen auf. Liegt im gewählten Modell vor der Wand; die Unterkonstruktion ist gesondert geplant. Bleibt im Beispiel zwischen Dämmung und Bekleidung durchgängig. Ist die äußere Wetterschutzschicht.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Nimmt die dafür geplanten Verankerungen auf."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Liegt im gewählten Modell vor der Wand; die Unterkonstruktion ist gesondert geplant."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Bleibt im Beispiel zwischen Dämmung und Bekleidung durchgängig."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Ist die äußere Wetterschutzschicht."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Hinterlüftungsraum",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Bekleidung",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Mörtelstopfen im Luftweg",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Tragende Wand",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Wärmedämmung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf11-werkbank-2",
        "titel": "Befestigungsfunktionen zuordnen",
        "lernziel": "Du kannst befestigungsfunktionen zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf11-werkbank-2-a",
            "art": "werkbank",
            "titel": "Befestigungsfunktionen zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Leitet die geplanten Kräfte in den tragfähigen Untergrund.",
            "erklaerung": "Verankerung → Unterkonstruktion → Bekleidungsbefestigung. Leitet die geplanten Kräfte in den tragfähigen Untergrund. Überträgt Lasten der Bekleidung zu den Verankerungen. Verbindet die Bekleidung nach dem gewählten System mit der Unterkonstruktion.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Leitet die geplanten Kräfte in den tragfähigen Untergrund."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Überträgt Lasten der Bekleidung zu den Verankerungen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Verbindet die Bekleidung nach dem gewählten System mit der Unterkonstruktion."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Befestigung nur im weichen Dämmstoff",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Bekleidungsbefestigung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Unterkonstruktion",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Verankerung",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf11-werkbank-2-b",
            "art": "werkbank",
            "titel": "Befestigungsfunktionen zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Leitet die geplanten Kräfte in den tragfähigen Untergrund.",
            "erklaerung": "Verankerung → Unterkonstruktion → Bekleidungsbefestigung. Leitet die geplanten Kräfte in den tragfähigen Untergrund. Überträgt Lasten der Bekleidung zu den Verankerungen. Verbindet die Bekleidung nach dem gewählten System mit der Unterkonstruktion.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Leitet die geplanten Kräfte in den tragfähigen Untergrund."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Überträgt Lasten der Bekleidung zu den Verankerungen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Verbindet die Bekleidung nach dem gewählten System mit der Unterkonstruktion."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Bekleidungsbefestigung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Befestigung nur im weichen Dämmstoff",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Verankerung",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Unterkonstruktion",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf11-werkbank-3",
        "titel": "Luftweg reparieren",
        "lernziel": "Du kannst luftweg reparieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf11-werkbank-3-a",
            "art": "werkbank",
            "titel": "Luftweg reparieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die vorgesehene Eintrittsöffnung am unteren Abschluss bleibt funktionsfähig.",
            "erklaerung": "Offener Zuluftbereich → Freier Hinterlüftungsraum → Offener Abluftbereich. Die vorgesehene Eintrittsöffnung am unteren Abschluss bleibt funktionsfähig. Ungeplante Stopfen im Luftspalt entfernen. Die vorgesehene obere Austrittsöffnung bleibt funktionsfähig.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die vorgesehene Eintrittsöffnung am unteren Abschluss bleibt funktionsfähig."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Ungeplante Stopfen im Luftspalt entfernen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Die vorgesehene obere Austrittsöffnung bleibt funktionsfähig."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Ausgeschäumter Hinterlüftungsspalt",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Offener Abluftbereich",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Freier Hinterlüftungsraum",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Offener Zuluftbereich",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf11-werkbank-3-b",
            "art": "werkbank",
            "titel": "Luftweg reparieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die vorgesehene Eintrittsöffnung am unteren Abschluss bleibt funktionsfähig.",
            "erklaerung": "Offener Zuluftbereich → Freier Hinterlüftungsraum → Offener Abluftbereich. Die vorgesehene Eintrittsöffnung am unteren Abschluss bleibt funktionsfähig. Ungeplante Stopfen im Luftspalt entfernen. Die vorgesehene obere Austrittsöffnung bleibt funktionsfähig.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "platte",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die vorgesehene Eintrittsöffnung am unteren Abschluss bleibt funktionsfähig."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Ungeplante Stopfen im Luftspalt entfernen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Die vorgesehene obere Austrittsöffnung bleibt funktionsfähig."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Offener Abluftbereich",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Ausgeschäumter Hinterlüftungsspalt",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Offener Zuluftbereich",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Freier Hinterlüftungsraum",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf12-werkbank",
    "version": 1,
    "lfId": "lf12",
    "art": "werkbank",
    "titel": "Metalldach mit Bewegungsfreiheit",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf12-l01-e01",
      "lf12-l02-e01",
      "lf12-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf12-werkbank-1",
        "titel": "Falzdeckung vorbereiten",
        "lernziel": "Du kannst falzdeckung vorbereiten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf12-werkbank-1-a",
            "art": "werkbank",
            "titel": "Falzdeckung vorbereiten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die geplante Unterlage trägt die Metalldeckung.",
            "erklaerung": "Deckunterlage → Vorgesehene Trennlage → Hafte nach Plan → Metallscharen. Die geplante Unterlage trägt die Metalldeckung. Die im gewählten Aufbau vorgesehene Trennlage wird passend zum Metall eingesetzt. Art und Position ergeben sich aus dem Befestigungsplan. Die vorbereiteten Scharen werden im gewählten Falzsystem verbunden.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Die geplante Unterlage trägt die Metalldeckung."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die im gewählten Aufbau vorgesehene Trennlage wird passend zum Metall eingesetzt."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Art und Position ergeben sich aus dem Befestigungsplan."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Die vorbereiteten Scharen werden im gewählten Falzsystem verbunden."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Scharen ohne Haftbefestigung",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Metallscharen",
                "form": "metall",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Hafte nach Plan",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Vorgesehene Trennlage",
                "form": "vlies",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Deckunterlage",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf12-werkbank-1-b",
            "art": "werkbank",
            "titel": "Falzdeckung vorbereiten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die geplante Unterlage trägt die Metalldeckung.",
            "erklaerung": "Deckunterlage → Vorgesehene Trennlage → Hafte nach Plan → Metallscharen. Die geplante Unterlage trägt die Metalldeckung. Die im gewählten Aufbau vorgesehene Trennlage wird passend zum Metall eingesetzt. Art und Position ergeben sich aus dem Befestigungsplan. Die vorbereiteten Scharen werden im gewählten Falzsystem verbunden.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Die geplante Unterlage trägt die Metalldeckung."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die im gewählten Aufbau vorgesehene Trennlage wird passend zum Metall eingesetzt."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Art und Position ergeben sich aus dem Befestigungsplan."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Die vorbereiteten Scharen werden im gewählten Falzsystem verbunden."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Hafte nach Plan",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Metallscharen",
                "form": "metall",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Scharen ohne Haftbefestigung",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Deckunterlage",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Vorgesehene Trennlage",
                "form": "vlies",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf12-werkbank-2",
        "titel": "Haftarten zuordnen",
        "lernziel": "Du kannst haftarten zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf12-werkbank-2-a",
            "art": "werkbank",
            "titel": "Haftarten zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Bilden den im Plan festgelegten Festbereich.",
            "erklaerung": "Festhafte → Schiebehafte → Doppelstehfalz. Bilden den im Plan festgelegten Festbereich. Ermöglichen die vorgesehene Längenänderung der Scharen. Ist die hier gewählte Verbindung benachbarter Scharen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Bilden den im Plan festgelegten Festbereich."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Ermöglichen die vorgesehene Längenänderung der Scharen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Ist die hier gewählte Verbindung benachbarter Scharen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Durchgehende starre Fixierung jeder Schar",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Doppelstehfalz",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Schiebehafte",
                "form": "metall",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Festhafte",
                "form": "metall",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf12-werkbank-2-b",
            "art": "werkbank",
            "titel": "Haftarten zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Bilden den im Plan festgelegten Festbereich.",
            "erklaerung": "Festhafte → Schiebehafte → Doppelstehfalz. Bilden den im Plan festgelegten Festbereich. Ermöglichen die vorgesehene Längenänderung der Scharen. Ist die hier gewählte Verbindung benachbarter Scharen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Bilden den im Plan festgelegten Festbereich."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Ermöglichen die vorgesehene Längenänderung der Scharen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Ist die hier gewählte Verbindung benachbarter Scharen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Doppelstehfalz",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Durchgehende starre Fixierung jeder Schar",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Festhafte",
                "form": "metall",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Schiebehafte",
                "form": "metall",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf12-werkbank-3",
        "titel": "Bewegungsfehler korrigieren",
        "lernziel": "Du kannst bewegungsfehler korrigieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf12-werkbank-3-a",
            "art": "werkbank",
            "titel": "Bewegungsfehler korrigieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Festzone richtet sich nach dem Systemplan.",
            "erklaerung": "Festbereich nach Plan → Beweglicher Schiebebereich → Passender Anschluss. Die Festzone richtet sich nach dem Systemplan. Die Scharen können sich im vorgesehenen Bereich längs verändern. Der Anschluss blockiert die geplante Längenänderung nicht.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Festzone richtet sich nach dem Systemplan."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die Scharen können sich im vorgesehenen Bereich längs verändern."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Der Anschluss blockiert die geplante Längenänderung nicht."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Festgeschraubte Schiebehafte",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Passender Anschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Beweglicher Schiebebereich",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Festbereich nach Plan",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf12-werkbank-3-b",
            "art": "werkbank",
            "titel": "Bewegungsfehler korrigieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Festzone richtet sich nach dem Systemplan.",
            "erklaerung": "Festbereich nach Plan → Beweglicher Schiebebereich → Passender Anschluss. Die Festzone richtet sich nach dem Systemplan. Die Scharen können sich im vorgesehenen Bereich längs verändern. Der Anschluss blockiert die geplante Längenänderung nicht.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Festzone richtet sich nach dem Systemplan."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die Scharen können sich im vorgesehenen Bereich längs verändern."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Der Anschluss blockiert die geplante Längenänderung nicht."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Passender Anschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Festgeschraubte Schiebehafte",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Festbereich nach Plan",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Beweglicher Schiebebereich",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf13a-werkbank",
    "version": 1,
    "lfId": "lf13a",
    "art": "werkbank",
    "titel": "Details leiten Wasser weiter",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf13a-l01-e01",
      "lf13a-l03-e01",
      "lf13a-l09-e01"
    ],
    "auftraege": [
      {
        "id": "lf13a-werkbank-1",
        "titel": "Anschluss am aufgehenden Bauteil",
        "lernziel": "Du kannst anschluss am aufgehenden Bauteil und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf13a-werkbank-1-a",
            "art": "werkbank",
            "titel": "Anschluss am aufgehenden Bauteil",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Leitet am unteren Rand des Bauteils auf die darunterliegende Deckung aus.",
            "erklaerung": "Traufseitiger Anschluss → Seitlicher Anschluss → Firstseitiger Anschluss. Leitet am unteren Rand des Bauteils auf die darunterliegende Deckung aus. Führt Wasser entlang der Seite im vorgesehenen System weiter. Fängt das oberhalb des Bauteils ankommende Wasser auf und leitet es seitlich.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Leitet am unteren Rand des Bauteils auf die darunterliegende Deckung aus."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Führt Wasser entlang der Seite im vorgesehenen System weiter."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Fängt das oberhalb des Bauteils ankommende Wasser auf und leitet es seitlich."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Oberer Anschluss unter den Wasserweg geöffnet",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Firstseitiger Anschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Seitlicher Anschluss",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Traufseitiger Anschluss",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf13a-werkbank-1-b",
            "art": "werkbank",
            "titel": "Anschluss am aufgehenden Bauteil · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Leitet am unteren Rand des Bauteils auf die darunterliegende Deckung aus.",
            "erklaerung": "Traufseitiger Anschluss → Seitlicher Anschluss → Firstseitiger Anschluss. Leitet am unteren Rand des Bauteils auf die darunterliegende Deckung aus. Führt Wasser entlang der Seite im vorgesehenen System weiter. Fängt das oberhalb des Bauteils ankommende Wasser auf und leitet es seitlich.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Leitet am unteren Rand des Bauteils auf die darunterliegende Deckung aus."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Führt Wasser entlang der Seite im vorgesehenen System weiter."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Fängt das oberhalb des Bauteils ankommende Wasser auf und leitet es seitlich."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Firstseitiger Anschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Oberer Anschluss unter den Wasserweg geöffnet",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Traufseitiger Anschluss",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Seitlicher Anschluss",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf13a-werkbank-2",
        "titel": "Dachkanten unterscheiden",
        "lernziel": "Du kannst dachkanten unterscheiden und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf13a-werkbank-2-a",
            "art": "werkbank",
            "titel": "Dachkanten unterscheiden",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Zwei Dachflächen laufen hier als einspringende Kante zusammen.",
            "erklaerung": "Kehldetail → Gratdetail → Wandanschluss. Zwei Dachflächen laufen hier als einspringende Kante zusammen. Zwei Dachflächen treffen als ausspringende Kante aufeinander. Die Dachfläche trifft auf ein aufgehendes Bauteil.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Zwei Dachflächen laufen hier als einspringende Kante zusammen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Zwei Dachflächen treffen als ausspringende Kante aufeinander."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Die Dachfläche trifft auf ein aufgehendes Bauteil."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Firstkappe als Ersatz für eine Kehle",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Wandanschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Gratdetail",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Kehldetail",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf13a-werkbank-2-b",
            "art": "werkbank",
            "titel": "Dachkanten unterscheiden · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Zwei Dachflächen laufen hier als einspringende Kante zusammen.",
            "erklaerung": "Kehldetail → Gratdetail → Wandanschluss. Zwei Dachflächen laufen hier als einspringende Kante zusammen. Zwei Dachflächen treffen als ausspringende Kante aufeinander. Die Dachfläche trifft auf ein aufgehendes Bauteil.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Zwei Dachflächen laufen hier als einspringende Kante zusammen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Zwei Dachflächen treffen als ausspringende Kante aufeinander."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Die Dachfläche trifft auf ein aufgehendes Bauteil."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Wandanschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Firstkappe als Ersatz für eine Kehle",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Kehldetail",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Gratdetail",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf13a-werkbank-3",
        "titel": "Wasserweg am Anschluss prüfen",
        "lernziel": "Du kannst wasserweg am Anschluss prüfen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf13a-werkbank-3-a",
            "art": "werkbank",
            "titel": "Wasserweg am Anschluss prüfen",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der gezeigte Anschluss führt Wasser über den unteren Abschnitt.",
            "erklaerung": "Überdeckender oberer Anschluss → Geschützter seitlicher Übergang → Freier unterer Auslauf. Der gezeigte Anschluss führt Wasser über den unteren Abschnitt. Die seitliche Wasserführung bleibt im vorgegebenen Detail geschlossen. Wasser wird sichtbar auf die vorgesehene Deckfläche weitergeleitet.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Der gezeigte Anschluss führt Wasser über den unteren Abschnitt."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die seitliche Wasserführung bleibt im vorgegebenen Detail geschlossen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Wasser wird sichtbar auf die vorgesehene Deckfläche weitergeleitet."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Gegenläufig offene Anschlusskante",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Freier unterer Auslauf",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Geschützter seitlicher Übergang",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Überdeckender oberer Anschluss",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf13a-werkbank-3-b",
            "art": "werkbank",
            "titel": "Wasserweg am Anschluss prüfen · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der gezeigte Anschluss führt Wasser über den unteren Abschnitt.",
            "erklaerung": "Überdeckender oberer Anschluss → Geschützter seitlicher Übergang → Freier unterer Auslauf. Der gezeigte Anschluss führt Wasser über den unteren Abschnitt. Die seitliche Wasserführung bleibt im vorgegebenen Detail geschlossen. Wasser wird sichtbar auf die vorgesehene Deckfläche weitergeleitet.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Der gezeigte Anschluss führt Wasser über den unteren Abschnitt."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die seitliche Wasserführung bleibt im vorgegebenen Detail geschlossen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Wasser wird sichtbar auf die vorgesehene Deckfläche weitergeleitet."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Freier unterer Auslauf",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Gegenläufig offene Anschlusskante",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Überdeckender oberer Anschluss",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Geschützter seitlicher Übergang",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf13b-werkbank",
    "version": 1,
    "lfId": "lf13b",
    "art": "werkbank",
    "titel": "Reet am Übungsdach",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf13b-l06-e01",
      "lf13b-l08-e01",
      "lf13b-l11-e01"
    ],
    "auftraege": [
      {
        "id": "lf13b-werkbank-1",
        "titel": "Reetarbeit vorbereiten",
        "lernziel": "Du kannst reetarbeit vorbereiten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf13b-werkbank-1-a",
            "art": "werkbank",
            "titel": "Reetarbeit vorbereiten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Materialzustand und Eignung der gelieferten Bunde prüfen.",
            "erklaerung": "Bunde prüfen → Lattung nach Plan → Reet auslegen → Nach Vorgabe befestigen. Materialzustand und Eignung der gelieferten Bunde prüfen. Die Unterkonstruktion folgt dem vorgegebenen Deckplan. Die ausgerichteten Halme folgen der gewählten Decktechnik. Das gewählte genähte, gebundene oder geschraubte System fachgerecht ausführen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "reet",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Materialzustand und Eignung der gelieferten Bunde prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die Unterkonstruktion folgt dem vorgegebenen Deckplan."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Die ausgerichteten Halme folgen der gewählten Decktechnik."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Das gewählte genähte, gebundene oder geschraubte System fachgerecht ausführen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Feuchtes ungeprüftes Material einbauen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Nach Vorgabe befestigen",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Reet auslegen",
                "form": "reet",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Lattung nach Plan",
                "form": "holz",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Bunde prüfen",
                "form": "reet",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf13b-werkbank-1-b",
            "art": "werkbank",
            "titel": "Reetarbeit vorbereiten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Materialzustand und Eignung der gelieferten Bunde prüfen.",
            "erklaerung": "Bunde prüfen → Lattung nach Plan → Reet auslegen → Nach Vorgabe befestigen. Materialzustand und Eignung der gelieferten Bunde prüfen. Die Unterkonstruktion folgt dem vorgegebenen Deckplan. Die ausgerichteten Halme folgen der gewählten Decktechnik. Das gewählte genähte, gebundene oder geschraubte System fachgerecht ausführen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "reet",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Materialzustand und Eignung der gelieferten Bunde prüfen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die Unterkonstruktion folgt dem vorgegebenen Deckplan."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Die ausgerichteten Halme folgen der gewählten Decktechnik."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Das gewählte genähte, gebundene oder geschraubte System fachgerecht ausführen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Reet auslegen",
                "form": "reet",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Nach Vorgabe befestigen",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Feuchtes ungeprüftes Material einbauen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Bunde prüfen",
                "form": "reet",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Lattung nach Plan",
                "form": "holz",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf13b-werkbank-2",
        "titel": "Arbeitshilfen zuordnen",
        "lernziel": "Du kannst arbeitshilfen zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf13b-werkbank-2-a",
            "art": "werkbank",
            "titel": "Arbeitshilfen zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Richtet das ausgelegte Reet bei der passenden Arbeit aus.",
            "erklaerung": "Klopfer → Bindedraht des Systems → Lattenunterkonstruktion. Richtet das ausgelegte Reet bei der passenden Arbeit aus. Gehört zur hier festgelegten Befestigungstechnik. Trägt den vorgesehenen Deckaufbau.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "reet",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Richtet das ausgelegte Reet bei der passenden Arbeit aus."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Gehört zur hier festgelegten Befestigungstechnik."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Trägt den vorgesehenen Deckaufbau."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Beliebige lose Schnur als Befestigung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Lattenunterkonstruktion",
                "form": "holz",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Bindedraht des Systems",
                "form": "metall",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Klopfer",
                "form": "holz",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf13b-werkbank-2-b",
            "art": "werkbank",
            "titel": "Arbeitshilfen zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Richtet das ausgelegte Reet bei der passenden Arbeit aus.",
            "erklaerung": "Klopfer → Bindedraht des Systems → Lattenunterkonstruktion. Richtet das ausgelegte Reet bei der passenden Arbeit aus. Gehört zur hier festgelegten Befestigungstechnik. Trägt den vorgesehenen Deckaufbau.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "reet",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Richtet das ausgelegte Reet bei der passenden Arbeit aus."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Gehört zur hier festgelegten Befestigungstechnik."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Trägt den vorgesehenen Deckaufbau."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Lattenunterkonstruktion",
                "form": "holz",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Beliebige lose Schnur als Befestigung",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Klopfer",
                "form": "holz",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Bindedraht des Systems",
                "form": "metall",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf13b-werkbank-3",
        "titel": "Reetfläche kontrollieren",
        "lernziel": "Du kannst reetfläche kontrollieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf13b-werkbank-3-a",
            "art": "werkbank",
            "titel": "Reetfläche kontrollieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Halme liegen im vorgegebenen Deckbild.",
            "erklaerung": "Gleichmäßige Ausrichtung → Befestigung nach System → Wasserableitender Abschluss. Die Halme liegen im vorgegebenen Deckbild. Die gewählte Befestigung hält das Material wie geplant. Der Abschluss lässt das Wasser nach dem dargestellten Detail ablaufen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "reet",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Halme liegen im vorgegebenen Deckbild."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die gewählte Befestigung hält das Material wie geplant."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Der Abschluss lässt das Wasser nach dem dargestellten Detail ablaufen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Unbefestigte lose Bunde im Randbereich",
                "form": "reet",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Wasserableitender Abschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Befestigung nach System",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Gleichmäßige Ausrichtung",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf13b-werkbank-3-b",
            "art": "werkbank",
            "titel": "Reetfläche kontrollieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die Halme liegen im vorgegebenen Deckbild.",
            "erklaerung": "Gleichmäßige Ausrichtung → Befestigung nach System → Wasserableitender Abschluss. Die Halme liegen im vorgegebenen Deckbild. Die gewählte Befestigung hält das Material wie geplant. Der Abschluss lässt das Wasser nach dem dargestellten Detail ablaufen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "reet",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die Halme liegen im vorgegebenen Deckbild."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die gewählte Befestigung hält das Material wie geplant."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Der Abschluss lässt das Wasser nach dem dargestellten Detail ablaufen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Wasserableitender Abschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Unbefestigte lose Bunde im Randbereich",
                "form": "reet",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Gleichmäßige Ausrichtung",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Befestigung nach System",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf14-werkbank",
    "version": 1,
    "lfId": "lf14",
    "art": "werkbank",
    "titel": "Dichte Details am Flachdach",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf14-l01-e01",
      "lf14-l02-e01",
      "lf14-l07-e01"
    ],
    "auftraege": [
      {
        "id": "lf14-werkbank-1",
        "titel": "Aufkantungsdetail aufbauen",
        "lernziel": "Du kannst aufkantungsdetail aufbauen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf14-werkbank-1-a",
            "art": "werkbank",
            "titel": "Aufkantungsdetail aufbauen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der Untergrund ist für das gewählte System geeignet.",
            "erklaerung": "Vorbereiteter Anschlussgrund → Durchgehende Flächenabdichtung → Vorgesehene Anschlussabdichtung → Gesicherter oberer Abschluss. Der Untergrund ist für das gewählte System geeignet. Die Abdichtung der Fläche wird bis zum Anschluss geführt. Der Übergang zur Aufkantung wird nach dem vorgegebenen Detail geschlossen. Der obere Abschluss wird gegen Hinterlaufen gesichert.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Der Untergrund ist für das gewählte System geeignet."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die Abdichtung der Fläche wird bis zum Anschluss geführt."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Der Übergang zur Aufkantung wird nach dem vorgegebenen Detail geschlossen."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Der obere Abschluss wird gegen Hinterlaufen gesichert."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Lose offene Oberkante",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Gesicherter oberer Abschluss",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Vorgesehene Anschlussabdichtung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Durchgehende Flächenabdichtung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Vorbereiteter Anschlussgrund",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf14-werkbank-1-b",
            "art": "werkbank",
            "titel": "Aufkantungsdetail aufbauen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der Untergrund ist für das gewählte System geeignet.",
            "erklaerung": "Vorbereiteter Anschlussgrund → Durchgehende Flächenabdichtung → Vorgesehene Anschlussabdichtung → Gesicherter oberer Abschluss. Der Untergrund ist für das gewählte System geeignet. Die Abdichtung der Fläche wird bis zum Anschluss geführt. Der Übergang zur Aufkantung wird nach dem vorgegebenen Detail geschlossen. Der obere Abschluss wird gegen Hinterlaufen gesichert.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Der Untergrund ist für das gewählte System geeignet."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die Abdichtung der Fläche wird bis zum Anschluss geführt."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Der Übergang zur Aufkantung wird nach dem vorgegebenen Detail geschlossen."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Der obere Abschluss wird gegen Hinterlaufen gesichert."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Vorgesehene Anschlussabdichtung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Gesicherter oberer Abschluss",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Lose offene Oberkante",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Vorbereiteter Anschlussgrund",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Durchgehende Flächenabdichtung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf14-werkbank-2",
        "titel": "Entwässerungswege zuordnen",
        "lernziel": "Du kannst entwässerungswege zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf14-werkbank-2-a",
            "art": "werkbank",
            "titel": "Entwässerungswege zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Ist an die planmäßige Dachentwässerung angeschlossen.",
            "erklaerung": "Dachablauf → Notentwässerung → Kontrollzugang. Ist an die planmäßige Dachentwässerung angeschlossen. Hat im Schulplan einen gesondert vorgesehenen Notwasserweg. Ermöglicht die vorgesehene Prüfung und Wartung des Ablaufs.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Ist an die planmäßige Dachentwässerung angeschlossen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Hat im Schulplan einen gesondert vorgesehenen Notwasserweg."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Ermöglicht die vorgesehene Prüfung und Wartung des Ablaufs."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Notüberlauf verschließen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Kontrollzugang",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Notentwässerung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Dachablauf",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf14-werkbank-2-b",
            "art": "werkbank",
            "titel": "Entwässerungswege zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Ist an die planmäßige Dachentwässerung angeschlossen.",
            "erklaerung": "Dachablauf → Notentwässerung → Kontrollzugang. Ist an die planmäßige Dachentwässerung angeschlossen. Hat im Schulplan einen gesondert vorgesehenen Notwasserweg. Ermöglicht die vorgesehene Prüfung und Wartung des Ablaufs.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Ist an die planmäßige Dachentwässerung angeschlossen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Hat im Schulplan einen gesondert vorgesehenen Notwasserweg."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Ermöglicht die vorgesehene Prüfung und Wartung des Ablaufs."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Kontrollzugang",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Notüberlauf verschließen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Dachablauf",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Notentwässerung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf14-werkbank-3",
        "titel": "Anschlussfehler korrigieren",
        "lernziel": "Du kannst anschlussfehler korrigieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf14-werkbank-3-a",
            "art": "werkbank",
            "titel": "Anschlussfehler korrigieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die gewählte Manschette ist rundum systemgerecht eingebunden.",
            "erklaerung": "Geschlossener Rohranschluss → Bewegungsfähiges Fugendetail → Gegen Hinterlaufen gesicherter Rand. Die gewählte Manschette ist rundum systemgerecht eingebunden. Der geplante Bewegungsbereich wird nicht starr überbrückt. Wasser kann den oberen Abschluss nicht ungeplant hinterlaufen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die gewählte Manschette ist rundum systemgerecht eingebunden."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Der geplante Bewegungsbereich wird nicht starr überbrückt."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Wasser kann den oberen Abschluss nicht ungeplant hinterlaufen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Starre Verklebung über der Bewegungszone",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Gegen Hinterlaufen gesicherter Rand",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Bewegungsfähiges Fugendetail",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Geschlossener Rohranschluss",
                "form": "rohr",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf14-werkbank-3-b",
            "art": "werkbank",
            "titel": "Anschlussfehler korrigieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Die gewählte Manschette ist rundum systemgerecht eingebunden.",
            "erklaerung": "Geschlossener Rohranschluss → Bewegungsfähiges Fugendetail → Gegen Hinterlaufen gesicherter Rand. Die gewählte Manschette ist rundum systemgerecht eingebunden. Der geplante Bewegungsbereich wird nicht starr überbrückt. Wasser kann den oberen Abschluss nicht ungeplant hinterlaufen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "vlies",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Die gewählte Manschette ist rundum systemgerecht eingebunden."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Der geplante Bewegungsbereich wird nicht starr überbrückt."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Wasser kann den oberen Abschluss nicht ungeplant hinterlaufen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Gegen Hinterlaufen gesicherter Rand",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Starre Verklebung über der Bewegungszone",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Geschlossener Rohranschluss",
                "form": "rohr",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Bewegungsfähiges Fugendetail",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf15-werkbank",
    "version": 1,
    "lfId": "lf15",
    "art": "werkbank",
    "titel": "Fensteranschluss an der Fassade",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf15-l03-e01",
      "lf15-l01-e01",
      "lf15-l02-e01"
    ],
    "auftraege": [
      {
        "id": "lf15-werkbank-1",
        "titel": "Fensterdetail ordnen",
        "lernziel": "Du kannst fensterdetail ordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf15-werkbank-1-a",
            "art": "werkbank",
            "titel": "Fensterdetail ordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Das Detail führt Wasser unterhalb des Fensters nach außen.",
            "erklaerung": "Unterer Anschluss → Seitlicher Anschluss → Oberer Anschluss. Das Detail führt Wasser unterhalb des Fensters nach außen. Die seitlichen Übergänge werden im gewählten System geschlossen. Der obere Abschluss hält das von oben kommende Wasser vor der Öffnung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Das Detail führt Wasser unterhalb des Fensters nach außen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die seitlichen Übergänge werden im gewählten System geschlossen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Der obere Abschluss hält das von oben kommende Wasser vor der Öffnung."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Offene Fuge hinter der Fensterbank",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Oberer Anschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Seitlicher Anschluss",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Unterer Anschluss",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf15-werkbank-1-b",
            "art": "werkbank",
            "titel": "Fensterdetail ordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Das Detail führt Wasser unterhalb des Fensters nach außen.",
            "erklaerung": "Unterer Anschluss → Seitlicher Anschluss → Oberer Anschluss. Das Detail führt Wasser unterhalb des Fensters nach außen. Die seitlichen Übergänge werden im gewählten System geschlossen. Der obere Abschluss hält das von oben kommende Wasser vor der Öffnung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Das Detail führt Wasser unterhalb des Fensters nach außen."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Die seitlichen Übergänge werden im gewählten System geschlossen."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Der obere Abschluss hält das von oben kommende Wasser vor der Öffnung."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Oberer Anschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Offene Fuge hinter der Fensterbank",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Unterer Anschluss",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Seitlicher Anschluss",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf15-werkbank-2",
        "titel": "Abschlüsse richtig zuordnen",
        "lernziel": "Du kannst abschlüsse richtig zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf15-werkbank-2-a",
            "art": "werkbank",
            "titel": "Abschlüsse richtig zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der vorgesehene Lufteintritt am Fußpunkt bleibt offen.",
            "erklaerung": "Zuluftabschluss → Seitliche Einfassung → Oberer Abluftabschluss. Der vorgesehene Lufteintritt am Fußpunkt bleibt offen. Schließt den Rand der dargestellten Bekleidung. Erhält die geplante Luftaustrittsöffnung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Der vorgesehene Lufteintritt am Fußpunkt bleibt offen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Schließt den Rand der dargestellten Bekleidung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Erhält die geplante Luftaustrittsöffnung."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Geschlossener Lüftungsspalt",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Oberer Abluftabschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Seitliche Einfassung",
                "form": "metall",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Zuluftabschluss",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf15-werkbank-2-b",
            "art": "werkbank",
            "titel": "Abschlüsse richtig zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der vorgesehene Lufteintritt am Fußpunkt bleibt offen.",
            "erklaerung": "Zuluftabschluss → Seitliche Einfassung → Oberer Abluftabschluss. Der vorgesehene Lufteintritt am Fußpunkt bleibt offen. Schließt den Rand der dargestellten Bekleidung. Erhält die geplante Luftaustrittsöffnung.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Der vorgesehene Lufteintritt am Fußpunkt bleibt offen."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Schließt den Rand der dargestellten Bekleidung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Erhält die geplante Luftaustrittsöffnung."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Oberer Abluftabschluss",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Geschlossener Lüftungsspalt",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Zuluftabschluss",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Seitliche Einfassung",
                "form": "metall",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf15-werkbank-3",
        "titel": "Fassadendetail korrigieren",
        "lernziel": "Du kannst fassadendetail korrigieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf15-werkbank-3-a",
            "art": "werkbank",
            "titel": "Fassadendetail korrigieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Das Wasser wird nach außen und vor die Fassade geleitet.",
            "erklaerung": "Wasserableitende Fensterbank → Geschlossene seitliche Übergänge → Freier Lüftungsweg. Das Wasser wird nach außen und vor die Fassade geleitet. Die angrenzenden Bauteile sind nach dem Anschlussplan verbunden. Der benötigte Hinterlüftungsraum wird nicht zugestopft.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Das Wasser wird nach außen und vor die Fassade geleitet."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die angrenzenden Bauteile sind nach dem Anschlussplan verbunden."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Der benötigte Hinterlüftungsraum wird nicht zugestopft."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Nach innen geneigte Wasserablage",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Freier Lüftungsweg",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Geschlossene seitliche Übergänge",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Wasserableitende Fensterbank",
                "form": "metall",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf15-werkbank-3-b",
            "art": "werkbank",
            "titel": "Fassadendetail korrigieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Das Wasser wird nach außen und vor die Fassade geleitet.",
            "erklaerung": "Wasserableitende Fensterbank → Geschlossene seitliche Übergänge → Freier Lüftungsweg. Das Wasser wird nach außen und vor die Fassade geleitet. Die angrenzenden Bauteile sind nach dem Anschlussplan verbunden. Der benötigte Hinterlüftungsraum wird nicht zugestopft.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "metall",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Das Wasser wird nach außen und vor die Fassade geleitet."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die angrenzenden Bauteile sind nach dem Anschlussplan verbunden."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Der benötigte Hinterlüftungsraum wird nicht zugestopft."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Freier Lüftungsweg",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Nach innen geneigte Wasserablage",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Wasserableitende Fensterbank",
                "form": "metall",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Geschlossene seitliche Übergänge",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf16-werkbank",
    "version": 1,
    "lfId": "lf16",
    "art": "werkbank",
    "titel": "Dachausstattung sicher planen",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf16-l01-e01",
      "lf16-l04-e01",
      "lf16-l03-e01"
    ],
    "auftraege": [
      {
        "id": "lf16-werkbank-1",
        "titel": "PV-Befestigung im Modell",
        "lernziel": "Du kannst pV-Befestigung im Modell und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf16-werkbank-1-a",
            "art": "werkbank",
            "titel": "PV-Befestigung im Modell",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der Befestigungsplan legt den tragfähigen Anschlusspunkt fest.",
            "erklaerung": "Geplanter Tragpunkt → Systemgerechter Dachhaken → Montageschiene → PV-Modul. Der Befestigungsplan legt den tragfähigen Anschlusspunkt fest. Überträgt die Kräfte nach Vorgabe und wird passend in die Deckung eingebunden. Verbindet die vorgesehenen Befestigungspunkte. Wird mit den freigegebenen Klemmen am geplanten Bereich befestigt.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "solar",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Der Befestigungsplan legt den tragfähigen Anschlusspunkt fest."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Überträgt die Kräfte nach Vorgabe und wird passend in die Deckung eingebunden."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Verbindet die vorgesehenen Befestigungspunkte."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Wird mit den freigegebenen Klemmen am geplanten Bereich befestigt."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Modullast allein auf den Dachziegel",
                "form": "ziegel",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "PV-Modul",
                "form": "solar",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Montageschiene",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Systemgerechter Dachhaken",
                "form": "metall",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Geplanter Tragpunkt",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf16-werkbank-1-b",
            "art": "werkbank",
            "titel": "PV-Befestigung im Modell · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Der Befestigungsplan legt den tragfähigen Anschlusspunkt fest.",
            "erklaerung": "Geplanter Tragpunkt → Systemgerechter Dachhaken → Montageschiene → PV-Modul. Der Befestigungsplan legt den tragfähigen Anschlusspunkt fest. Überträgt die Kräfte nach Vorgabe und wird passend in die Deckung eingebunden. Verbindet die vorgesehenen Befestigungspunkte. Wird mit den freigegebenen Klemmen am geplanten Bereich befestigt.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "solar",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Der Befestigungsplan legt den tragfähigen Anschlusspunkt fest."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Überträgt die Kräfte nach Vorgabe und wird passend in die Deckung eingebunden."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Verbindet die vorgesehenen Befestigungspunkte."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Wird mit den freigegebenen Klemmen am geplanten Bereich befestigt."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Montageschiene",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "PV-Modul",
                "form": "solar",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Modullast allein auf den Dachziegel",
                "form": "ziegel",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Geplanter Tragpunkt",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Systemgerechter Dachhaken",
                "form": "metall",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf16-werkbank-2",
        "titel": "Ausstattungsfunktionen zuordnen",
        "lernziel": "Du kannst ausstattungsfunktionen zuordnen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf16-werkbank-2-a",
            "art": "werkbank",
            "titel": "Ausstattungsfunktionen zuordnen",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Wandelt Sonnenenergie in elektrische Energie um.",
            "erklaerung": "PV-Modul → Solarthermiekollektor → Fangeinrichtung. Wandelt Sonnenenergie in elektrische Energie um. Nutzt Sonnenenergie zur Wärmegewinnung. Gehört zum geplanten äußeren Blitzschutzsystem.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "solar",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Wandelt Sonnenenergie in elektrische Energie um."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Nutzt Sonnenenergie zur Wärmegewinnung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Gehört zum geplanten äußeren Blitzschutzsystem."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "PV-Rahmen ohne Prüfung als Fangeinrichtung nutzen",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Fangeinrichtung",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Solarthermiekollektor",
                "form": "solar",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "PV-Modul",
                "form": "solar",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf16-werkbank-2-b",
            "art": "werkbank",
            "titel": "Ausstattungsfunktionen zuordnen · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Wandelt Sonnenenergie in elektrische Energie um.",
            "erklaerung": "PV-Modul → Solarthermiekollektor → Fangeinrichtung. Wandelt Sonnenenergie in elektrische Energie um. Nutzt Sonnenenergie zur Wärmegewinnung. Gehört zum geplanten äußeren Blitzschutzsystem.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "solar",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Wandelt Sonnenenergie in elektrische Energie um."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Nutzt Sonnenenergie zur Wärmegewinnung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Gehört zum geplanten äußeren Blitzschutzsystem."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Fangeinrichtung",
                "form": "metall",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "PV-Rahmen ohne Prüfung als Fangeinrichtung nutzen",
                "form": "metall",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "PV-Modul",
                "form": "solar",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Solarthermiekollektor",
                "form": "solar",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf16-werkbank-3",
        "titel": "Montagefehler erkennen",
        "lernziel": "Du kannst montagefehler erkennen und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf16-werkbank-3-a",
            "art": "werkbank",
            "titel": "Montagefehler erkennen",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Wind, Schnee und Untergrund werden im Befestigungskonzept berücksichtigt.",
            "erklaerung": "Freigegebener Befestigungsplan → Unbeschädigte Deckung → Abgestimmter Blitzschutz. Wind, Schnee und Untergrund werden im Befestigungskonzept berücksichtigt. Die Durchführung erhält die Funktion der Deckung. Trennungsabstände und Einbindung sind nach dem Blitzschutzplan geklärt.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "solar",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Wind, Schnee und Untergrund werden im Befestigungskonzept berücksichtigt."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die Durchführung erhält die Funktion der Deckung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Trennungsabstände und Einbindung sind nach dem Blitzschutzplan geklärt."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Elektrische Leitungen eigenmächtig anschließen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Abgestimmter Blitzschutz",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Unbeschädigte Deckung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Freigegebener Befestigungsplan",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf16-werkbank-3-b",
            "art": "werkbank",
            "titel": "Montagefehler erkennen · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Wind, Schnee und Untergrund werden im Befestigungskonzept berücksichtigt.",
            "erklaerung": "Freigegebener Befestigungsplan → Unbeschädigte Deckung → Abgestimmter Blitzschutz. Wind, Schnee und Untergrund werden im Befestigungskonzept berücksichtigt. Die Durchführung erhält die Funktion der Deckung. Trennungsabstände und Einbindung sind nach dem Blitzschutzplan geklärt.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "solar",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Wind, Schnee und Untergrund werden im Befestigungskonzept berücksichtigt."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Die Durchführung erhält die Funktion der Deckung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Trennungsabstände und Einbindung sind nach dem Blitzschutzplan geklärt."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Abgestimmter Blitzschutz",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Elektrische Leitungen eigenmächtig anschließen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Freigegebener Befestigungsplan",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Unbeschädigte Deckung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lf17-werkbank",
    "version": 1,
    "lfId": "lf17",
    "art": "werkbank",
    "titel": "Vom Befund zur Reparatur",
    "kurz": "Baue ein Modell, ordne die passenden Bauteile zu und korrigiere einen fehlerhaften Aufbau.",
    "lernziel": "Du kannst die Funktionen im dargestellten Schulmodell zuordnen und fehlerhafte Ausführungen verbessern.",
    "minuten": 12,
    "einheitIds": [
      "lf17-l01-e01",
      "lf17-l02-e01",
      "lf17-l04-e01"
    ],
    "auftraege": [
      {
        "id": "lf17-werkbank-1",
        "titel": "Instandhaltung vorbereiten",
        "lernziel": "Du kannst instandhaltung vorbereiten und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf17-werkbank-1-a",
            "art": "werkbank",
            "titel": "Instandhaltung vorbereiten",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Ort, sichtbaren Schaden und Randbedingungen festhalten.",
            "erklaerung": "Befund dokumentieren → Ursache eingrenzen → Maßnahme planen → Ergebnis kontrollieren. Ort, sichtbaren Schaden und Randbedingungen festhalten. Ein sichtbarer Wasserfleck beweist allein nicht den Eintrittsort. Geeignete und sichere Maßnahme nach geklärter Ursache festlegen. Nach der Ausführung Funktion und Dokumentation prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Ort, sichtbaren Schaden und Randbedingungen festhalten."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Ein sichtbarer Wasserfleck beweist allein nicht den Eintrittsort."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Geeignete und sichere Maßnahme nach geklärter Ursache festlegen."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Nach der Ausführung Funktion und Dokumentation prüfen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Wasserfleck ohne Prüfung überstreichen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-4",
                "label": "Ergebnis kontrollieren",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "teil-3",
                "label": "Maßnahme planen",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Ursache eingrenzen",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Befund dokumentieren",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          },
          {
            "id": "lf17-werkbank-1-b",
            "art": "werkbank",
            "titel": "Instandhaltung vorbereiten · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Ort, sichtbaren Schaden und Randbedingungen festhalten.",
            "erklaerung": "Befund dokumentieren → Ursache eingrenzen → Maßnahme planen → Ergebnis kontrollieren. Ort, sichtbaren Schaden und Randbedingungen festhalten. Ein sichtbarer Wasserfleck beweist allein nicht den Eintrittsort. Geeignete und sichere Maßnahme nach geklärter Ursache festlegen. Nach der Ausführung Funktion und Dokumentation prüfen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "bauen",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Schritt 1",
                "funktion": "Ort, sichtbaren Schaden und Randbedingungen festhalten."
              },
              {
                "id": "platz-2",
                "label": "Schritt 2",
                "funktion": "Ein sichtbarer Wasserfleck beweist allein nicht den Eintrittsort."
              },
              {
                "id": "platz-3",
                "label": "Schritt 3",
                "funktion": "Geeignete und sichere Maßnahme nach geklärter Ursache festlegen."
              },
              {
                "id": "platz-4",
                "label": "Schritt 4",
                "funktion": "Nach der Ausführung Funktion und Dokumentation prüfen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Maßnahme planen",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-4",
                "label": "Ergebnis kontrollieren",
                "form": "platte",
                "farbe": "#cb633e"
              },
              {
                "id": "ersatz",
                "label": "Wasserfleck ohne Prüfung überstreichen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Befund dokumentieren",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Ursache eingrenzen",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3",
              "platz-4": "teil-4"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf17-werkbank-2",
        "titel": "Maßnahmen unterscheiden",
        "lernziel": "Du kannst maßnahmen unterscheiden und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf17-werkbank-2-a",
            "art": "werkbank",
            "titel": "Maßnahmen unterscheiden",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Ermittelt und beurteilt den Zustand.",
            "erklaerung": "Inspektion → Wartung → Instandsetzung. Ermittelt und beurteilt den Zustand. Verzögert den Abbau des Abnutzungsvorrats, zum Beispiel durch vorgesehene Reinigung. Stellt einen funktionsfähigen Zustand wieder her.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Ermittelt und beurteilt den Zustand."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Verzögert den Abbau des Abnutzungsvorrats, zum Beispiel durch vorgesehene Reinigung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Stellt einen funktionsfähigen Zustand wieder her."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Schadensursache grundsätzlich ignorieren",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Instandsetzung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Wartung",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Inspektion",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          },
          {
            "id": "lf17-werkbank-2-b",
            "art": "werkbank",
            "titel": "Maßnahmen unterscheiden · zweites Übungsfeld",
            "auftrag": "Baue das vorgegebene Modell: Wähle ein Teil und danach seinen Funktionsplatz.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Ermittelt und beurteilt den Zustand.",
            "erklaerung": "Inspektion → Wartung → Instandsetzung. Ermittelt und beurteilt den Zustand. Verzögert den Abbau des Abnutzungsvorrats, zum Beispiel durch vorgesehene Reinigung. Stellt einen funktionsfähigen Zustand wieder her.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "anschluss",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Ermittelt und beurteilt den Zustand."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Verzögert den Abbau des Abnutzungsvorrats, zum Beispiel durch vorgesehene Reinigung."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Stellt einen funktionsfähigen Zustand wieder her."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Instandsetzung",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Schadensursache grundsätzlich ignorieren",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Inspektion",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Wartung",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {}
          }
        ]
      },
      {
        "id": "lf17-werkbank-3",
        "titel": "Reparaturfall kontrollieren",
        "lernziel": "Du kannst reparaturfall kontrollieren und deine Entscheidung erklären.",
        "varianten": [
          {
            "id": "lf17-werkbank-3-a",
            "art": "werkbank",
            "titel": "Reparaturfall kontrollieren",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Werkstoff, Form und Befestigung passen zum vorhandenen System.",
            "erklaerung": "Passendes Ersatzteil → Funktionsfähiger Wasserweg → Geklärter Altmaterialverdacht. Werkstoff, Form und Befestigung passen zum vorhandenen System. Nach der Reparatur kann Wasser wie vorgesehen ablaufen. Verdächtige Altmaterialien vor einer Bearbeitung fachkundig klären lassen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Werkstoff, Form und Befestigung passen zum vorhandenen System."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Nach der Reparatur kann Wasser wie vorgesehen ablaufen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Verdächtige Altmaterialien vor einer Bearbeitung fachkundig klären lassen."
              }
            ],
            "teile": [
              {
                "id": "ersatz",
                "label": "Unbekannte alte Platte trocken anschleifen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-3",
                "label": "Geklärter Altmaterialverdacht",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "teil-2",
                "label": "Funktionsfähiger Wasserweg",
                "form": "platte",
                "farbe": "#74bdc0"
              },
              {
                "id": "teil-1",
                "label": "Passendes Ersatzteil",
                "form": "platte",
                "farbe": "#bd9164"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          },
          {
            "id": "lf17-werkbank-3-b",
            "art": "werkbank",
            "titel": "Reparaturfall kontrollieren · zweites Übungsfeld",
            "auftrag": "Am Modell sind Teile vertauscht. Ordne sie den beschriebenen Funktionen richtig zu.",
            "gegeben": [
              "Schulmodell: Die Nummern beziehen sich auf die Funktionsplätze in diesem Auftrag. Die räumliche Ansicht ist eine vereinfachte Werkbankdarstellung.",
              "Jeder nummerierte Platz hat eine eigene Funktion. Die Beschreibung steht direkt am Platz. Wähle das passende Teil aus der Ablage.",
              "Ein zusätzliches Teil passt nicht zu diesem Auftrag. Die Teile liegen gegenüber dem ersten Modell anders in der Ablage."
            ],
            "hinweis": "Lies die Funktion jedes Platzes. Ein Teil auswählen, dann den Platz antippen. Prüfe besonders: Werkstoff, Form und Befestigung passen zum vorhandenen System.",
            "erklaerung": "Passendes Ersatzteil → Funktionsfähiger Wasserweg → Geklärter Altmaterialverdacht. Werkstoff, Form und Befestigung passen zum vorhandenen System. Nach der Reparatur kann Wasser wie vorgesehen ablaufen. Verdächtige Altmaterialien vor einer Bearbeitung fachkundig klären lassen.",
            "modellgrenze": "Schulmodell mit vorgegebenem Beispielaufbau. Die Darstellung ist keine maßstäbliche Montagezeichnung. Konkrete Maße, Materialkombinationen, Befestigungen und Bearbeitungsverfahren richten sich nach dem tatsächlichen System und Arbeitsplan.",
            "szene": "ziegel",
            "modus": "reparieren",
            "plaetze": [
              {
                "id": "platz-1",
                "label": "Platz 1",
                "funktion": "Werkstoff, Form und Befestigung passen zum vorhandenen System."
              },
              {
                "id": "platz-2",
                "label": "Platz 2",
                "funktion": "Nach der Reparatur kann Wasser wie vorgesehen ablaufen."
              },
              {
                "id": "platz-3",
                "label": "Platz 3",
                "funktion": "Verdächtige Altmaterialien vor einer Bearbeitung fachkundig klären lassen."
              }
            ],
            "teile": [
              {
                "id": "teil-3",
                "label": "Geklärter Altmaterialverdacht",
                "form": "platte",
                "farbe": "#e0b85f"
              },
              {
                "id": "ersatz",
                "label": "Unbekannte alte Platte trocken anschleifen",
                "form": "platte",
                "farbe": "#d77e7a"
              },
              {
                "id": "teil-1",
                "label": "Passendes Ersatzteil",
                "form": "platte",
                "farbe": "#bd9164"
              },
              {
                "id": "teil-2",
                "label": "Funktionsfähiger Wasserweg",
                "form": "platte",
                "farbe": "#74bdc0"
              }
            ],
            "loesung": {
              "platz-1": "teil-1",
              "platz-2": "teil-2",
              "platz-3": "teil-3"
            },
            "startBelegung": {
              "platz-1": "teil-2",
              "platz-2": "teil-3",
              "platz-3": "teil-1"
            }
          }
        ]
      }
    ]
  }
];
