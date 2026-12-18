# CineFlow Studio

A lightweight, local-first film production planner for independent filmmakers and AI-video creators. CineFlow Studio is an initial working prototype; it is not a rendering engine, editing suite or AI service.

## Features

- Plan shots with camera framing, lens, movement, duration, aspect ratio, lighting and performance.
- Track each shot from Planned to Approved, duplicate shots and calculate planned runtime.
- Save continuity records for cast, costumes, props and locations; include locked descriptions in the prompt generator.
- Generate and copy a structured video prompt without an API key.
- Track production expenses, estimates and actuals in INR, USD, EUR or GBP.
- Export and import project JSON. Data stays in the browser's local storage by default.

## Run locally

No installation or third-party JavaScript dependencies are required.

1. Clone or download the repository.
2. In the project directory, run `python3 -m http.server 8000`.
3. Open `http://localhost:8000` in a modern browser.

Alternatively, open the bundled `standalone.html` directly. Some browsers restrict local-file storage and clipboard access; use the local server if needed. Export your project frequently.

## Example workflow

Create a shot, add your subject and location, select camera framing, set the duration, and enter the action. Add a continuity record in the Continuity tab and lock it if needed. Return to the shot and copy its generated prompt into your preferred video tool. Track rendering expenses in the Budget tab.

## Development and tests

Run `npm test` using Node.js 20 or later. The core test suite covers totals, prompt generation, malformed imports and duration formatting. Run `python3 build_standalone.py` after editing the source modules to refresh the standalone build.

## Privacy and limitations

- No network requests, account login, analytics, AI API, or cloud sync.
- Browser storage can be cleared by the browser or user. Export backups.
- Imported JSON replaces your current project after confirmation.
- Reference file names and URLs are stored as text; no images or videos are uploaded.
- Locked notes are included in every generated shot prompt. Remove irrelevant locked notes or use shot-specific continuity notes.
- One project per browser storage instance; export and import to switch projects.
- No user adoption or production readiness is claimed. This is version 0.1.0.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Feedback, reproducible bug reports, accessibility improvements and practical filmmaker workflow suggestions are welcome. Please do not submit confidential film assets or private data.

## License

MIT. See [LICENSE](LICENSE).
