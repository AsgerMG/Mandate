"""The remit loader's pure rules. Run: python3 capital/ETL/terms/test_load_remits.py
A remit is the official text or nothing: contact details never stay in it, a quote must be found in the
page, a unit whose name already is its task gets no duplicate, a code-only name takes the chart box's task."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from load_remits import (box_task, clean_remit, de_remit_text, is_generic_name, name_carries_code,  # noqa: E402
                         pick_quote)

# contact details are removed, whitespace collapsed, short texts refused
r = clean_remit("Le bureau  élabore les textes.\nContact: jean.dupont@justice.gouv.fr ou 01 44 77 61 05 pour toute question.")
assert r and "@" not in r and "01 44" not in r and "  " not in r, r
assert clean_remit("Bureau") is None and clean_remit(None) is None and clean_remit("   ") is None
long = ("Le service pilote la politique de l'innovation. " * 40)
c = clean_remit(long)
assert c and len(c) <= 600 and c.endswith("."), len(c or "")

# a quote is taken from the page as the page prints it, or not at all
page = '{"id": "x", "mission": "Le bureau élabore les textes législatifs et réglementaires en matière de droit des personnes."}'
q = pick_quote("Le bureau  élabore les textes législatifs et réglementaires en matière de droit des personnes.", page)
assert q and q in page, q
assert pick_quote("Un texte que la page ne contient absolument pas, nulle part.", page) is None

# DE: code-only names take the chart's task; names that already carry the task and code add nothing
assert is_generic_name("Referat L C 3") and not is_generic_name("Gesellschaftlicher Dialog")
assert de_remit_text("de.bmf.ref_l_c_3", "Referat L C 3", "L C 3", "Gesellschaftlicher Dialog") == "Referat L C 3: Gesellschaftlicher Dialog"
assert de_remit_text("de.bmf.ref_l_c_3", "Referat L C 3", "L C 3", None) is None            # no task found: no remit, never a guess
assert de_remit_text("de.bmwe.ref_i_b3", "Grundsatzfragen der GRW", "I B 3", None) == "Referat I B 3: Grundsatzfragen der GRW"
assert de_remit_text("de.bmds.ds_ii_3", "DS II 3: Standardisierung", "DS II 3", None) is None
assert name_carries_code("REF I A 1: Aufstellung", "I A 1")

# a chart box: the task lines after the code, hyphenated words rejoined, the head's name dropped
box = "Referat E B 3\nWirtschaftspolitische\nKoordinierung\nAufbau- und Resilienz-\nfazilität\nMDg Steinheuer"
assert box_task(box) == "Wirtschaftspolitische Koordinierung Aufbau- und Resilienzfazilität", box_task(box)
print("load_remits: ok")
