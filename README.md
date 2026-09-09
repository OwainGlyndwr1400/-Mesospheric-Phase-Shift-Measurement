# Awen Grid Dashboard

**Plug a sensor rig into your USB port and watch its telemetry render live on a
3D scope in your browser.**

The dashboard speaks **Web Serial**. Point it at any microcontroller emitting
line-delimited JSON — a Schumann-resonance detector, a magnetometer, a scalar
coil, a homebrew environmental array — and it parses, throttles and plots the
stream in real time. No hardware? A built-in simulator drives every panel, so you
can explore the whole interface before you solder anything.

<!-- TODO: screenshot of the dashboard with live telemetry goes here -->

[![Stack](https://img.shields.io/badge/stack-Next.js%2015%20%2B%20React%2019-3776ab)](#tech-stack)
[![Web Serial](https://img.shields.io/badge/hardware-Web%20Serial%20API-2ea043)](#hardware-uplink)

---

## In 60 seconds

```bash
git clone https://github.com/OwainGlyndwr1400/awen-grid-dashboard.git
cd awen-grid-dashboard
npm install
npm run dev
```

Open it in **Chrome or Edge** — Web Serial is not implemented in Firefox or
Safari. With no hardware attached the simulator runs automatically. To go live,
click **Hardware Uplink**, pick your COM port, and it starts reading.

---

## Hardware uplink

Your device writes one JSON object per line to the serial port, newline
terminated, at whatever baud rate you select (115200 by default):

```json
{"q":[1.0, 0.2, 0.1, 0.0], "f":23.5, "g":1.0001, "v":0.97, "t":-85, "w":35, "i":1500}
```

| Key | Meaning | Unit |
|---|---|---|
| `q` | Quaternion `[real, i, j, k]` | — |
| `f` | Frequency | Hz |
| `g` | Gravity drift | microGal |
| `v` | Voltage ratio | — |
| `t` | Temperature | degrees C |
| `w` | Wind | — |
| `i` | Ion density | — |

Every field except `q` is optional and defaults to zero, so a minimal rig can
emit only the fields it has. The reader normalises CR, LF and CRLF line endings,
keeps partial lines buffered across reads, silently drops malformed JSON rather
than dying on it, and throttles state updates to 20 Hz so a chatty device cannot
stall the UI.

The implementation is about 100 lines in `hooks/use-web-serial.ts` — worth
reading if you want Web Serial in a project of your own.

---

## What is on screen

- **3D radar scope** — live quaternionic telemetry plotted in three dimensions,
  mapping the `[1, i, j, k]` observer coordinates.
- **Environmental readouts** — atmospheric frequency, ion density, wind and
  temperature, live or simulated.
- **Derived metrics panel** — computed indicators including lattice assembly
  time, W3 curvature `k(t) = cos(2t) / (1 - sin^2(t))`, the observer coordinate
  `w = (x + i/x) / 2`, the mass gap `sqrt(32) - 5 ~= 0.657`, and a null-ledger
  balance check. Each carries an inline explanation of what it is showing.
- **Codex** — a searchable reference of 47 theorems, concepts and predictions
  behind the metrics.
- **AI terminal** — multi-agent chat for querying the mathematics and the live
  readings, backed by Google Gemini.

---

## Simulator mode

With no serial device connected, the dashboard synthesises a telemetry stream
oscillating at 432 Hz / 7 Hz harmonic intervals. Every panel, chart and readout
is fully driven by it — useful for developing against the UI, demonstrating the
tool, or working out what your own hardware ought to emit.

## Requirements

- Node.js 18+
- Chrome or Edge for hardware mode (Web Serial API); any modern browser for the
  simulator
- Optional: `GEMINI_API_KEY` in `.env` for the AI terminal

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Recharts ·
Web Serial API · `@google/genai`

---

## Research context

The derived metrics and the theorem codex come from the **Recursive Harmonic
Codex**, a geometric research framework developed under the Awen Grid programme.
The serial ingest, charting and 3D rendering are general-purpose — if you want a
Web Serial telemetry dashboard and none of the framework, the transport and
visualisation layers stand on their own.

## More from the Awen Grid

- [aether-scope](https://github.com/OwainGlyndwr1400/aether-scope) — the desktop instrument running seven engines concurrently
- [awen-mcr-hdcu](https://github.com/OwainGlyndwr1400/awen-mcr-hdcu) — four-panel quaternionic simulation dashboard with a validation suite
- [unified-resonance-agi](https://github.com/OwainGlyndwr1400/unified-resonance-agi) — desktop AGI research cockpit (free Windows .exe)
- [Audio-Signal-Processing-ANF-Interface](https://github.com/OwainGlyndwr1400/Audio-Signal-Processing-ANF-Interface) — GPU acoustics workbench

---

*Renamed from `-Mesospheric-Phase-Shift-Measurement`. The old URL redirects here.*
