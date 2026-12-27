const crypto = require('crypto');
const os = require('os');
const { execSync } = require('child_process');

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let cachedMachineId = null;

function readWindowsMachineGuid() {
  if (process.platform !== 'win32') return '';
  try {
    const out = execSync(
      'reg query "HKLM\\SOFTWARE\\Microsoft\\Cryptography" /v MachineGuid',
      { encoding: 'utf-8', timeout: 2500, stdio: ['ignore', 'pipe', 'ignore'] }
    );
    const m = /MachineGuid\s+REG_SZ\s+([^\r\n]+)/i.exec(out);
    return m ? m[1].trim() : '';
  } catch {
    return '';
  }
}

/**
 * Computes a deterministic device fingerprint (M-XXXX-XXXX-XXXX).
 * NOTE: All license validation, hashing, and authorization happen exclusively
 * on the private Robotica Academy backend. No signing secrets exist in this client.
 */
function getMachineId() {
  if (cachedMachineId) return cachedMachineId;
  const guid = readWindowsMachineGuid();
  const cpuModel = (os.cpus()?.[0]?.model || 'cpu').trim();
  const raw = [
    guid,
    os.hostname(),
    process.platform,
    process.arch,
    cpuModel,
    String(os.totalmem()),
  ].join('|');
  const hash = crypto.createHash('sha256').update(raw).digest();
  let code = '';
  for (let i = 0; i < 12; i++) {
    code += ALPHABET[hash[i] % ALPHABET.length];
  }
  cachedMachineId = `M-${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8, 12)}`;
  return cachedMachineId;
}

module.exports = {
  getMachineId,
};
