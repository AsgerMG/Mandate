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

# FR arretes: an article that assigns tasks to a named unit is that unit's remit
from load_remits import fold_txt, find_head, remit_segments, segment_remit, unit_tokens  # noqa: E402
assert unit_tokens("SOUS-DIRECTION DE L’INNOVATION") == ["sous", "direction", "de", "l", "innovation"]   # the curly apostrophe is not dropped
assert unit_tokens("Bureau de l'informatique et des infrastructures - BII") == unit_tokens("Bureau de l’informatique et des infrastructures")
units = {"sous direction de l innovation": unit_tokens("Sous-direction de l'innovation"),
         "bureau du budget": unit_tokens("Bureau du budget"), "sous direction du tourisme": unit_tokens("Sous-direction du tourisme")}
lines = ["La sous-direction de l'innovation propose, met en œuvre et évalue la politique d'innovation et coordonne les relations avec les instances de gouvernance.",
         "Elle définit les mesures en faveur du développement de la recherche dans les entreprises.",
         "Dans les limites des attributions du ministère chargé de l'industrie, la sous-direction du tourisme assure le suivi de la politique du tourisme et veille à son application.",
         "- la sous-direction de l'innovation ;",                      # a bare list item: neither a heading nor a remit
         "Avec le concours du bureau du budget, elle prépare le budget."]   # a mention in a sentence, not a heading
seg = remit_segments(lines, units)
assert set(seg) == {"sous direction de l innovation", "sous direction du tourisme"}, set(seg)
assert len(seg["sous direction de l innovation"]) == 2                 # heading + the 'Elle ...' line that follows
r = segment_remit(seg["sous direction de l innovation"], units["sous direction de l innovation"])
assert r and r.startswith("La sous-direction de l'innovation propose") and "recherche" in r, r
# a heading with nothing but the name, or a list item in lower case, is no remit
assert segment_remit(["Le bureau du budget."], units["bureau du budget"]) is None
assert segment_remit(["- le bureau du budget assure la gestion des crédits ouverts en lois de finances et suit leur exécution ;"], units["bureau du budget"]) is None
print("load_remits arretes: ok")
