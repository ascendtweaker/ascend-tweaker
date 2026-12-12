const { execSync } = require('child_process')

const mode = process.argv[2] || 'dist'
const flag = String.fromCharCode(45, 45)
const cmd = mode === 'dir'
  ? `npx ${flag}yes electron-builder ${flag}dir`
  : `npx ${flag}yes electron-builder ${flag}win portable ${flag}x64 -c.win.signAndEditExecutable=false -c.win.verifyUpdateCodeSignature=false -c.forceCodeSigning=false`

try {
  execSync(cmd, { stdio: 'inherit', cwd: process.cwd(), env: { ...process.env, CSC_IDENTITY_AUTO_DISCOVERY: 'false' } })
} catch (error) {
  process.exit(error.status || 1)
}
