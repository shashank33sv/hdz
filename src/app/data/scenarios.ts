import { FactoryScenario } from "../types/hazard";

export const FACTORY_SCENARIOS: FactoryScenario[] = [
  {
    id: "high-voltage-panel",
    name: "High-Voltage Panel Assembly",
    lineName: "Assembly Bay 04 - Switchgear",
    cameraId: "CAM-SWG-04",
    zoneCode: "ZONE-HV-A4",
    description:
      "415V/690V PrismaSeT low-voltage switchgear final busbar torque and dielectric inspection bay.",
    hazards: [
      {
        id: "HZ-01",
        title: "Exposed 415V Copper Busbar",
        category: "Electrical / Arc Flash",
        ehsType: "Unsafe Condition",
        severity: "Critical",
        confidence: 98.4,
        isoOshaCode: "NFPA 70E 130.7 / OSHA 1910.303(g)",
        description:
          "Live uninsulated 3-phase copper busbars are exposed inside an open cabinet door, creating an immediate electrocution and arc-flash blast risk.",
        correctiveAction:
          "De-energize feeder immediately, install polycarbonate insulating barrier, and verify zero-energy state.",
        lotoRequired: true,
        lotoProcedure: "LOTO-HV-415-B4",
        box_2d: [220, 150, 510, 320],
      },
      {
        id: "HZ-02",
        title: "Missing Arc-Flash Visor & Class 0 Gloves",
        category: "PPE Non-Compliance",
        ehsType: "Unsafe Act",
        severity: "Critical",
        confidence: 96.8,
        isoOshaCode: "NFPA 70E 130.5 / ISO 45001 8.1",
        description:
          "Technician is reaching toward energized switchgear with bare hands and no arc-rated face shield or voltage-rated gloves.",
        correctiveAction:
          "Halt panel work; technician must equip 12 cal/cm² arc-rated face shield, balaclava, and insulated gloves.",
        lotoRequired: true,
        lotoProcedure: "STOP-WORK-PPE",
        box_2d: [270, 360, 700, 490],
      },
      {
        id: "HZ-03",
        title: "Dielectric Oil Spill Near Power Conduit",
        category: "Slip / Chemical",
        ehsType: "Near Miss",
        severity: "High",
        confidence: 94.2,
        isoOshaCode: "OSHA 1910.22(a) / ISO 14001",
        description:
          "Uncontained oil puddle adjacent to energized floor conduit creates both a severe slip hazard and potential insulation degradation.",
        correctiveAction:
          "Deploy absorbent spill socks, isolate floor perimeter with cones, and inspect transformer seal.",
        lotoRequired: false,
        box_2d: [670, 490, 810, 680],
      },
      {
        id: "HZ-04",
        title: "Blocked Emergency Stop (E-Stop) Pedestal",
        category: "Emergency Access",
        ehsType: "Unsafe Condition",
        severity: "High",
        confidence: 95.1,
        isoOshaCode: "ISO 13850 / OSHA 1910.303(f)",
        description:
          "Staged wooden pallet and crate obstruct direct access to the emergency stop pedestal, delaying shutdown during an electrical fault.",
        correctiveAction:
          "Remove staged pallet immediately to restore 1.0m unobstructed emergency access clearance.",
        lotoRequired: false,
        box_2d: [440, 770, 710, 910],
      },
      {
        id: "HZ-05",
        title: "Ungrounded Enclosure Chassis Door",
        category: "Grounding / Bonding",
        ehsType: "Unsafe Condition",
        severity: "Medium",
        confidence: 91.7,
        isoOshaCode: "IEC 61439-1 / OSHA 1910.304(g)",
        description:
          "Protective earth (PE) bonding strap is disconnected, risking hazardous touch voltage on the metal enclosure door during a ground fault.",
        correctiveAction:
          "Reconnect 16mm² green/yellow braided PE bonding strap and torque M8 stud to 18 N·m.",
        lotoRequired: true,
        lotoProcedure: "LOTO-GND-04",
        box_2d: [300, 610, 520, 740],
      },
    ],
  },
  {
    id: "robotics-conveyor",
    name: "Automated Conveyor & Robotics Cell",
    lineName: "Robotics Cell 02 - Automated Conveyor",
    cameraId: "CAM-ROB-02",
    zoneCode: "ZONE-AUT-C2",
    description:
      "6-axis Lexium articulated pick-and-place cell with Modicon M580 safety PLC and roller transfer line.",
    hazards: [
      {
        id: "HZ-06",
        title: "Safety Light Curtain Beam Bypassed",
        category: "Machine Guarding",
        ehsType: "Unsafe Act",
        severity: "Critical",
        confidence: 99.1,
        isoOshaCode: "ISO 13855 / OSHA 1910.212",
        description:
          "OSSD safety light curtain emitter is covered/jumpered, disabling automatic cell stop if an operator enters the robot zone.",
        correctiveAction:
          "Remove opaque tape/jumper on OSSD emitter, reset safety relay, and log interlock tamper event.",
        lotoRequired: true,
        lotoProcedure: "LOTO-CELL-02-PLC",
        box_2d: [290, 90, 680, 210],
      },
      {
        id: "HZ-07",
        title: "Missing Conveyor Pinch-Point Guard",
        category: "Mechanical Pinch Point",
        ehsType: "Unsafe Condition",
        severity: "Critical",
        confidence: 97.3,
        isoOshaCode: "ISO 12100 / OSHA 1910.219",
        description:
          "Exposed roller drive chain and sprockets present a severe entanglement and amputation hazard during conveyor operation.",
        correctiveAction:
          "Stop conveyor drive, bolt OEM polycarbonate chain/sprocket guard in place before restart.",
        lotoRequired: true,
        lotoProcedure: "LOTO-CONV-DRV2",
        box_2d: [530, 270, 700, 460],
      },
      {
        id: "HZ-08",
        title: "Unsecured 6-Axis Robot Envelope Gate",
        category: "Robotics Safety",
        ehsType: "Near Miss",
        severity: "High",
        confidence: 94.9,
        isoOshaCode: "ISO 10218-2 / ANSI R15.06",
        description:
          "Perimeter safety gate is swung open while the articulated robot arm remains powered inside the operating envelope.",
        correctiveAction:
          "Close perimeter fence gate, engage trapped-key interlock, and clear teach mode.",
        lotoRequired: true,
        lotoProcedure: "LOTO-ROB-SERVO",
        box_2d: [190, 490, 560, 720],
      },
      {
        id: "HZ-09",
        title: "Trailing Pneumatic & Pendant Cable",
        category: "Housekeeping / Trip",
        ehsType: "Unsafe Condition",
        severity: "Medium",
        confidence: 89.6,
        isoOshaCode: "OSHA 1910.22(a)(1)",
        description:
          "Teach pendant and air lines are coiled across the operator walkway, creating a trip hazard and risk of cable crush damage.",
        correctiveAction:
          "Route pendant cable through overhead festoon or install high-visibility floor cable bridge.",
        lotoRequired: false,
        box_2d: [670, 570, 820, 750],
      },
      {
        id: "HZ-10",
        title: "Obstructed Servo Drive Cabinet Intake",
        category: "Thermal / Electrical",
        ehsType: "Unsafe Condition",
        severity: "High",
        confidence: 92.4,
        isoOshaCode: "IEC 60204-1 / NFPA 79",
        description:
          "Cardboard boxes stacked against cabinet ventilation louvers block airflow, risking drive overheating and thermal trip.",
        correctiveAction:
          "Clear cardboard boxes from louver intake; inspect filter pad and verify internal temp < 45°C.",
        lotoRequired: false,
        box_2d: [270, 770, 560, 920],
      },
    ],
  },
  {
    id: "chemical-soldering",
    name: "Chemical & Soldering Station",
    lineName: "Soldering & Flux Station 07",
    cameraId: "CAM-CHM-07",
    zoneCode: "ZONE-SMT-S7",
    description:
      "Lead-free PCB conformal coating, rosin flux soldering, and isopropyl alcohol (IPA) cleaning bench.",
    hazards: [
      {
        id: "HZ-11",
        title: "Local Fume Extractor Offline / Damper Closed",
        category: "Air Quality / Fumes",
        ehsType: "Unsafe Condition",
        severity: "Critical",
        confidence: 97.9,
        isoOshaCode: "OSHA 1910.1000 / ACGIH TLV",
        description:
          "Local exhaust ventilation (LEV) blast gate is closed and extractor is offline, exposing the operator to toxic rosin flux fumes.",
        correctiveAction:
          "Suspend soldering immediately; engage LEV blower, open blast gate, and verify 0.5 m/s face velocity.",
        lotoRequired: false,
        box_2d: [130, 230, 380, 430],
      },
      {
        id: "HZ-12",
        title: "Unlabeled Flammable IPA Solvent Drum",
        category: "HazMat / Chemical",
        ehsType: "Unsafe Condition",
        severity: "High",
        confidence: 95.6,
        isoOshaCode: "OSHA 1910.1200 GHS / NFPA 30",
        description:
          "Solvent drum lacks GHS hazard labeling and secondary spill containment, risking misidentification and flammable vapor release.",
        correctiveAction:
          "Affix GHS Flammable Liquid label, place drum on secondary spill bund, and attach grounding clip.",
        lotoRequired: false,
        box_2d: [430, 710, 740, 880],
      },
      {
        id: "HZ-13",
        title: "Missing ESD Wrist Strap & Chemical Goggles",
        category: "PPE / ESD Control",
        ehsType: "Unsafe Act",
        severity: "Medium",
        confidence: 91.2,
        isoOshaCode: "ANSI/ESD S20.20 / OSHA 1910.133",
        description:
          "Operator is handling energized/sensitive PCB assemblies and flux without splash goggles or grounded ESD wrist strap.",
        correctiveAction:
          "Operator must don ANSI Z87.1 splash goggles and connect 1 MΩ ESD wrist strap to bench ground.",
        lotoRequired: false,
        box_2d: [280, 450, 630, 610],
      },
      {
        id: "HZ-14",
        title: "Unattended Hot Soldering Iron Near Flux",
        category: "Thermal / Fire Risk",
        ehsType: "Near Miss",
        severity: "High",
        confidence: 93.8,
        isoOshaCode: "NFPA 51B / ISO 45001",
        description:
          "350°C soldering iron is resting directly on the ESD mat beside flammable rosin flux bottle, creating an ignition and burn hazard.",
        correctiveAction:
          "Return 350°C iron to ceramic holder, power down station, and relocate flammable rosin flux.",
        lotoRequired: true,
        lotoProcedure: "LOTO-BENCH-07",
        box_2d: [450, 240, 620, 410],
      },
      {
        id: "HZ-15",
        title: "Obstructed Emergency Eyewash Station",
        category: "Emergency Equipment",
        ehsType: "Unsafe Condition",
        severity: "Critical",
        confidence: 98.0,
        isoOshaCode: "ANSI Z358.1 / OSHA 1910.151(c)",
        description:
          "Utility cart blocks immediate 10-second access to the emergency eyewash station in a chemical handling zone.",
        correctiveAction:
          "Remove chemical tote cart blocking eyewash access; perform weekly tepid-water flush test.",
        lotoRequired: false,
        box_2d: [350, 50, 720, 200],
      },
    ],
  },
];
