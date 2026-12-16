"""HiVE WAR art review page: http://127.0.0.1:3466  (stdlib only; same idea as the Zelda II page)

One row per game asset: CURRENT (the art the game uses now, or what the Quest draws in its place) | CONCEPT
(the proposed new look) | 3D (a model preview / GLB for the Quest) | notes. Eric clicks Approve or Disapprove
for each concept and each model; Disapprove asks him why. His clicks write approved / rejected / reject_reason
into art_review/catalog.json and append a line to art_review/feedback.jsonl, which the art sessions read to
build approved concepts and redo rejected ones. The catalog is re-read on every request, so an art session can
add a concept or model and it appears within a few seconds.

Like the Zelda pages, every asset gets Approve / Disapprove on the art it has now. Before a concept exists that
is the game art (target "art"): Approve = this look is right, build the 3D model from it; Disapprove (with why)
= the workers draw a new concept from his reason. Concepts and 3D models get the same buttons when they arrive.

catalog.json: {"entries": {key: {name, category, current, concept, preview, glb, work, note,
                                 approved, rejected, reject_reason, reviewed_at,
                                 model_approved, model_rejected, model_reject_reason, model_reviewed_at,
                                 art_approved, art_rejected, art_reject_reason, art_reviewed_at}}}
Paths are relative to the repo root (or absolute). Missing files show as empty slots, never as errors.
usage: pythonw tools/art_review.py
"""
import json
import mimetypes
import os
import threading
import time
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import marks  # Playtest marks, same module as the Cul-de-Sac page

PORT = 3466  # claimed in D:/Drive/AI/_shared/port_registry.json
ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "art_review" / "catalog.json"
FEEDBACK = ROOT / "art_review" / "feedback.jsonl"
SERVE_ROOTS = [ROOT, Path(r"D:\Tests").resolve()]
CATEGORY_ORDER = ["Player and squad", "Enemies", "Bosses", "Weapons and perks", "Levels", "Props",
                  "Title and icons", "Other", "Unused (shipped, not referenced)"]
REASON_MAX = 2000
TARGETS = {"art": "art_", "concept": "", "model": "model_"}
_lock = threading.Lock()


def read_catalog(path=CATALOG):
    """-> (entries dict, error or None). A missing file reads as empty."""
    try:
        raw = json.loads(Path(path).read_text(encoding="utf-8"))
    except FileNotFoundError:
        return {}, None
    except (OSError, ValueError) as exc:
        return {}, f"{Path(path).name}: {exc}"
    entries = raw.get("entries") if isinstance(raw, dict) else None
    return ({k: v for k, v in entries.items() if isinstance(v, dict)} if isinstance(entries, dict) else {}), None


def resolve(p):
    if not p:
        return None
    q = Path(p)
    return q if q.is_absolute() else ROOT / q


def exists(p):
    try:
        return bool(p) and resolve(p).is_file()
    except OSError:
        return False


def url_for(p):
    return "/f?p=" + urllib.parse.quote(str(resolve(p)), safe="") if exists(p) else None


def safe_file(raw, roots=None):
    """An existing file inside the allowed roots, else None (no traversal, no other drives, no directories)."""
    if not raw:
        return None
    try:
        p = Path(raw).resolve()
    except (OSError, ValueError):
        return None
    return p if p.is_file() and any(p.is_relative_to(r) for r in (roots or SERVE_ROOTS)) else None


def verdict(e, prefix=""):
    """'approved' / 'rejected' / 'pending' for an item that exists, None when there is nothing to review."""
    if e.get(prefix + "approved") is True:
        return "approved"
    if e.get(prefix + "rejected") is True:
        return "rejected"
    return "pending"


def stage(e):
    """Where an asset is in the pipeline, for the pill and the filters."""
    has_concept, has_model = exists(e.get("concept")), exists(e.get("preview")) or exists(e.get("glb"))
    has_art = exists(e.get("current"))
    if has_model and e.get("model_approved") is True:
        return "done"
    if has_model:
        return "model-to-review"
    if has_concept and e.get("approved") is True:
        return "concept-approved"
    if has_concept and e.get("rejected") is True:
        return "redo-concept"
    if has_concept:
        return "concept-to-review"
    if has_art and e.get("art_approved") is True:
        return "art-approved"
    if has_art and e.get("art_rejected") is True:
        return "redo-art"
    if has_art:
        return "art-to-review"
    return "needs-concept"


def row(key, e):
    has_concept, has_model = exists(e.get("concept")), exists(e.get("preview")) or exists(e.get("glb"))
    has_art = exists(e.get("current"))
    return {
        "key": key, "name": e.get("name") or key, "category": e.get("category") or "Other",
        "current": url_for(e.get("current")), "concept": url_for(e.get("concept")),
        "preview": url_for(e.get("preview")), "glb": url_for(e.get("glb")),
        "work": e.get("work") or "", "note": e.get("note") or "", "stage": stage(e),
        "review": verdict(e) if has_concept else None, "reject_reason": e.get("reject_reason") or "",
        "model_review": verdict(e, "model_") if has_model else None,
        "model_reject_reason": e.get("model_reject_reason") or "",
        "art_review": verdict(e, "art_") if has_art and not has_concept and not has_model else None,
        "art_reject_reason": e.get("art_reject_reason") or "",
        "has_current": has_art, "has_concept": has_concept, "has_model": has_model,
    }


def summarize(rows):
    """What art exists and what is missing, for the top of the page."""
    count = lambda f: sum(1 for r in rows if f(r))  # noqa: E731
    return {
        "total": len(rows),
        "have_current": count(lambda r: r["has_current"]), "missing_current": count(lambda r: not r["has_current"]),
        "have_concept": count(lambda r: r["has_concept"]), "have_model": count(lambda r: r["has_model"]),
        "awaiting": count(lambda r: "pending" in (r["art_review"], r["review"], r["model_review"])),
        "approved": count(lambda r: "approved" in (r["art_review"], r["review"], r["model_review"])),
        "disapproved": count(lambda r: "rejected" in (r["art_review"], r["review"], r["model_review"])),
    }


def build_payload(path=CATALOG):
    entries, err = read_catalog(path)
    rows = [row(k, e) for k, e in entries.items()]
    order = {c: i for i, c in enumerate(CATEGORY_ORDER)}
    rows.sort(key=lambda r: (order.get(r["category"], len(order)), r["name"]))
    stages = {}
    for r in rows:
        stages[r["stage"]] = stages.get(r["stage"], 0) + 1
    cats = []
    for r in rows:
        if r["category"] not in cats:
            cats.append(r["category"])
    return {"timestamp": time.time(), "errors": [err] if err else [], "rows": rows, "categories": cats,
            "stages": stages, "summary": summarize(rows), "waiting": not Path(path).exists()}


def _update_entries(keys, mutate, feedback_line, path=CATALOG, feedback=FEEDBACK, now=None):
    """Re-read the catalog, apply mutate(key, entry) -> error or None to each key, write it atomically and log
    one feedback line per changed key. Concurrent art-session writes between requests are kept. -> (ok, msg)."""
    stamp = time.strftime("%Y-%m-%d %I:%M %p", time.localtime(now or time.time()))
    with _lock:
        try:
            raw = json.loads(Path(path).read_text(encoding="utf-8"))
        except (OSError, ValueError) as exc:
            return False, f"catalog not readable: {exc}"
        entries = raw.get("entries", {}) if isinstance(raw, dict) else {}
        for key in keys:
            e = entries.get(key)
            if not isinstance(e, dict):
                return False, f"unknown asset {key}"
            err = mutate(key, e, stamp)
            if err:
                return False, err
        tmp = Path(path).with_suffix(".json.tmp_review")
        tmp.write_text(json.dumps(raw, indent=1, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, path)
        with open(feedback, "a", encoding="utf-8") as f:
            for key in keys:
                f.write(json.dumps({"at": stamp, "key": key, "name": entries[key].get("name") or key,
                                    **feedback_line(entries[key])}, ensure_ascii=False) + "\n")
    return True, "saved"


def apply_review(key, decision, reason="", target="concept", path=CATALOG, feedback=FEEDBACK, now=None):
    """Eric's own click: approve or disapprove one asset's game art, concept or model. Re-reads the catalog right
    before writing and replaces it atomically, so an art session's concurrent writes are kept. -> (ok, message)."""
    if decision not in ("approve", "reject"):
        return False, "decision must be approve or reject"
    if target not in TARGETS:
        return False, "target must be art, concept or model"
    reason = str(reason or "").strip()
    if decision == "reject" and not reason:
        return False, "say why, so the next version can be better"
    if len(reason) > REASON_MAX:
        return False, f"reason is longer than {REASON_MAX} characters"
    p = TARGETS[target]

    def mutate(key, e, stamp):
        if target == "art" and not exists(e.get("current")):
            return f"{key} has no game art to review"
        if target == "model" and not (exists(e.get("preview")) or exists(e.get("glb"))):
            return f"{key} has no 3D model to review yet"
        if target == "concept" and not exists(e.get("concept")):
            return f"{key} has no concept to review yet"
        if decision == "approve":
            e.update({p + "approved": True, p + "rejected": False, p + "reviewed_at": stamp})
            e.pop(p + "reject_reason", None)
        else:
            e.update({p + "approved": False, p + "rejected": True, p + "reject_reason": reason, p + "reviewed_at": stamp})
        return None

    ok, msg = _update_entries([key], mutate, lambda e: {"target": target, "decision": decision, "reason": reason,
                                                        "file": e.get({"art": "current", "concept": "concept", "model": "preview"}[target])},
                              path, feedback, now)
    if not ok:
        return ok, msg
    return True, "approved" if decision == "approve" else "disapproved"


PAGE = r"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>HiVE WAR assets</title>
<script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>
<style>
body{margin:0;background:#1d1c1a;color:#eee;font:15px/1.4 Segoe UI,sans-serif}
header{position:sticky;top:0;z-index:5;background:#1d1c1a;padding:12px 28px;display:flex;gap:24px;align-items:baseline;flex-wrap:wrap;border-bottom:1px solid #333}
h1{margin:0;font-size:24px} h2{margin:22px 28px 10px;font-size:19px;color:#e0a030} h3{margin:16px 28px 6px;font-size:15px;color:#ccc} .dim{color:#999}
nav a{color:#bbb;margin-right:12px;text-decoration:none} nav a:hover{color:#fff}
.sum{display:flex;gap:10px;padding:10px 28px 8px;flex-wrap:wrap}.sum div{background:#2a2926;border-radius:6px;padding:6px 14px}.sum b{font-size:20px;display:block}
.bar{padding:0 28px 8px}.bar button{background:#2a2926;color:#ccc;border:1px solid #444;border-radius:5px;padding:5px 12px;margin:0 6px 4px 0;cursor:pointer}
.bar button.on{background:#e0a030;color:#111;border-color:#e0a030}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(860px,1fr));gap:8px;padding:0 28px}
.row{display:grid;grid-template-columns:140px 130px 130px 1fr;gap:8px;align-items:center;background:#2a2926;border-radius:6px;padding:6px}
.og{width:128px;height:128px;object-fit:contain;background:#555;border-radius:4px}
.nw{width:128px;height:128px;object-fit:contain;background:#bdbdbd;border-radius:4px}
model-viewer{width:128px;height:128px;background:#bdbdbd}
.none{width:128px;height:96px;display:flex;align-items:center;justify-content:center;background:#3a2222;color:#d88;border-radius:4px;font-size:12px;text-align:center}
.small{font-size:12px;color:#aaa} .pill{display:inline-block;font-size:11px;padding:1px 8px;border-radius:9px;margin-left:6px}
.done{background:#2f6b33;color:#dfd}.art-to-review,.concept-to-review,.model-to-review{background:#b08800;color:#fff7cc;font-weight:bold}
.art-approved,.concept-approved{background:#2f4f6b;color:#def}.redo-art,.redo-concept{background:#6b5a2f;color:#fed}.needs-concept{background:#6b2f2f;color:#fdd}
.rv{margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.rv button{border:0;border-radius:5px;padding:6px 14px;font-weight:600;cursor:pointer;font-size:13px}
.rv .ap{background:#2f6b33;color:#dfd}.rv .ap:hover{background:#3d8a43}.rv .rj{background:#7a2c2c;color:#fdd}.rv .rj:hover{background:#9a3838}
.rv .ok{color:#7fd17f;font-weight:600}.rv .no{color:#f08a8a;font-weight:600}.rv .wait{color:#f0c040;font-weight:600}
.rv textarea{width:100%;min-height:60px;background:#1d1c1a;color:#eee;border:1px solid #666;border-radius:5px;padding:6px;font:13px Segoe UI,sans-serif}
.rv .vt{color:#d8c9a3;margin-right:4px}.why{width:100%;font-size:12px;color:#f0b0b0;font-style:italic}.rv .msg{font-size:12px;color:#f0c040}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(520px,1fr));gap:8px;padding:0 28px}
.card{display:grid;grid-template-columns:130px 1fr;gap:8px;align-items:start;background:#2a2926;border-radius:6px;padding:6px}
.warn{margin:8px 28px;padding:8px 12px;background:#4a3a1a;border-radius:6px}.err{background:#742727}
#lb{position:fixed;inset:0;background:rgba(0,0,0,.92);display:none;align-items:center;justify-content:center;z-index:99;cursor:zoom-out;flex-direction:column}
#lb.on{display:flex}#lb img{max-width:96vw;max-height:90vh;object-fit:contain;background:#111}
#lb .cap{color:#ddd;margin-top:8px;font-size:15px}
.row img:not([data-glb]),.card img:not([data-glb]){cursor:zoom-in}
</style></head><body>
<div id="lb" role="dialog" aria-label="Full-size picture"><img alt=""><div class="cap"></div></div>
<header><span id="fresh" role="status">Waiting for data</span><h1>HiVE WAR assets</h1><nav id="nav"></nav></header>
<section id="playtest-marks" aria-label="Playtest marks" style="padding:0 28px"></section>
<div id="warn"></div><div class="sum" id="sum"></div>
<div class="bar" id="bar"></div><div id="todo"></div><div id="rows"></div>
<div style="height:40px"></div>
<script>
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let D=null,F='all',serverAt=0,failed=false;const OPEN={},TXT={},MSG={};let held=false;
const LABEL={'art-to-review':'awaiting approval','art-approved':'look approved · 3D next','redo-art':'being redrawn','needs-concept':'no art yet','concept-to-review':'concept awaiting approval','redo-concept':'concept being redrawn','concept-approved':'concept approved · 3D next','model-to-review':'3D awaiting approval','done':'done'};
const TLABEL={art:'Game art',concept:'Concept art',model:'3D model'};
const PH={art:'Why? What would you want instead? (colour, shape, mood, funnier, scarier, more 3D...)',concept:'Why? What would you want instead? (colour, shape, pose, mood...)',model:'What is wrong with the 3D model? (shape, proportions, texture, how it moves...)'};
const SAVED={art:'Saved: approved. The 3D model will be built from this look.',concept:'Saved: concept approved. The art session will build it.',model:'Saved: model approved.'};
setInterval(()=>{const s=serverAt?Math.max(0,Math.floor(Date.now()/1000-serverAt)):999;
 document.getElementById('fresh').textContent=serverAt?'updated '+s+'s ago'+(failed?' · fetch failed':''):'Waiting for data';
 document.querySelector('header').style.background=failed||s>15?'#742727':'#1d1c1a'},1000);
const states=r=>[['art',r.art_review,r.art_reject_reason],['concept',r.review,r.reject_reason],['model',r.model_review,r.model_reject_reason]].filter(x=>x[1]);
const pending=r=>states(r).some(x=>x[1]==='pending');
function verdictHtml(k,t,state,reason){const id=k+'|'+t,ek=esc(k);
 const st=state==='approved'?'<span class="ok">✓ Approved</span>':state==='rejected'?'<span class="no">✗ Disapproved</span>':'<span class="wait">Awaiting your review</span>';
 const why=state==='rejected'&&reason?`<div class="why">Your reason: ${esc(reason)}</div>`:'';
 const box=OPEN[id]?`<textarea data-txt="${esc(id)}" placeholder="${PH[t]}">${esc(TXT[id]||'')}</textarea><button class="rj" data-send="${ek}" data-t="${t}">Send disapproval</button><button data-cancel="${esc(id)}">Cancel</button>`:'';
 const btns=OPEN[id]?'':`${state!=='approved'?`<button class="ap" data-ap="${ek}" data-t="${t}">Approve</button>`:''}<button class="rj" data-rj="${ek}" data-t="${t}">${state==='rejected'?'Change reason':'Disapprove'}</button>`;
 return `<div class="rv"><b class="vt">${TLABEL[t]}:</b> ${st}${btns}${box}${why}${MSG[id]?`<div class="msg">${esc(MSG[id])}</div>`:''}</div>`}
const reviewHtml=r=>states(r).map(([t,s,why])=>verdictHtml(r.key,t,s,why)).join('');
async function sendReview(k,t,decision,reason){const id=k+'|'+t;MSG[id]='Saving…';held=false;draw();
 try{const res=await fetch('/api/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:k,target:t,decision,reason})});
  const j=await res.json();if(j.ok){delete OPEN[id];delete TXT[id];MSG[id]=decision==='approve'?SAVED[t]:'Saved: disapproved. Your reason goes to the art session.';tick.k=null;await tick()}else{MSG[id]=j.message||'Not saved'}}
 catch(e){MSG[id]='Not saved: '+e}draw()}
document.addEventListener('click',e=>{const t=e.target;if(!(t instanceof HTMLElement))return;const tg=t.dataset.t||'art';
 if(t.dataset.ap){sendReview(t.dataset.ap,tg,'approve','')}
 else if(t.dataset.rj){const id=t.dataset.rj+'|'+tg;OPEN[id]=true;draw();const a=document.querySelector(`textarea[data-txt="${CSS.escape(id)}"]`);if(a)a.focus()}
 else if(t.dataset.cancel){delete OPEN[t.dataset.cancel];draw()}
 else if(t.dataset.send){const id=t.dataset.send+'|'+tg;if(!(TXT[id]||'').trim()){MSG[id]='Please type why first.';draw();return}sendReview(t.dataset.send,tg,'reject',TXT[id])}});
document.addEventListener('click',e=>{const t=e.target;const lb=document.getElementById('lb');
 if(lb.classList.contains('on')){lb.classList.remove('on');e.stopPropagation();return}
 if(t instanceof HTMLImageElement&&!t.dataset.glb&&t.closest('#rows,#todo')){e.stopPropagation();
  lb.querySelector('img').src=t.src;const row=t.closest('.row,.card');const b=row&&row.querySelector('b');
  lb.querySelector('.cap').textContent=(b?b.textContent:'')+' (click or Esc to close)';lb.classList.add('on')}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('lb').classList.remove('on')});
document.addEventListener('input',e=>{const t=e.target;if(t instanceof HTMLTextAreaElement&&t.dataset.txt)TXT[t.dataset.txt]=t.value});
document.addEventListener('focusout',()=>{if(held){held=false;setTimeout(draw,0)}});
const img=(c,u)=>u?`<img class="${c}" src="${u}">`:'';
function model(r){return r.preview?`<img class="nw" src="${r.preview}" ${r.glb?`data-glb="${r.glb}" title="Click to spin in 3D"`:''}>`:r.glb?`<div class="nw" data-glb="${r.glb}" style="display:flex;align-items:center;justify-content:center;font-size:12px;cursor:pointer">click: 3D</div>`:'<div class="none">no 3D model</div>'}
const pill=r=>`<span class="pill ${r.stage}">${LABEL[r.stage]||r.stage}</span>`;
const notes=r=>[r.work?'<b>Work:</b> '+esc(r.work):'',r.note?esc(r.note):''].filter(Boolean).join('<br>');
function rowHtml(r){return `<div class="row">${r.current?img('og',r.current):'<div class="none">no game art yet</div>'}${r.concept?img('nw',r.concept):'<div class="none">no concept</div>'}${model(r)}<div><b>${esc(r.name)}</b>${pill(r)}<div class="small" style="white-space:normal">${notes(r)}</div>${reviewHtml(r)}</div></div>`}
function cardHtml(r){const pic=r.preview||r.concept||r.current;return `<div class="card">${pic?img('nw',pic):'<div class="none">no picture</div>'}<div><b>${esc(r.name)}</b>${pill(r)}<div class="small" style="white-space:normal">${notes(r)}</div>${reviewHtml(r)}</div></div>`}
function draw(){if(!D)return;
 if(document.activeElement instanceof HTMLTextAreaElement){held=true;return}
 document.getElementById('warn').innerHTML=(D.waiting?'<div class="warn">Waiting for data: art_review/catalog.json not written yet.</div>':'')+D.errors.map(e=>`<div class="warn err">Read error: ${esc(e)}</div>`).join('');
 const s=D.summary||{};
 document.getElementById('sum').innerHTML=`<div><b>${s.total}</b>assets</div><div><b>${s.have_current}</b>have game art</div><div><b>${s.missing_current}</b>no game art yet</div><div><b>${s.have_concept}</b>concepts</div><div><b>${s.have_model}</b>3D models</div><div><b>${s.approved}</b><span class="pill done" style="margin:0">approved</span></div><div><b>${s.disapproved}</b><span class="pill redo-art" style="margin:0">disapproved</span></div><div style="background:#4a3a10"><b>${s.awaiting}</b>awaiting your review</div>`;
 const cats=['all','review',...D.categories,'needed'];
 document.getElementById('bar').innerHTML=cats.map(c=>`<button data-f="${esc(c)}" class="${c===F?'on':''}">${c==='all'?'All':c==='needed'?'No game art yet':c==='review'?'Awaiting your review':esc(c)}</button>`).join('');
 document.querySelectorAll('#bar button').forEach(b=>b.onclick=()=>{F=b.dataset.f;draw()});
 const keep=r=>F==='all'||(F==='review'?pending(r):F==='needed'?!r.has_current:r.category===F);
 const g={};for(const r of D.rows){if(!keep(r))continue;(g[r.category]=g[r.category]||[]).push(r)}
 document.getElementById('nav').innerHTML=Object.keys(g).map(k=>`<a href="#c-${esc(k)}">${esc(k)}</a>`).join('');
 const todo=D.rows.filter(pending);
 document.getElementById('todo').innerHTML=todo.length&&F!=='review'?`<h2 id="s-todo">Needs your review (${todo.length})</h2><div class="cards">${todo.map(cardHtml).join('')}</div><h2>All assets</h2>`:todo.length?'':`<h2 id="s-todo" style="color:#7fd17f">Nothing waiting for your review</h2>`;
 document.getElementById('rows').innerHTML=D.categories.filter(k=>g[k]).map(k=>`<h3 id="c-${esc(k)}">${esc(k)} (${g[k].length})</h3><div class="grid">${g[k].map(rowHtml).join('')}</div>`).join('')||'<div class="dim" style="padding:0 28px">No assets to show.</div>';
 document.querySelectorAll('[data-glb]').forEach(e=>e.onclick=()=>{e.outerHTML=`<model-viewer src="${e.dataset.glb}" camera-controls shadow-intensity="1"></model-viewer>`})}
async function tick(){try{const res=await fetch('/api/data',{signal:AbortSignal.timeout(3500)});if(!res.ok)throw Error(res.status);D=await res.json();serverAt=D.timestamp;failed=false;
 const k=JSON.stringify([D.rows,D.errors]);if(k!==tick.k){tick.k=k;draw()}else if(held&&!(document.activeElement instanceof HTMLTextAreaElement)){held=false;draw()}}catch(e){failed=true}}
tick();setInterval(tick,4000);
</script>
<script src="/marks.js"></script>
<script>PlaytestMarks.mount(document.getElementById('playtest-marks'))</script></body></html>"""


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, code, body, ctype):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store" if ctype.startswith(("application/json", "text/html")) else "max-age=60")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        route = urllib.parse.urlparse(self.path).path
        if route not in ("/api/review", "/api/mark"):
            return self.send(404, b"not found", "text/plain")
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n <= 0 or n > 16384:
                return self.send(400, b'{"ok":false,"message":"bad request size"}', "application/json")
            body = json.loads(self.rfile.read(n))
            if not isinstance(body, dict):
                return self.send(400, b'{"ok":false,"message":"bad request"}', "application/json")
            if route == "/api/mark":  # Confirm / Correct on a marked headset shot
                ok, msg = marks.BOARD.answer(body.get("id"), body.get("answer"), body.get("text", ""))
            elif not isinstance(body.get("key"), str):
                return self.send(400, b'{"ok":false,"message":"bad request"}', "application/json")
            else:
                ok, msg = apply_review(body["key"], body.get("decision"), body.get("reason", ""), body.get("target") or "concept")
            self.send(200 if ok else 400, json.dumps({"ok": ok, "message": msg}).encode(), "application/json")
        except (ValueError, OSError) as exc:
            self.send(400, json.dumps({"ok": False, "message": str(exc)}).encode(), "application/json")

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        try:
            if u.path in ("/", "/index.html"):
                return self.send(200, PAGE.encode(), "text/html; charset=utf-8")
            if u.path == "/api/data":
                return self.send(200, json.dumps(build_payload()).encode(), "application/json")
            if u.path == "/marks.js":
                return self.send(200, (ROOT / "tools" / "marks.js").read_bytes(), "text/javascript; charset=utf-8")
            if u.path == "/api/marks":
                return self.send(200, json.dumps(marks.BOARD.shots()).encode(), "application/json")
            if u.path == "/api/marks/img":
                q = urllib.parse.parse_qs(u.query)
                p = marks.BOARD.image(q.get("id", [""])[0], q.get("kind", [""])[0])
                if p is None:
                    return self.send(404, b"not found", "text/plain")
                return self.send(200, p.read_bytes(), "image/png")
            if u.path == "/f":
                p = safe_file(urllib.parse.parse_qs(u.query).get("p", [""])[0])
                if p is None:
                    return self.send(404, b"not found", "text/plain")
                ctype = "model/gltf-binary" if p.suffix == ".glb" else (mimetypes.guess_type(p.name)[0] or "application/octet-stream")
                return self.send(200, p.read_bytes(), ctype)
            self.send(404, b"not found", "text/plain")
        except Exception as exc:  # a bad file must not stop the page refreshing
            self.send(500, str(exc).encode(), "text/plain")


if __name__ == "__main__":
    print(f"ART_REVIEW http://127.0.0.1:{PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
