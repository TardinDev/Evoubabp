// Défile jusqu'à une section de l'accueil. Les sections chargées à la demande
// (LazyMount) s'agrandissent pendant le trajet et repoussent la cible :
// on recale la position tant qu'elle bouge, pendant 4 secondes au plus.
export function scrollToSection(id: string) {
  const target = document.getElementById(id)
  if (!target) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)

  const started = Date.now()
  let lastTop = Number.NaN
  const check = () => {
    const top = target.getBoundingClientRect().top
    const settled = Math.abs(top - lastTop) < 1
    if (settled && Math.abs(top) > 150) target.scrollIntoView({ behavior: 'auto', block: 'start' })
    lastTop = top
    if (!(settled && Math.abs(top) <= 150) && Date.now() - started < 4000) setTimeout(check, 250)
  }
  setTimeout(check, 400)
  return true
}
