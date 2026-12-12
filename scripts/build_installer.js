const { execSync } = require('child_process')

const flag = String.fromCharCode(45, 45)
const cmd = `npx ${flag}yes electron-builder ${flag}win nsis ${flag}x64 ${flag}publish never -c.win.signAndEditExecutable=false -c.win.verifyUpdateCodeSignature=false -c.forceCodeSigning=false`

try {
  execSync(cmd, { stdio: 'inherit', cwd: process.cwd(), env: { ...process.env, CSC_IDENTITY_AUTO_DISCOVERY: 'false' } })
} catch (error) {
  process.exit(error.status || 1)
}
