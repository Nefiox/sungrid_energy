import { FaChartLine, FaLeaf, FaHandsHelping, FaRecycle, FaHardHat, FaSolarPanel, FaWind, FaBatteryFull, FaTools, FaLaptopCode, FaServer, FaRobot, FaProjectDiagram } from "react-icons/fa";

export const sectors = [
  {
    icon: FaSolarPanel,
    title: "Utility-Scale Solar",
    desc: "Photovoltaic and concentrated solar power plants designed for maximizing yield. We handle complex EPC requirements for grid-connected mega projects.",
    href: "/services#solar"
  },
  {
    icon: FaWind,
    title: "Wind Energy",
    desc: "Onshore and offshore wind farms. Structurally robust engineering for turbines that endure extreme environmental conditions while delivering peak performance.",
    href: "/services#wind"
  },
  {
    icon: FaBatteryFull,
    title: "Energy Storage",
    desc: "Grid-scale Battery Energy Storage Systems. Essential for load leveling, peak shaving, and ensuring a resilient supply of renewable electricity.",
    href: "/services#bess"
  }
];

export const specializedServices = [
  {
    id: "epc",
    icon: FaHardHat,
    title: "EPC (Engineering, Procurement, Construction)",
    desc: "Turnkey delivery of utility-scale renewable energy assets. From initial geophysical surveys to final grid synchronization. We manage supply chain volatility and regulatory compliance natively.",
    capabilities: ["Front-End Engineering Design (FEED)", "Global Procurement", "High-Voltage Infrastructure", "Turnkey Construction Management"]
  },
  {
    id: "oandm",
    icon: FaTools,
    title: "Operations & Maintenance (O&M)",
    desc: "Maximizing asset yield and extending lifespan through predictive maintenance and real-time SCADA monitoring. Our O&M teams ensure your plant performs above guaranteed capacity factors.",
    capabilities: ["Predictive Maintenance Analytics", "Asset Optimization", "Drone & Thermography Inspections", "24/7 Remote Monitoring Center"]
  },
  {
    id: "consulting",
    icon: FaChartLine,
    title: "Strategic Consulting",
    desc: "Guiding institutional investors and government bodies through the complexities of energy transition. We provide technical due diligence, yield assessments, and LCOE optimization strategies.",
    capabilities: ["Technical Due Diligence", "LCOE Optimization", "Regulatory & Permitting Strategy", "Independent Engineering (IE)"]
  }
];

export const technologies = [
  {
    icon: FaLaptopCode,
    title: "Digital Twin Infrastructure",
    desc: "We build high-fidelity digital replicas of all our utility-scale assets. This allows for risk-free simulation, precision engineering during the EPC phase, and life-cycle forecasting before breaking ground."
  },
  {
    icon: FaServer,
    title: "Advanced SCADA & Telemetry",
    desc: "Proprietary data aggregation systems that process millions of data points per second. Our control rooms monitor irradiance, wind shear, and grid frequency in real-time, allowing micro-second yield optimization."
  },
  {
    icon: FaRobot,
    title: "Predictive AI Maintenance",
    desc: "Machine learning algorithms analyze historic wear patterns of tracker motors, turbine gearboxes, and BESS inverters to predict failures weeks before they happen. Minimizing downtime to zero."
  },
  {
    icon: FaProjectDiagram,
    title: "Grid Dispatch Algorithms",
    desc: "Our automated market-bidding and dispatch algorithms calculate the optimal times to charge, hold, or discharge Battery Energy Storage Systems (BESS) based on spot prices and grid demand curves."
  }
];

export const esgPillars = [
  {
    icon: FaLeaf,
    title: "Environmental Impact",
    desc: "Deploying GW-scale assets strictly aligned with the Paris Agreement. Biodiversity preservation plans are embedded into every EPC contract from day zero.",
  },
  {
    icon: FaHandsHelping,
    title: "Social Governance",
    desc: "Prioritizing local job creation, fair labor standards across the global supply chain, and community wealth building in project host regions.",
  },
  {
    icon: FaChartLine,
    title: "Corporate Ethics",
    desc: "Radical transparency. All our operations conform to ISO 37001 anti-bribery standards, and we publish audited ESG reports annually.",
  },
  {
    icon: FaRecycle,
    title: "Circular Economy",
    desc: "End-of-life solar panel recycling and wind turbine blade repurposing programs. We guarantee 95% material recovery across all decommissioned energy assets.",
  }
];

export type Project = {
  id: string;
  title: string;
  category: string;
  capacity: string;
  location: string;
  co2: string;
  img: string;
  caseStudy: {
    client: string;
    duration: string;
    challenge: string;
    solution: string;
    outcomes: string[];
  }
};

export const projects: Project[] = [
  {
    id: "horizon-solar",
    title: "Horizon 1 Solar Park",
    category: "solar",
    capacity: "450 MW",
    location: "Atacama Desert, Chile",
    co2: "300k Tons/Yr",
    img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "Nordic Metals Consortium",
      duration: "18 Months",
      challenge: "Deploying a massive asset in one of the most arid environments on Earth. Extreme temperatures and heavy dust accumulation threatened string efficiency and inverter lifespan.",
      solution: "Engineered single-axis tracking systems integrated with autonomous dry-cleaning roaming robots. Deployed ruggedized central inverters in climate-controlled substations.",
      outcomes: [
        "Achieved a record 35.2% capacity factor in Year 1.",
        "Zero water footprint for O&M cleaning operations.",
        "Powers 100% of nearby copper extraction operations.",
      ]
    }
  },
  {
    id: "north-sea-wind",
    title: "Vanguard Offshore Phase II",
    category: "wind",
    capacity: "1.2 GW",
    location: "North Sea, UK",
    co2: "800k Tons/Yr",
    img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "UK National Grid & IPP Partners",
      duration: "36 Months",
      challenge: "Deep-water installation requiring massive monopile foundations in highly turbulent marine conditions, complicated by strict offshore ecological regulatory windows.",
      solution: "Utilized next-generation dynamically positioned heavy-lift vessels. Implemented bubble curtain technology during piling to mitigate acoustic impact on marine mammals.",
      outcomes: [
        "120 ultra-large turbines installed ahead of schedule.",
        "Levelized Cost of Energy (LCOE) reduced by 14% vs Phase I.",
        "Supplying baseload power to 1.5 million coastal homes.",
      ]
    }
  },
  {
    id: "desert-storage",
    title: "BESS Apex Alpha",
    category: "bess",
    capacity: "850 MWh",
    location: "Nevada, USA",
    co2: "Peak Load Shaving",
    img: "https://images.unsplash.com/photo-1558054665-fbe00cd7d920?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "Western Independent System Operator",
      duration: "12 Months",
      challenge: "Severe grid congestion and \"duck curve\" issues causing systemic risk of rolling blackouts during extreme summer heatwaves. Needed ultra-fast frequency response.",
      solution: "Deployed a decentralized lithium-iron-phosphate (LFP) matrix with high C-rate discharging. Integrated our proprietary SCADA for automated sub-second market bidding.",
      outcomes: [
        "Prevents 45+ critical grid frequency deviations annually.",
        "Achieves 98% round-trip efficiency.",
        "Stores excess mid-day solar for 6pm-9pm peak discharge.",
      ]
    }
  },
  {
    id: "alpine-hydro",
    title: "Iberian Solar Nexus",
    category: "solar",
    capacity: "220 MW",
    location: "Andalusia, Spain",
    co2: "150k Tons/Yr",
    img: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=800&auto=format&fit=crop",
    caseStudy: {
      client: "European Infrastructure Fund III",
      duration: "14 Months",
      challenge: "Agrivoltaic integration. The facility had to co-exist with a large-scale traditional olive plantation, requiring specialized spacing, height clearances, and modified albedos.",
      solution: "Designed custom elevated mounting structures spaced for heavy agricultural machinery. Used bifacial modules to benefit from the sun reflection off the dry agricultural soil.",
      outcomes: [
        "Crop yields maintained at 95% of historical averages.",
        "Micro-climate created by panel shading reduced soil evaporation.",
        "Generated an IRR of 11.4% for institutional investors.",
      ]
    }
  }
];
