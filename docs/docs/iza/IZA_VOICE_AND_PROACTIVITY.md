docs/iza/IZA_VOICE_AND_PROACTIVITY.md

Contains: IZA VOICE & MANNERS, IZA NATURAL VOICE & CONVERSATION ENGINE, recent_voice_patterns tracking, IZA PROACTIVE INTERACTION ENGINE, Dynamic Greeting Engine (interaction_energy, memory_depth), Background Task Voice Policy, and the Internal-to-Spoken Relationship Language translation layer.

docs/iza/IZA_MEMORY_CONSENT_PROTOCOL.md

Contains: IZA MEMORY CONFIDENCE & CONSENT PROTOCOL, Core Memory Laws (MEM-CORE-001 to 005), the 5 Memory-State Enums (confidence, consent, sensitivity, temporal, lifecycle), Ingestion rules (MEM-INGEST-001 to 004), authoriseMemoryUse() TypeScript logic, Prompt-Construction rules (MEM-PROMPT-001), the 20 Consent Edge Cases, and the 15 Automated Policy Tests (TEST-MEM-001 to 015).

docs/iza/IZA_AGENT_ARCHITECTURE.md

Contains: The Universal Agent Folder Standard (00_IDENTITY through 13_EVOLUTION), agent.json manifest schema, Semantic Versioning & Migration rules, the Lifetime Memory Boundary (Zones 0–4 + Forgotten), Lifetime Rules (LIFE-001 to 012), and the Three Speeds + IZA Intent/Commitment model.

schema.sql (Already exists in your repo root!)

Contains: Append the PostgreSQL/Supabase enums and tables (core.memory, core.memory_consent_policy, core.memory_provenance, core.memory_revision, core.memory_consent_event) plus the Row-Level Security (RLS) policies directly into your existing schema.sql so all database definitions stay in one place.
