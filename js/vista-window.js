document.addEventListener('DOMContentLoaded', () => {
  let topZIndex = 0

  function openWindow(win) {
    win.classList.add('is-open')
    win.style.zIndex = String(++topZIndex)
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('.vista-taskbar a[href^="#"]')
    if (!link) return
    const target = document.getElementById(link.getAttribute('href').slice(1))
    if (target?.classList.contains('vista-window')) openWindow(target)
  })

  document.querySelectorAll('.vista-window .close').forEach((closeLink) => {
    closeLink.addEventListener('click', () => {
      const win = closeLink.closest('.vista-window')
      if (!win) return
      win.classList.remove('is-open')
      win.style.zIndex = ''
    })
  })

  const initialWindow = document.getElementById(window.location.hash.slice(1))
  if (initialWindow?.classList.contains('vista-window')) openWindow(initialWindow)

  document.querySelectorAll('.photo-explorer').forEach((explorer) => {
    const content = explorer.querySelector('.explorer-content')
    if (!content) return

    explorer.querySelectorAll('.explorer-sidebar a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault()
        const section = explorer.querySelector(link.getAttribute('href'))
        if (!section) return
        content.scrollTop += section.getBoundingClientRect().top - content.getBoundingClientRect().top
      })
    })
  })

  document.querySelectorAll('.vista-window').forEach((win) => {
    const titlebar = win.querySelector('.vista-titlebar')
    if (!titlebar) return

    let isDragging = false
    let startX = 0
    let startY = 0
    let originX = 0
    let originY = 0
    let x = 0
    let y = 0

    titlebar.addEventListener('pointerdown', (event) => {
      if (event.target.closest('.vista-win-btn')) return
      if (event.pointerType === 'mouse' && event.button !== 0) return

      isDragging = true
      startX = event.clientX
      startY = event.clientY
      originX = x
      originY = y

      titlebar.setPointerCapture(event.pointerId)
    })

    titlebar.addEventListener('pointermove', (event) => {
      if (!isDragging) return

      x = originX + (event.clientX - startX)
      y = originY + (event.clientY - startY)
      win.style.transform = `translate3d(${x}px, ${y}px, 0)`
    })

    function stopDrag(event) {
      if (!isDragging) return
      isDragging = false
      if (event?.pointerId !== undefined && titlebar.hasPointerCapture(event.pointerId)) {
        titlebar.releasePointerCapture(event.pointerId)
      }
    }

    titlebar.addEventListener('pointerup', stopDrag)
    titlebar.addEventListener('pointercancel', stopDrag)
  })
})