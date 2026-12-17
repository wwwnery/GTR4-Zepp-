import { createWidget, widget, align, text_style } from '@zos/ui'
import {
  launchApp,
  getAppIdByName,
  home,
  SYSTEM_APP_SPORT,
  SYSTEM_APP_SETTING,
  SYSTEM_APP_ALARM,
  SYSTEM_APP_STOPWATCH,
  SYSTEM_APP_COUNTDOWN,
  SYSTEM_APP_MUSIC,
  SYSTEM_APP_WEATHER,
  SYSTEM_APP_HR,
  SYSTEM_APP_SPO2,
  SYSTEM_APP_SLEEP,
  SYSTEM_APP_PRESSURE,
  SYSTEM_APP_STATUS,
  SYSTEM_APP_MEASUREMENT,
  SYSTEM_APP_SPORT_HISTORY,
  SYSTEM_APP_CALENDAR,
  SYSTEM_APP_FINE_PHONE,
  SYSTEM_APP_PHONE,
  SYSTEM_APP_COMPASS,
  SYSTEM_APP_ALTIMETER,
  SYSTEM_APP_BREATH,
  SYSTEM_APP_VOICE_MEMO,
  SYSTEM_APP_TODO_LIST,
  SYSTEM_APP_POMODORO,
  SYSTEM_APP_WORLD_CLOCK,
  SYSTEM_APP_CARD,
  SYSTEM_APP_CAMERA,
  SYSTEM_APP_PAI
} from '@zos/router'

// Seus 20 apps instalados pela Zepp App Store
// Usa busca por nome em ingles (getAppIdByName - Zepp OS API 3.6).
// Se algum app nao abrir automaticamente, voce pode preencher appId manualmente aqui.
const INSTALLED_APPS = [
  { name: 'Zepp Flow', searchNames: ['Zepp Flow', 'Flow'], kind: 'thirdparty' },
  { name: 'Spotifyer', searchNames: ['Spotifyer'], kind: 'thirdparty' },
  { name: 'AmazWallet', searchNames: ['AmazWallet'], kind: 'thirdparty' },
  { name: 'Calculadora', searchNames: ['Calculator', 'Calculadora'], kind: 'thirdparty' },
  { name: 'Speed Meter', searchNames: ['Speed Meter'], kind: 'thirdparty' },
  { name: 'Hourly alarm', searchNames: ['Hourly alarm', 'Hourly'], kind: 'thirdparty' },
  { name: 'Unit conversion', searchNames: ['Unit conversion', 'Unit'], kind: 'thirdparty' },
  { name: 'Watch Storage', searchNames: ['Watch Storage', 'Storage'], kind: 'thirdparty' },
  { name: 'Body temperature', searchNames: ['Body temperature', 'Body temper'], kind: 'thirdparty' },
  { name: 'Aura Box', searchNames: ['Aura Box'], kind: 'thirdparty' },
  { name: 'Shotgun Sports', searchNames: ['Shotgun'], kind: 'thirdparty' },
  { name: 'Solitaire Mini', searchNames: ['Solitaire Mini', 'Solitaire'], kind: 'thirdparty' },
  { name: 'Tic-Tac-Toe', searchNames: ['Tic-Tac-Toe'], kind: 'thirdparty' },
  { name: 'whac-a-mole', searchNames: ['whac-a-mole', 'whac'], kind: 'thirdparty' },
  { name: 'Throw the Dice', searchNames: ['Throw the Dice', 'Throw the Di', 'Dice'], kind: 'thirdparty' },
  { name: 'Water pipe', searchNames: ['Water pipe'], kind: 'thirdparty' },
  { name: 'Sudoku Classic', searchNames: ['Sudoku Classic', 'Sudoku Clas'], kind: 'thirdparty' },
  { name: 'Tunnel Runner', searchNames: ['Tunnel Runner'], kind: 'thirdparty' },
  { name: 'Water Puzzle', searchNames: ['Water Puzzle'], kind: 'thirdparty' },
  { name: 'Sudoku', searchNames: ['Sudoku'], kind: 'thirdparty' }
]

// Aplicativos nativos do sistema (Zepp OS API 3.0+)
const NATIVE_APPS = [
  { name: 'Treinos', appId: SYSTEM_APP_SPORT, kind: 'native' },
  { name: 'Configurações', appId: SYSTEM_APP_SETTING, kind: 'native' },
  { name: 'Alarme', appId: SYSTEM_APP_ALARM, kind: 'native' },
  { name: 'Cronômetro', appId: SYSTEM_APP_STOPWATCH, kind: 'native' },
  { name: 'Temporizador', appId: SYSTEM_APP_COUNTDOWN, kind: 'native' },
  { name: 'Música', appId: SYSTEM_APP_MUSIC, kind: 'native' },
  { name: 'Clima', appId: SYSTEM_APP_WEATHER, kind: 'native' },
  { name: 'Batimentos (FC)', appId: SYSTEM_APP_HR, kind: 'native' },
  { name: 'Oxigênio (SpO2)', appId: SYSTEM_APP_SPO2, kind: 'native' },
  { name: 'Sono', appId: SYSTEM_APP_SLEEP, kind: 'native' },
  { name: 'Estresse', appId: SYSTEM_APP_PRESSURE, kind: 'native' },
  { name: 'Atividade', appId: SYSTEM_APP_STATUS, kind: 'native' },
  { name: 'Medição 1 Toque', appId: SYSTEM_APP_MEASUREMENT, kind: 'native' },
  { name: 'Histórico Treinos', appId: SYSTEM_APP_SPORT_HISTORY, kind: 'native' },
  { name: 'Calendário', appId: SYSTEM_APP_CALENDAR, kind: 'native' },
  { name: 'Achar Celular', appId: SYSTEM_APP_FINE_PHONE, kind: 'native' },
  { name: 'Telefone', appId: SYSTEM_APP_PHONE, kind: 'native' },
  { name: 'Bússola', appId: SYSTEM_APP_COMPASS, kind: 'native' },
  { name: 'Barômetro', appId: SYSTEM_APP_ALTIMETER, kind: 'native' },
  { name: 'Respiração', appId: SYSTEM_APP_BREATH, kind: 'native' },
  { name: 'Gravador de Voz', appId: SYSTEM_APP_VOICE_MEMO, kind: 'native' },
  { name: 'Lista de Tarefas', appId: SYSTEM_APP_TODO_LIST, kind: 'native' },
  { name: 'Pomodoro', appId: SYSTEM_APP_POMODORO, kind: 'native' },
  { name: 'Relógio Mundial', appId: SYSTEM_APP_WORLD_CLOCK, kind: 'native' },
  { name: 'Cartões', appId: SYSTEM_APP_CARD, kind: 'native' },
  { name: 'Câmera Remota', appId: SYSTEM_APP_CAMERA, kind: 'native' },
  { name: 'PAI', appId: SYSTEM_APP_PAI, kind: 'native' }
]

const APP_ITEMS = [
  ...INSTALLED_APPS,
  ...NATIVE_APPS,
  { name: 'Voltar ao Mostrador', kind: 'home' }
]

function openThirdPartyApp(item) {
  let targetId = item.appId || 0

  if (!targetId && typeof getAppIdByName === 'function') {
    const names = item.searchNames || [item.name]
    for (let i = 0; i < names.length; i++) {
      try {
        const foundId = getAppIdByName(names[i])
        if (typeof foundId === 'number' && foundId > 0) {
          targetId = foundId
          break
        }
      } catch (e) {
        console.log('Busca falhou para:', names[i], e)
      }
    }
  }

  if (!targetId) {
    console.log('AppId nao encontrado para:', item.name)
    return
  }

  const candidateUrls = item.url ? [item.url] : ['page/index', 'pages/index', 'page/gtr-4/index']
  try {
    launchApp({ appId: targetId, url: candidateUrls[0] })
  } catch (e1) {
    try {
      launchApp({ appId: targetId })
    } catch (e2) {
      console.log('Erro ao abrir app:', item.name, targetId, e2)
    }
  }
}

Page({
  build() {
    createWidget(widget.TEXT, {
      x: 53,
      y: 28,
      w: 360,
      h: 48,
      color: 0x64b5f6,
      text_size: 32,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
      text_style: text_style.NONE,
      text: 'Menu de Apps'
    })

    const installedEnd = INSTALLED_APPS.length - 1
    const nativeStart = INSTALLED_APPS.length
    const nativeEnd = INSTALLED_APPS.length + NATIVE_APPS.length - 1
    const homeIndex = APP_ITEMS.length - 1

    createWidget(widget.SCROLL_LIST, {
      x: 53,
      y: 88,
      w: 360,
      h: 350,
      item_space: 12,
      snap_to_center: true,
      item_config: [
        {
          // Seus apps instalados (azul-petroleo)
          type_id: 1,
          item_bg_color: 0x163447,
          item_bg_radius: 24,
          text_view: [
            {
              x: 20,
              y: 0,
              w: 320,
              h: 82,
              key: 'name',
              color: 0xe3f2fd,
              text_size: 30,
              action: true
            }
          ],
          text_view_count: 1,
          item_height: 82
        },
        {
          // Apps nativos do sistema (grafite)
          type_id: 2,
          item_bg_color: 0x1e2430,
          item_bg_radius: 24,
          text_view: [
            {
              x: 20,
              y: 0,
              w: 320,
              h: 82,
              key: 'name',
              color: 0xffffff,
              text_size: 30,
              action: true
            }
          ],
          text_view_count: 1,
          item_height: 82
        },
        {
          // Voltar ao mostrador (azul destaque)
          type_id: 3,
          item_bg_color: 0x1a73e8,
          item_bg_radius: 24,
          text_view: [
            {
              x: 20,
              y: 0,
              w: 320,
              h: 82,
              key: 'name',
              color: 0xffffff,
              text_size: 30,
              action: true
            }
          ],
          text_view_count: 1,
          item_height: 82
        }
      ],
      item_config_count: 3,
      data_array: APP_ITEMS,
      data_count: APP_ITEMS.length,
      data_type_config: [
        { start: 0, end: installedEnd, type_id: 1 },
        { start: nativeStart, end: nativeEnd, type_id: 2 },
        { start: homeIndex, end: homeIndex, type_id: 3 }
      ],
      data_type_config_count: 3,
      item_click_func: (list, index) => {
        const selected = APP_ITEMS[index]
        if (!selected) return

        if (selected.kind === 'home') {
          home()
          return
        }

        if (selected.kind === 'thirdparty') {
          openThirdPartyApp(selected)
          return
        }

        try {
          launchApp({
            appId: selected.appId,
            native: true
          })
        } catch (e) {
          console.log('Erro ao abrir app nativo:', selected.name, e)
        }
      }
    })
  }
})
