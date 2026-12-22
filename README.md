# npx offmute 🎙️

<div align="center">

[![NPM version](https://img.shields.io/npm/v/offmute.svg)](https://www.npmjs.com/package/offmute)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

**Intelligent meeting transcription and analysis using Google's Gemini models**

[Features](#-features) • [Quick Start](#-quick-start) • [Installation](#-installation) • [Usage](#-usage) • [Advanced](#-advanced-usage) • [How It Works](#-how-it-works)

</div>

## 🐸 offmute has a successor: offmute-v2

In [offmute-v2](https://github.com/SouthBridgeAI/offmute-v2), Gemini still does the listening, and a speech recognizer now keeps the clock: every turn is timed to the word, each voice keeps one label for the whole recording, and a second model checks every name before it's written down. Trying it is one command:

```bash
npx offmute-v2 meeting.mp4
```

What changed, side by side:

| | offmute | offmute-v2 |
| --- | --- | --- |
| **Timing** | Lines like `~[Name]~: text`, with no timestamps | `[mm:ss]` on every turn, word-accurate subtitles, and each word's time in the JSON, on a speech recognizer's clock (AssemblyAI by default; ElevenLabs Scribe or Whisper on Groq also work) |
| **Who's speaking** | Gemini labels each 10-minute chunk, seeing the last 20 lines of the one before | Each voice keeps one label across the whole recording, and an interjection folded into someone else's turn is split out at the word |
| **Names** | Named by Gemini when it can tell | Two models name the speakers separately and must agree, or quote the line where the name is said. A voice nobody names stays "Speaker A", and in a terminal offmute asks you who it is; `offmute-v2 rename` fixes a name later without a re-run |
| **A chunk that fails** | After three tries, `[Transcription error for chunk N]` in the transcript | Each chunk is checked against what the recognizer heard; one that comes back short is transcribed again in halves, and anything still missing is filled in from the recognizer |
| **Tone and notes** | Emotions, tone and pauses written into the text | Tone where the delivery says something, like _(joking)_ or _(hesitant)_, plus `[laughs]`, `[trails off]`, `[typing]` and `[door closes]` where they happen, and silences of 5 seconds or more measured from the clock; `--no-notes` for the words alone |
| **Formats** | A Markdown transcript | Markdown, SRT subtitles, a one-file HTML page to share, plain text, and JSON |
| **Report** | `--report`: a one-page report, written section by section | `--summary`: the TL;DR, decisions, action items, where each person stood, and open questions |
| **Cost** | Not shown | An estimate before anything is spent and an itemized receipt after (about $0.40–0.80 for a 30-minute meeting on the default model); `offmute-v2 stats` keeps the running total |
| **Stopping halfway** | A re-run starts from the beginning | Stop any time: the same command carries on from what finished and pays for nothing twice. Another format from a finished run takes about 2 seconds and costs nothing |
| **New recordings** | — | `offmute-v2 watch ~/Recordings` transcribes each recording as it lands, never does one twice, and sends a notification when each transcript is ready |
| **Privacy** | Uploaded audio deleted after each call | Zero storage, on by default: every Gemini request asks Google to keep nothing, uploads are deleted as each call returns, and AssemblyAI's copy of the transcript is deleted once offmute has its own |
| **Models** | Gemini 2.5 Pro by default; Flash, Flash Lite and Gemini 3 previews | Gemini 4 Hydrogen by default, `--pro` for Gemini 4 Argon, or any Gemini model by name; naming and summaries on DeepSeek, Gemini, GLM, Kimi, GPT or Claude |
| **In your code** | `generateDescription`, `generateTranscription`, `generateReport` | One `transcribe()` call with progress events, every stage exported on its own, and a browser build at `offmute-v2/browser` |
| **Setup** | Checks for ffmpeg and a Gemini key | `offmute-v2 doctor` checks ffmpeg, your keys and each provider live; `offmute-v2 models` shows what your keys unlock |

Switching over:

- **Keys:** `GEMINI_API_KEY` as before, plus one for the clock: `ASSEMBLYAI_API_KEY` (about $0.15 an hour of audio), or `GROQ_API_KEY` with `--timestamped whisper-groq` for free Whisper timing. Without one, the default run stops and says which to add.
- **Node 20 or later** (offmute ran on 14).
- **`-i` means something else:** it now picks the cache folder, so `-i "Focus on action items"` would keep the cache in a folder of that name and send no instructions. Write `--instructions "Focus on action items"`.
- **Other flags:** `--report` is now `--summary`; `--model` takes a Gemini model id rather than `pro` or `flash`; chunk length is in seconds (`--chunk-seconds 1200` for `-ac 20`); screenshots are `--screenshots 8`; and every run is cached, so there's no `-s`.
- **Output:** the transcript is `meeting.md` next to the recording, where offmute wrote `meeting_transcription.md`.

The original offmute README follows.

---

## 🚀 Features

- 🎯 **Transcription & Diarization**: Convert audio/video content to text while identifying different speakers
- 🎭 **Smart Speaker Identification**: Attempts to identify speakers by name and role when possible
- 📊 **Meeting Reports**: Generates structured reports with key points, action items, and participant profiles
- 🎬 **Video Analysis**: Extracts and analyzes visual information from video meetings, understand when demos are being displayed
- ⚡ **Multiple Processing Tiers**: From budget-friendly to premium processing options
- 🔄 **Robust Processing**: Handles long meetings with automatic chunking and proper cleanup
- 📁 **Flexible Output**: Markdown-formatted transcripts and reports with optional intermediate outputs
- 🔍 **Real-time Progress**: View transcription and report generation progress in real-time
- 🎯 **Custom Instructions**: Add your own context or instructions to guide the AI processing
- 🧹 **Clean Filesystem**: Temporary files are managed cleanly without cluttering your directories

## 🏃 Quick Start

Want to test a recording without Node, `ffmpeg`, or a Gemini key? [Run offmute online to get a speaker-labeled transcript and report](https://socialistic.ai/en/skill/offmute-899a3b?utm_source=github&utm_medium=readme&utm_campaign=20261209-audio-transcription&utm_content=hyperlink) (active work has moved to [offmute-v2](https://github.com/SouthBridgeAI/offmute-v2); keep browser runs to a single clip and use the CLI below for multi-hour batches or custom flags).

```bash
# Set your Gemini API key
export GEMINI_API_KEY=your_key_here

# Run on a meeting recording (uses Gemini 2.5 Pro by default)
npx offmute path/to/your/meeting.mp4

# Use Flash model for faster processing
npx offmute path/to/your/meeting.mp4 --model flash
```

## 📦 Installation

### As a CLI Tool

```bash
npx offmute <Meeting_Location> <options>
```

### As a Package

```bash
npm install offmute
```

## Get Help

```
npx offmute --help
```

`bunx` or `bun` works faster if you have it!

## 💻 Usage

### Command Line Interface

```bash
npx offmute <input-file> [options]
```

Options:

- `-m, --model <model>`: Model selection (pro, flash, flash-lite) [default: "pro"]
- `-t, --tier <tier>`: [DEPRECATED] Processing tier (first, business, economy, budget, experimental) - use --model instead
- `-s, --save-intermediates`: Save intermediate processing files
- `-id, --intermediates-dir <path>`: Custom directory for intermediate output
- `-sc, --screenshot-count <number>`: Number of screenshots to extract for video [default: 4]
- `-ac, --audio-chunk-minutes <number>`: Length of audio chunks in minutes [default: 10]
- `-r, --report`: Generate a structured meeting report
- `-rd, --reports-dir <path>`: Custom directory for report output
- `-i, --instructions <text>`: Custom context or instructions to include in AI prompts

### Model Selection

#### New Simple Model Options (Recommended)
- **Pro** (`pro`): Uses Gemini 2.5 Pro for all operations - highest quality
- **Flash** (`flash`): Uses Gemini 2.5 Flash for all operations - balanced performance
- **Flash Lite** (`flash-lite`): Uses Gemini 2.5 Flash Lite for all operations - fastest and most economical

#### Legacy Processing Tiers (Deprecated but still supported)
- **First Tier** (`first`): Uses Gemini 2.0 Pro models for all operations
- **Business Tier** (`business`): Gemini 2.0 Pro for description and report, Gemini 2.0 Flash for transcription
- **Economy Tier** (`economy`): Gemini 2.0 Flash models for all operations
- **Budget Tier** (`budget`): Gemini 2.0 Flash for description, Gemini 2.0 Flash Lite for transcription and report
- **Experimental Tier** (`experimental`): Uses the cutting-edge Gemini 2.5 Pro Preview model for all operations
- **Experimental Budget Tier** (`experimentalBudget`): Uses the cutting-edge Gemini 2.5 Flash Preview model for all operations

### As a Module

```typescript
import {
  generateDescription,
  generateTranscription,
  generateReport,
} from "offmute";

// Generate description and transcription
const description = await generateDescription(inputFile, {
  screenshotModel: "gemini-2.5-pro",
  audioModel: "gemini-2.5-pro",
  mergeModel: "gemini-2.5-pro",
  showProgress: true,
  userInstructions: "Focus on technical content and action items",
});

const transcription = await generateTranscription(inputFile, description, {
  transcriptionModel: "gemini-2.5-pro",
  showProgress: true,
  userInstructions: "Add emotions and tone information for each speaker",
});

// Generate a structured report
const report = await generateReport(
  description.finalDescription,
  transcription.chunkTranscriptions.join("\n\n"),
  {
    model: "gemini-2.5-pro",
    reportName: "meeting_summary",
    showProgress: true,
    userInstructions: "Highlight all action items with bullet points",
  }
);
```

## 🔧 Advanced Usage

### Intermediate Files and Directories

By default, offmute uses a system temporary directory to store intermediate files and cleans them up when processing completes. If you want to save these files:

```bash
# Save intermediates in a hidden .offmute_[filename] directory
npx offmute meeting.mp4 --save-intermediates

# Save intermediates in a custom directory
npx offmute meeting.mp4 --save-intermediates --intermediates-dir ./processing_files
```

When saved, intermediate files are organized in a clean structure:

```
.offmute_meeting/
├── screenshots/          # Video screenshots
├── audio/                # Processed audio chunks
├── transcription/        # Per-chunk transcriptions
└── report/               # Report generation data
```

### Custom Instructions

You can provide custom instructions to the AI models to focus on specific aspects:

```bash
# Use Flash model for faster processing
npx offmute meeting.mp4 --model flash

# Use Flash Lite for the most economical option
npx offmute long_conference.mp4 --model flash-lite

# Focus on technical details with Pro model (default)
npx offmute technical_meeting.mp4 -i "Focus on technical terminology and highlight all action items"

# Improve speaker emotion detection with Flash model
npx offmute interview.mp4 --model flash -i "Pay special attention to emotional tone and hesitations"
```

### Real-time Progress Tracking

Offmute now creates output files early in the process and updates them incrementally, allowing you to:

1. See transcription progress in real-time
2. Monitor report generation section by section
3. Check partial results even for long-running processes

### Model Selection Examples

```bash
# Use Pro model for highest quality (default)
npx offmute important_meeting.mp4

# Use Flash model for balanced performance
npx offmute team_standup.mp4 --model flash

# Use Flash Lite for quick and economical processing
npx offmute daily_brief.mp4 --model flash-lite

# Combine with custom instructions for best results
npx offmute strategic_call.mp4 --model pro -i "Focus on financial projections and strategic initiatives"
```

The Gemini 2.5 models support expanded token output capabilities, allowing for more detailed and comprehensive results, especially for longer meetings or when generating complex reports.

### Custom Chunk Sizes

Adjust processing for different content types:

```bash
# Longer chunks for presentations
offmute presentation.mp4 -ac 20

# More screenshots for visual-heavy content
offmute workshop.mp4 -sc 8
```

## ⚙️ How It Works

offmute uses a multi-stage pipeline:

1. **Content Analysis**

   - Extracts screenshots from videos at key moments
   - Chunks audio into processable segments
   - Generates initial descriptions of visual and audio content

2. **Transcription & Diarization**

   - Processes audio chunks with context awareness
   - Identifies and labels speakers
   - Maintains conversation flow across chunks
   - Shows real-time progress in the output file

3. **Report Generation (Spreadfill)**
   - Uses a unique "Spreadfill" technique:
     1. Generates report structure with section headings
     2. Fills each section independently using full context
     3. Ensures coherent narrative while maintaining detailed coverage
   - Updates report file in real-time as sections are completed

### Metadata Management

Offmute now includes accurate file metadata in outputs:

- File creation and modification dates
- Processing timestamp
- File size and path information
- Custom instructions (when provided)

This provides reliable context without AI guessing incorrect meeting dates/times.

### Spreadfill Technique

The Spreadfill approach helps maintain consistency while allowing detailed analysis:

```typescript
// 1. Generate structure
const structure = await generateHeadings(description, transcript);

// 2. Fill sections independently
const sections = await Promise.all(
  structure.sections.map((section) => generateSection(section, fullContext))
);

// 3. Combine into coherent report
const report = combineResults(sections);
```

## 🛠️ Requirements

- Node.js 14 or later
- ffmpeg installed on your system
- Google Gemini API key

## Contributing

You can start in `TODO.md` to help with things I'm thinking about, or you can steel yourself and check out `PROBLEMS.md`.

Created by [Hrishi Olickel](https://twitter.com/hrishioa) • Support offmute by starring our [GitHub repository](https://github.com/southbridgeai/offmute)
