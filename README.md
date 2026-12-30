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
For a weather question such as "What is the weather today?", the voice provider
should get real weather data, show the card, and explain the same data aloud.
The user does not need to say "Faceboard". If the user asks for audio only,
do not show a card.

The six display tools use the Board JSON UI skills. Use the table for
opening hours and schedules, comparison for categories, time series for
trends, process for steps, Gantt for project progress, and KPI for key
values. Get the facts first. During a Faceboard call, show the matching
card and speak the answer, not a text-only reply on Muse.ai. If the user
asks for audio only, do not show a card.
The Muse command adapter and the real device test are separate steps.

The approved Faceboard idle and speaking boards are also available as
`idleBoard` and `speakingBoard`. They keep Board JSON schema 2 animation.
The renderer stays in Faceboard. Moving the startup renderer to use these
exports is a separate Faceboard change.

The browser can import the boards from `faceboard-ui/initial-boards`. This
module has no Node.js dependencies. Keep the export and the file
`src/initial-boards.mjs` in all 1.x releases. Keep `idleBoard`,
`speakingBoard` and `initialBoardForState` compatible.

Use `speakingAvatarBoard` for a small speaking face. It has the same face
and animation as the full-screen design. It has no text or background. The
host draws it on a transparent canvas.

Use `npm test` to check all source files and the CLI. All line, branch and
function coverage must be 100%.

## Tests

```sh
npm test
FACEBOARD_BIN=/path/to/faceboard/bin/faceboard.js npm run test:integration
```

## Muse on Linux

Use the installed CLI path. First create the command JSON without changing
your device.

```sh
faceboard-ui muse_command --exec "$(command -v faceboard-ui)" > faceboard.show_kpi.json
```

Generate all six command files as a JSON map with:

```sh
faceboard-ui muse_commands --exec "$(command -v faceboard-ui)" > faceboard-commands.json
```

The map keys are the SDK command names. The owner installs each value
as a separate command-name.json file in the existing SDK commands
directory. Keep unrelated files and the existing pairing. Restart the
SDK service only when idle so it advertises the new commands.
The single-command form remains compatible with earlier installations.

When the device owner is ready, install the single KPI JSON as
`/etc/musegadget/commands.d/faceboard.show_kpi.json` and restart
the Muse Gadget service. The owner must check the actual service and account.
The command receives JSON on stdin. It shows the card and returns JSON on
stdout. The SDK runs the command without a shell.

See the [Muse Gadget SDK Linux guide](https://github.com/meta/muse-gadget-sdk/blob/main/linux/README.md#add-your-own-commands).
