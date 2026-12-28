# Faceboard UI

UI tools for Faceboard. The tools build Board JSON from data.
Faceboard draws the result. This package does not run a voice model.

## Use

Use Node.js 24 or later.

```sh
npm install faceboard-ui
npx faceboard serve
```

Send a test card from another terminal. This example is fake weather data.

```sh
echo '{"title":"Sample weather","primary":{"label":"Temperature","value":18,"unit":"℃","icon":"sun"},"secondary":[{"label":"Rain chance","value":10,"unit":"%"}]}' | npx faceboard-ui show_kpi
```

`faceboard-ui tools` lists the tools and input format.
A voice provider can register these tools. The voice provider gets the facts
and speaks. Faceboard UI builds the screen. It calls the local Faceboard server.

The Muse command adapter and the real device test are separate steps.

The approved Faceboard idle and speaking boards are also available as
`idleBoard` and `speakingBoard`. They keep Board JSON schema 2 animation.
The renderer stays in Faceboard. Moving the startup renderer to use these
exports is a separate Faceboard change.

## Tests

```sh
npm test
FACEBOARD_BIN=/path/to/faceboard/bin/faceboard.js npm run test:integration
```
