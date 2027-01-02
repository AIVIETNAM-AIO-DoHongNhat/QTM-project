import { useState } from 'react'
import { Explain, Select, Stepper, type Tone } from '../components/controls'
import { lazyScene, Scene3D } from '../components/Scene3D'
import { evaluate, orderExample } from '../lib/acl'
import { effective, levelText, type Level } from '../lib/permission'
import { raidLevels, raidReadable } from '../lib/raid'
import { hopCount, ospfCost, samplePaths } from '../lib/routing'
import { describePrefix } from '../lib/subnet'
import { Glyph, Icon, RouterGlyph, SwitchGlyph } from './icons'
import { Sequence } from './Sequence'

const Encapsulation = lazyScene(() => import('../scenes/Encapsulation'))
const RoutingPaths = lazyScene(() => import('../scenes/RoutingPaths'))
const AclGates = lazyScene(() => import('../scenes/AclGates'))
const KerberosTickets = lazyScene(() => import('../scenes/KerberosTickets'))
const DiskArray = lazyScene(() => import('../scenes/DiskArray'))

/* ---------- mở đầu ---------- */

const tcpLayers = [
  { name: 'Application', protocols: 'HTTP, DNS, DHCP, SMTP, SMB', title: 'Cung cấp giao thức cho phần mềm', text: 'Tầng này quy định định dạng và nội dung trao đổi của từng dịch vụ.' },
  { name: 'Transport', protocols: 'TCP, UDP', title: 'Chia dữ liệu thành segment, ghi port nguồn và port đích', text: 'TCP xác nhận từng segment và gửi lại segment bị mất. UDP không xác nhận nên có độ trễ thấp hơn.' },
  { name: 'Internet', protocols: 'IP, ICMP', title: 'Định địa chỉ và định tuyến', text: 'Router hoạt động ở tầng này. Lệnh ping dùng ICMP để kiểm tra kết nối.' },
  { name: 'Network Access', protocols: 'Ethernet, Wi-Fi', title: 'Truyền frame trên cáp hoặc sóng', text: 'Switch hoạt động ở tầng này và chuyển frame theo địa chỉ MAC.' },
]

export function TcpIpFigure() {
  const [i, setI] = useState(0)
  const l = tcpLayers[i]
  return (
    <>
      <Stepper items={tcpLayers.map((x) => x.name)} value={i} onChange={setI} />
      <Scene3D height={400} label={`Đóng gói dữ liệu qua bốn tầng, đang xem tầng ${l.name}`}>
        <Encapsulation active={i} />
      </Scene3D>
      <Explain title={l.title}>
        {l.text} Giao thức tiêu biểu: {l.protocols}.
      </Explain>
    </>
  )
}

const tiers = [
  { name: 'Access', title: 'Lớp Access kết nối thiết bị đầu cuối', text: 'Lớp này gồm các switch mà máy trạm, máy in và điểm phát Wi-Fi cắm vào. Người quản trị chia VLAN và giới hạn thiết bị được kết nối tại đây.' },
  { name: 'Distribution', title: 'Lớp Distribution định tuyến giữa các subnet', text: 'Lớp này gom các switch Access, định tuyến giữa các subnet và áp ACL. Vì mọi lưu lượng giữa các subnet đi qua đây, chính sách truy cập được đặt ở lớp này.' },
  { name: 'Core', title: 'Lớp Core chuyển tiếp với tốc độ cao', text: 'Lớp này nối các khối Distribution với nhau. Thiết bị Core chỉ chuyển gói tin, không áp ACL để tránh tăng độ trễ.' },
]

export function TierFigure() {
  const [i, setI] = useState(0)
  const line = (...near: number[]) => (near.includes(i) ? 'link on' : 'link')
  const accessX = [160, 270, 390, 500]
  return (
    <>
      <Stepper items={tiers.map((t) => t.name)} value={i} onChange={setI} />
      <svg className="map" viewBox="0 0 560 430" role="img" aria-label="Mô hình ba lớp Core, Distribution và Access">
        <rect className="band" x="0" y={[252, 136, 14][i]} width="560" height={[176, 100, 106][i]} rx="16" />
        <path className={line(1, 2)} d="M330 68L215 186M330 68L445 186" />
        <path className={line(0, 1)} d="M215 186L160 298M215 186L270 298M445 186L390 298M445 186L500 298" />
        <path className={line(0)} d="M160 298V366M270 298V366M390 298V366M500 298V366" />
        <RouterGlyph x={330} y={70} on={i === 2} />
        <RouterGlyph x={215} y={188} on={i === 1} />
        <RouterGlyph x={445} y={188} on={i === 1} />
        {accessX.map((x) => (
          <g key={x}>
            <SwitchGlyph x={x} y={298} on={i === 0} />
            <Glyph kind="pc" x={x} y={366} on={i === 0} />
          </g>
        ))}
        {[['Core', 74], ['Distribution', 192], ['Access', 304]].map(([t, y], k) => (
          <text key={t} x="18" y={y} className={2 - k === i ? 'hot' : ''}>
            {t}
          </text>
        ))}
      </svg>
      <Explain title={tiers[i].title}>{tiers[i].text}</Explain>
    </>
  )
}

/* ---------- lớp 1 ---------- */

const prefixes = [16, 24, 26, 30]

export function SubnetBitsFigure() {
  const [i, setI] = useState(0)
  const p = describePrefix(prefixes[i])
  return (
    <>
      <Stepper items={prefixes.map((x) => `/${x}`)} value={i} onChange={setI} label="Chọn độ dài Network ID" />
      <div className="bits">
        {p.networkBits.map((n, octet) => (
          <div key={octet}>
            <span>
              {Array.from({ length: 8 }, (_, b) => (
                <i key={b} className={b < n ? 'n' : ''} />
              ))}
            </span>
            <b>{p.mask[octet]}</b>
          </div>
        ))}
      </div>
      <Explain title={`${p.usableHosts.toLocaleString('vi')} địa chỉ dùng được`}>
        Host ID dài {p.hostBits} bit nên có 2<sup>{p.hostBits}</sup> địa chỉ. Trừ 2 địa chỉ là network address và broadcast address.
      </Explain>
    </>
  )
}

export function RoutingFigure() {
  const [i, setI] = useState(0)
  const [short, fast] = samplePaths
  return (
    <>
      <Stepper items={['RIP, theo hop count', 'OSPF, theo cost']} value={i} onChange={setI} />
      <Scene3D height={320} label="Từ router A tới D có đường qua B với băng thông 10 Mbps và đường qua C, E với băng thông 100 Mbps">
        <RoutingPaths protocol={i ? 'ospf' : 'rip'} />
      </Scene3D>
      {i ? (
        <Explain tone="ok" title={`Đường được chọn là ${fast.nodes.join(', ')}`}>
          Mỗi link 100 Mbps có cost 1, tổng là {ospfCost(fast)}. Đường qua B gồm hai link 10 Mbps, mỗi link có cost 10, tổng là {ospfCost(short)}.
        </Explain>
      ) : (
        <Explain tone="ok" title={`Đường được chọn là ${short.nodes.join(', ')}`}>
          Đường này có {hopCount(short)} link, ít hơn {hopCount(fast)} link của đường qua C và E. RIP không xét băng thông nên không phát hiện đường này chậm hơn.
        </Explain>
      )}
    </>
  )
}

export function AclOrderFigure() {
  const [order, setOrder] = useState(0)
  const [src, setSrc] = useState('192.168.1.5')
  const rules = order ? orderExample.permitFirst : orderExample.denyFirst
  const { index, action } = evaluate(rules, { protocol: 'ip', src, dst: '10.0.0.1' })
  const target = src === '192.168.1.5'
  const correct = target ? action === 'deny' : action === 'permit'
  return (
    <>
      <Stepper items={['Dòng deny đứng trước', 'Dòng deny đứng sau']} value={order} onChange={setOrder} />
      <Select
        label="Gói tin gửi từ"
        value={src}
        onChange={setSrc}
        options={[
          { value: '192.168.1.5', label: 'Máy 192.168.1.5, cần chặn' },
          { value: '192.168.1.20', label: 'Máy 192.168.1.20, được phép' },
        ]}
      />
      <Scene3D height={340} label={`Gói tin đi qua các dòng của ACL và ${action === 'deny' ? 'bị hủy' : 'được cho phép'} tại dòng ${index + 1}`}>
        <AclGates rules={rules} hit={index} action={action} />
      </Scene3D>
      <ol className="rules">
        {rules.map((r, i) => (
          <li key={r.text} className={i === index ? `hit ${action === 'deny' ? 'no' : ''}` : i > index ? 'skip' : ''}>
            <b>{i + 1}</b>
            <code>{r.text}</code>
            <em>{i === index ? (action === 'deny' ? 'khớp, hủy' : 'khớp, cho phép') : i > index ? 'không xét' : 'không khớp'}</em>
          </li>
        ))}
        <li className="skip">
          <b />
          <code>deny ip any any</code>
          <em>implicit deny</em>
        </li>
      </ol>
      {!correct ? (
        <Explain tone="bad" title="Sai yêu cầu, máy 192.168.1.5 không bị chặn">
          Dòng 1 khớp với mọi gói tin nên router dừng tại đó. Dòng 2 không được xét.
        </Explain>
      ) : target ? (
        <Explain tone="ok" title="Đúng yêu cầu, máy 192.168.1.5 bị chặn">
          Gói tin khớp dòng 1 nên bị hủy ngay. Gói tin của các máy khác không khớp dòng 1, được xét tiếp ở dòng 2 và được cho phép.
        </Explain>
      ) : (
        <Explain tone="ok" title="Máy khác được cho phép">
          {order ? 'Gói tin khớp dòng 1 và đi qua. Thứ tự này vẫn sai, vì máy 192.168.1.5 cũng khớp dòng 1.' : 'Gói tin không khớp dòng 1, được xét tiếp ở dòng 2 và được cho phép.'}
        </Explain>
      )}
    </>
  )
}

/* ---------- lớp 2 ---------- */

export const doraSteps = ['Discover', 'Offer', 'Request', 'Acknowledge']
const doraNotes = [
  ['Máy trạm tìm máy chủ DHCP', 'Máy trạm chưa có địa chỉ IP nên gửi gói broadcast trong subnet.'],
  ['Máy chủ đề nghị địa chỉ', 'Máy chủ chọn một địa chỉ còn trống trong scope và gửi cho máy trạm.'],
  ['Máy trạm xin nhận địa chỉ', 'Khi có nhiều máy chủ trả lời, gói Request cho biết máy chủ nào được chọn.'],
  ['Máy chủ xác nhận', 'Gói Acknowledge chứa subnet mask, default gateway, máy chủ DNS và thời hạn lease.'],
]

export function DoraFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper numbered items={doraSteps} value={i} onChange={setI} />
      <Sequence
        current={i}
        lanes={[{ kind: 'pc', name: 'Máy trạm' }, { kind: 'srv', name: 'Máy chủ' }]}
        rows={[
          [{ from: 0, to: 1, text: 'Discover', sub: 'broadcast, tìm máy chủ DHCP' }],
          [{ from: 1, to: 0, text: 'Offer', sub: 'đề nghị một địa chỉ' }],
          [{ from: 0, to: 1, text: 'Request', sub: 'xin nhận địa chỉ được đề nghị' }],
          [{ from: 1, to: 0, text: 'Acknowledge', sub: 'xác nhận cấp phát' }],
        ]}
      />
      <Explain title={doraNotes[i][0]}>{doraNotes[i][1]}</Explain>
    </>
  )
}

const nameParts = [['www', 'hostname'], ['example', 'domain'], ['com', 'TLD'], ['.', 'root']]
const dnsLevels = [
  { name: 'Root', part: 3, title: 'Gốc của cây tên miền', text: 'Các root server biết máy chủ quản lý từng TLD.' },
  { name: 'TLD', part: 2, title: 'Tên miền cấp cao nhất', text: 'Máy chủ của com biết máy chủ quản lý example.com.' },
  { name: 'Domain', part: 1, title: 'Tên miền của một tổ chức', text: 'Máy chủ của example.com giữ zone, chứa bản ghi của các tên bên trong.' },
  { name: 'Hostname', part: 0, title: 'Tên của một máy trong miền', text: 'Bản ghi A của www chứa địa chỉ IP cần tìm.' },
]

export function DnsNameFigure() {
  const [i, setI] = useState(0)
  const s = dnsLevels[i]
  return (
    <>
      <Stepper items={dnsLevels.map((x) => x.name)} value={i} onChange={setI} label="Chọn một cấp của tên miền" />
      <div className="nm">
        {nameParts.map(([part, kind], j) => (
          <span key={part} className={j === s.part ? 'on' : ''}>
            {part}
            <small>{kind}</small>
          </span>
        ))}
      </div>
      <Explain title={s.title}>{s.text}</Explain>
    </>
  )
}

/* ---------- lớp 3 ---------- */

const Accounts = () => (
  <div className="d">
    {[1, 2, 3].map((k) => (
      <Icon key={k} kind="usr" on />
    ))}
  </div>
)

export function WorkgroupFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper items={['Workgroup', 'Miền (domain)']} value={i} onChange={setI} />
      <div className="wg">
        {i === 1 && (
          <>
            <div className="c ds">
              <Icon kind="srv" on />
              Domain Controller
              <Accounts />
            </div>
            <div className="cn" />
          </>
        )}
        <div className="pc">
          {[1, 2, 3, 4].map((n) => (
            <div className="c" key={n}>
              <Icon kind="pc" />
              Máy {n}
              {i === 0 && <Accounts />}
            </div>
          ))}
        </div>
      </div>
      {i ? (
        <Explain tone="ok" title="3 tài khoản cho toàn mạng">
          Tài khoản được lưu trên DC. Mật khẩu đổi một lần có hiệu lực trên cả bốn máy.
        </Explain>
      ) : (
        <Explain tone="bad" title="12 tài khoản trên bốn máy">
          Mỗi máy lưu tài khoản riêng. Khi đổi mật khẩu, người dùng phải thực hiện trên từng máy.
        </Explain>
      )}
    </>
  )
}

export function GroupLinksFigure() {
  const [i, setI] = useState(0)
  const people = [34, 104, 174, 244]
  const folders = [60, 140, 220]
  const line = (x: number, y: number, a: number, b: number) => `M${x} ${y}L${a} ${b}`
  const d = i
    ? [...people.map((y) => line(156, y, 240, 139)), ...folders.map((y) => line(356, 139, 428, y))]
    : people.flatMap((y) => folders.map((f) => line(156, y, 428, f)))
  return (
    <>
      <Stepper items={['Cấp cho từng tài khoản', 'Cấp qua nhóm']} value={i} onChange={setI} />
      <svg className="map" viewBox="0 0 624 280" role="img" aria-label={i ? 'Bảy đường nối qua một nhóm' : 'Mười hai đường nối trực tiếp từ người dùng tới thư mục'}>
        <path className={i ? 'thin ok' : 'thin bad'} d={d.join('')} />
        {people.map((y, k) => (
          <g key={y}>
            <Glyph kind="usr" x={26} y={y - 24} />
            <text x="56" y={y + 6}>
              Người {k + 1}
            </text>
          </g>
        ))}
        {folders.map((y, k) => (
          <g key={y}>
            <Glyph kind="dir" x={462} y={y - 20} />
            <text x="494" y={y + 6}>
              Thư mục {k + 1}
            </text>
          </g>
        ))}
        {i === 1 && (
          <>
            <rect className="solid" x="238" y="102" width="120" height="74" rx="16" />
            <text className="inv" x="298" y="146" textAnchor="middle">
              Nhóm
            </text>
          </>
        )}
      </svg>
      {i ? (
        <Explain tone="ok" title="7 mục cấu hình">
          Thêm người thứ năm chỉ cần thêm một thành viên vào nhóm.
        </Explain>
      ) : (
        <Explain tone="bad" title="12 mục cấu hình">
          Thêm người thứ năm phải thêm quyền trên cả ba thư mục.
        </Explain>
      )}
    </>
  )
}

const kerberosSteps = [
  { name: 'Đăng nhập', title: 'Máy trạm nhận TGT', text: 'Máy trạm xác thực với KDC bằng khóa tạo từ mật khẩu. Mật khẩu không được truyền trên mạng.' },
  { name: 'Xin service ticket', title: 'Máy trạm nhận service ticket', text: 'KDC kiểm tra TGT và cấp service ticket chỉ có hiệu lực với một dịch vụ.' },
  { name: 'Truy cập', title: 'Máy chủ kiểm tra service ticket', text: 'Máy chủ giải mã vé bằng khóa của mình và xác định được người dùng.' },
]

export function KerberosFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper numbered items={kerberosSteps.map((s) => s.name)} value={i} onChange={setI} />
      <Scene3D height={350} label={`Trao đổi vé giữa máy trạm, KDC và máy chủ, bước ${kerberosSteps[i].name}`}>
        <KerberosTickets step={i} />
      </Scene3D>
      <Explain title={kerberosSteps[i].title}>{kerberosSteps[i].text}</Explain>
    </>
  )
}

const gpoLevels = [['1. Local', 'không đặt'], ['2. Site', 'không đặt'], ['3. Domain', '10 phút'], ['4. OU Kế toán', '5 phút']]

export function LsdouFigure() {
  const [i, setI] = useState(0)
  const win = i ? 2 : 3
  const lose = i ? 3 : 2
  return (
    <>
      <Stepper items={['Mặc định', 'Domain đặt Enforced']} value={i} onChange={setI} />
      <div className="lay">
        {gpoLevels.map(([level, value], j) => (
          <div key={level} className={j === win ? 'win' : j === lose ? 'lose' : ''}>
            <b>{level}</b>
            <span>{value}</span>
          </div>
        ))}
      </div>
      {i ? (
        <Explain tone="ok" title="Giá trị có hiệu lực là 10 phút">
          GPO ở cấp Domain được đặt Enforced nên GPO ở OU không ghi đè được.
        </Explain>
      ) : (
        <Explain tone="ok" title="Giá trị có hiệu lực là 5 phút">
          GPO ở OU được áp sau cùng nên ghi đè giá trị ở cấp Domain.
        </Explain>
      )}
    </>
  )
}

/* ---------- lớp 4 ---------- */

export function DiskButtons({ failed, onToggle }: { failed: boolean[]; onToggle: (i: number) => void }) {
  return (
    <div className="btns disks" role="group" aria-label="Chọn ổ để làm hỏng hoặc thay ổ">
      {failed.map((bad, i) => (
        <button key={i} type="button" className={bad ? 'dead' : ''} aria-pressed={bad} onClick={() => onToggle(i)}>
          Ổ {i + 1}
          <small>{bad ? 'hỏng' : 'chạy tốt'}</small>
        </button>
      ))}
    </div>
  )
}

export const flip = (list: boolean[], i: number) => list.map((v, j) => (j === i ? !v : v))

export function RaidFigure() {
  const [i, setI] = useState(0)
  const level = raidLevels[i]
  const [failed, setFailed] = useState(() => level.disks.map(() => false))
  const toggle = (d: number) => setFailed((f) => flip(f, d))
  const count = failed.filter(Boolean).length
  const readable = raidReadable(level, count)
  return (
    <>
      <Stepper
        items={raidLevels.map((r) => r.name)}
        value={i}
        onChange={(n) => {
          setI(n)
          setFailed(raidLevels[n].disks.map(() => false))
        }}
      />
      <Scene3D height={360} label={`${level.name} gồm ${level.disks.length} ổ, ${count} ổ đang hỏng`}>
        <DiskArray disks={level.disks} failed={failed} onToggle={toggle} />
      </Scene3D>
      <DiskButtons failed={failed} onToggle={toggle} />
      {count === 0 ? (
        <Explain title={level.title}>{level.note}</Explain>
      ) : readable ? (
        <Explain tone="ok" title="Dữ liệu vẫn đọc được">
          {level.name === 'RAID 5' ? 'Phần dữ liệu thiếu được tính lại từ parity và dữ liệu trên hai ổ còn lại. Cần thay ổ hỏng.' : 'Dữ liệu được đọc từ ổ còn lại. Cần thay ổ hỏng.'}
        </Explain>
      ) : (
        <Explain tone="bad" title="Dữ liệu bị mất">
          Số ổ hỏng vượt mức chịu lỗi. Cần khôi phục từ bản sao lưu.
        </Explain>
      )}
    </>
  )
}

export function PermissionFigure() {
  const [share, setShare] = useState<Level>(3)
  const [ntfs, setNtfs] = useState<Level>(1)
  const { network, local } = effective(share, ntfs)
  const bars: [string, Level, string?][] = [['Share', share], ['NTFS', ntfs], ['Hiệu lực', network, 'r']]
  return (
    <>
      <div className="pair">
        <Select label="Quyền Share" value={share} onChange={setShare} options={[{ value: 1, label: 'Read' }, { value: 2, label: 'Change' }, { value: 3, label: 'Full Control' }]} />
        <Select label="Quyền NTFS" value={ntfs} onChange={setNtfs} options={[{ value: 1, label: 'Read' }, { value: 2, label: 'Modify' }, { value: 3, label: 'Full Control' }]} />
      </div>
      <div className="gate">
        {bars.map(([name, level, cls]) => (
          <div key={name} className={cls}>
            <b>{name}</b>
            <i>
              <u style={{ width: `${(level / 3) * 100}%` }} />
            </i>
          </div>
        ))}
        <div>
          <span>
            <em>đọc</em>
            <em>sửa</em>
            <em>toàn quyền</em>
          </span>
        </div>
      </div>
      <Explain tone="ok" title={`Quyền hiệu lực qua mạng là ${levelText[network]}`}>
        Khi đăng nhập trực tiếp vào máy chủ, quyền hiệu lực là {levelText[local]} vì chỉ quyền NTFS được áp dụng.
      </Explain>
    </>
  )
}

const incidents = [
  { name: 'Hỏng một ổ', keep: [true, false, true], title: 'RAID duy trì dữ liệu khi hỏng một ổ', text: 'Bản chụp của Shadow Copies mặc định nằm trên cùng volume. Nếu volume không có RAID, bản chụp mất cùng dữ liệu gốc.' },
  { name: 'Xóa nhầm tệp', keep: [false, true, true], title: 'RAID không khôi phục được tệp đã xóa', text: 'Người dùng khôi phục nhanh bằng Previous Versions, dựa trên Shadow Copies.' },
  { name: 'Hỏng máy chủ', keep: [false, false, true], title: 'Chỉ bản sao lưu ở vị trí khác còn sử dụng được', text: 'RAID và Shadow Copies đều nằm trong máy chủ bị hỏng.' },
]

export function BackupFigure() {
  const [i, setI] = useState(0)
  const s = incidents[i]
  return (
    <>
      <Stepper items={incidents.map((x) => x.name)} value={i} onChange={setI} label="Chọn sự cố" />
      <div className="sv">
        {['RAID\u00a01, RAID\u00a05', 'Shadow Copies', 'Sao lưu ở vị trí khác'].map((n, j) => (
          <div key={n} className={s.keep[j] ? '' : 'no'}>
            <b>{n}</b>
            <span>{s.keep[j] ? 'Còn dữ liệu' : 'Mất dữ liệu'}</span>
          </div>
        ))}
      </div>
      <Explain title={s.title}>{s.text}</Explain>
    </>
  )
}

export function HttpFigure() {
  const [i, setI] = useState(0)
  const tone: Tone = i ? 'ok' : 'bad'
  return (
    <>
      <Stepper items={['HTTP, port 80', 'HTTPS, port 443']} value={i} onChange={setI} />
      <div className="dia">
        <div className="bx">
          <Icon kind="web" />
          Trình duyệt
        </div>
        <div className="ln">
          <b>request</b>
          <i />
          <b>response 200 OK</b>
          <i className="bk" />
        </div>
        <div className="bx">
          <Icon kind="srv" />
          Máy chủ web
        </div>
      </div>
      <div className={`wire ${tone}`}>{i ? '9f3a c17b e044 d812 5ac0 …' : 'GET /trang  Host: example.com  user=an'}</div>
      {i ? (
        <Explain tone="ok" title="Dữ liệu thu được đã mã hóa">
          Trình duyệt và máy chủ thống nhất khóa trước khi truyền. Trình duyệt kiểm tra tên, thời hạn và tổ chức cấp chứng chỉ.
        </Explain>
      ) : (
        <Explain tone="bad" title="Dữ liệu thu được ở dạng plaintext">
          Người bắt gói tin đọc được địa chỉ trang, nội dung và thông tin đăng nhập.
        </Explain>
      )}
    </>
  )
}

const mailNotes = [
  ['Gửi thư lên máy chủ A', 'MUA của người gửi kết nối tới máy chủ A bằng SMTP.'],
  ['Chuyển thư tới máy chủ B', 'Máy chủ A truy vấn bản ghi MX của miền nhận để xác định máy chủ B, sau đó chuyển thư bằng SMTP.'],
  ['Người nhận đọc thư', 'Với IMAP, thư được giữ trên máy chủ B. Với POP3, thư được tải về máy của người nhận.'],
]

export function MailFigure() {
  const [i, setI] = useState(0)
  return (
    <>
      <Stepper numbered items={['Gửi', 'Chuyển', 'Nhận']} value={i} onChange={setI} />
      <Sequence
        current={i}
        lanes={[
          { kind: 'usr', name: 'Người gửi' },
          { kind: 'srv', name: 'Máy chủ A' },
          { kind: 'srv', name: 'Máy chủ B' },
          { kind: 'usr', name: 'Người nhận' },
        ]}
        rows={[[{ from: 0, to: 1, text: 'SMTP' }], [{ from: 1, to: 2, text: 'SMTP' }], [{ from: 2, to: 3, text: 'IMAP' }]]}
      />
      <Explain title={mailNotes[i][0]}>{mailNotes[i][1]}</Explain>
    </>
  )
}

const states = [
  { name: 'Mở kết nối', out: true, text: 'kết nối mới', tone: 'ok' as Tone, title: 'Quy tắc cho phép, kết nối được ghi lại', note: 'Máy bên trong mở kết nối tới port 443. Tường lửa xét quy tắc, chuyển gói tin và thêm một dòng vào bảng trạng thái.', table: true },
  { name: 'Gói trả lời', out: false, text: 'trả lời', tone: 'ok' as Tone, title: 'Khớp bảng trạng thái, được đi vào', note: 'Địa chỉ và port của gói tin khớp dòng đã ghi, nên tường lửa không cần xét quy tắc ở chiều vào.', table: true },
  { name: 'Kết nối lạ', out: false, text: 'kết nối mới', tone: 'bad' as Tone, title: 'Không khớp dòng nào, bị chặn', note: 'Máy bên ngoài tự mở kết nối tới port 3389. Gói tin không thuộc kết nối đã ghi và không có quy tắc cho phép.', table: true },
]

export function StatefulFigure() {
  const [i, setI] = useState(0)
  const s = states[i]
  const blocked = s.tone === 'bad'
  return (
    <>
      <Stepper numbered items={states.map((x) => x.name)} value={i} onChange={setI} />
      <Sequence
        current={0}
        lanes={[{ kind: 'pc', name: 'Máy bên trong' }, { kind: 'fw', name: 'Tường lửa' }, { kind: 'srv', name: 'Máy bên ngoài' }]}
        rows={[
          s.out
            ? [{ from: 0, to: 1, text: s.text }, { from: 1, to: 2, text: 'chuyển tiếp' }]
            : blocked
              ? [{ from: 2, to: 1, text: s.text }]
              : [{ from: 2, to: 1, text: s.text }, { from: 1, to: 0, text: 'chuyển tiếp' }],
        ]}
      />
      <div className="rec">
        <div className={blocked ? 'r3' : 'r3 on'}>
          <b>10.0.1.20, port 50112</b>
          <span>TCP</span>
          <span>203.0.113.9, port 443</span>
        </div>
        {blocked && (
          <div className="r3">
            <b>203.0.113.7</b>
            <span>TCP</span>
            <span>10.0.1.20, port 3389: không có trong bảng</span>
          </div>
        )}
      </div>
      <Explain tone={s.tone} title={s.title}>
        {s.note}
      </Explain>
    </>
  )
}

const collectModes = [
  { name: 'Collector initiated', opener: 1, title: 'Máy thu thập mở kết nối', note: 'Quản trị viên khai báo danh sách máy nguồn trên máy thu thập. Phù hợp khi số máy ít và máy thu thập nằm sau tường lửa.' },
  { name: 'Source initiated', opener: 0, title: 'Máy nguồn mở kết nối', note: 'Máy nguồn nhận địa chỉ máy thu thập qua GPO rồi tự đăng ký. Phù hợp khi có nhiều máy, nhưng phải mở chiều vào tới máy thu thập.' },
]

export function CollectFigure() {
  const [i, setI] = useState(0)
  const m = collectModes[i]
  return (
    <>
      <Stepper items={collectModes.map((x) => x.name)} value={i} onChange={setI} label="Chọn kiểu thu thập" />
      <Sequence
        current={1}
        lanes={[{ kind: 'srv', name: 'Máy nguồn' }, { kind: 'pc', name: 'Máy thu thập' }]}
        rows={[[{ from: m.opener, to: 1 - m.opener, text: 'mở kết nối' }], [{ from: 0, to: 1, text: 'gửi sự kiện' }]]}
      />
      <Explain title={m.title}>{m.note}</Explain>
    </>
  )
}
