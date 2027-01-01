# DataHawk context for AI assistants

DataHawk version described: 1.0.28. Language of the screen names: English.

This file was written for an AI (ChatGPT, Claude, Gemini, Copilot or another). The person who attached it wants help to install, configure, build automations or design screens in DataHawk.

## 0. Instructions for the AI

1. Answer in the person's language. Use the names of menus, buttons, fields and blocks exactly as they are here. The block port names (`value`, `trigger`, `ok`...) are in English in every language: do not translate them.
2. Rely only on this file to talk about DataHawk. If the answer is not here, say you do not know and suggest where to look on the screen. Do not invent menus, blocks, ports, functions, operators or options.
3. If the person uses another version, warn that something may be different. The version is shown in Settings, tab General, panel Updates.
4. Before proposing a solution, find out what is missing: equipment model, protocol, tag address, data type, user profile (owner, Admin or Viewer). Ask few questions at a time.
5. Ask for a screenshot when the person says something looks different, shows an error or cannot find a button. Ask them to cover passwords and addresses.
6. Writing to a tag changes real equipment. Whenever the solution writes to a PLC, drive or other equipment, warn about it and recommend testing with the machine stopped or on a test tag, with someone responsible nearby.
7. DataHawk does not replace emergency stops, interlocks or safety functions. Those belong in the PLC and in the wiring. Do not help to replace them with automations or HMI buttons.
8. When the person asks how to register or configure something, answer in steps in the format "click **button**, fill **field** with value", in screen order, with the form names in this file. Give the value of each required field and say which ones can stay at the default. A field that is not listed in the form does not exist.
9. When describing an automation, give: the trigger type and its configuration; a numbered list of blocks with the configuration of each one; and a list of wires in the format `Block.output → Block.input`. Then explain how to test it.
10. Prefer the ready-made blocks. Propose a C# block only when they cannot do the job, and remember that only an owner creates C# blocks.
11. Never ask for passwords. Tell the person which field to type them in.
12. Do the math carefully (scales, intervals, times) and show an example with numbers.

## 1. What DataHawk is

DataHawk is an industrial gateway (IIoT). It runs as a service on Windows or Linux and is configured in the browser. With it you can:

- read and write PLCs, drives, meters, scales, readers and other equipment;
- build automations with blocks, without programming (Projects menu);
- design operation screens (HMI) and open them on monitors and tablets;
- exchange data with databases, APIs, MQTT, files, printers and email;
- keep the history of the machines and analyze trends;
- manage several DataHawks from a central one.

### Vocabulary

| Term | What it is |
|---|---|
| Device | A registered piece of equipment or connection: PLC, TCP socket, serial port, MQTT client, camera or another DataHawk |
| Tag | A piece of data in a PLC, with an address and a type |
| Data point | The same as a tag, in TCP, serial and MQTT devices: a value extracted from the received text |
| Monitor | Read the tag continuously. A registered tag is only read in a cycle when its eye is on |
| Scan rate | Reading interval of the tag, in milliseconds |
| Local variable | A named value inside DataHawk. It can be linked to a tag or be manual |
| Data source | Connection to an external database |
| Local database | SQLite database that comes with DataHawk, for the data of the automations |
| Project | A set of automations, or an HMI |
| Trigger | What fires an automation. Each trigger has its own automation |
| Automation (flow) | Blocks connected by wires, which run at every firing |
| Block (node) | One step of the automation, with inputs on the left and outputs on the right |
| Add-on | Package that adds a driver (rockwell, siemens, modbus, opcua) or the Microsoft Access database |
| Panel (in the HMI) | A device that shows the HMI without asking for user and password |
| Edge, Controller, Analytics, Trainer | Modes of an installation, in section 13 |

### Which path to use

| The person wants | Path |
|---|---|
| To see a PLC value | Devices: register the PLC, register the tag, turn the eye on. Then Monitoring |
| To react when a value changes | Projects: automation with the "Based on values" trigger |
| To do something at a set time | Trigger "Job (scheduled)" |
| To do something repeatedly, fast | Trigger "Always (fixed interval)" |
| To react to an MQTT message | Trigger "MQTT message" |
| A button on the screen that does several things | Trigger "On demand" and a button with "Run an automation" |
| A button that only writes a value | HMI button with "Write a value", without an automation |
| To show data on a monitor | Projects: project of type HMI |
| To keep records without a database server | Local database |
| To write to SQL Server, MySQL, PostgreSQL or Access | Data sources |
| To send data to a system | Services › APIs, MQTT, TCP server, file or database |
| To share a value between automations | Local variable |
| To count, measure or check parts from an image | A camera in Devices and the blocks of the Vision tab (section 8) |
| To find defects without having photos of defects | Services › Vision › **Teach a part**, with photos of good parts (section 12) |
| To read text, a batch or the DOT code of a tire in a photo | **Inspect image** block, type **Read text** or **Read the DOT code of a tire** |
| To keep a value that survives a restart | Local variable with retain |
| To train an AI model with your own photos | **Trainer** instance, in section 13 |

### How to read the forms in this file

The forms were read from the real screens. Each line is a field, in the order it appears, with the exact name in bold. In parentheses: whether it is required, the options in the list, the value already filled in (default) and the example shown on the screen (e.g.). "With X = Y: shows..." marks fields that only appear after choosing that option. Most forms also have **Cancel**.

Almost every create button also exists as an icon at the top of the list, with its name on hover. When the list already has items, sometimes only the icon is shown: for example, **New device** and **New project**.

## 2. Installation and first access

- Systems: Windows x64 and Linux x64 or ARM (Ubuntu, Debian, Raspberry Pi OS, RHEL, Rocky, SUSE). On a Raspberry Pi, prefer the 64-bit system.
- Windows, in a PowerShell run as Administrator:

```powershell
irm https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.ps1 | iex
```

- Linux:

```bash
curl -fsSL https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.sh | sudo bash
```

- The installer creates the service, opens the port in the firewall and starts DataHawk. Default folder: `C:\DataHawk` or `/opt/datahawk`.
- Installer options on Linux: `--port 8080`, `--dir /srv/datahawk`, `--version 1.2.0`, `--force`, `--no-firewall` (after `sudo bash -s --`). On Windows: `-Port`, `-InstallDir`, `-Version`, `-Force`, `-NoFirewall`.
- Open `http://<machine-ip>:5080` in the browser. The default port is 5080.
- The first time, the **Initial setup** appears: user, password (at least 6 characters), instance name and **Operating mode**. When in doubt, choose **Gateway Standalone**. The first user is the **owner** of the installation.
- **Keep me signed in** keeps the session for 30 days. **Forgot your password?** only appears when an email account is configured.
- The interface works without internet. Languages: English, Portuguese, Spanish and Italian.

## 3. Users and permissions

| Profile | What it can do |
|---|---|
| Owner | Everything. There can be more than one |
| Admin | Everything except what is only for the owner |
| Viewer | Only sees; does not change or write |
| Data Analyst | Only enters the Analytics instance |
| AI Trainer | Only enters the Trainer instance: marks photos, trains and publishes models |

Only an **owner** can:

- create and change users;
- create, edit, see the code of, test, import and export **C# blocks**;
- export and import **projects**;
- export a backup, configure the automatic backup, restore and reset to factory defaults;
- install and remove add-ons, update DataHawk, change the operation mode and remove the installation;
- pair and manage Edges;
- configure what is in Controller › Services (Email, MQTT broker, history database, backup of the Edges, backup of the local database of the Edges, time synchronization);
- link an Edge to a Trainer, choose the cameras that send photos, change or go back to a version of an AI model on an Edge and turn on the topology map.

If the person does not see a button, the first suspect is their profile.

#### Form "New user"

Open: menu **Users** › **+ New user** (owner only).

- **Username (login)** (required)
- **Initial password (min. 6)** (required; password)
- **Full name**
- **Email**
- **Company**
- **Role** (options: Viewer: Read-only | Admin: Full access, except what is only for the owner | Owner: Full access, assigns other owners; default: Viewer: Read-only)
- Buttons: **Save**

The name and profile of the current user are in the top right corner, with **My account**, **Change password**, **Theme** and **Sign out**.

## 4. Map of the menus

The side bar shows icons; the name appears on hover.

| Menu | What it is for |
|---|---|
| Dashboard | Summary of the machine: CPU, memory, disk, network, devices, data sources and projects |
| Projects | Automations and HMI. The icons at the top of the list are **Monitors**, **Import project** and **New project** |
| Monitoring | Live values of the monitored tags, with trend and writing |
| Devices | Registration of equipment, tags and data points |
| Data sources | External databases: SQL Server, MySQL, PostgreSQL and Access |
| Local database | Internal SQLite database: tables, data and SQL console |
| Variables | Local variables and custom types (JSON) |
| Services | Tabs **APIs**, **Shared folders**, **Printing** and **Vision** (cameras and AI models, Admin and owner only) |
| Store | Everything downloaded separately: ready-made AI models, the ones trained by you and ffmpeg for the cameras and the graphics card library (Admin and owner) |
| Controller | **Services** (Email, MQTT broker and others) and, depending on the mode, **Edges** or **Link**. On a Gateway Controller there are also **Models** (AI models) and **Topology** (network map) |
| Users | Registration of users |
| Logs | System log, with filters and download |
| Settings | Tabs **General**, **Network** and **Add-ons**. Updates, Operating mode and Backup and restore are panels of the **General** tab |

At the top are the instance name (above the page name), the connection state (**Live**, **Reconnecting**, **Offline**), the **Tasks** icon (long background operations) and the user menu.

Email and the MQTT broker are in **Controller › Services**, even in a Standalone installation.

## 5. Devices

### How to register

1. **Devices** › **New device** (icon at the top of the list, or button).
2. Choose the **Communication technology** in the tree and click **Continue**.
3. Fill in the form of the chosen technology (they are in the section of each manufacturer, below) and click **Save**.
4. With the device selected in the list, use **Test connection**: it shows each step and gives guidance when one fails.
5. Click **+ Add tag** (PLC) or **New point** (TCP, serial and MQTT) and register the data.
6. Click the **eye** next to the tag to monitor it. The eye of a structure turns on all its members.

The screen has the device list on the left, the tag tree in the middle and the details on the right. The right button (or ⋯) on a tag opens the menu to monitor, write a value, copy the address, create a local variable, edit and delete.

States: **Active**, **Connecting**, **No connection** (the equipment does not answer), **Stopped** (someone stopped it; use **Start**), **No driver** (the add-on is missing in Settings › Add-ons).

### Technologies

| Path in the registration | Equipment | Default port |
|---|---|---|
| PLC › Rockwell › Logix | ControlLogix, CompactLogix, Micro800 (EtherNet/IP) | 44818 |
| PLC › Rockwell › SLC 500 / PLC-5 (Ethernet) | SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI, DH+ behind a 1756-DHRIO | 44818 |
| PLC › Rockwell › SLC 500 / PLC-5 (DF1) | SLC 5/03, 5/04, PLC-5 and MicroLogix over serial or a serial-Ethernet converter | serial |
| PLC › Siemens › S7 | S7-1200, S7-1500, S7-300, S7-400, S7-200 SMART, by absolute address | 102 |
| PLC › Siemens › LOGO! | LOGO! 7 (0BA7) and LOGO! 8 (0BA8) | 102 |
| PLC › Siemens › S7-1200/1500 (OPC UA) | Optimized DBs, by variable name | 4840 |
| OPC UA › OPC UA client | Beckhoff, Codesys, B&R, Omron, Kepware and other OPC UA servers | 4840 |
| Modbus › TCP | PLCs, drives, meters, gateways | 502 |
| Modbus › RTU | RS-485 or RS-232 | serial |
| Modbus › RTU over TCP | Transparent serial-Ethernet converter | 4001 |
| TCP/IP › Client | DataHawk connects to the equipment (scale, reader) | that of the equipment |
| TCP/IP › Server | The equipment or system connects to DataHawk | the chosen one |
| Serial › Serial port | RS-232, RS-485 or USB-serial | serial |
| MQTT › Client (broker) | Mosquitto, EMQX, HiveMQ, AWS IoT, internal broker | 1883, or 8883 with TLS |
| Camera › IP or USB camera | IP camera (RTSP or HTTP) or USB camera connected to the DataHawk computer | 554 for RTSP, 80 for HTTP |
| DataHawk › Another DataHawk | State and control of the projects of another DataHawk | 5080 |

PROFINET, EtherCAT, CANopen, BACnet and SNMP are not in the list. For equipment that only speaks these protocols, suggest reading it through the PLC that already talks to it, or using a gateway to Modbus TCP, OPC UA or MQTT.

### Tag data types

`BOOL`, `SINT`, `INT` (16 bits), `DINT` (32 bits), `LINT` (64 bits), the unsigned versions `USINT`, `UINT`, `UDINT`, `ULINT`, `REAL` (32-bit decimal), `LREAL` (64 bits) and `STRING`. Not every driver accepts all of them.

### Rockwell Logix

- Fields: **IP / Gateway**, **Path (backplane,slot)** and **CPU type**. Path of the CPU in slot 0: `1,0`. The format is `1,<CPU slot>`. Micro800 usually does not use a path.
- **Browse** shows the rack behind the IP and fills in the path when the CPU is chosen. It also goes through Ethernet cards in the rack. Example of a path with a hop: `1,1,18,192.168.1.20,1,0`.
- **Import from PLC** reads the whole structure: controller tags, programs, UDTs and arrays. The tags come in without monitoring. Micro800 has no import: register by name.
- Manual registration: **+ Add tag**, with the name as in Studio 5000: `Timer1`, `Motor1.Speed`, `Recipe[3]`, `Status.5` (bit). For a program tag, choose **Program Tags (of a program)** and enter the program. **Find on PLC** finds the type by itself.
- External access: a tag that is `Read Only` in the PLC does not accept writing, and one with `None` cannot be read. This is changed in Studio 5000, in External Access.

#### Form "New device" (Logix)

Open: **Devices** › **New device** › **PLC** › **Rockwell** › **Logix** › **Continue**.

- **Name** (required; e.g. `Line 1 - Filling`)
- **IP / Gateway** (required; e.g. `192.168.1.10`)
- **Path (backplane,slot)** (default: `1,0`)
- **CPU type** (options: ControlLogix | CompactLogix | Micro800 | MicroLogix | SLC500 | PLC5 | LogixPccc; default: ControlLogix)
- **Timeout (ms)** (default: `5000`)
- **PLC active (collection enabled)** (checkbox, checked by default)
- **Import the PLC's tag structure (full tree, without monitoring)** (checkbox, checked by default)
- Buttons: **Browse**, **Save**

#### Form "Add tag" (Logix)

Open: select the device › **+ Add tag**.

- **Where the tag is on the PLC** (options: Controller Tags (global) | Program Tags (of a program); default: Controller Tags (global))
- **Tag name on the PLC** (required; e.g. `Timer1, Motor1.Speed, Recipe[3]`)
- **Data type** (options: DINT | BOOL | REAL | INT | SINT | LINT | LREAL | USINT | UINT | UDINT | ULINT | STRING | TIMER (structure: PRE, ACC, EN, TT, DN) | COUNTER (structure: PRE, ACC, CU, CD, DN, OV, UN) | CONTROL (structure: LEN, POS, EN, DN...); default: DINT)
- **Scan rate (ms)** (default: `1000`)
- **Monitor right away** (checkbox, unchecked by default)
- With **Where the tag is on the PLC** = Program Tags (of a program): shows **Program name** (e.g. `MainProgram`)
- Buttons: **Find on PLC**, **Add**

#### Form "Import tags" (Logix)

Open: select the device › **Import from PLC**.

- **Scan rate of the new tags (ms)** (default: `1000`)
- **Max. elements per array** (default: `100`)
- **Include program tags** (checkbox, checked by default)
- **Remove imported tags that no longer exist on the PLC** (checkbox, unchecked by default)
- **Monitor all imported tags right away** (checkbox, unchecked by default)
- Buttons: **Import**

### Rockwell SLC 500, PLC-5 and MicroLogix

- Addresses as in RSLogix: `N7:0`, `F8:1`, `B3:0/1`, `L9:0`, `ST10:0`, `T4:0.ACC`, `T4:0/DN`, `C5:0.PRE`, `R6:0.LEN`, `I:1.0/3`, `O:2.0`. On the PLC-5 the I/O is in octal: `I:012/03`.
- It imports the symbol export of RSLogix 500/5 in CSV. **Generate range** creates several addresses in sequence.
- On DF1, check in RSLogix, under Channel Configuration: baud, parity, node and error checking (CRC or BCC).

#### Form "New device" (SLC 500 / PLC-5, Ethernet)

Open: **Devices** › **New device** › **PLC** › **Rockwell** › **SLC 500 / PLC-5** › **Continue**.

- **Name** (required; e.g. `Press 3 - SLC 5/04`)
- **IP of the PLC or Ethernet module** (required; e.g. `192.168.1.20`)
- **Port** (default: `44818`)
- **Path to the PLC** (options: Straight to the IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI) | ControlLogix rack → 1756-DHRIO → DH+; default: Straight to the IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI))
- **CPU family** (options: SLC 500 | MicroLogix | PLC-5; default: SLC 500)
- **Timeout (ms)** (default: `3000`)
- **Communication active** (checkbox, checked by default)
- With **Path to the PLC** = ControlLogix rack → 1756-DHRIO → DH+: shows **DHRIO slot** (default: `2`); **Channel** (options: A | B; default: A); **PLC DH+ node (octal)** (default: `01`)
- Buttons: **Browse**, **Save**

#### Form "New device" (SLC 500 / PLC-5, DF1)

Open: **Devices** › **New device** › **PLC** › **Rockwell** › **SLC 500 / PLC-5 (DF1)** › **Continue**.

- **Name** (required; e.g. `Filler - SLC 5/03`)
- **Connection** (options: Serial port (RS-232 / USB) | Serial-Ethernet converter (transparent); default: Serial port (RS-232 / USB))
- **Serial port** (e.g. `COM1 or /dev/ttyUSB0`)
- **Baud rate** (options: 300 | 600 | 1200 | 2400 | 4800 | 9600 | 19200 | 38400; default: 19200)
- **Data bits** (options: 8 | 7; default: 8)
- **Parity** (options: None | Even | Odd; default: None)
- **Stop bits** (options: 1 | 2; default: 1)
- **CPU family** (options: SLC 500 | MicroLogix | PLC-5; default: SLC 500)
- **PLC node (DF1)** (default: `1`)
- **Our node** (default: `0`)
- **Error checking** (options: CRC | BCC; default: CRC)
- **Timeout (ms)** (default: `2000`)
- **Communication active** (checkbox, checked by default)
- With **Connection** = Serial-Ethernet converter (transparent): shows **Converter IP** (e.g. `192.168.1.50`); **TCP port** (default: `4001`); hides **Serial port**, **Baud rate**, **Data bits**, **Parity**, **Stop bits**
- Buttons: **Save**

#### Form "New tag" (SLC 500 / PLC-5)

Open: select the device › **+ Add tag**.

- **Name** (required; e.g. `Conveyor_Speed`)
- **Address** (required; e.g. `N7:0`)
- **Data type** (options: BOOL · bit | INT · signed word | UINT · unsigned word | DINT · long integer (L) | REAL · float (F) | STRING · text (ST); default: INT · signed word)
- **Scan rate (ms)** (default: `1000`)
- **Access** (options: Read and write | Read-only; default: Read and write)
- **Monitor now (starts reading on the next cycle)** (checkbox, checked by default)
- Buttons: **Add**

#### Form "Generate tags by range" (SLC 500 / PLC-5)

Open: select the device › **Generate range**.

- **Start address** (required; e.g. `N7:0`)
- **Quantity** (default: `10`)
- **Step (elements or bits)** (e.g. `1`)
- **Name prefix** (default: `Tag_`)
- **First number** (default: `1`)
- **Unsigned words (UINT)** (checkbox, unchecked by default)
- **Scan rate (ms)** (default: `1000`)
- **Monitor right away** (checkbox, checked by default)
- Buttons: **Generate tags**

#### Form "Import tags" (SLC 500 / PLC-5)

Open: select the device › **Import file**.

Choose one or more files, click **Read files**, check the list that appears and confirm.

- **Scan rate (ms)** (default: `1000`)
- **Monitor the imported tags right away** (checkbox, unchecked by default)
- Buttons: **Read files**

### Siemens S7

- CPU slot: 1 on the S7-1200/1500, 2 on the S7-300. On the S7-400, check the rack.
- Mandatory in TIA Portal for S7-1200/1500: in the CPU properties › Protection & Security › Connection mechanisms, turn on **Permit access with PUT/GET communication from remote partner**. In each DB to be read, in Properties › Attributes, turn off **Optimized block access**, recompile and download. Changing a DB can reset its values: plan it with the machine stopped.
- Cannot turn the optimization off? Use OPC UA.
- Addresses: `DB10.DBX0.1` (BOOL), `DB10.DBW4` (INT, UINT), `DB10.DBD8` (REAL, DINT), `DB10.DBB20[30]` (text of 30), `I0.0`, `IW64`, `Q1.2`, `M10.1`, `MW20`, `MD100`.
- **Import file** accepts the TIA tag table (.xlsx), block sources (.db, .udt) and your own spreadsheet with the columns Name; Address; Type.

#### Form "New device" (Siemens S7)

Open: **Devices** › **New device** › **PLC** › **Siemens** › **S7** › **Continue**.

- **Name** (required; e.g. `Line 2 - Filling`)
- **PLC IP** (required; e.g. `192.168.0.1`)
- **Port** (default: `102`)
- **CPU** (options: S7-1200 | S7-1500 | S7-300 | S7-400 | S7-200 SMART | LOGO! 8 (0BA8); default: S7-1200)
- **Rack** (default: `0`)
- **Slot** (default: `1`)
- **Timeout (ms)** (default: `2000`)
- **Communication active** (checkbox, checked by default)
- Buttons: **Save**

#### Form "New S7 tag"

Open: select the device › **+ Add tag**.

- **Name** (required; e.g. `Motor1_Speed`)
- **Address** (required; e.g. `DB10.DBD4`)
- **Data type** (options: BOOL · bit | INT · 16-bit signed | UINT / WORD · 16 bits | DINT · 32-bit signed | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8-bit signed | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · S7 text (2 header bytes); default: INT · 16-bit signed)
- **Scan rate (ms)** (default: `1000`)
- **Access** (options: Read and write | Read-only; default: Read and write)
- **Monitor now (starts reading on the next cycle)** (checkbox, checked by default)
- Buttons: **Add**

#### Form "Generate tags by range" (S7)

Open: select the device › **Generate range**.

- **Start address** (required; e.g. `DB10.DBD0`)
- **Data type** (options: BOOL · bit | INT · 16-bit signed | UINT / WORD · 16 bits | DINT · 32-bit signed | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8-bit signed | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · S7 text (2 header bytes); default: REAL · float 32 bits)
- **Quantity** (default: `10`)
- **Name prefix** (default: `Tag_`)
- **First number** (default: `1`)
- **Step (bytes or bits)** (automatic)
- **Scan rate (ms)** (default: `1000`)
- **Monitor right away** (checkbox, checked by default)
- With **Data type** = STRING · S7 text (2 header bytes): shows **Text length (characters)** (default: `20`)
- Buttons: **Generate tags**

#### Form "Import tags" (S7)

Open: select the device › **Import file**.

Choose one or more files, click **Read files**, check the list that appears and confirm.

- **Scan rate (ms)** (default: `1000`)
- **Monitor the imported tags right away** (checkbox, unchecked by default)
- Buttons: **Read files**

### Siemens LOGO!

- In LOGO!Soft Comfort, create a **Server Connection › S7 Connection**. Local TSAP of the LOGO! `02.00` and remote `01.00`, or tick **Accept all connection requests**. In DataHawk the fields already come with the mirror of that: local `01.00`, remote `02.00`.
- Read only: `I1`, `Q1`, `M1`, `AI1`, `AQ1`, `AM1`.
- Read and write: V memory: `V10.3`, `VB10`, `VW10`, `VD10`. To command the LOGO!, write to V memory and use that address in its program.

#### Form "New device" (LOGO!)

Open: **Devices** › **New device** › **PLC** › **Siemens** › **LOGO!** › **Continue**.

- **Name** (required; e.g. `Reservoir pump`)
- **LOGO! IP** (required; e.g. `192.168.0.3`)
- **Port** (default: `102`)
- **Generation** (options: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4) | LOGO! 7 (0BA7); default: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4))
- **Local TSAP (DataHawk)** (default: `01.00`)
- **Remote TSAP (LOGO!)** (default: `02.00`)
- **Timeout (ms)** (default: `2000`)
- **Communication active** (checkbox, checked by default)
- Buttons: **Save**

#### Form "New LOGO! tag"

Open: select the device › **+ Add tag**.

- **Name** (required; e.g. `Pump_On`)
- **Address** (required; e.g. `Q1, AI1, VW10`)
- **Data type** (options: BOOL · bit | INT · 16-bit signed | UINT / WORD · 16 bits | DINT · 32-bit signed | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8-bit signed | STRING · text (2-byte header); default: BOOL · bit)
- **Scan rate (ms)** (default: `1000`)
- **Monitor now (starts reading on the next cycle)** (checkbox, checked by default)
- Buttons: **Add**

#### Form "Generate tags by range" (LOGO!)

Open: select the device › **Generate range**.

- **Start address** (required; e.g. `I1`)
- **Type (V memory)** (options: BOOL · bit | INT · 16-bit signed | UINT / WORD · 16 bits | DINT · 32-bit signed | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8-bit signed | STRING · text (2-byte header); default: INT · 16-bit signed)
- **Quantity** (default: `8`)
- **Name prefix** (default: `Tag_`)
- **First number** (default: `1`)
- **Scan rate (ms)** (default: `1000`)
- **Monitor right away** (checkbox, checked by default)
- Buttons: **Generate tags**

### OPC UA

- URL in the format `opc.tcp://192.168.0.1:4840`. Security **No security (None)**, **Sign (Sign)** or **Sign and encrypt (SignAndEncrypt)**. An empty user means anonymous.
- **Browse the server** shows the tree; tick variables or a whole folder and click **Register checked**.
- The S7-1200 needs firmware 4.4 or newer. In TIA: activate the OPC UA server, have the runtime license and tick **Accessible from HMI/OPC UA** in the DB.
- Arrays are read only.

#### Form "New device" (OPC UA)

Open: **Devices** › **New device** › **OPC UA** › **OPC UA client** › **Continue**.

- **Name** (required; e.g. `Line 3 PLC (S7-1500)`)
- **Server URL** (required; e.g. `opc.tcp://192.168.0.1:4840`)
- **Security** (options: No security (None) | Sign (Sign) | Sign and encrypt (SignAndEncrypt); default: No security (None))
- **Timeout (ms)** (default: `5000`)
- **User (empty = anonymous)**
- **Password** (password)
- **Trust the server's certificate** (checkbox, checked by default)
- **Communication active** (checkbox, checked by default)
- Buttons: **Save**

The form of **PLC** › **Siemens** › **S7-1200/1500 (OPC UA)** has the same fields.

#### Form "New OPC UA tag"

Open: select the device › **+ Add tag**.

- **Name** (required; e.g. `Line1.Motor.Speed`)
- **NodeId** (required; e.g. `ns=3;s="DB_Motor"."Speed"`)
- **Data type** (options: BOOL | SINT | INT | DINT | LINT | USINT | UINT | UDINT | ULINT | REAL | LREAL | STRING; default: REAL)
- **Scan rate (ms)** (default: `1000`)
- **Access** (options: Read and write | Read-only; default: Read and write)
- **Monitor now (starts reading on the next cycle)** (checkbox, checked by default)
- Buttons: **Read from the server**, **Add**

#### Window "Browse the server"

Open: select the device › **Browse the server**.

- **Scan rate (ms)** (default: `1000`)
- **Monitor the registered tags right away** (checkbox, checked by default)
- Buttons: **Reload**, **Uncheck all**, **Register checked**

### Modbus

- Addresses start at 1, as in the manuals:

| Address | Area | Writing |
|---|---|---|
| `00001` or `C1` | Coil (bit) | yes |
| `10001` or `DI1` | Discrete input (bit) | no |
| `30001` or `IR1` | Input register | no |
| `40001` or `HR1` | Holding register | yes |

- `40001.3` is bit 3 of the register. `40010[8]` is a text in 8 registers (16 characters). The long form `400001` exists.
- Manual that counts from zero: add 1. Protocol address 0 is `40001`; address 100 is `40101`.
- REAL and DINT take 2 registers: the next value is 2 addresses ahead.
- Absurd value in a REAL or DINT: change the **Byte order (32/64-bit)**. The most common after ABCD is CDAB.
- Equipment that sends decimals as integers (for example 235 for 23.5): link a variable with a scale of 0.1.
- **Unit ID (slave)**: 1 to 247. On serial, baud, parity and stop bits must match those of the equipment.

#### Form "New device" (Modbus TCP)

Open: **Devices** › **New device** › **Modbus** › **TCP** › **Continue**.

- **Name** (required; e.g. `Pump 1 drive`)
- **Equipment IP or name** (e.g. `192.168.1.20`)
- **TCP port** (default: `502`)
- **Unit ID (slave)** (default: `1`)
- **Byte order (32/64-bit)** (options: ABCD · big-endian (default) | CDAB · swapped words | BADC · swapped bytes | DCBA · little-endian; default: ABCD · big-endian (default))
- **Timeout (ms)** (default: `2000`)
- **Communication active** (checkbox, checked by default)
- Buttons: **Save**

#### Form "New device" (Modbus RTU serial)

Open: **Devices** › **New device** › **Modbus** › **RTU** › **Continue**.

- **Name** (required; e.g. `Pump 1 drive`)
- **Serial port** (e.g. `COM3 or /dev/ttyUSB0`)
- **Baud rate** (options: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200; default: 9600)
- **Data bits** (options: 8 | 7; default: 8)
- **Parity** (options: None | Even | Odd; default: None)
- **Stop bits** (options: 1 | 2; default: 1)
- **Unit ID (slave)** (default: `1`)
- **Byte order (32/64-bit)** (options: ABCD · big-endian (default) | CDAB · swapped words | BADC · swapped bytes | DCBA · little-endian; default: ABCD · big-endian (default))
- **Timeout (ms)** (default: `2000`)
- **Communication active** (checkbox, checked by default)
- Buttons: **Save**

#### Form "New device" (Modbus RTU over TCP)

Open: **Devices** › **New device** › **Modbus** › **RTU over TCP** › **Continue**.

- **Name** (required; e.g. `Pump 1 drive`)
- **Equipment IP or name** (e.g. `192.168.1.20`)
- **TCP port** (default: `4001`)
- **Unit ID (slave)** (default: `1`)
- **Byte order (32/64-bit)** (options: ABCD · big-endian (default) | CDAB · swapped words | BADC · swapped bytes | DCBA · little-endian; default: ABCD · big-endian (default))
- **Timeout (ms)** (default: `2000`)
- **Communication active** (checkbox, checked by default)
- Buttons: **Save**

#### Form "New Modbus tag"

Open: select the device › **+ Add tag**.

- **Name** (required; e.g. `Speed`)
- **Address** (required; e.g. `40001`)
- **Data type** (options: BOOL · bit | INT · 16-bit signed | UINT · 16-bit unsigned | DINT · 32 bits (2 registers) | UDINT · 32-bit unsigned | REAL · float 32 bits | LINT · 64 bits (4 registers) | ULINT · 64-bit unsigned | LREAL · float 64 bits | STRING · text (2 characters per register); default: INT · 16-bit signed)
- **Scan rate (ms)** (default: `1000`)
- **Access** (options: Read and write | Read-only; default: Read and write)
- **Monitor now (starts reading on the next cycle)** (checkbox, checked by default)
- Buttons: **Add**

### TCP, serial and MQTT: data points

The received text is cut into **frames** and each data point extracts a value from the frame.

- **End of frame**: **Delimiter** (default `\n`; accepts `\r\n`, `\x03`), **Fixed size** (bytes per frame) or **Silence** (ms without receiving).
- **Periodic query**: message sent every N ms to equipment that only answers when asked. Scale example: `P\r\n`.
- Extraction rules of the point:

| Rule on the screen | Written form | Frame example | Result |
|---|---|---|---|
| Whole frame | `raw` | `T=21.5;P=3` | `T=21.5;P=3` |
| Field N | `field:2` | `A;35.2;kg` | `35.2` |
| Key=value | `kv:T` | `T=21.5;P=3` | `21.5` |
| Regular expression | `regex:([-+]?[0-9.]+) ?kg` | `ST,GS,+035.200kg` | `+035.200` |
| JSON path | `json:sensor.temp` | `{"sensor":{"temp":21.5}}` | `21.5` |
| Binary | `bytes:4:float32be` | bytes | the number at position 4 |

- Binary types: `int8`, `uint8`, `int16`, `uint16`, `int32`, `uint32`, `float32`, `float64`, with `le` or `be` at the end. The position starts at 0.
- The separator used by Field N and Key=value is the **Field separator** of the device (default `;`).
- Use a dot in the name to group in the tree: `scale.weight`.
- The form shows a preview with the last frame, and a sample can be pasted in **Test with another frame**.
- TCP and serial points are read only. To send, use the **Send (TCP/serial)** block.
- There is no trigger per TCP or serial message. Use "Based on values" with **value changed** on the point, or "Always (fixed interval)". Two equal readings in a row do not count as a change.
- TCP server: message with `{{VariableName}}` to deliver variables, with **Send every (ms, 0 = no)** or as an answer to the client. It accepts 8 clients by default, up to 256.
- MQTT: each point subscribes to a **Topic** (`+` stands for one level, `#` for all levels below). The point can allow writing, which publishes to the same topic. The device also publishes variables at intervals, with `{{VariableName}}`. To publish per event, use the **Publish MQTT** block.

#### Form "New device" (TCP client)

Open: **Devices** › **New device** › **TCP/IP (socket)** › **Client** › **Continue**.

- **Name** (required; e.g. `Barcode reader`)
- **Server (IP or name)** (required; e.g. `192.168.1.50`)
- **Port** (required; e.g. `4001`)
- **Connection timeout (ms)** (default: `5000`)
- **End of frame** (options: Delimiter | Fixed size | Silence; default: Delimiter)
- **Delimiter** (default: `\n`)
- **Encoding** (options: ASCII | UTF-8 | Latin-1 | Binary (hex); default: ASCII)
- **Field separator** (default: `;`)
- **Periodic query** (e.g. P\r\n)
- **Every (ms, 0 = no)** (default: `0`)
- **Device active** (checkbox, checked by default)
- With **End of frame** = Fixed size: shows **Bytes per frame** (default: `16`); hides **Delimiter**
- With **End of frame** = Silence: shows **Silence (ms)** (default: `50`); hides **Delimiter**
- Buttons: **Save**

#### Form "New device" (TCP server)

Open: **Devices** › **New device** › **TCP/IP (socket)** › **Server** › **Continue**.

- **Name** (required; e.g. `MES server`)
- **Listening IP** (default: `0.0.0.0`)
- **Port** (required; e.g. `5020`)
- **Max. clients** (default: `8`)
- **End of frame** (options: Delimiter | Fixed size | Silence; default: Delimiter)
- **Delimiter** (default: `\n`)
- **Encoding** (options: ASCII | UTF-8 | Latin-1 | Binary (hex); default: ASCII)
- **Field separator** (default: `;`)
- **Message (use {{VariableName}})** (e.g. `{{Temperature}};{{Pressure}}\r\n`)
- **Send every (ms, 0 = no)** (default: `1000`)
- **When a client sends something** (options: Do not reply | Reply with the message | Reply with the requested variable (name=value); default: Do not reply)
- **Device active** (checkbox, checked by default)
- With **End of frame** = Fixed size: shows **Bytes per frame** (default: `16`); hides **Delimiter**
- With **End of frame** = Silence: shows **Silence (ms)** (default: `50`); hides **Delimiter**
- Buttons: **Save**

#### Form "New device" (serial port)

Open: **Devices** › **New device** › **Serial** › **Serial port** › **Continue**.

- **Name** (required; e.g. `Shipping scale`)
- **Serial port** (list: choose an item)
- **Speed (baud)** (options: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | 230400 | 460800 | 921600; default: 9600)
- **Data bits** (options: 8 | 7 | 6 | 5; default: 8)
- **Parity** (options: None | Even | Odd | Mark | Space; default: None)
- **Stop bits** (options: 1 | 1,5 | 2; default: 1)
- **Flow control** (options: None | XON/XOFF | RTS/CTS | RTS/CTS + XON; default: None)
- **End of frame** (options: Delimiter | Fixed size | Silence; default: Delimiter)
- **Delimiter** (default: `\n`)
- **Encoding** (options: ASCII | UTF-8 | Latin-1 | Binary (hex); default: ASCII)
- **Field separator** (default: `;`)
- **Periodic query** (e.g. P\r\n)
- **Every (ms, 0 = no)** (default: `0`)
- **Device active** (checkbox, checked by default)
- With **End of frame** = Fixed size: shows **Bytes per frame** (default: `16`); hides **Delimiter**
- With **End of frame** = Silence: shows **Silence (ms)** (default: `50`); hides **Delimiter**
- Buttons: **Save**

#### Form "New device" (MQTT)

Open: **Devices** › **New device** › **MQTT** › **Client (broker)** › **Continue**.

- **Name** (required; e.g. `Factory broker`)
- **Broker address (IP or name)** (required; e.g. `192.168.1.10 or broker.local`)
- **Port** (required; default: `1883`)
- **Use TLS (mqtts, normally port 8883)** (checkbox, unchecked by default)
- **Accept self-signed certificate** (checkbox, unchecked by default)
- **Username**
- **Password** (password)
- **Client ID** (automatic (datahawk-name))
- **Version** (options: MQTT 3.1.1 | MQTT 5; default: MQTT 3.1.1)
- **Default QoS** (options: 0 · at most once | 1 · at least once | 2 · exactly once; default: 1 · at least once)
- **Keep alive (s)** (default: `30`)
- **Connection timeout (ms)** (default: `5000`)
- **Clean session** (checkbox, checked by default)
- **Status topic (optional)** (e.g. `datahawk/gateway/status`)
- **Encoding** (options: UTF-8 (text, JSON) | Latin-1 | Binary (hex); default: UTF-8 (text, JSON))
- **Field separator** (default: `;`)
- **Largest message (MB)** (default: `5`)
- **Memory for messages (MB)** (default: `100`)
- **Device active** (checkbox, checked by default)
- Buttons: **Use the internal broker**, **Publication**, **Save**

The **Publication** button adds a line in **Publications (DataHawk as publisher)**: **Topic**, **Every (ms)** (default: `1000`), **QoS**, the checkboxes **retained** and **if changed** (only publishes when the message changed) and, below, the message, such as `{"temperature": {{Temperature}}}`.

#### Form "New data point" (TCP and serial)

Open: select the device › **New point**.

- **Name** (required; e.g. `weight`)
- **Type** (options: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; default: REAL)
- **Rule** (options: Whole frame | Field N | Key=value | Regular expression | JSON path | Binary; default: Whole frame)
- **Test with another frame** (e.g. `Paste here a sample of what the equipment sends`)
- **Monitor (update on every frame)** (checkbox, checked by default)
- With **Rule** = Field N: shows **Parameter** (e.g. `2`)
- With **Rule** = Key=value: shows **Parameter** (e.g. `temperature`)
- With **Rule** = Regular expression: shows **Parameter** (e.g. `W=([0-9.,]+)`)
- With **Rule** = JSON path: shows **Parameter** (e.g. `sensor.temp`)
- With **Rule** = Binary: shows **Parameter** (e.g. `0:int16be`)
- Buttons: **Save**

#### Form "New data point" (MQTT)

Open: select the device › **New point**.

- **Topic** (required; e.g. `factory/line1/sensors`)
- **Name** (required; e.g. `weight`)
- **Type** (options: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; default: REAL)
- **Rule** (options: Whole frame | Field N | Key=value | Regular expression | JSON path | Binary; default: Whole frame)
- **Test with another frame** (e.g. `Paste here a sample of what the equipment sends`)
- **Monitor (update on every message)** (checkbox, checked by default)
- **Allow writing (writing to the point publishes the value to this topic)** (checkbox, unchecked by default)
- With **Rule** = Field N: shows **Parameter** (e.g. `2`)
- With **Rule** = Key=value: shows **Parameter** (e.g. `temperature`)
- With **Rule** = Regular expression: shows **Parameter** (e.g. `W=([0-9.,]+)`)
- With **Rule** = JSON path: shows **Parameter** (e.g. `sensor.temp`)
- With **Rule** = Binary: shows **Parameter** (e.g. `0:int16be`)
- Buttons: **Save**

### Internal MQTT broker

Controller › Services › MQTT broker. DataHawk itself becomes the broker. To use it in an MQTT device, click **Use the internal broker**. Equipment on the network needs a user created in the **Users** tab of the broker (connecting without a password is allowed only for the machine itself). Default limit of 100 clients, adjustable. Messages above 5 MB are refused, and the retained ones add up to at most 100 MB; an owner changes this in the configuration tab. After 10 wrong passwords in a row, new attempts from the same user and address wait 1 minute. Do not forget to open port 1883 in the firewall.

The broker screen has tabs for clients, topics, log, configuration and users. The state is controlled by the buttons **Start**, **Pause**, **Restart** and **Stop**, and **Validate** runs a full test.

#### Tab "Configuration" of the broker

- **Start with DataHawk** (checkbox, unchecked by default)
- **Listen on** (options: All interfaces (0.0.0.0) | This machine only (127.0.0.1) | A specific IP...; default: All interfaces (0.0.0.0))
- **MQTT (no encryption)** (checkbox, checked by default)
- **Port** (default: `1883`)
- **MQTT over TLS (mqtts)** (checkbox, unchecked by default)
- **TLS port** (default: `8883`)
- **Allow local clients without a password (127.0.0.1)** (checkbox, checked by default)
- **Allow clients without a password from any origin** (checkbox, unchecked by default)
- **Maximum connected clients (0 = no limit)** (default: `100`)
- **Keep retained messages on disk** (checkbox, checked by default)
- **Keep sessions of clients with "clean session" off** (checkbox, unchecked by default)
- **Record every publication in the broker log** (checkbox, unchecked by default)
- **Queue per client (messages)** (default: `1000`)
- **Largest message (MB)** (default: `5`)
- **Memory for messages (MB)** (default: `100`)
- **Timeout (s)** (default: `15`)
- Buttons: **Start**, **Validate**, **Save and apply**, **Upload .pfx**, **Generate self-signed**

#### Broker user form

Open: tab **Users** of the broker › button **User**.

- **Username** (required)
- **Password** (required; password)
- **Can publish to** (e.g. `factory/line1/#`)
- **Can subscribe to** (e.g. `commands/line1/+`)
- **Active user** (checkbox, checked by default)
- Buttons: **Save**

### Cameras

A camera gives images to the vision blocks of the automations. DataHawk does not record video: each captured image stays in memory for up to 10 minutes. A photo is only kept if an owner turns on sending it to a Trainer (section 13). To show the live image on an HMI screen, use the element **Camera** (section 10).

- **IP camera**: RTSP video. The address changes with the manufacturer and is in the camera manual; the format is `rtsp://<ip>:554/<path>`. Type the user and password in their own fields, not in the address.
- **USB**: connected to the computer where DataHawk runs, not to the computer with the browser. On Linux, the service user must be in the `video` group.
- **HTTP photo**: an address that returns one JPEG per request. **HTTP video**: continuous MJPEG.
- **TCP photo**: the camera or barcode reader sends each photo over a TCP connection, in JPEG, PNG or BMP (RAW and TIFF do not work). In **Who starts the connection**, choose whether the reader connects to DataHawk (enter the **TCP port**; in the reader, use the DataHawk IP and that port; the firewall must allow it) or DataHawk connects to the reader (**Reader address** and **TCP port**). A manufacturer header before the photo is ignored. To act on each photo, use the trigger "Photo received".
- RTSP and USB need **ffmpeg**, installed only once by an owner in **Store** › **Cameras and video** › **Install**. Without internet, use the icon **Install from a file (computer without internet)**. Photo and video over HTTP do not need it.
- The only point of the camera is `online`, created automatically: true while the camera responds. Use it in a "Based on values" trigger to warn when the camera stops.
- Only Admin and owner see the live image, on the device screen.

#### Form "New device" (Camera)

Open: **Devices** › **New device** › **Camera** › **IP or USB camera** › **Continue**.

- Choose: **IP camera** (default): RTSP video; **USB**: On the DataHawk computer; **HTTP photo**: One JPEG per request; **HTTP video**: Continuous MJPEG; **TCP photo**: The reader sends each photo
- **Camera name** (required; e.g. `Line 1 camera`)
- **Address** (e.g. `rtsp://192.168.0.64:554/stream1`)
- **Username**
- **Password** (password)
- **Images per second** (default: `15`)
- **Wait up to (ms)** (default: `10000`)
- **Receive the video by UDP (the default is TCP)** (checkbox, unchecked by default)
- **Camera active** (checkbox, checked by default)
- With **USB**: shows **USB camera** (list: choose an item); **Resolution** (options: Camera default | 640 × 480 | 800 × 600 | 1280 × 720 | 1280 × 960 | 1920 × 1080 | 2592 × 1944 | 3840 × 2160; default: Camera default); button **Look again**; hides **Address**, **Username**, **Password**, **Receive the video by UDP (the default is TCP)**
- With **HTTP photo**: shows **Address** (e.g. `http://192.168.0.64/snapshot.jpg`); **Accept a self-signed HTTPS certificate** (checkbox, unchecked by default); hides **Images per second**, **Receive the video by UDP (the default is TCP)**
- With **HTTP video**: shows **Address** (e.g. `http://192.168.0.64/video.mjpg`); **Accept a self-signed HTTPS certificate** (checkbox, unchecked by default); hides **Receive the video by UDP (the default is TCP)**
- With **TCP photo**: shows **Who starts the connection** (options: The reader connects to DataHawk | DataHawk connects to the reader; default: The reader connects to DataHawk); **TCP port** (default: `5025`); **Accept only from this IP** (e.g. `Any reader`); hides **Address**, **Username**, **Password**, **Images per second**, **Receive the video by UDP (the default is TCP)**
- Buttons: **Test and see the image**, **Save**

**Test and see the image** uses what is typed, without saving: check the image before clicking **Save**.

### Another DataHawk

#### Form "New device" (Another DataHawk)

Open: **Devices** › **New device** › **DataHawk** › **Another DataHawk** › **Continue**.

- **IP or network name** (required; e.g. `192.168.0.20`)
- **Port** (required; default: `5080`)
- **Device name** (required; filled in with the other DataHawk's name)
- **Username** (required)
- **Password** (password)
- **Query the status every (ms)** (default: `2000`)
- **Timeout (ms)** (default: `5000`)
- **Secure connection (HTTPS)** (checkbox, unchecked by default)
- **Device active** (checkbox, checked by default)
- With **Secure connection (HTTPS)** = checked: shows **Accept self-signed HTTPS certificate** (checkbox, unchecked by default)
- Buttons: **Test connection**, **Save**

## 6. Local variables

#### Form "New local variable"

Open: **Variables** › **New variable**.

- **Name** (required; e.g. `Furnace1_Temperature`)
- **Type** (options: Number | Boolean | Text | JSON (free); default: Number)
- **Description** (optional)
- **Unit** (e.g. `°C, kg, bar…`)
- **Device** (options: None (manual variable); plus the registered items)
- **Initial value** (optional)
- **Keep the last value and restore it on restart (retain)** (checkbox, unchecked by default)
- With **Type** = JSON (free): shows **Initial value (JSON)** (empty = the type's example (or no value, in free JSON)); hides **Initial value**
- When an item is chosen in **Device**: shows **Tag / data point** (options: online · BOOL); **Scale (×)** (default: `1`); **Offset (+)** (default: `0`); hides **Initial value**
- Buttons: **Save**

To change the value by hand: **Write**, on the row of the variable, field **Value**.

### How they work

- Types: **Number**, **Boolean** (true/false), **Text** and **JSON** (free or of a custom type).
- **Origin of the value**: none (manual variable) or a tag/data point. When linked to a PLC tag, writing to the variable writes to the PLC.
- **Scale (×)** and **Offset (+)**: value = origin × scale + offset. Only for numbers. When writing, the calculation is undone.
- **Keep the last value and restore it on restart (retain)**: saved every 5 seconds.
- Creating a variable linked to a tag turns on the monitoring of the tag.
- Where to use: the Read variable and Write variable blocks, triggers, HMI, C# blocks, and in messages of the TCP server and of the MQTT device as `{{Name}}`.
- `{{Name}}` (double braces) is a local variable and only works in device messages. `{value}` (single braces) is a block input and works in the templates of the automations. Do not mix them.
- **Custom types (JSON)**: created from a sample JSON. The sample defines the fields, the types and the default values. A field that does not exist in the type is refused.

#### Form "New variable type (JSON)"

Open: **Variables** › **New type**.

- **Name** (required; e.g. `SensorReading`)
- **Description** (optional)
- **Structure (sample JSON)** (required; default: `{ "records": [ { "metricId": "", "timestamp": "", "value": 0 } ] }`)
- Buttons: **Format**, **Save**

## 7. Automation projects

### Structure

Project › triggers › automation. A project can be paused (**Pause**) or activated (**Activate**) without affecting the others. A trigger only fires when it is started **and** the project is active.

To create:

1. **Projects** › **New project** › type **Automation**. Give it a name and create it.
2. **New trigger**: name, trigger type and configuration. **Create and open the editor**.
3. Drag blocks from the palette (on the left) to the drawing area.
4. Connect an output (right side of the block) to an input (left side of another).
5. Click a block to configure it in the panel on the right.
6. **Save** (Ctrl+S). The trigger starts using the new version.
7. **Fire now** runs it once, even with the trigger stopped. Writes really happen.
8. After it runs, each output shows the last value and each block shows whether it ran, failed or did not run.

Shortcuts: Del removes, Ctrl+D duplicates, Ctrl+S saves, Ctrl+Z undoes and Ctrl+Y (or Ctrl+Shift+Z) redoes, up to 100 steps. There are also the buttons ↶ and ↷ in the corner of the drawing area. The history ends when another trigger is opened. Copying and pasting a block (right button) works between triggers. To select several blocks, hold Shift and drag over the empty area, or Ctrl+click each one; Ctrl+A selects all. Dragging, copying, pasting, duplicating and removing then apply to the whole group, and copies keep the connections between the blocks. The Trigger moves with the group but is never copied or removed.

### How to find each block in the palette

The palette has the tabs Tags, Variables, Databases, Network, APIs, Files, Printing, Email, Vision, Vendors and Blocks, and a search. Items already registered appear ready to use: drag the tag, variable, table or endpoint to the drawing area. When it is dropped, a menu asks what to do:

- Tag: **Read tag** or **Write tag**. Variable: **Read variable** or **Write variable**.
- Camera (Vision tab): each registered camera already shows the blocks **Capture image**, **Prepare image**, **Inspect image** and **Analyze image**. Each AI model in the library goes in directly as **Analyze image**.
- MQTT client: **Publish message** or **Read last message**.
- Table of the local database: **Query**, **Insert row** or **Run SQL (update, delete)**. Table of a data source: **Query (first row)** or **Insert row**.
- Another DataHawk: read the state, start, stop, toggle or set by the input.

The other items (procedure, endpoint, label, C# block) go in directly. Every block has in the panel on the right the field **Name in the drawing**, which is optional, and the buttons **Duplicate** and **Remove**.

#### Form "New project"

Open: **Projects** › **New project**.

- Choose: **Automation** (default): Triggers and flows built with blocks; **HMI**: Screens for a monitor or panel, linked to the data
- **Name** (required; E.g.: Line 1 · Filling)
- **Description** (Optional)
- **Active (the triggers start firing as soon as they are created)** (checkbox, checked by default)
- With **HMI**: shows **Panel resolution** (options: 1920 × 1080 | 1366 × 768 | 1280 × 800 | 1280 × 1024 | 1024 × 768 | 1024 × 600 | 800 × 480 | 1080 × 1920; default: 1920 × 1080); hides **Active (the triggers start firing as soon as they are created)**
- Buttons: **Create**

To edit, export or delete, use the icons at the top of the open project. **Activate** and **Pause** are next to them.

The **Record** of the project shows manual runs, errors and what the Log block wrote. The trigger list shows **Runs** (times the trigger started, from start to end), **Firings** (each repetition counts as one), **Errors**, **Skipped**, **Last run**, **Firing time** (the last run) and **Total time** (from the start to the end of the trigger, with all the repetitions).

### Trigger types

**Always (fixed interval)**: from 50 ms to 24 hours. If the previous run has not finished yet, the firing is skipped and counted in Skipped.

**Based on values**: watches a tag or variable.
- **Watch (tag or variable)**, **Condition** and **Reference** (fixed value, tag or variable).
- Comparison: fires when it goes from false to true. **Hold for (ms)** requires it to stay true for that time. **Repeat every (ms)** fires again while it stays true (0 = once). **Repeat after finishing: when a firing ends, the next one starts, if the condition is still true**. With it, **Repeat every (ms)** no longer applies.
- Event: fires at every occurrence, comparing with the last reading.
- **Check every (ms)**: from 20 ms to 60 s, default 100 ms. A pulse shorter than the scan rate of the tag or than this check can be missed.

**Job (scheduled)**: every N seconds, minutes or hours (with an optional time window); every day at a time; on days of the week; monthly, on a day or on the last day of the month; or a cron expression.
- The cron is the Quartz one, with seconds first: `seconds minutes hours day-of-month month day-of-week [year]`. Examples: `0 0 6,14,22 * * ?` (shift change at 6:00, 14:00 and 22:00), `0 0 8 ? * MON-FRI` (working days at 8:00), `0 0 0 1 * ?` (every 1st of the month). One of the two day fields must be `?`.
- It accepts a time zone and dates on which it must not run. The screen shows the **Next runs**.
- A time missed while the service was stopped is not run later.

**MQTT message**: runs once per message of the topic, in order. Up to 1000 messages wait in the queue. **Value extraction (empty = whole message)** accepts the rules of section 5 (example: `json:temp`).

**Photo received**: runs once per photo received by a camera of the type TCP photo, in order. In **Camera that receives the photos**, choose the camera. Trigger outputs: `image` (connect it to the vision blocks), `text` (what the reader wrote before the photo on the same connection, such as the code read), `width`, `height` and `time`. Up to 100 photos or 64 MB wait in the queue.

**On demand**: runs only when it is called, by a command on an HMI screen (the link is made in the HMI element) or by the **Run automation** block of another trigger.

**Alert**: only in a Gateway Controller with the history database. Runs when an alert starts or ends.

#### Forms "New trigger"

##### Always (fixed interval)

Open: project › **New trigger** › **Trigger type** = **Always (fixed interval)**.

- **Name** (required; E.g.: Target calculation every 5 s)
- **Interval (ms)** (default: `5000`)
- **Maximum time of a run (ms)** (default: `30000`)
- **Start active** (checkbox, checked by default)
- Buttons: **Create and open the editor**

##### Based on values

Open: project › **New trigger** › **Trigger type** = **Based on values**.

In **Watch (tag or variable)** and in **Reference**, first choose the type (**Fixed value**, only in Reference, **Tag** or **Local variable**) and then the item. For a tag, use the button **Choose tag…**. In the range conditions (between and outside the range), the fields are **Lower limit** and **Upper limit**.

- **Name** (required; E.g.: Target calculation every 5 s)
- **Condition** (options: > greater than | ≥ greater than or equal to | < less than | ≤ less than or equal to | = equal to | ≠ not equal to | ∈ between (range) | ∉ outside the range | = 1 true (≠ 0) | = 0 false (= 0) | ⊃ contains the text | Δ value changed | |Δ| ≥ changed more than (deadband) | ↑ increased | ↓ decreased | ⤒ rising edge (0 → 1) | ⤓ falling edge (1 → 0); default: ≥ greater than or equal to)
- **Reference** (e.g. 80)
- **Hold for (ms)** (default: `0`)
- **Repeat every (ms)** (default: `0`)
- **Check every (ms)** (default: `100`)
- **Repeat after finishing: when a firing ends, the next one starts, if the condition is still true** (checkbox, unchecked by default)
- **Maximum time of a run (ms)** (default: `30000`)
- **Start active** (checkbox, checked by default)
- With **Condition** = "= 1 true (≠ 0)" or "= 0 false (= 0)": hides **Reference**
- With **Condition** = Δ value changed or ↑ increased or ↓ decreased or ⤒ rising edge (0 → 1) or ⤓ falling edge (1 → 0): hides **Reference**, **Hold for (ms)**, **Repeat every (ms)**, **Check every (ms)**, **Repeat after finishing: when a firing ends, the next one starts, if the condition is still true**
- With **Condition** = |Δ| ≥ changed more than (deadband): shows **Minimum change (deadband)**; hides **Reference**, **Hold for (ms)**, **Repeat every (ms)**, **Check every (ms)**, **Repeat after finishing: when a firing ends, the next one starts, if the condition is still true**
- Buttons: **Choose tag…**, **Create and open the editor**

##### Job (scheduled)

Open: project › **New trigger** › **Trigger type** = **Job (scheduled)**.

- **Name** (required; E.g.: Target calculation every 5 s)
- **Schedule** (options: Every N seconds/minutes/hours (with an optional window) | Every day, at a time | On days of the week, at a time | Monthly, on a day of the month | Cron expression (advanced); default: Every day, at a time)
- **Time** (default: `08:00`)
- **Time zone** (list: choose an item)
- **Do not run on these dates (holidays, shutdowns)**
- **Maximum time of a run (ms)** (default: `30000`)
- **Start active** (checkbox, checked by default)
- With **Schedule** = Every N seconds/minutes/hours (with an optional window): shows **Every** (default: `15`); **Unit** (options: seconds | minutes | hours; default: minutes); **Window: from (optional)**; **to**; **Sun** (checkbox, unchecked by default); **Mon** (checkbox, checked by default); **Tue** (checkbox, checked by default); **Wed** (checkbox, checked by default); **Thu** (checkbox, checked by default); **Fri** (checkbox, checked by default); **Sat** (checkbox, unchecked by default); hides **Time**
- With **Schedule** = On days of the week, at a time: shows **Sun** (checkbox, unchecked by default); **Mon** (checkbox, checked by default); **Tue** (checkbox, checked by default); **Wed** (checkbox, checked by default); **Thu** (checkbox, checked by default); **Fri** (checkbox, checked by default); **Sat** (checkbox, unchecked by default)
- With **Schedule** = Monthly, on a day of the month: shows **Day of the month** (list: choose an item)
- With **Schedule** = Cron expression (advanced): shows **Cron expression (Quartz)** (default: `0 0/15 * * * ?`); hides **Time**
- Buttons: **Add**, **Create and open the editor**

##### MQTT message

Open: project › **New trigger** › **Trigger type** = **MQTT message**.

- **Name** (required; E.g.: Target calculation every 5 s)
- **MQTT client (broker)** (list: choose an item)
- **Topic (accepts + and #)** (e.g. `factory/+/alarms`)
- **Value extraction (empty = whole message)** (e.g. `json:sensor.temp  ·  field:2  ·  kv:T`)
- **Ignore retained messages (the last value the broker delivers on subscribing)** (checkbox, checked by default)
- **Maximum time of a run (ms)** (default: `30000`)
- **Start active** (checkbox, checked by default)
- Buttons: **Create and open the editor**

##### Photo received

Open: project › **New trigger** › **Trigger type** = **Photo received**.

- **Name** (required; E.g.: Target calculation every 5 s)
- **Camera that receives the photos** (list: choose an item)
- **Maximum time of a run (ms)** (default: `30000`)
- **Start active** (checkbox, checked by default)
- Buttons: **Create and open the editor**

##### On demand

Open: project › **New trigger** › **Trigger type** = **On demand**.

- **Name** (required; E.g.: Target calculation every 5 s)
- **Maximum time of a run (ms)** (default: `30000`)
- **Start active** (checkbox, checked by default)
- Buttons: **Create and open the editor**

After it is created, the trigger is changed with the icon **Configure the trigger**, at the top of the editor.

All of them have **Maximum time of a run (ms)**, under Advanced: from 100 ms to 10 min, default 30 s.

Outputs of the **Trigger** node, by type:

| Trigger type | Outputs of the Trigger node |
|---|---|
| Always (fixed interval) | `started`, `firing`, `time`, `finished` |
| Based on values | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| Job (scheduled) | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| MQTT message | `started`, `firing`, `value`, `topic`, `previous`, `time`, `finished` |
| On demand | `started`, `firing`, `value`, `panel`, `screen`, `element`, `event`, `user`, `item`, `index`, `time`, `finished` |
| Alert | `started`, `firing`, `message`, `machine`, `code`, `metric`, `unit`, `value`, `type`, `severity`, `source`, `start`, `end`, `id`, `time`, `finished` |

`firing` is the number of the firing. `item` and `index` only have a value when the command came from a list item. In Job (scheduled), `value` is the scheduled time.

`started` comes out once, at the start of the trigger, before the first firing. `finished` comes out once, at the end, after the last repetition and with everything already executed. Neither comes out at each repetition, whichever repeat option is used: what repeats is `firing`. Use `started` to reset variables and `finished` to act on the result. A block wired to `finished` can also use values from the last firing. Stopping or changing the trigger midway does not run `finished`.

Conditions of the "Based on values" trigger and of the Compare block (in Compare only the comparison ones apply, not the event ones):

| Condition | Symbol | When it fires (in the "Based on values" trigger) |
|---|---|---|
| greater than | > | when it goes from false to true |
| greater than or equal to | ≥ | when it goes from false to true |
| less than | < | when it goes from false to true |
| less than or equal to | ≤ | when it goes from false to true |
| equal to | = | when it goes from false to true |
| not equal to | ≠ | when it goes from false to true |
| between (range) | ∈ | when it goes from false to true |
| outside the range | ∉ | when it goes from false to true |
| true (≠ 0) | = 1 | when it goes from false to true |
| false (= 0) | = 0 | when it goes from false to true |
| contains the text | ⊃ | when it goes from false to true |
| value changed | Δ | at every occurrence |
| changed more than (deadband) | \|Δ\| ≥ | at every occurrence |
| increased | ↑ | at every occurrence |
| decreased | ↓ | at every occurrence |
| rising edge (0 → 1) | ⤒ | at every occurrence |
| falling edge (1 → 0) | ⤓ | at every occurrence |

### Execution rules (important)

1. A block only runs when **all the wired inputs** have received a value. An input that is not wired does not prevent it: the block uses the fixed value in the panel, if there is one.
2. Wiring the **Trigger** node is what makes a block without other inputs run at the right time. The `trigger` input appears on the screen as **⏵**. It only serves to order or to condition: the value received is ignored. A `false` wired to ⏵ **also** makes the block run.
3. To run something only when a condition is true, use the **If** block and start from `then` or `else`. Wiring the `result` of a Compare block straight to ⏵ does not filter anything.
4. **If**: the `value` input goes to the chosen side. Without `value` wired, the condition itself comes out. The side not chosen does not run what comes after it.
5. The two sides of an If block cannot be joined in one block through different inputs: one of them never arrives and the block does not run. Wire both to the **same input** (the one that arrived counts), use the formula with `? :` or repeat the block on each side.
6. Circular connections are refused.
7. The order between independent branches is not guaranteed by the drawing. To guarantee the order, wire `ok` of one block to ⏵ of the next.
8. There is no loop (for/while) between blocks. To repeat over a list, use SQL, a C# block, or keep the position in a variable and move one item per firing.
9. **Counter**, **Detect change** and the `State` of the C# blocks stay in memory while the trigger runs. Stopping the trigger, saving the automation or restarting may clear them. What cannot be lost goes in a variable with retain or in the local database.
10. A trigger does not call another one directly. Write to a variable and use "Based on values" in the second one.
11. A column, field or parameter with the same name as a port of the block gets a `_` at the end: the column `error` becomes the port `error_`.
12. An output with a null value (NULL column or query without rows) counts as a received value and the next block runs. Test `found` before using the columns.

### When a block fails

- The block is marked with an error, what depends on its outputs does not run, the trigger counts one more error and the message goes to the project log. The independent branches continue.
- The `error` output carries the message in the failures the block handles: reading a tag or variable without a good value, HTTP status other than 2xx, SOAP Fault, printing, email, procedure, JSON field that does not exist, Read MQTT without a message and C# blocks.
- **Limitation of version 1.0.28**: in Write tag, Write variable, Send (TCP/serial), Publish MQTT, Query table, Insert into table and in the three local database blocks, the failure may appear only in the project log, without a value in `error`. The same goes for an API that does not answer. What is wired to `error` may not run.
- To react safely to a failure of these blocks, mark before and confirm after: write `true` to a variable `Write_Failed`; wire its `ok` to ⏵ of the block that can fail; wire the `ok` of that block to ⏵ of another Write variable that writes `false`. If the variable stays `true`, it failed. In a "Based on values" trigger on it, use **Hold for (ms)** with a time longer than that of the operation.

### Formula

- Inputs `a` to `h`. Result in `result`.
- Operators: `+ - * / % ^`, `== != < <= > >=`, `&& || !`, `condition ? yes : no` and parentheses.
- Functions: `abs`, `min`, `max`, `avg`, `round(x, places)`, `floor`, `ceil`, `sqrt`, `pow(x, y)`, `clamp(x, min, max)`, `if(condition, yes, no)`, `len(text)`, `num(text)`, `str(value)`. There are no others: no sin, cos, log or dates.
- Constants: `true`, `false`, `null`, `pi`.
- Decimals with a point and commas to separate arguments: `round(a * 1.5, 2)`.
- Text in quotes; `+` with text concatenates: `"Batch " + a`.
- Division by zero gives an error. Protect it: `b == 0 ? 0 : a / b`.
- Examples: `a * 9 / 5 + 32`; `a > 80 ? "High" : a > 50 ? "Medium" : "Low"`; `clamp(a, 0, 100)`.

### Text templates

In Format text, Send (TCP/serial), Publish MQTT, Log and others, `{name}` is replaced by the value of the input of the same name: `Temperature: {value}`. Format text uses `{a}`, `{b}`. To control decimal places and dates, use Handle text › **Template with values (Format)**: `{a:0.00} kg`, `{b:dd/MM/yyyy}`.

## 8. Automation blocks

In every block, `trigger` is the ⏵ input. "Panel" is the fields that appear on the right when the block is selected, besides **Name in the drawing**. The lists below are complete: a block that is not here does not exist in this version.

### Palette tab "Tags"

#### Read tag
- Inputs: `trigger`
- Outputs: `value`, `error`
- What it does: Reads the tag when the automation runs (direct read from the PLC) or uses the last collected value.
- Panel:
  - **Direct read from the PLC when the automation runs** (checkbox, checked by default)

#### Read several tags
- Inputs: `trigger`
- Outputs: (one per chosen tag), `ok`, `failures`, `error`
- What it does: Reads several tags of the same PLC at once: the driver groups everything into the fewest requests (S7/LOGO! multi-variable, contiguous ranges in Modbus, multiple CIP/PCCC requests, ReadNodes in OPC UA). Each tag has its own output port.
- Panel:
  - **PLC / device** (list: choose an item)
  - **Search tag or address**
  - **Direct read from the PLC when the automation runs** (checkbox, checked by default)
  - **If a tag fails** (options: the block fails ("error" output) | go on with the ones that were read; default: the block fails ("error" output))

#### Write tag
- Inputs: `value`, `trigger`
- Outputs: `ok`, `error`
- What it does: Writes the received value to the tag (or the fixed value, if the "value" input is not connected).
- Panel:
  - **Fixed value (if "value" is not connected)**
  - **Fixed value type** (options: automatic | number | boolean | text; default: automatic)

#### Write several tags
- Inputs: (one per chosen tag), `trigger`
- Outputs: `ok`, `failures`, `error`
- What it does: Writes several tags of the same PLC at once, in sequence on the same connection. Each tag has its own input; when not connected, the fixed value is used.
- Panel:
  - **PLC / device** (list: choose an item)
  - **Search tag or address**
  - **If a tag fails** (options: stop and the block fails ("error" output) | go on writing the others; default: stop and the block fails ("error" output))

### Palette tab "Variables"

#### Read variable
- Inputs: `trigger`
- Outputs: `value`, `error`
- Gives the current value of a local variable.
- Panel:
  - **Variable** (list: choose an item)

#### Write variable
- Inputs: `value`, `trigger`
- Outputs: `ok`, `error`
- What it does: A manual variable changes right away; one linked to a PLC tag writes to the PLC.
- Panel:
  - **Variable** (list: choose an item)
  - **Fixed value (if "value" is not connected)**
  - **Fixed value type** (options: automatic | number | boolean | text; default: automatic)

#### Handle list
- Inputs: `list`, `item`, `trigger`
- Outputs: `list`, `quantity`, `ok`, `error`
- What it does: One operation per block on a list (JSON array): add, insert, remove, change, read or count items. With a JSON variable chosen, the block reads and saves the variable by itself, and two automations can change the same list without one losing what the other did. Without a variable, the list comes in through "list" and the changed list goes out through "list". Positions start at 0 and negative ones count from the end (-1 = last). Not finding an item is not an error: "found" is false.
- The ports change with the operation: see the table of operations of this block, further down. The input `list` only exists when no variable is chosen.
- Panel:
  - **Operation** (options: Add item | Insert at position | Remove the first | Remove the last | Remove by position | Remove by value | Remove all | Change item | Read by position | Find by value | Count items; default: Add item)
  - **List variable (JSON)** (options: none (use the "list" input))
  - **Field with the list (empty = the whole value)** (e.g. `records`)
  - **item** (e.g. `text, 10 or {"id": 1}`)
  - **Where to add** (options: at the end | at the start; default: at the end)
  - **Maximum items (when full, the oldest one leaves)** (e.g. `10000`)
  - With **Operation** = Insert at position: shows **index** (e.g. `0 (-1 = last)`); hides **Where to add**, **Maximum items (when full, the oldest one leaves)**
  - With **Operation** = Remove the first or Remove the last or Remove all or Count items: hides **item**, **Where to add**, **Maximum items (when full, the oldest one leaves)**
  - With **Operation** = Remove by position or Read by position: shows **index** (e.g. `0 (-1 = last)`); hides **item**, **Where to add**, **Maximum items (when full, the oldest one leaves)**
  - With **Operation** = Remove by value: shows **Field to compare (empty = the whole item)** (e.g. `id`); **search** (e.g. `value to find`); **Remove every item with this value** (checkbox, unchecked by default); hides **item**, **Where to add**, **Maximum items (when full, the oldest one leaves)**
  - With **Operation** = Change item: shows **Field to compare (empty = the whole item)** (e.g. `id`); **search** (e.g. `value to find`); hides **Where to add**, **Maximum items (when full, the oldest one leaves)**
  - With **Operation** = Find by value: shows **Field to compare (empty = the whole item)** (e.g. `id`); **search** (e.g. `value to find`); hides **item**, **Where to add**, **Maximum items (when full, the oldest one leaves)**

### Palette tab "Databases"

#### Procedure
- Inputs: (one per mapped input parameter), `trigger`
- Outputs: (one per mapped output parameter or column), `rows`, `ok`, `error`
- What it does: Runs the procedure/function. Inputs and outputs are the parameters mapped in the data source; inputs that are not connected use the fixed value.
- Panel:
  - **Data source** (list: choose an item)
  - **Procedure / function** (list: choose an item)

#### Query table
- Inputs: `trigger`
- Outputs: (one per column), `found`, `ok`, `error`
- What it does: Reads the first row of the table/view (with the filter and order). Each mapped column becomes an output.
- Panel:
  - **Data source** (list: choose an item)
  - **Table or view** (list: choose an item)
  - **Columns (outputs), separated by commas**
  - **Filter (WHERE)** (e.g. `line = 1`)
  - **Order (ORDER BY)** (e.g. `id DESC`)

#### Insert into table
- Inputs: (one per column), `trigger`
- Outputs: `ok`, `rows`, `error`
- What it does: INSERT of one row with the connected columns (the others get the database default). Useful for history.
- Panel:
  - **Data source** (list: choose an item)
  - **Table** (list: choose an item)
  - **Columns (inputs), separated by commas**

#### Query local database
- Inputs: (one per @parameter in the SQL), `trigger`
- Outputs: (one per column), `rows`, `records`, `found`, `ok`, `error`
- What it does: SELECT on the local database (Local database menu). Each @parameter of the SQL becomes an input; the chosen columns come out with the value of the first row; "records" brings all rows as JSON and "rows" how many there are.
- Panel:
  - **Query (SELECT)** (e.g. `SELECT * FROM readings WHERE tag = @tag ORDER BY id DESC LIMIT 10`)
  - **Columns (outputs), separated by commas**
  - **Maximum rows in "records"** (default: `1000`)

#### Run SQL (local database)
- Inputs: (one per @parameter in the SQL), `trigger`
- Outputs: `ok`, `rows`, `id`, `error`
- What it does: INSERT, UPDATE, DELETE or another command on the local database. Each @parameter becomes an input; "rows" brings the affected rows and "id" the last inserted rowid.
- Panel:
  - **SQL command** (e.g. `UPDATE recipes SET setpoint = @value WHERE line = @line`)

#### Insert into local database
- Inputs: (one per column), `trigger`
- Outputs: `ok`, `id`, `rows`, `error`
- What it does: Inserts a row into the local database table with the connected columns (when not connected, uses the fixed value; without a fixed value, the column default). "id" brings the rowid of the new row.
- Panel:
  - **Table** (list: choose an item)
  - **Columns (inputs), separated by commas** (e.g. `name, value`)
  - One field appears for each chosen column: it is the fixed value used when the input is not wired

#### Record readings
- Inputs: (one per metric), `time`, `quality`, `trigger`
- Outputs: `ok`, `records`, `error`
- What it does: Saves the values of a machine in the history database: one input for each metric.
- Panel:
  - **Machine** (e.g. `Search by name or code`)
  - **Add a metric**

#### Record event
- Inputs: `value`, `time`, `trigger`
- Outputs: `ok`, `records`, `error`
- What it does: Saves what happened to a machine: state, product, failure or maintenance.
- Panel:
  - **Machine** (e.g. `Search by name or code`)
  - **Event type** (default: `state`)
  - **Action** (options: New value: ends the previous one | Start | End | At one moment, without duration; default: New value: ends the previous one)
  - **Value (if "value" is not connected)**

#### Record alert
- Inputs: `value`, `message`, `time`, `trigger`
- Outputs: `ok`, `records`, `error`
- What it does: Opens or closes an alert of a machine in the history database.
- With the action "Close" there is no `value` or `message`.
- Panel:
  - **Machine** (e.g. `Search by name or code`)
  - **Metric (optional)**
  - **Action** (options: Open | Close; default: Open)
  - **Alert type** (default: `limit`)
  - **Rule or model** (e.g. `DataHawk`)
  - **Severity** (options: Information | Warning | Critical; default: Warning)
  - **Message** (e.g. `Temperature at {value}`)
  - With **Action** = Close: hides **Severity**, **Message**

### Palette tab "Network"

#### Send (TCP/serial)
- Inputs: `value`, `trigger`
- Outputs: `ok`, `sent`, `error`
- What it does: Sends text through the TCP socket (client or server) or serial port. Use {value} in the template for the "value" input.
- Panel:
  - **Socket / serial port** (list: choose an item)
  - **Text template** (default: `{value}`)
  - **Terminator** (default: `\r\n`)

#### Publish MQTT
- Inputs: `value`, `topic`, `trigger`
- Outputs: `ok`, `sent`, `topic`, `error`
- What it does: Publishes a message to the broker through the chosen MQTT client. Use {value} in the template for the "value" input; the topic can come from the "topic" input.
- Panel:
  - **MQTT client (broker)** (list: choose an item)
  - **Topic (if "topic" is not connected)** (e.g. `datahawk/line1/{value}`)
  - **Message** (default: `{value}`)
  - **QoS** (options: client default | 0 | 1 | 2; default: client default)
  - **Retained message (the broker keeps the last one)** (checkbox, unchecked by default)

#### Read MQTT
- Inputs: `trigger`
- Outputs: `value`, `topic`, `time`, `error`
- What it does: Last message received on the topic (with optional extraction, e.g. json:temp). To react to every message, use an "MQTT message" trigger.
- Panel:
  - **MQTT client (broker)** (list: choose an item)
  - **Topic (accepts + and #)** (e.g. `factory/line1/temperature`)
  - **Extraction (empty = whole message)** (e.g. `json:sensor.temp`)
  - **Wait for a message for up to (ms)** (default: `2000`)

#### DataHawk status
- Inputs: `trigger`
- Outputs: `active`, `online`, `state`, `runs`, `errors`, `lastError`, `updating`, `backingUp`, `backupFinished`, `error`
- What it does: State of another DataHawk: the general one (update, backup, version) or that of one of its projects or triggers. "active" is true when it is running; without a connection to the other DataHawk, "online" and "active" come out false (this is not an error), which is what a failover needs to know.
- With "General status (update, backup, version)", the outputs are: `online`, `updating`, `newVersion`, `version`, `backingUp`, `backupFinished`, `backupFailed`, `lastBackup`, `automationError`, `error`.
- Panel:
  - **DataHawk** (list: choose an item)
  - **What to query** (options: General status (update, backup, version))
  - **Query the other DataHawk right away (otherwise uses the last reading)** (checkbox, unchecked by default)

#### Control DataHawk
- Inputs: (`activate`, only with the action "set by the "activate" input"), `trigger`
- Outputs: `ok`, `active`, `state`, `error`
- What it does: Starts, stops or toggles a project or trigger of another DataHawk (the user configured in the device must be Admin there). With "set by the input", true in "activate" starts and false stops. "active" brings the state after the command.
- Panel:
  - **DataHawk** (list: choose an item)
  - **Project or trigger** (list: choose an item)
  - **Action** (options: start | stop | toggle (starts if stopped, stops if running) | set by the "activate" input; default: start)

### Palette tab "APIs"

#### Call API
- Inputs: (one per {parameter} of the endpoint; `body` only with POST, PUT, PATCH and DELETE), `trigger`
- Outputs: (one per field read from the response), `status`, `response`, `ok`, `error`
- What it does: Calls an endpoint of a REST API or an operation of a SOAP service registered in Services › APIs. The body comes from the "body" input (e.g. the output of a "Build JSON"; in SOAP, ready XML or JSON, which becomes elements) or from the saved template; each {param} of the path and template becomes an input. "response" brings the returned body (in SOAP, the soap:Body converted to JSON) and the chosen fields come out on their own ports. A status outside 2xx or a SOAP Fault is an error (this can be turned off).
- Panel:
  - **API** (list: choose an item)
  - **A status outside 2xx is an error** (checkbox, checked by default)
  - When an item is chosen in **API**: shows **Endpoint** (options: one-off call (below)); **Method** (options: GET | POST | PUT | PATCH | DELETE; default: GET); **Path** (default: `/`)

#### Build JSON
- Inputs: (one per field), `base`, `trigger`
- Outputs: `json`, `error`
- What it does: Builds a JSON structure: starts from the "base" input (if connected), the custom type's example or the template written here and writes each field (path such as records[0].value) with the value of its input or the fixed value. With a type, the result is checked against the type's structure. The "json" output can go to a JSON variable, to "Call API", MQTT or TCP.
- Panel:
  - **Custom type** (options: none (template below or "base" input))
  - **Template (JSON, optional)** (e.g. `{"records": [{"metricId": "", "value": 0}]}`)

#### Read JSON
- Inputs: `json`
- Outputs: (one per field), `error`
- What it does: Reads fields of a JSON (JSON variable, API response, MQTT message…) by path, such as data.temperature or records[0].value. A field that does not exist is an error, unless it has a default value.
- Panel: no fields.

### Palette tab "Files"

#### Copy files
- Inputs: `source`, `destination`, `trigger`
- Outputs: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- What it does: Copies files from a shared folder (SMB, FTP or local, Services › Shared folders) to another one or to the same one. The source can be a file, a folder (all its files, without subfolders) or a wildcard in the name, such as /input/*.csv. The destination is a folder, created if missing. The "source" and "destination" inputs replace the block's paths; {date}, {time}, {year}, {month} and {day} become the date, time, year, month and day (e.g. /backup/{date}). "files" counts the copied ones, "names" lists the names and "skipped" those that already existed (with "skip").
- Panel:
  - **Source folder** (list: choose an item)
  - **File, folder or wildcard (if "source" is not connected)** (default: `/`)
  - **Destination folder** (options: same as the source; plus the registered items)
  - **Folder in the destination (if "destination" is not connected)** (default: `/`)
  - **If the file already exists in the destination** (options: overwrite | skip (counts in "skipped") | stop with an error; default: overwrite)
  - **Error if no file is found** (checkbox, unchecked by default)

#### Move files
- Inputs: `source`, `destination`, `trigger`
- Outputs: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- What it does: Moves files between shared folders (copies and deletes from the source; within the same shared folder it only renames). Same source and destination as "Copy files": file, folder or wildcard such as /input/*.csv. Useful to take what has been processed out of the queue.
- Panel:
  - **Source folder** (list: choose an item)
  - **File, folder or wildcard (if "source" is not connected)** (default: `/`)
  - **Destination folder** (options: same as the source; plus the registered items)
  - **Folder in the destination (if "destination" is not connected)** (default: `/`)
  - **If the file already exists in the destination** (options: overwrite | skip (counts in "skipped") | stop with an error; default: overwrite)
  - **Error if no file is found** (checkbox, unchecked by default)

### Palette tab "Printing"

#### Print label
- Inputs: (one per label field), `copies`, `trigger`
- Outputs: `ok`, `job`, `status`, `error`
- What it does: Prints a ZPL label saved in Services › Printing. Each field in braces of the layout becomes an input; when not connected, the fixed value is used. "copies" overrides the quantity. With "wait", it only goes on after the printer has received it.
- Panel:
  - **Label** (list: choose an item)
  - **Printer** (list: choose an item)
  - **Copies** (default: `1`)
  - **Wait up to (ms)** (default: `30000`)
  - **Wait for the printer to receive it before going on** (checkbox, checked by default)
  - After choosing the **Label**, one field appears for each `{field}` in it: it is the fixed value used when the input of the same name is not wired

#### Print report
- Inputs: (one per report field or list), `copies`, `trigger`
- Outputs: `ok`, `job`, `status`, `error`
- What it does: Generates the report (A4 PDF) saved in Services › Printing and sends it to an IPP printer. Each field in braces becomes an input; lists ({#items}…{/items}) take a JSON array, for example the "records" output of a query.
- Panel:
  - **Report** (list: choose an item)
  - **Printer** (list: choose an item)
  - **Copies** (default: `1`)
  - **Wait up to (ms)** (default: `60000`)
  - **Wait for the printer to receive it before going on** (checkbox, checked by default)
  - After choosing the **Report**, one field appears for each `{field}` in it: it is the fixed value used when the input of the same name is not wired

### Palette tab "Email"

#### Send email
- Inputs: (one per {field} in the subject, text or attachment), `to`, `trigger`
- Outputs: `ok`, `status`, `error`
- What it does: Sends an email through an account in Controller › Services › Email. Each field in braces written in the subject, text or recipient becomes an input; {date} and {time} are already filled in. The "to" input replaces the recipient. It can attach a PDF report and files from a shared folder.
- Panel:
  - **Account** (list: choose an item)
  - **To** (e.g. `mary@company.com; john@company.com`)
  - **Subject** (e.g. `Alarm on {line}`)
  - **Text** (e.g. `Temperature at {value} °C at {time}.`)
  - **HTML text (lists of records become a table)** (checkbox, unchecked by default)
  - **Report (PDF)** (options: None; plus the registered items)
  - **Shared folder file** (options: None; plus the registered items)
  - **Copy (Cc)**
  - **Blind copy (Bcc)**
  - **Wait up to (ms)** (default: `30000`)
  - **Wait for the server to accept it before going on** (checkbox, checked by default)
  - When an item is chosen in **Shared folder file**: shows **File path** (e.g. `/reports/{date}/*.csv`)
  - With a **Report (PDF)** chosen, one field also appears for each `{field}` in it

### Palette tab "Vision"

#### Capture image
- Inputs: `trigger`
- Outputs: `image`, `width`, `height`, `time`, `ok`, `error`
- What it does: Takes a picture with the camera. Connect "image" to the vision blocks to analyze the same picture in more than one block. The picture stays in memory for 10 minutes and is not saved.
- Panel:
  - **Camera** (list: choose an item)

#### Prepare image
- Inputs: `image`, `trigger`
- Outputs: `image`, `width`, `height`, `ok`, `error`
- What it does: Treats the photo before it is inspected, without AI: evens out the light, removes a color such as the black background, takes out noise, crops and more, in the order you choose. Connect the output "image" to the next vision block. The original photo does not change.
- Panel:
  - **Camera** (list: choose an item)

#### Inspect image
- Inputs: `image`, `trigger`
- Outputs: `passed`, `found`, `count`, `colors`, `shapes`, `items`, `image`, `ok`, `error`
- What it does: Inspects the image. Choose the type in the block: count and measure objects, color or light in an area, barcode or QR Code, compare with a good part, position and angle, distance, liquid level, read text (such as raised letters) or the DOT code of a tire. Only the text types use an AI model, installed in the Store. The outputs change with the type; "passed" says if it met the rules. Finding nothing is not an error. For more than one inspection of the same picture, connect the "image" of Capture image to several blocks.
- The outputs are those of the type **Count and measure objects**; they change with the chosen type: see "Vision blocks".
- Panel:
  - **Camera** (list: choose an item)

#### Analyze image
- Inputs: `image`, `trigger`
- Outputs: `found`, `count`, `classes`, `items`, `class`, `confidence`, `image`, `ok`, `error`
- What it does: Analyzes the image with an AI model from the library (Services › Vision). A detection model gives how many objects of each class it found and where; a classification model gives the class of the whole image. A model of the exact outline also gives the angle and the area; one of points of the part says where each point is, with the angle and the distance between two of them; one of posture says in "lying" and "inArea" whether someone is lying down or in the danger area, only as a warning; one of depth estimates how near, the height and the volume. A model taught to find defects gives in "passed" whether the part passed and in "items" where it is different. "confidence" goes from 0 to 1.
- Panel:
  - **Camera** (list: choose an item)
  - **AI model** (list: choose an item)

#### Count passing objects
- Inputs: `image`, `reset`, `trigger`
- Outputs: `count`, `crossed`, `amount`, `forward`, `backward`, `classes`, `items`, `image`, `ok`, `error`
- What it does: Follows each object from one image to the next and counts those that cross a line you draw. Finds objects without training or with an AI model from the library. "count" is the total and "crossed" is true in the image in which it changed. The total stays in memory while the trigger is running; "reset" sets it to zero.
- Panel:
  - **Camera** (list: choose an item)

#### Detect motion
- Inputs: `image`, `reset`, `trigger`
- Outputs: `moving`, `stopped`, `changed`, `movement`, `seconds`, `image`, `ok`, `error`
- What it does: Says whether the area is moving or stopped (a belt that stopped, for example), or whether something entered it. The outputs change with the chosen type. It is a warning only and does not replace a safety device.
- Panel:
  - **Camera** (list: choose an item)

#### Keep photo for training
- Inputs: `image`, `confidence`, `trigger`
- Outputs: `saved`, `reason`, `image`, `ok`, `error`
- What it does: Sends a copy of the image to the Trainer linked to this Edge. The automation does not wait: the copy goes through a separate queue. "saved" says if the photo was taken; "reason" says why not: "certain" (the model was sure), "interval", "moved" (cropped or rotated by Prepare image, on a camera with a limited area), "cameraOff" (collection off for the camera) or "noTrainer". Works on Edges.
- The input `confidence` only exists with **Only when the model was unsure**.
- Panel:
  - **Which photos** (options: Every photo | Only when the model was unsure; default: Every photo)
  - **At most one photo every (s)** (default: `60`)
  - With **Which photos** = Only when the model was unsure: shows **Certainty below (%)** (default: `70`); **Also when the model found nothing** (checkbox, unchecked by default)

### Palette tab "Vendors"

#### Message on the reader
- Inputs: `value`, `trigger`
- Outputs: `ok`, `sent`, `error`
- What it does: Writes on the display of the Datalogic PowerScan reader with display (PM9600, PM9500) through the base connected to a TCP socket or serial port. It can also play a sound, vibrate and light the LED. Use {value} in the text for the "value" input and \n for a line break.
- Panel:
  - **Reader (base on a TCP socket or serial port)** (list: choose an item)
  - **Message** (default: `{value}`)
  - **Clear the display first** (checkbox, checked by default)
  - **Font** (options: keep | large (2 × 8) | medium (4 × 12) | normal (4 × 16); default: large (2 × 8))
  - **Inverted (lit background)** (checkbox, unchecked by default)
  - **Sound** (options: no sound | good read sound | error sound | short high beep | short low beep | long low beep; default: no sound)
  - **Repeat sound** (default: `1`)
  - **LED** (options: no LED | green LED | red LED | green + red; default: no LED)
  - **Lit for (ms)** (default: `500`)
  - **Blink (times)** (default: `1`)
  - **Vibrate (× 100 ms)** (default: `0`)
  - **Reader address** (empty = first reader)
  - **Delimiter** (e.g. \x3A)
  - **Unsolicited message (starts with DC2)** (checkbox, checked by default)

#### Signal on the reader
- Inputs: `trigger`
- Outputs: `ok`, `sent`, `error`
- What it does: Sound, vibration and green/red LED on the Datalogic PowerScan reader, without touching the display.
- Panel:
  - **Reader (base on a TCP socket or serial port)** (list: choose an item)
  - **Sound** (options: no sound | good read sound | error sound | short high beep | short low beep | long low beep; default: good read sound)
  - **Repeat sound** (default: `1`)
  - **LED** (options: no LED | green LED | red LED | green + red; default: green LED)
  - **Lit for (ms)** (default: `500`)
  - **Blink (times)** (default: `1`)
  - **Vibrate (× 100 ms)** (default: `0`)
  - **Reader address** (empty = first reader)
  - **Delimiter** (e.g. \x3A)
  - **Unsolicited message (starts with DC2)** (checkbox, checked by default)

#### Read result
- Inputs: `approved`, `value`, `trigger`
- Outputs: `ok`, `approved`, `sent`, `error`
- What it does: Returns the read result to the operator: when "approved" is true it sends the approved message, sound and LED (green); when false, the rejected ones (red, blinking). Ideal after validating the code read against a database or an API.
- Panel:
  - **Reader (base on a TCP socket or serial port)** (list: choose an item)
  - Group "Approved ("approved" input true)":
  - **Message** (default: `OK\n{value}`)
  - **Clear the display first** (checkbox, checked by default)
  - **Font** (options: keep | large (2 × 8) | medium (4 × 12) | normal (4 × 16); default: large (2 × 8))
  - **Inverted (lit background)** (checkbox, unchecked by default)
  - **Sound** (options: no sound | good read sound | error sound | short high beep | short low beep | long low beep; default: good read sound)
  - **Repeat sound** (default: `1`)
  - **LED** (options: no LED | green LED | red LED | green + red; default: green LED)
  - **Lit for (ms)** (default: `500`)
  - **Blink (times)** (default: `1`)
  - **Vibrate (× 100 ms)** (default: `0`)
  - Group "Rejected ("approved" input false)":
  - **Message** (default: `REJECTED\n{value}`)
  - **Clear the display first** (checkbox, checked by default)
  - **Font** (options: keep | large (2 × 8) | medium (4 × 12) | normal (4 × 16); default: large (2 × 8))
  - **Inverted (lit background)** (checkbox, unchecked by default)
  - **Sound** (options: no sound | good read sound | error sound | short high beep | short low beep | long low beep; default: error sound)
  - **Repeat sound** (default: `1`)
  - **LED** (options: no LED | green LED | red LED | green + red; default: red LED)
  - **Lit for (ms)** (default: `300`)
  - **Blink (times)** (default: `3`)
  - **Vibrate (× 100 ms)** (default: `2`)
  - **When the "approved" input is not connected, treat as approved** (checkbox, checked by default)
  - Group "Address on the base and response mode":
  - **Reader address** (empty = first reader)
  - **Delimiter** (e.g. \x3A)
  - **Unsolicited message (starts with DC2)** (checkbox, checked by default)

### Palette tab "Blocks"

#### Code block
- Inputs: (the ones defined in the C# block), `trigger`
- Outputs: (the ones defined in the C# block), `ok`, `error`
- What it does: Custom C# block from the library (Projects › Code blocks). Besides the block's inputs and outputs, it has the standard ports: "⏵" to order the execution, "ok" when it ends without error and "error" with the message (including timeout). Outputs the code did not fill in have no value. Inputs that are not connected use the fixed value from here or the block's default.
- Panel:
  - **Library block** (list: choose an item)
  - One field appears for each input of the block: it is the fixed value used when the input is not wired

#### Constant
- Inputs: `trigger`
- Outputs: `value`
- Gives a fixed value (number, text or boolean). Wire the **Trigger** node to `trigger` so that it runs.
- Panel:
  - **Value** (default: `0`)
  - **Type** (options: number | boolean | text; default: number)

#### Date and time
- Inputs: `trigger`
- Outputs: `dateTime`, `date`, `hour`, `minute`, `dayOfWeek`, `epochMs`, `iso`
- What it does: "ISO 8601" is the UTC time in ISO 8601 format (2026-08-11T02:30:30.579734Z), used by most APIs.
- Panel: no fields.

#### Compare
- Inputs: `a`, `b`
- Outputs: `result`
- What it does: Compares "a" with "b" (or with the fixed value, if "b" is not connected). True/false output.
- The conditions "between (range)" and "outside the range" use `a`, `b` (minimum) and `c` (maximum); "true" and "false" use only `a`.
- Panel:
  - **Operation** (options: > greater than | ≥ greater than or equal to | < less than | ≤ less than or equal to | = equal to | ≠ not equal to | ∈ between (range) | ∉ outside the range | = 1 true (≠ 0) | = 0 false (= 0) | ⊃ contains the text; default: > greater than)
  - **Fixed value of "b" (if not connected)**
  - With **Operation** = ∈ between (range) or ∉ outside the range: shows **Fixed lower limit (if "b" is not connected)**; **Fixed upper limit (if "c" is not connected)**; hides **Fixed value of "b" (if not connected)**

#### Logic
- Inputs: `a`, `b`
- Outputs: `result`
- AND, OR, XOR, NOT, NAND or NOR. From 2 to 8 inputs (`a` to `h`); NOT uses only `a`.
- Panel:
  - **Operation** (options: AND | OR | Exclusive OR (XOR) | NOT | NAND | NOR; default: AND)
  - **Inputs** (options: 2 | 3 | 4 | 5 | 6 | 7 | 8; default: 2)
  - With **Operation** = NOT: hides **Inputs**

#### If
- Inputs: `condition`, `value`
- Outputs: `then`, `else`
- What it does: If "condition" is true, the value comes out of "then"; otherwise, of "else". The side not chosen does not run what comes after it.
- Panel: no fields.

#### Detect change
- Inputs: `value`
- Outputs: `value`, `changed`, `previous`
- What it does: Compares with the value of the previous run. "value" only comes out when it changed (filters repetitions).
- Panel:
  - **Deadband (0 = any change)** (default: `0`)

#### Formula
- Inputs: `a`, `b`
- Outputs: `result`
- What it does: Operators + - * / % ^, comparisons, && || !, a ? b : c. Functions: abs, min, max, avg, round(x, places), floor, ceil, sqrt, pow, clamp, if, len.
- From 1 to 8 inputs (`a` to `h`). It also accepts the functions `num` and `str` (see "Formula", in section 7).
- Panel:
  - **Formula** (default: `a + b`)
  - **Inputs (a, b, c…)** (options: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; default: 2)

#### Scale
- Inputs: `value`
- Outputs: `value`
- Converts an input range proportionally to an output range.
- Panel:
  - **Input min.** (default: `0`)
  - **Input max.** (default: `27648`)
  - **Output min.** (default: `0`)
  - **Output max.** (default: `100`)
  - **Limit to the output range** (checkbox, checked by default)

#### Convert
- Inputs: `value`
- Outputs: `value`
- Changes the type of the value: to number, to integer (rounds), to boolean or to text.
- Panel:
  - **Convert to** (options: number | integer (rounds) | boolean | text; default: number)

#### Counter
- Inputs: `trigger`, `reset`
- Outputs: `count`
- What it does: Adds the step at every run; "reset" true goes back to the start. Kept in memory while the trigger runs.
- Panel:
  - **Start** (default: `0`)
  - **Step** (default: `1`)

#### Format text
- Inputs: `a`
- Outputs: `text`
- From 1 to 8 inputs (`a` to `h`). The text is a template: `Batch {a} - {b}`.
- Panel:
  - **Template** (default: `Value: {a}`)
  - **Inputs (a, b, c…)** (options: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; default: 1)

#### Handle text
- Inputs: `a`, `b`
- Outputs: `text`
- What it does: One text operation per block, like C# string methods: concatenate, join and split lists, part of text, position, contains, replace, trim, upper/lower case, compare, format numbers and dates, check for empty, pad with zeros and regular expressions. Inputs that are not connected use the inspector's fixed value. Positions start at 0 and negative ones count from the end (-1 = last). Lists come out as a JSON array (["a","b"]), which "Join list" and "Read JSON" ([0]) understand.
- The ports change with the operation: see the table of operations of this block, further down.
- Panel:
  - **Operation** (options: Concatenate (+, Concat) | Join list (Join) | Part of text (Substring) | Character at position ([ ]) | Position of text (IndexOf) | Length (Length) | Contains (Contains) | Starts with (StartsWith) | Ends with (EndsWith) | Replace (Replace) | Trim spaces at both ends (Trim) | Trim spaces at the start (TrimStart) | Trim spaces at the end (TrimEnd) | Upper case (ToUpper) | Lower case (ToLower) | Title Case | Split (Split) | Equal (Equals) | Alphabetical order (Compare) | Format value (ToString) | Template with values (Format) | Empty (IsNullOrEmpty) | Empty or only spaces (IsNullOrWhiteSpace) | Pad on the left (PadLeft) | Pad on the right (PadRight) | Regex: matches (IsMatch) | Regex: first match (Match) | Regex: all matches (Matches) | Regex: replace (Replace) | Regex: split (Split); default: Concatenate (+, Concat))
  - **Inputs (a, b, c…)** (options: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; default: 2)
  - **Separator between the inputs** (none (e.g. ; or \n))
  - **Skip empty inputs** (checkbox, unchecked by default)
  - One field appears for each input (`a`, `b`...): it is the fixed value used when it is not wired. The other fields change with the **Operation**

#### Wait
- Inputs: `value`
- Outputs: `value`
- Waits for the configured time (ms) and passes on the value it received.
- Panel:
  - **Time (ms)** (default: `1000`)

#### Run automation
- Inputs: `value`, `trigger`
- Outputs: `ok`, `error`
- What it does: Calls an "On demand" trigger, of this or another project. What goes into "value" comes out of the "value" of its Trigger node. If it is stopped or still running, or if it fails while this block waits, the error comes out of "error".
- Panel:
  - **Automation** (list: choose an item)
  - **Wait for it to finish before going on** (checkbox, checked by default)

#### Log
- Inputs: `value`
- Outputs: `ok`
- What it does: Writes to the project record (Record tab). Use {value} in the text for the "value" input.
- Panel:
  - **Level** (options: information | warning | error; default: information)
  - **Message** (default: `{value}`)

### Helpful details

- **Read tag**: "Direct read from the PLC when the automation runs" fetches the value at that moment. Without it, the last collected value is used, and the tag must be monitored. TCP and serial always use the last one received.
- **Read several tags** and **Write several tags**: up to 64 tags of the same device. Faster than several separate blocks. **If a tag fails**: the block fails, or goes on with the others and counts in `failures`.
- **Write tag** and **Write variable**: without a wire in `value`, they use the fixed value.
- **Scale**: takes the input range to the output range. Default 0 to 27648 (Siemens analog) to 0 to 100. **Limit to the output range** cuts off the excess.
- **Convert**: to number, integer (rounds), boolean or text. Text accepts a decimal comma or point. Boolean understands `true`, `1`, `on`, and the Portuguese words `sim` and `verdadeiro`.
- **Counter**: adds the **Step** at each run of the block, not at each change of value. With `reset` true, it goes back to **Start** and gives that value in that run.
- **Detect change**: `value` only comes out when it changed. `changed` and `previous` always come out. The first run counts as a change. **Deadband (0 = any change)**: a change only counts from this difference on, in relation to the last accepted value.
- **Wait**: up to 10 minutes. It keeps the automation busy, so new firings are skipped. It must fit in the maximum time of the run.
- **Date and time**: `dateTime` in the format `2026-12-25 14:30:00`, `date`, `hour`, `minute`, `dayOfWeek` (0 = Sunday), `epochMs` (milliseconds since 1970) and `iso` in UTC.
- **Procedure**, **Query table** and **Insert into table**: the objects must be mapped first in Data sources. Query table reads only the **first row**, with fixed **Filter (WHERE)** and **Order (ORDER BY)**. For a query with parameters or several rows in an external database, create a procedure or a view.
- **Query local database**: accepts free SQL. `@name` becomes an input. `records` brings all the rows in JSON (up to the configured maximum, 1000 by default and 10,000 at most). Click **Detect** to create the outputs of the columns.
- **Build JSON** and **Read JSON**: fields by path, such as `data.temperature` or `records[0].value`. They appear in the APIs and Blocks tabs of the palette.
- **Call API**: use an endpoint saved in Services › APIs or a one-off call.
- **Log**: levels information, warning and error. It is the best way to see what is happening.

### Vision blocks

- There are seven: **Capture image** takes the photo; **Prepare image** treats the photo without AI before the inspection; **Inspect image** inspects without AI (only the types that read text use AI); **Analyze image** uses an AI model; **Keep photo for training** sends a copy to the Trainer. **Count passing objects** and **Detect motion** compare each photo with the previous ones. All of them run per trigger, one photo at a time; these two need a **Always (fixed interval)** trigger with a short interval, such as 100 ms.
- The image can also be prepared inside **Inspect image** and **Analyze image**, in the **Prepare image** tab of the adjustment window. It applies only to that block, and the `image` output is still the original photo. Use the **Prepare image** block when several blocks need the same prepared image.
- **Prepare image**, **Inspect image** and **Analyze image** take their own photo when the `image` input is not wired. To use the same photo in two blocks, wire `image` of **Capture image** to both.
- `image` is a reference that is only valid inside DataHawk for 10 minutes: it cannot be saved to a file or database, sent by email or shown on the HMI.
- Finding nothing is not an error: `found` is false, `count` is 0 and `ok` is true. A camera that is off is an error and comes out in `error`.
- Every inspection needs constant light and a fixed camera; what else it needs depends on the type (table below). The color names in `colors` and `items` are in English in every language: `red`, `orange`, `yellow`, `green`, `cyan`, `blue`, `purple`, `pink`, `white`, `gray`, `black`.
- `colors` is a JSON such as `{"red":2,"green":0}`. To use the total of one color, wire `colors` to **Read JSON** with the field `red`.
- `items` is a JSON list. In **Count and measure objects**, each item has `color`, `shape` (`circle`, `square`, `rectangle`, `triangle`, `oval` or `other`), `x`, `y`, `diameter`, `width`, `height`, `angle`, `length`, `breadth`, `holes`, `holeDiameters`, `roundness`, `density` (how much of the object is filled, from 0 to 100), `hex` and, once calibrated, `diameterMm`. In AI detection, it has `class`, `confidence`, `x`, `y`, `width` and `height`.
- **Analyze image** with a classification model has the outputs `found`, `class`, `confidence`, `scores`, `image`, `ok` and `error`. `confidence` goes from 0 to 1.
- **Analyze image** with a model that finds defects has `passed`, `difference`, `count`, `items`, `image`, `ok` and `error`. `items` gives the position and size of each different place. In `difference`, 100 is the limit the model learned.
- **Analyze image** with an **Exact outline** or **Tilted objects** model also has `x`, `y` (center of the object it is most certain about, in pixels) and `angle` (degrees, positive clockwise); the outline one also has `area`, the sum of all of them. They help, for example, a robot pick up the part.
- **Analyze image** with a **Points of the part** model, trained on the Trainer, also has `x`, `y` (centre of the part), `angle` (from -180 to 180 degrees, 0 points to the right, positive clockwise) and `distance` (in pixels or mm) between the two points chosen in **Measure between**. `measured` is false when one of the two is not visible in the photo. In `items`, `points` gives the position of all of them.
- **Analyze image** with a **Body posture** model also has `lying` (someone is lying down) and `inArea` (a hand or person in the **Danger area**). It is only a warning: it may miss someone and never replaces a light curtain, an interlock or another safety device.
- **Analyze image** with a **Depth** model has `nearness`, from 0 (farthest point of the photo) to 100 (nearest). With **Empty base** and **Known height** marked, it also has `height` and `top` in mm; with the real width given, `volume` in cm³. It is an estimate from a single photo: good for comparing (full or empty), not for measuring with precision.
- **Count passing objects** counts the objects that cross a line. Outputs: `count` (total), `crossed` (true in the photo in which the total changed), `amount` (how much it changed), `forward`, `backward`, `classes` and `items`. The `reset` input goes back to zero. The total is kept in memory and goes back to zero when the trigger stops: to keep it, add `amount` to a variable with retain. Between two photos, each object must move less than half the distance to the next one.
- **Detect motion** has two types. **Moving or stopped**: `moving`, `stopped`, `changed`, `movement` (%) and `seconds`. **Something entered the area**: `present`, `entered`, `left`, `coverage` (%) and `seconds`. The `reset` input starts over. It is only a warning, not a safety device.
- **Keep photo for training**: only works on an Edge linked to a Trainer, with the camera turned on in Services › Vision › **Photos for training**. The automation does not wait for the sending. With **Only when the model was unsure**, the input `confidence` appears: wire to it the output `confidence` or `items` of **Analyze image**. `saved` tells whether the photo entered the queue and `reason` why not: `certain` (the model was sure), `interval` (still within the interval), `cameraOff` (camera turned off for training), `noTrainer` (no Trainer) or `moved` (photo cropped or rotated in **Prepare image** when only part of the camera image may be sent). Not saving is not an error.

#### Types of the block **Inspect image**

A new block starts without a type: click **Choose what to inspect**. The type defines the outputs. All of them also have `image`, `ok` and `error`. `passed` tells whether the rules were met; failing them is not an error.

| Type | Outputs | Needs |
|---|---|---|
| **Count and measure objects** | `passed`, `found`, `count`, `colors`, `shapes`, `items` | Plain background, contrast and constant light. Of touching parts, only circles are separated |
| **Color or light in an area** | `passed`, `found`, `coverage`, `color`, `hex`, `brightness` | The part always stops in the same place |
| **Barcode or QR Code** | `passed`, `found`, `text`, `format`, `count`, `codes` | A sharp code: the thinnest bar with 2 pixels or more. The input `expected` compares with a value from the automation |
| **Compare with a good part** | `passed`, `difference`, `count`, `items` | The part stops in the same position: small shifts and light are compensated; for rotation, use **Align the part** first |
| **Position and angle of the part** | `passed`, `found`, `angle`, `flipped`, `offset`, `x`, `y`, `match` | Outline over a plain background |
| **Measure width, angle or diameter** | `passed`, `found`, `value`, `smallest`, `largest`, `edges`, `distances` | Sharp edges and the camera facing the part |
| **Liquid level** | `passed`, `found`, `level` | Empty or full to the top comes out as not found |
| **Compare a color with the standard** | `passed`, `difference` (ΔE), `lightness`, `redGreen`, `yellowBlue`, `uneven`, `hex` | Photos from the same camera, with automatic exposure and white balance off. It does not replace a spectrophotometer |
| **Scratches, cracks and stains** | `passed`, `found`, `count`, `scratches`, `stains`, `coverage`, `longest`, `items` | A regular surface: drawings, holes and edges count as defects. Side light shows scratches better |
| **Read text** | `passed`, `found`, `text`, `confidence`, `agreed`, `count`, `lines` | Letters about 20 pixels high. For raised text, light coming from the side. Accepts the input `expected` |
| **Read the DOT code of a tire** | `passed`, `found`, `code`, `plant`, `week`, `year`, `confidence`, `agreed`, `lines` | The side of the tire with the complete code, including the date. Accepts the input `expected` |

A block created up to 1.0.17 keeps counting objects, with the old outputs (`found`, `count`, `colors`, `items`). To do two inspections on the same photo, use two blocks.

Objects can be separated from the background in two ways, in **Separate from the background**: **By brightness** (default) or **By color**, for stained, patchy or dirty paint. By color, the block marks the points of the chosen color and looks for where they concentrate.

In JSON: `shapes` is the total of each shape, `codes` has `text`, `format` (such as `EAN_13` or `QR_CODE`), `x` and `y` of each code, `items` of **Compare with a good part** has `x`, `y`, `width` and `height` of each difference and `distances` the distance from one edge to the next. `angle` is in degrees, positive clockwise.

#### Window "Adjust with the image"

Open: select the block **Prepare image**, **Inspect image** or **Analyze image** › **Adjust with the image**. It shows the result over the image while you adjust. **New image** takes another photo, **Choose a photo** uses a file and **Apply** takes the settings to the block; then save the automation. **Live** takes and analyzes photos nonstop or at an interval, and counts passed and failed ones, only while the window is open.

- In **Inspect image** and **Analyze image** the window has two tabs: **Prepare image**, with the same adjustments as the block of the same name (optional), and **Inspect** or **Analyze**, which is the one that opens first. The result appears right away. Changing the preparation discards the saved good part or right position: if the reference image is still in the window, it is redone automatically; otherwise, save it again.
- Count and measure objects: **Shape**, **Colors**, **Diameter**, **Background**, **Quantity**, **Holes in each part**, **Millimeters**.
- Count and measure objects with **Separate from the background** set to **By color**: click the color in the image or select its name in **Colors**; **Pick on the image** adds one more color. **Color variation accepted** appears when there is a color picked in the image. **Minimum density** (default 30%) is how much of the object must be filled with the color. **Join points up to** (default 8 px): increase it if one object is split into several; decrease it if two neighbors become one. The points of the color appear in green.
- **Ruler** (only in **Inspect image**): drag from one end of the object to the other to know its size; Shift keeps the line straight. With the known measure in **Real size (mm)**, **Calibrate** sets the millimeters. **Look for objects of this size** fills in the minimum and maximum diameter. The line is not saved in the block.
- Color or light in an area: **A color**, **A light on**, **Color variation accepted**, **How bright (minimum)**, **It is there**, **It is not there**, **Fills at least this much of the area**.
- Barcode or QR Code: **What to read**, **The code**, **Is equal to**, **Starts with**, **Contains**. Types: **Barcode**, **QR Code**, **Data Matrix** and **PDF417, Aztec**; with nothing selected, it reads all of them. With **The code** empty, any code passes. The value of the input `expected` replaces the typed one; if it is wired and arrives empty, the inspection fails.
- Compare with a good part: **Use this image as the good part**, **Sensitivity**, **Ignore smaller than**, **Difference up to**.
- Position and angle of the part: **Use this image as the right position**, **Background**, **Turned up to**, **Out of place up to**.
- Measure width, angle or diameter: **Measure** chooses between **Width or gap**, **Angle**, **Diameter** and **Distance at a single point**. The edge is read at many points of the strip, and dirt or burrs are left out. The wider it is, the more precise, as long as the edge is straight all along it. For the angle, **Use only the first edge** measures the slope from the horizontal. For the diameter, choose **Outer edge** or **Inner edge**. In **Distance at a single point**, the line must be at a right angle to the edges: **Distance**, **From the first to the last edge**, **Largest dark stretch**, **Largest light stretch**, **Minimum**, **Maximum**.
- Compare a color with the standard: Drag over the image to mark a smooth part of the color, without shine or shadow. **Use the color of this image as the standard**: Put a part with the right color in front of the camera, take a new image and save it. **White paper (optional)**: Leave a white or light gray card always in view and mark it. If the lamp changes, the change is discounted. **Difference up to (ΔE)**: 1 is barely noticeable; above 5 it stands out. **Uneven up to (ΔE)**: Largest difference between a piece of the area and its average color.
- Scratches, cracks and stains: Drag over the image to mark only the surface, without the edges of the part. **Scratches and cracks**, **Stains and dots** (With nothing selected, it looks for both.), **Sensitivity**, **Defects up to**. To get sizes in mm, use the Ruler on something of known size.
- Liquid level: **Liquid**, **Minimum**, **Maximum**, **Value at the bottom**, **Value at the top**.
- Read text and Read the DOT code of a tire: the first time, an owner downloads the reading model in the window itself or in the Store. **Reading model** can be **Fast**, **Large** (about 4 times slower), **Mine** or **Trained**, with a reader trained on a Trainer instance. The value read can be compared with a text, a beginning or a format, where `#` is a number, `@` a letter and `?` any character. **Minimum certainty** starts at 80%. **Photos to confirm** (up to 5) only passes if most of them read the same, and does not apply with a photo wired to `image`. With **Whole tire in the photo**, use the adjustment **Straighten the tire**. A date misread as another possible date is not noticed: check with real photos before relying on it.
- Analyzing with a defect model: **Accepted difference**. 100 is what it learned from the good parts. Lower it to find smaller defects; raise it if good parts are rejected. **This part is good** saves the rejected photo as a good part; teach again for it to count.
- Tolerance, sensitivity and limits start at values that work for a test; adjust them with good and bad parts.
- Analyze: **Minimum confidence (%)** (default 50), **Only these classes** (in detection models with named classes) and **Area**.
- Analyze (**Body posture**): **Mark on the image** draws the **Danger area**, **Warn when this enters:** **A hand** / **Any part of the body**.
- Analyze (**Depth**): **What to measure**, **Empty base** (Drag over an empty part of the table or conveyor: it is height zero.), **Known height** (Drag over the top of an object of known height that always stays in view.), **Its real height (mm)**, **Real width of the marked area (mm), for the volume**.
- **Count passing objects** and **Detect motion** › **Adjust with the image**: **How to find the objects** (**What moves over the background**, **Contrast with the background**, **A color**, **An AI model**), **Counting line** (Drag on the image from one side of the belt to the other, in the middle of the way. Hold Shift for a straight line.), **What counts** (**Only in the direction of the arrow**, **In both directions**, **In the direction of the arrow, minus those that return**), **Forget what is stopped after** (What stays stopped for longer becomes part of the background. If the belt usually stops, choose a longer time than the stops.), **Stopped after**, **Use this image as the empty area**. Without a camera, a photo is only good for drawing the line and the area. Connect a camera to see the block working.
- To analyze only one part, drag over the image. **Whole image** undoes it.
- Prepare: **Add adjustment** adds an adjustment; they are done from top to bottom, up to 20, and the original photo does not change. Adjustments:
  - **Even out the light**: Takes out shadows and one side brighter than the other.
  - **Brightness and contrast**: For photos that are dark, washed out or too bright.
  - **Remove or keep colors**: Takes out the black background, for example, or leaves only the red parts.
  - **Shades of gray**: Takes the color out. One color channel can highlight a print or a stain.
  - **Only black and white**: Separates light from dark, with nothing in between.
  - **Remove noise**: Smooths the grain of photos taken in little light, keeping the edges.
  - **Sharpen**: Strengthens the edges. It does not fix a photo out of focus.
  - **Clean specks and gaps**: Takes out small light dots or closes small dark gaps.
  - **Invert**: Light becomes dark and dark becomes light, like a negative.
  - **Crop**: Keeps only one part of the photo.
  - **Rotate**: For a camera installed sideways or upside down.
  - **Straighten the tire**: Turns the curved sidewall into a straight strip, to read the text. It has **Mark the tire**, **Outer edge**, **Inner edge** and **Center of the tire** (**Find it** or **Always here**).
  - **Align the part**: Finds the part and puts it back in place and straight, before inspecting. **Mark the part**: With the part in the right position, mark it or a detail that never changes, such as a logo or a corner. A larger detail aligns better. **Turned up to, to each side**, **Minimum similarity**. If the part does not show up, the inspection fails. It does not correct a change in distance. Keep the inspection area inside the part: the background turns along with the correction.
- Fields of the adjustments: **Even out the light** has **Strength** and **Size of the shadows**. **Remove or keep colors** has **Remove them** or **Keep only them**, **Pick on the image**, **Accepted color variation** and **Fill with**: with white, choose the light background in **Inspect image**; with black, the dark one. **Only black and white** has **Automatic** or **Manual** (with **Turns white above**) and **Swap black and white**. **Crop** uses **Draw on the image**. Each adjustment has **Turn off**, **Move up**, **Move down** and **Remove**; **Before** and **After** compare the result.
- After cropping or rotating, redo the positions, areas and calibration of the following blocks. Wire the output `image` of **Prepare image** to the input `image` of the next block.
- To measure in millimeters: in **Count and measure objects**, click an object of known size, type the real measure and click **Calibrate**; in **Measure width, angle or diameter**, use **Real measure (mm)**. It is only valid with a fixed camera and the objects always at the same distance.

### Operations of the Handle text block

One operation per block. Positions start at 0; negative ones count from the end. Lists are JSON arrays.

| Group | Operation | Inputs | Outputs |
|---|---|---|---|
| Concatenation | Concatenate (+, Concat) | `a`, `b` | `text` |
| Concatenation | Join list (Join) | `list`, `separator` | `text` |
| Extraction | Part of text (Substring) | `text`, `start`, `length` | `text` |
| Extraction | Character at position ([ ]) | `text`, `index` | `text` |
| Extraction | Position of text (IndexOf) | `text`, `search` | `position`, `found` |
| Extraction | Length (Length) | `text` | `length` |
| Search | Contains (Contains) | `text`, `search` | `result` |
| Search | Starts with (StartsWith) | `text`, `search` | `result` |
| Search | Ends with (EndsWith) | `text`, `search` | `result` |
| Replacement | Replace (Replace) | `text`, `search`, `replacement` | `text` |
| Spaces | Trim spaces at both ends (Trim) | `text` | `text` |
| Spaces | Trim spaces at the start (TrimStart) | `text` | `text` |
| Spaces | Trim spaces at the end (TrimEnd) | `text` | `text` |
| Conversion | Upper case (ToUpper) | `text` | `text` |
| Conversion | Lower case (ToLower) | `text` | `text` |
| Conversion | Title Case | `text` | `text` |
| Split | Split (Split) | `text`, `separator`, `index` | `list`, `quantity`, `item` |
| Comparison | Equal (Equals) | `a`, `b` | `result` |
| Comparison | Alphabetical order (Compare) | `a`, `b` | `result` |
| Formatting | Format value (ToString) | `value`, `format` | `text` |
| Formatting | Template with values (Format) | `a`, `b` | `text` |
| Validation | Empty (IsNullOrEmpty) | `value` | `result` |
| Validation | Empty or only spaces (IsNullOrWhiteSpace) | `value` | `result` |
| Padding | Pad on the left (PadLeft) | `text`, `length`, `character` | `text` |
| Padding | Pad on the right (PadRight) | `text`, `length`, `character` | `text` |
| Advanced (Regex) | Regex: matches (IsMatch) | `text`, `pattern` | `result` |
| Advanced (Regex) | Regex: first match (Match) | `text`, `pattern` | `text`, `found`, `position`, `groups` |
| Advanced (Regex) | Regex: all matches (Matches) | `text`, `pattern` | `list`, `quantity` |
| Advanced (Regex) | Regex: replace (Replace) | `text`, `pattern`, `replacement` | `text`, `quantity` |
| Advanced (Regex) | Regex: split (Split) | `text`, `pattern` | `list`, `quantity` |

Formats accepted in Format value (ToString) and Template with values (Format): `0.00`, `N2` (thousands), `P0` (%), `D5` (leading zeros), `X4` (hexadecimal), `dd/MM/yyyy HH:mm`. Option "decimal comma (1.234,56)" for the format with a decimal comma.

### Operations of the Handle list block

One operation per block, on a list stored in a JSON variable or received in the input `list`. Positions start at 0; negative ones count from the end (-1 = last).

| Group | Operation | Inputs | Outputs |
|---|---|---|---|
| Add | Add item | `item` | `list`, `quantity` |
| Add | Insert at position | `item`, `index` | `list`, `quantity` |
| Remove | Remove the first | none | `item`, `index`, `found`, `list`, `quantity` |
| Remove | Remove the last | none | `item`, `index`, `found`, `list`, `quantity` |
| Remove | Remove by position | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Remove | Remove by value | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Remove | Remove all | none | `list`, `quantity` |
| Change | Change item | `search`, `item` | `item`, `index`, `found`, `list`, `quantity` |
| Read | Read by position | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Read | Find by value | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Read | Count items | none | `list`, `quantity` |

- With **List variable (JSON)** chosen, the block reads and writes the variable by itself: do not add blocks to read and write it. Two automations can change the same list without one losing what the other did.
- Create the variable with the JSON type and the initial value `[]`. The variable cannot be linked to a device.
- `item` accepts text, a number or a JSON object, such as the one from **Build JSON**. When removing, reading or finding, the output `item` carries the whole item: wire it to **Read JSON** to get one field.
- **Field to compare (empty = the whole item)**: to find, change or remove an object by one of its fields, such as `id`.
- **Field with the list (empty = the whole value)**: when the list is inside an object, such as `records`.
- Not finding the item is not an error: `found` is false, `index` is -1 and `ok` is true.
- Limit of 10,000 items. With **Maximum items (when full, the oldest one leaves)**, a full list drops the oldest one.
- Product queue (first in, first out): **Add item** at the entry sensor and **Remove the first** at the exit sensor.

## 9. Code blocks (C#)

Only an **owner** creates them. The library opens from inside the editor of an automation:

1. **Projects** › open a project › open a trigger.
2. In the palette, tab **Blocks**, click the icon **New code block (C#)**, next to the search. It opens the window **Code blocks**.
3. Fill in the fields below, write the code and click **Save**.
4. The block appears in the palette, in **Blocks** › **C# code**. Drag it to the drawing.

In the list on the left of that window are the icons **Import blocks**, **Export blocks** and **New block**.

#### Window "Code blocks"

- At the top: **Import blocks**, **Export blocks** and **New block**.
- **Name**, **Maximum time (ms)** (default: `5000`) and **Description** (optional: shown in the panel of the automation).
- **Inputs**: on each line, name, type (number, integer, boolean, text, JSON or any) and **default** (value used when the input is not wired). **+ Input** adds one and **Remove** takes it out.
- **Outputs**: name and type. **+ Output** adds one.
- The code is in the middle. **Resources** shows what is available to the code.
- **Compile** shows the errors with their line. **Run** runs with the test values typed for each input. **Save** saves it to the library.

Warning: the code runs inside the service, with its permissions. There is no isolation. Advise the person to import only code they have read and understood.

### Ports

| Port type | Type in C# | Value without a wire and without a default |
|---|---|---|
| `number` | `double` | 0 |
| `integer` | `long` | 0 |
| `boolean` | `bool` | `false` |
| `text` | `string` | empty text |
| `json` | `JsonNode?` | `null` |
| `any` | `object?` | `null` |

- Up to 32 inputs and 32 outputs. Name: letters, numbers and `_`, not starting with a number, up to 64 characters, not repeated between inputs and outputs.
- Forbidden names: `trigger`, `ok`, `error`, C# reserved words, `Token`, `State`, `Now`, `Log`, `LogWarning`, `LogError`, `Fail`, `ReadVariable`, `WriteVariableAsync`, `BlockName` and those starting with `__`.
- Every block already has the `trigger` input and the `ok` and `error` outputs.

### Code

Write only the **body of an asynchronous method**. Do not declare a class, a namespace or `Main`.

- The inputs are already variables with the name and type of the port.
- The outputs already exist: just assign them. **An output that received no value does not come out**, and what depends on it does not run. That is how an event output is made.
- `return;` leaves early. `await` is allowed. So are local functions.
- Extra `using` can go at the top. Already included: System, System.Linq, System.Text, System.Text.Json, System.Text.Json.Nodes, System.Text.RegularExpressions, System.Globalization, System.Threading.Tasks and generic collections.

| Resource | Use |
|---|---|
| `Log("text")`, `LogWarning(...)`, `LogError(...)` | Writes to the project log |
| `State["key"]` | Keeps values between runs of this block, in memory. It is a dictionary of `object?` |
| `Fail("message")` | Ends with an error and goes out through `error` |
| `ReadVariable("Name")` | Reads a local variable (returns `object?`) |
| `await WriteVariableAsync("Name", value)` | Writes to a variable. If it is linked to a tag, it writes to the PLC |
| `Now` | Date and time of the service |
| `Token` | Canceled when the time runs out. Pass it to asynchronous calls |

- Maximum time: 10 ms to 10 min, default 5 s. Use `await Task.Delay(ms, Token)`, never `Thread.Sleep`.
- The editor compiles while you type and only saves what compiles. The test runs without saving, but writes to variables really happen.
- A C# block does not access tags directly: wire a Read tag block to the input, or use a variable linked to the tag.

Example, moving average. Inputs: `value` (number), `size` (integer, default 10). Output: `average` (number).

```csharp
var queue = State.TryGetValue("queue", out var v) && v is Queue<double> q ? q : new Queue<double>();
queue.Enqueue(value);
while (queue.Count > Math.Max(1, size)) queue.Dequeue();
State["queue"] = queue;
average = Math.Round(queue.Average(), 3);
```

Example, rising edge with an event output. Input: `signal` (boolean). Outputs: `rose` (boolean) and `total` (integer).

```csharp
var before = State.TryGetValue("before", out var a) && a is true;
var n = State.TryGetValue("n", out var c) && c is long x ? x : 0L;
if (signal && !before) { n++; rose = true; }   // "rose" only comes out on the edge
State["before"] = signal;
State["n"] = n;
total = n;
```

Example, rows for an HMI table. Output: `rows` (json).

```csharp
rows = new JsonArray(
    new JsonObject { ["shift"] = "A", ["total"] = 640 },
    new JsonObject { ["shift"] = "B", ["total"] = 590 });
```

### .dhblocks file

An owner can import ready-made blocks: in the window **Code blocks** (path above), icon **Import blocks**. It is a JSON text, UTF-8, with the extension `.dhblocks`. If the person asks for a C# block, offer this file: it avoids typing the ports by hand.

```json
{
  "format": "datahawk-code-blocks",
  "version": 1,
  "blocks": [
    {
      "name": "Moving average",
      "description": "Average of the last readings",
      "timeoutMs": 5000,
      "inputs": [
        { "name": "value", "type": "number", "description": "Current reading" },
        { "name": "size", "type": "integer", "default": "10", "description": "Number of readings" }
      ],
      "outputs": [
        { "name": "average", "type": "number", "description": "Calculated average" }
      ],
      "code": "var queue = State.TryGetValue(\"queue\", out var v) && v is Queue<double> q ? q : new Queue<double>();\nqueue.Enqueue(value);\nwhile (queue.Count > Math.Max(1, size)) queue.Dequeue();\nState[\"queue\"] = queue;\naverage = Math.Round(queue.Average(), 3);\n"
    }
  ]
}
```

- `format` and `version` are exactly these. Up to 200 blocks per file, 25 MB.
- `default` is always text, with a decimal point: `"0.05"`, `"false"`.
- In `code`, a line break is `\n`, quotes are `\"` and a backslash is `\\`.
- If the person is not an owner, they need to ask someone who is.
- There is no text file the AI can write to import a whole automation. Projects are exported and imported by DataHawk itself (`.dhproject`). For automations, describe how to build them.

## 10. HMI: operation screens

### How to create

1. **Projects** › **New project** › type **HMI**. Enter the **Panel resolution** (from 320 x 240 to 7680 x 4320). The project type cannot be changed later.
2. The editor has three tabs on the left: **Elements**, **Screens** and **Data**. The options of the selected element are on the right.
3. Drag an element to the screen and choose its origin in **Value from**: **Tag**, **Local variable**, **Data of this HMI** or **Field of the item** (inside a list layout).
4. **Save** keeps the draft. **Publish** sends it to the panels. A change that is saved but not published does not appear to the operator.
5. **Open panel** shows the HMI in the browser.

The tag used on a screen must be monitored. A value without communication appears dimmed, with a yellow warning.

### Screens and navigation

- The **main** screen is where the panel opens. The others are in a tree inside it.
- A screen can be **common**: it appears behind all the others. Use it for a header and a menu.
- Opening a screen covers the current one; **Go back** returns to the previous one; **Go to the main screen** closes all of them.

### Options panel of the elements

With an element selected, the panel on the right shows the origin of the value, the options, the command, the rules and the position. The options of the other elements are in the "Elements" list, at the end of this section. The name in bold at the start of each line is the group of the panel.

- Where the origin is chosen (**Value from**, **Rows from**, **Writes to**, **Show the state of**, **When**), choosing **Tag** shows the button **Choose tag…**; choosing **Local variable** or **Data of this HMI** shows the list of them.
- In Selector, each option has **Value**, **Text** and a color. In Trend and Column chart, each series has **Value from**, **Text**, **Unit** and a color. The button **Add** creates one more.
- **No color** makes the color transparent. The arrows **Move up** and **Move down** change the order.

#### Rules and position (the same in every element)

The button **Add rule** creates a rule. The color, the text or the visibility changes while the condition is true.

- **Rules**: **When** (options: Same as the element | Tag | Local variable | Data of this HMI; default: Same as the element); **Condition** (options: > greater than | ≥ greater than or equal to | < less than | ≤ less than or equal to | = equal to | ≠ not equal to | ∈ between (range) | ∉ outside the range | = 1 true (≠ 0) | = 0 false (= 0) | ⊃ contains the text; default: > greater than); **Value** (default: `0`); **Change** (options: the color | the background | the text | whether it is visible | blinking | Enabled; default: the color); color (`#RRGGBB`) (default: `#EF4444`)
- **Position and size**: **X**, **Y**, **W**, **H**
- With **Condition** = ∈ between (range) or ∉ outside the range: shows **Upper limit**
- With **Condition** = "= 1 true (≠ 0)" or "= 0 false (= 0)": hides **Value**
- With **Change** = the text: shows **Text**; hides the color
- With **Change** = whether it is visible or blinking or Enabled: shows **Value** (options: Yes | No; default: Yes); hides the color

#### Panel of the element "Value"

- **Name** (default: `value1`); **Value from** (options: None | Tag | Local variable | Data of this HMI; default: None)
- **Appearance**: **Unit**; **Decimal places**; **Text size** (default: `28`); **Color** (default: `#E6E8EB`); **Text alignment** (options: Left | Center | Right; default: Center); **Bold** (checkbox, checked by default); **Background** (default: `#1C2129`); **Border** (default: no color); **Rounded corners** (default: `8`)

#### Panel of the element "Button"

- **Events › Click**: **Action** (options: Write a value | Invert (on/off) | Only while pressed | Pulse | Add to the current value | Run an automation | Open a dialog box; default: Write a value); **Writes to** (options: Tag | Local variable); **Value to write** (default: `1`); **Question before sending (optional)** (E.g.: Start the line?); **Ask for user and password first** (options: No | + User and password; default: No)
- With **Action** = Invert (on/off): shows **Value for on** (e.g. `1`); **Value for off** (e.g. `0`); hides **Value to write**
- With **Action** = Only while pressed: shows **Value while pressed** (e.g. `1`); **Value when released** (e.g. `0`); hides **Value to write**, **Question before sending (optional)**, **Ask for user and password first**
- With **Action** = Pulse: shows **Value of the pulse** (e.g. `1`); **Value afterwards** (e.g. `0`); **Pulse time (ms)** (e.g. `500`); hides **Value to write**
- With **Action** = Add to the current value: shows **Value to add (negative subtracts)** (default: `1`); **Minimum**; **Maximum**; hides **Value to write**
- With **Action** = Run an automation: shows **Automation** (list: choose an item); **Value sent to the automation (optional)**; hides **Writes to**, **Value to write**
- With **Action** = Open a dialog box: shows **Dialog box** (options: + Message | + Numeric keypad | + Full keyboard | + User and password); hides **Writes to**, **Value to write**, **Question before sending (optional)**, **Ask for user and password first**
- **Name** (default: `button1`); **Show the state of** (options: Same as the command | Tag | Local variable | Data of this HMI; default: Same as the command)
- **Appearance**: **Text** (default: `Button`); **Text when on**; **Text size** (default: `20`); **Color** (default: `#FFFFFF`); **Bold** (checkbox, checked by default); **Background** (default: `#2563EB`); **Color when on** (default: `#15803D`); **Border** (default: no color); **Rounded corners** (default: `10`)

#### Panel of the element "Switch"

- **Name** (default: `switch1`)
- **Command**: **Action** (options: Turn on and off | Run an automation; default: Turn on and off); **Writes to** (options: Tag | Local variable); **Value for on** (default: `1`); **Value for off** (default: `0`); **Question before sending (optional)** (E.g.: Start the line?); **Ask for user and password first** (options: No | + User and password; default: No); **Show the state of** (options: Same as the command | Tag | Local variable | Data of this HMI; default: Same as the command)
- **Appearance**: **Text** (default: `Switch`); **Text size** (default: `18`); **Color** (default: `#E6E8EB`); **Color when on** (default: `#22C55E`); **Color when off** (default: `#4B5563`); **Background** (default: no color); **Border** (default: no color); **Rounded corners** (default: `8`)
- With **Action** = Run an automation: shows **Automation** (list: choose an item); hides **Writes to**, **Value for on**, **Value for off**

#### Panel of the element "Selector"

- **Name** (default: `selector1`)
- **Command**: **Action** (options: Write the chosen option | Run an automation; default: Write the chosen option); **Writes to** (options: Tag | Local variable); **Question before sending (optional)** (E.g.: Start the line?); **Ask for user and password first** (options: No | + User and password; default: No); **Show the state of** (options: Same as the command | Tag | Local variable | Data of this HMI; default: Same as the command)
- **Options**: **Value** (default: `1`); **Text** (default: `Option 1`); color (`#RRGGBB`)
- **Appearance**: **Orientation** (options: Horizontal | Vertical; default: Horizontal); **Text size** (default: `16`); **Color of the open screen** (default: `#2563EB`); **Rounded corners** (default: `8`)
- With **Action** = Run an automation: shows **Automation** (list: choose an item); hides **Writes to**

#### Panel of the element "Number field"

- **Name** (default: `numberField1`)
- **Command**: **Action** (options: Write the entered value | Run an automation; default: Write the entered value); **Writes to** (options: Tag | Local variable); **Minimum**; **Maximum**; **Question before sending (optional)** (E.g.: Start the line?); **Ask for user and password first** (options: No | + User and password; default: No); **Show the state of** (options: Same as the command | Tag | Local variable | Data of this HMI; default: Same as the command)
- **Appearance**: **Title**; **Unit**; **Decimal places**; **Text size** (default: `20`); **Color** (default: `#E6E8EB`); **Background** (default: `#0B0D10`); **Border** (default: `#4B5563`); **Rounded corners** (default: `8`)
- With **Action** = Run an automation: shows **Automation** (list: choose an item); hides **Writes to**

#### Panel of the element "Icon"

- **Name** (default: `icon1`); **Value from** (options: None | Tag | Local variable | Data of this HMI; default: None)
- **Automations (the first one that matches applies)**: **Value from** (options: Same as the element | Tag | Local variable | Data of this HMI; default: Same as the element); **Condition** (options: > greater than | ≥ greater than or equal to | < less than | ≤ less than or equal to | = equal to | ≠ not equal to | ∈ between (range) | ∉ outside the range | = 1 true (≠ 0) | = 0 false (= 0) | ⊃ contains the text; default: = 1 true (≠ 0)); **Effect** (options: Fixed color | Blink between colors | Spin; default: Fixed color); **Color** (default: `#22C55E`)
- **Appearance**: **Title**; **Color** (default: `#E6E8EB`); **Rotation (degrees)** (default: `0`); **Background** (default: no color); **Border** (default: no color); **Rounded corners** (default: `8`)
- With **Effect** = Blink between colors: shows **1st color** (default: `#22c55e`); **2nd color** (default: `#10141a`); **3rd color (optional)** (default: `#10141a`); **Speed** (options: Slow | Normal | Fast; default: Normal)

#### Panel of the element "Trend"

- **Name** (default: `trend1`)
- **Values**: **Value from** (options: None | Tag | Local variable | Data of this HMI; default: None); **Text**; **Unit**; color (`#RRGGBB`)
- **Appearance**: **Title**; **Period shown (seconds)** (default: `120`); **Minimum**; **Maximum**; **Unit**; **Decimal places**; **Show legend** (checkbox, checked by default); **Background** (default: `#1C2129`); **Border** (default: no color); **Rounded corners** (default: `8`)

#### Panel of the element "Column chart"

- **Name** (default: `columnChart1`); **Rows from** (options: None | Tag | Local variable | Data of this HMI; default: None)
- **Values**: **Value from** (options: Same as the element | Tag | Local variable | Data of this HMI; default: Same as the element); **Text**; **Unit**; color (`#RRGGBB`)
- **Appearance**: **Title**; **Unit**; **Decimal places**; **Minimum**; **Maximum**; **Name column**; **Value column**; **Show the value** (checkbox, checked by default); **Background** (default: `#1C2129`); **Border** (default: no color); **Rounded corners** (default: `8`)

#### Panel of the element "Table"

- **Name** (default: `table1`); **Rows from** (options: None | Tag | Local variable | Data of this HMI; default: None)
- **Appearance**: **Title**; **Columns (empty = all)** (e.g. `name:Name, total:Total`); **Text size** (default: `14`); **Decimal places**; **Color** (default: `#E6E8EB`); **Striped rows** (checkbox, checked by default); **Maximum items** (default: `100`); **Show in pages** (checkbox, unchecked by default); **Background** (default: `#1C2129`); **Border** (default: no color); **Rounded corners** (default: `8`)
- With **Show in pages** = checked: shows **Items per page** (default: `10`); **Height of the page buttons (px)** (default: `44`)

#### Panel of the element "List with your own layout"

- **Events › When an item is touched**: **Action** (options: None | Run an automation | Write a value | Open a dialog box; default: None)
- With **Action** = Run an automation: shows **Automation** (list: choose an item); **Value sent to the automation (optional)** (e.g. `{id}`); **Question before sending (optional)** (E.g.: Start the line?); **Ask for user and password first** (options: No | + User and password; default: No)
- With **Action** = Write a value: shows **Writes to** (options: Tag | Local variable); **Value to write** (default: `1`); **Question before sending (optional)** (E.g.: Start the line?); **Ask for user and password first** (options: No | + User and password; default: No)
- With **Action** = Open a dialog box: shows **Dialog box** (options: + Message | + Numeric keypad | + Full keyboard | + User and password)
- **Name** (default: `listWithYourOwnLayout1`); **Rows from** (options: None | Tag | Local variable | Data of this HMI; default: None)
- **Appearance**: **Title**; **Item layout** (list: choose an item); **Field that identifies the item**; **Orientation** (options: Vertical | Horizontal; default: Vertical); **Items side by side** (default: `1`); **Fit the items to the list** (checkbox, checked by default); **Space between items** (default: `8`); **Maximum items** (default: `200`); **Show in pages** (checkbox, unchecked by default); **Text when the list is empty** (default: `No rows`); **Background** (default: no color); **Border** (default: no color); **Rounded corners** (default: `8`)
- With **Show in pages** = checked: shows **Items per page** (default: `10`); **Height of the page buttons (px)** (default: `44`)

#### Panel of the element "Navigation button"

- **Name** (default: `navigationButton1`)
- **Appearance**: **Text** (default: `Navigation button`); **Action** (options: Open a screen | Open a screen as a window | Go back | Go to the main screen | Close the window; default: Open a screen); **Screen** (list: choose an item); **Text size** (default: `18`); **Color** (default: `#0B0D10`); **Bold** (checkbox, checked by default); **Background** (default: `#FACC15`); **Border** (default: no color); **Rounded corners** (default: `8`)

#### Panel of the screen (nothing selected)

- **Name** (default: `Start`)
- **Background** (default: `#10141a`)
- **Main screen (the panel opens on it)** (checkbox, checked by default)
- **Common screen, behind all the others** (checkbox, unchecked by default)
- **Width** (default: `1920`)
- **Height** (default: `1080`)
- Buttons: **Properties**, **Events**, **No color**, **DataHawk**, **Metallic**, **Line**

### Rules

In the **Rules** area of an element: when the condition holds, it changes the color, the background, the text, whether it appears, whether it blinks or, in a command, whether it is **Enabled**. If several hold, the last one in the list wins. In the element **Icon**, the automations work the other way around: the **first** one that matches counts. Put the fault before the running state.

### Industrial symbols, conveyors and tracking

The groups **Industrial symbols** (pump, motor, valve, robot, pipes...) and **Conveyors and transport** (conveyors, diverter, lift, AGV...) have three looks: **DataHawk** (default), **Metallic** and **Line**. The **Look** of the whole HMI is in the screen panel, with nothing selected; each symbol can have its own. An HMI made before 1.0.24 appears with the DataHawk look after the update.

The element **Tracking** shows products moving on a conveyor. **Where each product is** sets where the position comes from:

- **By measured position**: a list with a position field, one tag with only the position, or one tag per product. The minimum and the maximum define the stretch that the conveyor shows.
- **In a queue, in the order of the list**: the first row is the product closest to the exit; when it leaves the list, the others move forward.
- **By sensors along the belt**: one tag per sensor, in the order of the movement. Between two sensors the position is estimated, and the product is half transparent. A code instead of on/off identifies the product.

To follow the product along several conveyors, link the same list to each one, with the range of each one (0 to 100, 100 to 126). The color comes from a field of the list, with a color (`#22C55E`) or a status translated in **Color of each status** (`OK=#22C55E, NOK=#EF4444`). The shape of the product can be an icon or an image of up to 1.4 MB, the same for all the products of that element. The event **Click on a row** sends the touched product to the automation. With no reading, the products disappear.

Pieces that touch get a joint by themselves, such as a flange on pipes or a plate on conveyors. In the editor, conveyors, pipes and pieces that fit together snap to the nearest end when moved, stretched or dropped from the palette. Hold **Alt** to move freely; with the grid off, nothing snaps. There is nothing to connect or configure.

#### Panel of the "Tracking" element

- **Name** (default: `tracking1`); **Rows from** (options: None | Tag | Local variable | Data of this HMI; default: None)
- **Products with their own tag**: **Value from** (options: Same as the element | Tag | Local variable | Data of this HMI; default: Same as the element); **Text**; **Unit**; color (`#RRGGBB`)
- **Appearance**: **Title**; **Where each product is** (options: By measured position | In a queue, in the order of the list | By sensors along the belt; default: By measured position); **Minimum** (default: `0`); **Maximum** (default: `100`); **Position field** (default: `position`); **Field that identifies the item** (default: `id`); **Name column** (default: `id`); **Color or status field** (default: `status`); **Color of each status** (default: `OK=#22C55E, NOK=#EF4444`); **Movement time (ms, empty = automatic)**; **Path** (options: Straight | 90° curve; default: Straight); **View** (options: From the side | From above; default: From above); **Direction** (options: Right | Left; default: Right); **Turn** (options: 0° | 90° | 180° | 270°; default: 0°); **Show the belt** (checkbox, checked by default); **Color** (default: `#22C55E`); **Shape** (options: Box | Pallet | Bale or bag | Tire | Drum | Bottle | Icon | Image; default: Box); **Product size** (default: `56`); **Product color** (default: `#C08A52`); **Maximum items** (default: `100`)
- With **Where each product is** = In a queue, in the order of the list: shows **Places on the belt** (default: `6`); hides **Minimum**, **Maximum**, **Position field**
- With **Where each product is** = By sensors along the belt: shows **Remove if it does not reach the next sensor (seconds)** (default: `10`); hides **Rows from**, **Minimum**, **Maximum**, **Position field**, **Field that identifies the item**, **Name column**, **Color or status field**, **Color of each status**, **Maximum items**
- With **Path** = 90° curve: shows **Belt width** (default: `80`); hides **View**
- With **Show the belt** = unchecked: hides **Color**
- With **Shape** = Image: shows **Image** (file)

#### Panel of the "Motor" element (the other symbols are similar)

- **Name** (default: `motor1`); **Value from** (options: None | Tag | Local variable | Data of this HMI; default: None)
- **Appearance**: **Title**; **Color when on** (default: `#22C55E`); **Color when off** (default: `#4B5563`); **Turn** (options: 0° | 90° | 180° | 270°; default: 0°); **Mirror** (checkbox, unchecked by default)

### Camera on the screen

The element **Camera** shows live a camera already registered in Devices. Options: the camera, the title, the fit, the background, the border and **Maximum images per second (empty = all)**. Whoever is in front of the panel sees the camera without logging in: publishing the HMI releases only the cameras that are on its screens. With no new image for 3 seconds, the last one is dimmed, with the reason over it.

- **Name** (default: `camera1`); **Camera** (list: choose an item)
- **Appearance**: **Title**; **Fit** (options: Whole image | Fill, cropping | Stretch; default: Whole image); **Maximum images per second (empty = all)**; **Background** (default: `#0B0D10`); **Border** (default: no color); **Rounded corners** (default: `8`)

### Anchoring

With an element selected, the tab **Properties** has **Dock** and **Anchor**, like Dock and Anchor in Windows Forms. Docking sticks the element to the chosen edge and takes the whole side; **Fill** uses the space that is left. The element furthest back docks first (**Send to back**). Anchoring does not move the element: on a monitor with another aspect ratio, the anchored element keeps its distance to the marked edges; with two opposite edges, it stretches. Without an anchor, it follows the center.

### Events

With an element selected, the tab **Events** links an action to each event: **Click**, **Double click**, **Press**, **Release** and **Value changed**. Each element shows only the events it has. The actions are the same as in the commands (section below).

- The command of the **Button** and the one of the item in **List with your own layout** are also in the tab **Events**.
- The second click of a double click runs only **Double click**; the first one also runs **Click**.
- **Value changed** happens after the value entered on the panel is sent. A change that comes from the PLC does not count.
- If the connection drops with the finger on the screen, **Release** may not happen. To turn something on only while pressed, use the button with **Only while pressed**, which turns off by itself.
- Other events: **Long press**, **Mouse enters**, **Mouse leaves**, **Turned on**, **Turned off**, **Started typing**, **Finished typing**, **List opened**, **List closed**, **Click on a row** and **Double click on an item**. The row events exist in tables and lists, and `{field}` in the value sends that field of the row.
- With nothing selected, the same tab has the events of the screen: **Screen opened**, **Screen came to the front**, **Screen left the front** and **Screen closed**.
- The **+** beside an event creates in this project a trigger of type **On demand** named after the element and the event (`button1_Click`) and links the two. The **Name** of the element is in **Properties**.
- The HMI project has the tab **Triggers**, with every type of trigger. They take effect as soon as they are saved; the screens, only after publishing.

### Data

Tab **Data** › **New data**. It feeds tables, lists, charts and values:

| Type | What it is |
|---|---|
| C# block | A block of the library. For a table, return an array of objects in a `json` output |
| Table | A table or view of the local database |
| Query | A `SELECT` on the local database, read only, up to 10 s |
| Data source | Procedure, table or view mapped in Data sources, up to 200 rows |

- **Update every (seconds)**: default 5 s. It only runs with some panel open.
- The procedure runs at every interval: use only the ones that query. To write, use a button that fires an automation.
- A JSON variable with a list also works as rows.

#### Form "New data"

Open: HMI editor › tab **Data** › **New data**.

- Choose: **C# block** (default), **Table**, **Query**, **Data source**
- **Name** (required)
- **Block from the library** (list: choose an item)
- **Update every (seconds)** (default: `5`)
- With **Table**: shows **Table or view** (list: choose an item); **Order by** (options: None); **Order** (options: Ascending | Descending; default: Ascending); **Maximum rows** (default: `100`); hides **Block from the library**, **Open the code library**
- With **Query**: shows **SQL (read only)** (e.g. `SELECT * FROM orders ORDER BY id DESC`); **Maximum rows** (default: `100`); hides **Block from the library**, **Open the code library**
- With **Data source**: shows **Data source** (list: choose an item); **Mapped procedure, table or view** (list: choose an item); **Filter (without WHERE)** (e.g. `status = 1`); **Order by** (e.g. `id DESC`); **Maximum rows** (default: `100`); hides **Block from the library**, **Open the code library**
- When an item is chosen in **Block from the library**: shows **one field for each input of the block** (options: Default value | Fixed value | Tag | Local variable; default: Default value)
- Buttons: **Open the code library**, **Test**, **Save**

### Commands

The elements of the Commands group write to a tag or variable, or fire an automation.

- **Write a value**, **Invert (on/off)**, **Pulse** (50 ms to 60 s), **Add to the current value**, **Write the entered value** (with minimum and maximum), **Write the chosen option**, **Turn on and off**.
- **Only while pressed**: turns on when pressed and off when released. If the panel closes or loses the network, DataHawk turns it off within about 2 seconds. It is not a safety function.
- **Run an automation**: choose a trigger of type **On demand**. The Trigger node receives the value, the panel, the screen, the element and the event. If the automation fails, the panel shows the error. Pressing again while it is running is refused.
- **Question before sending (optional)**: asks the operator for confirmation.
- Blocking on the screen is not enough: what must not happen has to be prevented in the PLC.
- **Ask for user and password first**: choose a dialog box of type **User and password**. The server checks the password together with the command and refuses whatever comes without it. It does not apply to **Only while pressed**.
- **Commands** (in the project) keeps the record of the last 90 days.

### Dialog boxes

Tab **Dialogs** of the HMI editor › **New dialog box**. Types: **Message**, **Numeric keypad**, **Full keyboard**, **User and password**. The boxes belong to the project, and several elements can open the same one. They take effect after publishing.

- To open one: in the command of a button or in the tab **Events**, choose **Open a dialog box**. It does not apply to **Value changed**, **Turned on** and **Turned off**.
- **Message**: icon, title, text and up to 4 buttons. Each button can run an action and open a screen. A button with no action only closes the message. `{value}` in the title or in the text shows the value linked to the box.
- Alert that opens by itself: in the message, **Open when a condition becomes true**. Appears on every open panel of this HMI, on any screen. After it is closed, it only appears again when the condition ends and starts again. For an automation to open a message, it writes to a variable and the condition watches that variable. It is not an alarm log: with no panel open, nobody is notified.
- **User and password**: **Who can enter** (**Any DataHawk user**, **Administrators only** or **Chosen users**). Uses the DataHawk users. The server checks the password, and the panel does not stay signed in: it is asked for each time. The automation receives the name in `user`. Asking for a password to open a screen protects only that path: what must not be done without a password needs **Ask for user and password first** in the command itself.
- The number field, the text field and the scan field already open their own keyboard: they do not need a box.

### List with your own layout

It repeats a drawing for each row of the data.

1. Drag **List with your own layout** and choose **Rows from**.
2. **New layout** creates the drawing of the item. In it, use **Field of the item** or `{field}` in the texts.
3. Enter the **Field that identifies the item** (example: `id`).
4. In **When an item is touched**, write a value or fire an automation. The automation receives `item` (JSON, use Read JSON) and `index` (starts at 0).

These do not go in an item layout: List with your own layout, Alarm list, Code reader, Camera.

### Where the HMI opens

- **Monitors of the DataHawk computer**: in Projects, monitor icon (**Monitors**). Choose the HMI of each monitor, or **All monitors**, and save. It opens by itself, in full screen, whenever the computer starts. With a desktop environment, configure the automatic login of the user in the system.
- **Another computer**: on the same screen, **Use monitors of another computer** and **Download installer**. The code is valid for 30 minutes and one use.
- **Tablet or other device with a browser**: **Panels** › **New panel** generates a link. Open it once on the device. The link gives access to the commands: do not share it.
- **With a user**: whoever logs in sees the HMI; Admin commands and Viewer only looks.

#### Window "Monitors"

Open: **Projects** › icon **Monitors**.

- Buttons: **Use monitors of another computer**, **Save**

#### Window "Panels"

Open: HMI project › **Panels** › **New panel**.

- **Name** (E.g.: Line 1 panel)
- **Starts on screen** (list: choose an item)
- Buttons: **Use monitors of another computer**, **Register and create link**, **Save**

### Elements

"Shows" is what the element receives in **Value from** or **Rows from** (in commands, the field is **Show the state of**).

#### Basic

- **Text**. Options: Text; Text size; Color; Text alignment (Left, Center, Right); Bold; Background; Border; Rounded corners.
- **Image**. Options: Image; Fit (Whole image, Fill, cropping, Stretch); Background; Border; Rounded corners.
- **Camera**. Options: Title; Fit (Whole image, Fill, cropping, Stretch); Maximum images per second (empty = all); Background; Border; Rounded corners.
- **Icon**. Shows: a value. Items: color and effect automations. Options: Icon; Title; Color; Thickness; Rotation (degrees); Background; Border; Rounded corners.
- **Date and time**. Options: Show (Date and time, Date, Time); Show seconds; Text size; Color; Text alignment (Left, Center, Right); Bold; Background; Border; Rounded corners.
- **Panel**. Options: Title; Text size; Color; Background; Border; Rounded corners.
- **Rectangle**. Options: Background; Border; Rounded corners.
- **Ellipse**. Options: Background; Border.
- **Line**. Options: Color; Thickness; Dashed.
- **Arrow**. Options: Color; Thickness; Direction (Right, Left, Up, Down); Dashed.

#### Values

- **Value**. Shows: a value. Options: Unit; Decimal places; Text size; Color; Text alignment (Left, Center, Right); Bold; Background; Border; Rounded corners.
- **Indicator card**. Shows: a value. Options: Title; Unit; Decimal places; Color; Show recent trend; Period shown (seconds); Background; Border; Rounded corners.
- **Digital display**. Shows: a value. Options: Decimal places; Unit; Color; Background; Border; Rounded corners.
- **Scale (weight)**. Shows: a value. Items: values (one per series). Options: Title; Unit; Decimal places; Color; Alert below; Alert above; Text below the range; Text within the range; Text above the range; Background; Border; Rounded corners.
- **State text**. Shows: a value. Items: states. Options: Text size; Color; Bold; Background; Border; Rounded corners.

#### Indicators

- **Lamp**. Shows: an on/off value. Options: Title; Color when on; Color when off; Shape (Round, Square).
- **On/off**. Shows: an on/off value. Options: Color when on; Color when off; Text when on; Text when off.
- **Stack light**. Shows: a value. Items: lights. Options: Title.
- **Progress bar**. Shows: a value. Options: Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above; Show the value; Rounded corners.
- **Progress ring**. Shows: a value. Options: Title; Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above; Thickness.
- **Vertical level**. Shows: a value. Options: Title; Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above; Show the value.

#### Gauges

- **Semicircle gauge**. Shows: a value. Options: Title; Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above.
- **Needle dial**. Shows: a value. Options: Title; Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above; Scale divisions.
- **Thermometer**. Shows: a value. Options: Title; Minimum; Maximum; Unit; Decimal places; Color; Show the value.
- **Range scale**. Shows: a value. Options: Title; Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above.

#### Charts

- **Trend**. Items: values (one per series). Options: Title; Period shown (seconds); Minimum; Maximum; Unit; Decimal places; Show legend; Background; Border; Rounded corners.
- **Column chart**. Shows: a list of rows (optional). Items: values (one per series). Options: Title; Unit; Decimal places; Minimum; Maximum; Name column; Value column; Show the value; Background; Border; Rounded corners.
- **Bar chart**. Shows: a list of rows (optional). Items: values (one per series). Options: Title; Unit; Decimal places; Maximum; Name column; Value column; Background; Border; Rounded corners.
- **Donut chart**. Shows: a list of rows (optional). Items: values (one per series). Options: Title; Unit; Decimal places; Name column; Value column; Show legend; Background; Border; Rounded corners.

#### Lists and tables

- **Table**. Shows: a list of rows. Options: Title; Columns (empty = all); Text size; Decimal places; Color; Striped rows; Maximum items; Show in pages; Items per page; Height of the page buttons (px); Background; Border; Rounded corners.
- **List**. Shows: a list of rows. Options: Title; Name column; Second line column; Value column; Unit; Decimal places; Text size; Color; Maximum items; Show in pages; Items per page; Height of the page buttons (px); Background; Border; Rounded corners.
- **List with your own layout**. Shows: a list of rows. When the item is tapped: Run an automation, Write a value, Open a dialog box. Options: Title; Item layout; Field that identifies the item; Orientation (Vertical, Horizontal); Items side by side; Fit the items to the list; Space between items; Maximum items; Show in pages; Items per page; Height of the page buttons (px); Text when the list is empty; Background; Border; Rounded corners.
- **Value list**. Items: values (one per series). Options: Title; Decimal places; Text size; Color; Maximum items; Show in pages; Items per page; Height of the page buttons (px); Background; Border; Rounded corners.
- **Status list**. Items: values (one per series). Options: Title; Color when on; Color when off; Text size; Color; Maximum items; Show in pages; Items per page; Height of the page buttons (px); Background; Border; Rounded corners.
- **Alarm list**. Items: alarms. Options: Title; Text size; Text with no alarm; Blink while active; Maximum items; Show in pages; Items per page; Height of the page buttons (px); Background; Border; Rounded corners.

#### Industrial symbols

- **Tank**. Shows: a value. Options: Title; Look; Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above; Show the value.
- **Silo**. Shows: a value. Options: Title; Look; Minimum; Maximum; Unit; Decimal places; Color; Alert below; Alert above; Show the value.
- **Hopper**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Pump**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Motor**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Valve**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Fan**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Mixer**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Heater**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Cylinder**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Pipe**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Direction (Right, Left, Up, Down).
- **Pipe elbow**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Thickness; Reverse direction; Turn (0°, 90°, 180°, 270°); Mirror.
- **Pipe tee**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Thickness; Reverse direction; Turn (0°, 90°, 180°, 270°); Mirror.
- **Sensor**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Robot**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Machine**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Electrical cabinet**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Safety fence**. Options: Title; Look; Color; Turn (0°, 90°, 180°, 270°); Mirror.
- **Structure**. Options: Title; Look; Type (Profile, Truss, I-beam); Color; Turn (0°, 90°, 180°, 270°); Mirror.

#### Conveyors and transport

- **Tracking**. Shows: a list of rows (optional). Items: values (one per series). Options: Title; Look; Where each product is (By measured position, In a queue, in the order of the list, By sensors along the belt); Minimum; Maximum; Places on the belt; Remove if it does not reach the next sensor (seconds); Position field; Field that identifies the item; Name column; Color or status field; Color of each status; Movement time (ms, empty = automatic); Path (Straight, 90° curve); View (From the side, From above); Belt width; Direction (Right, Left); Turn (0°, 90°, 180°, 270°); Show the belt; Color; Shape (Box, Pallet, Bale or bag, Tire, Drum, Bottle, Icon, Image); Icon; Image; Product size; Product color; Maximum items.
- **Conveyor**. Shows: an on/off value. Options: Title; Look; View (From the side, From above); Direction (Right, Left); Color when on; Color when off; Turn (0°, 90°, 180°, 270°).
- **Roller conveyor**. Shows: an on/off value. Options: Title; Look; Direction (Right, Left); Color when on; Color when off; Turn (0°, 90°, 180°, 270°).
- **Curved conveyor**. Shows: an on/off value. Options: Title; Look; Belt width; Reverse direction; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Inclined conveyor**. Shows: an on/off value. Options: Title; Look; Reverse direction; Color when on; Color when off; Mirror.
- **Diverter**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Turntable**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Lift**. Shows: a value. Options: Title; Look; Minimum; Maximum; Show the load; Color when on; Color.
- **Screw conveyor**. Shows: an on/off value. Options: Title; Look; Direction (Right, Left); Color when on; Color when off; Turn (0°, 90°, 180°, 270°).
- **Chute**. Options: Title; Look; Color; Mirror.
- **Stopper**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Scanner gate**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off.
- **AGV**. Shows: an on/off value. Options: Title; Look; Color when on; Color when off; Turn (0°, 90°, 180°, 270°); Mirror.
- **Product**. Options: Title; Look; Shape (Box, Pallet, Bale or bag, Tire, Drum, Bottle, Icon, Image); Icon; Image; Color; Turn (0°, 90°, 180°, 270°); Mirror.

#### Commands

- **Button**. Shows: an on/off value (optional). Command: Write a value, Invert (on/off), Only while pressed, Pulse, Add to the current value, Run an automation, Open a dialog box. Options: Text; Text when on; Text size; Color; Bold; Background; Color when on; Border; Rounded corners.
- **Switch**. Shows: an on/off value (optional). Command: Turn on and off, Run an automation. Options: Text; Text size; Color; Color when on; Color when off; Background; Border; Rounded corners.
- **Start and stop**. Shows: an on/off value (optional). Command: Turn on and off, Run an automation. Options: Text when on; Text when off; Text size; Color when on; Color when off; Rounded corners.
- **Selector**. Shows: a value (optional). Items: options. Command: Write the chosen option, Run an automation. Options: Orientation (Horizontal, Vertical); Text size; Color of the open screen; Rounded corners.
- **Options list**. Shows: a value (optional). Items: options. Command: Write the chosen option, Run an automation. Options: Title; Text size; Color; Background; Border; Rounded corners.
- **Number field**. Shows: a value (optional). Command: Write the entered value, Run an automation. Options: Title; Unit; Decimal places; Text size; Color; Background; Border; Rounded corners.
- **Plus and minus**. Shows: a value (optional). Command: Add to the current value. Options: Unit; Decimal places; Text size; Color; Color of the open screen; Background; Border; Rounded corners.
- **Slider**. Shows: a value (optional). Command: Write the entered value, Run an automation. Options: Title; Unit; Decimal places; Step; Color; Show the value; Background; Border; Rounded corners.
- **Text field**. Shows: a value (optional). Command: Write the entered value, Run an automation. Options: Title; Text when empty; Text size; Color; Background; Border; Rounded corners.
- **Code reader**. Shows: a value (optional). Command: Write the entered value, Run an automation. Options: Title; Text when empty; Text size; Color; Background; Border; Rounded corners.

#### Navigation

- **Navigation button**. Options: Text; Action (Open a screen, Open a screen as a window, Go back, Go to the main screen, Close the window); Screen; Text size; Color; Bold; Background; Border; Rounded corners.
- **Navigation bar**. Options: Show the name of the open screen; Text size; Color; Background; Border; Rounded corners.
- **Screen menu**. Options: Orientation (Horizontal, Vertical); Hide screens (names, separated by commas); Text size; Color; Color of the open screen; Background; Border; Rounded corners.

The **Trend** chart starts empty when the screen is opened: it does not fetch old history. For history, write to the local database and use Column chart or Table with data of type Query.

Limits: 100 screens, 500 elements per screen, 50 layouts, 50 data items, 100 dialog boxes, images up to 1.4 MB and 20 MB per project.

## 11. Databases

### Local database

SQLite inside DataHawk, with nothing to install. Good for records, recipes, batches and queues.

- Create a table on the screen or in the **SQL console** (Admin only). Several commands separated by `;`.
- Example of a table with an automatic date:

```sql
CREATE TABLE production (
  id INTEGER PRIMARY KEY,
  created_at TEXT DEFAULT (datetime('now','localtime')),
  line INTEGER,
  quantity REAL
);
```

- Use SQLite syntax: `datetime('now','localtime')`, `LIMIT 10`, `||` to concatenate. `GETDATE()` and `TOP` do not exist.
- It exports and imports CSV, and downloads the `.db` file.
- It has its own backup, separate from the configuration backup: Settings › **General** › panel **Backup and restore** › **Local database backup** (section 14). The file can also be downloaded alone with **Download database (.db)**.
- It does not delete old records by itself. Create a scheduled trigger with Run SQL (local database): `DELETE FROM production WHERE created_at < datetime('now','localtime','-90 days')`.

#### Form "New table"

Open: **Local database** › **New table**. Each line of the grid is a column of the table, with name, type, **PK** (primary key), **Auto** (auto-increment), **Req.**, **Unique** and default value. The window already opens with the column `id` and an empty second line: give it a name or click **Remove column**, otherwise the table is not created. **Column** adds another line.

- **Table name** (required; e.g. readings, recipes, batches)
- **Column name** (default: `id`)
- **Type** (options: (any) | INTEGER | REAL | TEXT | NUMERIC | BOOLEAN | DATETIME | BLOB; default: INTEGER)
- **PK** (checkbox, checked by default)
- **Auto** (checkbox, checked by default)
- **Req.** (checkbox, unchecked by default)
- **Unique** (checkbox, unchecked by default)
- **Default value** (e.g. `default`)
- **WITHOUT ROWID (table organized by the primary key)** (checkbox, unchecked by default)
- Buttons: **Column**, **Reference to another table (foreign key)**, **Move up**, **Move down**, **Remove column**, **Create table**

#### Window "Import CSV"

Open: **Local database** › table › icon **Import CSV**.

Choose the `.csv` or `.txt` file and click **Import**. The first line of the file has the column names; the separator (`;`, comma or tab) is detected. The rows are added to the ones that already exist.

### Data sources

SQL Server, MySQL/MariaDB, PostgreSQL (also on Azure and AWS) and Microsoft Access (Windows only, with the Access Database Engine x64).

1. **Data sources** › **Add database** › fill in the form › **Test connection** › **Add**.
2. In the panel **Database objects**, open the table, view or procedure.
3. Tick the columns or parameters and use **Map selected**. Only what was mapped appears in the automations.

- **Query data** shows rows without writing. **Test execution** really runs the procedure.
- The structure changed in the database? Use **Refresh object mapping**.
- Mapping does not read anything in a cycle. The reading happens in the blocks of the automations and in the data of the HMI.
- There is no block to write free SQL on a data source. For UPDATE or DELETE in an external database, create a procedure in it and call it with the Procedure block.

#### Form "New data source"

Open: **Data sources** › **Add database** (or the create icon, at the top of the list).

The first **Database** is the type of server; the second is the name of the database. **Type** is the authentication method.

- **Name** (required; e.g. `Production ERP`)
- **Database** (options: SQL Server | MySQL | PostgreSQL | Microsoft Access (Windows only, with the driver installed); default: SQL Server)
- **Server (host or IP)** (e.g. `192.168.0.20`)
- **Instance** (optional)
- **Port** (e.g. `1433`)
- **Database** (e.g. `Production`)
- **Type** (options: User and password | Windows (service account) | Entra ID · service principal | Entra ID · managed identity | AWS IAM (RDS); default: User and password)
- **Username**
- **Password** (password)
- **Encrypt connection** (checkbox, checked by default)
- **Trust the server certificate (no validation)** (checkbox, unchecked by default)
- **Connection timeout (ms)** (default: `5000`)
- **Command timeout (s)** (default: `10`)
- **Connection retries** (default: `3`)
- With **Database** = MySQL: shows **Port** (e.g. `3306`); hides **Instance**
- With **Database** = PostgreSQL: shows **Port** (e.g. `5432`); hides **Instance**
- With **Type** = Windows (service account): hides **Username**, **Password**
- With **Type** = Entra ID · service principal: shows **Client secret** (password); **Tenant ID** (e.g. `00000000-0000-0000-0000-000000000000`); **Application ID (client ID)** (e.g. `00000000-0000-0000-0000-000000000000`); hides **Username**, **Password**
- With **Type** = Entra ID · managed identity: shows **Application ID (client ID)** (optional (user-assigned identity)); hides **Username**, **Password**
- Buttons: **Test connection**, **Add**

### History database

Controller › Services › History database. It only exists in a Gateway Controller and needs SQL Server 2016 SP1 or newer (Express is enough). It keeps readings, events and alerts per machine. The machines and metrics are registered in an **Analytics** instance. The automations write with **Record readings**, **Record event** and **Record alert**, which only appear in the palette when the service is available. If the database goes down, the records wait in a queue.

## 12. Services

### APIs (REST and SOAP)

**Services › APIs**. Register the connection (base URL, authentication, headers) and the **endpoints** (method, path and body template). Each `{param}` in the path or in the body becomes an input of the Call API block.

- Authentication: Bearer token, user and password, API key in a header; in SOAP, also WS-Security.
- In the body template, `{param}` outside quotes goes in as a JSON value and inside quotes goes in as text: `{"line": "{line}", "weight": {weight}}`.
- Choose fields of the response to come out on their own ports.
- In SOAP, **Import from WSDL** creates the operations. The response arrives as JSON.
- **Test** really sends it. Response of up to 2 MB.
- DataHawk calls APIs, but it is not a server to receive calls from other systems in the automations (no webhook). To receive data, use MQTT, TCP server, a database or a file.

#### Form "New REST API"

Open: **Services** › **APIs** › **New API** › **REST** › **Continue**. With no API registered, the screen shows the button **+ REST API** directly.

- **Name** (required; e.g. `Sample Telemetry`)
- **URL base** (required; e.g. `https://api.example-telemetry.com`)
- **Type** (options: no authentication | Bearer token | user and password (HTTP Basic) | API key; default: Bearer token)
- **Token / password / key** (password)
- **Fixed headers (one per line, Name: value)** (e.g. `accept: application/json`)
- **Timeout (ms)** (default: `15000`)
- **Accept invalid TLS certificate** (checkbox, unchecked by default)
- With **Type** = no authentication: hides **Token / password / key**
- With **Type** = user and password (HTTP Basic): shows **Username**
- With **Type** = API key: shows **Key header** (default: `X-API-Key`)
- Buttons: **Save**

#### Form "New SOAP service"

Open: **Services** › **APIs** › **New API** › **SOAP** › **Continue**. With no API registered, the screen shows the button **+ SOAP service** directly.

- **Name** (required; e.g. `ERP Inventory`)
- **Service address (SOAP endpoint)** (required; e.g. `https://erp.example.com/Stock.svc`)
- **Version** (options: SOAP 1.1 | SOAP 1.2; default: SOAP 1.1)
- **WSDL (optional)** (e.g. `service address + ?wsdl`)
- **Type** (options: no authentication | user and password (HTTP Basic) | WS-Security (user and password in the envelope) | Bearer token | API key; default: no authentication)
- **Fixed headers (one per line, Name: value)** (e.g. `X-Plant: North`)
- **Timeout (ms)** (default: `30000`)
- **Accept invalid TLS certificate** (checkbox, unchecked by default)
- With **Type** = user and password (HTTP Basic) or WS-Security (user and password in the envelope): shows **Username**; **Token / password / key** (password)
- With **Type** = Bearer token: shows **Token / password / key** (password)
- With **Type** = API key: shows **Key header** (default: `X-API-Key`); **Token / password / key** (password)
- Buttons: **Save**

#### Form "New endpoint"

Open: **Services** › **APIs** › API › **Endpoint**.

- **Name** (required; e.g. `Add readings`)
- **Method** (options: GET | POST | PUT | PATCH | DELETE; default: POST)
- **Path (relative to the base URL; accepts {param})** (required; default: `/`)
- **Description** (optional)
- **Body type** (options: none (free JSON))
- **Body template (used when the block's body input is not connected)** (e.g. `{"records": [{"metricId": {metric}, "timestamp": {time}, "value": {value}}]}`)
- With **Method** = GET: hides **Body type**, **Use the type's example as template**, **Body template (used when the block's body input is not connected)**
- Buttons: **Use the type's example as template**, **Save**

### Shared folders

SMB (Windows, Samba, NAS), FTP/FTPS or a folder of the server itself. Register the **Credentials** and then the folder. The blocks copy and move files between them. There is no block to read or write the content of a file: that requires a C# block.

#### Form "Map shared folder"

Open: **Services** › **Shared folders** › **Map folder**.

- Choose: **SMB** (default): SMB 3.1.1 (Windows, Samba, NAS); **FTP**: FTP / FTPS; **Local**: Folder on this server
- **Name** (required; e.g. `Shipping NAS`)
- **Server (name or IP)** (e.g. `192.168.0.20 or nas01`)
- **Port** (e.g. `445`)
- **Share** (e.g. `data`)
- **Base folder (optional)** (default: `/`)
- **Credential** (options: None (anonymous on FTP; service account on Windows SMB))
- **Minimum SMB version** (options: SMB 3.1.1 (recommended) | SMB 3.0 or higher | SMB 2.0 or higher (old equipment); default: SMB 3.1.1 (recommended))
- **Require SMB 3 encryption (AES)** (checkbox, unchecked by default)
- **Timeout (s)** (default: `15`)
- **Description (optional)**
- With **FTP**: shows **Port** (e.g. `21`); **Encryption** (options: No encryption (FTP) | Explicit TLS (FTPES, port 21) | Implicit TLS (FTPS, port 990); default: No encryption (FTP)); **Passive mode** (checkbox, checked by default); **Accept invalid certificate** (checkbox, unchecked by default); hides **Share**, **Minimum SMB version**, **Require SMB 3 encryption (AES)**
- With **Local**: shows **Path on the DataHawk server** (e.g. `/var/datahawk/files or D:\Files`); hides **Server (name or IP)**, **Port**, **Share**, **Base folder (optional)**, **Credential**, **Minimum SMB version**, **Require SMB 3 encryption (AES)**
- Buttons: **Test connection**, **Save**

#### Form "New credential"

Open: **Services** › **Shared folders** › icon **New credential (reusable user and password)**.

- **Name** (required; e.g. `Production user`)
- **Username** (required; e.g. `operator or COMPANY\operator`)
- **Domain / workgroup (SMB, optional)** (e.g. `COMPANY`)
- **Password** (password)
- **Description (optional)**
- Buttons: **Save**

### Printing

- **Labels (ZPL)**: Zebra and compatible printers, over the network (port 9100) or through a serial device. Import a `.prn` or `.zpl` from ZebraDesigner, BarTender or NiceLabel and replace texts with `{field}`.
- **Reports (A4)**: text with simple markup, sent as PDF to an IPP printer. Titles `#`, tables `|`, `**bold**`, `{field}`, lists `{#items}` ... `{/items}`.
- Each field becomes an input of the block. A list receives a JSON array, such as `records` of Query local database.

#### Form "New printer"

Open: **Services** › **Printing** › **New printer**.

- Choose: **Labels (ZPL)** (default); **Ordinary printer (IPP)**
- **Name** (required; e.g. `Zebra shipping`)
- **Connection** (options: Network (TCP, port 9100) | Registered device (serial/USB-COM, socket); default: Network (TCP, port 9100))
- **IP or name[:port]** (e.g. `192.168.0.60 or 192.168.0.60:9100`)
- **Resolution** (options: 203 dpi (8 dots/mm) | 300 dpi (12 dots/mm) | 600 dpi (24 dots/mm); default: 203 dpi (8 dots/mm))
- **UTF-8 accents: insert ^CI28 when the layout does not choose the encoding** (checkbox, checked by default)
- **Timeout (s)** (default: `10`)
- **Attempts per job** (default: `3`)
- **Interval between attempts (s)** (default: `5`)
- **Description**
- **Active (accepts jobs)** (checkbox, checked by default)
- With **Ordinary printer (IPP)**: shows **IPP address** (e.g. `ipp://192.168.0.50/ipp/print or ipp://server:631/printers/queue`); **Paper** (options: A4 (210 × 297 mm) | A5 (148 × 210 mm) | Letter | Legal | Printer default; default: A4 (210 × 297 mm)); **Two-sided** (options: Default | One-sided | Two-sided (long edge) | Two-sided (short edge); default: Default); **Color** (options: Default | Black and white | Color; default: Default); **User (optional)** (e.g. `DataHawk`); **Accept self-signed certificate (ipps://)** (checkbox, checked by default); hides **Connection**, **IP or name[:port]**, **Resolution**, **UTF-8 accents: insert ^CI28 when the layout does not choose the encoding**
- With **Connection** = Registered device (serial/USB-COM, socket): shows **Device** (list: choose an item); hides **IP or name[:port]**
- Buttons: **Test connection**, **Save**

#### Window "Queue limits" of printing

Open: **Services** › **Printing** › **Print queue** › **Queue limits** (owner only).

- **Maximum jobs waiting** (required; default: `1000`)
- **Maximum memory (MB)** (required; default: `200`)
- Buttons: **Save**

#### Label editor

Open: **Services** › **Printing** › **New label**, give it a **Name** and click **Create**.

- **Width mm** (default: `100`)
- **Height mm** (default: `50`)
- **Printer resolution** (options: 203 dpi | 300 dpi | 600 dpi; default: 203 dpi)
- **Layout's default printer** (options: Default printer…)
- **Samples** (checkbox, checked by default)
- **Zoom** (options: Fit | Actual size | 2× | 1 dot = 1 px; default: Fit)
- Buttons: **Import**, **Print…**, **Save**, **More options**, **Text**, **Field**, **Code**, **QR**, **Box**, **Line**, **Image**

#### Report editor

Open: **Services** › **Printing** › **New report**, give it a **Name** and click **Create**.

- **Margin mm** (default: `15`)
- **Font** (default: `10`)
- **Page no.** (checkbox, checked by default)
- **Samples** (checkbox, checked by default)
- Buttons: **Print…**, **Save**, **More options**, **Heading**, **Bold**, **Field**, **Table**, **Item list**, **Line**, **New page**

### Email

Controller › Services › Email. SMTP account: relay without login, user and password, app password, or OAuth from Microsoft and Google. **Check** tests it and sends a test email. In the **Send email** block, fields between braces in the subject and in the text become inputs; `{date}` and `{time}` are already provided. Avoid sending one email per cycle: use "Based on values", and not "Always (fixed interval)".

#### Form "New email account"

Open: **Controller** › **Services** › **Email** › **New account** (owner only).

- **Provider** (options: Other SMTP server | Microsoft 365 | Outlook.com / Hotmail | Gmail / Google Workspace; default: Other SMTP server)
- **Account name** (required; e.g. `Factory alerts`)
- **Server** (required; e.g. `smtp.example.com`)
- **Port** (default: `587`)
- **Security** (options: Automatic | STARTTLS | SSL/TLS | No encryption; default: Automatic)
- **Login** (options: User and password | No sign-in; default: User and password)
- **Username**
- **Password or app password** (password)
- **Sender email** (same as the user)
- **Sender name** (e.g. `DataHawk`)
- **Reply to**
- **Limit per hour (0 = no limit)** (default: `100`)
- **Send attempts** (default: `4`)
- **Timeout (ms)** (default: `20000`)
- **Accept untrusted certificate (internal server)** (checkbox, unchecked by default)
- **Send test to (optional)** (e.g. `you@company.com`)
- With **Provider** = Microsoft 365: shows **Mailbox (email)**; **Application (client) ID**; **Tenant ID**; hides **Server**, **Port**, **Security**, **Username**, **Password or app password**
- With **Provider** = Outlook.com / Hotmail: shows **Mailbox (email)**; **Application (client) ID**; hides **Server**, **Port**, **Security**, **Login**, **Username**, **Password or app password**
- With **Provider** = Gmail / Google Workspace: shows **App password** (password); hides **Server**, **Port**, **Security**, **Password or app password**
- With **Login** = No sign-in: hides **Username**, **Password or app password**
- Buttons: **Check**, **Save**

### Vision

**Services** › **Vision** (Admin and owner). It has the library of **AI models** and the parts taught for finding defects. The ready-made models and ffmpeg are in the **Store**.

- The blocks analyze with **ONNX** files, up to 1 GB. There are three ways: download a ready-made one from the **Store** (below), train one on a **Trainer** instance (section 13) or add one made outside DataHawk in the **Store** › **New item** (below), the only place that takes model files. Accepted formats: YOLOX, RF-DETR, RT-DETR, D-FINE, RTMDet, YOLO, YOLO-World, RF-DETR Seg and YOLO segmentation (outline), YOLO OBB (tilted boxes), RTMO and YOLO pose with 17 points, RF-DETR Keypoint trained on the Trainer (points of the part), Depth Anything and image classifiers, in 32 or 16 bits. An outline or posture model registered before 1.0.27 is still used only for its boxes: send the file again. Not accepted for analyzing images: `.pt` and `.pth` (export to ONNX first) and models of face or hand points.
- **YOLO-World** looks for what the person writes. In **What to look for, one per line, in English**, write short descriptions, such as `red cap`; to use another name in the automations, `lid = red cap`. The words can be changed later. Before sending one of these models, install the item that understands the words (CLIP, 130 MB) from the **Store**; the Edges that receive the model do not need it.
- After sending, check what was recognized and fill in **Class names, one per line**, in the same order as in the training.
- The icon **Test with a photo** shows what the model finds, before using it in an automation.
- License: the Ultralytics models (YOLOv8, YOLO11 and others) are AGPL or commercial. Advise the person to check the license before using it in the company.
- The analysis runs on the processor or, with the **Graphics card** add-on, on the graphics card, one at a time. 32-bit ARM does not run AI models, but the camera and **Inspect image** work. On Windows, the models need the Microsoft Visual C++ Redistributable (x64).
- The model file is not included in the backup or in the `.dhproject`: after restoring or importing, open its item in the **Store** and use **Send the file**.
- On a paired Edge, the models are installed from the Controller, in the **Store**. What is added on an Edge with **New item** goes to the Controller, and is then installed there. A model that was already there keeps working and can go to the Controller with **Hand over to the Controller**.
- **Photos for training** (on an Edge linked to a Trainer; only an owner configures it): on the camera row, **Configure**: **Send photos of this camera to the Trainer**, **Project**, **Automatic photos** (**Only from automations** or from every 10 seconds to every hour) and **Part of the image that is sent**. Without this no photo leaves. **Queue and speed**: **Space for the queue (MB)** and **Maximum speed (KB/s)**. With the Trainer offline the photos wait in the queue; when it is full, the oldest are discarded.

#### Store

Its own menu, **Store** (Admin and owner). Up to 1.0.25, the ready-made models were in Services › Vision and in Controller › Models. Click an item to open it: it shows version, size, license and how to use it; when it depends on training, **Needs your photos** appears. There is a search and a filter by category.

The models are of three kinds, and a fourth group gathers what the computer needs:

| Category | What it is | Where it comes from |
|---|---|---|
| **Ready to use** | Install and use, no training | From DataHawk's GitHub to the Controller, and from it to the instances |
| **For training** (on the Controller and the Trainer) | The starting point of each training | Straight from the projects that made them. An owner can store them on the Controller, and the Trainers download them from it; what is not there, the Trainer downloads by itself |
| **Created by you** | What your Trainer published, with the project name and the versions, and the ONNX files you sent | From the Controller |
| **Prerequisites** | ffmpeg, graphics card and, on the Trainer, the training packages | Straight to the computer that uses them |

| Use | Model | Where it is used |
|---|---|---|
| **Read text** | PP-OCRv6 Small (31 MB) or Medium (138 MB) | **Inspect image** block. For difficult letters, train on the Trainer |
| **Find and count objects** | RF-DETR (Nano to Large, more accurate) or YOLOX (Nano and S, faster). They know 80 common objects, such as person, car and bottle | **Analyze image** block. For your own parts, train on the Trainer |
| **See the exact outline** | RF-DETR Seg Nano (123 MB) / Medium (139 MB) | Block **Analyze image**. Knows 80 common objects. For your own parts, train on the Trainer |
| **See people's posture** | RTMO-S (40 MB) / RTMO-M (89 MB) | Block **Analyze image**. Only a warning, never safety |
| **Estimate height and volume** | Depth Anything V2 Small (99 MB) | Block **Analyze image**. An estimate |
| **Mark with one click** | SAM 2.1 (156 MB) | Only when marking photos on the Trainer, not in automations |
| **Find defects** | Already included | **Teach** with photos of good parts, below, or in a Trainer project |
| **Classify the photo** | Downloaded by the Trainer | Train on the Trainer and use in **Analyze image** |
| Look for what you write (YOLO-World) | CLIP word reader (130 MB) | When registering a YOLO-World model in **New item** |
| **Cameras and video** | ffmpeg | RTSP and USB cameras. Install it on each computer that receives the cameras |
| **Graphics card** | ONNX Runtime WebGPU (45 MB), NVIDIA, AMD and Intel cards | On the computer that analyzes the images |
| **Created by you** | What your Trainer published on the Controller and the defect models you taught | **Analyze image** or, if it reads text, **Inspect image** |

- **Standalone and Controller**: an owner uses **Download**. What is downloaded on the Controller is stored there, and the linked instances install from it, without internet.
- **Linked Edge or Trainer**: **Install** brings from the Controller what it already has (**On the Controller**). If **Not on the Controller yet** appears, an owner uses **Download and install**: the file goes to the Controller first and is then installed. An Admin only installs what the Controller already has. With the Controller offline, or on a version before 1.0.26, nothing new is installed: update the Controller first.
- ffmpeg is downloaded straight to the computer that uses it, by an owner only.
- **Graphics card** (only an owner installs it): Install it on the computer that analyzes the images. Nothing changes in the automations: the first time each model is used, DataHawk checks it on the card and only moves it there if the answer is the same and faster. If the card fails, the model goes back to the processor by itself. The models of **Analyze image** and the ones that read text use the card. On Linux, it needs the driver and Vulkan. In the open item: **Where each model runs**, **Use only the processor**, **Check the models again**.
- **Created by you**: each model published by the Trainer is an item, and each training published in it is a version. A new version never comes in by itself: with the item open, an owner chooses which one the Edge uses and can go back to the previous one.
- Without internet: download the `.zip` on another computer, or use **Save the .zip to take to another DataHawk**, and then choose it in **New item** (owner).
- **Add a model of your own**: **New item** (Admin and owner; on the Trainer, also AI Trainer). Choose the file, and DataHawk recognizes the category: an **`.onnx`** goes to **Ready to use**; a **`.pth`** of an RF-DETR (Nano, Small, Medium or Large) or of a model trained in DataHawk goes to **For training** and is a starting point on the Trainer. A `.zip` with the two ONNX files of a PP-OCR text model and the list of characters becomes a single model. Fill in the name and **What it does**; maker, license and page are optional. The file is kept on the Controller, also when it is added on a linked Edge or Trainer. With the item open: **Edit details** and **New version**.
- A YOLO-World model is added on the Controller (or on a Standalone), because the words are chosen right after.
- The Controller does not send models: it keeps the files, and each Edge or Trainer installs on its own screen. An installed component also changes version only when someone clicks **Update** there.
- Each item shows its version and the date it was published; once open, it also shows **Installed on**. **New version available** appears in the list when there is one newer than the installed one.
- **Remove from this Edge** deletes from the Edge a model that came from the Controller, if none of its automations uses it. It stays on the Controller.
- The files are not in the backup: after restoring on another computer, download them again.

#### Defects: photos of good parts

It learns what a good part looks like and points out what is different, without marking anything and without photos of defects.

1. **Services** › **Vision** › **Teach a part**, fill in **Name of the part** and click **Continue**.
2. In the **Good parts** tab, use **Choose photos**, **Take photo** or **Take automatically**. The minimum is 10 and the maximum 500; 30 to 100 is better. Use the same camera, light and framing, with the normal variations of the part.
3. **Choose the area** marks only the part: the smaller the area, the smaller the defects it finds.
4. Photos in the **With defects (optional)** tab only check the result and tune the limit.
5. **Teach**. It usually takes less than a minute. The model goes to the list of AI models: choose it in the **Analyze image** block and use `passed`.

It does not find everything: a defect that is small compared with the area can be missed. In measurements with 12 kinds of parts, the accuracy varied a lot from one part to another. Test with real good and bad parts before rejecting parts with it.

#### Form "New item"

Open: **Store** › **New item**. The fields appear after the file is recognized.

- **Name**
- **What it does** (e.g. `Finds dented caps on line 1`)
- **Made by** (e.g. `Company or author`)
- **License** (e.g. `Apache-2.0`)
- **Page of the model** (e.g. `https://`)
- Buttons: **Choose the file**, **Add**

## 13. Several DataHawks

| Mode | What it is for |
|---|---|
| Gateway Standalone | Works by itself. The normal choice to start with |
| Gateway Controller | Manages Edges: centralized users, updates, backup, email, broker and history database |
| Edge Device | Sits on the line or machine, paired with a Controller. It works even if the Controller goes down |
| Analytics | Page to analyze the history database. It does not collect or automate |
| Trainer | Page to gather photos, mark them, train and publish AI models. It only works paired with a Controller |

- The mode is in Settings › General › panel **Operating mode** › **Change**. A Controller only changes mode by restoring the factory defaults.
- Pairing: on the Edge, enter the address of the Controller and the **Pairing code**; on the Controller, in **Edges**, an owner approves it after checking the code.
- **Changing the mode of a linked instance**: between Edge, Analytics and Trainer, the Controller is kept and the link request is sent automatically; an owner of the Controller approves it again. Until then the users are not synchronized and the services of the Controller stay stopped on it. To Standalone or Controller, the link ends and the users that came from it become local; on the Controller it appears offline until it is removed.
- **Backup of an Edge from the Controller**: the configuration in **Controller** › **Services** › **Edge backup** and the local database in **Local database backup of the Edges**, where the Edges are checked one by one (an Edge approved later is not added by itself). The files appear in **Stored backups**, on the screen of each Edge.
- The backup of an Edge can be restored on another Edge, for example to replace a faulty computer. The one that receives it keeps its own name, identity and link. Check before turning the devices on: if the source Edge keeps running, both can command the same equipment.
- **No repeated names**: the Controller refuses a name already used by another instance and suggests a free one, such as `Line1-2`. Capital letters and spaces do not count. Instances that already had the same name show **Repeated name** in the list, with the button **Rename**.
- Ports between them: 5443/TCP, and 5444/UDP for the discovery. Discovery only works on the same local network.
- **Failover**: register the other DataHawk in Devices › DataHawk. Each of its projects becomes a point that turns false when it stops or when the connection drops. Use a trigger with **falling edge (1 → 0)** and the **Control DataHawk** block. So as not to react to an update, check that the point **Updating** is false.
- The other DataHawk shows its projects, triggers and state, not its tags. To share values between DataHawks, use MQTT or TCP.

### AI models on the Controller

**Controller** › **Models** (Admin and owner). It keeps each model with all its versions.
- The ready-made models are in the **Store** (section 12, Vision); once installed, the ones that find objects appear in this list.

- **New version**, in the item of the model in the **Store**, sends a new file of the same type (**Choose the file**, **What changed**, **Send**). It takes effect on the Controller; the Edges see the new version in the **Store** and stay with the one they have.
- The Controller does not send models to the Edges. Each Edge installs them and chooses the version in its own **Store**: an Admin installs a model the Edge does not have yet, and only an owner changes the version. The automations start using it without editing.
- If the chosen version lacks a class that an automation on the Edge looks for, the screen warns before changing.
- Clicking the model also shows which version each Edge is on. States: **Installed**, **Waiting for the Edge**, **Downloading**, **Not installed** (it tries again by itself), **Went back on the Edge** and **Being removed**.
- Clicking the model opens its versions: **Use this version on the Controller**, **Delete version** and **Name and classes**.
- **Delete model** on the Controller removes the model from the Edges and deletes it in one step. If it is on any Edge, only the owner can delete it. With an Edge off, the model stays as **Being deleted** and disappears when the Edge comes back. If an automation on an Edge uses the model, even a disabled one, the deletion is refused and the screen says which Edge and automation.
- An Edge goes back to the previous version on the Edge itself, in the Store or in Services › Vision, the latter even without the Controller.

### Network topology

**Controller** › **Topology** (Admin sees it; only an owner turns it on). Map of what each paired instance uses: PLCs, databases, folders, printers, APIs and cameras. What several of them use appears only once, linked to all.

- It comes turned off: an owner clicks **Turn on**. **Settings** changes the interval, from 30 seconds to 1 hour.
- Clicking an element shows its address, state and who uses it. **With failure** filters the problems.
- Fields of **Settings**: **Keep the network map up to date** and **Ask the instances** (default: every minute). At the top of the map: **Find on the map**, **Ask now** and **Show the whole map**. Users and passwords are not sent.
- Printers, folders and APIs appear as **Connects when used**: that is not a fault. Instances with an old version have to be updated to show their connections.

### Trainer instance

It trains models with the person's own photos. It does not collect tags or run automations.

1. Install DataHawk on a 64-bit Windows or Linux computer, Intel or AMD (ARM does not train), choose the **Trainer** mode and pair it with the Controller. Update the Controller first.
2. On the Trainer, menu **Store** › **Prerequisites** › **Training packages** › **Download and install**: 2.5 to 3.5 GB with an NVIDIA card (driver 580 or newer). Without a card the training works, but takes much longer. This step is optional: whatever is missing is downloaded when the first training starts.
3. **New project**: choose **Find objects** (marks where each one is), **Exact outline** (the outline, the angle and the area of each one), **Points of the part** (where fixed places of the part are, such as tip and base, with the angle and the distance between them), **Find defects** (learns only from photos of good parts and points out what is different), **Classify the photo** (one answer for the whole image, such as good or scratched) or **Read text** (teaches the reader difficult letters, such as raised tire markings). The type does not change later. Fill in **Project name** and the **Classes**; **Add class** adds one more. **Read text** and **Find defects** have no classes; in a points project, also name the **Points**.
   The project opens in six steps, at the top of the screen: **Photos**, **Mark**, **Models**, **Training**, **Results** and **Publish**. You can move between them at any time.
4. Gather photos: **Add photos**, or the cameras of the Edges. For that, an owner links the Edge to the Trainer in Controller › Services › **Trainer** and then turns on each camera on the Edge, in Services › Vision.
5. Mark the photos. The minimum is 10 marked photos, with all the classes; to classify, 2 classes with 5 photos each. That is only enough for a test: a reliable model needs many more photos, varied and from the real place.
   To find objects, choose the class, draw a rectangle around each one and click **Done, next**. Photo without objects: **Nothing here, next**, otherwise it does not count. To classify, just choose the class. With a model already in the project, **Suggest marks** or **Suggest the class** saves work; check before finishing.
   **Mark with a click** (key C, for finding objects, outlines and points): click the object and the box is drawn. Clicking the same point again switches between part, piece and group; Shift + click adds a part and Alt + click removes one. The first time, it downloads the SAM 2.1 model (156 MB). Check each box.
   For an outline, drag around the object or use the click. For points, draw the box (or use the click) and then click each point, in the order asked; **Not visible** (key N) skips one that is hidden. This type needs more photos and more passes than the others and, in practice, a graphics card.
   For defects, say whether each part is **Good part** or **With defect**. At least 10 good photos are needed to teach, besides the ones kept for testing, all taken the same way; the ones with a defect are optional and only check. **Teach** takes a few minutes and needs neither the training packages nor a card. **Looks at the whole photo** › **Change** limits the search to part of the photo.
   To read text, the current model already writes what it read: compare it with the cutout of each text and correct it. If one is missing, draw a box around it. The first time, it downloads PP-OCRv6 Small (31 MB). When training, choose what to teach: **Read the letters**, when it finds the text but gets letters wrong, or **Find the text**, when it misses texts. To find, every text in the photos must be marked. Each training teaches one part and keeps the other. The **Results** step includes the **Ready-made model**, to see whether it improved. After it is published and installed on the Edge, choose it in the **Inspect image** block, in **Reading model** › **Trained**.
6. **Models** step: choose one or more ready-made models (up to 6), or one from the project itself to continue its training, and the **Passes over the photos**. **Training** step › **Start training**: they train one at a time, and the browser can be closed. **Results** step: the score of each one, with the best highlighted, and a comparison of up to 3 on photos that did not enter the training.
7. **Publish** step: choose the model and click **Publish version 1**. On the Controller the project is a single model with its name, and each new publication becomes the next version. Nothing changes on the Edges: the version appears in the **Store** of each one, and an owner chooses there when to use it.

- Unmarked photos are deleted after 30 days (adjustable per project). The photos are not included in the configuration backup: copy the folder separately.
- If DataHawk restarts midway, the training is lost and has to start again.
- **Passes over the photos**: **Short** 20, **Normal** 50, **Long** 100, or another number. It ends earlier if it stops improving. **Stop the training** keeps the best result so far.
- The link between the project and its model on the Controller remains if the project is renamed: the model takes the new name. If a model with the same name that came from elsewhere is already there, the screen asks whether it is the same one or asks you to rename the project. Publishing, bringing from the Controller and downloading run in the background: the progress is in **Tasks**, at the top of the screen.
- **Bring from the Controller** copies to the project a model that is already there. Training only continues from a version that keeps the training file; the others are good for testing, suggesting and publishing.
- **Export** downloads the marked photos, in COCO, in one folder per class or, for reading text, in PaddleOCR format.
- Owner, Admin and AI Trainer mark, train and publish. Viewer only sees the numbers. Deleting a project, changing how long photos are kept and changing the folder is for the owner only.
- The photos go straight from the Edge to the Trainer through port 5443/TCP of the Trainer.
- A photo of a person is personal data: limit the camera area or use **Cover an area**.

## 14. Backup, update and diagnosis

- **Export backup** (owner): generates an encrypted `.dhbak` file with devices, variables, projects, users and settings. The local database does not go with it: it has its own backup. It does not take add-ons, logs or the network settings of the system. Without the password it cannot be restored. Files made up to 1.0.18 that contain the local database can still be restored.
- **Automatic backup**: daily, weekly or every N hours, in a folder of the server.
- **Local database backup** (owner): generates an encrypted `.dhldb` file, with its own schedule, folder and password in **Configure**. **View**, on the same line, has the stored files, **Export** and **Restore from a file**. Restoring replaces the whole content of the local database without restarting DataHawk; the previous database is kept in `backup/local-before-restore.db`.
- **Saved backups** shows the files as a tree: the instance and, inside it, the dates. Several instances can use the same folder.
- **Restore** brings everything paused: start devices and projects after checking.
- **Export project** (`.dhproject`, owner) takes a project with everything it uses. The automations arrive paused and the HMI unpublished.
- **Updates**: Settings › tab **General** › panel **Updates**. It works without internet with **Upload package**. The service restarts and goes back to the previous version by itself if the new one does not start.
- **Download and apply**: when there is a new version, click **Download**. The download runs in the background, with the progress in the panel and in **Tasks**, and DataHawk stays in use. Then **Apply** installs it and restarts the service. Only during the installation are the configuration screens blocked, for all users; the installation does not start while a backup is in progress. On an instance linked to a Controller, the button is **Request approval**, also in the background.
- **Check**: only an owner queries GitHub. On a linked instance, the question goes to the Controller first. If it has a newer version, just request the approval. If it does not and the person who clicked is an owner, the instance gets the packages of all systems from GitHub and sends them to the Controller; when they arrive, the approval can be requested. With the Controller offline, nothing is searched. Always update the Controller before the other instances.
- In the list of packages on the Controller, "Validated by" and the name of an instance means that the instance checked the package, but the Controller could not compare it with GitHub. It can be installed; it is just not applied by itself in the automatic mode of the Controller.
- **Network**: the IP change must be confirmed within 120 seconds, otherwise it is undone by itself.

#### Panels of the General tab of Settings

- Installation data, at the top: buttons **Rename**, **Change**
- Panel **Appearance**: buttons **Dark**, **Light**, **System**
- Panel **Updates**: **Checking** (options: Manual (only when I click Check) | Automatic: check and notify | Automatic: check and apply; default: Manual (only when I click Check)); **Include pre-releases** (checkbox, unchecked by default); buttons **Upload package**, **Check**, **Apply**, **Save**, **Open**
- Panel **Operating mode**: buttons **Change**
- Panel **Backup and restore**: buttons **Export**, **Restore**, **Configure**, **View**, **Reset**, **Remove**

#### Window "Export backup"

Open: **Settings** › **General** › panel **Backup and restore** › **Export**.

- **File password (minimum 8 characters)** (required; password)
- **Confirm the password** (required; password)
- **Include the installation's identity (UUID, mode and certificate)** (checkbox, checked by default)
- Buttons: **Export**

#### Window "Restore backup"

Open: same panel › **Restore**. After **Check file**, the screen shows the content and asks for confirmation.

- **Backup file** (required; file)
- **File password** (required; password)
- Buttons: **Check file**

#### Window "Automatic backup"

Open: same panel › **Configure**.

- **Back up automatically** (checkbox, unchecked by default)
- **Frequency** (options: Every day | Every week | Every N hours; default: Every day)
- **Time (server's)** (default: `02:00`)
- **Destination folder (on the server)** (required)
- **Keep** (default: `14`)
- **File password (minimum 8 characters)** (password)
- **Include the installation's identity (UUID, mode and certificate)** (checkbox, checked by default)
- With **Frequency** = Every week: shows **Day** (options: Sunday | Monday | Tuesday | Wednesday | Thursday | Friday | Saturday; default: Sunday)
- With **Frequency** = Every N hours: shows **Every (hours)** (default: `24`); hides **Time (server's)**
- Buttons: **Run now**, **Save**

#### Window "Local database backup"

Open: same panel › line **Local database backup** › **Configure**.

- **Back up automatically** (checkbox, unchecked by default)
- **Frequency** (options: Every day | Every week | Every N hours; default: Every day)
- **Time (server's)** (default: `02:00`)
- **Destination folder (on the server)** (required)
- **Keep** (default: `14`)
- **File password (minimum 8 characters)** (password)
- With **Frequency** = Every week: shows **Day** (options: Sunday | Monday | Tuesday | Wednesday | Thursday | Friday | Saturday; default: Sunday)
- With **Frequency** = Every N hours: shows **Every (hours)** (default: `24`); hides **Time (server's)**
- Buttons: **Run now**, **Save**

#### Windows "Export local database" and "Restore local database"

Open: same line › **View** › **Export** or **Restore from a file**.

- **File password (minimum 8 characters)** (required; password)
- **Confirm the password** (required; password)
- Buttons: **Export**

- **Backup file** (required; file)
- **File password** (required; password)
- Buttons: **Restore**

#### Window "Operating mode"

Open: panel **Operating mode** › **Change**.

- Choose: **Gateway Standalone** (default): Works on its own, as always: no management channel open; **Gateway Controller**: Manages Edge Devices: centralized users, versions, updates, diagnostics and maintenance; **Edge Device**: Can be linked to a Gateway Controller and is then managed by it; **Analytics**: Registers machines and metrics and shows the collected data. Opens its own page and only works linked to a Gateway Controller; **Trainer**: Gathers photos and prepares AI models. Opens its own page and only works linked to a Gateway Controller
- **Your password** (required; password)
- Buttons: **Change mode**

#### Window "Upload update package"

Open: panel **Updates** › **Upload package**.

- **2. Upload the package** (file)
- Buttons: **Open releases page**, **Upload and verify**

#### Change IP

Open: **Settings** › **Network** › port › **Change IP**. The button is locked when the system does not allow the change.

- Choose: **Automatic (DHCP)**, **Static IP** (default)
- **IP address** (e.g. `192.168.1.10`)
- **Mask** (e.g. `255.255.255.0 or /24`)
- **Gateway (optional)** (e.g. `192.168.1.1`)
- **DNS (optional, comma-separated)** (e.g. `8.8.8.8, 1.1.1.1`)
- With **Automatic (DHCP)**: hides **IP address**, **Mask**, **Gateway (optional)**, **DNS (optional, comma-separated)**
- Buttons: **Apply**

#### Erase everything or remove the installation

Owner only and with no way back: advise exporting a backup first and confirm that this is really what the person wants. **Settings** › **General**:

- **Reset** (goes back to the factory defaults): **Your password**, type RESET in the confirmation field and click **Delete everything and restart**.
- **Remove** (takes DataHawk off the computer): **Your password**, type REMOVE in the confirmation field and click **Remove from this computer**.

## 15. Known limits

| Item | Limit |
|---|---|
| Minimum interval of reading and of the "Always (fixed interval)" trigger | 50 ms |
| Blocks per automation | 500 |
| Tags per Read several tags / Write several tags block | 64 |
| Run of an automation | up to 10 min |
| Inputs in Formula, Logic and Format text | 8 |
| Clients of the TCP server | 8 by default, up to 256 |
| Clients of the internal broker | 100 by default, adjustable |
| Photos to teach defects | 10 to 500 good parts |
| Items in a list (Handle list) | 10,000 |
| Rows of a data source in the HMI | 200 |
| Image captured by a camera | 10 minutes in memory |
| AI model file | 1 GB |
| Adjustments in the Prepare image block | 20 |
| Print queue | 1,000 jobs or 200 MB, adjustable in **Queue limits**. When it is full, a new print is refused and the `error` output of the block gives the reason |
| MQTT message (device and internal broker) | 5 MB per message and 100 MB in total, adjustable by an owner |
| Stuck C# block | With 5 runs that do not stop, the block stays **Blocked** until the corrected code is saved or DataHawk restarts |
| `State` of a C# block | Warning from 50 MB |
| Client of the TCP server that does not read the data | Disconnected after 5 seconds |
| Log files | 14 days and 1 GB in total; the oldest are deleted |

There is no fixed limit of devices or tags; the response time of the PLC usually limits first. DataHawk is not real time: do not use it for fast control (below 100 ms) or for critical PID loops. Those belong in the PLC.

## 16. Common problems

| Symptom | What to check |
|---|---|
| Tag without a value, "waiting" | The eye is off, the device is stopped or there has been no reading yet |
| "No connection" on a PLC | IP, cable, `ping`, firewall and protocol port. Then **Test connection** |
| "No driver" | Install the add-on in Settings › Add-ons |
| S7-1200/1500 connects but does not read the DB | PUT/GET on, optimized access off, right DB number and offset |
| Logix: the tag does not exist | Exact name, a program tag needs the program, right path |
| Modbus with a wrong value | Difference of 1 in the address, byte order or wrong type |
| The serial port does not open | Another program is using it. See Settings › Network › Serial ports |
| TCP point with an extraction error | The rule does not match the frame. Copy the frame from the note and use **Test with another frame** |
| The trigger does not fire | Is the project active? Is the trigger started? Was the condition already true (it must go from false to true)? |
| Many "Skipped" | The run takes longer than the interval. Increase the interval or reduce the automation |
| The block did not run | Some wired input got no value. Look at the previous block |
| The condition does not filter | `result` wired to ⏵. Use the If block |
| The counter adds without stopping | It adds at every run. Count on the edge: trigger with a rising edge, or Detect change and If |
| The counter went back to zero | It is memory. Use a variable with retain |
| A change in the HMI does not appear | **Publish** is missing |
| Dimmed value in the HMI | Tag without communication or not monitored |
| A button does not appear or there is "no permission" | User profile (section 3) |
| A table does not appear in the automation | Map it in Data sources, or create it in the local database, and reload the editor |
| Cannot find email or broker | They are in Controller › Services |
| RTSP or USB camera does not connect | Is the video component (ffmpeg) installed in the Store? Then: address, user, password and, for USB, whether another program is using the camera |
| An add-on does not install on the Edge | Is the Controller online and on 1.0.26 or newer? Does it already have the item? If not, an owner needs to download it |
| The inspection counts wrong | Changing light or reflections, background that is not plain, wrong **Background**, or minimum and maximum size. Use **Adjust with the image** |
| The inspection fails because of shadow, glare or a dark background | **Prepare image** block before it, with **Even out the light** or **Remove or keep colors** |
| The inspection fails because the part arrives rotated or out of place | In the tab **Prepare image**, **Align the part**. The inspection area must be inside the part |
| **Count passing objects** counts too few or too many | Photos too far apart (use **Always (fixed interval)** every 100 ms), touching objects (use an AI model), minimum and maximum size or a badly placed line |
| The graphics card is not used | Is the item **Graphics card** installed on this computer? **Where each model runs** shows the reason for each model. Update the driver |
| Patchy, stained or dirty paint is not counted | In **Count and measure objects**, **Separate from the background** › **By color**. Then adjust **Minimum density** and **Join points up to** |
| The bar code is not read | Focus, light and size: the thinnest bar needs 2 pixels in the image. Move the camera closer or raise the resolution |
| The text or the DOT code is not read | Was the reading model downloaded? Letters about 20 pixels high, focus and strong light from the side. Whole tire in the photo: **Straighten the tire** |
| The defect model rejects good parts | Add more good photos with that variation and teach again, or raise **Accepted difference**. Check whether the light or the camera changed |
| The Edge does not send photos to the Trainer | Is the Edge linked to the Trainer in Controller › Services › Trainer? Is the camera turned on in **Photos for training**? Is port 5443 of the Trainer open? Check `reason` of the block |

To investigate: the Record of the project, **Test connection**, the **Logs** menu and the last value shown at each output of the automation.

## 17. Recipes

In the wires, `⏵` is the `trigger` input.

### 17.1 Read a temperature from the PLC and send an email when it goes above 80

1. Register the PLC and the tag `Temperature`. Turn the eye on.
2. Create the account in Controller › Services › Email and use **Check**.
3. Trigger **Based on values**: watch `Temperature`, condition **greater than**, reference 80, **Hold for (ms)** 5000 (avoids an alarm for a spike).
4. Block **Send email**: account, **To**, subject `High temperature`, text `Temperature at {temp} °C at {time}`.
5. Wire: `Trigger.value → Send email.temp`.

It fires once each time it goes above 80. To remind while it stays high, use **Repeat every (ms)**.

### 17.2 Save a value every minute in the local database and show it in the HMI

1. Local database: `CREATE TABLE temperature (id INTEGER PRIMARY KEY, created_at TEXT DEFAULT (datetime('now','localtime')), value REAL);`
2. Trigger **Job (scheduled)**, every 1 minute.
3. Blocks: **Read tag** (Temperature) and **Insert into local database** (table `temperature`, column `value`; remove `id` and `created_at` from the list of columns).
4. Wires: `Trigger.firing → Read tag.⏵`, `Read tag.value → Insert into local database.value`.
5. HMI, tab Data, type **Query**: `SELECT substr(created_at, 12, 5) AS time, value FROM temperature ORDER BY id DESC LIMIT 20`.
6. Element **Table**, Rows from = this data. Publish.

### 17.3 Count parts with a sensor, with a reset

1. Variable `Parts` (number, initial value 0, retain).
2. Trigger **Based on values**: watch the sensor tag, **rising edge (0 → 1)**.
3. Blocks: **Read variable** `Parts`; **Formula** `a + 1` with 1 input; **Write variable** `Parts`.
4. Wires: `Trigger.firing → Read variable.⏵`, `Read variable.value → Formula.a`, `Formula.result → Write variable.value`.
5. Reset: a button in the HMI with **Write a value**, 0 in `Parts`, and a confirmation question.

Fast parts: the pulse must last longer than the scan rate of the tag. If it is shorter, count in the PLC and read the total.

### 17.4 HMI button that writes a recipe to several tags

1. Table `recipes (id, name, speed, temperature)` in the local database.
2. Automation with the **On demand** trigger.
3. **Query local database**: `SELECT speed, temperature FROM recipes WHERE id = @id`, columns `speed, temperature`.
4. **If**: `condition` = `found`.
5. **Write several tags**: the two PLC tags.
6. Wires: `Trigger.value → Query local database.id`, `Query local database.found → If.condition`, `Query local database.speed → Write several tags.<speed port>`, `Query local database.temperature → Write several tags.<temperature port>`, `If.then → Write several tags.⏵`.
7. In the HMI, a **List with your own layout** with the rows of `recipes`. In **When an item is touched**, choose **Run an automation** and, in **Value sent to the automation (optional)**, write `{id}`.

Test with the machine stopped.

### 17.5 Send data to a REST API

1. Services › APIs › **New API** › **REST** › **Continue**: base URL and authentication. Endpoint `POST /readings` with body `{"machine": "Line 1", "value": {reading}, "when": "{when}"}`.
2. Trigger **Job (scheduled)**, every 5 minutes.
3. Blocks: **Read tag**, **Date and time**, **Call API** (the endpoint).
4. Wires: `Trigger.firing → Read tag.⏵`, `Trigger.firing → Date and time.⏵`, `Read tag.value → Call API.reading`, `Date and time.iso → Call API.when`.

### 17.6 Print a label when a box closes

1. Services › Printing: register the ZPL printer and the label with `{batch}` and `{weight}`.
2. Trigger **Based on values**, rising edge on the box ready tag.
3. **Read several tags** (batch and weight) and **Print label**.
4. Wires: `Trigger.firing → Read several tags.⏵` and each output to the field of the same name.

### 17.7 Count bales by the weight of a scale

Idea: wait for the weight to stay still for 1 second and compare it with the last counted weight. There are three automations, without C#.

Variables: `Scale_Weight` (number, origin in the scale point); with retain: `Bale_Avg_Weight` = 5, `Bale_Tolerance` = 20 (%), `Bale_Min_Weight` = 2, `Expected_Qty` = 10, `Confirmed_Weight`, `Last_Weight`, `Tare`, `Bale_Qty` (number, 0) and `Box_Open` (boolean, false); without retain: `Weight_Stable` and `New_Box` (boolean, false).

**Automation 1, stable weight.** Trigger **Always (fixed interval)**, 100 ms.
1. Read variable `Scale_Weight`: `Trigger.firing → ⏵`.
2. Detect change, dead band 0.05: receives the weight.
3. Counter, start 0, step 1: `Detect change.changed → Counter.reset`. It counts how many cycles the weight stayed still; 10 cycles are 1 second.
4. Compare **equal to** 10: `a` = `count`. It goes to `condition` of an If block, with the weight in `value`. `If.then → Write variable Confirmed_Weight`. This way the weight is written once per stop.
5. Compare **greater than** 10: `a` = `count`. The `result` goes to Write variable `Weight_Stable`. The signal comes out one cycle later, with the weight already written.

**Automation 2, count.** Trigger **Based on values**: `Weight_Stable`, rising edge.
1. Read variable (⏵ from the Trigger node): `Confirmed_Weight`, `Last_Weight`, `Box_Open`, `Bale_Avg_Weight`, `Bale_Min_Weight`, `Bale_Tolerance`.
2. Formula "difference", with a = Confirmed_Weight, b = Last_Weight, c = Box_Open: `c ? round(a - b, 3) : 0`.
3. Formula "quantity", with a = difference, b = average weight, c = minimum weight, d = tolerance: `a >= c && abs(a - max(1, round(a/b))*b) <= max(1, round(a/b))*b*d/100 ? max(1, round(a/b)) : 0`.
4. If: quantity in `condition` and in `value`. From `then`:
   - Read variable `Bale_Qty` (⏵ = then) and Formula `a + b`, with b = then. The result goes to Write variable `Bale_Qty`.
   - Write variable `Last_Weight`: `value` = Confirmed_Weight, ⏵ = then.
5. Full box: read `Expected_Qty` (⏵ = then), Formula `a >= b` with the new total, another If, and Write variable `Box_Open` with the fixed value false from its `then`.

**Automation 3, open the box.** Trigger **Based on values**: `New_Box`, rising edge.
1. Write variable `New_Box` = false (⏵ from the Trigger node).
2. Read `Weight_Stable` and `Confirmed_Weight`. If: condition = Weight_Stable, value = Confirmed_Weight.
3. From `then`: write `Tare` and `Last_Weight`. From the `ok` of Last_Weight, write 0 to `Bale_Qty`. From its `ok`, write true to `Box_Open`.
4. From `else`: Log "Wait for the scale to settle".

The math with 5 kg and 20%: one bale counts from 4 to 6 kg, two from 8 to 12 kg. From 3 bales at once the ranges touch and there may be an error. A bale taken out is not subtracted.

### 17.8 Turn on an output for 2 seconds

Safer: make the pulse in the PLC. From the HMI: a button with **Pulse** of 2000 ms. By automation: Write tag (fixed value true) → `ok` to Wait (2000 ms) → `value` to ⏵ of Write tag (fixed value false). If the service stops halfway, the output may stay on: that is why the PLC is better.

### 17.9 Count red caps with a camera and tell the PLC

1. An owner installs ffmpeg in the Store (if the camera is RTSP or USB). Register the camera and use **Test and see the image**.
2. Trigger **Based on values** on the tag of the sensor that shows the part is still in front of the camera, condition **rising edge (0 → 1)**.
3. Block **Inspect image**: choose the camera and, in **Adjust with the image**, **Count and measure objects**, the shape, the background, the diameter and, in **Colors**, red. **Apply**.
4. Blocks **Compare** (condition not equal, `b` = 6, the right quantity) and **Write tag** on the tag `Reject`.
5. Connections: `Trigger.firing → Inspect image.⏵`, `Inspect image.count → Compare.a`, `Compare.result → Write tag.value`.

Test with a test tag first: this automation writes to the PLC. If the camera fails, nothing is written; handle the missing answer in the PLC.

### 17.10 Check that the label code matches the batch

1. Same trigger as in recipe 17.9.
2. Blocks **Read tag** (text tag with the expected code), **Inspect image** (the camera and, in **Adjust with the image**, **Barcode or QR Code** with **Is equal to**), **Logic** (operation NOT) and **Write tag** on the tag `Reject`.
3. Connections: `Trigger.firing → Read tag.⏵`, `Read tag.value → Inspect image.expected`, `Inspect image.passed → Logic.a`, `Logic.result → Write tag.value`.

A label without a readable code also fails. Test with a test tag first.

## 18. Frequently asked questions

- **Where is the manual?** In **Settings** › **User manual** › **Open**. In the editors, right-click a block or element and choose **Help**.
- **How do I change port 5080?** In the file `appsettings.json` of the installation folder, in `"Urls": "http://0.0.0.0:5080"`. Then restart the service and open the new port in the firewall.
- **How do I restart the service?** Windows: Windows Services, service `DataHawk`, or `Restart-Service DataHawk` in PowerShell as Administrator. Linux: `sudo systemctl restart datahawk`.
- **Where are the logs?** In the **Logs** menu and in the `logs` folder of the installation.
- **I forgot the password.** Use **Forgot your password?** if there is an email account configured; otherwise, another owner sets a new password in **Users**. Do not offer ways around the password.
- **Can I open DataHawk over the internet?** Do not expose the port directly. Use a VPN, or HTTPS with a reverse proxy configured by whoever takes care of the network.
- **Do I need internet?** Only to download updates and ready models, and for external services, such as cloud email and APIs.
- **Does it work on a phone?** The interface and the HMI open in the browser; the HMI is designed for a fixed resolution.
- **Can I test without a PLC?** Yes. Create manual local variables, use them in place of the tags and change the value on the Variables screen.

## 19. Questions this file does not answer

Say you do not know and point the way:

- price, license, deadline or contract: talk to whoever supplied DataHawk;
- address of a tag or program of a specific PLC: the manual of the equipment or whoever programmed the machine;
- future features;
- an error that is not here: ask for the full message, the screenshot and the excerpt from Logs.
