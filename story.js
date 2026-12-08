/* /zone/hanna.html — reading progress for the article page. */
(() => {
  'use strict'

  const bar = document.getElementById('readProgress')
  const article = document.querySelector('.story')
  if (bar === null || article === null) return

  let frame = 0

  const update = () => {
    frame = 0
    const rect = article.getBoundingClientRect()
    const scrollable = rect.height - window.innerHeight
    const progress = scrollable > 0 ? -rect.top / scrollable : 1
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`
  }

  const schedule = () => {
    if (frame === 0) frame = window.requestAnimationFrame(update)
  }

  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  update()
})()
