import re


def laut(s):
    s = (
        re.sub(r"([0-9])\.([0-9]{3})\b", r"\1\2", s)
        .replace("≈", " ungefähr ")
        .replace("Liter/s", "Liter pro Sekunde")
    )
    s = (
        s.replace("10 000", "10000")
        .replace("1 000", "1000")
        .replace("w/z", "Wasser-Zement")
        .replace("VOB/B", "V O B Teil B")
        .replace("l/(s·ha)", "Liter pro Sekunde und Hektar")
        .replace("l/s", "Liter pro Sekunde")
        .replace("mm/(m·K)", "Millimeter pro Meter und Kelvin")
        .replace("W/(m·K)", "Watt pro Meter und Kelvin")
        .replace("W/(m²·K)", "Watt pro Quadratmeter und Kelvin")
        .replace("m²·K/W", "Quadratmeter Kelvin pro Watt")
        .replace("mm²", "Quadratmillimeter")
        .replace("cm²", "Quadratzentimeter")
        .replace("dm²", "Quadratdezimeter")
        .replace("dm³", "Kubikdezimeter")
        .replace("cm³", "Kubikzentimeter")
        .replace("m²", "Quadratmeter")
        .replace("m³", "Kubikmeter")
        .replace("°C", " Grad Celsius")
        .replace("°", " Grad")
        .replace("C25/30", "C fünfundzwanzig dreißig")
        .replace("18/10", "achtzehn zehn")
        .replace("DN", "Dachneigung" if "(DN)" in s else "D N")
    )
    for old, new in {
        "Δl": "Delta L",
        "ΔT": "Delta T",
        "minus": "minus",
        "λ": "Lambda",
        "α": "Alpha",
        "π": "Pi",
        "μ": "Mü",
        "β": "Beta",
        "Ø": "Durchmesser",
        "√": "Wurzel aus",
        "²": "zum Quadrat",
        "³": "hoch drei",
        "%": "Prozent",
        "/": "durch",
        "·": "mal",
        "×": "mal",
        "−": "minus",
        "+": "plus",
        "=": "gleich",
        "÷": "geteilt durch",
        "→": "dann",
    }.items():
        s = s.replace(old, " " + new + " ")
    s = re.sub(
        r"\b(\d+),(\d+)\b",
        lambda m: m[1]
        + " Komma "
        + " ".join(
            ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"][
                int(z)
            ]
            for z in m[2]
        ),
        s,
    )
    for old, new in {
        "mm": "Millimeter",
        "cm": "Zentimeter",
        "dm": "Dezimeter",
        "m": "Meter",
        "kg": "Kilogramm",
        "ha": "Hektar",
        "kN": "Kilonewton",
        "sd": "S D",
        "sin": "Sinus",
        "cos": "Kosinus",
        "tan": "Tangens",
        "Fv": "F V",
        "Fh": "F H",
        "PV": "P V",
        "ZVDH": "Z V D H",
        "XPS": "X P S",
        "EPS": "E P S",
        "UV": "U V",
        "PMMA": "P M M A",
        "OSB": "O S B",
        "VOB": "V O B",
    }.items():
        s = re.sub(r"\b" + old + r"\b", new, s)
    return re.sub(" +", " ", s).strip()
