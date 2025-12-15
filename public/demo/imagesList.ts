// Auto-generado el 2025-08-27T03:52:58.409Z

export interface ImageInfo {
  url: string;
  width?: number;
  height?: number;
  weight?: string;
}

export interface ImageVariants {
  [profileName: string]: ImageInfo;
}

export interface ImageCollection {
  [baseName: string]: ImageVariants;
}

export const imagesList: ImageCollection = {
  "demo_001": {
    "lg": {
      "url": "/demo/demo_001_lg.jpg",
      "width": 1900,
      "height": 1267,
      "weight": "173.58 KB"
    },
    "md": {
      "url": "/demo/demo_001_md.jpg",
      "width": 900,
      "height": 900,
      "weight": "58.50 KB"
    },
    "th": {
      "url": "/demo/demo_001_th.jpg",
      "width": 400,
      "height": 300,
      "weight": "9.51 KB"
    }
  },
  "demo_002": {
    "lg": {
      "url": "/demo/demo_002_lg.jpg",
      "width": 1900,
      "height": 1267,
      "weight": "184.31 KB"
    },
    "md": {
      "url": "/demo/demo_002_md.jpg",
      "width": 900,
      "height": 900,
      "weight": "70.12 KB"
    },
    "th": {
      "url": "/demo/demo_002_th.jpg",
      "width": 400,
      "height": 300,
      "weight": "11.45 KB"
    }
  },
  "demo_003": {
    "lg": {
      "url": "/demo/demo_003_lg.jpg",
      "width": 1900,
      "height": 1267,
      "weight": "171.03 KB"
    },
    "md": {
      "url": "/demo/demo_003_md.jpg",
      "width": 900,
      "height": 900,
      "weight": "54.33 KB"
    },
    "th": {
      "url": "/demo/demo_003_th.jpg",
      "width": 400,
      "height": 300,
      "weight": "9.60 KB"
    }
  },
  "demo_004": {
    "lg": {
      "url": "/demo/demo_004_lg.jpg",
      "width": 1900,
      "height": 1267,
      "weight": "73.54 KB"
    },
    "md": {
      "url": "/demo/demo_004_md.jpg",
      "width": 900,
      "height": 900,
      "weight": "29.64 KB"
    },
    "th": {
      "url": "/demo/demo_004_th.jpg",
      "width": 400,
      "height": 300,
      "weight": "6.38 KB"
    }
  },
  "demo_005": {
    "lg": {
      "url": "/demo/demo_005_lg.jpg",
      "width": 1900,
      "height": 1267,
      "weight": "201.45 KB"
    },
    "md": {
      "url": "/demo/demo_005_md.jpg",
      "width": 900,
      "height": 900,
      "weight": "76.40 KB"
    },
    "th": {
      "url": "/demo/demo_005_th.jpg",
      "width": 400,
      "height": 300,
      "weight": "13.48 KB"
    }
  }
};
