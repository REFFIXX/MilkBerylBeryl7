// The ten ports of the Flint 4: moving ports has to work on every router, and the Beryl 7 has only two.
// Its own two are in beryl-7.test.ts.
import { readFileSync } from 'node:fs';
import type { BuiltinPort } from '@/lib/api/network';

const file = new URL('../../../package/milkflint/milkflint-ui/files/boards/glinet,gl-be14000.json', import.meta.url);
const own = JSON.parse(readFileSync(file, 'utf8')) as { ports: Omit<BuiltinPort, 'role'>[] };

export const beryl7Ports: readonly BuiltinPort[] = own.ports.map((p) => ({ ...p, role: p.device === 'wan' ? 'wan' : 'lan' }));
export const beryl7Devices: readonly string[] = beryl7Ports.map((p) => p.device);
