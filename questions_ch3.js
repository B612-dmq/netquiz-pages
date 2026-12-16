window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: "ch3-001",
    ch: 3,
    sec: "3.1 transport-layer services",
    type: "single",
    q: "What kind of communication does the transport layer provide, and between which entities?",
    qZh: "传输层提供的是何种通信，发生在哪些实体之间？",
    opts: [
      "logical communication between application processes running on different hosts",
      "logical communication between two directly connected routers",
      "physical bit transmission between two adjacent network interfaces",
      "logical communication between two IP addresses regardless of any process"
    ],
    optsZh: [
      "运行在不同主机上的应用进程之间的逻辑通信",
      "两台直接相连的路由器之间的逻辑通信",
      "两个相邻网络接口之间的物理比特传输",
      "两个 IP 地址之间的逻辑通信，与进程无关"
    ],
    ans: [0],
    exp: "The transport layer provides logical communication between application processes running on different hosts: from the application's point of view the processes appear to be directly connected, while the transport layer actually relies on the network layer for host-to-host delivery. Physical bit transmission is the physical layer, and per-hop delivery between routers is the job of the link and network layers.",
    expZh: "传输层为运行在不同主机上的应用进程提供逻辑通信：从应用的角度看两个进程仿佛直接相连，而传输层实际依赖网络层完成主机到主机的交付。物理比特传输属于物理层，路由器之间逐跳的交付由链路层和网络层负责。",
    tip: "传输层 = 进程到进程（logical communication between processes）",
    diff: 1
  },
  {
    id: "ch3-002",
    ch: 3,
    sec: "3.1 transport-layer services",
    type: "tf",
    q: "Transport-layer protocols run in the end systems, not in the routers of the network core.",
    qZh: "传输层协议运行在端系统中，而不是运行在网络核心的路由器中。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Transport-layer protocols live in the end systems: the sender breaks application messages into segments and passes them to the network layer, and the receiver reassembles the segments into messages and passes them to the application layer. Routers in between act on the network-layer datagram (and below), they do not implement the transport layer.",
    expZh: "传输层协议存在于端系统中：发送方把应用报文拆成报文段交给网络层，接收方把报文段重组成报文交给应用层。中间的路由器只处理网络层数据报（及以下层次），不实现传输层。",
    tip: "传输层只在端系统（host）里，路由器不实现传输层",
    diff: 1
  },
  {
    id: "ch3-003",
    ch: 3,
    sec: "3.1 transport-layer services",
    type: "multi",
    q: "Which services does TCP provide to applications? (choose all that apply)",
    qZh: "TCP 向应用提供下列哪些服务？（多选）",
    opts: [
      "connection-oriented service with a setup phase",
      "reliable, in-order byte-stream transfer",
      "flow control and congestion control",
      "a guaranteed minimum throughput and a guaranteed upper bound on delay"
    ],
    optsZh: [
      "带有建立阶段的面向连接服务",
      "可靠、按序的字节流传输",
      "流量控制与拥塞控制",
      "保证最小吞吐量并保证时延上界"
    ],
    ans: [0, 1, 2],
    exp: "TCP service as listed in the courseware: connection-oriented (setup required between client and server), reliable transport (no loss, in order), flow control (sender will not overwhelm the receiver), congestion control (throttles the sender when the network is congested), and it does not provide timing or minimum throughput guarantees. Those guarantees are what multimedia applications would want but the Internet transport protocols do not offer.",
    expZh: "课件的 TCP 服务：面向连接（客户与服务器之间需建立连接）、可靠传输（不丢失、按序）、流量控制（不会淹没接收方）、拥塞控制（网络拥塞时限制发送方）；但它不提供时延保证，也不保证最小吞吐量。这些保证正是多媒体应用想要而 Internet 传输协议并不提供的。",
    tip: "TCP：连接 + 可靠按序 + 流控 + 拥塞控制；无时延/带宽保证",
    diff: 2
  },
  {
    id: "ch3-004",
    ch: 3,
    sec: "3.2 multiplexing and demultiplexing",
    type: "single",
    q: "How does a UDP socket demultiplex an incoming segment?",
    qZh: "UDP 套接字依据什么对到达的报文段进行解复用？",
    opts: [
      "using only the destination IP address and the destination port number",
      "using source IP address, source port, destination IP address and destination port",
      "using only the destination port number",
      "using the sequence number carried in the UDP header"
    ],
    optsZh: [
      "仅使用目的 IP 地址和目的端口号",
      "使用源 IP、源端口、目的 IP、目的端口四元组",
      "仅使用目的端口号",
      "使用 UDP 首部中携带的序号"
    ],
    ans: [0],
    exp: "For connectionless (UDP) demultiplexing the receiving host uses the destination IP address and the destination port number to direct the segment to the right socket. Segments with the same destination port but different source IP or source port are delivered to the same UDP socket. UDP has no sequence number field, and the 4-tuple is used by TCP.",
    expZh: "无连接（UDP）解复用时，接收主机依据目的 IP 地址和目的端口号把报文段交给正确的套接字。目的端口相同但源 IP 或源端口不同的报文段都会交给同一个 UDP 套接字。UDP 首部没有序号字段，四元组是 TCP 使用的。",
    tip: "UDP demux：2 元组（目的 IP + 目的端口）",
    diff: 2
  },
  {
    id: "ch3-005",
    ch: 3,
    sec: "3.2 multiplexing and demultiplexing",
    type: "single",
    q: "What identifies a TCP socket, and what is one consequence of this?",
    qZh: "TCP 套接字由什么标识？由此产生的一个结果是？",
    opts: [
      "the 4-tuple of source IP, source port, destination IP and destination port, so a server can support many simultaneous connections on one port",
      "the pair of destination IP address and destination port, so a server can only have one connection per port at a time",
      "the source IP address only, so all clients behind one host share a socket",
      "the acknowledgement number, which identifies the connection uniquely"
    ],
    optsZh: [
      "源 IP、源端口、目的 IP、目的端口四元组，因此服务器可以在同一端口上同时支持多条连接",
      "目的 IP 地址与目的端口二元组，因此服务器每个端口同一时刻只能有一条连接",
      "仅源 IP 地址，因此同一主机后的所有客户端共享一个套接字",
      "确认号，它唯一地标识连接"
    ],
    ans: [0],
    exp: "A TCP socket is identified by a 4-tuple: source IP address, source port number, destination IP address and destination port number. Because the source side is part of the identity, a busy Web server can accept many simultaneous connections on port 80, each with its own connection socket. The 2-tuple identity belongs to UDP.",
    expZh: "TCP 套接字由四元组标识：源 IP 地址、源端口号、目的 IP 地址、目的端口号。由于源侧也是标识的一部分，繁忙的 Web 服务器可以在 80 端口上同时接受多条连接，每条连接各自拥有连接套接字。二元组标识属于 UDP。",
    tip: "TCP demux：4 元组 → 一端口可多连接",
    diff: 3
  },
  {
    id: "ch3-006",
    ch: 3,
    sec: "3.2 multiplexing and demultiplexing",
    type: "tf",
    q: "Multiplexing at the sender requires gathering data from multiple sockets and adding header information that the receiver uses for demultiplexing.",
    qZh: "发送端的复用需要从多个套接字收集数据，并添加接收端用于解复用的首部信息。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "The slides describe multiplexing as the sender handling data from multiple sockets and adding transport header information (such as port numbers), and demultiplexing as the receiver using that header information to deliver the received segments to the correct socket.",
    expZh: "课件把复用描述为：发送方处理来自多个套接字的数据，并添加传输层首部信息（如端口号）；解复用则是接收方使用这些首部信息把收到的报文段交付给正确的套接字。",
    tip: "mux（发送端加首部）/ demux（接收端按首部分发）",
    diff: 1
  },
  {
    id: "ch3-007",
    ch: 3,
    sec: "3.3 connectionless transport: UDP",
    type: "single",
    q: "What is the purpose of the UDP checksum?",
    qZh: "UDP 校验和的作用是什么？",
    opts: [
      "to detect errors such as flipped bits in the transmitted segment",
      "to retransmit lost segments so that UDP becomes reliable",
      "to reorder segments that arrive out of sequence",
      "to reserve bandwidth for the flow along the path"
    ],
    optsZh: [
      "检测传输的报文段中出现的比特错误（如比特翻转）",
      "重传丢失的报文段，从而让 UDP 变得可靠",
      "对乱序到达的报文段重新排序",
      "沿途为数据流预留带宽"
    ],
    ans: [0],
    exp: "The UDP checksum is computed over the segment (sender treats contents as 16-bit integers, adds them with one's complement sum, and puts the checksum in the UDP header); the receiver recomputes it and compares. Its only purpose is error detection. UDP still does not retransmit, reorder, or reserve resources, so it remains a best-effort service.",
    expZh: "UDP 校验和是对整个报文段计算的（发送方把内容视为 16 位整数做反码求和，把结果放入 UDP 首部），接收方重新计算并比较。它唯一的作用是检错。UDP 仍然不重传、不重排序、不预留资源，因此依旧是尽力而为的服务。",
    tip: "UDP checksum 只检错，不纠错、不重传",
    diff: 2
  },
  {
    id: "ch3-008",
    ch: 3,
    sec: "3.3 connectionless transport: UDP",
    type: "multi",
    q: "Which fields belong to the UDP segment header? (choose all that apply)",
    qZh: "下列哪些字段属于 UDP 报文段首部？（多选）",
    opts: [
      "source port number",
      "destination port number",
      "length",
      "checksum",
      "sequence number"
    ],
    optsZh: [
      "源端口号",
      "目的端口号",
      "长度",
      "校验和",
      "序号"
    ],
    ans: [0, 1, 2, 3],
    exp: "The UDP segment structure in the courseware has four header fields of 16 bits each - source port, destination port, length and checksum - followed by the application data. There is no sequence number in UDP: sequence numbers appear in TCP and in the reliable-data-transfer protocols, which is exactly why UDP cannot detect reordering or loss by itself.",
    expZh: "课件中的 UDP 报文段结构包含四个各 16 位的首部字段——源端口、目的端口、长度、校验和——其后是应用数据。UDP 没有序号字段：序号出现在 TCP 以及可靠数据传输协议中，这正是 UDP 自身无法检测乱序或丢失的原因。",
    tip: "UDP 首部 4 个字段：源端口 / 目的端口 / 长度 / 校验和（无序号）",
    diff: 2
  },
  {
    id: "ch3-009",
    ch: 3,
    sec: "3.3 connectionless transport: UDP",
    type: "tf",
    q: "UDP performs no handshake before sending and provides no reliability, flow control or congestion control.",
    qZh: "UDP 在发送前不进行握手，并且不提供可靠性、流量控制和拥塞控制。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "UDP is the connectionless transport: no handshake, each datagram is handled independently, segments may be lost or delivered out of order, and there is no flow control or congestion control. Its advantages are that it is simple, has a small header, and does not add delay, which is why DNS, streaming and real-time applications often use it.",
    expZh: "UDP 是无连接传输：不握手，每个数据报独立处理，报文段可能丢失或乱序交付，也没有流量控制与拥塞控制。它的优点是简单、首部开销小、不引入时延，因此 DNS、流媒体和实时应用常用 UDP。",
    tip: "UDP：无握手 + best effort + 无流控/拥塞控制",
    diff: 1
  },
  {
    id: "ch3-010",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "single",
    q: "What is assumed about the channel in protocol rdt1.0?",
    qZh: "协议 rdt1.0 对信道作了什么假设？",
    opts: [
      "the underlying channel is perfectly reliable, so neither bit errors nor packet loss occur",
      "bits may be corrupted but packets are never lost",
      "packets may be lost but bits are never corrupted",
      "both bit errors and packet loss occur, and sequence numbers must be used"
    ],
    optsZh: [
      "底层信道完全可靠，既不会出现比特错误也不会发生分组丢失",
      "比特可能出错，但分组永不丢失",
      "分组可能丢失，但比特永不出错",
      "既有比特错误又有分组丢失，因此必须使用序号"
    ],
    ans: [0],
    exp: "rdt1.0 is the simplest case: the underlying channel is perfectly reliable, so the sender just sends data into the channel and the receiver reads it out; there are no ACKs, no retransmissions and no sequence numbers. Bit errors are introduced in rdt2.0, and loss (recovered by a timer) appears in rdt3.0.",
    expZh: "rdt1.0 是最简单的情形：底层信道完全可靠，发送方把数据交给信道，接收方直接读出；既没有 ACK，也没有重传和序号。比特错误在 rdt2.0 引入，分组丢失（用定时器恢复）则在 rdt3.0 中出现。",
    tip: "rdt1.0：信道完全可靠（无错无丢）",
    diff: 1
  },
  {
    id: "ch3-011",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "single",
    q: "Which mechanism does rdt2.0 add to handle bit errors?",
    qZh: "rdt2.0 为处理比特错误增加了什么机制？",
    opts: [
      "ACK and NAK feedback plus retransmission when the receiver reports a corrupted packet",
      "sequence numbers on every packet so duplicates can be detected",
      "a countdown timer that retransmits when no ACK arrives",
      "a sliding window that allows multiple packets in flight"
    ],
    optsZh: [
      "ACK / NAK 反馈，接收方报告分组出错时由发送方重传",
      "每个分组都带序号，以便检测重复分组",
      "若未收到 ACK 超时重传的倒计数定时器",
      "允许多个分组同时在途的滑动窗口"
    ],
    ans: [0],
    exp: "In rdt2.0 the sender sends one packet and waits: on an ACK it sends the next packet, on a NAK it retransmits the packet. This is stop-and-wait with error detection and feedback. Sequence numbers come in rdt2.1 (to handle a garbled ACK/NAK), the timer comes in rdt3.0, and the sliding window comes in pipelined protocols (go-Back-N, selective repeat).",
    expZh: "rdt2.0 中发送方发送一个分组后等待：收到 ACK 才发送下一个分组，收到 NAK 则重传该分组。这就是带差错检测与反馈的停等（stop-and-wait）。序号在 rdt2.1 引入（用于处理错乱的 ACK/NAK），定时器在 rdt3.0 引入，滑动窗口则属于流水线协议（go-Back-N、selective repeat）。",
    tip: "rdt2.0：stop-and-wait + ACK/NAK（无序号、无定时器）",
    diff: 2
  },
  {
    id: "ch3-012",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "single",
    q: "Why does rdt2.1 add a 1-bit sequence number to each packet?",
    qZh: "rdt2.1 为什么给每个分组增加 1 比特序号？",
    opts: [
      "because a garbled ACK or NAK cannot be distinguished from the ACK of the previous packet, so the sender needs the sequence number to detect a duplicate",
      "because the receiver needs the sequence number to detect corrupted bits in the payload",
      "because the timer needs a sequence number to compute the timeout interval",
      "because the network layer can no longer deliver packets in order"
    ],
    optsZh: [
      "因为错乱的 ACK 或 NAK 无法与上一个分组的 ACK 区分，发送方需要序号来识别重复分组",
      "因为接收方需要序号来检测载荷中的比特错误",
      "因为定时器需要序号来计算超时间隔",
      "因为网络层不再能按序交付分组"
    ],
    ans: [0],
    exp: "Problem in rdt2.0: if an ACK or NAK is corrupted the sender does not know whether the receiver got the packet, and a simple retransmission can create a duplicate at the receiver. rdt2.1 therefore adds a sequence number (0 or 1) so the receiver can tell whether the arriving packet is a new one or a duplicate, and the sender uses two states depending on whether it expects ACK 0 or ACK 1. Bit errors in the payload are still detected by the checksum, not by the sequence number.",
    expZh: "rdt2.0 的问题：如果 ACK 或 NAK 本身出错，发送方无法知道接收方是否收到了分组，简单重传会在接收方产生重复分组。因此 rdt2.1 增加序号（0 或 1），使接收方能够判断到达的分组是新的还是重复的，发送方则按「期待 ACK 0」或「期待 ACK 1」使用两种状态。载荷中的比特错误仍由校验和检测，与序号无关。",
    tip: "rdt2.1：给分组加 0/1 序号，解决 ACK/NAK 出错导致的重复",
    diff: 3
  },
  {
    id: "ch3-013",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "single",
    q: "How does rdt2.2 work without a NAK?",
    qZh: "rdt2.2 在没有 NAK 的情况下如何工作？",
    opts: [
      "the receiver sends an ACK for the sequence number of the last correctly received packet, so the sender retransmits when it receives a duplicate ACK",
      "the receiver stays silent when a packet is corrupted, and the sender retransmits after every timeout",
      "the receiver sends a positive ACK for a corrupted packet and a negative ACK for a correct one",
      "the sender never retransmits, relying on the checksum to repair the errors"
    ],
    optsZh: [
      "接收方为最后正确收到的分组序号回送 ACK，因此发送方收到重复 ACK 时就重传",
      "分组出错时接收方保持沉默，发送方在每次超时后重传",
      "接收方对出错的分组回送肯定 ACK，对正确的分组回送否定 ACK",
      "发送方从不重传，依靠校验和修复错误"
    ],
    ans: [0],
    exp: "In rdt2.2 the receiver uses ACK only: it sends ACK 0 or ACK 1 corresponding to the sequence number of the packet it last received correctly. If the sender receives two ACKs for the same sequence number (a duplicate ACK) it knows that the receiver did not get the new packet and retransmits it. This achieves the same effect as a NAK with one fewer message type.",
    expZh: "rdt2.2 中接收方只使用 ACK：按最后正确收到分组的序号回送 ACK 0 或 ACK 1。如果发送方收到针对同一序号的两次 ACK（重复 ACK），就知道接收方没有收到新分组，于是重传。这样用更少的报文类型达到了与 NAK 相同的效果。",
    tip: "rdt2.2：无 NAK，用重复 ACK 触发重传",
    diff: 3
  },
  {
    id: "ch3-014",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "single",
    q: "What does rdt3.0 add on top of rdt2.2, and why?",
    qZh: "rdt3.0 在 rdt2.2 之上增加了什么，为什么？",
    opts: [
      "a countdown timer, so the sender retransmits when a packet or its ACK is lost",
      "a checksum, so corrupted bits can be detected",
      "a NAK, so the receiver can report corrupt packets explicitly",
      "a sliding window, so multiple packets can be in flight"
    ],
    optsZh: [
      "倒计数定时器，使分组或其 ACK 丢失时发送方能重传",
      "校验和，以便检测出错的比特",
      "NAK，使接收方能显式报告出错的分组",
      "滑动窗口，使多个分组可以同时在途"
    ],
    ans: [0],
    exp: "rdt3.0 is the alternating-bit protocol: because the channel can now lose packets (or their ACKs), the sender starts a countdown timer when it sends a packet; if no ACK arrives before the timer expires it retransmits. The checksum was already introduced in rdt2.0 and the sequence number in rdt2.1; a sliding window belongs to pipelined protocols.",
    expZh: "rdt3.0 是交替比特协议：由于信道现在可能丢失分组（或丢失其 ACK），发送方在发送分组时启动倒计数定时器；若超时前未收到 ACK 就重传。校验和在 rdt2.0 就已引入，序号在 rdt2.1 引入；滑动窗口属于流水线协议。",
    tip: "rdt3.0 = 序号 + ACK + 定时器（丢包恢复）",
    diff: 2
  },
  {
    id: "ch3-015",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "single",
    q: "In go-Back-N, what does the sender do when timeout(n) occurs?",
    qZh: "在 go-Back-N 中，当 timeout(n) 发生时发送方做什么？",
    opts: [
      "it retransmits packet n and all packets with higher sequence numbers that are still in the window",
      "it retransmits only packet n, and the receiver buffers all out-of-order packets",
      "it halves the window size and waits for a cumulative ACK",
      "it discards the window and restarts the connection with a handshake"
    ],
    optsZh: [
      "重传分组 n 以及窗口中所有序号更大、尚未确认的分组",
      "只重传分组 n，接收方则缓存所有乱序到达的分组",
      "把窗口大小减半并等待累积 ACK",
      "丢弃窗口并以握手方式重新开始连接"
    ],
    ans: [0],
    exp: "go-Back-N uses a sender window of up to N consecutive unacknowledged packets with a single timer for the oldest outstanding packet: on timeout(n) the sender retransmits n and all higher sequence-number packets in the window, and the receiver sends cumulative ACK(n) and discards out-of-order packets. Retransmitting only the missing packet and buffering out-of-order packets is selective repeat, which also keeps a timer per unacknowledged packet.",
    expZh: "go-Back-N 的发送窗口最多包含 N 个连续未确认分组，只为最老的未确认分组维护一个定时器：发生 timeout(n) 时，发送方重传 n 以及窗口中所有序号更大的分组，接收方回送累积 ACK(n) 并丢弃乱序分组。只重传缺失分组并缓存乱序分组的是 selective repeat，它为每个未确认分组各维护一个定时器。",
    tip: "GBN：一个定时器 + 累积 ACK + 出错回退重传整个窗口",
    diff: 2
  },
  {
    id: "ch3-016",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "multi",
    q: "Which statements about go-Back-N and selective repeat are correct? (choose all that apply)",
    qZh: "关于 go-Back-N 与 selective repeat 的说法哪些正确？（多选）",
    opts: [
      "selective repeat individually acknowledges all correctly received packets and buffers out-of-order packets",
      "the sender in selective repeat maintains a timer for each unacknowledged packet",
      "go-Back-N uses cumulative ACK, so one ACK can cover several packets",
      "the sequence number space of selective repeat may be equal to the window size"
    ],
    optsZh: [
      "selective repeat 对每个正确收到的分组单独确认，并缓存乱序到达的分组",
      "selective repeat 的发送方为每个未确认分组各维护一个定时器",
      "go-Back-N 使用累积 ACK，因此一个 ACK 可以确认多个分组",
      "selective repeat 的序号空间可以等于窗口大小"
    ],
    ans: [0, 1, 2],
    exp: "Selective repeat: the receiver acknowledges each correctly received packet individually (ACK(n) for packet n) and buffers out-of-order packets; the sender keeps a logical timer for each unacknowledged packet and resends only the packet whose ACK did not arrive. go-Back-N uses cumulative ACK(n), acknowledging everything up to n, with a single timer. The slide on the selective repeat dilemma shows that the sequence number space must be at least twice the window size, otherwise the receiver cannot distinguish a new packet from a retransmission.",
    expZh: "selective repeat：接收方对每个正确收到的分组单独确认（对分组 n 回 ACK(n)）并缓存乱序分组；发送方为每个未确认分组维护一个逻辑定时器，只重传未收到 ACK 的分组。go-Back-N 使用累积 ACK(n)，确认到 n 为止的全部内容，只有一个定时器。课件关于 selective repeat 的两难例子指出：序号空间必须至少是窗口大小的两倍，否则接收方无法区分新分组与重传分组。",
    tip: "SR：逐包 ACK + 缓存乱序 + 每包定时器 + 序号空间 ≥ 2×窗口；GBN：累积 ACK + 一个定时器",
    diff: 3
  },
  {
    id: "ch3-017",
    ch: 3,
    sec: "3.4 principles of reliable data transfer",
    type: "tf",
    q: "Pipelining improves link utilization because the sender is allowed to have multiple in-flight packets that have not yet been acknowledged.",
    qZh: "流水线能提高链路利用率，是因为发送方被允许多个尚未确认的分组同时在途。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Stop-and-wait wastes the link: with a 1 Gbps link, 15 ms propagation delay and 8000-bit packets, the utilization is only about 0.00027. Pipelining lets the sender have multiple packets in flight, which increases utilization to roughly N times the stop-and-wait value (for N packets in flight) at the cost of buffering and duplicate-handling complexity at the receiver.",
    expZh: "停等严重浪费链路：在 1 Gbps 链路、15 ms 传播时延、8000 比特分组的例子中，利用率只有约 0.00027。流水线允许发送方有多个分组同时在途，可把利用率提高到停等值的约 N 倍（在途 N 个分组时），代价是接收方需要缓存并处理重复分组。",
    tip: "停等利用率极低 → 流水线用 N 个在途分组把利用率提高约 N 倍",
    diff: 2
  },
  {
    id: "ch3-018",
    ch: 3,
    sec: "3.5 connection-oriented transport: TCP",
    type: "single",
    q: "What does the TCP sequence number of a segment represent?",
    qZh: "TCP 报文段的序号代表什么？",
    opts: [
      "the byte-stream number of the first data byte carried in that segment",
      "the count of segments that have been sent so far in the connection",
      "the number of the last byte the receiver has acknowledged",
      "the number of milliseconds remaining before the retransmission timer expires"
    ],
    optsZh: [
      "该报文段所携带的第一个数据字节在字节流中的编号",
      "该连接到目前为止已发送报文段的数量",
      "接收方已确认的最后一个字节的编号",
      "重传定时器到期前的剩余毫秒数"
    ],
    ans: [0],
    exp: "In TCP the sequence number for a segment is the byte-stream number of the first byte in the segment. For example, if host A sends 1000 bytes starting at sequence number 10000, the next segment carries sequence number 11000. TCP is a byte-stream protocol, so numbering is per byte, not per segment.",
    expZh: "TCP 中报文段的序号是该报文段里第一个字节在字节流中的编号。例如主机 A 从序号 10000 开始发送 1000 字节，下一个报文段的序号就是 11000。TCP 是字节流协议，因此编号以字节为单位，而不是以报文段为单位。",
    tip: "TCP seq = 首字节的字节流编号（按字节编号）",
    diff: 2
  },
  {
    id: "ch3-019",
    ch: 3,
    sec: "3.5 connection-oriented transport: TCP",
    type: "single",
    q: "Host B receives a segment from A with sequence number 500 and 200 bytes of data, with no errors. What acknowledgement number does B put in its ACK?",
    qZh: "主机 B 从 A 收到序号为 500、携带 200 字节数据的报文段，且无差错。B 在其 ACK 中填写的确认号是多少？",
    opts: ["700", "500", "200", "701"],
    optsZh: ["700", "500", "200", "701"],
    ans: [0],
    exp: "TCP uses cumulative acknowledgement: the acknowledgement number is the sequence number of the next byte the receiver expects. B received bytes 500 through 699, so it expects byte 700 and sends ACK number 700. That single ACK also acknowledges all bytes before 700.",
    expZh: "TCP 使用累积确认：确认号是接收方期待接收的下一个字节的序号。B 收到的是字节 500 到 699，因此期待字节 700，回送确认号 700。这一个 ACK 同时确认了 700 之前的全部字节。",
    tip: "ACK 号 = 已收字节 + 1（这里是 500 + 200 = 700）",
    diff: 2
  },
  {
    id: "ch3-020",
    ch: 3,
    sec: "3.5 connection-oriented transport: TCP",
    type: "single",
    q: "With alpha = 0.125, EstimatedRTT = 100 ms and a new SampleRTT = 140 ms, what is the new EstimatedRTT?",
    qZh: "当 α = 0.125、EstimatedRTT = 100 ms，新的 SampleRTT = 140 ms 时，新的 EstimatedRTT 是多少？",
    opts: ["105 ms", "140 ms", "120 ms", "100 ms"],
    optsZh: ["105 ms", "140 ms", "120 ms", "100 ms"],
    ans: [0],
    exp: "EstimatedRTT = (1 - alpha) * EstimatedRTT + alpha * SampleRTT = 0.875 * 100 + 0.125 * 140 = 87.5 + 17.5 = 105 ms. The formula is an exponential weighted moving average, so a single new sample only shifts the estimate slightly; the timeout interval is then set to EstimatedRTT plus a safety margin (DevRTT).",
    expZh: "EstimatedRTT = (1 − α) × EstimatedRTT + α × SampleRTT = 0.875 × 100 + 0.125 × 140 = 87.5 + 17.5 = 105 ms。该公式是指数加权移动平均，因此单个新样本只会让估计值小幅移动；超时间隔则由 EstimatedRTT 加上安全余量（DevRTT）确定。",
    tip: "EstimatedRTT = 0.875×旧 + 0.125×新（α=0.125）",
    diff: 3
  },
  {
    id: "ch3-021",
    ch: 3,
    sec: "3.5 connection-oriented transport: TCP",
    type: "single",
    q: "When does TCP perform a fast retransmit?",
    qZh: "TCP 在什么情况下执行快速重传？",
    opts: [
      "after receiving three duplicate ACKs for the same data, before the timer of that segment expires",
      "only after the retransmission timer expires, because duplicate ACKs are ignored",
      "when the receiver advertises a receive window of zero",
      "when the congestion window has been reduced to one MSS"
    ],
    optsZh: [
      "收到针对同一数据的三个重复 ACK 后，在该报文段定时器到期之前就重传",
      "只在该报文段重传定时器到期后，因为重复 ACK 被忽略",
      "当接收方通告的接收窗口为 0 时",
      "当拥塞窗口已被减小到 1 个 MSS 时"
    ],
    ans: [0],
    exp: "Because the sender receives a duplicate ACK each time an out-of-order segment arrives, three duplicate ACKs indicate that the segment after the missing one got through, i.e. a segment was probably lost. TCP then retransmits that segment immediately (fast retransmit) instead of waiting for its timeout, which saves a long timeout delay.",
    expZh: "每当有乱序报文段到达，发送方就会收到一个重复 ACK，因此三个重复 ACK 说明缺失报文段之后的报文段已经到达，即该报文段很可能丢失。于是 TCP 立即重传该报文段（快速重传），而不必等待超时，从而省去一段很长的超时时间。",
    tip: "3 个重复 ACK → fast retransmit（不等超时）",
    diff: 3
  },
  {
    id: "ch3-022",
    ch: 3,
    sec: "3.5 connection-oriented transport: TCP",
    type: "tf",
    q: "TCP flow control works because the receiver advertises the amount of free buffer space in the receive window field, so the sender does not overflow the buffer.",
    qZh: "TCP 流量控制之所以有效，是因为接收方在接收窗口字段中通告其空闲缓冲空间，从而使发送方不会溢出缓冲区。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Flow control prevents the sender from overrunning the receiver buffer: the receiver puts the value of its free buffer space (rwnd) into the receive window field of every segment, and the sender keeps the amount of unacknowledged data below rwnd. If rwnd is zero the sender must wait. Note that flow control is about the receiver, while congestion control is about the network.",
    expZh: "流量控制防止发送方淹没接收方缓冲区：接收方把空闲缓冲空间（rwnd）填入每个报文段的接收窗口字段，发送方则把未确认数据量控制在 rwnd 以内；当 rwnd 为 0 时发送方必须等待。注意流量控制针对接收方，拥塞控制针对网络。",
    tip: "flow control：rwnd 由接收方通告；与拥塞控制（cwnd，针对网络）区分",
    diff: 2
  },
  {
    id: "ch3-023",
    ch: 3,
    sec: "3.5 connection-oriented transport: TCP",
    type: "multi",
    q: "Which statements about the TCP three-way handshake and connection closing are correct? (choose all that apply)",
    qZh: "关于 TCP 三次握手与连接关闭的说法哪些正确？（多选）",
    opts: [
      "the client sends a SYN segment carrying its initial sequence number and no data",
      "the server replies with a SYNACK that allocates buffers and carries the server initial sequence number",
      "the client then acknowledges the SYNACK, possibly carrying the first application data",
      "a connection is torn down with FIN segments followed by ACKs, and RST may abort a connection"
    ],
    optsZh: [
      "客户端发送 SYN 报文段，携带自己的初始序号且不带数据",
      "服务器回复 SYNACK，分配缓冲区并携带服务器的初始序号",
      "客户端随后确认该 SYNACK，可以在其中捎带第一个应用数据",
      "连接通过 FIN 报文段及其对应的 ACK 拆除，RST 可用于中止连接"
    ],
    ans: [0, 1, 2, 3],
    exp: "Three-way handshake: step 1 the client sends a SYN with its initial sequence number; step 2 the server responds with SYNACK, allocating buffers and stating its own initial sequence number; step 3 the client ACKs, and that ACK may already carry data. Closing a connection: the participants send FIN bits and each FIN is acknowledged; the RST bit is used to abort a connection. All four statements match the courseware.",
    expZh: "三次握手：第一步客户端发送带初始序号的 SYN；第二步服务器回送 SYNACK，分配缓冲区并给出自己的初始序号；第三步客户端确认，该 ACK 可以捎带数据。关闭连接：双方发送 FIN 比特并各自确认；RST 比特用于中止连接。四条陈述均与课件一致。",
    tip: "握手三步：SYN → SYNACK → ACK（可带数据）；关闭：FIN/FINACK/ACK；中止：RST",
    diff: 2
  },
  {
    id: "ch3-024",
    ch: 3,
    sec: "3.5 connection-oriented transport: TCP",
    type: "multi",
    q: "Which fields or bits appear in the TCP segment header? (choose all that apply)",
    qZh: "下列哪些字段或标志位出现在 TCP 报文段首部？（多选）",
    opts: [
      "source and destination port numbers",
      "sequence number and acknowledgement number",
      "receive window and checksum",
      "URG, ACK, PSH, RST, SYN and FIN bits",
      "fragment offset and time-to-live"
    ],
    optsZh: [
      "源端口号和目的端口号",
      "序号和确认号",
      "接收窗口和校验和",
      "URG、ACK、PSH、RST、SYN、FIN 各标志位",
      "分片偏移和生存时间（TTL）"
    ],
    ans: [0, 1, 2, 3],
    exp: "The TCP segment structure in the courseware contains source and destination ports, sequence number, acknowledgement number, header length, unused bits, URG/ACK/PSH/RST/SYN/FIN flags, receive window, checksum, urgent data pointer, options and data. Fragment offset and TTL are IPv4 header fields belonging to the network layer, not to TCP.",
    expZh: "课件中的 TCP 报文段结构包含源端口与目的端口、序号、确认号、首部长度、未用位、URG/ACK/PSH/RST/SYN/FIN 标志、接收窗口、校验和、紧急数据指针、选项和数据。分片偏移与 TTL 是 IPv4 首部字段，属于网络层，不属于 TCP。",
    tip: "TCP 首部：端口、seq、ack、接收窗口、校验和、6 个标志位；TTL/分片偏移属 IP",
    diff: 2
  },
  {
    id: "ch3-025",
    ch: 3,
    sec: "3.6 principles of congestion control",
    type: "multi",
    q: "Which are costs (consequences) of network congestion as described in the courseware? (choose all that apply)",
    qZh: "按课件所述，网络拥塞会带来下列哪些代价（后果）？（多选）",
    opts: [
      "large queueing delays as the arrival rate approaches link capacity",
      "dropped packets because router buffers overflow",
      "a sender wasting transmission capacity by retransmitting segments that were dropped",
      "automatic reordering of packets by routers to relieve the congestion"
    ],
    optsZh: [
      "到达速率接近链路容量时出现很大的排队时延",
      "路由器缓冲区溢出导致分组被丢弃",
      "发送方重传已被丢弃的报文段，浪费传输容量",
      "路由器自动重排分组以缓解拥塞"
    ],
    ans: [0, 1, 2],
    exp: "The 'costs of congestion' slides list: (1) routers have finite buffers, so when the arrival rate approaches link capacity queues build and delay grows, (2) packets are dropped when buffers overflow, and (3) when a packet is dropped, the upstream transmission capacity used so far is wasted, and retransmissions by the sender waste it further. Routers do not reorder packets to relieve congestion.",
    expZh: "课件「拥塞的代价」列出：①路由器缓冲区有限，当到达速率接近链路容量时队列变长、时延增大；②缓冲区溢出导致分组被丢弃；③分组被丢弃时，此前在链路上耗费的传输容量被浪费，发送方重传会进一步浪费。路由器不会通过重排分组来缓解拥塞。",
    tip: "拥塞代价：大时延 + 丢包 + 无谓重传浪费带宽",
    diff: 2
  },
  {
    id: "ch3-026",
    ch: 3,
    sec: "3.6 principles of congestion control",
    type: "single",
    q: "Which two broad approaches to congestion control are distinguished in the courseware?",
    qZh: "课件区分了哪两大类拥塞控制方法？",
    opts: [
      "end-end congestion control, where no explicit network feedback is provided, and network-assisted congestion control, where routers provide direct feedback",
      "static routing and dynamic routing",
      "flow control at the receiver and error control at the sender",
      "circuit switching and packet switching"
    ],
    optsZh: [
      "端到端拥塞控制（网络不提供显式反馈）与网络辅助拥塞控制（路由器提供直接反馈）",
      "静态路由与动态路由",
      "接收方的流量控制与发送方的差错控制",
      "电路交换与分组交换"
    ],
    ans: [0],
    exp: "Two approaches: end-end congestion control - no explicit feedback from the network, congestion is inferred from observed loss and delay, which is the approach of TCP; and network-assisted congestion control - routers provide direct feedback to the hosts (a single bit, e.g. ATM ABR, or explicit rate). Set 3.6 also lists ATM ABR as an example of network-assisted control.",
    expZh: "两种方法：端到端拥塞控制——网络不提供显式反馈，拥塞由观察到的丢失与时延推断，这是 TCP 的做法；网络辅助拥塞控制——路由器向主机提供直接反馈（单个比特，如 ATM ABR，或显式的速率值）。3.6 节也以 ATM ABR 作为网络辅助控制的例子。",
    tip: "两类方法：end-end（TCP 靠丢包/时延推断）vs network-assisted（路由器显式反馈）",
    diff: 2
  },
  {
    id: "ch3-027",
    ch: 3,
    sec: "3.7 TCP congestion control",
    type: "single",
    q: "How does TCP slow start increase the congestion window?",
    qZh: "TCP 慢启动如何增大拥塞窗口？",
    opts: [
      "cwnd starts at 1 MSS and doubles every RTT until it exceeds the threshold or a loss occurs",
      "cwnd increases by 1 MSS per RTT from the beginning of the connection",
      "cwnd is halved on every ACK until the connection stabilizes",
      "cwnd stays constant for the whole connection and only the receive window varies"
    ],
    optsZh: [
      "cwnd 从 1 个 MSS 开始，每经过一个 RTT 翻倍，直到超过阈值或发生丢包",
      "从连接开始就每个 RTT 只增加 1 个 MSS",
      "每收到一个 ACK 就把 cwnd 减半，直到连接稳定",
      "整个连接期间 cwnd 保持不变，只有接收窗口在变化"
    ],
    ans: [0],
    exp: "Slow start: the initial rate is low but grows exponentially - cwnd starts at 1 MSS (one segment) and is doubled every RTT (each ACK increments cwnd by 1 MSS), until cwnd exceeds the slow start threshold (ssthresh), after which TCP switches to congestion avoidance (additive increase, +1 MSS per RTT). Increasing by 1 MSS per RTT from the start is congestion avoidance, not slow start.",
    expZh: "慢启动：起始速率低但指数增长——cwnd 从 1 个 MSS 开始，每经过一个 RTT 翻倍（每收到一个 ACK 就增加 1 个 MSS），直到 cwnd 超过慢启动阈值（ssthresh），之后转入拥塞避免（加性增，每个 RTT +1 MSS）。从一开始就每个 RTT 只加 1 个 MSS 是拥塞避免，而不是慢启动。",
    tip: "slow start：1 MSS 起、每 RTT 翻倍；超过 ssthresh 转拥塞避免（+1 MSS/RTT）",
    diff: 2
  },
  {
    id: "ch3-028",
    ch: 3,
    sec: "3.7 TCP congestion control",
    type: "single",
    q: "What is TCP's additive increase, multiplicative decrease (AIMD) behaviour in the congestion avoidance phase?",
    qZh: "在拥塞避免阶段，TCP 的加性增、乘性减（AIMD）行为是什么？",
    opts: [
      "increase cwnd by 1 MSS per RTT, and halve cwnd when a loss event is detected",
      "increase cwnd by 1 MSS per ACK, and reset cwnd to 1 MSS on every loss",
      "double cwnd every RTT, and decrease cwnd by 1 MSS on every loss",
      "keep cwnd fixed and reduce the receive window by half on every loss"
    ],
    optsZh: [
      "每个 RTT 把 cwnd 增加 1 个 MSS，检测到丢包事件时把 cwnd 减半",
      "每收到一个 ACK 就把 cwnd 增加 1 个 MSS，每次丢包都把 cwnd 重置为 1 个 MSS",
      "每个 RTT 把 cwnd 翻倍，每次丢包把 cwnd 减少 1 个 MSS",
      "保持 cwnd 不变，每次丢包把接收窗口减半"
    ],
    ans: [0],
    exp: "In congestion avoidance the sender increases its rate cautiously - cwnd = cwnd + MSS per RTT (additive increase) - and on a loss event it cuts its rate sharply - cwnd = cwnd / 2 (multiplicative decrease). Resetting cwnd to 1 MSS on every loss is the Tahoe behaviour, and doubling every RTT is slow start.",
    expZh: "在拥塞避免阶段，发送方谨慎地提高速率——每个 RTT 令 cwnd = cwnd + 1 MSS（加性增）——在丢包事件发生时大幅降低速率——cwnd = cwnd / 2（乘性减）。每次丢包都把 cwnd 重置为 1 个 MSS 是 Tahoe 的行为，每个 RTT 翻倍则是慢启动。",
    tip: "AIMD：每 RTT +1 MSS，丢包时 cwnd 减半",
    diff: 2
  },
  {
    id: "ch3-029",
    ch: 3,
    sec: "3.7 TCP congestion control",
    type: "single",
    q: "How do TCP Reno and TCP Tahoe react differently to three duplicate ACKs?",
    qZh: "TCP Reno 与 TCP Tahoe 对三个重复 ACK 的反应有何不同？",
    opts: [
      "Reno halves cwnd and enters fast recovery, then continues in congestion avoidance, while Tahoe sets cwnd to 1 MSS and enters slow start",
      "Reno sets cwnd to 1 MSS and enters slow start, while Tahoe halves cwnd and stays in congestion avoidance",
      "both set cwnd to 1 MSS, but Reno also resets the receive window to zero",
      "neither responds, because duplicate ACKs are not treated as loss events"
    ],
    optsZh: [
      "Reno 把 cwnd 减半并进入快速恢复，随后继续拥塞避免；Tahoe 则把 cwnd 置为 1 个 MSS 并进入慢启动",
      "Reno 把 cwnd 置为 1 个 MSS 并进入慢启动；Tahoe 则把 cwnd 减半并留在拥塞避免",
      "两者都把 cwnd 置为 1 个 MSS，但 Reno 还把接收窗口重置为 0",
      "两者都不响应，因为重复 ACK 不被视为丢包事件"
    ],
    ans: [0],
    exp: "TCP Tahoe treats every loss event (timeout or three duplicate ACKs) the same way: cwnd = 1 MSS and slow start restarts. TCP Reno adds fast recovery: on three duplicate ACKs it halves cwnd and then grows it additively from that reduced value, avoiding the return to 1 MSS; only a timeout sends Reno back to slow start.",
    expZh: "TCP Tahoe 对每种丢包事件（超时或三个重复 ACK）处理相同：cwnd = 1 个 MSS 并重新进入慢启动。TCP Reno 增加了快速恢复：收到三个重复 ACK 时把 cwnd 减半，然后从该降低后的值开始加性增长，避免回到 1 个 MSS；只有超时才会让 Reno 回到慢启动。",
    tip: "Reno：3 dup ACK → 减半 + 快速恢复；Tahoe：一律回到 1 MSS 慢启动",
    diff: 2
  },
  {
    id: "ch3-030",
    ch: 3,
    sec: "3.7 TCP congestion control",
    type: "single",
    q: "What is the TCP fairness goal when K TCP sessions share the same bottleneck link of rate R?",
    qZh: "当 K 条 TCP 会话共享同一条速率为 R 的瓶颈链路时，TCP 的公平性目标是什么？",
    opts: [
      "each session gets an average throughput of about R/K, so the bandwidth is shared equally",
      "the first session to start keeps most of the bandwidth and the others share the rest",
      "each session receives the full rate R whenever it has data to send",
      "the session with the smallest congestion window gets the largest share"
    ],
    optsZh: [
      "每条会话获得的平均吞吐量约为 R/K，即带宽被平均共享",
      "最先开始的会话占用大部分带宽，其余会话分享剩余部分",
      "只要有权发送数据，每条会话都能得到完整的速率 R",
      "拥塞窗口最小的会话获得最大的份额"
    ],
    ans: [0],
    exp: "TCP congestion control is often said to be fair: if K TCP sessions share the same bottleneck link of bandwidth R, each should have an average transmission rate of R/K. The slides note two caveats: applications with different MSS or RTT values do not get exactly equal shares, and the fairness notion applies to TCP, not to UDP, which has no congestion control.",
    expZh: "通常认为 TCP 拥塞控制是公平的：若 K 条 TCP 会话共享带宽为 R 的同一瓶颈链路，每条的平均传输速率应约为 R/K。课件同时指出两点保留：MSS 或 RTT 不同的应用得到的份额并不完全相等；公平性的概念适用于 TCP，而不适用于没有拥塞控制的 UDP。",
    tip: "fairness：K 条流共享瓶颈 → 各得约 R/K（MSS/RTT 不同时并不严格相等）",
    diff: 2
  }
]);
