# Feature Spec: 13 — Transcripts Menu Suite (All 8 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Transcripts/` (one `.spec.ts` file per Transcripts menu item)

## Audited Transcripts Menu Screens

| #   | Menu Item                | Route Key                | Spec File                          | POM Class                    | Verified `id`s (`getByTestId`)              | Missing IDs                                                                                       |
| --- | ------------------------ | ------------------------ | ---------------------------------- | ---------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 1   | Official Transcript      | `officialTranscript`     | `official-transcript.spec.ts`      | `OfficialTranscriptPage`     | `main-container`                            | `form`, `input[name="studentid"]`, `input[type="submit"][value=" Submit "]`                       |
| 2   | Unofficial Transcript    | `unofficialTranscript`   | `unofficial-transcript.spec.ts`    | `UnofficialTranscriptPage`   | `main-container`, `studentID`               | `form`, `input[type="submit"][value=" Submit "]`                                                  |
| 3   | Registrar Transcript     | `registrarTranscript`    | `registrar-transcript.spec.ts`     | `RegistrarTranscriptPage`    | `main-container`, `studentID`               | `form`, `input[type="submit"][value=" Submit "]`                                                  |
| 4   | General Transcript       | `generalTranscript`      | `general-transcript.spec.ts`       | `GeneralTranscriptPage`      | `main-container`, `studentID`               | `form`, `input[type="submit"][value=" Submit "]`                                                  |
| 5   | Transcript for Parents   | `transcriptForParents`   | `transcript-for-parents.spec.ts`   | `TranscriptForParentsPage`   | `main-container`, `startID`, `endID`, `all` | `form`, `select[name="batch"]`, `select[name="status"]`, `input[type="submit"][value=" Submit "]` |
| 6   | Financial Aid Transcript | `financialAidTranscript` | `financial-aid-transcript.spec.ts` | `FinancialAidTranscriptPage` | `main-container`, `studentID`               | `form`, `input[type="submit"][value=" Submit "]`                                                  |
| 7   | Transcript for Analysis  | `transcriptForAnalysis`  | `transcript-for-analysis.spec.ts`  | `TranscriptForAnalysisPage`  | `main-container`, `studentID`               | `form`, `input[type="submit"][value=" Submit "]`                                                  |
| 8   | Transcript Envelope      | `transcriptEnvelope`     | `transcript-envelope.spec.ts`      | `TranscriptEnvelopePage`     | `main-container`                            | `form`, `input[name^="printopt"]`, `input[name^="copies"]`, submit button                         |

## Missing Test-IDs Flagged for Frontend Addition

1. `/transcript/official`: `form`, `input[name="studentid"]`, and `input[type="submit"]` lack `id` / `data-testid`.
2. `/transcript/unofficial`, `/transcript/registrar`, `/transcript/general`, `/transcript/detailtranscript`, `/transcript/analysistranscript`: `form` and `input[type="submit"]` lack `id` / `data-testid`.
3. `/transcript/parenttranscript`: `form`, `select[name="batch"]`, `select[name="status"]`, and `input[type="submit"]` lack `id` / `data-testid`.
4. `/transcript/printenvelope`: `form`, row checkboxes (`printopt[*]`), copy inputs (`copies[*]`), and submit button lack `id` / `data-testid`.

## Numbered Test Scenarios

1. `@smoke` — Navigate to each Transcripts route with cached session; verify expected URL and visibility of `#main-container` (plus `#studentID` or `#startID`/`#endID`/`#all` where present).
2. `@regression` (`test.fixme`) — Submit student ID / batch filter / envelope print form (blocked on missing `id` / `data-testid` on form submit buttons and un-ID'd inputs/selects).
