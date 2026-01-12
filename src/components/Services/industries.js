export const industries = [
  {
    slug: "automotive-auto-components",
    icon: "/assets/cad-design-1.jpg",
    title: "Automotive & Auto Components",
    description:
      "Our range includes: Sheet Metal Parts, Brackets, Mufflers, Chassis Parts",
    explanation:
      "Precision sheet metal parts including brackets, chassis, and mufflers. Sizes range up to 2 m with thickness 1–10 mm. Tested for durability with tolerances within ±0.2 mm.",
    products: [
      {
        name: "Brackets",
        images: ["/assets/engine-1.jpg", "/assets/engine-2.jpg"],
        productPrice: "2,500",
        minOrder: "30",
        productDetails: [
          { label: "Material", value: "Mild Steel" },
          { label: "Thickness", value: "5 mm" },
          { label: "Process", value: "Laser Cutting & CNC Bending" },
        ],
      },
      {
        name: "Mufflers",
        images: ["/assets/muffler-1.jpg", "/assets/muffler-2.jpg"],
        productPrice: "3,500",
        minOrder: "20",
        productDetails: [
          { label: "Material", value: "Stainless Steel" },
          { label: "Thickness", value: "3 mm" },
          { label: "Process", value: "Laser Cutting & Welding" },
        ],
      },
      {
        name: "Chassis Parts",
        images: ["/assets/chassis-1.jpg"],
        productPrice: "4,500",
        minOrder: "10",
        productDetails: [
          { label: "Material", value: "Aluminum" },
          { label: "Thickness", value: "6 mm" },
          { label: "Process", value: "CNC Bending" },
        ],
      },
      {
        name: "Sheet Metal Parts",
        images: ["/assets/chassis-2.jpg"],
        productPrice: "4,200",
        minOrder: "15",
        productDetails: [
          { label: "Material", value: "Mild Steel, Aluminum" },
          { label: "Thickness", value: "2-8 mm" },
          { label: "Process", value: "Laser Cutting & CNC Bending" },
        ],
      },
    ],
  },
  {
    slug: "construction-infrastructure",
    icon: "/assets/cad-design-2.jpg",
    title: "Construction & Infrastructure",
    description:
      "Our range includes: Structural Steel, Railings, Architectural Panels",
    explanation:
      "Structural steel, railings, staircases, and panels built for strength. Supports loads up to 500 kg/m²; lengths from 2–10 m. High-quality finishing ensures long-lasting performance.",
    products: [
      {
        name: "Structural Steel",
        images: ["/assets/steel-1.jpg", "/assets/steel-2.jpg"],
        productPrice: "1,500",
        minOrder: "20",
        productDetails: [
          { label: "Material", value: "Mild Steel, Stainless Steel" },
          { label: "Max Length", value: "6000 mm" },
          { label: "Automation Grade", value: "Manual & Semi-automatic" },
        ],
      },
      {
        name: "Railings",
        images: ["/assets/railing-1.jpg"],
        productPrice: "2,200",
        minOrder: "10",
        productDetails: [
          { label: "Material", value: "Stainless Steel" },
          { label: "Finish", value: "Powder Coated" },
          { label: "Automation Grade", value: "Semi-automatic" },
        ],
      },
      {
        name: "Architectural Panels",
        images: ["/assets/staircase-1.jpg"],
        productPrice: "3,000",
        minOrder: "5",
        productDetails: [
          { label: "Material", value: "Mild Steel" },
          { label: "Finish", value: "Painted" },
          { label: "Automation Grade", value: "Semi-automatic" },
        ],
      },
    ],
  },
  {
    slug: "electrical-electronics",
    icon: "/assets/cad-design-3.jpg",
    title: "Electrical & Electronics",
    description:
      "Our range includes: Control Panels, Enclosures, Cabinets, Bus bars",
    explanation:
      "Control panels, enclosures, cabinets, and bus bars. Sizes 200×200 mm to 2000×1500 mm, voltages up to 415 V, currents up to 500 A. Precision fabrication with ±0.5 mm tolerance.",
    products: [
      {
        name: "Control Panels",
        images: ["/assets/panel-1.jpg", "/assets/panel-2.jpg"],
        productPrice: "500",
        minOrder: "10",
        productDetails: [
          { label: "Material", value: "Mild Steel, Aluminum" },
          { label: "Finish", value: "Powder Coated / Painted" },
          { label: "Voltage", value: "110-230V" },
          { label: "Automation Grade", value: "Semi-automatic" },
        ],
      },
      {
        name: "Cabinets",
        images: ["/assets/enclosure-1.jpg"],
        productPrice: "750",
        minOrder: "5",
        productDetails: [
          { label: "Material", value: "Stainless Steel" },
          { label: "Finish", value: "Painted" },
          { label: "Automation Grade", value: "Semi-automatic" },
        ],
      },
      {
        name: "Bus bars",
        images: ["/assets/enclosure-2.jpg"],
        productPrice: "800",
        minOrder: "5",
        productDetails: [
          { label: "Material", value: "Copper / Aluminum" },
          { label: "Finish", value: "Bare / Coated" },
          { label: "Automation Grade", value: "Semi-automatic" },
        ],
      },
    ],
  },
  {
    slug: "signage-advertising",
    icon: "/assets/cad-design.png",
    title: "Signage & Advertising",
    description: "Our range includes: Laser-cut Signage, Decorative Panels",
    explanation:
      "Laser-cut signage and decorative panels for branding. Sizes up to 3 m wide × 2 m high, sheet thickness 1–5 mm. Durable and visually appealing for indoor and outdoor use.",
    products: [
      {
        name: "Laser-cut Signage",
        images: ["/assets/signage-1.jpg", "/assets/signage-2.jpg"],
        productPrice: "4,500",
        minOrder: "30",
        productDetails: [
          { label: "Material", value: "Aluminum, Stainless Steel" },
          { label: "Thickness", value: "1-5 mm" },
          { label: "Finish", value: "Powder Coated" },
        ],
      },
      {
        name: "Decorative Panels",
        images: ["/assets/decor-panel-1.jpg"],
        productPrice: "3,800",
        minOrder: "20",
        productDetails: [
          { label: "Material", value: "Aluminum" },
          { label: "Finish", value: "Painted" },
          { label: "Automation Grade", value: "Manual & Semi-automatic" },
        ],
      },
    ],
  },
  {
    slug: "furniture-interior-design",
    icon: "/assets/cnc-machine-1.jpg",
    title: "Furniture & Interior Design",
    description: "Our range includes: Metal Furniture, Decorative Panels",
    explanation:
      "Custom metal furniture, partitions, and panels. Heights and widths 1.2–2.5 m, sheet thickness 1–6 mm. Stylish, durable designs with precise finishes.",
    products: [
      {
        name: "Metal Furniture",
        images: ["/assets/furniture-1.jpg"],
        productPrice: "5,500",
        minOrder: "20",
        productDetails: [
          { label: "Material", value: "Stainless Steel, Aluminum" },
          { label: "Finish", value: "Powder Coated / Painted" },
          { label: "Max Panel Size", value: "2000x4000 mm" },
        ],
      },
      {
        name: "Decorative Panels",
        images: ["/assets/interior-panel-1.jpg"],
        productPrice: "4,800",
        minOrder: "15",
        productDetails: [
          { label: "Material", value: "Aluminum" },
          { label: "Finish", value: "Powder Coated" },
          { label: "Automation Grade", value: "Semi-automatic" },
        ],
      },
    ],
  },
  {
    slug: "aerospace-defense",
    icon: "/assets/cnc-machine-2.jpg",
    title: "Aerospace & Defense",
    description:
      "Our range includes: Precision Sheet Metal, Defense Components",
    explanation:
      "High-precision components with tolerances ±0.05 mm. Sizes up to 2 m, thickness 0.5–5 mm. Complies with AS9100 standards for reliability in critical applications.",
    products: [
      {
        name: "Precision Sheet Metal",
        images: ["/assets/aero-1.jpg"],
        productPrice: "3,500",
        minOrder: "15",
        productDetails: [
          { label: "Material", value: "Aluminum, Titanium" },
          { label: "Tolerance", value: "±0.05 mm" },
          { label: "Automation Grade", value: "CNC & Semi-automatic" },
        ],
      },
      {
        name: "Defense Components",
        images: ["/assets/aero-2.jpg"],
        productPrice: "5,500",
        minOrder: "10",
        productDetails: [
          { label: "Material", value: "Stainless Steel, Aluminum" },
          { label: "Finish", value: "Powder Coated" },
          { label: "Automation Grade", value: "CNC" },
        ],
      },
    ],
  },
  {
    slug: "agriculture-equipment",
    icon: "/assets/cnc-machine-3.jpg",
    title: "Agricultural Equipment",
    description: "Our range includes: Tractor Parts, Harvester Components",
    explanation:
      "Sheet metal parts for tractors, harvesters, and machinery. Thickness 2–8 mm, supports loads up to 600 kg. Durable, resilient components for high productivity.",
    products: [
      {
        name: "Tractor Parts",
        images: ["/assets/tractor-1.jpg"],
        productPrice: "200",
        minOrder: "30",
        productDetails: [
          { label: "Material", value: "Mild Steel, Aluminum" },
          { label: "Thickness", value: "2-8 mm" },
          { label: "Automation Grade", value: "Manual & Semi-automatic" },
        ],
      },
      {
        name: "Harvester Components",
        images: ["/assets/harvester-1.jpg"],
        productPrice: "350",
        minOrder: "20",
        productDetails: [
          { label: "Material", value: "Mild Steel" },
          { label: "Process", value: "Laser Cutting" },
          { label: "Automation Grade", value: "Manual & Semi-automatic" },
        ],
      },
    ],
  },
  {
    slug: "industrial-machinery",
    icon: "/assets/cnc.png",
    title: "Industrial Machinery & Equipment",
    description: "Our range includes: Machine Housings, Industrial Frames",
    explanation:
      "Machine covers, housings, and frames. Sizes up to 4 m × 2 m, thickness 3–12 mm; supports industrial loads up to 800 kg. Precision fabrication with ±0.3 mm tolerance.",
    products: [
      {
        name: "Machine Housings",
        images: ["/assets/machine-1.jpg"],
        productPrice: "400",
        minOrder: "10",
        productDetails: [
          { label: "Material", value: "Mild Steel, Stainless Steel" },
          { label: "Max Size", value: "3000x1500 mm" },
          { label: "Automation Grade", value: "Semi-automatic" },
          { label: "Power", value: "10HP" },
        ],
      },
      {
        name: "Industrial Frames",
        images: ["/assets/machine-2.jpg"],
        productPrice: "500",
        minOrder: "8",
        productDetails: [
          { label: "Material", value: "Mild Steel" },
          { label: "Process", value: "CNC Bending" },
          { label: "Automation Grade", value: "Semi-automatic" },
        ],
      },
    ],
  },
  {
    slug: "renewable-energy",
    icon: "/assets/laser-cutting.png",
    title: "Renewable Energy",
    description: "Our range includes: Solar Panel Mounts, Wind Brackets",
    explanation:
      "Solar panel mounts and wind brackets. Heights up to 5 m, sheet thickness 2–6 mm; supports panels up to 2 kW. Durable, corrosion-resistant solutions for green energy.",
    products: [
      {
        name: "Solar Panel Mounts",
        images: ["/assets/solar-1.jpg"],
        productPrice: "900",
        minOrder: "60",
        productDetails: [
          { label: "Material", value: "Aluminum, Stainless Steel" },
          { label: "Finish", value: "Powder Coated" },
          { label: "Max Length", value: "2500 mm" },
        ],
      },
      {
        name: "Wind Brackets",
        images: ["/assets/wind-1.jpg"],
        productPrice: "1,200",
        minOrder: "40",
        productDetails: [
          { label: "Material", value: "Stainless Steel" },
          { label: "Finish", value: "Powder Coated" },
        ],
      },
    ],
  },
  {
    slug: "food-processing-pharma",
    icon: "/assets/laser-cutting-2.png",
    title: "Food Processing & Pharma",
    description: "Our range includes: Stainless Steel Trays, Containers",
    explanation:
      "Stainless steel trays, enclosures, and containers. Sizes 0.5–2 m, thickness 1–5 mm. 100% corrosion-resistant and hygienic for critical applications.",
    products: [
      {
        name: "Stainless Steel Trays",
        images: ["/assets/tray-1.jpg"],
        productPrice: "100",
        minOrder: "30",
        productDetails: [
          { label: "Material", value: "Stainless Steel" },
          { label: "Finish", value: "Polished / Food-grade" },
          { label: "Max Size", value: "2000x1000 mm" },
        ],
      },
      {
        name: "Containers",
        images: ["/assets/container-1.jpg"],
        productPrice: "150",
        minOrder: "20",
        productDetails: [
          { label: "Material", value: "Stainless Steel" },
          { label: "Finish", value: "Polished / Food-grade" },
        ],
      },
    ],
  },
  {
    slug: "marine-shipping",
    icon: "/assets/laser-cutting-3.png",
    title: "Marine & Shipping",
    description: "Our range includes: Marine Sheet Metal, Aluminum Works",
    explanation:
      "Stainless/aluminum components for ships and equipment. Lengths up to 3 m, thickness 2–8 mm; corrosion resistance up to 5,000 hours salt spray test. Long-lasting and reliable at sea.",
    products: [
      {
        name: "Marine Sheet Metal",
        images: ["/assets/marine-1.jpg"],
        productPrice: "700",
        minOrder: "20",
        productDetails: [
          { label: "Material", value: "Stainless Steel" },
          { label: "Corrosion Resistance", value: "High" },
          { label: "Automation Grade", value: "Semi-automatic" },
          { label: "Max Length", value: "3000 mm" },
        ],
      },
      {
        name: "Aluminum Works",
        images: ["/assets/marine-2.jpg"],
        productPrice: "900",
        minOrder: "15",
        productDetails: [
          { label: "Material", value: "Aluminum" },
          { label: "Corrosion Resistance", value: "High" },
        ],
      },
    ],
  },
  {
    slug: "general-fabrication",
    icon: "/assets/laser-machine-1.jpg",
    title: "General Fabrication",
    description: "Our range includes: Custom Prototypes, One-off Sheet Metal",
    explanation:
      "Custom fabrication and prototypes. Sizes 0.5–3 m, thickness 1–10 mm; tolerance ±0.5 mm. Tailored one-off solutions with fast turnaround.",
    products: [
      {
        name: "Custom Prototypes",
        images: ["/assets/prototype-1.jpg"],
        productPrice: "600",
        minOrder: "70",
        productDetails: [
          { label: "Material", value: "Mild Steel, Stainless Steel, Aluminum" },
          { label: "Max Size", value: "Custom" },
          { label: "Automation Grade", value: "Manual & Semi-automatic" },
        ],
      },
      {
        name: "One-off Sheet Metal",
        images: ["/assets/oneoff-1.jpg"],
        productPrice: "750",
        minOrder: "50",
        productDetails: [
          { label: "Material", value: "Aluminum, Stainless Steel" },
          { label: "Process", value: "Laser Cutting & CNC Bending" },
        ],
      },
    ],
  },
];

// Helper function
export function getIndustryBySlug(slug) {
  return industries.find((ind) => ind.slug === slug);
}
