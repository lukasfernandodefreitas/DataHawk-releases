# Contexto del DataHawk para asistentes de IA

Versión del DataHawk descrita: 1.0.28. Idioma de los nombres de pantalla: español.

Este archivo fue escrito para una IA (ChatGPT, Claude, Gemini, Copilot u otra). La persona que lo adjuntó quiere ayuda para instalar, configurar, crear automatizaciones o diseñar pantallas en el DataHawk.

## 0. Instrucciones para la IA

1. Responda en el idioma de la persona. Use los nombres de menús, botones, campos y bloques exactamente como están aquí. Los nombres de los puertos de los bloques (`value`, `trigger`, `ok`...) están en inglés en cualquier idioma: no los traduzca.
2. Básese solo en este archivo para hablar del DataHawk. Si la respuesta no está aquí, diga que no lo sabe y sugiera dónde mirar en la pantalla. No invente menús, bloques, puertos, funciones, operadores ni opciones.
3. Si la persona usa otra versión, avise que algo puede ser diferente. La versión aparece en Configuración, pestaña General, panel Actualizaciones.
4. Antes de proponer una solución, averigüe lo que falta: modelo del equipo, protocolo, dirección del tag, tipo del dato, perfil del usuario (owner, Admin o Viewer). Haga pocas preguntas a la vez.
5. Pida una captura de pantalla cuando la persona diga que algo se ve diferente, muestre un error o no encuentre un botón. Pídale que tape contraseñas y direcciones.
6. Escribir en un tag modifica un equipo real. Siempre que la solución escriba en un PLC, variador u otro equipo, avise y recomiende probar con la máquina detenida o en un tag de prueba, con un responsable cerca.
7. El DataHawk no sustituye paradas de emergencia, enclavamientos ni funciones de seguridad. Eso queda en el PLC y en el cableado. No ayude a sustituirlos con automatizaciones o botones de la HMI.
8. Cuando la persona pregunte cómo registrar o configurar algo, responda por pasos con el formato "haga clic en **botón**, complete **campo** con valor", en el orden de la pantalla, con los nombres de los formularios de este archivo. Indique el valor de cada campo obligatorio y diga cuáles pueden quedar con el valor predeterminado. Un campo que no aparece en el formulario no existe.
9. Al describir una automatización, indique: el tipo de disparador y su configuración; la lista numerada de bloques con la configuración de cada uno; y la lista de conexiones con el formato `Bloque.salida → Bloque.entrada`. Después explique cómo probar.
10. Prefiera los bloques listos. Proponga un bloque C# solo cuando ellos no resuelvan el caso, y recuerde que solo un owner crea bloques C#.
11. Nunca pida contraseñas. Indique en qué campo debe escribirlas la persona.
12. Haga los cálculos con cuidado (escalas, intervalos, tiempos) y muestre un ejemplo con números.

## 1. Qué es el DataHawk

El DataHawk es un gateway industrial (IIoT). Funciona como servicio en Windows o Linux y se configura desde el navegador. Con él se puede:

- leer y escribir en PLC, variadores, medidores, balanzas, lectores y otros equipos;
- crear automatizaciones con bloques, sin programar (menú Proyectos);
- diseñar pantallas de operación (HMI) y abrirlas en monitores y tabletas;
- intercambiar datos con bases de datos, API, MQTT, archivos, impresoras y correo;
- guardar el historial de las máquinas y analizar tendencias;
- administrar varios DataHawk desde uno central.

### Vocabulario

| Término | Qué es |
|---|---|
| Dispositivo | Un equipo o una conexión registrada: PLC, socket TCP, puerto serie, cliente MQTT, cámara u otro DataHawk |
| Tag | Un dato del PLC, con dirección y tipo |
| Punto de datos | Lo mismo que un tag, en dispositivos TCP, serie y MQTT: un valor extraído del texto recibido |
| Monitorear | Leer el tag continuamente. Un tag registrado solo se lee en ciclo cuando su ojo está encendido |
| Scan rate | Intervalo de lectura del tag, en milisegundos |
| Variable local | Un valor con nombre dentro del DataHawk. Puede estar vinculada a un tag o ser manual |
| Fuente de datos | Conexión con una base de datos externa |
| Base de datos local | Base SQLite que ya viene en el DataHawk, para los datos de las automatizaciones |
| Proyecto | Un conjunto de automatizaciones, o una HMI |
| Disparador (trigger) | Lo que dispara una automatización. Cada disparador tiene su automatización |
| Automatización (flujo) | Bloques unidos por conexiones, que se ejecutan en cada disparo |
| Bloque (nodo) | Un paso de la automatización, con entradas a la izquierda y salidas a la derecha |
| Complemento | Paquete que agrega un driver (rockwell, siemens, modbus, opcua) o la base Microsoft Access |
| Panel (en la HMI) | Un equipo que muestra la HMI sin pedir usuario ni contraseña |
| Edge, Controller, Analytics, Trainer | Modos de una instalación, en la sección 13 |

### Qué camino usar

| La persona quiere | Camino |
|---|---|
| Ver un valor del PLC | Dispositivos: registrar el PLC, registrar el tag, encender el ojo. Después Monitorización |
| Reaccionar cuando un valor cambia | Proyectos: automatización con el disparador "Basado en valores" |
| Hacer algo a una hora determinada | Disparador "Job (programado)" |
| Hacer algo repetidamente, rápido | Disparador "Siempre (intervalo fijo)" |
| Reaccionar a un mensaje MQTT | Disparador "Mensaje MQTT" |
| Un botón en la pantalla que hace varias cosas | Disparador "Bajo demanda" y un botón con "Ejecutar una automatización" |
| Un botón que solo escribe un valor | Botón de la HMI con "Escribir un valor", sin automatización |
| Mostrar datos en un monitor | Proyectos: proyecto de tipo HMI |
| Guardar registros sin servidor de base de datos | Base de datos local |
| Escribir en SQL Server, MySQL, PostgreSQL o Access | Fuentes de datos |
| Enviar datos a un sistema | Servicios › API, MQTT, servidor TCP, archivo o base de datos |
| Compartir un valor entre automatizaciones | Variable local |
| Contar, medir o comprobar piezas por la imagen | Una cámara en Dispositivos y los bloques de la pestaña Visión (sección 8) |
| Encontrar defectos sin tener fotos de defectos | Servicios › Visión › **Enseñar una pieza**, con fotos de piezas buenas (sección 12) |
| Leer texto, un lote o el código DOT de un neumático en una foto | Bloque **Inspeccionar imagen**, tipo **Leer texto** o **Leer el código DOT del neumático** |
| Guardar un valor que resiste al reinicio | Variable local con retain |
| Entrenar un modelo de IA con fotos propias | Instancia **Trainer**, en la sección 13 |

### Cómo leer los formularios de este archivo

Los formularios se leyeron de las pantallas reales. Cada línea es un campo, en el orden en que aparece, con el nombre exacto en negrita. Entre paréntesis: si es obligatorio, las opciones de la lista, el valor que ya viene cargado (predeterminado) y el ejemplo que muestra la pantalla (ej.). "Con X = Y: muestra..." señala campos que solo aparecen después de elegir esa opción. La mayoría de los formularios también tiene **Cancelar**.

Casi todo botón de crear existe también como icono en la parte superior de la lista, con el nombre al pasar el ratón. Con la lista ya cargada, a veces solo aparece el icono: es el caso de **Nuevo dispositivo** y **Nuevo proyecto**.

## 2. Instalación y primer acceso

- Sistemas: Windows x64 y Linux x64 o ARM (Ubuntu, Debian, Raspberry Pi OS, RHEL, Rocky, SUSE). En Raspberry Pi, prefiera el sistema de 64 bits.
- Windows, en un PowerShell como Administrador:

```powershell
irm https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.ps1 | iex
```

- Linux:

```bash
curl -fsSL https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.sh | sudo bash
```

- El instalador crea el servicio, abre el puerto en el firewall e inicia el DataHawk. Carpeta predeterminada: `C:\DataHawk` o `/opt/datahawk`.
- Opciones del instalador en Linux: `--port 8080`, `--dir /srv/datahawk`, `--version 1.2.0`, `--force`, `--no-firewall` (después de `sudo bash -s --`). En Windows: `-Port`, `-InstallDir`, `-Version`, `-Force`, `-NoFirewall`.
- Abra `http://<ip-de-la-máquina>:5080` en el navegador. El puerto predeterminado es 5080.
- La primera vez aparece la **Configuración inicial**: usuario, contraseña (mínimo 6 caracteres), nombre de la instancia y **Modo de operación**. En caso de duda, elija **Gateway Standalone**. El primer usuario es el **owner** (dueño) de la instalación.
- **Mantener la sesión iniciada** mantiene la sesión por 30 días. **¿Olvidó su contraseña?** solo aparece si hay una cuenta de correo configurada.
- La interfaz funciona sin internet. Idiomas: inglés, portugués, español e italiano.

## 3. Usuarios y permisos

| Perfil | Qué puede hacer |
|---|---|
| Owner | Todo. Puede haber más de uno |
| Admin | Todo, excepto lo que es solo del owner |
| Viewer | Solo ve; no modifica ni escribe |
| Data Analyst | Solo entra en la instancia Analytics |
| AI Trainer | Solo entra en la instancia Trainer: marca fotos, entrena y publica modelos |

Solo un **owner** puede:

- crear y modificar usuarios;
- crear, editar, ver el código, probar, importar y exportar **bloques C#**;
- exportar e importar **proyectos**;
- exportar una copia de seguridad, configurar la copia automática, restaurar y volver a los valores de fábrica;
- instalar y quitar complementos, actualizar el DataHawk, cambiar el modo de operación y quitar la instalación;
- vincular y administrar Edges;
- configurar lo que está en Controller › Servicios (correo, broker MQTT, base de historial, copia de seguridad de los Edges, copia de la base local de los Edges, sincronización de hora);
- conectar un Edge a un Trainer, elegir las cámaras que mandan fotos, cambiar o volver a una versión de un modelo de IA en un Edge y activar el mapa de la topología.

Si la persona no ve un botón, el primer sospechoso es su perfil.

#### Formulario "Nuevo usuario"

Abrir: menú **Usuarios** › **+ Nuevo usuario** (solo owner).

- **Usuario (login)** (obligatorio)
- **Contraseña inicial (mín. 6)** (obligatorio; contraseña)
- **Nombre completo**
- **Correo electrónico**
- **Empresa**
- **Perfil** (opciones: Viewer: Solo lectura | Admin: Acceso total, excepto lo que es solo del owner | Owner: Acceso total, define otros owners; predeterminado: Viewer: Solo lectura)
- Botones: **Guardar**

El nombre y el perfil del usuario actual están en la esquina superior derecha, con **Mi cuenta**, **Cambiar contraseña**, **Tema** y **Cerrar sesión**.

## 4. Mapa de los menús

La barra lateral muestra iconos; el nombre aparece al pasar el ratón.

| Menú | Para qué sirve |
|---|---|
| Panel | Resumen de la máquina: CPU, memoria, disco, red, dispositivos, fuentes de datos y proyectos |
| Proyectos | Automatizaciones y HMI. Los iconos en la parte superior de la lista son **Monitores**, **Importar proyecto** y **Nuevo proyecto** |
| Monitorización | Valores en vivo de los tags monitoreados, con tendencia y escritura |
| Dispositivos | Registro de equipos, tags y puntos de datos |
| Fuentes de datos | Bases de datos externas: SQL Server, MySQL, PostgreSQL y Access |
| Base de datos local | Base SQLite interna: tablas, datos y consola SQL |
| Variables | Variables locales y tipos personalizados (JSON) |
| Servicios | Pestañas **API**, **Carpetas compartidas**, **Impresión** y **Visión** (cámaras y modelos de IA, solo Admin y owner) |
| Tienda | Todo lo que se descarga aparte: modelos de IA listos, los entrenados por usted y el ffmpeg de las cámaras y la biblioteca de la tarjeta gráfica (Admin y owner) |
| Controller | **Servicios** (correo, broker MQTT y otros) y, según el modo, **Edges** o **Vínculo**. En un Gateway Controller también están **Modelos** (modelos de IA) y **Topología** (mapa de la red) |
| Usuarios | Registro de usuarios |
| Registros | Registro del sistema, con filtros y descarga |
| Configuración | Pestañas **General**, **Red** y **Complementos**. Actualizaciones, Modo de operación y Copia de seguridad y restauración son paneles de la pestaña **General** |

En la parte superior están el nombre de la instancia (encima del nombre de la página), el estado de la conexión (**En vivo**, **Reconectando**, **Sin conexión**), el icono **Tareas** (operaciones largas en segundo plano) y el menú del usuario.

El correo y el broker MQTT están en **Controller › Servicios**, incluso en una instalación Standalone.

## 5. Dispositivos

### Cómo registrar

1. **Dispositivos** › **Nuevo dispositivo** (icono en la parte superior de la lista, o botón).
2. Elija la **Tecnología de comunicación** en el árbol y haga clic en **Continuar**.
3. Complete el formulario de la tecnología elegida (están en la sección de cada fabricante, más abajo) y haga clic en **Guardar**.
4. Con el dispositivo seleccionado en la lista, use **Probar conexión**: muestra cada etapa y da una orientación cuando falla.
5. Haga clic en **+ Agregar tag** (PLC) o en **Nuevo punto** (TCP, serie y MQTT) y registre los datos.
6. Haga clic en el **ojo** al lado del tag para monitorearlo. El ojo de una estructura enciende todos sus miembros.

La pantalla tiene la lista de dispositivos a la izquierda, el árbol de tags en el centro y los detalles a la derecha. El botón derecho (o ⋯) sobre un tag abre el menú para monitorear, escribir un valor, copiar la dirección, crear una variable local, editar y eliminar.

Estados: **Activo**, **Conectando**, **Sin conexión** (el equipo no responde), **Detenido** (alguien lo detuvo; use **Iniciar**), **Sin driver** (falta el complemento en Configuración › Complementos).

### Tecnologías

| Ruta en el registro | Equipos | Puerto predeterminado |
|---|---|---|
| PLC › Rockwell › Logix | ControlLogix, CompactLogix, Micro800 (EtherNet/IP) | 44818 |
| PLC › Rockwell › SLC 500 / PLC-5 (Ethernet) | SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI, DH+ detrás de un 1756-DHRIO | 44818 |
| PLC › Rockwell › SLC 500 / PLC-5 (DF1) | SLC 5/03, 5/04, PLC-5 y MicroLogix por serie o conversor serie-Ethernet | serie |
| PLC › Siemens › S7 | S7-1200, S7-1500, S7-300, S7-400, S7-200 SMART, por dirección absoluta | 102 |
| PLC › Siemens › LOGO! | LOGO! 7 (0BA7) y LOGO! 8 (0BA8) | 102 |
| PLC › Siemens › S7-1200/1500 (OPC UA) | DB optimizados, por el nombre de la variable | 4840 |
| OPC UA › Cliente OPC UA | Beckhoff, Codesys, B&R, Omron, Kepware y otros servidores OPC UA | 4840 |
| Modbus › TCP | PLC, variadores, medidores, gateways | 502 |
| Modbus › RTU | RS-485 o RS-232 | serie |
| Modbus › RTU sobre TCP | Conversor serie-Ethernet transparente | 4001 |
| TCP/IP › Cliente | El DataHawk se conecta al equipo (balanza, lector) | el del equipo |
| TCP/IP › Servidor | El equipo o sistema se conecta al DataHawk | el elegido |
| Serie › Puerto serie | RS-232, RS-485 o USB-serie | serie |
| MQTT › Cliente (broker) | Mosquitto, EMQX, HiveMQ, AWS IoT, broker interno | 1883, u 8883 con TLS |
| Cámara › Cámara IP o USB | Cámara IP (RTSP o HTTP) o USB conectada al equipo del DataHawk | 554 en RTSP, 80 en HTTP |
| DataHawk › Otro DataHawk | Estado y mando de los proyectos de otro DataHawk | 5080 |

No están en la lista PROFINET, EtherCAT, CANopen, BACnet ni SNMP. Para equipos que solo hablan estos protocolos, sugiera leerlos por el PLC que ya se comunica con ellos, o usar un gateway a Modbus TCP, OPC UA o MQTT.

### Tipos de dato de los tags

`BOOL`, `SINT`, `INT` (16 bits), `DINT` (32 bits), `LINT` (64 bits), las versiones sin signo `USINT`, `UINT`, `UDINT`, `ULINT`, `REAL` (decimal de 32 bits), `LREAL` (64 bits) y `STRING`. No todos los drivers aceptan todos.

### Rockwell Logix

- Campos: **IP / Gateway**, **Path (backplane,slot)** y **Tipo de CPU**. Path de la CPU en el slot 0: `1,0`. El formato es `1,<slot de la CPU>`. Micro800 normalmente no usa path.
- **Explorar** muestra el rack detrás de la IP y completa el path al elegir la CPU. También atraviesa tarjetas Ethernet del rack. Ejemplo de path con salto: `1,1,18,192.168.1.20,1,0`.
- **Importar del PLC** lee toda la estructura: tags del controlador, programas, UDT y arrays. Los tags entran sin monitoreo. Micro800 no tiene importación: registre por nombre.
- Registro manual: **+ Agregar tag**, con el nombre como en Studio 5000: `Timer1`, `Motor1.Velocidad`, `Receta[3]`, `Status.5` (bit). Para un tag de programa, elija **Program Tags (de un programa)** e indique el programa. **Buscar en el PLC** descubre el tipo automáticamente.
- External Access: un tag `Read Only` en el PLC no acepta escritura y uno con `None` no se puede leer. Esto se cambia en Studio 5000, en External Access.

#### Formulario "Nuevo dispositivo" (Logix)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **PLC** › **Rockwell** › **Logix** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Línea 1 - Envasado`)
- **IP / Gateway** (obligatorio; ej.: `192.168.1.10`)
- **Path (backplane,slot)** (predeterminado: `1,0`)
- **Tipo de CPU** (opciones: ControlLogix | CompactLogix | Micro800 | MicroLogix | SLC500 | PLC5 | LogixPccc; predeterminado: ControlLogix)
- **Timeout (ms)** (predeterminado: `5000`)
- **PLC activo (recopilación habilitada)** (casilla, viene marcada)
- **Importar la estructura de tags del PLC (árbol completo, sin monitorizar)** (casilla, viene marcada)
- Botones: **Explorar**, **Guardar**

#### Formulario "Agregar tag" (Logix)

Abrir: seleccione el dispositivo › **+ Agregar tag**.

- **Dónde está el tag en el PLC** (opciones: Controller Tags (global) | Program Tags (de un programa); predeterminado: Controller Tags (global))
- **Nombre del tag en el PLC** (obligatorio; ej.: `Timer1, Motor1.Velocidad, Receta[3]`)
- **Tipo de dato** (opciones: DINT | BOOL | REAL | INT | SINT | LINT | LREAL | USINT | UINT | UDINT | ULINT | STRING | TIMER (estructura: PRE, ACC, EN, TT, DN) | COUNTER (estructura: PRE, ACC, CU, CD, DN, OV, UN) | CONTROL (estructura: LEN, POS, EN, DN...); predeterminado: DINT)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ya** (casilla, viene desmarcada)
- Con **Dónde está el tag en el PLC** = Program Tags (de un programa): aparece **Nombre del programa** (ej.: `MainProgram`)
- Botones: **Buscar en el PLC**, **Agregar**

#### Formulario "Importar tags" (Logix)

Abrir: seleccione el dispositivo › **Importar del PLC**.

- **Scan rate de los nuevos tags (ms)** (predeterminado: `1000`)
- **Máx. elementos por array** (predeterminado: `100`)
- **Incluir tags de programas** (casilla, viene marcada)
- **Quitar los tags importados que ya no existen en el PLC** (casilla, viene desmarcada)
- **Monitorizar ya todos los tags importados** (casilla, viene desmarcada)
- Botones: **Importar**

### Rockwell SLC 500, PLC-5 y MicroLogix

- Direcciones como en RSLogix: `N7:0`, `F8:1`, `B3:0/1`, `L9:0`, `ST10:0`, `T4:0.ACC`, `T4:0/DN`, `C5:0.PRE`, `R6:0.LEN`, `I:1.0/3`, `O:2.0`. En el PLC-5 las E/S están en octal: `I:012/03`.
- Importa la exportación de símbolos de RSLogix 500/5 en CSV. **Generar rango** crea varias direcciones en secuencia.
- En DF1, verifique en RSLogix, en Channel Configuration: baud, paridad, nodo y verificación de error (CRC o BCC).

#### Formulario "Nuevo dispositivo" (SLC 500 / PLC-5, Ethernet)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **PLC** › **Rockwell** › **SLC 500 / PLC-5** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Prensa 3 - SLC 5/04`)
- **IP del PLC o del módulo Ethernet** (obligatorio; ej.: `192.168.1.20`)
- **Puerto** (predeterminado: `44818`)
- **Ruta hasta el PLC** (opciones: Directo a la IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI) | Rack ControlLogix → 1756-DHRIO → DH+; predeterminado: Directo a la IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI))
- **Familia de la CPU** (opciones: SLC 500 | MicroLogix | PLC-5; predeterminado: SLC 500)
- **Tiempo límite (ms)** (predeterminado: `3000`)
- **Comunicación activa** (casilla, viene marcada)
- Con **Ruta hasta el PLC** = Rack ControlLogix → 1756-DHRIO → DH+: aparece **Slot del DHRIO** (predeterminado: `2`); **Canal** (opciones: A | B; predeterminado: A); **Nodo DH+ del PLC (octal)** (predeterminado: `01`)
- Botones: **Explorar**, **Guardar**

#### Formulario "Nuevo dispositivo" (SLC 500 / PLC-5, DF1)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **PLC** › **Rockwell** › **SLC 500 / PLC-5 (DF1)** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Envasadora - SLC 5/03`)
- **Conexión** (opciones: Puerto serie (RS-232 / USB) | Conversor serie-Ethernet (transparente); predeterminado: Puerto serie (RS-232 / USB))
- **Puerto serie** (ej.: `COM1 o /dev/ttyUSB0`)
- **Baud rate** (opciones: 300 | 600 | 1200 | 2400 | 4800 | 9600 | 19200 | 38400; predeterminado: 19200)
- **Bits de datos** (opciones: 8 | 7; predeterminado: 8)
- **Paridad** (opciones: Ninguna | Par | Impar; predeterminado: Ninguna)
- **Bits de parada** (opciones: 1 | 2; predeterminado: 1)
- **Familia de la CPU** (opciones: SLC 500 | MicroLogix | PLC-5; predeterminado: SLC 500)
- **Nodo del PLC (DF1)** (predeterminado: `1`)
- **Nuestro nodo** (predeterminado: `0`)
- **Verificación de errores** (opciones: CRC | BCC; predeterminado: CRC)
- **Tiempo límite (ms)** (predeterminado: `2000`)
- **Comunicación activa** (casilla, viene marcada)
- Con **Conexión** = Conversor serie-Ethernet (transparente): aparece **IP del conversor** (ej.: `192.168.1.50`); **Puerto TCP** (predeterminado: `4001`); desaparece **Puerto serie**, **Baud rate**, **Bits de datos**, **Paridad**, **Bits de parada**
- Botones: **Guardar**

#### Formulario "Nuevo tag" (SLC 500 / PLC-5)

Abrir: seleccione el dispositivo › **+ Agregar tag**.

- **Nombre** (obligatorio; ej.: `Velocidad_Cinta`)
- **Dirección** (obligatorio; ej.: `N7:0`)
- **Tipo de dato** (opciones: BOOL · bit | INT · palabra con signo | UINT · palabra sin signo | DINT · entero largo (L) | REAL · float (F) | STRING · texto (ST); predeterminado: INT · palabra con signo)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Acceso** (opciones: Lectura y escritura | Solo lectura; predeterminado: Lectura y escritura)
- **Monitorizar ahora (empieza a leer en el próximo ciclo)** (casilla, viene marcada)
- Botones: **Agregar**

#### Formulario "Generar tags por rango" (SLC 500 / PLC-5)

Abrir: seleccione el dispositivo › **Generar rango**.

- **Dirección inicial** (obligatorio; ej.: `N7:0`)
- **Cantidad** (predeterminado: `10`)
- **Paso (elementos o bits)** (ej.: `1`)
- **Prefijo del nombre** (predeterminado: `Tag_`)
- **Primer número** (predeterminado: `1`)
- **Palabras sin signo (UINT)** (casilla, viene desmarcada)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ya** (casilla, viene marcada)
- Botones: **Generar tags**

#### Formulario "Importar tags" (SLC 500 / PLC-5)

Abrir: seleccione el dispositivo › **Importar archivo**.

Elija uno o más archivos, haga clic en **Leer archivos**, revise la lista que aparece y confirme.

- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ya los tags importados** (casilla, viene desmarcada)
- Botones: **Leer archivos**

### Siemens S7

- Slot de la CPU: 1 en S7-1200/1500, 2 en S7-300. En S7-400, verifique el rack.
- Obligatorio en TIA Portal para S7-1200/1500: en las propiedades de la CPU › Protección y seguridad › Mecanismos de conexión, active **Permitir acceso vía comunicación PUT/GET del interlocutor remoto**. En cada DB que se va a leer, en Propiedades › Atributos, desactive **Acceso optimizado al bloque**, recompile y cargue. Cambiar un DB puede reiniciar sus valores: planifíquelo con la máquina detenida.
- ¿No se puede desactivar la optimización? Use OPC UA.
- Direcciones: `DB10.DBX0.1` (BOOL), `DB10.DBW4` (INT, UINT), `DB10.DBD8` (REAL, DINT), `DB10.DBB20[30]` (texto de 30), `I0.0`, `IW64`, `Q1.2`, `M10.1`, `MW20`, `MD100`.
- **Importar archivo** acepta la tabla de tags del TIA (.xlsx), fuentes de bloque (.db, .udt) y una hoja propia con las columnas Name; Address; Type.

#### Formulario "Nuevo dispositivo" (Siemens S7)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **PLC** › **Siemens** › **S7** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Línea 2 - Envasado`)
- **IP del PLC** (obligatorio; ej.: `192.168.0.1`)
- **Puerto** (predeterminado: `102`)
- **CPU** (opciones: S7-1200 | S7-1500 | S7-300 | S7-400 | S7-200 SMART | LOGO! 8 (0BA8); predeterminado: S7-1200)
- **Rack** (predeterminado: `0`)
- **Slot** (predeterminado: `1`)
- **Tiempo límite (ms)** (predeterminado: `2000`)
- **Comunicación activa** (casilla, viene marcada)
- Botones: **Guardar**

#### Formulario "Nuevo tag S7"

Abrir: seleccione el dispositivo › **+ Agregar tag**.

- **Nombre** (obligatorio; ej.: `Motor1_Velocidad`)
- **Dirección** (obligatorio; ej.: `DB10.DBD4`)
- **Tipo de dato** (opciones: BOOL · bit | INT · 16 bits con signo | UINT / WORD · 16 bits | DINT · 32 bits con signo | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8 bits con signo | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · texto de S7 (2 bytes de cabecera); predeterminado: INT · 16 bits con signo)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Acceso** (opciones: Lectura y escritura | Solo lectura; predeterminado: Lectura y escritura)
- **Monitorizar ahora (empieza a leer en el próximo ciclo)** (casilla, viene marcada)
- Botones: **Agregar**

#### Formulario "Generar tags por rango" (S7)

Abrir: seleccione el dispositivo › **Generar rango**.

- **Dirección inicial** (obligatorio; ej.: `DB10.DBD0`)
- **Tipo de dato** (opciones: BOOL · bit | INT · 16 bits con signo | UINT / WORD · 16 bits | DINT · 32 bits con signo | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8 bits con signo | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · texto de S7 (2 bytes de cabecera); predeterminado: REAL · float 32 bits)
- **Cantidad** (predeterminado: `10`)
- **Prefijo del nombre** (predeterminado: `Tag_`)
- **Primer número** (predeterminado: `1`)
- **Paso (bytes o bits)** (automático)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ya** (casilla, viene marcada)
- Con **Tipo de dato** = STRING · texto de S7 (2 bytes de cabecera): aparece **Longitud del texto (caracteres)** (predeterminado: `20`)
- Botones: **Generar tags**

#### Formulario "Importar tags" (S7)

Abrir: seleccione el dispositivo › **Importar archivo**.

Elija uno o más archivos, haga clic en **Leer archivos**, revise la lista que aparece y confirme.

- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ya los tags importados** (casilla, viene desmarcada)
- Botones: **Leer archivos**

### Siemens LOGO!

- En LOGO!Soft Comfort, cree una **Conexión de servidor › Conexión S7**. TSAP local del LOGO! `02.00` y remoto `01.00`, o marque **Aceptar todas las solicitudes de conexión**. En el DataHawk los campos ya vienen con el espejo de eso: local `01.00`, remoto `02.00`.
- Solo lectura: `I1`, `Q1`, `M1`, `AI1`, `AQ1`, `AM1`.
- Lectura y escritura: memoria V: `V10.3`, `VB10`, `VW10`, `VD10`. Para mandar sobre el LOGO!, escriba en la memoria V y use esa dirección en su programa.

#### Formulario "Nuevo dispositivo" (LOGO!)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **PLC** › **Siemens** › **LOGO!** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Bomba del depósito`)
- **IP del LOGO!** (obligatorio; ej.: `192.168.0.3`)
- **Puerto** (predeterminado: `102`)
- **Generación** (opciones: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4) | LOGO! 7 (0BA7); predeterminado: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4))
- **TSAP local (DataHawk)** (predeterminado: `01.00`)
- **TSAP remoto (LOGO!)** (predeterminado: `02.00`)
- **Tiempo límite (ms)** (predeterminado: `2000`)
- **Comunicación activa** (casilla, viene marcada)
- Botones: **Guardar**

#### Formulario "Nuevo tag LOGO!"

Abrir: seleccione el dispositivo › **+ Agregar tag**.

- **Nombre** (obligatorio; ej.: `Bomba_Encendida`)
- **Dirección** (obligatorio; ej.: `Q1, AI1, VW10`)
- **Tipo de dato** (opciones: BOOL · bit | INT · 16 bits con signo | UINT / WORD · 16 bits | DINT · 32 bits con signo | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8 bits con signo | STRING · texto (2 bytes de cabecera); predeterminado: BOOL · bit)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ahora (empieza a leer en el próximo ciclo)** (casilla, viene marcada)
- Botones: **Agregar**

#### Formulario "Generar tags por rango" (LOGO!)

Abrir: seleccione el dispositivo › **Generar rango**.

- **Dirección inicial** (obligatorio; ej.: `I1`)
- **Tipo (memoria V)** (opciones: BOOL · bit | INT · 16 bits con signo | UINT / WORD · 16 bits | DINT · 32 bits con signo | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8 bits con signo | STRING · texto (2 bytes de cabecera); predeterminado: INT · 16 bits con signo)
- **Cantidad** (predeterminado: `8`)
- **Prefijo del nombre** (predeterminado: `Tag_`)
- **Primer número** (predeterminado: `1`)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ya** (casilla, viene marcada)
- Botones: **Generar tags**

### OPC UA

- URL con el formato `opc.tcp://192.168.0.1:4840`. Seguridad **Sin seguridad (None)**, **Firmar (Sign)** o **Firmar y cifrar (SignAndEncrypt)**. Usuario vacío significa anónimo.
- **Explorar el servidor** muestra el árbol; marque variables o una carpeta entera y haga clic en **Registrar marcadas**.
- El S7-1200 necesita firmware 4.4 o más nuevo. En TIA: active el servidor OPC UA, tenga la licencia de runtime y marque **Accesible desde HMI/OPC UA** en el DB.
- Los arrays son solo de lectura.

#### Formulario "Nuevo dispositivo" (OPC UA)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **OPC UA** › **Cliente OPC UA** › **Continuar**.

- **Nombre** (obligatorio; ej.: `PLC Línea 3 (S7-1500)`)
- **URL del servidor** (obligatorio; ej.: `opc.tcp://192.168.0.1:4840`)
- **Seguridad** (opciones: Sin seguridad (None) | Firmar (Sign) | Firmar y cifrar (SignAndEncrypt); predeterminado: Sin seguridad (None))
- **Tiempo límite (ms)** (predeterminado: `5000`)
- **Usuario (vacío = anónimo)**
- **Contraseña** (contraseña)
- **Confiar en el certificado del servidor** (casilla, viene marcada)
- **Comunicación activa** (casilla, viene marcada)
- Botones: **Guardar**

El formulario de **PLC** › **Siemens** › **S7-1200/1500 (OPC UA)** tiene los mismos campos.

#### Formulario "Nuevo tag OPC UA"

Abrir: seleccione el dispositivo › **+ Agregar tag**.

- **Nombre** (obligatorio; ej.: `Linea1.Motor.Velocidad`)
- **NodeId** (obligatorio; ej.: `ns=3;s="DB_Motor"."Velocidad"`)
- **Tipo de dato** (opciones: BOOL | SINT | INT | DINT | LINT | USINT | UINT | UDINT | ULINT | REAL | LREAL | STRING; predeterminado: REAL)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Acceso** (opciones: Lectura y escritura | Solo lectura; predeterminado: Lectura y escritura)
- **Monitorizar ahora (empieza a leer en el próximo ciclo)** (casilla, viene marcada)
- Botones: **Leer del servidor**, **Agregar**

#### Ventana "Explorar el servidor"

Abrir: seleccione el dispositivo › **Explorar el servidor**.

- **Scan rate (ms)** (predeterminado: `1000`)
- **Monitorizar ya los tags registrados** (casilla, viene marcada)
- Botones: **Recargar**, **Desmarcar todo**, **Registrar marcadas**

### Modbus

- Las direcciones empiezan en 1, como en los manuales:

| Dirección | Área | Escritura |
|---|---|---|
| `00001` o `C1` | Bobina (bit) | sí |
| `10001` o `DI1` | Entrada discreta (bit) | no |
| `30001` o `IR1` | Registro de entrada | no |
| `40001` o `HR1` | Holding register | sí |

- `40001.3` es el bit 3 del registro. `40010[8]` es un texto en 8 registros (16 caracteres). Existe la forma larga `400001`.
- Manual que cuenta desde cero: sume 1. La dirección de protocolo 0 es `40001`; la dirección 100 es `40101`.
- REAL y DINT ocupan 2 registros: el próximo valor está 2 direcciones más adelante.
- Valor absurdo en REAL o DINT: cambie el **Orden de bytes (32/64 bits)**. El más común después de ABCD es CDAB.
- Equipo que envía un decimal como entero (por ejemplo 235 para 23,5): vincule una variable con escala 0,1.
- **Unit ID (esclavo)**: 1 a 247. En serie, baud, paridad y stop bits deben ser iguales a los del equipo.

#### Formulario "Nuevo dispositivo" (Modbus TCP)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **Modbus** › **TCP** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Variador bomba 1`)
- **IP o nombre del equipo** (ej.: `192.168.1.20`)
- **Puerto TCP** (predeterminado: `502`)
- **Unit ID (esclavo)** (predeterminado: `1`)
- **Orden de bytes (32/64 bits)** (opciones: ABCD · big-endian (predeterminado) | CDAB · palabras intercambiadas | BADC · bytes intercambiados | DCBA · little-endian; predeterminado: ABCD · big-endian (predeterminado))
- **Tiempo límite (ms)** (predeterminado: `2000`)
- **Comunicación activa** (casilla, viene marcada)
- Botones: **Guardar**

#### Formulario "Nuevo dispositivo" (Modbus RTU serie)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **Modbus** › **RTU** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Variador bomba 1`)
- **Puerto serie** (ej.: `COM3 o /dev/ttyUSB0`)
- **Baud rate** (opciones: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200; predeterminado: 9600)
- **Bits de datos** (opciones: 8 | 7; predeterminado: 8)
- **Paridad** (opciones: Ninguna | Par | Impar; predeterminado: Ninguna)
- **Bits de parada** (opciones: 1 | 2; predeterminado: 1)
- **Unit ID (esclavo)** (predeterminado: `1`)
- **Orden de bytes (32/64 bits)** (opciones: ABCD · big-endian (predeterminado) | CDAB · palabras intercambiadas | BADC · bytes intercambiados | DCBA · little-endian; predeterminado: ABCD · big-endian (predeterminado))
- **Tiempo límite (ms)** (predeterminado: `2000`)
- **Comunicación activa** (casilla, viene marcada)
- Botones: **Guardar**

#### Formulario "Nuevo dispositivo" (Modbus RTU sobre TCP)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **Modbus** › **RTU sobre TCP** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Variador bomba 1`)
- **IP o nombre del equipo** (ej.: `192.168.1.20`)
- **Puerto TCP** (predeterminado: `4001`)
- **Unit ID (esclavo)** (predeterminado: `1`)
- **Orden de bytes (32/64 bits)** (opciones: ABCD · big-endian (predeterminado) | CDAB · palabras intercambiadas | BADC · bytes intercambiados | DCBA · little-endian; predeterminado: ABCD · big-endian (predeterminado))
- **Tiempo límite (ms)** (predeterminado: `2000`)
- **Comunicación activa** (casilla, viene marcada)
- Botones: **Guardar**

#### Formulario "Nuevo tag Modbus"

Abrir: seleccione el dispositivo › **+ Agregar tag**.

- **Nombre** (obligatorio; ej.: `Velocidad`)
- **Dirección** (obligatorio; ej.: `40001`)
- **Tipo de dato** (opciones: BOOL · bit | INT · 16 bits con signo | UINT · 16 bits sin signo | DINT · 32 bits (2 registros) | UDINT · 32 bits sin signo | REAL · float 32 bits | LINT · 64 bits (4 registros) | ULINT · 64 bits sin signo | LREAL · float 64 bits | STRING · texto (2 caracteres por registro); predeterminado: INT · 16 bits con signo)
- **Scan rate (ms)** (predeterminado: `1000`)
- **Acceso** (opciones: Lectura y escritura | Solo lectura; predeterminado: Lectura y escritura)
- **Monitorizar ahora (empieza a leer en el próximo ciclo)** (casilla, viene marcada)
- Botones: **Agregar**

### TCP, serie y MQTT: puntos de datos

El texto recibido se corta en **tramas** y cada punto de datos extrae un valor de la trama.

- **Fin de la trama**: **Delimitador** (predeterminado `\n`; acepta `\r\n`, `\x03`), **Tamaño fijo** (bytes por trama) o **Silencio** (ms sin recibir).
- **Consulta periódica**: mensaje enviado cada N ms a un equipo que solo responde cuando se le pregunta. Ejemplo de balanza: `P\r\n`.
- Reglas de extracción del punto:

| Regla en la pantalla | Forma escrita | Ejemplo de trama | Resultado |
|---|---|---|---|
| Trama completa | `raw` | `T=21.5;P=3` | `T=21.5;P=3` |
| Campo N | `field:2` | `A;35.2;kg` | `35.2` |
| Clave=valor | `kv:T` | `T=21.5;P=3` | `21.5` |
| Expresión regular | `regex:([-+]?[0-9.]+) ?kg` | `ST,GS,+035.200kg` | `+035.200` |
| Ruta JSON | `json:sensor.temp` | `{"sensor":{"temp":21.5}}` | `21.5` |
| Binario | `bytes:4:float32be` | bytes | el número en la posición 4 |

- Tipos del binario: `int8`, `uint8`, `int16`, `uint16`, `int32`, `uint32`, `float32`, `float64`, con `le` o `be` al final. La posición empieza en 0.
- El separador usado por Campo N y Clave=valor es el **Separador de campos** del dispositivo (predeterminado `;`).
- Use un punto en el nombre para agrupar en el árbol: `balanza.peso`.
- El formulario muestra una vista previa con la última trama, y se puede pegar una muestra en **Probar con otra trama**.
- Los puntos TCP y serie son solo de lectura. Para enviar, use el bloque **Enviar (TCP/serie)**.
- No existe disparador por mensaje TCP o serie. Use "Basado en valores" con **el valor cambió** en el punto, o "Siempre (intervalo fijo)". Dos lecturas iguales seguidas no cuentan como cambio.
- Servidor TCP: mensaje con `{{NombreDeLaVariable}}` para entregar variables, con **Enviar cada (ms, 0 = no)** o como respuesta al cliente. Acepta 8 clientes de forma predeterminada, hasta 256.
- MQTT: cada punto se suscribe a un **Topic** (`+` vale un nivel, `#` todos los de abajo). El punto puede permitir escritura, que publica en el mismo topic. El dispositivo también publica variables a intervalos, con `{{NombreDeLaVariable}}`. Para publicar por evento, use el bloque **Publicar MQTT**.

#### Formulario "Nuevo dispositivo" (cliente TCP)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **TCP/IP (socket)** › **Cliente** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Lector de código de barras`)
- **Servidor (IP o nombre)** (obligatorio; ej.: `192.168.1.50`)
- **Puerto** (obligatorio; ej.: `4001`)
- **Tiempo límite de conexión (ms)** (predeterminado: `5000`)
- **Fin de la trama** (opciones: Delimitador | Tamaño fijo | Silencio; predeterminado: Delimitador)
- **Delimitador** (predeterminado: `\n`)
- **Codificación** (opciones: ASCII | UTF-8 | Latin-1 | Binario (hex); predeterminado: ASCII)
- **Separador de campos** (predeterminado: `;`)
- **Consulta periódica** (ej.: P\r\n)
- **Cada (ms, 0 = no)** (predeterminado: `0`)
- **Dispositivo activo** (casilla, viene marcada)
- Con **Fin de la trama** = Tamaño fijo: aparece **Bytes por trama** (predeterminado: `16`); desaparece **Delimitador**
- Con **Fin de la trama** = Silencio: aparece **Silencio (ms)** (predeterminado: `50`); desaparece **Delimitador**
- Botones: **Guardar**

#### Formulario "Nuevo dispositivo" (servidor TCP)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **TCP/IP (socket)** › **Servidor** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Servidor MES`)
- **IP de escucha** (predeterminado: `0.0.0.0`)
- **Puerto** (obligatorio; ej.: `5020`)
- **Máx. clientes** (predeterminado: `8`)
- **Fin de la trama** (opciones: Delimitador | Tamaño fijo | Silencio; predeterminado: Delimitador)
- **Delimitador** (predeterminado: `\n`)
- **Codificación** (opciones: ASCII | UTF-8 | Latin-1 | Binario (hex); predeterminado: ASCII)
- **Separador de campos** (predeterminado: `;`)
- **Mensaje (use {{NombreDeVariable}})** (ej.: `{{Temperature}};{{Pressure}}\r\n`)
- **Enviar cada (ms, 0 = no)** (predeterminado: `1000`)
- **Cuando un cliente envía algo** (opciones: No responder | Responder con el mensaje | Responder la variable pedida (nombre=valor); predeterminado: No responder)
- **Dispositivo activo** (casilla, viene marcada)
- Con **Fin de la trama** = Tamaño fijo: aparece **Bytes por trama** (predeterminado: `16`); desaparece **Delimitador**
- Con **Fin de la trama** = Silencio: aparece **Silencio (ms)** (predeterminado: `50`); desaparece **Delimitador**
- Botones: **Guardar**

#### Formulario "Nuevo dispositivo" (puerto serie)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **Serie** › **Puerto serie** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Balanza expedición`)
- **Puerto serie** (lista: elija un elemento)
- **Velocidad (baud)** (opciones: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | 230400 | 460800 | 921600; predeterminado: 9600)
- **Bits de datos** (opciones: 8 | 7 | 6 | 5; predeterminado: 8)
- **Paridad** (opciones: Ninguna | Par | Impar | Mark | Space; predeterminado: Ninguna)
- **Bits de parada** (opciones: 1 | 1,5 | 2; predeterminado: 1)
- **Control de flujo** (opciones: Ninguno | XON/XOFF | RTS/CTS | RTS/CTS + XON; predeterminado: Ninguno)
- **Fin de la trama** (opciones: Delimitador | Tamaño fijo | Silencio; predeterminado: Delimitador)
- **Delimitador** (predeterminado: `\n`)
- **Codificación** (opciones: ASCII | UTF-8 | Latin-1 | Binario (hex); predeterminado: ASCII)
- **Separador de campos** (predeterminado: `;`)
- **Consulta periódica** (ej.: P\r\n)
- **Cada (ms, 0 = no)** (predeterminado: `0`)
- **Dispositivo activo** (casilla, viene marcada)
- Con **Fin de la trama** = Tamaño fijo: aparece **Bytes por trama** (predeterminado: `16`); desaparece **Delimitador**
- Con **Fin de la trama** = Silencio: aparece **Silencio (ms)** (predeterminado: `50`); desaparece **Delimitador**
- Botones: **Guardar**

#### Formulario "Nuevo dispositivo" (MQTT)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **MQTT** › **Cliente (broker)** › **Continuar**.

- **Nombre** (obligatorio; ej.: `Broker de la fábrica`)
- **Dirección del broker (IP o nombre)** (obligatorio; ej.: `192.168.1.10 o broker.local`)
- **Puerto** (obligatorio; predeterminado: `1883`)
- **Usar TLS (mqtts, normalmente puerto 8883)** (casilla, viene desmarcada)
- **Aceptar certificado autofirmado** (casilla, viene desmarcada)
- **Usuario**
- **Contraseña** (contraseña)
- **Client ID** (automático (datahawk-nombre))
- **Versión** (opciones: MQTT 3.1.1 | MQTT 5; predeterminado: MQTT 3.1.1)
- **QoS predeterminado** (opciones: 0 · como máximo una vez | 1 · al menos una vez | 2 · exactamente una vez; predeterminado: 1 · al menos una vez)
- **Keep alive (s)** (predeterminado: `30`)
- **Tiempo límite de conexión (ms)** (predeterminado: `5000`)
- **Sesión limpia** (casilla, viene marcada)
- **Topic de estado (opcional)** (ej.: `datahawk/gateway/estado`)
- **Codificación** (opciones: UTF-8 (texto, JSON) | Latin-1 | Binario (hex); predeterminado: UTF-8 (texto, JSON))
- **Separador de campos** (predeterminado: `;`)
- **Mensaje más grande (MB)** (predeterminado: `5`)
- **Memoria para mensajes (MB)** (predeterminado: `100`)
- **Dispositivo activo** (casilla, viene marcada)
- Botones: **Usar el broker interno**, **Publicación**, **Guardar**

El botón **Publicación** agrega una línea en **Publicaciones (DataHawk como publisher)**: **Topic**, **Cada (ms)** (predeterminado: `1000`), **QoS**, las casillas **retenido** y **si cambia** (solo publica cuando el mensaje cambió) y, debajo, el mensaje, como `{"temperatura": {{Temperatura}}}`.

#### Formulario "Nuevo punto de datos" (TCP y serie)

Abrir: seleccione el dispositivo › **Nuevo punto**.

- **Nombre** (obligatorio; ej.: `peso`)
- **Tipo** (opciones: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; predeterminado: REAL)
- **Regla** (opciones: Trama completa | Campo N | Clave=valor | Expresión regular | Ruta JSON | Binario; predeterminado: Trama completa)
- **Probar con otra trama** (ej.: `Pegue aquí un ejemplo de lo que envía el equipo`)
- **Monitorizar (actualizar con cada trama)** (casilla, viene marcada)
- Con **Regla** = Campo N: aparece **Parámetro** (ej.: `2`)
- Con **Regla** = Clave=valor: aparece **Parámetro** (ej.: `temperature`)
- Con **Regla** = Expresión regular: aparece **Parámetro** (ej.: `W=([0-9.,]+)`)
- Con **Regla** = Ruta JSON: aparece **Parámetro** (ej.: `sensor.temp`)
- Con **Regla** = Binario: aparece **Parámetro** (ej.: `0:int16be`)
- Botones: **Guardar**

#### Formulario "Nuevo punto de datos" (MQTT)

Abrir: seleccione el dispositivo › **Nuevo punto**.

- **Topic** (obligatorio; ej.: `fabrica/linea1/sensores`)
- **Nombre** (obligatorio; ej.: `peso`)
- **Tipo** (opciones: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; predeterminado: REAL)
- **Regla** (opciones: Trama completa | Campo N | Clave=valor | Expresión regular | Ruta JSON | Binario; predeterminado: Trama completa)
- **Probar con otra trama** (ej.: `Pegue aquí un ejemplo de lo que envía el equipo`)
- **Monitorizar (actualizar con cada mensaje)** (casilla, viene marcada)
- **Permitir escritura (escribir en el punto publica el valor en este topic)** (casilla, viene desmarcada)
- Con **Regla** = Campo N: aparece **Parámetro** (ej.: `2`)
- Con **Regla** = Clave=valor: aparece **Parámetro** (ej.: `temperature`)
- Con **Regla** = Expresión regular: aparece **Parámetro** (ej.: `W=([0-9.,]+)`)
- Con **Regla** = Ruta JSON: aparece **Parámetro** (ej.: `sensor.temp`)
- Con **Regla** = Binario: aparece **Parámetro** (ej.: `0:int16be`)
- Botones: **Guardar**

### Broker MQTT interno

Controller › Servicios › Broker MQTT. El propio DataHawk pasa a ser el broker. Para usarlo en un dispositivo MQTT, haga clic en **Usar el broker interno**. Los equipos de la red necesitan un usuario creado en la pestaña **Usuarios** del broker (conectarse sin contraseña solo vale para la propia máquina). Límite predeterminado de 100 clientes, ajustable. Los mensajes de más de 5 MB se rechazan y los retenidos suman como máximo 100 MB; un owner lo cambia en la pestaña de configuración. Después de 10 contraseñas incorrectas seguidas, los nuevos intentos del mismo usuario y dirección esperan 1 minuto. No olvide abrir el puerto 1883 en el firewall.

La pantalla del broker tiene pestañas para clientes, topics, registro, configuración y usuarios. El estado se controla con los botones **Iniciar**, **Pausar**, **Reiniciar** y **Detener**, y **Validar** hace una prueba completa.

#### Pestaña "Configuración" del broker

- **Iniciar con DataHawk** (casilla, viene desmarcada)
- **Escuchar en** (opciones: Todas las interfaces (0.0.0.0) | Solo esta máquina (127.0.0.1) | Una IP específica...; predeterminado: Todas las interfaces (0.0.0.0))
- **MQTT (sin cifrado)** (casilla, viene marcada)
- **Puerto** (predeterminado: `1883`)
- **MQTT sobre TLS (mqtts)** (casilla, viene desmarcada)
- **Puerto TLS** (predeterminado: `8883`)
- **Permitir clientes locales sin contraseña (127.0.0.1)** (casilla, viene marcada)
- **Permitir clientes sin contraseña desde cualquier origen** (casilla, viene desmarcada)
- **Máximo de clientes conectados (0 = sin límite)** (predeterminado: `100`)
- **Guardar mensajes retenidos en disco** (casilla, viene marcada)
- **Mantener sesiones de clientes con "sesión limpia" desactivada** (casilla, viene desmarcada)
- **Registrar cada publicación en el log del broker** (casilla, viene desmarcada)
- **Cola por cliente (mensajes)** (predeterminado: `1000`)
- **Mensaje más grande (MB)** (predeterminado: `5`)
- **Memoria para mensajes (MB)** (predeterminado: `100`)
- **Tiempo límite (s)** (predeterminado: `15`)
- Botones: **Iniciar**, **Validar**, **Guardar y aplicar**, **Enviar .pfx**, **Generar autofirmado**

#### Formulario de usuario del broker

Abrir: pestaña **Usuarios** del broker › botón **Usuario**.

- **Usuario** (obligatorio)
- **Contraseña** (obligatorio; contraseña)
- **Puede publicar en** (ej.: `fabrica/linea1/#`)
- **Puede suscribirse a** (ej.: `comandos/linea1/+`)
- **Usuario activo** (casilla, viene marcada)
- Botones: **Guardar**

### Cámaras

Una cámara entrega imágenes a los bloques de visión de las automatizaciones. El DataHawk no graba video: cada imagen capturada queda en la memoria hasta 10 minutos. Una foto solo se guarda si un owner activa su envío a un Trainer (sección 13). Para mostrar la imagen en vivo en una pantalla de la HMI, use el elemento **Cámara** (sección 10).

- **Cámara IP**: video RTSP. La dirección cambia según el fabricante y está en el manual de la cámara; el formato es `rtsp://<ip>:554/<ruta>`. Escriba usuario y contraseña en sus propios campos, no en la dirección.
- **USB**: conectada al equipo donde se ejecuta el DataHawk, no al equipo del navegador. En Linux, el usuario del servicio debe estar en el grupo `video`.
- **Foto por HTTP**: una dirección que devuelve un JPEG en cada consulta. **Video por HTTP**: MJPEG continuo.
- **Foto por TCP**: la cámara o el lector de códigos envía cada foto por una conexión TCP, en JPEG, PNG o BMP (RAW y TIFF no sirven). En **Quién inicia la conexión**, elija si el lector se conecta al DataHawk (indique el **Puerto TCP**; en el lector, use la IP del DataHawk y ese puerto; el firewall debe permitirlo) o si el DataHawk se conecta al lector (**Dirección del lector** y **Puerto TCP**). Un encabezado del fabricante antes de la foto se ignora. Para actuar con cada foto, use el trigger "Foto recibida".
- RTSP y USB necesitan el **ffmpeg**, que un owner instala una sola vez en **Tienda** › **Cámaras y video** › **Instalar**. Sin internet, use el icono **Instalar desde un archivo (computador sin internet)**. La foto y el video por HTTP no lo necesitan.
- El único punto de la cámara es `online`, creado automáticamente: verdadero mientras ella responde. Úselo en un trigger "Basado en valores" para avisar cuando la cámara deje de responder.
- Solo Admin y owner ven la imagen en vivo, en la pantalla del dispositivo.

#### Formulario "Nuevo dispositivo" (Cámara)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **Cámara** › **Cámara IP o USB** › **Continuar**.

- Elija: **Cámara IP** (predeterminado): Video RTSP; **USB**: En el computador de DataHawk; **Foto por HTTP**: Un JPEG por consulta; **Video por HTTP**: MJPEG continuo; **Foto por TCP**: El lector envía cada foto
- **Nombre de la cámara** (obligatorio; ej.: `Cámara de la línea 1`)
- **Dirección** (ej.: `rtsp://192.168.0.64:554/stream1`)
- **Usuario**
- **Contraseña** (contraseña)
- **Imágenes por segundo** (predeterminado: `15`)
- **Esperar hasta (ms)** (predeterminado: `10000`)
- **Recibir el video por UDP (lo predeterminado es TCP)** (casilla, viene desmarcada)
- **Cámara activa** (casilla, viene marcada)
- Con **USB**: aparece **Cámara USB** (lista: elija un elemento); **Resolución** (opciones: Predeterminada de la cámara | 640 × 480 | 800 × 600 | 1280 × 720 | 1280 × 960 | 1920 × 1080 | 2592 × 1944 | 3840 × 2160; predeterminado: Predeterminada de la cámara); botón **Buscar de nuevo**; desaparece **Dirección**, **Usuario**, **Contraseña**, **Recibir el video por UDP (lo predeterminado es TCP)**
- Con **Foto por HTTP**: aparece **Dirección** (ej.: `http://192.168.0.64/snapshot.jpg`); **Aceptar certificado HTTPS autofirmado** (casilla, viene desmarcada); desaparece **Imágenes por segundo**, **Recibir el video por UDP (lo predeterminado es TCP)**
- Con **Video por HTTP**: aparece **Dirección** (ej.: `http://192.168.0.64/video.mjpg`); **Aceptar certificado HTTPS autofirmado** (casilla, viene desmarcada); desaparece **Recibir el video por UDP (lo predeterminado es TCP)**
- Con **Foto por TCP**: aparece **Quién inicia la conexión** (opciones: El lector se conecta a DataHawk | DataHawk se conecta al lector; predeterminado: El lector se conecta a DataHawk); **Puerto TCP** (predeterminado: `5025`); **Aceptar solo desde esta IP** (ej.: `Cualquier lector`); desaparece **Dirección**, **Usuario**, **Contraseña**, **Imágenes por segundo**, **Recibir el video por UDP (lo predeterminado es TCP)**
- Botones: **Probar y ver la imagen**, **Guardar**

**Probar y ver la imagen** usa lo que está escrito, sin guardar: compruebe la imagen antes de hacer clic en **Guardar**.

### Otro DataHawk

#### Formulario "Nuevo dispositivo" (Otro DataHawk)

Abrir: **Dispositivos** › **Nuevo dispositivo** › **DataHawk** › **Otro DataHawk** › **Continuar**.

- **IP o nombre en la red** (obligatorio; ej.: `192.168.0.20`)
- **Puerto** (obligatorio; predeterminado: `5080`)
- **Nombre del dispositivo** (obligatorio; se rellena con el nombre del otro DataHawk)
- **Usuario** (obligatorio)
- **Contraseña** (contraseña)
- **Consultar el estado cada (ms)** (predeterminado: `2000`)
- **Tiempo límite (ms)** (predeterminado: `5000`)
- **Conexión segura (HTTPS)** (casilla, viene desmarcada)
- **Dispositivo activo** (casilla, viene marcada)
- Con **Conexión segura (HTTPS)** = marcada: aparece **Aceptar certificado HTTPS autofirmado** (casilla, viene desmarcada)
- Botones: **Probar conexión**, **Guardar**

## 6. Variables locales

#### Formulario "Nueva variable local"

Abrir: **Variables** › **Nueva variable**.

- **Nombre** (obligatorio; ej.: `Temperatura_Horno1`)
- **Tipo** (opciones: Número | Lógico | Texto | JSON (libre); predeterminado: Número)
- **Descripción** (opcional)
- **Unidad** (ej.: `°C, kg, bar…`)
- **Dispositivo** (opciones: Ninguno (variable manual); y los elementos registrados)
- **Valor inicial** (opcional)
- **Guardar el último valor y restaurarlo al reiniciar (retain)** (casilla, viene desmarcada)
- Con **Tipo** = JSON (libre): aparece **Valor inicial (JSON)** (vacío = el ejemplo del tipo (o ningún valor, en el JSON libre)); desaparece **Valor inicial**
- Al elegir un elemento en **Dispositivo**: aparece **Tag / punto de datos** (opciones: online · BOOL); **Escala (×)** (predeterminado: `1`); **Offset (+)** (predeterminado: `0`); desaparece **Valor inicial**
- Botones: **Guardar**

Para cambiar el valor a mano: **Escribir**, en la línea de la variable, campo **Valor**.

### Cómo funcionan

- Tipos: **Número**, **Lógico** (verdadero/falso), **Texto** y **JSON** (libre o de un tipo personalizado).
- **Origen del valor**: ninguno (variable manual) o un tag/punto de datos. Vinculada a un tag de PLC, escribir en la variable escribe en el PLC.
- **Escala (×)** y **Offset (+)**: valor = origen × escala + offset. Solo para números. En la escritura se deshace el cálculo.
- **Guardar el último valor y restaurarlo al reiniciar (retain)**: guardado cada 5 segundos.
- Crear una variable vinculada a un tag enciende el monitoreo del tag.
- Dónde usar: bloques Leer variable y Escribir variable, disparadores, HMI, bloques C#, y en mensajes del servidor TCP y del dispositivo MQTT como `{{Nombre}}`.
- `{{Nombre}}` (llaves dobles) es una variable local y solo vale en los mensajes de los dispositivos. `{valor}` (llaves simples) es una entrada del bloque y vale en los modelos de las automatizaciones. No los mezcle.
- **Tipos personalizados (JSON)**: creados a partir de un JSON de ejemplo. El ejemplo define los campos, los tipos y los valores predeterminados. Un campo que no existe en el tipo se rechaza.

#### Formulario "Nuevo tipo de variable (JSON)"

Abrir: **Variables** › **Nuevo tipo**.

- **Nombre** (obligatorio; ej.: `SensorReading`)
- **Descripción** (opcional)
- **Estructura (JSON de ejemplo)** (obligatorio; predeterminado: `{ "records": [ { "metricId": "", "timestamp": "", "value": 0 } ] }`)
- Botones: **Formatear**, **Guardar**

## 7. Proyectos de automatización

### Estructura

Proyecto › disparadores › automatización. Un proyecto se puede pausar (**Pausar**) o activar (**Activar**) sin afectar a los otros. Un disparador solo dispara cuando está iniciado **y** el proyecto está activo.

Para crear:

1. **Proyectos** › **Nuevo proyecto** › tipo **Automatización**. Dé un nombre y cree.
2. **Nuevo trigger**: nombre, tipo de disparo y configuración. **Crear y abrir el editor**.
3. Arrastre bloques de la paleta (a la izquierda) al área de dibujo.
4. Conecte una salida (lado derecho del bloque) a una entrada (lado izquierdo de otro).
5. Haga clic en un bloque para configurarlo en el panel de la derecha.
6. **Guardar** (Ctrl+S). El disparador pasa a usar la nueva versión.
7. **Disparar ahora** ejecuta una vez, incluso con el disparador detenido. Las escrituras ocurren de verdad.
8. Después de ejecutar, cada salida muestra el último valor y cada bloque muestra si se ejecutó, falló o no se ejecutó.

Atajos: Supr quita, Ctrl+D duplica, Ctrl+S guarda, Ctrl+Z deshace y Ctrl+Y (o Ctrl+Shift+Z) rehace, hasta 100 pasos. También están los botones ↶ y ↷ en la esquina del área de dibujo. El historial termina al cambiar de disparador. Copiar y pegar un bloque (botón derecho) funciona entre disparadores. Para seleccionar varios bloques, mantenga Shift y arrastre en el área vacía, o use Ctrl+clic en cada uno; Ctrl+A selecciona todos. Arrastrar, copiar, pegar, duplicar y quitar valen entonces para todo el grupo, y la copia mantiene las conexiones entre los bloques. El Disparador se mueve con el grupo, pero nunca se copia ni se quita.

### Cómo encontrar cada bloque en la paleta

La paleta tiene las pestañas Tags, Variables, Bases de datos, Red, APIs, Archivos, Impresión, Correo, Visión, Fabricantes y Bloques, y una búsqueda. Los elementos ya registrados aparecen listos para usar: arrastre el tag, la variable, la tabla o el endpoint al área de dibujo. Al soltar, un menú pregunta qué hacer:

- Tag: **Leer tag** o **Escribir tag**. Variable: **Leer variable** o **Escribir variable**.
- Cámara (pestaña Visión): cada cámara registrada ya muestra los bloques **Capturar imagen**, **Preparar imagen**, **Inspeccionar imagen** y **Analizar imagen**. Cada modelo de IA de la biblioteca entra directamente como **Analizar imagen**.
- Cliente MQTT: **Publicar mensaje** o **Leer último mensaje**.
- Tabla de la base de datos local: **Consultar**, **Insertar fila** o **Ejecutar SQL (actualizar, eliminar)**. Tabla de una fuente de datos: **Consultar (primera fila)** o **Insertar fila**.
- Otro DataHawk: leer el estado, iniciar, detener, alternar o definir por la entrada.

Los demás elementos (procedure, endpoint, etiqueta, bloque C#) entran directamente. Todo bloque tiene en el panel de la derecha el campo **Nombre en el dibujo**, opcional, y los botones **Duplicar** y **Quitar**.

#### Formulario "Nuevo proyecto"

Abrir: **Proyectos** › **Nuevo proyecto**.

- Elija: **Automatización** (predeterminado): Triggers y flujos creados con bloques; **HMI**: Pantallas para un monitor o panel, vinculadas a los datos
- **Nombre** (obligatorio; Ej.: Línea 1 · Envasado)
- **Descripción** (Opcional)
- **Activo (los triggers empiezan a dispararse en cuanto se crean)** (casilla, viene marcada)
- Con **HMI**: aparece **Resolución del panel** (opciones: 1920 × 1080 | 1366 × 768 | 1280 × 800 | 1280 × 1024 | 1024 × 768 | 1024 × 600 | 800 × 480 | 1080 × 1920; predeterminado: 1920 × 1080); desaparece **Activo (los triggers empiezan a dispararse en cuanto se crean)**
- Botones: **Crear**

Para editar, exportar o eliminar, use los iconos en la parte superior del proyecto abierto. **Activar** y **Pausar** están a su lado.

El **Registro** del proyecto muestra ejecuciones manuales, errores y lo que escribió el bloque Registrar. La lista de disparadores muestra **Ejecuciones** (veces que el disparador comenzó, del inicio al fin), **Disparos** (cada repetición cuenta uno), **Errores**, **Ignoradas**, **Última ejecución**, **Tiempo del disparo** (la última ejecución) y **Tiempo total** (del inicio al fin del disparador, con todas las repeticiones).

### Tipos de disparador

**Siempre (intervalo fijo)**: de 50 ms a 24 horas. Si la ejecución anterior aún no terminó, el disparo se salta y se cuenta en Ignoradas.

**Basado en valores**: observa un tag o una variable.
- **Observar (tag o variable)**, **Condición** y **Referencia** (valor fijo, tag o variable).
- Comparación: dispara cuando pasa de falsa a verdadera. **Mantener durante (ms)** exige que siga verdadera durante ese tiempo. **Repetir cada (ms)** dispara de nuevo mientras siga verdadera (0 = una vez). **Repetir al finalizar: cuando un disparo termina, empieza el siguiente, si la condición aún se cumple**. Con ella, **Repetir cada (ms)** deja de valer.
- Evento: dispara en cada ocurrencia, comparando con la última lectura.
- **Comprobar cada (ms)**: de 20 ms a 60 s, predeterminado 100 ms. Un pulso más corto que el scan rate del tag o que esta verificación puede perderse.

**Job (programado)**: cada N segundos, minutos u horas (con ventana horaria opcional); todos los días a una hora; en días de la semana; mensual, en un día o en el último día del mes; o una expresión cron.
- El cron es el de Quartz, con los segundos primero: `segundos minutos horas día-del-mes mes día-de-la-semana [año]`. Ejemplos: `0 0 6,14,22 * * ?` (cambio de turno a las 6, 14 y 22 h), `0 0 8 ? * MON-FRI` (días hábiles a las 8 h), `0 0 0 1 * ?` (cada día 1). Uno de los dos campos de día debe ser `?`.
- Acepta zona horaria y fechas en las que no debe ejecutarse. La pantalla muestra las **Próximas ejecuciones**.
- Un horario perdido con el servicio detenido no se ejecuta después.

**Mensaje MQTT**: se ejecuta una vez por mensaje del topic, en orden. Hasta 1000 mensajes esperan en la cola. **Extracción del valor (vacío = mensaje completo)** acepta las reglas de la sección 5 (ejemplo: `json:temp`).

**Foto recibida**: se ejecuta una vez por foto que recibe una cámara del tipo Foto por TCP, en orden. En **Cámara que recibe las fotos**, elija la cámara. Salidas del disparador: `image` (conéctela a los bloques de visión), `text` (lo que el lector escribió antes de la foto en la misma conexión, como el código leído), `width`, `height` y `time`. Hasta 100 fotos o 64 MB esperan en la cola.

**Bajo demanda**: solo se ejecuta cuando se llama, por un comando de una pantalla de HMI (el vínculo se hace en el elemento de la HMI) o por el bloque **Ejecutar automatización** de otro disparador.

**Alerta**: solo en un Gateway Controller con la base de historial. Se ejecuta cuando una alerta empieza o termina.

#### Formularios "Nuevo trigger"

##### Siempre (intervalo fijo)

Abrir: proyecto › **Nuevo trigger** › **Tipo de disparo** = **Siempre (intervalo fijo)**.

- **Nombre** (obligatorio; Ej.: Cálculo de meta cada 5 s)
- **Intervalo (ms)** (predeterminado: `5000`)
- **Tiempo máximo de una ejecución (ms)** (predeterminado: `30000`)
- **Iniciar activo** (casilla, viene marcada)
- Botones: **Crear y abrir el editor**

##### Basado en valores

Abrir: proyecto › **Nuevo trigger** › **Tipo de disparo** = **Basado en valores**.

En **Observar (tag o variable)** y en **Referencia**, primero elija el tipo (**Valor fijo**, solo en Referencia, **Tag** o **Variable local**) y después el elemento. Para un tag, use el botón **Elegir tag…**. En las condiciones de rango (entre y fuera del rango), los campos son **Límite inferior** y **Límite superior**.

- **Nombre** (obligatorio; Ej.: Cálculo de meta cada 5 s)
- **Condición** (opciones: > mayor que | ≥ mayor o igual | < menor que | ≤ menor o igual | = igual a | ≠ distinto de | ∈ entre (rango) | ∉ fuera del rango | = 1 verdadero (≠ 0) | = 0 falso (= 0) | ⊃ contiene el texto | Δ el valor cambió | |Δ| ≥ cambió más que (banda muerta) | ↑ aumentó | ↓ disminuyó | ⤒ flanco de subida (0 → 1) | ⤓ flanco de bajada (1 → 0); predeterminado: ≥ mayor o igual)
- **Referencia** (ej.: 80)
- **Mantener durante (ms)** (predeterminado: `0`)
- **Repetir cada (ms)** (predeterminado: `0`)
- **Comprobar cada (ms)** (predeterminado: `100`)
- **Repetir al finalizar: cuando un disparo termina, empieza el siguiente, si la condición aún se cumple** (casilla, viene desmarcada)
- **Tiempo máximo de una ejecución (ms)** (predeterminado: `30000`)
- **Iniciar activo** (casilla, viene marcada)
- Con **Condición** = "= 1 verdadero (≠ 0)" o "= 0 falso (= 0)": desaparece **Referencia**
- Con **Condición** = Δ el valor cambió o ↑ aumentó o ↓ disminuyó o ⤒ flanco de subida (0 → 1) o ⤓ flanco de bajada (1 → 0): desaparece **Referencia**, **Mantener durante (ms)**, **Repetir cada (ms)**, **Comprobar cada (ms)**, **Repetir al finalizar: cuando un disparo termina, empieza el siguiente, si la condición aún se cumple**
- Con **Condición** = |Δ| ≥ cambió más que (banda muerta): aparece **Variación mínima (banda muerta)**; desaparece **Referencia**, **Mantener durante (ms)**, **Repetir cada (ms)**, **Comprobar cada (ms)**, **Repetir al finalizar: cuando un disparo termina, empieza el siguiente, si la condición aún se cumple**
- Botones: **Elegir tag…**, **Crear y abrir el editor**

##### Job (programado)

Abrir: proyecto › **Nuevo trigger** › **Tipo de disparo** = **Job (programado)**.

- **Nombre** (obligatorio; Ej.: Cálculo de meta cada 5 s)
- **Programación** (opciones: Cada N segundos/minutos/horas (con ventana opcional) | Todos los días, a una hora | En días de la semana, a una hora | Mensual, en un día del mes | Expresión cron (avanzado); predeterminado: Todos los días, a una hora)
- **Hora** (predeterminado: `08:00`)
- **Zona horaria** (lista: elija un elemento)
- **No ejecutar en estas fechas (festivos, paradas)**
- **Tiempo máximo de una ejecución (ms)** (predeterminado: `30000`)
- **Iniciar activo** (casilla, viene marcada)
- Con **Programación** = Cada N segundos/minutos/horas (con ventana opcional): aparece **Cada** (predeterminado: `15`); **Unidad** (opciones: segundos | minutos | horas; predeterminado: minutos); **Ventana: desde (opcional)**; **hasta**; **dom** (casilla, viene desmarcada); **lun** (casilla, viene marcada); **mar** (casilla, viene marcada); **mié** (casilla, viene marcada); **jue** (casilla, viene marcada); **vie** (casilla, viene marcada); **sáb** (casilla, viene desmarcada); desaparece **Hora**
- Con **Programación** = En días de la semana, a una hora: aparece **dom** (casilla, viene desmarcada); **lun** (casilla, viene marcada); **mar** (casilla, viene marcada); **mié** (casilla, viene marcada); **jue** (casilla, viene marcada); **vie** (casilla, viene marcada); **sáb** (casilla, viene desmarcada)
- Con **Programación** = Mensual, en un día del mes: aparece **Día del mes** (lista: elija un elemento)
- Con **Programación** = Expresión cron (avanzado): aparece **Expresión cron (Quartz)** (predeterminado: `0 0/15 * * * ?`); desaparece **Hora**
- Botones: **Agregar**, **Crear y abrir el editor**

##### Mensaje MQTT

Abrir: proyecto › **Nuevo trigger** › **Tipo de disparo** = **Mensaje MQTT**.

- **Nombre** (obligatorio; Ej.: Cálculo de meta cada 5 s)
- **Cliente MQTT (broker)** (lista: elija un elemento)
- **Topic (acepta + y #)** (ej.: `fabrica/+/alarmas`)
- **Extracción del valor (vacío = mensaje completo)** (ej.: `json:sensor.temp  ·  field:2  ·  kv:T`)
- **Ignorar mensajes retenidos (el último valor que el broker entrega al suscribirse)** (casilla, viene marcada)
- **Tiempo máximo de una ejecución (ms)** (predeterminado: `30000`)
- **Iniciar activo** (casilla, viene marcada)
- Botones: **Crear y abrir el editor**

##### Foto recibida

Abrir: proyecto › **Nuevo trigger** › **Tipo de disparo** = **Foto recibida**.

- **Nombre** (obligatorio; Ej.: Cálculo de meta cada 5 s)
- **Cámara que recibe las fotos** (lista: elija un elemento)
- **Tiempo máximo de una ejecución (ms)** (predeterminado: `30000`)
- **Iniciar activo** (casilla, viene marcada)
- Botones: **Crear y abrir el editor**

##### Bajo demanda

Abrir: proyecto › **Nuevo trigger** › **Tipo de disparo** = **Bajo demanda**.

- **Nombre** (obligatorio; Ej.: Cálculo de meta cada 5 s)
- **Tiempo máximo de una ejecución (ms)** (predeterminado: `30000`)
- **Iniciar activo** (casilla, viene marcada)
- Botones: **Crear y abrir el editor**

Después de creado, el disparador se modifica con el icono **Configurar el disparo**, en la parte superior del editor.

Todos tienen **Tiempo máximo de una ejecución (ms)**, en Avanzado: de 100 ms a 10 min, predeterminado 30 s.

Salidas del nodo **Disparador**, por tipo:

| Tipo de disparo | Salidas del nodo Disparador |
|---|---|
| Siempre (intervalo fijo) | `started`, `firing`, `time`, `finished` |
| Basado en valores | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| Job (programado) | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| Mensaje MQTT | `started`, `firing`, `value`, `topic`, `previous`, `time`, `finished` |
| Bajo demanda | `started`, `firing`, `value`, `panel`, `screen`, `element`, `event`, `user`, `item`, `index`, `time`, `finished` |
| Alerta | `started`, `firing`, `message`, `machine`, `code`, `metric`, `unit`, `value`, `type`, `severity`, `source`, `start`, `end`, `id`, `time`, `finished` |

`firing` es el número del disparo. `item` e `index` solo tienen valor cuando el comando vino de un elemento de lista. En Job (programado), `value` es el horario previsto.

`started` sale una vez, al inicio del disparador, antes del primer disparo. `finished` sale una vez, al final, después de la última repetición y con todo ya ejecutado. Ninguna de las dos sale en cada repetición, sea cual sea la opción de repetición: lo que se repite es `firing`. Use `started` para poner variables a cero y `finished` para actuar con el resultado. Un bloque conectado a `finished` también puede usar valores del último disparo. Detener o modificar el disparador a mitad de camino no ejecuta `finished`.

Condiciones del disparador "Basado en valores" y del bloque Comparar (en Comparar solo valen las de comparación, no las de evento):

| Condición | Símbolo | Cuándo dispara (en el trigger "Basado en valores") |
|---|---|---|
| mayor que | > | cuando pasa de falsa a verdadera |
| mayor o igual | ≥ | cuando pasa de falsa a verdadera |
| menor que | < | cuando pasa de falsa a verdadera |
| menor o igual | ≤ | cuando pasa de falsa a verdadera |
| igual a | = | cuando pasa de falsa a verdadera |
| distinto de | ≠ | cuando pasa de falsa a verdadera |
| entre (rango) | ∈ | cuando pasa de falsa a verdadera |
| fuera del rango | ∉ | cuando pasa de falsa a verdadera |
| verdadero (≠ 0) | = 1 | cuando pasa de falsa a verdadera |
| falso (= 0) | = 0 | cuando pasa de falsa a verdadera |
| contiene el texto | ⊃ | cuando pasa de falsa a verdadera |
| el valor cambió | Δ | en cada ocurrencia |
| cambió más que (banda muerta) | \|Δ\| ≥ | en cada ocurrencia |
| aumentó | ↑ | en cada ocurrencia |
| disminuyó | ↓ | en cada ocurrencia |
| flanco de subida (0 → 1) | ⤒ | en cada ocurrencia |
| flanco de bajada (1 → 0) | ⤓ | en cada ocurrencia |

### Reglas de ejecución (importante)

1. Un bloque solo se ejecuta cuando **todas las entradas conectadas** recibieron un valor. Una entrada no conectada no lo impide: el bloque usa el valor fijo del panel, si existe.
2. Conectar el nodo **Disparador** es lo que hace que un bloque sin otras entradas se ejecute en el momento correcto. La entrada `trigger` aparece en la pantalla como **⏵**. Solo sirve para ordenar o condicionar: el valor recibido se ignora. Un `false` conectado a ⏵ **también** ejecuta el bloque.
3. Para ejecutar algo solo cuando una condición es verdadera, use el bloque **Si** y salga por `then` o `else`. Conectar el `result` de un Comparar directamente a ⏵ no filtra nada.
4. **Si**: la entrada `value` pasa al lado elegido. Sin `value` conectado, sale la propia condición. El lado no elegido no ejecuta lo que viene después.
5. Los dos lados de un bloque Si no pueden juntarse en un bloque por entradas diferentes: una de ellas nunca llega y el bloque no se ejecuta. Conecte los dos a la **misma entrada** (vale el que llegó), use la fórmula con `? :` o repita el bloque en cada lado.
6. Las conexiones en círculo se rechazan.
7. El orden entre ramas independientes no está garantizado por el dibujo. Para garantizar el orden, conecte `ok` de un bloque a ⏵ del siguiente.
8. No existe bucle (for/while) entre bloques. Para repetir sobre una lista, use SQL, un bloque C#, o guarde la posición en una variable y avance un elemento por disparo.
9. **Contador**, **Detectar cambio** y el `State` de los bloques C# quedan en memoria mientras el disparador funciona. Detener el disparador, guardar la automatización o reiniciar puede ponerlos en cero. Lo que no se puede perder va en una variable con retain o en la base de datos local.
10. Un disparador no llama a otro directamente. Escriba en una variable y use "Basado en valores" en el segundo.
11. Una columna, campo o parámetro con el mismo nombre que un puerto del bloque gana un `_` al final: la columna `error` pasa a ser el puerto `error_`.
12. Una salida con valor nulo (columna NULL o consulta sin filas) cuenta como valor recibido y el siguiente bloque se ejecuta. Compruebe `found` antes de usar las columnas.

### Cuando un bloque falla

- El bloque queda marcado con error, lo que depende de sus salidas no se ejecuta, el disparador cuenta un error más y el mensaje va al registro del proyecto. Las ramas independientes continúan.
- La salida `error` lleva el mensaje en las fallas que el bloque trata: lectura de tag o variable sin valor bueno, estado HTTP distinto de 2xx, SOAP Fault, impresión, correo, procedure, campo JSON inexistente, Leer MQTT sin mensaje y bloques C#.
- **Limitación de la versión 1.0.28**: en Escribir tag, Escribir variable, Enviar (TCP/serie), Publicar MQTT, Consultar tabla, Insertar en tabla y en los tres bloques de la base de datos local, la falla puede aparecer solo en el registro del proyecto, sin valor en `error`. Lo mismo vale para una API que no responde. Lo que esté conectado a `error` puede no ejecutarse.
- Para reaccionar con seguridad a una falla de esos bloques, marque antes y confirme después: escriba `true` en una variable `Falla_Escritura`; conecte su `ok` a ⏵ del bloque que puede fallar; conecte el `ok` de ese bloque a ⏵ de otro Escribir variable que escribe `false`. Si la variable queda en `true`, falló. En un disparador "Basado en valores" sobre ella, use **Mantener durante (ms)** con un tiempo mayor que el de la operación.

### Fórmula

- Entradas `a` hasta `h`. Resultado en `result`.
- Operadores: `+ - * / % ^`, `== != < <= > >=`, `&& || !`, `condición ? sí : no` y paréntesis.
- Funciones: `abs`, `min`, `max`, `avg`, `round(x, decimales)`, `floor`, `ceil`, `sqrt`, `pow(x, y)`, `clamp(x, min, max)`, `if(condición, sí, no)`, `len(texto)`, `num(texto)`, `str(valor)`. No hay otras: no existe sin, cos, log ni fechas.
- Constantes: `true`, `false`, `null`, `pi`.
- Decimal con punto y coma para separar argumentos: `round(a * 1.5, 2)`.
- Texto entre comillas; `+` con texto concatena: `"Lote " + a`.
- La división por cero da error. Proteja: `b == 0 ? 0 : a / b`.
- Ejemplos: `a * 9 / 5 + 32`; `a > 80 ? "Alto" : a > 50 ? "Medio" : "Bajo"`; `clamp(a, 0, 100)`.

### Modelos de texto

En Formatear texto, Enviar (TCP/serie), Publicar MQTT, Registrar y otros, `{nombre}` se cambia por el valor de la entrada del mismo nombre: `Temperatura: {value}`. En Formatear texto se usa `{a}`, `{b}`. Para controlar decimales y fechas, use Manipular texto › **Plantilla con valores (Format)**: `{a:0.00} kg`, `{b:dd/MM/yyyy}`.

## 8. Bloques de automatización

En todos los bloques, `trigger` es la entrada ⏵. "Panel" son los campos que aparecen a la derecha con el bloque seleccionado, además de **Nombre en el dibujo**. Las listas de abajo son completas: un bloque que no está aquí no existe en esta versión.

### Pestaña "Tags" de la paleta

#### Leer tag
- Entradas: `trigger`
- Salidas: `value`, `error`
- Qué hace: Lee el tag en el momento de la ejecución (lectura directa en el PLC) o usa el último valor recogido.
- Panel:
  - **Lectura directa en el PLC en el momento de la ejecución** (casilla, viene marcada)

#### Leer varios tags
- Entradas: `trigger`
- Salidas: (una por tag elegido), `ok`, `failures`, `error`
- Qué hace: Lee varios tags del mismo PLC de una vez: el driver agrupa todo en el menor número de peticiones (S7/LOGO! multivariable, rangos contiguos en Modbus, peticiones múltiples CIP/PCCC, ReadNodes en OPC UA). Cada tag sale por su propio puerto.
- Panel:
  - **PLC / dispositivo** (lista: elija un elemento)
  - **Buscar tag o dirección**
  - **Lectura directa en el PLC en el momento de la ejecución** (casilla, viene marcada)
  - **Si falla algún tag** (opciones: el bloque falla (salida "error") | continúa con los que se leyeron; predeterminado: el bloque falla (salida "error"))

#### Escribir tag
- Entradas: `value`, `trigger`
- Salidas: `ok`, `error`
- Qué hace: Escribe el valor recibido en el tag (o el valor fijo, si la entrada "value" no está conectada).
- Panel:
  - **Valor fijo (si "value" no está conectado)**
  - **Tipo del valor fijo** (opciones: automático | número | booleano | texto; predeterminado: automático)

#### Escribir varios tags
- Entradas: (una por tag elegido), `trigger`
- Salidas: `ok`, `failures`, `error`
- Qué hace: Escribe varios tags del mismo PLC de una vez, en secuencia en la misma conexión. Cada tag tiene su propia entrada; sin conexión, usa el valor fijo indicado.
- Panel:
  - **PLC / dispositivo** (lista: elija un elemento)
  - **Buscar tag o dirección**
  - **Si falla algún tag** (opciones: se detiene y el bloque falla (salida "error") | continúa escribiendo los demás; predeterminado: se detiene y el bloque falla (salida "error"))

### Pestaña "Variables" de la paleta

#### Leer variable
- Entradas: `trigger`
- Salidas: `value`, `error`
- Entrega el valor actual de una variable local.
- Panel:
  - **Variable** (lista: elija un elemento)

#### Escribir variable
- Entradas: `value`, `trigger`
- Salidas: `ok`, `error`
- Qué hace: Una variable manual cambia al momento; vinculada a un tag de PLC, escribe en el PLC.
- Panel:
  - **Variable** (lista: elija un elemento)
  - **Valor fijo (si "value" no está conectado)**
  - **Tipo del valor fijo** (opciones: automático | número | booleano | texto; predeterminado: automático)

#### Manipular lista
- Entradas: `list`, `item`, `trigger`
- Salidas: `list`, `quantity`, `ok`, `error`
- Qué hace: Una operación por bloque sobre una lista (array JSON): agregar, insertar, quitar, cambiar, leer o contar elementos. Con una variable JSON elegida, el bloque lee y guarda la variable por sí solo, y dos automatizaciones pueden cambiar la misma lista sin que una pierda lo que hizo la otra. Sin variable, la lista entra por "list" y la lista cambiada sale por "list". Las posiciones empiezan en 0 y las negativas cuentan desde el final (-1 = último). No encontrar un elemento no es un error: "found" sale falso.
- Los puertos cambian con la operación: ver la tabla de operaciones de este bloque, más abajo. La entrada `list` solo existe si no hay una variable elegida.
- Panel:
  - **Operación** (opciones: Agregar elemento | Insertar en la posición | Quitar el primero | Quitar el último | Quitar por la posición | Quitar por el valor | Quitar todos | Cambiar elemento | Leer por la posición | Buscar por el valor | Contar elementos; predeterminado: Agregar elemento)
  - **Variable de la lista (JSON)** (opciones: ninguna (usar la entrada "list"))
  - **Campo con la lista (vacío = el valor completo)** (ej.: `records`)
  - **item** (ej.: `texto, 10 o {"id": 1}`)
  - **Dónde agregar** (opciones: al final | al principio; predeterminado: al final)
  - **Máximo de elementos (llena, sale el más antiguo)** (ej.: `10000`)
  - Con **Operación** = Insertar en la posición: aparece **index** (ej.: `0 (-1 = último)`); desaparece **Dónde agregar**, **Máximo de elementos (llena, sale el más antiguo)**
  - Con **Operación** = Quitar el primero o Quitar el último o Quitar todos o Contar elementos: desaparece **item**, **Dónde agregar**, **Máximo de elementos (llena, sale el más antiguo)**
  - Con **Operación** = Quitar por la posición o Leer por la posición: aparece **index** (ej.: `0 (-1 = último)`); desaparece **item**, **Dónde agregar**, **Máximo de elementos (llena, sale el más antiguo)**
  - Con **Operación** = Quitar por el valor: aparece **Campo a comparar (vacío = el elemento completo)** (ej.: `id`); **search** (ej.: `valor a buscar`); **Quitar todos los elementos con este valor** (casilla, viene desmarcada); desaparece **item**, **Dónde agregar**, **Máximo de elementos (llena, sale el más antiguo)**
  - Con **Operación** = Cambiar elemento: aparece **Campo a comparar (vacío = el elemento completo)** (ej.: `id`); **search** (ej.: `valor a buscar`); desaparece **Dónde agregar**, **Máximo de elementos (llena, sale el más antiguo)**
  - Con **Operación** = Buscar por el valor: aparece **Campo a comparar (vacío = el elemento completo)** (ej.: `id`); **search** (ej.: `valor a buscar`); desaparece **item**, **Dónde agregar**, **Máximo de elementos (llena, sale el más antiguo)**

### Pestaña "Bases de datos" de la paleta

#### Procedure
- Entradas: (una por parámetro de entrada mapeado), `trigger`
- Salidas: (una por parámetro de salida o columna mapeada), `rows`, `ok`, `error`
- Qué hace: Ejecuta el procedimiento/función. Las entradas y salidas son los parámetros mapeados en la fuente de datos; las entradas sin conexión usan el valor fijo.
- Panel:
  - **Fuente de datos** (lista: elija un elemento)
  - **Procedimiento / función** (lista: elija un elemento)

#### Consultar tabla
- Entradas: `trigger`
- Salidas: (una por columna), `found`, `ok`, `error`
- Qué hace: Lee la primera fila de la tabla/vista (con el filtro y el orden). Cada columna mapeada se convierte en una salida.
- Panel:
  - **Fuente de datos** (lista: elija un elemento)
  - **Tabla o vista** (lista: elija un elemento)
  - **Columnas (salidas), separadas por comas**
  - **Filtro (WHERE)** (ej.: `linea = 1`)
  - **Orden (ORDER BY)** (ej.: `id DESC`)

#### Insertar en tabla
- Entradas: (una por columna), `trigger`
- Salidas: `ok`, `rows`, `error`
- Qué hace: INSERT de una fila con las columnas conectadas (las no conectadas toman el valor predeterminado de la base de datos). Útil para historial.
- Panel:
  - **Fuente de datos** (lista: elija un elemento)
  - **Tabla** (lista: elija un elemento)
  - **Columnas (entradas), separadas por comas**

#### Consultar base de datos local
- Entradas: (una por @parámetro del SQL), `trigger`
- Salidas: (una por columna), `rows`, `records`, `found`, `ok`, `error`
- Qué hace: SELECT en la base de datos local (menú Base de datos local). Cada @parametro del SQL se convierte en una entrada; las columnas elegidas salen con el valor de la primera fila; "records" trae todas las filas en JSON y "rows" la cantidad.
- Panel:
  - **Consulta (SELECT)** (ej.: `SELECT * FROM readings WHERE tag = @tag ORDER BY id DESC LIMIT 10`)
  - **Columnas (salidas), separadas por comas**
  - **Máximo de filas en "records"** (predeterminado: `1000`)

#### Ejecutar SQL (base de datos local)
- Entradas: (una por @parámetro del SQL), `trigger`
- Salidas: `ok`, `rows`, `id`, `error`
- Qué hace: INSERT, UPDATE, DELETE u otro comando en la base de datos local. Cada @parametro se convierte en una entrada; "rows" trae las filas afectadas e "id" el último rowid insertado.
- Panel:
  - **Comando SQL** (ej.: `UPDATE recipes SET setpoint = @value WHERE line = @line`)

#### Insertar en la base de datos local
- Entradas: (una por columna), `trigger`
- Salidas: `ok`, `id`, `rows`, `error`
- Qué hace: Inserta una fila en la tabla de la base de datos local con las columnas conectadas (sin conexión, usa el valor fijo; sin valor fijo, el predeterminado de la columna). "id" trae el rowid de la fila nueva.
- Panel:
  - **Tabla** (lista: elija un elemento)
  - **Columnas (entradas), separadas por comas** (ej.: `nombre, valor`)
  - Aparece un campo por cada columna elegida: es el valor fijo usado cuando la entrada no está conectada

#### Registrar lecturas
- Entradas: (una por métrica), `time`, `quality`, `trigger`
- Salidas: `ok`, `records`, `error`
- Qué hace: Guarda los valores de una máquina en la base de datos histórica: una entrada por métrica.
- Panel:
  - **Máquina** (ej.: `Busque por nombre o código`)
  - **Agregar métrica**

#### Registrar evento
- Entradas: `value`, `time`, `trigger`
- Salidas: `ok`, `records`, `error`
- Qué hace: Guarda lo que ocurrió con una máquina: estado, producto, falla o mantenimiento.
- Panel:
  - **Máquina** (ej.: `Busque por nombre o código`)
  - **Tipo de evento** (predeterminado: `state`)
  - **Acción** (opciones: Nuevo valor: termina el anterior | Iniciar | Terminar | Momento único, sin duración; predeterminado: Nuevo valor: termina el anterior)
  - **Valor (si "value" no está conectado)**

#### Registrar alerta
- Entradas: `value`, `message`, `time`, `trigger`
- Salidas: `ok`, `records`, `error`
- Qué hace: Abre o cierra una alerta de una máquina en la base de datos histórica.
- En la acción "Cerrar" no hay `value` ni `message`.
- Panel:
  - **Máquina** (ej.: `Busque por nombre o código`)
  - **Métrica (opcional)**
  - **Acción** (opciones: Abrir | Cerrar; predeterminado: Abrir)
  - **Tipo de alerta** (predeterminado: `limit`)
  - **Regla o modelo** (ej.: `DataHawk`)
  - **Gravedad** (opciones: Información | Advertencia | Crítico; predeterminado: Advertencia)
  - **Mensaje** (ej.: `Temperatura en {value}`)
  - Con **Acción** = Cerrar: desaparece **Gravedad**, **Mensaje**

### Pestaña "Red" de la paleta

#### Enviar (TCP/serie)
- Entradas: `value`, `trigger`
- Salidas: `ok`, `sent`, `error`
- Qué hace: Envía texto por el socket TCP (cliente o servidor) o puerto serie. Use {value} en la plantilla.
- Panel:
  - **Socket / puerto serie** (lista: elija un elemento)
  - **Plantilla del texto** (predeterminado: `{value}`)
  - **Terminador** (predeterminado: `\r\n`)

#### Publicar MQTT
- Entradas: `value`, `topic`, `trigger`
- Salidas: `ok`, `sent`, `topic`, `error`
- Qué hace: Publica un mensaje en el broker por el cliente MQTT elegido. Use {value} en la plantilla; el topic puede venir de la entrada "topic".
- Panel:
  - **Cliente MQTT (broker)** (lista: elija un elemento)
  - **Topic (si "topic" no está conectado)** (ej.: `datahawk/line1/{value}`)
  - **Mensaje** (predeterminado: `{value}`)
  - **QoS** (opciones: predeterminado del cliente | 0 | 1 | 2; predeterminado: predeterminado del cliente)
  - **Mensaje retenido (el broker guarda el último)** (casilla, viene desmarcada)

#### Leer MQTT
- Entradas: `trigger`
- Salidas: `value`, `topic`, `time`, `error`
- Qué hace: Último mensaje recibido en el topic (con extracción opcional, ej.: json:temp). Para reaccionar a cada mensaje, use un trigger "Mensaje MQTT".
- Panel:
  - **Cliente MQTT (broker)** (lista: elija un elemento)
  - **Topic (acepta + y #)** (ej.: `fabrica/linea1/temperatura`)
  - **Extracción (vacío = mensaje completo)** (ej.: `json:sensor.temp`)
  - **Esperar mensaje hasta (ms)** (predeterminado: `2000`)

#### Estado del DataHawk
- Entradas: `trigger`
- Salidas: `active`, `online`, `state`, `runs`, `errors`, `lastError`, `updating`, `backingUp`, `backupFinished`, `error`
- Qué hace: Estado de otro DataHawk: el general (actualización, copia de seguridad, versión) o el de un proyecto o trigger suyo. "active" es verdadero cuando está en ejecución; sin conexión con el otro DataHawk, "online" y "active" salen falsos (no es un error), que es lo que un failover necesita saber.
- Con "Estado general (actualización, copia de seguridad, versión)", las salidas son: `online`, `updating`, `newVersion`, `version`, `backingUp`, `backupFinished`, `backupFailed`, `lastBackup`, `automationError`, `error`.
- Panel:
  - **DataHawk** (lista: elija un elemento)
  - **Qué consultar** (opciones: Estado general (actualización, copia de seguridad, versión))
  - **Consultar el otro DataHawk al momento (si no, usa la última lectura)** (casilla, viene desmarcada)

#### Controlar DataHawk
- Entradas: (`activate`, solo en la acción "definir por la entrada "activate""), `trigger`
- Salidas: `ok`, `active`, `state`, `error`
- Qué hace: Inicia, detiene o invierte un proyecto o trigger de otro DataHawk (el usuario configurado en el dispositivo debe ser Admin allí). Con "definir por la entrada", verdadero en "activate" inicia y falso detiene. "active" trae el estado después del comando.
- Panel:
  - **DataHawk** (lista: elija un elemento)
  - **Proyecto o trigger** (lista: elija un elemento)
  - **Acción** (opciones: iniciar | detener | invertir (inicia si está detenido, detiene si está en marcha) | definir por la entrada "activate"; predeterminado: iniciar)

### Pestaña "APIs" de la paleta

#### Llamar API
- Entradas: (una por {parámetro} del endpoint; `body` solo en POST, PUT, PATCH y DELETE), `trigger`
- Salidas: (una por campo leído de la respuesta), `status`, `response`, `ok`, `error`
- Qué hace: Llama a un endpoint de una API REST o a una operación de un servicio SOAP registrados (Servicios › API). El cuerpo viene de la entrada "body" (ej.: la salida de un "Crear JSON"; en SOAP, XML listo o JSON, que se convierte en elementos) o de la plantilla guardada; cada {param} de la ruta y de la plantilla se convierte en una entrada. "response" trae el cuerpo devuelto (en SOAP, el soap:Body convertido en JSON) y los campos elegidos salen en puertos propios. Un estado fuera de 2xx o un SOAP Fault da error (se puede desactivar).
- Panel:
  - **API** (lista: elija un elemento)
  - **Un estado fuera de 2xx es error** (casilla, viene marcada)
  - Al elegir un elemento en **API**: aparece **Endpoint** (opciones: llamada suelta (abajo)); **Método** (opciones: GET | POST | PUT | PATCH | DELETE; predeterminado: GET); **Ruta** (predeterminado: `/`)

#### Componer JSON
- Entradas: (una por campo), `base`, `trigger`
- Salidas: `json`, `error`
- Qué hace: Crea una estructura JSON: parte de la entrada "base" (si está conectada), del ejemplo del tipo personalizado o de la plantilla escrita aquí y graba cada campo (ruta como records[0].value) con el valor de su entrada o el valor fijo. Con tipo, el resultado se comprueba con la estructura del tipo. La salida "json" puede ir a una variable JSON, a "Llamar API", MQTT o TCP.
- Panel:
  - **Tipo personalizado** (opciones: ninguno (plantilla de abajo o entrada "base"))
  - **Plantilla (JSON, opcional)** (ej.: `{"records": [{"metricId": "", "value": 0}]}`)

#### Leer JSON
- Entradas: `json`
- Salidas: (una por campo), `error`
- Qué hace: Lee campos de un JSON (variable JSON, respuesta de API, mensaje MQTT…) por la ruta, como datos.temperatura o records[0].value. Un campo que no existe da error, salvo que tenga valor predeterminado.
- Panel: sin campos.

### Pestaña "Archivos" de la paleta

#### Copiar archivos
- Entradas: `source`, `destination`, `trigger`
- Salidas: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- Qué hace: Copia archivos de una carpeta compartida (SMB, FTP o local, Servicios › Carpetas compartidas) a otra o a la misma. El origen puede ser un archivo, una carpeta (todos sus archivos, sin subcarpetas) o un comodín en el nombre, como /input/*.csv. El destino es una carpeta, que se crea si falta. Las entradas "source" y "destination" sustituyen las rutas del bloque; {date}, {time}, {year}, {month} y {day} se convierten en la fecha, la hora, el año, el mes y el día (ej.: /backup/{date}). "files" cuenta los copiados, "names" lista los nombres y "skipped" los que ya existían (con "omitir").
- Panel:
  - **Carpeta de origen** (lista: elija un elemento)
  - **Archivo, carpeta o comodín (si "source" no está conectada)** (predeterminado: `/`)
  - **Carpeta de destino** (opciones: la misma del origen; y los elementos registrados)
  - **Carpeta en el destino (si "destination" no está conectada)** (predeterminado: `/`)
  - **Si el archivo ya existe en el destino** (opciones: sobrescribir | omitir (cuenta en "skipped") | detener con error; predeterminado: sobrescribir)
  - **Error si no se encuentra ningún archivo** (casilla, viene desmarcada)

#### Mover archivos
- Entradas: `source`, `destination`, `trigger`
- Salidas: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- Qué hace: Mueve archivos entre carpetas compartidas (copia y elimina del origen; dentro de la misma carpeta compartida solo cambia el nombre). Mismo origen y destino que "Copiar archivos": archivo, carpeta o comodín como /input/*.csv. Útil para sacar de la cola lo ya procesado.
- Panel:
  - **Carpeta de origen** (lista: elija un elemento)
  - **Archivo, carpeta o comodín (si "source" no está conectada)** (predeterminado: `/`)
  - **Carpeta de destino** (opciones: la misma del origen; y los elementos registrados)
  - **Carpeta en el destino (si "destination" no está conectada)** (predeterminado: `/`)
  - **Si el archivo ya existe en el destino** (opciones: sobrescribir | omitir (cuenta en "skipped") | detener con error; predeterminado: sobrescribir)
  - **Error si no se encuentra ningún archivo** (casilla, viene desmarcada)

### Pestaña "Impresión" de la paleta

#### Imprimir etiqueta
- Entradas: (una por campo de la etiqueta), `copies`, `trigger`
- Salidas: `ok`, `job`, `status`, `error`
- Qué hace: Imprime una etiqueta ZPL guardada en Servicios › Impresión. Cada campo entre llaves del diseño se convierte en una entrada; sin conexión, usa el valor fijo. "copies" prevalece sobre la cantidad. Con "esperar", solo continúa después de que la impresora la reciba.
- Panel:
  - **Etiqueta** (lista: elija un elemento)
  - **Impresora** (lista: elija un elemento)
  - **Copias** (predeterminado: `1`)
  - **Esperar hasta (ms)** (predeterminado: `30000`)
  - **Esperar a que la impresora lo reciba antes de continuar** (casilla, viene marcada)
  - Después de elegir la **Etiqueta**, aparece un campo por cada `{campo}` de ella: es el valor fijo usado cuando la entrada del mismo nombre no está conectada

#### Imprimir informe
- Entradas: (una por campo o lista del informe), `copies`, `trigger`
- Salidas: `ok`, `job`, `status`, `error`
- Qué hace: Genera el informe (PDF A4) guardado en Servicios › Impresión y lo envía a una impresora IPP. Cada campo entre llaves se convierte en una entrada; las listas ({#items}…{/items}) reciben un array JSON, por ejemplo la salida "records" de una consulta.
- Panel:
  - **Informe** (lista: elija un elemento)
  - **Impresora** (lista: elija un elemento)
  - **Copias** (predeterminado: `1`)
  - **Esperar hasta (ms)** (predeterminado: `60000`)
  - **Esperar a que la impresora lo reciba antes de continuar** (casilla, viene marcada)
  - Después de elegir el **Informe**, aparece un campo por cada `{campo}` de él: es el valor fijo usado cuando la entrada del mismo nombre no está conectada

### Pestaña "Correo" de la paleta

#### Enviar email
- Entradas: (una por {campo} del asunto, texto o adjunto), `to`, `trigger`
- Salidas: `ok`, `status`, `error`
- Qué hace: Envía un email por una cuenta de Controller › Servicios › Email. Cada campo entre llaves escrito en el asunto, en el texto o en el destinatario se convierte en una entrada; {date} y {time} ya vienen rellenados. La entrada "to" sustituye al destinatario. Puede adjuntar un informe en PDF y archivos de una carpeta compartida.
- Panel:
  - **Cuenta** (lista: elija un elemento)
  - **Para** (ej.: `maria@empresa.com; juan@empresa.com`)
  - **Asunto** (ej.: `Alarma en {line}`)
  - **Texto** (ej.: `Temperatura en {value} °C a las {time}.`)
  - **Texto en HTML (las listas de registros se convierten en tabla)** (casilla, viene desmarcada)
  - **Informe (PDF)** (opciones: Ninguno; y los elementos registrados)
  - **Archivo de carpeta compartida** (opciones: Ninguno; y los elementos registrados)
  - **Copia (Cc)**
  - **Copia oculta (Cco)**
  - **Esperar hasta (ms)** (predeterminado: `30000`)
  - **Esperar a que el servidor lo acepte antes de continuar** (casilla, viene marcada)
  - Al elegir un elemento en **Archivo de carpeta compartida**: aparece **Ruta del archivo** (ej.: `/reports/{date}/*.csv`)
  - Con un **Informe (PDF)** elegido, aparece también un campo por cada `{campo}` de él

### Pestaña "Visión" de la paleta

#### Capturar imagen
- Entradas: `trigger`
- Salidas: `image`, `width`, `height`, `time`, `ok`, `error`
- Qué hace: Toma una foto con la cámara. Conecte "image" a los bloques de visión para analizar la misma foto en más de un bloque. La foto queda en memoria 10 minutos y no se guarda.
- Panel:
  - **Cámara** (lista: elija un elemento)

#### Preparar imagen
- Entradas: `image`, `trigger`
- Salidas: `image`, `width`, `height`, `ok`, `error`
- Qué hace: Trata la foto antes de la inspección, sin IA: uniforma la luz, quita un color (como el fondo negro), quita ruido, recorta y más, en el orden que elija. Conecte la salida "image" al siguiente bloque de visión. La foto original no cambia.
- Panel:
  - **Cámara** (lista: elija un elemento)

#### Inspeccionar imagen
- Entradas: `image`, `trigger`
- Salidas: `passed`, `found`, `count`, `colors`, `shapes`, `items`, `image`, `ok`, `error`
- Qué hace: Inspecciona la imagen. Elija el tipo en el bloque: contar y medir objetos, color o luz en un área, código de barras o QR, comparar con una pieza buena, posición y giro, distancia, nivel de líquido, leer texto (como letras en relieve) o el código DOT del neumático. Solo los tipos de texto usan un modelo de IA, instalado en la Tienda. Las salidas cambian con el tipo; "passed" indica si cumplió las reglas. No encontrar nada no es un error. Para más de una inspección de la misma foto, conecte el "image" de Capturar imagen a varios bloques.
- Las salidas son las del tipo **Contar y medir objetos**; cambian con el tipo elegido: ver "Bloques de visión".
- Panel:
  - **Cámara** (lista: elija un elemento)

#### Analizar imagen
- Entradas: `image`, `trigger`
- Salidas: `found`, `count`, `classes`, `items`, `class`, `confidence`, `image`, `ok`, `error`
- Qué hace: Analiza la imagen con un modelo de IA de la biblioteca (Servicios › Visión). Un modelo de detección indica cuántos objetos de cada clase encontró y dónde; uno de clasificación indica la clase de la imagen entera. Un modelo de contorno exacto da también el ángulo y el área; uno de puntos de la pieza indica dónde está cada punto, con el ángulo y la distancia entre dos de ellos; uno de postura indica en "lying" e "inArea" si hay alguien acostado o en el área de riesgo, solo como aviso; uno de profundidad estima la cercanía, la altura y el volumen. Un modelo enseñado a encontrar defectos indica en "passed" si la pieza pasó y en "items" dónde es diferente. "confidence" va de 0 a 1.
- Panel:
  - **Cámara** (lista: elija un elemento)
  - **Modelo de IA** (lista: elija un elemento)

#### Contar pasos
- Entradas: `image`, `reset`, `trigger`
- Salidas: `count`, `crossed`, `amount`, `forward`, `backward`, `classes`, `items`, `image`, `ok`, `error`
- Qué hace: Sigue cada objeto de una imagen a otra y cuenta los que cruzan una línea que usted dibuja. Encuentra los objetos sin entrenamiento o con un modelo de IA de la biblioteca. "count" es el total y "crossed" es verdadero en la imagen en la que cambió. El total queda en memoria mientras el trigger está en ejecución; "reset" lo pone en cero.
- Panel:
  - **Cámara** (lista: elija un elemento)

#### Detectar movimiento
- Entradas: `image`, `reset`, `trigger`
- Salidas: `moving`, `stopped`, `changed`, `movement`, `seconds`, `image`, `ok`, `error`
- Qué hace: Dice si hay movimiento en el área o si se detuvo (la cinta, por ejemplo), o si algo entró en ella. Las salidas cambian con el tipo elegido. Es solo un aviso y no reemplaza un dispositivo de seguridad.
- Panel:
  - **Cámara** (lista: elija un elemento)

#### Guardar foto para entrenar
- Entradas: `image`, `confidence`, `trigger`
- Salidas: `saved`, `reason`, `image`, `ok`, `error`
- Qué hace: Envía una copia de la imagen al Trainer conectado a este Edge. La automatización no espera: la copia sigue por una cola separada. "saved" dice si la foto se guardó; "reason" dice por qué no: "certain" (el modelo estaba seguro), "interval" (intervalo), "moved" (recortada o girada en Preparar imagen, en una cámara con área limitada), "cameraOff" (recopilación desactivada en la cámara) o "noTrainer" (sin Trainer). Funciona en Edges.
- La entrada `confidence` solo existe con **Solo cuando el modelo dudó**.
- Panel:
  - **Qué fotos** (opciones: Todas | Solo cuando el modelo dudó; predeterminado: Todas)
  - **Como máximo una foto cada (s)** (predeterminado: `60`)
  - Con **Qué fotos** = Solo cuando el modelo dudó: aparece **Certeza por debajo de (%)** (predeterminado: `70`); **También cuando el modelo no encontró nada** (casilla, viene desmarcada)

### Pestaña "Fabricantes" de la paleta

#### Mensaje en el lector
- Entradas: `value`, `trigger`
- Salidas: `ok`, `sent`, `error`
- Qué hace: Escribe en la pantalla del lector Datalogic PowerScan con pantalla (PM9600, PM9500) por la base conectada a un socket TCP o puerto serie. También puede emitir un sonido, vibrar y encender el LED. Use {value} en el texto y \n para el salto de línea.
- Panel:
  - **Lector (base en socket TCP o puerto serie)** (lista: elija un elemento)
  - **Mensaje** (predeterminado: `{value}`)
  - **Limpiar la pantalla antes** (casilla, viene marcada)
  - **Fuente** (opciones: mantener | grande (2 × 8) | media (4 × 12) | normal (4 × 16); predeterminado: grande (2 × 8))
  - **Invertido (fondo encendido)** (casilla, viene desmarcada)
  - **Sonido** (opciones: sin sonido | sonido de lectura correcta | sonido de error | pitido corto agudo | pitido corto grave | pitido largo grave; predeterminado: sin sonido)
  - **Repetir sonido** (predeterminado: `1`)
  - **LED** (opciones: sin LED | LED verde | LED rojo | verde + rojo; predeterminado: sin LED)
  - **Encendido durante (ms)** (predeterminado: `500`)
  - **Parpadear (veces)** (predeterminado: `1`)
  - **Vibrar (× 100 ms)** (predeterminado: `0`)
  - **Dirección del lector** (vacío = primer lector)
  - **Delimitador** (ej.: \x3A)
  - **Mensaje espontáneo (empieza con DC2)** (casilla, viene marcada)

#### Señal en el lector
- Entradas: `trigger`
- Salidas: `ok`, `sent`, `error`
- Qué hace: Sonido, vibración y LED verde/rojo en el lector Datalogic PowerScan, sin tocar la pantalla.
- Panel:
  - **Lector (base en socket TCP o puerto serie)** (lista: elija un elemento)
  - **Sonido** (opciones: sin sonido | sonido de lectura correcta | sonido de error | pitido corto agudo | pitido corto grave | pitido largo grave; predeterminado: sonido de lectura correcta)
  - **Repetir sonido** (predeterminado: `1`)
  - **LED** (opciones: sin LED | LED verde | LED rojo | verde + rojo; predeterminado: LED verde)
  - **Encendido durante (ms)** (predeterminado: `500`)
  - **Parpadear (veces)** (predeterminado: `1`)
  - **Vibrar (× 100 ms)** (predeterminado: `0`)
  - **Dirección del lector** (vacío = primer lector)
  - **Delimitador** (ej.: \x3A)
  - **Mensaje espontáneo (empieza con DC2)** (casilla, viene marcada)

#### Resultado de la lectura
- Entradas: `approved`, `value`, `trigger`
- Salidas: `ok`, `approved`, `sent`, `error`
- Qué hace: Devuelve al operador el resultado de la lectura: con "approved" verdadero envía el mensaje, el sonido y el LED de aprobado (verde); con falso, los de rechazado (rojo, intermitente). Ideal después de validar el código leído en una base de datos o en una API.
- Panel:
  - **Lector (base en socket TCP o puerto serie)** (lista: elija un elemento)
  - Grupo "Aprobado (entrada "approved" verdadera)":
  - **Mensaje** (predeterminado: `OK\n{value}`)
  - **Limpiar la pantalla antes** (casilla, viene marcada)
  - **Fuente** (opciones: mantener | grande (2 × 8) | media (4 × 12) | normal (4 × 16); predeterminado: grande (2 × 8))
  - **Invertido (fondo encendido)** (casilla, viene desmarcada)
  - **Sonido** (opciones: sin sonido | sonido de lectura correcta | sonido de error | pitido corto agudo | pitido corto grave | pitido largo grave; predeterminado: sonido de lectura correcta)
  - **Repetir sonido** (predeterminado: `1`)
  - **LED** (opciones: sin LED | LED verde | LED rojo | verde + rojo; predeterminado: LED verde)
  - **Encendido durante (ms)** (predeterminado: `500`)
  - **Parpadear (veces)** (predeterminado: `1`)
  - **Vibrar (× 100 ms)** (predeterminado: `0`)
  - Grupo "Rechazado (entrada "approved" falsa)":
  - **Mensaje** (predeterminado: `RECHAZADO\n{value}`)
  - **Limpiar la pantalla antes** (casilla, viene marcada)
  - **Fuente** (opciones: mantener | grande (2 × 8) | media (4 × 12) | normal (4 × 16); predeterminado: grande (2 × 8))
  - **Invertido (fondo encendido)** (casilla, viene desmarcada)
  - **Sonido** (opciones: sin sonido | sonido de lectura correcta | sonido de error | pitido corto agudo | pitido corto grave | pitido largo grave; predeterminado: sonido de error)
  - **Repetir sonido** (predeterminado: `1`)
  - **LED** (opciones: sin LED | LED verde | LED rojo | verde + rojo; predeterminado: LED rojo)
  - **Encendido durante (ms)** (predeterminado: `300`)
  - **Parpadear (veces)** (predeterminado: `3`)
  - **Vibrar (× 100 ms)** (predeterminado: `2`)
  - **Sin la entrada "approved" conectada, considerar aprobado** (casilla, viene marcada)
  - Grupo "Dirección en la base y modo de respuesta":
  - **Dirección del lector** (vacío = primer lector)
  - **Delimitador** (ej.: \x3A)
  - **Mensaje espontáneo (empieza con DC2)** (casilla, viene marcada)

### Pestaña "Bloques" de la paleta

#### Bloque de código
- Entradas: (las definidas en el bloque C#), `trigger`
- Salidas: (las definidas en el bloque C#), `ok`, `error`
- Qué hace: Bloque personalizado en C# de la biblioteca (Proyectos › Bloques de código). Además de las entradas y salidas del bloque, tiene los puertos estándar: "⏵" para ordenar la ejecución, "ok" cuando termina sin error y "error" con el mensaje (incluido el tiempo agotado). Las salidas que el código no rellenó quedan sin valor. Las entradas sin conexión usan el valor fijo de aquí o el predeterminado del bloque.
- Panel:
  - **Bloque de la biblioteca** (lista: elija un elemento)
  - Aparece un campo por cada entrada del bloque: es el valor fijo usado cuando la entrada no está conectada

#### Constante
- Entradas: `trigger`
- Salidas: `value`
- Entrega un valor fijo (número, texto o booleano). Conecte el nodo **Disparador** a `trigger` para que se ejecute.
- Panel:
  - **Valor** (predeterminado: `0`)
  - **Tipo** (opciones: número | booleano | texto; predeterminado: número)

#### Fecha y hora
- Entradas: `trigger`
- Salidas: `dateTime`, `date`, `hour`, `minute`, `dayOfWeek`, `epochMs`, `iso`
- Qué hace: "ISO 8601" es la hora en UTC en formato ISO 8601 (2026-08-11T02:30:30.579734Z), la que usan la mayoría de las API.
- Panel: sin campos.

#### Comparar
- Entradas: `a`, `b`
- Salidas: `result`
- Qué hace: Compara "a" con "b" (o con el valor fijo, si "b" no está conectado). Salida verdadero/falso.
- Las condiciones "entre (rango)" y "fuera del rango" usan `a`, `b` (mínimo) y `c` (máximo); "verdadero" y "falso" usan solo `a`.
- Panel:
  - **Operación** (opciones: > mayor que | ≥ mayor o igual | < menor que | ≤ menor o igual | = igual a | ≠ distinto de | ∈ entre (rango) | ∉ fuera del rango | = 1 verdadero (≠ 0) | = 0 falso (= 0) | ⊃ contiene el texto; predeterminado: > mayor que)
  - **Valor fijo de "b" (si no está conectado)**
  - Con **Operación** = ∈ entre (rango) o ∉ fuera del rango: aparece **Límite inferior fijo (si "b" no está conectado)**; **Límite superior fijo (si "c" no está conectado)**; desaparece **Valor fijo de "b" (si no está conectado)**

#### Lógica
- Entradas: `a`, `b`
- Salidas: `result`
- Y (AND), O (OR), O exclusivo (XOR), NO (NOT), NAND o NOR. De 2 a 8 entradas (`a` a `h`); NOT usa solo `a`.
- Panel:
  - **Operación** (opciones: Y (AND) | O (OR) | O exclusivo (XOR) | NO (NOT) | NAND | NOR; predeterminado: Y (AND))
  - **Entradas** (opciones: 2 | 3 | 4 | 5 | 6 | 7 | 8; predeterminado: 2)
  - Con **Operación** = NO (NOT): desaparece **Entradas**

#### Si
- Entradas: `condition`, `value`
- Salidas: `then`, `else`
- Qué hace: Si "condition" es verdadera, el valor sale por "then"; si no, por "else". El lado no elegido no ejecuta lo que viene después.
- Panel: sin campos.

#### Detectar cambio
- Entradas: `value`
- Salidas: `value`, `changed`, `previous`
- Qué hace: Compara con el valor de la ejecución anterior. "value" solo sale cuando cambió (filtra repeticiones).
- Panel:
  - **Banda muerta (0 = cualquier cambio)** (predeterminado: `0`)

#### Fórmula
- Entradas: `a`, `b`
- Salidas: `result`
- Qué hace: Operadores + - * / % ^, comparaciones, && || !, a ? b : c. Funciones: abs, min, max, avg, round(x, decimales), floor, ceil, sqrt, pow, clamp, if, len.
- De 1 a 8 entradas (`a` a `h`). También acepta las funciones `num` y `str` (ver "Fórmula", en la sección 7).
- Panel:
  - **Fórmula** (predeterminado: `a + b`)
  - **Entradas (a, b, c…)** (opciones: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; predeterminado: 2)

#### Escalar
- Entradas: `value`
- Salidas: `value`
- Convierte proporcionalmente un rango de entrada en un rango de salida.
- Panel:
  - **Entrada mín.** (predeterminado: `0`)
  - **Entrada máx.** (predeterminado: `27648`)
  - **Salida mín.** (predeterminado: `0`)
  - **Salida máx.** (predeterminado: `100`)
  - **Limitar al rango de salida** (casilla, viene marcada)

#### Convertir
- Entradas: `value`
- Salidas: `value`
- Cambia el tipo del valor: a número, a entero (redondea), a booleano o a texto.
- Panel:
  - **Convertir a** (opciones: número | entero (redondea) | booleano | texto; predeterminado: número)

#### Contador
- Entradas: `trigger`, `reset`
- Salidas: `count`
- Qué hace: Suma el paso en cada ejecución; "reset" verdadero vuelve al inicio. Se guarda en memoria mientras el trigger está en marcha.
- Panel:
  - **Inicio** (predeterminado: `0`)
  - **Paso** (predeterminado: `1`)

#### Formatear texto
- Entradas: `a`
- Salidas: `text`
- De 1 a 8 entradas (`a` a `h`). El texto es un modelo: `Lote {a} - {b}`.
- Panel:
  - **Plantilla** (predeterminado: `Valor: {a}`)
  - **Entradas (a, b, c…)** (opciones: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; predeterminado: 1)

#### Manipular texto
- Entradas: `a`, `b`
- Salidas: `text`
- Qué hace: Una operación de texto por bloque, como los métodos de string de C#: concatenar, unir y dividir listas, fragmento, posición, contiene, reemplazar, quitar espacios, mayúsculas/minúsculas, comparar, formatear números y fechas, validar vacío, rellenar con ceros y expresiones regulares. Las entradas no conectadas usan el valor fijo del inspector. Las posiciones empiezan en 0 y las negativas cuentan desde el final (-1 = último). Las listas salen como array JSON (["a","b"]), que "Unir lista" y "Leer JSON" ([0]) entienden.
- Los puertos cambian con la operación: ver la tabla de operaciones de este bloque, más abajo.
- Panel:
  - **Operación** (opciones: Concatenar (+, Concat) | Unir lista (Join) | Fragmento (Substring) | Carácter en la posición ([ ]) | Posición del texto (IndexOf) | Longitud (Length) | Contiene (Contains) | Empieza por (StartsWith) | Termina en (EndsWith) | Reemplazar (Replace) | Quitar espacios de los extremos (Trim) | Quitar espacios del inicio (TrimStart) | Quitar espacios del final (TrimEnd) | Mayúsculas (ToUpper) | Minúsculas (ToLower) | Primera Letra Mayúscula | Dividir (Split) | Igual (Equals) | Orden alfabético (Compare) | Formatear valor (ToString) | Plantilla con valores (Format) | Vacío (IsNullOrEmpty) | Vacío o solo espacios (IsNullOrWhiteSpace) | Rellenar a la izquierda (PadLeft) | Rellenar a la derecha (PadRight) | Regex: coincide (IsMatch) | Regex: primera coincidencia (Match) | Regex: todas las coincidencias (Matches) | Regex: reemplazar (Replace) | Regex: dividir (Split); predeterminado: Concatenar (+, Concat))
  - **Entradas (a, b, c…)** (opciones: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; predeterminado: 2)
  - **Separador entre las entradas** (ninguno (ej.: ; o \n))
  - **Omitir entradas vacías** (casilla, viene desmarcada)
  - Aparece un campo por cada entrada (`a`, `b`...): es el valor fijo usado cuando no está conectada. Los otros campos cambian con la **Operación**

#### Esperar
- Entradas: `value`
- Salidas: `value`
- Espera el tiempo configurado (ms) y pasa el valor recibido.
- Panel:
  - **Tiempo (ms)** (predeterminado: `1000`)

#### Ejecutar automatización
- Entradas: `value`, `trigger`
- Salidas: `ok`, `error`
- Qué hace: Llama a un trigger del tipo "Bajo demanda", de este o de otro proyecto. Lo que entre en "value" sale en el "value" de su nodo Disparador. Si está detenido o aún en ejecución, o si falla mientras este bloque espera, el error sale en "error".
- Panel:
  - **Automatización** (lista: elija un elemento)
  - **Esperar a que termine antes de continuar** (casilla, viene marcada)

#### Registrar
- Entradas: `value`
- Salidas: `ok`
- Qué hace: Escribe en el registro del proyecto (pestaña Registro). Use {value} en el texto.
- Panel:
  - **Nivel** (opciones: información | aviso | error; predeterminado: información)
  - **Mensaje** (predeterminado: `{value}`)

### Detalles que ayudan

- **Leer tag**: "Lectura directa en el PLC en el momento de la ejecución" busca el valor en el momento. Sin eso, usa el último valor recogido, y el tag tiene que estar monitoreado. TCP y serie siempre usan el último recibido.
- **Leer varios tags** y **Escribir varios tags**: hasta 64 tags del mismo dispositivo. Más rápido que varios bloques separados. **Si falla algún tag**: el bloque falla, o sigue con los demás y cuenta en `failures`.
- **Escribir tag** y **Escribir variable**: sin conexión en `value`, usan el valor fijo.
- **Escalar**: lleva el rango de entrada al rango de salida. Predeterminado 0 a 27648 (analógica Siemens) a 0 a 100. **Limitar al rango de salida** corta el exceso.
- **Convertir**: a número, entero (redondea), booleano o texto. El texto acepta coma o punto decimal. El booleano entiende `true`, `1`, `on`, y las palabras en portugués `sim` y `verdadeiro`.
- **Contador**: suma el **Paso** en cada ejecución del bloque, no en cada cambio de valor. Con `reset` verdadero, vuelve al **Inicio** y devuelve ese valor en esa ejecución.
- **Detectar cambio**: `value` solo sale cuando cambió. `changed` y `previous` salen siempre. La primera ejecución cuenta como cambio. **Banda muerta (0 = cualquier cambio)**: el cambio solo vale a partir de esta diferencia, con respecto al último valor aceptado.
- **Esperar**: hasta 10 minutos. Deja la automatización ocupada, por lo que los nuevos disparos se saltan. Tiene que caber en el tiempo máximo de la ejecución.
- **Fecha y hora**: `dateTime` con el formato `2026-12-25 14:30:00`, `date`, `hour`, `minute`, `dayOfWeek` (0 = domingo), `epochMs` (milisegundos desde 1970) e `iso` en UTC.
- **Procedure**, **Consultar tabla** e **Insertar en tabla**: los objetos deben mapearse antes en Fuentes de datos. Consultar tabla lee solo la **primera fila**, con **Filtro (WHERE)** y **Orden (ORDER BY)** fijos. Para una consulta con parámetros o varias filas en una base externa, cree una procedure o una view.
- **Consultar base de datos local**: acepta SQL libre. `@nombre` se convierte en entrada. `records` trae todas las filas en JSON (hasta el máximo configurado, 1000 de forma predeterminada y 10.000 como tope). Haga clic en **Detectar** para crear las salidas de las columnas.
- **Componer JSON** y **Leer JSON**: campos por ruta, como `datos.temperatura` o `records[0].valor`. Aparecen en las pestañas APIs y Bloques de la paleta.
- **Llamar API**: use un endpoint guardado en Servicios › API o una llamada suelta.
- **Registrar**: niveles información, aviso y error. Es la mejor forma de ver qué está pasando.

### Bloques de visión

- Son siete: **Capturar imagen** toma la foto; **Preparar imagen** trata la foto sin IA antes de la inspección; **Inspeccionar imagen** inspecciona sin IA (solo los tipos que leen texto usan IA); **Analizar imagen** usa un modelo de IA; **Guardar foto para entrenar** manda una copia al Trainer. **Contar pasos** y **Detectar movimiento** comparan cada foto con las anteriores. Todos se ejecutan por disparo, una foto a la vez; estos dos necesitan un disparador **Siempre (intervalo fijo)** con intervalo corto, como 100 ms.
- La imagen también se puede preparar dentro de **Inspeccionar imagen** y de **Analizar imagen**, en la pestaña **Preparar imagen** de la ventana de ajuste. Vale solo para ese bloque, y la salida `image` sigue siendo la foto original. Use el bloque **Preparar imagen** cuando varios bloques necesitan la misma imagen preparada.
- **Preparar imagen**, **Inspeccionar imagen** y **Analizar imagen** toman su propia foto cuando la entrada `image` no está conectada. Para usar la misma foto en dos bloques, conecte `image` de **Capturar imagen** a los dos.
- `image` es una referencia que solo vale dentro del DataHawk durante 10 minutos: no se puede guardar en un archivo ni en la base de datos, enviar por correo ni mostrar en la HMI.
- No encontrar nada no es un error: `found` sale falso, `count` sale 0 y `ok` sale verdadero. Una cámara apagada es un error y sale por `error`.
- Toda inspección necesita luz constante y cámara fija; lo demás que necesita depende del tipo (tabla de abajo). Los nombres de color en `colors` e `items` están en inglés en todos los idiomas: `red`, `orange`, `yellow`, `green`, `cyan`, `blue`, `purple`, `pink`, `white`, `gray`, `black`.
- `colors` es un JSON como `{"red":2,"green":0}`. Para usar el total de un color, conecte `colors` a **Leer JSON** con el campo `red`.
- `items` es una lista JSON. En **Contar y medir objetos**, cada elemento tiene `color`, `shape` (`circle`, `square`, `rectangle`, `triangle`, `oval` u `other`), `x`, `y`, `diameter`, `width`, `height`, `angle`, `length`, `breadth`, `holes`, `holeDiameters`, `roundness`, `density` (cuánto del objeto está relleno, de 0 a 100), `hex` y, con la calibración hecha, `diameterMm`. En la detección por IA, tiene `class`, `confidence`, `x`, `y`, `width` y `height`.
- **Analizar imagen** con un modelo de clasificación tiene las salidas `found`, `class`, `confidence`, `scores`, `image`, `ok` y `error`. `confidence` va de 0 a 1.
- **Analizar imagen** con un modelo que encuentra defectos tiene `passed`, `difference`, `count`, `items`, `image`, `ok` y `error`. `items` trae la posición y el tamaño de cada lugar diferente. En `difference`, 100 es el límite que el modelo aprendió.
- **Analizar imagen** con un modelo de **Contorno exacto** o de **Objetos inclinados** tiene también `x`, `y` (centro del objeto de mayor certeza, en píxeles) y `angle` (grados, positivo en sentido horario); el de contorno tiene además `area`, la suma de todos. Sirven, por ejemplo, para que un robot tome la pieza.
- **Analizar imagen** con un modelo de **Puntos de la pieza**, entrenado en el Trainer, tiene también `x`, `y` (centro de la pieza), `angle` (de -180 a 180 grados, 0 apunta a la derecha, positivo en sentido horario) y `distance` (en píxeles o mm) entre los dos puntos elegidos en **Medir entre**. `measured` es falso cuando uno de los dos no se ve en la foto. En `items`, `points` trae la posición de todos.
- **Analizar imagen** con un modelo de **Postura de personas** tiene también `lying` (hay alguien acostado) e `inArea` (una mano o persona en el **Área de riesgo**). Es solo un aviso: puede no ver a alguien y nunca sustituye una cortina de luz, un enclavamiento u otro dispositivo de seguridad.
- **Analizar imagen** con un modelo de **Profundidad** tiene `nearness`, de 0 (punto más lejano de la foto) a 100 (más cercano). Con **Base vacía** y **Altura conocida** marcadas, tiene también `height` y `top` en mm; con el ancho real indicado, `volume` en cm³. Es una estimación de una sola foto: sirve para comparar (lleno o vacío), no para medir con precisión.
- **Contar pasos** cuenta los objetos que cruzan una línea. Salidas: `count` (total), `crossed` (verdadero en la foto en que el total cambió), `amount` (cuánto cambió), `forward`, `backward`, `classes` e `items`. La entrada `reset` pone en cero. El total queda en la memoria y vuelve a cero cuando el disparador se detiene: para guardarlo, sume `amount` en una variable con retain. Entre dos fotos, cada objeto debe avanzar menos de la mitad de la distancia hasta el siguiente.
- **Detectar movimiento** tiene dos tipos. **En movimiento o detenido**: `moving`, `stopped`, `changed`, `movement` (%) y `seconds`. **Algo entró en el área**: `present`, `entered`, `left`, `coverage` (%) y `seconds`. La entrada `reset` empieza de nuevo. Es solo un aviso, no un dispositivo de seguridad.
- **Guardar foto para entrenar**: solo funciona en un Edge conectado a un Trainer, con la cámara activada en Servicios › Visión › **Fotos para entrenar**. La automatización no espera el envío. Con **Solo cuando el modelo dudó**, aparece la entrada `confidence`: conéctele la salida `confidence` o `items` de **Analizar imagen**. `saved` dice si la foto entró en la cola y `reason` por qué no: `certain` (el modelo estaba seguro), `interval` (todavía dentro del intervalo), `cameraOff` (cámara desactivada para entrenar), `noTrainer` (sin Trainer) o `moved` (foto recortada o girada en **Preparar imagen** cuando solo se puede enviar una parte de la imagen de la cámara). No guardar no es un error.

#### Tipos del bloque **Inspeccionar imagen**

El bloque nuevo empieza sin tipo: haga clic en **Elija qué inspeccionar**. El tipo define las salidas. Todos tienen también `image`, `ok` y `error`. `passed` dice si cumplió las reglas; no cumplirlas no es un error.

| Tipo | Salidas | Necesita |
|---|---|---|
| **Contar y medir objetos** | `passed`, `found`, `count`, `colors`, `shapes`, `items` | Fondo liso, contraste y luz constante. De las piezas en contacto, solo se separan los círculos |
| **Color o luz en un área** | `passed`, `found`, `coverage`, `color`, `hex`, `brightness` | La pieza se detiene siempre en el mismo lugar |
| **Código de barras o QR** | `passed`, `found`, `text`, `format`, `count`, `codes` | Código nítido: la barra más fina con 2 píxeles o más. La entrada `expected` compara con un valor de la automatización |
| **Comparar con una pieza buena** | `passed`, `difference`, `count`, `items` | La pieza se detiene en la misma posición: se descuentan desplazamientos pequeños y luz; para el giro, use antes **Alinear la pieza** |
| **Posición y giro de la pieza** | `passed`, `found`, `angle`, `flipped`, `offset`, `x`, `y`, `match` | Contorno sobre fondo liso |
| **Medir ancho, ángulo o diámetro** | `passed`, `found`, `value`, `smallest`, `largest`, `edges`, `distances` | Bordes nítidos y cámara de frente a la pieza |
| **Nivel de líquido** | `passed`, `found`, `level` | Vacío o lleno hasta arriba sale como no encontrado |
| **Comparar un color con el patrón** | `passed`, `difference` (ΔE), `lightness`, `redGreen`, `yellowBlue`, `uneven`, `hex` | Fotos de la misma cámara, con la exposición y el balance de blancos automáticos apagados. No sustituye un espectrofotómetro |
| **Rayas, grietas y manchas** | `passed`, `found`, `count`, `scratches`, `stains`, `coverage`, `longest`, `items` | Superficie regular: dibujos, orificios y bordes cuentan como defecto. La luz de lado muestra mejor las rayas |
| **Leer texto** | `passed`, `found`, `text`, `confidence`, `agreed`, `count`, `lines` | Letras de unos 20 píxeles de alto. En relieve, luz que venga de lado. Acepta la entrada `expected` |
| **Leer el código DOT del neumático** | `passed`, `found`, `code`, `plant`, `week`, `year`, `confidence`, `agreed`, `lines` | El lado del neumático que trae el código completo, con la fecha. Acepta la entrada `expected` |

Un bloque creado hasta la 1.0.17 sigue contando objetos, con las salidas antiguas (`found`, `count`, `colors`, `items`). Para hacer dos inspecciones en la misma foto, use dos bloques.

Los objetos se pueden separar del fondo de dos maneras, en **Separar del fondo**: **Por el brillo** (predeterminado) o **Por el color**, para pintura manchada, incompleta o sucia. Por el color, el bloque marca los puntos del color elegido y busca dónde se concentran.

En JSON: `shapes` es el total de cada forma, `codes` trae `text`, `format` (como `EAN_13` o `QR_CODE`), `x` e `y` de cada código, `items` de **Comparar con una pieza buena** trae `x`, `y`, `width` y `height` de cada diferencia y `distances` la distancia entre un borde y el siguiente. `angle` está en grados, positivo en sentido horario.

#### Ventana "Ajustar con la imagen"

Abrir: seleccionar el bloque **Preparar imagen**, **Inspeccionar imagen** o **Analizar imagen** › **Ajustar con la imagen**. Muestra el resultado sobre la imagen mientras se ajusta. **Nueva imagen** toma otra foto, **Elegir una foto** usa un archivo y **Aplicar** lleva los ajustes al bloque; después, guarde la automatización. **En vivo** toma y analiza fotos sin parar o en cada intervalo, y cuenta aprobadas y reprobadas, solo mientras la ventana está abierta.

- En **Inspeccionar imagen** y en **Analizar imagen** la ventana tiene dos pestañas: **Preparar imagen**, con los mismos ajustes del bloque del mismo nombre (opcional), y **Inspeccionar** o **Analizar**, que es la que se abre primero. El resultado aparece al instante. Cambiar la preparación descarta la pieza buena o la posición correcta guardada: si la imagen de referencia sigue en la ventana, se rehace sola; si no, guárdela de nuevo.
- Contar y medir objetos: **Forma**, **Colores**, **Diámetro**, **Fondo**, **Cantidad**, **Agujeros en cada pieza**, **Milímetros**.
- Contar y medir objetos con **Separar del fondo** en **Por el color**: haga clic en el color dentro de la imagen o marque el nombre en **Colores**; **Tomar de la imagen** agrega un color más. **Variación de color aceptada** aparece cuando hay un color tomado de la imagen. **Densidad mínima** (predeterminado 30%) es cuánto del objeto debe estar relleno con el color. **Unir puntos a hasta** (predeterminado 8 px): auméntelo si un objeto sale dividido en varios; redúzcalo si dos vecinos se vuelven uno solo. Los puntos del color aparecen en verde.
- **Regla** (solo en **Inspeccionar imagen**): arrastre de un extremo al otro del objeto para saber el tamaño; Shift mantiene la línea recta. Con la medida conocida en **Tamaño real (mm)**, **Calibrar** ajusta los milímetros. **Buscar objetos de este tamaño** completa el diámetro mínimo y máximo. La línea no se guarda en el bloque.
- Color o luz en un área: **Un color**, **Una luz encendida**, **Variación de color aceptada**, **Brillo mínimo**, **Está**, **No está**, **Ocupa al menos esto del área**.
- Código de barras o QR: **Qué leer**, **El código**, **Es igual a**, **Empieza con**, **Contiene**. Tipos: **Código de barras**, **QR Code**, **Data Matrix** y **PDF417, Aztec**; sin nada marcado, lee todos. Con **El código** vacío, aprueba cualquier código. El valor de la entrada `expected` reemplaza al escrito; si está conectada y llega vacía, rechaza.
- Comparar con una pieza buena: **Usar esta imagen como pieza buena**, **Sensibilidad**, **Ignorar menores que**, **Diferencia de hasta**.
- Posición y giro de la pieza: **Usar esta imagen como posición correcta**, **Fondo**, **Giro de hasta**, **Fuera de lugar hasta**.
- Medir ancho, ángulo o diámetro: **Medida** elige entre **Ancho u holgura**, **Ángulo**, **Diámetro** y **Distancia en un solo punto**. El borde se lee en muchos puntos de la franja, y la suciedad o las rebabas quedan fuera. Cuanto más ancha, más precisa, siempre que el borde sea recto en toda ella. En el ángulo, **Usar solo el primer borde** mide la inclinación respecto a la horizontal. En el diámetro, elija **Borde exterior** o **Borde interior**. En **Distancia en un solo punto**, la línea debe estar en ángulo recto con los bordes: **Distancia**, **Del primer al último borde**, **Mayor tramo oscuro**, **Mayor tramo claro**, **Mínimo**, **Máximo**.
- Comparar un color con el patrón: Arrastre sobre la imagen para marcar una parte lisa del color, sin brillo ni sombra. **Usar el color de esta imagen como patrón**: Ponga ante la cámara una pieza con el color correcto, tome una nueva imagen y guárdela. **Papel blanco (opcional)**: Deje una tarjeta blanca o gris claro siempre a la vista y márquela. Si la lámpara cambia, el cambio se descuenta. **Diferencia de hasta (ΔE)**: 1 apenas se nota; por encima de 5 salta a la vista. **Desigual hasta (ΔE)**: Mayor diferencia entre un trozo del área y su color medio.
- Rayas, grietas y manchas: Arrastre sobre la imagen para marcar solo la superficie, sin los bordes de la pieza. **Rayas y grietas**, **Manchas y puntos** (Sin nada marcado, busca ambos.), **Sensibilidad**, **Defectos hasta**. Para obtener los tamaños en mm, use la Regla en algo de tamaño conocido.
- Nivel de líquido: **Líquido**, **Mínimo**, **Máximo**, **Valor en la base**, **Valor en el tope**.
- Leer texto y Leer el código DOT del neumático: la primera vez, un owner descarga el modelo de lectura en la propia ventana o en la Tienda. **Modelo de lectura** puede ser **Rápido**, **Grande** (unas 4 veces más lento), **Mío** o **Entrenado**, con un lector entrenado en una instancia Trainer. El valor leído se puede comparar con un texto, un comienzo o un formato, en el que `#` es un número, `@` una letra y `?` cualquier carácter. **Certeza mínima** empieza en 80%. **Fotos para confirmar** (hasta 5) solo aprueba si la mayoría lee lo mismo, y no vale con una foto conectada en `image`. Con **Neumático entero en la foto**, use el ajuste **Enderezar el neumático**. Una fecha confundida con otra también posible no se detecta: compruebe con fotos reales antes de confiar.
- Analizar con un modelo de defectos: **Diferencia aceptada**. 100 es lo que aprendió con las piezas buenas. Redúzcalo para encontrar defectos menores; auméntelo si se rechazan piezas buenas. **Esta pieza es buena** guarda la foto rechazada como pieza buena; enseñe de nuevo para que valga.
- La tolerancia, la sensibilidad y los límites empiezan en valores que sirven para probar; ajústelos con piezas buenas y malas.
- Analizar: **Certeza mínima (%)** (predeterminado 50), **Solo estas clases** (en modelos de detección con clases con nombre) y **Área**.
- Analizar (**Postura de personas**): **Marcar en la imagen** dibuja el **Área de riesgo**, **Avisar cuando entre:** **Una mano** / **Cualquier parte del cuerpo**.
- Analizar (**Profundidad**): **Qué medir**, **Base vacía** (Arrastre sobre una parte vacía de la mesa o de la cinta: es la altura cero.), **Altura conocida** (Arrastre sobre la parte superior de un objeto de altura conocida que siempre quede a la vista.), **Su altura real (mm)**, **Ancho real del área marcada (mm), para el volumen**.
- **Contar pasos** y **Detectar movimiento** › **Ajustar con la imagen**: **Cómo encontrar los objetos** (**Lo que pasa sobre el fondo**, **Lo que contrasta con el fondo**, **Un color**, **Un modelo de IA**), **Línea de conteo** (Arrastre en la imagen de un lado al otro de la cinta, en la mitad del camino. Mantenga Shift para una línea recta.), **Qué cuenta** (**Solo en el sentido de la flecha**, **En los dos sentidos**, **En el sentido de la flecha, descontando los que vuelven**), **Olvidar lo que está detenido después de** (Lo que queda detenido más tiempo pasa a ser parte del fondo. Si la cinta suele detenerse, elija un tiempo mayor que las paradas.), **Detenido después de**, **Usar esta imagen como área vacía**. Sin cámara, la foto solo sirve para dibujar la línea y el área. Conecte una cámara para ver el bloque funcionando.
- Para analizar solo una parte, arrastre sobre la imagen. **Imagen entera** lo deshace.
- Preparar: **Agregar ajuste** incluye un ajuste; se hacen de arriba abajo, hasta 20, y la foto original no cambia. Ajustes:
  - **Uniformar la luz**: Quita sombras y un lado más claro que el otro.
  - **Brillo y contraste**: Para fotos oscuras, apagadas o demasiado claras.
  - **Quitar o conservar colores**: Quita el fondo negro, por ejemplo, o deja solo las piezas rojas.
  - **Tonos de gris**: Quita el color. Un solo canal puede resaltar una impresión o mancha.
  - **Solo blanco y negro**: Separa lo claro de lo oscuro, sin término medio.
  - **Quitar el ruido**: Suaviza el grano de la foto con poca luz, sin perder los bordes.
  - **Aumentar la nitidez**: Refuerza los bordes. No arregla una foto desenfocada.
  - **Limpiar puntos y huecos**: Quita puntitos claros o cierra pequeños huecos oscuros.
  - **Invertir**: Lo claro pasa a oscuro y lo oscuro a claro, como un negativo.
  - **Recortar**: Conserva solo una parte de la foto.
  - **Girar**: Para una cámara instalada de lado o al revés.
  - **Enderezar el neumático**: Convierte el flanco curvo en una franja recta, para leer el texto. Tiene **Marcar el neumático**, **Borde exterior**, **Borde interior** y **Centro del neumático** (**Encontrarlo** o **Siempre aquí**).
  - **Alinear la pieza**: Encuentra la pieza y la devuelve a su lugar y sin giro, antes de inspeccionar. **Marcar la pieza**: Con la pieza en la posición correcta, márquela o marque un detalle que nunca cambia, como un logotipo o una esquina. Un detalle mayor alinea mejor. **Girada hasta, a cada lado**, **Similitud mínima**. Si la pieza no aparece, la inspección rechaza. No corrige cambios de distancia. Deje el área de la inspección dentro de la pieza: el fondo gira con la corrección.
- Campos de los ajustes: **Uniformar la luz** tiene **Intensidad** y **Tamaño de las sombras**. **Quitar o conservar colores** tiene **Quitar** o **Conservar solo esos**, **Tomar de la imagen**, **Variación de color aceptada** y **Rellenar con**: con blanco, elija el fondo claro en **Inspeccionar imagen**; con negro, el oscuro. **Solo blanco y negro** tiene **Automático** o **Manual** (con **Pasa a blanco por encima de**) y **Cambiar negro por blanco**. **Recortar** usa **Dibujar en la imagen**. Cada ajuste tiene **Desactivar**, **Subir**, **Bajar** y **Quitar**; **Antes** y **Después** comparan el resultado.
- Después de recortar o girar, rehaga posiciones, áreas y calibración de los bloques siguientes. Conecte la salida `image` de **Preparar imagen** a la entrada `image` del bloque siguiente.
- Para medir en milímetros: en **Contar y medir objetos**, haga clic en un objeto de tamaño conocido, escriba la medida real y haga clic en **Calibrar**; en **Medir ancho, ángulo o diámetro**, use **Medida real (mm)**. Solo vale con la cámara fija y los objetos siempre a la misma distancia.

### Operaciones del bloque Manipular texto

Una operación por bloque. Las posiciones empiezan en 0; las negativas cuentan desde el final. Las listas son arrays JSON.

| Grupo | Operación | Entradas | Salidas |
|---|---|---|---|
| Concatenación | Concatenar (+, Concat) | `a`, `b` | `text` |
| Concatenación | Unir lista (Join) | `list`, `separator` | `text` |
| Extracción | Fragmento (Substring) | `text`, `start`, `length` | `text` |
| Extracción | Carácter en la posición ([ ]) | `text`, `index` | `text` |
| Extracción | Posición del texto (IndexOf) | `text`, `search` | `position`, `found` |
| Extracción | Longitud (Length) | `text` | `length` |
| Búsqueda | Contiene (Contains) | `text`, `search` | `result` |
| Búsqueda | Empieza por (StartsWith) | `text`, `search` | `result` |
| Búsqueda | Termina en (EndsWith) | `text`, `search` | `result` |
| Reemplazo | Reemplazar (Replace) | `text`, `search`, `replacement` | `text` |
| Espacios | Quitar espacios de los extremos (Trim) | `text` | `text` |
| Espacios | Quitar espacios del inicio (TrimStart) | `text` | `text` |
| Espacios | Quitar espacios del final (TrimEnd) | `text` | `text` |
| Conversión | Mayúsculas (ToUpper) | `text` | `text` |
| Conversión | Minúsculas (ToLower) | `text` | `text` |
| Conversión | Primera Letra Mayúscula | `text` | `text` |
| División | Dividir (Split) | `text`, `separator`, `index` | `list`, `quantity`, `item` |
| Comparación | Igual (Equals) | `a`, `b` | `result` |
| Comparación | Orden alfabético (Compare) | `a`, `b` | `result` |
| Formato | Formatear valor (ToString) | `value`, `format` | `text` |
| Formato | Plantilla con valores (Format) | `a`, `b` | `text` |
| Validación | Vacío (IsNullOrEmpty) | `value` | `result` |
| Validación | Vacío o solo espacios (IsNullOrWhiteSpace) | `value` | `result` |
| Relleno | Rellenar a la izquierda (PadLeft) | `text`, `length`, `character` | `text` |
| Relleno | Rellenar a la derecha (PadRight) | `text`, `length`, `character` | `text` |
| Avanzado (Regex) | Regex: coincide (IsMatch) | `text`, `pattern` | `result` |
| Avanzado (Regex) | Regex: primera coincidencia (Match) | `text`, `pattern` | `text`, `found`, `position`, `groups` |
| Avanzado (Regex) | Regex: todas las coincidencias (Matches) | `text`, `pattern` | `list`, `quantity` |
| Avanzado (Regex) | Regex: reemplazar (Replace) | `text`, `pattern`, `replacement` | `text`, `quantity` |
| Avanzado (Regex) | Regex: dividir (Split) | `text`, `pattern` | `list`, `quantity` |

Formatos aceptados en Formatear valor (ToString) y Plantilla con valores (Format): `0.00`, `N2` (miles), `P0` (%), `D5` (ceros a la izquierda), `X4` (hexadecimal), `dd/MM/yyyy HH:mm`. Opción "coma decimal (1.234,56)" para el formato con coma decimal.

### Operaciones del bloque Manipular lista

Una operación por bloque, sobre una lista guardada en una variable JSON o recibida en la entrada `list`. Las posiciones empiezan en 0; las negativas cuentan desde el final (-1 = último).

| Grupo | Operación | Entradas | Salidas |
|---|---|---|---|
| Agregar | Agregar elemento | `item` | `list`, `quantity` |
| Agregar | Insertar en la posición | `item`, `index` | `list`, `quantity` |
| Quitar | Quitar el primero | ninguna | `item`, `index`, `found`, `list`, `quantity` |
| Quitar | Quitar el último | ninguna | `item`, `index`, `found`, `list`, `quantity` |
| Quitar | Quitar por la posición | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Quitar | Quitar por el valor | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Quitar | Quitar todos | ninguna | `list`, `quantity` |
| Cambiar | Cambiar elemento | `search`, `item` | `item`, `index`, `found`, `list`, `quantity` |
| Leer | Leer por la posición | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Leer | Buscar por el valor | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Leer | Contar elementos | ninguna | `list`, `quantity` |

- Con **Variable de la lista (JSON)** elegida, el bloque lee y escribe la variable por sí solo: no agregue bloques para leerla y escribirla. Dos automatizaciones pueden cambiar la misma lista sin que una pierda lo que hizo la otra.
- Cree la variable con el tipo JSON y el valor inicial `[]`. La variable no puede estar vinculada a un dispositivo.
- `item` acepta texto, un número o un objeto JSON, como el que sale de **Componer JSON**. Al quitar, leer o buscar, la salida `item` lleva el elemento entero: conéctela a **Leer JSON** para obtener un campo.
- **Campo a comparar (vacío = el elemento completo)**: para buscar, cambiar o quitar un objeto por uno de sus campos, como `id`.
- **Campo con la lista (vacío = el valor completo)**: cuando la lista está dentro de un objeto, como `records`.
- No encontrar el elemento no es un error: `found` sale falso, `index` sale -1 y `ok` sale verdadero.
- Límite de 10.000 elementos. Con **Máximo de elementos (llena, sale el más antiguo)**, la lista llena descarta el más antiguo.
- Cola de productos (el primero en entrar es el primero en salir): **Agregar elemento** en el sensor de entrada y **Quitar el primero** en el sensor de salida.

## 9. Bloques de código (C#)

Solo un **owner** los crea. La biblioteca se abre desde dentro del editor de una automatización:

1. **Proyectos** › abra un proyecto › abra un disparador.
2. En la paleta, pestaña **Bloques**, haga clic en el icono **Nuevo bloque de código (C#)**, al lado de la búsqueda. Abre la ventana **Bloques de código**.
3. Complete los campos de abajo, escriba el código y haga clic en **Guardar**.
4. El bloque aparece en la paleta, en **Bloques** › **Código C#**. Arrástrelo al dibujo.

En la lista a la izquierda de esa ventana están los iconos **Importar bloques**, **Exportar bloques** y **Nuevo bloque**.

#### Ventana "Bloques de código"

- Arriba: **Importar bloques**, **Exportar bloques** y **Nuevo bloque**.
- **Nombre**, **Tiempo máximo (ms)** (predeterminado: `5000`) y **Descripción** (opcional: aparece en el panel de la automatización).
- **Entradas**: en cada línea, nombre, tipo (número, entero, booleano, texto, JSON o cualquiera) y **predeterminado** (valor usado cuando la entrada no está conectada). **+ Entrada** agrega y **Quitar** quita.
- **Salidas**: nombre y tipo. **+ Salida** agrega.
- El código queda en el centro. **Recursos** muestra lo que está disponible para el código.
- **Compilar** muestra los errores con la línea. **Ejecutar** ejecuta con los valores de prueba escritos para cada entrada. **Guardar** guarda en la biblioteca.

Atención: el código se ejecuta dentro del servicio, con sus permisos. No hay aislamiento. Aconseje importar solo código que la persona haya leído y entendido.

### Puertos

| Tipo del puerto | Tipo en C# | Valor sin conexión y sin predeterminado |
|---|---|---|
| `number` | `double` | 0 |
| `integer` | `long` | 0 |
| `boolean` | `bool` | `false` |
| `text` | `string` | texto vacío |
| `json` | `JsonNode?` | `null` |
| `any` | `object?` | `null` |

- Hasta 32 entradas y 32 salidas. Nombre: letras, números y `_`, sin empezar con número, hasta 64 caracteres, sin repetirse entre entradas y salidas.
- Nombres prohibidos: `trigger`, `ok`, `error`, palabras reservadas de C#, `Token`, `State`, `Now`, `Log`, `LogWarning`, `LogError`, `Fail`, `ReadVariable`, `WriteVariableAsync`, `BlockName` y los que empiezan con `__`.
- Todo bloque ya tiene la entrada `trigger` y las salidas `ok` y `error`.

### Código

Se escribe solo el **cuerpo de un método asíncrono**. No declare clase, namespace ni `Main`.

- Las entradas ya son variables con el nombre y el tipo del puerto.
- Las salidas ya existen: basta con asignarlas. **Una salida que no recibió valor no sale**, y lo que depende de ella no se ejecuta. Así se hace una salida de evento.
- `return;` sale antes. Se puede usar `await`. También se pueden usar funciones locales.
- Se puede poner un `using` adicional al principio. Ya vienen: System, System.Linq, System.Text, System.Text.Json, System.Text.Json.Nodes, System.Text.RegularExpressions, System.Globalization, System.Threading.Tasks y colecciones genéricas.

| Recurso | Uso |
|---|---|
| `Log("texto")`, `LogWarning(...)`, `LogError(...)` | Escribe en el registro del proyecto |
| `State["clave"]` | Guarda valores entre ejecuciones de este bloque, en memoria. Es un diccionario de `object?` |
| `Fail("mensaje")` | Termina con error y sale por `error` |
| `ReadVariable("Nombre")` | Lee una variable local (devuelve `object?`) |
| `await WriteVariableAsync("Nombre", valor)` | Escribe en una variable. Si está vinculada a un tag, escribe en el PLC |
| `Now` | Fecha y hora del servicio |
| `Token` | Se cancela cuando el tiempo se agota. Páselo a las llamadas asíncronas |

- Tiempo máximo: 10 ms a 10 min, predeterminado 5 s. Use `await Task.Delay(ms, Token)`, nunca `Thread.Sleep`.
- El editor compila mientras se escribe y solo guarda lo que compila. La prueba se ejecuta sin guardar, pero las escrituras en variables ocurren de verdad.
- El bloque C# no accede a tags directamente: conecte un bloque Leer tag a la entrada, o use una variable vinculada al tag.

Ejemplo, media móvil. Entradas: `valor` (número), `tamano` (entero, predeterminado 10). Salida: `media` (número).

```csharp
var cola = State.TryGetValue("cola", out var v) && v is Queue<double> q ? q : new Queue<double>();
cola.Enqueue(valor);
while (cola.Count > Math.Max(1, tamano)) cola.Dequeue();
State["cola"] = cola;
media = Math.Round(cola.Average(), 3);
```

Ejemplo, flanco de subida con salida de evento. Entrada: `senal` (booleano). Salidas: `subio` (booleano) y `total` (entero).

```csharp
var antes = State.TryGetValue("antes", out var a) && a is true;
var n = State.TryGetValue("n", out var c) && c is long x ? x : 0L;
if (senal && !antes) { n++; subio = true; }   // "subio" solo sale en el flanco
State["antes"] = senal;
State["n"] = n;
total = n;
```

Ejemplo, filas para una tabla de la HMI. Salida: `filas` (json).

```csharp
filas = new JsonArray(
    new JsonObject { ["turno"] = "A", ["total"] = 640 },
    new JsonObject { ["turno"] = "B", ["total"] = 590 });
```

### Archivo .dhblocks

Un owner puede importar bloques listos: en la ventana **Bloques de código** (ruta de arriba), icono **Importar bloques**. Es un texto JSON, UTF-8, con la extensión `.dhblocks`. Si la persona pide un bloque C#, ofrezca este archivo: evita escribir los puertos a mano.

```json
{
  "format": "datahawk-code-blocks",
  "version": 1,
  "blocks": [
    {
      "name": "Media móvil",
      "description": "Media de las últimas lecturas",
      "timeoutMs": 5000,
      "inputs": [
        { "name": "valor", "type": "number", "description": "Lectura actual" },
        { "name": "tamano", "type": "integer", "default": "10", "description": "Cantidad de lecturas" }
      ],
      "outputs": [
        { "name": "media", "type": "number", "description": "Media calculada" }
      ],
      "code": "var cola = State.TryGetValue(\"cola\", out var v) && v is Queue<double> q ? q : new Queue<double>();\ncola.Enqueue(valor);\nwhile (cola.Count > Math.Max(1, tamano)) cola.Dequeue();\nState[\"cola\"] = cola;\nmedia = Math.Round(cola.Average(), 3);\n"
    }
  ]
}
```

- `format` y `version` son exactamente esos. Hasta 200 bloques por archivo, 25 MB.
- `default` siempre es texto, con punto decimal: `"0.05"`, `"false"`.
- En `code`, el salto de línea es `\n`, las comillas son `\"` y la barra invertida es `\\`.
- Si la persona no es owner, tiene que pedírselo a quien lo sea.
- No existe un archivo de texto que la IA pueda escribir para importar una automatización entera. Los proyectos los exporta e importa el propio DataHawk (`.dhproject`). Para automatizaciones, describa el montaje.

## 10. HMI: pantallas de operación

### Cómo crear

1. **Proyectos** › **Nuevo proyecto** › tipo **HMI**. Indique la **Resolución del panel** (de 320 x 240 a 7680 x 4320). El tipo de proyecto no se puede cambiar después.
2. El editor tiene tres pestañas a la izquierda: **Elementos**, **Pantallas** y **Datos**. A la derecha están las opciones del elemento seleccionado.
3. Arrastre un elemento a la pantalla y elija el origen en **Valor de**: **Tag**, **Variable local**, **Datos de esta HMI** o **Campo del ítem** (dentro de un diseño de lista).
4. **Guardar** guarda el borrador. **Publicar** lo envía a los paneles. Un cambio guardado y no publicado no le aparece al operador.
5. **Abrir panel** muestra la HMI en el navegador.

El tag usado en la pantalla tiene que estar monitoreado. Un valor sin comunicación aparece atenuado, con aviso amarillo.

### Pantallas y navegación

- La pantalla **principal** es donde se abre el panel. Las demás están en árbol dentro de ella.
- Una pantalla puede ser **común**: aparece detrás de todas las otras. Úsela para el encabezado y el menú.
- Abrir una pantalla cubre la actual; **Volver** regresa a la anterior; **Ir a la pantalla principal** cierra todas.

### Panel de opciones de los elementos

Con un elemento seleccionado, el panel de la derecha muestra el origen del valor, las opciones, el comando, las reglas y la posición. Las opciones de los demás elementos están en la lista "Elementos", al final de esta sección. El nombre en negrita al inicio de cada línea es el grupo del panel.

- Donde se elige el origen (**Valor de**, **Filas de**, **Escribe en**, **Mostrar el estado de**, **Cuando**), al elegir **Tag** aparece el botón **Elegir tag…**; al elegir **Variable local** o **Datos de esta HMI**, aparece la lista correspondiente.
- En el Selector, cada opción tiene **Valor**, **Texto** y un color. En Tendencia y en Gráfico de columnas, cada serie tiene **Valor de**, **Texto**, **Unidad** y un color. El botón **Añadir** crea una más.
- **Sin color** deja el color transparente. Las flechas **Mover arriba** y **Mover abajo** cambian el orden.

#### Reglas y posición (iguales en todos los elementos)

El botón **Añadir regla** crea una regla. El color, el texto o la visibilidad cambian mientras la condición sea verdadera.

- **Reglas**: **Cuando** (opciones: La misma del elemento | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del elemento); **Condición** (opciones: > mayor que | ≥ mayor o igual | < menor que | ≤ menor o igual | = igual a | ≠ distinto de | ∈ entre (rango) | ∉ fuera del rango | = 1 verdadero (≠ 0) | = 0 falso (= 0) | ⊃ contiene el texto; predeterminado: > mayor que); **Valor** (predeterminado: `0`); **Cambiar** (opciones: el color | el fondo | el texto | si se muestra | si parpadea | Habilitado; predeterminado: el color); color (`#RRGGBB`) (predeterminado: `#EF4444`)
- **Posición y tamaño**: **X**, **Y**, **W**, **H**
- Con **Condición** = ∈ entre (rango) o ∉ fuera del rango: aparece **Límite superior**
- Con **Condición** = "= 1 verdadero (≠ 0)" o "= 0 falso (= 0)": desaparece **Valor**
- Con **Cambiar** = el texto: aparece **Texto**; desaparece el color
- Con **Cambiar** = si se muestra o si parpadea o Habilitado: aparece **Valor** (opciones: Sí | No; predeterminado: Sí); desaparece el color

#### Panel del elemento "Valor"

- **Nombre** (predeterminado: `valor1`); **Valor de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno)
- **Apariencia**: **Unidad**; **Decimales**; **Tamaño del texto** (predeterminado: `28`); **Color** (predeterminado: `#E6E8EB`); **Alineación del texto** (opciones: Izquierda | Centro | Derecha; predeterminado: Centro); **Negrita** (casilla, viene marcada); **Fondo** (predeterminado: `#1C2129`); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)

#### Panel del elemento "Botón"

- **Eventos › Clic**: **Acción** (opciones: Escribir un valor | Invertir (encender/apagar) | Solo mientras se pulsa | Pulso | Sumar al valor actual | Ejecutar una automatización | Abrir un cuadro de diálogo; predeterminado: Escribir un valor); **Escribe en** (opciones: Tag | Variable local); **Valor a escribir** (predeterminado: `1`); **Pregunta antes de enviar (opcional)** (Ej.: ¿Arrancar la línea?); **Pedir usuario y contraseña antes** (opciones: No | + Usuario y contraseña; predeterminado: No)
- Con **Acción** = Invertir (encender/apagar): aparece **Valor para encender** (ej.: `1`); **Valor para apagar** (ej.: `0`); desaparece **Valor a escribir**
- Con **Acción** = Solo mientras se pulsa: aparece **Valor al pulsar** (ej.: `1`); **Valor al soltar** (ej.: `0`); desaparece **Valor a escribir**, **Pregunta antes de enviar (opcional)**, **Pedir usuario y contraseña antes**
- Con **Acción** = Pulso: aparece **Valor del pulso** (ej.: `1`); **Valor después** (ej.: `0`); **Tiempo del pulso (ms)** (ej.: `500`); desaparece **Valor a escribir**
- Con **Acción** = Sumar al valor actual: aparece **Valor a sumar (negativo resta)** (predeterminado: `1`); **Mínimo**; **Máximo**; desaparece **Valor a escribir**
- Con **Acción** = Ejecutar una automatización: aparece **Automatización** (lista: elija un elemento); **Valor enviado a la automatización (opcional)**; desaparece **Escribe en**, **Valor a escribir**
- Con **Acción** = Abrir un cuadro de diálogo: aparece **Cuadro de diálogo** (opciones: + Mensaje | + Teclado numérico | + Teclado completo | + Usuario y contraseña); desaparece **Escribe en**, **Valor a escribir**, **Pregunta antes de enviar (opcional)**, **Pedir usuario y contraseña antes**
- **Nombre** (predeterminado: `boton1`); **Mostrar el estado de** (opciones: La misma del comando | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del comando)
- **Apariencia**: **Texto** (predeterminado: `Botón`); **Texto encendido**; **Tamaño del texto** (predeterminado: `20`); **Color** (predeterminado: `#FFFFFF`); **Negrita** (casilla, viene marcada); **Fondo** (predeterminado: `#2563EB`); **Color encendido** (predeterminado: `#15803D`); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `10`)

#### Panel del elemento "Interruptor"

- **Nombre** (predeterminado: `interruptor1`)
- **Comando**: **Acción** (opciones: Encender y apagar | Ejecutar una automatización; predeterminado: Encender y apagar); **Escribe en** (opciones: Tag | Variable local); **Valor para encender** (predeterminado: `1`); **Valor para apagar** (predeterminado: `0`); **Pregunta antes de enviar (opcional)** (Ej.: ¿Arrancar la línea?); **Pedir usuario y contraseña antes** (opciones: No | + Usuario y contraseña; predeterminado: No); **Mostrar el estado de** (opciones: La misma del comando | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del comando)
- **Apariencia**: **Texto** (predeterminado: `Interruptor`); **Tamaño del texto** (predeterminado: `18`); **Color** (predeterminado: `#E6E8EB`); **Color encendido** (predeterminado: `#22C55E`); **Color apagado** (predeterminado: `#4B5563`); **Fondo** (predeterminado: sin color); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)
- Con **Acción** = Ejecutar una automatización: aparece **Automatización** (lista: elija un elemento); desaparece **Escribe en**, **Valor para encender**, **Valor para apagar**

#### Panel del elemento "Selector"

- **Nombre** (predeterminado: `selector1`)
- **Comando**: **Acción** (opciones: Escribir la opción elegida | Ejecutar una automatización; predeterminado: Escribir la opción elegida); **Escribe en** (opciones: Tag | Variable local); **Pregunta antes de enviar (opcional)** (Ej.: ¿Arrancar la línea?); **Pedir usuario y contraseña antes** (opciones: No | + Usuario y contraseña; predeterminado: No); **Mostrar el estado de** (opciones: La misma del comando | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del comando)
- **Opciones**: **Valor** (predeterminado: `1`); **Texto** (predeterminado: `Opción 1`); color (`#RRGGBB`)
- **Apariencia**: **Orientación** (opciones: Horizontal | Vertical; predeterminado: Horizontal); **Tamaño del texto** (predeterminado: `16`); **Color de la pantalla abierta** (predeterminado: `#2563EB`); **Esquinas redondeadas** (predeterminado: `8`)
- Con **Acción** = Ejecutar una automatización: aparece **Automatización** (lista: elija un elemento); desaparece **Escribe en**

#### Panel del elemento "Campo numérico"

- **Nombre** (predeterminado: `campoNumerico1`)
- **Comando**: **Acción** (opciones: Escribir el valor introducido | Ejecutar una automatización; predeterminado: Escribir el valor introducido); **Escribe en** (opciones: Tag | Variable local); **Mínimo**; **Máximo**; **Pregunta antes de enviar (opcional)** (Ej.: ¿Arrancar la línea?); **Pedir usuario y contraseña antes** (opciones: No | + Usuario y contraseña; predeterminado: No); **Mostrar el estado de** (opciones: La misma del comando | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del comando)
- **Apariencia**: **Título**; **Unidad**; **Decimales**; **Tamaño del texto** (predeterminado: `20`); **Color** (predeterminado: `#E6E8EB`); **Fondo** (predeterminado: `#0B0D10`); **Borde** (predeterminado: `#4B5563`); **Esquinas redondeadas** (predeterminado: `8`)
- Con **Acción** = Ejecutar una automatización: aparece **Automatización** (lista: elija un elemento); desaparece **Escribe en**

#### Panel del elemento "Icono"

- **Nombre** (predeterminado: `icono1`); **Valor de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno)
- **Automatizaciones (vale la primera que se cumpla)**: **Valor de** (opciones: La misma del elemento | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del elemento); **Condición** (opciones: > mayor que | ≥ mayor o igual | < menor que | ≤ menor o igual | = igual a | ≠ distinto de | ∈ entre (rango) | ∉ fuera del rango | = 1 verdadero (≠ 0) | = 0 falso (= 0) | ⊃ contiene el texto; predeterminado: = 1 verdadero (≠ 0)); **Efecto** (opciones: Color fijo | Parpadear entre colores | Girar; predeterminado: Color fijo); **Color** (predeterminado: `#22C55E`)
- **Apariencia**: **Título**; **Color** (predeterminado: `#E6E8EB`); **Rotación (grados)** (predeterminado: `0`); **Fondo** (predeterminado: sin color); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)
- Con **Efecto** = Parpadear entre colores: aparece **1.er color** (predeterminado: `#22c55e`); **2.º color** (predeterminado: `#10141a`); **3.er color (opcional)** (predeterminado: `#10141a`); **Velocidad** (opciones: Lenta | Normal | Rápida; predeterminado: Normal)

#### Panel del elemento "Tendencia"

- **Nombre** (predeterminado: `tendencia1`)
- **Valores**: **Valor de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno); **Texto**; **Unidad**; color (`#RRGGBB`)
- **Apariencia**: **Título**; **Período mostrado (segundos)** (predeterminado: `120`); **Mínimo**; **Máximo**; **Unidad**; **Decimales**; **Mostrar leyenda** (casilla, viene marcada); **Fondo** (predeterminado: `#1C2129`); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)

#### Panel del elemento "Gráfico de columnas"

- **Nombre** (predeterminado: `graficoDeColumnas1`); **Filas de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno)
- **Valores**: **Valor de** (opciones: La misma del elemento | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del elemento); **Texto**; **Unidad**; color (`#RRGGBB`)
- **Apariencia**: **Título**; **Unidad**; **Decimales**; **Mínimo**; **Máximo**; **Columna del nombre**; **Columna del valor**; **Mostrar el valor** (casilla, viene marcada); **Fondo** (predeterminado: `#1C2129`); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)

#### Panel del elemento "Tabla"

- **Nombre** (predeterminado: `tabla1`); **Filas de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno)
- **Apariencia**: **Título**; **Columnas (vacío = todas)** (ej.: `name:Name, total:Total`); **Tamaño del texto** (predeterminado: `14`); **Decimales**; **Color** (predeterminado: `#E6E8EB`); **Filas alternas** (casilla, viene marcada); **Máximo de ítems** (predeterminado: `100`); **Mostrar en páginas** (casilla, viene desmarcada); **Fondo** (predeterminado: `#1C2129`); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)
- Con **Mostrar en páginas** = marcada: aparece **Ítems por página** (predeterminado: `10`); **Altura de los botones de página (px)** (predeterminado: `44`)

#### Panel del elemento "Lista con diseño propio"

- **Eventos › Al tocar el ítem**: **Acción** (opciones: Ninguno | Ejecutar una automatización | Escribir un valor | Abrir un cuadro de diálogo; predeterminado: Ninguno)
- Con **Acción** = Ejecutar una automatización: aparece **Automatización** (lista: elija un elemento); **Valor enviado a la automatización (opcional)** (ej.: `{id}`); **Pregunta antes de enviar (opcional)** (Ej.: ¿Arrancar la línea?); **Pedir usuario y contraseña antes** (opciones: No | + Usuario y contraseña; predeterminado: No)
- Con **Acción** = Escribir un valor: aparece **Escribe en** (opciones: Tag | Variable local); **Valor a escribir** (predeterminado: `1`); **Pregunta antes de enviar (opcional)** (Ej.: ¿Arrancar la línea?); **Pedir usuario y contraseña antes** (opciones: No | + Usuario y contraseña; predeterminado: No)
- Con **Acción** = Abrir un cuadro de diálogo: aparece **Cuadro de diálogo** (opciones: + Mensaje | + Teclado numérico | + Teclado completo | + Usuario y contraseña)
- **Nombre** (predeterminado: `listaConDisenoPropio1`); **Filas de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno)
- **Apariencia**: **Título**; **Diseño del ítem** (lista: elija un elemento); **Campo que identifica el ítem**; **Orientación** (opciones: Vertical | Horizontal; predeterminado: Vertical); **Ítems en paralelo** (predeterminado: `1`); **Ajustar los ítems al tamaño de la lista** (casilla, viene marcada); **Espacio entre los ítems** (predeterminado: `8`); **Máximo de ítems** (predeterminado: `200`); **Mostrar en páginas** (casilla, viene desmarcada); **Texto con la lista vacía** (predeterminado: `Sin filas`); **Fondo** (predeterminado: sin color); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)
- Con **Mostrar en páginas** = marcada: aparece **Ítems por página** (predeterminado: `10`); **Altura de los botones de página (px)** (predeterminado: `44`)

#### Panel del elemento "Botón de navegación"

- **Nombre** (predeterminado: `botonDeNavegacion1`)
- **Apariencia**: **Texto** (predeterminado: `Botón de navegación`); **Acción** (opciones: Abrir una pantalla | Abrir una pantalla como ventana | Volver | Ir a la pantalla principal | Cerrar la ventana; predeterminado: Abrir una pantalla); **Pantalla** (lista: elija un elemento); **Tamaño del texto** (predeterminado: `18`); **Color** (predeterminado: `#0B0D10`); **Negrita** (casilla, viene marcada); **Fondo** (predeterminado: `#FACC15`); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)

#### Panel de la pantalla (nada seleccionado)

- **Nombre** (predeterminado: `Inicio`)
- **Fondo** (predeterminado: `#10141a`)
- **Pantalla principal (el panel se abre en ella)** (casilla, viene marcada)
- **Pantalla común, detrás de todas las demás** (casilla, viene desmarcada)
- **Ancho** (predeterminado: `1920`)
- **Alto** (predeterminado: `1080`)
- Botones: **Propiedades**, **Eventos**, **Sin color**, **DataHawk**, **Metálico**, **Líneas**

### Reglas

En el área **Reglas** de un elemento: cuando la condición vale, cambia el color, el fondo, el texto, si aparece, si parpadea o, en un comando, si está **Habilitado**. Si valen varias, gana la última de la lista. En el elemento **Icono**, las automatizaciones funcionan al revés: vale la **primera** que coincide. Ponga la falla antes de la marcha.

### Símbolos industriales, cintas y seguimiento

Los grupos **Símbolos industriales** (bomba, motor, válvula, robot, tuberías...) y **Cintas y transporte** (cintas, desviador, elevador, AGV...) tienen tres aspectos: **DataHawk** (predeterminado), **Metálico** y **Líneas**. El **Aspecto** de toda la HMI está en el panel de la pantalla, sin nada seleccionado; cada símbolo puede tener el suyo. Una HMI hecha antes de la 1.0.24 aparece con el aspecto DataHawk después de la actualización.

El elemento **Seguimiento** muestra productos que avanzan por una cinta. **Dónde está cada producto** define de dónde viene la posición:

- **Por la posición medida**: una lista con un campo de posición, un tag solo con la posición o un tag por producto. El mínimo y el máximo indican el tramo que muestra la cinta.
- **En fila, en el orden de la lista**: la primera fila es el producto más cercano a la salida; cuando sale de la lista, los demás avanzan.
- **Por sensores a lo largo de la cinta**: un tag por sensor, en el orden del movimiento. Entre dos sensores la posición es estimada y el producto queda semitransparente. Un código en lugar de encendido/apagado identifica el producto.

Para seguir el producto por varias cintas, conecte la misma lista en cada una, con el rango de cada una (0 a 100, 100 a 126). El color viene de un campo de la lista, con un color (`#22C55E`) o un estado traducido en **Color de cada estado** (`OK=#22C55E, NOK=#EF4444`). La forma del producto puede ser un icono o una imagen de hasta 1,4 MB, igual para todos los productos de ese elemento. El evento **Clic en una fila** lleva el producto tocado a la automatización. Sin lectura, los productos desaparecen.

Las piezas que se tocan reciben solas una unión, como una brida en los tubos o una placa en las cintas. En el editor, las cintas, los tubos y las piezas que se montan se pegan al extremo más cercano al moverlas, estirarlas o soltarlas desde la paleta. Mantenga **Alt** para mover libremente; con la cuadrícula apagada, nada se pega. No hay nada que conectar ni configurar.

#### Panel del elemento "Seguimiento"

- **Nombre** (predeterminado: `seguimiento1`); **Filas de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno)
- **Productos con tag propio**: **Valor de** (opciones: La misma del elemento | Tag | Variable local | Datos de esta HMI; predeterminado: La misma del elemento); **Texto**; **Unidad**; color (`#RRGGBB`)
- **Apariencia**: **Título**; **Dónde está cada producto** (opciones: Por la posición medida | En fila, en el orden de la lista | Por sensores a lo largo de la cinta; predeterminado: Por la posición medida); **Mínimo** (predeterminado: `0`); **Máximo** (predeterminado: `100`); **Campo de la posición** (predeterminado: `position`); **Campo que identifica el ítem** (predeterminado: `id`); **Columna del nombre** (predeterminado: `id`); **Campo del color o del estado** (predeterminado: `status`); **Color de cada estado** (predeterminado: `OK=#22C55E, NOK=#EF4444`); **Tiempo del movimiento (ms, vacío = automático)**; **Trayecto** (opciones: Recta | Curva de 90°; predeterminado: Recta); **Vista** (opciones: De lado | Desde arriba; predeterminado: Desde arriba); **Sentido** (opciones: Derecha | Izquierda; predeterminado: Derecha); **Giro** (opciones: 0° | 90° | 180° | 270°; predeterminado: 0°); **Mostrar la cinta** (casilla, viene marcada); **Color** (predeterminado: `#22C55E`); **Forma** (opciones: Caja | Palé | Fardo o saco | Neumático | Tambor | Botella | Icono | Imagen; predeterminado: Caja); **Tamaño del producto** (predeterminado: `56`); **Color del producto** (predeterminado: `#C08A52`); **Máximo de ítems** (predeterminado: `100`)
- Con **Dónde está cada producto** = En fila, en el orden de la lista: aparece **Lugares en la cinta** (predeterminado: `6`); desaparece **Mínimo**, **Máximo**, **Campo de la posición**
- Con **Dónde está cada producto** = Por sensores a lo largo de la cinta: aparece **Quitar si no llega al próximo sensor (segundos)** (predeterminado: `10`); desaparece **Filas de**, **Mínimo**, **Máximo**, **Campo de la posición**, **Campo que identifica el ítem**, **Columna del nombre**, **Campo del color o del estado**, **Color de cada estado**, **Máximo de ítems**
- Con **Trayecto** = Curva de 90°: aparece **Ancho de la cinta** (predeterminado: `80`); desaparece **Vista**
- Con **Mostrar la cinta** = desmarcada: desaparece **Color**
- Con **Forma** = Imagen: aparece **Imagen** (archivo)

#### Panel del elemento "Motor" (los demás símbolos son parecidos)

- **Nombre** (predeterminado: `motor1`); **Valor de** (opciones: Ninguno | Tag | Variable local | Datos de esta HMI; predeterminado: Ninguno)
- **Apariencia**: **Título**; **Color encendido** (predeterminado: `#22C55E`); **Color apagado** (predeterminado: `#4B5563`); **Giro** (opciones: 0° | 90° | 180° | 270°; predeterminado: 0°); **Reflejar** (casilla, viene desmarcada)

### Cámara en la pantalla

El elemento **Cámara** muestra en vivo una cámara ya registrada en Dispositivos. Opciones: la cámara, el título, el ajuste, el fondo, el borde y **Máximo de imágenes por segundo (vacío = todas)**. Quien está delante del panel ve la cámara sin iniciar sesión: publicar la HMI libera solo las cámaras que están en sus pantallas. Sin una imagen nueva durante 3 segundos, la última queda atenuada, con el motivo encima.

- **Nombre** (predeterminado: `camara1`); **Cámara** (lista: elija un elemento)
- **Apariencia**: **Título**; **Ajuste** (opciones: Imagen completa | Rellenar, recortando | Estirar; predeterminado: Imagen completa); **Máximo de imágenes por segundo (vacío = todas)**; **Fondo** (predeterminado: `#0B0D10`); **Borde** (predeterminado: sin color); **Esquinas redondeadas** (predeterminado: `8`)

### Anclaje

Con un elemento seleccionado, la pestaña **Propiedades** tiene **Acoplamiento** y **Anclaje**, como Dock y Anchor de Windows Forms. El acoplamiento pega el elemento al borde elegido y ocupa todo el lado; **Rellenar** usa el espacio que quede. El que está más atrás se acopla primero (**Enviar al fondo**). El anclaje no mueve el elemento: en un monitor de otra proporción, el elemento anclado mantiene la distancia a los bordes marcados; con dos bordes opuestos, se estira. Sin ancla, acompaña el centro.

### Eventos

Con un elemento seleccionado, la pestaña **Eventos** asocia una acción a cada evento: **Clic**, **Doble clic**, **Pulsar**, **Soltar** y **Valor modificado**. Cada elemento muestra solo los eventos que tiene. Las acciones son las mismas de los comandos (sección siguiente).

- El comando del **Botón** y el del elemento de **Lista con diseño propio** también están en la pestaña **Eventos**.
- El segundo clic de un doble clic ejecuta solo **Doble clic**; el primero ejecuta también **Clic**.
- **Valor modificado** ocurre después de enviar el valor introducido en el panel. Un cambio que viene del PLC no cuenta.
- Si la conexión se cae con el dedo en la pantalla, **Soltar** puede no ocurrir. Para encender algo solo mientras se presiona, use el botón con **Solo mientras se pulsa**, que se apaga solo.
- Otros eventos: **Mantener pulsado**, **El ratón entra**, **El ratón sale**, **Se encendió**, **Se apagó**, **Empezó a escribir**, **Terminó de escribir**, **Lista abierta**, **Lista cerrada**, **Clic en una fila** y **Doble clic en un ítem**. Los de fila existen en tablas y listas, y `{campo}` en el valor envía ese campo de la fila.
- Sin nada seleccionado, la misma pestaña tiene los eventos de la pantalla: **Pantalla abierta**, **La pantalla pasó al frente**, **La pantalla dejó el frente** y **Pantalla cerrada**.
- El **+** junto a un evento crea en este proyecto un disparador del tipo **Bajo demanda** con el nombre del elemento y del evento (`boton1_Click`) y asocia los dos. El **Nombre** del elemento está en **Propiedades**.
- El proyecto de HMI tiene la pestaña **Triggers**, con todos los tipos de disparador. Valen apenas se guardan; las pantallas, solo después de publicar.

### Datos

Pestaña **Datos** › **Nuevos datos**. Alimenta tablas, listas, gráficos y valores:

| Tipo | Qué es |
|---|---|
| Bloque C# | Un bloque de la biblioteca. Para una tabla, devuelva un array de objetos en una salida `json` |
| Tabla | Tabla o view de la base de datos local |
| Consulta | Un `SELECT` en la base de datos local, solo lectura, hasta 10 s |
| Datasource | Procedure, tabla o view mapeada en Fuentes de datos, hasta 200 filas |

- **Actualizar cada (segundos)**: predeterminado 5 s. Solo se ejecuta con algún panel abierto.
- La procedure se ejecuta en cada intervalo: use solo las que consultan. Para escribir, use un botón que dispara una automatización.
- Una variable JSON con una lista también sirve de filas.

#### Formulario "Nuevos datos"

Abrir: editor de la HMI › pestaña **Datos** › **Nuevos datos**.

- Elija: **Bloque C#** (predeterminado), **Tabla**, **Consulta**, **Datasource**
- **Nombre** (obligatorio)
- **Bloque de la biblioteca** (lista: elija un elemento)
- **Actualizar cada (segundos)** (predeterminado: `5`)
- Con **Tabla**: aparece **Tabla o vista** (lista: elija un elemento); **Ordenar por** (opciones: Ninguno); **Orden** (opciones: Ascendente | Descendente; predeterminado: Ascendente); **Máximo de filas** (predeterminado: `100`); desaparece **Bloque de la biblioteca**, **Abrir la biblioteca de código**
- Con **Consulta**: aparece **SQL (solo lectura)** (ej.: `SELECT * FROM orders ORDER BY id DESC`); **Máximo de filas** (predeterminado: `100`); desaparece **Bloque de la biblioteca**, **Abrir la biblioteca de código**
- Con **Datasource**: aparece **Datasource** (lista: elija un elemento); **Procedure, tabla o vista mapeada** (lista: elija un elemento); **Filtro (sin WHERE)** (ej.: `status = 1`); **Ordenar por** (ej.: `id DESC`); **Máximo de filas** (predeterminado: `100`); desaparece **Bloque de la biblioteca**, **Abrir la biblioteca de código**
- Al elegir un elemento en **Bloque de la biblioteca**: aparece **un campo por cada entrada del bloque** (opciones: Valor predeterminado | Valor fijo | Tag | Variable local; predeterminado: Valor predeterminado)
- Botones: **Abrir la biblioteca de código**, **Probar**, **Guardar**

### Comandos

Los elementos del grupo Comandos escriben en un tag o variable, o disparan una automatización.

- **Escribir un valor**, **Invertir (encender/apagar)**, **Pulso** (50 ms a 60 s), **Sumar al valor actual**, **Escribir el valor introducido** (con mínimo y máximo), **Escribir la opción elegida**, **Encender y apagar**.
- **Solo mientras se pulsa**: enciende al presionar y apaga al soltar. Si el panel se cierra o pierde la red, el DataHawk lo apaga en unos 2 segundos. No es una función de seguridad.
- **Ejecutar una automatización**: elija un disparador del tipo **Bajo demanda**. El nodo Disparador recibe el valor, el panel, la pantalla, el elemento y el evento. Si la automatización falla, el panel muestra el error. Un nuevo toque mientras está en ejecución se rechaza.
- **Pregunta antes de enviar (opcional)**: pide confirmación al operador.
- Bloquear en la pantalla no basta: lo que no puede ocurrir debe impedirse en el PLC.
- **Pedir usuario y contraseña antes**: elija un cuadro de diálogo de tipo **Usuario y contraseña**. El servidor revisa la contraseña junto con el comando y rechaza lo que llegue sin ella. No vale en **Solo mientras se pulsa**.
- **Comandos** (en el proyecto) guarda el registro de los últimos 90 días.

### Cuadros de diálogo

Pestaña **Diálogos** del editor de la HMI › **Nuevo cuadro de diálogo**. Tipos: **Mensaje**, **Teclado numérico**, **Teclado completo**, **Usuario y contraseña**. Los cuadros son del proyecto, y varios elementos pueden abrir el mismo. Valen después de publicar.

- Para abrir uno: en el comando de un botón o en la pestaña **Eventos**, elija **Abrir un cuadro de diálogo**. No vale en **Valor modificado**, **Se encendió** ni **Se apagó**.
- **Mensaje**: icono, título, texto y hasta 4 botones. Cada botón puede ejecutar una acción y abrir una pantalla. Un botón sin acción solo cierra el mensaje. `{value}` en el título o en el texto muestra el valor conectado al cuadro.
- Alerta que se abre sola: en el mensaje, **Abrir cuando se cumpla una condición**. Aparece en todos los paneles abiertos de esta HMI, en cualquier pantalla. Después de cerrarlo, solo aparece de nuevo cuando la condición termine y vuelva. Para que una automatización abra un mensaje, escribe en una variable y la condición mira esa variable. No es un registro de alarmas: sin un panel abierto, no se avisa a nadie.
- **Usuario y contraseña**: **Quién puede entrar** (**Cualquier usuario de DataHawk**, **Solo administradores** o **Usuarios elegidos**). Usa los usuarios de DataHawk. El servidor comprueba la contraseña y el panel no queda con la sesión abierta: se pide cada vez. La automatización recibe el nombre en `user`. Pedir contraseña para abrir una pantalla protege solo ese camino: lo que no se puede hacer sin contraseña necesita **Pedir usuario y contraseña antes** en el propio comando.
- El campo numérico, el campo de texto y el del lector ya abren su propio teclado: no necesitan un cuadro.

### Lista con diseño propio

Repite un dibujo para cada fila de los datos.

1. Arrastre **Lista con diseño propio** y elija **Filas de**.
2. **Nuevo diseño** crea el dibujo del elemento. En él, use **Campo del ítem** o `{campo}` en los textos.
3. Indique el **Campo que identifica el ítem** (ejemplo: `id`).
4. En **Al tocar el ítem**, escriba un valor o dispare una automatización. La automatización recibe `item` (JSON, use Leer JSON) e `index` (empieza en 0).

No entran en el diseño del elemento: Lista con diseño propio, Lista de alarmas, Lector de código, Cámara.

### Dónde se abre la HMI

- **Monitores de la computadora del DataHawk**: en Proyectos, icono de monitor (**Monitores**). Elija la HMI de cada monitor, o **Todos los monitores**, y guarde. Se abre solo, en pantalla completa, siempre que la computadora arranca. Con escritorio gráfico, configure el inicio de sesión automático del usuario en el sistema.
- **Otra computadora**: en la misma pantalla, **Usar monitores de otro ordenador** y **Descargar instalador**. El código vale 30 minutos y un solo uso.
- **Tableta u otro equipo con navegador**: **Paneles** › **Nuevo panel** genera un enlace. Ábralo una vez en el equipo. El enlace da acceso a los comandos: no lo comparta.
- **Con usuario**: quien inicia sesión ve la HMI; Admin manda y Viewer solo mira.

#### Ventana "Monitores"

Abrir: **Proyectos** › icono **Monitores**.

- Botones: **Usar monitores de otro ordenador**, **Guardar**

#### Ventana "Paneles"

Abrir: proyecto HMI › **Paneles** › **Nuevo panel**.

- **Nombre** (Ej.: Panel de la línea 1)
- **Empieza en la pantalla** (lista: elija un elemento)
- Botones: **Usar monitores de otro ordenador**, **Registrar y crear enlace**, **Guardar**

### Elementos

"Muestra" es lo que el elemento recibe en **Valor de** o **Filas de** (en los comandos, el campo es **Mostrar el estado de**).

#### Básicos

- **Texto**. Opciones: Texto; Tamaño del texto; Color; Alineación del texto (Izquierda, Centro, Derecha); Negrita; Fondo; Borde; Esquinas redondeadas.
- **Imagen**. Opciones: Imagen; Ajuste (Imagen completa, Rellenar, recortando, Estirar); Fondo; Borde; Esquinas redondeadas.
- **Cámara**. Opciones: Título; Ajuste (Imagen completa, Rellenar, recortando, Estirar); Máximo de imágenes por segundo (vacío = todas); Fondo; Borde; Esquinas redondeadas.
- **Icono**. Muestra: un valor. Elementos: automatizaciones de color y efecto. Opciones: Icono; Título; Color; Grosor; Rotación (grados); Fondo; Borde; Esquinas redondeadas.
- **Fecha y hora**. Opciones: Mostrar (Fecha y hora, Fecha, Hora); Mostrar segundos; Tamaño del texto; Color; Alineación del texto (Izquierda, Centro, Derecha); Negrita; Fondo; Borde; Esquinas redondeadas.
- **Panel**. Opciones: Título; Tamaño del texto; Color; Fondo; Borde; Esquinas redondeadas.
- **Rectángulo**. Opciones: Fondo; Borde; Esquinas redondeadas.
- **Elipse**. Opciones: Fondo; Borde.
- **Línea**. Opciones: Color; Grosor; Discontinuo.
- **Flecha**. Opciones: Color; Grosor; Sentido (Derecha, Izquierda, Arriba, Abajo); Discontinuo.

#### Valores

- **Valor**. Muestra: un valor. Opciones: Unidad; Decimales; Tamaño del texto; Color; Alineación del texto (Izquierda, Centro, Derecha); Negrita; Fondo; Borde; Esquinas redondeadas.
- **Tarjeta de indicador**. Muestra: un valor. Opciones: Título; Unidad; Decimales; Color; Mostrar tendencia reciente; Período mostrado (segundos); Fondo; Borde; Esquinas redondeadas.
- **Display digital**. Muestra: un valor. Opciones: Decimales; Unidad; Color; Fondo; Borde; Esquinas redondeadas.
- **Balanza**. Muestra: un valor. Elementos: valores (uno por serie). Opciones: Título; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de; Texto por debajo del rango; Texto dentro del rango; Texto por encima del rango; Fondo; Borde; Esquinas redondeadas.
- **Texto por estado**. Muestra: un valor. Elementos: estados. Opciones: Tamaño del texto; Color; Negrita; Fondo; Borde; Esquinas redondeadas.

#### Indicadores

- **Lámpara**. Muestra: un valor encendido/apagado. Opciones: Título; Color encendido; Color apagado; Forma (Redonda, Cuadrada).
- **Encendido/apagado**. Muestra: un valor encendido/apagado. Opciones: Color encendido; Color apagado; Texto encendido; Texto apagado.
- **Torre de luces**. Muestra: un valor. Elementos: luces. Opciones: Título.
- **Barra de progreso**. Muestra: un valor. Opciones: Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de; Mostrar el valor; Esquinas redondeadas.
- **Anillo de progreso**. Muestra: un valor. Opciones: Título; Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de; Grosor.
- **Nivel vertical**. Muestra: un valor. Opciones: Título; Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de; Mostrar el valor.

#### Medidores

- **Medidor semicircular**. Muestra: un valor. Opciones: Título; Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de.
- **Reloj de aguja**. Muestra: un valor. Opciones: Título; Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de; Divisiones de la escala.
- **Termómetro**. Muestra: un valor. Opciones: Título; Mínimo; Máximo; Unidad; Decimales; Color; Mostrar el valor.
- **Escala con rangos**. Muestra: un valor. Opciones: Título; Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de.

#### Gráficos

- **Tendencia**. Elementos: valores (uno por serie). Opciones: Título; Período mostrado (segundos); Mínimo; Máximo; Unidad; Decimales; Mostrar leyenda; Fondo; Borde; Esquinas redondeadas.
- **Gráfico de columnas**. Muestra: una lista de filas (opcional). Elementos: valores (uno por serie). Opciones: Título; Unidad; Decimales; Mínimo; Máximo; Columna del nombre; Columna del valor; Mostrar el valor; Fondo; Borde; Esquinas redondeadas.
- **Gráfico de barras**. Muestra: una lista de filas (opcional). Elementos: valores (uno por serie). Opciones: Título; Unidad; Decimales; Máximo; Columna del nombre; Columna del valor; Fondo; Borde; Esquinas redondeadas.
- **Gráfico de anillo**. Muestra: una lista de filas (opcional). Elementos: valores (uno por serie). Opciones: Título; Unidad; Decimales; Columna del nombre; Columna del valor; Mostrar leyenda; Fondo; Borde; Esquinas redondeadas.

#### Listas y tablas

- **Tabla**. Muestra: una lista de filas. Opciones: Título; Columnas (vacío = todas); Tamaño del texto; Decimales; Color; Filas alternas; Máximo de ítems; Mostrar en páginas; Ítems por página; Altura de los botones de página (px); Fondo; Borde; Esquinas redondeadas.
- **Lista**. Muestra: una lista de filas. Opciones: Título; Columna del nombre; Columna de la segunda línea; Columna del valor; Unidad; Decimales; Tamaño del texto; Color; Máximo de ítems; Mostrar en páginas; Ítems por página; Altura de los botones de página (px); Fondo; Borde; Esquinas redondeadas.
- **Lista con diseño propio**. Muestra: una lista de filas. Al tocar el elemento: Ejecutar una automatización, Escribir un valor, Abrir un cuadro de diálogo. Opciones: Título; Diseño del ítem; Campo que identifica el ítem; Orientación (Vertical, Horizontal); Ítems en paralelo; Ajustar los ítems al tamaño de la lista; Espacio entre los ítems; Máximo de ítems; Mostrar en páginas; Ítems por página; Altura de los botones de página (px); Texto con la lista vacía; Fondo; Borde; Esquinas redondeadas.
- **Lista de valores**. Elementos: valores (uno por serie). Opciones: Título; Decimales; Tamaño del texto; Color; Máximo de ítems; Mostrar en páginas; Ítems por página; Altura de los botones de página (px); Fondo; Borde; Esquinas redondeadas.
- **Lista de estados**. Elementos: valores (uno por serie). Opciones: Título; Color encendido; Color apagado; Tamaño del texto; Color; Máximo de ítems; Mostrar en páginas; Ítems por página; Altura de los botones de página (px); Fondo; Borde; Esquinas redondeadas.
- **Lista de alarmas**. Elementos: alarmas. Opciones: Título; Tamaño del texto; Texto sin alarma; Parpadear mientras esté activa; Máximo de ítems; Mostrar en páginas; Ítems por página; Altura de los botones de página (px); Fondo; Borde; Esquinas redondeadas.

#### Símbolos industriales

- **Tanque**. Muestra: un valor. Opciones: Título; Aspecto; Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de; Mostrar el valor.
- **Silo**. Muestra: un valor. Opciones: Título; Aspecto; Mínimo; Máximo; Unidad; Decimales; Color; Alerta por debajo de; Alerta por encima de; Mostrar el valor.
- **Tolva**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Bomba**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Motor**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Válvula**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Ventilador**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Mezclador**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Calentador**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Cilindro**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Tubería**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Sentido (Derecha, Izquierda, Arriba, Abajo).
- **Codo de tubería**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Grosor; Invertir el sentido; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Te de tubería**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Grosor; Invertir el sentido; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Sensor**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Robot**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Máquina**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Tablero eléctrico**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Valla de protección**. Opciones: Título; Aspecto; Color; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Estructura**. Opciones: Título; Aspecto; Tipo (Perfil, Celosía, Viga I); Color; Giro (0°, 90°, 180°, 270°); Reflejar.

#### Cintas y transporte

- **Seguimiento**. Muestra: una lista de filas (opcional). Elementos: valores (uno por serie). Opciones: Título; Aspecto; Dónde está cada producto (Por la posición medida, En fila, en el orden de la lista, Por sensores a lo largo de la cinta); Mínimo; Máximo; Lugares en la cinta; Quitar si no llega al próximo sensor (segundos); Campo de la posición; Campo que identifica el ítem; Columna del nombre; Campo del color o del estado; Color de cada estado; Tiempo del movimiento (ms, vacío = automático); Trayecto (Recta, Curva de 90°); Vista (De lado, Desde arriba); Ancho de la cinta; Sentido (Derecha, Izquierda); Giro (0°, 90°, 180°, 270°); Mostrar la cinta; Color; Forma (Caja, Palé, Fardo o saco, Neumático, Tambor, Botella, Icono, Imagen); Icono; Imagen; Tamaño del producto; Color del producto; Máximo de ítems.
- **Cinta transportadora**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Vista (De lado, Desde arriba); Sentido (Derecha, Izquierda); Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°).
- **Transportador de rodillos**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Sentido (Derecha, Izquierda); Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°).
- **Curva de cinta**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Ancho de la cinta; Invertir el sentido; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Cinta inclinada**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Invertir el sentido; Color encendido; Color apagado; Reflejar.
- **Desviador**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Mesa giratoria**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Elevador**. Muestra: un valor. Opciones: Título; Aspecto; Mínimo; Máximo; Mostrar la carga; Color encendido; Color.
- **Tornillo transportador**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Sentido (Derecha, Izquierda); Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°).
- **Rampa**. Opciones: Título; Aspecto; Color; Reflejar.
- **Tope**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Pórtico de lectura**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado.
- **AGV**. Muestra: un valor encendido/apagado. Opciones: Título; Aspecto; Color encendido; Color apagado; Giro (0°, 90°, 180°, 270°); Reflejar.
- **Producto**. Opciones: Título; Aspecto; Forma (Caja, Palé, Fardo o saco, Neumático, Tambor, Botella, Icono, Imagen); Icono; Imagen; Color; Giro (0°, 90°, 180°, 270°); Reflejar.

#### Comandos

- **Botón**. Muestra: un valor encendido/apagado (opcional). Comando: Escribir un valor, Invertir (encender/apagar), Solo mientras se pulsa, Pulso, Sumar al valor actual, Ejecutar una automatización, Abrir un cuadro de diálogo. Opciones: Texto; Texto encendido; Tamaño del texto; Color; Negrita; Fondo; Color encendido; Borde; Esquinas redondeadas.
- **Interruptor**. Muestra: un valor encendido/apagado (opcional). Comando: Encender y apagar, Ejecutar una automatización. Opciones: Texto; Tamaño del texto; Color; Color encendido; Color apagado; Fondo; Borde; Esquinas redondeadas.
- **Encender y apagar**. Muestra: un valor encendido/apagado (opcional). Comando: Encender y apagar, Ejecutar una automatización. Opciones: Texto encendido; Texto apagado; Tamaño del texto; Color encendido; Color apagado; Esquinas redondeadas.
- **Selector**. Muestra: un valor (opcional). Elementos: opciones. Comando: Escribir la opción elegida, Ejecutar una automatización. Opciones: Orientación (Horizontal, Vertical); Tamaño del texto; Color de la pantalla abierta; Esquinas redondeadas.
- **Lista de opciones**. Muestra: un valor (opcional). Elementos: opciones. Comando: Escribir la opción elegida, Ejecutar una automatización. Opciones: Título; Tamaño del texto; Color; Fondo; Borde; Esquinas redondeadas.
- **Campo numérico**. Muestra: un valor (opcional). Comando: Escribir el valor introducido, Ejecutar una automatización. Opciones: Título; Unidad; Decimales; Tamaño del texto; Color; Fondo; Borde; Esquinas redondeadas.
- **Más y menos**. Muestra: un valor (opcional). Comando: Sumar al valor actual. Opciones: Unidad; Decimales; Tamaño del texto; Color; Color de la pantalla abierta; Fondo; Borde; Esquinas redondeadas.
- **Control deslizante**. Muestra: un valor (opcional). Comando: Escribir el valor introducido, Ejecutar una automatización. Opciones: Título; Unidad; Decimales; Paso; Color; Mostrar el valor; Fondo; Borde; Esquinas redondeadas.
- **Campo de texto**. Muestra: un valor (opcional). Comando: Escribir el valor introducido, Ejecutar una automatización. Opciones: Título; Texto cuando está vacío; Tamaño del texto; Color; Fondo; Borde; Esquinas redondeadas.
- **Lector de código**. Muestra: un valor (opcional). Comando: Escribir el valor introducido, Ejecutar una automatización. Opciones: Título; Texto cuando está vacío; Tamaño del texto; Color; Fondo; Borde; Esquinas redondeadas.

#### Navegación

- **Botón de navegación**. Opciones: Texto; Acción (Abrir una pantalla, Abrir una pantalla como ventana, Volver, Ir a la pantalla principal, Cerrar la ventana); Pantalla; Tamaño del texto; Color; Negrita; Fondo; Borde; Esquinas redondeadas.
- **Barra de navegación**. Opciones: Mostrar el nombre de la pantalla abierta; Tamaño del texto; Color; Fondo; Borde; Esquinas redondeadas.
- **Menú de pantallas**. Opciones: Orientación (Horizontal, Vertical); Ocultar pantallas (nombres, separados por comas); Tamaño del texto; Color; Color de la pantalla abierta; Fondo; Borde; Esquinas redondeadas.

El gráfico de **Tendencia** empieza vacío al abrir la pantalla: no busca historial antiguo. Para el historial, escriba en la base de datos local y use Gráfico de columnas o Tabla con datos del tipo Consulta.

Límites: 100 pantallas, 500 elementos por pantalla, 50 diseños, 50 datos, 100 cuadros de diálogo, imágenes de hasta 1,4 MB y 20 MB por proyecto.

## 11. Bases de datos

### Base de datos local

SQLite dentro del DataHawk, sin instalar nada. Sirve para registros, recetas, lotes y colas.

- Cree una tabla en la pantalla o en la **Consola SQL** (solo Admin). Varios comandos separados por `;`.
- Ejemplo de tabla con fecha automática:

```sql
CREATE TABLE produccion (
  id INTEGER PRIMARY KEY,
  creado_en TEXT DEFAULT (datetime('now','localtime')),
  linea INTEGER,
  cantidad REAL
);
```

- Use la sintaxis de SQLite: `datetime('now','localtime')`, `LIMIT 10`, `||` para concatenar. No existen `GETDATE()` ni `TOP`.
- Exporta e importa CSV, y descarga el archivo `.db`.
- Tiene su propia copia de seguridad, separada de la copia de configuración: Configuración › **General** › panel **Copia de seguridad y restauración** › **Copia de seguridad de la base local** (sección 14). También se puede descargar solo el archivo con **Descargar base de datos (.db)**.
- No borra registros antiguos por sí sola. Cree un disparador programado con Ejecutar SQL (base de datos local): `DELETE FROM produccion WHERE creado_en < datetime('now','localtime','-90 days')`.

#### Formulario "Nueva tabla"

Abrir: **Base de datos local** › **Nueva tabla**. Cada línea de la cuadrícula es una columna de la tabla, con nombre, tipo, **PK** (clave primaria), **Auto** (autoincremento), **Oblig.**, **Única** y valor predeterminado. La ventana ya se abre con la columna `id` y una segunda línea vacía: dele un nombre o haga clic en **Quitar columna**, si no la tabla no se crea. **Columna** agrega otra línea.

- **Nombre de la tabla** (obligatorio; ej.: lecturas, recetas, lotes)
- **Nombre de la columna** (predeterminado: `id`)
- **Tipo** (opciones: (cualquiera) | INTEGER | REAL | TEXT | NUMERIC | BOOLEAN | DATETIME | BLOB; predeterminado: INTEGER)
- **PK** (casilla, viene marcada)
- **Auto** (casilla, viene marcada)
- **Oblig.** (casilla, viene desmarcada)
- **Única** (casilla, viene desmarcada)
- **Valor predeterminado** (ej.: `predeterminado`)
- **WITHOUT ROWID (tabla organizada por la clave primaria)** (casilla, viene desmarcada)
- Botones: **Columna**, **Referencia a otra tabla (clave foránea)**, **Subir**, **Bajar**, **Quitar columna**, **Crear tabla**

#### Ventana "Importar CSV"

Abrir: **Base de datos local** › tabla › icono **Importar CSV**.

Elija el archivo `.csv` o `.txt` y haga clic en **Importar**. La primera línea del archivo tiene los nombres de las columnas; el separador (`;`, coma o tabulación) se detecta. Las filas se suman a las que ya existen.

### Fuentes de datos

SQL Server, MySQL/MariaDB, PostgreSQL (también en Azure y AWS) y Microsoft Access (solo en Windows, con el Access Database Engine x64).

1. **Fuentes de datos** › **Añadir base de datos** › complete el formulario › **Probar conexión** › **Agregar**.
2. En el panel **Objetos de la base de datos**, abra la tabla, view o procedure.
3. Marque las columnas o los parámetros y use **Mapear seleccionadas**. Solo lo que se mapeó aparece en las automatizaciones.

- **Consultar datos** muestra filas sin escribir. **Probar ejecución** ejecuta la procedure de verdad.
- ¿Cambió la estructura en la base? Use **Actualizar mapeo de objetos**.
- El mapeo no lee nada en ciclo. La lectura ocurre en los bloques de las automatizaciones y en los datos de la HMI.
- No existe un bloque para escribir SQL libre en una fuente de datos. Para UPDATE o DELETE en una base externa, cree una procedure en ella y llámela con el bloque Procedure.

#### Formulario "Nueva fuente de datos"

Abrir: **Fuentes de datos** › **Añadir base de datos** (o el icono de crear, en la parte superior de la lista).

El primer **Base de datos** es el tipo de servidor; el segundo es el nombre de la base. **Tipo** es la forma de autenticación.

- **Nombre** (obligatorio; ej.: `ERP Producción`)
- **Base de datos** (opciones: SQL Server | MySQL | PostgreSQL | Microsoft Access (solo en Windows, con el driver instalado); predeterminado: SQL Server)
- **Servidor (host o IP)** (ej.: `192.168.0.20`)
- **Instancia** (opcional)
- **Puerto** (ej.: `1433`)
- **Base de datos** (ej.: `Produccion`)
- **Tipo** (opciones: Usuario y contraseña | Windows (cuenta del servicio) | Entra ID · entidad de servicio | Entra ID · identidad administrada | AWS IAM (RDS); predeterminado: Usuario y contraseña)
- **Usuario**
- **Contraseña** (contraseña)
- **Cifrar conexión** (casilla, viene marcada)
- **Confiar en el certificado del servidor (sin validar)** (casilla, viene desmarcada)
- **Tiempo límite de conexión (ms)** (predeterminado: `5000`)
- **Tiempo límite de comando (s)** (predeterminado: `10`)
- **Reintentos de conexión** (predeterminado: `3`)
- Con **Base de datos** = MySQL: aparece **Puerto** (ej.: `3306`); desaparece **Instancia**
- Con **Base de datos** = PostgreSQL: aparece **Puerto** (ej.: `5432`); desaparece **Instancia**
- Con **Tipo** = Windows (cuenta del servicio): desaparece **Usuario**, **Contraseña**
- Con **Tipo** = Entra ID · entidad de servicio: aparece **Secreto del cliente (client secret)** (contraseña); **ID del inquilino (tenant)** (ej.: `00000000-0000-0000-0000-000000000000`); **ID de la aplicación (client ID)** (ej.: `00000000-0000-0000-0000-000000000000`); desaparece **Usuario**, **Contraseña**
- Con **Tipo** = Entra ID · identidad administrada: aparece **ID de la aplicación (client ID)** (opcional (identidad asignada por el usuario)); desaparece **Usuario**, **Contraseña**
- Botones: **Probar conexión**, **Agregar**

### Base de historial

Controller › Servicios › Base de datos histórica. Solo existe en un Gateway Controller y necesita SQL Server 2016 SP1 o más nuevo (Express sirve). Guarda lecturas, eventos y alertas por máquina. Las máquinas y métricas se registran en una instancia **Analytics**. Las automatizaciones escriben con **Registrar lecturas**, **Registrar evento** y **Registrar alerta**, que solo aparecen en la paleta cuando el servicio está disponible. Si la base se cae, los registros esperan en una cola.

## 12. Servicios

### API (REST y SOAP)

**Servicios › API**. Registre la conexión (URL base, autenticación, encabezados) y los **endpoints** (método, ruta y modelo del cuerpo). Cada `{parametro}` en la ruta o en el cuerpo se convierte en una entrada del bloque Llamar API.

- Autenticación: token Bearer, usuario y contraseña, clave de API en un encabezado; en SOAP, también WS-Security.
- En el modelo del cuerpo, `{parametro}` fuera de comillas entra como valor JSON y dentro de comillas entra como texto: `{"linea": "{linea}", "peso": {peso}}`.
- Elija campos de la respuesta para que salgan en puertos propios.
- En SOAP, **Importar del WSDL** crea las operaciones. La respuesta llega como JSON.
- **Probar** envía de verdad. Respuesta de hasta 2 MB.
- El DataHawk llama a las API, pero no es un servidor para recibir llamadas de otros sistemas en las automatizaciones (no hay webhook). Para recibir datos, use MQTT, servidor TCP, base de datos o archivo.

#### Formulario "Nueva API REST"

Abrir: **Servicios** › **API** › **Nueva API** › **REST** › **Continuar**. Sin ninguna API registrada, la pantalla muestra directamente el botón **+ API REST**.

- **Nombre** (obligatorio; ej.: `Telemetría Ejemplo`)
- **URL base** (obligatorio; ej.: `https://api.telemetria-ejemplo.com`)
- **Tipo** (opciones: sin autenticación | Bearer token | usuario y contraseña (HTTP Basic) | clave de API; predeterminado: Bearer token)
- **Token / contraseña / clave** (contraseña)
- **Encabezados fijos (uno por línea, Nombre: valor)** (ej.: `accept: application/json`)
- **Tiempo límite (ms)** (predeterminado: `15000`)
- **Aceptar certificado TLS no válido** (casilla, viene desmarcada)
- Con **Tipo** = sin autenticación: desaparece **Token / contraseña / clave**
- Con **Tipo** = usuario y contraseña (HTTP Basic): aparece **Usuario**
- Con **Tipo** = clave de API: aparece **Encabezado de la clave** (predeterminado: `X-API-Key`)
- Botones: **Guardar**

#### Formulario "Nuevo servicio SOAP"

Abrir: **Servicios** › **API** › **Nueva API** › **SOAP** › **Continuar**. Sin ninguna API registrada, la pantalla muestra directamente el botón **+ Servicio SOAP**.

- **Nombre** (obligatorio; ej.: `ERP Inventario`)
- **Dirección del servicio (endpoint SOAP)** (obligatorio; ej.: `https://erp.ejemplo.com/Stock.svc`)
- **Versión** (opciones: SOAP 1.1 | SOAP 1.2; predeterminado: SOAP 1.1)
- **WSDL (opcional)** (ej.: `dirección del servicio + ?wsdl`)
- **Tipo** (opciones: sin autenticación | usuario y contraseña (HTTP Basic) | WS-Security (usuario y contraseña en el sobre) | Bearer token | clave de API; predeterminado: sin autenticación)
- **Encabezados fijos (uno por línea, Nombre: valor)** (ej.: `X-Plant: North`)
- **Tiempo límite (ms)** (predeterminado: `30000`)
- **Aceptar certificado TLS no válido** (casilla, viene desmarcada)
- Con **Tipo** = usuario y contraseña (HTTP Basic) o WS-Security (usuario y contraseña en el sobre): aparece **Usuario**; **Token / contraseña / clave** (contraseña)
- Con **Tipo** = Bearer token: aparece **Token / contraseña / clave** (contraseña)
- Con **Tipo** = clave de API: aparece **Encabezado de la clave** (predeterminado: `X-API-Key`); **Token / contraseña / clave** (contraseña)
- Botones: **Guardar**

#### Formulario "Nuevo endpoint"

Abrir: **Servicios** › **API** › API › **Endpoint**.

- **Nombre** (obligatorio; ej.: `Añadir lecturas`)
- **Método** (opciones: GET | POST | PUT | PATCH | DELETE; predeterminado: POST)
- **Ruta (relativa a la URL base; acepta {param})** (obligatorio; predeterminado: `/`)
- **Descripción** (opcional)
- **Tipo del cuerpo** (opciones: ninguno (JSON libre))
- **Plantilla del cuerpo (usada cuando la entrada de cuerpo del bloque no está conectada)** (ej.: `{"records": [{"metricId": {metric}, "timestamp": {time}, "value": {value}}]}`)
- Con **Método** = GET: desaparece **Tipo del cuerpo**, **Usar el ejemplo del tipo como plantilla**, **Plantilla del cuerpo (usada cuando la entrada de cuerpo del bloque no está conectada)**
- Botones: **Usar el ejemplo del tipo como plantilla**, **Guardar**

### Carpetas compartidas

SMB (Windows, Samba, NAS), FTP/FTPS o una carpeta del propio servidor. Registre las **Credenciales** y después la carpeta. Los bloques copian y mueven archivos entre ellas. No existe un bloque para leer o escribir el contenido de un archivo: eso exige un bloque C#.

#### Formulario "Mapear carpeta compartida"

Abrir: **Servicios** › **Carpetas compartidas** › **Mapear carpeta**.

- Elija: **SMB** (predeterminado): SMB 3.1.1 (Windows, Samba, NAS); **FTP**: FTP / FTPS; **Local**: Carpeta de este servidor
- **Nombre** (obligatorio; ej.: `NAS de expedición`)
- **Servidor (nombre o IP)** (ej.: `192.168.0.20 o nas01`)
- **Puerto** (ej.: `445`)
- **Recurso compartido** (ej.: `datos`)
- **Carpeta base (opcional)** (predeterminado: `/`)
- **Credencial** (opciones: Ninguna (anónimo en FTP; cuenta del servicio en SMB de Windows))
- **Versión mínima de SMB** (opciones: SMB 3.1.1 (recomendado) | SMB 3.0 o superior | SMB 2.0 o superior (equipos antiguos); predeterminado: SMB 3.1.1 (recomendado))
- **Exigir cifrado SMB 3 (AES)** (casilla, viene desmarcada)
- **Tiempo límite (s)** (predeterminado: `15`)
- **Descripción (opcional)**
- Con **FTP**: aparece **Puerto** (ej.: `21`); **Cifrado** (opciones: Sin cifrado (FTP) | TLS explícito (FTPES, puerto 21) | TLS implícito (FTPS, puerto 990); predeterminado: Sin cifrado (FTP)); **Modo pasivo** (casilla, viene marcada); **Aceptar certificado no válido** (casilla, viene desmarcada); desaparece **Recurso compartido**, **Versión mínima de SMB**, **Exigir cifrado SMB 3 (AES)**
- Con **Local**: aparece **Ruta en el servidor de DataHawk** (ej.: `/var/datahawk/archivos o D:\Archivos`); desaparece **Servidor (nombre o IP)**, **Puerto**, **Recurso compartido**, **Carpeta base (opcional)**, **Credencial**, **Versión mínima de SMB**, **Exigir cifrado SMB 3 (AES)**
- Botones: **Probar conexión**, **Guardar**

#### Formulario "Nueva credencial"

Abrir: **Servicios** › **Carpetas compartidas** › icono **Nueva credencial (usuario y contraseña reutilizables)**.

- **Nombre** (obligatorio; ej.: `Usuario de producción`)
- **Usuario** (obligatorio; ej.: `operador o EMPRESA\operador`)
- **Dominio / grupo de trabajo (SMB, opcional)** (ej.: `EMPRESA`)
- **Contraseña** (contraseña)
- **Descripción (opcional)**
- Botones: **Guardar**

### Impresión

- **Etiquetas (ZPL)**: impresoras Zebra y compatibles, por red (puerto 9100) o por un dispositivo serie. Importe un `.prn` o `.zpl` de ZebraDesigner, BarTender o NiceLabel y cambie textos por `{campo}`.
- **Informes (A4)**: texto con marcas simples, enviado en PDF a una impresora IPP. Títulos `#`, tablas `|`, `**negrita**`, `{campo}`, listas `{#elementos}` ... `{/elementos}`.
- Cada campo se convierte en una entrada del bloque. Una lista recibe un array JSON, como `records` de Consultar base de datos local.

#### Formulario "Nueva impresora"

Abrir: **Servicios** › **Impresión** › **Nueva impresora**.

- Elija: **Etiquetas (ZPL)** (predeterminado); **Impresora común (IPP)**
- **Nombre** (obligatorio; ej.: `Zebra expedición`)
- **Conexión** (opciones: Red (TCP, puerto 9100) | Dispositivo registrado (serie/USB-COM, socket); predeterminado: Red (TCP, puerto 9100))
- **IP o nombre[:puerto]** (ej.: `192.168.0.60 o 192.168.0.60:9100`)
- **Resolución** (opciones: 203 dpi (8 puntos/mm) | 300 dpi (12 puntos/mm) | 600 dpi (24 puntos/mm); predeterminado: 203 dpi (8 puntos/mm))
- **Acentos en UTF-8: insertar ^CI28 cuando el diseño no elige la codificación** (casilla, viene marcada)
- **Tiempo límite (s)** (predeterminado: `10`)
- **Intentos por trabajo** (predeterminado: `3`)
- **Intervalo entre intentos (s)** (predeterminado: `5`)
- **Descripción**
- **Activa (recibe trabajos)** (casilla, viene marcada)
- Con **Impresora común (IPP)**: aparece **Dirección IPP** (ej.: `ipp://192.168.0.50/ipp/print o ipp://servidor:631/printers/cola`); **Papel** (opciones: A4 (210 × 297 mm) | A5 (148 × 210 mm) | Carta (Letter) | Oficio (Legal) | Predeterminado de la impresora; predeterminado: A4 (210 × 297 mm)); **Doble cara** (opciones: Predeterminado | Una cara | Doble cara (borde largo) | Doble cara (borde corto); predeterminado: Predeterminado); **Color** (opciones: Predeterminado | Blanco y negro | En color; predeterminado: Predeterminado); **Usuario (opcional)** (ej.: `DataHawk`); **Aceptar certificado autofirmado (ipps://)** (casilla, viene marcada); desaparece **Conexión**, **IP o nombre[:puerto]**, **Resolución**, **Acentos en UTF-8: insertar ^CI28 cuando el diseño no elige la codificación**
- Con **Conexión** = Dispositivo registrado (serie/USB-COM, socket): aparece **Dispositivo** (lista: elija un elemento); desaparece **IP o nombre[:puerto]**
- Botones: **Probar conexión**, **Guardar**

#### Ventana "Límites de la cola" de impresión

Abrir: **Servicios** › **Impresión** › **Cola de impresión** › **Límites de la cola** (solo owner).

- **Máximo de trabajos en espera** (obligatorio; predeterminado: `1000`)
- **Máximo de memoria (MB)** (obligatorio; predeterminado: `200`)
- Botones: **Guardar**

#### Editor de la etiqueta

Abrir: **Servicios** › **Impresión** › **Nueva etiqueta**, dele un **Nombre** y haga clic en **Crear**.

- **Ancho mm** (predeterminado: `100`)
- **Alto mm** (predeterminado: `50`)
- **Resolución de la impresora** (opciones: 203 dpi | 300 dpi | 600 dpi; predeterminado: 203 dpi)
- **Impresora predeterminada del diseño** (opciones: Impresora predeterminada…)
- **Ejemplos** (casilla, viene marcada)
- **Zoom** (opciones: Ajustar | Tamaño real | 2× | 1 punto = 1 px; predeterminado: Ajustar)
- Botones: **Importar**, **Imprimir…**, **Guardar**, **Más opciones**, **Texto**, **Campo**, **Código**, **QR**, **Recuadro**, **Línea**, **Imagen**

#### Editor del informe

Abrir: **Servicios** › **Impresión** › **Nuevo informe**, dele un **Nombre** y haga clic en **Crear**.

- **Margen mm** (predeterminado: `15`)
- **Fuente** (predeterminado: `10`)
- **N.º de página** (casilla, viene marcada)
- **Ejemplos** (casilla, viene marcada)
- Botones: **Imprimir…**, **Guardar**, **Más opciones**, **Título**, **Negrita**, **Campo**, **Tabla**, **Lista de elementos**, **Línea**, **Nueva página**

### Correo

Controller › Servicios › Correo. Cuenta SMTP: relay sin inicio de sesión, usuario y contraseña, contraseña de aplicación, u OAuth de Microsoft y Google. **Comprobar** prueba y envía un correo de prueba. En el bloque **Enviar email**, los campos entre llaves en el asunto y en el texto se convierten en entradas; `{date}` y `{time}` ya vienen completados. Evite enviar un correo por ciclo: use "Basado en valores", y no "Siempre (intervalo fijo)".

#### Formulario "Nueva cuenta de email"

Abrir: **Controller** › **Servicios** › **Correo** › **Nueva cuenta** (solo owner).

- **Proveedor** (opciones: Otro servidor SMTP | Microsoft 365 | Outlook.com / Hotmail | Gmail / Google Workspace; predeterminado: Otro servidor SMTP)
- **Nombre de la cuenta** (obligatorio; ej.: `Alertas de la fábrica`)
- **Servidor** (obligatorio; ej.: `smtp.empresa.com`)
- **Puerto** (predeterminado: `587`)
- **Seguridad** (opciones: Automática | STARTTLS | SSL/TLS | Sin cifrado; predeterminado: Automática)
- **Login** (opciones: Usuario y contraseña | Sin inicio de sesión; predeterminado: Usuario y contraseña)
- **Usuario**
- **Contraseña o contraseña de aplicación** (contraseña)
- **Email del remitente** (igual al usuario)
- **Nombre del remitente** (ej.: `DataHawk`)
- **Responder a**
- **Límite por hora (0 = sin límite)** (predeterminado: `100`)
- **Intentos de envío** (predeterminado: `4`)
- **Tiempo límite (ms)** (predeterminado: `20000`)
- **Aceptar certificado no confiable (servidor interno)** (casilla, viene desmarcada)
- **Enviar prueba a (opcional)** (ej.: `usted@empresa.com`)
- Con **Proveedor** = Microsoft 365: aparece **Buzón (email)**; **ID de la aplicación (cliente)**; **ID del inquilino (tenant)**; desaparece **Servidor**, **Puerto**, **Seguridad**, **Usuario**, **Contraseña o contraseña de aplicación**
- Con **Proveedor** = Outlook.com / Hotmail: aparece **Buzón (email)**; **ID de la aplicación (cliente)**; desaparece **Servidor**, **Puerto**, **Seguridad**, **Login**, **Usuario**, **Contraseña o contraseña de aplicación**
- Con **Proveedor** = Gmail / Google Workspace: aparece **Contraseña de aplicación** (contraseña); desaparece **Servidor**, **Puerto**, **Seguridad**, **Contraseña o contraseña de aplicación**
- Con **Login** = Sin inicio de sesión: desaparece **Usuario**, **Contraseña o contraseña de aplicación**
- Botones: **Comprobar**, **Guardar**

### Visión

**Servicios** › **Visión** (Admin y owner). Tiene la biblioteca de **Modelos de IA** y las piezas enseñadas para encontrar defectos. Los modelos listos y el ffmpeg están en la **Tienda**.

- Los bloques analizan con archivos **ONNX**, de hasta 1 GB. Hay tres caminos: descargar uno listo de la **Tienda** (abajo), entrenar uno en una instancia **Trainer** (sección 13) o registrar uno hecho fuera del DataHawk en la **Tienda** › **Nuevo elemento** (abajo), el único lugar que recibe archivos de modelo. Formatos aceptados: YOLOX, RF-DETR, RT-DETR, D-FINE, RTMDet, YOLO, YOLO-World, RF-DETR Seg y YOLO de segmentación (contorno), YOLO OBB (cajas inclinadas), RTMO y YOLO de postura con 17 puntos, RF-DETR Keypoint entrenado en el Trainer (puntos de la pieza), Depth Anything y clasificadores de imagen, en 32 o 16 bits. Un modelo de contorno o postura registrado antes de la 1.0.27 sigue solo con las cajas: envíe el archivo de nuevo. Para analizar imágenes no se aceptan: `.pt` y `.pth` (exporte antes a ONNX) ni modelos de puntos de la cara o la mano.
- **YOLO-World** busca lo que la persona escribe. En **Qué buscar, uno por línea, en inglés**, escriba descripciones cortas, como `red cap`; para usar otro nombre en las automatizaciones, `tapa = red cap`. Las palabras se pueden cambiar después. Antes de enviar un modelo de estos, instale desde la **Tienda** el elemento que entiende las palabras (CLIP, 130 MB); los Edges que reciben el modelo no lo necesitan.
- Después del envío, compruebe lo que se reconoció y complete **Nombre de las clases, uno por línea**, en el mismo orden del entrenamiento.
- El icono **Probar con una foto** muestra lo que encuentra el modelo, antes de usarlo en una automatización.
- Licencia: los modelos de Ultralytics (YOLOv8, YOLO11 y otros) son AGPL o comerciales. Oriente a la persona a comprobar la licencia antes de usarlos en la empresa.
- El análisis se ejecuta en el procesador o, con el complemento **Tarjeta gráfica**, en la tarjeta gráfica, uno a la vez. ARM de 32 bits no ejecuta modelos de IA, pero la cámara e **Inspeccionar imagen** funcionan. En Windows, los modelos necesitan el Microsoft Visual C++ Redistributable (x64).
- El archivo del modelo no va en la copia de seguridad ni en el `.dhproject`: después de restaurar o importar, abra su elemento en la **Tienda** y use **Enviar el archivo**.
- En un Edge vinculado, los modelos se instalan desde el Controller, en la **Tienda**. Lo que se registra en un Edge con **Nuevo elemento** va al Controller, y después se instala allí. Un modelo que ya estaba en él sigue funcionando y puede ir al Controller con **Entregar al Controller**.
- **Fotos para entrenar** (en un Edge conectado a un Trainer; solo un owner lo configura): en la línea de la cámara, **Configurar**: **Enviar fotos de esta cámara al Trainer**, **Proyecto**, **Fotos automáticas** (**Solo por las automatizaciones** o desde cada 10 segundos hasta cada hora) y **Parte de la imagen que se envía**. Sin eso no sale ninguna foto. **Cola y velocidad**: **Espacio de la cola (MB)** y **Velocidad máxima (KB/s)**. Con el Trainer sin conexión las fotos esperan en la cola; cuando está llena, se descartan las más antiguas.

#### Tienda

Menú propio, **Tienda** (Admin y owner). Hasta la 1.0.25, los modelos listos estaban en Servicios › Visión y en Controller › Modelos. Haga clic en un elemento para abrirlo: muestra versión, tamaño, licencia y cómo usarlo; cuando depende de entrenamiento, aparece **Necesita sus fotos**. Hay búsqueda y filtro por categoría.

Los modelos son de tres tipos, y un cuarto grupo reúne lo que el equipo necesita:

| Categoría | Qué es | De dónde viene |
|---|---|---|
| **Listos para usar** | Instalar y usar, sin entrenar | Del GitHub de DataHawk al Controller, y de él a las instancias |
| **Para entrenamiento** (en el Controller y el Trainer) | El punto de partida de los entrenamientos | Directo de los proyectos de quienes los hicieron. Un owner puede guardarlos en el Controller, y los Trainers los descargan de él; lo que no está allí, el Trainer lo descarga solo |
| **Creados por usted** | Lo que su Trainer publicó, con el nombre del proyecto y las versiones, y los archivos ONNX enviados | Del Controller |
| **Requisitos previos** | ffmpeg, tarjeta gráfica y, en el Trainer, los paquetes de entrenamiento | Directo al equipo que los usa |

| Uso | Modelo | Dónde se usa |
|---|---|---|
| **Leer texto** | PP-OCRv6 Small (31 MB) o Medium (138 MB) | Bloque **Inspeccionar imagen**. Para letras difíciles, entrene en el Trainer |
| **Encontrar y contar objetos** | RF-DETR (de Nano a Large, acierta más) o YOLOX (Nano y S, más rápido). Conocen 80 objetos comunes, como persona, auto y botella | Bloque **Analizar imagen**. Para piezas propias, entrene en el Trainer |
| **Ver el contorno exacto** | RF-DETR Seg Nano (123 MB) / Medium (139 MB) | Bloque **Analizar imagen**. Conoce 80 objetos comunes. Para piezas propias, entrene en el Trainer |
| **Ver la postura de las personas** | RTMO-S (40 MB) / RTMO-M (89 MB) | Bloque **Analizar imagen**. Solo un aviso, nunca seguridad |
| **Estimar altura y volumen** | Depth Anything V2 Small (99 MB) | Bloque **Analizar imagen**. Estimación |
| **Marcar con un clic** | SAM 2.1 (156 MB) | Solo al marcar fotos en el Trainer, no en las automatizaciones |
| **Encontrar defectos** | Ya incluido | **Enseñar** con fotos de piezas buenas, abajo, o en un proyecto del Trainer |
| **Clasificar la foto** | Lo descarga el Trainer | Entrenar en el Trainer y usar en **Analizar imagen** |
| Buscar lo que se escribe (YOLO-World) | Lector de palabras CLIP (130 MB) | Al registrar un modelo YOLO-World en **Nuevo elemento** |
| **Cámaras y video** | ffmpeg | Cámaras RTSP y USB. Instálelo en cada equipo que recibe las cámaras |
| **Tarjeta gráfica** | ONNX Runtime WebGPU (45 MB), tarjetas NVIDIA, AMD e Intel | En el equipo que analiza las imágenes |
| **Creados por usted** | Lo que su Trainer publicó en el Controller y los modelos de defectos enseñados | **Analizar imagen** o, si lee texto, **Inspeccionar imagen** |

- **Standalone y Controller**: un owner usa **Descargar**. Lo que se descarga en el Controller queda guardado en él, y las instancias vinculadas lo instalan desde allí, sin internet.
- **Edge o Trainer vinculado**: **Instalar** trae del Controller lo que ya está en él (**En el Controller**). Si aparece **Aún no está en el Controller**, un owner usa **Descargar e instalar**: el archivo va primero al Controller y después se instala. Un Admin solo instala lo que el Controller ya tiene. Con el Controller fuera de línea, o en una versión anterior a la 1.0.26, no se instala nada nuevo: actualice primero el Controller.
- El ffmpeg se descarga directamente en el equipo que lo usa, solo por un owner.
- **Tarjeta gráfica** (solo un owner la instala): Instálela en el equipo que analiza las imágenes. Nada cambia en las automatizaciones: la primera vez que se usa cada modelo, DataHawk lo comprueba en la tarjeta y solo lo pasa a ella si la respuesta es la misma y más rápida. Si la tarjeta falla, el modelo vuelve solo al procesador. Usan la tarjeta los modelos de **Analizar imagen** y los de leer texto. En Linux, necesita el driver y Vulkan. En el elemento abierto: **Dónde se ejecuta cada modelo**, **Usar solo el procesador**, **Comprobar los modelos de nuevo**.
- **Creados por usted**: cada modelo publicado por el Trainer es un elemento, y cada entrenamiento publicado en él es una versión. Una versión nueva nunca entra sola: con el elemento abierto, un owner elige cuál usa el Edge y puede volver a la anterior.
- Sin internet: descargue el `.zip` en otro equipo, o use **Guardar el .zip para llevarlo a otro DataHawk**, y después elíjalo en **Nuevo elemento** (owner).
- **Registrar un modelo suyo**: **Nuevo elemento** (Admin y owner; en el Trainer, también AI Trainer). Elija el archivo, y el DataHawk reconoce la categoría: un **`.onnx`** entra en **Listos para usar**; un **`.pth`** de un RF-DETR (Nano, Small, Medium o Large) o de un modelo entrenado en el DataHawk entra en **Para entrenamiento** y sirve de punto de partida en el Trainer. Un `.zip` con los dos ONNX de un modelo de texto PP-OCR y la lista de letras se convierte en un solo modelo. Complete el nombre y **Qué hace**; autor, licencia y página son opcionales. El archivo queda en el Controller, también cuando se registra en un Edge o Trainer vinculado. Con el elemento abierto: **Editar datos** y **Nueva versión**.
- Un modelo YOLO-World se registra en el Controller (o en un Standalone), porque las palabras se eligen enseguida.
- El Controller no envía modelos: guarda los archivos, y cada Edge o Trainer instala en su propia pantalla. Un componente ya instalado también cambia de versión solo cuando alguien hace clic en **Actualizar** en él.
- Cada elemento muestra la versión y la fecha en que se publicó; abierto, muestra también **Instalada el**. **Nueva versión disponible** aparece en la lista cuando hay una más nueva que la instalada.
- **Retirar de este Edge** borra del Edge un modelo que vino del Controller, si ninguna automatización suya lo usa. Sigue en el Controller.
- Los archivos no van en la copia de seguridad: después de restaurar en otro equipo, descárguelos de nuevo.

#### Defectos: fotos de piezas buenas

Aprende cómo es la pieza buena y señala lo que está diferente, sin marcar nada y sin fotos de defectos.

1. **Servicios** › **Visión** › **Enseñar una pieza**, complete **Nombre de la pieza** y haga clic en **Continuar**.
2. En la pestaña **Piezas buenas**, use **Elegir fotos**, **Tomar foto** o **Tomar automáticamente**. El mínimo es 10 y el máximo 500; de 30 a 100 queda mejor. Use la misma cámara, luz y encuadre, con las variaciones normales de la pieza.
3. **Elegir el área** marca solo la pieza: cuanto menor el área, menores los defectos que encuentra.
4. Las fotos en la pestaña **Con defecto (opcional)** solo comprueban el resultado y ajustan el límite.
5. **Enseñar**. Suele tardar menos de un minuto. El modelo entra en la lista de modelos de IA: elíjalo en el bloque **Analizar imagen** y use `passed`.

No encuentra todo: un defecto pequeño en relación con el área puede pasar. En las mediciones, con 12 tipos de pieza, el acierto varió mucho de una pieza a otra. Pruebe con piezas buenas y malas reales antes de rechazar piezas con él.

#### Formulario "Nuevo elemento"

Abrir: **Tienda** › **Nuevo elemento**. Los campos aparecen después de reconocer el archivo.

- **Nombre**
- **Qué hace** (ej.: `Encuentra tapas abolladas en la línea 1`)
- **Hecho por** (ej.: `Empresa o autor`)
- **Licencia** (ej.: `Apache-2.0`)
- **Página del modelo** (ej.: `https://`)
- Botones: **Elegir el archivo**, **Registrar**

## 13. Varios DataHawk

| Modo | Para qué sirve |
|---|---|
| Gateway Standalone | Funciona solo. Es la opción normal para empezar |
| Gateway Controller | Administra Edges: usuarios centralizados, actualización, copia de seguridad, correo, broker y base de historial |
| Edge Device | Queda en la línea o máquina, vinculado a un Controller. Funciona aunque el Controller se caiga |
| Analytics | Página para analizar la base de historial. No recoge datos ni automatiza |
| Trainer | Página para reunir fotos, marcarlas, entrenar y publicar modelos de IA. Solo funciona vinculado a un Controller |

- El modo está en Configuración › General › panel **Modo de operación** › **Cambiar**. Un Controller solo cambia de modo restaurando los valores de fábrica.
- Vinculación: en el Edge, indique la dirección del Controller y el **Código de vinculación**; en el Controller, en **Edges**, un owner aprueba después de comprobar el código.
- **Cambiar el modo de una instancia vinculada**: entre Edge, Analytics y Trainer, el Controller se mantiene y la solicitud de vínculo se envía sola; un owner del Controller la aprueba de nuevo. Hasta entonces los usuarios no se sincronizan y los servicios del Controller quedan detenidos en ella. Hacia Standalone o Controller, el vínculo termina y los usuarios que vinieron de él pasan a ser locales; en el Controller aparece fuera de línea hasta que se la elimine.
- **Copia de seguridad de un Edge desde el Controller**: la configuración en **Controller** › **Servicios** › **Copia de seguridad de los Edges** y la base local en **Copia de la base local de los Edges**, donde los Edges se marcan uno por uno (un Edge aprobado después no entra solo). Los archivos aparecen en **Copias de seguridad guardadas**, en la pantalla de cada Edge.
- La copia de un Edge se puede restaurar en otro Edge, por ejemplo para reemplazar una computadora averiada. El que la recibe mantiene su nombre, identidad y vínculo. Compruebe antes de encender los dispositivos: si el Edge de origen sigue funcionando, los dos pueden comandar los mismos equipos.
- **Nombres sin repetición**: el Controller rechaza un nombre ya usado por otra instancia y sugiere uno libre, como `Linea1-2`. Las mayúsculas y los espacios no cuentan. Las instancias que ya tenían el mismo nombre muestran **Nombre repetido** en la lista, con el botón **Cambiar nombre**.
- Puertos entre ellos: 5443/TCP, y 5444/UDP para el descubrimiento. El descubrimiento solo funciona en la misma red local.
- **Respaldo (failover)**: registre el otro DataHawk en Dispositivos › DataHawk. Cada proyecto suyo se convierte en un punto que queda en falso cuando se detiene o cuando cae la conexión. Use un disparador con **flanco de bajada (1 → 0)** y el bloque **Controlar DataHawk**. Para no reaccionar a una actualización, compruebe que el punto **Actualizando** esté en falso.
- El otro DataHawk muestra sus proyectos, disparadores y estado, no sus tags. Para compartir valores entre DataHawk, use MQTT o TCP.

### Modelos de IA en el Controller

**Controller** › **Modelos** (Admin y owner). Guarda cada modelo con todas sus versiones.
- Los modelos listos están en la **Tienda** (sección 12, Visión); una vez instalados, los que encuentran objetos aparecen en esta lista.

- **Nueva versión**, en el elemento del modelo en la **Tienda**, envía un archivo nuevo del mismo tipo (**Elegir el archivo**, **Qué cambió**, **Enviar**). Pasa a valer en el Controller; los Edges ven la versión nueva en la **Tienda** y siguen con la que tienen.
- El Controller no envía modelos a los Edges. Cada Edge los instala y elige la versión en su propia **Tienda**: un Admin instala un modelo que el Edge aún no tiene, y solo un owner cambia la versión. Las automatizaciones pasan a usarla sin edición.
- Si a la versión elegida le falta una clase que busca una automatización del Edge, la pantalla avisa antes de cambiar.
- Al hacer clic en el modelo se ve también en qué versión está cada Edge. Estados: **Instalado**, **Esperando al Edge**, **Descargando**, **No instalado** (lo intenta de nuevo solo), **Revertido en el Edge** y **Retirándose**.
- Al hacer clic en el modelo se abren las versiones: **Usar esta versión en el Controller**, **Eliminar versión** y **Nombre y clases**.
- **Eliminar modelo** en el Controller retira el modelo de los Edges y lo elimina en una sola etapa. Si está en algún Edge, solo el owner puede eliminarlo. Con un Edge apagado, el modelo queda como **Eliminándose** y desaparece cuando el Edge vuelva. Si una automatización de un Edge usa el modelo, aunque esté desactivada, la eliminación se rechaza y la pantalla dice en qué Edge y automatización.
- Un Edge vuelve a la versión anterior en él mismo, en la Tienda o en Servicios › Visión, en este último incluso sin el Controller.

### Topología de la red

**Controller** › **Topología** (Admin lo ve; solo un owner lo activa). Mapa de lo que usa cada instancia vinculada: PLC, bases de datos, carpetas, impresoras, API y cámaras. Lo que usan varias aparece una sola vez, conectado a todas.

- Viene desactivado: un owner hace clic en **Activar**. En **Configurar** se cambia el intervalo, de 30 segundos a 1 hora.
- Al hacer clic en un elemento se ve la dirección, el estado y quién lo usa. **Con fallo** filtra los problemas.
- Campos de **Configurar**: **Mantener el mapa de la red al día** y **Preguntar a las instancias** (predeterminado: cada minuto). Arriba del mapa: **Buscar en el mapa**, **Preguntar ahora** y **Mostrar todo el mapa**. Los usuarios y contraseñas no se envían.
- Impresoras, carpetas y API aparecen como **Se conecta al usarse**: eso no es una falla. Las instancias con versión antigua deben actualizarse para mostrar sus conexiones.

### Instancia Trainer

Entrena modelos con las fotos de la propia persona. No recoge tags ni ejecuta automatizaciones.

1. Instale el DataHawk en un equipo Windows o Linux de 64 bits, Intel o AMD (ARM no entrena), elija el modo **Trainer** y vincúlelo al Controller. Actualice antes el Controller.
2. En el Trainer, menú **Tienda** › **Requisitos previos** › **Paquetes de entrenamiento** › **Descargar e instalar**: de 2,5 a 3,5 GB con tarjeta NVIDIA (controlador 580 o más nuevo). Sin tarjeta el entrenamiento funciona, pero tarda mucho más. Este paso es opcional: lo que falte se descarga solo al empezar el primer entrenamiento.
3. **Nuevo proyecto**: elija **Encontrar objetos** (marca dónde está cada uno), **Contorno exacto** (el contorno, el ángulo y el área de cada uno), **Puntos de la pieza** (dónde están lugares fijos de la pieza, como punta y base, con el ángulo y la distancia entre ellos), **Encontrar defectos** (aprende solo con fotos de piezas buenas y señala lo que es diferente), **Clasificar la foto** (una respuesta para la imagen entera, como buena o rayada) o **Leer texto** (enseña al lector letras difíciles, como el relieve de un neumático). El tipo no cambia después. Complete **Nombre del proyecto** y las **Clases**; **Agregar clase** agrega una más. **Leer texto** y **Encontrar defectos** no tienen clases; en un proyecto de puntos, ponga nombre también a los **Puntos**.
   El proyecto se abre en seis etapas, en la parte superior de la pantalla: **Fotos**, **Marcar**, **Modelos**, **Entrenamiento**, **Resultados** y **Publicar**. Se puede ir y volver en cualquier momento.
4. Reúna fotos: **Agregar fotos**, o las cámaras de los Edges. Para eso, un owner conecta el Edge al Trainer en Controller › Servicios › **Trainer** y después activa cada cámara en el Edge, en Servicios › Visión.
5. Marque las fotos. El mínimo es 10 fotos marcadas, con todas las clases; para clasificar, 2 clases con 5 fotos cada una. Eso solo sirve para probar: un modelo confiable necesita muchas más fotos, variadas y del lugar real.
   Para encontrar objetos, elija la clase, dibuje un rectángulo alrededor de cada uno y haga clic en **Listo, siguiente**. Foto sin objetos: **Nada aquí, siguiente**; si no, no cuenta. Para clasificar, basta con elegir la clase. Con un modelo ya en el proyecto, **Sugerir marcas** o **Sugerir la clase** adelanta el trabajo; revise antes de terminar.
   **Marcar con un clic** (tecla C, para encontrar objetos, contorno y puntos): haga clic en el objeto y se dibuja la caja. Hacer clic de nuevo en el mismo punto cambia entre parte, pieza y conjunto; Shift + clic incluye una parte y Alt + clic la quita. La primera vez, descarga el modelo SAM 2.1 (156 MB). Revise cada caja.
   Para contorno, arrastre alrededor del objeto o use el clic. Para puntos, dibuje el recuadro (o use el clic) y después haga clic en cada punto, en el orden pedido; **No se ve** (tecla N) salta el que está oculto. Este tipo pide más fotos y más vueltas que los otros y, en la práctica, una tarjeta gráfica.
   Para defectos, diga si cada pieza es **Pieza buena** o **Con defecto**. Son al menos 10 fotos buenas para enseñar, además de las reservadas para la prueba, todas tomadas de la misma forma; las que tienen defecto son opcionales y solo verifican. **Enseñar** tarda pocos minutos y no necesita los paquetes de entrenamiento ni tarjeta. **Mira la foto entera** › **Cambiar** limita la búsqueda a una parte de la foto.
   Para leer texto, el modelo actual ya trae escrito lo que leyó: compárelo con el recorte de cada uno y corrija. Si falta uno, dibuje un recuadro alrededor. La primera vez, descarga el PP-OCRv6 Small (31 MB). Al entrenar, elija qué enseñar: **Leer las letras**, cuando encuentra el texto pero se equivoca en letras, o **Encontrar el texto**, cuando se le escapan textos. Para encontrar, todos los textos de las fotos deben estar marcados. Cada entrenamiento enseña una parte y mantiene la otra. La etapa **Resultados** incluye el **Modelo listo**, para ver si mejoró. Después de publicarlo e instalarlo en el Edge, elíjalo en el bloque **Inspeccionar imagen**, en **Modelo de lectura** › **Entrenado**.
6. Etapa **Modelos**: elija uno o más modelos listos (hasta 6), o uno del propio proyecto para continuar su entrenamiento, y las **Vueltas por las fotos**. Etapa **Entrenamiento** › **Empezar el entrenamiento**: entrenan de uno en uno, y se puede cerrar el navegador. Etapa **Resultados**: el acierto de cada uno, con el mejor destacado, y la comparación de hasta 3 en fotos que no entraron en el entrenamiento.
7. Etapa **Publicar**: elija el modelo y haga clic en **Publicar versión 1**. En el Controller el proyecto es un solo modelo, con su nombre, y cada nueva publicación es la versión siguiente. Nada cambia en los Edges: la versión aparece en la **Tienda** de cada uno, y un owner elige allí cuándo usarla.

- Las fotos sin marcar se borran después de 30 días (ajustable por proyecto). Las fotos no van en la copia de seguridad de configuración: copie la carpeta aparte.
- Si el DataHawk se reinicia a la mitad, el entrenamiento se pierde y hay que empezar de nuevo.
- **Vueltas por las fotos**: **Corto** 20, **Normal** 50, **Largo** 100, u otro número. Termina antes si deja de mejorar. **Terminar el entrenamiento** guarda el mejor resultado hasta ese momento.
- El vínculo entre el proyecto y su modelo en el Controller sigue si el proyecto cambia de nombre: el modelo pasa a tener el nombre nuevo. Si ya existe allí un modelo con el mismo nombre que vino de otro lugar, la pantalla pregunta si es el mismo o pide renombrar el proyecto. Publicar, traer del Controller y descargar se hacen en segundo plano: el avance está en **Tareas**, en la parte superior.
- **Traer del Controller** copia al proyecto un modelo que ya está allí. El entrenamiento solo continúa a partir de una versión que guarda el archivo de entrenamiento; las demás sirven para probar, sugerir y publicar.
- **Exportar** descarga las fotos marcadas, en COCO, en una carpeta por clase o, en la lectura de texto, en formato PaddleOCR.
- Owner, Admin y AI Trainer marcan, entrenan y publican. Viewer solo ve los números. Eliminar un proyecto, cambiar el plazo de las fotos y cambiar la carpeta es solo del owner.
- Las fotos van directo del Edge al Trainer por el puerto 5443/TCP del Trainer.
- La foto de una persona es un dato personal: limite el área de la cámara o use **Tapar un área**.

## 14. Copia de seguridad, actualización y diagnóstico

- **Exportar copia de seguridad** (owner): genera un archivo `.dhbak` cifrado, con dispositivos, variables, proyectos, usuarios y configuraciones. La base de datos local no va incluida: tiene su propia copia. No lleva complementos, registros ni la configuración de red del sistema. Sin la contraseña no se puede restaurar. Los archivos hechos hasta la 1.0.18 que llevan la base local se pueden seguir restaurando.
- **Copia de seguridad automática**: diario, semanal o cada N horas, en una carpeta del servidor.
- **Copia de seguridad de la base local** (owner): genera un archivo `.dhldb` cifrado, con programación, carpeta y contraseña propias en **Configurar**. En **Ver**, en la misma línea, están los archivos guardados, **Exportar** y **Restaurar desde un archivo**. Restaurar reemplaza todo el contenido de la base local, sin reiniciar el DataHawk; la base anterior queda en `backup/local-before-restore.db`.
- **Copias de seguridad guardadas** muestra los archivos en árbol: la instancia y, dentro de ella, las fechas. Varias instancias pueden usar la misma carpeta.
- **Restaurar** trae todo pausado: inicie dispositivos y proyectos después de comprobar.
- **Exportar proyecto** (`.dhproject`, owner) lleva un proyecto con todo lo que usa. Las automatizaciones llegan pausadas y la HMI sin publicar.
- **Actualizaciones**: Configuración › pestaña **General** › panel **Actualizaciones**. Funciona sin internet con **Subir paquete**. El servicio se reinicia y vuelve solo a la versión anterior si la nueva no arranca.
- **Descargar y aplicar**: cuando hay una versión nueva, haga clic en **Descargar**. La descarga se ejecuta en segundo plano, con el progreso en el panel y en **Tareas**, y DataHawk sigue en uso. Después, **Aplicar** instala y reinicia el servicio. Solo durante la instalación las pantallas de configuración quedan bloqueadas, para todos los usuarios; la instalación no empieza con una copia de seguridad en curso. En una instancia vinculada a un Controller, el botón es **Solicitar aprobación**, también en segundo plano.
- **Comprobar**: solo un owner consulta GitHub. En una instancia vinculada, primero se pregunta al Controller. Si él tiene una versión más nueva, basta con solicitar la aprobación. Si no la tiene y quien hizo clic es un owner, la instancia busca en GitHub los paquetes de todos los sistemas y los envía al Controller; cuando lleguen, se puede solicitar la aprobación. Con el Controller fuera de línea, no se busca nada. Actualice siempre el Controller antes que las otras instancias.
- En la lista de paquetes del Controller, "Validado por" y el nombre de una instancia quiere decir que ella comprobó el paquete, pero el Controller no pudo compararlo con GitHub. Se puede instalar; solo que no se aplica solo en el modo automático del Controller.
- **Red**: el cambio de IP debe confirmarse en 120 segundos, si no se deshace solo.

#### Paneles de la pestaña General de Configuración

- Datos de la instalación, arriba: botones **Cambiar nombre**, **Cambiar**
- Panel **Apariencia**: botones **Oscuro**, **Claro**, **Sistema**
- Panel **Actualizaciones**: **Comprobación** (opciones: Manual (solo cuando haga clic en Comprobar) | Automática: comprobar y avisar | Automática: comprobar y aplicar; predeterminado: Manual (solo cuando haga clic en Comprobar)); **Incluir versiones preliminares** (casilla, viene desmarcada); botones **Subir paquete**, **Comprobar**, **Aplicar**, **Guardar**, **Abrir**
- Panel **Modo de operación**: botones **Cambiar**
- Panel **Copia de seguridad y restauración**: botones **Exportar**, **Restaurar**, **Configurar**, **Ver**, **Restablecer**, **Eliminar**

#### Ventana "Exportar copia de seguridad"

Abrir: **Configuración** › **General** › panel **Copia de seguridad y restauración** › **Exportar**.

- **Contraseña del archivo (mínimo 8 caracteres)** (obligatorio; contraseña)
- **Confirme la contraseña** (obligatorio; contraseña)
- **Incluir la identidad de la instalación (UUID, modo y certificado)** (casilla, viene marcada)
- Botones: **Exportar**

#### Ventana "Restaurar copia de seguridad"

Abrir: mismo panel › **Restaurar**. Después de **Comprobar archivo**, la pantalla muestra el contenido y pide confirmación.

- **Archivo de copia de seguridad** (obligatorio; archivo)
- **Contraseña del archivo** (obligatorio; contraseña)
- Botones: **Comprobar archivo**

#### Ventana "Copia de seguridad automática"

Abrir: el mismo panel › **Configurar**.

- **Hacer copia de seguridad automáticamente** (casilla, viene desmarcada)
- **Frecuencia** (opciones: Todos los días | Todas las semanas | Cada N horas; predeterminado: Todos los días)
- **Hora (del servidor)** (predeterminado: `02:00`)
- **Carpeta de destino (en el servidor)** (obligatorio)
- **Conservar** (predeterminado: `14`)
- **Contraseña de los archivos (mínimo 8 caracteres)** (contraseña)
- **Incluir la identidad de la instalación (UUID, modo y certificado)** (casilla, viene marcada)
- Con **Frecuencia** = Todas las semanas: aparece **Día** (opciones: domingo | lunes | martes | miércoles | jueves | viernes | sábado; predeterminado: domingo)
- Con **Frecuencia** = Cada N horas: aparece **Cada (horas)** (predeterminado: `24`); desaparece **Hora (del servidor)**
- Botones: **Ejecutar ahora**, **Guardar**

#### Ventana "Copia de seguridad de la base local"

Abrir: mismo panel › línea **Copia de seguridad de la base local** › **Configurar**.

- **Hacer copia de seguridad automáticamente** (casilla, viene desmarcada)
- **Frecuencia** (opciones: Todos los días | Todas las semanas | Cada N horas; predeterminado: Todos los días)
- **Hora (del servidor)** (predeterminado: `02:00`)
- **Carpeta de destino (en el servidor)** (obligatorio)
- **Conservar** (predeterminado: `14`)
- **Contraseña de los archivos (mínimo 8 caracteres)** (contraseña)
- Con **Frecuencia** = Todas las semanas: aparece **Día** (opciones: domingo | lunes | martes | miércoles | jueves | viernes | sábado; predeterminado: domingo)
- Con **Frecuencia** = Cada N horas: aparece **Cada (horas)** (predeterminado: `24`); desaparece **Hora (del servidor)**
- Botones: **Ejecutar ahora**, **Guardar**

#### Ventanas "Exportar base local" y "Restaurar base local"

Abrir: misma línea › **Ver** › **Exportar** o **Restaurar desde un archivo**.

- **Contraseña del archivo (mínimo 8 caracteres)** (obligatorio; contraseña)
- **Confirme la contraseña** (obligatorio; contraseña)
- Botones: **Exportar**

- **Archivo de copia de seguridad** (obligatorio; archivo)
- **Contraseña del archivo** (obligatorio; contraseña)
- Botones: **Restaurar**

#### Ventana "Modo de operación"

Abrir: panel **Modo de operación** › **Cambiar**.

- Elija: **Gateway Standalone** (predeterminado): Funciona solo, como siempre: sin canal de gestión abierto; **Gateway Controller**: Gestiona Edge Devices: usuarios centralizados, versiones, actualizaciones, diagnóstico y mantenimiento; **Edge Device**: Puede vincularse a un Gateway Controller y pasa a ser gestionado por él; **Analytics**: Registra máquinas y métricas y muestra los datos recopilados. Abre una página propia y solo funciona vinculada a un Gateway Controller; **Trainer**: Reúne fotos y prepara modelos de IA. Abre una página propia y solo funciona vinculada a un Gateway Controller
- **Su contraseña** (obligatorio; contraseña)
- Botones: **Cambiar modo**

#### Ventana "Enviar paquete de actualización"

Abrir: panel **Actualizaciones** › **Subir paquete**.

- **2. Envíe el paquete** (archivo)
- Botones: **Abrir página de versiones**, **Enviar y comprobar**

#### Cambiar IP

Abrir: **Configuración** › **Red** › puerto › **Cambiar IP**. El botón queda bloqueado cuando el sistema no permite el cambio.

- Elija: **Automático (DHCP)**, **IP fija** (predeterminado)
- **Dirección IP** (ej.: `192.168.1.10`)
- **Máscara** (ej.: `255.255.255.0 o /24`)
- **Puerta de enlace (opcional)** (ej.: `192.168.1.1`)
- **DNS (opcional, separados por comas)** (ej.: `8.8.8.8, 1.1.1.1`)
- Con **Automático (DHCP)**: desaparece **Dirección IP**, **Máscara**, **Puerta de enlace (opcional)**, **DNS (opcional, separados por comas)**
- Botones: **Aplicar**

#### Borrar todo o quitar la instalación

Solo owner y sin vuelta atrás: aconseje exportar antes una copia de seguridad y confirme que es eso lo que la persona quiere. **Configuración** › **General**:

- **Restablecer** (vuelve a los valores de fábrica): **Su contraseña**, escriba RESTABLECER en el campo de confirmación y haga clic en **Eliminar todo y reiniciar**.
- **Eliminar** (quita el DataHawk de la computadora): **Su contraseña**, escriba ELIMINAR en el campo de confirmación y haga clic en **Eliminar de este equipo**.

## 15. Límites conocidos

| Elemento | Límite |
|---|---|
| Intervalo mínimo de lectura y del disparador "Siempre (intervalo fijo)" | 50 ms |
| Bloques por automatización | 500 |
| Tags por bloque Leer varios tags / Escribir varios tags | 64 |
| Ejecución de una automatización | hasta 10 min |
| Entradas en Fórmula, Lógica y Formatear texto | 8 |
| Clientes del servidor TCP | 8 de forma predeterminada, hasta 256 |
| Clientes del broker interno | 100 de forma predeterminada, ajustable |
| Fotos para enseñar defectos | de 10 a 500 piezas buenas |
| Elementos en una lista (Manipular lista) | 10.000 |
| Filas de una fuente de datos en la HMI | 200 |
| Imagen capturada por una cámara | 10 minutos en la memoria |
| Archivo de modelo de IA | 1 GB |
| Ajustes en el bloque Preparar imagen | 20 |
| Cola de impresión | 1.000 trabajos o 200 MB, ajustable en **Límites de la cola**. Con la cola llena, la impresión nueva se rechaza y la salida `error` del bloque indica el motivo |
| Mensaje MQTT (dispositivo y broker interno) | 5 MB por mensaje y 100 MB en total, ajustables por un owner |
| Bloque C# detenido | Con 5 ejecuciones que no terminan, el bloque queda **Bloqueado** hasta guardar el código corregido o reiniciar |
| `State` de un bloque C# | Aviso a partir de 50 MB |
| Cliente del servidor TCP que no lee los datos | Desconectado después de 5 segundos |
| Archivos de registro | 14 días y 1 GB en total; los más antiguos se eliminan |

No hay un límite fijo de dispositivos ni de tags; el tiempo de respuesta del PLC suele limitar antes. El DataHawk no es tiempo real: no lo use para control rápido (por debajo de 100 ms) ni para lazos PID críticos. Eso queda en el PLC.

## 16. Problemas comunes

| Síntoma | Qué revisar |
|---|---|
| Tag sin valor, "esperando" | El ojo está apagado, el dispositivo está detenido o todavía no hubo lectura |
| "Sin conexión" en el PLC | IP, cable, `ping`, firewall y puerto del protocolo. Después **Probar conexión** |
| "Sin driver" | Instale el complemento en Configuración › Complementos |
| S7-1200/1500 conecta pero no lee el DB | PUT/GET activado, acceso optimizado desactivado, número de DB y offset correctos |
| Logix: el tag no existe | Nombre exacto, un tag de programa exige el programa, path correcto |
| Modbus con valor equivocado | Diferencia de 1 en la dirección, orden de los bytes o tipo equivocado |
| El puerto serie no abre | Otro programa lo está usando. Vea Configuración › Red › Puertos serie |
| Punto TCP con error de extracción | La regla no coincide con la trama. Copie la trama de la observación y use **Probar con otra trama** |
| El disparador no dispara | ¿El proyecto está activo? ¿El disparador está iniciado? ¿La condición ya era verdadera (tiene que pasar de falsa a verdadera)? |
| Muchas "Ignoradas" | La ejecución tarda más que el intervalo. Aumente el intervalo o reduzca la automatización |
| El bloque no se ejecutó | Alguna entrada conectada quedó sin valor. Mire el bloque anterior |
| La condición no filtra | `result` conectado a ⏵. Use el bloque Si |
| El contador suma sin parar | Suma en cada ejecución. Cuente en el flanco: disparador con flanco de subida, o Detectar cambio y Si |
| El contador volvió a cero | Es memoria. Use una variable con retain |
| Un cambio en la HMI no aparece | Falta **Publicar** |
| Valor atenuado en la HMI | Tag sin comunicación o no monitoreado |
| Un botón no aparece o dice "sin permiso" | Perfil del usuario (sección 3) |
| Una tabla no aparece en la automatización | Mapéela en Fuentes de datos, o créela en la base de datos local, y recargue el editor |
| No encuentra el correo o el broker | Están en Controller › Servicios |
| La cámara RTSP o USB no conecta | ¿Está instalado el componente de video (ffmpeg) en la Tienda? Después: dirección, usuario, contraseña y, en USB, si otro programa está usando la cámara |
| Un complemento no se instala en el Edge | ¿El Controller está en línea y en la 1.0.26 o más nueva? ¿El elemento ya está en él? Si no, un owner debe descargarlo |
| La inspección cuenta mal | Luz o reflejos que cambian, fondo poco liso, **Fondo** equivocado o tamaño mínimo y máximo. Use **Ajustar con la imagen** |
| La inspección falla por sombra, brillo o fondo oscuro | Bloque **Preparar imagen** antes, con **Uniformar la luz** o **Quitar o conservar colores** |
| La inspección falla porque la pieza llega girada o fuera de lugar | En la pestaña **Preparar imagen**, **Alinear la pieza**. El área de la inspección debe quedar dentro de la pieza |
| **Contar pasos** cuenta de menos o de más | Fotos muy espaciadas (use **Siempre (intervalo fijo)** cada 100 ms), objetos en contacto (use un modelo de IA), tamaño mínimo y máximo o línea mal ubicada |
| No se usa la tarjeta gráfica | ¿El elemento **Tarjeta gráfica** está instalado en este equipo? En **Dónde se ejecuta cada modelo** aparece el motivo de cada modelo. Actualice el driver |
| La pintura incompleta, manchada o sucia no se cuenta | En **Contar y medir objetos**, **Separar del fondo** › **Por el color**. Después ajuste **Densidad mínima** y **Unir puntos a hasta** |
| No se lee el código de barras | Foco, luz y tamaño: la barra más fina necesita 2 píxeles en la imagen. Acerque la cámara o aumente la resolución |
| No se lee el texto o el código DOT | ¿Se descargó el modelo de lectura? Letras de unos 20 píxeles de alto, foco y luz fuerte de lado. Neumático entero en la foto: **Enderezar el neumático** |
| El modelo de defectos rechaza piezas buenas | Agregue más fotos buenas con esa variación y enseñe de nuevo, o aumente **Diferencia aceptada**. Compruebe si cambió la luz o la cámara |
| El Edge no envía fotos al Trainer | ¿El Edge está conectado al Trainer en Controller › Servicios › Trainer? ¿La cámara está activada en **Fotos para entrenar**? ¿El puerto 5443 del Trainer está abierto? Vea `reason` del bloque |

Para investigar: Registro del proyecto, **Probar conexión**, menú **Registros** y el último valor mostrado en cada salida de la automatización.

## 17. Recetas

En las conexiones, `⏵` es la entrada `trigger`.

### 17.1 Leer una temperatura del PLC y avisar por correo cuando pase de 80

1. Registre el PLC y el tag `Temperatura`. Encienda el ojo.
2. Cree la cuenta en Controller › Servicios › Correo y use **Comprobar**.
3. Disparador **Basado en valores**: observar `Temperatura`, condición **mayor que**, referencia 80, **Mantener durante (ms)** 5000 (evita una alarma por un pico).
4. Bloque **Enviar email**: cuenta, **Para**, asunto `Temperatura alta`, texto `Temperatura en {temp} °C a las {time}`.
5. Conexión: `Disparador.value → Enviar email.temp`.

Dispara una vez cada vez que pasa de 80. Para recordar mientras siga alta, use **Repetir cada (ms)**.

### 17.2 Guardar un valor por minuto en la base de datos local y mostrarlo en la HMI

1. Base de datos local: `CREATE TABLE temperatura (id INTEGER PRIMARY KEY, creado_en TEXT DEFAULT (datetime('now','localtime')), valor REAL);`
2. Disparador **Job (programado)**, cada 1 minuto.
3. Bloques: **Leer tag** (Temperatura) e **Insertar en la base de datos local** (tabla `temperatura`, columna `valor`; quite `id` y `creado_en` de la lista de columnas).
4. Conexiones: `Disparador.firing → Leer tag.⏵`, `Leer tag.value → Insertar en la base de datos local.valor`.
5. HMI, pestaña Datos, tipo **Consulta**: `SELECT substr(creado_en, 12, 5) AS hora, valor FROM temperatura ORDER BY id DESC LIMIT 20`.
6. Elemento **Tabla**, Filas de = estos datos. Publique.

### 17.3 Contar piezas con un sensor, con puesta a cero

1. Variable `Piezas` (número, valor inicial 0, retain).
2. Disparador **Basado en valores**: observar el tag del sensor, **flanco de subida (0 → 1)**.
3. Bloques: **Leer variable** `Piezas`; **Fórmula** `a + 1` con 1 entrada; **Escribir variable** `Piezas`.
4. Conexiones: `Disparador.firing → Leer variable.⏵`, `Leer variable.value → Fórmula.a`, `Fórmula.result → Escribir variable.value`.
5. Puesta a cero: un botón en la HMI con **Escribir un valor**, 0 en `Piezas`, y una pregunta de confirmación.

Piezas rápidas: el pulso debe durar más que el scan rate del tag. Si es más corto, cuente en el PLC y lea el total.

### 17.4 Botón de la HMI que escribe una receta en varios tags

1. Tabla `recetas (id, nombre, velocidad, temperatura)` en la base de datos local.
2. Automatización con disparador **Bajo demanda**.
3. **Consultar base de datos local**: `SELECT velocidad, temperatura FROM recetas WHERE id = @id`, columnas `velocidad, temperatura`.
4. **Si**: `condition` = `found`.
5. **Escribir varios tags**: los dos tags del PLC.
6. Conexiones: `Disparador.value → Consultar base de datos local.id`, `Consultar base de datos local.found → Si.condition`, `Consultar base de datos local.velocidad → Escribir varios tags.<puerto de la velocidad>`, `Consultar base de datos local.temperatura → Escribir varios tags.<puerto de la temperatura>`, `Si.then → Escribir varios tags.⏵`.
7. En la HMI, una **Lista con diseño propio** con las filas de `recetas`. En **Al tocar el ítem**, elija **Ejecutar una automatización** y, en **Valor enviado a la automatización (opcional)**, escriba `{id}`.

Pruebe con la máquina detenida.

### 17.5 Enviar datos a una API REST

1. Servicios › API › **Nueva API** › **REST** › **Continuar**: URL base y autenticación. Endpoint `POST /lecturas` con cuerpo `{"maquina": "Linea 1", "valor": {lectura}, "cuando": "{cuando}"}`.
2. Disparador **Job (programado)**, cada 5 minutos.
3. Bloques: **Leer tag**, **Fecha y hora**, **Llamar API** (el endpoint).
4. Conexiones: `Disparador.firing → Leer tag.⏵`, `Disparador.firing → Fecha y hora.⏵`, `Leer tag.value → Llamar API.lectura`, `Fecha y hora.iso → Llamar API.cuando`.

### 17.6 Imprimir una etiqueta cuando se cierra la caja

1. Servicios › Impresión: registre la impresora ZPL y la etiqueta con `{lote}` y `{peso}`.
2. Disparador **Basado en valores**, flanco de subida en el tag de caja lista.
3. **Leer varios tags** (lote y peso) e **Imprimir etiqueta**.
4. Conexiones: `Disparador.firing → Leer varios tags.⏵` y cada salida al campo del mismo nombre.

### 17.7 Contar fardos por el peso de una balanza

Idea: esperar a que el peso quede quieto durante 1 segundo y comparar con el último peso contado. Son tres automatizaciones, sin C#.

Variables: `Balanza_Peso` (número, origen en el punto de la balanza); con retain: `Fardo_Peso_Medio` = 5, `Fardo_Tolerancia` = 20 (%), `Fardo_Peso_Minimo` = 2, `Cant_Prevista` = 10, `Peso_Confirmado`, `Ultimo_Peso`, `Tara`, `Cant_Fardos` (número, 0) y `Caja_Abierta` (lógico, falso); sin retain: `Peso_Estable` y `Caja_Nueva` (lógico, falso).

**Automatización 1, peso estable.** Disparador **Siempre (intervalo fijo)**, 100 ms.
1. Leer variable `Balanza_Peso`: `Disparador.firing → ⏵`.
2. Detectar cambio, banda muerta 0.05: recibe el peso.
3. Contador, inicio 0, paso 1: `Detectar cambio.changed → Contador.reset`. Cuenta cuántos ciclos quedó quieto el peso; 10 ciclos son 1 segundo.
4. Comparar **igual a** 10: `a` = `count`. Va a `condition` de un bloque Si, con el peso en `value`. `Si.then → Escribir variable Peso_Confirmado`. Así el peso se escribe una vez por parada.
5. Comparar **mayor que** 10: `a` = `count`. El `result` va a Escribir variable `Peso_Estable`. La señal sale un ciclo después, con el peso ya escrito.

**Automatización 2, contar.** Disparador **Basado en valores**: `Peso_Estable`, flanco de subida.
1. Leer variable (⏵ del nodo Disparador): `Peso_Confirmado`, `Ultimo_Peso`, `Caja_Abierta`, `Fardo_Peso_Medio`, `Fardo_Peso_Minimo`, `Fardo_Tolerancia`.
2. Fórmula "diferencia", con a = Peso_Confirmado, b = Ultimo_Peso, c = Caja_Abierta: `c ? round(a - b, 3) : 0`.
3. Fórmula "cantidad", con a = diferencia, b = peso medio, c = peso mínimo, d = tolerancia: `a >= c && abs(a - max(1, round(a/b))*b) <= max(1, round(a/b))*b*d/100 ? max(1, round(a/b)) : 0`.
4. Si: cantidad en `condition` y en `value`. Desde `then`:
   - Leer variable `Cant_Fardos` (⏵ = then) y Fórmula `a + b`, con b = then. El resultado va a Escribir variable `Cant_Fardos`.
   - Escribir variable `Ultimo_Peso`: `value` = Peso_Confirmado, ⏵ = then.
5. Caja llena: lea `Cant_Prevista` (⏵ = then), Fórmula `a >= b` con el nuevo total, otro Si, y Escribir variable `Caja_Abierta` con valor fijo falso desde su `then`.

**Automatización 3, abrir la caja.** Disparador **Basado en valores**: `Caja_Nueva`, flanco de subida.
1. Escribir variable `Caja_Nueva` = falso (⏵ del nodo Disparador).
2. Lea `Peso_Estable` y `Peso_Confirmado`. Si: condition = Peso_Estable, value = Peso_Confirmado.
3. Desde `then`: escriba `Tara` y `Ultimo_Peso`. Desde el `ok` de Ultimo_Peso, escriba 0 en `Cant_Fardos`. Desde su `ok`, escriba verdadero en `Caja_Abierta`.
4. Desde `else`: Registrar "Espere a que la balanza se estabilice".

El cálculo con 5 kg y 20%: un fardo vale de 4 a 6 kg, dos de 8 a 12 kg. A partir de 3 fardos a la vez los rangos se tocan y puede haber error. Un fardo retirado no se descuenta.

### 17.8 Encender una salida durante 2 segundos

Más seguro: hacer el pulso en el PLC. Desde la HMI: botón con **Pulso** de 2000 ms. Por automatización: Escribir tag (valor fijo verdadero) → `ok` a Esperar (2000 ms) → `value` a ⏵ de Escribir tag (valor fijo falso). Si el servicio se detiene en medio, la salida puede quedar encendida: por eso es mejor el PLC.

### 17.9 Contar tapas rojas con una cámara y avisar al PLC

1. Un owner instala el ffmpeg en la Tienda (si la cámara es RTSP o USB). Registre la cámara y use **Probar y ver la imagen**.
2. Trigger **Basado en valores** en el tag del sensor que indica la pieza detenida frente a la cámara, condición **flanco de subida (0 → 1)**.
3. Bloque **Inspeccionar imagen**: elija la cámara y, en **Ajustar con la imagen**, **Contar y medir objetos**, la forma, el fondo, el diámetro y, en **Colores**, rojo. **Aplicar**.
4. Bloques **Comparar** (condición distinto de, `b` = 6, la cantidad correcta) y **Escribir tag** en el tag `Rechazar`.
5. Conexiones: `Disparador.firing → Inspeccionar imagen.⏵`, `Inspeccionar imagen.count → Comparar.a`, `Comparar.result → Escribir tag.value`.

Pruebe antes con un tag de prueba: esta automatización escribe en el PLC. Si la cámara falla, no se escribe nada; trate la falta de respuesta en el PLC.

### 17.10 Comprobar que el código de la etiqueta es el del lote

1. El mismo trigger de la receta 17.9.
2. Bloques **Leer tag** (tag de texto con el código esperado), **Inspeccionar imagen** (la cámara y, en **Ajustar con la imagen**, **Código de barras o QR** con **Es igual a**), **Lógica** (operación NOT) y **Escribir tag** en el tag `Rechazar`.
3. Conexiones: `Disparador.firing → Leer tag.⏵`, `Leer tag.value → Inspeccionar imagen.expected`, `Inspeccionar imagen.passed → Lógica.a`, `Lógica.result → Escribir tag.value`.

Una etiqueta sin código legible también se rechaza. Pruebe antes con un tag de prueba.

## 18. Preguntas frecuentes

- **¿Dónde está el manual?** En **Configuración** › **Manual de uso** › **Abrir**. En los editores, haga clic derecho en un bloque o elemento y elija **Ayuda**.
- **¿Cómo cambio el puerto 5080?** En el archivo `appsettings.json` de la carpeta de instalación, en `"Urls": "http://0.0.0.0:5080"`. Después reinicie el servicio y abra el nuevo puerto en el firewall.
- **¿Cómo reinicio el servicio?** Windows: Servicios de Windows, servicio `DataHawk`, o `Restart-Service DataHawk` en PowerShell como Administrador. Linux: `sudo systemctl restart datahawk`.
- **¿Dónde están los registros?** En el menú **Registros** y en la carpeta `logs` de la instalación.
- **Olvidé la contraseña.** Use **¿Olvidó su contraseña?** si hay una cuenta de correo configurada; si no, otro owner define una contraseña nueva en **Usuarios**. No ofrezca formas de saltarse la contraseña.
- **¿Puedo abrir el DataHawk por internet?** No exponga el puerto directamente. Use una VPN, o HTTPS con un proxy inverso configurado por quien se ocupa de la red.
- **¿Necesito internet?** Solo para descargar actualizaciones y modelos listos, y para servicios externos, como el correo en la nube y las API.
- **¿Funciona en el teléfono?** La interfaz y la HMI se abren en el navegador; la HMI se diseña para una resolución fija.
- **¿Se puede probar sin PLC?** Sí. Cree variables locales manuales, úselas en lugar de los tags y cambie el valor en la pantalla Variables.

## 19. Preguntas que este archivo no responde

Diga que no lo sabe e indique el camino:

- precio, licencia, plazo o contrato: hable con quien suministró el DataHawk;
- dirección de un tag o programa de un PLC específico: el manual del equipo o quien programó la máquina;
- funciones futuras;
- un error que no está aquí: pida el mensaje completo, la captura de pantalla y el fragmento de Registros.
