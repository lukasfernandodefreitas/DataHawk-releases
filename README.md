# DataHawk

Gateway IIoT para Windows e Linux: coleta de CLPs (Rockwell, Siemens, Modbus, OPC UA), MQTT, bancos de dados, APIs e interface web embarcada.

Este repositório contém só as **releases** (pacotes de instalação). Versão atual: **v1.0.15** ([notas e arquivos](https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/tag/v1.0.15)).

## Instalar

### Windows x64

Abra o **PowerShell como Administrador** (menu Iniciar › digite `PowerShell` › botão direito › *Executar como administrador*) e rode:

```powershell
irm https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.ps1 | iex
```

### Linux x64 (Ubuntu, Debian, RHEL, Rocky, SUSE SLES 15 e openSUSE Leap 15, com systemd)

```bash
curl -fsSL https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.sh | sudo bash
```

O instalador baixa a última versão, confere o SHA256, instala em `C:\DataHawk` ou `/opt/datahawk`, registra o serviço (inicia junto com a máquina e reinicia sozinho em caso de falha), libera a porta 5080 no firewall e aguarda o serviço responder.

Depois, abra `http://<ip-da-máquina>:5080` no navegador e crie o usuário owner na configuração inicial.

### Opções

| Windows | Linux | Efeito |
|---------|-------|--------|
| `-Version 1.2.0` | `--version 1.2.0` | Instala uma versão específica |
| `-InstallDir D:\DataHawk` | `--dir /srv/datahawk` | Outra pasta de instalação |
| `-Port 8080` | `--port 8080` | Outra porta HTTP (só na primeira instalação) |
| `-Force` | `--force` | Reinstala por cima, preservando banco, chaves e `appsettings.json` |
| `-NoFirewall` | `--no-firewall` | Não mexe no firewall |

Com opções:

```powershell
& ([scriptblock]::Create((irm https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.ps1))) -Port 8080
```

```bash
curl -fsSL https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest/download/install.sh | sudo bash -s -- --port 8080
```

## Atualizar

Na interface web, em **Sistema & Atualizações**: "Verificar atualizações" e "Aplicar atualização", ou ligue a verificação automática (só avisar ou aplicar sozinho, num horário escolhido). Não precisa de token. O atualizador faz backup e volta à versão anterior sozinho se a nova não subir.

## Instalação manual

Baixe `DataHawk-<versão>-win-x64.zip` ou `DataHawk-<versão>-linux-x64.zip` em [Releases](https://github.com/lukasfernandodefreitas/DataHawk-releases/releases/latest), confira com o `.sha256` e extraia na pasta de instalação.

## Remover

Na interface web, em **Configurações › Geral › Backup e restauração › Remover instalação** (só um owner): apaga o serviço, as regras de firewall, o programa e todos os dados. Exporte um backup antes se quiser guardar a configuração.

## Verificar e remover só o serviço

| | Windows | Linux |
|-|---------|-------|
| Estado | `Get-Service DataHawk` | `systemctl status datahawk` |
| Logs | Visualizador de Eventos › Aplicativo (fonte `DataHawk.Core`) | `journalctl -u datahawk -f` |
| Remover | `sc.exe stop DataHawk; sc.exe delete DataHawk` | `sudo systemctl disable --now datahawk && sudo rm /etc/systemd/system/datahawk.service` |
