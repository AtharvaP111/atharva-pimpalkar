# Atharva P. Pimpalkar — portfolio

Personal portfolio for analog, mixed-signal and RF IC design work (M.Tech, Solid State Devices, IIT Bombay).

**Live site:** https://atharvap111.github.io/atharva-pimpalkar/

A plain static site (HTML, CSS and vanilla JavaScript) with no build step, so GitHub Pages serves it as is.

## Files

```
index.html     Page structure: hero, about, skills, experience, seminar, contact
style.css      Colours, typography and layout (dark and light themes)
main.js        Schematic drawing, project cards, filters, dialogs, theme toggle
data.js        ALL project content: titles, specs, bullets, figures, links
favicon.svg    "AP" monogram (also used in the opening logo)
og-image.png   Preview image shown when the link is shared (LinkedIn, WhatsApp)
assets/images/ Put project figures here (see the list below)
```

## Deploying on GitHub Pages

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait one or two minutes. The site appears at `https://atharvap111.github.io/atharva-pimpalkar/`.

Every later commit to `main` republishes the site automatically.

## Editing content

- **Projects:** edit `data.js`. Each project has `specs` (`[parameter, value, conditions]`), `design` and `results` bullets, `figures` and `links`. The first `key` rows of `specs` show on the card; all rows show in the details dialog.
- **About, skills, experience, education, awards, contact:** edit the matching section in `index.html`.
- **Colours:** the variables at the top of `style.css` (`--net` is the amber highlight colour).

On GitHub you can edit any file in the browser: open it, click the pencil icon, change the text, then **Commit changes**.

## Adding project figures

Each project dialog has a **Figures** section. Until an image exists, it shows a dashed placeholder with the file path it expects. To add an image:

1. Export the plot or screenshot as PNG (JPG also works if you change the extension in `data.js`).
2. Name it exactly as listed below.
3. On GitHub, open the `assets/images` folder, click **Add file → Upload files**, drop the images in and commit.

Clicking a figure opens it full-screen so circuit details can be read.

To hide placeholders for figures you haven't uploaded, set `showMissingFigures: false` at the top of `data.js`.

| Project | Expected files in `assets/images/` |
|---|---|
| On-Chip Parametric Measurement Interface for Antifuse OTP Memory | `otp-modulator-block-diagram.png`<br>`otp-integrator-cds.png` |
| 2-Stage RC Compensated Operational Transconductance Amplifier | `ota-schematic.png`<br>`ota-layout.png`<br>`ota-ac-response.png` |
| LC Cross-Coupled Voltage Controlled Oscillator and PLL Design | `vco-schematic.png`<br>`vco-layout.png`<br>`vco-phase-noise.png`<br>`pll-lock-transient.png` |
| Common Source Low Noise Amplifier with Inductive Degeneration | `lna-id-schematic.png`<br>`lna-id-layout.png`<br>`lna-id-sparams-nf.png` |
| 8-bit Fully Differential SAR ADC | `sar-adc-top-level.png`<br>`sar-adc-cdac.png`<br>`sar-adc-fft.png` |
| Current-Mode INA for Differential R-to-V Converter | `ina-schematic.png`<br>`ina-cmfb.png`<br>`ina-closed-loop.png` |
| Strong-ARM Latch Comparator in 45 nm GPDK Technology | `strongarm-schematic.png`<br>`strongarm-transient.png` |
| Common Source Low Noise Amplifier with Resistive Feedback | `lna-rf-schematic.png`<br>`lna-rf-sparams-nf.png` |
| Physics-Based Compact Modeling of Complementary Switching HfO₂ ReRAM | `reram-butterfly-iv.png`<br>`reram-vacancy-temperature.png` |
| Design and Characterization of AND Gate for Standard Cell Library | `and-gate-layout.png`<br>`and-gate-schematic.png`<br>`and-gate-characterization.png` |
| ChaCha20 Cryptographic Accelerator & M-Extension Unit for RV32IM SoC | `chacha20-block-diagram.png`<br>`chacha20-vivado.png`<br>`chacha20-fpga-validation.png` |
| AXI-4 Lite Interfacing of BRAM with a Dadda Multiplier on FPGA | `axi-block-design.png`<br>`axi-bram-waveform.png` |

## Adding GitHub or report links to a project

In `data.js`, fill in the project's `links`:

```js
links: { repo: "https://github.com/AtharvaP111/your-repo", report: "assets/reports/ota-report.pdf" }
```

Buttons appear only for links that are filled in. A PDF report can be uploaded to an `assets/reports/` folder and linked with a relative path like the one above.

## Adding a downloadable resume later

Upload the PDF (for example `assets/resume.pdf`), then add this inside `.hero-actions` in `index.html`:

```html
<a class="btn" href="assets/resume.pdf" download>Download resume</a>
```

## Notes

- The opening logo plays for about two seconds on each visit. Clicking or pressing any key skips it, and it is skipped automatically for visitors who have reduced motion turned on in their system settings.
- The theme defaults to dark. A visitor's choice of light or dark is remembered in their browser.
- School marks, date of birth and phone number are intentionally not on the site.
