import { createApp, ref, computed, onMounted, onBeforeUnmount } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js'

export function createPhotoSliderApp(photos = []) {
  return createApp({
    setup() {
      const slides = ref(photos)
      const currentIndex = ref(0)

      const totalSlides = computed(() => slides.value.length)

      function nextSlide() {
        if (totalSlides.value === 0) return
        currentIndex.value = (currentIndex.value + 1) % totalSlides.value
      }

      function prevSlide() {
        if (totalSlides.value === 0) return
        currentIndex.value =
          (currentIndex.value - 1 + totalSlides.value) % totalSlides.value
      }

      function goToSlide(index) {
        if (index >= 0 && index < totalSlides.value) {
          currentIndex.value = index
        }
      }

      function handleKeydown(event) {
        if (event.key === 'ArrowRight') nextSlide()
        if (event.key === 'ArrowLeft') prevSlide()
      }

      onMounted(() => {
        window.addEventListener('keydown', handleKeydown)
      })

      onBeforeUnmount(() => {
        window.removeEventListener('keydown', handleKeydown)
      })

      return {
        slides,
        currentIndex,
        nextSlide,
        prevSlide,
        goToSlide
      }
    }
  })
}