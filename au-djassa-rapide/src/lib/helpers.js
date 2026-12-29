export const formatPrice = (n) => Number(n).toLocaleString('fr-FR') + ' FCFA'

export function timeAgo(ts) {
  const min = Math.floor((Date.now() - ts) / 60000)
  if (min < 1) return 'À l’instant'
  if (min < 60) return 'Il y a ' + min + ' min'
  const h = Math.floor(min / 60)
  if (h < 24) return 'Il y a ' + h + ' h'
  return 'Il y a ' + Math.floor(h / 24) + ' j'
}

export const digits = (s) => String(s).replace(/[^0-9]/g, '')

// Minuscules et sans accents : « Bouaké » devient « bouake », pour comparer facilement.
export const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const toIntl = (n) => {
  const d = digits(n)
  return d.length === 10 ? '225' + d : d
}

export const whatsappLink = (number, title) =>
  'https://wa.me/' + toIntl(number) + '?text=' +
  encodeURIComponent('Bonjour, cet article est-il toujours disponible ? (' + title + ')')

export const callLink = (number) => 'tel:+' + toIntl(number)

// Réduit une photo à 900 px de large pour économiser la data et l’espace de stockage.
export function shrinkImage(file, max = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
