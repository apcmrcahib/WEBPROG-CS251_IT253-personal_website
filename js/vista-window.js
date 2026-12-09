document.addEventListener('DOMContentLoaded', () => {
  let topZIndex = 0

  function openWindow(win) {
    win.classList.add('is-open')
    win.style.zIndex = String(++topZIndex)
  }

  document.querySelectorAll('.bento-nav a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.getAttribute('href').slice(1))
      if (target?.classList.contains('vista-window')) openWindow(target)
    })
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

  document.querySelectorAll('.photo-gallery').forEach((gallery) => {
    const track = gallery.querySelector('.photo-gallery-track')
    const slides = Array.from(gallery.querySelectorAll('.photo-gallery-slide'))
    const status = gallery.querySelector('.photo-gallery-status')
    let activeSlide = 0

    function showSlide(nextSlide) {
      activeSlide = (nextSlide + slides.length) % slides.length
      track.style.transform = `translateX(-${activeSlide * 100}%)`
      slides.forEach((slide, index) => {
        slide.setAttribute('aria-hidden', String(index !== activeSlide))
      })
      status.textContent = `${activeSlide + 1} / ${slides.length}`
    }

    gallery.querySelector('[data-gallery-previous]').addEventListener('click', () => {
      showSlide(activeSlide - 1)
    })
    gallery.querySelector('[data-gallery-next]').addEventListener('click', () => {
      showSlide(activeSlide + 1)
    })
    showSlide(activeSlide)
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

      win.classList.add('is-dragging')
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
      win.classList.remove('is-dragging')

      if (event?.pointerId !== undefined && titlebar.hasPointerCapture(event.pointerId)) {
        titlebar.releasePointerCapture(event.pointerId)
      }
    }

    titlebar.addEventListener('pointerup', stopDrag)
    titlebar.addEventListener('pointercancel', stopDrag)
  })
})