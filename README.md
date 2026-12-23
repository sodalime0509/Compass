# OnePlus Watch 2R Compass Watch Face Research

This repository documents technical research into the OnePlus Watch 2R first-party Compass watch face, with a focus on understanding its rendering paths and vendor integrations.

## Objective

Determine how the first-party Compass face is structured, identify the interfaces it uses, and investigate whether third-party watch faces can support the OnePlus Watch 2R's proprietary Smart Mode.

## Initial findings

The extracted package is identified as:

- Package: `com.oplus.wearos.watchface.compass`
- Display asset directory: `assets/mcu-466x466/`
- Main script: `assets/mcu-466x466/script/main.js`
- AOD script: `assets/mcu-466x466/aod/script/main.js`
- Configuration: `assets/config/com.oplus.wearos.watchface.compass.config.json`

The configuration defines four complication entries. The package also contains JavaScript references including `Watchface()`, `WatchfaceUpdata`, `subwm.registerSubWindow`, `EditWidget()`, `Image()`, and `Label()`.

**Important:** The existence of an `mcu-466x466` asset path and a separate AOD path does not, by itself, prove that the MCU renderer is the proprietary Smart Mode. That relationship must be established through further static and runtime investigation.

## Research approach

1. Inspect the APK manifest, resources, DEX code, and embedded scripts.
2. Trace the JavaScript host APIs and native service interfaces.
3. Compare the Compass package with other first-party OnePlus watch-face packages.
4. Observe face behavior in normal, ambient/AOD, and Smart Mode states.
5. Separate confirmed findings from hypotheses and device-specific observations.

## Handling proprietary material

Do not commit the original APK, extracted proprietary assets, or decompiled vendor source to this public repository unless redistribution is explicitly authorized. Keep such material locally and publish only original analysis and permitted technical notes.

## Status

Initial package inventory and configuration inspection completed. Runtime Smart Mode compatibility remains unverified.
