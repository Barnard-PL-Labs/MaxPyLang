// A VST3, CLAP or Audio Unit plugin from the patch on the canvas, the way Plugins
// Playground makes one (github.com/chrishyoroklee/plugin-playground, native/README.md).
//
// A page cannot compile C++, so nothing is compiled here. Plugins Playground ships one
// plugin, built once by its CI, that runs any device it is handed as a small program, and
// an installer for each system. This page:
//
//   1. compiles the patch to that program with patchc.py (copied here), under Pyodide;
//   2. fetches the installer for the chosen system from pluginsplayground.com, which
//      serves it to any site;
//   3. puts the program inside it (stamp.ts, copied here) and hands over one file.
//
// patchc covers the objects Plugins Playground's devices are made of: plugin~ or notein
// in, plugout~ out, about thirty audio objects between, live.dial for the knobs. Anything
// else is a CompileError naming the box, which is shown as it is.
//
// Python starts on the first plugin download only, in a worker of its own: plain Pyodide,
// without numpy or maxpylang, since patchc needs neither.

import { PYODIDE_CDN } from '../patcher/python-pane';
import type { RuntimeFiles, SystemId } from './installers';
import { stampInstaller } from './stamp';

/** Where Plugins Playground's installers are published. */
export const PLAYGROUND = 'https://pluginsplayground.com/';

const EXPORT_PY = `
import json, patchc

def device(patch_json, name):
    try:
        text = patchc.compile_program(json.loads(patch_json), name)
    except patchc.CompileError as e:
        return json.dumps({"error": str(e)})
    return json.dumps({"text": text})
`;

/** A device as patchc wrote it, or why it could not. */
export type Compiled = { text: string; instrument: boolean } | { error: string };

/** What the patch needs before Python is worth starting: a way in and a way out. */
export function pluginShapeProblem(names: Set<string>): string | null {
  const input = names.has('plugin~') || names.has('notein');
  if (input && names.has('plugout~')) return null;
  return 'A plugin is a patch shaped like a Max for Live device: audio in from plugin~ (an effect) or notes from notein (an instrument), and audio out through plugout~.';
}

type Reply = { type: string; id?: number; json?: string; message?: string };

class Compiler {
  private worker: Worker | undefined;
  private ready: Promise<void> | undefined;
  private next = 1;
  private waiting = new Map<number, { resolve(json: string): void; reject(err: Error): void }>();
  private onStatus: (text: string) => void = () => {};

  private start(onStatus: (text: string) => void): Promise<void> {
    this.onStatus = onStatus;
    if (this.ready) return this.ready;
    // Literal, so Vite builds the worker as a chunk of its own (as python-pane.ts does).
    const worker = new Worker(new URL('../compiler/pyodide-worker.ts', import.meta.url), { type: 'module' });
    this.worker = worker;
    this.ready = new Promise<void>((resolve, reject) => {
      worker.onmessage = (e: MessageEvent<Reply>) => {
        const m = e.data;
        if (m.type === 'status') this.onStatus(`Python: ${m.message}`);
        else if (m.type === 'ready') resolve();
        else if (m.type === 'error' && m.id === undefined) reject(new Error(m.message));
        else if (m.id !== undefined) {
          const w = this.waiting.get(m.id);
          this.waiting.delete(m.id);
          if (m.type === 'result') w?.resolve(m.json ?? '');
          else w?.reject(new Error(m.message));
        }
      };
      worker.onerror = (e) => reject(new Error(e.message || 'the Python worker failed to start'));
    });
    worker.postMessage({ type: 'init', pyodideCdn: PYODIDE_CDN });
    // patchc's source (about 90 KB) is a chunk of its own, fetched with Python, not with the page.
    this.ready = this.ready.then(async () => {
      const { default: patchcSource } = await import('./patchc.py?raw');
      await this.send({ type: 'install', dir: '/export', files: { 'patchc.py': patchcSource, 'ppexport.py': EXPORT_PY } });
    });
    // A failed start is tried again next time.
    this.ready.catch(() => {
      this.worker?.terminate();
      this.worker = undefined;
      this.ready = undefined;
    });
    return this.ready;
  }

  private send(message: Record<string, unknown>): Promise<string> {
    const id = this.next++;
    return new Promise((resolve, reject) => {
      this.waiting.set(id, { resolve, reject });
      this.worker!.postMessage({ ...message, id });
    });
  }

  async compile(patch: unknown, name: string, onStatus: (text: string) => void): Promise<Compiled> {
    await this.start(onStatus);
    onStatus('Compiling the patch…');
    const reply = JSON.parse(await this.send({ type: 'call', module: 'ppexport', fn: 'device', args: [JSON.stringify(patch), name] }));
    if (reply.error) return { error: String(reply.error) };
    const text = String(reply.text);
    return { text, instrument: /^kind instrument$/m.test(text) };
  }
}

let compiler: Compiler | undefined;

/** Compile `patch` to a device file for Plugins Playground's runtime plugin. */
export function compileDevice(patch: unknown, name: string, onStatus: (text: string) => void): Promise<Compiled> {
  compiler ??= new Compiler();
  return compiler.compile(patch, name, onStatus);
}

let manifest: Promise<RuntimeFiles> | undefined;

/** The installers Plugins Playground has published, by system. */
export function installers(): Promise<RuntimeFiles> {
  manifest ??= fetch(`${PLAYGROUND}downloads/index.json`)
    .then((r) => (r.ok ? r.json() : {}))
    .then((found: { runtime?: RuntimeFiles }) => found.runtime ?? {});
  manifest.catch(() => (manifest = undefined));
  return manifest;
}

const templates = new Map<SystemId, Promise<Uint8Array>>();

function template(system: SystemId, file: string): Promise<Uint8Array> {
  let found = templates.get(system);
  if (!found) {
    found = fetch(`${PLAYGROUND}${file}`).then(async (r) => {
      if (!r.ok) throw new Error(`the installer could not be fetched (${r.status})`);
      return new Uint8Array(await r.arrayBuffer());
    });
    found.catch(() => templates.delete(system));
    templates.set(system, found);
  }
  return found;
}

/** This system's installer of Plugins Playground with `device` inside it. */
export async function pluginInstaller(system: SystemId, device: { text: string; instrument: boolean }, name: string): Promise<Uint8Array> {
  const file = (await installers())[system];
  if (!file) throw new Error('Plugins Playground has no installer published for this system right now');
  return stampInstaller(system, await template(system, file), { text: device.text, name, instrument: device.instrument });
}
