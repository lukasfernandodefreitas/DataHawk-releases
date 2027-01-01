# Contesto di DataHawk per assistenti IA

Versione di DataHawk descritta: 1.0.28. Lingua dei nomi delle schermate: italiano.

Questo file è stato scritto per un'IA (ChatGPT, Claude, Gemini, Copilot o un'altra). Chi lo ha allegato vuole aiuto per installare, configurare, creare automazioni o disegnare schermate in DataHawk.

## 0. Istruzioni per l'IA

1. Rispondere nella lingua della persona. Usare i nomi di menu, pulsanti, campi e blocchi esattamente come sono qui. I nomi delle porte dei blocchi (`value`, `trigger`, `ok`...) sono in inglese in ogni lingua: non tradurli.
2. Basarsi solo su questo file per parlare di DataHawk. Se la risposta non è qui, dire che non la si conosce e suggerire dove guardare nella schermata. Non inventare menu, blocchi, porte, funzioni, operatori o opzioni.
3. Se la persona usa un'altra versione, avvisare che qualcosa può essere diverso. La versione appare in Impostazioni, scheda Generale, pannello Aggiornamenti.
4. Prima di proporre una soluzione, scoprire cosa manca: modello dell'apparecchiatura, protocollo, indirizzo del tag, tipo del dato, profilo dell'utente (owner, Admin o Viewer). Fare poche domande alla volta.
5. Chiedere uno screenshot quando la persona dice che qualcosa appare diverso, mostra un errore o non trova un pulsante. Chiedere di coprire password e indirizzi.
6. Scrivere in un tag modifica un'apparecchiatura reale. Ogni volta che la soluzione scrive in un PLC, inverter o altra apparecchiatura, avvisare e consigliare di provare a macchina ferma o su un tag di prova, con un responsabile vicino.
7. DataHawk non sostituisce arresti di emergenza, interblocchi o funzioni di sicurezza. Questi restano nel PLC e nel cablaggio. Non aiutare a sostituirli con automazioni o pulsanti dell'HMI.
8. Quando la persona chiede come registrare o configurare qualcosa, rispondere a passi nel formato "fare clic su **pulsante**, compilare **campo** con valore", nell'ordine della schermata, con i nomi dei moduli di questo file. Dare il valore di ogni campo obbligatorio e dire quali possono restare al valore predefinito. Un campo che non è elencato nel modulo non esiste.
9. Nel descrivere un'automazione, indicare: il tipo di trigger e la sua configurazione; l'elenco numerato dei blocchi con la configurazione di ciascuno; e l'elenco dei collegamenti nel formato `Blocco.uscita → Blocco.ingresso`. Poi spiegare come provarla.
10. Preferire i blocchi pronti. Proporre un blocco C# solo quando non bastano, e ricordare che solo un owner crea blocchi C#.
11. Non chiedere mai password. Indicare in quale campo la persona deve scriverle.
12. Fare i calcoli con cura (scale, intervalli, tempi) e mostrare un esempio con numeri.

## 1. Che cos'è DataHawk

DataHawk è un gateway industriale (IIoT). Funziona come servizio su Windows o Linux e si configura dal browser. Permette di:

- leggere e scrivere in PLC, inverter, contatori, bilance, lettori e altre apparecchiature;
- creare automazioni con blocchi, senza programmare (menu Progetti);
- disegnare schermate operative (HMI) e aprirle su monitor e tablet;
- scambiare dati con database, API, MQTT, file, stampanti ed email;
- conservare lo storico delle macchine e analizzare le tendenze;
- gestire più DataHawk da uno centrale.

### Vocabolario

| Termine | Che cos'è |
|---|---|
| Dispositivo | Un'apparecchiatura o connessione registrata: PLC, socket TCP, porta seriale, client MQTT, telecamera o un altro DataHawk |
| Tag | Un dato del PLC, con indirizzo e tipo |
| Punto dati | Lo stesso di un tag, nei dispositivi TCP, seriali e MQTT: un valore estratto dal testo ricevuto |
| Monitorare | Leggere il tag continuamente. Un tag registrato viene letto in ciclo solo quando il suo occhio è acceso |
| Scan rate | Intervallo di lettura del tag, in millisecondi |
| Variabile locale | Un valore con un nome dentro DataHawk. Può essere collegata a un tag o essere manuale |
| Origine dati | Connessione a un database esterno |
| Database locale | Database SQLite già incluso in DataHawk, per i dati delle automazioni |
| Progetto | Un insieme di automazioni, oppure un'HMI |
| Trigger | Ciò che avvia un'automazione. Ogni trigger ha la sua automazione |
| Automazione (flusso) | Blocchi uniti da collegamenti, eseguiti a ogni attivazione |
| Blocco (nodo) | Un passo dell'automazione, con ingressi a sinistra e uscite a destra |
| Componente aggiuntivo | Pacchetto che aggiunge un driver (rockwell, siemens, modbus, opcua) o il database Microsoft Access |
| Pannello (nell'HMI) | Un apparecchio che mostra l'HMI senza chiedere utente e password |
| Edge, Controller, Analytics, Trainer | Modalità di un'installazione, nella sezione 13 |

### Quale percorso usare

| La persona vuole | Percorso |
|---|---|
| Vedere un valore del PLC | Dispositivi: registrare il PLC, registrare il tag, accendere l'occhio. Poi Monitoraggio |
| Reagire quando un valore cambia | Progetti: automazione con trigger "In base a valori" |
| Fare qualcosa a un'ora stabilita | Trigger "Job (pianificato)" |
| Fare qualcosa ripetutamente, velocemente | Trigger "Sempre (intervallo fisso)" |
| Reagire a un messaggio MQTT | Trigger "Messaggio MQTT" |
| Un pulsante sulla schermata che fa più cose | Trigger "Su richiesta" e un pulsante con "Esegui un'automazione" |
| Un pulsante che scrive solo un valore | Pulsante dell'HMI con "Scrivi un valore", senza automazione |
| Mostrare dati su un monitor | Progetti: progetto di tipo HMI |
| Conservare registrazioni senza un server di database | Database locale |
| Scrivere in SQL Server, MySQL, PostgreSQL o Access | Origini dati |
| Inviare dati a un sistema | Servizi › API, MQTT, server TCP, file o database |
| Condividere un valore tra automazioni | Variabile locale |
| Contare, misurare o controllare pezzi dall'immagine | Una telecamera in Dispositivi e i blocchi della scheda Visione (sezione 8) |
| Trovare difetti senza avere foto di difetti | Servizi › Visione › **Insegna un pezzo**, con foto di pezzi buoni (sezione 12) |
| Leggere testo, un lotto o il codice DOT di uno pneumatico in una foto | Blocco **Ispeziona immagine**, tipo **Leggere testo** o **Leggere il codice DOT dello pneumatico** |
| Conservare un valore che resiste al riavvio | Variabile locale con retain |
| Addestrare un modello di IA con foto proprie | Istanza **Trainer**, nella sezione 13 |

### Come leggere i moduli di questo file

I moduli sono stati letti dalle schermate reali. Ogni riga è un campo, nell'ordine in cui appare, con il nome esatto in grassetto. Tra parentesi: se è obbligatorio, le opzioni dell'elenco, il valore già compilato (predefinito) e l'esempio mostrato dalla schermata (es.). "Con X = Y: mostra..." indica i campi che appaiono solo dopo aver scelto quell'opzione. La maggior parte dei moduli ha anche **Annulla**.

Quasi ogni pulsante di creazione esiste anche come icona in cima all'elenco, con il nome al passaggio del mouse. Con l'elenco già popolato, a volte appare solo l'icona: è il caso di **Nuovo dispositivo** e **Nuovo progetto**.

## 2. Installazione e primo accesso

- Sistemi: Windows x64 e Linux x64 o ARM (Ubuntu, Debian, Raspberry Pi OS, RHEL, Rocky, SUSE). Su Raspberry Pi, preferire il sistema a 64 bit.
- Windows, in un PowerShell come Amministratore:

```powershell
irm https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.ps1 | iex
```

- Linux:

```bash
curl -fsSL https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.sh | sudo bash
```

- L'installatore crea il servizio, apre la porta nel firewall e avvia DataHawk. Cartella predefinita: `C:\DataHawk` o `/opt/datahawk`.
- Opzioni dell'installatore su Linux: `--port 8080`, `--dir /srv/datahawk`, `--version 1.2.0`, `--force`, `--no-firewall` (dopo `sudo bash -s --`). Su Windows: `-Port`, `-InstallDir`, `-Version`, `-Force`, `-NoFirewall`.
- Aprire `http://<ip-della-macchina>:5080` nel browser. La porta predefinita è 5080.
- La prima volta appare la **Configurazione iniziale**: utente, password (almeno 6 caratteri), nome dell'istanza e **Modalità operativa**. In caso di dubbio, scegliere **Gateway Standalone**. Il primo utente è l'**owner** (proprietario) dell'installazione.
- **Resta connesso** mantiene la sessione per 30 giorni. **Password dimenticata?** appare solo se è configurato un account email.
- L'interfaccia funziona senza internet. Lingue: inglese, portoghese, spagnolo e italiano.

## 3. Utenti e permessi

| Profilo | Che cosa può fare |
|---|---|
| Owner | Tutto. Può essercene più di uno |
| Admin | Tutto, tranne ciò che è solo dell'owner |
| Viewer | Vede soltanto; non modifica né scrive |
| Data Analyst | Entra solo nell'istanza Analytics |
| AI Trainer | Entra solo nell'istanza Trainer: contrassegna foto, addestra e pubblica modelli |

Solo un **owner** può:

- creare e modificare utenti;
- creare, modificare, vedere il codice, provare, importare ed esportare **blocchi C#**;
- esportare e importare **progetti**;
- esportare un backup, configurare il backup automatico, ripristinare e riportare ai valori di fabbrica;
- installare e rimuovere componenti aggiuntivi, aggiornare DataHawk, cambiare la modalità operativa e rimuovere l'installazione;
- associare e gestire gli Edge;
- configurare ciò che si trova in Controller › Servizi (Email, broker MQTT, database storico, backup degli Edge, backup del database locale degli Edge, sincronizzazione dell'ora);
- collegare un Edge a un Trainer, scegliere le telecamere che mandano foto, cambiare o ripristinare la versione di un modello di IA su un Edge e attivare la mappa della topologia.

Se la persona non vede un pulsante, il primo sospetto è il suo profilo.

#### Modulo "Nuovo utente"

Aprire: menu **Utenti** › **+ Nuovo utente** (solo owner).

- **Nome utente (login)** (obbligatorio)
- **Password iniziale (min. 6)** (obbligatorio; password)
- **Nome completo**
- **Email**
- **Azienda**
- **Profilo** (opzioni: Viewer: Sola lettura | Admin: Accesso completo, tranne ciò che è solo dell'owner | Owner: Accesso completo, definisce altri owner; predefinito: Viewer: Sola lettura)
- Pulsanti: **Salva**

Il nome e il profilo dell'utente attuale sono nell'angolo in alto a destra, con **Il mio account**, **Cambia password**, **Tema** e **Esci**.

## 4. Mappa dei menu

La barra laterale mostra icone; il nome appare al passaggio del mouse.

| Menu | A che cosa serve |
|---|---|
| Pannello | Riepilogo della macchina: CPU, memoria, disco, rete, dispositivi, origini dati e progetti |
| Progetti | Automazioni e HMI. Le icone in cima all'elenco sono **Monitor**, **Importa progetto** e **Nuovo progetto** |
| Monitoraggio | Valori dal vivo dei tag monitorati, con tendenza e scrittura |
| Dispositivi | Registrazione di apparecchiature, tag e punti dati |
| Origini dati | Database esterni: SQL Server, MySQL, PostgreSQL e Access |
| Database locale | Database SQLite interno: tabelle, dati e console SQL |
| Variabili | Variabili locali e tipi personalizzati (JSON) |
| Servizi | Schede **API**, **Cartelle condivise**, **Stampa** e **Visione** (telecamere e modelli di IA, solo Admin e owner) |
| Store | Tutto ciò che si scarica a parte: modelli di IA pronti, quelli addestrati da te e ffmpeg per le telecamere e la libreria della scheda grafica (Admin e owner) |
| Controller | **Servizi** (Email, broker MQTT e altri) e, secondo la modalità, **Edges** o **Collegamento**. In un Gateway Controller ci sono anche **Modelli** (modelli di IA) e **Topologia** (mappa della rete) |
| Utenti | Registrazione degli utenti |
| Log | Log del sistema, con filtri e download |
| Impostazioni | Schede **Generale**, **Rete** e **Componenti aggiuntivi**. Aggiornamenti, Modalità operativa e Backup e ripristino sono pannelli della scheda **Generale** |

In alto si trovano il nome dell'istanza (sopra il nome della pagina), lo stato della connessione (**In diretta**, **Riconnessione**, **Non connesso**), l'icona **Attività** (operazioni lunghe in secondo piano) e il menu dell'utente.

Email e broker MQTT si trovano in **Controller › Servizi**, anche in un'installazione Standalone.

## 5. Dispositivi

### Come registrare

1. **Dispositivi** › **Nuovo dispositivo** (icona in cima all'elenco, o pulsante).
2. Scegliere la **Tecnologia di comunicazione** nell'albero e fare clic su **Continua**.
3. Compilare il modulo della tecnologia scelta (si trovano nella sezione di ogni produttore, più sotto) e fare clic su **Salva**.
4. Con il dispositivo selezionato nell'elenco, usare **Prova connessione**: mostra ogni fase e dà un'indicazione quando fallisce.
5. Fare clic su **+ Aggiungi tag** (PLC) o su **Nuovo punto** (TCP, seriale e MQTT) e registrare i dati.
6. Fare clic sull'**occhio** accanto al tag per monitorarlo. L'occhio di una struttura accende tutti i suoi membri.

La schermata ha l'elenco dei dispositivi a sinistra, l'albero dei tag al centro e i dettagli a destra. Il tasto destro (o ⋯) su un tag apre il menu per monitorare, scrivere un valore, copiare l'indirizzo, creare una variabile locale, modificare ed eliminare.

Stati: **Attivo**, **Connessione**, **Nessuna connessione** (l'apparecchiatura non risponde), **Fermo** (qualcuno lo ha fermato; usare **Avvia**), **Nessun driver** (manca il componente aggiuntivo in Impostazioni › Componenti aggiuntivi).

### Tecnologie

| Percorso nella registrazione | Apparecchiature | Porta predefinita |
|---|---|---|
| PLC › Rockwell › Logix | ControlLogix, CompactLogix, Micro800 (EtherNet/IP) | 44818 |
| PLC › Rockwell › SLC 500 / PLC-5 (Ethernet) | SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI, DH+ dietro un 1756-DHRIO | 44818 |
| PLC › Rockwell › SLC 500 / PLC-5 (DF1) | SLC 5/03, 5/04, PLC-5 e MicroLogix via seriale o convertitore seriale-Ethernet | seriale |
| PLC › Siemens › S7 | S7-1200, S7-1500, S7-300, S7-400, S7-200 SMART, per indirizzo assoluto | 102 |
| PLC › Siemens › LOGO! | LOGO! 7 (0BA7) e LOGO! 8 (0BA8) | 102 |
| PLC › Siemens › S7-1200/1500 (OPC UA) | DB ottimizzati, per nome della variabile | 4840 |
| OPC UA › Client OPC UA | Beckhoff, Codesys, B&R, Omron, Kepware e altri server OPC UA | 4840 |
| Modbus › TCP | PLC, inverter, contatori, gateway | 502 |
| Modbus › RTU | RS-485 o RS-232 | seriale |
| Modbus › RTU su TCP | Convertitore seriale-Ethernet trasparente | 4001 |
| TCP/IP › Client | DataHawk si connette all'apparecchiatura (bilancia, lettore) | quella dell'apparecchiatura |
| TCP/IP › Server | L'apparecchiatura o il sistema si connette a DataHawk | quella scelta |
| Seriale › Porta seriale | RS-232, RS-485 o USB-seriale | seriale |
| MQTT › Client (broker) | Mosquitto, EMQX, HiveMQ, AWS IoT, broker interno | 1883, o 8883 con TLS |
| Telecamera › Telecamera IP o USB | Telecamera IP (RTSP o HTTP) o USB collegata al computer di DataHawk | 554 per RTSP, 80 per HTTP |
| DataHawk › Un altro DataHawk | Stato e comando dei progetti di un altro DataHawk | 5080 |

Non sono nell'elenco PROFINET, EtherCAT, CANopen, BACnet e SNMP. Per apparecchiature che parlano solo questi protocolli, suggerire di leggerle attraverso il PLC che già comunica con esse, o di usare un gateway verso Modbus TCP, OPC UA o MQTT.

### Tipi di dato dei tag

`BOOL`, `SINT`, `INT` (16 bit), `DINT` (32 bit), `LINT` (64 bit), le versioni senza segno `USINT`, `UINT`, `UDINT`, `ULINT`, `REAL` (decimale a 32 bit), `LREAL` (64 bit) e `STRING`. Non tutti i driver li accettano tutti.

### Rockwell Logix

- Campi: **IP / Gateway**, **Path (backplane,slot)** e **Tipo di CPU**. Path della CPU nello slot 0: `1,0`. Il formato è `1,<slot della CPU>`. Micro800 di norma non usa il path.
- **Esplora** mostra il rack dietro l'IP e compila il path quando si sceglie la CPU. Attraversa anche le schede Ethernet del rack. Esempio di path con salto: `1,1,18,192.168.1.20,1,0`.
- **Importa dal PLC** legge tutta la struttura: tag del controllore, programmi, UDT e array. I tag entrano senza monitoraggio. Micro800 non ha l'importazione: registrare per nome.
- Registrazione manuale: **+ Aggiungi tag**, con il nome come in Studio 5000: `Timer1`, `Motore1.Velocita`, `Ricetta[3]`, `Status.5` (bit). Per un tag di programma, scegliere **Program Tags (di un programma)** e indicare il programma. **Cerca nel PLC** trova il tipo da solo.
- External Access: un tag `Read Only` nel PLC non accetta la scrittura e uno con `None` non può essere letto. Si cambia in Studio 5000, in External Access.

#### Modulo "Nuovo dispositivo" (Logix)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **PLC** › **Rockwell** › **Logix** › **Continua**.

- **Nome** (obbligatorio; es.: `Linea 1 - Riempimento`)
- **IP / Gateway** (obbligatorio; es.: `192.168.1.10`)
- **Path (backplane,slot)** (predefinito: `1,0`)
- **Tipo di CPU** (opzioni: ControlLogix | CompactLogix | Micro800 | MicroLogix | SLC500 | PLC5 | LogixPccc; predefinito: ControlLogix)
- **Timeout (ms)** (predefinito: `5000`)
- **PLC attivo (raccolta abilitata)** (casella, selezionata per impostazione predefinita)
- **Importa la struttura dei tag del PLC (albero completo, senza monitorare)** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Esplora**, **Salva**

#### Modulo "Aggiungi tag" (Logix)

Aprire: selezionare il dispositivo › **+ Aggiungi tag**.

- **Dove si trova il tag nel PLC** (opzioni: Controller Tags (global) | Program Tags (di un programma); predefinito: Controller Tags (global))
- **Nome del tag nel PLC** (obbligatorio; es.: `Timer1, Motore1.Velocita, Ricetta[3]`)
- **Tipo di dato** (opzioni: DINT | BOOL | REAL | INT | SINT | LINT | LREAL | USINT | UINT | UDINT | ULINT | STRING | TIMER (struttura: PRE, ACC, EN, TT, DN) | COUNTER (struttura: PRE, ACC, CU, CD, DN, OV, UN) | CONTROL (struttura: LEN, POS, EN, DN...); predefinito: DINT)
- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora subito** (casella, non selezionata per impostazione predefinita)
- Con **Dove si trova il tag nel PLC** = Program Tags (di un programma): appare **Nome del programma** (es.: `MainProgram`)
- Pulsanti: **Cerca nel PLC**, **Aggiungi**

#### Modulo "Importa tag" (Logix)

Aprire: selezionare il dispositivo › **Importa dal PLC**.

- **Scan rate dei nuovi tag (ms)** (predefinito: `1000`)
- **Max elementi per array** (predefinito: `100`)
- **Includi i tag dei programmi** (casella, selezionata per impostazione predefinita)
- **Rimuovi i tag importati che non esistono più sul PLC** (casella, non selezionata per impostazione predefinita)
- **Monitora subito tutti i tag importati** (casella, non selezionata per impostazione predefinita)
- Pulsanti: **Importa**

### Rockwell SLC 500, PLC-5 e MicroLogix

- Indirizzi come in RSLogix: `N7:0`, `F8:1`, `B3:0/1`, `L9:0`, `ST10:0`, `T4:0.ACC`, `T4:0/DN`, `C5:0.PRE`, `R6:0.LEN`, `I:1.0/3`, `O:2.0`. Nel PLC-5 gli I/O sono in ottale: `I:012/03`.
- Importa l'esportazione dei simboli di RSLogix 500/5 in CSV. **Genera intervallo** crea più indirizzi in sequenza.
- Per DF1, verificare in RSLogix, in Channel Configuration: baud, parità, nodo e controllo di errore (CRC o BCC).

#### Modulo "Nuovo dispositivo" (SLC 500 / PLC-5, Ethernet)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **PLC** › **Rockwell** › **SLC 500 / PLC-5** › **Continua**.

- **Nome** (obbligatorio; es.: `Pressa 3 - SLC 5/04`)
- **IP del PLC o del modulo Ethernet** (obbligatorio; es.: `192.168.1.20`)
- **Porta** (predefinito: `44818`)
- **Percorso fino al PLC** (opzioni: Direttamente all'IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI) | Rack ControlLogix → 1756-DHRIO → DH+; predefinito: Direttamente all'IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI))
- **Famiglia della CPU** (opzioni: SLC 500 | MicroLogix | PLC-5; predefinito: SLC 500)
- **Timeout (ms)** (predefinito: `3000`)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Con **Percorso fino al PLC** = Rack ControlLogix → 1756-DHRIO → DH+: appare **Slot del DHRIO** (predefinito: `2`); **Canale** (opzioni: A | B; predefinito: A); **Nodo DH+ del PLC (ottale)** (predefinito: `01`)
- Pulsanti: **Esplora**, **Salva**

#### Modulo "Nuovo dispositivo" (SLC 500 / PLC-5, DF1)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **PLC** › **Rockwell** › **SLC 500 / PLC-5 (DF1)** › **Continua**.

- **Nome** (obbligatorio; es.: `Riempitrice - SLC 5/03`)
- **Collegamento** (opzioni: Porta seriale (RS-232 / USB) | Convertitore seriale-Ethernet (trasparente); predefinito: Porta seriale (RS-232 / USB))
- **Porta seriale** (es.: `COM1 o /dev/ttyUSB0`)
- **Baud rate** (opzioni: 300 | 600 | 1200 | 2400 | 4800 | 9600 | 19200 | 38400; predefinito: 19200)
- **Bit di dati** (opzioni: 8 | 7; predefinito: 8)
- **Parità** (opzioni: Nessuna | Pari | Dispari; predefinito: Nessuna)
- **Bit di stop** (opzioni: 1 | 2; predefinito: 1)
- **Famiglia della CPU** (opzioni: SLC 500 | MicroLogix | PLC-5; predefinito: SLC 500)
- **Nodo del PLC (DF1)** (predefinito: `1`)
- **Nostro nodo** (predefinito: `0`)
- **Controllo errori** (opzioni: CRC | BCC; predefinito: CRC)
- **Timeout (ms)** (predefinito: `2000`)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Con **Collegamento** = Convertitore seriale-Ethernet (trasparente): appare **IP del convertitore** (es.: `192.168.1.50`); **Porta TCP** (predefinito: `4001`); scompare **Porta seriale**, **Baud rate**, **Bit di dati**, **Parità**, **Bit di stop**
- Pulsanti: **Salva**

#### Modulo "Nuovo tag" (SLC 500 / PLC-5)

Aprire: selezionare il dispositivo › **+ Aggiungi tag**.

- **Nome** (obbligatorio; es.: `Velocita_Nastro`)
- **Indirizzo** (obbligatorio; es.: `N7:0`)
- **Tipo di dato** (opzioni: BOOL · bit | INT · parola con segno | UINT · parola senza segno | DINT · intero lungo (L) | REAL · float (F) | STRING · testo (ST); predefinito: INT · parola con segno)
- **Scan rate (ms)** (predefinito: `1000`)
- **Accesso** (opzioni: Lettura e scrittura | Sola lettura; predefinito: Lettura e scrittura)
- **Monitora ora (inizia a leggere al prossimo ciclo)** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Aggiungi**

#### Modulo "Genera tag per intervallo" (SLC 500 / PLC-5)

Aprire: selezionare il dispositivo › **Genera intervallo**.

- **Indirizzo iniziale** (obbligatorio; es.: `N7:0`)
- **Quantità** (predefinito: `10`)
- **Passo (elementi o bit)** (es.: `1`)
- **Prefisso del nome** (predefinito: `Tag_`)
- **Primo numero** (predefinito: `1`)
- **Parole senza segno (UINT)** (casella, non selezionata per impostazione predefinita)
- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora subito** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Genera tag**

#### Modulo "Importa tag" (SLC 500 / PLC-5)

Aprire: selezionare il dispositivo › **Importa file**.

Scegliere uno o più file, fare clic su **Leggi file**, controllare l'elenco che appare e confermare.

- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora subito i tag importati** (casella, non selezionata per impostazione predefinita)
- Pulsanti: **Leggi file**

### Siemens S7

- Slot della CPU: 1 su S7-1200/1500, 2 su S7-300. Su S7-400, verificare il rack.
- Obbligatorio in TIA Portal per S7-1200/1500: nelle proprietà della CPU › Protezione e sicurezza › Meccanismi di collegamento, attivare **Consenti accesso tramite comunicazione PUT/GET da partner remoto**. In ogni DB da leggere, in Proprietà › Attributi, disattivare **Accesso ottimizzato al blocco**, ricompilare e caricare. Modificare un DB può azzerare i suoi valori: pianificarlo a macchina ferma.
- Non si può disattivare l'ottimizzazione? Usare OPC UA.
- Indirizzi: `DB10.DBX0.1` (BOOL), `DB10.DBW4` (INT, UINT), `DB10.DBD8` (REAL, DINT), `DB10.DBB20[30]` (testo di 30), `I0.0`, `IW64`, `Q1.2`, `M10.1`, `MW20`, `MD100`.
- **Importa file** accetta la tabella dei tag di TIA (.xlsx), sorgenti di blocco (.db, .udt) e un foglio proprio con le colonne Name; Address; Type.

#### Modulo "Nuovo dispositivo" (Siemens S7)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **PLC** › **Siemens** › **S7** › **Continua**.

- **Nome** (obbligatorio; es.: `Linea 2 - Riempimento`)
- **IP del PLC** (obbligatorio; es.: `192.168.0.1`)
- **Porta** (predefinito: `102`)
- **CPU** (opzioni: S7-1200 | S7-1500 | S7-300 | S7-400 | S7-200 SMART | LOGO! 8 (0BA8); predefinito: S7-1200)
- **Rack** (predefinito: `0`)
- **Slot** (predefinito: `1`)
- **Timeout (ms)** (predefinito: `2000`)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Salva**

#### Modulo "Nuovo tag S7"

Aprire: selezionare il dispositivo › **+ Aggiungi tag**.

- **Nome** (obbligatorio; es.: `Motore1_Velocita`)
- **Indirizzo** (obbligatorio; es.: `DB10.DBD4`)
- **Tipo di dato** (opzioni: BOOL · bit | INT · 16 bit con segno | UINT / WORD · 16 bits | DINT · 32 bit con segno | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8 bit con segno | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · testo S7 (2 byte di intestazione); predefinito: INT · 16 bit con segno)
- **Scan rate (ms)** (predefinito: `1000`)
- **Accesso** (opzioni: Lettura e scrittura | Sola lettura; predefinito: Lettura e scrittura)
- **Monitora ora (inizia a leggere al prossimo ciclo)** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Aggiungi**

#### Modulo "Genera tag per intervallo" (S7)

Aprire: selezionare il dispositivo › **Genera intervallo**.

- **Indirizzo iniziale** (obbligatorio; es.: `DB10.DBD0`)
- **Tipo di dato** (opzioni: BOOL · bit | INT · 16 bit con segno | UINT / WORD · 16 bits | DINT · 32 bit con segno | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8 bit con segno | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · testo S7 (2 byte di intestazione); predefinito: REAL · float 32 bits)
- **Quantità** (predefinito: `10`)
- **Prefisso del nome** (predefinito: `Tag_`)
- **Primo numero** (predefinito: `1`)
- **Passo (byte o bit)** (automatico)
- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora subito** (casella, selezionata per impostazione predefinita)
- Con **Tipo di dato** = STRING · testo S7 (2 byte di intestazione): appare **Lunghezza del testo (caratteri)** (predefinito: `20`)
- Pulsanti: **Genera tag**

#### Modulo "Importa tag" (S7)

Aprire: selezionare il dispositivo › **Importa file**.

Scegliere uno o più file, fare clic su **Leggi file**, controllare l'elenco che appare e confermare.

- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora subito i tag importati** (casella, non selezionata per impostazione predefinita)
- Pulsanti: **Leggi file**

### Siemens LOGO!

- In LOGO!Soft Comfort, creare una **Connessione server › Connessione S7**. TSAP locale del LOGO! `02.00` e remoto `01.00`, oppure selezionare **Accetta tutte le richieste di collegamento**. In DataHawk i campi hanno già lo specchio di questo: locale `01.00`, remoto `02.00`.
- Sola lettura: `I1`, `Q1`, `M1`, `AI1`, `AQ1`, `AM1`.
- Lettura e scrittura: memoria V: `V10.3`, `VB10`, `VW10`, `VD10`. Per comandare il LOGO!, scrivere nella memoria V e usare quell'indirizzo nel suo programma.

#### Modulo "Nuovo dispositivo" (LOGO!)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **PLC** › **Siemens** › **LOGO!** › **Continua**.

- **Nome** (obbligatorio; es.: `Pompa del serbatoio`)
- **IP del LOGO!** (obbligatorio; es.: `192.168.0.3`)
- **Porta** (predefinito: `102`)
- **Generazione** (opzioni: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4) | LOGO! 7 (0BA7); predefinito: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4))
- **TSAP locale (DataHawk)** (predefinito: `01.00`)
- **TSAP remoto (LOGO!)** (predefinito: `02.00`)
- **Timeout (ms)** (predefinito: `2000`)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Salva**

#### Modulo "Nuovo tag LOGO!"

Aprire: selezionare il dispositivo › **+ Aggiungi tag**.

- **Nome** (obbligatorio; es.: `Pompa_Accesa`)
- **Indirizzo** (obbligatorio; es.: `Q1, AI1, VW10`)
- **Tipo di dato** (opzioni: BOOL · bit | INT · 16 bit con segno | UINT / WORD · 16 bits | DINT · 32 bit con segno | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8 bit con segno | STRING · testo (2 byte di intestazione); predefinito: BOOL · bit)
- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora ora (inizia a leggere al prossimo ciclo)** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Aggiungi**

#### Modulo "Genera tag per intervallo" (LOGO!)

Aprire: selezionare il dispositivo › **Genera intervallo**.

- **Indirizzo iniziale** (obbligatorio; es.: `I1`)
- **Tipo (memoria V)** (opzioni: BOOL · bit | INT · 16 bit con segno | UINT / WORD · 16 bits | DINT · 32 bit con segno | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8 bit con segno | STRING · testo (2 byte di intestazione); predefinito: INT · 16 bit con segno)
- **Quantità** (predefinito: `8`)
- **Prefisso del nome** (predefinito: `Tag_`)
- **Primo numero** (predefinito: `1`)
- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora subito** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Genera tag**

### OPC UA

- URL nel formato `opc.tcp://192.168.0.1:4840`. Sicurezza **Nessuna sicurezza (None)**, **Firma (Sign)** o **Firma e crittografia (SignAndEncrypt)**. Un utente vuoto significa anonimo.
- **Esplora il server** mostra l'albero; selezionare variabili o una cartella intera e fare clic su **Registra selezionate**.
- L'S7-1200 richiede il firmware 4.4 o più recente. In TIA: attivare il server OPC UA, avere la licenza di runtime e selezionare **Accessibile da HMI/OPC UA** nel DB.
- Gli array sono di sola lettura.

#### Modulo "Nuovo dispositivo" (OPC UA)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **OPC UA** › **Client OPC UA** › **Continua**.

- **Nome** (obbligatorio; es.: `PLC Linea 3 (S7-1500)`)
- **URL del server** (obbligatorio; es.: `opc.tcp://192.168.0.1:4840`)
- **Sicurezza** (opzioni: Nessuna sicurezza (None) | Firma (Sign) | Firma e crittografia (SignAndEncrypt); predefinito: Nessuna sicurezza (None))
- **Timeout (ms)** (predefinito: `5000`)
- **Utente (vuoto = anonimo)**
- **Password** (password)
- **Considera attendibile il certificato del server** (casella, selezionata per impostazione predefinita)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Salva**

Il modulo di **PLC** › **Siemens** › **S7-1200/1500 (OPC UA)** ha gli stessi campi.

#### Modulo "Nuovo tag OPC UA"

Aprire: selezionare il dispositivo › **+ Aggiungi tag**.

- **Nome** (obbligatorio; es.: `Linea1.Motore.Velocita`)
- **NodeId** (obbligatorio; es.: `ns=3;s="DB_Motore"."Velocita"`)
- **Tipo di dato** (opzioni: BOOL | SINT | INT | DINT | LINT | USINT | UINT | UDINT | ULINT | REAL | LREAL | STRING; predefinito: REAL)
- **Scan rate (ms)** (predefinito: `1000`)
- **Accesso** (opzioni: Lettura e scrittura | Sola lettura; predefinito: Lettura e scrittura)
- **Monitora ora (inizia a leggere al prossimo ciclo)** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Leggi dal server**, **Aggiungi**

#### Finestra "Esplora il server"

Aprire: selezionare il dispositivo › **Esplora il server**.

- **Scan rate (ms)** (predefinito: `1000`)
- **Monitora subito i tag registrati** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Ricarica**, **Deseleziona tutto**, **Registra selezionate**

### Modbus

- Gli indirizzi iniziano da 1, come nei manuali:

| Indirizzo | Area | Scrittura |
|---|---|---|
| `00001` o `C1` | Bobina (bit) | sì |
| `10001` o `DI1` | Ingresso discreto (bit) | no |
| `30001` o `IR1` | Registro di ingresso | no |
| `40001` o `HR1` | Holding register | sì |

- `40001.3` è il bit 3 del registro. `40010[8]` è un testo in 8 registri (16 caratteri). Esiste la forma lunga `400001`.
- Manuale che conta da zero: aggiungere 1. L'indirizzo di protocollo 0 è `40001`; l'indirizzo 100 è `40101`.
- REAL e DINT occupano 2 registri: il valore successivo è 2 indirizzi più avanti.
- Valore assurdo in REAL o DINT: cambiare l'**Ordine dei byte (32/64 bit)**. Il più comune dopo ABCD è CDAB.
- Apparecchiatura che invia i decimali come interi (per esempio 235 per 23,5): collegare una variabile con scala 0,1.
- **Unit ID (slave)**: da 1 a 247. In seriale, baud, parità e stop bit devono essere uguali a quelli dell'apparecchiatura.

#### Modulo "Nuovo dispositivo" (Modbus TCP)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **Modbus** › **TCP** › **Continua**.

- **Nome** (obbligatorio; es.: `Inverter pompa 1`)
- **IP o nome del dispositivo** (es.: `192.168.1.20`)
- **Porta TCP** (predefinito: `502`)
- **Unit ID (slave)** (predefinito: `1`)
- **Ordine dei byte (32/64 bit)** (opzioni: ABCD · big-endian (predefinito) | CDAB · parole scambiate | BADC · byte scambiati | DCBA · little-endian; predefinito: ABCD · big-endian (predefinito))
- **Timeout (ms)** (predefinito: `2000`)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Salva**

#### Modulo "Nuovo dispositivo" (Modbus RTU seriale)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **Modbus** › **RTU** › **Continua**.

- **Nome** (obbligatorio; es.: `Inverter pompa 1`)
- **Porta seriale** (es.: `COM3 o /dev/ttyUSB0`)
- **Baud rate** (opzioni: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200; predefinito: 9600)
- **Bit di dati** (opzioni: 8 | 7; predefinito: 8)
- **Parità** (opzioni: Nessuna | Pari | Dispari; predefinito: Nessuna)
- **Bit di stop** (opzioni: 1 | 2; predefinito: 1)
- **Unit ID (slave)** (predefinito: `1`)
- **Ordine dei byte (32/64 bit)** (opzioni: ABCD · big-endian (predefinito) | CDAB · parole scambiate | BADC · byte scambiati | DCBA · little-endian; predefinito: ABCD · big-endian (predefinito))
- **Timeout (ms)** (predefinito: `2000`)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Salva**

#### Modulo "Nuovo dispositivo" (Modbus RTU su TCP)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **Modbus** › **RTU su TCP** › **Continua**.

- **Nome** (obbligatorio; es.: `Inverter pompa 1`)
- **IP o nome del dispositivo** (es.: `192.168.1.20`)
- **Porta TCP** (predefinito: `4001`)
- **Unit ID (slave)** (predefinito: `1`)
- **Ordine dei byte (32/64 bit)** (opzioni: ABCD · big-endian (predefinito) | CDAB · parole scambiate | BADC · byte scambiati | DCBA · little-endian; predefinito: ABCD · big-endian (predefinito))
- **Timeout (ms)** (predefinito: `2000`)
- **Comunicazione attiva** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Salva**

#### Modulo "Nuovo tag Modbus"

Aprire: selezionare il dispositivo › **+ Aggiungi tag**.

- **Nome** (obbligatorio; es.: `Velocità`)
- **Indirizzo** (obbligatorio; es.: `40001`)
- **Tipo di dato** (opzioni: BOOL · bit | INT · 16 bit con segno | UINT · 16 bit senza segno | DINT · 32 bit (2 registri) | UDINT · 32 bit senza segno | REAL · float 32 bits | LINT · 64 bit (4 registri) | ULINT · 64 bit senza segno | LREAL · float 64 bits | STRING · testo (2 caratteri per registro); predefinito: INT · 16 bit con segno)
- **Scan rate (ms)** (predefinito: `1000`)
- **Accesso** (opzioni: Lettura e scrittura | Sola lettura; predefinito: Lettura e scrittura)
- **Monitora ora (inizia a leggere al prossimo ciclo)** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Aggiungi**

### TCP, seriale e MQTT: punti dati

Il testo ricevuto viene tagliato in **frame** e ogni punto dati estrae un valore dal frame.

- **Fine del frame**: **Delimitatore** (predefinito `\n`; accetta `\r\n`, `\x03`), **Dimensione fissa** (byte per frame) o **Silenzio** (ms senza ricevere).
- **Interrogazione periodica**: messaggio inviato ogni N ms a un'apparecchiatura che risponde solo quando interrogata. Esempio di bilancia: `P\r\n`.
- Regole di estrazione del punto:

| Regola nella schermata | Forma scritta | Esempio di frame | Risultato |
|---|---|---|---|
| Frame intero | `raw` | `T=21.5;P=3` | `T=21.5;P=3` |
| Campo N | `field:2` | `A;35.2;kg` | `35.2` |
| Chiave=valore | `kv:T` | `T=21.5;P=3` | `21.5` |
| Espressione regolare | `regex:([-+]?[0-9.]+) ?kg` | `ST,GS,+035.200kg` | `+035.200` |
| Percorso JSON | `json:sensor.temp` | `{"sensor":{"temp":21.5}}` | `21.5` |
| Binario | `bytes:4:float32be` | byte | il numero nella posizione 4 |

- Tipi del binario: `int8`, `uint8`, `int16`, `uint16`, `int32`, `uint32`, `float32`, `float64`, con `le` o `be` alla fine. La posizione inizia da 0.
- Il separatore usato da Campo N e Chiave=valore è il **Separatore di campi** del dispositivo (predefinito `;`).
- Usare un punto nel nome per raggruppare nell'albero: `bilancia.peso`.
- Il modulo mostra un'anteprima con l'ultimo frame, e si può incollare un campione in **Prova con un altro frame**.
- I punti TCP e seriali sono di sola lettura. Per inviare, usare il blocco **Invia (TCP/seriale)**.
- Non esiste un trigger per messaggio TCP o seriale. Usare "In base a valori" con **valore cambiato** sul punto, o "Sempre (intervallo fisso)". Due letture uguali di seguito non contano come cambiamento.
- Server TCP: messaggio con `{{NomeDellaVariabile}}` per consegnare variabili, con **Invia ogni (ms, 0 = no)** o come risposta al client. Accetta 8 client per impostazione predefinita, fino a 256.
- MQTT: ogni punto si iscrive a un **Topic** (`+` vale un livello, `#` tutti quelli sotto). Il punto può permettere la scrittura, che pubblica sullo stesso topic. Il dispositivo pubblica anche variabili a intervalli, con `{{NomeDellaVariabile}}`. Per pubblicare a evento, usare il blocco **Pubblica MQTT**.

#### Modulo "Nuovo dispositivo" (client TCP)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **TCP/IP (socket)** › **Client** › **Continua**.

- **Nome** (obbligatorio; es.: `Lettore di codici a barre`)
- **Server (IP o nome)** (obbligatorio; es.: `192.168.1.50`)
- **Porta** (obbligatorio; es.: `4001`)
- **Timeout di connessione (ms)** (predefinito: `5000`)
- **Fine del frame** (opzioni: Delimitatore | Dimensione fissa | Silenzio; predefinito: Delimitatore)
- **Delimitatore** (predefinito: `\n`)
- **Codifica** (opzioni: ASCII | UTF-8 | Latin-1 | Binario (hex); predefinito: ASCII)
- **Separatore di campi** (predefinito: `;`)
- **Interrogazione periodica** (es.: P\r\n)
- **Ogni (ms, 0 = no)** (predefinito: `0`)
- **Dispositivo attivo** (casella, selezionata per impostazione predefinita)
- Con **Fine del frame** = Dimensione fissa: appare **Byte per frame** (predefinito: `16`); scompare **Delimitatore**
- Con **Fine del frame** = Silenzio: appare **Silenzio (ms)** (predefinito: `50`); scompare **Delimitatore**
- Pulsanti: **Salva**

#### Modulo "Nuovo dispositivo" (server TCP)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **TCP/IP (socket)** › **Server** › **Continua**.

- **Nome** (obbligatorio; es.: `Server MES`)
- **IP di ascolto** (predefinito: `0.0.0.0`)
- **Porta** (obbligatorio; es.: `5020`)
- **Max client** (predefinito: `8`)
- **Fine del frame** (opzioni: Delimitatore | Dimensione fissa | Silenzio; predefinito: Delimitatore)
- **Delimitatore** (predefinito: `\n`)
- **Codifica** (opzioni: ASCII | UTF-8 | Latin-1 | Binario (hex); predefinito: ASCII)
- **Separatore di campi** (predefinito: `;`)
- **Messaggio (usare {{NomeVariabile}})** (es.: `{{Temperature}};{{Pressure}}\r\n`)
- **Invia ogni (ms, 0 = no)** (predefinito: `1000`)
- **Quando un client invia qualcosa** (opzioni: Non rispondere | Rispondi con il messaggio | Rispondi con la variabile richiesta (nome=valore); predefinito: Non rispondere)
- **Dispositivo attivo** (casella, selezionata per impostazione predefinita)
- Con **Fine del frame** = Dimensione fissa: appare **Byte per frame** (predefinito: `16`); scompare **Delimitatore**
- Con **Fine del frame** = Silenzio: appare **Silenzio (ms)** (predefinito: `50`); scompare **Delimitatore**
- Pulsanti: **Salva**

#### Modulo "Nuovo dispositivo" (porta seriale)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **Seriale** › **Porta seriale** › **Continua**.

- **Nome** (obbligatorio; es.: `Bilancia spedizioni`)
- **Porta seriale** (elenco: scegliere un elemento)
- **Velocità (baud)** (opzioni: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | 230400 | 460800 | 921600; predefinito: 9600)
- **Bit di dati** (opzioni: 8 | 7 | 6 | 5; predefinito: 8)
- **Parità** (opzioni: Nessuna | Pari | Dispari | Mark | Space; predefinito: Nessuna)
- **Bit di stop** (opzioni: 1 | 1,5 | 2; predefinito: 1)
- **Controllo di flusso** (opzioni: Nessuno | XON/XOFF | RTS/CTS | RTS/CTS + XON; predefinito: Nessuno)
- **Fine del frame** (opzioni: Delimitatore | Dimensione fissa | Silenzio; predefinito: Delimitatore)
- **Delimitatore** (predefinito: `\n`)
- **Codifica** (opzioni: ASCII | UTF-8 | Latin-1 | Binario (hex); predefinito: ASCII)
- **Separatore di campi** (predefinito: `;`)
- **Interrogazione periodica** (es.: P\r\n)
- **Ogni (ms, 0 = no)** (predefinito: `0`)
- **Dispositivo attivo** (casella, selezionata per impostazione predefinita)
- Con **Fine del frame** = Dimensione fissa: appare **Byte per frame** (predefinito: `16`); scompare **Delimitatore**
- Con **Fine del frame** = Silenzio: appare **Silenzio (ms)** (predefinito: `50`); scompare **Delimitatore**
- Pulsanti: **Salva**

#### Modulo "Nuovo dispositivo" (MQTT)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **MQTT** › **Client (broker)** › **Continua**.

- **Nome** (obbligatorio; es.: `Broker di fabbrica`)
- **Indirizzo del broker (IP o nome)** (obbligatorio; es.: `192.168.1.10 o broker.local`)
- **Porta** (obbligatorio; predefinito: `1883`)
- **Usa TLS (mqtts, di solito porta 8883)** (casella, non selezionata per impostazione predefinita)
- **Accetta certificato autofirmato** (casella, non selezionata per impostazione predefinita)
- **Nome utente**
- **Password** (password)
- **Client ID** (automatico (datahawk-nome))
- **Versione** (opzioni: MQTT 3.1.1 | MQTT 5; predefinito: MQTT 3.1.1)
- **QoS predefinito** (opzioni: 0 · al massimo una volta | 1 · almeno una volta | 2 · esattamente una volta; predefinito: 1 · almeno una volta)
- **Keep alive (s)** (predefinito: `30`)
- **Timeout di connessione (ms)** (predefinito: `5000`)
- **Sessione pulita** (casella, selezionata per impostazione predefinita)
- **Topic di stato (facoltativo)** (es.: `datahawk/gateway/stato`)
- **Codifica** (opzioni: UTF-8 (testo, JSON) | Latin-1 | Binario (hex); predefinito: UTF-8 (testo, JSON))
- **Separatore di campi** (predefinito: `;`)
- **Messaggio più grande (MB)** (predefinito: `5`)
- **Memoria per i messaggi (MB)** (predefinito: `100`)
- **Dispositivo attivo** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Usa il broker interno**, **Pubblicazione**, **Salva**

Il pulsante **Pubblicazione** aggiunge una riga in **Pubblicazioni (DataHawk come publisher)**: **Topic**, **Ogni (ms)** (predefinito: `1000`), **QoS**, le caselle **conservato** e **se cambia** (pubblica solo quando il messaggio è cambiato) e, sotto, il messaggio, come `{"temperatura": {{Temperatura}}}`.

#### Modulo "Nuovo punto dati" (TCP e seriale)

Aprire: selezionare il dispositivo › **Nuovo punto**.

- **Nome** (obbligatorio; es.: `peso`)
- **Tipo** (opzioni: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; predefinito: REAL)
- **Regola** (opzioni: Frame intero | Campo N | Chiave=valore | Espressione regolare | Percorso JSON | Binario; predefinito: Frame intero)
- **Prova con un altro frame** (es.: `Incollare qui un esempio di ciò che il dispositivo invia`)
- **Monitora (aggiorna a ogni frame)** (casella, selezionata per impostazione predefinita)
- Con **Regola** = Campo N: appare **Parametro** (es.: `2`)
- Con **Regola** = Chiave=valore: appare **Parametro** (es.: `temperature`)
- Con **Regola** = Espressione regolare: appare **Parametro** (es.: `W=([0-9.,]+)`)
- Con **Regola** = Percorso JSON: appare **Parametro** (es.: `sensor.temp`)
- Con **Regola** = Binario: appare **Parametro** (es.: `0:int16be`)
- Pulsanti: **Salva**

#### Modulo "Nuovo punto dati" (MQTT)

Aprire: selezionare il dispositivo › **Nuovo punto**.

- **Topic** (obbligatorio; es.: `fabbrica/linea1/sensori`)
- **Nome** (obbligatorio; es.: `peso`)
- **Tipo** (opzioni: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; predefinito: REAL)
- **Regola** (opzioni: Frame intero | Campo N | Chiave=valore | Espressione regolare | Percorso JSON | Binario; predefinito: Frame intero)
- **Prova con un altro frame** (es.: `Incollare qui un esempio di ciò che il dispositivo invia`)
- **Monitora (aggiorna a ogni messaggio)** (casella, selezionata per impostazione predefinita)
- **Consenti scrittura (scrivere nel punto pubblica il valore su questo topic)** (casella, non selezionata per impostazione predefinita)
- Con **Regola** = Campo N: appare **Parametro** (es.: `2`)
- Con **Regola** = Chiave=valore: appare **Parametro** (es.: `temperature`)
- Con **Regola** = Espressione regolare: appare **Parametro** (es.: `W=([0-9.,]+)`)
- Con **Regola** = Percorso JSON: appare **Parametro** (es.: `sensor.temp`)
- Con **Regola** = Binario: appare **Parametro** (es.: `0:int16be`)
- Pulsanti: **Salva**

### Broker MQTT interno

Controller › Servizi › Broker MQTT. DataHawk stesso diventa il broker. Per usarlo in un dispositivo MQTT, fare clic su **Usa il broker interno**. Le apparecchiature della rete hanno bisogno di un utente creato nella scheda **Utenti** del broker (connettersi senza password vale solo per la macchina stessa). Limite predefinito di 100 client, regolabile. I messaggi oltre 5 MB vengono rifiutati e quelli mantenuti arrivano al massimo a 100 MB in totale; un owner lo cambia nella scheda di configurazione. Dopo 10 password errate di seguito, i nuovi tentativi dello stesso utente e indirizzo attendono 1 minuto. Non dimenticare di aprire la porta 1883 nel firewall.

La schermata del broker ha schede per client, topic, log, configurazione e utenti. Lo stato si controlla con i pulsanti **Avvia**, **Sospendi**, **Riavvia** e **Ferma**, e **Convalida** esegue una prova completa.

#### Scheda "Configurazione" del broker

- **Avvia con DataHawk** (casella, non selezionata per impostazione predefinita)
- **In ascolto su** (opzioni: Tutte le interfacce (0.0.0.0) | Solo questa macchina (127.0.0.1) | Un IP specifico...; predefinito: Tutte le interfacce (0.0.0.0))
- **MQTT (senza crittografia)** (casella, selezionata per impostazione predefinita)
- **Porta** (predefinito: `1883`)
- **MQTT su TLS (mqtts)** (casella, non selezionata per impostazione predefinita)
- **Porta TLS** (predefinito: `8883`)
- **Consenti client locali senza password (127.0.0.1)** (casella, selezionata per impostazione predefinita)
- **Consenti client senza password da qualsiasi origine** (casella, non selezionata per impostazione predefinita)
- **Massimo di client connessi (0 = senza limite)** (predefinito: `100`)
- **Salva i messaggi conservati su disco** (casella, selezionata per impostazione predefinita)
- **Mantieni le sessioni dei client con "sessione pulita" disattivata** (casella, non selezionata per impostazione predefinita)
- **Registra ogni pubblicazione nel log del broker** (casella, non selezionata per impostazione predefinita)
- **Coda per client (messaggi)** (predefinito: `1000`)
- **Messaggio più grande (MB)** (predefinito: `5`)
- **Memoria per i messaggi (MB)** (predefinito: `100`)
- **Timeout (s)** (predefinito: `15`)
- Pulsanti: **Avvia**, **Convalida**, **Salva e applica**, **Carica .pfx**, **Genera autofirmato**

#### Modulo dell'utente del broker

Aprire: scheda **Utenti** del broker › pulsante **Utente**.

- **Nome utente** (obbligatorio)
- **Password** (obbligatorio; password)
- **Può pubblicare su** (es.: `fabbrica/linea1/#`)
- **Può iscriversi a** (es.: `comandi/linea1/+`)
- **Utente attivo** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Salva**

### Telecamere

Una telecamera fornisce immagini ai blocchi di visione delle automazioni. DataHawk non registra video: ogni immagine acquisita resta in memoria fino a 10 minuti. Una foto viene conservata solo se un owner ne attiva l'invio a un Trainer (sezione 13). Per mostrare l'immagine dal vivo in una schermata dell'HMI, usare l'elemento **Telecamera** (sezione 10).

- **Telecamera IP**: video RTSP. L'indirizzo cambia secondo il produttore ed è nel manuale della telecamera; il formato è `rtsp://<ip>:554/<percorso>`. Digitare utente e password nei campi appositi, non nell'indirizzo.
- **USB**: collegata al computer dove gira DataHawk, non al computer del browser. Su Linux, l'utente del servizio deve essere nel gruppo `video`.
- **Foto via HTTP**: un indirizzo che restituisce un JPEG a ogni richiesta. **Video via HTTP**: MJPEG continuo.
- **Foto via TCP**: la telecamera o il lettore di codici invia ogni foto su una connessione TCP, in JPEG, PNG o BMP (RAW e TIFF non vanno bene). In **Chi avvia la connessione**, scegliere se il lettore si connette a DataHawk (indicare la **Porta TCP**; nel lettore, usare l'IP di DataHawk e quella porta; il firewall deve consentirla) o se DataHawk si connette al lettore (**Indirizzo del lettore** e **Porta TCP**). Un'intestazione del produttore prima della foto viene ignorata. Per agire a ogni foto, usare il trigger "Foto ricevuta".
- RTSP e USB richiedono il **ffmpeg**, installato una sola volta da un owner in **Store** › **Telecamere e video** › **Installa**. Senza internet, usare l'icona **Installa da un file (computer senza internet)**. Foto e video via HTTP non lo richiedono.
- L'unico punto della telecamera è `online`, creato automaticamente: vero finché la telecamera risponde. Usarlo in un trigger "In base a valori" per avvisare quando la telecamera si ferma.
- Solo Admin e owner vedono l'immagine dal vivo, nella schermata del dispositivo.

#### Modulo "Nuovo dispositivo" (Telecamera)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **Telecamera** › **Telecamera IP o USB** › **Continua**.

- Scegliere: **Telecamera IP** (predefinito): Video RTSP; **USB**: Sul computer di DataHawk; **Foto via HTTP**: Un JPEG per richiesta; **Video via HTTP**: MJPEG continuo; **Foto via TCP**: Il lettore invia ogni foto
- **Nome della telecamera** (obbligatorio; es.: `Telecamera linea 1`)
- **Indirizzo** (es.: `rtsp://192.168.0.64:554/stream1`)
- **Utente**
- **Password** (password)
- **Immagini al secondo** (predefinito: `15`)
- **Attendi fino a (ms)** (predefinito: `10000`)
- **Ricevi il video via UDP (il predefinito è TCP)** (casella, non selezionata per impostazione predefinita)
- **Telecamera attiva** (casella, selezionata per impostazione predefinita)
- Con **USB**: appare **Telecamera USB** (elenco: scegliere un elemento); **Risoluzione** (opzioni: Predefinita della telecamera | 640 × 480 | 800 × 600 | 1280 × 720 | 1280 × 960 | 1920 × 1080 | 2592 × 1944 | 3840 × 2160; predefinito: Predefinita della telecamera); pulsante **Cerca di nuovo**; scompare **Indirizzo**, **Utente**, **Password**, **Ricevi il video via UDP (il predefinito è TCP)**
- Con **Foto via HTTP**: appare **Indirizzo** (es.: `http://192.168.0.64/snapshot.jpg`); **Accetta un certificato HTTPS autofirmato** (casella, non selezionata per impostazione predefinita); scompare **Immagini al secondo**, **Ricevi il video via UDP (il predefinito è TCP)**
- Con **Video via HTTP**: appare **Indirizzo** (es.: `http://192.168.0.64/video.mjpg`); **Accetta un certificato HTTPS autofirmato** (casella, non selezionata per impostazione predefinita); scompare **Ricevi il video via UDP (il predefinito è TCP)**
- Con **Foto via TCP**: appare **Chi avvia la connessione** (opzioni: Il lettore si connette a DataHawk | DataHawk si connette al lettore; predefinito: Il lettore si connette a DataHawk); **Porta TCP** (predefinito: `5025`); **Accetta solo da questo IP** (es.: `Qualsiasi lettore`); scompare **Indirizzo**, **Utente**, **Password**, **Immagini al secondo**, **Ricevi il video via UDP (il predefinito è TCP)**
- Pulsanti: **Prova e vedi l'immagine**, **Salva**

**Prova e vedi l'immagine** usa ciò che è digitato, senza salvare: controllare l'immagine prima di fare clic su **Salva**.

### Altro DataHawk

#### Modulo "Nuovo dispositivo" (Un altro DataHawk)

Aprire: **Dispositivi** › **Nuovo dispositivo** › **DataHawk** › **Un altro DataHawk** › **Continua**.

- **IP o nome in rete** (obbligatorio; es.: `192.168.0.20`)
- **Porta** (obbligatorio; predefinito: `5080`)
- **Nome del dispositivo** (obbligatorio; compilato con il nome dell'altro DataHawk)
- **Nome utente** (obbligatorio)
- **Password** (password)
- **Leggi lo stato ogni (ms)** (predefinito: `2000`)
- **Timeout (ms)** (predefinito: `5000`)
- **Connessione sicura (HTTPS)** (casella, non selezionata per impostazione predefinita)
- **Dispositivo attivo** (casella, selezionata per impostazione predefinita)
- Con **Connessione sicura (HTTPS)** = selezionata: appare **Accetta certificato HTTPS autofirmato** (casella, non selezionata per impostazione predefinita)
- Pulsanti: **Prova connessione**, **Salva**

## 6. Variabili locali

#### Modulo "Nuova variabile locale"

Aprire: **Variabili** › **Nuova variabile**.

- **Nome** (obbligatorio; es.: `Temperatura_Forno1`)
- **Tipo** (opzioni: Numero | Logico | Testo | JSON (libero); predefinito: Numero)
- **Descrizione** (facoltativo)
- **Unità** (es.: `°C, kg, bar…`)
- **Dispositivo** (opzioni: Nessuno (variabile manuale); e gli elementi registrati)
- **Valore iniziale** (facoltativo)
- **Conserva l'ultimo valore e ripristinalo al riavvio (retain)** (casella, non selezionata per impostazione predefinita)
- Con **Tipo** = JSON (libero): appare **Valore iniziale (JSON)** (vuoto = l'esempio del tipo (o nessun valore, nel JSON libero)); scompare **Valore iniziale**
- Scegliendo un elemento in **Dispositivo**: appare **Tag / punto dati** (opzioni: online · BOOL); **Scala (×)** (predefinito: `1`); **Offset (+)** (predefinito: `0`); scompare **Valore iniziale**
- Pulsanti: **Salva**

Per cambiare il valore a mano: **Scrivi**, nella riga della variabile, campo **Valore**.

### Come funzionano

- Tipi: **Numero**, **Logico** (vero/falso), **Testo** e **JSON** (libero o di un tipo personalizzato).
- **Origine del valore**: nessuna (variabile manuale) o un tag/punto dati. Collegata a un tag del PLC, scrivere nella variabile scrive nel PLC.
- **Scala (×)** e **Offset (+)**: valore = origine × scala + offset. Solo per i numeri. In scrittura il calcolo viene invertito.
- **Conserva l'ultimo valore e ripristinalo al riavvio (retain)**: salvato ogni 5 secondi.
- Creare una variabile collegata a un tag accende il monitoraggio del tag.
- Dove usarle: blocchi Leggi variabile e Scrivi variabile, trigger, HMI, blocchi C#, e nei messaggi del server TCP e del dispositivo MQTT come `{{Nome}}`.
- `{{Nome}}` (graffe doppie) è una variabile locale e vale solo nei messaggi dei dispositivi. `{valore}` (graffe singole) è un ingresso del blocco e vale nei modelli delle automazioni. Non mescolarli.
- **Tipi personalizzati (JSON)**: creati a partire da un JSON di esempio. L'esempio definisce i campi, i tipi e i valori predefiniti. Un campo che non esiste nel tipo viene rifiutato.

#### Modulo "Nuovo tipo di variabile (JSON)"

Aprire: **Variabili** › **Nuovo tipo**.

- **Nome** (obbligatorio; es.: `SensorReading`)
- **Descrizione** (facoltativo)
- **Struttura (JSON di esempio)** (obbligatorio; predefinito: `{ "records": [ { "metricId": "", "timestamp": "", "value": 0 } ] }`)
- Pulsanti: **Formatta**, **Salva**

## 7. Progetti di automazione

### Struttura

Progetto › trigger › automazione. Un progetto può essere messo in pausa (**Sospendi**) o attivato (**Attiva**) senza influire sugli altri. Un trigger scatta solo quando è avviato **e** il progetto è attivo.

Per creare:

1. **Progetti** › **Nuovo progetto** › tipo **Automazione**. Dare un nome e creare.
2. **Nuovo trigger**: nome, tipo di attivazione e configurazione. **Crea e apri l'editor**.
3. Trascinare i blocchi dalla tavolozza (a sinistra) all'area di disegno.
4. Collegare un'uscita (lato destro del blocco) a un ingresso (lato sinistro di un altro).
5. Fare clic su un blocco per configurarlo nel pannello a destra.
6. **Salva** (Ctrl+S). Il trigger inizia a usare la nuova versione.
7. **Attiva ora** esegue una volta, anche con il trigger fermo. Le scritture avvengono davvero.
8. Dopo l'esecuzione, ogni uscita mostra l'ultimo valore e ogni blocco mostra se è stato eseguito, se è fallito o se non è stato eseguito.

Scorciatoie: Canc rimuove, Ctrl+D duplica, Ctrl+S salva, Ctrl+Z annulla e Ctrl+Y (o Ctrl+Shift+Z) ripete, fino a 100 passi. Ci sono anche i pulsanti ↶ e ↷ nell'angolo dell'area di disegno. La cronologia termina quando si cambia trigger. Copiare e incollare un blocco (tasto destro) funziona tra trigger. Per selezionare più blocchi, tenere premuto Shift e trascinare nell'area vuota, oppure usare Ctrl+clic su ciascuno; Ctrl+A li seleziona tutti. Trascinare, copiare, incollare, duplicare e rimuovere valgono allora per tutto il gruppo, e la copia mantiene i collegamenti tra i blocchi. Il Trigger si sposta con il gruppo, ma non viene mai copiato né rimosso.

### Come trovare ogni blocco nella tavolozza

La tavolozza ha le schede Tags, Variabili, Database, Rete, APIs, File, Stampa, Email, Visione, Fornitori e Blocchi, e una ricerca. Gli elementi già registrati appaiono pronti all'uso: trascinare il tag, la variabile, la tabella o l'endpoint nell'area di disegno. Al rilascio, un menu chiede che cosa fare:

- Tag: **Leggi tag** o **Scrivi tag**. Variabile: **Leggi variabile** o **Scrivi variabile**.
- Telecamera (scheda Visione): ogni telecamera registrata mostra già i blocchi **Acquisisci immagine**, **Prepara immagine**, **Ispeziona immagine** e **Analizza immagine**. Ogni modello di IA della libreria entra direttamente come **Analizza immagine**.
- Client MQTT: **Pubblica messaggio** o **Leggi ultimo messaggio**.
- Tabella del database locale: **Interroga**, **Inserisci riga** o **Esegui SQL (aggiorna, elimina)**. Tabella di un'origine dati: **Interroga (prima riga)** o **Inserisci riga**.
- Altro DataHawk: leggere lo stato, avviare, fermare, alternare o impostare dall'ingresso.

Gli altri elementi (procedure, endpoint, etichetta, blocco C#) entrano direttamente. Ogni blocco ha nel pannello a destra il campo **Nome nel disegno**, facoltativo, e i pulsanti **Duplica** e **Rimuovi**.

#### Modulo "Nuovo progetto"

Aprire: **Progetti** › **Nuovo progetto**.

- Scegliere: **Automazione** (predefinito): Trigger e flussi creati con blocchi; **HMI**: Schermate per un monitor o pannello, collegate ai dati
- **Nome** (obbligatorio; Es.: Linea 1 · Riempimento)
- **Descrizione** (Facoltativo)
- **Attivo (i trigger iniziano ad attivarsi appena creati)** (casella, selezionata per impostazione predefinita)
- Con **HMI**: appare **Risoluzione del pannello** (opzioni: 1920 × 1080 | 1366 × 768 | 1280 × 800 | 1280 × 1024 | 1024 × 768 | 1024 × 600 | 800 × 480 | 1080 × 1920; predefinito: 1920 × 1080); scompare **Attivo (i trigger iniziano ad attivarsi appena creati)**
- Pulsanti: **Crea**

Per modificare, esportare o eliminare, usare le icone in cima al progetto aperto. **Attiva** e **Sospendi** si trovano accanto.

Il **Registro** del progetto mostra le esecuzioni manuali, gli errori e ciò che ha scritto il blocco Registra. L'elenco dei trigger mostra **Esecuzioni** (volte in cui il trigger è iniziato, dall'inizio alla fine), **Attivazioni** (ogni ripetizione conta uno), **Errori**, **Ignorate**, **Ultima esecuzione**, **Tempo attivazione** (l'ultima esecuzione) e **Tempo totale** (dall'inizio alla fine del trigger, con tutte le ripetizioni).

### Tipi di trigger

**Sempre (intervallo fisso)**: da 50 ms a 24 ore. Se l'esecuzione precedente non è ancora finita, l'attivazione viene saltata e contata in Ignorate.

**In base a valori**: osserva un tag o una variabile.
- **Osserva (tag o variabile)**, **Condizione** e **Riferimento** (valore fisso, tag o variabile).
- Confronto: scatta quando passa da falso a vero. **Mantieni per (ms)** richiede che resti vero per quel tempo. **Ripeti ogni (ms)** scatta di nuovo finché resta vero (0 = una volta). **Ripeti al termine: quando un'attivazione finisce, parte la successiva, se la condizione è ancora vera**. Con questa opzione, **Ripeti ogni (ms)** non vale più.
- Evento: scatta a ogni occorrenza, confrontando con l'ultima lettura.
- **Verifica ogni (ms)**: da 20 ms a 60 s, predefinito 100 ms. Un impulso più corto dello scan rate del tag o di questo controllo può andare perso.

**Job (pianificato)**: ogni N secondi, minuti o ore (con finestra oraria facoltativa); tutti i giorni a un'ora; nei giorni della settimana; mensile, in un giorno o nell'ultimo giorno del mese; o un'espressione cron.
- Il cron è quello di Quartz, con i secondi per primi: `secondi minuti ore giorno-del-mese mese giorno-della-settimana [anno]`. Esempi: `0 0 6,14,22 * * ?` (cambio turno alle 6, 14 e 22), `0 0 8 ? * MON-FRI` (giorni feriali alle 8), `0 0 0 1 * ?` (ogni giorno 1). Uno dei due campi del giorno deve essere `?`.
- Accetta il fuso orario e le date in cui non deve essere eseguito. La schermata mostra le **Prossime esecuzioni**.
- Un orario perso con il servizio fermo non viene eseguito dopo.

**Messaggio MQTT**: viene eseguito una volta per messaggio del topic, in ordine. Fino a 1000 messaggi attendono in coda. **Estrazione del valore (vuoto = messaggio intero)** accetta le regole della sezione 5 (esempio: `json:temp`).

**Foto ricevuta**: viene eseguito una volta per foto ricevuta da una telecamera di tipo Foto via TCP, in ordine. In **Telecamera che riceve le foto**, scegliere la telecamera. Uscite del trigger: `image` (collegarla ai blocchi di visione), `text` (ciò che il lettore ha scritto prima della foto sulla stessa connessione, come il codice letto), `width`, `height` e `time`. Fino a 100 foto o 64 MB attendono in coda.

**Su richiesta**: viene eseguito solo quando è chiamato, da un comando di una schermata HMI (il collegamento si fa nell'elemento dell'HMI) o dal blocco **Esegui automazione** di un altro trigger.

**Avviso**: solo in un Gateway Controller con il database storico. Viene eseguito quando un avviso inizia o finisce.

#### Moduli "Nuovo trigger"

##### Sempre (intervallo fisso)

Aprire: progetto › **Nuovo trigger** › **Tipo di attivazione** = **Sempre (intervallo fisso)**.

- **Nome** (obbligatorio; Es.: Calcolo dell'obiettivo ogni 5 s)
- **Intervallo (ms)** (predefinito: `5000`)
- **Tempo massimo di un'esecuzione (ms)** (predefinito: `30000`)
- **Avvia attivo** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Crea e apri l'editor**

##### In base a valori

Aprire: progetto › **Nuovo trigger** › **Tipo di attivazione** = **In base a valori**.

In **Osserva (tag o variabile)** e in **Riferimento**, prima scegliere il tipo (**Valore fisso**, solo in Riferimento, **Tag** o **Variabile locale**) e poi l'elemento. Per un tag, usare il pulsante **Scegli tag…**. Nelle condizioni di intervallo (compreso e fuori dall'intervallo), i campi sono **Limite inferiore** e **Limite superiore**.

- **Nome** (obbligatorio; Es.: Calcolo dell'obiettivo ogni 5 s)
- **Condizione** (opzioni: > maggiore di | ≥ maggiore o uguale | < minore di | ≤ minore o uguale | = uguale a | ≠ diverso da | ∈ tra (intervallo) | ∉ fuori intervallo | = 1 vero (≠ 0) | = 0 falso (= 0) | ⊃ contiene il testo | Δ valore cambiato | |Δ| ≥ cambiato più di (banda morta) | ↑ aumentato | ↓ diminuito | ⤒ fronte di salita (0 → 1) | ⤓ fronte di discesa (1 → 0); predefinito: ≥ maggiore o uguale)
- **Riferimento** (es.: 80)
- **Mantieni per (ms)** (predefinito: `0`)
- **Ripeti ogni (ms)** (predefinito: `0`)
- **Verifica ogni (ms)** (predefinito: `100`)
- **Ripeti al termine: quando un'attivazione finisce, parte la successiva, se la condizione è ancora vera** (casella, non selezionata per impostazione predefinita)
- **Tempo massimo di un'esecuzione (ms)** (predefinito: `30000`)
- **Avvia attivo** (casella, selezionata per impostazione predefinita)
- Con **Condizione** = "= 1 vero (≠ 0)" o "= 0 falso (= 0)": scompare **Riferimento**
- Con **Condizione** = Δ valore cambiato o ↑ aumentato o ↓ diminuito o ⤒ fronte di salita (0 → 1) o ⤓ fronte di discesa (1 → 0): scompare **Riferimento**, **Mantieni per (ms)**, **Ripeti ogni (ms)**, **Verifica ogni (ms)**, **Ripeti al termine: quando un'attivazione finisce, parte la successiva, se la condizione è ancora vera**
- Con **Condizione** = |Δ| ≥ cambiato più di (banda morta): appare **Variazione minima (banda morta)**; scompare **Riferimento**, **Mantieni per (ms)**, **Ripeti ogni (ms)**, **Verifica ogni (ms)**, **Ripeti al termine: quando un'attivazione finisce, parte la successiva, se la condizione è ancora vera**
- Pulsanti: **Scegli tag…**, **Crea e apri l'editor**

##### Job (pianificato)

Aprire: progetto › **Nuovo trigger** › **Tipo di attivazione** = **Job (pianificato)**.

- **Nome** (obbligatorio; Es.: Calcolo dell'obiettivo ogni 5 s)
- **Pianificazione** (opzioni: Ogni N secondi/minuti/ore (con finestra facoltativa) | Ogni giorno, a un'ora | In giorni della settimana, a un'ora | Mensile, in un giorno del mese | Espressione cron (avanzate); predefinito: Ogni giorno, a un'ora)
- **Ora** (predefinito: `08:00`)
- **Fuso orario** (elenco: scegliere un elemento)
- **Non eseguire in queste date (festività, fermi)**
- **Tempo massimo di un'esecuzione (ms)** (predefinito: `30000`)
- **Avvia attivo** (casella, selezionata per impostazione predefinita)
- Con **Pianificazione** = Ogni N secondi/minuti/ore (con finestra facoltativa): appare **Ogni** (predefinito: `15`); **Unità** (opzioni: secondi | minuti | ore; predefinito: minuti); **Finestra: dalle (facoltativo)**; **alle**; **dom** (casella, non selezionata per impostazione predefinita); **lun** (casella, selezionata per impostazione predefinita); **mar** (casella, selezionata per impostazione predefinita); **mer** (casella, selezionata per impostazione predefinita); **gio** (casella, selezionata per impostazione predefinita); **ven** (casella, selezionata per impostazione predefinita); **sab** (casella, non selezionata per impostazione predefinita); scompare **Ora**
- Con **Pianificazione** = In giorni della settimana, a un'ora: appare **dom** (casella, non selezionata per impostazione predefinita); **lun** (casella, selezionata per impostazione predefinita); **mar** (casella, selezionata per impostazione predefinita); **mer** (casella, selezionata per impostazione predefinita); **gio** (casella, selezionata per impostazione predefinita); **ven** (casella, selezionata per impostazione predefinita); **sab** (casella, non selezionata per impostazione predefinita)
- Con **Pianificazione** = Mensile, in un giorno del mese: appare **Giorno del mese** (elenco: scegliere un elemento)
- Con **Pianificazione** = Espressione cron (avanzate): appare **Espressione cron (Quartz)** (predefinito: `0 0/15 * * * ?`); scompare **Ora**
- Pulsanti: **Aggiungi**, **Crea e apri l'editor**

##### Messaggio MQTT

Aprire: progetto › **Nuovo trigger** › **Tipo di attivazione** = **Messaggio MQTT**.

- **Nome** (obbligatorio; Es.: Calcolo dell'obiettivo ogni 5 s)
- **Client MQTT (broker)** (elenco: scegliere un elemento)
- **Topic (accetta + e #)** (es.: `fabbrica/+/allarmi`)
- **Estrazione del valore (vuoto = messaggio intero)** (es.: `json:sensor.temp  ·  field:2  ·  kv:T`)
- **Ignora messaggi conservati (l'ultimo valore che il broker consegna all'iscrizione)** (casella, selezionata per impostazione predefinita)
- **Tempo massimo di un'esecuzione (ms)** (predefinito: `30000`)
- **Avvia attivo** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Crea e apri l'editor**

##### Foto ricevuta

Aprire: progetto › **Nuovo trigger** › **Tipo di attivazione** = **Foto ricevuta**.

- **Nome** (obbligatorio; Es.: Calcolo dell'obiettivo ogni 5 s)
- **Telecamera che riceve le foto** (elenco: scegliere un elemento)
- **Tempo massimo di un'esecuzione (ms)** (predefinito: `30000`)
- **Avvia attivo** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Crea e apri l'editor**

##### Su richiesta

Aprire: progetto › **Nuovo trigger** › **Tipo di attivazione** = **Su richiesta**.

- **Nome** (obbligatorio; Es.: Calcolo dell'obiettivo ogni 5 s)
- **Tempo massimo di un'esecuzione (ms)** (predefinito: `30000`)
- **Avvia attivo** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Crea e apri l'editor**

Dopo la creazione, il trigger si modifica con l'icona **Configura l'attivazione**, in cima all'editor.

Tutti hanno **Tempo massimo di un'esecuzione (ms)**, in Avanzate: da 100 ms a 10 min, predefinito 30 s.

Uscite del nodo **Trigger**, per tipo:

| Tipo di attivazione | Uscite del nodo Trigger |
|---|---|
| Sempre (intervallo fisso) | `started`, `firing`, `time`, `finished` |
| In base a valori | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| Job (pianificato) | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| Messaggio MQTT | `started`, `firing`, `value`, `topic`, `previous`, `time`, `finished` |
| Su richiesta | `started`, `firing`, `value`, `panel`, `screen`, `element`, `event`, `user`, `item`, `index`, `time`, `finished` |
| Avviso | `started`, `firing`, `message`, `machine`, `code`, `metric`, `unit`, `value`, `type`, `severity`, `source`, `start`, `end`, `id`, `time`, `finished` |

`firing` è il numero dell'attivazione. `item` e `index` hanno un valore solo quando il comando è arrivato da un elemento di elenco. In Job (pianificato), `value` è l'orario previsto.

`started` esce una volta, all'inizio del trigger, prima della prima attivazione. `finished` esce una volta, alla fine, dopo l'ultima ripetizione e con tutto già eseguito. Nessuna delle due esce a ogni ripetizione, qualunque sia l'opzione di ripetizione: ciò che si ripete è `firing`. Usare `started` per azzerare le variabili e `finished` per agire sul risultato. Un blocco collegato a `finished` può usare anche i valori dell'ultima attivazione. Fermare o modificare il trigger a metà non esegue `finished`.

Condizioni del trigger "In base a valori" e del blocco Confronta (in Confronta valgono solo quelle di confronto, non quelle di evento):

| Condizione | Simbolo | Quando scatta (nel trigger "In base a valori") |
|---|---|---|
| maggiore di | > | quando passa da falsa a vera |
| maggiore o uguale | ≥ | quando passa da falsa a vera |
| minore di | < | quando passa da falsa a vera |
| minore o uguale | ≤ | quando passa da falsa a vera |
| uguale a | = | quando passa da falsa a vera |
| diverso da | ≠ | quando passa da falsa a vera |
| tra (intervallo) | ∈ | quando passa da falsa a vera |
| fuori intervallo | ∉ | quando passa da falsa a vera |
| vero (≠ 0) | = 1 | quando passa da falsa a vera |
| falso (= 0) | = 0 | quando passa da falsa a vera |
| contiene il testo | ⊃ | quando passa da falsa a vera |
| valore cambiato | Δ | a ogni occorrenza |
| cambiato più di (banda morta) | \|Δ\| ≥ | a ogni occorrenza |
| aumentato | ↑ | a ogni occorrenza |
| diminuito | ↓ | a ogni occorrenza |
| fronte di salita (0 → 1) | ⤒ | a ogni occorrenza |
| fronte di discesa (1 → 0) | ⤓ | a ogni occorrenza |

### Regole di esecuzione (importante)

1. Un blocco viene eseguito solo quando **tutti gli ingressi collegati** hanno ricevuto un valore. Un ingresso non collegato non lo impedisce: il blocco usa il valore fisso del pannello, se c'è.
2. Collegare il nodo **Trigger** è ciò che fa eseguire al momento giusto un blocco senza altri ingressi. L'ingresso `trigger` appare nella schermata come **⏵**. Serve solo a ordinare o condizionare: il valore ricevuto viene ignorato. Un `false` collegato a ⏵ fa eseguire il blocco **lo stesso**.
3. Per eseguire qualcosa solo quando una condizione è vera, usare il blocco **Se** e partire da `then` o `else`. Collegare il `result` di un Confronta direttamente a ⏵ non filtra nulla.
4. **Se**: l'ingresso `value` passa al lato scelto. Senza `value` collegato, esce la condizione stessa. Il lato non scelto non esegue ciò che viene dopo.
5. I due lati di un blocco Se non possono unirsi in un blocco attraverso ingressi diversi: uno non arriva mai e il blocco non viene eseguito. Collegare entrambi allo **stesso ingresso** (vale quello arrivato), usare la formula con `? :` o ripetere il blocco su ogni lato.
6. I collegamenti in cerchio vengono rifiutati.
7. L'ordine tra rami indipendenti non è garantito dal disegno. Per garantire l'ordine, collegare `ok` di un blocco a ⏵ del successivo.
8. Non esiste un ciclo (for/while) tra blocchi. Per ripetere su un elenco, usare SQL, un blocco C#, o conservare la posizione in una variabile e avanzare di un elemento per attivazione.
9. **Contatore**, **Rileva cambiamento** e lo `State` dei blocchi C# restano in memoria mentre il trigger funziona. Fermare il trigger, salvare l'automazione o riavviare può azzerarli. Ciò che non si può perdere va in una variabile con retain o nel database locale.
10. Un trigger non ne chiama un altro direttamente. Scrivere in una variabile e usare "In base a valori" nel secondo.
11. Una colonna, un campo o un parametro con lo stesso nome di una porta del blocco riceve un `_` alla fine: la colonna `error` diventa la porta `error_`.
12. Un'uscita con valore nullo (colonna NULL o query senza righe) conta come valore ricevuto e il blocco successivo viene eseguito. Verificare `found` prima di usare le colonne.

### Quando un blocco fallisce

- Il blocco viene segnato con un errore, ciò che dipende dalle sue uscite non viene eseguito, il trigger conta un errore in più e il messaggio va nel registro del progetto. I rami indipendenti continuano.
- L'uscita `error` porta il messaggio negli errori che il blocco gestisce: lettura di tag o variabile senza un valore buono, stato HTTP diverso da 2xx, SOAP Fault, stampa, email, procedure, campo JSON inesistente, Leggi MQTT senza messaggio e blocchi C#.
- **Limitazione della versione 1.0.28**: in Scrivi tag, Scrivi variabile, Invia (TCP/seriale), Pubblica MQTT, Interroga tabella, Inserisci in tabella e nei tre blocchi del database locale, l'errore può apparire solo nel registro del progetto, senza valore in `error`. Lo stesso vale per un'API che non risponde. Ciò che è collegato a `error` può non essere eseguito.
- Per reagire con sicurezza a un errore di questi blocchi, segnare prima e confermare dopo: scrivere `true` in una variabile `Errore_Scrittura`; collegare il suo `ok` a ⏵ del blocco che può fallire; collegare l'`ok` di quel blocco a ⏵ di un altro Scrivi variabile che scrive `false`. Se la variabile resta `true`, è fallito. In un trigger "In base a valori" su di essa, usare **Mantieni per (ms)** con un tempo maggiore di quello dell'operazione.

### Formula

- Ingressi da `a` a `h`. Risultato in `result`.
- Operatori: `+ - * / % ^`, `== != < <= > >=`, `&& || !`, `condizione ? sì : no` e parentesi.
- Funzioni: `abs`, `min`, `max`, `avg`, `round(x, decimali)`, `floor`, `ceil`, `sqrt`, `pow(x, y)`, `clamp(x, min, max)`, `if(condizione, sì, no)`, `len(testo)`, `num(testo)`, `str(valore)`. Non ce ne sono altre: non esistono sin, cos, log né date.
- Costanti: `true`, `false`, `null`, `pi`.
- Decimali con il punto e virgola per separare gli argomenti: `round(a * 1.5, 2)`.
- Testo tra virgolette; `+` con il testo concatena: `"Lotto " + a`.
- La divisione per zero dà errore. Proteggere: `b == 0 ? 0 : a / b`.
- Esempi: `a * 9 / 5 + 32`; `a > 80 ? "Alto" : a > 50 ? "Medio" : "Basso"`; `clamp(a, 0, 100)`.

### Modelli di testo

In Formatta testo, Invia (TCP/seriale), Pubblica MQTT, Registra e altri, `{nome}` viene sostituito dal valore dell'ingresso con lo stesso nome: `Temperatura: {value}`. In Formatta testo si usano `{a}`, `{b}`. Per controllare decimali e date, usare Elabora testo › **Modello con valori (Format)**: `{a:0.00} kg`, `{b:dd/MM/yyyy}`.

## 8. Blocchi di automazione

In tutti i blocchi, `trigger` è l'ingresso ⏵. "Pannello" sono i campi che appaiono a destra con il blocco selezionato, oltre a **Nome nel disegno**. Gli elenchi qui sotto sono completi: un blocco che non è qui non esiste in questa versione.

### Scheda "Tags" della tavolozza

#### Leggi tag
- Ingressi: `trigger`
- Uscite: `value`, `error`
- Cosa fa: Legge il tag al momento dell'esecuzione (lettura diretta dal PLC) o usa l'ultimo valore raccolto.
- Pannello:
  - **Lettura diretta dal PLC al momento dell'esecuzione** (casella, selezionata per impostazione predefinita)

#### Leggi più tag
- Ingressi: `trigger`
- Uscite: (una porta per ogni tag scelto), `ok`, `failures`, `error`
- Cosa fa: Legge più tag dello stesso PLC in una volta: il driver raggruppa tutto nel minor numero di richieste (S7/LOGO! multivariabile, intervalli contigui in Modbus, richieste multiple CIP/PCCC, ReadNodes in OPC UA). Ogni tag esce dalla propria porta.
- Pannello:
  - **PLC / dispositivo** (elenco: scegliere un elemento)
  - **Cerca tag o indirizzo**
  - **Lettura diretta dal PLC al momento dell'esecuzione** (casella, selezionata per impostazione predefinita)
  - **Se un tag fallisce** (opzioni: il blocco fallisce (uscita "error") | prosegue con quelli letti; predefinito: il blocco fallisce (uscita "error"))

#### Scrivi tag
- Ingressi: `value`, `trigger`
- Uscite: `ok`, `error`
- Cosa fa: Scrive il valore ricevuto nel tag (o il valore fisso, se l'ingresso "value" non è collegato).
- Pannello:
  - **Valore fisso (se "value" non è collegato)**
  - **Tipo del valore fisso** (opzioni: automatico | numero | booleano | testo; predefinito: automatico)

#### Scrivi più tag
- Ingressi: (una porta per ogni tag scelto), `trigger`
- Uscite: `ok`, `failures`, `error`
- Cosa fa: Scrive più tag dello stesso PLC in una volta, in sequenza sulla stessa connessione. Ogni tag ha il proprio ingresso; se non collegato, usa il valore fisso indicato.
- Pannello:
  - **PLC / dispositivo** (elenco: scegliere un elemento)
  - **Cerca tag o indirizzo**
  - **Se un tag fallisce** (opzioni: si ferma e il blocco fallisce (uscita "error") | prosegue scrivendo gli altri; predefinito: si ferma e il blocco fallisce (uscita "error"))

### Scheda "Variabili" della tavolozza

#### Leggi variabile
- Ingressi: `trigger`
- Uscite: `value`, `error`
- Fornisce il valore attuale di una variabile locale.
- Pannello:
  - **Variabile** (elenco: scegliere un elemento)

#### Scrivi variabile
- Ingressi: `value`, `trigger`
- Uscite: `ok`, `error`
- Cosa fa: Una variabile manuale cambia subito; se collegata a un tag del PLC, scrive nel PLC.
- Pannello:
  - **Variabile** (elenco: scegliere un elemento)
  - **Valore fisso (se "value" non è collegato)**
  - **Tipo del valore fisso** (opzioni: automatico | numero | booleano | testo; predefinito: automatico)

#### Elabora elenco
- Ingressi: `list`, `item`, `trigger`
- Uscite: `list`, `quantity`, `ok`, `error`
- Cosa fa: Un'operazione per blocco su un elenco (array JSON): aggiungere, inserire, rimuovere, modificare, leggere o contare elementi. Con una variabile JSON scelta, il blocco legge e salva la variabile da solo, e due automazioni possono modificare lo stesso elenco senza che una perda ciò che ha fatto l'altra. Senza variabile, l'elenco entra da "list" e l'elenco modificato esce da "list". Le posizioni partono da 0 e quelle negative contano dalla fine (-1 = ultimo). Non trovare un elemento non è un errore: "found" esce falso.
- Le porte cambiano con l'operazione: vedi la tabella delle operazioni di questo blocco, più avanti. L'ingresso `list` esiste solo senza una variabile scelta.
- Pannello:
  - **Operazione** (opzioni: Aggiungi elemento | Inserisci alla posizione | Rimuovi il primo | Rimuovi l'ultimo | Rimuovi per posizione | Rimuovi per valore | Rimuovi tutti | Modifica elemento | Leggi per posizione | Trova per valore | Conta elementi; predefinito: Aggiungi elemento)
  - **Variabile dell'elenco (JSON)** (opzioni: nessuna (usa l'ingresso "list"))
  - **Campo con l'elenco (vuoto = il valore intero)** (es.: `records`)
  - **item** (es.: `testo, 10 o {"id": 1}`)
  - **Dove aggiungere** (opzioni: alla fine | all'inizio; predefinito: alla fine)
  - **Massimo di elementi (pieno, esce il più vecchio)** (es.: `10000`)
  - Con **Operazione** = Inserisci alla posizione: appare **index** (es.: `0 (-1 = ultimo)`); scompare **Dove aggiungere**, **Massimo di elementi (pieno, esce il più vecchio)**
  - Con **Operazione** = Rimuovi il primo o Rimuovi l'ultimo o Rimuovi tutti o Conta elementi: scompare **item**, **Dove aggiungere**, **Massimo di elementi (pieno, esce il più vecchio)**
  - Con **Operazione** = Rimuovi per posizione o Leggi per posizione: appare **index** (es.: `0 (-1 = ultimo)`); scompare **item**, **Dove aggiungere**, **Massimo di elementi (pieno, esce il più vecchio)**
  - Con **Operazione** = Rimuovi per valore: appare **Campo da confrontare (vuoto = l'elemento intero)** (es.: `id`); **search** (es.: `valore da cercare`); **Rimuovi tutti gli elementi con questo valore** (casella, non selezionata per impostazione predefinita); scompare **item**, **Dove aggiungere**, **Massimo di elementi (pieno, esce il più vecchio)**
  - Con **Operazione** = Modifica elemento: appare **Campo da confrontare (vuoto = l'elemento intero)** (es.: `id`); **search** (es.: `valore da cercare`); scompare **Dove aggiungere**, **Massimo di elementi (pieno, esce il più vecchio)**
  - Con **Operazione** = Trova per valore: appare **Campo da confrontare (vuoto = l'elemento intero)** (es.: `id`); **search** (es.: `valore da cercare`); scompare **item**, **Dove aggiungere**, **Massimo di elementi (pieno, esce il più vecchio)**

### Scheda "Database" della tavolozza

#### Procedure
- Ingressi: (una porta per ogni parametro di ingresso mappato), `trigger`
- Uscite: (una porta per ogni parametro di uscita o colonna mappata), `rows`, `ok`, `error`
- Cosa fa: Esegue la procedura/funzione. Ingressi e uscite sono i parametri mappati nell'origine dati; gli ingressi non collegati usano il valore fisso.
- Pannello:
  - **Origine dati** (elenco: scegliere un elemento)
  - **Procedura / funzione** (elenco: scegliere un elemento)

#### Interroga tabella
- Ingressi: `trigger`
- Uscite: (una porta per ogni colonna), `found`, `ok`, `error`
- Cosa fa: Legge la prima riga della tabella/vista (con il filtro e l'ordine). Ogni colonna mappata diventa un'uscita.
- Pannello:
  - **Origine dati** (elenco: scegliere un elemento)
  - **Tabella o vista** (elenco: scegliere un elemento)
  - **Colonne (uscite), separate da virgole**
  - **Filtro (WHERE)** (es.: `linea = 1`)
  - **Ordine (ORDER BY)** (es.: `id DESC`)

#### Inserisci in tabella
- Ingressi: (una porta per ogni colonna), `trigger`
- Uscite: `ok`, `rows`, `error`
- Cosa fa: INSERT di una riga con le colonne collegate (le altre prendono il valore predefinito del database). Utile per lo storico.
- Pannello:
  - **Origine dati** (elenco: scegliere un elemento)
  - **Tabella** (elenco: scegliere un elemento)
  - **Colonne (ingressi), separate da virgole**

#### Interroga database locale
- Ingressi: (una porta per ogni @parametro dell'SQL), `trigger`
- Uscite: (una porta per ogni colonna), `rows`, `records`, `found`, `ok`, `error`
- Cosa fa: SELECT sul database locale (menu Database locale). Ogni @parametro dell'SQL diventa un ingresso; le colonne scelte escono con il valore della prima riga; "records" porta tutte le righe in JSON e "rows" la quantità.
- Pannello:
  - **Query (SELECT)** (es.: `SELECT * FROM readings WHERE tag = @tag ORDER BY id DESC LIMIT 10`)
  - **Colonne (uscite), separate da virgole**
  - **Massimo di righe in "records"** (predefinito: `1000`)

#### Esegui SQL (database locale)
- Ingressi: (una porta per ogni @parametro dell'SQL), `trigger`
- Uscite: `ok`, `rows`, `id`, `error`
- Cosa fa: INSERT, UPDATE, DELETE o altro comando sul database locale. Ogni @parametro diventa un ingresso; "rows" porta le righe interessate e "id" l'ultimo rowid inserito.
- Pannello:
  - **Comando SQL** (es.: `UPDATE recipes SET setpoint = @value WHERE line = @line`)

#### Inserisci nel database locale
- Ingressi: (una porta per ogni colonna), `trigger`
- Uscite: `ok`, `id`, `rows`, `error`
- Cosa fa: Inserisce una riga nella tabella del database locale con le colonne collegate (se non collegate, usa il valore fisso; senza valore fisso, il predefinito della colonna). "id" porta il rowid della nuova riga.
- Pannello:
  - **Tabella** (elenco: scegliere un elemento)
  - **Colonne (ingressi), separate da virgole** (es.: `nome, valore`)
  - Appare un campo per ogni colonna scelta: è il valore fisso usato quando l'ingresso non è collegato

#### Registra letture
- Ingressi: (una porta per ogni metrica), `time`, `quality`, `trigger`
- Uscite: `ok`, `records`, `error`
- Cosa fa: Salva i valori di una macchina nel database storico: un ingresso per ogni metrica.
- Pannello:
  - **Macchina** (es.: `Cercare per nome o codice`)
  - **Aggiungi metrica**

#### Registra evento
- Ingressi: `value`, `time`, `trigger`
- Uscite: `ok`, `records`, `error`
- Cosa fa: Salva ciò che è accaduto a una macchina: stato, prodotto, guasto o manutenzione.
- Pannello:
  - **Macchina** (es.: `Cercare per nome o codice`)
  - **Tipo di evento** (predefinito: `state`)
  - **Azione** (opzioni: Nuovo valore: termina il precedente | Inizia | Termina | Momento singolo, senza durata; predefinito: Nuovo valore: termina il precedente)
  - **Valore (se "value" non è collegato)**

#### Registra allarme
- Ingressi: `value`, `message`, `time`, `trigger`
- Uscite: `ok`, `records`, `error`
- Cosa fa: Apre o chiude un allarme di una macchina nel database storico.
- Con l'azione "Chiudi" non ci sono `value` e `message`.
- Pannello:
  - **Macchina** (es.: `Cercare per nome o codice`)
  - **Metrica (facoltativa)**
  - **Azione** (opzioni: Apri | Chiudi; predefinito: Apri)
  - **Tipo di allarme** (predefinito: `limit`)
  - **Regola o modello** (es.: `DataHawk`)
  - **Gravità** (opzioni: Informazione | Attenzione | Critico; predefinito: Attenzione)
  - **Messaggio** (es.: `Temperatura a {value}`)
  - Con **Azione** = Chiudi: scompare **Gravità**, **Messaggio**

### Scheda "Rete" della tavolozza

#### Invia (TCP/seriale)
- Ingressi: `value`, `trigger`
- Uscite: `ok`, `sent`, `error`
- Cosa fa: Invia testo tramite il socket TCP (client o server) o la porta seriale. Usare {value} nel modello per l'ingresso "value".
- Pannello:
  - **Socket / porta seriale** (elenco: scegliere un elemento)
  - **Modello del testo** (predefinito: `{value}`)
  - **Terminatore** (predefinito: `\r\n`)

#### Pubblica MQTT
- Ingressi: `value`, `topic`, `trigger`
- Uscite: `ok`, `sent`, `topic`, `error`
- Cosa fa: Pubblica un messaggio sul broker tramite il client MQTT scelto. Usare {value} nel modello per l'ingresso "value"; il topic può arrivare dall'ingresso "topic".
- Pannello:
  - **Client MQTT (broker)** (elenco: scegliere un elemento)
  - **Topic (se "topic" non è collegato)** (es.: `datahawk/line1/{value}`)
  - **Messaggio** (predefinito: `{value}`)
  - **QoS** (opzioni: predefinito del client | 0 | 1 | 2; predefinito: predefinito del client)
  - **Messaggio conservato (il broker conserva l'ultimo)** (casella, non selezionata per impostazione predefinita)

#### Leggi MQTT
- Ingressi: `trigger`
- Uscite: `value`, `topic`, `time`, `error`
- Cosa fa: Ultimo messaggio ricevuto sul topic (con estrazione facoltativa, es.: json:temp). Per reagire a ogni messaggio, usare un trigger "Messaggio MQTT".
- Pannello:
  - **Client MQTT (broker)** (elenco: scegliere un elemento)
  - **Topic (accetta + e #)** (es.: `fabbrica/linea1/temperatura`)
  - **Estrazione (vuoto = messaggio intero)** (es.: `json:sensor.temp`)
  - **Attendi il messaggio fino a (ms)** (predefinito: `2000`)

#### Stato del DataHawk
- Ingressi: `trigger`
- Uscite: `active`, `online`, `state`, `runs`, `errors`, `lastError`, `updating`, `backingUp`, `backupFinished`, `error`
- Cosa fa: Stato di un altro DataHawk: quello generale (aggiornamento, backup, versione) o quello di un suo progetto o trigger. "active" è vero quando è in esecuzione; senza connessione con l'altro DataHawk, "online" e "active" escono falsi (non è un errore), che è ciò che un failover deve sapere.
- Con "Stato generale (aggiornamento, backup, versione)", le uscite sono: `online`, `updating`, `newVersion`, `version`, `backingUp`, `backupFinished`, `backupFailed`, `lastBackup`, `automationError`, `error`.
- Pannello:
  - **DataHawk** (elenco: scegliere un elemento)
  - **Cosa interrogare** (opzioni: Stato generale (aggiornamento, backup, versione))
  - **Interroga subito l'altro DataHawk (altrimenti usa l'ultima lettura)** (casella, non selezionata per impostazione predefinita)

#### Comanda DataHawk
- Ingressi: (`activate`, solo con l'azione "definisci dall'ingresso "activate""), `trigger`
- Uscite: `ok`, `active`, `state`, `error`
- Cosa fa: Avvia, ferma o inverte un progetto o trigger di un altro DataHawk (l'utente configurato nel dispositivo deve essere Admin lì). Con "definisci dall'ingresso", vero in "activate" avvia e falso ferma. "active" porta lo stato dopo il comando.
- Pannello:
  - **DataHawk** (elenco: scegliere un elemento)
  - **Progetto o trigger** (elenco: scegliere un elemento)
  - **Azione** (opzioni: avviare | fermare | inverti (avvia se fermo, ferma se in esecuzione) | definisci dall'ingresso "activate"; predefinito: avviare)

### Scheda "APIs" della tavolozza

#### Chiama API
- Ingressi: (una porta per ogni {parametro} dell'endpoint; `body` solo con POST, PUT, PATCH e DELETE), `trigger`
- Uscite: (una porta per ogni campo letto dalla risposta), `status`, `response`, `ok`, `error`
- Cosa fa: Chiama un endpoint di un'API REST o un'operazione di un servizio SOAP registrati (Servizi › API). Il corpo arriva dall'ingresso "body" (es.: l'uscita di un "Crea JSON"; in SOAP, XML pronto o JSON, che diventa elementi) o dal modello salvato; ogni {param} del percorso e del modello diventa un ingresso. "response" porta il corpo restituito (in SOAP, il soap:Body convertito in JSON) e i campi scelti escono su porte proprie. Uno stato diverso da 2xx o un SOAP Fault dà errore (si può disattivare).
- Pannello:
  - **API** (elenco: scegliere un elemento)
  - **Uno stato diverso da 2xx è un errore** (casella, selezionata per impostazione predefinita)
  - Scegliendo un elemento in **API**: appare **Endpoint** (opzioni: chiamata singola (sotto)); **Metodo** (opzioni: GET | POST | PUT | PATCH | DELETE; predefinito: GET); **Percorso** (predefinito: `/`)

#### Componi JSON
- Ingressi: (una porta per ogni campo), `base`, `trigger`
- Uscite: `json`, `error`
- Cosa fa: Crea una struttura JSON: parte dall'ingresso "base" (se collegato), dall'esempio del tipo personalizzato o dal modello scritto qui e scrive ogni campo (percorso come records[0].value) con il valore del suo ingresso o il valore fisso. Con un tipo, il risultato viene verificato rispetto alla struttura del tipo. L'uscita "json" può andare a una variabile JSON, a "Chiama API", MQTT o TCP.
- Pannello:
  - **Tipo personalizzato** (opzioni: nessuno (modello qui sotto o ingresso "base"))
  - **Modello (JSON, facoltativo)** (es.: `{"records": [{"metricId": "", "value": 0}]}`)

#### Leggi JSON
- Ingressi: `json`
- Uscite: (una porta per ogni campo), `error`
- Cosa fa: Legge campi di un JSON (variabile JSON, risposta di API, messaggio MQTT…) tramite percorso, come dati.temperatura o records[0].value. Un campo inesistente dà errore, a meno che abbia un valore predefinito.
- Pannello: nessun campo.

### Scheda "File" della tavolozza

#### Copia file
- Ingressi: `source`, `destination`, `trigger`
- Uscite: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- Cosa fa: Copia file da una cartella condivisa (SMB, FTP o locale, Servizi › Cartelle condivise) a un'altra o alla stessa. L'origine può essere un file, una cartella (tutti i suoi file, senza sottocartelle) o un carattere jolly nel nome, come /input/*.csv. La destinazione è una cartella, creata se manca. Gli ingressi "source" e "destination" sostituiscono i percorsi del blocco; {date}, {time}, {year}, {month} e {day} diventano data, ora, anno, mese e giorno (es.: /backup/{date}). "files" conta quelli copiati, "names" elenca i nomi e "skipped" quelli già esistenti (con "salta").
- Pannello:
  - **Cartella di origine** (elenco: scegliere un elemento)
  - **File, cartella o carattere jolly (se "source" non è collegato)** (predefinito: `/`)
  - **Cartella di destinazione** (opzioni: la stessa dell'origine; e gli elementi registrati)
  - **Cartella nella destinazione (se "destination" non è collegato)** (predefinito: `/`)
  - **Se il file esiste già nella destinazione** (opzioni: sovrascrivere | salta (conta in "skipped") | ferma con errore; predefinito: sovrascrivere)
  - **Errore se non viene trovato nessun file** (casella, non selezionata per impostazione predefinita)

#### Sposta file
- Ingressi: `source`, `destination`, `trigger`
- Uscite: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- Cosa fa: Sposta file tra cartelle condivise (copia ed elimina dall'origine; nella stessa cartella condivisa rinomina soltanto). Stessa origine e destinazione di "Copia file": file, cartella o carattere jolly come /input/*.csv. Utile per togliere dalla coda ciò che è già stato elaborato.
- Pannello:
  - **Cartella di origine** (elenco: scegliere un elemento)
  - **File, cartella o carattere jolly (se "source" non è collegato)** (predefinito: `/`)
  - **Cartella di destinazione** (opzioni: la stessa dell'origine; e gli elementi registrati)
  - **Cartella nella destinazione (se "destination" non è collegato)** (predefinito: `/`)
  - **Se il file esiste già nella destinazione** (opzioni: sovrascrivere | salta (conta in "skipped") | ferma con errore; predefinito: sovrascrivere)
  - **Errore se non viene trovato nessun file** (casella, non selezionata per impostazione predefinita)

### Scheda "Stampa" della tavolozza

#### Stampa etichetta
- Ingressi: (una porta per ogni campo dell'etichetta), `copies`, `trigger`
- Uscite: `ok`, `job`, `status`, `error`
- Cosa fa: Stampa un'etichetta ZPL salvata in Servizi › Stampa. Ogni campo tra parentesi graffe del layout diventa un ingresso; se non collegato, usa il valore fisso. "copies" prevale sulla quantità. Con "attendi", prosegue solo dopo che la stampante l'ha ricevuta.
- Pannello:
  - **Etichetta** (elenco: scegliere un elemento)
  - **Stampante** (elenco: scegliere un elemento)
  - **Copie** (predefinito: `1`)
  - **Attendi fino a (ms)** (predefinito: `30000`)
  - **Attendi che la stampante lo riceva prima di proseguire** (casella, selezionata per impostazione predefinita)
  - Dopo aver scelto l'**Etichetta**, appare un campo per ogni suo `{campo}`: è il valore fisso usato quando l'ingresso con lo stesso nome non è collegato

#### Stampa report
- Ingressi: (una porta per ogni campo o elenco del report), `copies`, `trigger`
- Uscite: `ok`, `job`, `status`, `error`
- Cosa fa: Genera il report (PDF A4) salvato in Servizi › Stampa e lo invia a una stampante IPP. Ogni campo tra parentesi graffe diventa un ingresso; gli elenchi ({#items}…{/items}) ricevono un array JSON, ad esempio l'uscita "records" di una query.
- Pannello:
  - **Report** (elenco: scegliere un elemento)
  - **Stampante** (elenco: scegliere un elemento)
  - **Copie** (predefinito: `1`)
  - **Attendi fino a (ms)** (predefinito: `60000`)
  - **Attendi che la stampante lo riceva prima di proseguire** (casella, selezionata per impostazione predefinita)
  - Dopo aver scelto il **Report**, appare un campo per ogni suo `{campo}`: è il valore fisso usato quando l'ingresso con lo stesso nome non è collegato

### Scheda "Email" della tavolozza

#### Invia email
- Ingressi: (una porta per ogni {campo} di oggetto, testo o allegato), `to`, `trigger`
- Uscite: `ok`, `status`, `error`
- Cosa fa: Invia un'email tramite un account di Controller › Servizi › Email. Ogni campo tra parentesi graffe scritto nell'oggetto, nel testo o nel destinatario diventa un ingresso; {date} e {time} sono già compilati. L'ingresso "to" sostituisce il destinatario. Può allegare un report in PDF e file da una cartella condivisa.
- Pannello:
  - **Account** (elenco: scegliere un elemento)
  - **A** (es.: `maria@azienda.com; mario@azienda.com`)
  - **Oggetto** (es.: `Allarme su {line}`)
  - **Testo** (es.: `Temperatura a {value} °C alle {time}.`)
  - **Testo in HTML (gli elenchi di record diventano tabella)** (casella, non selezionata per impostazione predefinita)
  - **Report (PDF)** (opzioni: Nessuno; e gli elementi registrati)
  - **File di cartella condivisa** (opzioni: Nessuno; e gli elementi registrati)
  - **Copia (Cc)**
  - **Copia nascosta (Ccn)**
  - **Attendi fino a (ms)** (predefinito: `30000`)
  - **Attendi che il server lo accetti prima di proseguire** (casella, selezionata per impostazione predefinita)
  - Scegliendo un elemento in **File di cartella condivisa**: appare **Percorso del file** (es.: `/reports/{date}/*.csv`)
  - Con un **Report (PDF)** scelto, appare anche un campo per ogni suo `{campo}`

### Scheda "Visione" della tavolozza

#### Acquisisci immagine
- Ingressi: `trigger`
- Uscite: `image`, `width`, `height`, `time`, `ok`, `error`
- Cosa fa: Scatta una foto con la telecamera. Collega "image" ai blocchi di visione per analizzare la stessa foto in più blocchi. La foto resta in memoria per 10 minuti e non viene salvata.
- Pannello:
  - **Telecamera** (elenco: scegliere un elemento)

#### Prepara immagine
- Ingressi: `image`, `trigger`
- Uscite: `image`, `width`, `height`, `ok`, `error`
- Cosa fa: Tratta la foto prima dell'ispezione, senza IA: uniforma la luce, toglie un colore (come lo sfondo nero), toglie il rumore, ritaglia e altro, nell'ordine che scegli. Collega l'uscita "image" al blocco di visione successivo. La foto originale non cambia.
- Pannello:
  - **Telecamera** (elenco: scegliere un elemento)

#### Ispeziona immagine
- Ingressi: `image`, `trigger`
- Uscite: `passed`, `found`, `count`, `colors`, `shapes`, `items`, `image`, `ok`, `error`
- Cosa fa: Ispeziona l'immagine. Scegli il tipo nel blocco: contare e misurare oggetti, colore o luce in un'area, codice a barre o QR Code, confronto con un pezzo buono, posizione e rotazione, distanza, livello del liquido, leggere testo (come lettere in rilievo) o il codice DOT dello pneumatico. Solo i tipi di testo usano un modello di IA, installato nello Store. Le uscite cambiano con il tipo; "passed" indica se ha rispettato le regole. Non trovare nulla non è un errore. Per più ispezioni della stessa foto, collega "image" di Acquisisci immagine a più blocchi.
- Le uscite sono quelle del tipo **Conta e misura oggetti**; cambiano con il tipo scelto: vedere "Blocchi di visione".
- Pannello:
  - **Telecamera** (elenco: scegliere un elemento)

#### Analizza immagine
- Ingressi: `image`, `trigger`
- Uscite: `found`, `count`, `classes`, `items`, `class`, `confidence`, `image`, `ok`, `error`
- Cosa fa: Analizza l'immagine con un modello di IA della libreria (Servizi › Visione). Un modello di rilevamento indica quanti oggetti di ogni classe ha trovato e dove; uno di classificazione indica la classe dell'intera immagine. Un modello del contorno esatto dà anche l'angolo e l'area; uno di punti del pezzo dice dove si trova ogni punto, con l'angolo e la distanza tra due di essi; uno di postura dice in "lying" e "inArea" se c'è qualcuno sdraiato o nell'area di rischio, solo come avviso; uno di profondità stima la vicinanza, l'altezza e il volume. Un modello istruito a trovare difetti indica in "passed" se il pezzo è passato e in "items" dove è diverso. "confidence" va da 0 a 1.
- Pannello:
  - **Telecamera** (elenco: scegliere un elemento)
  - **Modello di IA** (elenco: scegliere un elemento)

#### Conta passaggi
- Ingressi: `image`, `reset`, `trigger`
- Uscite: `count`, `crossed`, `amount`, `forward`, `backward`, `classes`, `items`, `image`, `ok`, `error`
- Cosa fa: Segue ogni oggetto da un'immagine all'altra e conta quelli che attraversano una linea disegnata da te. Trova gli oggetti senza addestramento o con un modello di IA della libreria. "count" è il totale e "crossed" è vero nell'immagine in cui è cambiato. Il totale resta in memoria mentre il trigger è in esecuzione; "reset" lo azzera.
- Pannello:
  - **Telecamera** (elenco: scegliere un elemento)

#### Rileva movimento
- Ingressi: `image`, `reset`, `trigger`
- Uscite: `moving`, `stopped`, `changed`, `movement`, `seconds`, `image`, `ok`, `error`
- Cosa fa: Dice se nell'area c'è movimento o se si è fermata (il nastro, per esempio), o se vi è entrato qualcosa. Le uscite cambiano con il tipo scelto. È solo un avviso e non sostituisce un dispositivo di sicurezza.
- Pannello:
  - **Telecamera** (elenco: scegliere un elemento)

#### Salva foto per addestramento
- Ingressi: `image`, `confidence`, `trigger`
- Uscite: `saved`, `reason`, `image`, `ok`, `error`
- Cosa fa: Invia una copia dell'immagine al Trainer collegato a questo Edge. L'automazione non attende: la copia passa da una coda separata. "saved" dice se la foto è stata salvata; "reason" dice perché no: "certain" (il modello era sicuro), "interval" (intervallo), "moved" (ritagliata o ruotata in Prepara immagine, su una telecamera con area limitata), "cameraOff" (raccolta disattivata sulla telecamera) o "noTrainer" (senza Trainer). Funziona sugli Edge.
- L'ingresso `confidence` esiste solo con **Solo quando il modello era incerto**.
- Pannello:
  - **Quali foto** (opzioni: Tutte | Solo quando il modello era incerto; predefinito: Tutte)
  - **Al massimo una foto ogni (s)** (predefinito: `60`)
  - Con **Quali foto** = Solo quando il modello era incerto: appare **Sicurezza sotto (%)** (predefinito: `70`); **Anche quando il modello non ha trovato nulla** (casella, non selezionata per impostazione predefinita)

### Scheda "Fornitori" della tavolozza

#### Messaggio sul lettore
- Ingressi: `value`, `trigger`
- Uscite: `ok`, `sent`, `error`
- Cosa fa: Scrive sul display del lettore Datalogic PowerScan con display (PM9600, PM9500) tramite la base collegata a un socket TCP o a una porta seriale. Può anche emettere un suono, vibrare e accendere il LED. Usare {value} nel testo per l'ingresso "value" e \n per andare a capo.
- Pannello:
  - **Lettore (base su socket TCP o porta seriale)** (elenco: scegliere un elemento)
  - **Messaggio** (predefinito: `{value}`)
  - **Pulisci prima il display** (casella, selezionata per impostazione predefinita)
  - **Carattere** (opzioni: mantieni | grande (2 × 8) | medio (4 × 12) | normale (4 × 16); predefinito: grande (2 × 8))
  - **Inverso (sfondo acceso)** (casella, non selezionata per impostazione predefinita)
  - **Suono** (opzioni: nessun suono | suono di lettura corretta | suono di errore | bip breve acuto | bip breve grave | bip lungo grave; predefinito: nessun suono)
  - **Ripeti suono** (predefinito: `1`)
  - **LED** (opzioni: nessun LED | LED verde | LED rosso | verde + rosso; predefinito: nessun LED)
  - **Acceso per (ms)** (predefinito: `500`)
  - **Lampeggia (volte)** (predefinito: `1`)
  - **Vibra (× 100 ms)** (predefinito: `0`)
  - **Indirizzo del lettore** (vuoto = primo lettore)
  - **Delimitatore** (es.: \x3A)
  - **Messaggio spontaneo (inizia con DC2)** (casella, selezionata per impostazione predefinita)

#### Segnale sul lettore
- Ingressi: `trigger`
- Uscite: `ok`, `sent`, `error`
- Cosa fa: Suono, vibrazione e LED verde/rosso sul lettore Datalogic PowerScan, senza toccare il display.
- Pannello:
  - **Lettore (base su socket TCP o porta seriale)** (elenco: scegliere un elemento)
  - **Suono** (opzioni: nessun suono | suono di lettura corretta | suono di errore | bip breve acuto | bip breve grave | bip lungo grave; predefinito: suono di lettura corretta)
  - **Ripeti suono** (predefinito: `1`)
  - **LED** (opzioni: nessun LED | LED verde | LED rosso | verde + rosso; predefinito: LED verde)
  - **Acceso per (ms)** (predefinito: `500`)
  - **Lampeggia (volte)** (predefinito: `1`)
  - **Vibra (× 100 ms)** (predefinito: `0`)
  - **Indirizzo del lettore** (vuoto = primo lettore)
  - **Delimitatore** (es.: \x3A)
  - **Messaggio spontaneo (inizia con DC2)** (casella, selezionata per impostazione predefinita)

#### Risultato della lettura
- Ingressi: `approved`, `value`, `trigger`
- Uscite: `ok`, `approved`, `sent`, `error`
- Cosa fa: Restituisce all'operatore il risultato della lettura: con "approved" vero invia il messaggio, il suono e il LED di approvato (verde); con falso, quelli di rifiutato (rosso, lampeggiante). Ideale dopo aver convalidato il codice letto in un database o in un'API.
- Pannello:
  - **Lettore (base su socket TCP o porta seriale)** (elenco: scegliere un elemento)
  - Gruppo "Approvato (ingresso "approved" vero)":
  - **Messaggio** (predefinito: `OK\n{value}`)
  - **Pulisci prima il display** (casella, selezionata per impostazione predefinita)
  - **Carattere** (opzioni: mantieni | grande (2 × 8) | medio (4 × 12) | normale (4 × 16); predefinito: grande (2 × 8))
  - **Inverso (sfondo acceso)** (casella, non selezionata per impostazione predefinita)
  - **Suono** (opzioni: nessun suono | suono di lettura corretta | suono di errore | bip breve acuto | bip breve grave | bip lungo grave; predefinito: suono di lettura corretta)
  - **Ripeti suono** (predefinito: `1`)
  - **LED** (opzioni: nessun LED | LED verde | LED rosso | verde + rosso; predefinito: LED verde)
  - **Acceso per (ms)** (predefinito: `500`)
  - **Lampeggia (volte)** (predefinito: `1`)
  - **Vibra (× 100 ms)** (predefinito: `0`)
  - Gruppo "Rifiutato (ingresso "approved" falso)":
  - **Messaggio** (predefinito: `RIFIUTATO\n{value}`)
  - **Pulisci prima il display** (casella, selezionata per impostazione predefinita)
  - **Carattere** (opzioni: mantieni | grande (2 × 8) | medio (4 × 12) | normale (4 × 16); predefinito: grande (2 × 8))
  - **Inverso (sfondo acceso)** (casella, non selezionata per impostazione predefinita)
  - **Suono** (opzioni: nessun suono | suono di lettura corretta | suono di errore | bip breve acuto | bip breve grave | bip lungo grave; predefinito: suono di errore)
  - **Ripeti suono** (predefinito: `1`)
  - **LED** (opzioni: nessun LED | LED verde | LED rosso | verde + rosso; predefinito: LED rosso)
  - **Acceso per (ms)** (predefinito: `300`)
  - **Lampeggia (volte)** (predefinito: `3`)
  - **Vibra (× 100 ms)** (predefinito: `2`)
  - **Senza l'ingresso "approved" collegato, considera approvato** (casella, selezionata per impostazione predefinita)
  - Gruppo "Indirizzo sulla base e modalità di risposta":
  - **Indirizzo del lettore** (vuoto = primo lettore)
  - **Delimitatore** (es.: \x3A)
  - **Messaggio spontaneo (inizia con DC2)** (casella, selezionata per impostazione predefinita)

### Scheda "Blocchi" della tavolozza

#### Blocco di codice
- Ingressi: (le porte definite nel blocco C#), `trigger`
- Uscite: (le porte definite nel blocco C#), `ok`, `error`
- Cosa fa: Blocco personalizzato in C# della libreria (Progetti › Blocchi di codice). Oltre agli ingressi e alle uscite del blocco, ha le porte standard: "⏵" per ordinare l'esecuzione, "ok" quando termina senza errori ed "error" con il messaggio (compreso il tempo scaduto). Le uscite che il codice non ha compilato restano senza valore. Gli ingressi non collegati usano il valore fisso di qui o il predefinito del blocco.
- Pannello:
  - **Blocco della libreria** (elenco: scegliere un elemento)
  - Appare un campo per ogni ingresso del blocco: è il valore fisso usato quando l'ingresso non è collegato

#### Costante
- Ingressi: `trigger`
- Uscite: `value`
- Fornisce un valore fisso (numero, testo o booleano). Collegare il nodo **Trigger** a `trigger` perché venga eseguito.
- Pannello:
  - **Valore** (predefinito: `0`)
  - **Tipo** (opzioni: numero | booleano | testo; predefinito: numero)

#### Data e ora
- Ingressi: `trigger`
- Uscite: `dateTime`, `date`, `hour`, `minute`, `dayOfWeek`, `epochMs`, `iso`
- Cosa fa: "ISO 8601" è l'ora in UTC nel formato ISO 8601 (2026-08-11T02:30:30.579734Z), quello usato dalla maggior parte delle API.
- Pannello: nessun campo.

#### Confronta
- Ingressi: `a`, `b`
- Uscite: `result`
- Cosa fa: Confronta "a" con "b" (o con il valore fisso, se "b" non è collegato). Uscita vero/falso.
- Le condizioni "tra (intervallo)" e "fuori intervallo" usano `a`, `b` (minimo) e `c` (massimo); "vero" e "falso" usano solo `a`.
- Pannello:
  - **Operazione** (opzioni: > maggiore di | ≥ maggiore o uguale | < minore di | ≤ minore o uguale | = uguale a | ≠ diverso da | ∈ tra (intervallo) | ∉ fuori intervallo | = 1 vero (≠ 0) | = 0 falso (= 0) | ⊃ contiene il testo; predefinito: > maggiore di)
  - **Valore fisso di "b" (se non collegato)**
  - Con **Operazione** = ∈ tra (intervallo) o ∉ fuori intervallo: appare **Limite inferiore fisso (se "b" non è collegato)**; **Limite superiore fisso (se "c" non è collegato)**; scompare **Valore fisso di "b" (se non collegato)**

#### Logica
- Ingressi: `a`, `b`
- Uscite: `result`
- E (AND), O (OR), O esclusivo (XOR), NON (NOT), NAND o NOR. Da 2 a 8 ingressi (da `a` a `h`); NOT usa solo `a`.
- Pannello:
  - **Operazione** (opzioni: E (AND) | O (OR) | O esclusivo (XOR) | NON (NOT) | NAND | NOR; predefinito: E (AND))
  - **Ingressi** (opzioni: 2 | 3 | 4 | 5 | 6 | 7 | 8; predefinito: 2)
  - Con **Operazione** = NON (NOT): scompare **Ingressi**

#### Se
- Ingressi: `condition`, `value`
- Uscite: `then`, `else`
- Cosa fa: Se "condition" è vera, il valore esce da "then"; altrimenti, da "else". Il lato non scelto non esegue ciò che segue.
- Pannello: nessun campo.

#### Rileva cambiamento
- Ingressi: `value`
- Uscite: `value`, `changed`, `previous`
- Cosa fa: Confronta con il valore dell'esecuzione precedente. "value" esce solo quando è cambiato (filtra le ripetizioni).
- Pannello:
  - **Banda morta (0 = qualsiasi cambiamento)** (predefinito: `0`)

#### Formula
- Ingressi: `a`, `b`
- Uscite: `result`
- Cosa fa: Operatori + - * / % ^, confronti, && || !, a ? b : c. Funzioni: abs, min, max, avg, round(x, decimali), floor, ceil, sqrt, pow, clamp, if, len.
- Da 1 a 8 ingressi (da `a` a `h`). Accetta anche le funzioni `num` e `str` (vedi "Formula", nella sezione 7).
- Pannello:
  - **Formula** (predefinito: `a + b`)
  - **Ingressi (a, b, c…)** (opzioni: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; predefinito: 2)

#### Scala
- Ingressi: `value`
- Uscite: `value`
- Converte in proporzione un intervallo di ingresso in un intervallo di uscita.
- Pannello:
  - **Ingresso min.** (predefinito: `0`)
  - **Ingresso max.** (predefinito: `27648`)
  - **Uscita min.** (predefinito: `0`)
  - **Uscita max.** (predefinito: `100`)
  - **Limita all'intervallo di uscita** (casella, selezionata per impostazione predefinita)

#### Converti
- Ingressi: `value`
- Uscite: `value`
- Cambia il tipo del valore: in numero, in intero (arrotonda), in booleano o in testo.
- Pannello:
  - **Converti in** (opzioni: numero | intero (arrotonda) | booleano | testo; predefinito: numero)

#### Contatore
- Ingressi: `trigger`, `reset`
- Uscite: `count`
- Cosa fa: Somma il passo a ogni esecuzione; "reset" vero torna all'inizio. Conservato in memoria finché il trigger è in funzione.
- Pannello:
  - **Inizio** (predefinito: `0`)
  - **Passo** (predefinito: `1`)

#### Formatta testo
- Ingressi: `a`
- Uscite: `text`
- Da 1 a 8 ingressi (da `a` a `h`). Il testo è un modello: `Lotto {a} - {b}`.
- Pannello:
  - **Modello** (predefinito: `Valore: {a}`)
  - **Ingressi (a, b, c…)** (opzioni: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; predefinito: 1)

#### Elabora testo
- Ingressi: `a`, `b`
- Uscite: `text`
- Cosa fa: Un'operazione di testo per blocco, come i metodi string di C#: concatenare, unire e dividere elenchi, parte del testo, posizione, contiene, sostituire, togliere spazi, maiuscole/minuscole, confrontare, formattare numeri e date, verificare vuoto, riempire con zeri ed espressioni regolari. Gli ingressi non collegati usano il valore fisso dell'ispettore. Le posizioni partono da 0 e quelle negative contano dalla fine (-1 = ultimo). Gli elenchi escono come array JSON (["a","b"]), che "Unisci elenco" e "Leggi JSON" ([0]) comprendono.
- Le porte cambiano con l'operazione: vedi la tabella delle operazioni di questo blocco, più avanti.
- Pannello:
  - **Operazione** (opzioni: Concatena (+, Concat) | Unisci elenco (Join) | Parte del testo (Substring) | Carattere alla posizione ([ ]) | Posizione del testo (IndexOf) | Lunghezza (Length) | Contiene (Contains) | Inizia con (StartsWith) | Finisce con (EndsWith) | Sostituisci (Replace) | Togli spazi alle estremità (Trim) | Togli spazi all'inizio (TrimStart) | Togli spazi alla fine (TrimEnd) | Maiuscole (ToUpper) | Minuscole (ToLower) | Iniziali Maiuscole | Dividi (Split) | Uguale (Equals) | Ordine alfabetico (Compare) | Formatta valore (ToString) | Modello con valori (Format) | Vuoto (IsNullOrEmpty) | Vuoto o solo spazi (IsNullOrWhiteSpace) | Riempi a sinistra (PadLeft) | Riempi a destra (PadRight) | Regex: corrisponde (IsMatch) | Regex: prima corrispondenza (Match) | Regex: tutte le corrispondenze (Matches) | Regex: sostituisci (Replace) | Regex: dividi (Split); predefinito: Concatena (+, Concat))
  - **Ingressi (a, b, c…)** (opzioni: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; predefinito: 2)
  - **Separatore tra gli ingressi** (nessuno (es.: ; o \n))
  - **Salta ingressi vuoti** (casella, non selezionata per impostazione predefinita)
  - Appare un campo per ogni ingresso (`a`, `b`...): è il valore fisso usato quando non è collegato. Gli altri campi cambiano con **Operazione**

#### Attendi
- Ingressi: `value`
- Uscite: `value`
- Attende il tempo configurato (ms) e passa avanti il valore ricevuto.
- Pannello:
  - **Tempo (ms)** (predefinito: `1000`)

#### Esegui automazione
- Ingressi: `value`, `trigger`
- Uscite: `ok`, `error`
- Cosa fa: Chiama un trigger di tipo "Su richiesta", di questo o di un altro progetto. Ciò che entra in "value" esce dal "value" del suo nodo Trigger. Se è fermo o ancora in esecuzione, o se fallisce mentre questo blocco attende, l'errore esce da "error".
- Pannello:
  - **Automazione** (elenco: scegliere un elemento)
  - **Attendi che finisca prima di proseguire** (casella, selezionata per impostazione predefinita)

#### Registra
- Ingressi: `value`
- Uscite: `ok`
- Cosa fa: Scrive nel registro del progetto (scheda Registro). Usare {value} nel testo per l'ingresso "value".
- Pannello:
  - **Livello** (opzioni: informazione | avviso | errore; predefinito: informazione)
  - **Messaggio** (predefinito: `{value}`)

### Dettagli utili

- **Leggi tag**: "Lettura diretta dal PLC al momento dell'esecuzione" prende il valore in quel momento. Senza, usa l'ultimo valore raccolto, e il tag deve essere monitorato. TCP e seriale usano sempre l'ultimo ricevuto.
- **Leggi più tag** e **Scrivi più tag**: fino a 64 tag dello stesso dispositivo. Più veloce di vari blocchi separati. **Se un tag fallisce**: il blocco fallisce, oppure prosegue con gli altri e conta in `failures`.
- **Scrivi tag** e **Scrivi variabile**: senza collegamento in `value`, usano il valore fisso.
- **Scala**: porta l'intervallo di ingresso all'intervallo di uscita. Predefinito da 0 a 27648 (analogica Siemens) a da 0 a 100. **Limita all'intervallo di uscita** taglia l'eccesso.
- **Converti**: in numero, intero (arrotonda), booleano o testo. Il testo accetta virgola o punto decimale. Il booleano capisce `true`, `1`, `on`, e le parole in portoghese `sim` e `verdadeiro`.
- **Contatore**: somma il **Passo** a ogni esecuzione del blocco, non a ogni cambiamento di valore. Con `reset` vero, torna a **Inizio** e restituisce quel valore in quell'esecuzione.
- **Rileva cambiamento**: `value` esce solo quando è cambiato. `changed` e `previous` escono sempre. La prima esecuzione conta come cambiamento. **Banda morta (0 = qualsiasi cambiamento)**: un cambiamento vale solo da questa differenza in su, rispetto all'ultimo valore accettato.
- **Attendi**: fino a 10 minuti. Tiene occupata l'automazione, quindi le nuove attivazioni vengono saltate. Deve rientrare nel tempo massimo dell'esecuzione.
- **Data e ora**: `dateTime` nel formato `2026-12-25 14:30:00`, `date`, `hour`, `minute`, `dayOfWeek` (0 = domenica), `epochMs` (millisecondi dal 1970) e `iso` in UTC.
- **Procedure**, **Interroga tabella** e **Inserisci in tabella**: gli oggetti devono prima essere mappati in Origini dati. Interroga tabella legge solo la **prima riga**, con **Filtro (WHERE)** e **Ordine (ORDER BY)** fissi. Per una query con parametri o più righe in un database esterno, creare una procedure o una view.
- **Interroga database locale**: accetta SQL libero. `@nome` diventa un ingresso. `records` porta tutte le righe in JSON (fino al massimo configurato, 1000 per impostazione predefinita e 10.000 al massimo). Fare clic su **Rileva** per creare le uscite delle colonne.
- **Componi JSON** e **Leggi JSON**: campi per percorso, come `dati.temperatura` o `records[0].valore`. Appaiono nelle schede APIs e Blocchi della tavolozza.
- **Chiama API**: usare un endpoint salvato in Servizi › API o una chiamata singola.
- **Registra**: livelli informazione, avviso ed errore. È il modo migliore per vedere che cosa succede.

### Blocchi di visione

- Sono sette: **Acquisisci immagine** scatta la foto; **Prepara immagine** tratta la foto senza IA prima dell'ispezione; **Ispeziona immagine** ispeziona senza IA (solo i tipi che leggono testo usano l'IA); **Analizza immagine** usa un modello di IA; **Salva foto per addestramento** manda una copia al Trainer. **Conta passaggi** e **Rileva movimento** confrontano ogni foto con le precedenti. Tutti vengono eseguiti a ogni attivazione, una foto alla volta; questi due richiedono un trigger **Sempre (intervallo fisso)** con intervallo breve, come 100 ms.
- L'immagine si può preparare anche dentro **Ispeziona immagine** e **Analizza immagine**, nella scheda **Prepara immagine** della finestra di regolazione. Vale solo per quel blocco, e l'uscita `image` resta la foto originale. Usare il blocco **Prepara immagine** quando più blocchi hanno bisogno della stessa immagine preparata.
- **Prepara immagine**, **Ispeziona immagine** e **Analizza immagine** scattano la propria foto quando l'ingresso `image` non è collegato. Per usare la stessa foto in due blocchi, collegare `image` di **Acquisisci immagine** a entrambi.
- `image` è un riferimento valido solo dentro DataHawk per 10 minuti: non si può salvare in un file o nel database, inviare per email o mostrare nell'HMI.
- Non trovare nulla non è un errore: `found` esce falso, `count` esce 0 e `ok` esce vero. Una telecamera spenta è un errore ed esce da `error`.
- Ogni ispezione richiede luce costante e telecamera fissa; il resto dipende dal tipo (tabella sotto). I nomi dei colori in `colors` e `items` sono in inglese in tutte le lingue: `red`, `orange`, `yellow`, `green`, `cyan`, `blue`, `purple`, `pink`, `white`, `gray`, `black`.
- `colors` è un JSON come `{"red":2,"green":0}`. Per usare il totale di un colore, collegare `colors` a **Leggi JSON** con il campo `red`.
- `items` è un elenco JSON. In **Conta e misura oggetti**, ogni elemento ha `color`, `shape` (`circle`, `square`, `rectangle`, `triangle`, `oval` o `other`), `x`, `y`, `diameter`, `width`, `height`, `angle`, `length`, `breadth`, `holes`, `holeDiameters`, `roundness`, `density` (quanto dell'oggetto è riempito, da 0 a 100), `hex` e, dopo la calibrazione, `diameterMm`. Nel rilevamento con IA, ha `class`, `confidence`, `x`, `y`, `width` e `height`.
- **Analizza immagine** con un modello di classificazione ha le uscite `found`, `class`, `confidence`, `scores`, `image`, `ok` ed `error`. `confidence` va da 0 a 1.
- **Analizza immagine** con un modello che trova difetti ha `passed`, `difference`, `count`, `items`, `image`, `ok` ed `error`. `items` riporta la posizione e la dimensione di ogni punto diverso. In `difference`, 100 è il limite che il modello ha imparato.
- **Analizza immagine** con un modello di **Contorno esatto** o di **Oggetti inclinati** ha anche `x`, `y` (centro dell'oggetto con più certezza, in pixel) e `angle` (gradi, positivo in senso orario); quello di contorno ha inoltre `area`, la somma di tutti. Servono, per esempio, a un robot per prendere il pezzo.
- **Analizza immagine** con un modello di **Punti del pezzo**, addestrato nel Trainer, ha anche `x`, `y` (centro del pezzo), `angle` (da -180 a 180 gradi, 0 punta a destra, positivo in senso orario) e `distance` (in pixel o mm) tra i due punti scelti in **Misura tra**. `measured` è falso quando uno dei due non si vede nella foto. In `items`, `points` riporta la posizione di tutti.
- **Analizza immagine** con un modello di **Postura delle persone** ha anche `lying` (qualcuno è sdraiato) e `inArea` (una mano o una persona nell'**Area di rischio**). È solo un avviso: può non vedere qualcuno e non sostituisce mai una barriera fotoelettrica, un interblocco o un altro dispositivo di sicurezza.
- **Analizza immagine** con un modello di **Profondità** ha `nearness`, da 0 (punto più lontano della foto) a 100 (più vicino). Con **Base vuota** e **Altezza nota** segnate, ha anche `height` e `top` in mm; indicando la larghezza reale, `volume` in cm³. È una stima da una sola foto: serve a confrontare (pieno o vuoto), non a misurare con precisione.
- **Conta passaggi** conta gli oggetti che attraversano una linea. Uscite: `count` (totale), `crossed` (vero nella foto in cui il totale è cambiato), `amount` (di quanto è cambiato), `forward`, `backward`, `classes` e `items`. L'ingresso `reset` azzera. Il totale resta in memoria e torna a zero quando il trigger si ferma: per conservarlo, sommare `amount` in una variabile con retain. Tra due foto, ogni oggetto deve percorrere meno della metà della distanza dal successivo.
- **Rileva movimento** ha due tipi. **In movimento o fermo**: `moving`, `stopped`, `changed`, `movement` (%) e `seconds`. **Qualcosa è entrato nell'area**: `present`, `entered`, `left`, `coverage` (%) e `seconds`. L'ingresso `reset` ricomincia. È solo un avviso, non un dispositivo di sicurezza.
- **Salva foto per addestramento**: funziona solo in un Edge collegato a un Trainer, con la telecamera attivata in Servizi › Visione › **Foto per addestramento**. L'automazione non aspetta l'invio. Con **Solo quando il modello era incerto** appare l'ingresso `confidence`: collegarvi l'uscita `confidence` o `items` di **Analizza immagine**. `saved` dice se la foto è entrata in coda e `reason` perché no: `certain` (il modello era sicuro), `interval` (ancora entro l'intervallo), `cameraOff` (telecamera disattivata per l'addestramento), `noTrainer` (senza Trainer) o `moved` (foto ritagliata o ruotata in **Prepara immagine** quando si può inviare solo una parte dell'immagine della telecamera). Non salvare non è un errore.

#### Tipi del blocco **Ispeziona immagine**

Il blocco nuovo parte senza tipo: fare clic su **Scegli cosa ispezionare**. Il tipo definisce le uscite. Tutti hanno anche `image`, `ok` ed `error`. `passed` dice se ha rispettato le regole; non rispettarle non è un errore.

| Tipo | Uscite | Richiede |
|---|---|---|
| **Conta e misura oggetti** | `passed`, `found`, `count`, `colors`, `shapes`, `items` | Sfondo uniforme, contrasto e luce costante. Dei pezzi a contatto, si separano solo i cerchi |
| **Colore o luce in un'area** | `passed`, `found`, `coverage`, `color`, `hex`, `brightness` | Il pezzo si ferma sempre nello stesso posto |
| **Codice a barre o QR Code** | `passed`, `found`, `text`, `format`, `count`, `codes` | Codice nitido: la barra più sottile con 2 pixel o più. L'ingresso `expected` confronta con un valore dell'automazione |
| **Confronta con un pezzo buono** | `passed`, `difference`, `count`, `items` | Il pezzo si ferma nella stessa posizione: piccoli spostamenti e luce sono compensati; per la rotazione, usare prima **Allinea il pezzo** |
| **Posizione e rotazione del pezzo** | `passed`, `found`, `angle`, `flipped`, `offset`, `x`, `y`, `match` | Contorno su sfondo uniforme |
| **Misura larghezza, angolo o diametro** | `passed`, `found`, `value`, `smallest`, `largest`, `edges`, `distances` | Bordi nitidi e telecamera di fronte al pezzo |
| **Livello del liquido** | `passed`, `found`, `level` | Vuoto o pieno fino in cima esce come non trovato |
| **Confronta un colore con il campione** | `passed`, `difference` (ΔE), `lightness`, `redGreen`, `yellowBlue`, `uneven`, `hex` | Foto della stessa telecamera, con esposizione e bilanciamento del bianco automatici disattivati. Non sostituisce uno spettrofotometro |
| **Graffi, crepe e macchie** | `passed`, `found`, `count`, `scratches`, `stains`, `coverage`, `longest`, `items` | Superficie regolare: disegni, fori e bordi contano come difetto. La luce laterale mostra meglio i graffi |
| **Leggere testo** | `passed`, `found`, `text`, `confidence`, `agreed`, `count`, `lines` | Lettere alte circa 20 pixel. In rilievo, luce laterale. Accetta l'ingresso `expected` |
| **Leggere il codice DOT dello pneumatico** | `passed`, `found`, `code`, `plant`, `week`, `year`, `confidence`, `agreed`, `lines` | Il lato dello pneumatico con il codice completo, data compresa. Accetta l'ingresso `expected` |

Un blocco creato fino alla 1.0.17 continua a contare oggetti, con le vecchie uscite (`found`, `count`, `colors`, `items`). Per fare due ispezioni sulla stessa foto, usare due blocchi.

Gli oggetti si possono separare dallo sfondo in due modi, in **Separare dallo sfondo**: **Per luminosità** (predefinito) o **Per colore**, per vernice macchiata, incompleta o sporca. Per colore, il blocco segna i punti del colore scelto e cerca dove si concentrano.

In JSON: `shapes` è il totale di ogni forma, `codes` contiene `text`, `format` (come `EAN_13` o `QR_CODE`), `x` e `y` di ogni codice, `items` di **Confronta con un pezzo buono** contiene `x`, `y`, `width` e `height` di ogni differenza e `distances` la distanza tra un bordo e il successivo. `angle` è in gradi, positivo in senso orario.

#### Finestra "Regola con l'immagine"

Aprire: selezionare il blocco **Prepara immagine**, **Ispeziona immagine** o **Analizza immagine** › **Regola con l'immagine**. Mostra il risultato sopra l'immagine durante la regolazione. **Nuova immagine** scatta un'altra foto, **Scegli una foto** usa un file e **Applica** porta le regolazioni nel blocco; poi salvare l'automazione. **Dal vivo** scatta e analizza foto senza sosta o a ogni intervallo, e conta quelle approvate e respinte, solo mentre la finestra è aperta.

- In **Ispeziona immagine** e in **Analizza immagine** la finestra ha due schede: **Prepara immagine**, con le stesse regolazioni del blocco omonimo (facoltativa), e **Ispeziona** o **Analizza**, che è quella che si apre per prima. Il risultato appare subito. Cambiare la preparazione scarta il pezzo buono o la posizione giusta salvata: se l'immagine di riferimento è ancora nella finestra, viene rifatta da sola; altrimenti salvarla di nuovo.
- Conta e misura oggetti: **Forma**, **Colori**, **Diametro**, **Sfondo**, **Quantità**, **Fori in ogni pezzo**, **Millimetri**.
- Conta e misura oggetti con **Separare dallo sfondo** su **Per colore**: fare clic sul colore nell'immagine o selezionare il nome in **Colori**; **Prendi dall'immagine** aggiunge un altro colore. **Variazione di colore accettata** appare quando c'è un colore prelevato dall'immagine. **Densità minima** (predefinito 30%) è quanto dell'oggetto deve essere riempito dal colore. **Unisci punti fino a** (predefinito 8 px): aumentarlo se un oggetto viene diviso in più parti; ridurlo se due vicini diventano uno solo. I punti del colore appaiono in verde.
- **Righello** (solo in **Ispeziona immagine**): trascinare da un'estremità all'altra dell'oggetto per conoscerne la dimensione; Shift mantiene la linea dritta. Con la misura nota in **Dimensione reale (mm)**, **Calibra** imposta i millimetri. **Cerca oggetti di questa dimensione** compila il diametro minimo e massimo. La linea non viene salvata nel blocco.
- Colore o luce in un'area: **Un colore**, **Una luce accesa**, **Variazione di colore accettata**, **Luminosità minima**, **C'è**, **Non c'è**, **Occupa almeno questa parte dell'area**.
- Codice a barre o QR Code: **Cosa leggere**, **Il codice**, **È uguale a**, **Inizia con**, **Contiene**. Tipi: **Codice a barre**, **QR Code**, **Data Matrix** e **PDF417, Aztec**; senza nulla di selezionato, li legge tutti. Con **Il codice** vuoto, approva qualsiasi codice. Il valore dell'ingresso `expected` sostituisce quello digitato; se è collegato e arriva vuoto, l'ispezione è respinta.
- Confronta con un pezzo buono: **Usa questa immagine come pezzo buono**, **Sensibilità**, **Ignora più piccoli di**, **Differenza fino a**.
- Posizione e rotazione del pezzo: **Usa questa immagine come posizione corretta**, **Sfondo**, **Rotazione fino a**, **Fuori posto fino a**.
- Misura larghezza, angolo o diametro: **Misura** sceglie tra **Larghezza o gioco**, **Angolo**, **Diametro** e **Distanza in un solo punto**. Il bordo viene letto in molti punti della fascia, e sporco o bave restano fuori. Più è larga, più è precisa, purché il bordo sia dritto per tutta la fascia. Per l'angolo, **Usa solo il primo bordo** misura l'inclinazione rispetto all'orizzontale. Per il diametro, scegliere **Bordo esterno** o **Bordo interno**. In **Distanza in un solo punto**, la linea deve essere ad angolo retto con i bordi: **Distanza**, **Dal primo all'ultimo bordo**, **Tratto scuro più lungo**, **Tratto chiaro più lungo**, **Minimo**, **Massimo**.
- Confronta un colore con il campione: Trascina sull'immagine per segnare una parte uniforme del colore, senza riflessi né ombre. **Usa il colore di questa immagine come campione**: Metti davanti alla telecamera un pezzo con il colore giusto, scatta una nuova immagine e salvala. **Foglio bianco (facoltativo)**: Lascia un cartoncino bianco o grigio chiaro sempre in vista e segnalo. Se la lampada cambia, la variazione viene scontata. **Differenza fino a (ΔE)**: 1 si nota appena; sopra 5 salta all'occhio. **Non uniforme fino a (ΔE)**: Differenza massima tra una parte dell'area e il suo colore medio.
- Graffi, crepe e macchie: Trascina sull'immagine per segnare solo la superficie, senza i bordi del pezzo. **Graffi e crepe**, **Macchie e punti** (Senza selezioni, cerca entrambi.), **Sensibilità**, **Difetti fino a**. Per avere le dimensioni in mm, usa il Righello su qualcosa di dimensione nota.
- Livello del liquido: **Liquido**, **Minimo**, **Massimo**, **Valore alla base**, **Valore in cima**.
- Leggere testo e Leggere il codice DOT dello pneumatico: la prima volta, un owner scarica il modello di lettura nella finestra stessa o nello Store. **Modello di lettura** può essere **Veloce**, **Grande** (circa 4 volte più lento), **Mio** o **Addestrato**, con un lettore addestrato in un'istanza Trainer. Il valore letto si può confrontare con un testo, un inizio o un formato, in cui `#` è un numero, `@` una lettera e `?` un carattere qualsiasi. **Certezza minima** parte da 80%. **Foto per confermare** (fino a 5) approva solo se la maggioranza legge lo stesso, e non vale con una foto collegata a `image`. Con **Pneumatico intero nella foto**, usare la regolazione **Raddrizzare lo pneumatico**. Una data scambiata per un'altra possibile non viene rilevata: controllare con foto reali prima di fidarsi.
- Analizzare con un modello di difetti: **Differenza accettata**. 100 è ciò che ha imparato dai pezzi buoni. Riducila per trovare difetti più piccoli; aumentala se vengono scartati pezzi buoni. **Questo pezzo è buono** salva la foto scartata come pezzo buono; insegnare di nuovo perché valga.
- Tolleranza, sensibilità e limiti partono da valori adatti a una prova; regolarli con pezzi buoni e difettosi.
- Analizzare: **Certezza minima (%)** (predefinito 50), **Solo queste classi** (nei modelli di rilevamento con classi nominate) e **Area**.
- Analizzare (**Postura delle persone**): **Segna sull'immagine** disegna l'**Area di rischio**, **Avvisa quando entra:** **Una mano** / **Qualsiasi parte del corpo**.
- Analizzare (**Profondità**): **Cosa misurare**, **Base vuota** (Trascina su una parte vuota del tavolo o del nastro: è l'altezza zero.), **Altezza nota** (Trascina sulla cima di un oggetto di altezza nota che resti sempre in vista.), **La sua altezza reale (mm)**, **Larghezza reale dell'area segnata (mm), per il volume**.
- **Conta passaggi** e **Rileva movimento** › **Regola con l'immagine**: **Come trovare gli oggetti** (**Ciò che passa sullo sfondo**, **Ciò che contrasta con lo sfondo**, **Un colore**, **Un modello di IA**), **Linea di conteggio** (Trascina sull'immagine da un lato all'altro del nastro, a metà del percorso. Tieni premuto Shift per una linea dritta.), **Cosa conta** (**Solo nel verso della freccia**, **In entrambi i versi**, **Nel verso della freccia, meno quelli che tornano**), **Dimentica ciò che è fermo dopo** (Ciò che resta fermo più a lungo diventa parte dello sfondo. Se il nastro si ferma spesso, scegli un tempo maggiore delle fermate.), **Fermo dopo**, **Usa questa immagine come area vuota**. Senza telecamera, la foto serve solo per disegnare la linea e l'area. Collega una telecamera per vedere il blocco in funzione.
- Per analizzare solo una parte, trascinare sull'immagine. **Immagine intera** annulla.
- Preparare: **Aggiungi regolazione** aggiunge una regolazione; vengono eseguite dall'alto in basso, fino a 20, e la foto originale non cambia. Regolazioni:
  - **Uniforma la luce**: Toglie ombre e un lato più chiaro dell'altro.
  - **Luminosità e contrasto**: Per foto scure, spente o troppo chiare.
  - **Togli o mantieni colori**: Toglie lo sfondo nero, per esempio, o lascia solo i pezzi rossi.
  - **Toni di grigio**: Toglie il colore. Un solo canale può evidenziare una stampa o una macchia.
  - **Solo bianco e nero**: Separa il chiaro dallo scuro, senza vie di mezzo.
  - **Togli il rumore**: Leviga la grana delle foto con poca luce, senza perdere i bordi.
  - **Aumenta la nitidezza**: Rafforza i bordi. Non corregge una foto fuori fuoco.
  - **Pulisci puntini e vuoti**: Toglie i puntini chiari o chiude piccoli vuoti scuri.
  - **Inverti**: Il chiaro diventa scuro e lo scuro chiaro, come un negativo.
  - **Ritaglia**: Tiene solo una parte della foto.
  - **Ruota**: Per una telecamera montata di lato o capovolta.
  - **Raddrizzare lo pneumatico**: Trasforma il fianco curvo in una striscia dritta, per leggere il testo. Ha **Segna lo pneumatico**, **Bordo esterno**, **Bordo interno** e **Centro dello pneumatico** (**Trovalo** o **Sempre qui**).
  - **Allinea il pezzo**: Trova il pezzo e lo riporta al suo posto e dritto, prima di ispezionare. **Segna il pezzo**: Con il pezzo nella posizione giusta, segna il pezzo o un dettaglio che non cambia mai, come un logo o uno spigolo. Un dettaglio più grande allinea meglio. **Ruotato fino a, per ogni lato**, **Somiglianza minima**. Se il pezzo non compare, l'ispezione boccia. Non corregge i cambi di distanza. Tieni l'area dell'ispezione dentro il pezzo: lo sfondo ruota insieme alla correzione.
- Campi delle regolazioni: **Uniforma la luce** ha **Intensità** e **Dimensione delle ombre**. **Togli o mantieni colori** ha **Togli** o **Tieni solo questi**, **Prendi dall'immagine**, **Variazione di colore accettata** e **Riempi con**: con il bianco, scegliere lo sfondo chiaro in **Ispeziona immagine**; con il nero, quello scuro. **Solo bianco e nero** ha **Automatico** o **Manuale** (con **Diventa bianco sopra**) e **Scambia nero e bianco**. **Ritaglia** usa **Disegna sull'immagine**. Ogni regolazione ha **Disattiva**, **Sposta su**, **Sposta giù** e **Rimuovi**; **Prima** e **Dopo** confrontano il risultato.
- Dopo aver ritagliato o ruotato, rifare posizioni, aree e calibrazione dei blocchi successivi. Collegare l'uscita `image` di **Prepara immagine** all'ingresso `image` del blocco successivo.
- Per misurare in millimetri: in **Conta e misura oggetti**, fare clic su un oggetto di dimensione nota, digitare la misura reale e fare clic su **Calibra**; in **Misura larghezza, angolo o diametro**, usare **Misura reale (mm)**. Vale solo con la telecamera fissa e gli oggetti sempre alla stessa distanza.

### Operazioni del blocco Elabora testo

Un'operazione per blocco. Le posizioni iniziano da 0; quelle negative contano dalla fine. Gli elenchi sono array JSON.

| Gruppo | Operazione | Ingressi | Uscite |
|---|---|---|---|
| Concatenazione | Concatena (+, Concat) | `a`, `b` | `text` |
| Concatenazione | Unisci elenco (Join) | `list`, `separator` | `text` |
| Estrazione | Parte del testo (Substring) | `text`, `start`, `length` | `text` |
| Estrazione | Carattere alla posizione ([ ]) | `text`, `index` | `text` |
| Estrazione | Posizione del testo (IndexOf) | `text`, `search` | `position`, `found` |
| Estrazione | Lunghezza (Length) | `text` | `length` |
| Ricerca | Contiene (Contains) | `text`, `search` | `result` |
| Ricerca | Inizia con (StartsWith) | `text`, `search` | `result` |
| Ricerca | Finisce con (EndsWith) | `text`, `search` | `result` |
| Sostituzione | Sostituisci (Replace) | `text`, `search`, `replacement` | `text` |
| Spazi | Togli spazi alle estremità (Trim) | `text` | `text` |
| Spazi | Togli spazi all'inizio (TrimStart) | `text` | `text` |
| Spazi | Togli spazi alla fine (TrimEnd) | `text` | `text` |
| Conversione | Maiuscole (ToUpper) | `text` | `text` |
| Conversione | Minuscole (ToLower) | `text` | `text` |
| Conversione | Iniziali Maiuscole | `text` | `text` |
| Divisione | Dividi (Split) | `text`, `separator`, `index` | `list`, `quantity`, `item` |
| Confronto | Uguale (Equals) | `a`, `b` | `result` |
| Confronto | Ordine alfabetico (Compare) | `a`, `b` | `result` |
| Formattazione | Formatta valore (ToString) | `value`, `format` | `text` |
| Formattazione | Modello con valori (Format) | `a`, `b` | `text` |
| Convalida | Vuoto (IsNullOrEmpty) | `value` | `result` |
| Convalida | Vuoto o solo spazi (IsNullOrWhiteSpace) | `value` | `result` |
| Riempimento | Riempi a sinistra (PadLeft) | `text`, `length`, `character` | `text` |
| Riempimento | Riempi a destra (PadRight) | `text`, `length`, `character` | `text` |
| Avanzate (Regex) | Regex: corrisponde (IsMatch) | `text`, `pattern` | `result` |
| Avanzate (Regex) | Regex: prima corrispondenza (Match) | `text`, `pattern` | `text`, `found`, `position`, `groups` |
| Avanzate (Regex) | Regex: tutte le corrispondenze (Matches) | `text`, `pattern` | `list`, `quantity` |
| Avanzate (Regex) | Regex: sostituisci (Replace) | `text`, `pattern`, `replacement` | `text`, `quantity` |
| Avanzate (Regex) | Regex: dividi (Split) | `text`, `pattern` | `list`, `quantity` |

Formati accettati in Formatta valore (ToString) e Modello con valori (Format): `0.00`, `N2` (migliaia), `P0` (%), `D5` (zeri a sinistra), `X4` (esadecimale), `dd/MM/yyyy HH:mm`. Opzione "virgola decimale (1.234,56)" per il formato con la virgola decimale.

### Operazioni del blocco Elabora elenco

Un'operazione per blocco, su un elenco salvato in una variabile JSON o ricevuto nell'ingresso `list`. Le posizioni iniziano da 0; quelle negative contano dalla fine (-1 = ultimo).

| Gruppo | Operazione | Ingressi | Uscite |
|---|---|---|---|
| Aggiungere | Aggiungi elemento | `item` | `list`, `quantity` |
| Aggiungere | Inserisci alla posizione | `item`, `index` | `list`, `quantity` |
| Rimuovere | Rimuovi il primo | nessuna | `item`, `index`, `found`, `list`, `quantity` |
| Rimuovere | Rimuovi l'ultimo | nessuna | `item`, `index`, `found`, `list`, `quantity` |
| Rimuovere | Rimuovi per posizione | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Rimuovere | Rimuovi per valore | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Rimuovere | Rimuovi tutti | nessuna | `list`, `quantity` |
| Modificare | Modifica elemento | `search`, `item` | `item`, `index`, `found`, `list`, `quantity` |
| Leggere | Leggi per posizione | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Leggere | Trova per valore | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Leggere | Conta elementi | nessuna | `list`, `quantity` |

- Con **Variabile dell'elenco (JSON)** scelta, il blocco legge e scrive la variabile da solo: non aggiungere blocchi per leggerla e scriverla. Due automazioni possono modificare lo stesso elenco senza che una perda ciò che ha fatto l'altra.
- Creare la variabile con il tipo JSON e il valore iniziale `[]`. La variabile non può essere collegata a un dispositivo.
- `item` accetta testo, un numero o un oggetto JSON, come quello che esce da **Componi JSON**. Quando si rimuove, si legge o si cerca, l'uscita `item` porta l'elemento intero: collegarla a **Leggi JSON** per ottenere un campo.
- **Campo da confrontare (vuoto = l'elemento intero)**: per cercare, modificare o rimuovere un oggetto tramite un suo campo, come `id`.
- **Campo con l'elenco (vuoto = il valore intero)**: quando l'elenco è dentro un oggetto, come `records`.
- Non trovare l'elemento non è un errore: `found` esce falso, `index` esce -1 e `ok` esce vero.
- Limite di 10.000 elementi. Con **Massimo di elementi (pieno, esce il più vecchio)**, l'elenco pieno scarta il più vecchio.
- Coda di prodotti (il primo a entrare è il primo a uscire): **Aggiungi elemento** al sensore di ingresso e **Rimuovi il primo** al sensore di uscita.

## 9. Blocchi di codice (C#)

Solo un **owner** li crea. La libreria si apre dall'interno dell'editor di un'automazione:

1. **Progetti** › aprire un progetto › aprire un trigger.
2. Nella tavolozza, scheda **Blocchi**, fare clic sull'icona **Nuovo blocco di codice (C#)**, accanto alla ricerca. Apre la finestra **Blocchi di codice**.
3. Compilare i campi qui sotto, scrivere il codice e fare clic su **Salva**.
4. Il blocco appare nella tavolozza, in **Blocchi** › **Codice C#**. Trascinarlo nel disegno.

Nell'elenco a sinistra di quella finestra ci sono le icone **Importa blocchi**, **Esporta blocchi** e **Nuovo blocco**.

#### Finestra "Blocchi di codice"

- In alto: **Importa blocchi**, **Esporta blocchi** e **Nuovo blocco**.
- **Nome**, **Tempo massimo (ms)** (predefinito: `5000`) e **Descrizione** (facoltativa: appare nel pannello dell'automazione).
- **Ingressi**: in ogni riga, nome, tipo (numero, intero, booleano, testo, JSON o qualsiasi) e **predefinito** (valore usato quando l'ingresso non è collegato). **+ Ingresso** aggiunge e **Rimuovi** toglie.
- **Uscite**: nome e tipo. **+ Uscita** aggiunge.
- Il codice è al centro. **Risorse** mostra ciò che è disponibile per il codice.
- **Compila** mostra gli errori con la riga. **Esegui** esegue con i valori di prova scritti per ogni ingresso. **Salva** salva nella libreria.

Attenzione: il codice viene eseguito dentro il servizio, con i suoi permessi. Non c'è isolamento. Consigliare di importare solo codice che la persona ha letto e capito.

### Porte

| Tipo della porta | Tipo in C# | Valore senza collegamento e senza predefinito |
|---|---|---|
| `number` | `double` | 0 |
| `integer` | `long` | 0 |
| `boolean` | `bool` | `false` |
| `text` | `string` | testo vuoto |
| `json` | `JsonNode?` | `null` |
| `any` | `object?` | `null` |

- Fino a 32 ingressi e 32 uscite. Nome: lettere, numeri e `_`, senza iniziare con un numero, fino a 64 caratteri, senza ripetizioni tra ingressi e uscite.
- Nomi vietati: `trigger`, `ok`, `error`, parole riservate di C#, `Token`, `State`, `Now`, `Log`, `LogWarning`, `LogError`, `Fail`, `ReadVariable`, `WriteVariableAsync`, `BlockName` e quelli che iniziano con `__`.
- Ogni blocco ha già l'ingresso `trigger` e le uscite `ok` ed `error`.

### Codice

Si scrive solo il **corpo di un metodo asincrono**. Non dichiarare classe, namespace o `Main`.

- Gli ingressi sono già variabili con il nome e il tipo della porta.
- Le uscite esistono già: basta assegnarle. **Un'uscita che non ha ricevuto un valore non esce**, e ciò che dipende da essa non viene eseguito. È così che si fa un'uscita di evento.
- `return;` esce prima. Si può usare `await`. Si possono usare anche funzioni locali.
- Si può mettere un `using` in più all'inizio. Già inclusi: System, System.Linq, System.Text, System.Text.Json, System.Text.Json.Nodes, System.Text.RegularExpressions, System.Globalization, System.Threading.Tasks e collezioni generiche.

| Risorsa | Uso |
|---|---|
| `Log("testo")`, `LogWarning(...)`, `LogError(...)` | Scrive nel registro del progetto |
| `State["chiave"]` | Conserva valori tra le esecuzioni di questo blocco, in memoria. È un dizionario di `object?` |
| `Fail("messaggio")` | Termina con un errore ed esce da `error` |
| `ReadVariable("Nome")` | Legge una variabile locale (restituisce `object?`) |
| `await WriteVariableAsync("Nome", valore)` | Scrive in una variabile. Se è collegata a un tag, scrive nel PLC |
| `Now` | Data e ora del servizio |
| `Token` | Viene annullato quando il tempo scade. Passarlo alle chiamate asincrone |

- Tempo massimo: da 10 ms a 10 min, predefinito 5 s. Usare `await Task.Delay(ms, Token)`, mai `Thread.Sleep`.
- L'editor compila mentre si scrive e salva solo ciò che compila. La prova viene eseguita senza salvare, ma le scritture nelle variabili avvengono davvero.
- Un blocco C# non accede ai tag direttamente: collegare un blocco Leggi tag all'ingresso, o usare una variabile collegata al tag.

Esempio, media mobile. Ingressi: `valore` (numero), `dimensione` (intero, predefinito 10). Uscita: `media` (numero).

```csharp
var coda = State.TryGetValue("coda", out var v) && v is Queue<double> q ? q : new Queue<double>();
coda.Enqueue(valore);
while (coda.Count > Math.Max(1, dimensione)) coda.Dequeue();
State["coda"] = coda;
media = Math.Round(coda.Average(), 3);
```

Esempio, fronte di salita con uscita di evento. Ingresso: `segnale` (booleano). Uscite: `salito` (booleano) e `total` (intero).

```csharp
var prima = State.TryGetValue("prima", out var a) && a is true;
var n = State.TryGetValue("n", out var c) && c is long x ? x : 0L;
if (segnale && !prima) { n++; salito = true; }   // "salito" esce solo sul fronte
State["prima"] = segnale;
State["n"] = n;
total = n;
```

Esempio, righe per una tabella dell'HMI. Uscita: `righe` (json).

```csharp
righe = new JsonArray(
    new JsonObject { ["turno"] = "A", ["totale"] = 640 },
    new JsonObject { ["turno"] = "B", ["totale"] = 590 });
```

### File .dhblocks

Un owner può importare blocchi pronti: nella finestra **Blocchi di codice** (percorso sopra), icona **Importa blocchi**. È un testo JSON, UTF-8, con estensione `.dhblocks`. Se la persona chiede un blocco C#, offrire questo file: evita di scrivere le porte a mano.

```json
{
  "format": "datahawk-code-blocks",
  "version": 1,
  "blocks": [
    {
      "name": "Media mobile",
      "description": "Media delle ultime letture",
      "timeoutMs": 5000,
      "inputs": [
        { "name": "valore", "type": "number", "description": "Lettura attuale" },
        { "name": "dimensione", "type": "integer", "default": "10", "description": "Numero di letture" }
      ],
      "outputs": [
        { "name": "media", "type": "number", "description": "Media calcolata" }
      ],
      "code": "var coda = State.TryGetValue(\"coda\", out var v) && v is Queue<double> q ? q : new Queue<double>();\ncoda.Enqueue(valore);\nwhile (coda.Count > Math.Max(1, dimensione)) coda.Dequeue();\nState[\"coda\"] = coda;\nmedia = Math.Round(coda.Average(), 3);\n"
    }
  ]
}
```

- `format` e `version` sono esattamente questi. Fino a 200 blocchi per file, 25 MB.
- `default` è sempre testo, con il punto decimale: `"0.05"`, `"false"`.
- In `code`, l'andata a capo è `\n`, le virgolette sono `\"` e la barra rovesciata è `\\`.
- Se la persona non è owner, deve chiederlo a chi lo è.
- Non esiste un file di testo che l'IA possa scrivere per importare un'intera automazione. I progetti vengono esportati e importati da DataHawk stesso (`.dhproject`). Per le automazioni, descrivere come montarle.

## 10. HMI: schermate operative

### Come creare

1. **Progetti** › **Nuovo progetto** › tipo **HMI**. Indicare la **Risoluzione del pannello** (da 320 x 240 a 7680 x 4320). Il tipo di progetto non può essere cambiato dopo.
2. L'editor ha tre schede a sinistra: **Elementi**, **Schermate** e **Dati**. A destra ci sono le opzioni dell'elemento selezionato.
3. Trascinare un elemento nella schermata e scegliere l'origine in **Valore da**: **Tag**, **Variabile locale**, **Dati di questa HMI** o **Campo dell'elemento** (dentro un layout di elenco).
4. **Salva** conserva la bozza. **Pubblica** la invia ai pannelli. Una modifica salvata e non pubblicata non appare all'operatore.
5. **Apri pannello** mostra l'HMI nel browser.

Il tag usato nella schermata deve essere monitorato. Un valore senza comunicazione appare attenuato, con un avviso giallo.

### Schermate e navigazione

- La schermata **principale** è dove si apre il pannello. Le altre sono in un albero dentro di essa.
- Una schermata può essere **comune**: appare dietro tutte le altre. Usarla per intestazione e menu.
- Aprire una schermata copre quella attuale; **Torna indietro** torna alla precedente; **Vai alla schermata principale** le chiude tutte.

### Pannello delle opzioni degli elementi

Con un elemento selezionato, il pannello a destra mostra l'origine del valore, le opzioni, il comando, le regole e la posizione. Le opzioni degli altri elementi sono nell'elenco "Elementi", alla fine di questa sezione. Il nome in grassetto all'inizio di ogni riga è il gruppo del pannello.

- Dove si sceglie l'origine (**Valore da**, **Righe da**, **Scrive in**, **Mostra lo stato di**, **Quando**), scegliendo **Tag** appare il pulsante **Scegli tag…**; scegliendo **Variabile locale** o **Dati di questa HMI**, appare il relativo elenco.
- Nel Selettore, ogni opzione ha **Valore**, **Testo** e un colore. In Andamento e in Grafico a colonne, ogni serie ha **Valore da**, **Testo**, **Unità** e un colore. Il pulsante **Aggiungi** ne crea un'altra.
- **Nessun colore** rende il colore trasparente. Le frecce **Sposta su** e **Sposta giù** cambiano l'ordine.

#### Regole e posizione (uguali in tutti gli elementi)

Il pulsante **Aggiungi regola** crea una regola. Il colore, il testo o la visibilità cambiano finché la condizione è vera.

- **Regole**: **Quando** (opzioni: La stessa dell'elemento | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa dell'elemento); **Condizione** (opzioni: > maggiore di | ≥ maggiore o uguale | < minore di | ≤ minore o uguale | = uguale a | ≠ diverso da | ∈ tra (intervallo) | ∉ fuori intervallo | = 1 vero (≠ 0) | = 0 falso (= 0) | ⊃ contiene il testo; predefinito: > maggiore di); **Valore** (predefinito: `0`); **Cambia** (opzioni: il colore | lo sfondo | il testo | se è visibile | se lampeggia | Abilitato; predefinito: il colore); colore (`#RRGGBB`) (predefinito: `#EF4444`)
- **Posizione e dimensioni**: **X**, **Y**, **W**, **H**
- Con **Condizione** = ∈ tra (intervallo) o ∉ fuori intervallo: appare **Limite superiore**
- Con **Condizione** = "= 1 vero (≠ 0)" o "= 0 falso (= 0)": scompare **Valore**
- Con **Cambia** = il testo: appare **Testo**; scompare il colore
- Con **Cambia** = se è visibile o se lampeggia o Abilitato: appare **Valore** (opzioni: Sì | No; predefinito: Sì); scompare il colore

#### Pannello dell'elemento "Valore"

- **Nome** (predefinito: `valore1`); **Valore da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno)
- **Aspetto**: **Unità**; **Decimali**; **Dimensione del testo** (predefinito: `28`); **Colore** (predefinito: `#E6E8EB`); **Allineamento del testo** (opzioni: Sinistra | Centro | Destra; predefinito: Centro); **Grassetto** (casella, selezionata per impostazione predefinita); **Sfondo** (predefinito: `#1C2129`); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)

#### Pannello dell'elemento "Pulsante"

- **Eventi › Clic**: **Azione** (opzioni: Scrivi un valore | Inverti (acceso/spento) | Solo mentre è premuto | Impulso | Somma al valore attuale | Esegui un'automazione | Aprire una finestra di dialogo; predefinito: Scrivi un valore); **Scrive in** (opzioni: Tag | Variabile locale); **Valore da scrivere** (predefinito: `1`); **Domanda prima di inviare (facoltativa)** (Es.: Avviare la linea?); **Chiedere prima utente e password** (opzioni: No | + Utente e password; predefinito: No)
- Con **Azione** = Inverti (acceso/spento): appare **Valore per accendere** (es.: `1`); **Valore per spegnere** (es.: `0`); scompare **Valore da scrivere**
- Con **Azione** = Solo mentre è premuto: appare **Valore premuto** (es.: `1`); **Valore al rilascio** (es.: `0`); scompare **Valore da scrivere**, **Domanda prima di inviare (facoltativa)**, **Chiedere prima utente e password**
- Con **Azione** = Impulso: appare **Valore dell'impulso** (es.: `1`); **Valore dopo** (es.: `0`); **Durata dell'impulso (ms)** (es.: `500`); scompare **Valore da scrivere**
- Con **Azione** = Somma al valore attuale: appare **Valore da sommare (negativo sottrae)** (predefinito: `1`); **Minimo**; **Massimo**; scompare **Valore da scrivere**
- Con **Azione** = Esegui un'automazione: appare **Automazione** (elenco: scegliere un elemento); **Valore inviato all'automazione (facoltativo)**; scompare **Scrive in**, **Valore da scrivere**
- Con **Azione** = Aprire una finestra di dialogo: appare **Finestra di dialogo** (opzioni: + Messaggio | + Tastierino numerico | + Tastiera completa | + Utente e password); scompare **Scrive in**, **Valore da scrivere**, **Domanda prima di inviare (facoltativa)**, **Chiedere prima utente e password**
- **Nome** (predefinito: `pulsante1`); **Mostra lo stato di** (opzioni: La stessa del comando | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa del comando)
- **Aspetto**: **Testo** (predefinito: `Pulsante`); **Testo da acceso**; **Dimensione del testo** (predefinito: `20`); **Colore** (predefinito: `#FFFFFF`); **Grassetto** (casella, selezionata per impostazione predefinita); **Sfondo** (predefinito: `#2563EB`); **Colore da acceso** (predefinito: `#15803D`); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `10`)

#### Pannello dell'elemento "Interruttore"

- **Nome** (predefinito: `interruttore1`)
- **Comando**: **Azione** (opzioni: Accendi e spegni | Esegui un'automazione; predefinito: Accendi e spegni); **Scrive in** (opzioni: Tag | Variabile locale); **Valore per accendere** (predefinito: `1`); **Valore per spegnere** (predefinito: `0`); **Domanda prima di inviare (facoltativa)** (Es.: Avviare la linea?); **Chiedere prima utente e password** (opzioni: No | + Utente e password; predefinito: No); **Mostra lo stato di** (opzioni: La stessa del comando | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa del comando)
- **Aspetto**: **Testo** (predefinito: `Interruttore`); **Dimensione del testo** (predefinito: `18`); **Colore** (predefinito: `#E6E8EB`); **Colore da acceso** (predefinito: `#22C55E`); **Colore da spento** (predefinito: `#4B5563`); **Sfondo** (predefinito: nessun colore); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)
- Con **Azione** = Esegui un'automazione: appare **Automazione** (elenco: scegliere un elemento); scompare **Scrive in**, **Valore per accendere**, **Valore per spegnere**

#### Pannello dell'elemento "Selettore"

- **Nome** (predefinito: `selettore1`)
- **Comando**: **Azione** (opzioni: Scrivi l'opzione scelta | Esegui un'automazione; predefinito: Scrivi l'opzione scelta); **Scrive in** (opzioni: Tag | Variabile locale); **Domanda prima di inviare (facoltativa)** (Es.: Avviare la linea?); **Chiedere prima utente e password** (opzioni: No | + Utente e password; predefinito: No); **Mostra lo stato di** (opzioni: La stessa del comando | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa del comando)
- **Opzioni**: **Valore** (predefinito: `1`); **Testo** (predefinito: `Opzione 1`); colore (`#RRGGBB`)
- **Aspetto**: **Orientamento** (opzioni: Orizzontale | Verticale; predefinito: Orizzontale); **Dimensione del testo** (predefinito: `16`); **Colore della schermata aperta** (predefinito: `#2563EB`); **Angoli arrotondati** (predefinito: `8`)
- Con **Azione** = Esegui un'automazione: appare **Automazione** (elenco: scegliere un elemento); scompare **Scrive in**

#### Pannello dell'elemento "Campo numerico"

- **Nome** (predefinito: `campoNumerico1`)
- **Comando**: **Azione** (opzioni: Scrivi il valore inserito | Esegui un'automazione; predefinito: Scrivi il valore inserito); **Scrive in** (opzioni: Tag | Variabile locale); **Minimo**; **Massimo**; **Domanda prima di inviare (facoltativa)** (Es.: Avviare la linea?); **Chiedere prima utente e password** (opzioni: No | + Utente e password; predefinito: No); **Mostra lo stato di** (opzioni: La stessa del comando | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa del comando)
- **Aspetto**: **Titolo**; **Unità**; **Decimali**; **Dimensione del testo** (predefinito: `20`); **Colore** (predefinito: `#E6E8EB`); **Sfondo** (predefinito: `#0B0D10`); **Bordo** (predefinito: `#4B5563`); **Angoli arrotondati** (predefinito: `8`)
- Con **Azione** = Esegui un'automazione: appare **Automazione** (elenco: scegliere un elemento); scompare **Scrive in**

#### Pannello dell'elemento "Icona"

- **Nome** (predefinito: `icona1`); **Valore da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno)
- **Automazioni (vale la prima che corrisponde)**: **Valore da** (opzioni: La stessa dell'elemento | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa dell'elemento); **Condizione** (opzioni: > maggiore di | ≥ maggiore o uguale | < minore di | ≤ minore o uguale | = uguale a | ≠ diverso da | ∈ tra (intervallo) | ∉ fuori intervallo | = 1 vero (≠ 0) | = 0 falso (= 0) | ⊃ contiene il testo; predefinito: = 1 vero (≠ 0)); **Effetto** (opzioni: Colore fisso | Lampeggia tra i colori | Gira; predefinito: Colore fisso); **Colore** (predefinito: `#22C55E`)
- **Aspetto**: **Titolo**; **Colore** (predefinito: `#E6E8EB`); **Rotazione (gradi)** (predefinito: `0`); **Sfondo** (predefinito: nessun colore); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)
- Con **Effetto** = Lampeggia tra i colori: appare **1º colore** (predefinito: `#22c55e`); **2º colore** (predefinito: `#10141a`); **3º colore (facoltativo)** (predefinito: `#10141a`); **Velocità** (opzioni: Lenta | Normale | Veloce; predefinito: Normale)

#### Pannello dell'elemento "Andamento"

- **Nome** (predefinito: `andamento1`)
- **Valori**: **Valore da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno); **Testo**; **Unità**; colore (`#RRGGBB`)
- **Aspetto**: **Titolo**; **Periodo mostrato (secondi)** (predefinito: `120`); **Minimo**; **Massimo**; **Unità**; **Decimali**; **Mostra legenda** (casella, selezionata per impostazione predefinita); **Sfondo** (predefinito: `#1C2129`); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)

#### Pannello dell'elemento "Grafico a colonne"

- **Nome** (predefinito: `graficoAColonne1`); **Righe da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno)
- **Valori**: **Valore da** (opzioni: La stessa dell'elemento | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa dell'elemento); **Testo**; **Unità**; colore (`#RRGGBB`)
- **Aspetto**: **Titolo**; **Unità**; **Decimali**; **Minimo**; **Massimo**; **Colonna del nome**; **Colonna del valore**; **Mostra il valore** (casella, selezionata per impostazione predefinita); **Sfondo** (predefinito: `#1C2129`); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)

#### Pannello dell'elemento "Tabella"

- **Nome** (predefinito: `tabella1`); **Righe da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno)
- **Aspetto**: **Titolo**; **Colonne (vuoto = tutte)** (es.: `name:Name, total:Total`); **Dimensione del testo** (predefinito: `14`); **Decimali**; **Colore** (predefinito: `#E6E8EB`); **Righe alternate** (casella, selezionata per impostazione predefinita); **Massimo di elementi** (predefinito: `100`); **Mostra a pagine** (casella, non selezionata per impostazione predefinita); **Sfondo** (predefinito: `#1C2129`); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)
- Con **Mostra a pagine** = selezionata: appare **Elementi per pagina** (predefinito: `10`); **Altezza dei pulsanti di pagina (px)** (predefinito: `44`)

#### Pannello dell'elemento "Elenco con layout personalizzato"

- **Eventi › Al tocco dell'elemento**: **Azione** (opzioni: Nessuno | Esegui un'automazione | Scrivi un valore | Aprire una finestra di dialogo; predefinito: Nessuno)
- Con **Azione** = Esegui un'automazione: appare **Automazione** (elenco: scegliere un elemento); **Valore inviato all'automazione (facoltativo)** (es.: `{id}`); **Domanda prima di inviare (facoltativa)** (Es.: Avviare la linea?); **Chiedere prima utente e password** (opzioni: No | + Utente e password; predefinito: No)
- Con **Azione** = Scrivi un valore: appare **Scrive in** (opzioni: Tag | Variabile locale); **Valore da scrivere** (predefinito: `1`); **Domanda prima di inviare (facoltativa)** (Es.: Avviare la linea?); **Chiedere prima utente e password** (opzioni: No | + Utente e password; predefinito: No)
- Con **Azione** = Aprire una finestra di dialogo: appare **Finestra di dialogo** (opzioni: + Messaggio | + Tastierino numerico | + Tastiera completa | + Utente e password)
- **Nome** (predefinito: `elencoConLayoutPersonalizzato1`); **Righe da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno)
- **Aspetto**: **Titolo**; **Layout dell'elemento** (elenco: scegliere un elemento); **Campo che identifica l'elemento**; **Orientamento** (opzioni: Verticale | Orizzontale; predefinito: Verticale); **Elementi affiancati** (predefinito: `1`); **Adatta gli elementi alla dimensione dell'elenco** (casella, selezionata per impostazione predefinita); **Spazio tra gli elementi** (predefinito: `8`); **Massimo di elementi** (predefinito: `200`); **Mostra a pagine** (casella, non selezionata per impostazione predefinita); **Testo quando l'elenco è vuoto** (predefinito: `Nessuna riga`); **Sfondo** (predefinito: nessun colore); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)
- Con **Mostra a pagine** = selezionata: appare **Elementi per pagina** (predefinito: `10`); **Altezza dei pulsanti di pagina (px)** (predefinito: `44`)

#### Pannello dell'elemento "Pulsante di navigazione"

- **Nome** (predefinito: `pulsanteDiNavigazione1`)
- **Aspetto**: **Testo** (predefinito: `Pulsante di navigazione`); **Azione** (opzioni: Apri una schermata | Apri una schermata come finestra | Torna indietro | Vai alla schermata principale | Chiudi la finestra; predefinito: Apri una schermata); **Schermata** (elenco: scegliere un elemento); **Dimensione del testo** (predefinito: `18`); **Colore** (predefinito: `#0B0D10`); **Grassetto** (casella, selezionata per impostazione predefinita); **Sfondo** (predefinito: `#FACC15`); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)

#### Pannello della schermata (niente di selezionato)

- **Nome** (predefinito: `Inizio`)
- **Sfondo** (predefinito: `#10141a`)
- **Schermata principale (il pannello si apre su di essa)** (casella, selezionata per impostazione predefinita)
- **Schermata comune, dietro a tutte le altre** (casella, non selezionata per impostazione predefinita)
- **Larghezza** (predefinito: `1920`)
- **Altezza** (predefinito: `1080`)
- Pulsanti: **Proprietà**, **Eventi**, **Nessun colore**, **DataHawk**, **Metallico**, **Linee**

### Regole

Nell'area **Regole** di un elemento: quando la condizione vale, cambia il colore, lo sfondo, il testo, se appare, se lampeggia o, in un comando, se è **Abilitato**. Se ne valgono più di una, vince l'ultima dell'elenco. Nell'elemento **Icona**, le automazioni funzionano al contrario: vale la **prima** che corrisponde. Mettere il guasto prima della marcia.

### Simboli industriali, nastri e tracciamento

I gruppi **Simboli industriali** (pompa, motore, valvola, robot, tubi...) e **Nastri e trasporto** (nastri, deviatore, elevatore, AGV...) hanno tre aspetti: **DataHawk** (predefinito), **Metallico** e **Linee**. L'**Aspetto** dell'intera HMI è nel pannello della schermata, senza nulla di selezionato; ogni simbolo può avere il suo. Una HMI creata prima della 1.0.24 appare con l'aspetto DataHawk dopo l'aggiornamento.

L'elemento **Tracciamento** mostra i prodotti che si muovono su un nastro. **Dov'è ogni prodotto** definisce da dove viene la posizione:

- **Dalla posizione misurata**: una lista con un campo di posizione, un tag con la sola posizione o un tag per prodotto. Il minimo e il massimo indicano il tratto mostrato dal nastro.
- **In coda, nell'ordine della lista**: la prima riga è il prodotto più vicino all'uscita; quando esce dalla lista, gli altri avanzano.
- **Da sensori lungo il nastro**: un tag per sensore, nell'ordine del movimento. Tra due sensori la posizione è stimata e il prodotto è semitrasparente. Un codice al posto di acceso/spento identifica il prodotto.

Per seguire il prodotto su più nastri, collegare la stessa lista a ciascuno, con l'intervallo di ciascuno (da 0 a 100, da 100 a 126). Il colore viene da un campo della lista, con un colore (`#22C55E`) o uno stato tradotto in **Colore di ogni stato** (`OK=#22C55E, NOK=#EF4444`). La forma del prodotto può essere un'icona o un'immagine fino a 1,4 MB, uguale per tutti i prodotti di quell'elemento. L'evento **Clic su una riga** porta il prodotto toccato all'automazione. Senza lettura, i prodotti scompaiono.

I pezzi che si toccano ricevono da soli una giunzione, come una flangia sui tubi o una piastra sui nastri. Nell'editor, nastri, tubi e pezzi che si montano si agganciano all'estremità più vicina quando si spostano, si allungano o si rilasciano dalla tavolozza. Tenere premuto **Alt** per spostare liberamente; con la griglia spenta, nulla si aggancia. Non c'è nulla da collegare o configurare.

#### Pannello dell'elemento "Tracciamento"

- **Nome** (predefinito: `tracciamento1`); **Righe da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno)
- **Prodotti con tag propria**: **Valore da** (opzioni: La stessa dell'elemento | Tag | Variabile locale | Dati di questa HMI; predefinito: La stessa dell'elemento); **Testo**; **Unità**; colore (`#RRGGBB`)
- **Aspetto**: **Titolo**; **Dov'è ogni prodotto** (opzioni: Dalla posizione misurata | In coda, nell'ordine della lista | Da sensori lungo il nastro; predefinito: Dalla posizione misurata); **Minimo** (predefinito: `0`); **Massimo** (predefinito: `100`); **Campo della posizione** (predefinito: `position`); **Campo che identifica l'elemento** (predefinito: `id`); **Colonna del nome** (predefinito: `id`); **Campo del colore o dello stato** (predefinito: `status`); **Colore di ogni stato** (predefinito: `OK=#22C55E, NOK=#EF4444`); **Tempo del movimento (ms, vuoto = automatico)**; **Percorso** (opzioni: Dritto | Curva di 90°; predefinito: Dritto); **Vista** (opzioni: Di lato | Dall'alto; predefinito: Dall'alto); **Direzione** (opzioni: Destra | Sinistra; predefinito: Destra); **Rotazione** (opzioni: 0° | 90° | 180° | 270°; predefinito: 0°); **Mostra il nastro** (casella, selezionata per impostazione predefinita); **Colore** (predefinito: `#22C55E`); **Forma** (opzioni: Scatola | Pallet | Balla o sacco | Pneumatico | Fusto | Bottiglia | Icona | Immagine; predefinito: Scatola); **Dimensione del prodotto** (predefinito: `56`); **Colore del prodotto** (predefinito: `#C08A52`); **Massimo di elementi** (predefinito: `100`)
- Con **Dov'è ogni prodotto** = In coda, nell'ordine della lista: appare **Posti sul nastro** (predefinito: `6`); scompare **Minimo**, **Massimo**, **Campo della posizione**
- Con **Dov'è ogni prodotto** = Da sensori lungo il nastro: appare **Rimuovi se non arriva al sensore successivo (secondi)** (predefinito: `10`); scompare **Righe da**, **Minimo**, **Massimo**, **Campo della posizione**, **Campo che identifica l'elemento**, **Colonna del nome**, **Campo del colore o dello stato**, **Colore di ogni stato**, **Massimo di elementi**
- Con **Percorso** = Curva di 90°: appare **Larghezza del nastro** (predefinito: `80`); scompare **Vista**
- Con **Mostra il nastro** = non selezionata: scompare **Colore**
- Con **Forma** = Immagine: appare **Immagine** (file)

#### Pannello dell'elemento "Motore" (gli altri simboli sono simili)

- **Nome** (predefinito: `motore1`); **Valore da** (opzioni: Nessuno | Tag | Variabile locale | Dati di questa HMI; predefinito: Nessuno)
- **Aspetto**: **Titolo**; **Colore da acceso** (predefinito: `#22C55E`); **Colore da spento** (predefinito: `#4B5563`); **Rotazione** (opzioni: 0° | 90° | 180° | 270°; predefinito: 0°); **Specchia** (casella, non selezionata per impostazione predefinita)

### Telecamera nella schermata

L'elemento **Telecamera** mostra dal vivo una telecamera già registrata in Dispositivi. Opzioni: la telecamera, il titolo, l'adattamento, lo sfondo, il bordo e **Massimo di immagini al secondo (vuoto = tutte)**. Chi è davanti al pannello vede la telecamera senza accedere: pubblicare l'HMI rende visibili solo le telecamere presenti nelle sue schermate. Senza una nuova immagine per 3 secondi, l'ultima resta attenuata, con il motivo in sovrimpressione.

- **Nome** (predefinito: `telecamera1`); **Telecamera** (elenco: scegliere un elemento)
- **Aspetto**: **Titolo**; **Adattamento** (opzioni: Immagine intera | Riempi, ritagliando | Estendi; predefinito: Immagine intera); **Massimo di immagini al secondo (vuoto = tutte)**; **Sfondo** (predefinito: `#0B0D10`); **Bordo** (predefinito: nessun colore); **Angoli arrotondati** (predefinito: `8`)

### Ancoraggio

Con un elemento selezionato, la scheda **Proprietà** ha **Aggancio** e **Ancoraggio**, come Dock e Anchor di Windows Forms. L'aggancio attacca l'elemento al bordo scelto e occupa tutto il lato; **Riempi** usa lo spazio che resta. Quello più indietro si aggancia per primo (**Porta in secondo piano**). L'ancoraggio non sposta l'elemento: su un monitor con altre proporzioni, l'elemento ancorato mantiene la distanza dai bordi selezionati; con due bordi opposti, si allunga. Senza ancoraggio, segue il centro.

### Eventi

Con un elemento selezionato, la scheda **Eventi** collega un'azione a ogni evento: **Clic**, **Doppio clic**, **Premere**, **Rilasciare** e **Valore modificato**. Ogni elemento mostra solo gli eventi che ha. Le azioni sono le stesse dei comandi (sezione seguente).

- Il comando del **Pulsante** e quello dell'elemento di **Elenco con layout personalizzato** si trovano anch'essi nella scheda **Eventi**.
- Il secondo clic di un doppio clic esegue solo **Doppio clic**; il primo esegue anche **Clic**.
- **Valore modificato** avviene dopo l'invio del valore inserito nel pannello. Una modifica che arriva dal PLC non conta.
- Se la connessione cade con il dito sullo schermo, **Rilasciare** può non avvenire. Per accendere qualcosa solo mentre è premuto, usare il pulsante con **Solo mentre è premuto**, che si spegne da solo.
- Altri eventi: **Pressione prolungata**, **Il mouse entra**, **Il mouse esce**, **Acceso**, **Spento**, **Inizio della digitazione**, **Fine della digitazione**, **Elenco aperto**, **Elenco chiuso**, **Clic su una riga** e **Doppio clic su un elemento**. Quelli di riga esistono in tabelle ed elenchi, e `{campo}` nel valore invia quel campo della riga.
- Con nulla di selezionato, la stessa scheda ha gli eventi della schermata: **Schermata aperta**, **Schermata in primo piano**, **Schermata non più in primo piano** e **Schermata chiusa**.
- Il **+** accanto a un evento crea in questo progetto un trigger di tipo **Su richiesta** con il nome dell'elemento e dell'evento (`pulsante1_Click`) e collega i due. Il **Nome** dell'elemento è in **Proprietà**.
- Il progetto HMI ha la scheda **Trigger**, con tutti i tipi di trigger. Valgono appena salvati; le schermate, solo dopo la pubblicazione.

### Dati

Scheda **Dati** › **Nuovi dati**. Alimenta tabelle, elenchi, grafici e valori:

| Tipo | Che cos'è |
|---|---|
| Blocco C# | Un blocco della libreria. Per una tabella, restituire un array di oggetti in un'uscita `json` |
| Tabella | Tabella o view del database locale |
| Query | Un `SELECT` nel database locale, sola lettura, fino a 10 s |
| Datasource | Procedure, tabella o view mappata in Origini dati, fino a 200 righe |

- **Aggiorna ogni (secondi)**: predefinito 5 s. Viene eseguito solo con qualche pannello aperto.
- La procedure viene eseguita a ogni intervallo: usare solo quelle che interrogano. Per scrivere, usare un pulsante che avvia un'automazione.
- Anche una variabile JSON con un elenco serve come righe.

#### Modulo "Nuovi dati"

Aprire: editor dell'HMI › scheda **Dati** › **Nuovi dati**.

- Scegliere: **Blocco C#** (predefinito), **Tabella**, **Query**, **Datasource**
- **Nome** (obbligatorio)
- **Blocco della libreria** (elenco: scegliere un elemento)
- **Aggiorna ogni (secondi)** (predefinito: `5`)
- Con **Tabella**: appare **Tabella o vista** (elenco: scegliere un elemento); **Ordina per** (opzioni: Nessuno); **Ordine** (opzioni: Crescente | Decrescente; predefinito: Crescente); **Massimo di righe** (predefinito: `100`); scompare **Blocco della libreria**, **Apri la libreria di codice**
- Con **Query**: appare **SQL (sola lettura)** (es.: `SELECT * FROM orders ORDER BY id DESC`); **Massimo di righe** (predefinito: `100`); scompare **Blocco della libreria**, **Apri la libreria di codice**
- Con **Datasource**: appare **Datasource** (elenco: scegliere un elemento); **Procedura, tabella o vista mappata** (elenco: scegliere un elemento); **Filtro (senza WHERE)** (es.: `status = 1`); **Ordina per** (es.: `id DESC`); **Massimo di righe** (predefinito: `100`); scompare **Blocco della libreria**, **Apri la libreria di codice**
- Scegliendo un elemento in **Blocco della libreria**: appare **un campo per ogni ingresso del blocco** (opzioni: Valore predefinito | Valore fisso | Tag | Variabile locale; predefinito: Valore predefinito)
- Pulsanti: **Apri la libreria di codice**, **Prova**, **Salva**

### Comandi

Gli elementi del gruppo Comandi scrivono in un tag o variabile, o avviano un'automazione.

- **Scrivi un valore**, **Inverti (acceso/spento)**, **Impulso** (da 50 ms a 60 s), **Somma al valore attuale**, **Scrivi il valore inserito** (con minimo e massimo), **Scrivi l'opzione scelta**, **Accendi e spegni**.
- **Solo mentre è premuto**: accende alla pressione e spegne al rilascio. Se il pannello si chiude o perde la rete, DataHawk spegne entro circa 2 secondi. Non è una funzione di sicurezza.
- **Esegui un'automazione**: scegliere un trigger di tipo **Su richiesta**. Il nodo Trigger riceve il valore, il pannello, la schermata, l'elemento e l'evento. Se l'automazione fallisce, il pannello mostra l'errore. Un nuovo tocco mentre è in esecuzione viene rifiutato.
- **Domanda prima di inviare (facoltativa)**: chiede conferma all'operatore.
- Bloccare nella schermata non basta: ciò che non deve accadere va impedito nel PLC.
- **Chiedere prima utente e password**: scegliere una finestra di dialogo di tipo **Utente e password**. Il server controlla la password insieme al comando e rifiuta ciò che arriva senza. Non vale in **Solo mentre è premuto**.
- **Comandi** (nel progetto) conserva il registro degli ultimi 90 giorni.

### Finestre di dialogo

Scheda **Dialoghi** dell'editor dell'HMI › **Nuova finestra di dialogo**. Tipi: **Messaggio**, **Tastierino numerico**, **Tastiera completa**, **Utente e password**. Le finestre sono del progetto, e più elementi possono aprire la stessa. Valgono dopo la pubblicazione.

- Per aprirne una: nel comando di un pulsante o nella scheda **Eventi**, scegliere **Aprire una finestra di dialogo**. Non vale in **Valore modificato**, **Acceso** e **Spento**.
- **Messaggio**: icona, titolo, testo e fino a 4 pulsanti. Ogni pulsante può eseguire un'azione e aprire una schermata. Un pulsante senza azione chiude solo il messaggio. `{value}` nel titolo o nel testo mostra il valore collegato alla finestra.
- Avviso che si apre da solo: nel messaggio, **Aprire quando una condizione diventa vera**. Appare su tutti i pannelli aperti di questa HMI, in qualsiasi schermata. Dopo la chiusura, riappare solo quando la condizione finisce e ricomincia. Perché un'automazione apra un messaggio, scrive in una variabile e la condizione guarda quella variabile. Non è un registro di allarmi: senza un pannello aperto, nessuno viene avvisato.
- **Utente e password**: **Chi può entrare** (**Qualsiasi utente di DataHawk**, **Solo amministratori** o **Utenti scelti**). Usa gli utenti di DataHawk. La password è verificata dal server e il pannello non resta con la sessione aperta: viene chiesta ogni volta. L'automazione riceve il nome in `user`. Chiedere la password per aprire una schermata protegge solo quella strada: ciò che non si può fare senza password richiede **Chiedere prima utente e password** nel comando stesso.
- Il campo numerico, il campo di testo e quello del lettore aprono già la propria tastiera: non hanno bisogno di una finestra.

### Elenco con layout personalizzato

Ripete un disegno per ogni riga dei dati.

1. Trascinare **Elenco con layout personalizzato** e scegliere **Righe da**.
2. **Nuovo layout** crea il disegno dell'elemento. In esso, usare **Campo dell'elemento** o `{campo}` nei testi.
3. Indicare il **Campo che identifica l'elemento** (esempio: `id`).
4. In **Al tocco dell'elemento**, scrivere un valore o avviare un'automazione. L'automazione riceve `item` (JSON, usare Leggi JSON) e `index` (inizia da 0).

Non entrano nel layout dell'elemento: Elenco con layout personalizzato, Elenco allarmi, Lettore di codici, Telecamera.

### Dove si apre l'HMI

- **Monitor del computer di DataHawk**: in Progetti, icona del monitor (**Monitor**). Scegliere l'HMI di ogni monitor, o **Tutti i monitor**, e salvare. Si apre da sola, a schermo intero, ogni volta che il computer si avvia. Con un ambiente desktop, configurare l'accesso automatico dell'utente nel sistema.
- **Un altro computer**: nella stessa schermata, **Usa i monitor di un altro computer** e **Scarica il programma di installazione**. Il codice vale 30 minuti e un solo uso.
- **Tablet o altro apparecchio con browser**: **Pannelli** › **Nuovo pannello** genera un link. Aprirlo una volta sull'apparecchio. Il link dà accesso ai comandi: non condividerlo.
- **Con un utente**: chi accede vede l'HMI; Admin comanda e Viewer guarda soltanto.

#### Finestra "Monitor"

Aprire: **Progetti** › icona **Monitor**.

- Pulsanti: **Usa i monitor di un altro computer**, **Salva**

#### Finestra "Pannelli"

Aprire: progetto HMI › **Pannelli** › **Nuovo pannello**.

- **Nome** (Es.: Pannello linea 1)
- **Inizia dalla schermata** (elenco: scegliere un elemento)
- Pulsanti: **Usa i monitor di un altro computer**, **Registra e crea link**, **Salva**

### Elementi

"Mostra" è ciò che l'elemento riceve in **Valore da** o **Righe da** (nei comandi, il campo è **Mostra lo stato di**).

#### Base

- **Testo**. Opzioni: Testo; Dimensione del testo; Colore; Allineamento del testo (Sinistra, Centro, Destra); Grassetto; Sfondo; Bordo; Angoli arrotondati.
- **Immagine**. Opzioni: Immagine; Adattamento (Immagine intera, Riempi, ritagliando, Estendi); Sfondo; Bordo; Angoli arrotondati.
- **Telecamera**. Opzioni: Titolo; Adattamento (Immagine intera, Riempi, ritagliando, Estendi); Massimo di immagini al secondo (vuoto = tutte); Sfondo; Bordo; Angoli arrotondati.
- **Icona**. Mostra: un valore. Elementi: automazioni di colore ed effetto. Opzioni: Icona; Titolo; Colore; Spessore; Rotazione (gradi); Sfondo; Bordo; Angoli arrotondati.
- **Data e ora**. Opzioni: Mostra (Data e ora, Data, Ora); Mostra i secondi; Dimensione del testo; Colore; Allineamento del testo (Sinistra, Centro, Destra); Grassetto; Sfondo; Bordo; Angoli arrotondati.
- **Riquadro**. Opzioni: Titolo; Dimensione del testo; Colore; Sfondo; Bordo; Angoli arrotondati.
- **Rettangolo**. Opzioni: Sfondo; Bordo; Angoli arrotondati.
- **Ellisse**. Opzioni: Sfondo; Bordo.
- **Linea**. Opzioni: Colore; Spessore; Tratteggiato.
- **Freccia**. Opzioni: Colore; Spessore; Direzione (Destra, Sinistra, Su, Giù); Tratteggiato.

#### Valori

- **Valore**. Mostra: un valore. Opzioni: Unità; Decimali; Dimensione del testo; Colore; Allineamento del testo (Sinistra, Centro, Destra); Grassetto; Sfondo; Bordo; Angoli arrotondati.
- **Scheda indicatore**. Mostra: un valore. Opzioni: Titolo; Unità; Decimali; Colore; Mostra andamento recente; Periodo mostrato (secondi); Sfondo; Bordo; Angoli arrotondati.
- **Display digitale**. Mostra: un valore. Opzioni: Decimali; Unità; Colore; Sfondo; Bordo; Angoli arrotondati.
- **Bilancia**. Mostra: un valore. Elementi: valori (uno per serie). Opzioni: Titolo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra; Testo sotto l'intervallo; Testo entro l'intervallo; Testo sopra l'intervallo; Sfondo; Bordo; Angoli arrotondati.
- **Testo per stato**. Mostra: un valore. Elementi: stati. Opzioni: Dimensione del testo; Colore; Grassetto; Sfondo; Bordo; Angoli arrotondati.

#### Indicatori

- **Lampada**. Mostra: un valore acceso/spento. Opzioni: Titolo; Colore da acceso; Colore da spento; Forma (Rotonda, Quadrata).
- **Acceso/spento**. Mostra: un valore acceso/spento. Opzioni: Colore da acceso; Colore da spento; Testo da acceso; Testo da spento.
- **Colonna luminosa**. Mostra: un valore. Elementi: luci. Opzioni: Titolo.
- **Barra di avanzamento**. Mostra: un valore. Opzioni: Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra; Mostra il valore; Angoli arrotondati.
- **Anello di avanzamento**. Mostra: un valore. Opzioni: Titolo; Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra; Spessore.
- **Livello verticale**. Mostra: un valore. Opzioni: Titolo; Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra; Mostra il valore.

#### Strumenti

- **Indicatore semicircolare**. Mostra: un valore. Opzioni: Titolo; Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra.
- **Quadrante a lancetta**. Mostra: un valore. Opzioni: Titolo; Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra; Divisioni della scala.
- **Termometro**. Mostra: un valore. Opzioni: Titolo; Minimo; Massimo; Unità; Decimali; Colore; Mostra il valore.
- **Scala con fasce**. Mostra: un valore. Opzioni: Titolo; Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra.

#### Grafici

- **Andamento**. Elementi: valori (uno per serie). Opzioni: Titolo; Periodo mostrato (secondi); Minimo; Massimo; Unità; Decimali; Mostra legenda; Sfondo; Bordo; Angoli arrotondati.
- **Grafico a colonne**. Mostra: un elenco di righe (facoltativo). Elementi: valori (uno per serie). Opzioni: Titolo; Unità; Decimali; Minimo; Massimo; Colonna del nome; Colonna del valore; Mostra il valore; Sfondo; Bordo; Angoli arrotondati.
- **Grafico a barre**. Mostra: un elenco di righe (facoltativo). Elementi: valori (uno per serie). Opzioni: Titolo; Unità; Decimali; Massimo; Colonna del nome; Colonna del valore; Sfondo; Bordo; Angoli arrotondati.
- **Grafico ad anello**. Mostra: un elenco di righe (facoltativo). Elementi: valori (uno per serie). Opzioni: Titolo; Unità; Decimali; Colonna del nome; Colonna del valore; Mostra legenda; Sfondo; Bordo; Angoli arrotondati.

#### Elenchi e tabelle

- **Tabella**. Mostra: un elenco di righe. Opzioni: Titolo; Colonne (vuoto = tutte); Dimensione del testo; Decimali; Colore; Righe alternate; Massimo di elementi; Mostra a pagine; Elementi per pagina; Altezza dei pulsanti di pagina (px); Sfondo; Bordo; Angoli arrotondati.
- **Elenco**. Mostra: un elenco di righe. Opzioni: Titolo; Colonna del nome; Colonna della seconda riga; Colonna del valore; Unità; Decimali; Dimensione del testo; Colore; Massimo di elementi; Mostra a pagine; Elementi per pagina; Altezza dei pulsanti di pagina (px); Sfondo; Bordo; Angoli arrotondati.
- **Elenco con layout personalizzato**. Mostra: un elenco di righe. Al tocco dell'elemento: Esegui un'automazione, Scrivi un valore, Aprire una finestra di dialogo. Opzioni: Titolo; Layout dell'elemento; Campo che identifica l'elemento; Orientamento (Verticale, Orizzontale); Elementi affiancati; Adatta gli elementi alla dimensione dell'elenco; Spazio tra gli elementi; Massimo di elementi; Mostra a pagine; Elementi per pagina; Altezza dei pulsanti di pagina (px); Testo quando l'elenco è vuoto; Sfondo; Bordo; Angoli arrotondati.
- **Elenco di valori**. Elementi: valori (uno per serie). Opzioni: Titolo; Decimali; Dimensione del testo; Colore; Massimo di elementi; Mostra a pagine; Elementi per pagina; Altezza dei pulsanti di pagina (px); Sfondo; Bordo; Angoli arrotondati.
- **Elenco di stati**. Elementi: valori (uno per serie). Opzioni: Titolo; Colore da acceso; Colore da spento; Dimensione del testo; Colore; Massimo di elementi; Mostra a pagine; Elementi per pagina; Altezza dei pulsanti di pagina (px); Sfondo; Bordo; Angoli arrotondati.
- **Elenco allarmi**. Elementi: allarmi. Opzioni: Titolo; Dimensione del testo; Testo senza allarmi; Lampeggia finché attivo; Massimo di elementi; Mostra a pagine; Elementi per pagina; Altezza dei pulsanti di pagina (px); Sfondo; Bordo; Angoli arrotondati.

#### Simboli industriali

- **Serbatoio**. Mostra: un valore. Opzioni: Titolo; Aspetto; Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra; Mostra il valore.
- **Silo**. Mostra: un valore. Opzioni: Titolo; Aspetto; Minimo; Massimo; Unità; Decimali; Colore; Avviso sotto; Avviso sopra; Mostra il valore.
- **Tramoggia**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Pompa**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Motore**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Valvola**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Ventilatore**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Miscelatore**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Riscaldatore**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Cilindro**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Tubazione**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Direzione (Destra, Sinistra, Su, Giù).
- **Curva di tubo**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Spessore; Inverti il senso; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Raccordo a T**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Spessore; Inverti il senso; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Sensore**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Robot**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Macchina**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Quadro elettrico**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Barriera di protezione**. Opzioni: Titolo; Aspetto; Colore; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Struttura**. Opzioni: Titolo; Aspetto; Tipo (Profilo, Traliccio, Trave a I); Colore; Rotazione (0°, 90°, 180°, 270°); Specchia.

#### Nastri e trasporto

- **Tracciamento**. Mostra: un elenco di righe (facoltativo). Elementi: valori (uno per serie). Opzioni: Titolo; Aspetto; Dov'è ogni prodotto (Dalla posizione misurata, In coda, nell'ordine della lista, Da sensori lungo il nastro); Minimo; Massimo; Posti sul nastro; Rimuovi se non arriva al sensore successivo (secondi); Campo della posizione; Campo che identifica l'elemento; Colonna del nome; Campo del colore o dello stato; Colore di ogni stato; Tempo del movimento (ms, vuoto = automatico); Percorso (Dritto, Curva di 90°); Vista (Di lato, Dall'alto); Larghezza del nastro; Direzione (Destra, Sinistra); Rotazione (0°, 90°, 180°, 270°); Mostra il nastro; Colore; Forma (Scatola, Pallet, Balla o sacco, Pneumatico, Fusto, Bottiglia, Icona, Immagine); Icona; Immagine; Dimensione del prodotto; Colore del prodotto; Massimo di elementi.
- **Nastro trasportatore**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Vista (Di lato, Dall'alto); Direzione (Destra, Sinistra); Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°).
- **Rulliera**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Direzione (Destra, Sinistra); Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°).
- **Curva del nastro**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Larghezza del nastro; Inverti il senso; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Nastro inclinato**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Inverti il senso; Colore da acceso; Colore da spento; Specchia.
- **Deviatore**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Tavola girevole**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Elevatore**. Mostra: un valore. Opzioni: Titolo; Aspetto; Minimo; Massimo; Mostra il carico; Colore da acceso; Colore.
- **Coclea**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Direzione (Destra, Sinistra); Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°).
- **Scivolo**. Opzioni: Titolo; Aspetto; Colore; Specchia.
- **Fermo**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Portale di lettura**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento.
- **AGV**. Mostra: un valore acceso/spento. Opzioni: Titolo; Aspetto; Colore da acceso; Colore da spento; Rotazione (0°, 90°, 180°, 270°); Specchia.
- **Prodotto**. Opzioni: Titolo; Aspetto; Forma (Scatola, Pallet, Balla o sacco, Pneumatico, Fusto, Bottiglia, Icona, Immagine); Icona; Immagine; Colore; Rotazione (0°, 90°, 180°, 270°); Specchia.

#### Comandi

- **Pulsante**. Mostra: un valore acceso/spento (facoltativo). Comando: Scrivi un valore, Inverti (acceso/spento), Solo mentre è premuto, Impulso, Somma al valore attuale, Esegui un'automazione, Aprire una finestra di dialogo. Opzioni: Testo; Testo da acceso; Dimensione del testo; Colore; Grassetto; Sfondo; Colore da acceso; Bordo; Angoli arrotondati.
- **Interruttore**. Mostra: un valore acceso/spento (facoltativo). Comando: Accendi e spegni, Esegui un'automazione. Opzioni: Testo; Dimensione del testo; Colore; Colore da acceso; Colore da spento; Sfondo; Bordo; Angoli arrotondati.
- **Avvia e arresta**. Mostra: un valore acceso/spento (facoltativo). Comando: Accendi e spegni, Esegui un'automazione. Opzioni: Testo da acceso; Testo da spento; Dimensione del testo; Colore da acceso; Colore da spento; Angoli arrotondati.
- **Selettore**. Mostra: un valore (facoltativo). Elementi: opzioni. Comando: Scrivi l'opzione scelta, Esegui un'automazione. Opzioni: Orientamento (Orizzontale, Verticale); Dimensione del testo; Colore della schermata aperta; Angoli arrotondati.
- **Elenco di opzioni**. Mostra: un valore (facoltativo). Elementi: opzioni. Comando: Scrivi l'opzione scelta, Esegui un'automazione. Opzioni: Titolo; Dimensione del testo; Colore; Sfondo; Bordo; Angoli arrotondati.
- **Campo numerico**. Mostra: un valore (facoltativo). Comando: Scrivi il valore inserito, Esegui un'automazione. Opzioni: Titolo; Unità; Decimali; Dimensione del testo; Colore; Sfondo; Bordo; Angoli arrotondati.
- **Più e meno**. Mostra: un valore (facoltativo). Comando: Somma al valore attuale. Opzioni: Unità; Decimali; Dimensione del testo; Colore; Colore della schermata aperta; Sfondo; Bordo; Angoli arrotondati.
- **Cursore**. Mostra: un valore (facoltativo). Comando: Scrivi il valore inserito, Esegui un'automazione. Opzioni: Titolo; Unità; Decimali; Passo; Colore; Mostra il valore; Sfondo; Bordo; Angoli arrotondati.
- **Campo di testo**. Mostra: un valore (facoltativo). Comando: Scrivi il valore inserito, Esegui un'automazione. Opzioni: Titolo; Testo se vuoto; Dimensione del testo; Colore; Sfondo; Bordo; Angoli arrotondati.
- **Lettore di codici**. Mostra: un valore (facoltativo). Comando: Scrivi il valore inserito, Esegui un'automazione. Opzioni: Titolo; Testo se vuoto; Dimensione del testo; Colore; Sfondo; Bordo; Angoli arrotondati.

#### Navigazione

- **Pulsante di navigazione**. Opzioni: Testo; Azione (Apri una schermata, Apri una schermata come finestra, Torna indietro, Vai alla schermata principale, Chiudi la finestra); Schermata; Dimensione del testo; Colore; Grassetto; Sfondo; Bordo; Angoli arrotondati.
- **Barra di navigazione**. Opzioni: Mostra il nome della schermata aperta; Dimensione del testo; Colore; Sfondo; Bordo; Angoli arrotondati.
- **Menu delle schermate**. Opzioni: Orientamento (Orizzontale, Verticale); Nascondi schermate (nomi, separati da virgole); Dimensione del testo; Colore; Colore della schermata aperta; Sfondo; Bordo; Angoli arrotondati.

Il grafico **Andamento** parte vuoto quando si apre la schermata: non recupera lo storico precedente. Per lo storico, scrivere nel database locale e usare Grafico a colonne o Tabella con dati di tipo Query.

Limiti: 100 schermate, 500 elementi per schermata, 50 layout, 50 dati, 100 finestre di dialogo, immagini fino a 1,4 MB e 20 MB per progetto.

## 11. Database

### Database locale

SQLite dentro DataHawk, senza installare nulla. Serve per registrazioni, ricette, lotti e code.

- Creare una tabella nella schermata o nella **Console SQL** (solo Admin). Più comandi separati da `;`.
- Esempio di tabella con data automatica:

```sql
CREATE TABLE produzione (
  id INTEGER PRIMARY KEY,
  creato_il TEXT DEFAULT (datetime('now','localtime')),
  linea INTEGER,
  quantita REAL
);
```

- Usare la sintassi di SQLite: `datetime('now','localtime')`, `LIMIT 10`, `||` per concatenare. Non esistono `GETDATE()` e `TOP`.
- Esporta e importa CSV, e scarica il file `.db`.
- Ha un backup proprio, separato dal backup della configurazione: Impostazioni › **Generale** › pannello **Backup e ripristino** › **Backup del database locale** (sezione 14). Si può anche scaricare solo il file con **Scarica database (.db)**.
- Non cancella da solo le registrazioni vecchie. Creare un trigger pianificato con Esegui SQL (database locale): `DELETE FROM produzione WHERE creato_il < datetime('now','localtime','-90 days')`.

#### Modulo "Nuova tabella"

Aprire: **Database locale** › **Nuova tabella**. Ogni riga della griglia è una colonna della tabella, con nome, tipo, **PK** (chiave primaria), **Auto** (incremento automatico), **Obbl.**, **Univoca** e valore predefinito. La finestra si apre già con la colonna `id` e una seconda riga vuota: darle un nome o fare clic su **Rimuovi colonna**, altrimenti la tabella non viene creata. **Colonna** aggiunge un'altra riga.

- **Nome della tabella** (obbligatorio; es.: letture, ricette, lotti)
- **Nome della colonna** (predefinito: `id`)
- **Tipo** (opzioni: (qualsiasi) | INTEGER | REAL | TEXT | NUMERIC | BOOLEAN | DATETIME | BLOB; predefinito: INTEGER)
- **PK** (casella, selezionata per impostazione predefinita)
- **Auto** (casella, selezionata per impostazione predefinita)
- **Obbl.** (casella, non selezionata per impostazione predefinita)
- **Univoca** (casella, non selezionata per impostazione predefinita)
- **Valore predefinito** (es.: `predefinito`)
- **WITHOUT ROWID (tabella organizzata per chiave primaria)** (casella, non selezionata per impostazione predefinita)
- Pulsanti: **Colonna**, **Riferimento a un'altra tabella (chiave esterna)**, **Sposta su**, **Sposta giù**, **Rimuovi colonna**, **Crea tabella**

#### Finestra "Importa CSV"

Aprire: **Database locale** › tabella › icona **Importa CSV**.

Scegliere il file `.csv` o `.txt` e fare clic su **Importa**. La prima riga del file contiene i nomi delle colonne; il separatore (`;`, virgola o tabulazione) viene rilevato. Le righe si aggiungono a quelle già presenti.

### Origini dati

SQL Server, MySQL/MariaDB, PostgreSQL (anche su Azure e AWS) e Microsoft Access (solo su Windows, con Access Database Engine x64).

1. **Origini dati** › **Aggiungi database** › compilare il modulo › **Prova connessione** › **Aggiungi**.
2. Nel pannello **Oggetti del database**, aprire la tabella, view o procedure.
3. Selezionare le colonne o i parametri e usare **Mappa selezionate**. Solo ciò che è stato mappato appare nelle automazioni.

- **Interroga dati** mostra le righe senza scrivere. **Prova esecuzione** esegue davvero la procedure.
- È cambiata la struttura nel database? Usare **Aggiorna mappatura degli oggetti**.
- La mappatura non legge nulla in ciclo. La lettura avviene nei blocchi delle automazioni e nei dati dell'HMI.
- Non esiste un blocco per scrivere SQL libero in un'origine dati. Per UPDATE o DELETE in un database esterno, creare in esso una procedure e chiamarla con il blocco Procedure.

#### Modulo "Nuova origine dati"

Aprire: **Origini dati** › **Aggiungi database** (o l'icona di creazione, in cima all'elenco).

Il primo **Database** è il tipo di server; il secondo è il nome del database. **Tipo** è la forma di autenticazione.

- **Nome** (obbligatorio; es.: `ERP Produzione`)
- **Database** (opzioni: SQL Server | MySQL | PostgreSQL | Microsoft Access (solo su Windows, con il driver installato); predefinito: SQL Server)
- **Server (host o IP)** (es.: `192.168.0.20`)
- **Istanza** (facoltativo)
- **Porta** (es.: `1433`)
- **Database** (es.: `Produzione`)
- **Tipo** (opzioni: Utente e password | Windows (account del servizio) | Entra ID · entità servizio | Entra ID · identità gestita | AWS IAM (RDS); predefinito: Utente e password)
- **Nome utente**
- **Password** (password)
- **Cifra connessione** (casella, selezionata per impostazione predefinita)
- **Considera attendibile il certificato del server (senza convalida)** (casella, non selezionata per impostazione predefinita)
- **Timeout di connessione (ms)** (predefinito: `5000`)
- **Timeout del comando (s)** (predefinito: `10`)
- **Tentativi di riconnessione** (predefinito: `3`)
- Con **Database** = MySQL: appare **Porta** (es.: `3306`); scompare **Istanza**
- Con **Database** = PostgreSQL: appare **Porta** (es.: `5432`); scompare **Istanza**
- Con **Tipo** = Windows (account del servizio): scompare **Nome utente**, **Password**
- Con **Tipo** = Entra ID · entità servizio: appare **Segreto del client (client secret)** (password); **ID del tenant** (es.: `00000000-0000-0000-0000-000000000000`); **ID dell'applicazione (client ID)** (es.: `00000000-0000-0000-0000-000000000000`); scompare **Nome utente**, **Password**
- Con **Tipo** = Entra ID · identità gestita: appare **ID dell'applicazione (client ID)** (facoltativo (identità assegnata dall'utente)); scompare **Nome utente**, **Password**
- Pulsanti: **Prova connessione**, **Aggiungi**

### Database storico

Controller › Servizi › Database storico. Esiste solo in un Gateway Controller e richiede SQL Server 2016 SP1 o più recente (va bene Express). Conserva letture, eventi e avvisi per macchina. Le macchine e le metriche si registrano in un'istanza **Analytics**. Le automazioni scrivono con **Registra letture**, **Registra evento** e **Registra allarme**, che appaiono nella tavolozza solo quando il servizio è disponibile. Se il database cade, le registrazioni attendono in una coda.

## 12. Servizi

### API (REST e SOAP)

**Servizi › API**. Registrare la connessione (URL di base, autenticazione, intestazioni) e gli **endpoint** (metodo, percorso e modello del corpo). Ogni `{parametro}` nel percorso o nel corpo diventa un ingresso del blocco Chiama API.

- Autenticazione: token Bearer, utente e password, chiave API in un'intestazione; in SOAP, anche WS-Security.
- Nel modello del corpo, `{parametro}` fuori dalle virgolette entra come valore JSON e dentro le virgolette entra come testo: `{"linea": "{linea}", "peso": {peso}}`.
- Scegliere campi della risposta da far uscire su porte proprie.
- In SOAP, **Importa dal WSDL** crea le operazioni. La risposta arriva come JSON.
- **Prova** invia davvero. Risposta fino a 2 MB.
- DataHawk chiama le API, ma non è un server per ricevere chiamate da altri sistemi nelle automazioni (non c'è webhook). Per ricevere dati, usare MQTT, server TCP, database o file.

#### Modulo "Nuova API REST"

Aprire: **Servizi** › **API** › **Nuova API** › **REST** › **Continua**. Senza nessuna API registrata, la schermata mostra direttamente il pulsante **+ API REST**.

- **Nome** (obbligatorio; es.: `Telemetria Esempio`)
- **URL base** (obbligatorio; es.: `https://api.telemetria-esempio.com`)
- **Tipo** (opzioni: senza autenticazione | Bearer token | utente e password (HTTP Basic) | chiave API; predefinito: Bearer token)
- **Token / password / chiave** (password)
- **Intestazioni fisse (una per riga, Nome: valore)** (es.: `accept: application/json`)
- **Timeout (ms)** (predefinito: `15000`)
- **Accetta certificato TLS non valido** (casella, non selezionata per impostazione predefinita)
- Con **Tipo** = senza autenticazione: scompare **Token / password / chiave**
- Con **Tipo** = utente e password (HTTP Basic): appare **Nome utente**
- Con **Tipo** = chiave API: appare **Intestazione della chiave** (predefinito: `X-API-Key`)
- Pulsanti: **Salva**

#### Modulo "Nuovo servizio SOAP"

Aprire: **Servizi** › **API** › **Nuova API** › **SOAP** › **Continua**. Senza nessuna API registrata, la schermata mostra direttamente il pulsante **+ Servizio SOAP**.

- **Nome** (obbligatorio; es.: `ERP Magazzino`)
- **Indirizzo del servizio (endpoint SOAP)** (obbligatorio; es.: `https://erp.esempio.com/Magazzino.svc`)
- **Versione** (opzioni: SOAP 1.1 | SOAP 1.2; predefinito: SOAP 1.1)
- **WSDL (facoltativo)** (es.: `indirizzo del servizio + ?wsdl`)
- **Tipo** (opzioni: senza autenticazione | utente e password (HTTP Basic) | WS-Security (utente e password nella busta) | Bearer token | chiave API; predefinito: senza autenticazione)
- **Intestazioni fisse (una per riga, Nome: valore)** (es.: `X-Plant: North`)
- **Timeout (ms)** (predefinito: `30000`)
- **Accetta certificato TLS non valido** (casella, non selezionata per impostazione predefinita)
- Con **Tipo** = utente e password (HTTP Basic) o WS-Security (utente e password nella busta): appare **Nome utente**; **Token / password / chiave** (password)
- Con **Tipo** = Bearer token: appare **Token / password / chiave** (password)
- Con **Tipo** = chiave API: appare **Intestazione della chiave** (predefinito: `X-API-Key`); **Token / password / chiave** (password)
- Pulsanti: **Salva**

#### Modulo "Nuovo endpoint"

Aprire: **Servizi** › **API** › API › **Endpoint**.

- **Nome** (obbligatorio; es.: `Aggiungi letture`)
- **Metodo** (opzioni: GET | POST | PUT | PATCH | DELETE; predefinito: POST)
- **Percorso (relativo all'URL base; accetta {param})** (obbligatorio; predefinito: `/`)
- **Descrizione** (facoltativo)
- **Tipo del corpo** (opzioni: nessuno (JSON libero))
- **Modello del corpo (usato quando l'ingresso corpo del blocco non è collegato)** (es.: `{"records": [{"metricId": {metric}, "timestamp": {time}, "value": {value}}]}`)
- Con **Metodo** = GET: scompare **Tipo del corpo**, **Usa l'esempio del tipo come modello**, **Modello del corpo (usato quando l'ingresso corpo del blocco non è collegato)**
- Pulsanti: **Usa l'esempio del tipo come modello**, **Salva**

### Cartelle condivise

SMB (Windows, Samba, NAS), FTP/FTPS o una cartella del server stesso. Registrare le **Credenziali** e poi la cartella. I blocchi copiano e spostano file tra di esse. Non esiste un blocco per leggere o scrivere il contenuto di un file: serve un blocco C#.

#### Modulo "Mappa cartella condivisa"

Aprire: **Servizi** › **Cartelle condivise** › **Mappa cartella**.

- Scegliere: **SMB** (predefinito): SMB 3.1.1 (Windows, Samba, NAS); **FTP**: FTP / FTPS; **Local**: Cartella di questo server
- **Nome** (obbligatorio; es.: `NAS spedizioni`)
- **Server (nome o IP)** (es.: `192.168.0.20 o nas01`)
- **Porta** (es.: `445`)
- **Condivisione** (es.: `dati`)
- **Cartella di base (facoltativa)** (predefinito: `/`)
- **Credenziale** (opzioni: Nessuna (anonimo su FTP; account del servizio su SMB di Windows))
- **Versione minima di SMB** (opzioni: SMB 3.1.1 (consigliato) | SMB 3.0 o superiore | SMB 2.0 o superiore (dispositivi vecchi); predefinito: SMB 3.1.1 (consigliato))
- **Richiedi crittografia SMB 3 (AES)** (casella, non selezionata per impostazione predefinita)
- **Timeout (s)** (predefinito: `15`)
- **Descrizione (facoltativa)**
- Con **FTP**: appare **Porta** (es.: `21`); **Crittografia** (opzioni: Senza crittografia (FTP) | TLS esplicito (FTPES, porta 21) | TLS implicito (FTPS, porta 990); predefinito: Senza crittografia (FTP)); **Modalità passiva** (casella, selezionata per impostazione predefinita); **Accetta certificato non valido** (casella, non selezionata per impostazione predefinita); scompare **Condivisione**, **Versione minima di SMB**, **Richiedi crittografia SMB 3 (AES)**
- Con **Local**: appare **Percorso sul server di DataHawk** (es.: `/var/datahawk/file o D:\File`); scompare **Server (nome o IP)**, **Porta**, **Condivisione**, **Cartella di base (facoltativa)**, **Credenziale**, **Versione minima di SMB**, **Richiedi crittografia SMB 3 (AES)**
- Pulsanti: **Prova connessione**, **Salva**

#### Modulo "Nuova credenziale"

Aprire: **Servizi** › **Cartelle condivise** › icona **Nuova credenziale (utente e password riutilizzabili)**.

- **Nome** (obbligatorio; es.: `Utente di produzione`)
- **Nome utente** (obbligatorio; es.: `operatore o AZIENDA\operatore`)
- **Dominio / gruppo di lavoro (SMB, facoltativo)** (es.: `AZIENDA`)
- **Password** (password)
- **Descrizione (facoltativa)**
- Pulsanti: **Salva**

### Stampa

- **Etichette (ZPL)**: stampanti Zebra e compatibili, via rete (porta 9100) o tramite un dispositivo seriale. Importare un `.prn` o `.zpl` da ZebraDesigner, BarTender o NiceLabel e sostituire i testi con `{campo}`.
- **Report (A4)**: testo con marcature semplici, inviato in PDF a una stampante IPP. Titoli `#`, tabelle `|`, `**grassetto**`, `{campo}`, elenchi `{#elementi}` ... `{/elementi}`.
- Ogni campo diventa un ingresso del blocco. Un elenco riceve un array JSON, come `records` di Interroga database locale.

#### Modulo "Nuova stampante"

Aprire: **Servizi** › **Stampa** › **Nuova stampante**.

- Scegliere: **Etichette (ZPL)** (predefinito); **Stampante normale (IPP)**
- **Nome** (obbligatorio; es.: `Zebra spedizioni`)
- **Connessione** (opzioni: Rete (TCP, porta 9100) | Dispositivo registrato (seriale/USB-COM, socket); predefinito: Rete (TCP, porta 9100))
- **IP o nome[:porta]** (es.: `192.168.0.60 o 192.168.0.60:9100`)
- **Risoluzione** (opzioni: 203 dpi (8 punti/mm) | 300 dpi (12 punti/mm) | 600 dpi (24 punti/mm); predefinito: 203 dpi (8 punti/mm))
- **Accenti in UTF-8: inserisci ^CI28 quando il layout non sceglie la codifica** (casella, selezionata per impostazione predefinita)
- **Timeout (s)** (predefinito: `10`)
- **Tentativi per lavoro** (predefinito: `3`)
- **Intervallo tra i tentativi (s)** (predefinito: `5`)
- **Descrizione**
- **Attiva (riceve lavori)** (casella, selezionata per impostazione predefinita)
- Con **Stampante normale (IPP)**: appare **Indirizzo IPP** (es.: `ipp://192.168.0.50/ipp/print o ipp://server:631/printers/coda`); **Carta** (opzioni: A4 (210 × 297 mm) | A5 (148 × 210 mm) | Lettera (Letter) | Legal | Predefinito della stampante; predefinito: A4 (210 × 297 mm)); **Fronte/retro** (opzioni: Predefinito | Solo fronte | Fronte/retro (lato lungo) | Fronte/retro (lato corto); predefinito: Predefinito); **Colore** (opzioni: Predefinito | Bianco e nero | A colori; predefinito: Predefinito); **Utente (facoltativo)** (es.: `DataHawk`); **Accetta certificato autofirmato (ipps://)** (casella, selezionata per impostazione predefinita); scompare **Connessione**, **IP o nome[:porta]**, **Risoluzione**, **Accenti in UTF-8: inserisci ^CI28 quando il layout non sceglie la codifica**
- Con **Connessione** = Dispositivo registrato (seriale/USB-COM, socket): appare **Dispositivo** (elenco: scegliere un elemento); scompare **IP o nome[:porta]**
- Pulsanti: **Prova connessione**, **Salva**

#### Finestra "Limiti della coda" di stampa

Aprire: **Servizi** › **Stampa** › **Coda di stampa** › **Limiti della coda** (solo owner).

- **Massimo di lavori in attesa** (obbligatorio; predefinito: `1000`)
- **Massimo di memoria (MB)** (obbligatorio; predefinito: `200`)
- Pulsanti: **Salva**

#### Editor dell'etichetta

Aprire: **Servizi** › **Stampa** › **Nuova etichetta**, dare un **Nome** e fare clic su **Crea**.

- **Larghezza mm** (predefinito: `100`)
- **Altezza mm** (predefinito: `50`)
- **Risoluzione della stampante** (opzioni: 203 dpi | 300 dpi | 600 dpi; predefinito: 203 dpi)
- **Stampante predefinita del layout** (opzioni: Stampante predefinita…)
- **Esempi** (casella, selezionata per impostazione predefinita)
- **Zoom** (opzioni: Adatta | Dimensione reale | 2× | 1 punto = 1 px; predefinito: Adatta)
- Pulsanti: **Importa**, **Stampa…**, **Salva**, **Altre opzioni**, **Testo**, **Campo**, **Codice**, **QR**, **Riquadro**, **Linea**, **Immagine**

#### Editor del report

Aprire: **Servizi** › **Stampa** › **Nuovo report**, dare un **Nome** e fare clic su **Crea**.

- **Margine mm** (predefinito: `15`)
- **Carattere** (predefinito: `10`)
- **N. di pagina** (casella, selezionata per impostazione predefinita)
- **Esempi** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Stampa…**, **Salva**, **Altre opzioni**, **Titolo**, **Grassetto**, **Campo**, **Tabella**, **Elenco di elementi**, **Linea**, **Nuova pagina**

### Email

Controller › Servizi › Email. Account SMTP: relay senza accesso, utente e password, password per l'app, o OAuth di Microsoft e Google. **Verifica** prova e invia un'email di prova. Nel blocco **Invia email**, i campi tra graffe nell'oggetto e nel testo diventano ingressi; `{date}` e `{time}` sono già forniti. Evitare di inviare un'email per ciclo: usare "In base a valori", e non "Sempre (intervallo fisso)".

#### Modulo "Nuovo account email"

Aprire: **Controller** › **Servizi** › **Email** › **Nuovo account** (solo owner).

- **Provider** (opzioni: Altro server SMTP | Microsoft 365 | Outlook.com / Hotmail | Gmail / Google Workspace; predefinito: Altro server SMTP)
- **Nome dell'account** (obbligatorio; es.: `Avvisi di fabbrica`)
- **Server** (obbligatorio; es.: `smtp.azienda.it`)
- **Porta** (predefinito: `587`)
- **Sicurezza** (opzioni: Automatica | STARTTLS | SSL/TLS | Senza crittografia; predefinito: Automatica)
- **Login** (opzioni: Utente e password | Senza accesso; predefinito: Utente e password)
- **Nome utente**
- **Password o password per le app** (password)
- **Email del mittente** (uguale all'utente)
- **Nome del mittente** (es.: `DataHawk`)
- **Rispondi a**
- **Limite all'ora (0 = senza limite)** (predefinito: `100`)
- **Tentativi di invio** (predefinito: `4`)
- **Timeout (ms)** (predefinito: `20000`)
- **Accetta certificato non attendibile (server interno)** (casella, non selezionata per impostazione predefinita)
- **Invia prova a (facoltativo)** (es.: `lei@azienda.com`)
- Con **Provider** = Microsoft 365: appare **Casella di posta (email)**; **ID dell'applicazione (client)**; **ID del tenant**; scompare **Server**, **Porta**, **Sicurezza**, **Nome utente**, **Password o password per le app**
- Con **Provider** = Outlook.com / Hotmail: appare **Casella di posta (email)**; **ID dell'applicazione (client)**; scompare **Server**, **Porta**, **Sicurezza**, **Login**, **Nome utente**, **Password o password per le app**
- Con **Provider** = Gmail / Google Workspace: appare **Password per le app** (password); scompare **Server**, **Porta**, **Sicurezza**, **Password o password per le app**
- Con **Login** = Senza accesso: scompare **Nome utente**, **Password o password per le app**
- Pulsanti: **Verifica**, **Salva**

### Visione

**Servizi** › **Visione** (Admin e owner). Contiene la libreria dei **Modelli di IA** e i pezzi insegnati per trovare difetti. I modelli pronti e ffmpeg sono nello **Store**.

- I blocchi analizzano con file **ONNX**, fino a 1 GB. Ci sono tre strade: scaricarne uno pronto dallo **Store** (sotto), addestrarne uno in un'istanza **Trainer** (sezione 13) o registrarne uno fatto fuori da DataHawk nello **Store** › **Nuovo elemento** (sotto), l'unico posto che riceve file di modelli. Formati accettati: YOLOX, RF-DETR, RT-DETR, D-FINE, RTMDet, YOLO, YOLO-World, RF-DETR Seg e YOLO di segmentazione (contorno), YOLO OBB (riquadri inclinati), RTMO e YOLO di postura con 17 punti, RF-DETR Keypoint addestrato nel Trainer (punti del pezzo), Depth Anything e classificatori di immagini, a 32 o 16 bit. Un modello di contorno o postura registrato prima della 1.0.27 resta solo con i riquadri: inviare di nuovo il file. Per analizzare immagini non sono accettati: `.pt` e `.pth` (esportare prima in ONNX) e modelli di punti del viso o della mano.
- **YOLO-World** cerca ciò che la persona scrive. In **Che cosa cercare, uno per riga, in inglese**, scrivere descrizioni brevi, come `red cap`; per usare un altro nome nelle automazioni, `tappo = red cap`. Le parole si possono cambiare in seguito. Prima di inviare uno di questi modelli, installare dallo **Store** l'elemento che capisce le parole (CLIP, 130 MB); gli Edge che ricevono il modello non ne hanno bisogno.
- Dopo l'invio, controllare ciò che è stato riconosciuto e compilare **Nomi delle classi, uno per riga**, nello stesso ordine dell'addestramento.
- L'icona **Prova con una foto** mostra ciò che il modello trova, prima di usarlo in un'automazione.
- Licenza: i modelli di Ultralytics (YOLOv8, YOLO11 e altri) sono AGPL o commerciali. Consigliare alla persona di controllare la licenza prima dell'uso in azienda.
- L'analisi gira sul processore o, con il componente **Scheda grafica**, sulla scheda grafica, una alla volta. ARM a 32 bit non esegue modelli di IA, ma la telecamera e **Ispeziona immagine** funzionano. Su Windows, i modelli richiedono il Microsoft Visual C++ Redistributable (x64).
- Il file del modello non va nel backup né nel `.dhproject`: dopo il ripristino o l'importazione, aprire il suo elemento nello **Store** e usare **Invia il file**.
- In un Edge associato, i modelli si installano dal Controller, nello **Store**. Ciò che si registra in un Edge con **Nuovo elemento** va al Controller, e poi si installa lì. Un modello che era già lì continua a funzionare e può passare al Controller con **Consegna al Controller**.
- **Foto per addestramento** (in un Edge collegato a un Trainer; solo un owner configura): nella riga della telecamera, **Configura**: **Invia le foto di questa telecamera al Trainer**, **Progetto**, **Foto automatiche** (**Solo dalle automazioni** o da ogni 10 secondi a ogni ora) e **Parte dell'immagine che viene inviata**. Senza questo non esce nessuna foto. **Coda e velocità**: **Spazio per la coda (MB)** e **Velocità massima (KB/s)**. Con il Trainer non raggiungibile le foto aspettano in coda; quando è piena, le più vecchie vengono scartate.

#### Store

Menu proprio, **Store** (Admin e owner). Fino alla 1.0.25, i modelli pronti erano in Servizi › Visione e in Controller › Modelli. Fare clic su un elemento per aprirlo: mostra versione, dimensione, licenza e come usarlo; quando dipende dall'addestramento, appare **Servono le proprie foto**. Ci sono la ricerca e il filtro per categoria.

I modelli sono di tre tipi, e un quarto gruppo raccoglie ciò che serve al computer:

| Categoria | Che cos'è | Da dove arriva |
|---|---|---|
| **Pronti da usare** | Installa e usa, senza addestrare | Dal GitHub di DataHawk al Controller, e da esso alle istanze |
| **Per l'addestramento** (sul Controller e sul Trainer) | Il punto di partenza degli addestramenti | Direttamente dai progetti di chi li ha creati. Un owner può conservarli sul Controller, e i Trainer li scaricano da esso; ciò che non c'è, il Trainer lo scarica da solo |
| **Creati da te** | Ciò che il tuo Trainer ha pubblicato, con il nome del progetto e le versioni, e i file ONNX inviati | Dal Controller |
| **Prerequisiti** | ffmpeg, scheda video e, sul Trainer, i pacchetti di addestramento | Direttamente al computer che li usa |

| Uso | Modello | Dove si usa |
|---|---|---|
| **Leggere il testo** | PP-OCRv6 Small (31 MB) o Medium (138 MB) | Blocco **Ispeziona immagine**. Per lettere difficili, addestrare nel Trainer |
| **Trovare e contare oggetti** | RF-DETR (da Nano a Large, più preciso) o YOLOX (Nano e S, più veloce). Conoscono 80 oggetti comuni, come persona, auto e bottiglia | Blocco **Analizza immagine**. Per i propri pezzi, addestrare nel Trainer |
| **Vedere il contorno esatto** | RF-DETR Seg Nano (123 MB) / Medium (139 MB) | Blocco **Analizza immagine**. Conosce 80 oggetti comuni. Per i propri pezzi, addestrare nel Trainer |
| **Vedere la postura delle persone** | RTMO-S (40 MB) / RTMO-M (89 MB) | Blocco **Analizza immagine**. Solo un avviso, mai sicurezza |
| **Stimare altezza e volume** | Depth Anything V2 Small (99 MB) | Blocco **Analizza immagine**. Una stima |
| **Contrassegnare con un clic** | SAM 2.1 (156 MB) | Solo per marcare le foto nel Trainer, non nelle automazioni |
| **Trovare difetti** | Già incluso | **Insegna** con foto di pezzi buoni, sotto, o in un progetto del Trainer |
| **Classificare la foto** | Scaricato dal Trainer | Addestrare nel Trainer e usare in **Analizza immagine** |
| Cercare ciò che si scrive (YOLO-World) | Lettore di parole CLIP (130 MB) | Quando si registra un modello YOLO-World in **Nuovo elemento** |
| **Telecamere e video** | ffmpeg | Telecamere RTSP e USB. Installarlo su ogni computer che riceve le telecamere |
| **Scheda grafica** | ONNX Runtime WebGPU (45 MB), schede NVIDIA, AMD e Intel | Sul computer che analizza le immagini |
| **Creati da te** | Ciò che il tuo Trainer ha pubblicato sul Controller e i modelli di difetti insegnati | **Analizza immagine** o, se legge testo, **Ispeziona immagine** |

- **Standalone e Controller**: un owner usa **Scarica**. Ciò che si scarica sul Controller resta conservato lì, e le istanze collegate lo installano da esso, senza internet.
- **Edge o Trainer collegato**: **Installa** prende dal Controller ciò che è già lì (**Sul Controller**). Se appare **Non ancora sul Controller**, un owner usa **Scarica e installa**: il file va prima al Controller e poi viene installato. Un Admin installa solo ciò che il Controller ha già. Con il Controller non raggiungibile, o in una versione precedente alla 1.0.26, non si installa nulla di nuovo: aggiornare prima il Controller.
- ffmpeg si scarica direttamente sul computer che lo usa, solo da un owner.
- **Scheda grafica** (la installa solo un owner): Installala sul computer che analizza le immagini. Nelle automazioni non cambia nulla: la prima volta che si usa un modello, DataHawk lo controlla sulla scheda e lo sposta lì solo se la risposta è la stessa e più veloce. Se la scheda si guasta, il modello torna da solo al processore. Usano la scheda i modelli di **Analizza immagine** e quelli che leggono testo. Su Linux, servono il driver e Vulkan. Nell'elemento aperto: **Dove viene eseguito ogni modello**, **Usa solo il processore**, **Controlla di nuovo i modelli**.
- **Creati da te**: ogni modello pubblicato dal Trainer è un elemento, e ogni addestramento pubblicato in esso è una versione. Una versione nuova non entra mai da sola: con l'elemento aperto, un owner sceglie quale usa l'Edge e può tornare alla precedente.
- Senza internet: scaricare lo `.zip` su un altro computer, o usare **Salva il .zip da portare su un altro DataHawk**, e poi sceglierlo in **Nuovo elemento** (owner).
- **Registrare un modello proprio**: **Nuovo elemento** (Admin e owner; sul Trainer, anche AI Trainer). Scegliere il file, e DataHawk riconosce la categoria: un **`.onnx`** va in **Pronti da usare**; un **`.pth`** di un RF-DETR (Nano, Small, Medium o Large) o di un modello addestrato in DataHawk va in **Per l'addestramento** ed è un punto di partenza sul Trainer. Uno `.zip` con i due ONNX di un modello di testo PP-OCR e la lista delle lettere diventa un solo modello. Compilare il nome e **Che cosa fa**; autore, licenza e pagina sono facoltativi. Il file resta sul Controller, anche quando si registra in un Edge o Trainer collegato. Con l'elemento aperto: **Modifica dati** e **Nuova versione**.
- Un modello YOLO-World si registra sul Controller (o su uno Standalone), perché le parole si scelgono subito dopo.
- Il Controller non invia modelli: conserva i file, e ogni Edge o Trainer li installa dalla propria schermata. Anche un componente già installato cambia versione solo quando qualcuno fa clic su **Aggiorna** lì.
- Ogni elemento mostra la versione e la data di pubblicazione; aperto, mostra anche **Installata il**. **Nuova versione disponibile** appare nella lista quando ce n'è una più nuova di quella installata.
- **Rimuovi da questo Edge** elimina dall'Edge un modello arrivato dal Controller, se nessuna sua automazione lo usa. Resta sul Controller.
- I file non sono nel backup: dopo un ripristino su un altro computer, scaricarli di nuovo.

#### Difetti: foto di pezzi buoni

Impara com'è il pezzo buono e indica ciò che è diverso, senza marcare nulla e senza foto di difetti.

1. **Servizi** › **Visione** › **Insegna un pezzo**, compilare **Nome del pezzo** e fare clic su **Continua**.
2. Nella scheda **Pezzi buoni**, usare **Scegli foto**, **Scatta foto** o **Scatta da solo**. Il minimo è 10 e il massimo 500; da 30 a 100 è meglio. Usare la stessa telecamera, luce e inquadratura, con le variazioni normali del pezzo.
3. **Scegli l'area** marca solo il pezzo: più piccola è l'area, più piccoli sono i difetti trovati.
4. Le foto nella scheda **Con difetto (facoltativo)** servono solo a controllare il risultato e a regolare il limite.
5. **Insegna**. Di solito richiede meno di un minuto. Il modello entra nella lista dei modelli di IA: sceglierlo nel blocco **Analizza immagine** e usare `passed`.

Non trova tutto: un difetto piccolo rispetto all'area può sfuggire. Nelle misure, con 12 tipi di pezzo, la precisione è variata molto da un pezzo all'altro. Provare con pezzi buoni e difettosi reali prima di scartare pezzi con questo modello.

#### Modulo "Nuovo elemento"

Aprire: **Store** › **Nuovo elemento**. I campi appaiono dopo che il file è stato riconosciuto.

- **Nome**
- **Che cosa fa** (es.: `Trova i tappi ammaccati sulla linea 1`)
- **Creato da** (es.: `Azienda o autore`)
- **Licenza** (es.: `Apache-2.0`)
- **Pagina del modello** (es.: `https://`)
- Pulsanti: **Scegli il file**, **Registra**

## 13. Più DataHawk

| Modalità | A che cosa serve |
|---|---|
| Gateway Standalone | Funziona da solo. È la scelta normale per iniziare |
| Gateway Controller | Gestisce gli Edge: utenti centralizzati, aggiornamento, backup, email, broker e database storico |
| Edge Device | Sta sulla linea o macchina, associato a un Controller. Funziona anche se il Controller cade |
| Analytics | Pagina per analizzare il database storico. Non raccoglie dati e non automatizza |
| Trainer | Pagina per raccogliere foto, contrassegnarle, addestrare e pubblicare modelli di IA. Funziona solo associato a un Controller |

- La modalità è in Impostazioni › Generale › pannello **Modalità operativa** › **Cambia**. Un Controller cambia modalità solo ripristinando i valori di fabbrica.
- Associazione: sull'Edge, indicare l'indirizzo del Controller e il **Codice di collegamento**; sul Controller, in **Edges**, un owner approva dopo aver controllato il codice.
- **Cambiare la modalità di un'istanza collegata**: tra Edge, Analytics e Trainer, il Controller viene mantenuto e la richiesta di associazione viene inviata da sola; un owner del Controller la approva di nuovo. Fino ad allora gli utenti non vengono sincronizzati e i servizi del Controller restano fermi su di essa. Verso Standalone o Controller, l'associazione termina e gli utenti arrivati da esso diventano locali; nel Controller appare non raggiungibile finché non viene rimossa.
- **Backup di un Edge dal Controller**: la configurazione in **Controller** › **Servizi** › **Backup degli Edge** e il database locale in **Backup del database locale degli Edge**, dove gli Edge si selezionano uno per uno (un Edge approvato dopo non viene aggiunto da solo). I file compaiono in **Backup salvati**, nella schermata di ogni Edge.
- Il backup di un Edge si può ripristinare su un altro Edge, per esempio per sostituire un computer guasto. Chi lo riceve mantiene il proprio nome, identità e associazione. Controllare prima di attivare i dispositivi: se l'Edge di origine continua a funzionare, entrambi possono comandare le stesse apparecchiature.
- **Nomi senza ripetizioni**: il Controller rifiuta un nome già usato da un'altra istanza e ne suggerisce uno libero, come `Linea1-2`. Maiuscole e spazi non contano. Le istanze che avevano già lo stesso nome mostrano **Nome ripetuto** nell'elenco, con il pulsante **Rinomina**.
- Porte tra di essi: 5443/TCP, e 5444/UDP per il rilevamento. Il rilevamento funziona solo nella stessa rete locale.
- **Riserva (failover)**: registrare l'altro DataHawk in Dispositivi › DataHawk. Ogni suo progetto diventa un punto che va a falso quando si ferma o quando cade la connessione. Usare un trigger con **fronte di discesa (1 → 0)** e il blocco **Comanda DataHawk**. Per non reagire a un aggiornamento, verificare che il punto **Aggiornamento** sia falso.
- L'altro DataHawk mostra i suoi progetti, trigger e stato, non i suoi tag. Per condividere valori tra DataHawk, usare MQTT o TCP.

### Modelli di IA nel Controller

**Controller** › **Modelli** (Admin e owner). Conserva ogni modello con tutte le versioni.
- I modelli pronti sono nello **Store** (sezione 12, Visione); una volta installati, quelli che trovano oggetti appaiono in questa lista.

- **Nuova versione**, nell'elemento del modello nello **Store**, invia un file nuovo dello stesso tipo (**Scegli il file**, **Cosa è cambiato**, **Invia**). Entra in uso nel Controller; gli Edge vedono la nuova versione nello **Store** e restano con quella che hanno.
- Il Controller non invia modelli agli Edge. Ogni Edge li installa e sceglie la versione nel proprio **Store**: un Admin installa un modello che l'Edge non ha ancora, e solo un owner cambia la versione. Le automazioni iniziano a usarla senza modifiche.
- Se alla versione scelta manca una classe cercata da un'automazione dell'Edge, la schermata avvisa prima di cambiare.
- Facendo clic sul modello si vede anche a quale versione è ogni Edge. Stati: **Installato**, **In attesa dell'Edge**, **Download in corso**, **Non installato** (riprova da solo), **Ripristinato sull'Edge** e **In rimozione**.
- Facendo clic sul modello si aprono le versioni: **Usa questa versione sul Controller**, **Elimina versione** e **Nome e classi**.
- **Elimina modello** nel Controller rimuove il modello dagli Edge e lo elimina in un solo passaggio. Se è in qualche Edge, solo l'owner può eliminarlo. Con un Edge spento, il modello resta come **In eliminazione** e scompare quando l'Edge torna. Se un'automazione di un Edge usa il modello, anche disattivata, l'eliminazione viene rifiutata e la schermata indica l'Edge e l'automazione.
- Un Edge torna alla versione precedente da sé, nello Store o in Servizi › Visione, in quest'ultimo anche senza il Controller.

### Topologia della rete

**Controller** › **Topologia** (Admin la vede; solo un owner la attiva). Mappa di ciò che usa ogni istanza associata: PLC, database, cartelle, stampanti, API e telecamere. Ciò che usano in diversi appare una volta sola, collegato a tutti.

- Parte disattivata: un owner fa clic su **Attiva**. In **Configura** si cambia l'intervallo, da 30 secondi a 1 ora.
- Facendo clic su un elemento si vedono indirizzo, stato e chi lo usa. **Con errore** filtra i problemi.
- Campi di **Configura**: **Mantieni aggiornata la mappa della rete** e **Chiedi alle istanze** (predefinito: ogni minuto). In alto nella mappa: **Cerca nella mappa**, **Chiedi ora** e **Mostra tutta la mappa**. Utenti e password non vengono inviati.
- Stampanti, cartelle e API appaiono come **Si connette all'uso**: non è un guasto. Le istanze con una versione vecchia vanno aggiornate per mostrare le loro connessioni.

### Istanza Trainer

Addestra modelli con le foto della persona stessa. Non raccoglie tag e non esegue automazioni.

1. Installare DataHawk su un computer Windows o Linux a 64 bit, Intel o AMD (ARM non addestra), scegliere la modalità **Trainer** e associarlo al Controller. Aggiornare prima il Controller.
2. Nel Trainer, menu **Store** › **Prerequisiti** › **Pacchetti di addestramento** › **Scarica e installa**: da 2,5 a 3,5 GB con scheda NVIDIA (driver 580 o più recente). Senza scheda l'addestramento funziona, ma richiede molto più tempo. Questo passo è facoltativo: ciò che manca si scarica da solo all'avvio del primo addestramento.
3. **Nuovo progetto**: scegliere **Trovare oggetti** (segna dove si trova ognuno), **Contorno esatto** (il contorno, l'angolo e l'area di ognuno), **Punti del pezzo** (dove si trovano punti fissi del pezzo, come punta e base, con l'angolo e la distanza tra loro), **Trovare difetti** (impara solo da foto di pezzi buoni e indica ciò che è diverso), **Classificare la foto** (una risposta per l'intera immagine, come buona o graffiata) o **Leggere testo** (insegna al lettore lettere difficili, come il rilievo di uno pneumatico). Il tipo non cambia dopo. Compilare **Nome del progetto** e le **Classi**; **Aggiungi classe** ne aggiunge un'altra. **Leggere testo** e **Trovare difetti** non hanno classi; in un progetto di punti, dare un nome anche ai **Punti**.
   Il progetto si apre in sei passi, in alto nella schermata: **Foto**, **Marcare**, **Modelli**, **Addestramento**, **Risultati** e **Pubblicare**. Si può andare avanti e indietro in qualsiasi momento.
4. Raccogliere foto: **Aggiungi foto**, o le telecamere degli Edge. Per questo, un owner collega l'Edge al Trainer in Controller › Servizi › **Trainer** e poi attiva ogni telecamera nell'Edge, in Servizi › Visione.
5. Contrassegnare le foto. Il minimo è 10 foto contrassegnate, con tutte le classi; per classificare, 2 classi con 5 foto ciascuna. Basta solo per una prova: un modello affidabile richiede molte più foto, varie e del luogo reale.
   Per trovare oggetti, scegliere la classe, disegnare un rettangolo attorno a ognuno e fare clic su **Fatto, prossima**. Foto senza oggetti: **Niente qui, prossima**, altrimenti non conta. Per classificare basta scegliere la classe. Con un modello già nel progetto, **Suggerisci marcature** o **Suggerisci la classe** velocizza il lavoro; controllare prima di concludere.
   **Marca con un clic** (tasto C, per trovare oggetti, contorno e punti): fare clic sull'oggetto e il riquadro viene disegnato. Un altro clic sullo stesso punto passa tra parte, pezzo e insieme; Shift + clic aggiunge una parte e Alt + clic la toglie. La prima volta scarica il modello SAM 2.1 (156 MB). Controllare ogni riquadro.
   Per il contorno, trascinare intorno all'oggetto o usare il clic. Per i punti, disegnare il riquadro (o usare il clic) e poi fare clic su ogni punto, nell'ordine richiesto; **Non si vede** (tasto N) salta quello nascosto. Questo tipo richiede più foto e più giri degli altri e, in pratica, una scheda grafica.
   Per i difetti, dire se ogni pezzo è **Pezzo buono** o **Con difetto**. Servono almeno 10 foto buone per insegnare, oltre a quelle messe da parte per la prova, tutte scattate allo stesso modo; quelle con difetto sono facoltative e servono solo a verificare. **Insegna** richiede pochi minuti e non ha bisogno dei pacchetti di addestramento né di una scheda. **Guarda tutta la foto** › **Modifica** limita la ricerca a una parte della foto.
   Per leggere testo, il modello attuale scrive già ciò che ha letto: confrontarlo con il ritaglio di ogni testo e correggere. Se ne manca uno, disegnare un riquadro intorno. La prima volta scarica PP-OCRv6 Small (31 MB). Quando si addestra, scegliere cosa insegnare: **Leggere le lettere**, quando trova il testo ma sbaglia le lettere, o **Trovare il testo**, quando gli sfuggono testi. Per trovare, tutti i testi delle foto devono essere contrassegnati. Ogni addestramento insegna una parte e mantiene l'altra. Il passo **Risultati** include il **Modello pronto**, per vedere se è migliorato. Dopo averlo pubblicato e installato sull'Edge, sceglierlo nel blocco **Ispeziona immagine**, in **Modello di lettura** › **Addestrato**.
6. Passo **Modelli**: scegliere uno o più modelli pronti (fino a 6), o uno del progetto stesso per continuarne l'addestramento, e i **Giri sulle foto**. Passo **Addestramento** › **Avvia l'addestramento**: si addestrano uno alla volta, e si può chiudere il browser. Passo **Risultati**: il punteggio di ognuno, con il migliore in evidenza, e il confronto di un massimo di 3 su foto che non sono entrate nell'addestramento.
7. Passo **Pubblicare**: scegliere il modello e fare clic su **Pubblicare la versione 1**. Sul Controller il progetto è un solo modello, con il suo nome, e ogni nuova pubblicazione diventa la versione successiva. Sugli Edge non cambia nulla: la versione appare nello **Store** di ognuno, e un owner sceglie lì quando usarla.

- Le foto non contrassegnate vengono eliminate dopo 30 giorni (regolabile per progetto). Le foto non sono nel backup di configurazione: copiare la cartella a parte.
- Se DataHawk si riavvia a metà, l'addestramento è perso e va ricominciato.
- **Giri sulle foto**: **Breve** 20, **Normale** 50, **Lungo** 100, o un altro numero. Finisce prima se smette di migliorare. **Termina l'addestramento** conserva il miglior risultato fino a quel momento.
- Il legame tra il progetto e il suo modello sul Controller resta se il progetto cambia nome: il modello prende il nome nuovo. Se lì esiste già un modello con lo stesso nome arrivato da altrove, la schermata chiede se è lo stesso o chiede di rinominare il progetto. Pubblicare, portare dal Controller e scaricare avvengono in background: l'avanzamento è in **Attività**, in alto.
- **Porta dal Controller** copia nel progetto un modello che è già lì. L'addestramento continua solo da una versione che conserva il file di addestramento; le altre servono per provare, suggerire e pubblicare.
- **Esporta** scarica le foto contrassegnate, in COCO, in una cartella per classe o, per la lettura di testo, in formato PaddleOCR.
- Owner, Admin e AI Trainer contrassegnano, addestrano e pubblicano. Viewer vede solo i numeri. Eliminare un progetto, cambiare la durata delle foto e cambiare la cartella spetta solo all'owner.
- Le foto vanno direttamente dall'Edge al Trainer tramite la porta 5443/TCP del Trainer.
- La foto di una persona è un dato personale: limitare l'area della telecamera o usare **Copri un'area**.

## 14. Backup, aggiornamento e diagnosi

- **Esporta backup** (owner): genera un file `.dhbak` cifrato, con dispositivi, variabili, progetti, utenti e configurazioni. Il database locale non è incluso: ha un backup proprio. Non contiene componenti aggiuntivi, log né la configurazione di rete del sistema. Senza la password non si può ripristinare. I file creati fino alla 1.0.18 che contengono il database locale si possono ancora ripristinare.
- **Backup automatico**: giornaliero, settimanale o ogni N ore, in una cartella del server.
- **Backup del database locale** (owner): genera un file `.dhldb` cifrato, con pianificazione, cartella e password proprie in **Configura**. In **Vedi**, sulla stessa riga, ci sono i file salvati, **Esporta** e **Ripristina da un file**. Il ripristino sostituisce tutto il contenuto del database locale, senza riavviare DataHawk; il database precedente resta in `backup/local-before-restore.db`.
- **Backup salvati** mostra i file ad albero: l'istanza e, al suo interno, le date. Più istanze possono usare la stessa cartella.
- **Ripristina** riporta tutto in pausa: avviare dispositivi e progetti dopo aver controllato.
- **Esporta progetto** (`.dhproject`, owner) porta un progetto con tutto ciò che usa. Le automazioni arrivano in pausa e l'HMI non pubblicata.
- **Aggiornamenti**: Impostazioni › scheda **Generale** › pannello **Aggiornamenti**. Funziona senza internet con **Carica pacchetto**. Il servizio si riavvia e torna da solo alla versione precedente se la nuova non parte.
- **Scaricare e applicare**: quando c'è una versione nuova, fare clic su **Scarica**. Il download avviene in secondo piano, con l'avanzamento nel pannello e in **Attività**, e DataHawk resta in uso. Poi **Applica** installa e riavvia il servizio. Solo durante l'installazione le schermate di configurazione restano bloccate, per tutti gli utenti; l'installazione non inizia con un backup in corso. In un'istanza collegata a un Controller, il pulsante è **Richiedi approvazione**, anch'esso in secondo piano.
- **Verifica**: solo un owner consulta GitHub. In un'istanza collegata, la domanda va prima al Controller. Se ha una versione più nuova, basta richiedere l'approvazione. Se non ce l'ha e chi ha fatto clic è un owner, l'istanza prende da GitHub i pacchetti di tutti i sistemi e li invia al Controller; quando arrivano, si può richiedere l'approvazione. Con il Controller non raggiungibile, non si cerca nulla. Aggiornare sempre il Controller prima delle altre istanze.
- Nella lista dei pacchetti del Controller, "Convalidato da" e il nome di un'istanza vuol dire che essa ha controllato il pacchetto, ma il Controller non è riuscito a confrontarlo con GitHub. Si può installare; solo non viene applicato da solo nella modalità automatica del Controller.
- **Rete**: il cambio di IP va confermato entro 120 secondi, altrimenti si annulla da solo.

#### Pannelli della scheda Generale di Impostazioni

- Dati dell'installazione, in alto: pulsanti **Rinomina**, **Modifica**
- Pannello **Aspetto**: pulsanti **Scuro**, **Chiaro**, **Sistema**
- Pannello **Aggiornamenti**: **Verifica** (opzioni: Manuale (solo quando clicco su Verifica) | Automatica: verifica e avvisa | Automatica: verifica e applica; predefinito: Manuale (solo quando clicco su Verifica)); **Includi versioni preliminari** (casella, non selezionata per impostazione predefinita); pulsanti **Carica pacchetto**, **Verifica**, **Applica**, **Salva**, **Apri**
- Pannello **Modalità operativa**: pulsanti **Cambia**
- Pannello **Backup e ripristino**: pulsanti **Esporta**, **Ripristina**, **Configura**, **Vedi**, **Rimuovi**

#### Finestra "Esporta backup"

Aprire: **Impostazioni** › **Generale** › pannello **Backup e ripristino** › **Esporta**.

- **Password del file (minimo 8 caratteri)** (obbligatorio; password)
- **Confermare la password** (obbligatorio; password)
- **Includi l'identità dell'installazione (UUID, modalità e certificato)** (casella, selezionata per impostazione predefinita)
- Pulsanti: **Esporta**

#### Finestra "Ripristina backup"

Aprire: stesso pannello › **Ripristina**. Dopo **Verifica file**, la schermata mostra il contenuto e chiede conferma.

- **File di backup** (obbligatorio; file)
- **Password del file** (obbligatorio; password)
- Pulsanti: **Verifica file**

#### Finestra "Backup automatico"

Aprire: stesso pannello › **Configura**.

- **Esegui backup automaticamente** (casella, non selezionata per impostazione predefinita)
- **Frequenza** (opzioni: Ogni giorno | Ogni settimana | Ogni N ore; predefinito: Ogni giorno)
- **Ora (del server)** (predefinito: `02:00`)
- **Cartella di destinazione (sul server)** (obbligatorio)
- **Conserva** (predefinito: `14`)
- **Password dei file (minimo 8 caratteri)** (password)
- **Includi l'identità dell'installazione (UUID, modalità e certificato)** (casella, selezionata per impostazione predefinita)
- Con **Frequenza** = Ogni settimana: appare **Giorno** (opzioni: domenica | lunedì | martedì | mercoledì | giovedì | venerdì | sabato; predefinito: domenica)
- Con **Frequenza** = Ogni N ore: appare **Ogni (ore)** (predefinito: `24`); scompare **Ora (del server)**
- Pulsanti: **Esegui ora**, **Salva**

#### Finestra "Backup del database locale"

Aprire: stesso pannello › riga **Backup del database locale** › **Configura**.

- **Esegui backup automaticamente** (casella, non selezionata per impostazione predefinita)
- **Frequenza** (opzioni: Ogni giorno | Ogni settimana | Ogni N ore; predefinito: Ogni giorno)
- **Ora (del server)** (predefinito: `02:00`)
- **Cartella di destinazione (sul server)** (obbligatorio)
- **Conserva** (predefinito: `14`)
- **Password dei file (minimo 8 caratteri)** (password)
- Con **Frequenza** = Ogni settimana: appare **Giorno** (opzioni: domenica | lunedì | martedì | mercoledì | giovedì | venerdì | sabato; predefinito: domenica)
- Con **Frequenza** = Ogni N ore: appare **Ogni (ore)** (predefinito: `24`); scompare **Ora (del server)**
- Pulsanti: **Esegui ora**, **Salva**

#### Finestre "Esporta database locale" e "Ripristina database locale"

Aprire: stessa riga › **Vedi** › **Esporta** o **Ripristina da un file**.

- **Password del file (minimo 8 caratteri)** (obbligatorio; password)
- **Confermare la password** (obbligatorio; password)
- Pulsanti: **Esporta**

- **File di backup** (obbligatorio; file)
- **Password del file** (obbligatorio; password)
- Pulsanti: **Ripristina**

#### Finestra "Modalità operativa"

Aprire: pannello **Modalità operativa** › **Cambia**.

- Scegliere: **Gateway Standalone** (predefinito): Funziona da solo, come sempre: nessun canale di gestione aperto; **Gateway Controller**: Gestisce Edge Devices: utenti centralizzati, versioni, aggiornamenti, diagnostica e manutenzione; **Edge Device**: Può essere collegato a un Gateway Controller e viene quindi gestito da esso; **Analytics**: Registra macchine e metriche e mostra i dati raccolti. Apre una pagina propria e funziona solo collegata a un Gateway Controller; **Trainer**: Raccoglie foto e prepara modelli di IA. Apre una pagina propria e funziona solo collegata a un Gateway Controller
- **La propria password** (obbligatorio; password)
- Pulsanti: **Cambia modalità**

#### Finestra "Carica pacchetto di aggiornamento"

Aprire: pannello **Aggiornamenti** › **Carica pacchetto**.

- **2. Inviare il pacchetto** (file)
- Pulsanti: **Apri pagina delle versioni**, **Invia e verifica**

#### Cambia IP

Aprire: **Impostazioni** › **Rete** › porta › **Cambia IP**. Il pulsante resta bloccato quando il sistema non permette la modifica.

- Scegliere: **Automatico (DHCP)**, **IP statico** (predefinito)
- **Indirizzo IP** (es.: `192.168.1.10`)
- **Maschera** (es.: `255.255.255.0 o /24`)
- **Gateway (facoltativo)** (es.: `192.168.1.1`)
- **DNS (facoltativo, separati da virgole)** (es.: `8.8.8.8, 1.1.1.1`)
- Con **Automatico (DHCP)**: scompare **Indirizzo IP**, **Maschera**, **Gateway (facoltativo)**, **DNS (facoltativo, separati da virgole)**
- Pulsanti: **Applica**

#### Cancellare tutto o rimuovere l'installazione

Solo owner e senza ritorno: consigliare di esportare prima un backup e confermare che sia proprio ciò che la persona vuole. **Impostazioni** › **Generale**:

- **Ripristina** (torna ai valori di fabbrica): **La propria password**, scrivere RIPRISTINA nel campo di conferma e fare clic su **Elimina tutto e riavvia**.
- **Rimuovi** (toglie DataHawk dal computer): **La propria password**, scrivere RIMUOVI nel campo di conferma e fare clic su **Rimuovi da questo computer**.

## 15. Limiti noti

| Elemento | Limite |
|---|---|
| Intervallo minimo di lettura e del trigger "Sempre (intervallo fisso)" | 50 ms |
| Blocchi per automazione | 500 |
| Tag per blocco Leggi più tag / Scrivi più tag | 64 |
| Esecuzione di un'automazione | fino a 10 min |
| Ingressi in Formula, Logica e Formatta testo | 8 |
| Client del server TCP | 8 predefiniti, fino a 256 |
| Client del broker interno | 100 predefiniti, regolabile |
| Foto per insegnare i difetti | da 10 a 500 pezzi buoni |
| Elementi in un elenco (Elabora elenco) | 10.000 |
| Righe di un'origine dati nell'HMI | 200 |
| Immagine acquisita da una telecamera | 10 minuti in memoria |
| File di un modello di IA | 1 GB |
| Regolazioni nel blocco Prepara immagine | 20 |
| Coda di stampa | 1.000 lavori o 200 MB, regolabile in **Limiti della coda**. Con la coda piena, la nuova stampa viene rifiutata e l'uscita `error` del blocco indica il motivo |
| Messaggio MQTT (dispositivo e broker interno) | 5 MB per messaggio e 100 MB in totale, regolabili da un owner |
| Blocco C# bloccato | Con 5 esecuzioni che non si fermano, il blocco resta **Bloccato** finché non si salva il codice corretto o si riavvia |
| `State` di un blocco C# | Avviso da 50 MB |
| Client del server TCP che non legge i dati | Disconnesso dopo 5 secondi |
| File di log | 14 giorni e 1 GB in totale; i più vecchi vengono eliminati |

Non c'è un limite fisso di dispositivi né di tag; di solito limita prima il tempo di risposta del PLC. DataHawk non è tempo reale: non usarlo per il controllo rapido (sotto i 100 ms) né per anelli PID critici. Questi restano nel PLC.

## 16. Problemi comuni

| Sintomo | Che cosa verificare |
|---|---|
| Tag senza valore, "in attesa" | L'occhio è spento, il dispositivo è fermo o non c'è ancora stata una lettura |
| "Nessuna connessione" sul PLC | IP, cavo, `ping`, firewall e porta del protocollo. Poi **Prova connessione** |
| "Nessun driver" | Installare il componente aggiuntivo in Impostazioni › Componenti aggiuntivi |
| S7-1200/1500 si connette ma non legge il DB | PUT/GET attivo, accesso ottimizzato disattivato, numero di DB e offset corretti |
| Logix: il tag non esiste | Nome esatto, un tag di programma richiede il programma, path corretto |
| Modbus con valore sbagliato | Differenza di 1 nell'indirizzo, ordine dei byte o tipo sbagliato |
| La porta seriale non si apre | Un altro programma la sta usando. Vedere Impostazioni › Rete › Porte seriali |
| Punto TCP con errore di estrazione | La regola non corrisponde al frame. Copiare il frame dalla nota e usare **Prova con un altro frame** |
| Il trigger non scatta | Il progetto è attivo? Il trigger è avviato? La condizione era già vera (deve passare da falso a vero)? |
| Molte "Ignorate" | L'esecuzione dura più dell'intervallo. Aumentare l'intervallo o ridurre l'automazione |
| Il blocco non è stato eseguito | Qualche ingresso collegato è rimasto senza valore. Guardare il blocco precedente |
| La condizione non filtra | `result` collegato a ⏵. Usare il blocco Se |
| Il contatore somma senza fermarsi | Somma a ogni esecuzione. Contare sul fronte: trigger con fronte di salita, o Rileva cambiamento e Se |
| Il contatore è tornato a zero | È memoria. Usare una variabile con retain |
| Una modifica nell'HMI non appare | Manca **Pubblica** |
| Valore attenuato nell'HMI | Tag senza comunicazione o non monitorato |
| Un pulsante non appare o dice "senza permesso" | Profilo dell'utente (sezione 3) |
| Una tabella non appare nell'automazione | Mapparla in Origini dati, o crearla nel database locale, e ricaricare l'editor |
| Non si trovano email o broker | Sono in Controller › Servizi |
| La telecamera RTSP o USB non si collega | Il componente video è installato in Store? Poi: indirizzo, utente, password e, per USB, se un altro programma sta usando la telecamera |
| Un componente dello Store non si installa sull'Edge | Il Controller è raggiungibile e alla 1.0.26 o più nuova? L'elemento è già lì? Se no, un owner deve scaricarlo |
| L'ispezione conta male | Luce o riflessi che cambiano, sfondo poco uniforme, **Sfondo** sbagliato o dimensione minima e massima. Usare **Regola con l'immagine** |
| L'ispezione sbaglia per ombre, riflessi o sfondo scuro | Blocco **Prepara immagine** prima, con **Uniforma la luce** o **Togli o mantieni colori** |
| L'ispezione sbaglia perché il pezzo arriva ruotato o fuori posto | Nella scheda **Prepara immagine**, **Allinea il pezzo**. L'area dell'ispezione deve stare dentro il pezzo |
| **Conta passaggi** conta di meno o di più | Foto troppo distanziate (usare **Sempre (intervallo fisso)** ogni 100 ms), oggetti a contatto (usare un modello di IA), dimensione minima e massima o linea mal posizionata |
| La scheda grafica non viene usata | L'elemento **Scheda grafica** è installato su questo computer? In **Dove viene eseguito ogni modello** appare il motivo di ogni modello. Aggiornare il driver |
| La vernice incompleta, macchiata o sporca non viene contata | In **Conta e misura oggetti**, **Separare dallo sfondo** › **Per colore**. Poi regolare **Densità minima** e **Unisci punti fino a** |
| Il codice a barre non viene letto | Fuoco, luce e dimensione: la barra più sottile richiede 2 pixel nell'immagine. Avvicinare la telecamera o aumentare la risoluzione |
| Il testo o il codice DOT non viene letto | Il modello di lettura è stato scaricato? Lettere alte circa 20 pixel, fuoco e luce forte laterale. Pneumatico intero nella foto: **Raddrizzare lo pneumatico** |
| Il modello di difetti scarta pezzi buoni | Aggiungere altre foto buone con quella variazione e insegnare di nuovo, o aumentare **Differenza accettata**. Controllare se la luce o la telecamera è cambiata |
| L'Edge non invia foto al Trainer | L'Edge è collegato al Trainer in Controller › Servizi › Trainer? La telecamera è attivata in **Foto per addestramento**? La porta 5443 del Trainer è aperta? Vedere `reason` del blocco |

Per indagare: Registro del progetto, **Prova connessione**, menu **Log** e l'ultimo valore mostrato in ogni uscita dell'automazione.

## 17. Ricette

Nei collegamenti, `⏵` è l'ingresso `trigger`.

### 17.1 Leggere una temperatura dal PLC e avvisare per email quando supera 80

1. Registrare il PLC e il tag `Temperatura`. Accendere l'occhio.
2. Creare l'account in Controller › Servizi › Email e usare **Verifica**.
3. Trigger **In base a valori**: osservare `Temperatura`, condizione **maggiore di**, riferimento 80, **Mantieni per (ms)** 5000 (evita un allarme per un picco).
4. Blocco **Invia email**: account, **A**, oggetto `Temperatura alta`, testo `Temperatura a {temp} °C alle {time}`.
5. Collegamento: `Trigger.value → Invia email.temp`.

Scatta una volta ogni volta che supera 80. Per ricordarlo finché resta alta, usare **Ripeti ogni (ms)**.

### 17.2 Salvare un valore al minuto nel database locale e mostrarlo nell'HMI

1. Database locale: `CREATE TABLE temperatura (id INTEGER PRIMARY KEY, creato_il TEXT DEFAULT (datetime('now','localtime')), valore REAL);`
2. Trigger **Job (pianificato)**, ogni 1 minuto.
3. Blocchi: **Leggi tag** (Temperatura) e **Inserisci nel database locale** (tabella `temperatura`, colonna `valore`; togliere `id` e `creato_il` dall'elenco delle colonne).
4. Collegamenti: `Trigger.firing → Leggi tag.⏵`, `Leggi tag.value → Inserisci nel database locale.valore`.
5. HMI, scheda Dati, tipo **Query**: `SELECT substr(creato_il, 12, 5) AS ora, valore FROM temperatura ORDER BY id DESC LIMIT 20`.
6. Elemento **Tabella**, Righe da = questi dati. Pubblicare.

### 17.3 Contare pezzi con un sensore, con azzeramento

1. Variabile `Pezzi` (numero, valore iniziale 0, retain).
2. Trigger **In base a valori**: osservare il tag del sensore, **fronte di salita (0 → 1)**.
3. Blocchi: **Leggi variabile** `Pezzi`; **Formula** `a + 1` con 1 ingresso; **Scrivi variabile** `Pezzi`.
4. Collegamenti: `Trigger.firing → Leggi variabile.⏵`, `Leggi variabile.value → Formula.a`, `Formula.result → Scrivi variabile.value`.
5. Azzeramento: un pulsante nell'HMI con **Scrivi un valore**, 0 in `Pezzi`, e una domanda di conferma.

Pezzi veloci: l'impulso deve durare più dello scan rate del tag. Se è più corto, contare nel PLC e leggere il totale.

### 17.4 Pulsante dell'HMI che scrive una ricetta in più tag

1. Tabella `ricette (id, nome, velocita, temperatura)` nel database locale.
2. Automazione con trigger **Su richiesta**.
3. **Interroga database locale**: `SELECT velocita, temperatura FROM ricette WHERE id = @id`, colonne `velocita, temperatura`.
4. **Se**: `condition` = `found`.
5. **Scrivi più tag**: i due tag del PLC.
6. Collegamenti: `Trigger.value → Interroga database locale.id`, `Interroga database locale.found → Se.condition`, `Interroga database locale.velocita → Scrivi più tag.<porta della velocità>`, `Interroga database locale.temperatura → Scrivi più tag.<porta della temperatura>`, `Se.then → Scrivi più tag.⏵`.
7. Nell'HMI, una **Elenco con layout personalizzato** con le righe di `ricette`. In **Al tocco dell'elemento**, scegliere **Esegui un'automazione** e, in **Valore inviato all'automazione (facoltativo)**, scrivere `{id}`.

Provare a macchina ferma.

### 17.5 Inviare dati a un'API REST

1. Servizi › API › **Nuova API** › **REST** › **Continua**: URL di base e autenticazione. Endpoint `POST /letture` con corpo `{"macchina": "Linea 1", "valore": {lettura}, "quando": "{quando}"}`.
2. Trigger **Job (pianificato)**, ogni 5 minuti.
3. Blocchi: **Leggi tag**, **Data e ora**, **Chiama API** (l'endpoint).
4. Collegamenti: `Trigger.firing → Leggi tag.⏵`, `Trigger.firing → Data e ora.⏵`, `Leggi tag.value → Chiama API.lettura`, `Data e ora.iso → Chiama API.quando`.

### 17.6 Stampare un'etichetta alla chiusura della scatola

1. Servizi › Stampa: registrare la stampante ZPL e l'etichetta con `{lotto}` e `{peso}`.
2. Trigger **In base a valori**, fronte di salita sul tag di scatola pronta.
3. **Leggi più tag** (lotto e peso) e **Stampa etichetta**.
4. Collegamenti: `Trigger.firing → Leggi più tag.⏵` e ogni uscita al campo con lo stesso nome.

### 17.7 Contare balle dal peso di una bilancia

Idea: attendere che il peso resti fermo per 1 secondo e confrontarlo con l'ultimo peso contato. Sono tre automazioni, senza C#.

Variabili: `Bilancia_Peso` (numero, origine nel punto della bilancia); con retain: `Balla_Peso_Medio` = 5, `Balla_Tolleranza` = 20 (%), `Balla_Peso_Minimo` = 2, `Qta_Prevista` = 10, `Peso_Confermato`, `Ultimo_Peso`, `Tara`, `Qta_Balle` (numero, 0) e `Scatola_Aperta` (logico, falso); senza retain: `Peso_Stabile` e `Nuova_Scatola` (logico, falso).

**Automazione 1, peso stabile.** Trigger **Sempre (intervallo fisso)**, 100 ms.
1. Leggi variabile `Bilancia_Peso`: `Trigger.firing → ⏵`.
2. Rileva cambiamento, banda morta 0.05: riceve il peso.
3. Contatore, inizio 0, passo 1: `Rileva cambiamento.changed → Contatore.reset`. Conta per quanti cicli il peso è rimasto fermo; 10 cicli sono 1 secondo.
4. Confronta **uguale a** 10: `a` = `count`. Va a `condition` di un blocco Se, con il peso in `value`. `Se.then → Scrivi variabile Peso_Confermato`. Così il peso viene scritto una volta per sosta.
5. Confronta **maggiore di** 10: `a` = `count`. Il `result` va a Scrivi variabile `Peso_Stabile`. Il segnale esce un ciclo dopo, con il peso già scritto.

**Automazione 2, contare.** Trigger **In base a valori**: `Peso_Stabile`, fronte di salita.
1. Leggi variabile (⏵ dal nodo Trigger): `Peso_Confermato`, `Ultimo_Peso`, `Scatola_Aperta`, `Balla_Peso_Medio`, `Balla_Peso_Minimo`, `Balla_Tolleranza`.
2. Formula "differenza", con a = Peso_Confermato, b = Ultimo_Peso, c = Scatola_Aperta: `c ? round(a - b, 3) : 0`.
3. Formula "quantità", con a = differenza, b = peso medio, c = peso minimo, d = tolleranza: `a >= c && abs(a - max(1, round(a/b))*b) <= max(1, round(a/b))*b*d/100 ? max(1, round(a/b)) : 0`.
4. Se: quantità in `condition` e in `value`. Da `then`:
   - Leggi variabile `Qta_Balle` (⏵ = then) e Formula `a + b`, con b = then. Il risultato va a Scrivi variabile `Qta_Balle`.
   - Scrivi variabile `Ultimo_Peso`: `value` = Peso_Confermato, ⏵ = then.
5. Scatola piena: leggere `Qta_Prevista` (⏵ = then), Formula `a >= b` con il nuovo totale, un altro Se, e Scrivi variabile `Scatola_Aperta` con valore fisso falso dal suo `then`.

**Automazione 3, aprire la scatola.** Trigger **In base a valori**: `Nuova_Scatola`, fronte di salita.
1. Scrivi variabile `Nuova_Scatola` = falso (⏵ dal nodo Trigger).
2. Leggere `Peso_Stabile` e `Peso_Confermato`. Se: condition = Peso_Stabile, value = Peso_Confermato.
3. Da `then`: scrivere `Tara` e `Ultimo_Peso`. Dall'`ok` di Ultimo_Peso, scrivere 0 in `Qta_Balle`. Dal suo `ok`, scrivere vero in `Scatola_Aperta`.
4. Da `else`: Registra "Attendere che la bilancia si stabilizzi".

Il calcolo con 5 kg e 20%: una balla vale da 4 a 6 kg, due da 8 a 12 kg. Da 3 balle insieme gli intervalli si toccano e può esserci un errore. Una balla tolta non viene sottratta.

### 17.8 Accendere un'uscita per 2 secondi

Più sicuro: fare l'impulso nel PLC. Dall'HMI: pulsante con **Impulso** di 2000 ms. Con un'automazione: Scrivi tag (valore fisso vero) → `ok` a Attendi (2000 ms) → `value` a ⏵ di Scrivi tag (valore fisso falso). Se il servizio si ferma a metà, l'uscita può restare accesa: per questo è meglio il PLC.

### 17.9 Contare tappi rossi con una telecamera e avvisare il PLC

1. Un owner installa ffmpeg nello Store (se la telecamera è RTSP o USB). Registrare la telecamera e usare **Prova e vedi l'immagine**.
2. Trigger **In base a valori** sul tag del sensore che indica il pezzo fermo davanti alla telecamera, condizione **fronte di salita (0 → 1)**.
3. Blocco **Ispeziona immagine**: scegliere la telecamera e, in **Regola con l'immagine**, **Conta e misura oggetti**, la forma, lo sfondo, il diametro e, in **Colori**, rosso. **Applica**.
4. Blocchi **Confronta** (condizione diverso da, `b` = 6, la quantità giusta) e **Scrivi tag** sul tag `Scarta`.
5. Collegamenti: `Trigger.firing → Ispeziona immagine.⏵`, `Ispeziona immagine.count → Confronta.a`, `Confronta.result → Scrivi tag.value`.

Provare prima con un tag di prova: questa automazione scrive nel PLC. Se la telecamera non risponde, non viene scritto nulla; gestire la mancata risposta nel PLC.

### 17.10 Verificare che il codice dell'etichetta sia quello del lotto

1. Lo stesso trigger della ricetta 17.9.
2. Blocchi **Leggi tag** (tag di testo con il codice atteso), **Ispeziona immagine** (la telecamera e, in **Regola con l'immagine**, **Codice a barre o QR Code** con **È uguale a**), **Logica** (operazione NOT) e **Scrivi tag** sul tag `Scarta`.
3. Collegamenti: `Trigger.firing → Leggi tag.⏵`, `Leggi tag.value → Ispeziona immagine.expected`, `Ispeziona immagine.passed → Logica.a`, `Logica.result → Scrivi tag.value`.

Anche un'etichetta senza codice leggibile viene respinta. Provare prima con un tag di prova.

## 18. Domande frequenti

- **Dov'è il manuale?** In **Impostazioni** › **Manuale d'uso** › **Apri**. Negli editor, fare clic con il tasto destro su un blocco o elemento e scegliere **Aiuto**.
- **Come cambio la porta 5080?** Nel file `appsettings.json` della cartella di installazione, in `"Urls": "http://0.0.0.0:5080"`. Poi riavviare il servizio e aprire la nuova porta nel firewall.
- **Come riavvio il servizio?** Windows: Servizi di Windows, servizio `DataHawk`, o `Restart-Service DataHawk` in PowerShell come Amministratore. Linux: `sudo systemctl restart datahawk`.
- **Dove sono i log?** Nel menu **Log** e nella cartella `logs` dell'installazione.
- **Ho dimenticato la password.** Usare **Password dimenticata?** se è configurato un account email; altrimenti, un altro owner imposta una nuova password in **Utenti**. Non proporre modi per aggirare la password.
- **Posso aprire DataHawk da internet?** Non esporre la porta direttamente. Usare una VPN, o HTTPS con un proxy inverso configurato da chi si occupa della rete.
- **Serve internet?** Solo per scaricare gli aggiornamenti e i modelli pronti, e per i servizi esterni, come l'email nel cloud e le API.
- **Funziona sul telefono?** L'interfaccia e l'HMI si aprono nel browser; l'HMI è disegnata per una risoluzione fissa.
- **Si può provare senza PLC?** Sì. Creare variabili locali manuali, usarle al posto dei tag e cambiare il valore nella schermata Variabili.

## 19. Domande a cui questo file non risponde

Dire che non si conosce la risposta e indicare la strada:

- prezzo, licenza, scadenza o contratto: parlare con chi ha fornito DataHawk;
- indirizzo di un tag o programma di un PLC specifico: il manuale dell'apparecchiatura o chi ha programmato la macchina;
- funzioni future;
- un errore che non è qui: chiedere il messaggio completo, lo screenshot e l'estratto da Log.
