# Google Cloud Text-to-Speech API (`v1beta1`) Reference

- **Revision:** `20261126`
- **Base URL:** `https://texttospeech.googleapis.com/`
- **mTLS Root URL:** `https://texttospeech.mtls.googleapis.com/`
- **Docs:** https://cloud.google.com/text-to-speech/
- **OAuth 2.0 Scope:** `https://www.googleapis.com/auth/cloud-platform` (or `key` query param for API key auth)

## Endpoints & Methods

| Method | HTTP & Path | Purpose |
| :--- | :--- | :--- |
| `texttospeech.voices.list` | `GET v1beta1/voices` | List voices (optional `languageCode` BCP-47 query param). |
| `texttospeech.text.synthesize` | `POST v1beta1/text:synthesize` | Synchronous synthesis (returns base64 `audioContent` in JSON; input limit 5000 bytes). |
| `texttospeech.projects.locations.synthesizeLongAudio` | `POST v1beta1/{+parent}:synthesizeLongAudio` | Async long-form synthesis (`parent` = `projects/*/locations/*`); writes output to `outputGcsUri` (`gs://bucket/object`). |
| `texttospeech.projects.locations.operations.list` | `GET v1beta1/{+name}/operations` | List long-running operations (`name` = `projects/*/locations/*`). |
| `texttospeech.projects.locations.operations.get` | `GET v1beta1/{+name}` | Poll status/result of a long-running operation (`name` = `projects/*/locations/*/operations/*`). |

## Core Request & Config Shapes

- **`SynthesisInput`**: Supply **either** `text` or `ssml` (not both, not neither; 5000-byte limit). Supports `markup` (Chirp 3: HD only), `multiSpeakerMarkup` (`turns` with `speaker` and `text`), `prompt` (style instructions for controllable/promptable models like Gemini-TTS), and `customPronunciations` (IPA, X-SAMPA, Japanese Yomigana, Pinyin).
- **`VoiceSelectionParams`**: Requires `languageCode` (BCP-47, e.g., `"en-AU"` or `"en-US"`). Optional fields: `name`, `modelName`, `ssmlGender` (`MALE`, `FEMALE`, `NEUTRAL`, `SSML_VOICE_GENDER_UNSPECIFIED`), `multiSpeakerVoiceConfig` (two `MultispeakerPrebuiltVoice` items with `speakerAlias` and `speakerId`), `voiceClone` (`voiceCloningKey`), and `customVoice` (`model`).
- **`AudioConfig`**: Requires `audioEncoding` (`LINEAR16`, `MP3`, `MP3_64_KBPS`, `OGG_OPUS`, `MULAW`, `ALAW`, `PCM`, `M4A`). Optional tuning: `speakingRate` (`0.25`–`2.0`, default `1.0`), `pitch` (`-20.0`–`20.0`), `volumeGainDb` (`-96.0`–`16.0`, keep `<= +10` dB), `sampleRateHertz`, and `effectsProfileId`.
- **`AdvancedVoiceOptions`**: `safetySettings` (`HARM_CATEGORY_*` + `BLOCK_*` / `OFF`, Gemini TTS), `enableTextnorm` (default enabled for Gemini TTS), and `lowLatencyJourneySynthesis` (Journey voices).
