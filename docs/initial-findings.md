# Initial APK Findings

## Package identification

- Package: `com.oplus.wearos.watchface.compass`
- Device: OnePlus Watch 2R
- APK archive supplied for analysis: `Compass.zip`

## Relevant assets

```text
assets/
  config/com.oplus.wearos.watchface.compass.config.json
  mcu-466x466/script/main.js
  mcu-466x466/script/js_asset.js
  mcu-466x466/aod/script/main.js
  mcu-466x466/aod/script/js_asset.js
```

## Configuration

The configuration file contains four complication entries:

| ID | Provider mode | Provider ID | Change provider |
|---:|---:|---:|---|
| 1 | 23 | 143 | Yes |
| 2 | 24 | 142 | Yes |
| 3 | 3 | 144 | No |
| 4 | 3 | 146 | No |

AOD color: `#8F000000`.

## Script identifiers observed

- `Watchface()`
- `WatchfaceUpdata`
- `subwm.registerSubWindow`
- `EditWidget()`
- `Image()`
- `Label()`

These names indicate a vendor-specific scripting/runtime environment, but their exact semantics and availability to third-party faces have not yet been established.

## Evidence classification

**Confirmed from package inventory:** Separate MCU-sized and AOD script asset directories exist.

**Not yet confirmed:** That the MCU path is the same mechanism as Smart Mode; that any specific API is available to third-party apps; or that copying the assets into another package would enable Smart Mode.

## Next steps

1. Decompile DEX and inspect manifest declarations.
2. Read the complete JavaScript files and map function calls.
3. Search for host-side implementations of the script APIs in system/vendor packages.
4. Compare at least two other first-party watch faces.
5. Test behavior in normal, AOD, and Smart Mode on-device.
