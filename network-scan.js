const { execSync } = require('child_process');

const DEFAULT_TARGET = {
  sn: '0355000200889ae8fa61',
  mac: '00:88:9A:E8:FA:61'
};

function normalizeMac(value) {
  return (value || '').toUpperCase().replace(/[^A-F0-9]/g, '').match(/.{1,2}/g)?.join(':') || '';
}

function getGateway() {
  try {
    const platform = process.platform;
    if (platform === 'win32') {
      const out = execSync('ipconfig', { encoding: 'utf8' });
      const match = out.match(/Default Gateway\s*\.\s*\.\s*\.\s*\.\s*:\s*(\d+\.\d+\.\d+\.\d+)/i);
      return match ? match[1] : '192.168.1.1';
    }

    const out = execSync('ip route', { encoding: 'utf8' });
    const match = out.match(/default via\s+(\d+\.\d+\.\d+\.\d+)/i);
    return match ? match[1] : '192.168.1.1';
  } catch {
    return '192.168.1.1';
  }
}

function buildCandidateIps(gateway) {
  const parts = gateway.split('.');
  if (parts.length !== 4) return [];
  const subnet = parts.slice(0, 3).join('.');
  const list = [];
  for (let i = 1; i <= 254; i++) {
    list.push(`${subnet}.${i}`);
  }
  return list;
}

function pingHost(ip) {
  try {
    const command = process.platform === 'win32'
      ? `ping -n 1 -w 250 ${ip} > nul`
      : `ping -c 1 -W 250 ${ip} > /dev/null 2>&1`;

    execSync(command, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function getArpTable() {
  try {
    let output = '';
    if (process.platform === 'win32') {
      output = execSync('arp -a', { encoding: 'utf8' });
    } else {
      output = execSync('arp -an || ip neigh', { encoding: 'utf8' });
    }
    return output;
  } catch {
    return '';
  }
}

function parseArpTable(output) {
  const rows = [];

  if (!output) return rows;

  const lines = output.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const ipMatch = trimmed.match(/(\d+\.\d+\.\d+\.\d+)/);
    const macMatch = trimmed.match(/([0-9A-Fa-f]{2}[:-])(?:[0-9A-Fa-f]{2}[:-]){4}[0-9A-Fa-f]{2}/);

    if (ipMatch && macMatch) {
      rows.push({ ip: ipMatch[1], mac: normalizeMac(macMatch[0]) });
    }
  }

  return rows;
}

function main() {
  const gateway = getGateway();
  const candidates = buildCandidateIps(gateway);
  const alive = [];

  for (const ip of candidates) {
    if (pingHost(ip)) {
      alive.push(ip);
    }
  }

  const arp = parseArpTable(getArpTable());
  const matches = arp.filter(item => {
    const isPpa = normalizeMac(item.mac) === normalizeMac(DEFAULT_TARGET.mac);
    return isPpa || alive.includes(item.ip);
  });

  console.log('Gateway:', gateway);
  console.log('Hosts vivos:', alive.length);
  console.log('Possíveis correspondências para PPA:');

  if (!matches.length) {
    console.log('Nenhuma correspondência encontrada.');
    console.log('SN alvo:', DEFAULT_TARGET.sn);
    console.log('MAC alvo:', DEFAULT_TARGET.mac);
    return;
  }

  for (const item of matches) {
    console.log(`${item.ip} -> ${item.mac}`);
  }

  console.log('SN alvo:', DEFAULT_TARGET.sn);
  console.log('MAC alvo:', DEFAULT_TARGET.mac);
}

main();