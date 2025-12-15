import { imagesList } from "./imagesList";
export const config = [
   {
    domain: "/",
    title: "",
    description: "",
    email: ["", "", ""],
    phone: ["", "", ""],
    social:[
        {name: "twitter",   url: ""},
        {name: "facebook",  url: ""},
        {name: "instagram", url: ""},
        {name: "linkedin",  url: ""},
        {name: "youtube",   url: ""}, 
    ],
    color:{
        primary: "",
        accent: "",
        neutral: "",
    } 
   }
]

const info = config[0];

export const locations= [ // global location
    {
        title: "",
        address: ["", "", ""],
        email: [
            {text:"", data:"", url:["mailto:",info.email[0]] },
        ],
        phone:[
            {text:"", number:"", url:["tel:",info.phone[0]] },
        ]
    }
    
]
// organizar imagenes por paginas y secciones
// export const img = [
//   {
//     p1: [
//      {s1:[{lg: "", md: "", th: "", alt:""}, {lg: "", md: "", th: "", alt:""}]},
//      {s2:[{},{}]}
//     ],
//     p2: [
//      {s1:[{},{}]},
//      {s2:[{},{}]}
//     ]
//   }
// ]
const img = imagesList
  
const img01 = 
    {lg:{
        url:img.lafer_001.lg.url,
        w:img.lafer_001.lg.width,
        h:img.lafer_001.lg.height
        },
      md:{
        url:img.lafer_001.md.url,
        w:img.lafer_001.md.width,
        h:img.lafer_001.md.height
      }  
    }


    
            


export const site = [
   
        // home o pagina 1 la variable se asignan p1s1title o p1s1slug      
            { // section 1
            title: "",
            slug: "/", // si hay slug va en menu
            media:[img01.lg.url ],
            text:[["","",""], {}, "",], // lineas cortas de texto, parrafos html, colecciones de servicios o productos, datos globales
            section:[
                  { // section 
                    title:"",
                    slug:"",
                    media:[],
                    text:{}    
                  }
            ]
            },
           
            { // section 2
            title:"",
            slug:"",
            media:[],
            text:[]    
            }
     
    
]