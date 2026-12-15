const list = document.querySelector('#project-list')
const count = document.querySelector('#project-count')
const message = document.querySelector('#project-status')
const retry = document.querySelector('#retry')
const template = document.querySelector('#project-template')
const fallback = './favicon.svg'
const text = value => typeof value === 'string' && value.trim().length > 0

function card(tool) {
  const item = template.content.firstElementChild.cloneNode(true)
  item.href = tool.path
  item.querySelector('strong').textContent = tool.name
  item.querySelector('.project-content span').textContent = tool.description
  const image = item.querySelector('img')
  const file = text(tool.icon) && tool.icon.startsWith(tool.path) ? tool.icon.slice(tool.path.length) : ''
  image.addEventListener('error', () => { image.src = fallback }, { once: true })
  image.src = /^(?:[\w-]+\/)*[\w-]+\.(svg|png|webp|jpe?g|ico)$/.test(file) ? tool.icon : fallback
  return item
}

async function loadTools() {
  retry.hidden = true
  message.textContent = '正在加载工具…'
  try {
    const response = await fetch('./tools.json', { cache: 'no-cache' })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const data = await response.json()
    if (data?.version !== 1 || !Array.isArray(data.tools)) throw new Error('工具清单格式无效')
    const seen = new Set()
    const fragment = document.createDocumentFragment()
    for (const tool of data.tools) {
      if (!text(tool?.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tool.id) ||
          tool.path !== './' + tool.id + '/' || seen.has(tool.id) ||
          !text(tool.name) || !text(tool.description) || tool.visible === false || tool.publish === false) continue
      fragment.append(card(tool))
      seen.add(tool.id)
    }
    list.replaceChildren(fragment)
    count.textContent = String(seen.size).padStart(2, '0')
    message.textContent = seen.size ? '' : '暂无可用工具'
  } catch {
    message.textContent = '工具列表加载失败，请稍后重试。'
    retry.hidden = false
  }
}

retry.addEventListener('click', loadTools)
loadTools()
