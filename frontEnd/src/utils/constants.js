const CATEGORIES = [
    { id: "c1", name: "Fixed-Wing UAVs", slug: "fixed-wing", color: "#00d4ff" },
    { id: "c2", name: "Rotary UAVs", slug: "rotary", color: "#ff6b35" },
    { id: "c3", name: "Swarm Systems", slug: "swarm", color: "#a855f7" },
    { id: "c4", name: "Defense Tech", slug: "defense", color: "#22c55e" },
    { id: "c5", name: "Propulsion", slug: "propulsion", color: "#eab308" },
    { id: "c6", name: "Avionics", slug: "avionics", color: "#ec4899" },
  ];
  
  const TAGS = ["VTOL","BVLOS","AI Navigation","Payload","ISR","Electronic Warfare","Counter-UAV","Hydrogen Fuel","LiDAR","SAR","Autonomy","Formation Flight"];
  const INITIAL_POSTS = [
    {
      id: "p1", title: "MALE UAV Systems: Beyond Visual Line of Sight Operations",
      slug: "male-uav-bvlos", categoryId: "c1", tags: ["BVLOS","ISR","Autonomy"],
      author: "Wing Cdr. Arjun Mehta", authorRole: "Aerospace Systems Engineer",
      excerpt: "Medium Altitude Long Endurance UAVs are redefining persistent surveillance capabilities in contested airspace, with advanced BVLOS protocols enabling 36-hour mission windows.",
      content: `## Introduction\n\nMALE UAV systems represent the pinnacle of unmanned persistent ISR capability. Operating at altitudes between 10,000–45,000 feet, these platforms bridge the gap between tactical UAS and strategic HALE systems.\n\n## Key Technical Parameters\n\n**Endurance**: Modern MALE systems achieve 24-48 hour endurance through advanced aerodynamic profiles and efficient turboprop/turbofan engines.\n\n**Payload Integration**: Multi-spectral EO/IR turrets, SAR radar, SIGINT pods, and communications relay packages form the backbone of MALE mission systems.\n\n## BVLOS Regulatory Framework\n\nIndia's DGCA Digital Sky platform provides the regulatory backbone for BVLOS operations. UTM (Unmanned Traffic Management) protocols are essential for deconflicted airspace usage in dense environments.\n\n## Challenges\n\n1. Spectrum management in contested RF environments\n2. Anti-spoofing and anti-jamming navigation\n3. Sense-and-avoid integration with manned aviation\n4. Maintenance of data links across long-range missions\n\n## Future Outlook\n\nThe integration of AI-powered mission autonomy will reduce operator workload while enhancing threat response. India's TAPAS and Rustom-II programs demonstrate indigenous capability in this segment.`,
      pinned: true, featured: true, readTime: 8, views: 4821,
      publishedAt: "2025-11-15", expiresAt: null, status: "published",
      coverGradient: "from-blue-600 to-cyan-400"
    },
    {
      id: "p2", title: "Swarm Drone Warfare: Coordinated Autonomous Attack Systems",
      slug: "swarm-drone-warfare", categoryId: "c3", tags: ["Swarm","Electronic Warfare","AI Navigation","Formation Flight"],
      author: "Dr. Priya Nambiar", authorRole: "Defense Systems Analyst",
      excerpt: "Swarm intelligence algorithms enable hundreds of low-cost drones to operate as a unified weapon system, challenging traditional air defense paradigms.",
      content: `## The Swarm Paradigm\n\nSwarm drone warfare leverages distributed intelligence where no single node is critical, making the system inherently resilient to attrition. Each drone in the swarm maintains local awareness while contributing to collective mission objectives.\n\n## Communication Architecture\n\nMesh networking protocols enable peer-to-peer communication without centralized control. Ad-hoc MANET (Mobile Ad-hoc Network) architectures allow dynamic re-routing as nodes are lost.\n\n## Attack Vectors\n\n**Saturation Attacks**: Overwhelming point-defense systems through sheer numerical advantage.\n\n**Distributed SEAD**: Suppression of Enemy Air Defenses through coordinated multi-axis approaches.\n\n**Loitering Munitions Clusters**: Groups of kamikaze drones that self-organize into optimal attack formations.\n\n## Counter-Swarm Technologies\n\n- High-power microwave (HPM) systems\n- Directed energy weapons\n- AI-driven interceptor swarms\n- Electronic jamming umbrellas\n\n## Case Study: Nagorno-Karabakh\n\nThe 2020 conflict demonstrated operational swarm tactics using Harop loitering munitions, validating the theoretical swarm warfare model in a live contested environment.`,
      pinned: false, featured: true, readTime: 12, views: 7234,
      publishedAt: "2025-12-01", expiresAt: null, status: "published",
      coverGradient: "from-purple-600 to-pink-500"
    },
    {
      id: "p3", title: "Hydrogen Fuel Cell UAVs: The Future of Zero-Emission Long Endurance Flight",
      slug: "hydrogen-fuel-cell-uav", categoryId: "c5", tags: ["Hydrogen Fuel","Payload","BVLOS"],
      author: "Sqn. Ldr. Rohan Desai", authorRole: "Propulsion Research Scientist",
      excerpt: "Hydrogen fuel cells offer 3x the energy density of lithium batteries with zero-emission operation, enabling silent, persistent UAV missions over sensitive areas.",
      content: `## Why Hydrogen?\n\nLithium-polymer batteries limit most electric UAVs to 30-45 minute flight times. Hydrogen fuel cells change this equation fundamentally, offering specific energy of 1000+ Wh/kg versus Li-Po's 250 Wh/kg.\n\n## System Architecture\n\nA hydrogen fuel cell UAV system comprises:\n1. **Proton Exchange Membrane (PEM) fuel cell stack**\n2. **Compressed H2 storage tanks** (700 bar composite cylinders)\n3. **Hybrid battery buffer** for peak power demands\n4. **Thermal management system** for heat dissipation\n\n## Operational Benefits\n\n- **Silent operation**: Fuel cells produce no combustion noise, only water vapor\n- **Extended endurance**: 4-8 hours for multi-rotor platforms\n- **Zero thermal signature**: Critical for low-observable reconnaissance missions\n\n## Current Limitations\n\nHydrogen infrastructure remains the primary constraint. Safe field storage and dispensing protocols for military environments require specialized logistics chains.\n\n## Indigenous Programs\n\nNAL Bangalore is developing hydrogen fuel cell propulsion for the Rustom series under DRDO sponsorship, targeting 12+ hour endurance for border surveillance missions.`,
      pinned: false, featured: false, readTime: 10, views: 3156,
      publishedAt: "2025-12-10", expiresAt: null, status: "published",
      coverGradient: "from-yellow-500 to-orange-500"
    },
    {
      id: "p4", title: "Counter-UAV Systems: India's Multi-Layered Air Defense Architecture",
      slug: "counter-uav-india", categoryId: "c4", tags: ["Counter-UAV","Electronic Warfare","LiDAR"],
      author: "Brig. (Retd.) Vikram Choudhary", authorRole: "Air Defense Strategist",
      excerpt: "India's C-UAV ecosystem combines kinetic interceptors, directed energy weapons, and AI-driven C2 systems to neutralize adversarial drone threats across multiple altitude bands.",
      content: `## Threat Landscape\n\nThe January 2022 Jammu Air Force station attack demonstrated that small commercial drones can be weaponized for precision strikes, forcing a fundamental reassessment of base defense protocols across all three services.\n\n## Detection Layer\n\n**RF Detection**: Passive monitoring of drone command frequencies using wideband receivers.\n\n**Radar Systems**: Low-altitude gap-filler radars (Arudhra, Rohini) modified for micro-UAV tracking.\n\n**Acoustic Sensors**: AI-driven sound classification systems for close-range drone detection.\n\n**EO/IR Cameras**: Pan-tilt cameras with deep learning classifiers for visual confirmation.\n\n## Neutralization Options\n\n1. **Soft Kill**: RF jammers disrupting C2 links and GPS navigation\n2. **Cyber Takeover**: Spoofing GPS to redirect drone to controlled crash zones\n3. **Hard Kill Kinetic**: Gun-based systems (RAPID) using AI fire control\n4. **Directed Energy**: DRDO's DURGA-II laser weapon system (10 kW class)\n\n## Integration Framework\n\nThe IACCS (Integrated Air Command and Control System) provides the sensor fusion backbone, correlating inputs from all detection layers for automated threat prioritization.`,
      pinned: true, featured: false, readTime: 14, views: 9012,
      publishedAt: "2025-10-20", expiresAt: "2026-06-30", status: "published",
      coverGradient: "from-green-600 to-teal-500"
    },
    {
      id: "p5", title: "Synthetic Aperture Radar on UAVs: All-Weather ISR Capability",
      slug: "sar-uav-isr", categoryId: "c6", tags: ["SAR","ISR","Payload"],
      author: "Dr. Meera Iyer", authorRole: "Remote Sensing Specialist",
      excerpt: "SAR-equipped UAVs provide high-resolution ground mapping through clouds, darkness, and adverse weather, revolutionizing persistent area surveillance for border security.",
      content: `## SAR Fundamentals\n\nSynthetic Aperture Radar builds a large virtual antenna by moving a smaller antenna along a flight path. The coherent processing of returns creates imagery with resolution comparable to optical sensors, regardless of atmospheric conditions.\n\n## UAV SAR Integration Challenges\n\n**Size, Weight, and Power (SWaP)**: Miniaturizing SAR from aircraft to UAV scale while maintaining image quality requires advanced MMIC (Monolithic Microwave Integrated Circuit) design.\n\n**Motion Compensation**: UAV airframes are inherently less stable than manned aircraft. INS/GPS motion compensation algorithms are critical for phase coherent SAR processing.\n\n**Data Rates**: High-resolution SAR generates enormous data volumes. On-board AI processing or data downlink through high-bandwidth SATCOM links is essential.\n\n## Applications\n\n- **Ground Moving Target Indicator (GMTI)**: Tracking vehicle movements under camouflage netting\n- **Change Detection**: Identifying new construction, excavation, or military buildup\n- **Maritime Surveillance**: Ship tracking through storm conditions\n- **Disaster Response**: Flood mapping and infrastructure assessment\n\n## Indian Programs\n\nSAC Ahmedabad is developing RISAT-derived SAR technologies for integration with DRDO's long-endurance UAV platforms.`,
      pinned: false, featured: true, readTime: 11, views: 5678,
      publishedAt: "2025-11-28", expiresAt: null, status: "published",
      coverGradient: "from-pink-600 to-red-500"
    },
    {
      id: "p6", title: "VTOL UAVs for Naval Frigate Operations: Launch and Recovery at Sea",
      slug: "vtol-naval-uav", categoryId: "c2", tags: ["VTOL","Payload","Autonomy"],
      author: "Cdr. Suresh Pillai", authorRole: "Naval Aviation Systems Engineer",
      excerpt: "Ship-based VTOL UAVs extend a frigate's sensor horizon to 200+ km, providing over-the-horizon targeting and ASW search capability without requiring full carrier aviation infrastructure.",
      content: `## Naval VTOL Requirements\n\nShip-based UAV operations impose unique constraints: confined deck space, ship motion compensation, salt spray resistance, and rapid recovery in sea states up to SS4.\n\n## Deck Handling Systems\n\n**Rapid Securing Device (RSD)**: Active deck handling systems use robotic arms to capture returning UAVs in high sea states, eliminating pilot skill dependency.\n\n**Folding Rotor Designs**: Compact stowage below decks requires folding rotor blades and tail structures that deploy reliably in wet conditions.\n\n## Mission Systems Integration\n\nNaval UAVs integrate with ship combat management systems (CMS) through open architecture mission systems, sharing tactical pictures via Link 16/22 datalinks.\n\n**Anti-Submarine Warfare (ASW)**: Magnetic Anomaly Detector (MAD) boom and dipping sonar integration extends ASW search pattern coverage.\n\n**Surface Search**: ISAR (Inverse SAR) processing of maritime radar returns enables vessel classification at long range.\n\n## HAL Deck-Based RUAV\n\nHAL's Rotary Wing Research and Design Centre is developing a shipboard RUAV variant with folding tail boom, engine marinization package, and deck handling interface compatible with IN frigates and destroyers.`,
      pinned: false, featured: false, readTime: 9, views: 4123,
      publishedAt: "2025-12-05", expiresAt: null, status: "published",
      coverGradient: "from-blue-800 to-indigo-500"
    },
  ];
  
  export { CATEGORIES, TAGS ,INITIAL_POSTS};