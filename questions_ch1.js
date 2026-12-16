window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: "ch1-001",
    ch: 1,
    sec: "1.1 what is the Internet?",
    type: "single",
    q: "According to the courseware, a protocol defines which of the following?",
    qZh: "按照课件，protocol（协议）定义了下列哪一项？",
    opts: [
      "the format and order of messages exchanged between communicating entities, and the actions taken on the transmission or receipt of a message",
      "the physical shape of the connectors and the maximum bit rate of a link",
      "the IP address that the ISP assigns to each host",
      "the set of application programs that a host is allowed to run"
    ],
    optsZh: [
      "通信实体之间交换报文的格式与顺序，以及发送或接收报文时所采取的动作",
      "连接器的物理形状和链路的最大比特率",
      "ISP 为每台主机分配的 IP 地址",
      "一台主机被允许运行的应用程序集合"
    ],
    ans: [0],
    exp: "A protocol defines (1) the format and order of messages exchanged and (2) the actions taken on message transmission or receipt. Connector shape and bit rate are physical-layer characteristics, not protocol rules. An IP address is addressing information obtained from DHCP or static configuration. Applications are processes that use the protocol, not the definition of the protocol itself.",
    expZh: "protocol（协议）定义两件事：①交换报文的格式与顺序；②发送或接收报文时采取的动作。连接器形状与比特率属于物理层特性，不属于协议规则。IP 地址属于寻址信息，由 DHCP（动态主机配置协议）或静态配置获得。应用程序是使用协议的进程（process），不是协议本身的定义。",
    tip: "protocol 三要素：报文格式、顺序、动作",
    diff: 1
  },
  {
    id: "ch1-002",
    ch: 1,
    sec: "1.1 what is the Internet?",
    type: "single",
    q: "Which statement matches the 'services' view of the Internet rather than the 'nuts and bolts' view?",
    qZh: "下列哪一句属于 Internet 的 services（服务）视角，而不是 nuts and bolts（部件）视角？",
    opts: [
      "the Internet is an infrastructure that provides services to applications such as the Web, e-mail and streaming video",
      "the Internet is a network of networks made of end systems, communication links and packet switches",
      "the Internet consists of billions of connected computing devices running network applications",
      "the Internet is built from routers interconnected by links of different transmission rates"
    ],
    optsZh: [
      "Internet 是一种为 Web（万维网）、e-mail（电子邮件）、流媒体视频等应用提供服务的设施",
      "Internet 是由端系统、通信链路和分组交换机组成的网络之网络",
      "Internet 由数十亿台运行网络应用的互联计算设备组成",
      "Internet 由不同传输速率的链路互连的路由器构成"
    ],
    ans: [0],
    exp: "The services view describes the Internet as an infrastructure that provides services to distributed applications, including Web, e-mail, streaming video and social networks. Options 1, 2 and 3 list hardware components (end systems, links, packet switches, routers), which is exactly the 'nuts and bolts' view.",
    expZh: "services（服务）视角把 Internet 描述为一种为分布式应用提供服务的设施，例如 Web（万维网）、e-mail（电子邮件）、流媒体视频和社交网络。其余三个选项列举的是端系统（end system）、链路（link）、分组交换机（packet switch）、路由器（router）等硬件组成，正是 nuts and bolts（部件）视角。",
    tip: "services 视角 vs nuts and bolts 视角",
    diff: 1
  },
  {
    id: "ch1-003",
    ch: 1,
    sec: "1.1 what is the Internet?",
    type: "tf",
    q: "In the 'nuts and bolts' view, the Internet is a network of networks in which end systems are connected by communication links and packet switches.",
    qZh: "在 nuts and bolts（部件）视角下，Internet 是一个网络之网络，其中端系统由通信链路和分组交换机连接。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "True. The nuts and bolts view describes the Internet as end systems (hosts) interconnected by communication links and packet switches, forming a network of networks. There is no false component in this statement: links, packet switches and end systems are exactly the three building blocks named in the slides.",
    expZh: "正确。nuts and bolts（部件）视角把 Internet 描述为：端系统（end system）通过通信链路（communication link）和分组交换机（packet switch）互连，从而构成网络之网络（network of networks）。题干中的链路、分组交换机、端系统正是课件列出的三个基本组成部件，没有错误成分。",
    tip: "Internet 三大组成部件",
    diff: 1
  },
  {
    id: "ch1-004",
    ch: 1,
    sec: "1.2 network edge",
    type: "single",
    q: "Which home access network uses the existing telephone line to exchange data with a DSLAM located in the telephone company's central office?",
    qZh: "哪一种家庭接入网络使用现有电话线与电话公司中心局中的 DSLAM 交换数据？",
    opts: [
      "DSL (digital subscriber line)",
      "HFC (hybrid fiber coax) cable access",
      "FTTH (fiber to the home)",
      "4G LTE cellular access"
    ],
    optsZh: [
      "DSL（数字用户线）",
      "HFC（混合光纤同轴）电缆接入",
      "FTTH（光纤到户）",
      "4G LTE 蜂窝接入"
    ],
    ans: [0],
    exp: "DSL reuses the existing telephone line: the DSL modem in the home exchanges data with a DSLAM in the central office. HFC uses coaxial cable and a cable head end, not the telephone line. FTTH runs optical fiber from the central office to the home. 4G LTE is a mobile (cellular) access network with a base station, not a telephone-line access network.",
    expZh: "DSL（数字用户线）复用现有电话线：家庭中的 DSL modem 与中心局（central office）中的 DSLAM（数字用户线接入复用器）交换数据。HFC（混合光纤同轴）使用同轴电缆和电缆头端（head end），不走电话线。FTTH（光纤到户）从中心局直接铺设光纤到家庭。4G LTE 是蜂窝（移动）接入网，通过基站接入，也与电话线无关。",
    tip: "DSL + DSLAM 复用电话线",
    diff: 1
  },
  {
    id: "ch1-005",
    ch: 1,
    sec: "1.2 network edge",
    type: "single",
    q: "In an HFC (hybrid fiber coax) cable access network, which statement about the downstream channel is correct?",
    qZh: "在 HFC（混合光纤同轴）电缆接入网中，关于下行信道（downstream channel）的说法哪一项正确？",
    opts: [
      "every packet sent from the head end travels downstream on every link to every home, so the downstream channel is shared",
      "each home receives a dedicated frequency band that no other home can use",
      "the downstream channel carries only control messages, while all data travel upstream",
      "the downstream channel is a circuit-switched channel reserved per home for the whole session"
    ],
    optsZh: [
      "从头端（head end）发出的每个分组都会沿每条链路下行到每个家庭，因此下行信道是共享的",
      "每个家庭获得一条其他家庭无法使用的专用频段",
      "下行信道只承载控制报文，所有数据都在上行信道传输",
      "下行信道是为每个家庭在整个会话期间预留的电路交换信道"
    ],
    ans: [0],
    exp: "HFC is a shared broadcast medium: packets sent by the head end go downstream to every home, so multiple homes share the downstream channel. There is no dedicated per-home frequency band, control-only channel, or per-home circuit reservation in HFC; FDM is used to divide the spectrum into channels shared by all subscribers on the segment.",
    expZh: "HFC 是一种共享的广播介质：头端发出的分组会沿每条链路下行到每个家庭，因此下行信道由多个家庭共享。HFC 中不存在为每个家庭专用的频段、也不存在只传控制报文的下行信道、更没有为单个家庭预留的电路交换信道；频段是用 FDM（频分复用）划分为若干信道，由该段上所有用户共享。",
    tip: "HFC 上行/下行信道共享",
    diff: 2
  },
  {
    id: "ch1-006",
    ch: 1,
    sec: "1.2 network edge",
    type: "multi",
    q: "Which of the following are guided media?",
    qZh: "下列哪些属于 guided media（导引型介质）？",
    opts: [
      "twisted-pair copper wire",
      "coaxial cable",
      "fiber optic cable",
      "terrestrial microwave"
    ],
    optsZh: [
      "双绞铜线",
      "同轴电缆",
      "光纤电缆",
      "地面微波"
    ],
    ans: [0, 1, 2],
    exp: "Guided media are media in which the signal travels along a solid medium: twisted-pair copper wire, coaxial cable and fiber optic cable. Terrestrial microwave is an unguided medium because the signal propagates through free space rather than along a physical conductor.",
    expZh: "guided media（导引型介质）指信号沿固体介质传播的介质：双绞铜线、同轴电缆、光纤电缆都属于这一类。terrestrial microwave（地面微波）属于 unguided media（非导引型介质），信号在自由空间中传播，不沿物理导体传输。",
    tip: "guided vs unguided 物理介质",
    diff: 1
  },
  {
    id: "ch1-007",
    ch: 1,
    sec: "1.2 network edge",
    type: "single",
    q: "Which physical medium has very high bit transmission rates, is immune to electromagnetic interference, and is hard to splice?",
    qZh: "哪一种物理介质具有很高的比特传输速率、不受电磁干扰影响，但难以拼接（splice）？",
    opts: [
      "fiber optic cable",
      "twisted-pair copper wire",
      "coaxial cable",
      "radio (terrestrial microwave)"
    ],
    optsZh: [
      "光纤电缆",
      "双绞铜线",
      "同轴电缆",
      "无线电（地面微波）"
    ],
    ans: [0],
    exp: "Fiber optic cable carries high-speed, low-error transmissions because it is immune to electromagnetic interference and has low attenuation; it is however expensive and difficult to splice. Twisted-pair and coaxial cable are affected by electromagnetic noise and have lower rates. Radio is unguided and is not the medium described by 'hard to splice'.",
    expZh: "光纤电缆能提供高速、低误码的传输，因为它不受电磁干扰（electromagnetic interference）影响且衰减很小；缺点是成本高、难以拼接。双绞铜线和同轴电缆都受电磁噪声影响，速率也较低。无线电属于非导引型介质，与「难以拼接」这一特性无关。",
    tip: "光纤：高速、抗电磁干扰、难拼接",
    diff: 1
  },
  {
    id: "ch1-008",
    ch: 1,
    sec: "1.3 network core",
    type: "single",
    q: "What does store-and-forward mean for a packet switch?",
    qZh: "对分组交换机而言，store-and-forward（存储转发）是什么意思？",
    opts: [
      "the switch must receive the entire packet before it can begin transmitting the first bit onto the output link",
      "the switch starts forwarding the first bit of a packet before the last bit has arrived",
      "the switch stores packets for a fixed period and then broadcasts them on all links",
      "the switch reserves an end-to-end circuit before forwarding the first packet"
    ],
    optsZh: [
      "交换机必须收到完整分组之后，才能开始把第一个比特发送到输出链路上",
      "交换机在分组的最后一个比特到达之前就开始转发第一个比特",
      "交换机把分组存储固定时长后再向所有链路广播",
      "交换机在转发第一个分组之前预留一条端到端电路"
    ],
    ans: [0],
    exp: "Store-and-forward means the entire packet must be received (stored) before the first bit can be transmitted (forwarded) on the output link; this is the source of the L/R transmission delay per hop. Starting to forward before the last bit arrives is cut-through switching, and broadcasting on all links is flooding, not store-and-forward. Circuit reservation belongs to circuit switching, not packet switching.",
    expZh: "store-and-forward（存储转发）指必须接收（store）完整分组后，才能把第一个比特发送（forward）到输出链路，这正是每跳产生 L/R 传输时延的原因。在最后一个比特到达前就转发属于 cut-through 交换；向所有链路广播属于 flooding。预留端到端电路属于电路交换（circuit switching），与分组交换的存储转发不同。",
    tip: "store-and-forward 与每跳 L/R 时延",
    diff: 2
  },
  {
    id: "ch1-009",
    ch: 1,
    sec: "1.3 network core",
    type: "single",
    q: "A packet of 2,000 bytes is sent from source to destination over a path of 3 links, each with rate 4 Mbps. Ignoring propagation, processing and queueing delays, what is the total store-and-forward delay?",
    qZh: "一个 2,000 字节的分组经过 3 段链路从源发送到目的主机，每段链路速率 4 Mbps。忽略传播、处理与排队时延，总存储转发时延是多少？",
    opts: [
      "12 ms",
      "4 ms",
      "8 ms",
      "1.5 ms"
    ],
    optsZh: [
      "12 ms",
      "4 ms",
      "8 ms",
      "1.5 ms"
    ],
    ans: [0],
    exp: "L = 2,000 bytes = 16,000 bits. Transmission delay on one link is d_trans = L/R = 16,000 bit / 4,000,000 bit/s = 4 ms. With 3 links the packet must be stored and forwarded 3 times, so the total delay is 3 x 4 ms = 12 ms. The values 4 ms and 8 ms count only 1 or 2 hops, and 1.5 ms is not produced by this ratio.",
    expZh: "L = 2,000 字节 = 16,000 比特。单段链路的传输时延 d_trans = L/R = 16,000 bit ÷ 4,000,000 bit/s = 4 ms。经过 3 段链路需要存储转发 3 次，故总时延 = 3 × 4 ms = 12 ms。4 ms 与 8 ms 分别只算了 1 跳和 2 跳；1.5 ms 与该比值无关。",
    tip: "N 段链路存储转发 = N × L/R",
    diff: 3
  },
  {
    id: "ch1-010",
    ch: 1,
    sec: "1.3 network core",
    type: "single",
    q: "A 640,000-bit file is sent over a TDM circuit on a 1 Gbps link that is divided into 24 slots. What is the transmission time of the file?",
    qZh: "一个 640,000 比特的文件通过一条 1 Gbps、划分为 24 个时隙的 TDM 电路发送，文件的传输时间是多少？",
    opts: [
      "15.36 ms",
      "0.64 ms",
      "24 ms",
      "640 ms"
    ],
    optsZh: [
      "15.36 ms",
      "0.64 ms",
      "24 ms",
      "640 ms"
    ],
    ans: [0],
    exp: "Each TDM circuit gets 1/24 of the link rate, i.e. 1 Gbps / 24 = 41.67 Mbps. Transmission time = 640,000 bit / (1e9/24 bit/s) = 640,000 x 24 / 1e9 = 0.01536 s = 15.36 ms. The value 0.64 ms ignores the 24-way slot sharing, 24 ms is the slot count mistaken for a time, and 640 ms has no calculation basis.",
    expZh: "每条 TDM 电路分得链路速率的 1/24，即 1 Gbps ÷ 24 = 41.67 Mbps。传输时间 = 640,000 bit ÷ (1e9/24 bit/s) = 640,000 × 24 ÷ 1e9 = 0.01536 s = 15.36 ms。0.64 ms 忽略了 24 路时隙共享；24 ms 把时隙数当成时间；640 ms 没有计算依据。",
    tip: "TDM 每电路速率 = 链路速率 / 时隙数",
    diff: 3
  },
  {
    id: "ch1-011",
    ch: 1,
    sec: "1.3 network core",
    type: "multi",
    q: "Which statements about circuit switching are correct?",
    qZh: "关于电路交换（circuit switching），下列哪些说法正确？",
    opts: [
      "it reserves end-to-end resources for the duration of the session",
      "it guarantees a constant transmission rate for the session",
      "it dedicates resources even when the user is silent, so it is inefficient for bursty traffic",
      "it requires no call setup before data can be sent"
    ],
    optsZh: [
      "它在会话持续期间预留端到端资源",
      "它为会话保证恒定的传输速率",
      "即使用户静默时也独占资源，因此对突发性（bursty）流量效率低",
      "发送数据前不需要任何呼叫建立（call setup）"
    ],
    ans: [0, 1, 2],
    exp: "Circuit switching reserves a dedicated end-to-end circuit for the whole session, so it gives a guaranteed constant rate but wastes resources when the user is idle, which makes it inefficient for bursty traffic. Option 3 is wrong because circuit switching needs call setup (signaling) before any data can be sent; the no-setup property belongs to packet switching.",
    expZh: "电路交换为整个会话预留专用端到端电路，因此能保证恒定速率，但用户空闲时资源仍被独占，对突发性（bursty）流量效率低。第 4 项错误：电路交换必须先进行呼叫建立（call setup，即信令），才能发送数据；无需建立这一点属于分组交换（packet switching）。",
    tip: "电路交换：预留资源、保证速率、需 call setup",
    diff: 2
  },
  {
    id: "ch1-012",
    ch: 1,
    sec: "1.3 network core",
    type: "multi",
    q: "Compared with circuit switching, packet switching has which of the following properties?",
    qZh: "与电路交换相比，分组交换（packet switching）具有下列哪些性质？",
    opts: [
      "it allows more users to use the network because resources are shared on demand",
      "it is better suited to bursty traffic",
      "it can suffer queueing delay and packet loss",
      "it provides a reserved end-to-end transmission rate for each session"
    ],
    optsZh: [
      "资源按需共享，因此能容纳更多用户同时使用网络",
      "更适合突发性（bursty）流量",
      "可能出现排队时延（queueing delay）和分组丢失（packet loss）",
      "为每个会话提供预留的端到端传输速率"
    ],
    ans: [0, 1, 2],
    exp: "Packet switching shares link and switch resources on demand, so many more users can be supported and bursty traffic is handled efficiently; the price is queueing delay and packet loss when the arrival rate exceeds the link rate. A reserved end-to-end rate is the property of circuit switching, not packet switching.",
    expZh: "分组交换按需共享链路与交换机资源，因此能支持更多用户、更适合突发性流量；代价是当到达速率超过链路速率时会出现排队时延与分组丢失。为每个会话提供预留的端到端速率是电路交换的特性，分组交换并不提供这种保证。",
    tip: "分组交换：共享资源、适合突发、有排队与丢包",
    diff: 2
  },
  {
    id: "ch1-013",
    ch: 1,
    sec: "1.3 network core",
    type: "tf",
    q: "An IXP (Internet exchange point) is a meeting point where multiple ISPs can peer and exchange traffic directly.",
    qZh: "IXP（Internet 交换点）是多个 ISP 可以互相 peering 并直接交换流量的汇聚点。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "True. In the network-of-networks structure, ISPs at the same level often peer at an IXP so that traffic between them does not have to pass through a provider. The statement contains no error: an IXP is exactly a meeting point for peering and traffic exchange.",
    expZh: "正确。在网络之网络（network of networks）结构中，同一层级的 ISP 常在 IXP（Internet 交换点）进行 peering，使彼此之间的流量不必经过上游提供商。题干没有错误成分：IXP 正是用于 peering 与流量交换的汇聚点。",
    tip: "IXP 用于同级 ISP peering",
    diff: 1
  },
  {
    id: "ch1-014",
    ch: 1,
    sec: "1.4 delay, loss, throughput in networks",
    type: "single",
    q: "Which delay component equals L/R, where L is the packet length in bits and R is the link rate?",
    qZh: "哪一个时延分量等于 L/R（L 为分组比特长度，R 为链路速率）？",
    opts: [
      "transmission delay (d_trans)",
      "propagation delay (d_prop)",
      "processing delay (d_proc)",
      "queueing delay (d_queue)"
    ],
    optsZh: [
      "传输时延 d_trans",
      "传播时延 d_prop",
      "处理时延 d_proc",
      "排队时延 d_queue"
    ],
    ans: [0],
    exp: "d_trans = L/R is the time needed to push all L bits of the packet onto the link of rate R. d_prop = d/s depends on the distance and the propagation speed, not on packet length. d_proc is the time to examine the header and determine the output port. d_queue is the time waiting for transmission and depends on the congestion level.",
    expZh: "d_trans = L/R 是把分组的 L 个比特全部推上速率为 R 的链路所需的时间。d_prop = d/s 取决于距离与传播速度，与分组长度无关。d_proc 是检查首部并决定输出端口的时间。d_queue 是等待传输的时间，取决于拥塞程度。",
    tip: "d_trans = L/R 与 d_prop = d/s 区分",
    diff: 2
  },
  {
    id: "ch1-015",
    ch: 1,
    sec: "1.4 delay, loss, throughput in networks",
    type: "single",
    q: "A link is 2,500 km long and the propagation speed is 2.5 x 10^8 m/s. What is the propagation delay d_prop?",
    qZh: "一条链路长 2,500 km，传播速度 2.5 × 10^8 m/s，传播时延 d_prop 是多少？",
    opts: [
      "10 ms",
      "1 ms",
      "100 ms",
      "0.1 ms"
    ],
    optsZh: [
      "10 ms",
      "1 ms",
      "100 ms",
      "0.1 ms"
    ],
    ans: [0],
    exp: "d_prop = d/s = 2,500,000 m / (2.5 x 10^8 m/s) = 0.01 s = 10 ms. The propagation delay does not depend on the packet length or the link rate. 1 ms corresponds to a 250 km link, 100 ms to a 25,000 km link, and 0.1 ms is off by two orders of magnitude.",
    expZh: "d_prop = d/s = 2,500,000 m ÷ (2.5 × 10^8 m/s) = 0.01 s = 10 ms。传播时延与分组长度、链路速率都无关。1 ms 对应 250 km 链路，100 ms 对应 25,000 km 链路，0.1 ms 差两个数量级。",
    tip: "d_prop = d/s",
    diff: 3
  },
  {
    id: "ch1-016",
    ch: 1,
    sec: "1.4 delay, loss, throughput in networks",
    type: "single",
    q: "Packets of average length 1,000 bytes arrive at a link of rate 10 Mbps at an average rate of 400 packets per second. What is the traffic intensity La/R?",
    qZh: "平均长度 1,000 字节的分组以平均每秒 400 个的速率到达速率为 10 Mbps 的链路，traffic intensity（流量强度）La/R 是多少？",
    opts: [
      "0.32",
      "3.2",
      "0.0032",
      "32"
    ],
    optsZh: [
      "0.32",
      "3.2",
      "0.0032",
      "32"
    ],
    ans: [0],
    exp: "L = 1,000 bytes = 8,000 bits. La/R = (8,000 bit x 400 /s) / 10,000,000 bit/s = 3,200,000 / 10,000,000 = 0.32. Since La/R < 1 the queue does not grow without bound. The value 3.2 comes from using L = 10,000 bits; 0.0032 from dividing by 1 Gbps; 32 from multiplying the rates incorrectly.",
    expZh: "L = 1,000 字节 = 8,000 比特。La/R = (8,000 bit × 400 /s) ÷ 10,000,000 bit/s = 3,200,000 ÷ 10,000,000 = 0.32。因为 La/R < 1，队列不会无界增长。3.2 是把 L 当成 10,000 比特算得；0.0032 是按 1 Gbps 除得；32 是速率换算错误。",
    tip: "traffic intensity = La/R",
    diff: 3
  },
  {
    id: "ch1-017",
    ch: 1,
    sec: "1.4 delay, loss, throughput in networks",
    type: "single",
    q: "A server sends to a client through a server link of 2 Mbps and a client access link of 1 Mbps, and 10 connections share both links equally. What is the per-connection throughput?",
    qZh: "服务器经速率为 2 Mbps 的服务器链路和 1 Mbps 的客户接入链路向客户发送数据，10 条连接平均共享这两条链路，每条连接的吞吐量是多少？",
    opts: [
      "100 kbps",
      "200 kbps",
      "1 Mbps",
      "2 Mbps"
    ],
    optsZh: [
      "100 kbps",
      "200 kbps",
      "1 Mbps",
      "2 Mbps"
    ],
    ans: [0],
    exp: "With 10 connections sharing the server link, each gets 2 Mbps / 10 = 200 kbps; sharing the client access link gives 1 Mbps / 10 = 100 kbps. The throughput per connection is the minimum, min(200 kbps, 100 kbps) = 100 kbps, because the bottleneck link is the client access link. 200 kbps ignores the access-link bottleneck, and 1 Mbps or 2 Mbps ignores the 10-way sharing.",
    expZh: "10 条连接共享服务器链路，每条得 2 Mbps ÷ 10 = 200 kbps；共享客户接入链路得 1 Mbps ÷ 10 = 100 kbps。每条连接的吞吐量取最小值 min(200 kbps, 100 kbps) = 100 kbps，瓶颈链路（bottleneck link）是客户接入链路。200 kbps 忽略了接入链路的瓶颈；1 Mbps 与 2 Mbps 忽略了 10 路共享。",
    tip: "端到端吞吐量 = min(各链路速率)，再除以共享连接数",
    diff: 3
  },
  {
    id: "ch1-018",
    ch: 1,
    sec: "1.4 delay, loss, throughput in networks",
    type: "multi",
    q: "Which statements about delay, loss and throughput are correct?",
    qZh: "关于时延、丢失与吞吐量，下列哪些说法正确？",
    opts: [
      "queueing delay at an output link depends on the congestion level of that link",
      "a packet can be lost when the buffer in front of a link is full",
      "the throughput of a path is limited by its bottleneck link",
      "the end-to-end delay is the sum of the queueing delays only"
    ],
    optsZh: [
      "输出链路上的排队时延取决于该链路的拥塞程度",
      "当链路前的缓冲区已满时，分组会被丢弃",
      "一条路径的吞吐量受其瓶颈链路限制",
      "端到端时延只是各段排队时延之和"
    ],
    ans: [0, 1, 2],
    exp: "Queueing delay depends on the congestion level, a packet is dropped when the output buffer is full, and the path throughput is set by the bottleneck link (the minimum link rate). Option 4 is wrong: the end-to-end delay sums the processing, queueing, transmission and propagation delays of all links, not only the queueing delays.",
    expZh: "排队时延取决于拥塞程度；输出缓冲区满时分组被丢弃；路径吞吐量由瓶颈链路（最小链路速率）决定。第 4 项错误：端到端时延是各链路的处理时延、排队时延、传输时延与传播时延之和，不只是排队时延。",
    tip: "四类时延之和 + 瓶颈链路",
    diff: 2
  },
  {
    id: "ch1-019",
    ch: 1,
    sec: "1.4 delay, loss, throughput in networks",
    type: "single",
    q: "Which diagnostic program measures the delay to routers along the path toward a destination?",
    qZh: "哪一个诊断程序用于测量通往目的主机的路径上各路由器的时延？",
    opts: [
      "traceroute",
      "Wireshark",
      "ping",
      "nslookup"
    ],
    optsZh: [
      "traceroute",
      "Wireshark",
      "ping",
      "nslookup"
    ],
    ans: [0],
    exp: "Traceroute sends probes with increasing TTL values and reports the delay to each router along the path. Wireshark is a packet sniffer, not a path-delay measurement tool. Ping measures round-trip time to one destination host, not per-router delays. nslookup queries DNS records and does not measure link delays.",
    expZh: "traceroute 通过逐次增大 TTL 的探测报文，报告沿途每个路由器的时延。Wireshark 是分组嗅探器（packet sniffer），不是路径时延测量工具。ping 只测量到某一目的主机的往返时延，不给出逐跳时延。nslookup 用于查询 DNS 记录，不测量链路时延。",
    tip: "traceroute 逐跳时延",
    diff: 1
  },
  {
    id: "ch1-020",
    ch: 1,
    sec: "1.4 delay, loss, throughput in networks",
    type: "tf",
    q: "If the traffic intensity La/R is greater than 1, the queue in front of the link grows without bound in theory, and packets are lost when the buffer is full.",
    qZh: "若 traffic intensity（流量强度）La/R 大于 1，理论上链路前队列会无界增长，缓冲区满时分组将被丢弃。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "True. When La/R > 1 the arrival rate exceeds the service rate, so the average queueing delay grows toward infinity in theory; in a real router the finite buffer fills up and arriving packets are dropped, which is packet loss. If La/R < 1 the queue does not grow without bound, so the statement would fail.",
    expZh: "正确。当 La/R > 1 时到达速率超过服务速率，理论上平均排队时延趋于无穷大；在实际路由器中有限缓冲区会被填满，随后到达的分组被丢弃，即 packet loss（分组丢失）。若 La/R < 1，队列不会无界增长，该说法就不成立。",
    tip: "La/R > 1 队列无界增长",
    diff: 2
  },
  {
    id: "ch1-021",
    ch: 1,
    sec: "1.5 protocol layers, service models",
    type: "single",
    q: "Which layer is responsible for moving datagrams from the source host to the destination host?",
    qZh: "哪一层负责把数据报（datagram）从源主机移动到目的主机？",
    opts: [
      "network layer",
      "transport layer",
      "link layer",
      "application layer"
    ],
    optsZh: [
      "网络层",
      "运输层",
      "链路层",
      "应用层"
    ],
    ans: [0],
    exp: "The network layer moves datagrams from source host to destination host using IP and routing protocols. The transport layer moves application messages between processes on different hosts. The link layer moves frames between directly connected (neighboring) nodes. The application layer supports network applications such as HTTP and DNS.",
    expZh: "网络层（network layer）使用 IP 与路由协议把数据报从源主机移动到目的主机。运输层（transport layer）在不同主机上的进程之间传送应用报文。链路层（link layer）在直接相连（相邻）的节点之间传送帧。应用层（application layer）支持 HTTP、DNS 等网络应用。",
    tip: "五层模型各层职责",
    diff: 1
  },
  {
    id: "ch1-022",
    ch: 1,
    sec: "1.5 protocol layers, service models",
    type: "single",
    q: "Which two layers of the ISO/OSI reference model are missing from the Internet protocol stack?",
    qZh: "ISO/OSI 参考模型中的哪两层在 Internet 协议栈中不存在？",
    opts: [
      "presentation and session",
      "transport and network",
      "data link and physical",
      "application and presentation"
    ],
    optsZh: [
      "表示层与会话层",
      "运输层与网络层",
      "数据链路层与物理层",
      "应用层与表示层"
    ],
    ans: [0],
    exp: "The Internet stack has application, transport, network, link and physical layers; the OSI model adds presentation and session, which are missing. Transport, network, data link and physical exist in both models, so options 2 and 3 are wrong. Application and presentation cannot both be missing because the application layer is part of the Internet stack.",
    expZh: "Internet 协议栈包含应用层、运输层、网络层、链路层与物理层；OSI 模型多出表示层（presentation）与会话层（session），这两层在 Internet 栈中不存在。运输层、网络层、数据链路层、物理层两个模型都有，故第 2、3 项错误。应用层本身属于 Internet 栈，故第 4 项也错误。",
    tip: "Internet 5 层 vs OSI 7 层",
    diff: 1
  },
  {
    id: "ch1-023",
    ch: 1,
    sec: "1.5 protocol layers, service models",
    type: "multi",
    q: "Which statements about encapsulation are correct?",
    qZh: "关于封装（encapsulation），下列哪些说法正确？",
    opts: [
      "the transport layer takes an application-layer message and appends a transport-layer header to form a segment",
      "the network layer encapsulates the segment into a datagram",
      "the link layer encapsulates the datagram into a frame",
      "the physical layer adds a header to the frame before sending it"
    ],
    optsZh: [
      "运输层接收应用层报文，并附上运输层首部构成报文段（segment）",
      "网络层把报文段封装成数据报（datagram）",
      "链路层把数据报封装成帧（frame）",
      "物理层在发送前给帧添加首部"
    ],
    ans: [0, 1, 2],
    exp: "Encapsulation means each layer takes the message from the layer above and adds its own header: message + transport header = segment, segment + network header = datagram, datagram + link header/trailer = frame. The physical layer does not add headers; it transmits individual bits on the medium, so option 4 is wrong.",
    expZh: "封装（encapsulation）指每一层取上层交来的报文并加上自己的首部：报文 + 运输层首部 = 报文段（segment），报文段 + 网络层首部 = 数据报（datagram），数据报 + 链路层首部/尾部 = 帧（frame）。物理层不添加首部，只在介质上传输单个比特，故第 4 项错误。",
    tip: "封装逐层加首部，物理层不加首部",
    diff: 2
  },
  {
    id: "ch1-024",
    ch: 1,
    sec: "1.5 protocol layers, service models",
    type: "tf",
    q: "A router processes a packet only up to the network layer, so it does not need the transport-layer header to forward the datagram.",
    qZh: "路由器对分组的处理只到网络层，因此它不需要运输层首部就能转发数据报。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "True. A router implements the physical, link and network layers and forwards a datagram using its destination IP address, so the transport-layer header is not examined. The transport header is needed only at end systems, where the transport layer delivers the segment to the correct socket.",
    expZh: "正确。路由器实现物理层、链路层和网络层，依据目的 IP 地址转发数据报，因此不检查运输层首部。运输层首部只在端系统（end system）需要，由运输层把报文段交付给正确的套接字（socket）。",
    tip: "路由器只到网络层，主机到运输层",
    diff: 2
  },
  {
    id: "ch1-025",
    ch: 1,
    sec: "1.6 networks under attack: security",
    type: "single",
    q: "What distinguishes a worm from a virus?",
    qZh: "worm（蠕虫）与 virus（病毒）的区别是什么？",
    opts: [
      "a worm spreads by itself without requiring user interaction, while a virus requires user interaction such as opening an e-mail attachment",
      "a worm infects only routers, while a virus infects only hosts",
      "a virus spreads without user interaction, while a worm requires the user to click a link",
      "a worm only collects information, while a virus only launches DoS attacks"
    ],
    optsZh: [
      "worm 无需用户交互即可自行传播，而 virus 需要用户交互（如打开电子邮件附件）才能感染主机",
      "worm 只感染路由器，virus 只感染主机",
      "virus 无需用户交互即可传播，worm 需要用户点击链接",
      "worm 只收集信息，virus 只发起 DoS 攻击"
    ],
    ans: [0],
    exp: "A virus is malware that requires user interaction (for example opening an e-mail attachment) to infect a host, whereas a worm is self-replicating and spreads without user interaction. Both are malware that can infect ordinary hosts, so the router-only claim is wrong, and the third option reverses the two definitions. Collecting information describes spyware, and DoS is a separate attack type.",
    expZh: "virus（病毒）是需要用户交互（例如打开电子邮件附件）才能感染主机的恶意软件；worm（蠕虫）能自我复制，无需用户交互即可传播。两者都可感染普通主机，故「只感染路由器」错误；第 3 项把两者定义颠倒了。收集信息属于 spyware（间谍软件），DoS（拒绝服务）是另一类攻击。",
    tip: "virus 需交互、worm 自我复制",
    diff: 1
  },
  {
    id: "ch1-026",
    ch: 1,
    sec: "1.6 networks under attack: security",
    type: "multi",
    q: "Which of the following are categories of denial-of-service (DoS) attacks described in the courseware?",
    qZh: "下列哪些属于课件中描述的拒绝服务（DoS）攻击类别？",
    opts: [
      "bandwidth flooding",
      "connection flooding",
      "vulnerability attack",
      "packet sniffing"
    ],
    optsZh: [
      "带宽洪泛",
      "连接洪泛",
      "漏洞攻击",
      "分组嗅探"
    ],
    ans: [0, 1, 2],
    exp: "The courseware classifies DoS attacks into vulnerability attacks, bandwidth flooding and connection flooding (a DDoS uses many compromised hosts). Packet sniffing is a passive interception of packets on a broadcast medium and does not deny service, so it is not a DoS category.",
    expZh: "课件把 DoS 攻击分为漏洞攻击（vulnerability attack）、带宽洪泛（bandwidth flooding）和连接洪泛（connection flooding），DDoS 则利用大量被控制的主机。packet sniffing（分组嗅探）是在广播介质上被动截获分组，并不拒绝服务，因此不属于 DoS 类别。",
    tip: "DoS 三类：漏洞、带宽洪泛、连接洪泛",
    diff: 2
  },
  {
    id: "ch1-027",
    ch: 1,
    sec: "1.6 networks under attack: security",
    type: "tf",
    q: "Packet sniffing can be performed by a host with a promiscuous network interface on a broadcast medium such as a wireless LAN.",
    qZh: "在无线局域网这类广播介质上，配有 promiscuous network interface（混杂模式网络接口）的主机可以实施分组嗅探。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "True. On a broadcast medium such as a wireless LAN, frames are delivered to all receivers in range; a host whose interface is in promiscuous mode can record all frames, including those not addressed to it. Wired switched LANs make sniffing harder because a switch forwards frames only to the intended port.",
    expZh: "正确。在无线局域网这类广播介质上，帧会送达范围内所有接收者；把接口设置为混杂模式（promiscuous mode）的主机可记录所有帧，包括不是发给自己的帧。在有线交换式局域网中嗅探更难，因为交换机只把帧转发到目标端口。",
    tip: "广播介质 + 混杂模式 = 可嗅探",
    diff: 2
  },
  {
    id: "ch1-028",
    ch: 1,
    sec: "1.6 networks under attack: security",
    type: "single",
    q: "What is IP spoofing?",
    qZh: "什么是 IP spoofing（IP 欺骗）？",
    opts: [
      "sending a packet with a falsified source IP address",
      "encrypting the payload of a packet so that sniffers cannot read it",
      "flooding a target with ICMP echo requests from many hosts",
      "redirecting a DNS query to a bogus name server"
    ],
    optsZh: [
      "发送源 IP 地址被伪造的分组",
      "对分组载荷加密使嗅探者无法读取",
      "从大量主机向目标发送 ICMP 回显请求进行洪泛",
      "把 DNS 查询重定向到伪造的名称服务器"
    ],
    ans: [0],
    exp: "IP spoofing means the sender puts a false source address in the IP header, which makes the receiver unable to identify the real origin and lets the attacker hide or impersonate. Encrypting the payload is confidentiality, flooding with ICMP echo requests is a bandwidth-flooding DoS, and redirecting DNS queries is DNS poisoning.",
    expZh: "IP spoofing（IP 欺骗）指发送方在 IP 首部填入伪造的源地址，使接收方无法确认真实来源，便于攻击者隐藏身份或冒充他人。对载荷加密属于机密性（confidentiality）；用 ICMP 回显请求洪泛属于带宽洪泛型 DoS；把 DNS 查询重定向到伪造名称服务器属于 DNS 缓存投毒（DNS poisoning）。",
    tip: "IP spoofing = 伪造源地址",
    diff: 1
  },
  {
    id: "ch1-029",
    ch: 1,
    sec: "1.7 history",
    type: "single",
    q: "Which network is described in the 1961-1972 era of the Internet history as the first packet-switching network?",
    qZh: "在 Internet 历史 1961-1972 阶段，被称为第一个分组交换网络的是哪一个？",
    opts: [
      "ARPAnet",
      "NSFNET",
      "Ethernet",
      "the World Wide Web"
    ],
    optsZh: [
      "ARPAnet",
      "NSFNET",
      "以太网",
      "万维网"
    ],
    ans: [0],
    exp: "ARPAnet is the first packet-switching network of the 1961-1972 era, with the first packet switches and NCP. NSFNET belongs to the 1990s commercialization period, Ethernet is a LAN technology from the 1980s, and the World Wide Web was released in 1991, which is the 1990s era.",
    expZh: "ARPAnet 是 1961-1972 阶段出现的第一个分组交换网络，早期使用 NCP 协议。NSFNET 属于 1990 年代商业化阶段；以太网（Ethernet）是 1980 年代的局域网技术；万维网（WWW）于 1991 年发布，属于 1990 年代阶段。",
    tip: "ARPAnet = 第一个分组交换网",
    diff: 1
  },
  {
    id: "ch1-030",
    ch: 1,
    sec: "1.7 history",
    type: "multi",
    q: "Which milestones belong to the 1980-1990 era of Internet history?",
    qZh: "下列哪些里程碑属于 Internet 历史的 1980-1990 阶段？",
    opts: [
      "deployment of TCP/IP",
      "definition of the SMTP e-mail protocol",
      "definition of DNS for name-to-IP-address translation",
      "standardization of IEEE 802.11 wireless LANs"
    ],
    optsZh: [
      "部署 TCP/IP",
      "定义 SMTP 电子邮件协议",
      "定义用于名称到 IP 地址转换的 DNS",
      "制定 IEEE 802.11 无线局域网标准"
    ],
    ans: [0, 1, 2],
    exp: "The 1980-1990 era is the period of new protocols and a proliferation of networks: TCP/IP deployment (1983), SMTP e-mail protocol (1982) and DNS (1983) all belong to it. IEEE 802.11 wireless LANs were standardized in 1997, i.e. in the 1990s, so it is not part of the 1980-1990 era.",
    expZh: "1980-1990 阶段是新协议涌现、网络数量激增的时期：TCP/IP 部署（1983）、SMTP 邮件协议（1982）、DNS（1983）都属于该阶段。IEEE 802.11 无线局域网在 1997 年才标准化，属于 1990 年代，因此不属于 1980-1990 阶段。",
    tip: "1980-1990：TCP/IP、SMTP、DNS",
    diff: 2
  }
]);
