import { defineConfig, presetWind4, transformerDirectives, presetWebFonts} from 'unocss'

export default defineConfig({
    presets:[
        presetWind4(),
         presetWebFonts({
      provider: "google", // default provider
      fonts: {
        // these will extend the default theme
        sans: "Red Hat Display:300,400,500,600,700",
        mono: ["Fira Code", "Fira Mono:400,700"],
       
      },
    }),
      ],
      
    layers: { 
      base: -1, components: 0, default2: 1, utilities: 2, 
    },
  
    theme:{
      colors:{
     primary: {
            DEFAULT: 'var(--color-primary)',
            50: 'var(--color-primary-50)',
            100: 'var(--color-primary-100)',
            200: 'var(--color-primary-200)',
            300: 'var(--color-primary-300)',
            400: 'var(--color-primary-400)',
            500: 'var(--color-primary-500)',
            600: 'var(--color-primary-600)',
            700: 'var(--color-primary-700)',
            800: 'var(--color-primary-800)',
            900: 'var(--color-primary-900)',
        },
      accent: {
        DEFAULT: 'var(--color-accent)',
          50: 'var(--color-accent-50)',
          100: 'var(--color-accent-100)',
          200: 'var(--color-accent-200)',
          300: 'var(--color-accent-300)',
          400: 'var(--color-accent-400)',
          500: 'var(--color-accent-500)',
          600: 'var(--color-accent-600)',
          700: 'var(--color-accent-700)',
          800: 'var(--color-accent-800)',
          900: 'var(--color-accent-900)',
      },
      neutral: {
          DEFAULT: 'var(--color-neutral)',
            50: 'var(--color-neutral-50)',
            100: 'var(--color-neutral-100)',
            200: 'var(--color-neutral-200)',
            300: 'var(--color-neutral-300)',
            400: 'var(--color-neutral-400)',
            500: 'var(--color-neutral-500)',
            600: 'var(--color-neutral-600)',
            700: 'var(--color-neutral-700)',
            800: 'var(--color-neutral-800)',
            900: 'var(--color-neutral-900)',
      },
      ferti: {
          DEFAULT: 'var(--color-ferti)',
            50: 'var(--color-ferti-50)',
            100: 'var(--color-ferti-100)',
            200: 'var(--color-ferti-200)',
            300: 'var(--color-ferti-300)',
            400: 'var(--color-ferti-400)',
            500: 'var(--color-ferti-500)',
            600: 'var(--color-ferti-600)',
            700: 'var(--color-ferti-700)',
            800: 'var(--color-ferti-800)',
            900: 'var(--color-ferti-900)',
      },

      error   :'var(--color-error)',
      success :'var(--color-success)',
      warning :'var(--color-warning)',
      info    :'var(--color-info)',

      main    :'var(--color-text)',
			muted   :'var(--color-text-muted)',
			invert  :'var(--color-text-invert)',
			surface :'var(--color-surface)',
			border  :'var(--color-border)',
			link    :'var(--color-link)',
			linkh   :'var(--color-link-hover)', 

      },
      
		
        
  },
 shortcuts: [
    // COMPONENTES BASE
    {
      'container': 'mx-auto px-4 sm:px-6 lg:px-12 max-w-[1380px]', // configuración optima solo modificar ancho max o quitarlo
      'primary': 'bg-primary text-primary-50',
      'ic': 'items-center',
      'icc': 'items-center justify-center',
      'icb': 'items-center justify-between',
      "all300": "transition-all ease-in-out duration-300",
      "all400": "transition-all transition-duration-400",
      "all600": "transition-all ease-in-out duration-600",
 

    },
  
    {
      'box': 'transition-all duration-200',
      'btn': 'inline-flex ic transition-all duration-200 font-medium cursor-pointer border-0 outline-none select-none',
      'control': 'transition-all duration-200 cursor-pointer inline-flex items-center gap-2',
    },
    
    // BOX: Sistema de cajas con variantes (panel, card, alert)
    [/^box-(panel|card|alert)(?:-(xs|sm|md|lg|xl|2xl))?(?:-(\w+))?(?:-(\d+))?$/, ([, type, size, color, shade]: string[]) => {
      const semanticColors = ['error', 'success', 'warning', 'info']
      const isSemantic = color && semanticColors.includes(color)
      const colorValue = color ? (isSemantic ? color : `${color}-${shade ?? '100'}`) : 'gray-100'
      const borderColor = color ? (isSemantic ? color : `${color}-${shade ? String(Number(shade) + 200) : '300'}`) : 'gray-300'
      
      const sizes: Record<string, string> = {
        xs: 'p-2 ',
        sm: 'p-3 ', 
        md: 'p-4 ',
        lg: 'p-6 ',
        xl: 'p-8 ',
        '2xl': 'p-12'
      }
      
      const types: Record<string, string> = {
        panel: `bg-${colorValue} border border-${borderColor}`,
        card: `bg-white border border-${borderColor} shadow-sm hover:shadow-md`,
        alert: `bg-${colorValue} border-l-4 border-${borderColor}`
      }
      
      return `box ${types[type] ?? ''} ${sizes[size ?? 'md']}`
    }],
  
    // BTN: Sintaxis flexible btn-{variant}-{size?}-{color}-{shade?}
    // Acepta: btn-type-padding-color-shade, btn-solid-blue-500, btn-solid-md-blue, btn-solid-blue
    [/^btn-(solid|outline|ghost)(?:-(xs|sm|md|lg|xl))?-(\w+)(?:-(\d+))?$/, ([, variant, size, color, shade]: string[]) => {
      // Determinar shade (por defecto según variante)
      const defaultShade = shade ?? '500'
      
      const variants: Record<string, string> = {
        solid: `bg-${color}-${defaultShade} text-white hover:brightness-110 active:brightness-90`,
        outline: `border-2 border-${color}-${defaultShade} text-${color}-${defaultShade} hover:bg-${color}-50 active:bg-${color}-100`,
        ghost: `text-${color}-${defaultShade} hover:bg-${color}-50 active:bg-${color}-100`
      }
      
      const sizes: Record<string, string> = {
        xs: 'px-2 py-1 text-xs',
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
        xl: 'px-8 py-4 text-xl'
      }
      
      return `btn ${variants[variant] ?? ''} ${sizes[size ?? 'md']} focus:ring-2 focus:ring-${color}-300 focus:ring-offset-2`
    }],
    
    // CONTROL: Inputs tipo checkbox/radio con estilos
    [/^control-(\w+)(?:-(\w+))?$/, ([, color, size]: string[]) => {
      const sizes: Record<string, string> = {
        sm: 'text-sm gap-1.5',
        md: 'text-base gap-2',
        lg: 'text-lg gap-2.5'
      }
      
      return `control ${sizes[size] ?? sizes.md} focus-within:ring-2 focus-within:ring-${color}-300 focus-within:ring-offset-1`
    }],
    
    // TABLE: Tablas con stripes configurables
    [/^table-striped-(\w+)(?:-(light|medium|strong))?$/, ([, color, intensity]: string[]) => {
      const intensities: Record<string, { odd: string; even: string; hover: string }> = {
        light:  { odd: '50',  even: '100', hover: '200' },
        medium: { odd: '100', even: '200', hover: '300' },
        strong: { odd: '200', even: '300', hover: '400' }
      }
      
      const i = intensities[intensity] ?? intensities.medium
      
      return `w-full border-collapse [&_tbody_tr:nth-child(odd)]:bg-${color}-${i.odd} [&_tbody_tr:nth-child(even)]:bg-${color}-${i.even} [&_tbody_tr:hover]:bg-${color}-${i.hover} [&_th]:p-3 [&_th]:text-left [&_th]:font-semibold [&_th]:bg-${color}-${i.even} [&_td]:p-3 [&_td]:border-t [&_td]:border-${color}-200`
    }],
    
    // TABLE: Hover simple
    [/^table-hover-(\w+)(?:-(light|medium|strong))?$/, ([, color, intensity]: string[]) => {
      const intensities: Record<string, string> = {
        light: '100',
        medium: '200', 
        strong: '300'
      }
      
      const i = intensities[intensity] ?? intensities.medium
      
      return `w-full border-collapse [&_tbody_tr:hover]:bg-${color}-${i} [&_th]:p-3 [&_th]:text-left [&_th]:font-semibold [&_th]:bg-${color}-100 [&_td]:p-3 [&_td]:border-t [&_td]:border-${color}-200`
    }]
  ],
  
    rules: [
      // Detecta margin, padding o text-size con escala basada en variables CSS
      // Ej: mt-fs-5xl -> margin-top: var(--fs-5xl)
      //     text-fs-3xl -> font-size: var(--fs-3xl)
      [/^(m|p|text)([trblxy]?)-fs-(.+)$/, ([, mp, dir, size]) => {
        
        if (mp === 'text') {
          return { 'font-size': `var(--fs-${size})` }
        }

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
 transformers: [transformerDirectives(
      { applyVariable: ['--at-apply', '--uno-apply', '--uno'],}
     )],


      // 4. ASIGNACIÓN EXPLÍCITA DE LA CAPA PARA LOS SHORTCUTS
      shortcutsLayer: 'components',
})