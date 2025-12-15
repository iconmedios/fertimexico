import { imagesList } from "../lib/imagesList";
const img = imagesList;

const mainpohne =  [
  "3310101874" 
]
const wsurl = "https://wa.me/"

export const config = {
  site: 
    {
      sitename: "FERTIMEXICO",
      slogan: "Laboratorio de Fertilidad Masculina",
      description:" Los laboratorios FERTIMEXICO, Con experiencia desde 2008 ayudando a muchas parejas a tener bebés sanos; Somos especialistas en Fertilidad Masculina contamos con catálogo de donantesde de semen nacionales e internacionales y banco de semen.",
      url: "https://fertimexico.mx/",
      twitter_site: "@fertimexico",
      socialImage: "/social.jpg",
      email: "labgdl@fertimexico.mx",
      phone: "2212536324",
      logov1: "/fertimex/fertimexico-b.svg",
      logov2: "/fertimex/fertimexico.svg",
      social:{
        facebook: "https://www.facebook.com/",
        instagram: "https://www.instagram.com/",
        linkedin: "https://www.linkedin.com/",
        youtube: "https://www.youtube.com/",
      }
    },
  
  contact: [
   
    {
      title: "FERTIMÉXICO GUADALAJARA",
      wa:"33 1010 1874",
      phones: [
        "33 4524 8305",
        
      ],
      address:
        "Niño obrero no. 850, Col. Ciudad de los niños, C.P. 45040, Zapopan, Jalisco.",
    },
    

  ],
  social: [
    {
      red: "Facebook",
      url: "https://www.facebook.com/",
      icon: "circle_facebook",
    },
    {
      red: "Youtube",
      url: "https://www.youtube.com/",
      icon: "circle_youtube",
    },
    {
      red: "Linkedin",
      url: "https://www.linkedin.com/",
      icon: "circle_linkedin",
    },
  ],
};


// ---------- Datos con exportaciones separadas y tipos simplificados ----------

export const menu = [
    { text: "Banco de Semen", slug: "/#banco-de-semen" },
    { text: "Donantes", slug: "/#busqueda-de-donantes" },
    { text: "Andrología", slug: "/#laboratorio-de-andrologia" },
    { text: "Crio preservación", slug: "/#almacenamiento-de-semen" },
    { text: "FAQ'S", slug: "/#faqs" },
    { text: "Publicaciones", slug: "/#libros" }
  ];
  
// Simplificado para usar PageData, ya que sus propiedades son un subconjunto
export const inicio = {
    title: "Banco de Semen",
    slug: "/",
    subtitle: "Laboratorio de Fertilidad Masculina",
    description: "" ,
    image: [
      "/laferx/lafer_001_lg.webp",
      "/laferx/lafer_001_md.webp",
      "/laferx/lafer_001_th.webp",
      "/laferx/lafer_015_lg.webp",
      "/laferx/lafer_015_md.webp",
      "/laferx/lafer_015_th.webp",
      "/laferx/lafer_015_lg.jpg",
      "/laferx/lafer_015_md.jpg",
      "/laferx/lafer_015_th.jpg"
    ],
  donantes:{
      title: "Cómo encontrar un donante de esperma",
      tagline: "Solicita tú muestra de donador en 5 sencillos pasos:",
      pasos:[
       "Solicita los catálogos de donadores de semen y elige los códigos de de preferencia",
       "Te enviamos el perfil amplio con la información de tu donante.",
       "Confirmamos disponibilidad de tu código elegido.",
       "Solicitaremos información de paciente y médico.",
       "Enciaremos tú pedido a la clínica de tu médico."
      ],
      image:"/laferx/lafer_018.webp",
      form:[
          {
          label: "Tipo de Sangre",
          options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
          },
          {
          label: "Color de Cabello",
           options: [
            { color: "Cualquiera", clase: "white" },
            { color: "Negro", clase: "black" },
            { color: "Café", clase: "brown" },
            { color: "Castaño rojizo", clase: "maroon" },
            { color: "Rubio", clase: "blonde" }
          ],
          },
          {
          label: "Color de Ojos",
           options: [
              { color: "Cualquiera", clase: "white" },
              { color: "Avellana", clase: "hazel" },
              { color: "Azul", clase: "blue" },
              { color: "Verde", clase: "green" },
              { color: "Café", clase: "brown" }
          ],
          }
      
      ]
      
  }


  }

  export const banco = {
      title: "Banco de Semen FERTIMEXICO",
      slug: menu[1].slug,
      topline: "Juntos creamos familias",
      image: [
        "/laferx/lafer_009_lg.webp",
        "/laferx/lafer_009_md.webp",
        "/laferx/lafer_009_th.webp",
        "/laferx/lafer_005_lg.jpg",
        "/laferx/lafer_005_md.jpg",
        "/laferx/lafer_005_th.jpg"
      ],
      subtitle: "¿Por qué confiar en nosotros?",
      description:[
      "Desde el 2008, FERTIMEXICO cuenta con muestras de semen de excelente calidad de donadores nacionales y extranjeros. Hacemos envíos a todo México.",
      "En FERTIMEXICO hemos ayudado a que muchas parejas tengan bebes sanos. Nos dará gusto ayudarte y guiarte en este proceso de selección de tu muestra de donante. Sabemos que la calidad y exactitud de los resultados son muy importantes, pero también priorizamos tus emociones y sentimientos.",
      "FERTIMEXICO también cuenta con una licencia sanitaria expedida por la Comisión Federal para la Protección contra Riesgos Sanitarios (COFEPRIS) para funcionar como banco de semen."
      ]
   
    }

  

  
export const donantes = [
    {
      title: "Búsqueda de Donantes",
      slug: menu[0].slug,
      subtitle:
        "La donación de semen es un acto que permite a muchas parejas cumplir el sueño de ser padres.",
      description:[
         "Nuestros donadores de semen son hombres sanos, seleccionados cuidadosamente, y sometidos a un riguroso programa de selección antes de ser aceptados como donantes. Cada donante cuenta con su perfil de información amplia, disponible para usted.",
           "Le pedimos se contacte con nosotros para enviarle los catálogos de donadores nacionales e internacionales de este mes.",
      ],
       image: [
      "/laferx/lafer_015_lg.webp",
      "/laferx/lafer_015_md.webp",
      "/laferx/lafer_015_th.webp",
      "/laferx/lafer_012_lg.webp",
      "/laferx/lafer_012_md.webp",
      "/laferx/lafer_012_th.webp",
   
    ]
      
    }
]

  

export const lab = [
  {
     title: "Laboratorio de Andrología.",
     slug: menu[2].slug,
     text: "(Fertilidad Masculina).",
       image: [
      "/laferx/lafer_011_lg.webp",
      "/laferx/lafer_011_md.webp",
      "/laferx/lafer_011_th.webp",
      "/laferx/lafer_013_lg.webp",
      "/laferx/lafer_013_md.webp",
      "/laferx/lafer_013_th.webp",
   
    ],
     subtitle: "Fertilidad masculina",
     description:[
                "En nuestro laboratorio de Andrología tenemos los espacios adecuados y protocolos específicos, para ayudarte a que te sientas en un lugar donde la discreción, la confianza y la seguridad son lo primordial, esto con el fin de que te sientas más tranquilo y cómodo.",

      ],
  
      servicios: [
   {
    icon: "carbon:microscope", // Icono de Carbon
    title: "Seminograma o Espermatobioscopía Directa",
    description: [
      "Este estudio nos sirve para conocer la calidad del semen.",
      "Se evalúan: Movilidad, Cantidad, Forma, Vitalidad, volumen, pH, entre otras.",
    ],
  },
  {
    icon: "mdi:test-tube", // Icono de MDI
    title: "Procesamiento del semen (IIU / FIV)",
    description: [
      "Técnicas de capacitación espermática para seleccionar a los mejores espermatozoides para IIU o FIV.",
    ],
  },
  {
    icon: "mdi:dna",
    title: "Daño del ADN Espermático",
    description: [
      "Evalúa la fragmentación del ADN. Recomendado en casos de exposición tóxica, infecciones o infertilidad inexplicable.",
    ],
  },
  {
    icon: "carbon:chemistry", // Carbon: Representa estructura molecular/citogenética
    title: "FISH de espermatozoides",
    description: [
      "Prueba citogenética para detectar anomalías cromosómicas. Recomendada en bajo conteo o abortos recurrentes.",
    ],
  },
  {
    icon: "mdi:gender-male",
    title: "Microdeleción del Cromosoma «Y»",
    description: [
      "Estudio genético para evaluar pérdida de fragmentos del cromosoma Y en casos de azoospermia.",
    ],
  },
  {
    icon: "carbon:scalpel", // Carbon: Bisturí para biopsia
    title: "Biopsias Testiculares o Punción",
    description: [
      "Búsqueda de espermatozoides vivos en tejido testicular para reproducción asistida (casos de azoospermia).",
    ],
  },
  {
    icon: "mdi:gender-male-female",
    title: "Prueba Postcoital",
    description: [
      "Evalúa la supervivencia y capacidad funcional de los espermatozoides en el cérvix después del coito.",
    ],
  },
  {
    icon: "mdi:flask-outline",
    title: "Orina Post-Eyaculado",
    description: [
      "Búsqueda de espermatozoides en orina para descartar eyaculación retrógrada.",
    ],
  },
  {
    icon: "mdi:bacteria",
    title: "Espermocultivo",
    description: [
      "Identificación de agentes patógenos (bacterias, hongos) que causan infección e infertilidad.",
    ],
  },
  {
    icon: "carbon:result", // Carbon: Reporte de resultados
    title: "Perfiles hormonales y rutina",
    description: [
      "Análisis clínicos generales y hormonales para hombres y mujeres.",
    ],
  },
      ],
  },
];
  
export const almacen= [
  {
      topline: "Almacenamiento para uso futuro",
      title: "Almacenamiento de Semen",
      subtitle: "Una excelente opción si estás considerando preservar tu fertilidad para el uso en el futuro, y ser papá.",
      slug: menu[3].slug,
  

      image: {
        
        i14:img.lafer_014,
        i09:img.lafer_009,
        i07:img.lafer_007,
        i16:img.lafer_016,
        i04:img.lafer_004
     
      },
      description: [
        "En nuestro banco de semen, podemos almacenar sus muestras de semen en contenedores especiales con nitrógeno líquido, el tiempo que usted necesite. Este proceso permite que sus muestras de semen sean congeladas y almacenadas, para usarlas en el futuro, cuando decida que es el momento adecuado para formar una familia.",
        "La criopreservación del semen es ampliamente utilizada en los bancos de semen en todo el mundo. Se utilizan crioprotectantes para proteger a los espermatozoides del shock térmico, ya que los espermatozoides se congelan en criotermos con nitrógeno líquido a una temperatura de -196º C. Este procedimiento nos permite mantener la calidad de los espermatozoides, y en el futuro, utilizarlos con técnicas de reproducción asistida para lograr el embarazo deseado."
      ],
     
     

      preguntas: [
          { title:"¿Cuánto tiempo se pueden almacenar los espermatozoides en nitrógeno líquido?",
            description:[
              "Los espermatozoides se pueden almacenar en criotermos con nitrógeno líquido por muchos años. Se han documentado casos en los que se han logrado embarazos y nacimientos de bebés sanos, con espermatozoides que estuvieron almacenados por ¡21 años!"
            ]
          },
          {
            title:"¿En qué situaciones es recomendable considerar este procedimiento? ",
            description:[
            
            "Antes de una vasectomía y quisieras más adelante poder tener de nuevo la opción de ser papá, sin tener que recurrir a cirugías.",
            "Antes de someterte a un tratamiento médico que pueda afectar tu fertilidad, como quimioterapia o radioterapia.",
            "Si estás planeando retrasar la paternidad por razones personales o profesionales.",
            "Si tienes una condición de salud que podría afectar tu capacidad para producir espermatozoides en el futuro.",
            "Si trabajas en lugares en los que estás expuesto a sustancias tóxicas y tu fertilidad puede verse afectada.",
       
            ]
            
          }  
           

         
          
      ],  
      referencia: {
              autor: "Horne et.al.",
              titulo_articulo: "Live birth with sperm cryopreserved for 21 years prior to cancer treatment. Case report.",
              medio: "Revista Hum Reprod.",
              fecha: "2004",
              paginas: "19:1448-1449",
            },
 
    }
];
  
// Simplificado para usar PageData y su campo `contentArray`
export const libros  = [
  {
     title: "Libros publicados",
     tagline:"El Biólogo Cerezo ha sido organizador y ponente de más de 150 cursos de laboratorio de andrología, a nivel nacional e internacional. ",
     slug: menu[0].slug,
     description: [
        "Los laboratorios FERTIMEXICO son dirigidos por el Biologo Gerardo Cerezo, quien cuenta con más de 30 años de experiencia, en el área de Andrología y Banco de Semen. El Biólogo Cerezo ha sido organizador y ponente de más de 150 cursos de laboratorio de andrología, a nivel nacional e internacional. Su misión ha sido, lograr la estandarización de los estudios de andrología en los laboratorios mexicanos, con la finalidad de que en todo el país se tengan resultados confiables en sus estudios seminales.",
        "El Biólogo Gerardo Cerezo, director de nuestros laboratorios, ha participado en la edición de libros y artículos de divulgación científica referentes a la salud reproductiva masculina. En estas publicaciones han colaborado expertos en el área de andrología de Latinoamérica, Europa, USA, Sudáfrica, entre otros países.",
        "Para FERTIMEXICO es un gusto contar en estas publicaciones, con la participación del Dr. Lars Björndahl, quien se desempeña como editor en jefe de la 6ª edición del manual para el procesamiento del semen humano de la Organización Mundial de la Salud (OMS) y jefe de proyecto de la nueva Norma ISO23162:2021.",
      ],
      books :[
        {
          title:"Manual para el análisis del semen humano: una guía práctica.",
          url:"/Contenido-manual-para-el-analisis-del-semen-humano-una-guia-practica-sxt-edicion.pdf",
          image:"/laferx/libro.webp"
          
        },
        {
          title:"Análisis básico de semen — Especificación y métodos de análisis",
          url:"https://www.iso.org/obp/ui/es/#iso:std:iso:23162:ed-1:v1:es",
          image:"/laferx/libro2.webp"
          
        },
         {
          title:"Salud Reproductiva Masculina",
          url:"https://play.google.com/store/books/details?id=q6jEEAAAQBAJ&pli=1",
          image:"/laferx/libro3.webp"
          
        },
         {
          title:"Standars In Semen Examination",
          url:"/standars-in-semen-examination.pdf",
          image:"/laferx/standars-in-semen-examination-1.webp"
          
        }
      ]
  },
];


