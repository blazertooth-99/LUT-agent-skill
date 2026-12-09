---
name: creative-lut-rec709
description: Generate new creative look .cube 3D LUTs for DaVinci Resolve that sit after a CST Out to Rec.709 / sRGB. Builds film emulations (Kodachrome, Portra, Fuji sims), stylised looks (teal-orange, moody, matte, pastel) and multiple strength/flavour variants per look, then validates them and renders preview sheets. Use when the user wants a new LUT look, a LUT pack, a film emulation LUT, or variations of an existing look for Rec.709 output.
argument-hint: [look-id] [output-dir]
---

# Creative LUT Generator (Rec.709 / sRGB, after CST Out)

Focused extract of the `color-grade` skill. It keeps only what is needed to **create new
look LUTs**. Frame analysis, shot matching, log detection, video export and correction
fitting were removed.

## Where the LUT sits

```
Camera Log -> [CST: Log to Rec.709 Gamma 2.4 or sRGB] -> [Creative Look LUT] -> Output
                                                         ^ every LUT made here
```

- Input and output are **display-referred** Rec.709 / sRGB, range 0..1.
- Never apply to log footage. A look LUT on log looks flat and wrong; that is a missing CST.
- Rec.709 and sRGB share primaries. The LUTs are authored for Gamma 2.4 (BT.1886) and work
  on sRGB with a negligible tone difference.

**Resolve setup:** Colour Science DaVinci YRGB, Timeline Rec.709 Gamma 2.4,
Project Settings > Color Management > 3D LUT interpolation = Tetrahedral.
Node chain: `Node 1 CST Out` -> `Node 2 primaries/balance` -> `Node 3 look LUT`.
Right-click node > LUTs > pick the file. Dial the amount with **Key > Key Output Gain**.

## Quick start

```bash
# Build every look (33-point cubes, preview sheets, validation)
node scripts/build-pack.mjs --out LUT_Pack_Rec709

# Build one look only
node scripts/build-pack.mjs --out LUT_Pack_Rec709 --only 03_Portra_400

# Skip previews (no sharp needed), or change grid size
node scripts/build-pack.mjs --out out --size 65 --no-previews
```

Requirements: Node 18+. `sharp` is optional and only used for preview PNGs.

## Files

| File | Role |
|---|---|
| `scripts/lut-engine.mjs` | Colour ops, `.cube` writer, `.cube` parser/sampler |
| `scripts/looks.mjs` | Look recipes and variants (config only, no engine code) |
| `scripts/build-pack.mjs` | Writes folders, LUTs, per-look README, previews, `_validation.json` |

## Tone model (kept from color-grade v2)

- **Light-like ops run in linear light**: `exposure` and `wb` decode with BT.1886 (gamma 2.4),
  apply gains, re-encode. Positive gains use a shoulder `x*g / (1 + x*(g-1))` so white stays
  at 1.0 instead of clipping per channel and skewing hue.
- **Luma ops keep chroma**: `lumaCurve` and `contrast mode:'luma'` move Rec.709 luma and add the
  same offset to R, G, B, so hue and saturation do not drift.
- **Hue / saturation ops run in HSV / luma-chroma**, where perceptual behaviour is wanted.
- **Every op takes a strength `k`** that interpolates its *parameters* from neutral (0) to
  authored (1). Variants scale parameters, they do not blend the result against the original.

## Op reference

| Op | Params | Use |
|---|---|---|
| `exposure` | `stops` | Overall brightness in linear light |
| `wb` | `temp` (+warm), `tint` (+magenta) | White balance in linear light, luma-normalised |
| `cdl` | `slope[3] offset[3] power[3] sat` | ASC CDL, Resolve-compatible maths |
| `lgg` | `lift[3] gamma[3] gain[3]` (offsets from neutral) | Lift / gamma / gain wheels |
| `curve` | `m r g b` point lists | Custom curves (monotone cubic spline), cross-process |
| `lumaCurve` | `pts` | Tone curve on luma only |
| `contrast` | `amount pivot mode('rgb'/'luma')` | Smooth S-curve, slope `1+amount` at pivot |
| `matte` | `black white soft` | Faded blacks / dulled whites, mids untouched |
| `splitTone` | `sh{hue,sat} mid{hue,sat} hi{hue,sat}` | Zero-luma tint vectors by tonal range |
| `hsl` | `red orange yellow green aqua blue purple magenta: {h,s,l}` | Lightroom-style HSL mixer |
| `sat` | `amount vibrance shadowSat highSat` | Saturation around Rec.709 luma |
| `mixer` | `m` 3x3 | Channel mixer, mono conversions, redscale |

## Colour science rules

- **Desaturating warm tones in HSL gives brown/sepia.** Move warm hues with hue shift or `wb`.
- **Skin lives at H 10-35, S 0.08-0.45, L 0.25-0.75.** Keep `orange` hue shifts within
  about +-5 degrees and prefer `l` (luminance) over `s` for skin glow.
- **Protect neutrals.** `hsl` fades out on low-saturation and near-black pixels, and shadow
  split-tone fades toward pure black so blacks do not turn coloured.
- **3D LUTs allow cross-channel work** (R output can depend on G and B).
- **LUTs have no spatial awareness**: no grain, halation, vignette, sharpening, noise reduction.
  Film stocks are approximated by tone and colour response only; add grain/halation in Resolve.
- **Do not exceed the cube.** Every op clamps to 0..1; positive gains use shoulders.

## Writing a new look

Add an entry to `LOOKS` in `scripts/looks.mjs`:

```js
{
  id: '24_My_Look', short: 'MyLook', title: 'My Look',
  desc: 'One line describing the look.',
  base: [
    C(0.15, 0.45),                        // contrast
    WB(0.1),                              // slight warm
    SPLIT(190, 0.06, 35, 0.04),           // teal shadows, warm highlights
    HSL({ green: { h: 20, s: -0.3 } }),   // greens toward teal, muted
    SAT(0.95),
  ],
  variants: STD(                          // Standard, Soft (k .6), Strong (k 1.3) ...
    V('Warm', [WB(0.15)]),                // ... plus extra ops after the base
    V('Bright', [], 1, [EXP(0.3)]),       // pre-ops run before the base
  ),
}
```

A variant with `ops: [...]` replaces the base completely (used for the Fujifilm sims).

Recipe order that behaves well: exposure -> contrast / curves -> white balance -> split tone ->
HSL -> matte -> global saturation.

## Variant strategy

Every look ships at least: **Standard**, **Soft** (k 0.6, for already-graded or bright
footage), **Strong** (k 1.3), plus 2-3 flavours (warmer, cooler, faded, darker, bright).
That gives a choice without needing Key Output Gain for every clip.

## .cube spec written

```
TITLE "Look - Variant"
# comments
LUT_3D_SIZE 33
DOMAIN_MIN 0.0 0.0 0.0
DOMAIN_MAX 1.0 1.0 1.0
r g b            <- red index changes fastest, then green, then blue
```

33 points is the Resolve standard for looks. Use 65 for final mastering if file size allows.

## QA checklist (build-pack does the first three)

1. All values finite and inside 0..1.
2. Grey axis luma is monotonic (no tonal inversions).
3. Preview sheet per look in `_Previews/` (ColorChecker, skin swatches, grey ramp, hue sweep).
4. In Resolve: apply on a correctly exposed Rec.709 clip, check skin on the vectorscope
   skin-tone line, check parade for clipped channels, check gradients for banding.
