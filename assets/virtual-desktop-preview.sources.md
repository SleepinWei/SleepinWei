# Virtual Desktop preview sources

Profile update: 2026-11-02. Screenshot captured: 2026-10-30.

## Screenshot

- File: `virtual-desktop-native-preview-20261030.png`.
- Source: the successful Bilibili coordinate-input and direct-typing probe in the Virtual Desktop project.
- Content: the local CanvasKit viewer displaying native drawing records from Bilibili's homepage after human takeover and direct input (`vd probe`).
- Processing: copied unchanged from the recorded test capture; no generated imagery, retouching, or substituted page content.
- Size: 762,475 bytes.
- SHA-256: `ebaafe424ff910a400893b4c45138558cab19c836ff8a2465065a7321be85200`.

## Evidence and scope

- [Native image and input evidence](https://github.com/SleepinWei/virtual-desktop/blob/main/docs/chromium-native-images-2026-10-30.json)
- [Native image transport and input implementation](https://github.com/SleepinWei/virtual-desktop/blob/main/docs/NATIVE_IMAGES.md)
- [Bilibili homepage/search URL verification](https://github.com/SleepinWei/virtual-desktop/blob/main/docs/chromium-native-urls-2026-10-30.json)
- [Performance measurements, controls, and limitations](https://github.com/SleepinWei/virtual-desktop/blob/main/docs/PERFORMANCE_COMPARISON.md)

Bilibili uses a static-image first-frame policy. The preview demonstrates native replay and real input; it does not certify strict text/pixel equivalence, complete animation or video, arbitrary websites, or complete server-raster bypass. The performance figures in the profile are from a separate controlled fixture benchmark, not from this screenshot or a qualified Bilibili comparison.
