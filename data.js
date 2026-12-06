/* =====================================================================
   SITE CONTENT
   Edit this file to change projects, links and figures.
   Every value here comes from the resume. Do not add numbers you
   haven't measured.
   ===================================================================== */

window.SITE = {
  name: "Atharva P. Pimpalkar",
  email: "atharvapimpalkar2@gmail.com",
  linkedin: "https://www.linkedin.com/in/atharva-pimpalkar-a2368b1b5/",
  github: "https://github.com/AtharvaP111",

  /* true  = show a labelled box for every figure file that is not uploaded yet
     false = hide figures whose image file is missing                        */
  showMissingFigures: true
};

/* Filter buttons above the project grid */
window.CATEGORIES = [
  { id: "all",     label: "All" },
  { id: "ams",     label: "Analog & mixed-signal" },
  { id: "rf",      label: "RF" },
  { id: "digital", label: "Digital & FPGA" },
  { id: "layout",  label: "Layout" },
  { id: "device",  label: "Device modeling" }
];

/* ---------------------------------------------------------------------
   PROJECTS
   fig      : which line drawing to show on the card (see FIG in main.js)
   specs    : [parameter, value, conditions]  (first `key` rows show on the card)
   figures  : [file path, caption]  -> drop the image at that path and it appears
   links    : paste a URL to show the button; leave "" to hide it
   --------------------------------------------------------------------- */
window.PROJECTS = [
  {
    id: "otp-interface",
    featured: true,
    fig: "dsm",
    title: "On-Chip Parametric Measurement Interface for Antifuse OTP Memory",
    kind: "Master's thesis",
    date: "Jul 2026 – present",
    course: "Guide: Prof. Udayan Ganguly, IIT Bombay",
    cats: ["ams"],
    badges: ["SCL 180 nm", "Incremental ΔΣ", "CDS"],
    goal: "To design an on-chip characterization and reliability monitoring interface for antifuse OTP memory, enabling post-package parametric measurements of read-induced current variation.",
    specTitle: "Target specifications",
    key: 4,
    specs: [
      ["ADC resolution", "14 bit", "Derived from bitcell characterization data"],
      ["Modulator order", "2nd", "Incremental ΔΣ"],
      ["Quantizer", "1 bit", ""],
      ["Technology", "SCL 180 nm", ""],
      ["Loop topology", "CIFF", "Coefficients realised as capacitor ratios"],
      ["Offset mitigation", "Correlated double sampling", "First integrator"]
    ],
    design: [
      "Derive 14-bit ADC specifications based on characterization data of the target antifuse bitcell.",
      "Realise loop coefficients using capacitor ratios and derive OTA specifications.",
      "Design a 2nd-order, 1-bit CIFF incremental ΔΣ modulator in SCL 180 nm technology.",
      "Implementing Correlated Double Sampling (CDS) to mitigate OTA offset in the first integrator."
    ],
    results: [],
    status: "Work in progress",
    figures: [
      ["assets/images/otp-modulator-block-diagram.png", "Modulator block diagram"],
      ["assets/images/otp-integrator-cds.png", "First integrator with CDS"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "two-stage-ota",
    fig: "ota",
    title: "2-Stage RC Compensated Operational Transconductance Amplifier",
    kind: "Course project",
    date: "Oct 2024",
    course: "CMOS Analog VLSI Design, Prof. Rajesh Zele",
    cats: ["ams", "layout"],
    badges: ["GPDK 45 nm", "Cadence Virtuoso", "Post-layout"],
    goal: "A low-power, RC-compensated two-stage OTA taken from schematic through layout and post-layout simulation.",
    specTitle: "Electrical characteristics",
    key: 4,
    specs: [
      ["DC gain", "48.23 dB", ""],
      ["Unity-gain bandwidth", "141.32 MHz", ""],
      ["Phase margin", "64.71°", ""],
      ["Power dissipation", "0.177 mW", "VDD = 1.2 V"],
      ["Input offset", "1.58 mV", ""],
      ["Slew rate", "61.77 V/µs", ""],
      ["CMRR", "49.49 dB", ""],
      ["Spot noise", "75.08 nV/√Hz", "at 0.1 MHz"]
    ],
    design: [
      "Designed a low-power 2-stage OTA in GPDK 45 nm CMOS using Cadence Virtuoso.",
      "Designed the layout with DRC and LVS checks and performed post-layout simulations."
    ],
    results: [
      "48.23 dB DC gain, 141.32 MHz UGB, 64.71° phase margin, 1.58 mV input offset, 61.77 V/µs slew rate.",
      "0.177 mW power dissipation at 1.2 V VDD, 49.49 dB CMRR, 75.08 nV/√Hz spot noise at 0.1 MHz."
    ],
    figures: [
      ["assets/images/ota-schematic.png", "Schematic"],
      ["assets/images/ota-layout.png", "Layout (DRC/LVS clean)"],
      ["assets/images/ota-ac-response.png", "Gain and phase response"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "lc-vco-pll",
    fig: "vco",
    title: "LC Cross-Coupled Voltage Controlled Oscillator and PLL Design",
    kind: "Course project",
    date: "Apr 2025",
    course: "Radio Frequency Microelectronics Chip Design, Prof. Rajesh Zele",
    cats: ["rf", "layout"],
    badges: ["UMC 65 nm", "Cadence Virtuoso", "Type-2 PLL"],
    goal: "An LC cross-coupled VCO laid out and verified post-layout, then used inside a Type-2 PLL whose loop filter was tuned for fast lock.",
    specTitle: "Electrical characteristics",
    key: 4,
    specs: [
      ["Centre frequency", "5.3 GHz", ""],
      ["Phase noise", "−115.8 dBc/Hz", "at 1 MHz offset"],
      ["Tuning range", "173.25 MHz", ""],
      ["PLL lock time", "2.0 µs", "Type-2 PLL"],
      ["Single-ended swing", "1.005 Vpp", ""],
      ["DC offset", "1.392 mV", "VDD = 1.2 V"],
      ["Power dissipation", "2.57 mW", ""]
    ],
    design: [
      "Designed an LC cross-coupled VCO in UMC 65 nm CMOS using Cadence Virtuoso.",
      "Designed the layout with DRC and LVS checks and performed post-layout simulation.",
      "Simulated a Type-2 PLL using the designed VCO and optimized the PLL parameters to reduce locking time."
    ],
    results: [
      "5.3 GHz centre frequency, 173.25 MHz tuning range, −115.8 dBc/Hz phase noise at 1 MHz offset.",
      "1.005 Vpp single-ended swing, 1.392 mV DC offset at 1.2 V VDD, 2.57 mW power dissipation.",
      "2.0 µs phase-lock time, reached by adjusting the loop-filter parameters."
    ],
    figures: [
      ["assets/images/vco-schematic.png", "VCO schematic"],
      ["assets/images/vco-layout.png", "VCO layout"],
      ["assets/images/vco-phase-noise.png", "Phase noise"],
      ["assets/images/pll-lock-transient.png", "PLL lock transient"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "cs-lna-inductive",
    fig: "lnaInd",
    title: "Common Source Low Noise Amplifier with Inductive Degeneration",
    kind: "Course project",
    date: "Mar – Apr 2025",
    course: "Radio Frequency Microelectronics Chip Design, Prof. Rajesh Zele",
    cats: ["rf", "layout"],
    badges: ["UMC 65 nm", "Cadence Virtuoso", "Post-layout"],
    goal: "A common-source LNA with inductive degeneration, balancing gain, noise figure, input match and linearity on a 3.386 mW budget.",
    specTitle: "Electrical characteristics",
    key: 4,
    specs: [
      ["Gain", "22.20 dB", ""],
      ["Centre frequency", "2.49 GHz", ""],
      ["Noise figure", "3.26 dB", ""],
      ["S11", "−16.54 dB", ""],
      ["Bandwidth", "551.932 MHz", ""],
      ["IIP3", "3.665 dBm", ""],
      ["1 dB compression point", "−12.71 dBm", ""],
      ["Power", "3.386 mW", ""]
    ],
    design: [
      "Designed a CS LNA with inductive degeneration in UMC 65 nm CMOS using Cadence Virtuoso.",
      "Designed the layout with DRC and LVS checks and performed post-layout simulations."
    ],
    results: [
      "22.20 dB gain, 2.49 GHz centre frequency, 551.932 MHz bandwidth, 3.26 dB noise figure.",
      "Optimized for −16.54 dB S11, 3.665 dBm IIP3 and −12.71 dBm 1 dB compression point at 3.386 mW."
    ],
    figures: [
      ["assets/images/lna-id-schematic.png", "Schematic"],
      ["assets/images/lna-id-layout.png", "Layout"],
      ["assets/images/lna-id-sparams-nf.png", "S-parameters and noise figure"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "sar-adc",
    fig: "sar",
    title: "8-bit Fully Differential SAR ADC",
    kind: "Course project",
    date: "Apr 2025",
    course: "Mixed-Signal VLSI Design, Prof. Maryam Shojaei Baghini",
    cats: ["ams"],
    badges: ["GPDK 45 nm", "Cadence Virtuoso", "CR-DAC"],
    goal: "An 8-bit fully differential SAR ADC assembled from a charge-redistribution DAC, two-way switches and StrongARM comparators.",
    specTitle: "Electrical characteristics",
    key: 4,
    specs: [
      ["Resolution", "8 bit", "Fully differential"],
      ["ENOB", "7.23 bit", ""],
      ["Sampling rate", "100 MHz", ""],
      ["Comparator settling", "220.65 ps", "StrongARM latch"],
      ["DAC", "Charge redistribution", ""]
    ],
    design: [
      "Designed an 8-bit fully differential SAR ADC in GPDK 45 nm CMOS using Cadence Virtuoso.",
      "Designed the SAR ADC with a charge-redistribution DAC.",
      "Designed the two-way switch and StrongARM latched comparators with 220.65 ps settling time.",
      "Cascaded and optimized the blocks into a fully differential ADC with 100 MHz sampling rate."
    ],
    results: [
      "7.23 ENOB at 8-bit resolution.",
      "100 MHz sampling rate for the complete fully differential converter."
    ],
    figures: [
      ["assets/images/sar-adc-top-level.png", "Top-level schematic"],
      ["assets/images/sar-adc-cdac.png", "Charge-redistribution DAC"],
      ["assets/images/sar-adc-fft.png", "Output spectrum (ENOB)"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "current-mode-ina",
    fig: "ina",
    title: "Current-Mode INA for Differential R-to-V Converter",
    kind: "Course project",
    date: "Nov 2025",
    course: "IC Design for Sensor Systems, Prof. Maryam Shojaei Baghini",
    cats: ["ams"],
    badges: ["GPDK 45 nm", "Flipped voltage follower", "CMFB"],
    goal: "A current-mode instrumentation amplifier for a differential resistance-to-voltage converter, built from Gm and TI stages.",
    specTitle: "Electrical characteristics",
    key: 4,
    specs: [
      ["Closed-loop gain", "11", "Target achieved"],
      ["TI-mirror OTA gain", "33.6 dB", "5-transistor OTA"],
      ["TI-mirror OTA bandwidth", "2.5 MHz", ""],
      ["CMFB OTA gain", "32 dB", ""],
      ["CMFB OTA bandwidth", "3.1 MHz", ""]
    ],
    design: [
      "Designed a flipped voltage follower INA in GPDK 45 nm with Gm and TI stages.",
      "Designed a 5-transistor OTA for the TI current mirrors.",
      "Designed an OTA CMFB for common-mode voltage stabilization.",
      "Integrated the Gm and TI blocks to complete the INA."
    ],
    results: [
      "5-transistor OTA: 33.6 dB gain, 2.5 MHz bandwidth.",
      "CMFB OTA: 32 dB gain, 3.1 MHz bandwidth.",
      "Target closed-loop gain of 11 achieved."
    ],
    figures: [
      ["assets/images/ina-schematic.png", "INA schematic"],
      ["assets/images/ina-cmfb.png", "CMFB circuit"],
      ["assets/images/ina-closed-loop.png", "Closed-loop response"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "strongarm-comparator",
    fig: "strongarm",
    title: "Strong-ARM Latch Comparator in 45 nm GPDK Technology",
    kind: "Course project",
    date: "Mar 2025",
    course: "Mixed-Signal VLSI Design, Prof. Maryam Shojaei Baghini",
    cats: ["ams"],
    badges: ["GPDK 45 nm", "Hand-calculated sizing"],
    goal: "A StrongARM latched comparator sized from hand calculations for a 500 MHz sampling clock.",
    specTitle: "Electrical characteristics",
    key: 2,
    specs: [
      ["Sampling frequency", "500 MHz", ""],
      ["Settling time", "220.65 ps", "Transient simulation"]
    ],
    design: [
      "Designed a StrongARM latched comparator operating at 500 MHz sampling frequency.",
      "Performed hand calculations for transistor sizing and fine-tuned the sizes through simulations."
    ],
    results: [
      "220.65 ps settling time, validated through transient simulations."
    ],
    figures: [
      ["assets/images/strongarm-schematic.png", "Schematic"],
      ["assets/images/strongarm-transient.png", "Transient response"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "cs-lna-resistive-feedback",
    fig: "lnaRfb",
    title: "Common Source Low Noise Amplifier with Resistive Feedback",
    kind: "Course assignment",
    date: "Feb 2025",
    course: "Radio Frequency Microelectronics Chip Design, Prof. Rajesh Zele",
    cats: ["rf"],
    badges: ["GPDK 45 nm", "Cadence Virtuoso"],
    goal: "A resistive-feedback common-source LNA, characterized at 1 GHz.",
    specTitle: "Electrical characteristics",
    key: 4,
    specs: [
      ["Voltage gain", "16.42 dB", "at 1 GHz"],
      ["Noise figure", "3.84 dB", "at 1 GHz"],
      ["S11", "−21.47 dB", "at 1 GHz"],
      ["Input impedance", "151.67 Ω", "at 1 GHz"]
    ],
    design: [
      "Designed a CS resistive-feedback LNA in GPDK 45 nm CMOS using Cadence Virtuoso."
    ],
    results: [
      "151.67 Ω input impedance, −21.47 dB S11, 16.42 dB voltage gain and 3.84 dB noise figure at 1 GHz."
    ],
    figures: [
      ["assets/images/lna-rf-schematic.png", "Schematic"],
      ["assets/images/lna-rf-sparams-nf.png", "S11, gain and noise figure"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "cs-reram-model",
    fig: "iv",
    title: "Physics-Based Compact Modeling of Complementary Switching HfO₂ ReRAM",
    kind: "M.Tech seminar",
    date: "Jan – May 2026",
    course: "Guide: Prof. Udayan Ganguly, IIT Bombay",
    cats: ["device"],
    badges: ["HSPICE", "Compact model", "HfO₂ ReRAM"],
    goal: "A physics-based compact model of complementary switching (CS) HfO₂ ReRAM in HSPICE, built from published equations and parameters.",
    specTitle: "Model summary",
    key: 3,
    specs: [
      ["Simulator", "HSPICE", ""],
      ["Model basis", "La Torre et al. (2019)", "Theoretical equations and parameters"],
      ["Reproduced", "Symmetric butterfly I-V", "Dual HRS states"],
      ["Internal states", "Vacancy concentration, filament temperature", "During switching cycles"],
      ["Sensitivity study", "Hopping distance, series and thermal resistance", "Effect on CS window"]
    ],
    design: [
      "Studied and implemented CS ReRAM in HSPICE based on La Torre et al.'s (2019) theoretical equations and parameters.",
      "Analyzed internal vacancy concentration and filament temperature dynamics during switching cycles.",
      "Evaluated CS window parameter sensitivity to hopping distance, series resistance and thermal resistance."
    ],
    results: [
      "Reproduced the symmetric butterfly I-V with dual HRS states.",
      "Optimized model parameters for faster settling and reliable transient simulations."
    ],
    figures: [
      ["assets/images/reram-butterfly-iv.png", "Butterfly I-V"],
      ["assets/images/reram-vacancy-temperature.png", "Vacancy concentration and filament temperature"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "and-gate-std-cell",
    fig: "layout",
    title: "Design and Characterization of AND Gate for Standard Cell Library",
    kind: "Course assignment",
    date: "Apr 2026",
    course: "VLSI Design, Prof. Laxmeesha Somappa",
    cats: ["digital", "layout"],
    badges: ["Sky130A", "Magic", "Ngspice"],
    goal: "An X1 AND gate for a standard-cell library: sized for equal rise and fall times, laid out in Sky130A and characterized after extraction.",
    specTitle: "Cell summary",
    key: 4,
    specs: [
      ["Drive strength", "X1", ""],
      ["Sizing target", "Equal rise and fall", "Ngspice"],
      ["Layout", "DRC/LVS clean", "Magic, Sky130A"],
      ["Characterized", "Timing, power, capacitance", "Post-layout extracted"]
    ],
    design: [
      "Designed an X1-strength AND gate in Ngspice, optimized for equal rise and fall times.",
      "Designed the AND gate layout in Magic (Sky130A) with full DRC/LVS compliance."
    ],
    results: [
      "Characterized the post-layout extracted AND gate in Ngspice for timing, power and capacitance metrics."
    ],
    figures: [
      ["assets/images/and-gate-layout.png", "Layout in Magic"],
      ["assets/images/and-gate-schematic.png", "Transistor schematic"],
      ["assets/images/and-gate-characterization.png", "Post-layout characterization"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "chacha20-rv32im",
    fig: "soc",
    title: "ChaCha20 Cryptographic Accelerator & M-Extension Unit for RV32IM SoC",
    kind: "Course project",
    date: "Apr 2026",
    course: "VLSI Design Lab, Prof. Laxmeesha Somappa",
    cats: ["digital"],
    badges: ["PYNQ-Z2 FPGA", "Xilinx Vivado", "RV32IM"],
    goal: "A ChaCha20 accelerator and an M-extension unit for an RV32IM SoC, with the divider chosen to keep gate count low.",
    specTitle: "Design summary",
    key: 4,
    specs: [
      ["Accelerator", "ChaCha20", ""],
      ["M-unit divider", "Radix-2 restoring", "Chosen to minimize gate count"],
      ["Platform", "PYNQ-Z2 FPGA", ""],
      ["Toolchain", "Xilinx Vivado", ""]
    ],
    design: [
      "Designed a ChaCha20 accelerator and an M-Unit for an RV32IM SoC.",
      "Used Radix-2 restoring division in the M-Unit to minimize gate count."
    ],
    results: [
      "Implemented and validated the design on a PYNQ-Z2 FPGA using Xilinx Vivado."
    ],
    figures: [
      ["assets/images/chacha20-block-diagram.png", "SoC block diagram"],
      ["assets/images/chacha20-vivado.png", "Vivado implementation"],
      ["assets/images/chacha20-fpga-validation.png", "FPGA validation"]
    ],
    links: { repo: "", report: "" }
  },

  {
    id: "axi-bram-dadda",
    fig: "axi",
    title: "AXI-4 Lite Interfacing of BRAM with a Dadda Multiplier on FPGA",
    kind: "Course assignment",
    date: "Apr 2026",
    course: "VLSI Design Lab, Prof. Laxmeesha Somappa",
    cats: ["digital"],
    badges: ["FPGA", "Xilinx Vivado", "AXI4-Lite"],
    goal: "An AXI4-Lite master talking to BRAM through the AXI BRAM Controller, with a 16-bit signed Dadda multiplier working on AXI-BRAM data.",
    specTitle: "Design summary",
    key: 3,
    specs: [
      ["Interface", "AXI4-Lite master", "AXI BRAM Controller"],
      ["BRAM read/write", "Verified at 100 MHz", "On FPGA"],
      ["Multiplier", "16-bit signed Dadda", "Validated on FPGA"]
    ],
    design: [
      "Designed an AXI4-Lite master and interfaced BRAM using the AXI BRAM Controller in Vivado.",
      "Implemented a 16-bit signed Dadda multiplier with AXI-BRAM."
    ],
    results: [
      "Verified BRAM read/write operations on the AXI-BRAM at 100 MHz on FPGA.",
      "Validated the Dadda multiplier with AXI-BRAM on FPGA."
    ],
    figures: [
      ["assets/images/axi-block-design.png", "Vivado block design"],
      ["assets/images/axi-bram-waveform.png", "BRAM read/write waveform"]
    ],
    links: { repo: "", report: "" }
  }
];
