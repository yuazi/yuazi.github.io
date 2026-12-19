import assert from "node:assert/strict"
import test from "node:test"
import { fileURLToPath } from "node:url"
import { runInNewContext } from "node:vm"
import { buildSync } from "esbuild"

function runScript(name: string, globals: object) {
  const { outputFiles } = buildSync({
    entryPoints: [fileURLToPath(new URL(name, import.meta.url))],
    bundle: true,
    format: "iife",
    write: false,
  })
  runInNewContext(outputFiles[0].text, globals)
}

test("reduced motion skips the boot overlay before and after the DOM loads", () => {
  let removed = false
  const globals = {
    window: { matchMedia: () => ({ matches: true }) },
    sessionStorage: { getItem: () => null },
    document: {
      getElementById: (): { remove: () => void } | null => null,
      querySelectorAll: () => [],
      addEventListener() {},
    },
    HTMLDialogElement: class {},
  }
  runScript("gardenBootOverlay.preload.inline.ts", globals)
  globals.document.getElementById = () => ({ remove: () => (removed = true) })
  runScript("gardenBootOverlay.inline.ts", globals)
  assert.equal(removed, true)
})

test("Lorenz keeps one frame queued only while visible, attached, and motion is allowed", () => {
  const listeners = new Map<string, () => void>()
  const frames = new Set<number>()
  const motion = {
    matches: false,
    addEventListener: (event: string, fn: () => void) => listeners.set(event, fn),
  }
  const canvas = {
    isConnected: false,
    getContext: () => new Proxy({}, { get: () => () => {} }),
    setAttribute() {},
    remove() {
      this.isConnected = false
    },
  }
  const control = {
    addEventListener() {},
    setAttribute() {},
    querySelector: () => control,
    remove() {},
  }
  const document = {
    hidden: true,
    documentElement: { getAttribute: () => null },
    body: {
      append: () => (canvas.isConnected = true),
      classList: { toggle() {} },
    },
    createElement: (tag: string) => (tag === "canvas" ? canvas : control),
    addEventListener: (event: string, fn: () => void) => listeners.set(event, fn),
  }
  let nextFrame = 0
  runScript("lorenz.inline.ts", {
    document,
    window: { matchMedia: () => motion, innerWidth: 800, innerHeight: 600, addEventListener() {} },
    requestAnimationFrame: () => {
      frames.add(++nextFrame)
      return nextFrame
    },
    cancelAnimationFrame: (id: number) => frames.delete(id),
  })
  assert.equal(frames.size, 0)
  document.hidden = false
  listeners.get("visibilitychange")!()
  listeners.get("nav")!()
  assert.equal(frames.size, 1)
  listeners.get("prenav")!()
  assert.equal(frames.size, 0)
  listeners.get("nav")!()
  assert.equal(frames.size, 1)
  motion.matches = true
  listeners.get("change")!()
  assert.equal(frames.size, 0)
  motion.matches = false
  listeners.get("change")!()
  assert.equal(frames.size, 1)
  document.hidden = true
  listeners.get("visibilitychange")!()
  assert.equal(frames.size, 0)
})
