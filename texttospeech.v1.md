# Google Cloud Text-to-Speech API (`v1`) Reference

- **Revision:** `20261126`
- **Base URL:** `https://texttospeech.googleapis.com/`
- **mTLS Root URL:** `https://texttospeech.mtls.googleapis.com/`
- **Docs:** https://cloud.google.com/text-to-speech/
- **OAuth 2.0 Scope:** `https://www.googleapis.com/auth/cloud-platform` (or `key` query param for API key auth)

## Endpoints & Methods

| Method | HTTP & Path | Purpose |
| :--- | :--- | :--- |
| `texttospeech.voices.list` | `GET v1/voices` | List supported voices (optional `languageCode` BCP-47 query param). |
| `texttospeech.text.synthesize` | `POST v1/text:synthesize` | Synchronous speech synthesis (returns base64 `audioContent` in JSON; input limit 5000 bytes). |
| `texttospeech.projects.locations.synthesizeLongAudio` | `POST v1/{+parent}:synthesizeLongAudio` | Async long-form synthesis (`parent` = `projects/*/locations/*`); writes output to `outputGcsUri` (`gs://bucket/object`). |
| `texttospeech.projects.locations.operations.list` | `GET v1/{+name}/operations` | List operations under a project location (`name` = `projects/*/locations/*`). |
| `texttospeech.projects.locations.operations.get` | `GET v1/{+name}` | Poll a project location operation (`name` = `projects/*/locations/*/operations/*`). |
| `texttospeech.operations.cancel` | `POST v1/{+name}:cancel` | Request cancellation of a long-running operation (`name` = `operations/*`). |
| `texttospeech.operations.delete` | `DELETE v1/{+name}` | Delete a long-running operation resource (`name` = `operations/*`). |

## Core Request & Config Shapes

- **`SynthesisInput`**: Provide **either** `text` or `ssml` (not both, not neither; 5000-byte limit). Supports `markup` (Chirp 3: HD), `prompt` (style/system instructions for controllable models such as Gemini-TTS), `customPronunciations` (IPA, X-SAMPA, Japanese Yomigana, Pinyin), and `multiSpeakerMarkup` (`turns` with `speaker` and `text`).
- **`VoiceSelectionParams`**: Requires `languageCode` (BCP-47 tag, e.g., `"en-AU"` or `"en-US"`). Optional fields: `name`, `modelName`, `ssmlGender` (`MALE`, `FEMALE`, `NEUTRAL`, `SSML_VOICE_GENDER_UNSPECIFIED`), `multiSpeakerVoiceConfig` (two `MultispeakerPrebuiltVoice` entries with `speakerAlias` and `speakerId`), `voiceClone` (`voiceCloningKey`), and `customVoice` (`model`).
- **`AudioConfig`**: Requires `audioEncoding` (`LINEAR16`, `MP3`, `OGG_OPUS`, `MULAW`, `ALAW`, `PCM`, `M4A`). Optional parameters: `speakingRate` (`0.25`–`2.0`, default `1.0`), `pitch` (`-20.0`–`20.0`), `volumeGainDb` (`-96.0`–`16.0`, keep `<= +10` dB), `sampleRateHertz`, and `effectsProfileId`.
- **`AdvancedVoiceOptions`**: Includes `safetySettings` (`HARM_CATEGORY_*` and `BLOCK_*` / `OFF` for Gemini TTS), `enableTextnorm` (enabled by default for Gemini TTS), and `lowLatencyJourneySynthesis` (Journey voices).
