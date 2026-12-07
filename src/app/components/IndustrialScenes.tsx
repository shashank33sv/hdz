import React from "react";
import { FactoryScenario } from "../types/hazard";

interface IndustrialScenesProps {
  scenarioId: FactoryScenario["id"];
}

export const IndustrialScenes: React.FC<IndustrialScenesProps> = ({
  scenarioId,
}) => {
  switch (scenarioId) {
    case "high-voltage-panel":
      return <HighVoltageScene />;
    case "robotics-conveyor":
      return <RoboticsConveyorScene />;
    case "chemical-soldering":
      return <ChemicalSolderingScene />;
  }
};

function SceneBackdrop({ label }: { label: string }) {
  return (
    <>
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <pattern
          id="floorGrid"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 60 0 L 0 0 0 60"
            fill="none"
            stroke="#475569"
            strokeWidth="0.7"
            strokeOpacity="0.4"
          />
        </pattern>
        <pattern
          id="hazardStripe"
          width="20"
          height="20"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="20" fill="#f59e0b" />
          <rect x="10" width="10" height="20" fill="#111827" />
        </pattern>
        <linearGradient id="copperGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>

      {/* Factory Back Wall */}
      <rect x="0" y="0" width="1200" height="460" fill="url(#wallGrad)" />
      {/* Wall Ribbing */}
      {[120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x) => (
        <line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="460"
          stroke="#334155"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
      ))}

      {/* Overhead Cable Tray & Conduit */}
      <rect x="0" y="34" width="1200" height="18" fill="#0f172a" />
      <line x1="0" y1="40" x2="1200" y2="40" stroke="#64748b" strokeWidth="2" />
      <line x1="0" y1="47" x2="1200" y2="47" stroke="#475569" strokeWidth="2" />
      {/* High-Bay LED Fixtures */}
      {[220, 600, 980].map((cx) => (
        <g key={cx}>
          <rect
            x={cx - 70}
            y="14"
            width="140"
            height="12"
            rx="3"
            fill="#e2e8f0"
          />
          <polygon
            points={`${cx - 65},26 ${cx + 65},26 ${cx + 150},180 ${cx - 150},180`}
            fill="#f8fafc"
            fillOpacity="0.04"
          />
        </g>
      ))}

      {/* Epoxy Factory Floor */}
      <rect x="0" y="460" width="1200" height="260" fill="url(#floorGrad)" />
      <rect x="0" y="460" width="1200" height="260" fill="url(#floorGrid)" />
      {/* Safety Walkway Line */}
      <line
        x1="0"
        y1="464"
        x2="1200"
        y2="464"
        stroke="#3DCD58"
        strokeWidth="3"
        strokeOpacity="0.8"
      />
      <rect x="0" y="695" width="1200" height="14" fill="url(#hazardStripe)" opacity="0.65" />

      {/* Schneider Electric Plant Signage */}
      <rect
        x="46"
        y="74"
        width="255"
        height="34"
        rx="4"
        fill="#0f172a"
        stroke="#3DCD58"
        strokeWidth="1.5"
      />
      <circle cx="66" cy="91" r="6" fill="#3DCD58" />
      <text
        x="82"
        y="96"
        fill="#f8fafc"
        fontSize="13"
        fontWeight="700"
        fontFamily="monospace"
      >
        {label}
      </text>
    </>
  );
}

function HighVoltageScene() {
  return (
    <svg
      viewBox="0 0 1200 720"
      className="w-full h-full select-none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="High-Voltage Panel Assembly Inspection Scene"
    >
      <SceneBackdrop label="SE-BAY-04 // PRISMASET 415V" />

      {/* Left Switchgear Cabinet (Open Door -> HZ-01 Exposed 415V Busbar) */}
      <g>
        {/* Cabinet Body */}
        <rect
          x="150"
          y="145"
          width="255"
          height="360"
          rx="4"
          fill="#475569"
          stroke="#94a3b8"
          strokeWidth="2"
        />
        {/* Open Interior Cavity */}
        <rect
          x="175"
          y="165"
          width="205"
          height="220"
          fill="#0f172a"
          stroke="#64748b"
          strokeWidth="2"
        />
        {/* 3-Phase Copper Busbars (L1, L2, L3) - EXPOSED */}
        <rect x="200" y="182" width="16" height="185" fill="url(#copperGrad)" />
        <rect x="235" y="182" width="16" height="185" fill="url(#copperGrad)" />
        <rect x="270" y="182" width="16" height="185" fill="url(#copperGrad)" />
        {/* Neutral & PE Bars */}
        <rect x="308" y="182" width="10" height="185" fill="#38bdf8" />
        {/* Busbar Insulators */}
        <rect x="192" y="210" width="136" height="12" rx="2" fill="#dc2626" />
        <rect x="192" y="320" width="136" height="12" rx="2" fill="#dc2626" />
        {/* Arc Spark Indicator */}
        <polygon
          points="243,255 256,238 250,256 266,254 248,274 252,258"
          fill="#fde047"
        />
        {/* Swung-Open Door */}
        <polygon
          points="150,145 96,170 96,520 150,505"
          fill="#64748b"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />
        {/* High Voltage Triangle */}
        <polygon
          points="122,250 138,280 106,280"
          fill="#facc15"
          stroke="#111827"
          strokeWidth="1.5"
        />
        <text x="119" y="276" fontSize="14" fontWeight="900" fill="#111827">
          ⚡
        </text>
        {/* Lower Breaker Bay */}
        <rect x="175" y="400" width="205" height="86" fill="#334155" stroke="#64748b" />
        <rect x="195" y="420" width="48" height="44" rx="2" fill="#1e293b" stroke="#3DCD58" />
        <rect x="260" y="420" width="48" height="44" rx="2" fill="#1e293b" stroke="#3DCD58" />
      </g>

      {/* Technician Silhouette Near Live Panel (HZ-02 Missing Arc-Flash Visor & Gloves) */}
      <g>
        {/* Floor Mat */}
        <rect x="425" y="495" width="150" height="35" rx="3" fill="#1e293b" stroke="#475569" />
        {/* Legs */}
        <rect x="476" y="380" width="20" height="115" rx="4" fill="#1d4ed8" />
        <rect x="504" y="380" width="20" height="115" rx="4" fill="#1d4ed8" />
        {/* Boots */}
        <rect x="472" y="490" width="26" height="14" rx="3" fill="#0f172a" />
        <rect x="502" y="490" width="26" height="14" rx="3" fill="#0f172a" />
        {/* Torso (Standard shirt, no arc-flash suit) */}
        <rect x="468" y="275" width="64" height="110" rx="8" fill="#334155" stroke="#64748b" />
        {/* Extended Arm Reaching Toward Live Panel */}
        <path
          d="M 472 295 L 390 318 L 395 335 L 478 318 Z"
          fill="#334155"
        />
        {/* Bare Hand (No Insulated Gloves) */}
        <circle cx="385" cy="327" r="9" fill="#f1c27d" />
        {/* Head (No Arc-Flash Visor / Helmet) */}
        <circle cx="500" cy="242" r="24" fill="#f1c27d" />
        <path d="M 477 236 Q 500 212 523 236 Z" fill="#1e293b" />
        {/* Wrench */}
        <rect x="366" y="315" width="22" height="6" rx="2" fill="#cbd5e1" transform="rotate(-25 375 318)" />
      </g>

      {/* Center-Right Switchgear Bay (HZ-05 Ungrounded Chassis Door) */}
      <g>
        <rect
          x="640"
          y="145"
          width="240"
          height="360"
          rx="4"
          fill="#475569"
          stroke="#94a3b8"
          strokeWidth="2"
        />
        {/* Schneider Green Header Strip */}
        <rect x="640" y="145" width="240" height="22" rx="2" fill="#3DCD58" />
        {/* Door Hinges & Panel */}
        <rect x="658" y="185" width="204" height="300" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
        {/* Digital Power Meter */}
        <rect x="705" y="205" width="110" height="58" rx="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="720" y="232" fill="#3DCD58" fontSize="14" fontFamily="monospace" fontWeight="700">
          415.2 V
        </text>
        <text x="720" y="250" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          PF 0.96 | 3PH
        </text>
        {/* Disconnected Ground Bonding Strap (HZ-05) */}
        <circle cx="760" cy="300" r="6" fill="#94a3b8" />
        <path
          d="M 760 300 Q 795 325 815 352"
          fill="none"
          stroke="#eab308"
          strokeWidth="5"
          strokeDasharray="8 4"
        />
        <circle cx="818" cy="356" r="5" fill="none" stroke="#ef4444" strokeWidth="2" />
        <text x="772" y="294" fill="#fca5a5" fontSize="10" fontFamily="monospace" fontWeight="700">
          PE OPEN
        </text>
      </g>

      {/* Power Conduit & Dielectric Oil Spill on Floor (HZ-03) */}
      <g>
        {/* Floor Conduit Pipe */}
        <rect x="575" y="510" width="210" height="18" rx="4" fill="#64748b" stroke="#94a3b8" />
        {/* Oil Spill Puddle */}
        <ellipse cx="695" cy="542" rx="92" ry="30" fill="#78350f" fillOpacity="0.88" stroke="#f59e0b" strokeWidth="1.5" />
        <ellipse cx="675" cy="536" rx="45" ry="14" fill="#b45309" fillOpacity="0.55" />
        <ellipse cx="730" cy="548" rx="30" ry="10" fill="#451a03" fillOpacity="0.7" />
      </g>

      {/* Right E-Stop Pedestal Blocked by Pallet (HZ-04) */}
      <g>
        {/* E-Stop Pedestal */}
        <rect x="990" y="280" width="22" height="225" fill="#cbd5e1" stroke="#64748b" />
        <rect x="975" y="265" width="52" height="52" rx="6" fill="#facc15" stroke="#111827" strokeWidth="2" />
        <circle cx="1001" cy="291" r="15" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
        <text x="976" y="258" fill="#f8fafc" fontSize="11" fontWeight="700" fontFamily="monospace">
          E-STOP
        </text>
        {/* Wooden Pallet + Cardboard Crate Blocking E-Stop */}
        <rect x="935" y="455" width="135" height="22" fill="#92400e" stroke="#451a03" />
        <rect x="945" y="345" width="115" height="110" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="2" />
        <line x1="945" y1="345" x2="1060" y2="455" stroke="#78350f" strokeWidth="2" />
        <line x1="1060" y1="345" x2="945" y2="455" stroke="#78350f" strokeWidth="2" />
      </g>
    </svg>
  );
}

function RoboticsConveyorScene() {
  return (
    <svg
      viewBox="0 0 1200 720"
      className="w-full h-full select-none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Automated Conveyor and Robotics Cell Inspection Scene"
    >
      <SceneBackdrop label="SE-CELL-02 // LEXIUM ROBOTICS" />

      {/* Safety Light Curtain Column (HZ-06 Bypassed) */}
      <g>
        <rect x="135" y="220" width="26" height="250" rx="3" fill="#facc15" stroke="#111827" strokeWidth="2" />
        <rect x="142" y="238" width="12" height="215" fill="#1e293b" />
        {/* Bypass Tape / Jumper */}
        <rect x="128" y="310" width="40" height="24" rx="2" fill="#ef4444" opacity="0.9" />
        <text x="118" y="210" fill="#fca5a5" fontSize="11" fontWeight="700" fontFamily="monospace">
          OSSD BYPASS
        </text>
        {/* Broken Beam Indicator */}
        <line x1="161" y1="260" x2="290" y2="260" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 6" />
        <line x1="161" y1="380" x2="290" y2="380" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 6" />
      </g>

      {/* Automated Roller Conveyor + Exposed Pinch Point (HZ-07) */}
      <g>
        {/* Conveyor Frame */}
        <rect x="180" y="395" width="450" height="44" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        {/* Rollers */}
        {[205, 240, 275, 310, 345, 380, 415, 450, 485, 520, 555, 590].map((rx) => (
          <circle key={rx} cx={rx} cy="407" r="10" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        ))}
        {/* Conveyor Legs */}
        <rect x="210" y="439" width="18" height="75" fill="#475569" />
        <rect x="575" y="439" width="18" height="75" fill="#475569" />

        {/* Missing Guard / Exposed Drive Chain & Sprocket (HZ-07) */}
        <rect x="345" y="405" width="180" height="75" rx="4" fill="#0f172a" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="385" cy="442" r="24" fill="#64748b" stroke="#f59e0b" strokeWidth="3" />
        <circle cx="385" cy="442" r="8" fill="#0f172a" />
        <circle cx="485" cy="442" r="18" fill="#64748b" stroke="#f59e0b" strokeWidth="3" />
        <circle cx="485" cy="442" r="6" fill="#0f172a" />
        {/* Drive Chain */}
        <line x1="385" y1="418" x2="485" y2="424" stroke="#cbd5e1" strokeWidth="4" strokeDasharray="6 3" />
        <line x1="385" y1="466" x2="485" y2="460" stroke="#cbd5e1" strokeWidth="4" strokeDasharray="6 3" />
      </g>

      {/* 6-Axis Articulated Robot & Open Safety Fence Gate (HZ-08) */}
      <g>
        {/* Safety Perimeter Fence */}
        <rect x="580" y="155" width="280" height="310" fill="none" stroke="#eab308" strokeWidth="3" strokeDasharray="10 4" />
        {/* Swung Open Gate */}
        <polygon points="580,175 510,210 510,455 580,465" fill="#eab308" fillOpacity="0.12" stroke="#f59e0b" strokeWidth="2.5" />
        {/* Robot Pedestal */}
        <rect x="690" y="400" width="90" height="70" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
        {/* Robot Base & Arm */}
        <circle cx="735" cy="390" r="26" fill="#f97316" stroke="#111827" strokeWidth="2" />
        <path d="M 735 390 L 685 265 L 715 255 L 755 375 Z" fill="#fb923c" stroke="#111827" strokeWidth="2" />
        <circle cx="698" cy="260" r="20" fill="#ea580c" stroke="#111827" strokeWidth="2" />
        <path d="M 698 260 L 810 215 L 820 235 L 708 278 Z" fill="#fb923c" stroke="#111827" strokeWidth="2" />
        <circle cx="815" cy="225" r="14" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        {/* Gripper */}
        <path d="M 825 225 L 850 210 M 825 225 L 850 240" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Trailing Pneumatic & Teach Pendant Cable on Floor (HZ-09) */}
      <g>
        <path
          d="M 695 510 Q 740 560 790 520 T 885 555 T 820 585"
          fill="none"
          stroke="#facc15"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 710 535 Q 760 580 830 545"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Teach Pendant on Floor */}
        <rect x="805" y="562" width="44" height="28" rx="4" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
        <rect x="812" y="567" width="24" height="16" fill="#0ea5e9" opacity="0.6" />
      </g>

      {/* Servo Drive Cabinet with Blocked Intake (HZ-10) */}
      <g>
        <rect x="935" y="195" width="160" height="280" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        <rect x="935" y="195" width="160" height="18" fill="#3DCD58" />
        {/* Ventilation Louvers */}
        {[240, 255, 270, 285, 300, 315].map((ly) => (
          <line key={ly} x1="955" y1={ly} x2="1075" y2={ly} stroke="#0f172a" strokeWidth="4" />
        ))}
        {/* Stacked Boxes Blocking Intake */}
        <rect x="950" y="255" width="120" height="90" fill="#b45309" stroke="#78350f" strokeWidth="2" />
        <text x="965" y="304" fill="#fef3c7" fontSize="11" fontWeight="700" fontFamily="monospace">
          INTAKE BLOCKED
        </text>
        {/* Thermal Glow */}
        <circle cx="1015" cy="230" r="8" fill="#ef4444" />
      </g>
    </svg>
  );
}

function ChemicalSolderingScene() {
  return (
    <svg
      viewBox="0 0 1200 720"
      className="w-full h-full select-none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Chemical and Soldering Station Inspection Scene"
    >
      <SceneBackdrop label="SE-SMT-07 // SOLDERING & IPA" />

      {/* Emergency Eyewash Station Obstructed by Cart (HZ-15) */}
      <g>
        {/* Eyewash Pipe & Bowl */}
        <rect x="108" y="265" width="12" height="225" fill="#10b981" />
        <ellipse cx="114" cy="360" rx="28" ry="12" fill="#34d399" stroke="#065f46" strokeWidth="2" />
        <rect x="85" y="235" width="58" height="24" rx="3" fill="#059669" />
        <text x="90" y="251" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="monospace">
          EYEWASH
        </text>
        {/* Cart Blocking Access */}
        <rect x="65" y="375" width="120" height="100" rx="4" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
        <rect x="78" y="340" width="45" height="35" fill="#64748b" />
        <rect x="130" y="348" width="40" height="27" fill="#94a3b8" />
        <circle cx="85" cy="488" r="10" fill="#0f172a" />
        <circle cx="165" cy="488" r="10" fill="#0f172a" />
      </g>

      {/* Soldering Workbench */}
      <g>
        <rect x="260" y="375" width="520" height="24" rx="3" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="285" y="399" width="20" height="105" fill="#334155" />
        <rect x="735" y="399" width="20" height="105" fill="#334155" />
        {/* ESD Mat */}
        <rect x="330" y="368" width="380" height="8" rx="2" fill="#0284c7" />
      </g>

      {/* Local Fume Extractor Offline / Damper Closed (HZ-11) */}
      <g>
        <rect x="335" y="95" width="90" height="70" fill="#334155" stroke="#64748b" strokeWidth="2" />
        {/* Closed Damper Handle */}
        <line x1="355" y1="130" x2="405" y2="130" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
        <circle cx="445" cy="120" r="10" fill="#ef4444" />
        <text x="462" y="124" fill="#fca5a5" fontSize="11" fontWeight="700" fontFamily="monospace">
          LEV OFF
        </text>
        {/* Retracted Flexible Duct Arm */}
        <path d="M 380 165 Q 360 220 315 245" fill="none" stroke="#94a3b8" strokeWidth="16" strokeLinecap="round" />
        <polygon points="295,255 335,235 345,260 305,275" fill="#475569" stroke="#cbd5e1" />
      </g>

      {/* Unattended Hot Soldering Iron Near Flux (HZ-14) */}
      <g>
        {/* Soldering Power Unit */}
        <rect x="295" y="320" width="65" height="48" rx="4" fill="#1e293b" stroke="#3DCD58" strokeWidth="1.5" />
        <text x="307" y="346" fill="#ef4444" fontSize="12" fontWeight="700" fontFamily="monospace">
          350°C
        </text>
        {/* Iron Lying Flat on Mat Next to Flux Bottle */}
        <rect x="375" y="356" width="65" height="10" rx="3" fill="#eab308" />
        <line x1="440" y1="361" x2="472" y2="361" stroke="#cbd5e1" strokeWidth="4" />
        <circle cx="474" cy="361" r="6" fill="#f97316" opacity="0.85" />
        {/* Rosin Flux Bottle */}
        <rect x="460" y="325" width="28" height="38" rx="3" fill="#0ea5e9" stroke="#bae6fd" />
      </g>

      {/* Operator Without ESD Strap & Goggles (HZ-13) */}
      <g>
        {/* Stool */}
        <rect x="595" y="395" width="56" height="14" rx="4" fill="#0f172a" />
        <rect x="618" y="409" width="10" height="80" fill="#475569" />
        {/* Operator Torso */}
        <rect x="585" y="275" width="76" height="118" rx="10" fill="#1e40af" stroke="#60a5fa" />
        {/* Arms Reaching Bench (No ESD Wrist Strap) */}
        <path d="M 588 295 L 525 348 L 538 360 L 598 312 Z" fill="#1e40af" />
        <circle cx="526" cy="355" r="9" fill="#f1c27d" />
        {/* Head (No Safety Goggles) */}
        <circle cx="623" cy="240" r="24" fill="#f1c27d" />
        <path d="M 599 235 Q 623 210 647 235 Z" fill="#0f172a" />
      </g>

      {/* Unlabeled Flammable IPA Solvent Drum (HZ-12) */}
      <g>
        {/* Drum Body */}
        <rect x="880" y="330" width="135" height="190" rx="10" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2" />
        <line x1="880" y1="385" x2="1015" y2="385" stroke="#1e3a8a" strokeWidth="5" />
        <line x1="880" y1="455" x2="1015" y2="455" stroke="#1e3a8a" strokeWidth="5" />
        {/* Missing GHS Label Outline */}
        <rect
          x="912"
          y="398"
          width="70"
          height="46"
          rx="2"
          fill="#0f172a"
          fillOpacity="0.4"
          stroke="#fca5a5"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="920" y="425" fill="#fca5a5" fontSize="10" fontWeight="700" fontFamily="monospace">
          NO LABEL
        </text>
        {/* Spill Puddle */}
        <ellipse cx="945" cy="526" rx="75" ry="12" fill="#38bdf8" fillOpacity="0.35" />
      </g>
    </svg>
  );
}
