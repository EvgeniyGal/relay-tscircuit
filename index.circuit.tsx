/**
 * Dual 220 V relay driver board (tscircuit).
 *
 * Control (J1, 4 pins): GND, +5V, SIGN1, SIGN2
 * Mains (J2, screw terminal 6P 5.08): COM1, NC1, NO1, COM2, NC2, NO2
 *
 * Each channel: SIGN → 1k → NPN base; emitter→GND; collector→coil−;
 * coil+→+5V; 1N4007 flyback across the coil (cathode to +5V).
 * Relays: SRD-05VDC-SL-C (SANYOU/Songle Form C), contacts for 220 V AC.
 *
 * Trace widths (1 oz Cu, external, IPC-2221 approx.):
 * - Mains COM/NC/NO: 2.0 mm ≈ 6–8 A @ ~20 °C rise (5.08 mm J2 pitch limit)
 * - +5V / GND:       0.6 mm
 * - Signals:         0.35 mm
 *
 * Clearances — KiCad Electrical Spacing calculator / IPC-2221C:
 *   230 V AC → use peak ≈ 325 V → class 301…500 V
 *   B4 (outer, permanent polymer / solder mask): 1.6 mm
 * Applied here: HV↔HV / HV↔GND pour = 1.6 mm (B4); board LV default = 0.2 mm.
 */

const RELAY_FOOTPRINT =
  "kicad:Relay_THT/Relay_SPDT_SANYOU_SRD_Series_Form_C"
const RESISTOR_FOOTPRINT =
  "kicad:Resistor_THT/R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal"
const DIODE_FOOTPRINT =
  "kicad:Diode_THT/D_DO-41_SOD81_P7.62mm_Horizontal"
/** Phoenix-style 6P screw terminal, 5.08 mm pitch (mains) */
const MAINS_TERMINAL_FOOTPRINT =
  "kicad:TerminalBlock_Phoenix/TerminalBlock_Phoenix_MKDS-1,5-6-5.08_1x06_P5.08mm_Horizontal"

const MAINS_TRACE_WIDTH = "2.0mm"
/** IPC-2221C B4 @ 301–500 V (peak of 230 VAC) */
const HV_CLEARANCE = "1.6mm"
const LV_POWER_TRACE_WIDTH = "0.6mm"
const SIGNAL_TRACE_WIDTH = "0.35mm"

/** M3 clearance drill + annular ring tied to control GND */
const M3_HOLE = "3.2mm"
const M3_PAD = "6.5mm"

const relayPinLabels = {
  pin1: "COIL_P",
  pin2: "COIL_N",
  pin3: "NO",
  pin4: "COM",
  pin5: "NC",
} as const

const mainsNets = ["COM1", "NC1", "NO1", "COM2", "NC2", "NO2"] as const

const CH_Y = 11
const SCH = "main"

const mountingHoles = [
  { name: "H1", pcbX: -37, pcbY: 22.5 },
  { name: "H2", pcbX: 37, pcbY: 22.5 },
  { name: "H3", pcbX: -37, pcbY: -22.5 },
  { name: "H4", pcbX: 37, pcbY: -22.5 },
] as const

export default () => (
  <board
    width="84mm"
    height="54mm"
    borderRadius="3mm"
    layers={2}
    defaultTraceWidth={SIGNAL_TRACE_WIDTH}
    minTraceWidth="0.3mm"
    minTraceToPadEdgeClearance="0.2mm"
    minPadEdgeToPadEdgeClearance="0.2mm"
    title="Dual Relay 220V Driver"
  >
    <schematicsheet
      name={SCH}
      displayName="Dual Relay 220V Driver"
      sheetIndex={0}
    />
    <schematicsection name="Control" displayName="Control (5V)" />
    <schematicsection name="CH1" displayName="Channel 1" />
    <schematicsection name="CH2" displayName="Channel 2" />
    <schematicsection name="Mains" displayName="Mains contacts 220V" />

    <net
      name="GND"
      isGroundNet
      nominalTraceWidth={LV_POWER_TRACE_WIDTH}
      routingPhaseIndex={1}
    />
    <net
      name="V5"
      isPowerNet
      nominalTraceWidth={LV_POWER_TRACE_WIDTH}
      routingPhaseIndex={1}
    />
    <net name="SIGN1" nominalTraceWidth={SIGNAL_TRACE_WIDTH} />
    <net name="SIGN2" nominalTraceWidth={SIGNAL_TRACE_WIDTH} />
    <net name="BASE1" nominalTraceWidth={SIGNAL_TRACE_WIDTH} />
    <net name="BASE2" nominalTraceWidth={SIGNAL_TRACE_WIDTH} />
    <net name="COIL1" nominalTraceWidth={SIGNAL_TRACE_WIDTH} />
    <net name="COIL2" nominalTraceWidth={SIGNAL_TRACE_WIDTH} />
    {mainsNets.map((name) => (
      <net
        key={name}
        name={name}
        nominalTraceWidth={MAINS_TRACE_WIDTH}
        minTraceClearance={HV_CLEARANCE}
        routingPhaseIndex={0}
      />
    ))}

    <copperpour
      connectsTo="net.GND"
      layer="top"
      clearance={HV_CLEARANCE}
      padMargin={HV_CLEARANCE}
      traceMargin={HV_CLEARANCE}
      boardEdgeMargin="0.4mm"
      useThermalReliefs
    />
    <copperpour
      connectsTo="net.GND"
      layer="bottom"
      clearance={HV_CLEARANCE}
      padMargin={HV_CLEARANCE}
      traceMargin={HV_CLEARANCE}
      boardEdgeMargin="0.4mm"
      useThermalReliefs
    />

    {/* ---- M3 mounting holes → control GND ---- */}
    {mountingHoles.map((h) => (
      <chip
        key={h.name}
        name={h.name}
        doNotPlace
        noSchematicRepresentation
        footprint={
          <footprint>
            <platedhole
              shape="circle"
              holeDiameter={M3_HOLE}
              outerDiameter={M3_PAD}
              portHints={["1"]}
            />
          </footprint>
        }
        pcbX={h.pcbX}
        pcbY={h.pcbY}
        connections={{ pin1: "net.GND" }}
      />
    ))}

    {/* ---- Silkscreen ---- */}
    <silkscreentext
      text="DUAL RELAY 220V"
      pcbX={0}
      pcbY={0}
      fontSize="1.2mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="J1"
      pcbX={-32}
      pcbY={8}
      fontSize="1mm"
      pcbRotation={90}
      anchorAlignment="center"
    />
    <silkscreentext
      text="GND"
      pcbX={-27.5}
      pcbY={3.81}
      fontSize="0.8mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="+5V"
      pcbX={-27.5}
      pcbY={1.27}
      fontSize="0.8mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="S1"
      pcbX={-27.5}
      pcbY={-1.27}
      fontSize="0.8mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="S2"
      pcbX={-27.5}
      pcbY={-3.81}
      fontSize="0.8mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="J2 220V"
      pcbX={18}
      pcbY={0}
      fontSize="1mm"
      pcbRotation={90}
      anchorAlignment="center"
    />
    <silkscreentext
      text="COM1"
      pcbX={15}
      pcbY={12.7}
      fontSize="0.75mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="NC1"
      pcbX={15}
      pcbY={7.62}
      fontSize="0.75mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="NO1"
      pcbX={15}
      pcbY={2.54}
      fontSize="0.75mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="COM2"
      pcbX={15}
      pcbY={-2.54}
      fontSize="0.75mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="NC2"
      pcbX={15}
      pcbY={-7.62}
      fontSize="0.75mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="NO2"
      pcbX={15}
      pcbY={-12.7}
      fontSize="0.75mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="CH1"
      pcbX={-2}
      pcbY={19}
      fontSize="1mm"
      anchorAlignment="center"
    />
    <silkscreentext
      text="CH2"
      pcbX={-2}
      pcbY={-19}
      fontSize="1mm"
      anchorAlignment="center"
    />

    {/* ---- Connectors ---- */}
    <pinheader
      name="J1"
      pinCount={4}
      gender="male"
      pitch="2.54mm"
      footprint="pinrow4"
      pinLabels={["GND", "V5", "SIGN1", "SIGN2"]}
      pcbX={-32}
      pcbY={0}
      pcbRotation={-90}
      schSheetName={SCH}
      schSectionName="Control"
      schX={-12}
      schY={1}
      schFacingDirection="left"
      connections={{
        GND: "net.GND",
        V5: "net.V5",
        SIGN1: "net.SIGN1",
        SIGN2: "net.SIGN2",
      }}
    />

    <connector
      name="J2"
      manufacturerPartNumber="MKDS-1,5-6-5.08"
      footprint={MAINS_TERMINAL_FOOTPRINT}
      pinLabels={{
        // pcbRotation +90°: footprint pin1 is at the bottom → reverse map
        // so silk top→bottom stays COM1, NC1, NO1, COM2, NC2, NO2
        pin1: "NO2",
        pin2: "NC2",
        pin3: "COM2",
        pin4: "NO1",
        pin5: "NC1",
        pin6: "COM1",
      }}
      schWidth={1.2}
      schPinArrangement={{
        leftSide: {
          direction: "top-to-bottom",
          pins: ["COM1", "NC1", "NO1", "COM2", "NC2", "NO2"],
        },
      }}
      pcbX={26}
      pcbY={-12.7}
      pcbRotation={90}
      schSheetName={SCH}
      schSectionName="Mains"
      schX={14}
      schY={1}
      connections={{
        COM1: "net.COM1",
        NC1: "net.NC1",
        NO1: "net.NO1",
        COM2: "net.COM2",
        NC2: "net.NC2",
        NO2: "net.NO2",
      }}
    >
      {/* Unrotated wire face -Y; after +90° faces board +X (outward, away from relays) */}
      <footprint insertionDirection="from_bottom" />
    </connector>

    {/* ================= Channel 1 ================= */}
    <resistor
      name="R1"
      resistance="1k"
      footprint={RESISTOR_FOOTPRINT}
      pcbX={-20}
      pcbY={CH_Y}
      pcbRotation={90}
      schSheetName={SCH}
      schSectionName="CH1"
      schX={-6}
      schY={6}
      connections={{
        pin1: "net.SIGN1",
        pin2: "net.BASE1",
      }}
    />

    <transistor
      name="Q1"
      type="npn"
      footprint="to92"
      manufacturerPartNumber="PN2222A"
      pinLabels={{
        pin1: "emitter",
        pin2: "base",
        pin3: "collector",
      }}
      pcbX={-14}
      pcbY={CH_Y}
      schSheetName={SCH}
      schSectionName="CH1"
      schX={-3}
      schY={6}
      connections={{
        emitter: "net.GND",
        base: "net.BASE1",
        collector: "net.COIL1",
      }}
    />

    <diode
      name="D1"
      footprint={DIODE_FOOTPRINT}
      manufacturerPartNumber="1N4007"
      pinLabels={{ pin1: "anode", pin2: "cathode" }}
      pcbX={-7}
      pcbY={CH_Y}
      pcbRotation={90}
      schSheetName={SCH}
      schSectionName="CH1"
      schX={1}
      schY={8}
      connections={{
        pin1: "net.COIL1",
        pin2: "net.V5",
      }}
    />

    <chip
      name="K1"
      manufacturerPartNumber="SRD-05VDC-SL-C"
      footprint={RELAY_FOOTPRINT}
      pinLabels={relayPinLabels}
      schWidth={2}
      schPinArrangement={{
        leftSide: {
          direction: "top-to-bottom",
          pins: ["COIL_P", "COIL_N"],
        },
        rightSide: {
          direction: "top-to-bottom",
          pins: ["NO", "COM", "NC"],
        },
      }}
      pinAttributes={{
        COIL_P: { requiresPower: true },
        COIL_N: { mustBeConnected: true },
        NO: { mustBeConnected: true },
        COM: { mustBeConnected: true },
        NC: { mustBeConnected: true },
      }}
      pcbX={-2}
      pcbY={CH_Y}
      schSheetName={SCH}
      schSectionName="CH1"
      schX={5}
      schY={6}
      connections={{
        COIL_P: "net.V5",
        COIL_N: "net.COIL1",
        NO: "net.NO1",
        COM: "net.COM1",
        NC: "net.NC1",
      }}
    />

    {/* ================= Channel 2 ================= */}
    <resistor
      name="R2"
      resistance="1k"
      footprint={RESISTOR_FOOTPRINT}
      pcbX={-20}
      pcbY={-CH_Y}
      pcbRotation={-90}
      schSheetName={SCH}
      schSectionName="CH2"
      schX={-6}
      schY={-4}
      connections={{
        pin1: "net.SIGN2",
        pin2: "net.BASE2",
      }}
    />

    <transistor
      name="Q2"
      type="npn"
      footprint="to92"
      manufacturerPartNumber="PN2222A"
      pinLabels={{
        pin1: "emitter",
        pin2: "base",
        pin3: "collector",
      }}
      pcbX={-14}
      pcbY={-CH_Y}
      schSheetName={SCH}
      schSectionName="CH2"
      schX={-3}
      schY={-4}
      connections={{
        emitter: "net.GND",
        base: "net.BASE2",
        collector: "net.COIL2",
      }}
    />

    <diode
      name="D2"
      footprint={DIODE_FOOTPRINT}
      manufacturerPartNumber="1N4007"
      pinLabels={{ pin1: "anode", pin2: "cathode" }}
      pcbX={-7}
      pcbY={-CH_Y}
      pcbRotation={90}
      schSheetName={SCH}
      schSectionName="CH2"
      schX={1}
      schY={-6}
      connections={{
        pin1: "net.COIL2",
        pin2: "net.V5",
      }}
    />

    <chip
      name="K2"
      manufacturerPartNumber="SRD-05VDC-SL-C"
      footprint={RELAY_FOOTPRINT}
      pinLabels={relayPinLabels}
      schWidth={2}
      schPinArrangement={{
        leftSide: {
          direction: "top-to-bottom",
          pins: ["COIL_P", "COIL_N"],
        },
        rightSide: {
          direction: "top-to-bottom",
          pins: ["NO", "COM", "NC"],
        },
      }}
      pinAttributes={{
        COIL_P: { requiresPower: true },
        COIL_N: { mustBeConnected: true },
        NO: { mustBeConnected: true },
        COM: { mustBeConnected: true },
        NC: { mustBeConnected: true },
      }}
      pcbX={-2}
      pcbY={-CH_Y}
      schSheetName={SCH}
      schSectionName="CH2"
      schX={5}
      schY={-4}
      connections={{
        COIL_P: "net.V5",
        COIL_N: "net.COIL2",
        NO: "net.NO2",
        COM: "net.COM2",
        NC: "net.NC2",
      }}
    />
  </board>
)
