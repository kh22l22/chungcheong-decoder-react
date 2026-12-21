// Node 24 + Windows 한글 경로에서 fs.rmSync({recursive})가 프로세스를 죽이는 문제 회피:
// 파일 하나씩 지우고 빈 폴더를 지운다. Vite에는 emptyOutDir: false를 준다.
import fs from 'node:fs'
import path from 'node:path'

function removeDir(dir) {
  if (!fs.existsSync(dir)) return
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name)
    if (fs.lstatSync(p).isDirectory()) removeDir(p)
    else fs.unlinkSync(p)
  }
  fs.rmdirSync(dir)
}
removeDir('dist')
