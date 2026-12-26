export interface PrefixInfo {
  prefix: number
  /** Số bit thuộc Network ID trong từng octet. */
  networkBits: number[]
  /** Giá trị subnet mask của từng octet. */
  mask: number[]
  hostBits: number
  usableHosts: number
}

export function describePrefix(prefix: number): PrefixInfo {
  const networkBits = [0, 1, 2, 3].map((octet) => Math.max(0, Math.min(8, prefix - octet * 8)))
  const hostBits = 32 - prefix
  return {
    prefix,
    networkBits,
    mask: networkBits.map((n) => 256 - 2 ** (8 - n)),
    hostBits,
    // Trừ network address và broadcast address.
    usableHosts: 2 ** hostBits - 2,
  }
}

/** Network ID của một địa chỉ thuộc subnet /24. */
export const networkId24 = (ip: string) => ip.split('.').slice(0, 3).join('.')
export const hostId24 = (ip: string) => ip.split('.')[3]
