// The Export popover: what clicking Export shows, anchored under the button, as Share's is.
//
// Two ways out besides Save's .maxpat:
//
//   • A Max for Live device (.amxd): the same JSON in Live's wrapper (amxd.ts). Any patch
//     can be one; what will not work inside Live (ezdac~, no plugout~) is said first.
//   • A plugin (VST3, CLAP, Audio Unit) for any DAW, made the way Plugins Playground makes
//     one (plugin.ts): only for a patch shaped like a device, and said so before Python
//     is started for it.
//
// One popover at a time; it closes on Escape, on a click outside it, and on Export again.

import { amxdBytes, deviceNotes, DEVICE_TYPES, guessDeviceType, objectNames, type DeviceType } from './amxd';
import { checkSystem, deviceFileName, detectMachine, detectSystem, SYSTEMS, systemInfo, type Machine, type SystemId } from './installers';
import { compileDevice, installers, PLAYGROUND, pluginInstaller, pluginShapeProblem } from './plugin';
import { installerFileName } from './stamp';

export interface ExportOptions {
  /** The patch as Save writes it: `{patcher: …}`. */
  patch: unknown;
  /** The patch's name without an extension, e.g. "fm_synth". */
  name: string;
  /** A line for the page's status bar. */
  status(message: string, kind?: 'info' | 'ok' | 'error'): void;
}

let current: { el: HTMLElement; close(): void } | undefined;

/** Close the popover if one is open. Returns whether one was. */
export function closeExportPopover(): boolean {
  if (!current) return false;
  current.close();
  return true;
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}

function download(bytes: BlobPart, fileName: string): void {
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** A row of toggle buttons, one pressed. */
function segmented<T extends string>(label: string, items: { id: T; label: string }[], pick: T, onPick: (id: T) => void): HTMLElement {
  const row = make('div', 'export-seg');
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', label);
  for (const item of items) {
    const b = make('button', 'export-seg-btn', item.label);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(item.id === pick));
    b.addEventListener('click', () => {
      for (const other of row.children) other.setAttribute('aria-pressed', String(other === b));
      onPick(item.id);
    });
    row.append(b);
  }
  return row;
}

/** Open (or re-open) the popover under `anchor`. */
export function openExportPopover(anchor: HTMLElement, opts: ExportOptions): void {
  closeExportPopover();
  const names = objectNames(opts.patch);

  const el = make('div', 'share-popover export-popover');
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Export this patch');
  const head = make('div', 'share-head', 'Export');

  // ── Max for Live ──
  const live = make('section', 'export-part');
  let type: DeviceType = guessDeviceType(names);
  const liveNotes = make('div', 'export-notes');
  const showNotes = (): void => {
    liveNotes.replaceChildren(...deviceNotes(names, type).map((n) => make('p', 'share-note', n)));
  };
  const amxdName = `${opts.name}.amxd`;
  const amxdBtn = make('button', 'export-go', `Download ${amxdName}`);
  amxdBtn.type = 'button';
  amxdBtn.addEventListener('click', () => {
    download(amxdBytes(opts.patch, type) as BlobPart, amxdName);
    opts.status(`Saved ${amxdName}. Drop it on a track in Live.`, 'ok');
  });
  live.append(
    make('h3', 'export-title', 'Max for Live device'),
    make('p', 'share-blurb', 'An .amxd for Ableton Live: this patch, as a device on a track.'),
    segmented('Device type', DEVICE_TYPES, type, (id) => {
      type = id;
      showNotes();
    }),
    liveNotes,
    amxdBtn,
  );
  showNotes();

  // ── Plugin ──
  const plugin = make('section', 'export-part');
  plugin.append(
    make('h3', 'export-title', 'Plugin for any DAW'),
    make('p', 'share-blurb', 'VST3, CLAP or Audio Unit, for Logic, Reaper, FL Studio and others. Made the way Plugins Playground makes its plugins, and installed with it.'),
  );
  const shape = pluginShapeProblem(names);
  if (shape) {
    plugin.append(make('p', 'share-note', shape));
  } else {
    let machine: Machine = detectSystem(navigator);
    let system: SystemId = machine.system ?? 'macos';
    let version = machine.version ?? systemInfo(system).versions[0].id;
    const versions = make('select', 'export-version');
    versions.setAttribute('aria-label', 'Your version of it');
    const verdict = make('p', 'share-fineprint');
    const go = make('button', 'export-go');
    go.type = 'button';
    const progress = make('p', 'share-fineprint');
    const unsigned = make('p', 'share-fineprint');
    const render = (): void => {
      const info = systemInfo(system);
      if (!info.versions.some((v) => v.id === version)) version = info.versions[0].id;
      versions.replaceChildren(...info.versions.map((v) => {
        const o = document.createElement('option');
        o.value = v.id;
        o.textContent = v.label;
        o.selected = v.id === version;
        return o;
      }));
      const v = checkSystem(system, version, machine);
      verdict.textContent = v.text;
      verdict.classList.toggle('is-error', v.state === 'no');
      go.disabled = v.state === 'no';
      go.textContent = `Download ${installerFileName(system, opts.name)}`;
      unsigned.textContent = info.unsigned;
      unsigned.hidden = !info.unsigned;
    };
    versions.addEventListener('change', () => {
      version = versions.value;
      render();
    });
    void detectMachine(navigator).then((found) => {
      machine = found;
      if (found.version && found.system === system) version = found.version;
      render();
    });

    const say = (text: string, error = false): void => {
      progress.textContent = text;
      progress.classList.toggle('is-error', error);
    };
    /** The device file, compiled now; null (and said why) when the patch cannot be one. */
    const compile = async () => {
      const done = await compileDevice(opts.patch, opts.name, (t) => say(t));
      if ('error' in done) {
        say(`It cannot be a plugin yet: ${done.error}`, true);
        return null;
      }
      return done;
    };
    go.addEventListener('click', async () => {
      go.disabled = true;
      try {
        const device = await compile();
        if (!device) return;
        say(`Fetching the ${systemInfo(system).label} installer from Plugins Playground…`);
        const bytes = await pluginInstaller(system, device, opts.name);
        const file = installerFileName(system, opts.name);
        download(bytes as BlobPart, file);
        say(`Saved ${file}. Open it to install “${opts.name}” as a plugin (${systemInfo(system).formats}), then rescan plugins in your DAW.`);
        opts.status(`Saved ${file}`, 'ok');
      } catch (err) {
        say(`The download failed: ${(err as Error).message}`, true);
      } finally {
        render();
      }
    });

    // The device file alone, for a computer that has Plugins Playground already.
    const more = make('details', 'export-more');
    const summary = make('summary', '', 'Have Plugins Playground already?');
    const fileBtn = make('button', 'export-plain', `Download ${deviceFileName(opts.name)}`);
    fileBtn.type = 'button';
    fileBtn.addEventListener('click', async () => {
      fileBtn.disabled = true;
      try {
        const device = await compile();
        if (!device) return;
        download(device.text, deviceFileName(opts.name));
        say(`Saved ${deviceFileName(opts.name)}. Open it to install the plugin.`);
      } catch (err) {
        say(`The download failed: ${(err as Error).message}`, true);
      } finally {
        fileBtn.disabled = false;
      }
    });
    more.append(summary, make('p', 'share-fineprint', 'Then the device file alone will do: open it and it installs as a plugin.'), fileBtn);

    plugin.append(
      segmented('Your system', SYSTEMS.map((s) => ({ id: s.id, label: s.label })), system, (id) => {
        system = id;
        render();
      }),
      versions, verdict, go, progress, unsigned, more,
    );
    render();
    // Whether Plugins Playground has installers up, asked now so the button can say so.
    installers().then((files) => {
      if (Object.keys(files).length) return;
      say('Plugins Playground has no installers published right now. The device file below still works.', true);
    }).catch(() => say(`Could not reach ${PLAYGROUND}. The device file below still works.`, true));
  }

  el.append(head, live, plugin);
  document.body.appendChild(el);

  // Under the button, kept inside the window.
  const place = (): void => {
    const a = anchor.getBoundingClientRect();
    const w = el.offsetWidth;
    const left = Math.max(8, Math.min(a.left + a.width / 2 - w / 2, window.innerWidth - w - 8));
    el.style.left = `${left}px`;
    el.style.top = `${a.bottom + 8}px`;
    el.style.setProperty('--arrow-x', `${a.left + a.width / 2 - left}px`);
  };
  place();

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
      anchor.focus();
    }
  };
  const onDown = (e: PointerEvent) => {
    const t = e.target as Node;
    if (!el.contains(t) && !anchor.contains(t)) close();
  };
  function close(): void {
    removeEventListener('keydown', onKey, true);
    removeEventListener('pointerdown', onDown, true);
    removeEventListener('resize', place);
    el.remove();
    if (current?.el === el) current = undefined;
  }
  addEventListener('keydown', onKey, true);
  addEventListener('pointerdown', onDown, true);
  addEventListener('resize', place);
  current = { el, close };
  amxdBtn.focus();
}
