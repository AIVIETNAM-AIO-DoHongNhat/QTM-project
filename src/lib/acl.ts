export interface AclPacket {
  protocol: 'ip' | 'udp'
  src: string
  dst: string
  srcPort?: string
  dstPort?: string
}

export interface AclRule {
  line: number
  action: 'permit' | 'deny'
  protocol: 'ip' | 'udp'
  /** 'any', một địa chỉ, hoặc ba octet đầu của subnet /24. */
  src: string
  dst: string
  srcPort?: string
  dstPort?: string
  text: string
}

const matchAddress = (rule: string, ip: string) =>
  rule === 'any' || rule === ip || (rule.split('.').length === 3 && ip.startsWith(rule + '.'))

export const matches = (r: AclRule, p: AclPacket) =>
  (r.protocol === 'ip' || r.protocol === p.protocol) &&
  matchAddress(r.src, p.src) &&
  matchAddress(r.dst, p.dst) &&
  (!r.srcPort || r.srcPort === p.srcPort) &&
  (!r.dstPort || r.dstPort === p.dstPort)

/** Xét lần lượt từ dòng đầu. index = -1 là rơi vào implicit deny. */
export function evaluate(rules: AclRule[], packet: AclPacket) {
  const index = rules.findIndex((r) => matches(r, packet))
  return { index, action: index < 0 ? ('deny' as const) : rules[index].action }
}

export const nvIn: AclRule[] = [
  { line: 10, action: 'permit', protocol: 'udp', src: 'any', dst: 'any', srcPort: 'bootpc', dstPort: 'bootps', text: 'permit udp any eq bootpc any eq bootps' },
  { line: 20, action: 'deny', protocol: 'ip', src: '10.2.30', dst: '10.2.20', text: 'deny ip 10.2.30.0 0.0.0.255 10.2.20.0 0.0.0.255 log' },
  { line: 30, action: 'permit', protocol: 'ip', src: '10.2.30', dst: '10.2.10', text: 'permit ip 10.2.30.0 0.0.0.255 10.2.10.0 0.0.0.255' },
  { line: 40, action: 'deny', protocol: 'ip', src: 'any', dst: 'any', text: 'deny ip any any log' },
]

const denyHost: AclRule = { line: 1, action: 'deny', protocol: 'ip', src: '192.168.1.5', dst: 'any', text: 'deny ip host 192.168.1.5 any' }
const permitAll: AclRule = { line: 2, action: 'permit', protocol: 'ip', src: 'any', dst: 'any', text: 'permit ip any any' }

export const orderExample = {
  denyFirst: [denyHost, permitAll],
  permitFirst: [permitAll, denyHost],
}
