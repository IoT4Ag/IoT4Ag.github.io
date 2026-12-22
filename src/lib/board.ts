export interface BoardPart {
  id: string;
  n: number;
  name: string;
  desc: string;
  labs?: string[];
  /** Hotspot rectangle in the 640×460 SVG coordinate space. */
  box: [x: number, y: number, w: number, h: number];
}

export const BOARD_PARTS: BoardPart[] = [
  { id: 'chip', n: 1, name: 'Propeller P8X32A microcontroller', desc: 'The brain of the board: an 8-core Propeller chip with a 64 KB I²C EEPROM for program storage and a 5 MHz crystal oscillator.', labs: ['lab-01', 'lab-02'], box: [176, 146, 140, 100] },
  { id: 'jack', n: 2, name: 'Power jack', desc: '2.1 mm center-positive barrel jack accepting 6–24 VDC (15 VDC max recommended). Use it with servos, pumps and untethered projects.', labs: ['lab-07'], box: [168, 18, 74, 54] },
  { id: 'regs', n: 3, name: '1.8 A voltage regulators', desc: '5 V and 3.3 V switching regulators with up to 1.8 A output each, available through sockets along the breadboard.', box: [254, 28, 96, 46] },
  { id: 'servo', n: 4, name: 'Servo headers', desc: 'Six 3-pin servo/sensor ports (P12–P17) with power-select jumpers. The servo in Lab 7 uses pins 16/17 with the jumper set to 5 V.', labs: ['lab-07', 'lab-10'], box: [398, 20, 206, 52] },
  { id: 'power-rail', n: 5, name: '3.3 V / 5 V power access', desc: 'Positive 3.3 V and 5 V supply sockets for powering circuits on the breadboard.', box: [398, 76, 206, 20] },
  { id: 'breadboard', n: 6, name: 'Solderless breadboard', desc: '34 five-socket rows for solder-free prototyping with short jumper wires.', box: [398, 100, 206, 244] },
  { id: 'adda', n: 7, name: 'GND, D/A and A/D sockets', desc: 'Ground, digital-to-analog outputs and analog-to-digital inputs. PAR and soil moisture sensors are read through A/D channels AD3 and AD2.', labs: ['lab-06', 'lab-08b'], box: [398, 350, 206, 26] },
  { id: 'da-leds', n: 8, name: 'D/A activity lights', desc: 'Yellow LEDs whose brightness shows the output voltage at D/A sockets 0 and 1.', box: [398, 382, 52, 24] },
  { id: 'adc', n: 9, name: 'Analog-to-digital converter', desc: '12-bit ADC that measures voltages at analog inputs A/D 0–3, turning a sensor voltage into a number your program can use.', labs: ['lab-06'], box: [322, 258, 44, 40] },
  { id: 'io', n: 10, name: 'Propeller I/O pin access', desc: 'Header sockets for I/O pins P0–P15 next to the breadboard.', labs: ['lab-05', 'lab-08a'], box: [364, 100, 30, 244] },
  { id: 'wx-header', n: 11, name: 'WX wireless access & comm header', desc: 'Header for the wireless module connection and the jumper that selects USB or Wi-Fi as the programming/communication source.', labs: ['lab-09'], box: [38, 296, 118, 28] },
  { id: 'switch', n: 12, name: '3-position power switch', desc: 'Position 0: everything off. Position 1: power to the board and breadboard. Position 2: also powers the servo headers.', labs: ['lab-07'], box: [300, 392, 76, 38] },
  { id: 'reset', n: 13, name: 'Reset button', desc: 'Restarts the program. Pressing it four times quickly puts the WX Wi-Fi module into setup mode.', labs: ['lab-09'], box: [248, 368, 46, 46] },
  { id: 'av', n: 14, name: 'Audio/video jack', desc: 'TRRS jack for audio output with microphone/video pass-through. Plug a speaker in here for the proximity alarm in Lab 5.', labs: ['lab-05'], box: [166, 376, 60, 58] },
  { id: 'usb', n: 15, name: 'USB port', desc: 'Mini-B USB for loading programs, serial-over-USB terminal communication and power (up to ~500 mA).', labs: ['lab-01'], box: [36, 368, 78, 58] },
  { id: 'usb-leds', n: 16, name: 'USB activity LEDs', desc: 'Blue and red LEDs that flicker when data is sent or received over USB.', box: [118, 378, 40, 22] },
  { id: 'wx-leds', n: 17, name: 'Wireless activity lights', desc: 'LEDs indicating wireless module activity.', box: [158, 176, 14, 50] },
  { id: 'sd', n: 18, name: 'microSD card socket', desc: 'Store data logs (CSV files) and WAV audio. Used to save sensor readings in Labs 8 and 9 and to play sounds in Lab 5.', labs: ['lab-05', 'lab-08a', 'lab-09'], box: [36, 64, 100, 92] },
  { id: 'wx', n: 19, name: 'WX wireless module socket', desc: 'Socket for the Parallax WX Wi-Fi module (ESP8266). Align the white triangles to the left and press firmly into place.', labs: ['lab-09'], box: [36, 164, 120, 126] },
  { id: 'sel-leds', n: 20, name: 'Programming selector LEDs', desc: 'Show which programming source (USB or wireless) is currently selected.', box: [162, 300, 44, 22] },
  { id: 'p26', n: 21, name: 'Built-in LEDs P26 / P27', desc: 'Two LEDs wired to I/O pins 26 and 27, handy as indicators for an AC/heater, a lamp or an irrigation pump in early labs.', labs: ['lab-04', 'lab-06', 'lab-10'], box: [470, 382, 58, 24] },
];
