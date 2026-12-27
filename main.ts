import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const [file] = readdirSync('/input')
const s = readFileSync(`/input/${file}`, 'utf8')
const rev = l => l.endsWith('\r')
  ? [...l.slice(0, -1)].reverse().join('') + '\r'
  : [...l].reverse().join('')
const body = s.endsWith('\n') ? s.slice(0, -1) : s
const out = s ? body.split('\n').map(rev).join('\n') + '\n' : ''

writeFileSync(`/output/${file.slice(0, -3)}.out`, out)
