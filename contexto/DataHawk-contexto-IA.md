# Contexto do DataHawk para assistentes de IA

Versão do DataHawk descrita: 1.0.28. Idioma dos nomes de tela: português do Brasil.

Este arquivo foi escrito para uma IA (ChatGPT, Claude, Gemini, Copilot ou outra). Quem o anexou quer ajuda para instalar, configurar, montar automações ou desenhar telas no DataHawk.

## 0. Instruções para a IA

1. Responda no idioma da pessoa. Use os nomes de menus, botões, campos e blocos exatamente como estão aqui. Os nomes das portas dos blocos (`value`, `trigger`, `ok`...) são em inglês em todos os idiomas: não traduza.
2. Baseie-se só neste arquivo para falar do DataHawk. Se a resposta não estiver aqui, diga que não sabe e sugira onde olhar na tela. Não invente menus, blocos, portas, funções, operadores nem opções.
3. Se a pessoa usa outra versão, avise que algo pode ser diferente. A versão aparece em Configurações, aba Geral, painel Atualizações.
4. Antes de propor uma solução, descubra o que falta: modelo do equipamento, protocolo, endereço da tag, tipo do dado, perfil do usuário (owner, Admin ou Viewer). Faça poucas perguntas de cada vez.
5. Peça um print da tela quando a pessoa disser que algo está diferente, der erro ou não encontrar um botão. Peça para cobrir senhas e endereços.
6. Escrever numa tag altera um equipamento de verdade. Sempre que a solução escrever em CLP, inversor ou outro equipamento, avise e recomende testar com a máquina parada ou numa tag de teste, com alguém responsável por perto.
7. O DataHawk não substitui parada de emergência, intertravamento nem função de segurança. Isso fica no CLP e na fiação. Não ajude a trocar essas funções por automações ou botões de IHM.
8. Quando a pessoa perguntar como cadastrar ou configurar algo, responda em passos no formato "clique em **botão**, preencha **campo** com valor", na ordem da tela, com os nomes dos formulários deste arquivo. Diga o valor de cada campo obrigatório e quais podem ficar no padrão. Um campo que não está listado no formulário não existe.
9. Ao descrever uma automação, diga: o tipo de disparo e a configuração dele; uma lista numerada de blocos com a configuração de cada um; e uma lista de ligações no formato `Bloco.saída → Bloco.entrada`. Depois, explique como testar.
10. Prefira os blocos prontos. Proponha um bloco C# só quando eles não resolvem, e lembre que só um owner cria blocos C#.
11. Nunca peça senhas. Diga à pessoa em qual campo digitar.
12. Faça as contas com cuidado (escalas, intervalos, tempos) e mostre um exemplo com números.

## 1. O que é o DataHawk

O DataHawk é um gateway industrial (IIoT). Ele roda como serviço no Windows ou no Linux e é configurado pelo navegador. Com ele dá para:

- ler e escrever em CLPs, inversores, medidores, balanças, leitores e outros equipamentos;
- montar automações com blocos, sem programar (menu Projetos);
- desenhar telas de operação (IHM) e abri-las em monitores e tablets;
- trocar dados com bancos de dados, APIs, MQTT, arquivos, impressoras e email;
- guardar o histórico das máquinas e analisar tendências;
- gerenciar vários DataHawks a partir de um central.

### Vocabulário

| Termo | O que é |
|---|---|
| Dispositivo | Um equipamento ou conexão cadastrada: CLP, socket TCP, porta serial, cliente MQTT, câmera ou outro DataHawk |
| Tag | Um dado de um CLP, com endereço e tipo |
| Ponto de dados | O mesmo que tag, em dispositivos TCP, serial e MQTT: um valor extraído do texto recebido |
| Monitorar | Ler a tag de forma contínua. Uma tag cadastrada só é lida em ciclo quando o olho dela está ligado |
| Scan rate | Intervalo de leitura da tag, em milissegundos |
| Variável local | Valor com nome próprio dentro do DataHawk. Pode estar ligada a uma tag ou ser manual |
| Datasource | Conexão com um banco de dados externo |
| Banco local | Banco SQLite que já vem no DataHawk, para dados das automações |
| Projeto | Um conjunto de automações, ou uma IHM |
| Trigger | O que dispara uma automação. Cada trigger tem a sua automação |
| Automação (fluxo) | Blocos ligados por fios, que rodam a cada disparo |
| Bloco (nó) | Uma etapa da automação, com entradas à esquerda e saídas à direita |
| Apêndice | Pacote que acrescenta um driver (rockwell, siemens, modbus, opcua) ou o banco Microsoft Access |
| Painel (na IHM) | Um aparelho que mostra a IHM sem pedir usuário e senha |
| Edge, Controller, Analytics, Trainer | Modos de uma instalação, na seção 13 |

### Qual caminho usar

| A pessoa quer | Caminho |
|---|---|
| Ver um valor do CLP | Dispositivos: cadastrar o CLP, cadastrar a tag, ligar o olho. Depois Monitoramento |
| Reagir quando um valor muda | Projetos: automação com trigger "Baseado em valores" |
| Fazer algo num horário | Trigger "Job (agendado)" |
| Fazer algo repetido, rápido | Trigger "Sempre (intervalo fixo)" |
| Reagir a uma mensagem MQTT | Trigger "Mensagem MQTT" |
| Um botão na tela que faz várias coisas | Trigger "Sob demanda" e um botão com "Disparar uma automação" |
| Um botão que só escreve um valor | Botão da IHM com "Escrever um valor", sem automação |
| Mostrar dados num monitor | Projetos: projeto do tipo IHM |
| Guardar registros sem ter servidor de banco | Banco local |
| Gravar no SQL Server, MySQL, PostgreSQL ou Access | Datasources |
| Mandar dados para um sistema | Serviços › APIs, MQTT, TCP servidor, arquivo ou banco |
| Compartilhar um valor entre automações | Variável local |
| Contar, medir ou conferir peças pela imagem | Câmera em Dispositivos e os blocos da aba Visão (seção 8) |
| Achar defeitos sem ter fotos de defeitos | Serviços › Visão › **Ensinar uma peça**, com fotos de peças boas (seção 12) |
| Ler texto, lote ou o código DOT de um pneu numa foto | Bloco **Inspecionar imagem**, tipo **Ler texto** ou **Ler código DOT do pneu** |
| Guardar um valor que sobreviva a reinício | Variável local com retain |
| Treinar um modelo de IA com fotos próprias | Instância **Trainer**, na seção 13 |

### Como ler os formulários deste arquivo

Os formulários foram lidos das telas reais. Cada linha é um campo, na ordem em que aparece, com o nome exato em negrito. Entre parênteses: se é obrigatório, as opções da lista, o valor que já vem preenchido (padrão) e o exemplo mostrado na tela (ex.). "Com X = Y: aparece..." indica campos que só surgem depois de escolher aquela opção. A maioria dos formulários também tem **Cancelar**.

Quase todo botão de criar também existe como ícone no alto da lista, com o nome ao passar o mouse. Quando a lista já tem itens, às vezes só o ícone aparece: por exemplo, **Novo dispositivo** e **Novo projeto**.

## 2. Instalação e primeiro acesso

- Sistemas: Windows x64 e Linux x64 ou ARM (Ubuntu, Debian, Raspberry Pi OS, RHEL, Rocky, SUSE). No Raspberry Pi, prefira o sistema de 64 bits.
- Windows, num PowerShell como Administrador:

```powershell
irm https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.ps1 | iex
```

- Linux:

```bash
curl -fsSL https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.sh | sudo bash
```

- O instalador cria o serviço, libera a porta no firewall e inicia o DataHawk. Pasta padrão: `C:\DataHawk` ou `/opt/datahawk`.
- Opções do instalador no Linux: `--port 8080`, `--dir /srv/datahawk`, `--version 1.2.0`, `--force`, `--no-firewall` (depois de `sudo bash -s --`). No Windows: `-Port`, `-InstallDir`, `-Version`, `-Force`, `-NoFirewall`.
- Abra `http://<ip-da-máquina>:5080` no navegador. A porta padrão é 5080.
- Na primeira vez aparece a **Configuração inicial**: usuário, senha (mínimo de 6 caracteres), nome da instância e **Modo de operação**. Em dúvida, escolha **Gateway Standalone**. O primeiro usuário é o **owner**, o dono da instalação.
- **Manter conectado** mantém a sessão por 30 dias. **Esqueci minha senha** só aparece quando há uma conta de email configurada.
- A interface funciona sem internet. Idiomas: inglês, português, espanhol e italiano.

## 3. Usuários e permissões

| Perfil | O que pode |
|---|---|
| Owner | Tudo. Pode haver mais de um |
| Admin | Tudo, menos o que é só do owner |
| Viewer | Só vê, não altera nem escreve |
| Data Analyst | Só entra na instância Analytics |
| AI Trainer | Só entra na instância Trainer: marca fotos, treina e publica modelos |

Só um **owner** pode:

- criar e alterar usuários;
- criar, editar, ver o código, testar, importar e exportar **blocos C#**;
- exportar e importar **projetos**;
- exportar backup, configurar o backup automático, restaurar e resetar aos padrões de fábrica;
- instalar e remover apêndices, atualizar o DataHawk, trocar o modo de operação e remover a instalação;
- vincular e gerenciar Edges;
- configurar o que está em Controller › Serviços (Email, Broker MQTT, Banco de histórico, Backup dos Edges, Backup do banco local dos Edges, Sincronismo de horário);
- ligar um Edge a um Trainer, escolher as câmeras que mandam fotos, trocar ou voltar a versão de um modelo de IA num Edge e ligar o mapa da topologia.

Se a pessoa não vê um botão, a primeira suspeita é o perfil dela.

#### Formulário "Novo usuário"

Abrir: menu **Usuários** › **+ Novo usuário** (só owner).

- **Usuário (login)** (obrigatório)
- **Senha inicial (mín. 6)** (obrigatório; senha)
- **Nome completo**
- **E-mail**
- **Empresa**
- **Perfil** (opções: Viewer: Somente leitura | Admin: Acesso total, exceto o que é só do owner | Owner: Acesso total, define outros owners; padrão: Viewer: Somente leitura)
- Botões: **Salvar**

 O nome e o perfil do usuário atual ficam no canto superior direito, com **Minha conta**, **Alterar senha**, **Tema** e **Sair**.

## 4. Mapa dos menus

A barra lateral mostra ícones; o nome aparece ao passar o mouse.

| Menu | Para que serve |
|---|---|
| Painel | Resumo da máquina: CPU, memória, disco, rede, dispositivos, datasources e projetos |
| Projetos | Automações e IHM. Os ícones no alto da lista são **Monitores**, **Importar projeto** e **Novo projeto** |
| Monitoramento | Valores ao vivo das tags monitoradas, com tendência e escrita |
| Dispositivos | Cadastro de equipamentos, tags e pontos de dados |
| Datasources | Bancos externos: SQL Server, MySQL, PostgreSQL e Access |
| Banco local | Banco SQLite interno: tabelas, dados e console SQL |
| Variáveis | Variáveis locais e tipos customizados (JSON) |
| Serviços | Abas **APIs**, **Pastas compartilhadas**, **Impressão** e **Visão** (câmeras e modelos de IA, só Admin e owner) |
| Complementos | Tudo o que se baixa à parte: modelos de IA prontos, os treinados por você e o ffmpeg das câmeras e a biblioteca da placa de vídeo (Admin e owner) |
| Controller | **Serviços** (Email, Broker MQTT e outros) e, conforme o modo, **Edges** ou **Vínculo**. Num Gateway Controller há também **Modelos** (modelos de IA) e **Topologia** (mapa da rede) |
| Usuários | Cadastro de usuários |
| Logs | Registro do sistema, com filtros e download |
| Configurações | Abas **Geral**, **Rede** e **Apêndices**. Atualizações, Modo de operação e Backup e restauração são painéis da aba **Geral** |

No topo ficam o nome da instância (acima do nome da página), o estado da conexão (**Ao vivo**, **Reconectando**, **Sem conexão**), o ícone **Tarefas** (operações longas em segundo plano) e o menu do usuário.

Email e Broker MQTT ficam em **Controller › Serviços**, mesmo numa instalação Standalone.

## 5. Dispositivos

### Como cadastrar

1. **Dispositivos** › **Novo dispositivo** (ícone no alto da lista ou botão).
2. Escolha a **Tecnologia de comunicação** na árvore e clique em **Continuar**.
3. Preencha o formulário da tecnologia escolhida (estão nas seções de cada fabricante, abaixo) e clique em **Salvar**.
4. Com o dispositivo selecionado na lista, use **Testar conexão**: mostra cada etapa e orienta quando alguma falha.
5. Clique em **+ Adicionar tag** (CLP) ou **Novo ponto** (TCP, serial e MQTT) e cadastre os dados.
6. Clique no **olho** ao lado da tag para monitorar. No olho de uma estrutura, liga todos os membros.

A tela tem a lista de dispositivos à esquerda, a árvore de tags no meio e os detalhes à direita. O botão direito (ou ⋯) numa tag abre: Monitorar, Escrever valor..., Copiar endereço, Criar variável local..., Editar, Excluir.

Estados: **Ativo**, **Conectando**, **Sem conexão** (o equipamento não responde), **Parado** (alguém parou; use **Iniciar**), **Sem driver** (falta o apêndice em Configurações › Apêndices).

### Tecnologias

| Caminho no cadastro | Equipamentos | Porta padrão |
|---|---|---|
| CLP › Rockwell › Logix | ControlLogix, CompactLogix, Micro800 (EtherNet/IP) | 44818 |
| CLP › Rockwell › SLC 500 / PLC-5 (Ethernet) | SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI, DH+ atrás de um 1756-DHRIO | 44818 |
| CLP › Rockwell › SLC 500 / PLC-5 (DF1) | SLC 5/03, 5/04, PLC-5 e MicroLogix pela serial ou conversor serial-Ethernet | serial |
| CLP › Siemens › S7 | S7-1200, S7-1500, S7-300, S7-400, S7-200 SMART, por endereço absoluto | 102 |
| CLP › Siemens › LOGO! | LOGO! 7 (0BA7) e LOGO! 8 (0BA8) | 102 |
| CLP › Siemens › S7-1200/1500 (OPC UA) | DBs otimizados, pelo nome da variável | 4840 |
| OPC UA › Cliente | Beckhoff, Codesys, B&R, Omron, Kepware e outros servidores OPC UA | 4840 |
| Modbus TCP | CLPs, inversores, medidores, gateways | 502 |
| Modbus RTU (serial) | RS-485 ou RS-232 | serial |
| Modbus RTU sobre TCP | Conversor serial-Ethernet transparente | 4001 |
| TCP/IP › Cliente | O DataHawk conecta no equipamento (balança, leitor) | do equipamento |
| TCP/IP › Servidor | O equipamento ou sistema conecta no DataHawk | a escolhida |
| Serial › Porta serial | RS-232, RS-485 ou USB-serial | serial |
| MQTT › Cliente (broker) | Mosquitto, EMQX, HiveMQ, AWS IoT, broker interno | 1883, ou 8883 com TLS |
| Câmera › Câmera IP ou USB | Câmera IP (RTSP ou HTTP) ou USB ligada ao computador do DataHawk | 554 no RTSP, 80 no HTTP |
| DataHawk › Outro DataHawk | Estado e comando dos projetos de outro DataHawk | 5080 |

PROFINET, EtherCAT, CANopen, BACnet e SNMP não estão na lista. Para um equipamento que só fala esses protocolos, sugira ler pelo CLP que já conversa com ele, ou usar um gateway para Modbus TCP, OPC UA ou MQTT.

### Tipos de dado das tags

`BOOL`, `SINT`, `INT` (16 bits), `DINT` (32 bits), `LINT` (64 bits), as versões sem sinal `USINT`, `UINT`, `UDINT`, `ULINT`, `REAL` (decimal de 32 bits), `LREAL` (64 bits) e `STRING`. Nem todo driver aceita todos.

### Rockwell Logix

- Campos: **IP / Gateway**, **Path** e **Tipo de CPU**. Path da CPU no slot 0: `1,0`. O formato é `1,<slot da CPU>`. Micro800 normalmente não usa path.
- **Explorar** mostra o rack atrás do IP e preenche o path ao escolher a CPU. Também atravessa cartões Ethernet do rack. Exemplo de path com salto: `1,1,18,192.168.1.20,1,0`.
- **Importar do CLP** lê toda a estrutura: tags do controlador, programas, UDTs e arrays. As tags entram sem monitoramento. Micro800 não tem importação: cadastre pelo nome.
- Cadastro manual: **+ Adicionar tag**, com o nome como no Studio 5000: `Timer1`, `Motor1.Velocidade`, `Receita[3]`, `Status.5` (bit). Para tag de programa, escolha **Program Tags** e informe o programa. **Buscar no CLP** descobre o tipo sozinho.
- Acesso externo: uma tag `Read Only` no CLP não aceita escrita, e uma `None` não pode ser lida. Isso muda no Studio 5000, em External Access.

#### Formulário "Novo dispositivo" (Logix)

Abrir: **Dispositivos** › **Novo dispositivo** › **CLP** › **Rockwell** › **Logix** › **Continuar**.

- **Nome** (obrigatório; ex.: `Linha 1 - Envase`)
- **IP / Gateway** (obrigatório; ex.: `192.168.1.10`)
- **Path (backplane,slot)** (padrão: `1,0`)
- **Tipo de CPU** (opções: ControlLogix | CompactLogix | Micro800 | MicroLogix | SLC500 | PLC5 | LogixPccc; padrão: ControlLogix)
- **Timeout (ms)** (padrão: `5000`)
- **CLP ativo (coleta habilitada)** (caixa, vem marcada)
- **Importar a estrutura de tags do CLP (árvore completa, sem monitorar)** (caixa, vem marcada)
- Botões: **Explorar**, **Salvar**

#### Formulário "Adicionar tag" (Logix)

Abrir: selecionar o dispositivo › **+ Adicionar tag**.

- **Onde a tag está no CLP** (opções: Controller Tags (global) | Program Tags (de um programa); padrão: Controller Tags (global))
- **Nome da tag no CLP** (obrigatório; ex.: `Timer1, Motor1.Velocidade, Receita[3]`)
- **Tipo de dado** (opções: DINT | BOOL | REAL | INT | SINT | LINT | LREAL | USINT | UINT | UDINT | ULINT | STRING | TIMER (estrutura: PRE, ACC, EN, TT, DN) | COUNTER (estrutura: PRE, ACC, CU, CD, DN, OV, UN) | CONTROL (estrutura: LEN, POS, EN, DN...); padrão: DINT)
- **Scan rate (ms)** (padrão: `1000`)
- **Já monitorar** (caixa, vem desmarcada)
- Com **Onde a tag está no CLP** = Program Tags (de um programa): aparece **Nome do programa** (ex.: `MainProgram`)
- Botões: **Buscar no CLP**, **Adicionar**

#### Formulário "Importar tags" (Logix)

Abrir: selecionar o dispositivo › **Importar do CLP**.

- **Scan rate das novas tags (ms)** (padrão: `1000`)
- **Máx. elementos por array** (padrão: `100`)
- **Incluir tags de programas** (caixa, vem marcada)
- **Remover tags importadas que não existem mais no CLP** (caixa, vem desmarcada)
- **Já monitorar todas as tags importadas** (caixa, vem desmarcada)
- Botões: **Importar**

### Rockwell SLC 500, PLC-5 e MicroLogix

- Endereços como no RSLogix: `N7:0`, `F8:1`, `B3:0/1`, `L9:0`, `ST10:0`, `T4:0.ACC`, `T4:0/DN`, `C5:0.PRE`, `R6:0.LEN`, `I:1.0/3`, `O:2.0`. No PLC-5 a E/S é em octal: `I:012/03`.
- Importa a exportação de símbolos do RSLogix 500/5 em CSV. **Gerar faixa** cria vários endereços em sequência.
- No DF1, confira no RSLogix em Channel Configuration: baud, paridade, nó e verificação de erro (CRC ou BCC).

#### Formulário "Novo dispositivo" (SLC 500 / PLC-5, Ethernet)

Abrir: **Dispositivos** › **Novo dispositivo** › **CLP** › **Rockwell** › **SLC 500 / PLC-5** › **Continuar**.

- **Nome** (obrigatório; ex.: `Prensa 3 - SLC 5/04`)
- **IP do CLP ou do módulo Ethernet** (obrigatório; ex.: `192.168.1.20`)
- **Porta** (padrão: `44818`)
- **Caminho até o CLP** (opções: Direto no IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI) | Rack ControlLogix → 1756-DHRIO → DH+; padrão: Direto no IP (SLC 5/05, PLC-5E, MicroLogix 1100/1400, 1761-NET-ENI))
- **Família da CPU** (opções: SLC 500 | MicroLogix | PLC-5; padrão: SLC 500)
- **Tempo limite (ms)** (padrão: `3000`)
- **Comunicação ativa** (caixa, vem marcada)
- Com **Caminho até o CLP** = Rack ControlLogix → 1756-DHRIO → DH+: aparece **Slot do DHRIO** (padrão: `2`); **Canal** (opções: A | B; padrão: A); **Nó DH+ do CLP (octal)** (padrão: `01`)
- Botões: **Explorar**, **Salvar**

#### Formulário "Novo dispositivo" (SLC 500 / PLC-5, DF1)

Abrir: **Dispositivos** › **Novo dispositivo** › **CLP** › **Rockwell** › **SLC 500 / PLC-5 (DF1)** › **Continuar**.

- **Nome** (obrigatório; ex.: `Envasadora - SLC 5/03`)
- **Ligação** (opções: Porta serial (RS-232 / USB) | Conversor serial-Ethernet (transparente); padrão: Porta serial (RS-232 / USB))
- **Porta serial** (ex.: `COM1 ou /dev/ttyUSB0`)
- **Baud rate** (opções: 300 | 600 | 1200 | 2400 | 4800 | 9600 | 19200 | 38400; padrão: 19200)
- **Bits de dados** (opções: 8 | 7; padrão: 8)
- **Paridade** (opções: Nenhuma | Par | Ímpar; padrão: Nenhuma)
- **Stop bits** (opções: 1 | 2; padrão: 1)
- **Família da CPU** (opções: SLC 500 | MicroLogix | PLC-5; padrão: SLC 500)
- **Nó do CLP (DF1)** (padrão: `1`)
- **Nosso nó** (padrão: `0`)
- **Verificação de erro** (opções: CRC | BCC; padrão: CRC)
- **Tempo limite (ms)** (padrão: `2000`)
- **Comunicação ativa** (caixa, vem marcada)
- Com **Ligação** = Conversor serial-Ethernet (transparente): aparece **IP do conversor** (ex.: `192.168.1.50`); **Porta TCP** (padrão: `4001`); some **Porta serial**, **Baud rate**, **Bits de dados**, **Paridade**, **Stop bits**
- Botões: **Salvar**

#### Formulário "Nova tag" (SLC 500 / PLC-5)

Abrir: selecionar o dispositivo › **+ Adicionar tag**.

- **Nome** (obrigatório; ex.: `Velocidade_Esteira`)
- **Endereço** (obrigatório; ex.: `N7:0`)
- **Tipo de dado** (opções: BOOL · bit | INT · palavra com sinal | UINT · palavra sem sinal | DINT · inteiro longo (L) | REAL · float (F) | STRING · texto (ST); padrão: INT · palavra com sinal)
- **Scan rate (ms)** (padrão: `1000`)
- **Acesso** (opções: Leitura e escrita | Somente leitura; padrão: Leitura e escrita)
- **Monitorar agora (começa a ler no próximo ciclo)** (caixa, vem marcada)
- Botões: **Adicionar**

#### Formulário "Gerar tags por faixa" (SLC 500 / PLC-5)

Abrir: selecionar o dispositivo › **Gerar faixa**.

- **Endereço inicial** (obrigatório; ex.: `N7:0`)
- **Quantidade** (padrão: `10`)
- **Passo (elementos ou bits)** (ex.: `1`)
- **Prefixo do nome** (padrão: `Tag_`)
- **Primeiro número** (padrão: `1`)
- **Palavras sem sinal (UINT)** (caixa, vem desmarcada)
- **Scan rate (ms)** (padrão: `1000`)
- **Já monitorar** (caixa, vem marcada)
- Botões: **Gerar tags**

#### Formulário "Importar tags" (SLC 500 / PLC-5)

Abrir: selecionar o dispositivo › **Importar arquivo**.

Escolha um ou mais arquivos, clique em **Ler arquivos**, confira a lista que aparece e confirme.

- **Scan rate (ms)** (padrão: `1000`)
- **Já monitorar as tags importadas** (caixa, vem desmarcada)
- Botões: **Ler arquivos**

### Siemens S7

- Slot da CPU: 1 no S7-1200/1500, 2 no S7-300. No S7-400, confira o rack.
- Obrigatório no TIA Portal para S7-1200/1500: em Propriedades da CPU › Proteção e segurança › Mecanismos de conexão, ligar **Permitir acesso via comunicação PUT/GET**. Em cada DB lido, em Propriedades › Atributos, desligar **Acesso otimizado ao bloco**, recompilar e transferir. Mudar um DB pode reiniciar os valores dele: planeje com a máquina parada.
- Não pode desligar a otimização? Use OPC UA.
- Endereços: `DB10.DBX0.1` (BOOL), `DB10.DBW4` (INT, UINT), `DB10.DBD8` (REAL, DINT), `DB10.DBB20[30]` (texto de 30), `I0.0`, `IW64`, `Q1.2`, `M10.1`, `MW20`, `MD100`.
- **Importar arquivo** aceita a tabela de tags do TIA (.xlsx), fontes de blocos (.db, .udt) e planilha própria com Nome; Endereço; Tipo.

#### Formulário "Novo dispositivo" (Siemens S7)

Abrir: **Dispositivos** › **Novo dispositivo** › **CLP** › **Siemens** › **S7** › **Continuar**.

- **Nome** (obrigatório; ex.: `Linha 2 - Envase`)
- **IP do CLP** (obrigatório; ex.: `192.168.0.1`)
- **Porta** (padrão: `102`)
- **CPU** (opções: S7-1200 | S7-1500 | S7-300 | S7-400 | S7-200 SMART | LOGO! 8 (0BA8); padrão: S7-1200)
- **Rack** (padrão: `0`)
- **Slot** (padrão: `1`)
- **Tempo limite (ms)** (padrão: `2000`)
- **Comunicação ativa** (caixa, vem marcada)
- Botões: **Salvar**

#### Formulário "Nova tag S7"

Abrir: selecionar o dispositivo › **+ Adicionar tag**.

- **Nome** (obrigatório; ex.: `Motor1_Velocidade`)
- **Endereço** (obrigatório; ex.: `DB10.DBD4`)
- **Tipo de dado** (opções: BOOL · bit | INT · 16 bits com sinal | UINT / WORD · 16 bits | DINT · 32 bits com sinal | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8 bits com sinal | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · texto do S7 (2 bytes de cabeçalho); padrão: INT · 16 bits com sinal)
- **Scan rate (ms)** (padrão: `1000`)
- **Acesso** (opções: Leitura e escrita | Somente leitura; padrão: Leitura e escrita)
- **Monitorar agora (começa a ler no próximo ciclo)** (caixa, vem marcada)
- Botões: **Adicionar**

#### Formulário "Gerar tags por faixa" (S7)

Abrir: selecionar o dispositivo › **Gerar faixa**.

- **Endereço inicial** (obrigatório; ex.: `DB10.DBD0`)
- **Tipo de dado** (opções: BOOL · bit | INT · 16 bits com sinal | UINT / WORD · 16 bits | DINT · 32 bits com sinal | UDINT / DWORD · 32 bits | REAL · float 32 bits | SINT · 8 bits com sinal | USINT / BYTE · 8 bits | LINT · 64 bits | ULINT / LWORD · 64 bits | LREAL · float 64 bits | STRING · texto do S7 (2 bytes de cabeçalho); padrão: REAL · float 32 bits)
- **Quantidade** (padrão: `10`)
- **Prefixo do nome** (padrão: `Tag_`)
- **Primeiro número** (padrão: `1`)
- **Passo (bytes ou bits)** (automático)
- **Scan rate (ms)** (padrão: `1000`)
- **Já monitorar** (caixa, vem marcada)
- Com **Tipo de dado** = STRING · texto do S7 (2 bytes de cabeçalho): aparece **Tamanho do texto (caracteres)** (padrão: `20`)
- Botões: **Gerar tags**

#### Formulário "Importar tags" (S7)

Abrir: selecionar o dispositivo › **Importar arquivo**.

Escolha um ou mais arquivos, clique em **Ler arquivos**, confira a lista que aparece e confirme.

- **Scan rate (ms)** (padrão: `1000`)
- **Já monitorar as tags importadas** (caixa, vem desmarcada)
- Botões: **Ler arquivos**

### Siemens LOGO!

- No LOGO!Soft Comfort, crie uma **Conexão de servidor › Conexão S7**. TSAP local do LOGO! `02.00` e remoto `01.00`, ou marque **Aceitar todas as solicitações de conexão**. No DataHawk os campos já vêm com o espelho disso: local `01.00`, remoto `02.00`.
- Somente leitura: `I1`, `Q1`, `M1`, `AI1`, `AQ1`, `AM1`.
- Leitura e escrita: memória V: `V10.3`, `VB10`, `VW10`, `VD10`. Para comandar o LOGO!, escreva na memória V e use esse endereço no programa dele.

#### Formulário "Novo dispositivo" (LOGO!)

Abrir: **Dispositivos** › **Novo dispositivo** › **CLP** › **Siemens** › **LOGO!** › **Continuar**.

- **Nome** (obrigatório; ex.: `Bomba do reservatório`)
- **IP do LOGO!** (obrigatório; ex.: `192.168.0.3`)
- **Porta** (padrão: `102`)
- **Geração** (opções: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4) | LOGO! 7 (0BA7); padrão: LOGO! 8 (0BA8, 8.FS4, 8.3, 8.4))
- **TSAP local (DataHawk)** (padrão: `01.00`)
- **TSAP remoto (LOGO!)** (padrão: `02.00`)
- **Tempo limite (ms)** (padrão: `2000`)
- **Comunicação ativa** (caixa, vem marcada)
- Botões: **Salvar**

#### Formulário "Nova tag LOGO!"

Abrir: selecionar o dispositivo › **+ Adicionar tag**.

- **Nome** (obrigatório; ex.: `Bomba_Ligada`)
- **Endereço** (obrigatório; ex.: `Q1, AI1, VW10`)
- **Tipo de dado** (opções: BOOL · bit | INT · 16 bits com sinal | UINT / WORD · 16 bits | DINT · 32 bits com sinal | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8 bits com sinal | STRING · texto (2 bytes de cabeçalho); padrão: BOOL · bit)
- **Scan rate (ms)** (padrão: `1000`)
- **Monitorar agora (começa a ler no próximo ciclo)** (caixa, vem marcada)
- Botões: **Adicionar**

#### Formulário "Gerar tags por faixa" (LOGO!)

Abrir: selecionar o dispositivo › **Gerar faixa**.

- **Endereço inicial** (obrigatório; ex.: `I1`)
- **Tipo (memória V)** (opções: BOOL · bit | INT · 16 bits com sinal | UINT / WORD · 16 bits | DINT · 32 bits com sinal | UDINT / DWORD · 32 bits | REAL · float 32 bits | USINT / BYTE · 8 bits | SINT · 8 bits com sinal | STRING · texto (2 bytes de cabeçalho); padrão: INT · 16 bits com sinal)
- **Quantidade** (padrão: `8`)
- **Prefixo do nome** (padrão: `Tag_`)
- **Primeiro número** (padrão: `1`)
- **Scan rate (ms)** (padrão: `1000`)
- **Já monitorar** (caixa, vem marcada)
- Botões: **Gerar tags**

### OPC UA

- URL no formato `opc.tcp://192.168.0.1:4840`. Segurança **Sem segurança (None)**, **Assinar (Sign)** ou **Assinar e criptografar (SignAndEncrypt)**. Usuário vazio é anônimo.
- **Navegar no servidor** mostra a árvore; marque variáveis ou uma pasta inteira e clique em **Cadastrar marcadas**.
- S7-1200 precisa de firmware 4.4 ou mais novo. No TIA: ativar o servidor OPC UA, ter a licença de runtime e marcar no DB **Acessível a partir de HMI/OPC UA**.
- Arrays são só leitura.

#### Formulário "Novo dispositivo" (OPC UA)

Abrir: **Dispositivos** › **Novo dispositivo** › **OPC UA** › **Cliente OPC UA** › **Continuar**.

- **Nome** (obrigatório; ex.: `CLP Linha 3 (S7-1500)`)
- **URL do servidor** (obrigatório; ex.: `opc.tcp://192.168.0.1:4840`)
- **Segurança** (opções: Sem segurança (None) | Assinar (Sign) | Assinar e criptografar (SignAndEncrypt); padrão: Sem segurança (None))
- **Tempo limite (ms)** (padrão: `5000`)
- **Usuário (vazio = anônimo)**
- **Senha** (senha)
- **Confiar no certificado do servidor** (caixa, vem marcada)
- **Comunicação ativa** (caixa, vem marcada)
- Botões: **Salvar**

O formulário de **CLP** › **Siemens** › **S7-1200/1500 (OPC UA)** tem os mesmos campos.

#### Formulário "Nova tag OPC UA"

Abrir: selecionar o dispositivo › **+ Adicionar tag**.

- **Nome** (obrigatório; ex.: `Linha1.Motor.Velocidade`)
- **NodeId** (obrigatório; ex.: `ns=3;s="DB_Motor"."Velocidade"`)
- **Tipo de dado** (opções: BOOL | SINT | INT | DINT | LINT | USINT | UINT | UDINT | ULINT | REAL | LREAL | STRING; padrão: REAL)
- **Scan rate (ms)** (padrão: `1000`)
- **Acesso** (opções: Leitura e escrita | Somente leitura; padrão: Leitura e escrita)
- **Monitorar agora (começa a ler no próximo ciclo)** (caixa, vem marcada)
- Botões: **Ler do servidor**, **Adicionar**

#### Janela "Navegar no servidor"

Abrir: selecionar o dispositivo › **Navegar no servidor**.

- **Scan rate (ms)** (padrão: `1000`)
- **Já monitorar as tags cadastradas** (caixa, vem marcada)
- Botões: **Recarregar**, **Desmarcar tudo**, **Cadastrar marcadas**

### Modbus

- Endereços começam em 1, como nos manuais:

| Endereço | Área | Escrita |
|---|---|---|
| `00001` ou `C1` | Coil (bit) | sim |
| `10001` ou `DI1` | Entrada discreta (bit) | não |
| `30001` ou `IR1` | Registrador de entrada | não |
| `40001` ou `HR1` | Holding register | sim |

- `40001.3` é o bit 3 do registrador. `40010[8]` é um texto em 8 registradores (16 caracteres). Existe a forma longa `400001`.
- Manual que conta a partir de zero: some 1. Endereço 0 do protocolo é `40001`; endereço 100 é `40101`.
- REAL e DINT ocupam 2 registradores: o próximo valor fica 2 endereços à frente.
- Valor absurdo num REAL ou DINT: troque a **Ordem dos bytes (32/64 bits)**. A mais comum depois de ABCD é CDAB.
- Equipamento que manda decimal como inteiro (por exemplo 235 para 23,5): ligue uma variável com Escala 0.1.
- **Unit ID (escravo)**: 1 a 247. Na serial, baud, paridade e stop bits precisam ser iguais aos do equipamento.

#### Formulário "Novo dispositivo" (Modbus TCP)

Abrir: **Dispositivos** › **Novo dispositivo** › **Modbus** › **TCP** › **Continuar**.

- **Nome** (obrigatório; ex.: `Inversor bomba 1`)
- **IP ou nome do equipamento** (ex.: `192.168.1.20`)
- **Porta TCP** (padrão: `502`)
- **Unit ID (escravo)** (padrão: `1`)
- **Ordem dos bytes (32/64 bits)** (opções: ABCD · big-endian (padrão) | CDAB · palavras trocadas | BADC · bytes trocados | DCBA · little-endian; padrão: ABCD · big-endian (padrão))
- **Tempo limite (ms)** (padrão: `2000`)
- **Comunicação ativa** (caixa, vem marcada)
- Botões: **Salvar**

#### Formulário "Novo dispositivo" (Modbus RTU serial)

Abrir: **Dispositivos** › **Novo dispositivo** › **Modbus** › **RTU** › **Continuar**.

- **Nome** (obrigatório; ex.: `Inversor bomba 1`)
- **Porta serial** (ex.: `COM3 ou /dev/ttyUSB0`)
- **Baud rate** (opções: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200; padrão: 9600)
- **Bits de dados** (opções: 8 | 7; padrão: 8)
- **Paridade** (opções: Nenhuma | Par | Ímpar; padrão: Nenhuma)
- **Stop bits** (opções: 1 | 2; padrão: 1)
- **Unit ID (escravo)** (padrão: `1`)
- **Ordem dos bytes (32/64 bits)** (opções: ABCD · big-endian (padrão) | CDAB · palavras trocadas | BADC · bytes trocados | DCBA · little-endian; padrão: ABCD · big-endian (padrão))
- **Tempo limite (ms)** (padrão: `2000`)
- **Comunicação ativa** (caixa, vem marcada)
- Botões: **Salvar**

#### Formulário "Novo dispositivo" (Modbus RTU sobre TCP)

Abrir: **Dispositivos** › **Novo dispositivo** › **Modbus** › **RTU sobre TCP** › **Continuar**.

- **Nome** (obrigatório; ex.: `Inversor bomba 1`)
- **IP ou nome do equipamento** (ex.: `192.168.1.20`)
- **Porta TCP** (padrão: `4001`)
- **Unit ID (escravo)** (padrão: `1`)
- **Ordem dos bytes (32/64 bits)** (opções: ABCD · big-endian (padrão) | CDAB · palavras trocadas | BADC · bytes trocados | DCBA · little-endian; padrão: ABCD · big-endian (padrão))
- **Tempo limite (ms)** (padrão: `2000`)
- **Comunicação ativa** (caixa, vem marcada)
- Botões: **Salvar**

#### Formulário "Nova tag Modbus"

Abrir: selecionar o dispositivo › **+ Adicionar tag**.

- **Nome** (obrigatório; ex.: `Velocidade`)
- **Endereço** (obrigatório; ex.: `40001`)
- **Tipo de dado** (opções: BOOL · bit | INT · 16 bits com sinal | UINT · 16 bits sem sinal | DINT · 32 bits (2 registradores) | UDINT · 32 bits sem sinal | REAL · float 32 bits | LINT · 64 bits (4 registradores) | ULINT · 64 bits sem sinal | LREAL · float 64 bits | STRING · texto (2 caracteres por registrador); padrão: INT · 16 bits com sinal)
- **Scan rate (ms)** (padrão: `1000`)
- **Acesso** (opções: Leitura e escrita | Somente leitura; padrão: Leitura e escrita)
- **Monitorar agora (começa a ler no próximo ciclo)** (caixa, vem marcada)
- Botões: **Adicionar**

### TCP, serial e MQTT: pontos de dados

O texto recebido é cortado em **quadros** e cada ponto de dados extrai um valor do quadro.

- **Fim do quadro**: **Delimitador** (padrão `\n`; aceita `\r\n`, `\x03`), **Tamanho fixo** (bytes por quadro) ou **Silêncio** (ms sem receber).
- **Consulta periódica**: mensagem enviada a cada N ms para equipamentos que só respondem quando perguntados. Exemplo de balança: `P\r\n`.
- Regras de extração do ponto:

| Regra na tela | Forma escrita | Exemplo de quadro | Resultado |
|---|---|---|---|
| Quadro inteiro | `raw` | `T=21.5;P=3` | `T=21.5;P=3` |
| Campo N | `field:2` | `A;35.2;kg` | `35.2` |
| Chave=valor | `kv:T` | `T=21.5;P=3` | `21.5` |
| Expressão regular | `regex:([-+]?[0-9.]+) ?kg` | `ST,GS,+035.200kg` | `+035.200` |
| Caminho JSON | `json:sensor.temp` | `{"sensor":{"temp":21.5}}` | `21.5` |
| Binário | `bytes:4:float32be` | bytes | o número na posição 4 |

- Tipos do binário: `int8`, `uint8`, `int16`, `uint16`, `int32`, `uint32`, `float32`, `float64`, com `le` ou `be` no final. A posição começa em 0.
- O separador usado por Campo N e Chave=valor é o **Separador de campos** do dispositivo (padrão `;`).
- Use ponto no nome para agrupar na árvore: `balanca.peso`.
- O formulário mostra a prévia com o último quadro, e dá para colar um exemplo em **Testar com outro quadro**.
- Pontos de TCP e serial são só leitura. Para enviar, use o bloco **Enviar (TCP/serial)**.
- Não existe trigger por mensagem TCP ou serial. Use "Baseado em valores" com **valor mudou** no ponto, ou "Sempre". Duas leituras iguais seguidas não contam como mudança.
- TCP servidor: **Mensagem** com `{{NomeDaVariável}}` para entregar variáveis, com **Enviar a cada (ms, 0 = não)** ou como resposta ao cliente. Aceita 8 clientes por padrão, até 256.
- MQTT: cada ponto assina um **Tópico** (`+` vale um nível, `#` vale todos os níveis abaixo). O ponto pode permitir escrita, que publica no mesmo tópico. O dispositivo também publica variáveis em intervalos, com `{{NomeDaVariável}}`. Para publicar por evento, use o bloco **Publicar MQTT**.

#### Formulário "Novo dispositivo" (TCP cliente)

Abrir: **Dispositivos** › **Novo dispositivo** › **TCP/IP (socket)** › **Cliente** › **Continuar**.

- **Nome** (obrigatório; ex.: `Leitor de código de barras`)
- **Servidor (IP ou nome)** (obrigatório; ex.: `192.168.1.50`)
- **Porta** (obrigatório; ex.: `4001`)
- **Tempo limite de conexão (ms)** (padrão: `5000`)
- **Fim do quadro** (opções: Delimitador | Tamanho fixo | Silêncio; padrão: Delimitador)
- **Delimitador** (padrão: `\n`)
- **Codificação** (opções: ASCII | UTF-8 | Latin-1 | Binário (hex); padrão: ASCII)
- **Separador de campos** (padrão: `;`)
- **Consulta periódica** (ex.: P\r\n)
- **A cada (ms, 0 = não)** (padrão: `0`)
- **Dispositivo ativo** (caixa, vem marcada)
- Com **Fim do quadro** = Tamanho fixo: aparece **Bytes por quadro** (padrão: `16`); some **Delimitador**
- Com **Fim do quadro** = Silêncio: aparece **Silêncio (ms)** (padrão: `50`); some **Delimitador**
- Botões: **Salvar**

#### Formulário "Novo dispositivo" (TCP servidor)

Abrir: **Dispositivos** › **Novo dispositivo** › **TCP/IP (socket)** › **Servidor** › **Continuar**.

- **Nome** (obrigatório; ex.: `Servidor MES`)
- **IP de escuta** (padrão: `0.0.0.0`)
- **Porta** (obrigatório; ex.: `5020`)
- **Máx. clientes** (padrão: `8`)
- **Fim do quadro** (opções: Delimitador | Tamanho fixo | Silêncio; padrão: Delimitador)
- **Delimitador** (padrão: `\n`)
- **Codificação** (opções: ASCII | UTF-8 | Latin-1 | Binário (hex); padrão: ASCII)
- **Separador de campos** (padrão: `;`)
- **Mensagem (use {{NomeDaVariável}})** (ex.: `{{Temperature}};{{Pressure}}\r\n`)
- **Enviar a cada (ms, 0 = não)** (padrão: `1000`)
- **Quando um cliente envia algo** (opções: Não responder | Responder com a mensagem | Responder a variável pedida (nome=valor); padrão: Não responder)
- **Dispositivo ativo** (caixa, vem marcada)
- Com **Fim do quadro** = Tamanho fixo: aparece **Bytes por quadro** (padrão: `16`); some **Delimitador**
- Com **Fim do quadro** = Silêncio: aparece **Silêncio (ms)** (padrão: `50`); some **Delimitador**
- Botões: **Salvar**

#### Formulário "Novo dispositivo" (Porta serial)

Abrir: **Dispositivos** › **Novo dispositivo** › **Serial** › **Porta serial** › **Continuar**.

- **Nome** (obrigatório; ex.: `Balança expedição`)
- **Porta serial** (lista: escolha um item)
- **Velocidade (baud)** (opções: 1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | 230400 | 460800 | 921600; padrão: 9600)
- **Bits de dados** (opções: 8 | 7 | 6 | 5; padrão: 8)
- **Paridade** (opções: Nenhuma | Par | Ímpar | Mark | Space; padrão: Nenhuma)
- **Stop bits** (opções: 1 | 1,5 | 2; padrão: 1)
- **Fluxo** (opções: Nenhum | XON/XOFF | RTS/CTS | RTS/CTS + XON; padrão: Nenhum)
- **Fim do quadro** (opções: Delimitador | Tamanho fixo | Silêncio; padrão: Delimitador)
- **Delimitador** (padrão: `\n`)
- **Codificação** (opções: ASCII | UTF-8 | Latin-1 | Binário (hex); padrão: ASCII)
- **Separador de campos** (padrão: `;`)
- **Consulta periódica** (ex.: P\r\n)
- **A cada (ms, 0 = não)** (padrão: `0`)
- **Dispositivo ativo** (caixa, vem marcada)
- Com **Fim do quadro** = Tamanho fixo: aparece **Bytes por quadro** (padrão: `16`); some **Delimitador**
- Com **Fim do quadro** = Silêncio: aparece **Silêncio (ms)** (padrão: `50`); some **Delimitador**
- Botões: **Salvar**

#### Formulário "Novo dispositivo" (MQTT)

Abrir: **Dispositivos** › **Novo dispositivo** › **MQTT** › **Cliente (broker)** › **Continuar**.

- **Nome** (obrigatório; ex.: `Broker da fábrica`)
- **Endereço do broker (IP ou nome)** (obrigatório; ex.: `192.168.1.10 ou broker.local`)
- **Porta** (obrigatório; padrão: `1883`)
- **Usar TLS (mqtts, normalmente porta 8883)** (caixa, vem desmarcada)
- **Aceitar certificado autoassinado** (caixa, vem desmarcada)
- **Usuário**
- **Senha** (senha)
- **Client ID** (automático (datahawk-nome))
- **Versão** (opções: MQTT 3.1.1 | MQTT 5; padrão: MQTT 3.1.1)
- **QoS padrão** (opções: 0 · no máximo uma vez | 1 · ao menos uma vez | 2 · exatamente uma vez; padrão: 1 · ao menos uma vez)
- **Keep alive (s)** (padrão: `30`)
- **Tempo limite de conexão (ms)** (padrão: `5000`)
- **Sessão limpa** (caixa, vem marcada)
- **Tópico de estado (opcional)** (ex.: `datahawk/gateway/estado`)
- **Codificação** (opções: UTF-8 (texto, JSON) | Latin-1 | Binário (hex); padrão: UTF-8 (texto, JSON))
- **Separador de campos** (padrão: `;`)
- **Maior mensagem (MB)** (padrão: `5`)
- **Memória para mensagens (MB)** (padrão: `100`)
- **Dispositivo ativo** (caixa, vem marcada)
- Botões: **Usar o broker interno**, **Publicação**, **Salvar**

O botão **Publicação** acrescenta uma linha em **Publicações (DataHawk como publisher)**: **Tópico**, **A cada (ms)** (padrão: `1000`), **QoS**, as caixas **retida** e **se mudar** (só publica quando a mensagem mudou) e, embaixo, a mensagem, como `{"temperature": {{Temperature}}}`.

#### Formulário "Novo ponto de dados" (TCP e serial)

Abrir: selecionar o dispositivo › **Novo ponto**.

- **Nome** (obrigatório; ex.: `peso`)
- **Tipo** (opções: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; padrão: REAL)
- **Regra** (opções: Quadro inteiro | Campo N | Chave=valor | Expressão regular | Caminho JSON | Binário; padrão: Quadro inteiro)
- **Testar com outro quadro** (ex.: `Cole aqui um exemplo do que o equipamento envia`)
- **Monitorar (atualizar a cada quadro)** (caixa, vem marcada)
- Com **Regra** = Campo N: aparece **Parâmetro** (ex.: `2`)
- Com **Regra** = Chave=valor: aparece **Parâmetro** (ex.: `temperature`)
- Com **Regra** = Expressão regular: aparece **Parâmetro** (ex.: `W=([0-9.,]+)`)
- Com **Regra** = Caminho JSON: aparece **Parâmetro** (ex.: `sensor.temp`)
- Com **Regra** = Binário: aparece **Parâmetro** (ex.: `0:int16be`)
- Botões: **Salvar**

#### Formulário "Novo ponto de dados" (MQTT)

Abrir: selecionar o dispositivo › **Novo ponto**.

- **Tópico** (obrigatório; ex.: `fabrica/linha1/sensores`)
- **Nome** (obrigatório; ex.: `peso`)
- **Tipo** (opções: STRING | REAL | LREAL | DINT | LINT | INT | BOOL; padrão: REAL)
- **Regra** (opções: Quadro inteiro | Campo N | Chave=valor | Expressão regular | Caminho JSON | Binário; padrão: Quadro inteiro)
- **Testar com outro quadro** (ex.: `Cole aqui um exemplo do que o equipamento envia`)
- **Monitorar (atualizar a cada mensagem)** (caixa, vem marcada)
- **Permitir escrita (escrever no ponto publica o valor neste tópico)** (caixa, vem desmarcada)
- Com **Regra** = Campo N: aparece **Parâmetro** (ex.: `2`)
- Com **Regra** = Chave=valor: aparece **Parâmetro** (ex.: `temperature`)
- Com **Regra** = Expressão regular: aparece **Parâmetro** (ex.: `W=([0-9.,]+)`)
- Com **Regra** = Caminho JSON: aparece **Parâmetro** (ex.: `sensor.temp`)
- Com **Regra** = Binário: aparece **Parâmetro** (ex.: `0:int16be`)
- Botões: **Salvar**

### Broker MQTT interno

Controller › Serviços › Broker MQTT. O próprio DataHawk vira o broker. Para usá-lo em **MQTT › Cliente**, clique em **Usar o broker interno**. Equipamentos da rede precisam de um usuário criado na aba **Usuários** do broker (a conexão sem senha vem liberada só para a própria máquina). Limite padrão de 100 clientes, ajustável. Mensagens acima de 5 MB são recusadas, e as retidas somam no máximo 100 MB; um owner muda isso na aba de configuração. Depois de 10 senhas erradas seguidas, novas tentativas do mesmo usuário e endereço esperam 1 minuto. Não esqueça de liberar a porta 1883 no firewall.

Na tela do broker há as abas de clientes, tópicos, registro, configuração e usuários. O estado é controlado pelos botões **Iniciar**, **Pausar**, **Reiniciar** e **Parar**, e **Validar** faz um teste completo.

#### Aba "Configuração" do broker

- **Iniciar com o DataHawk** (caixa, vem desmarcada)
- **Escutar em** (opções: Todas as interfaces (0.0.0.0) | Só esta máquina (127.0.0.1) | Um IP específico...; padrão: Todas as interfaces (0.0.0.0))
- **MQTT (sem criptografia)** (caixa, vem marcada)
- **Porta** (padrão: `1883`)
- **MQTT sobre TLS (mqtts)** (caixa, vem desmarcada)
- **Porta TLS** (padrão: `8883`)
- **Permitir clientes locais sem senha (127.0.0.1)** (caixa, vem marcada)
- **Permitir clientes sem senha de qualquer origem** (caixa, vem desmarcada)
- **Máximo de clientes conectados (0 = sem limite)** (padrão: `100`)
- **Guardar mensagens retidas em disco** (caixa, vem marcada)
- **Manter sessões de clientes com "sessão limpa" desligada** (caixa, vem desmarcada)
- **Registrar cada publicação no log do broker** (caixa, vem desmarcada)
- **Fila por cliente (mensagens)** (padrão: `1000`)
- **Maior mensagem (MB)** (padrão: `5`)
- **Memória para mensagens (MB)** (padrão: `100`)
- **Tempo limite (s)** (padrão: `15`)
- Botões: **Iniciar**, **Validar**, **Salvar e aplicar**, **Enviar .pfx**, **Gerar autoassinado**

#### Formulário de usuário do broker

Abrir: aba **Usuários** do broker › botão **Usuário**.

- **Usuário** (obrigatório)
- **Senha** (obrigatório; senha)
- **Pode publicar em** (ex.: `fabrica/linha1/#`)
- **Pode assinar** (ex.: `comandos/linha1/+`)
- **Usuário ativo** (caixa, vem marcada)
- Botões: **Salvar**

### Câmeras

Uma câmera entrega imagens para os blocos de visão das automações. O DataHawk não grava vídeo: cada imagem capturada fica na memória por até 10 minutos. Uma foto só é guardada se um owner ligar o envio dela para um Trainer (seção 13). Para mostrar a imagem ao vivo numa tela da IHM, use o elemento **Câmera** (seção 10).

- **Câmera IP**: vídeo RTSP. O endereço muda por fabricante e está no manual da câmera; o formato é `rtsp://<ip>:554/<caminho>`. Digite usuário e senha nos campos próprios, não no endereço.
- **USB**: ligada ao computador onde o DataHawk roda, não ao computador do navegador. No Linux, o usuário do serviço precisa estar no grupo `video`.
- **Foto por HTTP**: um endereço que devolve um JPEG a cada consulta. **Vídeo por HTTP**: MJPEG contínuo.
- **Foto por TCP**: a câmera ou o leitor de código envia cada foto por uma conexão TCP, em JPEG, PNG ou BMP (RAW e TIFF não servem). Em **Quem inicia a conexão**, escolha se o leitor conecta no DataHawk (informe a **Porta TCP**; no leitor, use o IP do DataHawk e essa porta; o firewall precisa liberá-la) ou se o DataHawk conecta no leitor (**Endereço do leitor** e **Porta TCP**). Um cabeçalho do fabricante antes da foto é ignorado. Para agir a cada foto, use o trigger "Foto recebida".
- RTSP e USB precisam do **Componente de vídeo** (ffmpeg), instalado uma única vez por um owner em **Complementos** › **Câmeras e vídeo** › **Instalar**. Sem internet, use o ícone **Instalar de um arquivo (computador sem internet)**. Foto e vídeo por HTTP não precisam dele.
- O único ponto da câmera é `online`, criado sozinho: verdadeiro enquanto ela responde. Use-o num trigger "Baseado em valores" para avisar quando a câmera parar.
- Só Admin e owner veem a imagem ao vivo, na tela do dispositivo.

#### Formulário "Novo dispositivo" (Câmera)

Abrir: **Dispositivos** › **Novo dispositivo** › **Câmera** › **Câmera IP ou USB** › **Continuar**.

- Escolha: **Câmera IP** (padrão): Vídeo RTSP; **USB**: No computador do DataHawk; **Foto por HTTP**: Um JPEG por consulta; **Vídeo por HTTP**: MJPEG contínuo; **Foto por TCP**: O leitor envia cada foto
- **Nome da câmera** (obrigatório; ex.: `Câmera da linha 1`)
- **Endereço** (ex.: `rtsp://192.168.0.64:554/stream1`)
- **Usuário**
- **Senha** (senha)
- **Imagens por segundo** (padrão: `15`)
- **Esperar até (ms)** (padrão: `10000`)
- **Receber o vídeo por UDP (o padrão é TCP)** (caixa, vem desmarcada)
- **Câmera ativa** (caixa, vem marcada)
- Com **USB**: aparece **Câmera USB** (lista: escolha um item); **Resolução** (opções: Padrão da câmera | 640 × 480 | 800 × 600 | 1280 × 720 | 1280 × 960 | 1920 × 1080 | 2592 × 1944 | 3840 × 2160; padrão: Padrão da câmera); botão **Procurar de novo**; some **Endereço**, **Usuário**, **Senha**, **Receber o vídeo por UDP (o padrão é TCP)**
- Com **Foto por HTTP**: aparece **Endereço** (ex.: `http://192.168.0.64/snapshot.jpg`); **Aceitar certificado HTTPS autoassinado** (caixa, vem desmarcada); some **Imagens por segundo**, **Receber o vídeo por UDP (o padrão é TCP)**
- Com **Vídeo por HTTP**: aparece **Endereço** (ex.: `http://192.168.0.64/video.mjpg`); **Aceitar certificado HTTPS autoassinado** (caixa, vem desmarcada); some **Receber o vídeo por UDP (o padrão é TCP)**
- Com **Foto por TCP**: aparece **Quem inicia a conexão** (opções: O leitor conecta no DataHawk | O DataHawk conecta no leitor; padrão: O leitor conecta no DataHawk); **Porta TCP** (padrão: `5025`); **Aceitar só deste IP** (ex.: `Qualquer leitor`); some **Endereço**, **Usuário**, **Senha**, **Imagens por segundo**, **Receber o vídeo por UDP (o padrão é TCP)**
- Botões: **Testar e ver a imagem**, **Salvar**

**Testar e ver a imagem** usa o que está digitado, sem salvar: confira a imagem antes de clicar em **Salvar**.

### Outro DataHawk

#### Formulário "Novo dispositivo" (Outro DataHawk)

Abrir: **Dispositivos** › **Novo dispositivo** › **DataHawk** › **Outro DataHawk** › **Continuar**.

- **IP ou nome na rede** (obrigatório; ex.: `192.168.0.20`)
- **Porta** (obrigatório; padrão: `5080`)
- **Nome do dispositivo** (obrigatório; preenchido com o nome do outro DataHawk)
- **Usuário** (obrigatório)
- **Senha** (senha)
- **Consultar o estado a cada (ms)** (padrão: `2000`)
- **Tempo limite (ms)** (padrão: `5000`)
- **Conexão segura (HTTPS)** (caixa, vem desmarcada)
- **Dispositivo ativo** (caixa, vem marcada)
- Com **Conexão segura (HTTPS)** = marcada: aparece **Aceitar certificado HTTPS autoassinado** (caixa, vem desmarcada)
- Botões: **Testar conexão**, **Salvar**

## 6. Variáveis locais

#### Formulário "Nova variável local"

Abrir: **Variáveis** › **Nova variável**.

- **Nome** (obrigatório; ex.: `Temperatura_Forno1`)
- **Tipo** (opções: Número | Lógico | Texto | JSON (livre); padrão: Número)
- **Descrição** (opcional)
- **Unidade** (ex.: `°C, kg, bar…`)
- **Dispositivo** (opções: Nenhuma (variável manual); e os itens cadastrados)
- **Valor inicial** (opcional)
- **Guardar o último valor e restaurar ao reiniciar (retain)** (caixa, vem desmarcada)
- Com **Tipo** = JSON (livre): aparece **Valor inicial (JSON)** (vazio = o exemplo do tipo (ou nenhum valor, no JSON livre)); some **Valor inicial**
- Ao escolher um item em **Dispositivo**: aparece **Tag / ponto de dados** (opções: online · BOOL); **Escala (×)** (padrão: `1`); **Offset (+)** (padrão: `0`); some **Valor inicial**
- Botões: **Salvar**

Para mudar o valor na mão: **Escrever**, na linha da variável, campo **Valor**.

### Como funcionam

- Tipos: **Número**, **Lógico** (true/false), **Texto** e **JSON** (livre ou de um tipo customizado).
- **Origem do valor**: nenhuma (variável manual) ou uma tag/ponto de dados. Ligada a uma tag de CLP, escrever na variável escreve no CLP.
- **Escala (×)** e **Offset (+)**: valor = origem × escala + offset. Só para Número. Ao escrever, a conta é desfeita.
- **Guardar o último valor e restaurar ao reiniciar (retain)**: gravado a cada 5 segundos.
- Criar uma variável ligada a uma tag liga o monitoramento da tag.
- Onde usar: blocos Ler variável e Escrever variável, triggers, IHM, blocos C#, e em mensagens de TCP servidor e do dispositivo MQTT como `{{Nome}}`.
- `{{Nome}}` (chaves duplas) é variável local e só vale nas mensagens dos dispositivos. `{value}` (chaves simples) é uma entrada de bloco e vale nos modelos das automações. Não misture.
- **Tipos customizados (JSON)**: criados a partir de um JSON de exemplo. O exemplo define os campos, os tipos e os valores padrão. Campo que não existe no tipo é recusado.

#### Formulário "Novo tipo de variável (JSON)"

Abrir: **Variáveis** › **Novo tipo**.

- **Nome** (obrigatório; ex.: `SensorReading`)
- **Descrição** (opcional)
- **Estrutura (JSON de exemplo)** (obrigatório; padrão: `{ "records": [ { "metricId": "", "timestamp": "", "value": 0 } ] }`)
- Botões: **Formatar**, **Salvar**

## 7. Projetos de automação

### Estrutura

Projeto › triggers › automação. Um projeto pode ser **Pausar** ou **Ativar** sem afetar os outros. Um trigger só dispara com ele iniciado **e** o projeto ativo.

Para criar:

1. **Projetos** › **Novo projeto** › tipo **Automação**. Dê um nome e crie.
2. **Novo trigger**: nome, tipo de disparo e configuração. **Criar e abrir o editor**.
3. Arraste blocos da paleta (à esquerda) para a área de desenho.
4. Ligue uma saída (à direita do bloco) a uma entrada (à esquerda de outro).
5. Clique num bloco para configurá-lo no painel à direita.
6. **Salvar** (Ctrl+S). O trigger já passa a usar a versão nova.
7. **Disparar agora** executa uma vez, mesmo com o trigger parado. Escritas acontecem de verdade.
8. Depois de executar, cada saída mostra o último valor e cada bloco mostra se executou, deu erro ou não executou.

Atalhos: Del remove, Ctrl+D duplica, Ctrl+S salva, Ctrl+Z desfaz e Ctrl+Y (ou Ctrl+Shift+Z) refaz, até 100 passos. Há também os botões ↶ e ↷ no canto da área de desenho. O histórico termina ao trocar de trigger. **Copiar bloco** e **Colar bloco** (botão direito) funcionam entre triggers. Para selecionar vários blocos, segure Shift e arraste na área vazia, ou use Ctrl+clique em cada um; Ctrl+A seleciona todos. Arrastar, copiar, colar, duplicar e remover passam a valer para o grupo inteiro, e a cópia mantém as ligações entre os blocos. O Gatilho anda junto com o grupo, mas nunca é copiado nem removido.

### Como achar cada bloco na paleta

A paleta tem as abas Tags, Variáveis, Bancos, Rede, APIs, Arquivos, Impressão, Email, Visão, Fornecedores e Blocos, e uma busca. Itens já cadastrados aparecem prontos: arraste a tag, a variável, a tabela ou o endpoint para a área de desenho. Ao soltar, um menu pergunta o que fazer:

- Tag: **Ler tag** ou **Escrever tag**. Variável: **Ler variável** ou **Escrever variável**.
- Câmera (aba Visão): cada câmera cadastrada já mostra os blocos **Capturar imagem**, **Preparar imagem**, **Inspecionar imagem** e **Analisar imagem**. Cada modelo de IA da biblioteca entra direto como **Analisar imagem**.
- Cliente MQTT: **Publicar mensagem** ou **Ler última mensagem**.
- Tabela do banco local: **Consultar**, **Inserir linha** ou **Executar SQL (atualizar, apagar)**. Tabela de um datasource: **Consultar (primeira linha)** ou **Inserir linha**.
- Outro DataHawk: ler estado, iniciar, parar, inverter ou definir pela entrada.

Os outros itens (procedure, endpoint, etiqueta, bloco C#) entram direto. Todo bloco tem no painel da direita o campo **Nome no desenho**, que é opcional, e os botões **Duplicar** e **Remover**.

#### Formulário "Novo projeto"

Abrir: **Projetos** › **Novo projeto**.

- Escolha: **Automação** (padrão): Triggers e fluxos montados com blocos; **IHM**: Telas para um monitor ou painel, ligadas aos dados
- **Nome** (obrigatório; Ex.: Linha 1 · Envase)
- **Descrição** (Opcional)
- **Ativo (os triggers começam a disparar assim que criados)** (caixa, vem marcada)
- Com **IHM**: aparece **Resolução do painel** (opções: 1920 × 1080 | 1366 × 768 | 1280 × 800 | 1280 × 1024 | 1024 × 768 | 1024 × 600 | 800 × 480 | 1080 × 1920; padrão: 1920 × 1080); some **Ativo (os triggers começam a disparar assim que criados)**
- Botões: **Criar**

Para editar, exportar ou excluir, use os ícones no alto do projeto aberto. **Ativar** e **Pausar** ficam ao lado.

O **Registro** do projeto mostra execuções manuais, erros e o que o bloco Registrar escreveu. A lista de triggers mostra **Execuções** (vezes em que o trigger começou, do início ao fim), **Disparos** (cada repetição conta um), **Erros**, **Ignoradas**, **Última execução**, **Tempo do disparo** (a última execução) e **Tempo total** (do início ao fim do trigger, com todas as repetições).

### Tipos de disparo

**Sempre (intervalo fixo)**: de 50 ms a 24 horas. Se a execução anterior ainda não terminou, o disparo é ignorado e contado em Ignoradas.

**Baseado em valores**: observa uma tag ou variável.
- **Observar (tag ou variável)**, **Condição** e **Referência** (valor fixo, tag ou variável).
- Comparação: dispara quando passa de falsa para verdadeira. **Manter por (ms)** exige que continue verdadeira por esse tempo. **Repetir a cada (ms)** dispara de novo enquanto continuar verdadeira (0 = uma vez). **Repetir após finalizar** repete sem intervalo: quando um disparo termina, confere a condição e, se ainda valer, dispara de novo. **Repetir a cada (ms)** deixa de valer.
- Evento: dispara a cada ocorrência, comparando com a última leitura.
- **Verificar a cada (ms)**: de 20 ms a 60 s, padrão 100 ms. Um pulso mais curto que o scan rate da tag ou que essa verificação pode ser perdido.

**Job (agendado)**: a cada N segundos, minutos ou horas (com janela do dia opcional); todo dia num horário; em dias da semana; mensal, num dia ou no último dia do mês; ou expressão cron.
- O cron é o do Quartz, com segundos na frente: `segundos minutos horas dia-do-mês mês dia-da-semana [ano]`. Exemplos: `0 0 6,14,22 * * ?` (troca de turno às 6, 14 e 22 h), `0 0 8 ? * MON-FRI` (dias úteis às 8 h), `0 0 0 1 * ?` (todo dia 1º). Um dos dois campos de dia precisa ser `?`.
- Aceita fuso horário e datas em que não deve executar. A tela mostra as **Próximas execuções**.
- Horário perdido com o serviço parado não é executado depois.

**Mensagem MQTT**: roda uma vez por mensagem do tópico, em ordem. Até 1000 mensagens esperam na fila. **Extração do valor** aceita as regras da seção 5 (exemplo: `json:temp`).

**Foto recebida**: roda uma vez por foto que uma câmera do tipo Foto por TCP recebe, em ordem. Em **Câmera que recebe as fotos**, escolha a câmera. Saídas do gatilho: `image` (ligue nos blocos de visão), `text` (o que o leitor escreveu antes da foto na mesma conexão, como o código lido), `width`, `height` e `time`. Até 100 fotos ou 64 MB esperam na fila.

**Sob demanda**: só executa quando é chamado, por um comando de uma tela de IHM (a ligação é feita no elemento da IHM) ou pelo bloco **Executar automação** de outro trigger.

**Alerta**: só num Gateway Controller com banco de histórico. Roda quando um alerta começa ou termina.

#### Formulários "Novo trigger"

##### Sempre (intervalo fixo)

Abrir: projeto › **Novo trigger** › **Tipo de disparo** = **Sempre (intervalo fixo)**.

- **Nome** (obrigatório; Ex.: Cálculo de meta a cada 5 s)
- **Intervalo (ms)** (padrão: `5000`)
- **Tempo máximo de uma execução (ms)** (padrão: `30000`)
- **Iniciar ativo** (caixa, vem marcada)
- Botões: **Criar e abrir o editor**

##### Baseado em valores

Abrir: projeto › **Novo trigger** › **Tipo de disparo** = **Baseado em valores**.

Em **Observar (tag ou variável)** e em **Referência**, primeiro se escolhe o tipo (**Valor fixo**, só na Referência, **Tag** ou **Variável local**) e depois o item. Para uma tag, use o botão **Escolher tag…**. Nas condições de faixa (entre e fora da faixa), os campos são **Limite inferior** e **Limite superior**.

- **Nome** (obrigatório; Ex.: Cálculo de meta a cada 5 s)
- **Condição** (opções: > maior que | ≥ maior ou igual | < menor que | ≤ menor ou igual | = igual a | ≠ diferente de | ∈ entre (faixa) | ∉ fora da faixa | = 1 verdadeiro (≠ 0) | = 0 falso (= 0) | ⊃ contém o texto | Δ valor mudou | |Δ| ≥ mudou mais que (banda morta) | ↑ aumentou | ↓ diminuiu | ⤒ borda de subida (0 → 1) | ⤓ borda de descida (1 → 0); padrão: ≥ maior ou igual)
- **Referência** (ex.: 80)
- **Manter por (ms)** (padrão: `0`)
- **Repetir a cada (ms)** (padrão: `0`)
- **Verificar a cada (ms)** (padrão: `100`)
- **Repetir após finalizar: quando um disparo termina, vem o próximo, se a condição ainda valer** (caixa, vem desmarcada)
- **Tempo máximo de uma execução (ms)** (padrão: `30000`)
- **Iniciar ativo** (caixa, vem marcada)
- Com **Condição** = "= 1 verdadeiro (≠ 0)" ou "= 0 falso (= 0)": some **Referência**
- Com **Condição** = Δ valor mudou ou ↑ aumentou ou ↓ diminuiu ou ⤒ borda de subida (0 → 1) ou ⤓ borda de descida (1 → 0): some **Referência**, **Manter por (ms)**, **Repetir a cada (ms)**, **Verificar a cada (ms)**, **Repetir após finalizar: quando um disparo termina, vem o próximo, se a condição ainda valer**
- Com **Condição** = |Δ| ≥ mudou mais que (banda morta): aparece **Variação mínima (banda morta)**; some **Referência**, **Manter por (ms)**, **Repetir a cada (ms)**, **Verificar a cada (ms)**, **Repetir após finalizar: quando um disparo termina, vem o próximo, se a condição ainda valer**
- Botões: **Escolher tag…**, **Criar e abrir o editor**

##### Job (agendado)

Abrir: projeto › **Novo trigger** › **Tipo de disparo** = **Job (agendado)**.

- **Nome** (obrigatório; Ex.: Cálculo de meta a cada 5 s)
- **Agenda** (opções: A cada N segundos/minutos/horas (com janela opcional) | Todo dia, num horário | Em dias da semana, num horário | Mensal, num dia do mês | Expressão cron (avançado); padrão: Todo dia, num horário)
- **Horário** (padrão: `08:00`)
- **Fuso horário** (lista: escolha um item)
- **Não executar nestas datas (feriados, paradas)**
- **Tempo máximo de uma execução (ms)** (padrão: `30000`)
- **Iniciar ativo** (caixa, vem marcada)
- Com **Agenda** = A cada N segundos/minutos/horas (com janela opcional): aparece **A cada** (padrão: `15`); **Unidade** (opções: segundos | minutos | horas; padrão: minutos); **Janela: das (opcional)**; **até**; **dom** (caixa, vem desmarcada); **seg** (caixa, vem marcada); **ter** (caixa, vem marcada); **qua** (caixa, vem marcada); **qui** (caixa, vem marcada); **sex** (caixa, vem marcada); **sáb** (caixa, vem desmarcada); some **Horário**
- Com **Agenda** = Em dias da semana, num horário: aparece **dom** (caixa, vem desmarcada); **seg** (caixa, vem marcada); **ter** (caixa, vem marcada); **qua** (caixa, vem marcada); **qui** (caixa, vem marcada); **sex** (caixa, vem marcada); **sáb** (caixa, vem desmarcada)
- Com **Agenda** = Mensal, num dia do mês: aparece **Dia do mês** (lista: escolha um item)
- Com **Agenda** = Expressão cron (avançado): aparece **Expressão cron (Quartz)** (padrão: `0 0/15 * * * ?`); some **Horário**
- Botões: **Adicionar**, **Criar e abrir o editor**

##### Mensagem MQTT

Abrir: projeto › **Novo trigger** › **Tipo de disparo** = **Mensagem MQTT**.

- **Nome** (obrigatório; Ex.: Cálculo de meta a cada 5 s)
- **Cliente MQTT (broker)** (lista: escolha um item)
- **Tópico (aceita + e #)** (ex.: `fabrica/+/alarmes`)
- **Extração do valor (vazio = mensagem inteira)** (ex.: `json:sensor.temp  ·  field:2  ·  kv:T`)
- **Ignorar mensagens retidas (o último valor que o broker entrega ao assinar)** (caixa, vem marcada)
- **Tempo máximo de uma execução (ms)** (padrão: `30000`)
- **Iniciar ativo** (caixa, vem marcada)
- Botões: **Criar e abrir o editor**

##### Foto recebida

Abrir: projeto › **Novo trigger** › **Tipo de disparo** = **Foto recebida**.

- **Nome** (obrigatório; Ex.: Cálculo de meta a cada 5 s)
- **Câmera que recebe as fotos** (lista: escolha um item)
- **Tempo máximo de uma execução (ms)** (padrão: `30000`)
- **Iniciar ativo** (caixa, vem marcada)
- Botões: **Criar e abrir o editor**

##### Sob demanda

Abrir: projeto › **Novo trigger** › **Tipo de disparo** = **Sob demanda**.

- **Nome** (obrigatório; Ex.: Cálculo de meta a cada 5 s)
- **Tempo máximo de uma execução (ms)** (padrão: `30000`)
- **Iniciar ativo** (caixa, vem marcada)
- Botões: **Criar e abrir o editor**

Depois de criado, o trigger é alterado no ícone **Configurar o disparo**, no alto do editor.

Todos têm **Tempo máximo de uma execução (ms)**, em Avançado: de 100 ms a 10 min, padrão 30 s.

Saídas do nó **Gatilho**, conforme o tipo:

| Tipo de disparo | Saídas do nó Gatilho |
|---|---|
| Sempre (intervalo fixo) | `started`, `firing`, `time`, `finished` |
| Baseado em valores | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| Job (agendado) | `started`, `firing`, `value`, `previous`, `time`, `finished` |
| Mensagem MQTT | `started`, `firing`, `value`, `topic`, `previous`, `time`, `finished` |
| Sob demanda | `started`, `firing`, `value`, `panel`, `screen`, `element`, `event`, `user`, `item`, `index`, `time`, `finished` |
| Alerta | `started`, `firing`, `message`, `machine`, `code`, `metric`, `unit`, `value`, `type`, `severity`, `source`, `start`, `end`, `id`, `time`, `finished` |

`firing` é o número do disparo. `item` e `index` só têm valor quando o comando veio de um item de lista. No Job, `value` é o horário agendado.

`started` sai uma vez, no início do trigger, antes do primeiro disparo. `finished` sai uma vez, no fim, depois da última repetição e com tudo já executado. Nenhuma das duas sai a cada repetição, nem com **Repetir a cada (ms)** nem com **Repetir após finalizar**: o que se repete é o `firing`. Use `started` para zerar variáveis e `finished` para agir com o resultado. Um bloco ligado em `finished` pode usar também valores do último disparo. Parar ou alterar o trigger no meio não executa o `finished`.

Condições do trigger "Baseado em valores" e do bloco Comparar (no Comparar valem só as de comparação, não as de evento):

| Condição | Símbolo | Quando dispara (no trigger "Baseado em valores") |
|---|---|---|
| maior que | > | quando passa de falsa para verdadeira |
| maior ou igual | ≥ | quando passa de falsa para verdadeira |
| menor que | < | quando passa de falsa para verdadeira |
| menor ou igual | ≤ | quando passa de falsa para verdadeira |
| igual a | = | quando passa de falsa para verdadeira |
| diferente de | ≠ | quando passa de falsa para verdadeira |
| entre (faixa) | ∈ | quando passa de falsa para verdadeira |
| fora da faixa | ∉ | quando passa de falsa para verdadeira |
| verdadeiro (≠ 0) | = 1 | quando passa de falsa para verdadeira |
| falso (= 0) | = 0 | quando passa de falsa para verdadeira |
| contém o texto | ⊃ | quando passa de falsa para verdadeira |
| valor mudou | Δ | a cada ocorrência |
| mudou mais que (banda morta) | \|Δ\| ≥ | a cada ocorrência |
| aumentou | ↑ | a cada ocorrência |
| diminuiu | ↓ | a cada ocorrência |
| borda de subida (0 → 1) | ⤒ | a cada ocorrência |
| borda de descida (1 → 0) | ⤓ | a cada ocorrência |

### Regras de execução (importante)

1. Um bloco só executa quando **todas as entradas ligadas** receberam valor. Entrada não ligada não impede: o bloco usa o valor fixo do painel, se houver.
2. Ligar o **Gatilho** é o que faz um bloco sem outras entradas rodar no momento certo. A entrada `trigger` aparece na tela como **⏵**. Serve só para ordenar ou condicionar: o valor recebido é ignorado. Um `false` ligado em ⏵ **também** faz o bloco rodar.
3. Para executar algo só quando uma condição for verdadeira, use o bloco **Se** e parta de `then` ou `else`. Ligar `result` de um Comparar direto em ⏵ não filtra nada.
4. **Se**: a entrada `value` passa para o lado escolhido. Sem `value` ligado, sai a própria condição. O lado não escolhido não executa o que vem depois.
5. Não dá para juntar os dois lados de um Se num mesmo bloco por entradas diferentes: uma delas nunca chega e o bloco não executa. Ligue os dois na **mesma entrada** (vale o que chegou), use a Fórmula com `? :` ou repita o bloco em cada lado.
6. Ligações em círculo são recusadas.
7. A ordem entre ramos independentes não é garantida pelo desenho. Para garantir ordem, ligue `ok` de um bloco em ⏵ do seguinte.
8. Não há laço (for/while) entre blocos. Para repetir sobre uma lista, use SQL, um bloco C#, ou guarde a posição numa variável e avance um item por disparo.
9. **Contador**, **Detectar mudança** e o `State` dos blocos C# ficam em memória enquanto o trigger roda. Parar o trigger, salvar a automação ou reiniciar pode zerar. O que não pode ser perdido vai numa variável com retain ou no Banco local.
10. Um trigger não chama outro diretamente. Escreva numa variável e use "Baseado em valores" no segundo.
11. Coluna, campo ou parâmetro com o mesmo nome de uma porta do bloco ganha `_` no fim: coluna `error` vira a porta `error_`.
12. Uma saída com valor nulo (coluna NULL ou consulta sem linhas) conta como valor recebido e o bloco seguinte executa. Teste `found` antes de usar as colunas.

### Quando um bloco falha

- O bloco fica marcado com erro, o que depende das saídas dele não executa, o trigger soma um erro e a mensagem vai para o Registro. Os ramos independentes continuam.
- A saída `error` leva a mensagem nas falhas que o bloco trata: leitura de tag ou variável sem valor bom, status HTTP fora de 2xx, SOAP Fault, impressão, email, procedure, campo de JSON que não existe, Ler MQTT sem mensagem e blocos C#.
- **Limitação da versão 1.0.28**: em Escrever tag, Escrever variável, Enviar (TCP/serial), Publicar MQTT, Consultar tabela, Inserir em tabela e nos três blocos do Banco local, a falha pode aparecer só no Registro, sem valor em `error`. Também numa API que não responde. O que estiver ligado em `error` pode não executar.
- Para reagir com segurança a uma falha desses blocos, marque antes e confirme depois: escreva `true` numa variável `Falha_Gravacao`; ligue `ok` dela em ⏵ do bloco que pode falhar; ligue `ok` do bloco em ⏵ de outro Escrever variável que grava `false`. Se a variável ficar `true`, falhou. Num trigger "Baseado em valores" sobre ela, use **Manter por** com um tempo maior que o da operação.

### Fórmula

- Entradas `a` a `h`. Resultado em `result`.
- Operadores: `+ - * / % ^`, `== != < <= > >=`, `&& || !`, `condição ? sim : não` e parênteses.
- Funções: `abs`, `min`, `max`, `avg`, `round(x, casas)`, `floor`, `ceil`, `sqrt`, `pow(x, y)`, `clamp(x, mín, máx)`, `if(condição, sim, não)`, `len(texto)`, `num(texto)`, `str(valor)`. Não há outras: nada de sen, cos, log ou datas.
- Constantes: `true`, `false`, `null`, `pi`.
- Decimal com ponto e vírgula para separar argumentos: `round(a * 1.5, 2)`.
- Texto entre aspas; `+` com texto concatena: `"Lote " + a`.
- Divisão por zero dá erro. Proteja: `b == 0 ? 0 : a / b`.
- Exemplos: `a * 9 / 5 + 32`; `a > 80 ? "Alto" : a > 50 ? "Médio" : "Baixo"`; `clamp(a, 0, 100)`.

### Modelos de texto

Em Formatar texto, Enviar (TCP/serial), Publicar MQTT, Registrar e outros, `{nome}` é trocado pelo valor da entrada de mesmo nome: `Temperatura: {value}`. O Formatar texto usa `{a}`, `{b}`. Para controlar casas decimais e datas, use Manipular texto › **Modelo com valores (Format)**: `{a:0.00} kg`, `{b:dd/MM/yyyy}`.

## 8. Blocos das automações

Em cada bloco, `trigger` é a entrada ⏵. "Painel" são os campos que aparecem à direita quando o bloco é selecionado, além de **Nome no desenho**. As listas abaixo são completas: um bloco que não está aqui não existe nesta versão.

### Aba "Tags" da paleta

#### Ler tag
- Entradas: `trigger`
- Saídas: `value`, `error`
- O que faz: Lê a tag no momento da execução (leitura direta no CLP) ou usa o último valor coletado.
- Painel:
  - **Leitura direta no CLP no momento da execução** (caixa, vem marcada)

#### Ler várias tags
- Entradas: `trigger`
- Saídas: (uma por tag escolhida), `ok`, `failures`, `error`
- O que faz: Lê várias tags do mesmo CLP de uma vez: o driver junta tudo no menor número de pedidos (S7/LOGO! multi-variável, faixas contíguas no Modbus, pedidos múltiplos CIP/PCCC, ReadNodes no OPC UA). Cada tag sai pela própria porta.
- Painel:
  - **CLP / dispositivo** (lista: escolha um item)
  - **Buscar tag ou endereço**
  - **Leitura direta no CLP no momento da execução** (caixa, vem marcada)
  - **Se alguma tag falhar** (opções: o bloco falha (saída "error") | segue com as que foram lidas; padrão: o bloco falha (saída "error"))

#### Escrever tag
- Entradas: `value`, `trigger`
- Saídas: `ok`, `error`
- O que faz: Escreve o valor recebido na tag (ou o valor fixo, se a entrada "value" não estiver ligada).
- Painel:
  - **Valor fixo (se "value" não estiver ligado)**
  - **Tipo do valor fixo** (opções: automático | número | booleano | texto; padrão: automático)

#### Escrever várias tags
- Entradas: (uma por tag escolhida), `trigger`
- Saídas: `ok`, `failures`, `error`
- O que faz: Escreve várias tags do mesmo CLP de uma vez, em sequência na mesma conexão. Cada tag tem a própria entrada; sem ligação, usa o valor fixo informado.
- Painel:
  - **CLP / dispositivo** (lista: escolha um item)
  - **Buscar tag ou endereço**
  - **Se alguma tag falhar** (opções: para e o bloco falha (saída "error") | segue escrevendo as demais; padrão: para e o bloco falha (saída "error"))

### Aba "Variáveis" da paleta

#### Ler variável
- Entradas: `trigger`
- Saídas: `value`, `error`
- Entrega o valor atual de uma variável local.
- Painel:
  - **Variável** (lista: escolha um item)

#### Escrever variável
- Entradas: `value`, `trigger`
- Saídas: `ok`, `error`
- O que faz: Variável manual muda na hora; ligada a uma tag de CLP, escreve no CLP.
- Painel:
  - **Variável** (lista: escolha um item)
  - **Valor fixo (se "value" não estiver ligado)**
  - **Tipo do valor fixo** (opções: automático | número | booleano | texto; padrão: automático)

#### Manipular lista
- Entradas: `list`, `item`, `trigger`
- Saídas: `list`, `quantity`, `ok`, `error`
- O que faz: Uma operação por bloco sobre uma lista (array JSON): adicionar, inserir, remover, alterar, ler ou contar itens. Com uma variável JSON escolhida, o bloco lê e grava a variável sozinho, e duas automações podem mudar a mesma lista sem uma perder o que a outra fez. Sem variável, a lista entra por "list" e a lista alterada sai por "list". Posições começam em 0 e negativas contam do fim (-1 = último). Não achar um item não é erro: "found" sai falso.
- As portas mudam com a operação: ver a tabela "Operações do bloco Manipular lista". A entrada `list` só existe sem uma variável escolhida.
- Painel:
  - **Operação** (opções: Adicionar item | Inserir na posição | Remover o primeiro | Remover o último | Remover pela posição | Remover pelo valor | Remover todos | Alterar item | Ler pela posição | Achar pelo valor | Contar itens; padrão: Adicionar item)
  - **Variável da lista (JSON)** (opções: nenhuma (usar a entrada "list"))
  - **Campo com a lista (vazio = o valor inteiro)** (ex.: `records`)
  - **item** (ex.: `texto, 10 ou {"id": 1}`)
  - **Onde adicionar** (opções: no fim | no começo; padrão: no fim)
  - **Máximo de itens (cheia, sai o mais antigo)** (ex.: `10000`)
  - Com **Operação** = Inserir na posição: aparece **index** (ex.: `0 (-1 = último)`); some **Onde adicionar**, **Máximo de itens (cheia, sai o mais antigo)**
  - Com **Operação** = Remover o primeiro ou Remover o último ou Remover todos ou Contar itens: some **item**, **Onde adicionar**, **Máximo de itens (cheia, sai o mais antigo)**
  - Com **Operação** = Remover pela posição ou Ler pela posição: aparece **index** (ex.: `0 (-1 = último)`); some **item**, **Onde adicionar**, **Máximo de itens (cheia, sai o mais antigo)**
  - Com **Operação** = Remover pelo valor: aparece **Campo a comparar (vazio = o item inteiro)** (ex.: `id`); **search** (ex.: `valor a procurar`); **Remover todos os itens com este valor** (caixa, vem desmarcada); some **item**, **Onde adicionar**, **Máximo de itens (cheia, sai o mais antigo)**
  - Com **Operação** = Alterar item: aparece **Campo a comparar (vazio = o item inteiro)** (ex.: `id`); **search** (ex.: `valor a procurar`); some **Onde adicionar**, **Máximo de itens (cheia, sai o mais antigo)**
  - Com **Operação** = Achar pelo valor: aparece **Campo a comparar (vazio = o item inteiro)** (ex.: `id`); **search** (ex.: `valor a procurar`); some **item**, **Onde adicionar**, **Máximo de itens (cheia, sai o mais antigo)**

### Aba "Bancos" da paleta

#### Procedure
- Entradas: (uma por parâmetro de entrada mapeado), `trigger`
- Saídas: (uma por parâmetro de saída ou coluna mapeada), `rows`, `ok`, `error`
- O que faz: Executa a procedure/função. Entradas e saídas são os parâmetros mapeados no Datasource; entradas sem ligação usam o valor fixo.
- Painel:
  - **Datasource** (lista: escolha um item)
  - **Procedure / função** (lista: escolha um item)

#### Consultar tabela
- Entradas: `trigger`
- Saídas: (uma por coluna), `found`, `ok`, `error`
- O que faz: Lê a primeira linha da tabela/view (com o filtro e a ordem). Cada coluna mapeada vira uma saída.
- Painel:
  - **Datasource** (lista: escolha um item)
  - **Tabela ou view** (lista: escolha um item)
  - **Colunas (saídas), separadas por vírgula**
  - **Filtro (WHERE)** (ex.: `linha = 1`)
  - **Ordem (ORDER BY)** (ex.: `id DESC`)

#### Inserir em tabela
- Entradas: (uma por coluna), `trigger`
- Saídas: `ok`, `rows`, `error`
- O que faz: INSERT de uma linha com as colunas ligadas (as não ligadas ficam com o padrão do banco). Útil para histórico.
- Painel:
  - **Datasource** (lista: escolha um item)
  - **Tabela** (lista: escolha um item)
  - **Colunas (entradas), separadas por vírgula**

#### Consultar banco local
- Entradas: (uma por @parâmetro do SQL), `trigger`
- Saídas: (uma por coluna), `rows`, `records`, `found`, `ok`, `error`
- O que faz: SELECT no banco local (menu Banco local). Cada @parametro do SQL vira uma entrada; as colunas escolhidas saem com o valor da primeira linha; "records" traz todas as linhas em JSON e "rows" a quantidade.
- Painel:
  - **Consulta (SELECT)** (ex.: `SELECT * FROM readings WHERE tag = @tag ORDER BY id DESC LIMIT 10`)
  - **Colunas (saídas), separadas por vírgula**
  - **Máximo de linhas em "records"** (padrão: `1000`)

#### Executar SQL (banco local)
- Entradas: (uma por @parâmetro do SQL), `trigger`
- Saídas: `ok`, `rows`, `id`, `error`
- O que faz: INSERT, UPDATE, DELETE ou outro comando no banco local. Cada @parametro vira uma entrada; "rows" traz as linhas afetadas e "id" o último rowid inserido.
- Painel:
  - **Comando SQL** (ex.: `UPDATE recipes SET setpoint = @value WHERE line = @line`)

#### Inserir no banco local
- Entradas: (uma por coluna), `trigger`
- Saídas: `ok`, `id`, `rows`, `error`
- O que faz: Insere uma linha na tabela do banco local com as colunas ligadas (sem ligação, usa o valor fixo; sem valor fixo, o padrão da coluna). "id" traz o rowid da linha nova.
- Painel:
  - **Tabela** (lista: escolha um item)
  - **Colunas (entradas), separadas por vírgula** (ex.: `nome, valor`)
  - Aparece um campo para cada coluna escolhida: é o valor fixo usado quando a entrada não está ligada

#### Registrar leituras
- Entradas: (uma por métrica), `time`, `quality`, `trigger`
- Saídas: `ok`, `records`, `error`
- O que faz: Grava os valores de uma máquina no banco de histórico: uma entrada para cada métrica.
- Painel:
  - **Máquina** (ex.: `Busque por nome ou código`)
  - **Adicionar métrica**

#### Registrar evento
- Entradas: `value`, `time`, `trigger`
- Saídas: `ok`, `records`, `error`
- O que faz: Grava o que aconteceu com uma máquina: estado, produto, falha ou manutenção.
- Painel:
  - **Máquina** (ex.: `Busque por nome ou código`)
  - **Tipo do evento** (padrão: `state`)
  - **Ação** (opções: Novo valor: encerra o anterior | Iniciar | Encerrar | Momento único, sem duração; padrão: Novo valor: encerra o anterior)
  - **Valor (se "value" não estiver ligado)**

#### Registrar alerta
- Entradas: `value`, `message`, `time`, `trigger`
- Saídas: `ok`, `records`, `error`
- O que faz: Abre ou encerra um alerta de uma máquina no banco de histórico.
- Na ação "Encerrar" não há `value` nem `message`.
- Painel:
  - **Máquina** (ex.: `Busque por nome ou código`)
  - **Métrica (opcional)**
  - **Ação** (opções: Abrir | Encerrar; padrão: Abrir)
  - **Tipo do alerta** (padrão: `limit`)
  - **Regra ou modelo** (ex.: `DataHawk`)
  - **Gravidade** (opções: Informação | Atenção | Crítico; padrão: Atenção)
  - **Mensagem** (ex.: `Temperatura em {value}`)
  - Com **Ação** = Encerrar: some **Gravidade**, **Mensagem**

### Aba "Rede" da paleta

#### Enviar (TCP/serial)
- Entradas: `value`, `trigger`
- Saídas: `ok`, `sent`, `error`
- O que faz: Envia texto pelo socket TCP (cliente ou servidor) ou porta serial. Use {value} no modelo.
- Painel:
  - **Socket / porta serial** (lista: escolha um item)
  - **Modelo do texto** (padrão: `{value}`)
  - **Terminador** (padrão: `\r\n`)

#### Publicar MQTT
- Entradas: `value`, `topic`, `trigger`
- Saídas: `ok`, `sent`, `topic`, `error`
- O que faz: Publica uma mensagem no broker pelo cliente MQTT escolhido. Use {value} no modelo; o tópico pode vir da entrada "topic".
- Painel:
  - **Cliente MQTT (broker)** (lista: escolha um item)
  - **Tópico (se "topic" não estiver ligado)** (ex.: `datahawk/line1/{value}`)
  - **Mensagem** (padrão: `{value}`)
  - **QoS** (opções: padrão do cliente | 0 | 1 | 2; padrão: padrão do cliente)
  - **Mensagem retida (o broker guarda a última)** (caixa, vem desmarcada)

#### Ler MQTT
- Entradas: `trigger`
- Saídas: `value`, `topic`, `time`, `error`
- O que faz: Última mensagem recebida no tópico (com extração opcional, ex.: json:temp). Para reagir a cada mensagem, use um trigger "Mensagem MQTT".
- Painel:
  - **Cliente MQTT (broker)** (lista: escolha um item)
  - **Tópico (aceita + e #)** (ex.: `fabrica/linha1/temperatura`)
  - **Extração (vazio = mensagem inteira)** (ex.: `json:sensor.temp`)
  - **Esperar mensagem por até (ms)** (padrão: `2000`)

#### Status do DataHawk
- Entradas: `trigger`
- Saídas: `active`, `online`, `state`, `runs`, `errors`, `lastError`, `updating`, `backingUp`, `backupFinished`, `error`
- O que faz: Estado de outro DataHawk: o geral (atualização, backup, versão) ou o de um projeto ou trigger dele. "active" é verdadeiro quando está rodando; sem conexão com o outro DataHawk sai "online" e "active" falsos (não é erro), que é o que um failover precisa saber.
- Consultando "Status geral", as saídas são: `online`, `updating`, `newVersion`, `version`, `backingUp`, `backupFinished`, `backupFailed`, `lastBackup`, `automationError`, `error`.
- Painel:
  - **DataHawk** (lista: escolha um item)
  - **O que consultar** (opções: Status geral (atualização, backup, versão))
  - **Consultar o outro DataHawk na hora (senão usa a última leitura)** (caixa, vem desmarcada)

#### Comandar DataHawk
- Entradas: (`activate`, só na ação "definir pela entrada"), `trigger`
- Saídas: `ok`, `active`, `state`, `error`
- O que faz: Inicia, para ou inverte um projeto ou trigger de outro DataHawk (o usuário configurado no dispositivo precisa ser Admin lá). Em "definir pela entrada", verdadeiro em "activate" inicia e falso para. "active" traz o estado depois do comando.
- Painel:
  - **DataHawk** (lista: escolha um item)
  - **Projeto ou trigger** (lista: escolha um item)
  - **Ação** (opções: iniciar | parar | inverter (inicia se parado, para se rodando) | definir pela entrada "activate"; padrão: iniciar)

### Aba "APIs" da paleta

#### Chamar API
- Entradas: (uma por {parâmetro} do endpoint; `body` só em POST, PUT, PATCH e DELETE), `trigger`
- Saídas: (uma por campo lido da resposta), `status`, `response`, `ok`, `error`
- O que faz: Chama um endpoint de uma API REST ou uma operação de um serviço SOAP cadastrados (Serviços › APIs). O corpo vem da entrada "body" (ex.: a saída de um "Montar JSON"; no SOAP, XML pronto ou JSON, que vira elementos) ou do modelo salvo; cada {param} do caminho e do modelo vira uma entrada. "response" traz o corpo devolvido (no SOAP, o soap:Body convertido em JSON) e os campos escolhidos saem em portas próprias. Status fora de 2xx ou SOAP Fault dá erro (dá para desligar).
- Painel:
  - **API** (lista: escolha um item)
  - **Status fora de 2xx é erro** (caixa, vem marcada)
  - Ao escolher um item em **API**: aparece **Endpoint** (opções: chamada avulsa (abaixo)); **Método** (opções: GET | POST | PUT | PATCH | DELETE; padrão: GET); **Caminho** (padrão: `/`)

#### Montar JSON
- Entradas: (uma por campo), `base`, `trigger`
- Saídas: `json`, `error`
- O que faz: Monta uma estrutura JSON: parte da entrada "base" (se ligada), do exemplo do tipo customizado ou do modelo escrito aqui e grava cada campo (caminho como records[0].value) com o valor da entrada dele ou o valor fixo. Com tipo, o resultado é conferido contra a estrutura do tipo. A saída "json" pode ir para uma variável JSON, para "Chamar API", MQTT ou TCP.
- Painel:
  - **Tipo customizado** (opções: nenhum (modelo abaixo ou entrada "base"))
  - **Modelo (JSON, opcional)** (ex.: `{"records": [{"metricId": "", "value": 0}]}`)

#### Ler JSON
- Entradas: `json`
- Saídas: (uma por campo), `error`
- O que faz: Lê campos de um JSON (variável JSON, resposta de API, mensagem MQTT…) pelo caminho, como dados.temperatura ou records[0].value. Campo que não existe dá erro, a menos que tenha valor padrão.
- Painel: sem campos.

### Aba "Arquivos" da paleta

#### Copiar arquivos
- Entradas: `source`, `destination`, `trigger`
- Saídas: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- O que faz: Copia arquivos de uma pasta compartilhada (SMB, FTP ou local, Serviços › Pastas compartilhadas) para outra ou para a mesma. A origem pode ser um arquivo, uma pasta (todos os arquivos dela, sem subpastas) ou um curinga no nome, como /input/*.csv. O destino é uma pasta, criada se faltar. As entradas "source" e "destination" substituem os caminhos do bloco; {date}, {time}, {year}, {month} e {day} viram a data e a hora (ex.: /backup/{date}). "files" conta os copiados, "names" lista os nomes e "skipped" os que já existiam (com "pular").
- Painel:
  - **Pasta de origem** (lista: escolha um item)
  - **Arquivo, pasta ou curinga (se "source" não estiver ligada)** (padrão: `/`)
  - **Pasta de destino** (opções: a mesma da origem; e os itens cadastrados)
  - **Pasta no destino (se "destination" não estiver ligado)** (padrão: `/`)
  - **Se o arquivo já existir no destino** (opções: sobrescrever | pular (conta em "skipped") | parar com erro; padrão: sobrescrever)
  - **Erro se nenhum arquivo for encontrado** (caixa, vem desmarcada)

#### Mover arquivos
- Entradas: `source`, `destination`, `trigger`
- Saídas: `files`, `bytes`, `names`, `skipped`, `ok`, `error`
- O que faz: Move arquivos entre pastas compartilhadas (copia e apaga da origem; dentro da mesma pasta compartilhada só renomeia). Mesma origem e destino do "Copiar arquivos": arquivo, pasta ou curinga como /input/*.csv. Útil para tirar da fila o que já foi processado.
- Painel:
  - **Pasta de origem** (lista: escolha um item)
  - **Arquivo, pasta ou curinga (se "source" não estiver ligada)** (padrão: `/`)
  - **Pasta de destino** (opções: a mesma da origem; e os itens cadastrados)
  - **Pasta no destino (se "destination" não estiver ligado)** (padrão: `/`)
  - **Se o arquivo já existir no destino** (opções: sobrescrever | pular (conta em "skipped") | parar com erro; padrão: sobrescrever)
  - **Erro se nenhum arquivo for encontrado** (caixa, vem desmarcada)

### Aba "Impressão" da paleta

#### Imprimir etiqueta
- Entradas: (uma por campo da etiqueta), `copies`, `trigger`
- Saídas: `ok`, `job`, `status`, `error`
- O que faz: Imprime uma etiqueta ZPL salva em Serviços › Impressão. Cada campo entre chaves do layout vira uma entrada; sem ligação, usa o valor fixo. "copies" sobrepõe a quantidade. Com "aguardar", só segue depois que a impressora recebeu.
- Painel:
  - **Etiqueta** (lista: escolha um item)
  - **Impressora** (lista: escolha um item)
  - **Cópias** (padrão: `1`)
  - **Esperar até (ms)** (padrão: `30000`)
  - **Aguardar a impressora receber antes de seguir** (caixa, vem marcada)
  - Depois de escolher a **Etiqueta**, aparece um campo para cada `{campo}` dela: é o valor fixo usado quando a entrada de mesmo nome não está ligada

#### Imprimir relatório
- Entradas: (uma por campo ou lista do relatório), `copies`, `trigger`
- Saídas: `ok`, `job`, `status`, `error`
- O que faz: Gera o relatório (PDF A4) salvo em Serviços › Impressão e envia para uma impressora IPP. Cada campo entre chaves vira uma entrada; listas ({#items}…{/items}) recebem um array JSON, por exemplo a saída "records" de uma consulta.
- Painel:
  - **Relatório** (lista: escolha um item)
  - **Impressora** (lista: escolha um item)
  - **Cópias** (padrão: `1`)
  - **Esperar até (ms)** (padrão: `60000`)
  - **Aguardar a impressora receber antes de seguir** (caixa, vem marcada)
  - Depois de escolher o **Relatório**, aparece um campo para cada `{campo}` dele: é o valor fixo usado quando a entrada de mesmo nome não está ligada

### Aba "Email" da paleta

#### Enviar email
- Entradas: (uma por {campo} do assunto, texto ou anexo), `to`, `trigger`
- Saídas: `ok`, `status`, `error`
- O que faz: Envia um email por uma conta de Controller › Serviços › Email. Cada campo entre chaves escrito no assunto, no texto ou no destinatário vira uma entrada; {date} e {time} já vêm preenchidos. A entrada "to" substitui o destinatário. Pode anexar um relatório em PDF e arquivos de uma pasta compartilhada.
- Painel:
  - **Conta** (lista: escolha um item)
  - **Para** (ex.: `maria@empresa.com; joao@empresa.com`)
  - **Assunto** (ex.: `Alarme na {line}`)
  - **Texto** (ex.: `Temperatura em {value} °C às {time}.`)
  - **Texto em HTML (listas de registros viram tabela)** (caixa, vem desmarcada)
  - **Relatório (PDF)** (opções: Nenhum; e os itens cadastrados)
  - **Arquivo de pasta compartilhada** (opções: Nenhum; e os itens cadastrados)
  - **Cópia (Cc)**
  - **Cópia oculta (Cco)**
  - **Esperar até (ms)** (padrão: `30000`)
  - **Aguardar o servidor aceitar antes de seguir** (caixa, vem marcada)
  - Ao escolher um item em **Arquivo de pasta compartilhada**: aparece **Caminho do arquivo** (ex.: `/reports/{date}/*.csv`)
  - Com um **Relatório (PDF)** escolhido, aparece também um campo para cada `{campo}` dele

### Aba "Visão" da paleta

#### Capturar imagem
- Entradas: `trigger`
- Saídas: `image`, `width`, `height`, `time`, `ok`, `error`
- O que faz: Tira uma foto com a câmera. Ligue "image" aos blocos de visão para analisar a mesma foto em mais de um bloco. A foto fica na memória por 10 minutos e não é gravada.
- Painel:
  - **Câmera** (lista: escolha um item)

#### Preparar imagem
- Entradas: `image`, `trigger`
- Saídas: `image`, `width`, `height`, `ok`, `error`
- O que faz: Trata a foto antes da inspeção, sem IA: uniformiza a luz, remove uma cor (como o fundo preto), tira ruído, recorta e mais, na ordem que você escolher. Ligue a saída "image" ao próximo bloco de visão. A foto original não muda.
- Painel:
  - **Câmera** (lista: escolha um item)

#### Inspecionar imagem
- Entradas: `image`, `trigger`
- Saídas: `passed`, `found`, `count`, `colors`, `shapes`, `items`, `image`, `ok`, `error`
- O que faz: Inspeciona a imagem. Escolha o tipo no bloco: contar e medir objetos, cor ou luz numa área, código de barras ou QR Code, comparar com uma peça boa, posição e giro, distância, nível de líquido, ler texto (como letras em relevo) ou o código DOT do pneu. Só os tipos de texto usam um modelo de IA, instalado em Complementos. As saídas mudam com o tipo; "passed" diz se atendeu às regras. Não achar nada não é erro. Para mais de uma inspeção na mesma foto, ligue o "image" de Capturar imagem em vários blocos.
- As saídas são as do tipo **Contar e medir objetos**; mudam com o tipo escolhido: ver "Blocos de visão".
- Painel:
  - **Câmera** (lista: escolha um item)

#### Analisar imagem
- Entradas: `image`, `trigger`
- Saídas: `found`, `count`, `classes`, `items`, `class`, `confidence`, `image`, `ok`, `error`
- O que faz: Analisa a imagem com um modelo de IA da biblioteca (Serviços › Visão). Um modelo de detecção diz quantos objetos de cada classe achou e onde; um de classificação diz a classe da imagem inteira. Um modelo de contorno exato dá também o ângulo e a área; um de pontos da peça diz onde está cada ponto, com o ângulo e a distância entre dois deles; um de postura diz em "lying" e "inArea" se há alguém deitado ou na área de risco, só como aviso; um de profundidade estima a proximidade, a altura e o volume. Um modelo ensinado a achar defeitos diz em "passed" se a peça passou e em "items" onde ela está diferente. "confidence" vai de 0 a 1.
- Painel:
  - **Câmera** (lista: escolha um item)
  - **Modelo de IA** (lista: escolha um item)

#### Contar passagem
- Entradas: `image`, `reset`, `trigger`
- Saídas: `count`, `crossed`, `amount`, `forward`, `backward`, `classes`, `items`, `image`, `ok`, `error`
- O que faz: Segue cada objeto de uma imagem para a outra e conta os que cruzam uma linha que você desenha. Acha os objetos sem treino ou com um modelo de IA da biblioteca. "count" é o total, e "crossed" é verdadeiro na imagem em que ele mudou. O total fica na memória enquanto o trigger está em execução; "reset" zera.
- Painel:
  - **Câmera** (lista: escolha um item)

#### Detectar movimento
- Entradas: `image`, `reset`, `trigger`
- Saídas: `moving`, `stopped`, `changed`, `movement`, `seconds`, `image`, `ok`, `error`
- O que faz: Diz se há movimento na área ou se parou (a esteira, por exemplo), ou se algo entrou nela. As saídas mudam com o tipo escolhido. É só um aviso e não substitui um dispositivo de segurança.
- Painel:
  - **Câmera** (lista: escolha um item)

#### Guardar foto para treino
- Entradas: `image`, `confidence`, `trigger`
- Saídas: `saved`, `reason`, `image`, `ok`, `error`
- O que faz: Manda uma cópia da imagem para o Trainer ligado a este Edge. A automação não espera: a cópia segue por uma fila separada. "saved" diz se a foto foi guardada; "reason" diz por que não: "certain" (o modelo tinha certeza), "interval" (intervalo), "moved" (recortada ou girada no Preparar imagem, em câmera com área limitada), "cameraOff" (coleta desligada na câmera) ou "noTrainer" (sem Trainer). Funciona em Edges.
- A entrada `confidence` só existe com **Só quando o modelo teve dúvida**.
- Painel:
  - **Quais fotos** (opções: Todas | Só quando o modelo teve dúvida; padrão: Todas)
  - **No máximo uma foto a cada (s)** (padrão: `60`)
  - Com **Quais fotos** = Só quando o modelo teve dúvida: aparece **Certeza abaixo de (%)** (padrão: `70`); **Também quando o modelo não achou nada** (caixa, vem desmarcada)

### Aba "Fornecedores" da paleta

#### Mensagem no leitor
- Entradas: `value`, `trigger`
- Saídas: `ok`, `sent`, `error`
- O que faz: Escreve no display do leitor Datalogic PowerScan com display (PM9600, PM9500) pela base ligada num socket TCP ou porta serial. Pode tocar um som, vibrar e acender o LED junto. Use {value} no texto e \n para quebrar a linha.
- Painel:
  - **Leitor (base em socket TCP ou porta serial)** (lista: escolha um item)
  - **Mensagem** (padrão: `{value}`)
  - **Limpar o display antes** (caixa, vem marcada)
  - **Fonte** (opções: manter | grande (2 × 8) | média (4 × 12) | normal (4 × 16); padrão: grande (2 × 8))
  - **Inverso (fundo aceso)** (caixa, vem desmarcada)
  - **Som** (opções: sem som | som de leitura boa | som de erro | bipe curto agudo | bipe curto grave | bipe longo grave; padrão: sem som)
  - **Repetir som** (padrão: `1`)
  - **LED** (opções: sem LED | LED verde | LED vermelho | verde + vermelho; padrão: sem LED)
  - **Aceso por (ms)** (padrão: `500`)
  - **Piscar (vezes)** (padrão: `1`)
  - **Vibrar (× 100 ms)** (padrão: `0`)
  - **Endereço do leitor** (vazio = primeiro leitor)
  - **Delimitador** (ex.: \x3A)
  - **Mensagem espontânea (começa com DC2)** (caixa, vem marcada)

#### Sinal no leitor
- Entradas: `trigger`
- Saídas: `ok`, `sent`, `error`
- O que faz: Som, vibração e LED verde/vermelho no leitor Datalogic PowerScan, sem mexer no display.
- Painel:
  - **Leitor (base em socket TCP ou porta serial)** (lista: escolha um item)
  - **Som** (opções: sem som | som de leitura boa | som de erro | bipe curto agudo | bipe curto grave | bipe longo grave; padrão: som de leitura boa)
  - **Repetir som** (padrão: `1`)
  - **LED** (opções: sem LED | LED verde | LED vermelho | verde + vermelho; padrão: LED verde)
  - **Aceso por (ms)** (padrão: `500`)
  - **Piscar (vezes)** (padrão: `1`)
  - **Vibrar (× 100 ms)** (padrão: `0`)
  - **Endereço do leitor** (vazio = primeiro leitor)
  - **Delimitador** (ex.: \x3A)
  - **Mensagem espontânea (começa com DC2)** (caixa, vem marcada)

#### Resultado da leitura
- Entradas: `approved`, `value`, `trigger`
- Saídas: `ok`, `approved`, `sent`, `error`
- O que faz: Devolve ao operador o resultado da leitura: com "approved" verdadeiro manda a mensagem, o som e o LED de aprovado (verde); com falso, os de reprovado (vermelho, piscando). Ideal depois de validar o código lido num banco ou numa API.
- Painel:
  - **Leitor (base em socket TCP ou porta serial)** (lista: escolha um item)
  - Grupo "Aprovado (entrada "approved" verdadeira)":
  - **Mensagem** (padrão: `OK\n{value}`)
  - **Limpar o display antes** (caixa, vem marcada)
  - **Fonte** (opções: manter | grande (2 × 8) | média (4 × 12) | normal (4 × 16); padrão: grande (2 × 8))
  - **Inverso (fundo aceso)** (caixa, vem desmarcada)
  - **Som** (opções: sem som | som de leitura boa | som de erro | bipe curto agudo | bipe curto grave | bipe longo grave; padrão: som de leitura boa)
  - **Repetir som** (padrão: `1`)
  - **LED** (opções: sem LED | LED verde | LED vermelho | verde + vermelho; padrão: LED verde)
  - **Aceso por (ms)** (padrão: `500`)
  - **Piscar (vezes)** (padrão: `1`)
  - **Vibrar (× 100 ms)** (padrão: `0`)
  - Grupo "Reprovado (entrada "approved" falsa)":
  - **Mensagem** (padrão: `REJEITADO\n{value}`)
  - **Limpar o display antes** (caixa, vem marcada)
  - **Fonte** (opções: manter | grande (2 × 8) | média (4 × 12) | normal (4 × 16); padrão: grande (2 × 8))
  - **Inverso (fundo aceso)** (caixa, vem desmarcada)
  - **Som** (opções: sem som | som de leitura boa | som de erro | bipe curto agudo | bipe curto grave | bipe longo grave; padrão: som de erro)
  - **Repetir som** (padrão: `1`)
  - **LED** (opções: sem LED | LED verde | LED vermelho | verde + vermelho; padrão: LED vermelho)
  - **Aceso por (ms)** (padrão: `300`)
  - **Piscar (vezes)** (padrão: `3`)
  - **Vibrar (× 100 ms)** (padrão: `2`)
  - **Sem a entrada "approved" ligada, considerar aprovado** (caixa, vem marcada)
  - Grupo "Endereço na base e modo de resposta":
  - **Endereço do leitor** (vazio = primeiro leitor)
  - **Delimitador** (ex.: \x3A)
  - **Mensagem espontânea (começa com DC2)** (caixa, vem marcada)

### Aba "Blocos" da paleta

#### Bloco de código
- Entradas: (as definidas no bloco C#), `trigger`
- Saídas: (as definidas no bloco C#), `ok`, `error`
- O que faz: Bloco customizado em C# da biblioteca (Projetos › Blocos de código). Além das entradas e saídas do bloco, tem as portas padrão: "⏵" para ordenar a execução, "ok" quando termina sem erro e "error" com a mensagem (inclusive tempo esgotado). Saídas que o código não preencheu ficam sem valor. Entradas sem ligação usam o valor fixo daqui ou o padrão do bloco.
- Painel:
  - **Bloco da biblioteca** (lista: escolha um item)
  - Aparece um campo para cada entrada do bloco: é o valor fixo usado quando a entrada não está ligada

#### Constante
- Entradas: `trigger`
- Saídas: `value`
- Entrega um valor fixo (número, texto ou booleano). Ligue o Gatilho em `trigger` para ele rodar.
- Painel:
  - **Valor** (padrão: `0`)
  - **Tipo** (opções: número | booleano | texto; padrão: número)

#### Data e hora
- Entradas: `trigger`
- Saídas: `dateTime`, `date`, `hour`, `minute`, `dayOfWeek`, `epochMs`, `iso`
- O que faz: "iso" é o horário em UTC no formato ISO 8601 (2026-08-11T02:30:30.579734Z), o usado pela maioria das APIs.
- Painel: sem campos.

#### Comparar
- Entradas: `a`, `b`
- Saídas: `result`
- O que faz: Compara "a" com "b" (ou com o valor fixo, se "b" não estiver ligado). Saída verdadeiro/falso.
- As condições "entre (faixa)" e "fora da faixa" usam `a`, `b` (mínimo) e `c` (máximo); "verdadeiro" e "falso" usam só `a`.
- Painel:
  - **Operação** (opções: > maior que | ≥ maior ou igual | < menor que | ≤ menor ou igual | = igual a | ≠ diferente de | ∈ entre (faixa) | ∉ fora da faixa | = 1 verdadeiro (≠ 0) | = 0 falso (= 0) | ⊃ contém o texto; padrão: > maior que)
  - **Valor fixo de "b" (se não estiver ligado)**
  - Com **Operação** = ∈ entre (faixa) ou ∉ fora da faixa: aparece **Limite inferior fixo (se "b" não estiver ligado)**; **Limite superior fixo (se "c" não estiver ligado)**; some **Valor fixo de "b" (se não estiver ligado)**

#### Lógica
- Entradas: `a`, `b`
- Saídas: `result`
- E (AND), OU (OR), OU exclusivo (XOR), NÃO (NOT), NAND ou NOR. De 2 a 8 entradas (`a` a `h`); "NÃO (NOT)" usa só `a`.
- Painel:
  - **Operação** (opções: E (AND) | OU (OR) | OU exclusivo (XOR) | NÃO (NOT) | NAND | NOR; padrão: E (AND))
  - **Entradas** (opções: 2 | 3 | 4 | 5 | 6 | 7 | 8; padrão: 2)
  - Com **Operação** = NÃO (NOT): some **Entradas**

#### Se
- Entradas: `condition`, `value`
- Saídas: `then`, `else`
- O que faz: Se "condition" for verdadeira, o valor sai por "then"; senão, por "else". O lado não escolhido não executa o que vem depois.
- Painel: sem campos.

#### Detectar mudança
- Entradas: `value`
- Saídas: `value`, `changed`, `previous`
- O que faz: Compara com o valor da execução anterior. "value" só sai quando mudou (filtra repetições).
- Painel:
  - **Banda morta (0 = qualquer mudança)** (padrão: `0`)

#### Fórmula
- Entradas: `a`, `b`
- Saídas: `result`
- O que faz: Operadores + - * / % ^, comparações, && || !, a ? b : c. Funções: abs, min, max, avg, round(x, casas), floor, ceil, sqrt, pow, clamp, if, len.
- De 1 a 8 entradas (`a` a `h`). Também aceita as funções `num` e `str` (ver "Fórmula", na seção 7).
- Painel:
  - **Fórmula** (padrão: `a + b`)
  - **Entradas (a, b, c…)** (opções: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; padrão: 2)

#### Escalar
- Entradas: `value`
- Saídas: `value`
- Converte proporcionalmente uma faixa de entrada numa faixa de saída.
- Painel:
  - **Entrada mín.** (padrão: `0`)
  - **Entrada máx.** (padrão: `27648`)
  - **Saída mín.** (padrão: `0`)
  - **Saída máx.** (padrão: `100`)
  - **Limitar à faixa de saída** (caixa, vem marcada)

#### Converter
- Entradas: `value`
- Saídas: `value`
- Muda o tipo do valor: para número, para inteiro (arredonda), para booleano ou para texto.
- Painel:
  - **Converter para** (opções: número | inteiro (arredonda) | booleano | texto; padrão: número)

#### Contador
- Entradas: `trigger`, `reset`
- Saídas: `count`
- O que faz: Soma o passo a cada execução; "reset" verdadeiro volta ao início. Guardado em memória enquanto o trigger roda.
- Painel:
  - **Início** (padrão: `0`)
  - **Passo** (padrão: `1`)

#### Formatar texto
- Entradas: `a`
- Saídas: `text`
- De 1 a 8 entradas (`a` a `h`). O texto é um modelo: `Lote {a} - {b}`.
- Painel:
  - **Modelo** (padrão: `Valor: {a}`)
  - **Entradas (a, b, c…)** (opções: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; padrão: 1)

#### Manipular texto
- Entradas: `a`, `b`
- Saídas: `text`
- O que faz: Uma operação de texto por bloco, como os métodos de string do C#: concatenar, juntar e dividir listas, trecho, posição, contém, substituir, tirar espaços, maiúsculas/minúsculas, comparar, formatar números e datas, validar vazio, completar com zeros e expressões regulares. Entradas não ligadas usam o valor fixo do inspetor. Posições começam em 0 e negativas contam do fim (-1 = último). Listas saem como array JSON (["a","b"]), que o "Juntar lista" e o "Ler JSON" ([0]) entendem.
- As portas mudam com a operação: ver a tabela "Operações do bloco Manipular texto".
- Painel:
  - **Operação** (opções: Concatenar (+, Concat) | Juntar lista (Join) | Trecho (Substring) | Caractere na posição ([ ]) | Posição do texto (IndexOf) | Tamanho (Length) | Contém (Contains) | Começa com (StartsWith) | Termina com (EndsWith) | Substituir (Replace) | Tirar espaços das pontas (Trim) | Tirar espaços do início (TrimStart) | Tirar espaços do fim (TrimEnd) | Maiúsculas (ToUpper) | Minúsculas (ToLower) | Primeira Letra Maiúscula | Dividir (Split) | Igual (Equals) | Ordem alfabética (Compare) | Formatar valor (ToString) | Modelo com valores (Format) | Vazio (IsNullOrEmpty) | Vazio ou só espaços (IsNullOrWhiteSpace) | Completar à esquerda (PadLeft) | Completar à direita (PadRight) | Regex: confere (IsMatch) | Regex: primeira ocorrência (Match) | Regex: todas as ocorrências (Matches) | Regex: substituir (Replace) | Regex: dividir (Split); padrão: Concatenar (+, Concat))
  - **Entradas (a, b, c…)** (opções: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; padrão: 2)
  - **Separador entre as entradas** (nenhum (ex.: ; ou \n))
  - **Pular entradas vazias** (caixa, vem desmarcada)
  - Aparece um campo para cada entrada (`a`, `b`...): é o valor fixo usado quando ela não está ligada. Os outros campos mudam com a **Operação**

#### Aguardar
- Entradas: `value`
- Saídas: `value`
- Espera o tempo configurado (ms) e repassa o valor recebido.
- Painel:
  - **Tempo (ms)** (padrão: `1000`)

#### Executar automação
- Entradas: `value`, `trigger`
- Saídas: `ok`, `error`
- O que faz: Chama um trigger do tipo "Sob demanda", deste ou de outro projeto. O que entrar em "value" sai no "value" do gatilho dele. Se ele estiver parado ou ainda em execução, ou se falhar enquanto este bloco espera, sai o erro em "error".
- Painel:
  - **Automação** (lista: escolha um item)
  - **Esperar ela terminar antes de seguir** (caixa, vem marcada)

#### Registrar
- Entradas: `value`
- Saídas: `ok`
- O que faz: Escreve no registro do projeto (aba Registro). Use {value} no texto.
- Painel:
  - **Nível** (opções: informação | aviso | erro; padrão: informação)
  - **Mensagem** (padrão: `{value}`)

### Detalhes que ajudam

- **Ler tag**: "Leitura direta no CLP" busca o valor na hora. Sem ela, usa o último valor coletado, e a tag precisa estar monitorada. TCP e serial usam sempre o último recebido.
- **Ler várias tags** e **Escrever várias tags**: até 64 tags do mesmo dispositivo. Mais rápido que vários blocos soltos. **Se alguma tag falhar**: o bloco falha, ou segue com as demais e conta em `failures`.
- **Escrever tag** e **Escrever variável**: sem ligação em `value`, usam o **Valor fixo**.
- **Escalar**: leva a faixa de entrada à de saída. Padrão 0 a 27648 (analógica Siemens) para 0 a 100. **Limitar à faixa de saída** corta o excesso.
- **Converter**: para número, inteiro (arredonda), booleano ou texto. Texto aceita vírgula ou ponto decimal. Booleano entende `true`, `1`, `on`, `sim` e `verdadeiro`.
- **Contador**: soma o **Passo** a cada execução do bloco, não a cada mudança de valor. Com `reset` verdadeiro, volta ao **Início** e entrega o Início naquela execução.
- **Detectar mudança**: `value` só sai quando mudou. `changed` e `previous` saem sempre. A primeira execução conta como mudança. **Banda morta**: só considera mudança a partir dessa diferença em relação ao último valor aceito.
- **Aguardar**: até 10 minutos. Mantém a automação ocupada, então novos disparos são ignorados. Precisa caber no tempo máximo da execução.
- **Data e hora**: `dateTime` no formato `2026-12-25 14:30:00`, `date`, `hour`, `minute`, `dayOfWeek` (0 = domingo), `epochMs` (milissegundos desde 1970) e `iso` em UTC.
- **Procedure**, **Consultar tabela** e **Inserir em tabela**: os objetos precisam ser mapeados antes em Datasources. Consultar tabela lê só a **primeira linha**, com **Filtro (WHERE)** e **Ordem (ORDER BY)** fixos. Para uma consulta com parâmetros ou várias linhas num banco externo, crie uma procedure ou view.
- **Consultar banco local**: aceita SQL livre. `@nome` vira entrada. `records` traz todas as linhas em JSON (até o máximo configurado, 1000 por padrão e 10.000 no limite). Clique em **Detectar** para criar as saídas das colunas.
- **Montar JSON** e **Ler JSON**: campos por caminho, como `dados.temperatura` ou `records[0].value`. Aparecem nas abas APIs e Blocos da paleta.
- **Chamar API**: use um endpoint salvo em Serviços › APIs ou uma chamada avulsa.
- **Registrar**: níveis informação, aviso e erro. É o melhor jeito de ver o que está acontecendo.

### Blocos de visão

- São sete: **Capturar imagem** tira a foto; **Preparar imagem** trata a foto sem IA antes da inspeção; **Inspecionar imagem** inspeciona sem IA (só os tipos que leem texto usam IA); **Analisar imagem** usa um modelo de IA; **Guardar foto para treino** manda uma cópia ao Trainer. **Contar passagem** e **Detectar movimento** comparam cada foto com as anteriores. Todos rodam por disparo, uma foto por vez; esses dois precisam de um trigger **Sempre** com intervalo curto, como 100 ms.
- O preparo da imagem também pode ser feito dentro do **Inspecionar imagem** e do **Analisar imagem**, na aba **Preparar imagem** da janela de ajuste. Vale só para aquele bloco, e a saída `image` continua sendo a foto original. Use o bloco **Preparar imagem** quando vários blocos precisam da mesma imagem preparada.
- **Preparar imagem**, **Inspecionar imagem** e **Analisar imagem** tiram a própria foto quando a entrada `image` não está ligada. Para usar a mesma foto em dois blocos, ligue `image` de **Capturar imagem** nos dois.
- `image` é uma referência que só vale dentro do DataHawk por 10 minutos: não dá para gravar em arquivo nem no banco, enviar por email ou mostrar na IHM.
- Não achar nada não é erro: `found` sai falso, `count` sai 0 e `ok` sai verdadeiro. Câmera desligada é erro e sai por `error`.
- Toda inspeção precisa de luz constante e câmera fixa; o que mais ela precisa muda com o tipo (tabela abaixo). Os nomes de cor em `colors` e `items` são em inglês em todos os idiomas: `red`, `orange`, `yellow`, `green`, `cyan`, `blue`, `purple`, `pink`, `white`, `gray`, `black`.
- `colors` é um JSON como `{"red":2,"green":0}`. Para usar o total de uma cor, ligue `colors` em **Ler JSON** com o campo `red`.
- `items` é uma lista JSON. Em **Contar e medir objetos**, cada item tem `color`, `shape` (`circle`, `square`, `rectangle`, `triangle`, `oval` ou `other`), `x`, `y`, `diameter`, `width`, `height`, `angle`, `length`, `breadth`, `holes`, `holeDiameters`, `roundness`, `density` (quanto do objeto está preenchido, de 0 a 100), `hex` e, com a calibração feita, `diameterMm`. Na detecção por IA, tem `class`, `confidence`, `x`, `y`, `width` e `height`.
- **Analisar imagem** com um modelo de classificação tem as saídas `found`, `class`, `confidence`, `scores`, `image`, `ok` e `error`. `confidence` vai de 0 a 1.
- **Analisar imagem** com um modelo que acha defeitos tem `passed`, `difference`, `count`, `items`, `image`, `ok` e `error`. `items` traz a posição e o tamanho de cada lugar diferente. Em `difference`, 100 é o limite que o modelo aprendeu.
- **Analisar imagem** com um modelo de **Contorno exato** ou de **Objetos inclinados** tem também `x`, `y` (centro do objeto de maior certeza, em pixels) e `angle` (graus, positivo no sentido horário); o de contorno tem ainda `area`, a soma de todos. Servem, por exemplo, para um robô pegar a peça.
- **Analisar imagem** com um modelo de **Pontos da peça**, treinado no Trainer, tem também `x`, `y` (centro da peça), `angle` (de -180 a 180 graus, 0 aponta para a direita, positivo no sentido horário) e `distance` (em pixels ou mm) entre os dois pontos escolhidos em **Medir entre**. `measured` é falso quando um dos dois não aparece na foto. Em `items`, `points` traz a posição de todos.
- **Analisar imagem** com um modelo de **Postura de pessoas** tem também `lying` (há alguém deitado) e `inArea` (uma mão ou pessoa na **Área de risco**). É só um aviso: pode deixar de ver alguém e nunca substitui cortina de luz, intertravamento ou outro dispositivo de segurança.
- **Analisar imagem** com um modelo de **Profundidade** tem `nearness`, de 0 (ponto mais longe da foto) a 100 (mais perto). Com **Base vazia** e **Altura conhecida** marcadas, tem também `height` e `top` em mm; com a largura real informada, `volume` em cm³. É uma estimativa de uma foto só: serve para comparar (cheio ou vazio), não para medir com precisão.
- **Contar passagem** conta os objetos que cruzam uma linha. Saídas: `count` (total), `crossed` (verdadeiro na foto em que o total mudou), `amount` (quanto mudou), `forward`, `backward`, `classes` e `items`. Entrada `reset` zera. O total fica na memória e volta a zero quando o trigger para: para guardar, some `amount` numa variável com retain. Entre duas fotos, cada objeto deve andar menos da metade da distância até o seguinte.
- **Detectar movimento** tem dois tipos. **Em movimento ou parado**: `moving`, `stopped`, `changed`, `movement` (%) e `seconds`. **Algo entrou na área**: `present`, `entered`, `left`, `coverage` (%) e `seconds`. Entrada `reset` recomeça. É só um aviso, não um dispositivo de segurança.
- **Guardar foto para treino**: só funciona num Edge ligado a um Trainer, com a câmera ligada em Serviços › Visão › **Fotos para treino**. A automação não espera o envio. Com **Só quando o modelo teve dúvida**, aparece a entrada `confidence`: ligue nela a saída `confidence` ou `items` de **Analisar imagem**. `saved` diz se a foto entrou na fila e `reason` por que não: `certain` (o modelo tinha certeza), `interval` (ainda dentro do intervalo), `cameraOff` (câmera desligada para treino), `noTrainer` (sem Trainer) ou `moved` (foto recortada ou girada no **Preparar imagem** quando só uma parte da câmera pode ser enviada). Não guardar não é erro.

#### Tipos do bloco **Inspecionar imagem**

O bloco novo começa sem tipo: clique em **Escolha o que inspecionar**. O tipo define as saídas. Todos têm também `image`, `ok` e `error`. `passed` diz se passou nas regras; reprovar não é erro.

| Tipo | Saídas | Precisa de |
|---|---|---|
| **Contar e medir objetos** | `passed`, `found`, `count`, `colors`, `shapes`, `items` | Fundo liso, contraste e luz constante. Das peças encostadas, só círculos são separados |
| **Cor ou luz numa área** | `passed`, `found`, `coverage`, `color`, `hex`, `brightness` | A peça para sempre no mesmo lugar |
| **Código de barras ou QR Code** | `passed`, `found`, `text`, `format`, `count`, `codes` | Código nítido: a barra mais fina com 2 pixels ou mais. A entrada `expected` compara com um valor da automação |
| **Comparar com uma peça boa** | `passed`, `difference`, `count`, `items` | A peça para na mesma posição: deslocamento pequeno e luz são descontados; para giro, use antes **Alinhar a peça** |
| **Posição e giro da peça** | `passed`, `found`, `angle`, `flipped`, `offset`, `x`, `y`, `match` | Contorno sobre fundo liso |
| **Medir largura, ângulo ou diâmetro** | `passed`, `found`, `value`, `smallest`, `largest`, `edges`, `distances` | Bordas nítidas e câmera de frente para a peça |
| **Nível de líquido** | `passed`, `found`, `level` | Vazio ou cheio até o topo sai como não encontrado |
| **Comparar uma cor com o padrão** | `passed`, `difference` (ΔE), `lightness`, `redGreen`, `yellowBlue`, `uneven`, `hex` | Fotos da mesma câmera, com exposição e balanço de branco automáticos desligados. Não substitui um espectrofotômetro |
| **Riscos, trincas e manchas** | `passed`, `found`, `count`, `scratches`, `stains`, `coverage`, `longest`, `items` | Superfície regular: desenho, furo e borda contam como defeito. Luz de lado mostra melhor os riscos |
| **Ler texto** | `passed`, `found`, `text`, `confidence`, `agreed`, `count`, `lines` | Letras com uns 20 pixels de altura. Em relevo, luz vindo de lado. Aceita a entrada `expected` |
| **Ler código DOT do pneu** | `passed`, `found`, `code`, `plant`, `week`, `year`, `confidence`, `agreed`, `lines` | O lado do pneu que traz o código completo, com a data. Aceita a entrada `expected` |

Um bloco criado até a 1.0.17 continua contando objetos, com as saídas antigas (`found`, `count`, `colors`, `items`). Para fazer duas inspeções na mesma foto, use dois blocos.

Os objetos podem ser separados do fundo de dois jeitos, em **Separar do fundo**: **Pelo brilho** (padrão) ou **Pela cor**, para tinta manchada, falhada ou suja. Pela cor, o bloco marca os pontos da cor escolhida e procura onde eles se concentram.

Em JSON: `shapes` é o total de cada forma, `codes` traz `text`, `format` (como `EAN_13` ou `QR_CODE`), `x` e `y` de cada código, `items` de **Comparar com uma peça boa** traz `x`, `y`, `width` e `height` de cada diferença e `distances` a distância entre uma borda e a seguinte. `angle` é em graus, positivo no sentido horário.

#### Janela "Ajustar com a imagem"

Abrir: selecionar o bloco **Preparar imagem**, **Inspecionar imagem** ou **Analisar imagem** › **Ajustar com a imagem**. Mostra o resultado em cima da imagem enquanto se ajusta. **Nova imagem** tira outra foto, **Escolher uma foto** usa um arquivo e **Aplicar** leva os ajustes para o bloco; depois, salve a automação. **Ao vivo** tira e analisa fotos sem parar ou a cada intervalo, e conta aprovadas e reprovadas, só enquanto a janela está aberta.

- No **Inspecionar imagem** e no **Analisar imagem** a janela tem duas abas: **Preparar imagem**, com os mesmos ajustes do bloco de mesmo nome (opcional), e **Inspecionar** ou **Analisar**, que é a que abre primeiro. O resultado aparece na hora. Mudar o preparo descarta a peça boa ou a posição certa guardada: com a imagem de referência ainda na janela, ela é refeita sozinha; senão, guarde de novo.
- Contar e medir objetos: **Forma**, **Cores**, **Diâmetro**, **Fundo**, **Quantidade**, **Furos em cada peça**, **Milímetros**.
- Contar e medir objetos com **Separar do fundo** em **Pela cor**: clique na cor dentro da imagem ou marque o nome em **Cores**; **Pegar na imagem** inclui mais uma cor. **Variação de cor aceita** aparece quando há cor pega na imagem. **Densidade mínima** (padrão 30%) é quanto do objeto precisa estar preenchido com a cor. **Juntar pontos a até** (padrão 8 px): aumente se um objeto sair dividido em vários; diminua se dois vizinhos virarem um só. Os pontos da cor aparecem em verde.
- **Régua** (só no **Inspecionar imagem**): arraste de uma ponta à outra do objeto para saber o tamanho; Shift deixa a linha reta. Com a medida conhecida em **Tamanho real (mm)**, **Calibrar** ajusta os milímetros. **Procurar objetos deste tamanho** preenche o diâmetro mínimo e máximo. A linha não fica guardada no bloco.
- Cor ou luz numa área: **Uma cor**, **Uma luz acesa**, **Variação de cor aceita**, **Brilho mínimo**, **Está lá**, **Não está lá**, **Ocupa pelo menos isto da área**.
- Código de barras ou QR Code: **O que ler**, **O código**, **É igual a**, **Começa com**, **Contém**. Tipos: **Código de barras**, **QR Code**, **Data Matrix** e **PDF417, Aztec**; sem nada marcado, lê todos. Com **O código** vazio, aprova qualquer código. O valor da entrada `expected` substitui o digitado; se ela estiver ligada e chegar vazia, reprova.
- Comparar com uma peça boa: **Usar esta imagem como peça boa**, **Sensibilidade**, **Ignorar menores que**, **Diferença de até**.
- Posição e giro da peça: **Usar esta imagem como posição certa**, **Fundo**, **Giro de até**, **Fora do lugar até**.
- Medir largura, ângulo ou diâmetro: **Medida** escolhe entre **Largura ou folga**, **Ângulo**, **Diâmetro** e **Distância num ponto só**. A borda é lida em muitos pontos da faixa, e sujeira ou rebarba ficam de fora. Quanto mais larga, mais precisa, desde que a borda seja reta em toda ela. No ângulo, **Usar só a primeira borda** mede a inclinação em relação à horizontal. No diâmetro, escolha **Borda de fora** ou **Borda de dentro**. Em **Distância num ponto só**, a linha precisa estar em ângulo reto com as bordas: **Distância**, **Da primeira à última borda**, **Maior trecho escuro**, **Maior trecho claro**, **Mínimo**, **Máximo**.
- Comparar uma cor com o padrão: Arraste sobre a imagem para marcar uma parte lisa da cor, sem brilho nem sombra. **Usar a cor desta imagem como padrão**: Coloque na câmera uma peça com a cor certa, tire uma nova imagem e guarde. **Papel branco (opcional)**: Deixe um cartão branco ou cinza claro sempre à vista e marque-o. Se a lâmpada mudar, a mudança é descontada. **Diferença de até (ΔE)**: 1 mal se nota; acima de 5 salta aos olhos. **Desigual até (ΔE)**: Maior diferença entre um pedaço da área e a cor média dela.
- Riscos, trincas e manchas: Arraste sobre a imagem para marcar só a superfície, sem as bordas da peça. **Riscos e trincas**, **Manchas e pontos** (Sem nada marcado, procura os dois.), **Sensibilidade**, **Defeitos até**. Para os tamanhos saírem em mm, use a Régua em algo de tamanho conhecido.
- Nível de líquido: **Líquido**, **Mínimo**, **Máximo**, **Valor na base**, **Valor no topo**.
- Ler texto e Ler código DOT do pneu: na primeira vez, um owner baixa o modelo de leitura na própria janela ou em Complementos. **Modelo de leitura** pode ser **Rápido**, **Maior** (umas 4 vezes mais lento), **Meu** ou **Treinado**, com um leitor treinado numa instância Trainer. O valor lido pode ser comparado com um texto, um começo ou um formato, em que `#` é um número, `@` uma letra e `?` qualquer caractere. **Certeza mínima** começa em 80%. **Fotos para confirmar** (até 5) só aprova se a maioria ler o mesmo, e não vale com uma foto ligada em `image`. Com **Pneu inteiro na foto**, use o ajuste **Endireitar o pneu**. Uma data trocada por outra também possível não é percebida: confira com fotos reais antes de confiar.
- Analisar com um modelo de defeitos: **Diferença aceita**. 100 é o que ele aprendeu com as peças boas. Diminua para achar defeitos menores; aumente se peças boas são reprovadas. **Esta peça é boa** guarda a foto reprovada como peça boa; ensine de novo para valer.
- Tolerância, sensibilidade e limites começam em valores que funcionam para testar; ajuste com peças boas e ruins.
- Analisar: **Certeza mínima (%)** (padrão 50), **Só estas classes** (em modelos de detecção com classes nomeadas) e **Área**.
- Analisar (**Postura de pessoas**): **Marcar na imagem** desenha a **Área de risco**, **Avisar quando entrar:** **Uma mão** / **Qualquer parte do corpo**.
- Analisar (**Profundidade**): **O que medir**, **Base vazia** (Arraste sobre uma parte vazia da mesa ou da esteira: ela é a altura zero.), **Altura conhecida** (Arraste sobre o topo de um objeto de altura conhecida, que fique sempre à vista.), **Altura real dele (mm)**, **Largura real da área marcada (mm), para o volume**.
- **Contar passagem** e **Detectar movimento** › **Ajustar com a imagem**: **Como achar os objetos** (**O que passa sobre o fundo**, **O que contrasta com o fundo**, **Uma cor**, **Um modelo de IA**), **Linha de contagem** (Arraste na imagem de um lado ao outro da esteira, no meio do caminho. Segure Shift para a linha sair reta.), **O que conta** (**Só no sentido da seta**, **Nos dois sentidos**, **No sentido da seta, descontando os que voltam**), **Esquecer o que está parado depois de** (O que fica parado por mais tempo vira parte do fundo. Se a esteira costuma parar, escolha um tempo maior que as paradas.), **Parado depois de**, **Usar esta imagem como área vazia**. Sem câmera, a foto só serve para desenhar a linha e a área. Ligue uma câmera para ver o bloco funcionando.
- Para analisar só uma parte, arraste sobre a imagem. **Imagem inteira** desfaz.
- Preparar: **Adicionar ajuste** inclui um ajuste; são feitos de cima para baixo, até 20, e a foto original não muda. Ajustes:
  - **Uniformizar a luz**: Tira sombras e um lado mais claro que o outro.
  - **Brilho e contraste**: Para foto escura, apagada ou clara demais.
  - **Remover ou manter cores**: Tira o fundo preto, por exemplo, ou deixa só as peças vermelhas.
  - **Tons de cinza**: Tira a cor. Usar um canal só pode destacar uma impressão ou mancha.
  - **Só preto e branco**: Separa o claro do escuro, sem meio-termo.
  - **Tirar o ruído**: Alisa o granulado da foto com pouca luz, sem perder as bordas.
  - **Aumentar a nitidez**: Reforça as bordas. Não conserta foto fora de foco.
  - **Limpar pontinhos e falhas**: Some com pontinhos claros ou fecha pequenas falhas escuras.
  - **Inverter**: O claro vira escuro e o escuro vira claro, como um negativo.
  - **Recortar**: Fica só com uma parte da foto.
  - **Girar**: Para câmera instalada de lado ou de cabeça para baixo.
  - **Endireitar o pneu**: Transforma a lateral curva em uma faixa reta, para ler o texto. Tem **Marcar o pneu**, **Borda de fora**, **Borda de dentro** e **Centro do pneu** (**Achar sozinho** ou **Sempre aqui**).
  - **Alinhar a peça**: Acha a peça e a põe de volta no lugar e sem giro, antes de inspecionar. **Marcar a peça**: Com a peça na posição certa, marque ela ou um detalhe que nunca muda, como um logotipo ou um canto. Um detalhe maior alinha melhor. **Girada até, para cada lado**, **Semelhança mínima**. Se a peça não aparecer, a inspeção reprova. Não corrige mudança de distância. Deixe a área da inspeção dentro da peça: o fundo gira junto com a correção.
- Campos dos ajustes: **Uniformizar a luz** tem **Força** e **Tamanho das sombras**. **Remover ou manter cores** tem **Remover** ou **Manter só elas**, **Pegar na imagem**, **Variação de cor aceita** e **Preencher com**: com branco, escolha o fundo claro no **Inspecionar imagem**; com preto, o escuro. **Só preto e branco** tem **Automático** ou **Manual** (com **Vira branco acima de**) e **Trocar preto por branco**. **Recortar** usa **Desenhar na imagem**. Em cada ajuste há **Desligar**, **Subir**, **Descer** e **Remover**; **Antes** e **Depois** comparam o resultado.
- Depois de recortar ou girar, refaça posições, áreas e calibração dos blocos seguintes. Ligue a saída `image` de **Preparar imagem** na entrada `image` do próximo bloco.
- Para medir em milímetros: em **Contar e medir objetos**, clique num objeto de tamanho conhecido, digite a medida real e clique em **Calibrar**; em **Medir largura, ângulo ou diâmetro**, use **Medida real (mm)**. Só vale com a câmera fixa e os objetos sempre à mesma distância.

### Operações do bloco Manipular texto

Uma operação por bloco. Posições começam em 0; negativas contam do fim. Listas são arrays JSON.

| Grupo | Operação | Entradas | Saídas |
|---|---|---|---|
| Concatenação | Concatenar (+, Concat) | `a`, `b` | `text` |
| Concatenação | Juntar lista (Join) | `list`, `separator` | `text` |
| Extração | Trecho (Substring) | `text`, `start`, `length` | `text` |
| Extração | Caractere na posição ([ ]) | `text`, `index` | `text` |
| Extração | Posição do texto (IndexOf) | `text`, `search` | `position`, `found` |
| Extração | Tamanho (Length) | `text` | `length` |
| Pesquisa | Contém (Contains) | `text`, `search` | `result` |
| Pesquisa | Começa com (StartsWith) | `text`, `search` | `result` |
| Pesquisa | Termina com (EndsWith) | `text`, `search` | `result` |
| Substituição | Substituir (Replace) | `text`, `search`, `replacement` | `text` |
| Espaços | Tirar espaços das pontas (Trim) | `text` | `text` |
| Espaços | Tirar espaços do início (TrimStart) | `text` | `text` |
| Espaços | Tirar espaços do fim (TrimEnd) | `text` | `text` |
| Conversão | Maiúsculas (ToUpper) | `text` | `text` |
| Conversão | Minúsculas (ToLower) | `text` | `text` |
| Conversão | Primeira Letra Maiúscula | `text` | `text` |
| Divisão | Dividir (Split) | `text`, `separator`, `index` | `list`, `quantity`, `item` |
| Comparação | Igual (Equals) | `a`, `b` | `result` |
| Comparação | Ordem alfabética (Compare) | `a`, `b` | `result` |
| Formatação | Formatar valor (ToString) | `value`, `format` | `text` |
| Formatação | Modelo com valores (Format) | `a`, `b` | `text` |
| Validação | Vazio (IsNullOrEmpty) | `value` | `result` |
| Validação | Vazio ou só espaços (IsNullOrWhiteSpace) | `value` | `result` |
| Preenchimento | Completar à esquerda (PadLeft) | `text`, `length`, `character` | `text` |
| Preenchimento | Completar à direita (PadRight) | `text`, `length`, `character` | `text` |
| Avançado (Regex) | Regex: confere (IsMatch) | `text`, `pattern` | `result` |
| Avançado (Regex) | Regex: primeira ocorrência (Match) | `text`, `pattern` | `text`, `found`, `position`, `groups` |
| Avançado (Regex) | Regex: todas as ocorrências (Matches) | `text`, `pattern` | `list`, `quantity` |
| Avançado (Regex) | Regex: substituir (Replace) | `text`, `pattern`, `replacement` | `text`, `quantity` |
| Avançado (Regex) | Regex: dividir (Split) | `text`, `pattern` | `list`, `quantity` |

Formatos aceitos em Formatar valor e Modelo com valores: `0.00`, `N2` (milhar), `P0` (%), `D5` (zeros à esquerda), `X4` (hexadecimal), `dd/MM/yyyy HH:mm`. Opção "vírgula decimal (1.234,56)" para o padrão brasileiro.

### Operações do bloco Manipular lista

Uma operação por bloco, sobre uma lista guardada numa variável JSON ou recebida na entrada `list`. Posições começam em 0; negativas contam do fim (-1 = último).

| Grupo | Operação | Entradas | Saídas |
|---|---|---|---|
| Adicionar | Adicionar item | `item` | `list`, `quantity` |
| Adicionar | Inserir na posição | `item`, `index` | `list`, `quantity` |
| Remover | Remover o primeiro | nenhuma | `item`, `index`, `found`, `list`, `quantity` |
| Remover | Remover o último | nenhuma | `item`, `index`, `found`, `list`, `quantity` |
| Remover | Remover pela posição | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Remover | Remover pelo valor | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Remover | Remover todos | nenhuma | `list`, `quantity` |
| Alterar | Alterar item | `search`, `item` | `item`, `index`, `found`, `list`, `quantity` |
| Ler | Ler pela posição | `index` | `item`, `index`, `found`, `list`, `quantity` |
| Ler | Achar pelo valor | `search` | `item`, `index`, `found`, `list`, `quantity` |
| Ler | Contar itens | nenhuma | `list`, `quantity` |

- Com a **Variável da lista (JSON)** escolhida, o bloco lê e grava a variável sozinho: não use Ler variável e Escrever variável junto. Duas automações podem mudar a mesma lista sem uma perder o que a outra fez.
- Crie a variável com o tipo JSON e o valor inicial `[]`. A variável não pode estar ligada a um dispositivo.
- `item` aceita texto, número ou um objeto JSON, como o que sai de **Montar JSON**. Nas operações de remover, ler e achar, a saída `item` traz o item inteiro: ligue em **Ler JSON** para pegar um campo.
- **Campo a comparar (vazio = o item inteiro)**: para achar, alterar ou remover um objeto por um campo dele, como `id`.
- **Campo com a lista (vazio = o valor inteiro)**: quando a lista está dentro de um objeto, como `records`.
- Não achar o item não é erro: `found` sai falso, `index` sai -1 e `ok` sai verdadeiro.
- Limite de 10.000 itens. Com **Máximo de itens (cheia, sai o mais antigo)**, a lista cheia descarta o mais antigo.
- Fila de produtos (primeiro a entrar, primeiro a sair): **Adicionar item** no sensor de entrada e **Remover o primeiro** no sensor de saída.

## 9. Blocos de código (C#)

Só um **owner** cria. A biblioteca abre de dentro do editor de uma automação:

1. **Projetos** › abra um projeto › abra um trigger.
2. Na paleta, aba **Blocos**, clique no ícone **Novo bloco de código (C#)**, ao lado da busca. Ele abre a janela **Blocos de código**.
3. Preencha os campos abaixo, escreva o código e clique em **Salvar**.
4. O bloco passa a aparecer na paleta, em **Blocos › Código C#**. Arraste para o desenho.

Na lista da esquerda dessa janela ficam os ícones **Importar blocos**, **Exportar blocos** e **Novo bloco**.

#### Janela "Blocos de código"

- No alto: **Importar blocos**, **Exportar blocos** e **Novo bloco**.
- **Nome** (Ex.: Média móvel), **Tempo máximo (ms)** (padrão: `5000`) e **Descrição** (opcional: aparece no painel da automação).
- **Entradas**: em cada linha, nome, tipo (número, inteiro, booleano, texto, JSON ou qualquer) e **padrão** (valor usado quando a entrada não está ligada). **+ Entrada** acrescenta e **Remover** tira.
- **Saídas**: nome e tipo. **+ Saída** acrescenta.
- No meio fica o código. **Recursos** mostra o que está disponível para o código.
- **Compilar** mostra os erros com a linha. **Executar** roda com os valores de teste digitados para cada entrada. **Salvar** grava na biblioteca.

Atenção: o código roda dentro do serviço, com as permissões dele. Não há isolamento. Oriente a pessoa a só importar código que leu e entendeu.

### Portas

| Tipo da porta | Tipo no C# | Valor sem ligação e sem padrão |
|---|---|---|
| `number` | `double` | 0 |
| `integer` | `long` | 0 |
| `boolean` | `bool` | `false` |
| `text` | `string` | texto vazio |
| `json` | `JsonNode?` | `null` |
| `any` | `object?` | `null` |

- Até 32 entradas e 32 saídas. Nome: letras, números e `_`, sem começar com número, até 64 caracteres, sem repetir entre entradas e saídas.
- Nomes proibidos: `trigger`, `ok`, `error`, palavras reservadas do C#, `Token`, `State`, `Now`, `Log`, `LogWarning`, `LogError`, `Fail`, `ReadVariable`, `WriteVariableAsync`, `BlockName` e os que começam com `__`.
- Todo bloco já tem a entrada `trigger` e as saídas `ok` e `error`.

### Código

Escreva só o **corpo de um método assíncrono**. Não declare classe, namespace nem `Main`.

- As entradas já são variáveis com o nome e o tipo da porta.
- As saídas já existem: basta atribuir. **Saída que não recebeu valor não sai**, e o que depende dela não executa. É assim que se faz uma saída de evento.
- `return;` sai antes. `await` é permitido. Funções locais também.
- `using` extra pode ir no topo. Já incluídos: System, System.Linq, System.Text, System.Text.Json, System.Text.Json.Nodes, System.Text.RegularExpressions, System.Globalization, System.Threading.Tasks e coleções genéricas.

| Recurso | Uso |
|---|---|
| `Log("texto")`, `LogWarning(...)`, `LogError(...)` | Escreve no Registro do projeto |
| `State["chave"]` | Guarda valores entre execuções deste bloco, em memória. É um dicionário de `object?` |
| `Fail("mensagem")` | Encerra com erro e sai por `error` |
| `ReadVariable("Nome")` | Lê uma variável local (devolve `object?`) |
| `await WriteVariableAsync("Nome", valor)` | Escreve numa variável. Se ela estiver ligada a uma tag, escreve no CLP |
| `Now` | Data e hora do serviço |
| `Token` | Cancelado ao esgotar o tempo. Passe para chamadas assíncronas |

- Tempo máximo: 10 ms a 10 min, padrão 5 s. Use `await Task.Delay(ms, Token)`, nunca `Thread.Sleep`.
- O editor compila enquanto se digita e só salva o que compila. **Testar** executa sem salvar, mas escritas em variáveis acontecem de verdade.
- Um bloco C# não acessa tags direto: ligue um Ler tag na entrada, ou use uma variável ligada à tag.

Exemplo, média móvel. Entradas: `valor` (number), `tamanho` (integer, padrão 10). Saída: `media` (number).

```csharp
var fila = State.TryGetValue("fila", out var v) && v is Queue<double> q ? q : new Queue<double>();
fila.Enqueue(valor);
while (fila.Count > Math.Max(1, tamanho)) fila.Dequeue();
State["fila"] = fila;
media = Math.Round(fila.Average(), 3);
```

Exemplo, borda de subida com saída de evento. Entrada: `sinal` (boolean). Saídas: `subiu` (boolean) e `total` (integer).

```csharp
var antes = State.TryGetValue("antes", out var a) && a is true;
var n = State.TryGetValue("n", out var c) && c is long x ? x : 0L;
if (sinal && !antes) { n++; subiu = true; }   // "subiu" só sai na borda
State["antes"] = sinal;
State["n"] = n;
total = n;
```

Exemplo, linhas para uma tabela da IHM. Saída: `rows` (json).

```csharp
rows = new JsonArray(
    new JsonObject { ["turno"] = "A", ["total"] = 640 },
    new JsonObject { ["turno"] = "B", ["total"] = 590 });
```

### Arquivo .dhblocks

Um owner pode importar blocos prontos: na janela **Blocos de código** (caminho acima), ícone **Importar blocos**. É um texto JSON, UTF-8, com extensão `.dhblocks`. Se a pessoa pedir um bloco C#, ofereça este arquivo: evita digitar as portas à mão.

```json
{
  "format": "datahawk-code-blocks",
  "version": 1,
  "blocks": [
    {
      "name": "Média móvel",
      "description": "Média das últimas leituras",
      "timeoutMs": 5000,
      "inputs": [
        { "name": "valor", "type": "number", "description": "Leitura atual" },
        { "name": "tamanho", "type": "integer", "default": "10", "description": "Quantidade de leituras" }
      ],
      "outputs": [
        { "name": "media", "type": "number", "description": "Média calculada" }
      ],
      "code": "var fila = State.TryGetValue(\"fila\", out var v) && v is Queue<double> q ? q : new Queue<double>();\nfila.Enqueue(valor);\nwhile (fila.Count > Math.Max(1, tamanho)) fila.Dequeue();\nState[\"fila\"] = fila;\nmedia = Math.Round(fila.Average(), 3);\n"
    }
  ]
}
```

- `format` e `version` são exatamente esses. Até 200 blocos por arquivo, 25 MB.
- `default` é sempre texto, com ponto decimal: `"0.05"`, `"false"`.
- No `code`, quebra de linha é `\n`, aspas são `\"` e barra invertida é `\\`.
- Se a pessoa não é owner, ela precisa pedir a quem é.
- Não existe um arquivo de texto que a IA possa escrever para importar uma automação inteira. Projetos são exportados e importados pelo próprio DataHawk (`.dhproject`). Para automações, descreva a montagem.

## 10. IHM: telas de operação

### Como criar

1. **Projetos** › **Novo projeto** › tipo **IHM**. Informe a **Resolução do painel** (de 320 x 240 a 7680 x 4320). O tipo do projeto não muda depois.
2. O editor tem três abas à esquerda: **Elementos**, **Telas** e **Dados**. As opções do elemento selecionado ficam à direita.
3. Arraste um elemento para a tela e escolha em **Valor de** a origem: **Tag**, **Variável local**, **Dados desta IHM** ou **Campo do item** (dentro de um layout de lista).
4. **Salvar** guarda o rascunho. **Publicar** manda para os painéis. Mudança salva e não publicada não aparece para o operador.
5. **Abrir painel** mostra a IHM no navegador.

A tag usada numa tela precisa estar monitorada. Um valor sem comunicação aparece apagado, com aviso amarelo.

### Telas e navegação

- A tela **principal** é onde o painel abre. As outras ficam em árvore dentro dela.
- Uma tela pode ser **comum**: aparece atrás de todas as outras. Use para cabeçalho e menu.
- Abrir uma tela cobre a atual; **Voltar** retorna à anterior; **Ir para a tela principal** fecha todas.

### Painel de opções dos elementos

Com um elemento selecionado, o painel da direita mostra a origem do valor, as opções, o comando, as regras e a posição. As opções dos outros elementos estão na lista "Elementos", no fim desta seção. O nome em negrito no começo de cada linha é o grupo do painel.

- Onde a origem é escolhida (**Valor de**, **Linhas de**, **Escreve em**, **Mostrar o estado de**, **Quando**), escolher **Tag** mostra o botão **Escolher tag…**; escolher **Variável local** ou **Dados desta IHM** mostra a lista delas.
- No Seletor, cada opção tem **Valor**, **Texto** e cor. Na Tendência e no Gráfico de colunas, cada série tem **Valor de**, **Texto**, **Unidade** e cor. O botão **Adicionar** cria mais uma.
- **Sem cor** deixa a cor transparente. As setas **Mover para cima** e **Mover para baixo** mudam a ordem.

#### Regras e posição (iguais em todos os elementos)

O botão **Adicionar regra** cria uma regra. A cor, o texto ou a visibilidade mudam enquanto a condição for verdadeira.

- **Regras**: **Quando** (opções: A mesma do elemento | Tag | Variável local | Dados desta IHM; padrão: A mesma do elemento); **Condição** (opções: > maior que | ≥ maior ou igual | < menor que | ≤ menor ou igual | = igual a | ≠ diferente de | ∈ entre (faixa) | ∉ fora da faixa | = 1 verdadeiro (≠ 0) | = 0 falso (= 0) | ⊃ contém o texto; padrão: > maior que); **Valor** (padrão: `0`); **Mudar** (opções: a cor | o fundo | o texto | se aparece | se pisca | Habilitado; padrão: a cor); cor (`#RRGGBB`) (padrão: `#EF4444`)
- **Posição e tamanho**: **X**, **Y**, **W**, **H**
- Com **Condição** = ∈ entre (faixa) ou ∉ fora da faixa: aparece **Limite superior**
- Com **Condição** = "= 1 verdadeiro (≠ 0)" ou "= 0 falso (= 0)": some **Valor**
- Com **Mudar** = o texto: aparece **Texto**; some a cor
- Com **Mudar** = se aparece ou se pisca ou Habilitado: aparece **Valor** (opções: Sim | Não; padrão: Sim); some a cor

#### Painel do elemento "Valor"

- **Nome** (padrão: `valor1`); **Valor de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum)
- **Aparência**: **Unidade**; **Casas decimais**; **Tamanho do texto** (padrão: `28`); **Cor** (padrão: `#E6E8EB`); **Alinhamento do texto** (opções: Esquerda | Centro | Direita; padrão: Centro); **Negrito** (caixa, vem marcada); **Fundo** (padrão: `#1C2129`); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)

#### Painel do elemento "Botão"

- **Eventos › Clicar**: **Ação** (opções: Escrever um valor | Inverter (liga/desliga) | Só enquanto pressionado | Pulso | Somar ao valor atual | Disparar uma automação | Abrir uma caixa de diálogo; padrão: Escrever um valor); **Escreve em** (opções: Tag | Variável local); **Valor a escrever** (padrão: `1`); **Pergunta antes de enviar (opcional)** (Ex.: Ligar a linha?); **Pedir usuário e senha antes** (opções: Não | + Usuário e senha; padrão: Não)
- Com **Ação** = Inverter (liga/desliga): aparece **Valor para ligar** (ex.: `1`); **Valor para desligar** (ex.: `0`); some **Valor a escrever**
- Com **Ação** = Só enquanto pressionado: aparece **Valor ao pressionar** (ex.: `1`); **Valor ao soltar** (ex.: `0`); some **Valor a escrever**, **Pergunta antes de enviar (opcional)**, **Pedir usuário e senha antes**
- Com **Ação** = Pulso: aparece **Valor do pulso** (ex.: `1`); **Valor depois** (ex.: `0`); **Tempo do pulso (ms)** (ex.: `500`); some **Valor a escrever**
- Com **Ação** = Somar ao valor atual: aparece **Valor a somar (negativo diminui)** (padrão: `1`); **Mínimo**; **Máximo**; some **Valor a escrever**
- Com **Ação** = Disparar uma automação: aparece **Automação** (lista: escolha um item); **Valor enviado para a automação (opcional)**; some **Escreve em**, **Valor a escrever**
- Com **Ação** = Abrir uma caixa de diálogo: aparece **Caixa de diálogo** (opções: + Mensagem | + Teclado numérico | + Teclado completo | + Usuário e senha); some **Escreve em**, **Valor a escrever**, **Pergunta antes de enviar (opcional)**, **Pedir usuário e senha antes**
- **Nome** (padrão: `botao1`); **Mostrar o estado de** (opções: A mesma do comando | Tag | Variável local | Dados desta IHM; padrão: A mesma do comando)
- **Aparência**: **Texto** (padrão: `Botão`); **Texto ligado**; **Tamanho do texto** (padrão: `20`); **Cor** (padrão: `#FFFFFF`); **Negrito** (caixa, vem marcada); **Fundo** (padrão: `#2563EB`); **Cor ligado** (padrão: `#15803D`); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `10`)

#### Painel do elemento "Chave"

- **Nome** (padrão: `chave1`)
- **Comando**: **Ação** (opções: Ligar e desligar | Disparar uma automação; padrão: Ligar e desligar); **Escreve em** (opções: Tag | Variável local); **Valor para ligar** (padrão: `1`); **Valor para desligar** (padrão: `0`); **Pergunta antes de enviar (opcional)** (Ex.: Ligar a linha?); **Pedir usuário e senha antes** (opções: Não | + Usuário e senha; padrão: Não); **Mostrar o estado de** (opções: A mesma do comando | Tag | Variável local | Dados desta IHM; padrão: A mesma do comando)
- **Aparência**: **Texto** (padrão: `Chave`); **Tamanho do texto** (padrão: `18`); **Cor** (padrão: `#E6E8EB`); **Cor ligado** (padrão: `#22C55E`); **Cor desligado** (padrão: `#4B5563`); **Fundo** (padrão: sem cor); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)
- Com **Ação** = Disparar uma automação: aparece **Automação** (lista: escolha um item); some **Escreve em**, **Valor para ligar**, **Valor para desligar**

#### Painel do elemento "Seletor"

- **Nome** (padrão: `seletor1`)
- **Comando**: **Ação** (opções: Escrever a opção escolhida | Disparar uma automação; padrão: Escrever a opção escolhida); **Escreve em** (opções: Tag | Variável local); **Pergunta antes de enviar (opcional)** (Ex.: Ligar a linha?); **Pedir usuário e senha antes** (opções: Não | + Usuário e senha; padrão: Não); **Mostrar o estado de** (opções: A mesma do comando | Tag | Variável local | Dados desta IHM; padrão: A mesma do comando)
- **Opções**: **Valor** (padrão: `1`); **Texto** (padrão: `Opção 1`); cor (`#RRGGBB`)
- **Aparência**: **Orientação** (opções: Horizontal | Vertical; padrão: Horizontal); **Tamanho do texto** (padrão: `16`); **Cor da tela aberta** (padrão: `#2563EB`); **Cantos arredondados** (padrão: `8`)
- Com **Ação** = Disparar uma automação: aparece **Automação** (lista: escolha um item); some **Escreve em**

#### Painel do elemento "Campo numérico"

- **Nome** (padrão: `campoNumerico1`)
- **Comando**: **Ação** (opções: Escrever o valor informado | Disparar uma automação; padrão: Escrever o valor informado); **Escreve em** (opções: Tag | Variável local); **Mínimo**; **Máximo**; **Pergunta antes de enviar (opcional)** (Ex.: Ligar a linha?); **Pedir usuário e senha antes** (opções: Não | + Usuário e senha; padrão: Não); **Mostrar o estado de** (opções: A mesma do comando | Tag | Variável local | Dados desta IHM; padrão: A mesma do comando)
- **Aparência**: **Título**; **Unidade**; **Casas decimais**; **Tamanho do texto** (padrão: `20`); **Cor** (padrão: `#E6E8EB`); **Fundo** (padrão: `#0B0D10`); **Borda** (padrão: `#4B5563`); **Cantos arredondados** (padrão: `8`)
- Com **Ação** = Disparar uma automação: aparece **Automação** (lista: escolha um item); some **Escreve em**

#### Painel do elemento "Ícone"

- **Nome** (padrão: `icone1`); **Valor de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum)
- **Automações (vale a primeira que atender)**: **Valor de** (opções: A mesma do elemento | Tag | Variável local | Dados desta IHM; padrão: A mesma do elemento); **Condição** (opções: > maior que | ≥ maior ou igual | < menor que | ≤ menor ou igual | = igual a | ≠ diferente de | ∈ entre (faixa) | ∉ fora da faixa | = 1 verdadeiro (≠ 0) | = 0 falso (= 0) | ⊃ contém o texto; padrão: = 1 verdadeiro (≠ 0)); **Efeito** (opções: Cor fixa | Piscar entre cores | Girar; padrão: Cor fixa); **Cor** (padrão: `#22C55E`)
- **Aparência**: **Título**; **Cor** (padrão: `#E6E8EB`); **Rotação (graus)** (padrão: `0`); **Fundo** (padrão: sem cor); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)
- Com **Efeito** = Piscar entre cores: aparece **1ª cor** (padrão: `#22c55e`); **2ª cor** (padrão: `#10141a`); **3ª cor (opcional)** (padrão: `#10141a`); **Velocidade** (opções: Lenta | Normal | Rápida; padrão: Normal)

#### Painel do elemento "Tendência"

- **Nome** (padrão: `tendencia1`)
- **Valores**: **Valor de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum); **Texto**; **Unidade**; cor (`#RRGGBB`)
- **Aparência**: **Título**; **Período mostrado (segundos)** (padrão: `120`); **Mínimo**; **Máximo**; **Unidade**; **Casas decimais**; **Mostrar legenda** (caixa, vem marcada); **Fundo** (padrão: `#1C2129`); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)

#### Painel do elemento "Gráfico de colunas"

- **Nome** (padrão: `graficoDeColunas1`); **Linhas de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum)
- **Valores**: **Valor de** (opções: A mesma do elemento | Tag | Variável local | Dados desta IHM; padrão: A mesma do elemento); **Texto**; **Unidade**; cor (`#RRGGBB`)
- **Aparência**: **Título**; **Unidade**; **Casas decimais**; **Mínimo**; **Máximo**; **Coluna do nome**; **Coluna do valor**; **Mostrar o valor** (caixa, vem marcada); **Fundo** (padrão: `#1C2129`); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)

#### Painel do elemento "Tabela"

- **Nome** (padrão: `tabela1`); **Linhas de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum)
- **Aparência**: **Título**; **Colunas (vazio = todas)** (ex.: `name:Name, total:Total`); **Tamanho do texto** (padrão: `14`); **Casas decimais**; **Cor** (padrão: `#E6E8EB`); **Linhas alternadas** (caixa, vem marcada); **Máximo de itens** (padrão: `100`); **Mostrar em páginas** (caixa, vem desmarcada); **Fundo** (padrão: `#1C2129`); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)
- Com **Mostrar em páginas** = marcada: aparece **Itens por página** (padrão: `10`); **Altura dos botões de página (px)** (padrão: `44`)

#### Painel do elemento "Lista com layout próprio"

- **Eventos › Ao tocar no item**: **Ação** (opções: Nenhum | Disparar uma automação | Escrever um valor | Abrir uma caixa de diálogo; padrão: Nenhum)
- Com **Ação** = Disparar uma automação: aparece **Automação** (lista: escolha um item); **Valor enviado para a automação (opcional)** (ex.: `{id}`); **Pergunta antes de enviar (opcional)** (Ex.: Ligar a linha?); **Pedir usuário e senha antes** (opções: Não | + Usuário e senha; padrão: Não)
- Com **Ação** = Escrever um valor: aparece **Escreve em** (opções: Tag | Variável local); **Valor a escrever** (padrão: `1`); **Pergunta antes de enviar (opcional)** (Ex.: Ligar a linha?); **Pedir usuário e senha antes** (opções: Não | + Usuário e senha; padrão: Não)
- Com **Ação** = Abrir uma caixa de diálogo: aparece **Caixa de diálogo** (opções: + Mensagem | + Teclado numérico | + Teclado completo | + Usuário e senha)
- **Nome** (padrão: `listaComLayoutProprio1`); **Linhas de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum)
- **Aparência**: **Título**; **Layout do item** (lista: escolha um item); **Campo que identifica o item**; **Orientação** (opções: Vertical | Horizontal; padrão: Vertical); **Itens lado a lado** (padrão: `1`); **Ajustar os itens ao tamanho da lista** (caixa, vem marcada); **Espaço entre os itens** (padrão: `8`); **Máximo de itens** (padrão: `200`); **Mostrar em páginas** (caixa, vem desmarcada); **Texto com a lista vazia** (padrão: `Nenhuma linha`); **Fundo** (padrão: sem cor); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)
- Com **Mostrar em páginas** = marcada: aparece **Itens por página** (padrão: `10`); **Altura dos botões de página (px)** (padrão: `44`)

#### Painel do elemento "Botão de navegação"

- **Nome** (padrão: `botaoDeNavegacao1`)
- **Aparência**: **Texto** (padrão: `Botão de navegação`); **Ação** (opções: Abrir uma tela | Abrir uma tela como janela | Voltar | Ir para a tela principal | Fechar a janela; padrão: Abrir uma tela); **Tela** (lista: escolha um item); **Tamanho do texto** (padrão: `18`); **Cor** (padrão: `#0B0D10`); **Negrito** (caixa, vem marcada); **Fundo** (padrão: `#FACC15`); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)

#### Painel da tela (nada selecionado)

- **Nome** (padrão: `Início`)
- **Fundo** (padrão: `#10141a`)
- **Tela principal (o painel abre nela)** (caixa, vem marcada)
- **Tela comum, atrás de todas as outras** (caixa, vem desmarcada)
- **Largura** (padrão: `1920`)
- **Altura** (padrão: `1080`)
- Botões: **Propriedades**, **Eventos**, **Sem cor**, **DataHawk**, **Metálico**, **Linhas**

### Regras

Na área **Regras** de um elemento: quando a condição vale, muda a cor, o fundo, o texto, se aparece, se pisca ou, num comando, se está **Habilitado**. Se várias valem, a última da lista vence. No elemento **Ícone**, as **Automações** funcionam ao contrário: vale a **primeira** que atender. Coloque a falha antes da marcha.

### Símbolos industriais, esteiras e rastreamento

Os grupos **Símbolos industriais** (bomba, motor, válvula, robô, tubos...) e **Esteiras e transporte** (esteiras, desviador, elevador, AGV...) têm três visuais: **DataHawk** (padrão), **Metálico** e **Linhas**. O **Visual** da IHM inteira fica no painel da tela, com nada selecionado; cada símbolo pode ter o seu. Uma IHM feita antes da 1.0.24 aparece com o visual DataHawk depois da atualização.

O elemento **Rastreamento** mostra produtos andando numa esteira. **Onde está cada produto** define de onde vem a posição:

- **Pela posição medida**: uma lista com um campo de posição, uma tag só com a posição ou uma tag por produto. O mínimo e o máximo dizem o trecho que a esteira mostra.
- **Em fila, na ordem da lista**: a primeira linha é o produto mais perto da saída; quando ela sai da lista, os outros avançam.
- **Por sensores ao longo da esteira**: uma tag por sensor, na ordem do movimento. Entre dois sensores a posição é estimada, e o produto fica meio transparente. Um código no lugar de ligado/desligado identifica o produto.

Para seguir o produto por várias esteiras, ligue a mesma lista em cada uma, com a faixa de cada uma (0 a 100, 100 a 126). A cor vem de um campo da lista, com uma cor (`#22C55E`) ou um estado traduzido em **Cor de cada estado** (`OK=#22C55E, NOK=#EF4444`). O formato do produto pode ser um ícone ou uma imagem de até 1,4 MB, igual para todos os produtos daquele elemento. O evento **Clicar numa linha** leva o produto tocado para a automação. Sem leitura, os produtos somem.

Peças encostadas ganham sozinhas uma emenda, como flange nos tubos ou placa nas esteiras. No editor, esteiras, tubos e peças que se montam grudam na ponta mais próxima ao mover, esticar ou soltar da paleta. Segure **Alt** para mover livre; com a grade desligada, nada gruda. Não há nada para ligar nem configurar.

#### Painel do elemento "Rastreamento"

- **Nome** (padrão: `rastreamento1`); **Linhas de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum)
- **Produtos com tag própria**: **Valor de** (opções: A mesma do elemento | Tag | Variável local | Dados desta IHM; padrão: A mesma do elemento); **Texto**; **Unidade**; cor (`#RRGGBB`)
- **Aparência**: **Título**; **Onde está cada produto** (opções: Pela posição medida | Em fila, na ordem da lista | Por sensores ao longo da esteira; padrão: Pela posição medida); **Mínimo** (padrão: `0`); **Máximo** (padrão: `100`); **Campo da posição** (padrão: `position`); **Campo que identifica o item** (padrão: `id`); **Coluna do nome** (padrão: `id`); **Campo da cor ou do estado** (padrão: `status`); **Cor de cada estado** (padrão: `OK=#22C55E, NOK=#EF4444`); **Tempo do movimento (ms, vazio = automático)**; **Trajeto** (opções: Reta | Curva de 90°; padrão: Reta); **Vista** (opções: De lado | De cima; padrão: De cima); **Sentido** (opções: Direita | Esquerda; padrão: Direita); **Giro** (opções: 0° | 90° | 180° | 270°; padrão: 0°); **Mostrar a esteira** (caixa, vem marcada); **Cor** (padrão: `#22C55E`); **Formato** (opções: Caixa | Palete | Fardo ou saco | Pneu | Tambor | Garrafa | Ícone | Imagem; padrão: Caixa); **Tamanho do produto** (padrão: `56`); **Cor do produto** (padrão: `#C08A52`); **Máximo de itens** (padrão: `100`)
- Com **Onde está cada produto** = Em fila, na ordem da lista: aparece **Lugares na esteira** (padrão: `6`); some **Mínimo**, **Máximo**, **Campo da posição**
- Com **Onde está cada produto** = Por sensores ao longo da esteira: aparece **Retirar se não chegar ao próximo sensor (segundos)** (padrão: `10`); some **Linhas de**, **Mínimo**, **Máximo**, **Campo da posição**, **Campo que identifica o item**, **Coluna do nome**, **Campo da cor ou do estado**, **Cor de cada estado**, **Máximo de itens**
- Com **Trajeto** = Curva de 90°: aparece **Largura da esteira** (padrão: `80`); some **Vista**
- Com **Mostrar a esteira** = desmarcada: some **Cor**
- Com **Formato** = Imagem: aparece **Imagem** (arquivo)

#### Painel do elemento "Motor" (os outros símbolos são parecidos)

- **Nome** (padrão: `motor1`); **Valor de** (opções: Nenhum | Tag | Variável local | Dados desta IHM; padrão: Nenhum)
- **Aparência**: **Título**; **Cor ligado** (padrão: `#22C55E`); **Cor desligado** (padrão: `#4B5563`); **Giro** (opções: 0° | 90° | 180° | 270°; padrão: 0°); **Espelhar** (caixa, vem desmarcada)

### Câmera na tela

O elemento **Câmera** mostra ao vivo uma câmera já cadastrada em Dispositivos. Opções: a câmera, o título, o ajuste, o fundo, a borda e **Máximo de imagens por segundo (vazio = todas)**. Quem está na frente do painel vê a câmera sem fazer login: publicar a IHM libera só as câmeras que estão nas telas dela. Sem imagem nova por 3 segundos, a última fica apagada, com o motivo por cima.

- **Nome** (padrão: `camera1`); **Câmera** (lista: escolha um item)
- **Aparência**: **Título**; **Ajuste** (opções: Imagem inteira | Preencher, cortando | Esticar; padrão: Imagem inteira); **Máximo de imagens por segundo (vazio = todas)**; **Fundo** (padrão: `#0B0D10`); **Borda** (padrão: sem cor); **Cantos arredondados** (padrão: `8`)

### Ancoragem

Com um elemento selecionado, a aba **Propriedades** tem **Encaixe** e **Ancoragem**, como o Dock e o Anchor do Windows Forms. O encaixe cola o elemento na borda escolhida e ocupa o lado inteiro; **Preencher** usa o espaço que sobrar. Quem está mais atrás encaixa primeiro (**Enviar para trás**). A ancoragem não move o elemento: num monitor de outra proporção, o elemento ancorado mantém a distância até as bordas marcadas; com duas bordas opostas, ele estica. Sem âncora, acompanha o centro.

### Eventos

Com um elemento selecionado, a aba **Eventos** liga uma ação a cada evento: **Clicar**, **Duplo clique**, **Pressionar**, **Soltar** e **Valor alterado**. Cada elemento mostra só os eventos que tem. As ações são as mesmas dos comandos (seção abaixo).

- O comando do **Botão** e o do item de **Lista com layout próprio** também ficam na aba **Eventos**.
- O segundo clique de um duplo clique executa só **Duplo clique**; o primeiro executa também **Clicar**.
- **Valor alterado** acontece depois que o valor informado no painel é enviado. Mudança que vem do CLP não conta.
- Se a conexão cair com o dedo na tela, **Soltar** pode não acontecer. Para ligar algo só enquanto pressionado, use o botão com **Só enquanto pressionado**, que desliga sozinho.
- Outros eventos: **Manter pressionado**, **Mouse entrou**, **Mouse saiu**, **Ligou**, **Desligou**, **Começou a digitar**, **Terminou de digitar**, **Lista aberta**, **Lista fechada**, **Clicar numa linha** e **Duplo clique num item**. Os de linha existem em tabelas e listas, e `{campo}` no valor envia aquele campo da linha.
- Com nada selecionado, a mesma aba tem os eventos da tela: **Tela aberta**, **Tela veio para a frente**, **Tela saiu da frente** e **Tela fechada**.
- O **+** ao lado de um evento cria neste projeto um trigger **Sob demanda** com o nome do elemento e do evento (`botao1_Click`) e liga os dois. O **Nome** do elemento fica em **Propriedades**.
- O projeto de IHM tem a aba **Triggers**, com todos os tipos de trigger. Eles valem assim que são salvos; as telas, só depois de publicar.

### Dados

Aba **Dados** › **Novos dados**. Alimenta tabelas, listas, gráficos e valores:

| Tipo | O que é |
|---|---|
| Bloco C# | Um bloco da biblioteca. Para tabela, devolva um array de objetos numa saída `json` |
| Tabela | Uma tabela ou view do Banco local |
| Consulta | Um `SELECT` no Banco local, só leitura, até 10 s |
| Datasource | Procedure, tabela ou view mapeada em Datasources, até 200 linhas |

- **Atualizar a cada (segundos)**: padrão 5 s. Só roda com algum painel aberto.
- A procedure roda a cada intervalo: use só as que consultam. Para gravar, use um botão que dispara uma automação.
- Uma variável JSON com uma lista também serve como linhas.

#### Formulário "Novos dados"

Abrir: editor da IHM › aba **Dados** › **Novos dados**.

- Escolha: **Bloco C#** (padrão), **Tabela**, **Consulta**, **Datasource**
- **Nome** (obrigatório)
- **Bloco da biblioteca** (lista: escolha um item)
- **Atualizar a cada (segundos)** (padrão: `5`)
- Com **Tabela**: aparece **Tabela ou view** (lista: escolha um item); **Ordenar por** (opções: Nenhum); **Ordem** (opções: Crescente | Decrescente; padrão: Crescente); **Máximo de linhas** (padrão: `100`); some **Bloco da biblioteca**, **Abrir a biblioteca de código**
- Com **Consulta**: aparece **SQL (só leitura)** (ex.: `SELECT * FROM orders ORDER BY id DESC`); **Máximo de linhas** (padrão: `100`); some **Bloco da biblioteca**, **Abrir a biblioteca de código**
- Com **Datasource**: aparece **Datasource** (lista: escolha um item); **Procedure, tabela ou view mapeada** (lista: escolha um item); **Filtro (sem WHERE)** (ex.: `status = 1`); **Ordenar por** (ex.: `id DESC`); **Máximo de linhas** (padrão: `100`); some **Bloco da biblioteca**, **Abrir a biblioteca de código**
- Ao escolher um item em **Bloco da biblioteca**: aparece **um campo para cada entrada do bloco** (opções: Valor padrão | Valor fixo | Tag | Variável local; padrão: Valor padrão)
- Botões: **Abrir a biblioteca de código**, **Testar**, **Salvar**

### Comandos

Os elementos do grupo Comandos escrevem numa tag ou variável, ou disparam uma automação.

- **Escrever um valor**, **Inverter (liga/desliga)**, **Pulso** (50 ms a 60 s), **Somar ao valor atual**, **Escrever o valor informado** (com mínimo e máximo), **Escrever a opção escolhida**, **Ligar e desligar**.
- **Só enquanto pressionado**: liga ao apertar e desliga ao soltar. Se o painel fechar ou perder a rede, o DataHawk desliga em até cerca de 2 segundos. Não serve como função de segurança.
- **Disparar uma automação**: escolha um trigger do tipo **Sob demanda**. O bloco Gatilho recebe o valor, o painel, a tela, o elemento e o evento. Se a automação falhar, o painel mostra o erro. Apertar de novo com ela em execução é recusado.
- **Pergunta antes de enviar (opcional)**: pede confirmação ao operador.
- Bloquear na tela não basta: o que não pode acontecer precisa ser impedido no CLP.
- **Pedir usuário e senha antes**: escolha uma caixa de diálogo do tipo **Usuário e senha**. O servidor confere a senha junto com o comando e recusa o que vier sem ela. Não vale em **Só enquanto pressionado**.
- **Comandos** (no projeto) guarda o registro dos últimos 90 dias.

### Caixas de diálogo

Aba **Diálogos** do editor da IHM › **Nova caixa de diálogo**. Tipos: **Mensagem**, **Teclado numérico**, **Teclado completo**, **Usuário e senha**. As caixas são do projeto, e a mesma pode ser aberta por vários elementos. Valem depois de publicar.

- Para abrir: no comando de um botão ou na aba **Eventos**, escolha **Abrir uma caixa de diálogo**. Não vale em **Valor alterado**, **Ligou** e **Desligou**.
- **Mensagem**: ícone, título, texto e até 4 botões. Cada botão pode executar uma ação e abrir uma tela. Um botão sem ação só fecha a mensagem. `{value}` no título ou no texto mostra o valor ligado à caixa.
- Alerta que abre sozinho: na mensagem, **Abrir quando uma condição passar a valer**. Aparece em todos os painéis abertos desta IHM, em qualquer tela. Depois de fechada, só aparece de novo quando a condição deixar de valer e voltar. Para uma automação abrir uma mensagem, ela escreve numa variável e a condição olha essa variável. Não é um registro de alarmes: sem painel aberto, ninguém é avisado.
- **Usuário e senha**: **Quem pode entrar** (**Qualquer usuário do DataHawk**, **Só administradores** ou **Usuários escolhidos**). Usa os usuários do DataHawk. A senha é conferida no servidor, e o painel não fica com a sessão aberta: ela é pedida a cada vez. A automação recebe o nome em `user`. Pedir senha para abrir uma tela protege só aquele caminho: o que não pode ser feito sem senha precisa de **Pedir usuário e senha antes** no próprio comando.
- Campo numérico, campo de texto e leitor já abrem o próprio teclado: não precisam de uma caixa.

### Lista com layout próprio

Repete um desenho para cada linha dos dados.

1. Arraste **Lista com layout próprio** e escolha **Linhas de**.
2. **Novo layout** cria o desenho do item. Nele, use **Campo do item** ou `{campo}` nos textos.
3. Informe o **Campo que identifica o item** (exemplo: `id`).
4. Em **Ao tocar no item**, escreva um valor ou dispare uma automação. A automação recebe `item` (JSON, use Ler JSON) e `index` (começa em 0).

Não entram num layout de item: Lista com layout próprio, Lista de alarmes, Leitor de código, Câmera.

### Onde a IHM abre

- **Monitores do computador do DataHawk**: em Projetos, ícone de monitor (**Monitores**). Escolha a IHM de cada monitor, ou **Todos os monitores**, e salve. Ela abre sozinha, em tela cheia, sempre que o computador ligar. Com área de trabalho, configure a entrada automática do usuário no sistema.
- **Outro computador**: na mesma tela, **Usar monitores de outro computador** e **Baixar instalador**. O código vale 30 minutos e um uso.
- **Tablet ou outro aparelho com navegador**: **Painéis** › **Novo painel** gera um link. Abra uma vez no aparelho. O link dá acesso aos comandos: não compartilhe.
- **Com usuário**: quem entra com login vê a IHM; Admin comanda e Viewer só olha.

#### Janela "Monitores"

Abrir: **Projetos** › ícone **Monitores**.

- Botões: **Usar monitores de outro computador**, **Salvar**

#### Janela "Painéis"

Abrir: projeto de IHM › **Painéis** › **Novo painel**.

- **Nome** (Ex.: Painel da linha 1)
- **Começa na tela** (lista: escolha um item)
- Botões: **Usar monitores de outro computador**, **Cadastrar e gerar link**, **Salvar**

### Elementos

"Mostra" é o que o elemento recebe em **Valor de** ou **Linhas de** (nos comandos, o campo é **Mostrar o estado de**).

#### Básicos

- **Texto**. Opções: Texto; Tamanho do texto; Cor; Alinhamento do texto (Esquerda, Centro, Direita); Negrito; Fundo; Borda; Cantos arredondados.
- **Imagem**. Opções: Imagem; Ajuste (Imagem inteira, Preencher, cortando, Esticar); Fundo; Borda; Cantos arredondados.
- **Câmera**. Opções: Título; Ajuste (Imagem inteira, Preencher, cortando, Esticar); Máximo de imagens por segundo (vazio = todas); Fundo; Borda; Cantos arredondados.
- **Ícone**. Mostra: um valor. Itens: automações de cor e efeito. Opções: Ícone; Título; Cor; Espessura; Rotação (graus); Fundo; Borda; Cantos arredondados.
- **Data e hora**. Opções: Mostrar (Data e hora, Data, Hora); Mostrar segundos; Tamanho do texto; Cor; Alinhamento do texto (Esquerda, Centro, Direita); Negrito; Fundo; Borda; Cantos arredondados.
- **Painel**. Opções: Título; Tamanho do texto; Cor; Fundo; Borda; Cantos arredondados.
- **Retângulo**. Opções: Fundo; Borda; Cantos arredondados.
- **Elipse**. Opções: Fundo; Borda.
- **Linha**. Opções: Cor; Espessura; Tracejado.
- **Seta**. Opções: Cor; Espessura; Sentido (Direita, Esquerda, Para cima, Para baixo); Tracejado.

#### Valores

- **Valor**. Mostra: um valor. Opções: Unidade; Casas decimais; Tamanho do texto; Cor; Alinhamento do texto (Esquerda, Centro, Direita); Negrito; Fundo; Borda; Cantos arredondados.
- **Cartão de indicador**. Mostra: um valor. Opções: Título; Unidade; Casas decimais; Cor; Mostrar tendência recente; Período mostrado (segundos); Fundo; Borda; Cantos arredondados.
- **Display digital**. Mostra: um valor. Opções: Casas decimais; Unidade; Cor; Fundo; Borda; Cantos arredondados.
- **Balança**. Mostra: um valor. Itens: valores (um por série). Opções: Título; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de; Texto abaixo da faixa; Texto dentro da faixa; Texto acima da faixa; Fundo; Borda; Cantos arredondados.
- **Texto por estado**. Mostra: um valor. Itens: estados. Opções: Tamanho do texto; Cor; Negrito; Fundo; Borda; Cantos arredondados.

#### Indicadores

- **Lâmpada**. Mostra: um valor ligado/desligado. Opções: Título; Cor ligado; Cor desligado; Formato (Redonda, Quadrada).
- **Ligado/desligado**. Mostra: um valor ligado/desligado. Opções: Cor ligado; Cor desligado; Texto ligado; Texto desligado.
- **Torre de luzes**. Mostra: um valor. Itens: luzes. Opções: Título.
- **Barra de progresso**. Mostra: um valor. Opções: Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de; Mostrar o valor; Cantos arredondados.
- **Anel de progresso**. Mostra: um valor. Opções: Título; Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de; Espessura.
- **Nível vertical**. Mostra: um valor. Opções: Título; Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de; Mostrar o valor.

#### Medidores

- **Medidor semicircular**. Mostra: um valor. Opções: Título; Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de.
- **Mostrador de ponteiro**. Mostra: um valor. Opções: Título; Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de; Divisões da escala.
- **Termômetro**. Mostra: um valor. Opções: Título; Mínimo; Máximo; Unidade; Casas decimais; Cor; Mostrar o valor.
- **Escala com faixas**. Mostra: um valor. Opções: Título; Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de.

#### Gráficos

- **Tendência**. Itens: valores (um por série). Opções: Título; Período mostrado (segundos); Mínimo; Máximo; Unidade; Casas decimais; Mostrar legenda; Fundo; Borda; Cantos arredondados.
- **Gráfico de colunas**. Mostra: uma lista de linhas (opcional). Itens: valores (um por série). Opções: Título; Unidade; Casas decimais; Mínimo; Máximo; Coluna do nome; Coluna do valor; Mostrar o valor; Fundo; Borda; Cantos arredondados.
- **Gráfico de barras**. Mostra: uma lista de linhas (opcional). Itens: valores (um por série). Opções: Título; Unidade; Casas decimais; Máximo; Coluna do nome; Coluna do valor; Fundo; Borda; Cantos arredondados.
- **Gráfico de rosca**. Mostra: uma lista de linhas (opcional). Itens: valores (um por série). Opções: Título; Unidade; Casas decimais; Coluna do nome; Coluna do valor; Mostrar legenda; Fundo; Borda; Cantos arredondados.

#### Listas e tabelas

- **Tabela**. Mostra: uma lista de linhas. Opções: Título; Colunas (vazio = todas); Tamanho do texto; Casas decimais; Cor; Linhas alternadas; Máximo de itens; Mostrar em páginas; Itens por página; Altura dos botões de página (px); Fundo; Borda; Cantos arredondados.
- **Lista**. Mostra: uma lista de linhas. Opções: Título; Coluna do nome; Coluna da segunda linha; Coluna do valor; Unidade; Casas decimais; Tamanho do texto; Cor; Máximo de itens; Mostrar em páginas; Itens por página; Altura dos botões de página (px); Fundo; Borda; Cantos arredondados.
- **Lista com layout próprio**. Mostra: uma lista de linhas. Ao tocar no item: Disparar uma automação, Escrever um valor, Abrir uma caixa de diálogo. Opções: Título; Layout do item; Campo que identifica o item; Orientação (Vertical, Horizontal); Itens lado a lado; Ajustar os itens ao tamanho da lista; Espaço entre os itens; Máximo de itens; Mostrar em páginas; Itens por página; Altura dos botões de página (px); Texto com a lista vazia; Fundo; Borda; Cantos arredondados.
- **Lista de valores**. Itens: valores (um por série). Opções: Título; Casas decimais; Tamanho do texto; Cor; Máximo de itens; Mostrar em páginas; Itens por página; Altura dos botões de página (px); Fundo; Borda; Cantos arredondados.
- **Lista de estados**. Itens: valores (um por série). Opções: Título; Cor ligado; Cor desligado; Tamanho do texto; Cor; Máximo de itens; Mostrar em páginas; Itens por página; Altura dos botões de página (px); Fundo; Borda; Cantos arredondados.
- **Lista de alarmes**. Itens: alarmes. Opções: Título; Tamanho do texto; Texto sem alarme; Piscar enquanto ativo; Máximo de itens; Mostrar em páginas; Itens por página; Altura dos botões de página (px); Fundo; Borda; Cantos arredondados.

#### Símbolos industriais

- **Tanque**. Mostra: um valor. Opções: Título; Visual; Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de; Mostrar o valor.
- **Silo**. Mostra: um valor. Opções: Título; Visual; Mínimo; Máximo; Unidade; Casas decimais; Cor; Alerta abaixo de; Alerta acima de; Mostrar o valor.
- **Funil**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Bomba**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Motor**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Válvula**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Ventilador**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Misturador**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Aquecedor**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Cilindro**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Tubulação**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Sentido (Direita, Esquerda, Para cima, Para baixo).
- **Curva de tubo**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Espessura; Inverter o sentido; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Tê de tubo**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Espessura; Inverter o sentido; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Sensor**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Robô**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Máquina**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Painel elétrico**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Grade de proteção**. Opções: Título; Visual; Cor; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Estrutura**. Opções: Título; Visual; Tipo (Perfil, Treliça, Viga I); Cor; Giro (0°, 90°, 180°, 270°); Espelhar.

#### Esteiras e transporte

- **Rastreamento**. Mostra: uma lista de linhas (opcional). Itens: valores (um por série). Opções: Título; Visual; Onde está cada produto (Pela posição medida, Em fila, na ordem da lista, Por sensores ao longo da esteira); Mínimo; Máximo; Lugares na esteira; Retirar se não chegar ao próximo sensor (segundos); Campo da posição; Campo que identifica o item; Coluna do nome; Campo da cor ou do estado; Cor de cada estado; Tempo do movimento (ms, vazio = automático); Trajeto (Reta, Curva de 90°); Vista (De lado, De cima); Largura da esteira; Sentido (Direita, Esquerda); Giro (0°, 90°, 180°, 270°); Mostrar a esteira; Cor; Formato (Caixa, Palete, Fardo ou saco, Pneu, Tambor, Garrafa, Ícone, Imagem); Ícone; Imagem; Tamanho do produto; Cor do produto; Máximo de itens.
- **Esteira**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Vista (De lado, De cima); Sentido (Direita, Esquerda); Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°).
- **Esteira de roletes**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Sentido (Direita, Esquerda); Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°).
- **Curva de esteira**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Largura da esteira; Inverter o sentido; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Esteira inclinada**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Inverter o sentido; Cor ligado; Cor desligado; Espelhar.
- **Desviador**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Mesa giratória**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Elevador**. Mostra: um valor. Opções: Título; Visual; Mínimo; Máximo; Mostrar a carga; Cor ligado; Cor.
- **Rosca sem fim**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Sentido (Direita, Esquerda); Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°).
- **Calha**. Opções: Título; Visual; Cor; Espelhar.
- **Batente**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Pórtico de leitura**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado.
- **AGV**. Mostra: um valor ligado/desligado. Opções: Título; Visual; Cor ligado; Cor desligado; Giro (0°, 90°, 180°, 270°); Espelhar.
- **Produto**. Opções: Título; Visual; Formato (Caixa, Palete, Fardo ou saco, Pneu, Tambor, Garrafa, Ícone, Imagem); Ícone; Imagem; Cor; Giro (0°, 90°, 180°, 270°); Espelhar.

#### Comandos

- **Botão**. Mostra: um valor ligado/desligado (opcional). Comando: Escrever um valor, Inverter (liga/desliga), Só enquanto pressionado, Pulso, Somar ao valor atual, Disparar uma automação, Abrir uma caixa de diálogo. Opções: Texto; Texto ligado; Tamanho do texto; Cor; Negrito; Fundo; Cor ligado; Borda; Cantos arredondados.
- **Chave**. Mostra: um valor ligado/desligado (opcional). Comando: Ligar e desligar, Disparar uma automação. Opções: Texto; Tamanho do texto; Cor; Cor ligado; Cor desligado; Fundo; Borda; Cantos arredondados.
- **Liga e desliga**. Mostra: um valor ligado/desligado (opcional). Comando: Ligar e desligar, Disparar uma automação. Opções: Texto ligado; Texto desligado; Tamanho do texto; Cor ligado; Cor desligado; Cantos arredondados.
- **Seletor**. Mostra: um valor (opcional). Itens: opções. Comando: Escrever a opção escolhida, Disparar uma automação. Opções: Orientação (Horizontal, Vertical); Tamanho do texto; Cor da tela aberta; Cantos arredondados.
- **Lista de opções**. Mostra: um valor (opcional). Itens: opções. Comando: Escrever a opção escolhida, Disparar uma automação. Opções: Título; Tamanho do texto; Cor; Fundo; Borda; Cantos arredondados.
- **Campo numérico**. Mostra: um valor (opcional). Comando: Escrever o valor informado, Disparar uma automação. Opções: Título; Unidade; Casas decimais; Tamanho do texto; Cor; Fundo; Borda; Cantos arredondados.
- **Mais e menos**. Mostra: um valor (opcional). Comando: Somar ao valor atual. Opções: Unidade; Casas decimais; Tamanho do texto; Cor; Cor da tela aberta; Fundo; Borda; Cantos arredondados.
- **Controle deslizante**. Mostra: um valor (opcional). Comando: Escrever o valor informado, Disparar uma automação. Opções: Título; Unidade; Casas decimais; Passo; Cor; Mostrar o valor; Fundo; Borda; Cantos arredondados.
- **Campo de texto**. Mostra: um valor (opcional). Comando: Escrever o valor informado, Disparar uma automação. Opções: Título; Texto quando vazio; Tamanho do texto; Cor; Fundo; Borda; Cantos arredondados.
- **Leitor de código**. Mostra: um valor (opcional). Comando: Escrever o valor informado, Disparar uma automação. Opções: Título; Texto quando vazio; Tamanho do texto; Cor; Fundo; Borda; Cantos arredondados.

#### Navegação

- **Botão de navegação**. Opções: Texto; Ação (Abrir uma tela, Abrir uma tela como janela, Voltar, Ir para a tela principal, Fechar a janela); Tela; Tamanho do texto; Cor; Negrito; Fundo; Borda; Cantos arredondados.
- **Barra de navegação**. Opções: Mostrar o nome da tela aberta; Tamanho do texto; Cor; Fundo; Borda; Cantos arredondados.
- **Menu de telas**. Opções: Orientação (Horizontal, Vertical); Esconder telas (nomes, separados por vírgula); Tamanho do texto; Cor; Cor da tela aberta; Fundo; Borda; Cantos arredondados.

O gráfico **Tendência** começa vazio quando a tela é aberta: não busca histórico antigo. Para histórico, grave no Banco local e use Gráfico de colunas ou Tabela com uma Consulta.

Limites: 100 telas, 500 elementos por tela, 50 layouts, 50 dados, 100 caixas de diálogo, imagem de até 1,4 MB e 20 MB por projeto.

## 11. Bancos de dados

### Banco local

SQLite dentro do DataHawk, sem instalar nada. Bom para registros, receitas, lotes e filas.

- **Criar tabela** pela tela ou pelo **Console SQL** (só Admin). Vários comandos separados por `;`.
- Exemplo de tabela com data automática:

```sql
CREATE TABLE producao (
  id INTEGER PRIMARY KEY,
  quando TEXT DEFAULT (datetime('now','localtime')),
  linha INTEGER,
  quantidade REAL
);
```

- Use a sintaxe do SQLite: `datetime('now','localtime')`, `LIMIT 10`, `||` para concatenar. Não existe `GETDATE()` nem `TOP`.
- Exporta e importa CSV, e baixa o arquivo `.db`.
- Tem um backup próprio, separado do backup de configuração: Configurações › **Geral** › painel **Backup e restauração** › **Backup do banco local** (seção 14). Também dá para baixar só o arquivo em **Baixar banco (.db)**.
- Não apaga registros antigos sozinho. Crie um Job com Executar SQL: `DELETE FROM producao WHERE quando < datetime('now','localtime','-90 days')`.

#### Formulário "Nova tabela"

Abrir: **Banco local** › **Nova tabela**. Cada linha da grade é uma coluna da tabela, com nome, tipo, **PK** (chave primária), **Auto** (autoincremento), **Obrig.**, **Única** e valor padrão. A janela já abre com a coluna `id` e uma segunda linha vazia: dê um nome a ela ou clique em **Remover coluna**, senão a tabela não é criada. **Coluna** acrescenta mais uma linha.

- **Nome da tabela** (obrigatório; ex.: leituras, receitas, lotes)
- **Nome da coluna** (padrão: `id`)
- **Tipo** (opções: (qualquer) | INTEGER | REAL | TEXT | NUMERIC | BOOLEAN | DATETIME | BLOB; padrão: INTEGER)
- **PK** (caixa, vem marcada)
- **Auto** (caixa, vem marcada)
- **Obrig.** (caixa, vem desmarcada)
- **Única** (caixa, vem desmarcada)
- **Valor padrão** (ex.: `padrão`)
- **WITHOUT ROWID (tabela organizada pela chave primária)** (caixa, vem desmarcada)
- Botões: **Coluna**, **Referência a outra tabela (chave estrangeira)**, **Subir**, **Descer**, **Remover coluna**, **Criar tabela**

#### Janela "Importar CSV"

Abrir: **Banco local** › tabela › ícone **Importar CSV**.

Escolha o arquivo `.csv` ou `.txt` e clique em **Importar**. A primeira linha do arquivo tem os nomes das colunas; o separador (`;`, vírgula ou tabulação) é detectado. As linhas são acrescentadas às que já existem.

### Datasources

SQL Server, MySQL/MariaDB, PostgreSQL (também na Azure e na AWS) e Microsoft Access (só no Windows, com o Access Database Engine x64).

1. **Datasources** › **Adicionar banco de dados** › preencha o formulário › **Testar conexão** › **Adicionar**.
2. No painel **Objetos do banco**, abra a tabela, view ou procedure.
3. Marque as colunas ou parâmetros e **Mapear selecionadas**. Só o que foi mapeado aparece nas automações.

- **Consultar dados** mostra linhas sem gravar. **Testar execução** roda a procedure de verdade.
- Mudou a estrutura no banco? Use **Atualizar mapeamento**.
- Mapear não lê nada em ciclo. A leitura acontece nos blocos das automações e nos Dados da IHM.
- Não existe um bloco para escrever SQL livre num datasource. Para UPDATE ou DELETE num banco externo, crie uma procedure nele e chame com o bloco Procedure.

#### Formulário "Novo datasource"

Abrir: **Datasources** › **Adicionar banco de dados** (ou o ícone **Novo datasource**, no alto da lista).

O primeiro **Banco de dados** é o tipo do servidor; o segundo é o nome do banco. **Tipo** é a forma de autenticação.

- **Nome** (obrigatório; ex.: `ERP Produção`)
- **Banco de dados** (opções: SQL Server | MySQL | PostgreSQL | Microsoft Access (só no Windows, com o driver instalado); padrão: SQL Server)
- **Servidor (host ou IP)** (ex.: `192.168.0.20`)
- **Instância** (opcional)
- **Porta** (ex.: `1433`)
- **Banco de dados** (ex.: `Producao`)
- **Tipo** (opções: Usuário e senha | Windows (conta do serviço) | Entra ID · service principal | Entra ID · identidade gerenciada | AWS IAM (RDS); padrão: Usuário e senha)
- **Usuário**
- **Senha** (senha)
- **Criptografar conexão** (caixa, vem marcada)
- **Confiar no certificado do servidor (sem validar)** (caixa, vem desmarcada)
- **Timeout de conexão (ms)** (padrão: `5000`)
- **Timeout de comando (s)** (padrão: `10`)
- **Novas tentativas de conexão** (padrão: `3`)
- Com **Banco de dados** = MySQL: aparece **Porta** (ex.: `3306`); some **Instância**
- Com **Banco de dados** = PostgreSQL: aparece **Porta** (ex.: `5432`); some **Instância**
- Com **Tipo** = Windows (conta do serviço): some **Usuário**, **Senha**
- Com **Tipo** = Entra ID · service principal: aparece **Segredo do cliente (client secret)** (senha); **ID do locatário (tenant)** (ex.: `00000000-0000-0000-0000-000000000000`); **ID do aplicativo (client ID)** (ex.: `00000000-0000-0000-0000-000000000000`); some **Usuário**, **Senha**
- Com **Tipo** = Entra ID · identidade gerenciada: aparece **ID do aplicativo (client ID)** (opcional (identidade atribuída pelo usuário)); some **Usuário**, **Senha**
- Botões: **Testar conexão**, **Adicionar**

### Banco de histórico

Controller › Serviços › Banco de histórico. Só existe num Gateway Controller e precisa de SQL Server 2016 SP1 ou mais novo (o Express serve). Guarda leituras, eventos e alertas por máquina. As máquinas e métricas são cadastradas numa instância **Analytics**. As automações gravam com **Registrar leituras**, **Registrar evento** e **Registrar alerta**, que só aparecem na paleta quando o serviço está disponível. Se o banco cair, os registros esperam numa fila.

## 12. Serviços

### APIs (REST e SOAP)

**Serviços › APIs**. Cadastre a conexão (URL base, autenticação, cabeçalhos) e os **endpoints** (método, caminho e modelo do corpo). Cada `{param}` do caminho ou do corpo vira uma entrada do bloco Chamar API.

- Autenticação: Bearer token, usuário e senha, chave de API em cabeçalho; no SOAP, também WS-Security.
- No modelo do corpo, `{param}` fora de aspas entra como valor JSON e dentro de aspas entra como texto: `{"linha": "{linha}", "peso": {peso}}`.
- Escolha campos da resposta para saírem em portas próprias.
- No SOAP, **Importar do WSDL** cria as operações. A resposta chega como JSON.
- **Testar** envia de verdade. Resposta de até 2 MB.
- O DataHawk chama APIs, mas não é um servidor para receber chamadas de outros sistemas nas automações (sem webhook). Para receber dados, use MQTT, TCP servidor, banco ou arquivo.

#### Formulário "Nova API REST"

Abrir: **Serviços** › **APIs** › **Nova API** › **REST** › **Continuar**. Sem nenhuma API cadastrada, a tela mostra direto o botão **+ API REST**.

- **Nome** (obrigatório; ex.: `Telemetria Exemplo`)
- **URL base** (obrigatório; ex.: `https://api.telemetria-exemplo.com`)
- **Tipo** (opções: sem autenticação | Bearer token | usuário e senha (HTTP Basic) | chave de API; padrão: Bearer token)
- **Token / senha / chave** (senha)
- **Cabeçalhos fixos (um por linha, Nome: valor)** (ex.: `accept: application/json`)
- **Tempo limite (ms)** (padrão: `15000`)
- **Aceitar certificado TLS inválido** (caixa, vem desmarcada)
- Com **Tipo** = sem autenticação: some **Token / senha / chave**
- Com **Tipo** = usuário e senha (HTTP Basic): aparece **Usuário**
- Com **Tipo** = chave de API: aparece **Cabeçalho da chave** (padrão: `X-API-Key`)
- Botões: **Salvar**

#### Formulário "Novo serviço SOAP"

Abrir: **Serviços** › **APIs** › **Nova API** › **SOAP** › **Continuar**. Sem nenhuma API cadastrada, a tela mostra direto o botão **+ Serviço SOAP**.

- **Nome** (obrigatório; ex.: `ERP Estoque`)
- **Endereço do serviço (endpoint SOAP)** (obrigatório; ex.: `https://erp.exemplo.com/Estoque.svc`)
- **Versão** (opções: SOAP 1.1 | SOAP 1.2; padrão: SOAP 1.1)
- **WSDL (opcional)** (ex.: `endereço do serviço + ?wsdl`)
- **Tipo** (opções: sem autenticação | usuário e senha (HTTP Basic) | WS-Security (usuário e senha no envelope) | Bearer token | chave de API; padrão: sem autenticação)
- **Cabeçalhos fixos (um por linha, Nome: valor)** (ex.: `X-Plant: North`)
- **Tempo limite (ms)** (padrão: `30000`)
- **Aceitar certificado TLS inválido** (caixa, vem desmarcada)
- Com **Tipo** = usuário e senha (HTTP Basic) ou WS-Security (usuário e senha no envelope): aparece **Usuário**; **Token / senha / chave** (senha)
- Com **Tipo** = Bearer token: aparece **Token / senha / chave** (senha)
- Com **Tipo** = chave de API: aparece **Cabeçalho da chave** (padrão: `X-API-Key`); **Token / senha / chave** (senha)
- Botões: **Salvar**

#### Formulário "Novo endpoint"

Abrir: **Serviços** › **APIs** › API › **Endpoint**.

- **Nome** (obrigatório; ex.: `Adicionar leituras`)
- **Método** (opções: GET | POST | PUT | PATCH | DELETE; padrão: POST)
- **Caminho (relativo à URL base; aceita {param})** (obrigatório; padrão: `/`)
- **Descrição** (opcional)
- **Tipo do corpo** (opções: nenhum (JSON livre))
- **Modelo do corpo (usado quando a entrada "corpo" do bloco não está ligada)** (ex.: `{"records": [{"metricId": {metric}, "timestamp": {time}, "value": {value}}]}`)
- Com **Método** = GET: some **Tipo do corpo**, **Usar o exemplo do tipo como modelo**, **Modelo do corpo (usado quando a entrada "corpo" do bloco não está ligada)**
- Botões: **Usar o exemplo do tipo como modelo**, **Salvar**

### Pastas compartilhadas

SMB (Windows, Samba, NAS), FTP/FTPS ou uma pasta do próprio servidor. Cadastre as **Credenciais** e depois a pasta. Os blocos copiam e movem arquivos entre elas. Não há bloco para ler ou escrever o conteúdo de um arquivo: isso exige um bloco C#.

#### Formulário "Mapear pasta compartilhada"

Abrir: **Serviços** › **Pastas compartilhadas** › **Mapear pasta**.

- Escolha: **SMB** (padrão): SMB 3.1.1 (Windows, Samba, NAS); **FTP**: FTP / FTPS; **Local**: Pasta deste servidor
- **Nome** (obrigatório; ex.: `NAS da expedição`)
- **Servidor (nome ou IP)** (ex.: `192.168.0.20 ou nas01`)
- **Porta** (ex.: `445`)
- **Compartilhamento** (ex.: `dados`)
- **Pasta base (opcional)** (padrão: `/`)
- **Credencial** (opções: Nenhuma (anônimo no FTP; conta do serviço no SMB do Windows))
- **Versão mínima do SMB** (opções: SMB 3.1.1 (recomendado) | SMB 3.0 ou superior | SMB 2.0 ou superior (equipamentos antigos); padrão: SMB 3.1.1 (recomendado))
- **Exigir criptografia SMB 3 (AES)** (caixa, vem desmarcada)
- **Tempo limite (s)** (padrão: `15`)
- **Descrição (opcional)**
- Com **FTP**: aparece **Porta** (ex.: `21`); **Criptografia** (opções: Sem criptografia (FTP) | TLS explícito (FTPES, porta 21) | TLS implícito (FTPS, porta 990); padrão: Sem criptografia (FTP)); **Modo passivo** (caixa, vem marcada); **Aceitar certificado inválido** (caixa, vem desmarcada); some **Compartilhamento**, **Versão mínima do SMB**, **Exigir criptografia SMB 3 (AES)**
- Com **Local**: aparece **Caminho no servidor do DataHawk** (ex.: `/var/datahawk/arquivos ou D:\Arquivos`); some **Servidor (nome ou IP)**, **Porta**, **Compartilhamento**, **Pasta base (opcional)**, **Credencial**, **Versão mínima do SMB**, **Exigir criptografia SMB 3 (AES)**
- Botões: **Testar conexão**, **Salvar**

#### Formulário "Nova credencial"

Abrir: **Serviços** › **Pastas compartilhadas** › ícone **Nova credencial (usuário e senha reutilizáveis)**.

- **Nome** (obrigatório; ex.: `Usuário da produção`)
- **Usuário** (obrigatório; ex.: `operador ou EMPRESA\operador`)
- **Domínio / grupo de trabalho (SMB, opcional)** (ex.: `EMPRESA`)
- **Senha** (senha)
- **Descrição (opcional)**
- Botões: **Salvar**

### Impressão

- **Etiquetas (ZPL)**: Zebra e compatíveis, pela rede (porta 9100) ou por um dispositivo serial. Importe um `.prn` ou `.zpl` do ZebraDesigner, BarTender ou NiceLabel e troque textos por `{campo}`.
- **Relatórios (A4)**: texto com marcação simples, enviado em PDF para impressora IPP. Títulos `#`, tabelas `|`, `**negrito**`, `{campo}`, listas `{#items}` ... `{/items}`.
- Cada campo vira uma entrada do bloco. Uma lista recebe um array JSON, como `records` de Consultar banco local.

#### Formulário "Nova impressora"

Abrir: **Serviços** › **Impressão** › **Nova impressora**.

- Escolha: **Etiquetas (ZPL)** (padrão); **Impressora comum (IPP)**
- **Nome** (obrigatório; ex.: `Zebra expedição`)
- **Conexão** (opções: Rede (TCP, porta 9100) | Dispositivo cadastrado (serial/USB-COM, socket); padrão: Rede (TCP, porta 9100))
- **IP ou nome[:porta]** (ex.: `192.168.0.60  ou  192.168.0.60:9100`)
- **Resolução** (opções: 203 dpi (8 pontos/mm) | 300 dpi (12 pontos/mm) | 600 dpi (24 pontos/mm); padrão: 203 dpi (8 pontos/mm))
- **Acentos em UTF-8: inserir ^CI28 quando o layout não escolhe a codificação** (caixa, vem marcada)
- **Tempo limite (s)** (padrão: `10`)
- **Tentativas por trabalho** (padrão: `3`)
- **Intervalo entre tentativas (s)** (padrão: `5`)
- **Descrição**
- **Ativa (recebe trabalhos)** (caixa, vem marcada)
- Com **Impressora comum (IPP)**: aparece **Endereço IPP** (ex.: `ipp://192.168.0.50/ipp/print  ou  ipp://servidor:631/printers/fila`); **Papel** (opções: A4 (210 × 297 mm) | A5 (148 × 210 mm) | Carta (Letter) | Ofício (Legal) | Padrão da impressora; padrão: A4 (210 × 297 mm)); **Frente e verso** (opções: Padrão | Só frente | Frente e verso (borda longa) | Frente e verso (borda curta); padrão: Padrão); **Cor** (opções: Padrão | Preto e branco | Colorido; padrão: Padrão); **Usuário (opcional)** (ex.: `DataHawk`); **Aceitar certificado autoassinado (ipps://)** (caixa, vem marcada); some **Conexão**, **IP ou nome[:porta]**, **Resolução**, **Acentos em UTF-8: inserir ^CI28 quando o layout não escolhe a codificação**
- Com **Conexão** = Dispositivo cadastrado (serial/USB-COM, socket): aparece **Dispositivo** (lista: escolha um item); some **IP ou nome[:porta]**
- Botões: **Testar conexão**, **Salvar**

#### Janela "Limites da fila" de impressão

Abrir: **Serviços** › **Impressão** › **Fila de impressão** › **Limites da fila** (só owner).

- **Máximo de trabalhos esperando** (obrigatório; padrão: `1000`)
- **Máximo de memória (MB)** (obrigatório; padrão: `200`)
- Botões: **Salvar**

#### Editor de etiqueta

Abrir: **Serviços** › **Impressão** › **Nova etiqueta**, dar um **Nome** e clicar em **Criar**.

- **Largura mm** (padrão: `100`)
- **Altura mm** (padrão: `50`)
- **Resolução da impressora** (opções: 203 dpi | 300 dpi | 600 dpi; padrão: 203 dpi)
- **Impressora padrão do layout** (opções: Impressora padrão…)
- **Exemplos** (caixa, vem marcada)
- **Zoom** (opções: Ajustar | Tamanho real | 2× | 1 ponto = 1 px; padrão: Ajustar)
- Botões: **Importar**, **Imprimir…**, **Salvar**, **Mais opções**, **Texto**, **Campo**, **Código**, **QR**, **Caixa**, **Linha**, **Imagem**

#### Editor de relatório

Abrir: **Serviços** › **Impressão** › **Novo relatório**, dar um **Nome** e clicar em **Criar**.

- **Margem mm** (padrão: `15`)
- **Fonte** (padrão: `10`)
- **Nº da página** (caixa, vem marcada)
- **Exemplos** (caixa, vem marcada)
- Botões: **Imprimir…**, **Salvar**, **Mais opções**, **Título**, **Negrito**, **Campo**, **Tabela**, **Lista de itens**, **Linha**, **Nova página**

### Email

Controller › Serviços › Email. Conta SMTP: relay sem login, usuário e senha, senha de app, ou OAuth da Microsoft e do Google. **Verificar** testa e envia um email de teste. No bloco **Enviar email**, campos entre chaves no assunto e no texto viram entradas; `{date}` e `{time}` já vêm prontos. Evite mandar um email por ciclo: use "Baseado em valores", e não "Sempre".

#### Formulário "Nova conta de email"

Abrir: **Controller** › **Serviços** › **Email** › **Nova conta** (só owner).

- **Provedor** (opções: Outro servidor SMTP | Microsoft 365 | Outlook.com / Hotmail | Gmail / Google Workspace; padrão: Outro servidor SMTP)
- **Nome da conta** (obrigatório; ex.: `Alertas da fábrica`)
- **Servidor** (obrigatório; ex.: `smtp.empresa.com`)
- **Porta** (padrão: `587`)
- **Segurança** (opções: Automática | STARTTLS | SSL/TLS | Sem criptografia; padrão: Automática)
- **Login** (opções: Usuário e senha | Sem login; padrão: Usuário e senha)
- **Usuário**
- **Senha ou senha de app** (senha)
- **Email do remetente** (igual ao usuário)
- **Nome do remetente** (ex.: `DataHawk`)
- **Responder para**
- **Limite por hora (0 = sem limite)** (padrão: `100`)
- **Tentativas de envio** (padrão: `4`)
- **Tempo limite (ms)** (padrão: `20000`)
- **Aceitar certificado não confiável (servidor interno)** (caixa, vem desmarcada)
- **Enviar teste para (opcional)** (ex.: `voce@empresa.com`)
- Com **Provedor** = Microsoft 365: aparece **Caixa de correio (email)**; **ID do aplicativo (cliente)**; **ID do locatário (tenant)**; some **Servidor**, **Porta**, **Segurança**, **Usuário**, **Senha ou senha de app**
- Com **Provedor** = Outlook.com / Hotmail: aparece **Caixa de correio (email)**; **ID do aplicativo (cliente)**; some **Servidor**, **Porta**, **Segurança**, **Login**, **Usuário**, **Senha ou senha de app**
- Com **Provedor** = Gmail / Google Workspace: aparece **Senha de app** (senha); some **Servidor**, **Porta**, **Segurança**, **Senha ou senha de app**
- Com **Login** = Sem login: some **Usuário**, **Senha ou senha de app**
- Botões: **Verificar**, **Salvar**

### Visão

**Serviços** › **Visão** (Admin e owner). Tem a biblioteca de **Modelos de IA** e as peças ensinadas para achar defeitos. Os modelos prontos e o ffmpeg ficam em **Complementos**.

- Os blocos analisam com arquivos **ONNX**, de até 1 GB. Há três caminhos: baixar um pronto em **Complementos** (abaixo), treinar numa instância **Trainer** (seção 13) ou cadastrar um feito fora do DataHawk em **Complementos** › **Novo item** (abaixo), o único lugar que recebe arquivos de modelo. Formatos aceitos: YOLOX, RF-DETR, RT-DETR, D-FINE, RTMDet, YOLO, YOLO-World, RF-DETR Seg e YOLO de segmentação (contorno), YOLO OBB (caixas inclinadas), RTMO e YOLO de postura com 17 pontos, RF-DETR Keypoint treinado no Trainer (pontos da peça), Depth Anything e classificadores de imagem, em 32 ou 16 bits. Um modelo de contorno ou postura cadastrado antes da 1.0.27 continua só com as caixas: envie o arquivo de novo. Para analisar imagens não são aceitos: `.pt` e `.pth` (exporte para ONNX antes) e modelos de pontos do rosto ou da mão.
- **YOLO-World** procura o que a pessoa escreve. Em **O que procurar, um por linha, em inglês**, escreva descrições curtas, como `red cap`; para usar outro nome nas automações, `tampa = red cap`. As palavras podem ser trocadas depois. Antes de enviar um modelo desses, instale em **Complementos** o item que entende as palavras (CLIP, 130 MB); os Edges que recebem o modelo não precisam dele.
- Depois do envio, confira o que foi reconhecido e preencha **Nome das classes, um por linha**, na mesma ordem do treino.
- O ícone **Testar com uma foto** mostra o que o modelo encontra, antes de usá-lo numa automação.
- Licença: os modelos da Ultralytics (YOLOv8, YOLO11 e outros) são AGPL ou comerciais. Oriente a pessoa a conferir a licença antes de usar na empresa.
- A análise roda no processador ou, com o complemento **Placa de vídeo**, na placa de vídeo, uma por vez. ARM de 32 bits não executa modelos de IA, mas a câmera e **Inspecionar imagem** funcionam. No Windows, os modelos precisam do Microsoft Visual C++ Redistributable (x64).
- O arquivo do modelo não vai no backup nem no `.dhproject`: depois de restaurar ou importar, abra o item dele em **Complementos** e use **Enviar o arquivo**.
- Num Edge vinculado, os modelos são instalados a partir do Controller, em **Complementos**. O que se cadastra num Edge em **Novo item** vai para o Controller, e depois se instala ali. Um modelo que já estava nele continua funcionando e pode ir ao Controller por **Entregar ao Controller**.
- **Fotos para treino** (num Edge ligado a um Trainer; só owner configura): na linha da câmera, **Configurar**: **Mandar fotos desta câmera para o Trainer**, **Projeto**, **Fotos automáticas** (**Só pelas automações** ou de 10 em 10 segundos a 1 em 1 hora) e **Parte da imagem que é enviada**. Sem isso nenhuma foto sai. **Fila e velocidade**: **Espaço da fila (MB)** e **Velocidade máxima (KB/s)**. Com o Trainer fora do ar as fotos esperam na fila; com ela cheia, as mais antigas são descartadas.

#### Complementos

Menu próprio, **Complementos** (Admin e owner). Até a 1.0.25, os modelos prontos ficavam em Serviços › Visão e em Controller › Modelos. Clique num item para abri-lo: ele mostra versão, tamanho, licença e como usar; quando depende de treino, aparece **Precisa das suas fotos**. Há busca e um filtro por categoria.

Os modelos são de três tipos, e um quarto grupo reúne o que o computador precisa:

| Categoria | O que é | De onde vem |
|---|---|---|
| **Prontos para usar** | Instalar e usar, sem treinar | Do GitHub do DataHawk para o Controller, e dele para as instâncias |
| **Para treinamento** (no Controller e no Trainer) | O ponto de partida dos treinos | Direto dos projetos de quem os fez. Um owner pode guardá-los no Controller, e os Trainers os baixam dele; o que não está lá, o Trainer baixa sozinho |
| **Criados por você** | O que o seu Trainer publicou, com o nome do projeto e as versões, e os arquivos ONNX enviados | Do Controller |
| **Pré-requisitos** | ffmpeg, placa de vídeo e, no Trainer, os pacotes de treino | Direto para o computador que os usa |

| Uso | Modelo | Onde se usa |
|---|---|---|
| **Ler texto** | PP-OCRv6 Small (31 MB) ou Medium (138 MB) | Bloco **Inspecionar imagem**. Para letras difíceis, treine no Trainer |
| **Achar e contar objetos** | RF-DETR (Nano a Large, acerta mais) ou YOLOX (Nano e S, mais rápido). Conhecem 80 objetos comuns, como pessoa, carro e garrafa | Bloco **Analisar imagem**. Para peças próprias, treine no Trainer |
| **Ver o contorno exato** | RF-DETR Seg Nano (123 MB) / Medium (139 MB) | Bloco **Analisar imagem**. Conhece 80 objetos comuns. Para peças próprias, treine no Trainer |
| **Ver a postura das pessoas** | RTMO-S (40 MB) / RTMO-M (89 MB) | Bloco **Analisar imagem**. Só um aviso, nunca segurança |
| **Estimar altura e volume** | Depth Anything V2 Small (99 MB) | Bloco **Analisar imagem**. Estimativa |
| **Marcar com um clique** | SAM 2.1 (156 MB) | Só na marcação de fotos do Trainer, não nas automações |
| **Achar defeitos** | Já incluído | **Ensinar** com fotos de peças boas, abaixo, ou num projeto do Trainer |
| **Classificar a foto** | Baixado pelo Trainer | Treinar no Trainer e usar em **Analisar imagem** |
| Procurar o que se escreve (YOLO-World) | Leitor de palavras CLIP (130 MB) | Ao cadastrar um modelo YOLO-World em **Novo item** |
| **Câmeras e vídeo** | ffmpeg | Câmeras RTSP e USB. Instale em cada computador que recebe as câmeras |
| **Placa de vídeo** | ONNX Runtime WebGPU (45 MB), placas NVIDIA, AMD e Intel | No computador que analisa as imagens |
| **Criados por você** | O que o seu Trainer publicou no Controller e os modelos de defeitos ensinados | **Analisar imagem** ou, se lê texto, **Inspecionar imagem** |

- **Standalone e Controller**: um owner usa **Baixar**. O que é baixado no Controller fica guardado nele, e as instâncias vinculadas instalam a partir dele, sem internet.
- **Edge ou Trainer vinculado**: **Instalar** traz do Controller o que já está nele (**No Controller**). Se aparece **Ainda não está no Controller**, um owner usa **Baixar e instalar**: o arquivo vai primeiro para o Controller e depois é instalado. Um Admin só instala o que o Controller já tem. Com o Controller fora do ar, ou numa versão anterior à 1.0.26, nada novo é instalado: atualize o Controller primeiro.
- O ffmpeg é baixado direto no computador que o usa, só por um owner.
- **Placa de vídeo** (só um owner instala): Instale no computador que analisa as imagens. Nada muda nas automações: na primeira vez que cada modelo é usado, o DataHawk o confere na placa e só o passa para ela se a resposta for a mesma e mais rápida. Se a placa falhar, o modelo volta sozinho para o processador. Usam a placa os modelos do **Analisar imagem** e os de ler texto. No Linux, precisa do driver e do Vulkan. No item aberto: **Onde cada modelo roda**, **Usar só o processador**, **Conferir os modelos de novo**.
- **Criados por você**: cada modelo publicado pelo Trainer é um item, e cada treino publicado nele é uma versão. Uma versão nova nunca entra sozinha: com o item aberto, um owner escolhe qual o Edge usa e pode voltar à anterior.
- Sem internet: baixe o `.zip` em outro computador, ou use **Salvar o .zip para levar a outro DataHawk**, e depois escolha-o em **Novo item** (owner).
- **Cadastrar um modelo seu**: **Novo item** (Admin e owner; no Trainer, também AI Trainer). Escolha o arquivo, e o DataHawk reconhece a categoria: **`.onnx`** entra em **Prontos para usar**; **`.pth`** de um RF-DETR (Nano, Small, Medium ou Large) ou de um modelo treinado no DataHawk entra em **Para treinamento** e serve de ponto de partida no Trainer. Um `.zip` com os dois ONNX de um modelo de texto PP-OCR e a lista de letras vira um modelo só. Preencha o nome e **O que ele faz**; quem fez, licença e página são opcionais. O arquivo fica no Controller, também quando é cadastrado num Edge ou Trainer vinculado. Com o item aberto: **Editar dados** e **Nova versão**.
- Um modelo YOLO-World se cadastra no Controller (ou num Standalone), porque as palavras são escolhidas logo depois.
- O Controller não envia modelos: ele guarda os arquivos, e cada Edge ou Trainer instala na própria tela. Um componente já instalado também só muda de versão quando alguém clica em **Atualizar** nele.
- Cada item mostra a versão e a data em que ela foi publicada; aberto, mostra também **Instalada em**. **Versão nova disponível** aparece na lista quando há uma mais nova que a instalada.
- **Retirar deste Edge** apaga do Edge um modelo que veio do Controller, se nenhuma automação dele o usa. Ele continua no Controller.
- Os arquivos não vão no backup: depois de restaurar em outro computador, baixe de novo.

#### Defeitos: fotos de peças boas

Aprende como é a peça boa e aponta o que está diferente, sem marcar nada e sem fotos de defeitos.

1. **Serviços** › **Visão** › **Ensinar uma peça**, preencha **Nome da peça** e clique em **Continuar**.
2. Na aba **Peças boas**, use **Escolher fotos**, **Tirar foto** ou **Tirar sozinho**. O mínimo é 10 e o máximo 500; de 30 a 100 fica melhor. Use a mesma câmera, luz e enquadramento, com as variações normais da peça.
3. **Escolher a área** marca só a peça: quanto menor a área, menores os defeitos achados.
4. Fotos na aba **Com defeito (opcional)** só conferem o resultado e acertam o limite.
5. **Ensinar**. Leva em geral menos de um minuto. O modelo entra na lista de modelos de IA: escolha-o no bloco **Analisar imagem** e use `passed`.

Não acha tudo: defeito pequeno em relação à área pode passar. Nas medições, com 12 tipos de peça, o acerto variou muito de uma peça para outra. Teste com peças boas e ruins reais antes de rejeitar peças com ele.

#### Formulário "Novo item"

Abrir: **Complementos** › **Novo item**. Os campos aparecem depois que o arquivo é reconhecido.

- **Nome**
- **O que ele faz** (ex.: `Acha tampas amassadas na linha 1`)
- **Feito por** (ex.: `Empresa ou autor`)
- **Licença** (ex.: `Apache-2.0`)
- **Página do modelo** (ex.: `https://`)
- Botões: **Escolher o arquivo**, **Cadastrar**

## 13. Vários DataHawks

| Modo | Para que serve |
|---|---|
| Gateway Standalone | Funciona sozinho. É o normal para começar |
| Gateway Controller | Gerencia Edges: usuários, atualizações, backup, email, broker e banco de histórico centralizados |
| Edge Device | Fica na linha ou máquina, vinculado a um Controller. Funciona mesmo se o Controller cair |
| Analytics | Página para analisar o banco de histórico. Não coleta nem automatiza |
| Trainer | Página para juntar fotos, marcar, treinar e publicar modelos de IA. Só funciona vinculado a um Controller |

- O modo fica em Configurações › Geral › painel **Modo de operação** › **Trocar**. Um Controller só troca de modo restaurando os padrões de fábrica.
- Vincular: no Edge, informe o endereço do Controller e o **código de vínculo**; no Controller, em **Edges**, um owner aprova depois de conferir o código.
- **Trocar o modo de uma instância vinculada**: entre Edge, Analytics e Trainer, o Controller é mantido e o pedido de vínculo é enviado sozinho; um owner do Controller aprova de novo. Até lá os usuários não são sincronizados e os serviços do Controller ficam parados nela. Para Standalone ou Controller, o vínculo termina e os usuários vindos dele viram locais; no Controller ela aparece fora do ar até ser removida.
- **Backup de um Edge pelo Controller**: a configuração em **Controller** › **Serviços** › **Backup dos Edges** e o banco local em **Backup do banco local dos Edges**, onde os Edges são marcados um a um (um Edge aprovado depois não entra sozinho). Os arquivos aparecem em **Backups guardados**, na tela de cada Edge.
- O backup de um Edge pode ser restaurado em outro Edge, por exemplo para trocar um computador com defeito. Quem recebe mantém o próprio nome, identidade e vínculo. Confira antes de ligar os dispositivos: se o Edge de origem continuar funcionando, os dois podem comandar os mesmos equipamentos.
- **Nomes sem repetição**: o Controller recusa um nome já usado por outra instância e sugere um livre, como `Linha1-2`. Maiúsculas e espaços não contam. Instâncias que já tinham o mesmo nome mostram **Nome repetido** na lista, com o botão **Renomear**.
- Portas entre eles: 5443/TCP, e 5444/UDP para a descoberta. A descoberta só funciona na mesma rede local.
- **Failover**: cadastre o outro DataHawk em Dispositivos › DataHawk. Cada projeto dele vira um ponto que fica falso quando para ou quando a conexão cai. Use um trigger com **borda de descida** e o bloco **Comandar DataHawk**. Para não reagir a uma atualização, confira se o ponto **Atualizando** está falso.
- O outro DataHawk mostra projetos, triggers e o estado dele, não as tags dele. Para compartilhar valores entre DataHawks, use MQTT ou TCP.

### Modelos de IA no Controller

**Controller** › **Modelos** (Admin e owner). Guarda cada modelo com todas as versões.
- Os modelos prontos ficam em **Complementos** (seção 12, Visão); depois de instalados, os de achar objetos aparecem nesta lista.

- **Nova versão**, no item do modelo em **Complementos**, envia um arquivo novo do mesmo tipo (**Escolher o arquivo**, **O que mudou**, **Enviar**). Ele passa a valer no Controller; os Edges veem a versão nova em **Complementos** e continuam com a que têm.
- O Controller não envia modelos aos Edges. Cada Edge instala e escolhe a versão em **Complementos**, nele mesmo: Admin instala um modelo que o Edge ainda não tem, e só um owner troca a versão. As automações passam a usá-la sem edição.
- Se a versão escolhida não tem uma classe que uma automação do Edge procura, a tela avisa antes de trocar.
- Clicar no modelo mostra também em que versão cada Edge está. Estados: **Instalado**, **Aguardando o Edge**, **Baixando**, **Não instalado** (ele tenta de novo sozinho), **Voltou no próprio Edge** e **Sendo retirado**.
- Clicar no modelo abre as versões: **Usar esta versão no Controller**, **Excluir versão** e **Nome e classes**.
- **Excluir modelo** no Controller retira o modelo dos Edges e o apaga em uma etapa. Se ele estiver em algum Edge, só o owner exclui. Com um Edge desligado, o modelo fica como **Sendo excluído** e some quando o Edge voltar. Se uma automação de um Edge usa o modelo, mesmo desativada, a exclusão é recusada e a tela diz em qual Edge e automação.
- Um Edge volta à versão anterior nele mesmo, em Complementos ou em Serviços › Visão, mesmo sem o Controller neste último.

### Topologia da rede

**Controller** › **Topologia** (Admin vê; só owner liga). Mapa do que cada instância vinculada usa: CLPs, bancos, pastas, impressoras, APIs e câmeras. O que várias usam aparece uma vez só, ligado a todas.

- Vem desligado: um owner clica em **Ligar**. Em **Configurar** muda o intervalo, de 30 segundos a 1 hora.
- Clicar num elemento mostra endereço, estado e quem o usa. **Com falha** filtra os problemas.
- Campos de **Configurar**: **Manter o mapa da rede em dia** e **Perguntar às instâncias** (padrão: a cada minuto). No alto do mapa: **Buscar no mapa**, **Perguntar agora** e **Mostrar o mapa inteiro**. Usuários e senhas não são enviados.
- Impressoras, pastas e APIs aparecem como **Conecta quando usa**: isso não é defeito. Instâncias de versão antiga precisam ser atualizadas para mostrar as conexões.

### Instância Trainer

Treina modelos com fotos da própria pessoa. Não coleta tags nem roda automações.

1. Instale o DataHawk num computador Windows ou Linux de 64 bits, Intel ou AMD (ARM não treina), escolha o modo **Trainer** e vincule ao Controller. Atualize o Controller antes.
2. No Trainer, menu **Complementos** › **Pré-requisitos** › **Pacotes de treino** › **Baixar e instalar**: de 2,5 a 3,5 GB com placa NVIDIA (driver 580 ou mais novo). Sem placa o treino funciona, mas demora muito mais. Este passo é opcional: o que faltar baixa sozinho ao começar o primeiro treino.
3. **Novo projeto**: escolha **Achar objetos** (marca onde está cada um), **Contorno exato** (o contorno, o ângulo e a área de cada um), **Pontos da peça** (onde ficam lugares fixos da peça, como ponta e base, com o ângulo e a distância entre eles), **Achar defeitos** (aprende só com fotos de peças boas e aponta o que está diferente), **Classificar a foto** (uma resposta para a imagem inteira, como boa ou riscada) ou **Ler texto** (ensina o leitor com letras difíceis, como o relevo de um pneu). O tipo não muda depois. Preencha **Nome do projeto** e as **Classes**; **Adicionar classe** inclui mais uma. **Ler texto** e **Achar defeitos** não têm classes; num projeto de pontos, dê nome também aos **Pontos**.
   O projeto abre em seis etapas, no alto da tela: **Fotos**, **Marcar**, **Modelos**, **Treino**, **Resultados** e **Publicar**. Dá para ir e voltar a qualquer momento.
4. Junte fotos: **Adicionar fotos**, ou as câmeras dos Edges. Para isso, um owner liga o Edge ao Trainer em Controller › Serviços › **Trainer** e depois liga cada câmera no Edge, em Serviços › Visão.
5. Marque as fotos. O mínimo é 10 fotos marcadas, com todas as classes; para classificar, 2 classes com 5 fotos cada. Isso só serve para testar: um modelo confiável precisa de muito mais fotos, variadas e do lugar real.
   Para achar objetos, escolha a classe, desenhe um retângulo em volta de cada um e clique em **Concluir e próxima**. Foto sem objetos: **Nada aqui, próxima**, senão ela não conta. Para classificar, basta escolher a classe. Com um modelo já no projeto, **Sugerir marcações** ou **Sugerir a classe** adianta o trabalho; confira antes de concluir.
   **Marcar com um clique** (tecla C, para achar objetos, contorno e pontos): clique no objeto e a caixa é desenhada. Clicar de novo no mesmo ponto troca entre parte, peça e conjunto; Shift + clique inclui uma parte e Alt + clique tira. Na primeira vez, baixa o modelo SAM 2.1 (156 MB). Confira cada caixa.
   Para contorno, arraste em volta do objeto ou use o clique. Para pontos, desenhe a caixa (ou use o clique) e depois clique em cada ponto, na ordem pedida; **Não aparece** (tecla N) pula o que está escondido. Esse tipo pede mais fotos e mais voltas que os outros e, na prática, uma placa de vídeo.
   Para defeitos, diga se cada peça é **Peça boa** ou **Com defeito**. São pelo menos 10 fotos boas para ensinar, além das guardadas para o teste, todas tiradas do mesmo jeito; as com defeito são opcionais e só conferem. **Ensinar** leva poucos minutos e não precisa dos pacotes de treino nem de placa. **Olha a foto inteira** › **Alterar** limita a procura a uma parte da foto.
   Para ler texto, o modelo atual já traz escrito o que leu: compare com o recorte de cada um e corrija. Se faltou um, desenhe uma caixa em volta dele. Na primeira vez, baixa o PP-OCRv6 Small (31 MB). Ao treinar, escolha o que ensinar: **Ler as letras**, quando ele acha o texto mas erra letras, ou **Achar o texto**, quando ele deixa passar textos. Para achar, todos os textos das fotos precisam estar marcados. Cada treino ensina uma parte e mantém a outra. A etapa **Resultados** inclui o **Modelo pronto**, para ver se melhorou. Depois de publicado e instalado no Edge, escolha-o no bloco **Inspecionar imagem**, em **Modelo de leitura** › **Treinado**.
6. Etapa **Modelos**: escolha um ou mais modelos prontos (até 6), ou um do próprio projeto para continuar o treino dele, e as **Voltas pelas fotos**. Etapa **Treino** › **Começar o treino**: eles treinam um por vez, e dá para fechar o navegador. Etapa **Resultados**: o acerto de cada um, com o melhor destacado, e a comparação de até 3 nas fotos que não entraram no treino.
7. Etapa **Publicar**: escolha o modelo e clique em **Publicar versão 1**. No Controller o projeto é um modelo só, com o nome dele, e cada nova publicação vira a próxima versão. Nada muda nos Edges: a versão aparece em **Complementos** de cada um, e um owner escolhe lá quando usar.

- Fotos sem marcação são apagadas depois de 30 dias (ajustável por projeto). As fotos não vão no backup de configuração: copie a pasta à parte.
- Se o DataHawk reiniciar no meio, o treino é perdido e precisa recomeçar.
- **Voltas pelas fotos**: **Curto** 20, **Normal** 50, **Longo** 100, ou outro número. Termina antes se parar de melhorar. **Encerrar o treino** guarda o melhor resultado até ali.
- A ligação entre o projeto e o modelo no Controller continua se o projeto mudar de nome: o modelo passa a ter o nome novo. Se já existe lá um modelo de mesmo nome que veio de outro lugar, a tela pergunta se é o mesmo ou pede para renomear o projeto. Publicar, trazer do Controller e baixar rodam em segundo plano: o andamento fica em **Tarefas**, no alto da tela.
- **Trazer do Controller** copia para o projeto um modelo que já está lá. O treino só continua a partir de uma versão que guarda o arquivo de treino; as outras servem para testar, sugerir e publicar.
- **Exportar** baixa as fotos marcadas, em COCO, numa pasta por classe ou, na leitura de texto, no formato do PaddleOCR.
- Owner, Admin e AI Trainer marcam, treinam e publicam. Viewer só vê os números. Excluir projeto, mudar o prazo das fotos e trocar a pasta é só do owner.
- As fotos vão direto do Edge para o Trainer pela porta 5443/TCP do Trainer.
- Foto de pessoa é dado pessoal: limite a área da câmera ou use **Tampar uma área**.

## 14. Backup, atualização e diagnóstico

- **Exportar backup** (owner): gera um arquivo cifrado `.dhbak` com dispositivos, variáveis, projetos, usuários e configurações. O Banco local não vai junto: ele tem o próprio backup. Não leva apêndices, logs nem a rede do sistema. Sem a senha não dá para restaurar. Arquivos feitos até a 1.0.18 que levam o banco local continuam restauráveis.
- **Backup automático**: diário, semanal ou a cada N horas, numa pasta do servidor.
- **Backup do banco local** (owner): gera um arquivo cifrado `.dhldb`, com agenda, pasta e senha próprias em **Configurar**. Em **Ver**, na mesma linha, ficam os arquivos guardados, **Exportar** e **Restaurar de um arquivo**. Restaurar troca todo o conteúdo do banco local, sem reiniciar o DataHawk; o banco de antes fica em `backup/local-before-restore.db`.
- **Backups salvos** mostra os arquivos em árvore: a instância e, dentro dela, as datas. Várias instâncias podem usar a mesma pasta.
- **Restaurar** traz tudo pausado: inicie dispositivos e projetos depois de conferir.
- **Exportar projeto** (`.dhproject`, owner) leva um projeto com tudo o que ele usa. As automações chegam pausadas e a IHM sem publicar.
- **Atualizações**: Configurações › aba **Geral** › painel **Atualizações**. Funciona sem internet com **Enviar pacote**. O serviço reinicia e volta sozinho à versão anterior se a nova não subir.
- **Baixar e aplicar**: quando há versão nova, clique em **Baixar**. O download roda em segundo plano, com o andamento no painel e em **Tarefas**, e o DataHawk continua em uso. Depois, **Aplicar** instala e reinicia o serviço. Só durante a instalação as telas de configuração ficam bloqueadas, para todos os usuários; a instalação não começa com um backup em andamento. Numa instância ligada a um Controller, o botão é **Solicitar aprovação**, também em segundo plano.
- **Verificar**: só um owner consulta o GitHub. Numa instância vinculada, a pergunta vai primeiro ao Controller. Se ele tem uma versão mais nova, basta solicitar a aprovação. Se não tem e quem clicou é um owner, a instância busca no GitHub os pacotes de todos os sistemas e os manda ao Controller; quando chegarem, a aprovação pode ser solicitada. Com o Controller fora do ar, nada é procurado. Atualize sempre o Controller antes das outras instâncias.
- Na lista de pacotes do Controller, "Validado por" e o nome de uma instância quer dizer que ela conferiu o pacote, mas o Controller não conseguiu compará-lo com o GitHub. Ele pode ser instalado; só não é aplicado sozinho no modo automático do Controller.
- **Rede**: a mudança de IP precisa ser confirmada em até 120 segundos, senão volta sozinha.

#### Painéis da aba Geral de Configurações

- Dados da instalação, no alto: botões **Renomear**, **Alterar**
- Painel **Aparência**: botões **Escuro**, **Claro**, **Sistema**
- Painel **Atualizações**: **Verificação** (opções: Manual (só quando eu clicar em Verificar) | Automática: verificar e avisar | Automática: verificar e aplicar; padrão: Manual (só quando eu clicar em Verificar)); **Incluir pré-releases** (caixa, vem desmarcada); botões **Enviar pacote**, **Verificar**, **Aplicar**, **Salvar**, **Abrir**
- Painel **Modo de operação**: botões **Trocar**
- Painel **Backup e restauração**: botões **Exportar**, **Restaurar**, **Configurar**, **Ver**, **Resetar**, **Remover**

#### Janela "Exportar backup"

Abrir: **Configurações** › **Geral** › painel **Backup e restauração** › **Exportar**.

- **Senha do arquivo (mínimo 8 caracteres)** (obrigatório; senha)
- **Confirme a senha** (obrigatório; senha)
- **Incluir a identidade da instalação (UUID, modo e certificado)** (caixa, vem marcada)
- Botões: **Exportar**

#### Janela "Restaurar backup"

Abrir: mesmo painel › **Restaurar**. Depois de **Verificar arquivo**, a tela mostra o conteúdo e pede a confirmação.

- **Arquivo de backup** (obrigatório; arquivo)
- **Senha do arquivo** (obrigatório; senha)
- Botões: **Verificar arquivo**

#### Janela "Backup automático"

Abrir: mesmo painel › **Configurar**.

- **Fazer backup automaticamente** (caixa, vem desmarcada)
- **Frequência** (opções: Todo dia | Toda semana | A cada N horas; padrão: Todo dia)
- **Horário (do servidor)** (padrão: `02:00`)
- **Pasta de destino (no servidor)** (obrigatório)
- **Manter** (padrão: `14`)
- **Senha dos arquivos (mínimo 8 caracteres)** (senha)
- **Incluir a identidade da instalação (UUID, modo e certificado)** (caixa, vem marcada)
- Com **Frequência** = Toda semana: aparece **Dia** (opções: domingo | segunda-feira | terça-feira | quarta-feira | quinta-feira | sexta-feira | sábado; padrão: domingo)
- Com **Frequência** = A cada N horas: aparece **A cada (horas)** (padrão: `24`); some **Horário (do servidor)**
- Botões: **Executar agora**, **Salvar**

#### Janela "Backup do banco local"

Abrir: mesmo painel › linha **Backup do banco local** › **Configurar**.

- **Fazer backup automaticamente** (caixa, vem desmarcada)
- **Frequência** (opções: Todo dia | Toda semana | A cada N horas; padrão: Todo dia)
- **Horário (do servidor)** (padrão: `02:00`)
- **Pasta de destino (no servidor)** (obrigatório)
- **Manter** (padrão: `14`)
- **Senha dos arquivos (mínimo 8 caracteres)** (senha)
- Com **Frequência** = Toda semana: aparece **Dia** (opções: domingo | segunda-feira | terça-feira | quarta-feira | quinta-feira | sexta-feira | sábado; padrão: domingo)
- Com **Frequência** = A cada N horas: aparece **A cada (horas)** (padrão: `24`); some **Horário (do servidor)**
- Botões: **Executar agora**, **Salvar**

#### Janelas "Exportar banco local" e "Restaurar banco local"

Abrir: mesma linha › **Ver** › **Exportar** ou **Restaurar de um arquivo**.

- **Senha do arquivo (mínimo 8 caracteres)** (obrigatório; senha)
- **Confirme a senha** (obrigatório; senha)
- Botões: **Exportar**

- **Arquivo de backup** (obrigatório; arquivo)
- **Senha do arquivo** (obrigatório; senha)
- Botões: **Restaurar**

#### Janela "Modo de operação"

Abrir: painel **Modo de operação** › **Trocar**.

- Escolha: **Gateway Standalone** (padrão): Funciona sozinho, como sempre: sem canal de gestão aberto; **Gateway Controller**: Gerencia Edge Devices: usuários centralizados, versões, atualizações, diagnóstico e manutenção; **Edge Device**: Pode ser vinculado a um Gateway Controller e passa a ser gerenciado por ele; **Analytics**: Cadastra máquinas e métricas e mostra os dados coletados. Abre uma página própria e só funciona vinculada a um Gateway Controller; **Trainer**: Reúne fotos e prepara modelos de IA. Abre uma página própria e só funciona vinculada a um Gateway Controller
- **Sua senha** (obrigatório; senha)
- Botões: **Trocar modo**

#### Janela "Enviar pacote de atualização"

Abrir: painel **Atualizações** › **Enviar pacote**.

- **2. Envie o pacote** (arquivo)
- Botões: **Abrir página de versões**, **Enviar e conferir**

#### Alterar IP

Abrir: **Configurações** › **Rede** › porta › **Alterar IP**. O botão fica travado quando o sistema não permite a mudança.

- Escolha: **Automático (DHCP)**, **IP fixo** (padrão)
- **Endereço IP** (ex.: `192.168.1.10`)
- **Máscara** (ex.: `255.255.255.0 ou /24`)
- **Gateway (opcional)** (ex.: `192.168.1.1`)
- **DNS (opcional, separados por vírgula)** (ex.: `8.8.8.8, 1.1.1.1`)
- Com **Automático (DHCP)**: some **Endereço IP**, **Máscara**, **Gateway (opcional)**, **DNS (opcional, separados por vírgula)**
- Botões: **Aplicar**

#### Apagar tudo ou remover a instalação

Só para owner e sem volta: oriente a exportar um backup antes e confirme se é isso mesmo que a pessoa quer. **Configurações** › **Geral**:

- **Resetar** (volta aos padrões de fábrica): **Sua senha**, digitar RESETAR em **Digite RESETAR para confirmar** e clicar em **Apagar tudo e reiniciar**.
- **Remover** (tira o DataHawk do computador): **Sua senha**, digitar REMOVER em **Digite REMOVER para confirmar** e clicar em **Remover deste computador**.

## 15. Limites conhecidos

| Item | Limite |
|---|---|
| Intervalo mínimo de leitura e do trigger "Sempre" | 50 ms |
| Blocos por automação | 500 |
| Tags por bloco Ler/Escrever várias tags | 64 |
| Execução de uma automação | até 10 min |
| Entradas em Fórmula, Lógica e Formatar texto | 8 |
| Clientes do TCP servidor | 8 por padrão, até 256 |
| Clientes do broker interno | 100 por padrão, ajustável |
| Fotos para ensinar defeitos | de 10 a 500 peças boas |
| Itens numa lista (Manipular lista) | 10.000 |
| Linhas de um Datasource na IHM | 200 |
| Imagem capturada por uma câmera | 10 minutos na memória |
| Arquivo de modelo de IA | 1 GB |
| Ajustes no bloco Preparar imagem | 20 |
| Fila de impressão | 1.000 trabalhos ou 200 MB, ajustável em **Limites da fila**. Com ela cheia, a impressão nova é recusada e a saída `error` do bloco diz o motivo |
| Mensagem MQTT (dispositivo e broker interno) | 5 MB por mensagem e 100 MB no total, ajustáveis por um owner |
| Bloco C# preso | Com 5 execuções que não param, o bloco fica **Bloqueado** até salvar o código corrigido ou reiniciar |
| `State` de um bloco C# | Aviso a partir de 50 MB |
| Cliente do TCP servidor que não lê os dados | Desconectado depois de 5 segundos |
| Arquivos de log | 14 dias e 1 GB no total; os mais antigos são apagados |

Não há limite fixo de dispositivos nem de tags; o tempo de resposta do CLP costuma limitar antes. O DataHawk não é de tempo real: não use para controle rápido (abaixo de 100 ms) nem malha PID crítica. Isso fica no CLP.

## 16. Problemas comuns

| Sintoma | O que verificar |
|---|---|
| Tag sem valor, "aguardando" | O olho está desligado, o dispositivo está Parado ou ainda não houve leitura |
| "Sem conexão" num CLP | IP, cabo, `ping`, firewall e porta do protocolo. Depois, **Testar conexão** |
| "Sem driver" | Instalar o apêndice em Configurações › Apêndices |
| S7-1200/1500 conecta mas não lê o DB | PUT/GET ligado, acesso otimizado desligado, número do DB e offset certos |
| Logix: tag não existe | Nome exato, tag de programa precisa do programa, path certo |
| Modbus com valor trocado | Diferença de 1 no endereço, ordem dos bytes ou tipo errado |
| Porta serial não abre | Outro programa está usando. Veja em Configurações › Rede › Portas seriais |
| Ponto TCP com erro de extração | Regra não casa com o quadro. Copie o quadro da observação e use **Testar com outro quadro** |
| Trigger não dispara | Projeto ativo? Trigger iniciado? A condição já era verdadeira (precisa passar de falsa para verdadeira)? |
| Muitas "Ignoradas" | A execução demora mais que o intervalo. Aumente o intervalo ou reduza a automação |
| Bloco "não executou" | Alguma entrada ligada ficou sem valor. Veja o bloco anterior |
| A condição não filtra | `result` ligado em ⏵. Use o bloco Se |
| Contador soma sem parar | Ele soma a cada execução. Conte na borda: trigger com borda de subida, ou Detectar mudança e Se |
| Contador zerou | É memória. Use variável com retain |
| Mudança na IHM não aparece | Faltou **Publicar** |
| Valor apagado na IHM | Tag sem comunicação ou não monitorada |
| Botão não aparece ou "sem permissão" | Perfil do usuário (seção 3) |
| Tabela não aparece na automação | Mapear em Datasources, ou criar no Banco local, e recarregar o editor |
| Não acha email ou broker | Estão em Controller › Serviços |
| Câmera RTSP ou USB não conecta | Componente de vídeo (ffmpeg) instalado em Complementos? Depois: endereço, usuário, senha e, na USB, se outro programa está usando a câmera |
| Um complemento não instala no Edge | O Controller está no ar e na 1.0.26 ou mais nova? O item já está nele? Se não, um owner precisa baixar |
| A inspeção conta errado | Luz ou reflexo mudando, fundo pouco liso, **Fundo** trocado ou tamanho mínimo e máximo. Use **Ajustar com a imagem** |
| A inspeção erra por sombra, brilho ou fundo escuro | Bloco **Preparar imagem** antes, com **Uniformizar a luz** ou **Remover ou manter cores** |
| A inspeção erra porque a peça chega girada ou fora do lugar | Na aba **Preparar imagem**, **Alinhar a peça**. A área da inspeção deve ficar dentro da peça |
| **Contar passagem** conta a menos ou a mais | Fotos muito espaçadas (use **Sempre** a cada 100 ms), objetos encostados (use um modelo de IA), tamanho mínimo e máximo ou linha mal colocada |
| A placa de vídeo não é usada | Item **Placa de vídeo** instalado neste computador? Em **Onde cada modelo roda** aparece o motivo de cada modelo. Atualize o driver |
| Tinta falhada, manchada ou suja não é contada | Em **Contar e medir objetos**, **Separar do fundo** › **Pela cor**. Depois ajuste **Densidade mínima** e **Juntar pontos a até** |
| O código de barras não é lido | Foco, luz e tamanho: a barra mais fina precisa de 2 pixels na imagem. Aproxime a câmera ou aumente a resolução |
| O texto ou o código DOT não é lido | Modelo de leitura baixado? Letras com uns 20 pixels de altura, foco e luz forte vindo de lado. Pneu inteiro na foto: **Endireitar o pneu** |
| O modelo de defeitos reprova peças boas | Junte mais fotos boas com essa variação e ensine de novo, ou aumente **Diferença aceita**. Confira se a luz ou a câmera mudou |
| O Edge não manda fotos ao Trainer | Edge ligado ao Trainer em Controller › Serviços › Trainer? Câmera ligada em **Fotos para treino**? Porta 5443 do Trainer liberada? Veja `reason` do bloco |

Para investigar: Registro do projeto, **Testar conexão**, menu **Logs** e o último valor mostrado em cada saída da automação.

## 17. Receitas

Nas ligações, `⏵` é a entrada `trigger`.

### 17.1 Ler uma temperatura do CLP e avisar por email quando passar de 80

1. Cadastre o CLP e a tag `Temperatura`. Ligue o olho.
2. Crie a conta em Controller › Serviços › Email e use **Verificar**.
3. Trigger **Baseado em valores**: observar `Temperatura`, condição **maior que**, referência 80, **Manter por** 5000 ms (evita alarme por pico).
4. Bloco **Enviar email**: conta, **Para**, assunto `Temperatura alta`, texto `Temperatura em {temp} °C às {time}`.
5. Ligação: `Gatilho.value → Enviar email.temp`.

Dispara uma vez a cada vez que passa de 80. Para lembrar enquanto continuar alta, use **Repetir a cada**.

### 17.2 Gravar um valor a cada minuto no Banco local e mostrar na IHM

1. Banco local: `CREATE TABLE temperatura (id INTEGER PRIMARY KEY, quando TEXT DEFAULT (datetime('now','localtime')), valor REAL);`
2. Trigger **Job (agendado)**, a cada 1 minuto.
3. Blocos: **Ler tag** (Temperatura) e **Inserir no banco local** (tabela `temperatura`, coluna `valor`; tire `id` e `quando` da lista de colunas).
4. Ligações: `Gatilho.firing → Ler tag.⏵`, `Ler tag.value → Inserir.valor`.
5. IHM, aba Dados, tipo **Consulta**: `SELECT substr(quando, 12, 5) AS hora, valor FROM temperatura ORDER BY id DESC LIMIT 20`.
6. Elemento **Tabela**, Linhas de = esse dado. Publique.

### 17.3 Contar peças por um sensor, com reset

1. Variável `Pecas` (Número, valor inicial 0, retain).
2. Trigger **Baseado em valores**: observar a tag do sensor, **borda de subida (0 → 1)**.
3. Blocos: **Ler variável** `Pecas`; **Fórmula** `a + 1` com 1 entrada; **Escrever variável** `Pecas`.
4. Ligações: `Gatilho.firing → Ler variável.⏵`, `Ler variável.value → Fórmula.a`, `Fórmula.result → Escrever variável.value`.
5. Reset: um Botão na IHM com **Escrever um valor**, 0 em `Pecas`, e uma pergunta de confirmação.

Peças rápidas: o pulso precisa durar mais que o scan rate da tag. Se for mais curto, conte no CLP e leia o total.

### 17.4 Botão da IHM que grava uma receita em várias tags

1. Tabela `receitas (id, nome, velocidade, temperatura)` no Banco local.
2. Automação com trigger **Sob demanda**.
3. **Consultar banco local**: `SELECT velocidade, temperatura FROM receitas WHERE id = @id`, colunas `velocidade, temperatura`.
4. **Se**: `condition` = `found`.
5. **Escrever várias tags**: as duas tags do CLP.
6. Ligações: `Gatilho.value → Consultar.id`, `Consultar.found → Se.condition`, `Consultar.velocidade → Escrever.<porta da velocidade>`, `Consultar.temperatura → Escrever.<porta da temperatura>`, `Se.then → Escrever.⏵`.
7. Na IHM, uma **Lista com layout próprio** com as linhas de `receitas`. Em **Ao tocar no item**, escolha **Disparar uma automação** e, em **Valor enviado para a automação (opcional)**, escreva `{id}`.

Teste com a máquina parada.

### 17.5 Mandar dados para uma API REST

1. Serviços › APIs › **Nova API** › **REST** › **Continuar**: URL base e autenticação. Endpoint `POST /leituras` com corpo `{"maquina": "Linha 1", "valor": {valor}, "quando": "{quando}"}`.
2. Trigger **Job**, a cada 5 minutos.
3. Blocos: **Ler tag**, **Data e hora**, **Chamar API** (o endpoint).
4. Ligações: `Gatilho.firing → Ler tag.⏵`, `Gatilho.firing → Data e hora.⏵`, `Ler tag.value → Chamar API.valor`, `Data e hora.iso → Chamar API.quando`.

### 17.6 Imprimir uma etiqueta quando uma caixa fecha

1. Serviços › Impressão: cadastre a impressora ZPL e a etiqueta com `{lote}` e `{peso}`.
2. Trigger **Baseado em valores**, borda de subida na tag de caixa pronta.
3. **Ler várias tags** (lote e peso) e **Imprimir etiqueta**.
4. Ligações: `Gatilho.firing → Ler várias tags.⏵` e cada saída para o campo de mesmo nome.

### 17.7 Contar fardos pelo peso de uma balança

Ideia: esperar o peso ficar parado por 1 segundo e comparar com o último peso contado. São três automações, sem C#.

Variáveis: `Peso_Balanca` (Número, origem no ponto da balança); com retain: `Fardo_Peso_Medio` = 5, `Fardo_Tolerancia` = 20 (%), `Fardo_Peso_Minimo` = 2, `Qtd_Esperada` = 10, `Peso_Confirmado`, `Ultimo_Peso`, `Tara`, `Qtd_Fardos` (Número, 0) e `Caixa_Aberta` (Lógico, false); sem retain: `Peso_Estavel` e `Nova_Caixa` (Lógico, false).

**Automação 1, peso estável.** Trigger **Sempre**, 100 ms.
1. Ler variável `Peso_Balanca`: `Gatilho.firing → ⏵`.
2. Detectar mudança, banda morta 0.05: recebe o peso.
3. Contador, início 0, passo 1: `Detectar mudança.changed → Contador.reset`. Conta quantos ciclos o peso ficou parado; 10 ciclos são 1 segundo.
4. Comparar **igual a** 10: `a` = `count`. Vai em `condition` de um Se, com o peso em `value`. `Se.then → Escrever variável Peso_Confirmado`. Assim o peso é gravado uma vez por parada.
5. Comparar **maior que** 10: `a` = `count`. O `result` vai em Escrever variável `Peso_Estavel`. O aviso sai um ciclo depois, com o peso já gravado.

**Automação 2, contar.** Trigger **Baseado em valores**: `Peso_Estavel`, borda de subida.
1. Ler variável (⏵ do Gatilho): `Peso_Confirmado`, `Ultimo_Peso`, `Caixa_Aberta`, `Fardo_Peso_Medio`, `Fardo_Peso_Minimo`, `Fardo_Tolerancia`.
2. Fórmula "diferença", com a = Peso_Confirmado, b = Ultimo_Peso, c = Caixa_Aberta: `c ? round(a - b, 3) : 0`.
3. Fórmula "quantidade", com a = diferença, b = peso médio, c = peso mínimo, d = tolerância: `a >= c && abs(a - max(1, round(a/b))*b) <= max(1, round(a/b))*b*d/100 ? max(1, round(a/b)) : 0`.
4. Se: quantidade em `condition` e em `value`. De `then`:
   - Ler variável `Qtd_Fardos` (⏵ = then) e Fórmula `a + b`, com b = then. O resultado vai em Escrever variável `Qtd_Fardos`.
   - Escrever variável `Ultimo_Peso`: `value` = Peso_Confirmado, ⏵ = then.
5. Caixa cheia: leia `Qtd_Esperada` (⏵ = then), Fórmula `a >= b` com o novo total, outro Se, e Escrever variável `Caixa_Aberta` com valor fixo false a partir do `then` dele.

**Automação 3, abrir a caixa.** Trigger **Baseado em valores**: `Nova_Caixa`, borda de subida.
1. Escrever variável `Nova_Caixa` = false (⏵ do Gatilho).
2. Ler `Peso_Estavel` e `Peso_Confirmado`. Se: condition = Peso_Estavel, value = Peso_Confirmado.
3. De `then`: escrever `Tara` e `Ultimo_Peso`. Do `ok` de Ultimo_Peso, escrever 0 em `Qtd_Fardos`. Do `ok` dele, escrever true em `Caixa_Aberta`.
4. De `else`: Registrar "Espere a balança estabilizar".

Conta com 5 kg e 20%: um fardo vale de 4 a 6 kg, dois valem de 8 a 12 kg. A partir de 3 fardos de uma vez as faixas se encostam e pode haver erro. Fardo retirado não é descontado.

### 17.8 Ligar uma saída por 2 segundos

Mais seguro: fazer o pulso no CLP. Pela IHM: Botão com **Pulso** de 2000 ms. Por automação: Escrever tag (valor fixo true) → `ok` em Aguardar (2000 ms) → `value` em ⏵ de Escrever tag (valor fixo false). Se o serviço parar no meio, a saída pode ficar ligada: por isso prefira o CLP.

### 17.9 Contar tampas vermelhas com uma câmera e avisar o CLP

1. Um owner instala o ffmpeg em Complementos (se a câmera for RTSP ou USB). Cadastre a câmera e use **Testar e ver a imagem**.
2. Trigger **Baseado em valores** na tag do sensor que indica a peça parada na frente da câmera, condição **borda de subida (0 → 1)**.
3. Bloco **Inspecionar imagem**: escolha a câmera e, em **Ajustar com a imagem**, **Contar e medir objetos**, a forma, o fundo, o diâmetro e, em **Cores**, vermelho. **Aplicar**.
4. Blocos **Comparar** (condição diferente de, `b` = 6, a quantidade certa) e **Escrever tag** na tag `Rejeitar`.
5. Ligações: `Gatilho.firing → Inspecionar imagem.⏵`, `Inspecionar imagem.count → Comparar.a`, `Comparar.result → Escrever tag.value`.

Teste antes com uma tag de teste: esta automação escreve no CLP. Se a câmera falhar, nada é escrito; trate a falta de resposta no CLP.

### 17.10 Conferir se o código da etiqueta é o do lote

1. Trigger igual ao da receita 17.9.
2. Blocos **Ler tag** (tag de texto com o código esperado), **Inspecionar imagem** (a câmera e, em **Ajustar com a imagem**, **Código de barras ou QR Code** com **É igual a**), **Lógica** (operação NÃO) e **Escrever tag** na tag `Rejeitar`.
3. Ligações: `Gatilho.firing → Ler tag.⏵`, `Ler tag.value → Inspecionar imagem.expected`, `Inspecionar imagem.passed → Lógica.a`, `Lógica.result → Escrever tag.value`.

Etiqueta sem código legível também reprova. Teste antes com uma tag de teste.

## 18. Perguntas frequentes

- **Onde está o manual?** Em **Configurações** › **Manual de uso** › **Abrir**. Nos editores, clique com o botão direito num bloco ou elemento e escolha **Ajuda**.
- **Como mudo a porta 5080?** No arquivo `appsettings.json` da pasta de instalação, em `"Urls": "http://0.0.0.0:5080"`. Depois reinicie o serviço e libere a porta nova no firewall.
- **Como reinicio o serviço?** Windows: Serviços do Windows, serviço `DataHawk`, ou `Restart-Service DataHawk` no PowerShell como Administrador. Linux: `sudo systemctl restart datahawk`.
- **Onde ficam os logs?** No menu **Logs** e na pasta `logs` da instalação.
- **Esqueci a senha.** Use **Esqueci minha senha** se houver conta de email configurada; senão, outro owner define uma senha nova em **Usuários**. Não ofereça formas de contornar a senha.
- **Posso abrir o DataHawk pela internet?** Não exponha a porta direto. Use VPN, ou HTTPS com um proxy reverso configurado por quem cuida da rede.
- **Preciso de internet?** Só para baixar atualizações e modelos prontos, e para serviços externos, como email em nuvem e APIs.
- **Funciona no celular?** A interface e a IHM abrem no navegador; a IHM é desenhada para uma resolução fixa.
- **Posso testar sem CLP?** Sim. Crie variáveis locais manuais, use-as no lugar das tags e mude o valor na tela Variáveis.

## 19. Perguntas que este arquivo não responde

Diga que não sabe e indique o caminho:

- preço, licença, prazo ou contrato: fale com quem forneceu o DataHawk;
- endereço de tag ou programa de um CLP específico: o manual do equipamento ou quem programou a máquina;
- funções futuras;
- erro que não está aqui: peça a mensagem completa, o print e o trecho de **Logs**.
