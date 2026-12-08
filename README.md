# Xumu woodcarving studio for DeepSeek Harness

A DSH plugin that adds **Xumu** to the left sidebar and opens the 3D
woodcarving studio in the main panel.

![Xumu woodcarving studio](docs/preview.png)

## Install

```sh
dsh plugin --profile <profile> add dsh-plugin-xumu
```

Or install the local checkout:

```sh
dsh plugin --profile <profile> add /absolute/path/to/xumu-dsh-plugin
```

Restart or refresh DSH if the sidebar entry is not shown yet. The plugin uses
the Host's `webServer` service to serve the game under `/xumu-game/`.

## Use

1. Open the **Xumu** entry in the DSH left sidebar.
2. Carve the stump in the main panel.
3. Use the in-game tabs for the frog, crane, and gorilla commissions or free play.

## Package contents

- `index.js` — Host plugin and the `/xumu-game` static route.
- `client.js` — Client plugin: sidebar entry and keyed main panel.
- `game/` — prebuilt Vite web game, including models and audio.
- `locale/` — DSH Plugin Manager metadata (English and Chinese).
- `icon.svg` — DSH plugin icon.
- `assets/icon-180.png` — 180×180 marketplace card icon.

## Development

The game source lives in
[tayron0605/woodcarving-](https://github.com/tayron0605/woodcarving-). Build the
web assets there with `npm run build:dsh`, then copy `dsh-plugin/game/` into this
package and test from a local plugin install.

## License

MIT. See [LICENSE](LICENSE).
