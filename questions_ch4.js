window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: "ch4-001",
    ch: 4,
    sec: "4.1 overview of network layer",
    type: "single",
    q: "What is the difference between forwarding and routing in the network layer?",
    qZh: "网络层中 forwarding（转发）与 routing（路由选择）的区别是什么？",
    opts: [
      "forwarding moves a packet from a router input port to the appropriate output port, whereas routing determines the end-to-end path taken by packets",
      "forwarding determines the end-to-end path, whereas routing moves a packet between two ports of the same router",
      "both terms describe the same per-router lookup operation and are interchangeable",
      "forwarding is a control-plane function, whereas routing is a data-plane function"
    ],
    optsZh: [
      "forwarding（转发）把分组从路由器输入端口移到合适的输出端口，而 routing（路由选择）决定分组走过端到端的路径",
      "forwarding（转发）决定端到端路径，而 routing（路由选择）在同一台路由器的两个端口之间搬运分组",
      "两个术语描述的是同一个逐路由器查表操作，可以互换",
      "forwarding（转发）是控制平面功能，而 routing（路由选择）是数据平面功能"
    ],
    ans: [0],
    exp: "Forwarding is the local, per-router action of moving a packet from an input port to the appropriate output port using the forwarding table (data plane). Routing is the network-wide logic that determines the end-to-end path from source to destination (control plane). Option 2 reverses the two definitions, option 3 denies the well-known split between data plane and control plane, and option 4 swaps the planes.",
    expZh: "forwarding（转发）是逐路由器的本地动作：依据转发表把分组从输入端口送到合适的输出端口，属于 data plane（数据平面）。routing（路由选择）是网络范围的逻辑，决定从源到目的的端到端路径，属于 control plane（控制平面）。第二个选项把两者定义对调，第三个选项否定了数据平面与控制平面的划分，第四个选项把两个平面弄反。",
    tip: "forwarding = 本地逐跳查表（data plane）; routing = 端到端路径计算（control plane）",
    diff: 1
  },
  {
    id: "ch4-002",
    ch: 4,
    sec: "4.1 overview of network layer",
    type: "tf",
    q: "The data plane is a local, per-router function, whereas the control plane is network-wide logic.",
    qZh: "data plane（数据平面）是每台路由器本地的功能，而 control plane（控制平面）是网络范围的逻辑。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "By definition the data plane is the local, per-router function that determines how a datagram arriving on an input port is forwarded to an output port, while the control plane is the network-wide logic that determines how a datagram is routed among routers along the end-to-end path. The statement is therefore true.",
    expZh: "按定义，data plane（数据平面）是每台路由器本地的功能，决定到达输入端口的 datagram（数据报）如何被转发到某个输出端口；control plane（控制平面）是网络范围的逻辑，决定数据报沿端到端路径如何在路由器之间被路由。因此该说法正确。",
    tip: "data plane 本地逐跳，control plane 网络全局",
    diff: 1
  },
  {
    id: "ch4-003",
    ch: 4,
    sec: "4.1 overview of network layer",
    type: "single",
    q: "What is the network service model of the Internet network layer?",
    qZh: "Internet 网络层的 network service model（网络服务模型）是什么？",
    opts: [
      "best effort service with no guarantees on bandwidth, loss, ordering or timing",
      "guaranteed delivery with a bounded end-to-end delay",
      "guaranteed minimum bandwidth with in-order delivery",
      "constant bit rate with buffers reserved in every router"
    ],
    optsZh: [
      "best effort（尽力而为）服务，对带宽、丢失、顺序、时延都不作保证",
      "保证交付并给出端到端时延上界",
      "保证最小带宽并且按序交付",
      "恒定比特率，并在每台路由器预留缓冲区"
    ],
    ans: [0],
    exp: "The Internet network layer offers a single service, best effort: no guarantee of bandwidth, no guarantee against loss, no guarantee on ordering, and no guarantee on timing. Options 2 to 4 describe service models (guaranteed delay, reserved bandwidth, constant bit rate) that the Internet network layer does not provide; those are the concerns of QoS architectures such as ATM, not of the IP best effort model.",
    expZh: "Internet 网络层只提供一种服务，即 best effort（尽力而为）：不保证带宽、不保证不丢失、不保证顺序、不保证时延。第二到第四个选项描述的是保证时延、预留带宽、恒定比特率等服务模型，IP 网络层并不提供，那是 ATM 等 QoS 体系关心的问题。",
    tip: "IP 网络层服务模型 = best effort，四项均无保证",
    diff: 2
  },
  {
    id: "ch4-004",
    ch: 4,
    sec: "4.1 overview of network layer",
    type: "multi",
    q: "Which of the following are control-plane approaches used in the Internet? (choose all that apply)",
    qZh: "下列哪些是 Internet 中使用的 control plane（控制平面）实现方式？（多选）",
    opts: [
      "per-router control plane, in which routing algorithm components in every router interact with each other",
      "software-defined networking, in which a logically centralized controller computes and installs forwarding tables",
      "longest prefix matching performed in TCAM at the input port",
      "queueing and scheduling of datagrams at the output port"
    ],
    optsZh: [
      "per-router control plane（逐路由器控制平面），每台路由器中的路由算法组件相互交互",
      "software-defined networking（软件定义网络），由逻辑集中的控制器计算并下发转发表",
      "在输入端口的 TCAM 中执行 longest prefix matching（最长前缀匹配）",
      "在输出端口对数据报进行排队与调度"
    ],
    ans: [0, 1],
    exp: "The slides present exactly two control-plane structures: the traditional per-router control plane (routing protocols running in every router) and the SDN control plane (a logically centralized remote controller interacting with local control agents). Options 3 and 4 are data-plane functions: lookup and forwarding happen in the input port, queueing and scheduling happen in the output port.",
    expZh: "课件只给出两种控制平面结构：传统的 per-router control plane（逐路由器控制平面，路由协议跑在每台路由器里）与 SDN control plane（由逻辑集中的远程控制器与本地控制代理交互）。第三、第四个选项是数据平面功能：查表转发发生在输入端口，排队与调度发生在输出端口。",
    tip: "控制平面只有两种：per-router 与 SDN；查表、排队属数据平面",
    diff: 2
  },
  {
    id: "ch4-005",
    ch: 4,
    sec: "4.1 overview of network layer",
    type: "single",
    q: "In software-defined networking (SDN), what does the remote controller interact with?",
    qZh: "在 software-defined networking（SDN）中，远程控制器与什么交互？",
    opts: [
      "local control agents (CAs) that run in the routers",
      "the switching fabric of each router directly, without any agent",
      "the TCAM of each input port, without any control protocol",
      "the link-layer adaptors of the end hosts"
    ],
    optsZh: [
      "运行在路由器中的 local control agents（CA，本地控制代理）",
      "直接操作每台路由器的交换结构，不需要任何代理",
      "直接操作每个输入端口的 TCAM，不需要任何控制协议",
      "端主机的链路层适配器"
    ],
    ans: [0],
    exp: "In the SDN control plane a distinct, typically remote controller interacts with local control agents (CAs) in the routers; the controller computes and distributes the forwarding tables, and the CAs install and apply them. The controller does not drive the switching fabric or the TCAM directly, and end-host adaptors are outside the network layer control plane entirely.",
    expZh: "在 SDN 控制平面中，一个独立的、通常远程的控制器与路由器中的 local control agents（CA，本地控制代理）交互：控制器计算并下发转发表，CA 负责安装和执行。控制器并不直接驱动交换结构或 TCAM，端主机适配器更不属于网络层控制平面的范畴。",
    tip: "SDN：远程 controller ↔ 本地 control agent (CA)",
    diff: 2
  },
  {
    id: "ch4-006",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "single",
    q: "Which sequence correctly describes the processing steps of a router input port?",
    qZh: "下列哪个顺序正确描述了路由器输入端口（input port）的处理步骤？",
    opts: [
      "line termination, link-layer processing, lookup and forwarding, queueing",
      "lookup and forwarding, line termination, link-layer processing, queueing",
      "queueing, lookup and forwarding, link-layer processing, line termination",
      "link-layer processing, queueing, line termination, lookup and forwarding"
    ],
    optsZh: [
      "line termination（线路端接）、链路层处理、查表转发、排队",
      "查表转发、line termination（线路端接）、链路层处理、排队",
      "排队、查表转发、链路层处理、line termination（线路端接）",
      "链路层处理、排队、line termination（线路端接）、查表转发"
    ],
    ans: [0],
    exp: "The input port performs physical-layer line termination first, then link-layer functions (for example decapsulation and error check), then the lookup and forwarding decision using the forwarding table, and finally the packet is queued before it can be transferred through the switching fabric. The other options put lookup, queueing or line termination in an order that contradicts this pipeline.",
    expZh: "输入端口先完成物理层的 line termination（线路端接），再做链路层功能（如解封装、差错检测），然后用转发表做查表转发判断，最后分组进入队列等待通过交换结构。其他选项把查表、排队或线路端接放到了与这一流水线矛盾的位置。",
    tip: "输入端口流水线：物理层 → 链路层 → 查表 → 排队",
    diff: 1
  },
  {
    id: "ch4-007",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "tf",
    q: "Longest prefix matching exists because forwarding table entries cover overlapping address ranges, so the router must use the most specific prefix that matches the destination address.",
    qZh: "之所以需要 longest prefix matching（最长前缀匹配），是因为转发表项覆盖的地址范围可能重叠，路由器必须使用与目的地址匹配的最具体（最长）前缀。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "When looking for a forwarding table entry for a given destination address, the router uses the longest address prefix that matches the destination address, because entries stand for ranges of addresses and ranges can overlap (for example, /21 and /23 entries may both match one address). The more specific, longer prefix is the correct match. TCAM makes this matching possible in one clock cycle.",
    expZh: "为给定目的地址查找转发表项时，路由器使用与该目的地址匹配的最长地址前缀，因为一个表项代表一段地址范围，而范围可能重叠（例如 /21 与 /23 的表项可能同时匹配同一个地址），此时更具体的更长前缀才是正确匹配。TCAM 使这种匹配可以在一个时钟周期内完成。",
    tip: "前缀越长越具体；重叠时取最长前缀，TCAM 一次查表完成",
    diff: 2
  },
  {
    id: "ch4-008",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "single",
    q: "A router has the entries 200.23.16.0/23 to interface 0, 200.23.18.0/24 to interface 1, 200.23.18.128/25 to interface 2, and otherwise to interface 3. To which interface is a datagram with destination address 200.23.18.200 forwarded?",
    qZh: "某路由器有如下表项：200.23.16.0/23 到接口 0，200.23.18.0/24 到接口 1，200.23.18.128/25 到接口 2，其余到接口 3。目的地址为 200.23.18.200 的数据报将被转发到哪个接口？",
    opts: [
      "interface 0",
      "interface 1",
      "interface 2",
      "interface 3"
    ],
    optsZh: [
      "接口 0",
      "接口 1",
      "接口 2",
      "接口 3"
    ],
    ans: [2],
    exp: "All three explicit entries match, so longest prefix matching picks the longest one. 200.23.16.0/23 covers 200.23.16.0 to 200.23.19.255 (2^(32-23) = 512 addresses). 200.23.18.0/24 covers 200.23.18.0 to 200.23.18.255. 200.23.18.128/25 covers 200.23.18.128 to 200.23.18.255 (last octet 128 to 255). The destination last octet is 200, which lies in 128 to 255, so the /25 entry matches with prefix length 25, larger than 24 and 23. Answer: interface 2.",
    expZh: "三个显式表项都匹配，因此按 longest prefix matching（最长前缀匹配）取最长者。200.23.16.0/23 覆盖 200.23.16.0 至 200.23.19.255（共 2^(32-23) = 512 个地址）；200.23.18.0/24 覆盖 200.23.18.0 至 200.23.18.255；200.23.18.128/25 覆盖 200.23.18.128 至 200.23.18.255（末字节 128 至 255）。目的地址末字节为 200，落在 128 至 255 区间内，故 /25 前缀长度 25 最长，选接口 2。",
    tip: "LPM 计算：把候选前缀长度与地址范围逐一验证，取最长",
    diff: 3
  },
  {
    id: "ch4-009",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "multi",
    q: "Which statements about router switching fabrics are correct? (choose all that apply)",
    qZh: "关于路由器 switching fabric（交换结构）的下列哪些说法正确？（多选）",
    opts: [
      "switching via memory is limited by memory bandwidth",
      "switching via a bus is limited by bus contention and the bus bandwidth",
      "switching via an interconnection network (crossbar, banyan) overcomes the bandwidth limitation of a single bus",
      "switching via a bus lets several packets be transferred simultaneously without any contention"
    ],
    optsZh: [
      "switching via memory（经内存交换）受内存带宽限制",
      "switching via a bus（经总线交换）受总线争用与总线带宽限制",
      "switching via an interconnection network（经互连网络交换，如 crossbar、banyan）克服了单条总线的带宽限制",
      "经总线交换可以让多个分组同时传输而完全没有争用"
    ],
    ans: [0, 1, 2],
    exp: "First-generation routers switch via memory, so the packet must be copied into system memory and the rate is bounded by memory bandwidth (2 memory accesses, one write and one read, per packet). Switching via a bus moves the datagram over a shared bus, so only one packet uses the bus at a time and bus contention limits the switching speed, which makes option 4 false. Interconnection networks such as crossbar and banyan were introduced exactly to overcome bus bandwidth limits, typically by breaking datagrams into fixed-length cells.",
    expZh: "第一代路由器经内存交换：分组必须复制进系统内存，速率受内存带宽限制（每个分组需要 2 次内存访问，一次写一次读）。经总线交换把数据报放到共享总线上，同一时刻只允许一个分组使用总线，总线争用限制交换速度，故第四个选项错误。crossbar、banyan 等互连网络正是为克服总线带宽限制而引入的，通常还会把数据报切成固定长度的 cell。",
    tip: "memory → 内存带宽限制；bus → 总线争用；interconnection network → 突破总线限制",
    diff: 2
  },
  {
    id: "ch4-010",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "single",
    q: "What is Head-of-the-Line (HOL) blocking?",
    qZh: "什么是 Head-of-the-Line blocking（队头阻塞）？",
    opts: [
      "a queued datagram at the front of the queue prevents other queued datagrams from moving forward, even when its own output port is busy",
      "the last datagram in the queue is discarded when the buffer overflows",
      "packets belonging to different flows are reordered at the output port",
      "the scheduler always serves the longest queue first"
    ],
    optsZh: [
      "队列最前面的数据报阻塞了队列中其他数据报前进，即使其他数据报要去的输出端口是空闲的",
      "缓冲区溢出时丢弃队列中最后一个数据报",
      "不同流的分组在输出端口被重新排序",
      "调度器总是优先服务最长的队列"
    ],
    ans: [0],
    exp: "HOL blocking occurs at the input port: if the datagram at the head of the input queue is waiting for a busy output port, the datagrams behind it must wait too, even if the switching fabric could deliver them to free output ports. This is a key motivation for output queueing analysis and for advanced fabrics. The other options describe tail drop, reordering and a queue-length-based scheduler, none of which is HOL blocking.",
    expZh: "队头阻塞发生在输入端口：若输入队列头部的数据报正在等待一个繁忙的输出端口，它后面的数据报也必须等待，哪怕交换结构本可以把它们送到空闲的输出端口。这正是分析输出排队与设计更高级交换结构的动因。其他选项分别描述 tail drop（尾部丢弃）、重排序和按队列长度调度，都不是队头阻塞。",
    tip: "HOL blocking 发生在输入端口，队头等待导致后续分组无法通过交换结构",
    diff: 2
  },
  {
    id: "ch4-011",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "single",
    q: "Using the rule of thumb that average buffering should equal a typical RTT times the link capacity, how much buffer is recommended for a 10 Gbps link with a 250 msec RTT?",
    qZh: "按经验法则，平均缓冲量应等于典型 RTT 乘以链路容量。对 10 Gbps 链路、RTT 为 250 ms，推荐缓冲量为多少？",
    opts: [
      "2.5 Gbit",
      "250 Mbit",
      "25 Gbit",
      "2.5 Mbit"
    ],
    optsZh: [
      "2.5 Gbit",
      "250 Mbit",
      "25 Gbit",
      "2.5 Mbit"
    ],
    ans: [0],
    exp: "Buffer = RTT x C = 0.25 s x 10 x 10^9 bit/s = 2.5 x 10^9 bits = 2.5 Gbit. The options 250 Mbit and 2.5 Mbit come from misplacing the decimal point, and 25 Gbit comes from treating the RTT as 2.5 s. With N flows the more recent recommendation divides this value by sqrt(N): RTT x C / sqrt(N).",
    expZh: "缓冲量 = RTT × C = 0.25 s × 10 × 10^9 bit/s = 2.5 × 10^9 bit = 2.5 Gbit。250 Mbit 与 2.5 Mbit 是把小数点位置搞错，25 Gbit 是把 RTT 当成 2.5 s。若链路承载 N 条流，更近期的建议是把该值再除以 sqrt(N)，即 RTT × C / sqrt(N)。",
    tip: "buffer = RTT × C；10 Gbps、250 ms → 2.5 Gbit",
    diff: 3
  },
  {
    id: "ch4-012",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "multi",
    q: "Which statements about FIFO scheduling and tail drop are correct? (choose all that apply)",
    qZh: "关于 FIFO（先进先出）调度与 tail drop（尾部丢弃）的下列哪些说法正确？（多选）",
    opts: [
      "FIFO sends packets onto the link in the order of their arrival",
      "with tail drop, the arriving packet is discarded when the queue is full",
      "FIFO can give one traffic class better service than another when the queue fills up",
      "priority scheduling and WFQ can provide service differentiation that plain FIFO cannot"
    ],
    optsZh: [
      "FIFO 按到达顺序把分组发送到链路上",
      "使用 tail drop 时，队列满则丢弃新到达的分组",
      "队列将满时 FIFO 可以让某一类流量获得更好的服务",
      "priority scheduling（优先级调度）与 WFQ 能提供纯 FIFO 无法提供的服务区分"
    ],
    ans: [0, 1, 3],
    exp: "FIFO is the simplest scheduling discipline: packets leave in arrival order, and when the buffer is full the arriving packet is dropped (tail drop). FIFO has no notion of classes, so it cannot favour one class over another, which makes option 3 false. Priority scheduling always serves the highest-priority non-empty queue, and Weighted Fair Queuing gives each class a weighted share of the link, so both provide the differentiation that FIFO lacks.",
    expZh: "FIFO 是最简单的调度规则：分组按到达顺序离开；缓冲区满时丢弃新到达的分组（tail drop）。FIFO 没有类的概念，无法偏袒某一类流量，故第三个选项错误。priority scheduling（优先级调度）总是先服务优先级最高的非空队列，Weighted Fair Queuing（WFQ）按权重给各类分配链路的服务份额，因此二者都能提供 FIFO 不具备的服务区分。",
    tip: "FIFO 无类别区分；服务区分要靠 priority 或 WFQ",
    diff: 2
  },
  {
    id: "ch4-013",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "single",
    q: "An output link runs at 1 Mbps and uses WFQ with weight 2 for class 1 and weight 1 for class 2. Class 1 has two 1000-bit packets P1 then P2, class 2 has one 3000-bit packet P3, and all three are already queued. In what order do they leave?",
    qZh: "某输出链路速率 1 Mbps，采用 WFQ，class 1 权重 2、class 2 权重 1。class 1 有两个 1000 bit 的分组 P1、P2，class 2 有一个 3000 bit 的分组 P3，三者均已在队列中。它们离开的顺序是什么？",
    opts: [
      "P1, P2, P3",
      "P1, P3, P2",
      "P3, P2, P1",
      "P2, P1, P3"
    ],
    optsZh: [
      "P1, P2, P3",
      "P1, P3, P2",
      "P3, P2, P1",
      "P2, P1, P3"
    ],
    ans: [0],
    exp: "WFQ gives each class a rate proportional to its weight: R1 = 1 Mbps x 2 / (2+1) = 666,667 bit/s and R2 = 1 Mbps x 1 / 3 = 333,333 bit/s. Finish times: P1 = 1000 / 666,667 = 1.5 ms, P2 = 2000 / 666,667 = 3 ms, P3 = 3000 / 333,333 = 9 ms. Departure order follows the finish times, so P1 goes first, then P2, then P3.",
    expZh: "WFQ 给每一类的速率与其权重成正比：R1 = 1 Mbps × 2/(2+1) = 666,667 bit/s，R2 = 1 Mbps × 1/3 = 333,333 bit/s。完成时间：P1 = 1000/666,667 = 1.5 ms，P2 = 2000/666,667 = 3 ms，P3 = 3000/333,333 = 9 ms。离开顺序按完成时间先后，因此依次为 P1、P2、P3。",
    tip: "WFQ：类速率 = R×w/Σw，按完成时间排序发送",
    diff: 3
  },
  {
    id: "ch4-014",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "tf",
    q: "A recent buffering recommendation for a link of capacity C carrying N flows is RTT times C divided by the square root of N.",
    qZh: "对于容量为 C、承载 N 条流的链路，近年来的缓冲建议是 RTT × C / sqrt(N)。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "The classical rule of thumb (RFC 3439) sets average buffering to RTT x C, for a typical RTT of about 250 msec. The more recent recommendation for many flows is RTT x C / sqrt(N): the more flows share the link, the smaller the buffer needs to be, because the statistical multiplexing gain increases. The statement is therefore true.",
    expZh: "经典经验法则（RFC 3439）取平均缓冲量为 RTT × C，典型 RTT 约 250 ms。较新的建议针对大量并发流为 RTT × C / sqrt(N)：共享链路的流越多，统计复用增益越大，所需缓冲越小。因此该说法正确。",
    tip: "缓冲量：RTT×C；N 条流时改为 RTT×C/sqrt(N)",
    diff: 2
  },
  {
    id: "ch4-015",
    ch: 4,
    sec: "4.2 what's inside a router",
    type: "single",
    q: "Which statement characterizes switching via an interconnection network?",
    qZh: "哪一项正确描述了 switching via an interconnection network（经互连网络交换）？",
    opts: [
      "the packet is first copied into system memory, so the switching rate is limited by memory bandwidth",
      "the datagram is transferred over a shared bus that only one packet can use at a time",
      "datagrams are broken into fixed-length cells that are switched through a crossbar or banyan network",
      "packets are reordered by the output port to remove head-of-the-line blocking"
    ],
    optsZh: [
      "分组先被复制到系统内存，故交换速率受内存带宽限制",
      "数据报通过共享总线传输，同一时刻只允许一个分组使用总线",
      "数据报被切成固定长度的 cell，通过 crossbar 或 banyan 网络交换",
      "分组在输出端口被重排序以消除队头阻塞"
    ],
    ans: [2],
    exp: "Multistage interconnection networks (crossbar, banyan) were developed to overcome the bus bandwidth limitation; datagrams are fragmented into fixed-length cells that are switched through the fabric, which also allows several packets to be carried in parallel. Option 1 describes switching via memory, option 2 describes switching via a bus, and option 4 describes neither a fabric nor a real function of output ports.",
    expZh: "多级互连网络（crossbar、banyan）正是为克服总线带宽限制而出现：数据报被拆成固定长度的 cell 通过交换结构传输，从而允许多个分组并行通过。第一个选项是 switching via memory，第二个选项是 switching via a bus，第四个选项既不是交换结构也不是输出端口的实际功能。",
    tip: "互连网络 = 固定长度 cell + 并行交换，突破总线带宽",
    diff: 2
  },
  {
    id: "ch4-016",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "single",
    q: "What is the purpose of the time-to-live (TTL) field in the IPv4 header?",
    qZh: "IPv4 首部中的 time-to-live（TTL，生存时间）字段有什么作用？",
    opts: [
      "each router decrements it by one, and the datagram is discarded when it reaches zero",
      "it counts the number of bytes in the payload so the receiver can detect truncation",
      "it identifies which fragments belong to the same original datagram",
      "it is set by the receiver to acknowledge the datagram"
    ],
    optsZh: [
      "每台路由器将其减 1，减到 0 时该数据报被丢弃",
      "它记录有效载荷的字节数，供接收方检测截断",
      "它标识哪些分片属于同一个原始数据报",
      "由接收方设置，用于确认该数据报"
    ],
    ans: [0],
    exp: "TTL is the maximum remaining number of hops: each router decrements it, and when it reaches zero the datagram is discarded, which both prevents datagrams from circulating forever when routing tables contain a loop and lets tools such as Traceroute discover the path. Fragment identification is the job of the 16-bit identifier field, and payload length is carried in the datagram length field.",
    expZh: "TTL 表示还能经过的最大跳数：每台路由器减 1，减到 0 即丢弃该数据报，这既能防止路由表出现环路时数据报永远循环，也让 Traceroute 这类工具可以探测路径。标识分片属于同一个数据报是 16 bit identifier 字段的职责，有效载荷长度由 datagram length 字段给出。",
    tip: "TTL：每跳减 1，到 0 丢弃；防环 + Traceroute 基础",
    diff: 1
  },
  {
    id: "ch4-017",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "single",
    q: "In what unit is the IPv4 fragment offset field expressed?",
    qZh: "IPv4 的 fragment offset（分片偏移）字段以什么为单位？",
    opts: [
      "the offset of this fragment in the original datagram, measured in units of 8-byte blocks",
      "the offset of this fragment in the original datagram, measured in bytes",
      "the offset of this fragment, measured in units of the 1500-byte MTU",
      "the number of fragments that still have to follow this one"
    ],
    optsZh: [
      "该分片在原始数据报中的偏移，以 8 字节块为单位",
      "该分片在原始数据报中的偏移，以字节为单位",
      "该分片的偏移，以 1500 字节的 MTU 为单位",
      "该分片之后还要到达的分片数量"
    ],
    ans: [0],
    exp: "The fragment offset field gives the position of the fragment inside the original datagram in units of 8-byte blocks, which is why every fragment except the last must carry a payload whose length is a multiple of 8 bytes. Together with the 16-bit identifier and the flags, fragments are reassembled only at the final destination. The remaining options confuse the field with a byte offset, with the MTU, or with a counter of remaining fragments.",
    expZh: "fragment offset 字段以 8 字节块为单位给出该分片在原始数据报中的位置，这也是为什么除最后一片外，每个分片的有效载荷长度必须是 8 的整数倍。它与 16 bit identifier 及 flags 配合，分片只在最终目的主机重组。其余选项分别把它误解为字节偏移、以 MTU 为单位或剩余分片计数。",
    tip: "fragment offset 单位是 8 字节，故分片数据长度须为 8 的倍数",
    diff: 2
  },
  {
    id: "ch4-018",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "single",
    q: "A 4000-byte IPv4 datagram (20-byte header) must be sent over a link whose MTU is 1500 bytes. What are the fragment offsets of the resulting fragments?",
    qZh: "一个 4000 字节的 IPv4 数据报（首部 20 字节）要经过 MTU 为 1500 字节的链路发送。各分片的 fragment offset 分别是多少？",
    opts: [
      "0, 185, 370",
      "0, 1480, 2960",
      "0, 185, 375",
      "0, 370, 740"
    ],
    optsZh: [
      "0, 185, 370",
      "0, 1480, 2960",
      "0, 185, 375",
      "0, 370, 740"
    ],
    ans: [0],
    exp: "Payload to carry = 4000 - 20 = 3980 bytes. Each fragment can carry floor((1500 - 20)/8) x 8 = floor(1480/8) x 8 = 185 x 8 = 1480 bytes of data, because the data length must be a multiple of 8. Fragments carry 1480, 1480 and 1020 bytes. Offsets in 8-byte units: 0/8 = 0, 1480/8 = 185, 2960/8 = 370. The last fragment has the more-fragments flag set to 0. Option 2 gives byte offsets instead of 8-byte units, and options 3 and 4 use wrong arithmetic.",
    expZh: "需要承载的有效载荷 = 4000 − 20 = 3980 字节。每个分片可承载 floor((1500−20)/8) × 8 = floor(1480/8) × 8 = 185 × 8 = 1480 字节数据，因为数据长度必须是 8 的倍数。三个分片分别承载 1480、1480、1020 字节。以 8 字节为单位换算偏移：0/8 = 0，1480/8 = 185，2960/8 = 370，最后一片 more-fragments 标志置 0。第二项给的是字节偏移，第三、四项算术错误。",
    tip: "分片计算：(MTU−20) 向下取 8 的倍数，offset = 累计字节/8",
    diff: 3
  },
  {
    id: "ch4-019",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "multi",
    q: "Which statements about IP subnets are correct? (choose all that apply)",
    qZh: "关于 IP subnet（子网）的下列哪些说法正确？（多选）",
    opts: [
      "a subnet is a set of device interfaces that can physically reach each other without passing through an intervening router",
      "the /x notation gives the number of bits in the subnet portion of the address",
      "a subnet includes the router interface that connects the subnet to the rest of the network",
      "by definition every host on the Internet must use a /24 prefix"
    ],
    optsZh: [
      "subnet（子网）是一组设备接口，它们之间可以不经任何中间路由器而直接物理到达",
      "/x 记法给出地址中属于子网部分的比特数",
      "一个子网包含把它连到网络其余部分的路由器接口",
      "按定义 Internet 上每台主机都必须使用 /24 前缀"
    ],
    ans: [0, 1, 2],
    exp: "A subnet is defined as the set of device interfaces that can reach each other physically without passing through an intervening router; interfaces of the router itself that attach to that network belong to the subnet (a /24 example has 3 host subnets plus the router interfaces). The /x notation, used by CIDR, is the number of bits in the subnet portion. Prefix lengths vary widely with CIDR, so the fixed /24 claim in option 4 is false.",
    expZh: "subnet（子网）定义为一组设备接口，彼此之间无需经过中间路由器即可物理到达；与该网络相连的路由器接口本身也属于该子网（/24 的例子中，3 台主机所在的子网加上路由器接口共同构成）。CIDR 使用的 /x 记法表示地址中子网部分的比特数。前缀长度在 CIDR 下可长可短，因此第四个选项“必须使用 /24”是错误的。",
    tip: "subnet = 不经路由器即可互达的接口集合；/x 为前缀比特数",
    diff: 2
  },
  {
    id: "ch4-020",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "single",
    q: "How many addresses does the CIDR block 200.23.16.0/23 contain?",
    qZh: "CIDR 地址块 200.23.16.0/23 包含多少个地址？",
    opts: [
      "512",
      "256",
      "1024",
      "2"
    ],
    optsZh: [
      "512",
      "256",
      "1024",
      "2"
    ],
    ans: [0],
    exp: "The number of addresses in a /x block is 2^(32-x). Here 2^(32-23) = 2^9 = 512, so the block covers 200.23.16.0 through 200.23.19.255. Option 2 corresponds to /24, option 3 to /22, and option 4 confuses the number of bits with the number of addresses.",
    expZh: "/x 地址块的地址数量为 2^(32−x)。此处 2^(32−23) = 2^9 = 512，即该块覆盖 200.23.16.0 至 200.23.19.255。第二项相当于 /24，第三项相当于 /22，第四项把前缀比特数误当成地址数。",
    tip: "地址数 = 2^(32−前缀长度)",
    diff: 2
  },
  {
    id: "ch4-021",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "single",
    q: "An ISP owns the block 200.23.16.0/20 and divides it into four equal-sized subnets. What is the new prefix length and the third of these subnets?",
    qZh: "某 ISP 拥有 200.23.16.0/20 地址块，并将其划分为 4 个等长子网。新前缀长度是多少？其中第三个子网是什么？",
    opts: [
      "/22, 200.23.24.0/22",
      "/22, 200.23.20.0/22",
      "/21, 200.23.24.0/21",
      "/23, 200.23.24.0/23"
    ],
    optsZh: [
      "/22, 200.23.24.0/22",
      "/22, 200.23.20.0/22",
      "/21, 200.23.24.0/21",
      "/23, 200.23.24.0/23"
    ],
    ans: [0],
    exp: "Splitting one block into 4 equal subnets needs 2 extra prefix bits: 20 + 2 = 22, and each subnet holds 2^(32-22) = 1024 addresses. The /20 block runs from 200.23.16.0 to 200.23.31.255, so the four /22 subnets are 200.23.16.0/22, 200.23.20.0/22, 200.23.24.0/22 and 200.23.28.0/22. The third one is 200.23.24.0/22, which matches option 1. Option 2 gives the second subnet, and options 3 and 4 use the wrong prefix length.",
    expZh: "把一个地址块切成 4 个等长子网需要多借 2 个前缀比特：20 + 2 = 22，每个子网可容纳 2^(32−22) = 1024 个地址。/20 块的范围是 200.23.16.0 至 200.23.31.255，因此 4 个 /22 子网依次为 200.23.16.0/22、200.23.20.0/22、200.23.24.0/22、200.23.28.0/22，第三个是 200.23.24.0/22，即第一个选项。第二个选项是第二块，第三、四项前缀长度错误。",
    tip: "等分成 4 块 = 前缀 +2 位；按块大小累加基址",
    diff: 3
  },
  {
    id: "ch4-022",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "single",
    q: "In what order are the DHCP messages exchanged when a host obtains an address?",
    qZh: "主机通过 DHCP 获取地址时，各报文的交互顺序是什么？",
    opts: [
      "DHCP discover, DHCP offer, DHCP request, DHCP ACK",
      "DHCP request, DHCP offer, DHCP discover, DHCP ACK",
      "DHCP offer, DHCP discover, DHCP ACK, DHCP request",
      "DHCP discover, DHCP request, DHCP offer, DHCP ACK"
    ],
    optsZh: [
      "DHCP discover、DHCP offer、DHCP request、DHCP ACK",
      "DHCP request、DHCP offer、DHCP discover、DHCP ACK",
      "DHCP offer、DHCP discover、DHCP ACK、DHCP request",
      "DHCP discover、DHCP request、DHCP offer、DHCP ACK"
    ],
    ans: [0],
    exp: "The client broadcasts a DHCP discover message to find a server, the server answers with a DHCP offer containing a candidate address, the client then sends a DHCP request that selects that offer, and the server confirms with a DHCP ACK. Hence discover, offer, request, ACK. The other orders put the server reply before the client query or place the request before the offer.",
    expZh: "客户端广播 DHCP discover 以寻找服务器，服务器返回 DHCP offer 提供候选地址，客户端再发送 DHCP request 选定该 offer，服务器以 DHCP ACK 确认。因此顺序是 discover、offer、request、ACK。其他顺序或者把服务器应答放在客户端询问之前，或者把 request 放在 offer 之前。",
    tip: "DHCP 四步：discover → offer → request → ACK",
    diff: 2
  },
  {
    id: "ch4-023",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "multi",
    q: "Besides an IP address, which pieces of information does a DHCP server return to a client? (choose all that apply)",
    qZh: "除 IP 地址外，DHCP 服务器还会向客户端返回哪些信息？（多选）",
    opts: [
      "the subnet mask",
      "the address of the first-hop router for the client, that is the default gateway",
      "the address of a local DNS server",
      "the 48-bit MAC address of the client"
    ],
    optsZh: [
      "子网掩码（subnet mask）",
      "客户端的第一跳路由器地址，即默认网关（default gateway）",
      "本地 DNS 服务器的地址",
      "客户端的 48 位 MAC 地址"
    ],
    ans: [0, 1, 2],
    exp: "The DHCP message shown in the slides carries the allocated IP address, the subnet mask, the address of the first-hop router (default gateway) and the address of a local DNS server, so the client can be configured end to end without manual entry. The MAC address of the client is burned into its adaptor and is not assigned by DHCP, which makes option 4 wrong.",
    expZh: "课件中的 DHCP 报文除了携带分配的 IP 地址，还携带子网掩码、第一跳路由器（默认网关）地址以及本地 DNS 服务器地址，这样客户端无需手工配置即可完整上网。客户端的 MAC 地址固化在其适配器中，不是由 DHCP 分配的，故第四个选项错误。",
    tip: "DHCP 返回：IP + mask + 默认网关 + DNS 服务器",
    diff: 2
  },
  {
    id: "ch4-024",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "multi",
    q: "Which statements about NAT (network address translation) are correct? (choose all that apply)",
    qZh: "关于 NAT（network address translation，网络地址转换）的下列哪些说法正确？（多选）",
    opts: [
      "as far as the outside world is concerned, the local network uses just one IP address",
      "the NAT router rewrites the source IP address and source port of outgoing datagrams using its NAT translation table",
      "hosts behind the NAT router cannot be addressed directly from the outside world",
      "the NAT router must also act as the DHCP server of the local network, otherwise translation cannot work"
    ],
    optsZh: [
      "对外部世界而言，本地网络只使用一个 IP 地址",
      "NAT 路由器依据 NAT translation table（NAT 转换表）改写外出数据报的源 IP 地址与源端口",
      "NAT 路由器后面的主机无法被外部世界直接寻址",
      "NAT 路由器必须同时充当本地网络的 DHCP 服务器，否则转换无法工作"
    ],
    ans: [0, 1, 2],
    exp: "A NAT-enabled router hides the whole local network behind a single public IP address: outgoing datagrams have their (source IP, source port) replaced by (public IP, new port) and the mapping is stored in the NAT translation table, so returning datagrams can be translated back. Because only the public address is visible, internal hosts are not directly addressable, which is both a benefit and a limitation (for example for servers and peer-to-peer applications). DHCP and NAT are independent mechanisms: NAT needs an IP address from somewhere, but it does not have to be the local DHCP server.",
    expZh: "启用 NAT 的路由器用一个公有 IP 地址把整个本地网络隐藏起来：外出数据报的（源 IP，源端口）被替换为（公有 IP，新端口），映射关系存入 NAT translation table（NAT 转换表），返回的数据报据此再翻译回去。由于外部只看到公有地址，内部主机无法被直接寻址，这既是优点也是限制（对服务器和 P2P 应用而言）。DHCP 与 NAT 是相互独立的机制：NAT 只需从某处获得一个 IP 地址，不必自己充当本地 DHCP 服务器。",
    tip: "NAT：一个公有 IP + 转换表改写 IP/端口；内部主机不可直接寻址",
    diff: 2
  },
  {
    id: "ch4-025",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "single",
    q: "A NAT router has public address 138.76.29.7 and the table entries (10.0.0.1, 3345) to (138.76.29.7, 5001) and (10.0.0.2, 3345) to (138.76.29.7, 5002). A remote server sends a segment to 138.76.29.7 port 5002. To which internal socket does the router forward it?",
    qZh: "某 NAT 路由器的公有地址为 138.76.29.7，转换表中有两项：(10.0.0.1, 3345) ↔ (138.76.29.7, 5001) 与 (10.0.0.2, 3345) ↔ (138.76.29.7, 5002)。远程服务器向 138.76.29.7 的 5002 端口发送报文段，路由器将转发给哪个内部套接字？",
    opts: [
      "10.0.0.2, port 3345",
      "10.0.0.1, port 3345",
      "10.0.0.2, port 5001",
      "10.0.0.1, port 5002"
    ],
    optsZh: [
      "10.0.0.2，端口 3345",
      "10.0.0.1，端口 3345",
      "10.0.0.2，端口 5001",
      "10.0.0.1，端口 5002"
    ],
    ans: [0],
    exp: "The NAT router indexes the incoming segment by (destination port, and in general also the source of the segment) in its translation table. Port 5002 maps to the internal pair (10.0.0.2, 3345), so the router rewrites the destination to 10.0.0.2:3345 and forwards the segment into the local network. Note that both internal hosts happen to use port 3345, and only the distinct public ports 5001 and 5002 keep the two connections apart.",
    expZh: "NAT 路由器用（目的端口，通常还有源方信息）在转换表中查表。端口 5002 对应的内部二元组是 (10.0.0.2, 3345)，因此路由器把目的地址改写为 10.0.0.2:3345，并把报文段转发进本地网络。注意两台内部主机恰好都使用 3345 端口，正是不同的公有端口 5001 与 5002 把两条连接区分开来。",
    tip: "NAT 反查：按公开端口在转换表中定位内部 (IP, port)",
    diff: 3
  },
  {
    id: "ch4-026",
    ch: 4,
    sec: "4.3 IP: Internet Protocol",
    type: "tf",
    q: "IPv6 routers do not fragment datagrams; a datagram that is too large is dropped and the sender is notified with an ICMPv6 packet-too-big message.",
    qZh: "IPv6 路由器不对数据报进行分片；过大的数据报会被丢弃，并通过 ICMPv6 的 packet too big 报文通知发送方。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "IPv6 uses a fixed-length 40-byte header and 128-bit addresses, and it explicitly forbids routers from fragmenting: a router that cannot forward a datagram because the link MTU is too small drops it and returns an ICMPv6 packet-too-big message so the source can adapt its packet size. The statement is therefore true.",
    expZh: "IPv6 使用定长 40 字节首部和 128 位地址，并明确禁止路由器分片：若因链路 MTU 太小无法转发，路由器丢弃该数据报并返回 ICMPv6 的 packet too big 报文，让源端调整分组大小。因此该说法正确。",
    tip: "IPv6：定长 40 字节首部、128 位地址、路由器不分片（ICMPv6 报错）",
    diff: 2
  },
  {
    id: "ch4-027",
    ch: 4,
    sec: "4.4 generalized forward and SDN",
    type: "single",
    q: "What does generalized forwarding mean in the match-plus-action abstraction?",
    qZh: "在 match-plus-action（匹配加动作）抽象中，generalized forwarding（广义转发）指的是什么？",
    opts: [
      "match on any set of header field values and then apply an action such as forward, drop, modify or send to the controller",
      "match only on the destination IP address and forward the packet to the corresponding output port",
      "match on the incoming link and then compute a least-cost path with Dijkstra's algorithm",
      "match on the frame preamble and then synchronize the receiver clock"
    ],
    optsZh: [
      "对任意一组首部字段值做匹配，然后执行诸如转发、丢弃、修改、送控制器等动作",
      "只匹配目的 IP 地址，然后把分组转发到相应输出端口",
      "匹配入链路，然后用 Dijkstra 算法计算最小代价路径",
      "匹配帧前导码，然后同步接收方时钟"
    ],
    ans: [0],
    exp: "Generalized forwarding generalizes destination-based forwarding: instead of matching only the destination IP address, a router or switch may match on any header fields (link, network, transport layers), and the action may be to forward to a port, drop, modify a field, or send the packet to a controller. Option 2 is plain destination-based forwarding, and options 3 and 4 describe functions that belong to routing algorithms and the physical layer.",
    expZh: "generalized forwarding（广义转发）是对 destination-based forwarding 的推广：不再只匹配目的 IP 地址，而可以匹配任意首部字段（链路层、网络层、传输层），动作可以是转发到某端口、丢弃、修改某字段或送到控制器。第二个选项只是普通的按目的地址转发，第三、四个选项分别属于路由算法和物理层的功能。",
    tip: "match-plus-action：匹配任意首部字段 + 动作（转发/丢弃/改字段/上报）",
    diff: 1
  },
  {
    id: "ch4-028",
    ch: 4,
    sec: "4.4 generalized forward and SDN",
    type: "multi",
    q: "Which of the following are actions a switch can take under the OpenFlow match-plus-action abstraction? (choose all that apply)",
    qZh: "在 OpenFlow 的 match-plus-action 抽象下，交换机可以执行下列哪些动作？（多选）",
    opts: [
      "forward the packet to a given output port",
      "drop the packet",
      "modify a header field, for example rewrite the source IP address",
      "run Dijkstra's algorithm inside the switch to recompute the routing table",
      "send the packet to the SDN controller"
    ],
    optsZh: [
      "把分组转发到指定输出端口",
      "丢弃该分组",
      "修改某个首部字段，例如改写源 IP 地址",
      "在交换机内部运行 Dijkstra 算法重新计算路由表",
      "把该分组送给 SDN 控制器"
    ],
    ans: [0, 1, 2, 4],
    exp: "OpenFlow flow entries are match-plus-action rules: for matching packets the switch may forward to a port (or to all ports except the incoming one), drop, modify header fields (rewriting addresses or decrementing TTL), or send to the controller for special handling. Path computation is precisely what is moved OUT of the switch into the logically centralized controller in SDN, so option 4 is not an OpenFlow action.",
    expZh: "OpenFlow 的流表项就是 match-plus-action 规则：对匹配的分组，交换机可以转发到某个端口（或除入端口外的所有端口）、丢弃、修改首部字段（改写地址或递减 TTL），或者上送控制器做特殊处理。路径计算恰恰是 SDN 从交换机中抽出来交给逻辑集中控制器的工作，因此第四个选项不是 OpenFlow 的动作。",
    tip: "OpenFlow 动作：转发 / 丢弃 / 改字段 / 上送控制器；不算路径计算",
    diff: 2
  },
  {
    id: "ch4-029",
    ch: 4,
    sec: "4.4 generalized forward and SDN",
    type: "single",
    q: "How does destination-based forwarding differ from generalized forwarding?",
    qZh: "destination-based forwarding（基于目的地址的转发）与 generalized forwarding（广义转发）有何区别？",
    opts: [
      "destination-based forwarding looks only at the destination IP address, whereas generalized forwarding can match on many header fields",
      "generalized forwarding can only be used inside a single autonomous system",
      "destination-based forwarding cannot be implemented in hardware because it needs software lookups",
      "generalized forwarding matches only on the source MAC address of a frame"
    ],
    optsZh: [
      "destination-based forwarding 只看目的 IP 地址，而 generalized forwarding 可以匹配多个首部字段",
      "generalized forwarding 只能用于单个自治系统内部",
      "destination-based forwarding 无法用硬件实现，因为它需要软件查表",
      "generalized forwarding 只匹配帧的源 MAC 地址"
    ],
    ans: [0],
    exp: "Traditional routers forward on the destination IP address alone, using longest prefix matching over the forwarding table. Generalized forwarding matches on any combination of header fields (for example source and destination addresses, ports, protocol) and applies a corresponding action, enabling functions such as firewalling, load balancing and explicit path selection. Option 2 is wrong because generalized forwarding is not limited to one AS, option 3 is wrong because destination-based forwarding is routinely implemented in hardware, and option 4 describes only one possible match field.",
    expZh: "传统路由器仅依据目的 IP 地址、用 longest prefix matching（最长前缀匹配）在转发表中查表转发。generalized forwarding 则匹配任意首部字段组合（如源/目的地址、端口、协议）并执行相应动作，从而实现防火墙、负载均衡、显式选路等功能。第二个选项错误，广义转发并不局限于单个 AS；第三个选项错误，按目的地址转发普遍由硬件实现；第四个选项只是众多可匹配字段之一。",
    tip: "传统：只查目的 IP 前缀；广义：任意首部字段 + 任意动作",
    diff: 2
  },
  {
    id: "ch4-030",
    ch: 4,
    sec: "4.4 generalized forward and SDN",
    type: "tf",
    q: "In the OpenFlow abstraction, a flow is a set of packets defined by values in header fields.",
    qZh: "在 OpenFlow 抽象中，flow（流）是由首部字段取值所定义的一组分组。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "A flow is defined as the set of packets defined by the values of header fields, for example a flow from source A to destination F. The switch matches incoming packets against flow entries and applies the associated action to every packet of that flow, which is why OpenFlow tables are called flow tables.",
    expZh: "flow（流）被定义为由首部字段取值所确定的一组分组，例如从源 A 到目的 F 的一条流。交换机把到达的分组与流表项匹配，并对属于该流的每个分组执行相应动作，这正是 OpenFlow 的表被称为流表的原因。",
    tip: "flow = 首部字段取值定义的一组分组",
    diff: 1
  }
]);
