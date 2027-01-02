import { useState } from 'react'
import { DataTable, Explain, Select, Stepper } from '../components/controls'
import { lazyScene, Scene3D } from '../components/Scene3D'
import { components } from '../content/devices'
import { evaluate, nvIn, type AclPacket } from '../lib/acl'
import { loginAllowed } from '../lib/kerberos'
import { poolStatus } from '../lib/raid'
import { blockedAt, devices, hopsBetween, type DeviceId } from '../lib/routing'
import { hostId24, networkId24 } from '../lib/subnet'
import { Glyph, Icon, RouterGlyph } from './icons'
import { Sequence } from './Sequence'
import { DiskButtons, doraSteps, flip } from './theory'

const C02Network = lazyScene(() => import('../scenes/C02Network'))
const C02Physical = lazyScene(() => import('../scenes/C02Physical'))
const DiskArray = lazyScene(() => import('../scenes/DiskArray'))

/* ---------- hệ thống ---------- */

const journey: { name: string; to: DeviceId; blocked?: boolean; title: string; text: string; cmd: string }[] = [
  { name: 'Nhận IP', to: 'DC02', title: 'DHCP cấp địa chỉ IP', text: 'Máy trạm chưa có địa chỉ nên gửi broadcast. R2 chuyển yêu cầu tới DC02.', cmd: 'ipconfig /all' },
  { name: 'Tìm DC', to: 'DC01', title: 'DNS xác định Domain Controller', text: 'Máy trạm truy vấn bản ghi SRV của miền c02.lab.test và nhận kết quả là DC01, DC02.', cmd: 'nslookup c02.lab.test' },
  { name: 'Xác thực', to: 'DC01', title: 'Kerberos xác thực tài khoản', text: 'DC kiểm tra mật khẩu, trạng thái khóa và khung giờ đăng nhập, sau đó cấp TGT.', cmd: 'klist' },
  { name: 'Áp GPO', to: 'DC01', title: 'GPO được áp dụng', text: 'Máy trạm tải chính sách từ DC và áp các thiết lập như ổ mạng, chặn USB.', cmd: 'gpresult /r' },
  { name: 'Mở dữ liệu', to: 'FS01', title: 'Truy cập dữ liệu trên FS01', text: 'Quyền NTFS xác định thao tác mà tài khoản được thực hiện. Dữ liệu truyền qua mạng được mã hóa bằng SMB 3.', cmd: 'net use' },
  { name: 'Lọc gói tin', to: 'WS1', blocked: true, title: 'ACL chặn truy cập vùng Lãnh đạo', text: 'Gói tin gửi tới 10.2.20.0/24 bị hủy tại interface Fa0/0 của R2.', cmd: 'show access-lists' },
]

export function JourneyFigure() {
  const [i, setI] = useState(0)
  const s = journey[i]
  return (
    <>
      <Stepper numbered items={journey.map((x) => x.name)} value={i} onChange={setI} />
      <Scene3D height={500} label={`Mạng C02 gồm bốn vùng nối qua ba router và một tường lửa. Bước ${s.name}: từ máy trạm Phòng 2 tới ${s.to}`}>
        <C02Network from="WS2" to={s.to} blocked={s.blocked} />
      </Scene3D>
      <Explain title={s.title} tone={s.blocked ? 'bad' : 'info'}>
        {s.text} Lệnh kiểm tra là <code>{s.cmd}</code>.
      </Explain>
    </>
  )
}

const views = [
  { name: 'Vật lý', title: 'Năm laptop nối vào một switch', text: 'Máy 1 chạy GNS3 với ba router, hai máy trạm, tường lửa C02-FW01 và máy quản trị C02-ADM01. Bốn laptop còn lại mỗi máy chạy một máy chủ ảo ở chế độ Bridged Adapter, nên máy chủ ảo nằm trực tiếp trên mạng của switch.' },
  { name: 'Logic', mode: 'address', title: 'Bốn vùng mạng nối qua ba router và một tường lửa', text: 'Mỗi vùng là một subnet /24 và dùng địa chỉ có octet cuối là 1 làm default gateway. Địa chỉ này nằm trên R1, R2 hoặc C02-FW01.' },
  { name: 'Dịch vụ', mode: 'service', title: 'Bốn máy chủ chia nhau các dịch vụ', text: 'DC01 và DC02 cùng chạy AD DS, DNS và DHCP để dự phòng cho nhau. SRV01 chạy web và thư. FS01 lưu dữ liệu và bản sao lưu. ADM01 nằm ở vùng quản trị, dùng để điều khiển và thu thập nhật ký của bốn máy chủ.' },
  { name: 'Luồng truy cập', mode: 'flow', title: 'Máy trạm chỉ truy cập được vùng máy chủ', text: 'Đường tô màu là lưu lượng được phép. ACL NV-IN trên R2 hủy gói tin từ vùng Phòng 2 đến Phòng 6 gửi tới vùng Lãnh đạo và vùng quản trị. C02-FW01 chặn mọi kết nối mở từ ngoài vào vùng quản trị.' },
] as const

export function ArchitectureFigure() {
  const [i, setI] = useState(0)
  const v = views[i]
  return (
    <>
      <Stepper items={views.map((x) => x.name)} value={i} onChange={setI} label="Chọn góc nhìn" />
      <Scene3D height={560} label={`Kiến trúc C02, góc nhìn ${v.name}. ${v.title}`}>
        {'mode' in v ? <C02Network mode={v.mode} /> : <C02Physical />}
      </Scene3D>
      <Explain title={v.title}>{v.text}</Explain>
    </>
  )
}

const lines = (...x: string[]) => x.map((t) => <span className="line" key={t}>{t}</span>)

export function Inventory() {
  return (
    <section className="inventory" id="danh-muc">
      <h2>Danh mục thành phần</h2>
      <DataTable
        className="cmp"
        head={['Thiết bị', 'Địa chỉ IP', 'Vai trò', 'Nơi chạy']}
        rows={components.map((c) => [c.code, c.ips.length > 1 ? lines(...c.ips) : c.ips[0], c.role, c.host])}
      />
    </section>
  )
}

/* ---------- router ---------- */

const machines = (['DC01', 'SRV01', 'FS01', 'ADM01', 'WS1', 'WS2'] as const).map((id) => ({ value: id as DeviceId, label: devices[id].name }))

export function AddressFigure() {
  const [from, setFrom] = useState<DeviceId>('WS2')
  const [to, setTo] = useState<DeviceId>('FS01')
  const a = devices[from]
  const b = devices[to]
  const hops = hopsBetween(from, to)
  const block = blockedAt(from, to)
  return (
    <>
      <div className="pair">
        <Select label="Máy gửi" value={from} options={machines} onChange={setFrom} />
        <Select label="Máy nhận" value={to} options={machines} onChange={setTo} />
      </div>
      <Scene3D height={480} label={`Đường đi của gói tin từ ${a.name} tới ${b.name}`}>
        <C02Network from={from} to={to} />
      </Scene3D>
      <div className="ips">
        <div className="ipr">
          <span>Network ID</span>
          <span>Host ID</span>
        </div>
        {[a, b].map((d, i) => (
          <div className="ipr" key={i}>
            <b>{networkId24(d.ip)}</b>
            <b>{hostId24(d.ip)}</b>
          </div>
        ))}
      </div>
      {from === to ? (
        <Explain title="Hai lựa chọn là cùng một máy">Cần chọn hai máy khác nhau.</Explain>
      ) : hops.length === 0 ? (
        <Explain tone="ok" title="Cùng Network ID, gửi trực tiếp">
          {a.name} gửi tới {b.name} qua switch, không qua router.
        </Explain>
      ) : (
        <Explain tone={block ? 'bad' : 'ok'} title={`Khác Network ID, gửi tới default gateway ${networkId24(a.ip)}.1`}>
          Đường đi là {hops.join(', ')} rồi tới {b.name}.
          {block?.reply
            ? ' Gói tin tới nơi, nhưng ACL NV-IN trên R2 hủy gói trả lời.'
            : block && ` Gói tin bị ${block.at === 'R2' ? 'ACL NV-IN hủy tại R2' : 'tường lửa C02-FW01 chặn'} nên không tới nơi.`}
        </Explain>
      )}
    </>
  )
}

/** Số hop tới từng mạng, 0 là có sẵn. Lần cập nhật thứ n đưa route n hop vào bảng. */
const ripTables: [string, [string, number, string?][]][] = [
  ['R1', [['10.2.10.0', 0], ['10.2.20.0', 0], ['172.16.12.0', 0], ['172.16.23.0', 1], ['10.2.41.0', 1], ['10.2.40.0', 1], ['10.2.30.0', 2]]],
  ['R0', [['172.16.12.0', 0], ['172.16.23.0', 0], ['10.2.41.0', 0], ['10.2.40.0', 0, 'static'], ['10.2.10.0', 1], ['10.2.20.0', 1], ['10.2.30.0', 1]]],
  ['R2', [['10.2.30.0', 0], ['172.16.23.0', 0], ['172.16.12.0', 1], ['10.2.41.0', 1], ['10.2.40.0', 1], ['10.2.10.0', 2], ['10.2.20.0', 2]]],
]
const ripNotes = [
  ['Bảng định tuyến chỉ có mạng cấu hình sẵn', 'Mỗi router biết các mạng nối trực tiếp. R0 có thêm static route tới vùng quản trị 10.2.40.0, next hop là C02-FW01. R1 chưa có route tới 10.2.30.0 nên hủy gói tin gửi tới Phòng 2.'],
  ['Router học được route từ neighbor', 'R0 nhận bảng từ R1 và R2. R0 cũng quảng bá static route 10.2.40.0 qua RIP, nên R1 và R2 biết đường tới vùng quản trị.'],
  ['Mạng hội tụ (convergence)', 'R0 quảng bá tiếp các route đã học. R1 có route tới 10.2.30.0 với metric 2 hop. Cả ba router đều có đủ 7 mạng.'],
]

export function RipFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper numbered items={['Khởi động', 'Cập nhật lần 1', 'Cập nhật lần 2']} value={i} onChange={setI} />
      <div className="rt">
        {ripTables.map(([name, routes]) => (
          <div key={name}>
            <svg viewBox="0 0 74 62" aria-hidden="true">
              <RouterGlyph x={37} y={28} />
            </svg>
            <section>
              <p>
                <b>{name}</b>
              </p>
              {routes.map(([net, hop, kind = 'connected']) =>
                hop > i ? (
                  <p key={net} className="emp">
                    chưa có
                  </p>
                ) : (
                  <p key={net} className={i > 0 && hop === i ? 'new' : ''}>
                    <code>{net}</code>
                    {hop ? `${hop} hop` : kind}
                  </p>
                ),
              )}
            </section>
          </div>
        ))}
      </div>
      <Explain title={ripNotes[i][0]}>{ripNotes[i][1]}</Explain>
    </>
  )
}

const fromP2 = (dst: string): AclPacket => ({ protocol: 'ip', src: devices.WS2.ip, dst })
const requests: { label: string; to: DeviceId; packet: AclPacket }[] = [
  { label: 'Truy cập máy trạm vùng Lãnh đạo', to: 'WS1', packet: fromP2(devices.WS1.ip) },
  { label: 'Mở thư mục trên FS01', to: 'FS01', packet: fromP2(devices.FS01.ip) },
  { label: 'Xin địa chỉ IP qua DHCP', to: 'DC02', packet: { protocol: 'udp', src: '0.0.0.0', dst: '255.255.255.255', srcPort: 'bootpc', dstPort: 'bootps' } },
  { label: 'Đăng nhập miền qua DC01', to: 'DC01', packet: fromP2(devices.DC01.ip) },
  { label: 'Kết nối tới máy quản trị ADM01', to: 'ADM01', packet: fromP2(devices.ADM01.ip) },
  { label: 'Truy cập Internet', to: 'WS1', packet: fromP2('8.8.8.8') },
]

export function NvInFigure() {
  const [i, setI] = useState(0)
  const r = requests[i]
  const { index, action } = evaluate(nvIn, r.packet)
  const denied = action === 'deny'
  return (
    <>
      <Select label="Yêu cầu từ máy trạm Phòng 2" value={i} onChange={setI} options={requests.map((x, value) => ({ value, label: x.label }))} />
      <Scene3D height={460} label={`${r.label}: gói tin ${denied ? 'bị hủy tại R2' : 'được chuyển tới vùng máy chủ'}`}>
        <C02Network from="WS2" to={r.to} blocked={denied} />
      </Scene3D>
      <ol className="rules">
        {nvIn.map((rule, k) => (
          <li key={rule.line} className={k === index ? `hit ${denied ? 'no' : ''}` : k > index ? 'skip' : ''}>
            <b>{rule.line}</b>
            <code>{rule.text}</code>
            <em>{k === index ? (denied ? 'khớp, hủy' : 'khớp, cho phép') : k < index ? 'không khớp' : 'không xét'}</em>
          </li>
        ))}
      </ol>
      {denied ? (
        <Explain tone="bad" title={`Dòng ${nvIn[index].line} hủy gói tin`}>
          Router ghi sự kiện vào log nhờ từ khóa log ở cuối dòng.
        </Explain>
      ) : (
        <Explain tone="ok" title={`Dòng ${nvIn[index].line} cho phép gói tin`}>
          Router chuyển gói tin tới vùng máy chủ.
        </Explain>
      )}
    </>
  )
}

/* ---------- DC01, DC02 ---------- */

const relayNotes = [
  <Explain key="0" title="R2 chuyển tiếp yêu cầu tới DC02">
    R2 ghi địa chỉ 10.2.30.1 vào trường <code>giaddr</code>. DC02 dựa vào trường này để chọn scope LAN-NGHIEPVU. DC01 cũng nhận một bản yêu cầu để dự phòng.
  </Explain>,
  <Explain key="1" title="DC02 đề nghị 10.2.30.21">
    Đây là địa chỉ còn trống đầu tiên của scope, vì các địa chỉ từ .1 đến .20 đã được loại.
  </Explain>,
  <Explain key="2" title="Máy trạm xin nhận 10.2.30.21">
    R2 tiếp tục chuyển gói Request tới DC02.
  </Explain>,
  <Explain key="3" title="DC02 xác nhận cấp phát">
    Máy trạm nhận kèm default gateway 10.2.30.1, DNS 10.2.10.10 và 10.2.10.11, tên miền c02.lab.test.
  </Explain>,
]

export function RelayFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper numbered items={doraSteps} value={i} onChange={setI} />
      <Sequence
        current={i}
        lanes={[{ kind: 'pc', name: 'Máy trạm' }, { kind: 'router', name: 'R2' }, { kind: 'srv', name: 'DC02' }]}
        rows={[
          [{ from: 0, to: 1, text: 'Discover', sub: 'broadcast' }, { from: 1, to: 2, text: 'unicast' }],
          [{ from: 2, to: 1 }, { from: 1, to: 0, text: 'Offer', sub: '10.2.30.21' }],
          [{ from: 0, to: 1, text: 'Request', sub: 'broadcast' }, { from: 1, to: 2, text: 'unicast' }],
          [{ from: 2, to: 1 }, { from: 1, to: 0, text: 'Acknowledge', sub: 'lease 8 ngày' }],
        ]}
      />
      {relayNotes[i]}
    </>
  )
}

const records = [
  ['c02-srv01', 'A', '10.2.10.20'],
  ['mail', 'A', '10.2.10.20'],
  ['www', 'CNAME', 'c02-srv01'],
  ['hoso', 'CNAME', 'c02-srv01'],
  ['c02.lab.test', 'MX', 'mail.c02.lab.test'],
  ['_ldap._tcp.dc._msdcs', 'SRV', 'c02-dc01, c02-dc02'],
  ['10.2.10.20', 'PTR', 'c02-srv01.c02.lab.test'],
]
const queries = [
  { label: 'Địa chỉ của www.c02.lab.test', used: [2, 0], ask: 'www.c02.lab.test', answer: '10.2.10.20' },
  { label: 'Địa chỉ của mail.c02.lab.test', used: [1], ask: 'mail.c02.lab.test', answer: '10.2.10.20' },
  { label: 'Máy chủ nhận thư của miền', used: [4, 1], ask: 'MX của c02.lab.test', answer: 'mail, 10.2.10.20' },
  { label: 'Domain Controller của miền', used: [5], ask: 'SRV _ldap', answer: 'DC01 và DC02' },
  { label: 'Tên của địa chỉ 10.2.10.20', used: [6], ask: 'PTR 10.2.10.20', answer: 'c02-srv01' },
]

export function ZoneFigure() {
  const [i, setI] = useState(0)
  const q = queries[i]
  return (
    <>
      <Select label="Truy vấn của máy trạm" value={i} onChange={setI} options={queries.map((x, value) => ({ value, label: x.label }))} />
      <div className="dia">
        <div className="bx">
          <Icon kind="pc" />
          Máy trạm
          <small>10.2.30.21</small>
        </div>
        <div className="ln" aria-live="polite">
          <b>{q.ask}</b>
          <i />
          <b>{q.answer}</b>
          <i className="bk" />
        </div>
        <div className="bx">
          <Icon kind="srv" />
          DNS
          <small>DC01, DC02</small>
        </div>
      </div>
      <div className="rec">
        {records.map(([name, type, value], k) => (
          <div key={name + type} className={q.used.includes(k) ? 'r3 on' : 'r3'}>
            <b>{name}</b>
            <span>{type}</span>
            <span>{value}</span>
          </div>
        ))}
      </div>
    </>
  )
}

const ous: Record<string, [string, string]> = {
  'c02.lab.test': ['Miền c02.lab.test', 'Ranh giới quản trị và nhân bản, chứa mọi tài khoản và máy tính của hệ thống.'],
  C02: ['OU gốc của đơn vị', 'Chứa toàn bộ OU của đơn vị, tách khỏi các container có sẵn của Windows.'],
  LanhDao: ['Tài khoản Lãnh đạo Cục', 'Liên kết GPO_U_LanhDao để ánh xạ các ổ mạng dành cho lãnh đạo.'],
  CacPhong: ['Sáu OU từ Phong1 đến Phong6', 'Chứa tài khoản cán bộ. GPO_U_CacPhong áp cho mọi phòng, mỗi phòng có thêm một GPO riêng.'],
  QuanTri: ['Hai OU TKQuanTri và TKDichVu', 'Tách tài khoản quản trị và tài khoản dịch vụ khỏi tài khoản cán bộ. Tài khoản mồi adm.backup cũng nằm trong TKQuanTri.'],
  MayTinh: ['Hai OU MayChu và MayTram', 'MayChu gồm SRV01, FS01 và ADM01. MayTram gồm hai máy trạm. Mỗi OU nhận GPO theo loại máy.'],
  Nhom: ['Hai OU NhomChung và NhomQuyen', 'Chứa các nhóm dùng để cấp quyền. OU này không liên kết GPO.'],
  'Domain Controllers': ['DC01 và DC02', 'OU có sẵn của Windows. Hai Domain Controller được giữ nguyên tại đây.'],
}

export function OuTreeFigure() {
  const [pick, setPick] = useState('CacPhong')
  const node = (name: string) => (
    <button type="button" aria-pressed={pick === name} onClick={() => setPick(name)}>
      {name}
    </button>
  )
  return (
    <div className="ad">
      <ul className="tree">
        <li>
          {node('c02.lab.test')}
          <ul>
            <li>
              {node('C02')}
              <ul>
                {['LanhDao', 'CacPhong', 'QuanTri', 'MayTinh', 'Nhom'].map((n) => (
                  <li key={n}>{node(n)}</li>
                ))}
              </ul>
            </li>
            <li>{node('Domain Controllers')}</li>
          </ul>
        </li>
      </ul>
      <Explain title={ous[pick][0]}>{ous[pick][1]}</Explain>
    </div>
  )
}

function Chain({ items }: { items: { label: string; value: string; note?: string }[] }) {
  return (
    <ol className="ch">
      {items.map((x) => (
        <li key={x.label}>
          <span>{x.label}</span>
          <div>
            <b>{x.value}</b>
            {x.note && <small>{x.note}</small>}
          </div>
        </li>
      ))}
    </ol>
  )
}

const agdlp = [
  { who: 'Cán bộ Phòng 2', chain: [['nambv', 'Cán bộ Phòng 2'], ['GG_S_P2', 'Gồm mọi cán bộ Phòng 2, thông qua các nhóm tổ'], ['DL_S_FS_P2_RW', 'Quyền đọc và sửa thư mục Phong2'], ['PhongBan\\Phong2', 'Đọc và sửa']] },
  { who: 'Cán bộ Tổ 1, Phòng 3', chain: [['khanhvq', 'Cán bộ Tổ 1, Phòng 3'], ['GG_S_P3_T1', 'Gồm cán bộ Tổ 1 của Phòng 3'], ['DL_S_FS_P3_T1_RW', 'Quyền đọc và sửa thư mục To1'], ['PhongBan\\Phong3\\To1', 'Đọc và sửa']] },
  { who: 'Lãnh đạo Cục', chain: [['annv', 'Lãnh đạo Cục'], ['GG_S_C02_LanhDaoCuc', 'Gồm các Lãnh đạo Cục'], ['DL_S_FS_P2_RO', 'Quyền đọc thư mục Phong2'], ['PhongBan\\Phong2', 'Chỉ đọc']] },
]
const agdlpLabels = ['Tài khoản', 'Nhóm Global', 'Nhóm Domain Local', 'Tài nguyên']

export function AgdlpFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper items={agdlp.map((x) => x.who)} value={i} onChange={setI} label="Chọn tài khoản" />
      <Chain items={agdlp[i].chain.map(([value, note], k) => ({ label: agdlpLabels[k], value, note }))} />
    </>
  )
}

export function ClockFigure() {
  const [skew, setSkew] = useState(2)
  const minutes = Math.abs(skew)
  return (
    <>
      <label>
        Độ lệch giữa đồng hồ máy trạm và DC01
        <input type="range" min={-10} max={10} value={skew} onChange={(e) => setSkew(+e.target.value)} aria-valuetext={`${skew < 0 ? 'chậm' : 'nhanh'} ${minutes} phút`} />
      </label>
      <div className="clk">
        <i />
        <b style={{ left: `${(skew + 10) * 5}%` }} />
        {[-5, 0, 5].map((t) => (
          <span key={t} style={{ left: `${(t + 10) * 5}%` }}>
            {t ? `${t < 0 ? 'chậm' : 'nhanh'} ${Math.abs(t)} phút` : 'khớp'}
          </span>
        ))}
      </div>
      {loginAllowed(skew) ? (
        <Explain tone="ok" title={skew ? `Lệch ${minutes} phút, đăng nhập được` : 'Đồng hồ khớp, đăng nhập được'}>
          Độ lệch nằm trong khoảng cho phép nên yêu cầu xác thực hợp lệ.
        </Explain>
      ) : (
        <Explain tone="bad" title={`Lệch ${minutes} phút, đăng nhập bị từ chối`}>
          KDC từ chối yêu cầu dù mật khẩu đúng. Cần chạy <code>w32tm /resync</code> trên máy trạm rồi đăng nhập lại.
        </Explain>
      )}
    </>
  )
}

const settings = ['Hình nền chung', 'Chặn regedit, cmd, Task Manager', 'Chặn USB và Paint', 'Tin cậy chứng chỉ web', 'Ổ P, thư mục DungChung', 'Ổ O, thư mục phòng', 'Ổ T, thư mục TrucBan']
const U = 'GPO_U_CacPhong'
const M = 'GPO_C_MayTram'
const LD = 'GPO_U_LanhDao'
const W = 'GPO_C_TinCayWeb'
const gpoUsers: { who: string; from: (string | null)[]; title: string; text: string }[] = [
  { who: 'Cán bộ Phòng 2', from: [U, U, M, W, U, 'GPO_U_P2', null], title: 'Bốn GPO có hiệu lực', text: 'GPO_U_CacPhong được liên kết vào OU cha, GPO_U_P2 vào OU Phong2, GPO_C_MayTram vào OU của máy trạm và GPO_C_TinCayWeb ở cấp miền.' },
  { who: 'Cán bộ Phòng 1', from: [U, U, M, W, U, 'GPO_U_P1', 'GPO_U_P1'], title: 'Phòng 1 có thêm ổ T', text: 'GPO_U_P1 ánh xạ thêm thư mục TrucBan vì Phòng 1 phụ trách trực ban.' },
  { who: 'Lãnh đạo Cục', from: [null, null, M, W, LD, LD, LD], title: 'Không áp hình nền và không chặn cmd', text: 'OU LanhDao không liên kết GPO_U_CacPhong. Ổ O của Lãnh đạo trỏ tới thư mục chứa dữ liệu của mọi phòng.' },
  { who: 'Hỗ trợ kỹ thuật', from: [null, null, M, W, null, null, null], title: 'Chỉ áp chính sách theo máy', text: 'adm.trangdt thuộc OU QuanTri nên dùng được cmd. USB và Paint vẫn bị chặn vì chính sách áp cho máy trạm.' },
]

export function GpoFigure() {
  const [i, setI] = useState(0)
  const u = gpoUsers[i]
  return (
    <>
      <Stepper items={gpoUsers.map((x) => x.who)} value={i} onChange={setI} label="Chọn nhóm người dùng" />
      <div className="rec w3">
        {settings.map((s, k) => (
          <div key={s} className={u.from[k] ? 'on' : 'off'}>
            <b>{s}</b>
            <span>{u.from[k] ?? 'không áp'}</span>
          </div>
        ))}
      </div>
      <Explain title={u.title}>{u.text}</Explain>
    </>
  )
}

/* ---------- FS01 ---------- */

const poolDisks = Array.from({ length: 5 }, () => ['10 GB'])

export function PoolFigure() {
  const [failed, setFailed] = useState(() => poolDisks.map(() => false))
  const toggle = (d: number) => setFailed((f) => flip(f, d))
  const n = failed.filter(Boolean).length
  const ok = poolStatus(n)
  return (
    <>
      <Scene3D height={340} label={`C02-Pool gồm 5 ổ, ${n} ổ đang hỏng`}>
        <DiskArray disks={poolDisks} failed={failed} onToggle={toggle} />
      </Scene3D>
      <DiskButtons failed={failed} onToggle={toggle} />
      <div className="sv two">
        {([['Volume F', 'ba bản dữ liệu', ok.F], ['Volume G', 'hai bản dữ liệu', ok.G]] as const).map(([name, copies, readable]) => (
          <div key={name} className={readable ? '' : 'no'}>
            <b>{name}</b>
            {copies}
            <span>{readable ? 'Đọc được' : 'Có thể mất dữ liệu'}</span>
          </div>
        ))}
      </div>
      {n === 0 ? (
        <Explain tone="ok" title="Năm ổ hoạt động bình thường">
          Trạng thái của pool là Healthy.
        </Explain>
      ) : n === 1 ? (
        <Explain tone="ok" title="Hỏng 1 ổ, cả hai volume vẫn đọc được">
          Trạng thái của virtual disk chuyển thành Degraded. Cần thêm ổ mới và chạy Repair.
        </Explain>
      ) : n === 2 ? (
        <Explain tone="bad" title="Hỏng 2 ổ, volume F vẫn đọc được">
          Volume F lưu ba bản nên chịu được hai ổ hỏng. Volume G lưu hai bản nên có thể mất dữ liệu.
        </Explain>
      ) : (
        <Explain tone="bad" title={`Hỏng ${n} ổ, vượt mức chịu lỗi`}>
          Pool ngừng hoạt động. Cần khôi phục từ bản sao lưu trên volume E.
        </Explain>
      )}
    </>
  )
}

const folders = ['Ổ P, DungChung', 'Phong2', 'Phong3, gồm To1 và To2', 'TrucBan', 'Ổ H, thư mục cá nhân']
const access = {
  read: ['chỉ đọc', 'on'],
  write: ['đọc và sửa', 'on'],
  full: ['toàn quyền', 'on'],
  hidden: ['không hiển thị', 'off'],
  denied: ['bị từ chối', 'bad'],
} as const
const accounts: { who: string; rights: (keyof typeof access)[]; title: string; text: string }[] = [
  { who: 'dungpv, Phòng 2', rights: ['read', 'write', 'hidden', 'denied', 'full'], title: 'Chỉ sửa được dữ liệu của phòng mình', text: 'Thư mục Phong3 không hiển thị vì share PhongBan bật ABE.' },
  { who: 'tuanpd, Trưởng Phòng 3', rights: ['write', 'hidden', 'write', 'denied', 'full'], title: 'Sửa được dữ liệu của cả hai tổ', text: 'Nhóm lãnh đạo Phòng 3 thuộc nhóm quyền của To1 và To2.' },
  { who: 'hoatt, Phòng 1', rights: ['write', 'hidden', 'hidden', 'write', 'full'], title: 'Có thêm quyền trên TrucBan', text: 'Phòng 1 phụ trách trực ban nên thuộc nhóm quyền đọc và sửa của thư mục này.' },
  { who: 'annv, Lãnh đạo Cục', rights: ['read', 'read', 'read', 'read', 'full'], title: 'Đọc được dữ liệu của mọi phòng', text: 'Lãnh đạo thuộc các nhóm quyền RO nên không sửa được dữ liệu của phòng.' },
]

export function FolderRightsFigure() {
  const [i, setI] = useState(0)
  const a = accounts[i]
  return (
    <>
      <Stepper items={accounts.map((x) => x.who)} value={i} onChange={setI} label="Chọn tài khoản" />
      <div className="rec w3">
        {folders.map((f, k) => {
          const [text, cls] = access[a.rights[k]]
          return (
            <div key={f} className={cls}>
              <b>{f}</b>
              <span>{text}</span>
            </div>
          )
        })}
      </div>
      <Explain title={a.title}>{a.text}</Explain>
    </>
  )
}

const recoveries = [
  ['Xóa nhầm một tệp', 'Shadow Copies của volume F', 'Người dùng mở Previous Versions, chọn thời điểm và chọn Restore'],
  ['Hỏng volume dữ liệu', 'Bản sao lưu lúc 21:00 trên volume E', 'Mở Windows Server Backup, chọn Recover và chọn ngày cần khôi phục'],
  ['Xóa nhầm tài khoản', 'AD Recycle Bin', 'Khôi phục đối tượng, giữ nguyên SID và thành viên nhóm'],
  ['Hỏng DC01', 'DC02 tiếp tục phục vụ, System State của DC01 dùng để dựng lại', 'Cài lại DC01 rồi khôi phục System State trong chế độ DSRM'],
  ['Hỏng FS01', 'Bản sao trên ổ rời K, cất ở laptop khác', 'Gắn ổ K vào máy chủ mới, mở Windows Server Backup và chọn Recover'],
  ['Xóa nhầm scope DHCP', 'Bản sao cấu hình tại C:\\Backup_DHCP trên DC02', 'Mở DHCP console, chọn máy chủ và chọn Restore'],
]

export function RecoveryFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper items={recoveries.map((r) => r[0])} value={i} onChange={setI} label="Chọn sự cố" />
      <Chain items={['Sự cố', 'Nguồn khôi phục', 'Thao tác'].map((label, k) => ({ label, value: recoveries[i][k] }))} />
    </>
  )
}

/* ---------- SRV01 ---------- */

export function IisFigure() {
  const [i, setI] = useState(0)
  const y = i ? 258 : 110
  const sites = [{ top: 84, name: 'www', note: 'trang chung' }, { top: 232, name: 'hoso', note: 'hồ sơ' }]
  return (
    <>
      <Stepper items={['www.c02.lab.test', 'hoso.c02.lab.test']} value={i} onChange={setI} label="Chọn tên trang" />
      <svg className="map" viewBox="0 0 560 330" role="img" aria-label={`Trình duyệt gửi yêu cầu tới SRV01, IIS chuyển tới site ${i ? 'hoso' : 'www'}`}>
        <rect className="z" x="176" y="6" width="378" height="318" rx="16" />
        <text x="196" y="38">SRV01</text>
        <text className="s" x="536" y="38" textAnchor="end">10.2.10.20</text>
        <path className="link" d="M96 184H210M270 184H312V110H358M312 184V258H358" />
        <path className="link on" d={`M96 184H210M270 184H312V${y}H358`} />
        <Glyph kind="web" x={50} y={158} on />
        <text x="50" y="232" textAnchor="middle">Trình</text>
        <text x="50" y="256" textAnchor="middle">duyệt</text>
        <Glyph kind="srv" x={240} y={158} />
        <text x="240" y="236" textAnchor="middle">IIS</text>
        <text className="s" x="240" y="259" textAnchor="middle">port 443</text>
        {sites.map((s, k) => (
          <g key={s.name}>
            <Glyph kind="web" x={392} y={s.top} on={k === i} />
            <text x="434" y={s.top + 22} className={k === i ? 'hot' : ''}>{s.name}</text>
            <text className="s" x="434" y={s.top + 45}>{s.note}</text>
          </g>
        ))}
      </svg>
      {i ? (
        <Explain title="Trường Host là hoso.c02.lab.test">Site C02-HoSo xác thực bằng Windows Authentication, chỉ nhận thành viên nhóm DL_S_WEB_HoSo_RO và kiểm tra quyền theo phòng trước mỗi lần xem hoặc tải tệp.</Explain>
      ) : (
        <Explain title="Trường Host là www.c02.lab.test">Site C02-Portal chứa thông tin chung, mở cho mọi tài khoản của miền qua Windows Authentication.</Explain>
      )}
    </>
  )
}

const mailboxes = [['annv', 'Lãnh đạo'], ['hoatt', 'Phòng 1'], ['tungnd', 'Phòng 1'], ['dungpv', 'Phòng 2'], ['tuanpd', 'Phòng 3'], ['thaovt', 'Phòng 5']]
const lists = [
  { name: 'toancuc', to: [0, 1, 2, 3, 4, 5], title: 'Cả sáu hộp thư nhận được thư', text: 'Nhóm toancuc gồm mọi hộp thư của hệ thống.' },
  { name: 'trucban', to: [1, 2], title: 'Hai hộp thư của Phòng 1 nhận được thư', text: 'Nhóm trucban dùng cho thông tin trực ban.' },
  { name: 'nghiepvu', to: [3, 4, 5], title: 'Các hộp thư của Phòng 2, Phòng 3 và Phòng 5 nhận được thư', text: 'Nhóm nghiepvu gồm cán bộ từ Phòng 2 đến Phòng 6 có hộp thư.' },
  { name: 'test@gmail.com', to: [], title: 'Thư không được chuyển ra ngoài', text: 'SRV01 không có kết nối Internet nên MDaemon giữ thư trong hàng đợi Remote Queue.' },
]

export function MailboxFigure() {
  const [i, setI] = useState(0)
  const l = lists[i]
  return (
    <>
      <Stepper items={lists.map((x) => x.name)} value={i} onChange={setI} label="Chọn địa chỉ nhận" />
      <div className="mb">
        {mailboxes.map(([user, room], k) => {
          const on = l.to.some((n) => n === k)
          return (
            <div key={user} className={on ? 'on' : ''}>
              <Icon kind="usr" on={on} />
              {user}
              <small>{room}</small>
            </div>
          )
        })}
      </div>
      <Explain title={l.title} tone={l.to.length ? 'ok' : 'bad'}>
        {l.text}
      </Explain>
    </>
  )
}

/* ---------- FW01, ADM01 ---------- */

const fwRules = [
  { port: 'LAN', text: 'cho phép 10.2.40.0/24 tới mọi đích' },
  { port: 'WAN', text: 'không có quy tắc cho phép, chặn mặc định' },
]
const fwCases: { label: string; from: DeviceId; to: DeviceId; title: string; text: string }[] = [
  { label: 'ADM01 mở Remote Desktop tới FS01', from: 'ADM01', to: 'FS01', title: 'Kết nối đi ra được phép', text: 'FW01 cho phép gói đầu tiên và ghi kết nối vào bảng trạng thái. Gói trả lời của FS01 khớp kết nối này nên được đi vào.' },
  { label: 'FS01 mở Remote Desktop ngược lại ADM01', from: 'FS01', to: 'ADM01', title: 'FW01 chặn kết nối từ máy chủ', text: 'Gói tin đến từ cổng WAN và không thuộc kết nối nào đã ghi. Máy chủ bị chiếm quyền cũng không mở được kết nối tới máy quản trị.' },
  { label: 'Máy Phòng 1 ping ADM01', from: 'WS1', to: 'ADM01', title: 'FW01 chặn kết nối từ Phòng 1', text: 'Chiều ngược lại thì ADM01 ping được máy Phòng 1, vì kết nối do vùng quản trị mở.' },
  { label: 'Máy Phòng 2 ping ADM01', from: 'WS2', to: 'ADM01', title: 'Gói tin bị hủy trước khi tới FW01', text: 'Dòng 40 của ACL NV-IN trên R2 hủy gói tin, nên yêu cầu này không xuất hiện trong nhật ký của tường lửa.' },
]

export function FirewallFigure() {
  const [i, setI] = useState(0)
  const c = fwCases[i]
  const block = blockedAt(c.from, c.to)
  const rule = !block ? 0 : block.at === 'FW01' ? 1 : -1
  return (
    <>
      <Select label="Kết nối" value={i} onChange={setI} options={fwCases.map((x, value) => ({ value, label: x.label }))} />
      <Scene3D height={480} label={`${c.label}: ${block ? `bị chặn tại ${block.at}` : 'được phép'}`}>
        <C02Network from={c.from} to={c.to} />
      </Scene3D>
      <ol className="rules ports">
        {fwRules.map((r, k) => (
          <li key={r.port} className={k === rule ? `hit ${block ? 'no' : ''}` : 'skip'}>
            <b>{r.port}</b>
            <code>{r.text}</code>
            <em>{k !== rule ? 'không xét' : block ? 'khớp, chặn' : 'khớp, cho phép'}</em>
          </li>
        ))}
      </ol>
      <Explain tone={block ? 'bad' : 'ok'} title={c.title}>
        {c.text}
      </Explain>
    </>
  )
}

const logCases = [
  { name: 'Mở tệp mồi', source: 'FS01', act: 'mở tệp mồi', id: '4663', what: 'Có thao tác trên tệp đang được theo dõi', alert: true, title: 'ADM01 hiện cảnh báo', text: 'Tệp mồi không phục vụ công việc, nên mọi lần truy cập đều cần kiểm tra. Sự kiện ghi tên tài khoản và loại thao tác.' },
  { name: 'Thử tài khoản mồi', source: 'DC', act: 'đăng nhập adm.backup', id: '4771', what: 'Xác thực Kerberos thất bại', alert: true, title: 'ADM01 hiện cảnh báo', text: 'Không ai được dùng adm.backup. Sự kiện ghi địa chỉ IP của máy đã thử đăng nhập.' },
  { name: 'Khóa tài khoản', source: 'DC', act: 'nhập sai 5 lần', id: '4740', what: 'Tài khoản bị khóa', alert: false, title: 'Sự kiện được lưu để tra cứu', text: 'Người dùng có thể chỉ quên mật khẩu nên hệ thống không hiện cảnh báo. Quản trị viên tìm sự kiện này trong Forwarded Events khi cần.' },
]

export function LogFigure() {
  const [i, setI] = useState(0)
  const c = logCases[i]
  return (
    <>
      <Stepper items={logCases.map((x) => x.name)} value={i} onChange={setI} label="Chọn tình huống" />
      <Sequence
        current={2}
        lanes={[{ kind: 'pc', name: 'Máy trạm' }, { kind: 'srv', name: c.source }, { kind: 'pc', name: 'ADM01' }]}
        rows={[
          [{ from: 0, to: 1, text: c.act }],
          [{ from: 2, to: 1, text: 'hỏi nhật ký' }],
          [{ from: 1, to: 2, text: `sự kiện ${c.id}` }],
        ]}
      />
      <Chain
        items={[
          { label: 'Mã sự kiện', value: c.id, note: c.what },
          { label: 'Nơi ghi', value: c.source === 'DC' ? 'DC01 hoặc DC02' : c.source, note: 'Nhật ký Security' },
          { label: 'Trên ADM01', value: 'Forwarded Events', note: c.alert ? 'Tác vụ chạy mỗi phút lọc ra và hiện hộp cảnh báo' : 'Chỉ lưu, không cảnh báo' },
        ]}
      />
      <Explain tone={c.alert ? 'bad' : 'info'} title={c.title}>
        {c.text}
      </Explain>
    </>
  )
}
