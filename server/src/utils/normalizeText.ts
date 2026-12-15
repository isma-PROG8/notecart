export function normalizeText(text: string): string {
  const cleanText = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

  const words = cleanText.split(/\s+/)

  const singularWords = words.map(function (word) {
    if (word.endsWith('s')) {
      return word.slice(0, -1)
    }
    return word
  })

  return singularWords.join(' ')
}