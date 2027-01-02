import type { ReactNode } from 'react'
import { raidLevels } from '../lib/raid'
import { Glyph, Icon, type IconKind, RouterGlyph, SwitchGlyph } from './icons'
import { Sequence } from './Sequence'

/*
 * Hình minh họa tĩnh, mỗi hình giải thích một ý mà hình tương tác của bài chưa thể hiện.
 * Dựng bằng HTML để tự xếp dọc trên điện thoại mà chữ không bị thu nhỏ.
 */

/* ---------- mảnh ghép dùng chung ---------- */

type Kind = IconKind | 'router' | 'switch'

function Pic({ kind, on }: { kind: Kind; on?: boolean }) {
  if (kind !== 'router' && kind !== 'switch') return <Icon kind={kind} on={on} />
  const Shape = kind === 'router' ? RouterGlyph : SwitchGlyph
  return (
    <svg className="icon" viewBox={kind === 'router' ? '-37 -27 74 54' : '-46 -32 92 64'} aria-hidden="true">
      <Shape x={0} y={0} on={on} />
    </svg>
  )
}

interface NodeProps {
  kind?: Kind
  /** Lớp kiểm tra, vẽ bằng ô chữ thay cho hình thiết bị. */
  gate?: string
  ghost?: boolean
  on?: boolean
  tag?: string
  name: ReactNode
  children?: ReactNode
}

function Node({ kind, gate, ghost, on, tag, name, children }: NodeProps) {
  return (
    <div className="v-node">
      <div className="v-pic">{kind ? <Pic kind={kind} on={on} /> : <span className={ghost ? 'v-gate ghost' : 'v-gate'}>{gate}</span>}</div>
      <div>
        {tag && <em>{tag}</em>}
        <b>{name}</b>
        {children && <small>{children}</small>}
      </div>
    </div>
  )
}

function Arrow({ label, sub, dir = 'to' }: { label?: string; sub?: string; dir?: 'to' | 'back' | 'both' }) {
  return (
    <div className={`v-arrow ${dir}`}>
      <i />
      {label && <span>{label}</span>}
      {sub && <span className="sub">{sub}</span>}
    </div>
  )
}

/**
 * Chuỗi thiết bị nối bằng mũi tên. `size` là số thiết bị để biết khi nào đủ chỗ xếp ngang,
 * `short` dùng cho chuỗi ít chữ, xếp ngang được cả trên điện thoại.
 */
const Flow = ({ size, short, children }: { size: 2 | 3 | 4; short?: boolean; children: ReactNode }) => (
  <div className={`v-flow n${size}${short ? ' short' : ''}`}>{children}</div>
)

const Panels = ({ stack, children }: { stack?: boolean; children: ReactNode }) => <div className={stack ? 'v-panels stack' : 'v-panels'}>{children}</div>

const Panel = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="v-panel">
    <h3>{title}</h3>
    {children}
  </section>
)

/* ---------- mở đầu ---------- */

export const TopologyVisual = () => (
  <Panels>
    <Panel title="Sơ đồ vật lý">
      <svg className="v-svg" viewBox="0 0 340 216" role="img" aria-label="Router nối hai switch bằng cổng Gi0/0 và Gi0/1, mỗi switch nối một máy trạm">
        <path className="wire" d="M170 48L90 100M170 48L250 100M90 124V160M250 124V160" />
        <RouterGlyph x={170} y={30} />
        <SwitchGlyph x={90} y={112} />
        <SwitchGlyph x={250} y={112} />
        <Glyph kind="pc" x={90} y={158} />
        <Glyph kind="pc" x={250} y={158} />
        <text x="214" y="28">Router</text>
        <text className="s" x="112" y="72" textAnchor="end">Gi0/0</text>
        <text className="s" x="228" y="72">Gi0/1</text>
        <text x="6" y="92">Switch 1</text>
        <text x="334" y="92" textAnchor="end">Switch 2</text>
        <text className="s" x="100" y="147">cổng 5</text>
        <text className="s" x="240" y="147" textAnchor="end">cổng 3</text>
        <text x="128" y="184">PC1</text>
        <text x="212" y="184" textAnchor="end">PC2</text>
      </svg>
    </Panel>
    <Panel title="Sơ đồ logic">
      <svg className="v-svg" viewBox="0 0 340 216" role="img" aria-label="Router nối subnet 192.168.1.0/24 và subnet 192.168.2.0/24">
        <path className="wire" d="M170 48L85 96M170 48L255 96" />
        <rect className="area" x="4" y="94" width="160" height="118" rx="8" />
        <rect className="area" x="176" y="94" width="160" height="118" rx="8" />
        <RouterGlyph x={170} y={30} />
        <Glyph kind="pc" x={48} y={138} />
        <Glyph kind="pc" x={220} y={138} />
        <text x="214" y="28">Router</text>
        <text className="s" x="104" y="72" textAnchor="end">gateway .1</text>
        <text className="s" x="236" y="72">gateway .1</text>
        <text className="ip" x="16" y="120">192.168.1.0/24</text>
        <text className="ip" x="188" y="120">192.168.2.0/24</text>
        <text x="88" y="160">PC1</text>
        <text className="ip" x="88" y="181">.20</text>
        <text x="260" y="160">PC2</text>
        <text className="ip" x="260" y="181">.40</text>
      </svg>
    </Panel>
  </Panels>
)

/* ---------- lớp 1 ---------- */

const Address = ({ who, net, host }: { who: string; net: string; host: string }) => (
  <p>
    <span>{who}</span>
    <code>
      <mark>{net}</mark>.{host}
    </code>
  </p>
)

export const DeliveryVisual = () => (
  <Panels>
    <Panel title="Trùng Network ID, gửi trực tiếp">
      <div className="v-addr">
        <Address who="Máy gửi" net="10.0.1" host="20" />
        <Address who="Máy nhận" net="10.0.1" host="35" />
      </div>
      <Flow size={3} short>
        <Node kind="pc" on name="Máy gửi" />
        <Arrow />
        <Node kind="switch" name="Switch" />
        <Arrow />
        <Node kind="pc" on name="Máy nhận" />
      </Flow>
    </Panel>
    <Panel title="Khác Network ID, gửi qua gateway">
      <div className="v-addr differ">
        <Address who="Máy gửi" net="10.0.1" host="20" />
        <Address who="Máy nhận" net="10.0.2" host="40" />
      </div>
      <Flow size={3} short>
        <Node kind="pc" on name="Máy gửi" />
        <Arrow />
        <Node kind="router" name="Gateway">
          10.0.1.1
        </Node>
        <Arrow />
        <Node kind="pc" on name="Máy nhận" />
      </Flow>
    </Panel>
  </Panels>
)

const lookup: [string, number, string, string?][] = [
  ['172.16.5.0/24', 24, 'khớp 24 bit, được chọn', 'win'],
  ['172.16.0.0/16', 16, 'khớp 16 bit'],
  ['0.0.0.0/0', 0, 'khớp 0 bit, đường mặc định'],
  ['10.0.0.0/8', 0, 'không khớp', 'off'],
]

export const LookupVisual = () => (
  <div className="v-lookup">
    <p>
      Gói tin tới <code>172.16.5.9</code>
    </p>
    <ul>
      {lookup.map(([prefix, bits, note, cls]) => (
        <li key={prefix} className={cls}>
          <code>{prefix}</code>
          <i>
            <u style={{ width: `${(bits / 32) * 100}%` }} />
          </i>
          <span>{note}</span>
        </li>
      ))}
    </ul>
  </div>
)

export const AclPlaceVisual = () => (
  <Flow size={4}>
    <Node kind="pc" name="Nguồn" />
    <Arrow />
    <Node kind="router" on name="Extended ACL">
      Xét được cả đích và dịch vụ, nên chặn ngay gần nguồn.
    </Node>
    <Arrow />
    <Node kind="router" on name="Standard ACL">
      Chỉ xét nguồn, nên đặt gần đích để không chặn nhầm đường tới nơi khác.
    </Node>
    <Arrow />
    <Node kind="srv" name="Đích" />
  </Flow>
)

export const FirewallPlaceVisual = () => (
  <Panels stack>
    <Panel title="Kết nối do vùng được bảo vệ mở">
      <Flow size={3} short>
        <Node kind="pc" on name="Máy quản trị" />
        <Arrow />
        <Node kind="fw" on name="Tường lửa" />
        <Arrow dir="both" />
        <Node kind="srv" name="Máy chủ" />
      </Flow>
    </Panel>
    <Panel title="Kết nối mở từ ngoài vào">
      {/* Ba thiết bị giữ đúng vị trí của trường hợp trên để so sánh được. */}
      <Flow size={3} short>
        <Node kind="pc" name="Máy quản trị">
          không nhận được
        </Node>
        <div className="v-arrow" />
        <Node kind="fw" on name="Tường lửa">
          chặn tại đây
        </Node>
        <Arrow dir="back" label="mở vào" />
        <Node kind="srv" name="Máy chủ" />
      </Flow>
    </Panel>
  </Panels>
)

/* ---------- lớp 2 ---------- */

const leaseMarks = [[0, 0], [50, 4], [87.5, 7], [100, 8]]

export const LeaseVisual = () => (
  <div className="v-lease">
    <div className="track">
      <u style={{ width: '50%' }}>đang dùng</u>
      <u style={{ width: '37.5%' }}>hỏi máy chủ đã cấp</u>
      <u style={{ width: '12.5%' }} />
    </div>
    {leaseMarks.map(([at, day], i) => (
      <div key={at} className="mark" style={{ left: `${at}%` }}>
        <i>{i + 1}</i>
        <b>{at.toLocaleString('vi')}%</b>
        <small>
          <span>ngày </span>
          {day}
        </small>
      </div>
    ))}
  </div>
)

function Split({ children, items }: { children: ReactNode; items: { kind: Kind; name: ReactNode; note?: ReactNode }[] }) {
  return (
    <div className="v-split">
      {children}
      <ul>
        {items.map((x, i) => (
          <li key={i}>
            <Node kind={x.kind} name={x.name}>
              {x.note}
            </Node>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const ResolveVisual = () => (
  <Split
    items={[
      { kind: 'srv', name: '2. Root', note: 'chỉ tới máy chủ của .com' },
      { kind: 'srv', name: '3. TLD .com', note: 'chỉ tới máy chủ của example.com' },
      { kind: 'srv', name: '4. Máy chủ của example.com', note: 'trả về địa chỉ của www' },
    ]}
  >
    <Flow size={2}>
      <Node kind="pc" name="Máy trạm" />
      <Arrow dir="both" label="1. hỏi tên" sub="5. nhận địa chỉ" />
      <Node kind="srv" on name="DNS nội bộ">
        lưu kết quả theo TTL
      </Node>
    </Flow>
  </Split>
)

/* ---------- lớp 3 ---------- */

const Box = ({ title, level, children }: { title: string; level: 1 | 2 | 3; children: ReactNode }) => (
  <div className={`v-box l${level}`}>
    <b>{title}</b>
    <div>{children}</div>
  </div>
)

export const ForestVisual = () => (
  <Box level={1} title="Forest">
    <Box level={2} title="Miền example.com">
      <Node kind="srv" on name="Hai DC" />
      <Box level={3} title="OU Kế toán">
        <Node kind="usr" name="Người dùng" />
        <Node kind="pc" name="Máy tính" />
      </Box>
      <Box level={3} title="OU Kỹ thuật">
        <Node kind="usr" name="Người dùng" />
        <Node kind="pc" name="Máy tính" />
      </Box>
    </Box>
    <Box level={2} title="Miền hn.example.com">
      <Node kind="srv" on name="Hai DC" />
      <Box level={3} title="OU Kinh doanh">
        <Node kind="usr" name="Người dùng" />
        <Node kind="pc" name="Máy tính" />
      </Box>
    </Box>
  </Box>
)

export const AgdlpVisual = () => (
  <Flow size={4}>
    <Node kind="usr" tag="A" name="Tài khoản">
      an, nhân viên kế toán
    </Node>
    <Arrow label="thuộc" />
    <Node kind="grp" tag="G" name="Nhóm Global">
      KeToan, gồm người cùng phòng
    </Node>
    <Arrow label="thuộc" />
    <Node kind="grp" on tag="DL" name="Nhóm Domain Local">
      BaoCao_RW, ứng với quyền đọc và sửa
    </Node>
    <Arrow label="có quyền" />
    <Node kind="dir" tag="P" name="Tài nguyên">
      Thư mục Báo cáo
    </Node>
  </Flow>
)

export const TicketVisual = () => (
  <Panels>
    <Panel title="TGT">
      <Flow size={3} short>
        <Node kind="srv" name="KDC" />
        <Arrow label="cấp" />
        <Node kind="pc" name="Máy trạm" />
        <Arrow label="trình" />
        <Node kind="srv" on name="KDC" />
      </Flow>
      <p>Nhận một lần khi đăng nhập, dùng để xin service ticket.</p>
    </Panel>
    <Panel title="Service ticket">
      <Flow size={3} short>
        <Node kind="srv" name="KDC" />
        <Arrow label="cấp" />
        <Node kind="pc" name="Máy trạm" />
        <Arrow label="trình" />
        <Node kind="dir" on name="Dịch vụ tệp" />
      </Flow>
      <p>Nhận khi cần một dịch vụ, chỉ dùng với dịch vụ đó.</p>
    </Panel>
  </Panels>
)

export const GpoPartsVisual = () => (
  <Panels>
    <Panel title="Computer Configuration">
      <Flow size={2}>
        <Node kind="doc" name="GPO" />
        <Arrow label="khi khởi động" />
        <Node kind="pc" on name="Máy tính">
          Ví dụ chặn USB
        </Node>
      </Flow>
      <p>Theo máy. Ai đăng nhập trên máy đó cũng chịu thiết lập này.</p>
    </Panel>
    <Panel title="User Configuration">
      <Flow size={2}>
        <Node kind="doc" name="GPO" />
        <Arrow label="khi đăng nhập" />
        <Node kind="usr" on name="Người dùng">
          Ví dụ ánh xạ ổ mạng
        </Node>
      </Flow>
      <p>Theo tài khoản. Người dùng sang máy khác trong miền vẫn nhận.</p>
    </Panel>
  </Panels>
)

export const LogPathVisual = () => (
  <Flow size={4}>
    <Node kind="srv" name="Máy nguồn">
      ghi vào nhật ký Security
    </Node>
    <Arrow label="WEF" />
    <Node kind="pc" on name="Máy thu thập">
      lưu vào Forwarded Events
    </Node>
    <Arrow />
    <Node kind="doc" name="Bộ lọc">
      chọn sự kiện cần chú ý
    </Node>
    <Arrow />
    <Node kind="usr" name="Quản trị viên">
      nhận cảnh báo
    </Node>
  </Flow>
)

/* ---------- lớp 4 ---------- */

const arrays = [
  ...raidLevels.map((r) => ({ name: r.name, disks: r.disks.map((d) => d.slice(0, 3)) })),
  { name: 'RAID 10', disks: [['A1', 'B1', 'C1'], ['A1', 'B1', 'C1'], ['A2', 'B2', 'C2'], ['A2', 'B2', 'C2']] },
]

export const ArraysVisual = () => (
  <ul className="v-raid">
    {arrays.map(({ name, disks }) => (
      <li key={name}>
        <b>{name}</b>
        <div className={disks.length === 4 ? 'pairs' : ''}>
          {disks.map((blocks, i) => (
            <ol key={i} aria-label={`Ổ ${i + 1}`}>
              {blocks.map((x, j) => (
                <li key={j} className={x === 'P' ? 'p' : ''}>
                  {x}
                </li>
              ))}
            </ol>
          ))}
        </div>
      </li>
    ))}
  </ul>
)

export const GatesVisual = () => (
  <Panels stack>
    <Panel title="Truy cập qua mạng">
      <Flow size={4} short>
        <Node kind="pc" name="Máy trạm" />
        <Arrow />
        <Node gate="Share" name="Lớp 1" />
        <Arrow />
        <Node gate="NTFS" name="Lớp 2" />
        <Arrow />
        <Node kind="dir" on name="Thư mục" />
      </Flow>
    </Panel>
    <Panel title="Đăng nhập trực tiếp vào máy chủ">
      <Flow size={4} short>
        <Node kind="srv" name="Máy chủ" />
        <Arrow />
        <Node ghost gate="Share" name="Không xét" />
        <Arrow />
        <Node gate="NTFS" name="Lớp duy nhất" />
        <Arrow />
        <Node kind="dir" on name="Thư mục" />
      </Flow>
    </Panel>
  </Panels>
)

export const Rule321Visual = () => (
  <div className="v-321">
    <Box level={2} title="Tại cơ quan">
      <Node kind="srv" on name="Bản gốc">
        ổ trong máy chủ
      </Node>
      <Node kind="disk" name="Bản sao 1">
        ổ rời hoặc băng từ
      </Node>
    </Box>
    <Box level={2} title="Vị trí khác">
      <Node kind="disk" name="Bản sao 2">
        còn khi cơ quan gặp sự cố
      </Node>
    </Box>
    <ul>
      <li>
        <b>3</b> bản dữ liệu
      </li>
      <li>
        <b>2</b> loại phương tiện
      </li>
      <li>
        <b>1</b> bản ở vị trí khác
      </li>
    </ul>
  </div>
)

const days = ['CN', 'T2', 'T3', 'T4', 'T5']
const backups: [string, number[], number[], string][] = [
  ['Full', [100, 100, 100, 100, 100], [4], 'cần 1 bản'],
  ['Differential', [100, 18, 36, 54, 72], [0, 4], 'cần 2 bản'],
  ['Incremental', [100, 18, 18, 18, 18], [0, 1, 2, 3, 4], 'cần 5 bản'],
]

export const BackupTypesVisual = () => (
  <div className="v-week">
    {backups.map(([name, sizes, need, note]) => (
      <section key={name}>
        <b>{name}</b>
        <div role="img" aria-label={`${name}: khôi phục tới tối thứ Năm ${note}, gồm ${need.map((i) => days[i]).join(', ')}`}>
          {sizes.map((size, i) => (
            <span key={i}>
              <i className={need.includes(i) ? 'on' : ''} style={{ height: size * 0.9 }} />
              <small>{days[i]}</small>
            </span>
          ))}
        </div>
        <p>{note}</p>
      </section>
    ))}
  </div>
)

export const WebVisual = () => (
  <div className="v-seq">
    <Sequence
      current={5}
      lanes={[{ kind: 'web', name: 'Trình duyệt' }, { kind: 'srv', name: 'DNS' }, { kind: 'srv', name: 'Máy chủ web' }]}
      rows={[
        [{ from: 0, to: 1, text: '1. Hỏi tên trang' }],
        [{ from: 1, to: 0, text: 'Địa chỉ IP' }],
        [{ from: 0, to: 2, text: '2. Mở kết nối tới port 80 hoặc 443' }],
        [{ from: 0, to: 2, text: '3. Request, trường Host ghi tên trang' }],
        [{ from: 2, to: 0, text: '4. Response, ví dụ 200 OK' }],
      ]}
    />
  </div>
)

export const DeliverMailVisual = () => (
  <Panels stack>
    <Panel title="Cùng miền: an@a.test gửi binh@a.test">
      <Flow size={3}>
        <Node kind="usr" name="an" />
        <Arrow label="SMTP" sub="port 587" />
        <Node kind="srv" on name="Máy chủ a.test">
          lưu vào hộp thư của binh
        </Node>
        <Arrow label="IMAP" sub="port 143" />
        <Node kind="usr" name="binh" />
      </Flow>
    </Panel>
    <Panel title="Khác miền: an@a.test gửi chi@b.test">
      <Flow size={4}>
        <Node kind="usr" name="an" />
        <Arrow label="SMTP" sub="port 587" />
        <Node kind="srv" name="Máy chủ a.test">
          hỏi DNS bản ghi MX của b.test
        </Node>
        <Arrow label="SMTP" sub="port 25" />
        <Node kind="srv" on name="Máy chủ b.test">
          lưu vào hộp thư của chi
        </Node>
        <Arrow label="IMAP" sub="port 143" />
        <Node kind="usr" name="chi" />
      </Flow>
    </Panel>
  </Panels>
)

/* ---------- hệ thống C02 ---------- */

export const SummaryVisual = () => (
  <Panels stack>
    <Panel title="Có lệnh no auto-summary">
      <Flow size={3}>
        <Node kind="router" name="R1">
          <code>10.2.10.0/24</code> <code>10.2.20.0/24</code>
        </Node>
        <Arrow label="quảng bá" />
        <Node kind="router" on name="R0">
          biết từng subnet nằm ở phía nào
        </Node>
        <Arrow label="quảng bá" dir="back" />
        <Node kind="router" name="R2">
          <code>10.2.30.0/24</code>
        </Node>
      </Flow>
    </Panel>
    <Panel title="Thiếu lệnh no auto-summary">
      <Flow size={3}>
        <Node kind="router" name="R1">
          <code>10.0.0.0/8</code>
        </Node>
        <Arrow label="quảng bá" />
        <Node kind="router" name="R0">
          nhận cùng một mạng từ hai phía, không phân biệt được
        </Node>
        <Arrow label="quảng bá" dir="back" />
        <Node kind="router" name="R2">
          <code>10.0.0.0/8</code>
        </Node>
      </Flow>
    </Panel>
  </Panels>
)

const at = (host: number) => `${((host - 1) / 253) * 100}%`

const Scope = ({ net, name, reserve }: { net: string; name: string; reserve?: number }) => (
  <div className="v-scope">
    <p>
      <b>{name}</b> <code>{net}</code>
    </p>
    <div className="track">
      <u style={{ left: at(21), right: `calc(100% - ${at(200)})` }}>cấp phát tự động</u>
      {reserve && <i style={{ left: at(reserve) }} />}
    </div>
    <div className="ends">
      <code>.1</code>
      <code style={{ left: at(21) }}>.21</code>
      {reserve && (
        <code className="pin" style={{ left: at(reserve) }}>
          .{reserve} giữ cho C02-P1-WS01
        </code>
      )}
      <code className="end" style={{ left: at(200) }}>
        .200
      </code>
      <code className="end" style={{ left: '100%' }}>
        .254
      </code>
    </div>
  </div>
)

export const ScopeVisual = () => (
  <>
    <Scope name="LAN-LDTM" net="10.2.20.0/24" reserve={50} />
    <Scope name="LAN-NGHIEPVU" net="10.2.30.0/24" />
  </>
)

const Name = ({ parts }: { parts: [string, string][] }) => (
  <p className="v-name">
    {parts.map(([code, mean]) => (
      <span key={code}>
        <code>{code}</code>
        <small>{mean}</small>
      </span>
    ))}
  </p>
)

export const GroupNameVisual = () => (
  <>
    <Name parts={[['GG_S', 'nhóm Global'], ['P3', 'Phòng 3'], ['T1', 'Tổ 1']]} />
    <Name parts={[['DL_S_FS', 'nhóm Domain Local trên máy chủ tệp'], ['P3', 'Phòng 3'], ['T1', 'Tổ 1'], ['RW', 'đọc và sửa']]} />
  </>
)

export const TimeVisual = () => (
  <Split
    items={[
      { kind: 'srv', name: 'DC02' },
      { kind: 'srv', name: 'SRV01, FS01' },
      { kind: 'pc', name: 'ADM01, hai máy trạm' },
    ]}
  >
    <Node kind="srv" on name="DC01">
      PDC Emulator, nguồn thời gian của miền
    </Node>
  </Split>
)

export const GpoPathVisual = () => (
  <Flow size={4}>
    <Node kind="doc" name="Soạn và thử">
      miền thu.lab.test
    </Node>
    <Arrow />
    <Node kind="disk" name="Sao lưu">
      bản sao của GPO
    </Node>
    <Arrow />
    <Node kind="srv" on name="Nhập vào">
      miền c02.lab.test
    </Node>
    <Arrow />
    <Node kind="pc" name="Áp dụng">
      máy và tài khoản trong OU
    </Node>
  </Flow>
)

export const BackupPathVisual = () => (
  <Panels>
    <Panel title="Dữ liệu trên FS01">
      <Flow size={2}>
        <Node kind="dir" name="Volume F và G">
          C02Data, CaNhan
        </Node>
        <Arrow label="21:00" sub="hằng ngày" />
        <Node kind="disk" on name="Volume E">
          vẫn nằm trên FS01
        </Node>
      </Flow>
      <Flow size={2}>
        <Node kind="dir" name="Volume F và G">
          C02Data, CaNhan
        </Node>
        <Arrow label="28/12/2026" sub="một lần" />
        <Node kind="disk" on name="Ổ rời K">
          tháo ra, cất ở laptop khác
        </Node>
      </Flow>
    </Panel>
    <Panel title="Hai Domain Controller">
      <Flow size={2}>
        <Node kind="srv" name="DC01, DC02" />
        <Arrow label="System State" />
        <Node kind="disk" on name="Ổ riêng" />
      </Flow>
    </Panel>
  </Panels>
)
