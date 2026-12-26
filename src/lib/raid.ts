export interface RaidLevel {
  name: string
  tolerance: number
  /** Nội dung từng ổ, P là parity. */
  disks: string[][]
  title: string
  note: string
}

export const raidLevels: RaidLevel[] = [
  { name: 'RAID 0', tolerance: 0, disks: [['A1', 'B1', 'C1'], ['A2', 'B2', 'C2']], title: 'RAID 0 không chịu được ổ hỏng', note: 'Dữ liệu được chia thành stripe trên hai ổ.' },
  { name: 'RAID 1', tolerance: 1, disks: [['A', 'B', 'C'], ['A', 'B', 'C']], title: 'RAID 1 chịu được 1 ổ hỏng', note: 'Hai ổ chứa cùng một dữ liệu.' },
  { name: 'RAID 5', tolerance: 1, disks: [['A1', 'B1', 'P'], ['A2', 'P', 'C1'], ['P', 'B2', 'C2']], title: 'RAID 5 chịu được 1 ổ hỏng', note: 'Parity được phân bố trên cả ba ổ.' },
]

export const raidReadable = (level: RaidLevel, failed: number) => failed <= level.tolerance

/** C02-Pool gồm 5 ổ. F là three-way mirror, G là two-way mirror. */
export const poolStatus = (failed: number) => ({ F: failed <= 2, G: failed <= 1 })
