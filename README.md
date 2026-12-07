<div align="center">

# TableRead Studio

**Multi-character screenplay, stage play, and audio-drama table read workspace with per-line emotional direction, synchronized playback, and MP3/WAV mastering.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5%2F7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-Server-111318?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![Gemini TTS](https://img.shields.io/badge/Audio-Gemini%203.8%20Flash%20TTS-2563EB?style=flat-square)](https://ai.google.dev/)

<br />

<img src="src/assets/images/tableread_hero_banner_1796686775030.jpg" alt="Creative producers and voice actors gathered around a table read desk with marked-up scripts and studio microphones" width="100%" />

</div>

---

## Why TableRead Studio?

Hearing a script out loud exposes pacing bottlenecks, overlapping rhythms, and character voice collisions long before you book studio time or bring a full cast into the room. **TableRead Studio** turns raw scripts—from Fountain screenplays and Final Draft `.fdx` files to stage plays—into an interactive, multi-voice read-through you can direct line by line and export as a finished **MP3** or **WAV** rough cut.

---

## Built for Creative Production Teams

<table>
  <tr>
    <td width="33%" valign="top">
      <img src="src/assets/images/usecase_game_studio_1796686775349.jpg" alt="Game narrative audio workstation with DAW timeline, monitor headphones, and bound voiceover script" width="100%" />
      <h3>Game Studios & Narrative Designers</h3>
      <p>
        Rapidly prototype branching quest scenes, companion banter, and bark lines before locking VO recording sessions. Assign distinct voice archetypes and personas per NPC, test dramatic timing with configurable beat pauses, and drop stitched MP3/WAV scratch tracks directly into cutscenes or greybox builds.
      </p>
    </td>
    <td width="33%" valign="top">
      <img src="src/assets/images/usecase_live_theater_1796686776802.jpg" alt="Contemporary theater rehearsal room prepared with bound Act One stage scripts and worklights" width="100%" />
      <h3>Live Theater & Playwrights</h3>
      <p>
        Paste standard stage-play formatting (<code>CHARACTER (emotion): line</code>) or full act drafts to audition pacing, subtext, and scene transitions between rehearsals. Toggle the optional <strong>Narrator</strong> role to hear stage directions alongside dialogue, or let actors listen to scene cues ahead of table work.
      </p>
    </td>
    <td width="33%" valign="top">
      <img src="src/assets/images/usecase_podcast_studio_1796686776401.jpg" alt="Narrative podcast and fiction audio drama recording studio with dual boom microphones and annotated script pages" width="100%" />
      <h3>Podcasters & Audio Drama Producers</h3>
      <p>
        Pre-visualize fiction podcasts, scripted roundtable shows, and radio plays with natural vocal cues (<code>&lt;breath&gt;</code>, <code>&lt;laugh&gt;</code>, <code>&lt;gasp&gt;</code>, <code>|mhm|</code>, <code>|yeah|</code>). Tune emotional delivery per beat and export broadcast-ready 192 kbps MP3 or lossless 24kHz WAV rough cuts for pitch decks and editorial review.
      </p>
    </td>
  </tr>
</table>

---

## Studio Interface Walkthrough

### Manuscript Editor & Synchronized Playback

Paste a script, import a file, or start from built-in sample scenes. During playback, TableRead Studio highlights and auto-scrolls to the active line while rendering a real-time Web Audio frequency visualizer, elapsed line timecode, and lookahead prefetching for uninterrupted scene flow.

<img src="docs/images/app-manuscript.png" alt="TableRead Studio Manuscript view showing scene headings, per-line emotion controls, and synchronized playback transport" width="100%" />

### Cast & Voice Studio

Every speaking character (plus an optional **Narrator** for scene headings and stage directions) is automatically extracted into the cast roster. Pair each role with a Gemini prebuilt voice, write a custom character persona prompt, and audition lines before synthesizing the full read.

<img src="docs/images/app-cast-studio.png" alt="TableRead Studio Cast and Voice Studio showing role voice selection, character persona prompts, and audition controls" width="100%" />

---

## Core Capabilities

| Capability | Details |
| :--- | :--- |
| **Multi-Format Script Parsing** | Automatically parses **Fountain / Screenplay** (`INT./EXT.`, character cues, parentheticals, action), **Stage Play** (`NAME (emotion): dialogue`), and **Final Draft XML (`.fdx`)** alongside `.txt` and `.md` imports via drag-and-drop or file picker. |
| **Multi-Character Voice Casting** | Maps every character to one of 5 prebuilt voices (`Kore`, `Charon`, `Puck`, `Fenrir`, `Zephyr`) paired with freeform character persona direction (e.g., *"Composed, razor-sharp detective with quiet authority"*). |
| **Per-Line Emotional Direction** | Choose from 12 acting emotion presets, write custom vocal delivery notes per line, insert expressive vocal cues (`<breath>`, `<laugh>`, `<gasp>`, `|mhm|`, `|yeah|`), or run **Auto-Tag Emotions** to generate acting notes across an entire scene. |
| **Synchronized Web Audio Engine** | Plays synthesized 24kHz WAV clips with active-line tracking, live canvas frequency bars, playback speed (`0.85x` – `1.25x`), configurable inter-line beat pauses (`0.2s`, `0.4s`, `0.7s`), and smart caching when lines or voices don't change. |
| **Master Audio & Script Export** | Concatenates all spoken lines and configured silence intervals in-browser into **MP3 (192 kbps via `@breezystack/lamejs`)** or **WAV (24kHz 16-bit PCM)**, plus annotated `.txt` script downloads. |

---

## Supported Script Formats

<details>
<summary><strong>1. Screenplay / Fountain Format</strong> (with parenthetical emotions & qualifiers)</summary>

```fountain
Title: The Rain on 4th Street

INT. HARBOR DINER - NIGHT

Rain streaks the neon-lit front window.

DETECTIVE MARA (V.O.)
(quietly, weary)
You told the grand jury the ledger burned in the pier warehouse fire.

JULIAN
(nervous, clearing throat)
<breath> That's what the foreman swore to. I was three blocks away.
```

</details>

<details>
<summary><strong>2. Stage Play / Podcast Format</strong> (colon-delimited dialogue)</summary>

```text
ALICE (excited): <laugh> We actually cracked the vault code!
BOB [suspicious]: Then why is the red light still blinking?
MARCUS: Step back from the console.
```

</details>

<details>
<summary><strong>3. Final Draft XML (<code>.fdx</code>)</strong></summary>

Drop any `.fdx` screenplay export directly into the **Import Script** dialog. `parseFdxXml` extracts `Scene Heading`, `Action`, `Character`, `Parenthetical`, and `Dialogue` paragraphs while preserving character qualifiers and inline XML entities.

</details>

---

## Voice Roster & Vocal Cues

| Voice | Register | Character Profile |
| :--- | :--- | :--- |
| **Kore** | Mid-warm | Warm, articulate, grounded |
| **Charon** | Low-baritone | Deep, resonant, authoritative |
| **Puck** | Bright-tenor | Lively, expressive, nimble |
| **Fenrir** | Low-gravelly | Bold, textured, intense |
| **Zephyr** | Clear-alto | Airy, poised, conversational |

Inline vocal cues supported inside dialogue lines: `<breath>`, `<laugh>`, `<gasp>`, `|mhm|`, and `|yeah|`.

---

## Architecture & Project Layout

All Gemini SDK calls run **server-side** in Express (`server.ts`) so API keys are never exposed to the browser, while audio decoding, silence insertion, WAV framing, and MP3 encoding run locally in the browser using pure TypeScript utilities.

```text
├── server.ts                        # Express server + Vite SSR/dev middleware + Gemini API routes
├── src/
│   ├── App.tsx                      # Workspace state, Web Audio playback engine & export orchestration
│   ├── components/
│   │   ├── TopBar.tsx               # Navigation (Manuscript, Cast & Voices, Samples, Export) & Import trigger
│   │   ├── ManuscriptView.tsx       # Script editor, per-line emotions, vocal cues & active line tracking
│   │   ├── TransportPanel.tsx       # Play/Pause/Stop, waveform visualizer, speed & beat pause controls
│   │   ├── CastPanel.tsx            # Compact rail & full Cast & Voice Studio with role auditioning
│   │   ├── SamplesView.tsx          # Sample Scripts Library with excerpts & cast rosters
│   │   ├── ExportPanel.tsx          # MP3 / WAV export studio & line synthesis checklist
│   │   └── ScriptEditorModal.tsx    # Drag-and-drop file importer (.txt, .fountain, .md, .fdx) & editor
│   ├── utils/
│   │   ├── scriptParser.ts          # Screenplay, stage-play & Final Draft (.fdx) parser + unit tests
│   │   └── audioConcat.ts           # WAV PCM decoder, silence padder & MP3/WAV encoder + unit tests
│   ├── constants/voices.ts          # Voice catalog, emotion presets & vocal cue tokens
│   └── data/sampleScripts.ts        # Built-in Noir, Sci-Fi & Stage Comedy sample scripts
└── docs/images/                     # Application screenshots for documentation
```

### Server API Endpoints

- `POST /api/tts/line` — Synthesizes a single line using `gemini-3.8-flash-tts` (`v1beta`) with character `voiceName`, `persona`, and per-line `emotion` metadata, returning base64-encoded 24kHz WAV audio.
- `POST /api/script/suggest-emotions` — Analyzes dialogue lines with `gemini-4-hydrogen` structured JSON output to suggest playable 2–4 word acting directions.
- `GET /api/health` — Returns service and active TTS model status.

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20` (tested on `v22.x`)
- A **Gemini API Key** configured in `.env`

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and add your Gemini API key:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY="your-gemini-api-key"
```

### 3. Run in Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build & Run for Production

```bash
npm run build
npm start
```

### 5. Run Unit Tests & Typecheck

```bash
# TypeScript typecheck
npm run lint

# Parser, WAV/PCM concatenation & MP3 encoding unit tests
npx tsx --test src/utils/scriptParser.test.ts src/utils/audioConcat.test.ts
```

---

## License

Apache-2.0
