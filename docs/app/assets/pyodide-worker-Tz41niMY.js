const s=n=>self.postMessage(n);let o=null;const p=n=>s({type:"status",message:n});async function y(n,e){p("downloading Python runtime…");const{loadPyodide:c}=await import(`${n}pyodide.mjs`),i=await c({indexURL:n});if(i.runPython(`
import sys, importlib

def __add_path(d):
    if d not in sys.path:
        sys.path.insert(0, d)
    importlib.invalidate_caches()
`),!e)return p("ready"),i;p("loading numpy…"),await i.loadPackage(["numpy","micropip"]);const t=i.pyimport("micropip");p("installing maxpylang…"),await t.install("tabulate");const a=e.split("/").pop()||"maxpylang.whl",r=new Uint8Array(await(await fetch(e)).arrayBuffer());return i.FS.writeFile(`/tmp/${a}`,r),await t.install(`emfs:/tmp/${a}`,{deps:!1}),i.runPython(`
import json, maxpylang as mp

def __compile(src):
    captured = {}
    original = mp.MaxPatch.save
    def _save(self, *a, **k):
        captured['json'] = self.get_json()
    mp.MaxPatch.save = _save
    ns = {}
    try:
        exec(src, ns)
    finally:
        mp.MaxPatch.save = original
    if 'json' not in captured:
        for v in ns.values():
            if isinstance(v, mp.MaxPatch):
                captured['json'] = v.get_json()
                break
    if 'json' not in captured:
        raise ValueError("No patch found. Build a MaxPatch and call patch.save('my.maxpat').")
    return json.dumps(captured['json'])
`),p("ready"),i}self.onmessage=async n=>{var c,i;const e=n.data;if(e.type==="init"){o=o||y(e.pyodideCdn,e.wheelUrl);try{await o,s({type:"ready"})}catch(t){s({type:"error",phase:"init",message:String(t.message||t)})}return}if(e.type==="install"){try{const t=await o;if(!t)throw new Error("runtime not initialised");const a=String(e.dir);t.FS.mkdirTree(a);const r=new TextEncoder;for(const[l,d]of Object.entries(e.files))t.FS.writeFile(`${a}/${l}`,r.encode(d));t.globals.get("__add_path")(a),s({type:"result",id:e.id,json:""})}catch(t){s({type:"error",id:e.id,phase:"install",message:String(t.message||t)})}return}if(e.type==="call"){try{const t=await o;if(!t)throw new Error("runtime not initialised");const a=t.pyimport(String(e.module)),r=a[String(e.fn)](...e.args);(c=a.destroy)==null||c.call(a),s({type:"result",id:e.id,json:String(r)})}catch(t){s({type:"error",id:e.id,phase:"call",message:String(t.message||t)})}return}if(e.type==="compile")try{const t=await o;if(!t)throw new Error("runtime not initialised");const a=t.globals.get("__compile"),r=a(e.source);(i=a.destroy)==null||i.call(a),s({type:"result",id:e.id,json:r})}catch(t){s({type:"error",id:e.id,phase:"compile",message:String(t.message||t)})}};
