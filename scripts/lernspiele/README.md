# LF1 cover illustrations

The five covers are original procedural Blender scenes. They illustrate each
learning activity; they are **not screenshots of the playable games**. All
objects, including individual roof tiles, van details, fence mesh, drafting
lines, measuring graduations and crane lattice, are constructed in Python.
There are no downloaded models, textures, fonts or remote asset dependencies.

From the repository root:

```sh
python scripts/lernspiele/build-previews.py
python scripts/lernspiele/build-previews.py --scenes winkel kran
```

Requirements: Blender 4.3 or newer and Python with Pillow. `BLENDER` can point
to a different Blender executable. The script uses four CPU threads, Cycles,
toon materials and Freestyle contours; it works without a GPU or the optional
OpenImageDenoise library. Set `KEEP_COVER_BLEND=1` to save the generated Blender
scenes in the temporary render directory for inspection.

Rendered PNGs and the Blender log stay in `/tmp/dachdecker-lf1-previews` (or
`--render-dir`). Delivery assets are 960 × 640 WebP images, individually limited
to 250 KiB, in `public/lernspiele/v1`. The generated `covers-manifest.json`
records paths, dimensions, byte sizes and SHA-256 checksums.

The 3–4–5 layout is geometrically exact. The crane illustration shows a stable
school model with base ballast, counterweights, hook, slings and a small load
close to the ground; it does not depict transporting people or overload tests.
