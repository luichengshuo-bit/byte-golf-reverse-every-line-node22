import { readdirSync as r, readFileSync as f, writeFileSync as w } from 'node:fs'

const p = r('/input')[0], s = f(`/input/${p}`, 'utf8')
const b = s.endsWith('\n') ? s.slice(0, -1) : s
w(`/output/${p.slice(0, -3)}.out`, s ? b.split('\n').map(l => [...l].reverse().join('')).join('\n') + '\n' : '')
