import { describe, expect, it } from 'vitest'
import { evaluate, nvIn, orderExample, type AclPacket } from './acl'
import { loginAllowed } from './kerberos'
import { effective } from './permission'
import { poolStatus, raidLevels, raidReadable } from './raid'
import { blockedAt, choosePath, devices, hopsBetween, samplePaths, zoneOf, type DeviceId } from './routing'
import { describePrefix, networkId24 } from './subnet'

describe('subnet', () => {
  it.each([
    [16, 65534, '255.255.0.0'],
    [24, 254, '255.255.255.0'],
    [26, 62, '255.255.255.192'],
    [30, 2, '255.255.255.252'],
  ])('/%i có %i địa chỉ dùng được', (prefix, hosts, mask) => {
    const info = describePrefix(prefix)
    expect(info.usableHosts).toBe(hosts)
    expect(info.mask.join('.')).toBe(mask)
  })
  it('lấy Network ID /24', () => expect(networkId24('10.2.30.21')).toBe('10.2.30'))
})

describe('ACL NV-IN', () => {
  const ip = (dst: string): AclPacket => ({ protocol: 'ip', src: '10.2.30.21', dst })
  it.each<[string, AclPacket, number, string]>([
    ['vùng Lãnh đạo', ip('10.2.20.50'), 20, 'deny'],
    ['FS01', ip('10.2.10.30'), 30, 'permit'],
    ['DHCP', { protocol: 'udp', src: '0.0.0.0', dst: '255.255.255.255', srcPort: 'bootpc', dstPort: 'bootps' }, 10, 'permit'],
    ['DC01', ip('10.2.10.10'), 30, 'permit'],
    ['ADM01', ip('10.2.40.10'), 40, 'deny'],
    ['Internet', ip('8.8.8.8'), 40, 'deny'],
  ])('%s', (_, packet, line, action) => {
    const r = evaluate(nvIn, packet)
    expect(nvIn[r.index].line).toBe(line)
    expect(r.action).toBe(action)
  })
  it('thứ tự dòng đổi kết quả', () => {
    const p: AclPacket = { protocol: 'ip', src: '192.168.1.5', dst: '10.0.0.1' }
    expect(evaluate(orderExample.denyFirst, p).action).toBe('deny')
    expect(evaluate(orderExample.permitFirst, p).action).toBe('permit')
  })
  it('không khớp dòng nào thì bị hủy', () =>
    expect(evaluate([], ip('1.1.1.1'))).toEqual({ index: -1, action: 'deny' }))
})

describe('định tuyến', () => {
  it('RIP chọn ít hop, OSPF chọn cost nhỏ', () => {
    expect(choosePath(samplePaths, 'rip').nodes.join('')).toBe('ABD')
    expect(choosePath(samplePaths, 'ospf').nodes.join('')).toBe('ACED')
  })
  it('các chặng giữa bốn vùng C02', () => {
    expect(hopsBetween('WS2', 'FS01')).toEqual(['R2', 'R0', 'R1'])
    expect(hopsBetween('DC01', 'WS2')).toEqual(['R1', 'R0', 'R2'])
    expect(hopsBetween('WS1', 'DC01')).toEqual(['R1'])
    expect(hopsBetween('DC01', 'FS01')).toEqual([])
    expect(hopsBetween('ADM01', 'FS01')).toEqual(['FW01', 'R0', 'R1'])
    expect(hopsBetween('WS1', 'ADM01')).toEqual(['R1', 'R0', 'FW01'])
    expect(hopsBetween('ADM01', 'R0')).toEqual(['FW01', 'R0'])
    expect(hopsBetween('WS2', 'R2')).toEqual(['R2'])
  })
  it('FW01 chặn mọi kết nối mở vào vùng quản trị', () => {
    expect(blockedAt('FS01', 'ADM01')).toEqual({ at: 'FW01' })
    expect(blockedAt('WS1', 'ADM01')).toEqual({ at: 'FW01' })
    expect(blockedAt('ADM01', 'FS01')).toBeNull()
    expect(blockedAt('ADM01', 'WS1')).toBeNull()
  })
  it('gói trả lời của máy Phòng 2 bị NV-IN hủy', () => {
    expect(blockedAt('WS1', 'WS2')).toEqual({ at: 'R2', reply: true })
    expect(blockedAt('ADM01', 'WS2')).toEqual({ at: 'R2', reply: true })
    expect(blockedAt('FS01', 'WS2')).toBeNull()
  })
  it('máy Phòng 2 bị chặn đúng ở những đích mà ACL NV-IN không cho phép', () => {
    for (const id of Object.keys(devices) as DeviceId[]) {
      if (zoneOf(id) === 'staff') continue
      const { action } = evaluate(nvIn, { protocol: 'ip', src: devices.WS2.ip, dst: devices[id].ip })
      expect(blockedAt('WS2', id)?.at === 'R2', id).toBe(action === 'deny')
    }
  })
})

describe('RAID và pool', () => {
  it.each([[0, 0], [1, 1], [2, 1]])('level thứ %i chịu %i ổ hỏng', (i, n) => {
    expect(raidReadable(raidLevels[i], n)).toBe(true)
    expect(raidReadable(raidLevels[i], n + 1)).toBe(false)
  })
  it('C02-Pool', () =>
    expect([0, 1, 2, 3].map(poolStatus)).toEqual([
      { F: true, G: true }, { F: true, G: true }, { F: true, G: false }, { F: false, G: false },
    ]))
})

it('quyền hiệu lực là mức chặt hơn', () => {
  expect(effective(3, 1)).toEqual({ network: 1, local: 1 })
  expect(effective(1, 3)).toEqual({ network: 1, local: 3 })
})

it('Kerberos cho lệch tối đa 5 phút', () =>
  expect([0, 5, -5, 6, -6].map(loginAllowed)).toEqual([true, true, true, false, false]))
