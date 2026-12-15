// Corrige os avisos de depreciação do Sass em todos os arquivos .sass dentro de src/:
//   1) "@import '@/styles/colors.sass'" / "layout.sass"  ->  "@use ... as *"
//   2) "mix(...)"  ->  "color.mix(...)"  (com @use 'sass:color')
// Uso (na raiz do projeto):  node scripts/migrate-sass.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const IMPORT = /^[ \t]*@import\s+(['"])@\/styles\/(colors|layout)\.sass\1[ \t]*\r?\n/gm
const GLOBAL_MIX = /(?<![\w.-])mix\(/g

const walk = (dir) =>
    readdirSync(dir).flatMap((name) => {
        if (name === 'node_modules') return []
        const path = join(dir, name)
        return statSync(path).isDirectory() ? walk(path) : [path]
    })

let total = 0
for (const file of walk('src').filter((f) => f.endsWith('.sass'))) {
    const original = readFileSync(file, 'utf8')
    const modules = [...new Set([...original.matchAll(IMPORT)].map((match) => match[2]))]
    const usesMix = GLOBAL_MIX.test(original)
    GLOBAL_MIX.lastIndex = 0
    if (!modules.length && !usesMix) continue

    // @use precisa ser a primeira coisa do arquivo (antes de qualquer outra regra)
    const uses = []
    if (usesMix && !/@use\s+['"]sass:color['"]/.test(original)) uses.push("@use 'sass:color'")
    modules.forEach((m) => uses.push(`@use '@/styles/${m}.sass' as *`))

    let rest = original.replace(IMPORT, '').replace(GLOBAL_MIX, 'color.mix(')
    if (uses.length) rest = `${uses.join('\n')}\n\n${rest.replace(/^\s+/, '')}`
    writeFileSync(file, rest)
    console.log('corrigido:', file)
    total++
}
console.log(total ? `Pronto: ${total} arquivo(s).` : 'Nada para corrigir.')