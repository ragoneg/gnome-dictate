# Changes Made to Dictate Extension

## GNOME 51 compatibility

- Added GNOME 51 to the supported Shell versions. Verified the extension can be enabled, disabled, and re-enabled in an isolated GNOME Shell 51.1 session. Audio capture and transcription were not tested as part of this check.

## 2026-09-12 — Fixed Empty Result with Qwen-Audio-3.0 / Fun-ASR Batch Models (extension.js)

Batch transcription with the new-generation Alibaba models returned "No speech detected". Root cause confirmed with live API tests (using the configured key, never printed): the models require `parameters.format` and answer with a different response shape.

- **`format: 'wav'` is now always sent** — required by `qwen-audio-3.0-asr-flash` / `fun-asr-flash` (HTTP 400 `UNSUPPORTED_FORMAT: "format is empty"` without it), tolerated by `qwen3-asr-flash`
- **Language routing per family**: `qwen-audio-3.0*` / `fun-asr*` take `language_hints: [lang]`, qwen3-asr keeps `asr_options.language`
- **Response parser handles both shapes**: qwen3 → `output.choices[0].message.content[0].text`, new family → `output.output.sentence.text` (single accumulated sentence even for multi-sentence audio)
- **Real API errors are no longer swallowed**: top-level `{code, message}` error bodies (like the 400 above) now surface as a notification instead of resolving to an empty string

Verified live: `qwen3-asr-flash`, `qwen-audio-3.0-asr-flash` and `fun-asr-flash-2026-06-15` all return 200 + extracted text with the patched request (language=it).

## 2026-09-12 — Readable Model Names in Dropdown (defaults.js)

Model names in the preferences dropdown were being ellipsized ("Qwen3-ASR-Flash (Fe…") because the display names were too long for the combo row popup.

- **Shortened display names** (IDs and descriptions keep the full names): e.g. "Qwen3-ASR-Flash (Feb 2026)" → "Qwen3-ASR (Feb 2026)", "Qwen-Audio-3.0-ASR-Flash-Streaming" → "Qwen-Audio-3.0 Realtime", "GPT-4o Transcribe Diarize" → "GPT-4o Diarize". Longest name is now 23 characters
- **`mergeProviders` now takes catalog metadata (names, prices, capabilities, protocols) from the defaults** instead of letting stale values saved in GSettings override them, so catalog renames propagate to existing installs. Custom models are still preserved
- **Deprecated models are now dropped on merge** (`paraformer-*`, `qwen3-asr-flash-filetrans`, `qwen3-asr-flash-realtime-2025-10-27`): they were legacy or built on APIs the extension cannot drive and only cluttered the list

## 2026-09-12 — DashScope Inference Protocol Support (extension.js, defaults.js, prefs.js)

Adds a second real-time code path so the extension can drive models on the DashScope `/api-ws/v1/inference` endpoint (task-based protocol), not just the OpenAI-compatible `/api-ws/v1/realtime` one.

- **extension.js**: protocol selection via `realtimeProtocol` model field (`'inference'` vs default `'realtime'`); new `_onInferenceWebSocketConnected` / `_handleInferenceMessage` / `_finishInferenceTask` implementing the `run-task` → `task-started` → binary PCM streaming → `result-generated` → `finish-task` lifecycle; audio reads start only after `task-started`; endpoint helper `_getInferenceEndpoint` (dashscope / dashscope-intl); connection test made protocol-aware
- **defaults.js**: added `qwen-audio-3.0-asr-flash-streaming` (flagship real-time, ¥1.2/h Beijing) with `realtimeProtocol: 'inference'`
- **prefs.js**: model editor exposes a "Real-time protocol" dropdown (OpenAI-compatible / DashScope inference)
- Verified `https://dashscope.aliyuncs.com/api-ws/v1/inference` exists (401 with invalid key, not 404); live audio session still to be tested with a real API key

## 2026-09-12 — Updated Transcription Model Catalog (defaults.js)

Researched the current model offerings from OpenAI and Alibaba Cloud and refreshed the default model list.

### OpenAI
- **Added `gpt-transcribe`** (July 2026, $0.27/h): new flagship batch model, ~52% lower error rate than whisper-1; now the recommended default
- **Added `gpt-live-transcribe`** (July 2026, $1.02/h): low-latency live transcription via Realtime transcription sessions
- **Kept** `gpt-4o-transcribe` / `gpt-4o-mini-transcribe` / `gpt-4o-transcribe-diarize` (previous generation, still served) and `gpt-realtime-whisper` / `whisper-1`
- Corrected descriptions to reflect the July 2026 lineup

### Alibaba Cloud
- **Added `qwen-audio-3.0-asr-flash`** (2026, ¥0.8/h): newest-generation batch ASR, 30+ languages and 16 Chinese dialects, hot-word/context support
- **Added `fun-asr-flash-2026-06-15`** (¥0.78/h): cheapest batch option, 30+ languages
- **Updated** `qwen3-asr-flash` and `qwen3-asr-flash-realtime` descriptions: stable aliases now point to the 2026-02-10 snapshots
- **Corrected realtime pricing** from ¥1.5/h to ¥1.2/h (0.00033 元/s, Beijing)
- **Removed from defaults**: `paraformer-*` (legacy, Alibaba advises migration), `qwen3-asr-flash-filetrans` (async task API, incompatible with the extension's batch path), and `qwen3-asr-flash-realtime-2025-10-27` (superseded snapshot)
- Note: `qwen-audio-3.0-asr-flash-streaming` and `fun-asr-realtime` were **not** added because they require the DashScope `/api-ws/v1/inference` (AOQ/task) protocol, which the extension's OpenAI-compatible realtime endpoint does not speak

Existing users keep their saved/custom models and API keys thanks to `mergeProviders()`.

## Summary
This update focuses on UI polish and text input performance optimizations. Fixed startup errors, improved visual feedback with icon color changes, and dramatically accelerated text typing speed by switching to clipboard-based paste method.

## Key Fixes & Improvements

### 1. Fixed Startup Error (extension.js)
- **Problem**: `_addRecordingStyles()` was called in `enable()` but the method was undefined, causing extension to fail on startup
- **Solution**: Removed the undefined `_addRecordingStyles()` call from the `enable()` method
- **Result**: Extension now starts correctly without errors

### 2. Removed Redundant Notification (extension.js)
- **Change**: Removed the "Recording..." transient notification from `_startRecording()`
- **Rationale**: The red microphone icon in the panel provides sufficient visual feedback that recording is active
- **Result**: Cleaner UX without unnecessary notification spam

### 3. Visual Feedback Enhancement (extension.js)
Added dynamic icon color changes to indicate state:
- **Recording State**: Icon turns **red (#e74c3c)** while recording is active
- **Completion State**: Icon turns **green (#2ecc71)** for 2 seconds when transcription completes
- **Idle State**: Returns to default color when not recording
- **Implementation**: Uses inline CSS styling via `_setIconColor(color)` method

### 4. Instant Text Input Optimization (extension.js)
Dramatically improved text typing speed by switching from character-by-character to clipboard+paste method:

#### Previous Method (Slow)
- **ydotool**: Typed each character individually with `--delay 1` (1ms between keys)
- **xdotool**: Typed each character with default delays
- **Result**: Long texts took noticeable time to appear

#### New Method (Instantaneous)
- **ydotool**: 
  1. Copy text to clipboard using `wl-copy` (Wayland) or `xclip` (X11)
  2. Simulate Ctrl+V paste with keycodes (`29:1 47:1 47:0 29:0`)
  - **Result**: Entire text appears instantly as a paste operation
  
- **xdotool**:
  1. Copy text to clipboard using `xclip`
  2. Simulate Ctrl+V paste (`key ctrl+v`)
  - **Result**: Instant paste on X11

#### Implementation Details
- **New Methods**:
  - `_copyToClipboard(text)`: Uses Gio.Subprocess to pipe text to clipboard tools
  - `_pasteWithYdotool(text, toolPath)`: Clipboard copy + ydotool Ctrl+V
  - `_pasteWithClipboard(text, toolPath, tool)`: Clipboard copy + xdotool Ctrl+V
  - `_setIconColor(color)`: Applies CSS color to the panel icon

#### Dependencies
New clipboard tools required:
```bash
# Wayland users
sudo apt install wl-clipboard

# X11 users  
sudo apt install xclip
```

### 5. Typing Tool Selection Logic (extension.js)
Updated `_typeText()` method to use the optimal strategy for each tool:
- **ydotool**: Uses clipboard+paste method (instant)
- **xdotool**: Uses clipboard+paste method (instant)
- **wtype**: Still uses direct character typing (wtype doesn't support key combinations)

## How to Use

### Visual Feedback
1. Press Super+Alt+D (or your configured shortcut) to start recording
2. The microphone icon turns **red** to indicate recording
3. Speak your text
4. Press Super+Alt+D again to stop
5. The icon turns **green** for 2 seconds when text is inserted
6. Text appears instantly in your active application

### Installing Clipboard Tools
For the instant typing to work, install the appropriate tool for your display server:

```bash
# Check if you're on Wayland or X11
echo $WAYLAND_DISPLAY  # If set, you're on Wayland
echo $DISPLAY          # If set, you're on X11

# Install for Wayland
sudo apt install wl-clipboard

# Install for X11
sudo apt install xclip
```

## Technical Details

### Clipboard Workflow
1. Text is transcribed from audio
2. `_typeText(text)` is called with the transcribed text
3. Text is copied to system clipboard using CLI tools (wl-copy/xclip)
4. After 100ms delay (to ensure clipboard is set), Ctrl+V is simulated
5. Text appears instantly at cursor position

### Error Handling
- If clipboard tool is not installed, falls back to clipboard-only mode
- If ydotoold daemon is not running, shows notification suggesting to start it
- Logs detailed error messages for debugging

## Migration Notes

### No Breaking Changes
- All existing settings are preserved
- Default behavior remains the same (auto-detect typing tools)
- New clipboard method is automatic if tools are installed

### Performance Improvement
Users will notice:
- Much faster text insertion (instant paste vs character-by-character)
- Better visual feedback during recording
- Cleaner notification experience
