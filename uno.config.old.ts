import { error } from "console";
import {
  defineConfig,
  presetWind4,
  transformerDirectives,
  presetWebFonts,
  presetIcons
} from "unocss";

export default defineConfig({
  presets: [
    presetWind4(),
    presetWebFonts({
      provider: "google", // default provider
      fonts: {
        // these will extend the default theme
        sans: "Roboto Condensed:300,400,500,600,700",
        mono: ["Fira Code", "Fira Mono:400,700"],
       
      },
    }),
    presetIcons({
      scale: 1.2, // Scale of icons against 1em
      warn: true, // Warn when an icon is not found
    }),
  ],
  theme: {
    colors: {
       "brand": {
          "50": "#eef0f7",
          "100": "#bdc4de",
          "200": "#8e99c4",
          "300": "#606fa8",
          "400": "#45507a",
          "500": "#2c324a",
          "600": "#2a2f41",
          "700": "#282b39",
          "800": "#252832",
          "900": "#22242a",
          "DEFAULT": "#2c324a"
        },
        "accent": {
          "50": "#eef5f7",
          "100": "#d6e7eb",
          "200": "#bfd9df",
          "300": "#a9cad1",
          "400": "#94bbc4",
          "500": "#7fabb5",
          "600": "#608f9a",
          "700": "#4e6c73",
          "800": "#394a4e",
          "900": "#22292b"
        },
        "neutral": {
          "50": "#eff0f5",
          "100": "#c1c6da",
          "200": "#939cbf",
          "300": "#6572a3",
          "400": "#475178",
          "500": "#2c324a",
          "600": "#23283b",
          "700": "#1a1d2b",
          "800": "#11131c",
          "900": "#08090d"
        },
      error:"var(--error)",
      success:"var(--success)",
      warning:"var(--warning)",
      info:"var(--info"
    },
  },
  shortcuts: {
    ["container"]: ["mx-auto w-90% md:w-94% lg:w-90%  xl:w-1380px"],
    ["ic"]: ["items-center"],
    ["icc"]: ["items-center justify-center"],
    ["icb"]: ["items-center justify-between"],
    ["all400"]: ["transition-all transition-duration-400 "],
    ["all300"]: ["transition-all ease-in-out duration-300"],
    ["all600"]: ["transition-all ease-in-out duration-600"],
    
 

  },
  rules: [
    // Detecta margin o padding con escala basada en variables CSS
    // Ej: mt-sp-5xl -> margin-top: var(--fs-5xl)
    //     py-sp-3xl -> padding-top y padding-bottom: var(--fs-3xl)
    [/^(m|p)([trblxy]?)-sp-(.+)$/, ([, mp, dir, size]) => {
      const propMap: Record<string, string[]> = {
        '':   [mp === 'm' ? 'margin' : 'padding'],
        't':  [mp === 'm' ? 'margin-top'    : 'padding-top'],
        'r':  [mp === 'm' ? 'margin-right'  : 'padding-right'],
        'b':  [mp === 'm' ? 'margin-bottom' : 'padding-bottom'],
        'l':  [mp === 'm' ? 'margin-left'   : 'padding-left'],
        'x':  [mp === 'm' ? 'margin-left'   : 'padding-left',
               mp === 'm' ? 'margin-right'  : 'padding-right'],
        'y':  [mp === 'm' ? 'margin-top'    : 'padding-top',
               mp === 'm' ? 'margin-bottom' : 'padding-bottom'],
      }

      const props = propMap[dir] || []
      const styles: Record<string, string> = {}
      for (const prop of props) {
        styles[prop] = `var(--fs-${size})`
      }
      return styles
    }],
  ],

  transformers: [transformerDirectives()],
  variants: [
    (matcher) => {
      if (matcher.startsWith("visible:")) {
        return {
          matcher: matcher.slice("visible:".length),
          selector: (s) => `.visible ${s}`,
        };
      }
    },
  ],
});
