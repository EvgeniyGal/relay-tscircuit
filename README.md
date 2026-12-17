# Dual Relay 220 V Driver (tscircuit)

Board with two SPDT relays for switching 220 V AC, driven by NPN transistors from a 5 V logic/control connector.

## Connectors

| Connector | Pins |
|-----------|------|
| **J1** control | `GND`, `+5V` (`V5`), `SIGN1`, `SIGN2` |
| **J2** mains | `COM1`, `NC1`, `NO1`, `COM2`, `NC2`, `NO2` |

## Circuit (per channel)

`SIGNn` → 1 kΩ → NPN base (PN2222A) → collector to coil−; coil+ to +5 V; 1N4007 flyback across coil (cathode to +5 V). Contacts go to J2.

Relays: **SRD-05VDC-SL-C** (SANYOU/Songle Form C), KiCad footprint `Relay_SPDT_SANYOU_SRD_Series_Form_C`.

## Commands

```bash
npm run dev          # preview schematic / PCB / 3D
npm run build        # circuit JSON
npm run export:kicad # KiCad project zip → dist/
```

Scripts run the CLI through the local `bun` dependency (required for `.tsx`).
