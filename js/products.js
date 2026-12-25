/**
 * SJ Engineering — Product Catalogue Data
 * Source of truth: SJ_Engineering_website.pdf
 *
 * To swap any product image with a photo from the PDF, simply replace the
 * corresponding PNG file inside website/assets/ keeping the exact same filename,
 * or update the `image` property below.
 */

window.SJ_PRODUCTS = [
  {
    id: 'mcdp',
    code: '02 / WATER FOR INJECTION',
    category: 'water-steam',
    categoryLabel: 'Water & Pure Steam',
    title: 'Multi Column Distillation Plant (MCDP)',
    shortTitle: 'MCDP — WFI Generation',
    subtitle: 'A staged distillation system for producing Water for Injection (WFI).',
    inquiryValue: 'MCDP',
    capacityBadge: '50–6,000 LPH',
    highlightSpecs: [
      { label: 'Capacity Range', value: '50 – 6,000 LPH' },
      { label: 'Operating / Design', value: 'Staged Distillation • Heat Recovery' },
      { label: 'Automation Compliance', value: 'PLC • 21 CFR Part 11' },
      { label: 'Qualification Docs', value: 'DQ, IQ, OQ & FAT' }
    ],
    image: './assets/mcdp-wfi.jpg',
    imageAlt: 'Multi Column Distillation Plant (MCDP) stainless steel skid for WFI generation',
    icon: 'droplets',
    summary:
      'Produces low-conductivity, pyrogen/endotoxin-free WFI through a multi-stage distillation process with heat recovery to reduce operating cost.',
    fullDescription:
      'The Multi Column Distillation Plant (MCDP) produces low-conductivity, pyrogen/endotoxin-free Water for Injection (WFI) through a staged distillation process. Boiler steam is used in the first column; subsequent columns utilise the generated pure steam for further distillation. Condensers at the top complete condensation to deliver WFI. The system design focuses on effective heat recovery to optimise operating cost.',
    specs: [
      { label: 'Capacity Range', value: '50 – 6,000 litres per hour (LPH)' },
      { label: 'Output Quality', value: 'Low-conductivity, pyrogen / endotoxin-free WFI' },
      { label: 'Heating Principle', value: 'Staged distillation using boiler steam (1st column) & generated pure steam' },
      { label: 'Energy Design', value: 'Heat recovery architecture to reduce operating cost' },
      { label: 'Automation', value: 'PLC-based automatic control panel with online printing facility' },
      { label: 'Control Compliance', value: '21 CFR Part 11 compliant' },
      { label: 'Documentation', value: 'DQ, IQ, OQ & FAT package' }
    ],
    features: [
      'Capacity range: 50–6,000 litres per hour.',
      'PLC-based automatic control panel with online printing facility (21 CFR Part 11 compliant).',
      'Documentation package includes DQ, IQ, OQ and FAT.',
      'Designed around staged distillation and heat recovery to lower operating costs.'
    ],
    processSteps: [
      { step: '01', label: 'Boiler Steam Feed', detail: 'First column powered by utility boiler steam' },
      { step: '02', label: 'Staged Distillation', detail: 'Subsequent columns run on generated pure steam' },
      { step: '03', label: 'Top Condensation', detail: 'Integrated condensers complete WFI condensation' },
      { step: '04', label: 'Heat Recovery', detail: 'Thermal recovery reduces overall utility cost' }
    ],
    standards: ['cGMP', 'ASME BPE', '21 CFR Part 11', 'ISPE Vol. 5'],
    docs: ['DQ', 'IQ', 'OQ', 'FAT']
  },
  {
    id: 'psg',
    code: '03 / PURE STEAM',
    category: 'water-steam',
    categoryLabel: 'Water & Pure Steam',
    title: 'Pure Steam Generator (PSG)',
    shortTitle: 'Pure Steam Generator (PSG)',
    subtitle: 'Pure steam for sterilisation and critical hygiene applications.',
    inquiryValue: 'PSG',
    capacityBadge: '50–3,000 kg/hr',
    highlightSpecs: [
      { label: 'Capacity Range', value: '50 – 3,000 kg/hr' },
      { label: 'Operating / Design', value: '3 kg/cm² Sterile Pure Steam' },
      { label: 'Automation Compliance', value: 'PLC • 21 CFR Part 11' },
      { label: 'Qualification Docs', value: 'DQ, IQ, OQ & FAT' }
    ],
    image: './assets/psg-steam.jpg',
    imageAlt: 'Pure Steam Generator (PSG) vertical stainless steel skid inside a cleanroom',
    icon: 'flame',
    summary:
      'Generates low-conductivity, pyrogen/endotoxin-free sterile steam at 3 kg/cm² for tanks, fermenters, reactors, pipelines, and autoclaves.',
    fullDescription:
      'The Pure Steam Generator (PSG) is engineered to produce low-conductivity, pyrogen/endotoxin-free sterile steam for critical hygiene and sterilisation duties. Typical applications include sterilisation of storage tanks, fermenters, reactors, pipelines and autoclaves, as well as humidification of sterile areas.',
    specs: [
      { label: 'Capacity Range', value: '50 – 3,000 kg per hour' },
      { label: 'Operating Pressure', value: '3 kg/cm² pure steam output' },
      { label: 'Steam Quality', value: 'Low-conductivity, pyrogen / endotoxin-free sterile steam' },
      { label: 'Key Applications', value: 'Tanks, fermenters, reactors, pipelines, autoclaves & humidification' },
      { label: 'Automation', value: 'PLC-based automatic control panel with online printing facility' },
      { label: 'Control Compliance', value: '21 CFR Part 11 compliant' },
      { label: 'Documentation', value: 'DQ, IQ, OQ & FAT package' }
    ],
    features: [
      'Capacity range: 50–3,000 kg per hour.',
      'Designed to produce pure steam at 3 kg/cm² pressure.',
      'PLC-based automatic control panel with online printing facility (21 CFR Part 11 compliant).',
      'Documentation package includes DQ, IQ, OQ and FAT.'
    ],
    processSteps: [
      { step: '01', label: 'Feed Water Entry', detail: 'High-purity feed water enters evaporation column' },
      { step: '02', label: 'Steam Generation', detail: 'Controlled vaporisation produces sterile vapour' },
      { step: '03', label: 'Separation', detail: 'Removes droplets for pyrogen/endotoxin-free steam' },
      { step: '04', label: 'Sterile Supply', detail: 'Delivered at 3 kg/cm² to sterilisation points' }
    ],
    standards: ['cGMP', 'ASME BPE', 'ASME Sec. VIII', '21 CFR Part 11'],
    docs: ['DQ', 'IQ', 'OQ', 'FAT']
  },
  {
    id: 'liquid-oral',
    code: '04 / FORMULATION SYSTEMS',
    category: 'formulation-sterile',
    categoryLabel: 'Formulation & Sterile',
    title: 'Liquid Oral Manufacturing Plant',
    shortTitle: 'Liquid Oral Plant',
    subtitle: 'A configurable syrup manufacturing process for batch production.',
    inquiryValue: 'Liquid Oral Plant',
    capacityBadge: '100–20,000 L',
    highlightSpecs: [
      { label: 'Capacity Range', value: '100 – 20,000 Litres' },
      { label: 'Operating / Design', value: 'Vacuum-Rated • Sterilisable Vessels' },
      { label: 'Automation Compliance', value: 'PLC • 21 CFR Part 11' },
      { label: 'Qualification Docs', value: 'DQ, IQ, OQ & FAT' }
    ],
    image: './assets/liquid-oral-plant.jpg',
    imageAlt: 'Liquid Oral Manufacturing Plant with interconnected stainless steel mixing and storage vessels',
    icon: 'flask-conical',
    summary:
      'Vacuum-rated, sterilisable formulation vessels with optional bottom-entry stirrer, premix vessel, basket filter, and zero-hold-up filter press.',
    fullDescription:
      'A configurable batch formulation system designed for liquid oral syrup manufacturing. Sugar and water are charged to the sugar syrup vessel manually or by vacuum, prepared with stirring and electrical or steam heating (with optional activated carbon clarification). The syrup transfers through a basket filter to the manufacturing vessel for homogenisation and recirculation, before passing through a zero-hold-up filter press to the storage vessel.',
    specs: [
      { label: 'Batch Capacities', value: '100 – 20,000 litres' },
      { label: 'Vessel Rating', value: 'Vacuum-rated, sterilisable vessels' },
      { label: 'Heating Options', value: 'Electrical or steam heating with agitation' },
      { label: 'Filtration Stage', value: 'Basket filter & zero-hold-up filter press' },
      { label: 'Optional Modules', value: 'Bottom-entry stirrer & dedicated premix vessel' },
      { label: 'Automation', value: 'PLC-based automation (21 CFR Part 11 compliant)' },
      { label: 'Documentation', value: 'DQ, IQ, OQ & FAT package' }
    ],
    features: [
      'Batch capacities: 100–20,000 litres.',
      'Vacuum-rated vessels designed to be sterilisable.',
      'Optional bottom-entry stirrer and premix vessel, depending on process requirements.',
      'Vessels supplied with necessary accessories.',
      'PLC-based automation with 21 CFR Part 11 compliance.',
      'Documentation package includes DQ, IQ, OQ and FAT.'
    ],
    processSteps: [
      { step: '01', label: 'Syrup Charging', detail: 'Sugar & water charged manually or via vacuum' },
      { step: '02', label: 'Heating & Clarification', detail: 'Stirring, heating & optional activated carbon' },
      { step: '03', label: 'Manufacturing Vessel', detail: 'Via basket filter for homogenisation & recirculation' },
      { step: '04', label: 'Final Filtration', detail: 'Zero-hold-up filter press into storage vessel' }
    ],
    standards: ['cGMP', 'ASME Sec. VIII', 'ASME BPE', '21 CFR Part 11'],
    docs: ['DQ', 'IQ', 'OQ', 'FAT']
  },
  {
    id: 'sterile-vessels',
    code: '05 / STERILE PROCESSING',
    category: 'formulation-sterile',
    categoryLabel: 'Formulation & Sterile',
    title: 'Sterile Vessels (Process Vessels & Storage Tanks)',
    shortTitle: 'Sterile Vessels / Storage Tanks',
    subtitle: 'Manufacturing and holding vessels for liquid injectable applications.',
    inquiryValue: 'Sterile Vessels/Storage Tanks',
    capacityBadge: 'Custom Engineered',
    highlightSpecs: [
      { label: 'Capacity Range', value: 'Per Project Specification' },
      { label: 'Operating / Design', value: 'Online CIP/SIP • High-Grade Filtration' },
      { label: 'Automation Compliance', value: 'PLC • 21 CFR Part 11' },
      { label: 'Qualification Docs', value: 'DQ, IQ, OQ & FAT' }
    ],
    image: './assets/sterile-vessels.jpg',
    imageAlt: 'Sterile stainless steel process and holding vessel inside a cleanroom facility',
    icon: 'cylinder',
    summary:
      'For liquid injectable manufacturing and holding, designed for online CIP/SIP integration, high-grade filtration pairing, and low-maintenance PLC automation.',
    fullDescription:
      'Sterile process and holding vessels are purpose-built for the manufacture and storage of liquid injectable products. Vessels may be paired with suitable high-grade filtration and are engineered for seamless online Clean-in-Place (CIP) and Sterilisation-in-Place (SIP) integration with necessary sanitary accessories.',
    specs: [
      { label: 'Application Duty', value: 'Liquid injectable manufacturing & holding' },
      { label: 'Hygiene Integration', value: 'Online CIP & SIP compatible design' },
      { label: 'Filtration Pairing', value: 'Compatible with high-grade sterile filtration' },
      { label: 'Automation', value: 'PLC-based fully automated plant (21 CFR Part 11 compliant)' },
      { label: 'Operation Profile', value: 'Low-maintenance with reduced manual intervention' },
      { label: 'Supply Scope', value: 'Supplied with required sanitary accessories' },
      { label: 'Documentation', value: 'DQ, IQ, OQ & FAT package' }
    ],
    features: [
      'Designed for seamless integration with online CIP/SIP.',
      'PLC-based fully automated plant (21 CFR Part 11 compliant).',
      'Low-maintenance operation and reduced manual intervention.',
      'Documentation package includes DQ, IQ, OQ and FAT.'
    ],
    processSteps: [
      { step: '01', label: 'Batch Formulation', detail: 'Controlled sterile mixing & holding environment' },
      { step: '02', label: 'High-Grade Filtration', detail: 'Paired with suitable sterile filtration stages' },
      { step: '03', label: 'Online CIP Cycle', detail: 'Automated cleaning without disassembly' },
      { step: '04', label: 'Online SIP Cycle', detail: 'Steam sterilisation for microbial assurance' }
    ],
    standards: ['cGMP', 'ASME BPE', 'ASME Sec. VIII', '21 CFR Part 11'],
    docs: ['DQ', 'IQ', 'OQ', 'FAT']
  },
  {
    id: 'cip-sip',
    code: 'STERILE CLEANING & STERILISATION',
    category: 'cip-distribution',
    categoryLabel: 'CIP / SIP & Distribution',
    title: 'CIP & SIP Systems',
    shortTitle: 'CIP / SIP Systems',
    subtitle: 'Automated cleaning-in-place and sterilisation-in-place solutions.',
    inquiryValue: 'CIP/SIP',
    capacityBadge: 'GAMP 5 Aligned',
    highlightSpecs: [
      { label: 'Capacity Range', value: 'Sized to Vessels & Loops' },
      { label: 'Operating / Design', value: 'No-Disassembly CIP • Steam SIP' },
      { label: 'Automation Compliance', value: 'PLC • 21 CFR Part 11 • GAMP 5' },
      { label: 'Qualification Docs', value: 'Per Project URS & Discussion' }
    ],
    image: './assets/cip-sip-system.jpg',
    imageAlt: 'Mobile stainless steel CIP and SIP skid unit with sanitary pump and PLC panel',
    icon: 'sparkles',
    summary:
      'Cleans internal surfaces of pipes, vessels, and process equipment without disassembly and sterilises critical zones with PLC, 21 CFR Part 11, and GAMP 5 alignment.',
    fullDescription:
      'Clean-in-Place (CIP) systems clean the internal surfaces of pipes, vessels, and process equipment without requiring disassembly by circulating controlled cleaning solutions. Sterilisation-in-Place (SIP) uses steam to sanitise or sterilise internal surfaces wherever microbial control is critical. Systems feature PLC-based automation aligned with 21 CFR Part 11 and GAMP 5.',
    specs: [
      { label: 'CIP Function', value: 'Internal cleaning of pipes, vessels & equipment without disassembly' },
      { label: 'SIP Function', value: 'Steam sanitisation / sterilisation for critical microbial control' },
      { label: 'Automation', value: 'PLC-based automated sequence control' },
      { label: 'Compliance Alignment', value: '21 CFR Part 11 & GAMP 5 aligned' },
      { label: 'Integration', value: 'Pairs with sterile vessels, process lines & utility loops' },
      { label: 'Configuration', value: 'Tailored to project specifications & process duties' }
    ],
    features: [
      'Circulates cleaning solutions internally with zero equipment disassembly.',
      'Uses steam sterilisation (SIP) where microbial control is critical.',
      'PLC-based automation for consistent, repeatable cycles.',
      'Aligned with 21 CFR Part 11 and GAMP 5 guidelines.'
    ],
    processSteps: [
      { step: '01', label: 'Pre-Rinse', detail: 'Removes residual product from internal surfaces' },
      { step: '02', label: 'Chemical Wash', detail: 'Recirculates controlled cleaning solutions' },
      { step: '03', label: 'Final Rinse', detail: 'Flushes surfaces thoroughly without disassembly' },
      { step: '04', label: 'Steam SIP', detail: 'Sanitises/sterilises critical microbial zones' }
    ],
    standards: ['21 CFR Part 11', 'GAMP 5', 'cGMP', 'ASME BPE'],
    docs: ['QAP', 'FAT', 'IQ/OQ*']
  },
  {
    id: 'pou-wfi',
    code: '06 / DISTRIBUTION',
    category: 'cip-distribution',
    categoryLabel: 'CIP / SIP & Distribution',
    title: 'Point-of-Use (POU) WFI Cooler',
    shortTitle: 'POU WFI Cooler',
    subtitle: 'Cooling at the point where high-purity water is required.',
    inquiryValue: 'POU WFI Cooler',
    capacityBadge: 'Point-of-Use',
    highlightSpecs: [
      { label: 'Capacity Range', value: 'Per Application Point Demand' },
      { label: 'Operating / Design', value: 'TEMA / ASME BPE Referenced Cooler' },
      { label: 'Automation Compliance', value: 'PLC • 21 CFR Part 11' },
      { label: 'Qualification Docs', value: 'DQ, IQ, OQ & FAT' }
    ],
    image: './assets/pou-wfi-cooler-v2.jpg',
    imageAlt: 'Stainless steel Point-of-Use (POU) WFI Cooler unit installed inside a sterile pharmaceutical cleanroom',
    icon: 'thermometer-snowflake',
    summary:
      'Installed near application points to deliver cooled high-purity water on demand for pharmaceutical and biotechnology operations.',
    fullDescription:
      'A Point-of-Use Water for Injection (WFI) Cooler is installed directly near the application point to provide high-purity water at the required temperature and use location—rather than relying solely on central cooling and distribution. Positioned for demanding pharmaceutical and biotechnology applications, it combines PLC-based automation with low-maintenance operation.',
    specs: [
      { label: 'Installation Role', value: 'Local cooling near application / point-of-use location' },
      { label: 'Target Sectors', value: 'Pharmaceutical & biotechnology applications' },
      { label: 'Heat Exchanger Design', value: 'Engineered in line with TEMA / ASME BPE references' },
      { label: 'Automation', value: 'PLC-based fully automated plant (21 CFR Part 11 compliant)' },
      { label: 'Operation Profile', value: 'Low-maintenance with reduced manual intervention' },
      { label: 'Documentation', value: 'DQ, IQ, OQ & FAT package' }
    ],
    features: [
      'Localised cooling directly at the required high-purity water use point.',
      'Reduces reliance solely on central cooling and distribution loops.',
      'PLC-based fully automated plant with 21 CFR Part 11 compliance.',
      'Low-maintenance operation and reduced manual intervention.',
      'Documentation package includes DQ, IQ, OQ and FAT.'
    ],
    processSteps: [
      { step: '01', label: 'WFI Loop Tap', detail: 'Hot high-purity water enters from distribution loop' },
      { step: '02', label: 'Point-of-Use Cooling', detail: 'Compact sanitary heat exchanger lowers temperature' },
      { step: '03', label: 'Automated Monitoring', detail: 'PLC verifies readiness & operational parameters' },
      { step: '04', label: 'Demand Delivery', detail: 'High-purity water delivered straight to use point' }
    ],
    standards: ['ASME BPE', 'TEMA', '21 CFR Part 11', 'ISPE Vol. 5'],
    docs: ['DQ', 'IQ', 'OQ', 'FAT']
  },
  {
    id: 'water-storage-tank',
    code: '07 / WATER STORAGE',
    category: 'water-steam',
    categoryLabel: 'Water & Steam',
    title: 'Water Storage Tank (PW / WFI)',
    shortTitle: 'Water Storage Tank',
    subtitle: 'Hygienic stainless steel storage tanks for Purified Water (PW) and WFI.',
    inquiryValue: 'Water Storage Tank',
    capacityBadge: 'Custom Engineered',
    highlightSpecs: [
      { label: 'Capacity Range', value: 'Sized to Project Requirement' },
      { label: 'Operating / Design', value: 'ASME Sec. VIII Div. 1 • ASME BPE' },
      { label: 'Hygiene Integration', value: 'Spray Ball • Online CIP / SIP Ready' },
      { label: 'Qualification Docs', value: 'QAP, DQ, IQ, OQ & FAT*' }
    ],
    image: './assets/water-storage-tank.jpg',
    imageAlt: 'Vertical brushed 316L stainless steel PW/WFI Water Storage Tank inside a sterile pharmaceutical cleanroom',
    icon: 'database',
    summary:
      'Hygienic stainless steel storage tanks engineered for Purified Water (PW) and Water for Injection (WFI) holding and distribution loops.',
    fullDescription:
      'SJ Engineering manufactures custom-engineered stainless steel Water Storage Tanks designed for Purified Water (PW) and Water for Injection (WFI) holding and distribution duties across pharmaceutical, cosmetics, food & beverage, and dairy facilities. Tanks are engineered around cGMP and ASME (BPE) / Section VIII Division 1 references and can be integrated with sanitary spray balls, vent filtration, loop piping, and online CIP/SIP systems.',
    specs: [
      { label: 'Application Duty', value: 'Purified Water (PW) & Water for Injection (WFI) storage' },
      { label: 'Capacity Range', value: 'Custom-sized per project URS & loop demand' },
      { label: 'Design Standards', value: 'cGMP, ASME (BPE) & ASME Section VIII Division 1' },
      { label: 'Process Piping', value: 'ASME BPE / SA 270 sanitary connections' },
      { label: 'Hygiene Integration', value: 'Compatible with spray ball cleaning, vent filter & online CIP/SIP' },
      { label: 'Automation Option', value: 'PLC-based monitoring aligned with 21 CFR Part 11 (optional)' },
      { label: 'Documentation', value: 'QAP, Internal Test Reports, DQ, IQ, OQ & FAT (as applicable)' }
    ],
    features: [
      'Hygienic stainless steel construction designed for PW & WFI storage loops.',
      'Engineered around cGMP, ASME (BPE), and ASME Section VIII Division 1 standards.',
      'Compatible with vent filtration, spray ball cleaning, and online CIP/SIP.',
      'Documentation package (QAP, internal test reports, DQ, IQ, OQ & FAT) for applicable systems.'
    ],
    processSteps: [
      { step: '01', label: 'High-Purity Inlet', detail: 'Receives PW / WFI feed from generation system' },
      { step: '02', label: 'Hygienic Holding', detail: 'Sanitary vessel geometry with vent filter protection' },
      { step: '03', label: 'Loop Distribution', detail: 'Supplies continuous feed to plant use points' },
      { step: '04', label: 'CIP / SIP Ready', detail: 'Supports spray ball cleaning & sterilisation cycles' }
    ],
    standards: ['cGMP', 'ASME BPE', 'ASME Sec. VIII', 'SA 270'],
    docs: ['QAP', 'DQ', 'IQ', 'OQ', 'FAT']
  }
];
