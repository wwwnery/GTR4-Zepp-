# Menu Apps v1.1 — Launcher Personalizado para Amazfit GTR 4

Mini-app em **Zepp OS 3.0–3.6** criado para substituir o botão superior quebrado do **Amazfit GTR 4** (firmware 7.6.0.2 / Zepp OS 3.5), reunindo em uma única lista rolável (por toque ou coroa):

- **Seus 20 apps instalados** (em cartões azul-petróleo no topo): Zepp Flow, Spotifyer, AmazWallet, Calculadora, Speed Meter, Hourly alarm, Unit conversion, Watch Storage, Body temperature, Aura Box, Shotgun Sports, Solitaire Mini, Tic-Tac-Toe, whac-a-mole, Throw the Dice, Water pipe, Sudoku Classic, Tunnel Runner, Water Puzzle e Sudoku.
- **27 apps nativos do sistema** (em cartões grafite): Treinos, Configurações, Alarme, Cronômetro, Temporizador, Música, Clima, Batimentos, SpO2, Sono, Estresse, Atividade, etc.
- **Voltar ao Mostrador** (em azul no final).

## Instalação rápida
```bash
npm install -g @zeppos/zeus-cli
zeus login
cd gtr4-launcher
zeus preview
```
Escaneie o QR Code no app Zepp (**Dispositivos > GTR 4 > Modo Desenvolvedor > Escanear**) e vincule **Menu Apps** ao botão inferior em **Configurações > Preferências > Pressionar botão inferior**.

## Observação sobre apps de terceiros
A abertura dos apps da loja usa a função `getAppIdByName()` (Zepp OS API 3.6) combinada com `launchApp()`. Se algum app de terceiros específico usar uma página inicial diferente de `page/index`, basta abrir o **Modo Desenvolvedor > Logs** no app Zepp ao tocar nele ou ajustar `url` no item correspondente em `page/index.js`.
