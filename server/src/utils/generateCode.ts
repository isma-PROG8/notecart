import { randomInt } from 'node:crypto'

const CODE_CHARACTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const CODE_LENGTH = 6

export function generateCode(): string {
  let code = ''

  for (let i = 0; i < CODE_LENGTH; i++) {
    const index = randomInt(CODE_CHARACTERS.length)
    code = code + CODE_CHARACTERS[index]
  }

  return code
}