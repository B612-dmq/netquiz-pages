window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: "ch7-001",
    ch: 7,
    sec: "7.1 introduction",
    type: "tf",
    q: "A node can be mobile without using a wireless link, and a node that uses a wireless link can be stationary.",
    qZh: "一个节点可以在不使用无线链路的情况下移动，而使用无线链路的节点也可以是静止的。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Mobility and wireless are two independent dimensions. A laptop user can unplug from one Ethernet jack and plug into another in a different subnet: the node is mobile, but every link it uses is wired. Conversely, a stationary desktop with a Wi-Fi adapter or a fixed wireless AP is wireless but not mobile. The slides therefore discuss wireless links and mobility (changes of point of attachment) as separate problems.",
    expZh: "mobility（移动性）与 wireless（无线）是两个独立的维度。用户可以把笔记本从一台以太网插口拔下、插到另一个子网的插口上：节点是移动的，但用的全是有线链路；反过来，带 Wi-Fi 适配器的台式机或固定的无线 AP 是无线但不移动的。因此课件把无线链路与移动性（连接点改变）作为两个独立问题讨论。",
    tip: "mobility 与 wireless 相互独立，不能混为一谈",
    diff: 1
  },
  {
    id: "ch7-002",
    ch: 7,
    sec: "7.1 introduction",
    type: "single",
    q: "Which statement best describes mobility in the sense used in wireless and mobile networks?",
    qZh: "在无线与移动网络的语境中，下面对 mobility（移动性）的描述哪一项最准确？",
    opts: [
      "A user or device changes its point of attachment to the network, possibly moving between networks, while ongoing connections must keep working",
      "A device transmits bits through the air instead of through a physical wire",
      "A device obtains a new IP address from a DHCP server when it is rebooted",
      "A frame is retransmitted by the link layer after a collision on the channel"
    ],
    optsZh: [
      "用户或设备改变其接入网络的连接点，可能在不同网络之间移动，同时正在进行的连接必须继续可用",
      "设备通过空气而不是物理导线传输比特",
      "设备重启时从 DHCP 服务器获得一个新的 IP 地址",
      "链路层在信道发生冲突后重传一个帧"
    ],
    ans: [0],
    exp: "In the slides mobility means that a node changes its point of attachment, moving from one network (or subnet) to another, and the network must keep its ongoing connections alive. Option 1 describes the wireless link itself, not mobility. Reboot-time DHCP is an ordinary address configuration event and does not preserve ongoing connections. Link-layer collision retransmission belongs to the multiple access problem of Chapter 6, not to mobility.",
    expZh: "课件中 mobility 指节点改变连接点、从一个网络（或子网）移动到另一个网络，而网络必须让正在进行的连接继续存活。第 1 项描述的是无线链路本身而非移动性；重启时用 DHCP 取址只是普通的地址配置过程，并不能保持连接；链路层冲突重传属于第 6 章的多址接入问题，不属于移动性范畴。",
    tip: "mobility = 改变连接点且保持正在进行的连接",
    diff: 2
  },
  {
    id: "ch7-003",
    ch: 7,
    sec: "7.2 wireless links, characteristics",
    type: "multi",
    q: "Which statements about the characteristics of wireless links are correct? (Choose all that apply)",
    qZh: "关于无线链路的特性，下列哪些说法是正确的？（多选）",
    opts: [
      "For a fixed modulation scheme, a larger SNR gives a smaller BER",
      "For a fixed SNR, a higher-order modulation such as QAM256 has a higher BER than QAM16",
      "In the hidden terminal problem two stations that cannot hear each other both send to the same AP, so their frames collide at the AP",
      "The quality of a wireless link is independent of the distance between the sender and the receiver",
      "In CDMA each station is assigned its own unique chipping sequence so that the receiver can separate simultaneous transmissions"
    ],
    optsZh: [
      "在调制方式固定时，SNR 越大，BER 越小",
      "在 SNR 固定时，QAM256 这类高阶调制的 BER 高于 QAM16",
      "在 hidden terminal problem（隐藏终端问题）中，两个互相听不到的基站同时向同一个 AP 发送，因而在 AP 处发生冲突",
      "无线链路的质量与收发双方之间的距离无关",
      "在 CDMA（码分多址）中，每个站点被分配各自唯一的 chipping sequence（码片序列），使接收方能分离同时进行的传输"
    ],
    ans: [0, 1, 2, 4],
    exp: "The slides plot BER against SNR: shifting the curve to the right (larger SNR) lowers the BER for a fixed modulation, and at a fixed SNR the higher-rate QAM256 constellation lies above QAM16, that is, it needs more SNR to reach the same BER. The hidden terminal problem is exactly simultaneous transmission to one AP by stations that are out of range of each other. CDMA separates users by code, not by time or frequency, which is why simultaneous transmissions are recoverable. Wireless link quality strongly depends on distance because the signal attenuates, so option 4 is false.",
    expZh: "课件把 BER 画成 SNR 的函数：曲线右移（SNR 变大）时同一调制方式下 BER 降低；SNR 固定时，速率更高的 QAM256 星座曲线高于 QAM16，即要达到相同 BER 需要更大的 SNR。hidden terminal problem 正是互相听不到的两个站点同时向同一 AP 发送。CDMA 靠码而非时间或频率区分用户，因此同时进行的传输可以被还原。无线链路质量随距离衰减而显著变化，故第 4 项错误。",
    tip: "SNR↔BER 权衡；高阶调制更快但更脆弱；CDMA 以码区分用户",
    diff: 3
  },
  {
    id: "ch7-004",
    ch: 7,
    sec: "7.2 wireless links, characteristics",
    type: "single",
    q: "A receiver measures a signal power of 1 mW and a noise power of 0.1 microwatt. What is the SNR expressed in dB?",
    qZh: "接收端测得信号功率为 1 mW、噪声功率为 0.1 微瓦（microwatt），则 SNR 用 dB 表示是多少？",
    opts: ["40 dB", "10 dB", "20 dB", "60 dB"],
    optsZh: ["40 dB", "10 dB", "20 dB", "60 dB"],
    ans: [0],
    exp: "Use the definition SNR(dB) = 10 log10(S/N). First put both powers in the same unit: S = 1 mW = 1e-3 W and N = 0.1 microwatt = 1e-7 W, so S/N = 1e-3 / 1e-7 = 1e4. Then SNR(dB) = 10 log10(1e4) = 10 x 4 = 40 dB. The other numbers would come from a wrong ratio: 10 dB corresponds to S/N = 10, 20 dB to S/N = 100 and 60 dB to S/N = 1e6.",
    expZh: "使用定义 SNR(dB) = 10 log10(S/N)。先把两者化成同一单位：S = 1 mW = 1e-3 W，N = 0.1 微瓦 = 1e-7 W，故 S/N = 1e-3 / 1e-7 = 1e4，于是 SNR(dB) = 10 log10(1e4) = 10 x 4 = 40 dB。其余数值来自错误的比值：10 dB 对应 S/N = 10，20 dB 对应 S/N = 100，60 dB 对应 S/N = 1e6。",
    tip: "SNR(dB) = 10 log10(S/N)，注意统一功率单位",
    diff: 3
  },
  {
    id: "ch7-005",
    ch: 7,
    sec: "7.2 wireless links, characteristics",
    type: "single",
    q: "What happens in the hidden terminal problem?",
    qZh: "hidden terminal problem（隐藏终端问题）中究竟发生了什么？",
    opts: [
      "Two stations that are out of range of each other both send frames to the same AP, so the frames collide at the AP even though the channel looked idle to each sender",
      "The AP hides its SSID so that stations cannot associate with it",
      "A station moves out of the coverage of its AP and silently loses its association",
      "A station cannot receive the ACK of the AP because the AP transmits with very low power"
    ],
    optsZh: [
      "两个彼此超出覆盖范围的站点同时向同一个 AP 发送帧，尽管每个发送方看起来信道都是空闲的，这些帧仍在 AP 处冲突",
      "AP 隐藏自己的 SSID，使站点无法与它关联",
      "站点移出其 AP 的覆盖范围并静默地丢失关联",
      "由于 AP 以极低功率发送，站点收不到 AP 的 ACK"
    ],
    ans: [0],
    exp: "The hidden terminal problem is a physical-layer consequence of radio range: a station only senses the channel near itself. If station A and station C are both associated with AP B but cannot hear each other, the idle-sensing at A and C both succeed, the two frames overlap at B and B receives a collision. The AP does not hide its SSID in this problem, out-of-range movement is a different issue, and low AP power would instead create asymmetric links rather than the collision at the receiver.",
    expZh: "hidden terminal problem 是无线覆盖范围导致的物理层后果：站点只能感知自身附近的信道。若 A、C 都与 AP B 关联但彼此听不到，则 A 与 C 的空闲检测都成功，两帧在 B 处重叠，B 收到冲突。该问题与 SSID 隐藏无关；移出覆盖范围是另一类问题；AP 功率低会造成链路不对称，而不是接收端的冲突。",
    tip: "隐藏终端：听不到≠信道空闲，冲突发生在接收端",
    diff: 2
  },
  {
    id: "ch7-006",
    ch: 7,
    sec: "7.2 wireless links, characteristics",
    type: "single",
    q: "Which property of a wireless link is NOT illustrated by the comparison between wired and wireless links in the slides?",
    qZh: "下列哪一项不是课件在比较有线与无线链路时所强调的无线链路特性？",
    opts: [
      "A guaranteed zero bit error rate once the receiver is associated with an AP",
      "Decreasing signal strength with distance, that is, attenuation",
      "Interference from other sources that share the same radio spectrum",
      "Multipath propagation, that is, parts of the signal arriving with different delays"
    ],
    optsZh: [
      "接收端一旦与 AP 关联就保证零比特错误率",
      "信号强度随距离下降，即衰减（attenuation）",
      "来自共享同一射频频谱的其他信号源的干扰",
      "多径传播（multipath propagation），即信号的不同部分以不同时延到达"
    ],
    ans: [0],
    exp: "The slides state that wireless links differ from wired links because of attenuation with distance, interference from other radio sources, and multipath propagation. A non-zero BER is exactly what a wireless link cannot avoid: the BER depends on the SNR, so a guarantee of zero errors is impossible. This is also why 802.11 needs ACKs and rate adaptation.",
    expZh: "课件指出无线链路之所以不同于有线链路，是因为存在随距离的衰减、来自其他射频源的干扰以及多径传播。零比特错误率恰恰是无线链路无法保证的：BER 取决于 SNR，因此不可能承诺无误码，这也是 802.11 需要 ACK 与速率自适应的原因。",
    tip: "无线链路三大特点：衰减、干扰、多径；BER 恒大于 0",
    diff: 2
  },
  {
    id: "ch7-007",
    ch: 7,
    sec: "7.2 wireless links, characteristics",
    type: "tf",
    q: "In CDMA a receiver can decode the signal of one sender while other stations transmit at the same time, because each station uses its own unique chipping sequence.",
    qZh: "在 CDMA（码分多址）中，即使其他站点在同时发送，接收端仍能解码某个发送方的信号，因为每个站点都使用自己唯一的 chipping sequence（码片序列）。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "CDMA is channel partitioning by code. Every station is assigned a unique chipping sequence, the sender encodes each bit with its own sequence, and the receiver correlates the received sum of signals with the sequence of the intended sender. Because the sequences are chosen to be orthogonal, the contributions of the other stations cancel out, so simultaneous transmissions in the same frequency band can be separated.",
    expZh: "CDMA 是按码划分信道。每个站点分配唯一的 chipping sequence（码片序列），发送方用自身序列编码每个比特，接收方把收到的信号之和与目标发送方的序列做相关运算。由于序列被设计为正交，其他站点的贡献相互抵消，因此同一频段上同时进行的传输仍可分离。",
    tip: "CDMA 靠正交码分离同时传输",
    diff: 1
  },
  {
    id: "ch7-008",
    ch: 7,
    sec: "7.3 IEEE 802.11 wireless LANs",
    type: "single",
    q: "What is a BSS in an 802.11 network?",
    qZh: "802.11 网络中的 BSS 指什么？",
    opts: [
      "A set of wireless hosts together with the AP that serves them, the basic building block of the 802.11 architecture",
      "The wired distribution system that interconnects several APs into one subnet",
      "The beacon interval that an AP uses to announce its presence",
      "The set of radio channels that all APs in an extended service set must share"
    ],
    optsZh: [
      "一组无线主机连同为它们服务的 AP，构成 802.11 体系结构的基本构件",
      "把多个 AP 互联成同一子网的有线分布系统",
      "AP 用于宣告自身存在的 beacon（信标）间隔",
      "一个扩展服务集中所有 AP 必须共享的无线信道集合"
    ],
    ans: [0],
    exp: "The slides define the BSS (Basic Service Set) as the building block of the 802.11 architecture: wireless hosts plus the AP that they associate with. Several BSSs are connected through the distribution system to form an extended service set, so option 1 names the distribution system rather than the BSS. The beacon interval is a timing parameter inside a BSS, and a channel set is a configuration choice, not the definition of a BSS.",
    expZh: "课件把 BSS（Basic Service Set，基本服务集）定义为 802.11 体系结构的基本构件：无线主机加上它们关联的 AP。多个 BSS 通过分布系统互连形成扩展服务集，故第 1 项描述的是分布系统而非 BSS；beacon 间隔是 BSS 内的定时参数；信道集合是配置选择，都不是 BSS 的定义。",
    tip: "BSS = 无线主机 + AP，是 802.11 的基本构件",
    diff: 1
  },
  {
    id: "ch7-009",
    ch: 7,
    sec: "7.3 IEEE 802.11 wireless LANs",
    type: "single",
    q: "Why does 802.11 CSMA/CA use explicit link-layer ACKs instead of detecting collisions the way Ethernet CSMA/CD does?",
    qZh: "为什么 802.11 CSMA/CA 使用显式的链路层 ACK，而不是像以太网 CSMA/CD 那样检测冲突？",
    opts: [
      "A station cannot listen for a collision while it transmits, because its own transmitted signal is much stronger than any signal arriving from another station",
      "ACK frames carry the SSID of the AP so that the station can stay associated",
      "Collisions cannot occur in a wireless LAN, so the ACK is used only for rate adaptation",
      "The ACK frame carries the care-of address that the AP assigns to the station"
    ],
    optsZh: [
      "站点在发送时无法监听冲突，因为它自身发出的信号远强于来自其他站点的信号",
      "ACK 帧携带 AP 的 SSID，使站点保持关联",
      "无线局域网中不会发生冲突，所以 ACK 仅用于速率自适应",
      "ACK 帧携带 AP 分配给站点的 care-of address（转交地址）"
    ],
    ans: [0],
    exp: "In CSMA/CD the adapter compares the transmitted signal with the received signal. On a radio interface the transmitted energy leaks into the receiver and masks everything else, so collision detection is impossible; the slides say wireless stations cannot detect collisions and therefore use collision avoidance with explicit ACKs. Collisions do occur (that is the whole point of the hidden terminal problem), and neither SSID nor care-of address is carried in an 802.11 ACK.",
    expZh: "CSMA/CD 中适配器把发出的信号与收到的信号相比较。在无线接口上，发射能量会泄漏到接收机并淹没其他一切信号，因此无法进行冲突检测；课件指出无线站点无法检测冲突，于是采用冲突避免并配合显式 ACK。冲突确实会发生（hidden terminal problem 正是如此），而 SSID 与 care-of address 都不会出现在 802.11 的 ACK 中。",
    tip: "无线无法边发边听，故用 ACK 代替冲突检测",
    diff: 2
  },
  {
    id: "ch7-010",
    ch: 7,
    sec: "7.3 IEEE 802.11 wireless LANs",
    type: "multi",
    q: "Which mechanisms belong to the 802.11 CSMA/CA MAC protocol? (Choose all that apply)",
    qZh: "下列哪些机制属于 802.11 的 CSMA/CA MAC 协议？（多选）",
    opts: [
      "Carrier sense: a station that senses the channel idle for DIFS may transmit",
      "A random backoff timer that is decremented while the channel is sensed idle",
      "An explicit ACK sent by the receiver after a SIFS interval",
      "Collision detection during transmission with immediate retransmission",
      "An optional RTS-CTS exchange that reserves the channel before the data frame"
    ],
    optsZh: [
      "载波监听：站点在侦听到信道空闲达 DIFS 后即可发送",
      "在侦听到信道空闲期间递减的随机退避定时器",
      "接收方在 SIFS 间隔之后发送的显式 ACK",
      "发送过程中进行冲突检测并在冲突后立即重传",
      "在发送数据帧前可选地通过 RTS-CTS 交换预约信道"
    ],
    ans: [0, 1, 2, 4],
    exp: "802.11 CSMA/CA combines carrier sense (idle for DIFS), a random backoff that counts down only while the channel is idle, an explicit ACK after SIFS because the sender cannot detect collisions, and an optional RTS-CTS handshake that reserves the channel and mitigates the hidden terminal problem. Option 3 is the definition of CSMA/CD on a wired Ethernet and is precisely what 802.11 cannot do.",
    expZh: "802.11 CSMA/CA 由几部分组合而成：载波监听（空闲达 DIFS）、仅在信道空闲时递减的随机退避、由于发送方无法检测冲突而在 SIFS 之后由接收方发出的显式 ACK，以及可选用于预约信道、缓解 hidden terminal problem 的 RTS-CTS 握手。第 3 项是有线以太网 CSMA/CD 的定义，恰恰是 802.11 做不到的事。",
    tip: "CSMA/CA = 载波监听 + 随机退避 + ACK + 可选 RTS-CTS",
    diff: 3
  },
  {
    id: "ch7-011",
    ch: 7,
    sec: "7.3 IEEE 802.11 wireless LANs",
    type: "single",
    q: "How does a station find an AP by active scanning?",
    qZh: "站点如何通过 active scanning（主动扫描）找到 AP？",
    opts: [
      "It broadcasts a probe request frame on each channel and waits for probe response frames from APs",
      "It passively listens for beacon frames that APs transmit periodically",
      "It sends an RTS frame and waits for a CTS frame from the AP",
      "It sends a registration request to its home agent and waits for a registration reply"
    ],
    optsZh: [
      "它在各个信道上广播 probe request（探测请求）帧，并等待 AP 返回 probe response（探测响应）帧",
      "它被动监听 AP 周期性发送的 beacon（信标）帧",
      "它发送 RTS 帧并等待 AP 返回 CTS 帧",
      "它向家乡代理发送 registration request 并等待 registration reply"
    ],
    ans: [0],
    exp: "Active scanning is active because the station transmits: it sends probe request frames on the channels it scans and the APs answer with probe responses, after which the station selects an AP and associates. Option 1 is passive scanning. RTS-CTS reserves the channel for a data frame and is not a discovery mechanism. Registration request/reply belongs to Mobile IP, not to 802.11 discovery.",
    expZh: "active scanning 之所以是主动的，是因为站点自己发送：它在所扫描的信道上发出 probe request 帧，AP 用 probe response 回应，之后站点选择 AP 并关联。第 1 项是 passive scanning；RTS-CTS 用于为数据帧预约信道，不是发现机制；registration request/reply 属于 Mobile IP，与 802.11 的发现过程无关。",
    tip: "主动扫描发 probe request；被动扫描等 beacon",
    diff: 2
  },
  {
    id: "ch7-012",
    ch: 7,
    sec: "7.3 IEEE 802.11 wireless LANs",
    type: "single",
    q: "What is the purpose of the optional RTS-CTS exchange in 802.11?",
    qZh: "802.11 中可选的 RTS-CTS 交换有何作用？",
    opts: [
      "It reserves the channel by making all stations in range of both the sender and the AP stay silent for the duration announced in the frames, which mitigates the hidden terminal problem",
      "It authenticates the station to the AP before the 4-way handshake starts",
      "It lets the AP assign the IP address of the station without using DHCP",
      "It compresses the data frame so that fewer bits are sent over the wireless link"
    ],
    optsZh: [
      "它通过让既能听到发送方又能听到 AP 的所有站点在帧中宣告的时长内保持静默来预约信道，从而缓解 hidden terminal problem",
      "它在 4-way handshake 开始之前对站点与 AP 进行认证",
      "它使 AP 无需 DHCP 就能为站点分配 IP 地址",
      "它对数据帧进行压缩，使无线链路上传输的比特更少"
    ],
    ans: [0],
    exp: "With RTS-CTS the sender asks for the channel with a short RTS frame and the AP answers with a CTS frame that is heard by every station around the AP, including the hidden ones. All of them defer for the duration announced in the CTS, so the long data frame is no longer destroyed by a hidden terminal. RTS-CTS reserves air time; it does not authenticate users, does not assign IP addresses and does not compress payload.",
    expZh: "使用 RTS-CTS 时，发送方先用短 RTS 帧请求信道，AP 回复的 CTS 帧会被 AP 周围所有站点（包括隐藏的站点）听到，它们都在 CTS 宣告的时长内推迟发送，因此长数据帧不会再被隐藏终端破坏。RTS-CTS 只是预约空口时间，不做用户认证、不分配 IP 地址、也不压缩载荷。",
    tip: "RTS-CTS 预约信道，专治隐藏终端",
    diff: 2
  },
  {
    id: "ch7-013",
    ch: 7,
    sec: "7.3 IEEE 802.11 wireless LANs",
    type: "multi",
    q: "Which statements about rate adaptation in 802.11 are correct? (Choose all that apply)",
    qZh: "关于 802.11 中的 rate adaptation（速率自适应），下列哪些说法正确？（多选）",
    opts: [
      "The sender reduces its transmission rate when it observes repeated bit errors or missing ACKs",
      "A higher-rate modulation such as QAM256 needs a larger SNR to reach the same BER as QAM16",
      "The sending station may change its modulation and coding over time as channel conditions change",
      "Rate adaptation works by moving the station to a different radio channel controlled by the home agent",
      "Rate adaptation would be unnecessary if the SNR of a wireless link were constant and known in advance"
    ],
    optsZh: [
      "发送方在观察到反复出现的比特错误或收不到 ACK 时降低发送速率",
      "QAM256 这类更高速率的调制要达到与 QAM16 相同的 BER 需要更大的 SNR",
      "随着信道条件变化，发送站点可以随时间改变其调制与编码方式",
      "速率自适应通过把站点切换到由家乡代理控制的其他无线信道来实现",
      "如果无线链路的 SNR 恒定且事先已知，则速率自适应就不必要了"
    ],
    ans: [0, 1, 2, 4],
    exp: "Rate adaptation is a closed loop based on observed errors: since the BER depends on the SNR and the SNR changes as the node moves, the sender steps down to a lower-order modulation when ACKs stop arriving and steps back up when the link improves, so option 2 is right. Option 1 restates the SNR/BER trade-off. Option 3 is wrong on two counts: channel selection is a management decision of the BSS, and the home agent belongs to Mobile IP, not to 802.11. Option 4 is correct: with a fixed, known SNR one could pick one rate once and keep it.",
    expZh: "rate adaptation 是基于观测错误的闭环：BER 取决于 SNR，而 SNR 随节点移动而变化，故发送方在收不到 ACK 时降到低阶调制、链路变好时再升回去，因此第 2 项正确。第 1 项就是 SNR/BER 权衡的重述。第 3 项错在两处：信道选择属于 BSS 的管理决策，而家乡代理属于 Mobile IP，与 802.11 无关。第 4 项正确：若 SNR 恒定且已知，只要选定一个速率即可长期使用。",
    tip: "速率自适应 = 按 SNR/BER 反馈动态换调制",
    diff: 2
  },
  {
    id: "ch7-014",
    ch: 7,
    sec: "7.3 IEEE 802.11 wireless LANs",
    type: "single",
    q: "In an 802.15 (Bluetooth) piconet, which description is correct?",
    qZh: "在 802.15（Bluetooth，蓝牙）piconet（微微网）中，下列描述哪一项正确？",
    opts: [
      "A master device coordinates a small set of slave devices in a personal area network over a shared channel",
      "A single AP connects dozens of wireless hosts to the wired Internet through a distribution system",
      "A base station controller manages several base transceiver stations in a cellular network",
      "A foreign agent assigns care-of addresses to visiting mobile nodes"
    ],
    optsZh: [
      "一个 master（主设备）在个人域网中协调一组 slave（从设备）共享同一信道",
      "单个 AP 通过分布系统把数十个无线主机接入有线互联网",
      "基站控制器管理蜂窝网络中的多个基站收发信机",
      "外地代理为来访的移动节点分配 care-of address（转交地址）"
    ],
    ans: [0],
    exp: "802.15 (Bluetooth) is the personal area network standard: a master and its slaves form a piconet and share the channel under the master's control. A single AP with many hosts and a distribution system is the 802.11 architecture, a base station controller belongs to 2G cellular networks, and the foreign agent is a Mobile IP entity, so all three distractors describe other technologies from this chapter.",
    expZh: "802.15（Bluetooth，蓝牙）是个人域网标准：一个 master 与其 slave 组成 piconet，在主设备控制下共享信道。单个 AP 加多个主机与分布系统是 802.11 的体系结构；基站控制器属于 2G 蜂窝网络；外地代理是 Mobile IP 的实体。三项干扰项都是本章其他技术的概念。",
    tip: "802.15/Bluetooth = master-slave piconet",
    diff: 1
  },
  {
    id: "ch7-015",
    ch: 7,
    sec: "7.4 cellular Internet access",
    type: "single",
    q: "What is the role of the MSC in a 2G cellular network?",
    qZh: "在 2G 蜂窝网络中，MSC 的作用是什么？",
    opts: [
      "It is the switch that connects the cellular network to the public telephone network and to other MSCs",
      "It is the base station that serves the mobile stations inside one cell",
      "It controls several base transceiver stations and manages their radio resources",
      "It is the gateway GPRS support node that connects the cellular core to the Internet"
    ],
    optsZh: [
      "它是把蜂窝网络连接到公共电话网以及其他 MSC 的交换机",
      "它是为一个小区内的移动台服务的基站",
      "它控制多个基站收发信机并管理其无线资源",
      "它是把蜂窝核心网连接到互联网的网关 GPRS 支持节点"
    ],
    ans: [0],
    exp: "In the 2G architecture the BTS terminates the radio link in a cell, the BSC controls several BTSs and manages radio resources, and the MSC is the mobile switching center: a switch that connects the cellular network to the public telephone network and to other MSCs. The GGSN is a 3G packet-data gateway, so it is also not the MSC.",
    expZh: "在 2G 体系结构中，BTS 终结小区内的无线链路，BSC 控制多个 BTS 并管理无线资源，而 MSC（mobile switching center，移动交换中心）是交换机，把蜂窝网络连接到公共电话网以及其他 MSC。GGSN 是 3G 的分组数据网关，也不是 MSC。",
    tip: "2G 三级：BTS（无线）—BSC（控管）—MSC（交换，连 PSTN）",
    diff: 1
  },
  {
    id: "ch7-016",
    ch: 7,
    sec: "7.4 cellular Internet access",
    type: "multi",
    q: "Which statements about 3G and 4G cellular data networks are correct? (Choose all that apply)",
    qZh: "关于 3G 与 4G 蜂窝数据网络，下列哪些说法正确？（多选）",
    opts: [
      "SGSN and GGSN handle data traffic in the 3G core network",
      "UTRAN is the 3G radio access network",
      "The Evolved Packet Core is the all-IP core network of LTE",
      "GTP is a tunneling protocol used to carry user data in cellular networks",
      "The BTS is the all-IP core network of LTE"
    ],
    optsZh: [
      "SGSN 与 GGSN 负责处理 3G 核心网中的数据流量",
      "UTRAN 是 3G 的无线接入网",
      "Evolved Packet Core 是 LTE 的全 IP 核心网",
      "GTP 是蜂窝网络中用于承载用户数据的隧道协议",
      "BTS 是 LTE 的全 IP 核心网"
    ],
    ans: [0, 1, 2, 3],
    exp: "The slides introduce SGSN/GGSN as the nodes that carry data traffic in the 3G core, UTRAN as the 3G radio access network, and the Evolved Packet Core as the all-IP core of LTE whose user data is carried in GTP tunnels. Option 5 confuses layers: the BTS (base transceiver station) is a radio base station in 2G/3G access networks, not the LTE core network.",
    expZh: "课件把 SGSN/GGSN 作为承载 3G 核心网数据流量的节点，UTRAN 为 3G 的无线接入网，Evolved Packet Core 为 LTE 的全 IP 核心网、其用户数据由 GTP 隧道承载。第 5 项混淆了层次：BTS（base transceiver station，基站收发信机）是 2G/3G 接入网中的无线基站，并非 LTE 核心网。",
    tip: "3G：SGSN/GGSN + UTRAN；4G：EPC + GTP 隧道",
    diff: 3
  },
  {
    id: "ch7-017",
    ch: 7,
    sec: "7.4 cellular Internet access",
    type: "single",
    q: "Which statement about LTE is correct?",
    qZh: "关于 LTE，下列哪项说法正确？",
    opts: [
      "LTE is an all-IP architecture whose core network is the Evolved Packet Core, and its user data is carried in GTP tunnels",
      "LTE keeps a circuit-switched voice channel in the core and carries data over the public telephone network",
      "LTE is a personal area network standard for connecting headsets to phones",
      "LTE replaces the HLR and VLR by a single care-of address stored in the mobile node"
    ],
    optsZh: [
      "LTE 是全 IP 体系结构，其核心网为 Evolved Packet Core，用户数据由 GTP 隧道承载",
      "LTE 在核心网中保留电路交换语音通道，并通过公共电话网承载数据",
      "LTE 是用于把耳机连接到手机的个人域网标准",
      "LTE 用存放在移动节点中的单一 care-of address 取代 HLR 与 VLR"
    ],
    ans: [0],
    exp: "The 4G slides describe LTE as an all-IP network: the radio access network connects to the Evolved Packet Core, and user traffic is tunneled through GTP, with QoS classes identified by the QoS class identifier. A circuit-switched core is the 2G design; the personal area network standard is 802.15 (Bluetooth); and HLR/VLR remain GSM mobility databases that are not replaced by a care-of address.",
    expZh: "4G 课件把 LTE 描述为全 IP 网络：无线接入网连接到 Evolved Packet Core，用户流量通过 GTP 隧道传输，QoS 等级由 QoS class identifier 标识。电路交换核心网是 2G 的设计；个人域网标准是 802.15（Bluetooth）；HLR/VLR 仍是 GSM 的移动性数据库，并不会被某个 care-of address 取代。",
    tip: "LTE = 全 IP + EPC + GTP 隧道",
    diff: 2
  },
  {
    id: "ch7-018",
    ch: 7,
    sec: "7.5 principles: addressing and routing to mobile users",
    type: "single",
    q: "What is the permanent address of a mobile node?",
    qZh: "移动节点的 permanent address（永久地址）指什么？",
    opts: [
      "The fixed IP address assigned in its home network, which stays the same while the node moves",
      "The address of the visited network that changes at every handoff",
      "The MAC address of the wireless interface of the node",
      "The address of the home agent that forwards datagrams to the node"
    ],
    optsZh: [
      "在其 home network（家乡网络）中分配的固定 IP 地址，节点移动时保持不变",
      "在每次切换时都会改变的 visited network（拜访网络）地址",
      "节点无线接口的 MAC 地址",
      "把数据报转发给该节点的家乡代理地址"
    ],
    ans: [0],
    exp: "The permanent address is the address the mobile node keeps in its home network; correspondents always use it, which is what makes mobility transparent to them. The address that changes at every handoff is the care-of address. The MAC address is a link-layer identifier, and the home agent has its own address, which is different from the address of the mobile node.",
    expZh: "permanent address 是移动节点在家乡网络中一直保留的地址，通信对端始终使用它，这正是对端看来移动性透明的原因。每次切换都会改变的是 care-of address；MAC 地址是链路层标识；家乡代理有它自己的地址，与移动节点的地址不同。",
    tip: "permanent address 不变（家乡网），care-of address 随拜访网而变",
    diff: 1
  },
  {
    id: "ch7-019",
    ch: 7,
    sec: "7.5 principles: addressing and routing to mobile users",
    type: "single",
    q: "What is the care-of address of a mobile node?",
    qZh: "移动节点的 care-of address（转交地址）是什么？",
    opts: [
      "An address in the visited network that is used to reach the mobile node while it is away from its home network",
      "The permanent address that the mobile node keeps in its home network",
      "The address of the correspondent that sends datagrams to the mobile node",
      "The IP address of the DNS server that resolves the name of the mobile node"
    ],
    optsZh: [
      "拜访网络中的一个地址，在移动节点离开家乡网络期间用来到达该节点",
      "移动节点在家乡网络中一直保留的永久地址",
      "向移动节点发送数据报的通信对端的地址",
      "解析移动节点名称的 DNS 服务器地址"
    ],
    ans: [0],
    exp: "The care-of address is the address in the visited network that the foreign agent (or the mobile node itself in a co-located scheme) provides, and the home agent tunnels datagrams to it. It therefore changes whenever the node moves to another visited network, in contrast to the permanent address, which never changes. Correspondent and DNS addresses play no role in this definition.",
    expZh: "care-of address 是外地代理（或共址方案中的移动节点自身）提供的、位于拜访网络中的地址，家乡代理把数据报隧道到该地址。因此节点移动到另一个拜访网络时它就改变，而 permanent address 始终不变。通信对端地址与 DNS 服务器地址与本定义无关。",
    tip: "care-of address 位于拜访网络，是隧道的终点",
    diff: 1
  },
  {
    id: "ch7-020",
    ch: 7,
    sec: "7.5 principles: addressing and routing to mobile users",
    type: "single",
    q: "Why is indirect routing also called triangle routing, and what is the resulting inefficiency?",
    qZh: "为什么 indirect routing（间接路由）又被称为 triangle routing（三角路由），其带来的低效是什么？",
    opts: [
      "Datagrams first go to the home network and are then tunneled to the visited network, so a datagram may cross the same regions twice even when the correspondent is close to the mobile node",
      "Datagrams are sent twice by the correspondent to both the home network and the visited network, doubling the load",
      "The mobile node has to send a copy of every received datagram back to its home agent for accounting",
      "Packets must be routed through three different ISPs, which is why the path is called a triangle"
    ],
    optsZh: [
      "数据报先被送到家乡网络，再被隧道到拜访网络，因此即使通信对端离移动节点很近，数据报也可能两次穿越同一区域",
      "通信对端把数据报同时发送给家乡网络和拜访网络两份，负载加倍",
      "移动节点必须把每个收到的数据报副本回送给家乡代理以便计费",
      "分组必须经过三个不同的 ISP 转发，因此路径被称为三角"
    ],
    ans: [0],
    exp: "With indirect routing the correspondent addresses the permanent address, so every datagram is delivered to the home network first; the home agent then tunnels it to the care-of address in the visited network. If the correspondent happens to be near the visited network, the traffic goes out of its way in a triangle. Nothing is duplicated, no per-packet copy is sent back for accounting, and the number of ISPs is irrelevant to the name.",
    expZh: "间接路由下通信对端使用永久地址，因此每个数据报先被投递到家乡网络，再由家乡代理隧道到拜访网络中的 care-of address。若通信对端恰好靠近拜访网络，流量就绕出一个三角形。数据报不会被复制成两份，也不需要为计费回送副本，与经过几个 ISP 无关。",
    tip: "triangle routing：先回家乡网再转发，路径绕远",
    diff: 2
  },
  {
    id: "ch7-021",
    ch: 7,
    sec: "7.5 principles: addressing and routing to mobile users",
    type: "multi",
    q: "Which statements comparing indirect routing and direct routing are correct? (Choose all that apply)",
    qZh: "比较 indirect routing（间接路由）与 direct routing（直接路由），下列哪些说法正确？（多选）",
    opts: [
      "In indirect routing the correspondent sends datagrams to the permanent address and the home agent forwards them to the care-of address",
      "In indirect routing the mobile node keeps using its permanent address from the point of view of the correspondent",
      "Triangle routing is an inefficiency of indirect routing that direct routing tries to avoid",
      "Direct routing removes the need for the mobile node to register with its home network at all",
      "Direct routing requires a mechanism, such as a correspondent agent or a direct-routing agent, that learns the care-of address"
    ],
    optsZh: [
      "间接路由中通信对端把数据报发往永久地址，家乡代理再转发到 care-of address",
      "间接路由中，从通信对端的角度看移动节点一直在使用其永久地址",
      "triangle routing 是间接路由的低效之处，直接路由试图避免它",
      "直接路由使得移动节点完全不需要向家乡网络注册",
      "直接路由需要一种机制（如 correspondent agent 或 direct-routing agent）来获得 care-of address"
    ],
    ans: [0, 1, 2, 4],
    exp: "Indirect routing hides the care-of address behind the permanent address and the home agent, which is simple but produces triangle routing. Direct routing instead lets the correspondent learn the care-of address through a correspondent agent that queries the home agent and caches the answer, so the path avoids the home network. Registration is still needed: the home agent must know the current care-of address so that the query can be answered, hence option 3 is false.",
    expZh: "间接路由把 care-of address 隐藏在永久地址与家乡代理之后，简单但产生三角路由。直接路由则由通信对端的 correspondent agent 向家乡代理查询并缓存得到的 care-of address，使路径绕过家乡网络。注册仍然必需：家乡代理必须知道当前 care-of address 才能回答该查询，故第 3 项错误。",
    tip: "间接=家乡代理转发；直接=对端获知 care-of address 后直发",
    diff: 3
  },
  {
    id: "ch7-022",
    ch: 7,
    sec: "7.5 principles: addressing and routing to mobile users",
    type: "tf",
    q: "A home agent is a router in the home network that keeps track of the care-of address of a mobile node, while a foreign agent is a router in the visited network that assists the mobile node.",
    qZh: "home agent（家乡代理）是家乡网络中跟踪移动节点 care-of address 的路由器，而 foreign agent（外地代理）是拜访网络中协助移动节点的路由器。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "This is exactly the division of labour in the slides: the home agent stays in the home network, tracks the current care-of address of the mobile node and tunnels datagrams to it, whereas the foreign agent lives in the visited network, participates in registration and often provides the care-of address and forwards the decapsulated datagrams to the mobile node.",
    expZh: "这正是课件中的分工：家乡代理留在家乡网络，跟踪移动节点当前的 care-of address 并把数据报隧道到该地址；外地代理位于拜访网络，参与注册、通常提供 care-of address，并把解封装后的数据报转发给移动节点。",
    tip: "home agent 在家乡网隧道转发；foreign agent 在拜访网协助",
    diff: 1
  },
  {
    id: "ch7-023",
    ch: 7,
    sec: "7.6 Mobile IP",
    type: "single",
    q: "The home and foreign agents advertise their presence and services with agent advertisements. Which ICMP type number is used for that message?",
    qZh: "家乡代理与外地代理通过 agent advertisement（代理通告）宣告自身的存在与服务，该报文使用哪个 ICMP 类型号？",
    opts: ["Type 9", "Type 0", "Type 3", "Type 11"],
    optsZh: ["类型 9", "类型 0", "类型 3", "类型 11"],
    ans: [0],
    exp: "Mobile IP reuses ICMP router discovery: the agent advertisement is ICMP type 9 (with a mobility agent extension), and the mobile node can then request one with an agent solicitation, ICMP type 10. Type 0 is an echo reply, type 3 is destination unreachable and type 11 is time exceeded, all of which are ordinary ICMP messages unrelated to agent discovery.",
    expZh: "Mobile IP 复用了 ICMP 的路由器发现：agent advertisement 是 ICMP 类型 9（携带移动代理扩展），移动节点也可以用 agent solicitation（ICMP 类型 10）主动索取。类型 0 是回显应答，类型 3 是目的不可达，类型 11 是超时，都是与代理发现无关的普通 ICMP 报文。",
    tip: "agent advertisement = ICMP type 9",
    diff: 1
  },
  {
    id: "ch7-024",
    ch: 7,
    sec: "7.6 Mobile IP",
    type: "multi",
    q: "Which components belong to the Mobile IP standard? (Choose all that apply)",
    qZh: "下列哪些组成部分属于 Mobile IP 标准？（多选）",
    opts: [
      "Agent advertisement by home and foreign agents",
      "Registration of the care-of address with the home agent",
      "Tunneling of datagrams from the home agent to the care-of address",
      "Renewal of the permanent address by DHCP at every handoff",
      "Resolution of the care-of address by a DNS query sent to the home network"
    ],
    optsZh: [
      "由家乡代理与外地代理发送的 agent advertisement",
      "向家乡代理注册 care-of address",
      "由家乡代理把数据报隧道到 care-of address",
      "每次切换时用 DHCP 续租永久地址",
      "通过向家乡网络发送 DNS 查询来解析 care-of address"
    ],
    ans: [0, 1, 2],
    exp: "Mobile IP has exactly three pieces: agent discovery by agent advertisement, registration of the care-of address with the home agent, and tunneling (IP-in-IP encapsulation) of datagrams to the care-of address. The permanent address is by definition fixed, so it is never renewed by DHCP at handoff, and DNS is not used to publish care-of addresses, because a DNS change would be far too slow for handoffs.",
    expZh: "Mobile IP 恰好由三部分构成：通过 agent advertisement 进行代理发现、向家乡代理注册 care-of address、以及把数据报隧道（IP-in-IP 封装）到 care-of address。永久地址按定义是固定的，切换时不会用 DHCP 续租；DNS 也不用于发布 care-of address，因为 DNS 更新对于切换来说太慢。",
    tip: "Mobile IP 三件套：代理通告 + 注册 + 隧道",
    diff: 2
  },
  {
    id: "ch7-025",
    ch: 7,
    sec: "7.6 Mobile IP",
    type: "single",
    q: "What does the home agent do when it receives a datagram addressed to the permanent address of a mobile node that is away from home?",
    qZh: "当家乡代理收到一个发往某个已离开家乡的移动节点永久地址的数据报时，它会做什么？",
    opts: [
      "It encapsulates the original datagram inside a new IP datagram whose destination is the care-of address and sends it to the visited network",
      "It sends an ICMP redirect to the correspondent so that the correspondent resends the datagram directly",
      "It rewrites only the destination address field of the datagram and forwards it with the original header unchanged",
      "It drops the datagram and notifies the DNS server that the mobile node is unreachable"
    ],
    optsZh: [
      "它把原数据报封装进一个以 care-of address 为目的地址的新 IP 数据报中，发往拜访网络",
      "它向通信对端发送 ICMP 重定向，让对端直接重发该数据报",
      "它只改写数据报的目的地址字段，原首部其余部分不变地转发",
      "它丢弃该数据报并通知 DNS 服务器该移动节点不可达"
    ],
    ans: [0],
    exp: "Forwarding to a care-of address uses tunneling: the home agent puts the whole original datagram, header included, into the payload of a new outer datagram addressed to the care-of address. The foreign agent decapsulates it and delivers the inner datagram to the mobile node, which is why the mobile node still sees its permanent address in the inner header. In Mobile IP the home agent does not send ICMP redirects to correspondents and does not merely rewrite the destination field.",
    expZh: "向 care-of address 转发使用隧道：家乡代理把整个原数据报（含首部）放进一个以 care-of address 为目的地址的新外层数据报的载荷中。外地代理解封装后把内层数据报交给移动节点，因此移动节点在内层首部看到的仍是自己的永久地址。Mobile IP 中家乡代理不会向对端发 ICMP 重定向，也不是简单改写目的地址字段。",
    tip: "隧道 = 原数据报整体封装进外层 IP，目的为 care-of address",
    diff: 3
  },
  {
    id: "ch7-026",
    ch: 7,
    sec: "7.7 handling mobility in cellular networks",
    type: "single",
    q: "Which statement correctly contrasts the HLR and the VLR in GSM?",
    qZh: "关于 GSM 中 HLR 与 VLR 的对比，下列哪项正确？",
    opts: [
      "The HLR keeps permanent subscriber information including the current location of the subscriber, while the VLR keeps temporary information about users visiting its area",
      "The HLR keeps temporary information about visiting users, while the VLR keeps permanent subscriber records for the whole provider",
      "Both registers are located in the mobile station and are updated at every handoff",
      "The HLR stores the care-of address of the mobile node and the VLR stores its permanent address"
    ],
    optsZh: [
      "HLR 保存用户永久信息（含用户当前位置），VLR 保存来访其区域的用户的临时信息",
      "HLR 保存来访用户的临时信息，VLR 保存整个运营商的永久用户记录",
      "两个寄存器都位于移动台内，并在每次切换时更新",
      "HLR 存放移动节点的 care-of address，VLR 存放其永久地址"
    ],
    ans: [0],
    exp: "In GSM the HLR (home location register) is the database of a subscriber's home provider: it stores permanent subscriber data and the current location, that is, which VLR is serving the user. The VLR (visitor location register) is associated with a visited area and temporarily holds records of users currently in that area. Neither register sits in the mobile station, and the HLR/VLR pair is not a permanent address versus care-of address pair.",
    expZh: "GSM 中 HLR（home location register，归属位置寄存器）是用户归属运营商的数据库：保存永久用户数据以及当前位置，即哪个 VLR 正在服务该用户。VLR（visitor location register，拜访位置寄存器）与某个拜访区域相关，临时保存当前位于该区域的用户记录。两个寄存器都不在移动台内，HLR/VLR 也不是永久地址与 care-of address 的对应关系。",
    tip: "HLR=永久信息+当前位置；VLR=本区域来访用户临时信息",
    diff: 1
  },
  {
    id: "ch7-027",
    ch: 7,
    sec: "7.7 handling mobility in cellular networks",
    type: "tf",
    q: "In GSM a handoff transfers an ongoing call from one base station to another, while paging is used to locate a mobile station in its current cell when a call arrives for it.",
    qZh: "在 GSM 中，handoff（切换）把正在进行的呼叫从一个基站转移到另一个基站，而 paging（寻呼）在呼叫到达时用于在移动台当前所在小区中定位该移动台。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "The two operations solve different problems. Handoff keeps an active call alive while the mobile station moves out of the coverage of its current base station: the old and new base stations, coordinated by the MSC, transfer the call. Paging is used at call setup for an idle mobile station: the network broadcasts a paging message in the cells of the area recorded in the VLR so that the mobile station can answer and the call can be routed to it.",
    expZh: "两个操作解决不同问题。handoff 在移动台移出当前基站覆盖范围时保持活动呼叫不中断：由 MSC 协调的新旧基站完成呼叫转移。paging 用于空闲移动台的呼叫建立阶段：网络在 VLR 中记录的区域各小区内广播寻呼消息，使移动台能够应答并让呼叫被路由到它。",
    tip: "handoff 保通话；paging 找空闲用户",
    diff: 2
  },
  {
    id: "ch7-028",
    ch: 7,
    sec: "7.7 handling mobility in cellular networks",
    type: "multi",
    q: "Which statements about GSM mobility management are correct? (Choose all that apply)",
    qZh: "关于 GSM 的移动性管理，下列哪些说法正确？（多选）",
    opts: [
      "The HLR stores permanent subscriber information together with the identity of the VLR that currently serves the subscriber",
      "The VLR stores temporary information about the users that are visiting its area",
      "During call setup the MSC consults the VLR and, if needed, the HLR to find the visited network of the called mobile station",
      "A handoff between base stations is coordinated so that the ongoing call is transferred to the new base station",
      "The care-of address in GSM is the IMSI of the mobile station"
    ],
    optsZh: [
      "HLR 保存用户永久信息以及当前服务该用户的 VLR 标识",
      "VLR 保存来访其区域的用户的临时信息",
      "呼叫建立时 MSC 查询 VLR，必要时查询 HLR，以找到被叫移动台所在的拜访网络",
      "基站之间的切换经过协调，使正在进行的呼叫转移到新基站",
      "GSM 中的 care-of address 就是移动台的 IMSI"
    ],
    ans: [0, 1, 2, 3],
    exp: "GSM separates permanent data (HLR) from temporary visitor data (VLR), and routing a call to a mobile station means asking the HLR where the subscriber currently is and then the VLR for the exact cell or area, after which the MSC connects the call. Handoff keeps the call alive across base stations. Option 5 is wrong because the IMSI is the permanent subscriber identity, not a routable temporary address, and GSM does not use the Mobile IP notion of a care-of address.",
    expZh: "GSM 把永久数据（HLR）与来访者临时数据（VLR）分离；把呼叫路由到移动台，就是先问 HLR 用户当前在哪里，再问 VLR 具体的小区或区域，然后由 MSC 接续呼叫。handoff 使呼叫跨基站不中断。第 5 项错误：IMSI 是永久的用户标识，不是可路由的临时地址，GSM 也不使用 Mobile IP 的 care-of address 概念。",
    tip: "GSM：HLR 定位 VLR，VLR 定位小区，MSC 接续",
    diff: 3
  },
  {
    id: "ch7-029",
    ch: 7,
    sec: "7.8 mobility and higher-layer protocols",
    type: "single",
    q: "Why does TCP throughput often drop when a mobile node changes its point of attachment?",
    qZh: "为什么移动节点改变连接点时，TCP 吞吐量往往会下降？",
    opts: [
      "Packets in flight may be lost or reordered while the route changes, and TCP interprets the resulting losses as congestion and reduces its congestion window",
      "TCP must be restarted with a new port number at every handoff, so all connections are torn down",
      "The mobile node must renegotiate its permanent address with the correspondent, which resets the connection",
      "TCP timers become invalid because the round-trip time is always larger in a wireless network than in a wired network"
    ],
    optsZh: [
      "路由改变期间在途分组可能丢失或乱序，TCP 把这些丢失解释为拥塞并减小拥塞窗口",
      "每次切换时 TCP 都必须用新的端口号重启，因此所有连接都被拆除",
      "移动节点必须与通信对端重新协商永久地址，从而导致连接重置",
      "由于无线网络的往返时间总大于有线网络，TCP 定时器会失效"
    ],
    ans: [0],
    exp: "Mobility looks like packet loss to TCP: when the route changes, datagrams may be dropped or delivered out of order, and TCP has no way to know that the loss was caused by mobility rather than by congestion. The standard reaction is to cut the congestion window and enter slow start, so throughput collapses temporarily. TCP connections survive a handoff because the socket is identified by addresses and ports that do not change, and RTT is not systematically larger in wireless networks.",
    expZh: "移动性在 TCP 看来就像丢包：路由改变时数据报可能被丢弃或乱序到达，而 TCP 无法区分这是移动性造成还是拥塞造成。其标准反应是减小拥塞窗口并进入慢启动，于是吞吐量暂时崩塌。由于套接字由不变的地址与端口标识，TCP 连接在切换后仍然存活；无线网络的 RTT 也并非总是更大。",
    tip: "移动性造成的丢包被 TCP 误判为拥塞",
    diff: 2
  },
  {
    id: "ch7-030",
    ch: 7,
    sec: "7.8 mobility and higher-layer protocols",
    type: "tf",
    q: "A higher-layer approach to mobility can keep a session alive by re-establishing or redirecting it, for example with SIP, instead of hiding the address change from TCP.",
    qZh: "上层的移动性方案可以通过重新建立或重定向会话（例如使用 SIP）来保持会话存活，而不是对 TCP 隐藏地址变化。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "The slides close the mobility chapter by noting that mobility can also be handled above the network layer. Instead of the network hiding the change of address, an application-layer signalling protocol such as SIP can be used to set up a new session or redirect the existing one to the new address, which avoids the triangle routing and the TCP misreading of mobility as congestion.",
    expZh: "课件在结束移动性一章时指出，移动性也可以在网络层之上处理。与其让网络隐藏地址变化，不如用 SIP 这类应用层信令协议建立新会话或把已有会话重定向到新地址，从而避免三角路由以及 TCP 把移动性误判为拥塞。",
    tip: "上层移动性：SIP 重定向会话，不对 TCP 隐藏变化",
    diff: 2
  }
]);
