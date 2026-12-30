import { createRoot } from 'react-dom/client'
import '@fontsource-variable/lora'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import './style.css'
import { useGame } from './game'
import { prepareChart } from './mapSource'

const splash = document.getElementById('splash')!
const meter = document.getElementById('meter')!
const label = document.getElementById('loading-label')!
const retry = document.getElementById('retry')!

function progress(value: number, message: string) {
  meter.setAttribute('aria-valuenow', String(value))
  meter.firstElementChild!.setAttribute('style', 'width:' + value + '%')
  label.textContent = message
}

function failed(error: unknown) {
  console.error(error)
  if (!splash.isConnected) return
  meter.hidden = true
  label.textContent = 'Không thể mở trò chơi. Hãy kiểm tra kết nối và hỗ trợ WebGL 2.'
  retry.hidden = false
  retry.onclick = () => window.location.reload()
}

async function start() {
  prepareChart()
  progress(24, 'Đang chuẩn bị hành trình…')
  const [{ World }, { Hud }] = await Promise.all([import('./World'), import('./Hud')])
  progress(58, 'Đang dựng bảy ngọn núi…')
  const unsubscribe = useGame.subscribe(({ ready }) => {
    if (!ready) return
    unsubscribe()
    // Chờ khung hình đầu tiên được vẽ xong trước khi mở màn.
    requestAnimationFrame(() => {
      progress(100, 'Sẵn sàng khám phá')
      window.setTimeout(() => {
        splash.classList.add('done')
        window.setTimeout(() => splash.remove(), 480)
      }, Math.max(380, 1650 - performance.now()))
    })
  })
  const root = createRoot(document.getElementById('root')!, { onUncaughtError: failed })
  root.render(<>
    <World onCanvasReady={() => progress(80, 'Đang mở đường lên núi Cấm…')} />
    <Hud />
  </>)
}
void start().catch(failed)
