(() => {
  const nav = document.querySelector('#page-header #nav')
  if (!nav) return
  const start = document.createElement('details')
  start.className = 'task-start'
  start.innerHTML = '<summary>Start</summary><div></div>'
  for (const link of nav.querySelectorAll('#menus a.site-page')) {
    const item = link.cloneNode(true)
    item.removeAttribute('class')
    start.lastElementChild.append(item)
  }
  nav.prepend(start)
  document.addEventListener('click', event => {
    if (!start.contains(event.target)) start.open = false
  })
  start.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      start.open = false
      start.firstElementChild.focus()
    }
  })
  const clock = document.createElement('time')
  clock.className = 'task-clock'
  nav.append(clock)
  const format = new Intl.DateTimeFormat('en-US', {hour: 'numeric', minute: '2-digit'})
  function updateClock () {
    const now = new Date()
    clock.textContent = format.format(now)
    clock.title = now.toLocaleDateString()
    setTimeout(updateClock, 60000 - now.getTime() % 60000)
  }
  updateClock()
})()
