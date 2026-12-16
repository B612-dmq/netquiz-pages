window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: "ch6-001",
    ch: 6,
    sec: "6.1 introduction and services",
    type: "single",
    q: "Which of the following is NOT a service offered by the link layer?",
    qZh: "下列哪一项不是链路层提供的服务？",
    opts: [
      "end-to-end congestion control between the source and the destination host",
      "framing and link access, that is, encapsulating a datagram into a frame with a header and a trailer",
      "error detection and, in some protocols, error correction",
      "flow control between a sending node and a receiving node that are directly connected"
    ],
    optsZh: [
      "源主机与目的主机之间的端到端拥塞控制",
      "成帧与链路接入，即把数据报封装进带首部与尾部的帧",
      "差错检测，某些协议中还提供差错纠正",
      "直连的发送节点与接收节点之间的流量控制"
    ],
    ans: [0],
    exp: "The link layer runs on the path between directly connected nodes: its services are framing and link access, reliable delivery over a single link, flow control between adjacent nodes, error detection, error correction and half-duplex or full-duplex transmission. End-to-end congestion control between the two communicating hosts is a transport-layer concern, so option 1 is not a link-layer service.",
    expZh: "链路层工作在直连节点之间的链路上：其服务包括成帧与链路接入、单链路上的可靠交付、相邻节点之间的流量控制、差错检测、差错纠正以及半双工或全双工传输。两个通信主机之间的端到端拥塞控制属于传输层职责，因此第一个选项不是链路层服务。",
    tip: "链路层服务是＂逐链路＂的；端到端拥塞控制属传输层",
    diff: 1
  },
  {
    id: "ch6-002",
    ch: 6,
    sec: "6.1 introduction and services",
    type: "tf",
    q: "The link layer is implemented in the network adapter, also called the NIC, which is largely hardware with some software parts.",
    qZh: "链路层在网络适配器（network adapter，即 NIC，网卡）中实现，它主要是硬件，也包含部分软件。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Because the link layer handles frames right at the wire, it is implemented in the adapter: a chip (hardware) that performs framing, error detection and link-access logic, plus driver software on the host that moves frames between the adapter and the rest of the protocol stack. The adapter is thus a combination of hardware and software.",
    expZh: "由于链路层在链路上直接处理帧，它实现在适配器中：芯片（硬件）负责成帧、差错检测与链路接入逻辑，主机上的驱动软件则在适配器与协议栈其余部分之间搬运帧。因此适配器是硬件与软件的结合。",
    tip: "链路层 = 适配器（NIC）+ 驱动，软硬结合",
    diff: 1
  },
  {
    id: "ch6-003",
    ch: 6,
    sec: "6.1 introduction and services",
    type: "multi",
    q: "Which of the following are services that a link-layer protocol may provide? (choose all that apply)",
    qZh: "下列哪些是链路层协议可能提供的服务？（多选）",
    opts: [
      "framing: encapsulating the network-layer datagram in a frame before transmission",
      "link access: using a MAC protocol to coordinate access to a shared link",
      "error detection: appending bits that let the receiver detect bit errors in the frame",
      "routing: computing the least-cost path from the source to the destination subnet"
    ],
    optsZh: [
      "framing（成帧）：发送前把网络层数据报封装进帧",
      "link access（链路接入）：用 MAC 协议协调对共享链路的访问",
      "error detection（差错检测）：附加比特使接收方能够发现帧中的比特差错",
      "routing（路由）：计算从源子网到目的子网的最小代价路径"
    ],
    ans: [0, 1, 2],
    exp: "Framing, link access and error detection are all classic link-layer services, together with reliable delivery over a link, flow control between adjacent nodes and error correction. Routing, that is computing least-cost paths across the whole network and installing forwarding tables, is a network-layer function of the control plane, so it is not a link-layer service.",
    expZh: "成帧、链路接入与差错检测都是典型的链路层服务，此外还有单链路上的可靠交付、相邻节点间的流量控制与差错纠正。路由即在整个网络上计算最小代价路径并装表，是网络层控制平面的功能，不属于链路层服务。",
    tip: "成帧/接入/差错检测是链路层；路由是网络层控制平面",
    diff: 2
  },
  {
    id: "ch6-004",
    ch: 6,
    sec: "6.2 error detection and correction",
    type: "single",
    q: "What is the difference between a single-bit parity scheme and a two-dimensional parity scheme?",
    qZh: "单比特奇偶校验（single-bit parity）与二维奇偶校验（two-dimensional parity）有什么区别？",
    opts: [
      "single-bit parity can detect a single-bit error but cannot locate it, while two-dimensional parity can locate and therefore correct a single-bit error",
      "single-bit parity can correct a single-bit error, while two-dimensional parity can only detect it",
      "single-bit parity uses a checksum over 16-bit words, while two-dimensional parity uses a CRC generator",
      "single-bit parity can detect any number of bit errors, while two-dimensional parity cannot detect errors at all"
    ],
    optsZh: [
      "单比特奇偶校验能发现单比特差错但无法定位，而二维奇偶校验能定位、因而能纠正单比特差错",
      "单比特奇偶校验能纠正单比特差错，而二维奇偶校验只能发现它",
      "单比特奇偶校验对 16 位字求和做校验和，而二维奇偶校验使用 CRC 生成多项式",
      "单比特奇偶校验能发现任意多个比特差错，而二维奇偶校验完全无法发现差错"
    ],
    ans: [0],
    exp: "With single-bit parity the sender ensures that the total number of 1s is even; the receiver can tell that an odd number of bits flipped but cannot tell which bit. Two-dimensional parity adds a parity bit for each row and each column, so a single-bit error violates one row and one column check and its exact position is identified, which allows correction. Parity schemes are far too weak to detect all multi-bit errors.",
    expZh: "单比特奇偶校验中发送方保证 1 的总数为偶数；接收方只能知道有奇数个比特翻转，却无法知道是哪一位。二维奇偶校验为每一行和每一列都增加校验位，单个比特差错会同时破坏一行和一列的校验，其确切位置即可被识别，因而可以纠正。奇偶校验远不足以发现所有多比特差错。",
    tip: "一位奇偶＝只能发现；二维奇偶＝可定位可纠正",
    diff: 2
  },
  {
    id: "ch6-005",
    ch: 6,
    sec: "6.2 error detection and correction",
    type: "single",
    q: "How does the sender compute the Internet checksum?",
    qZh: "发送方如何计算 Internet checksum（因特网校验和）？",
    opts: [
      "it treats the data as a sequence of 16-bit integers, adds them with ones-complement addition, and puts the ones-complement of the sum in the checksum field",
      "it divides the data by a generator polynomial using modulo-2 division and puts the remainder in the checksum field",
      "it counts the number of 1 bits in the data and appends a single parity bit",
      "it encrypts the data with a shared key and puts the hash in the checksum field"
    ],
    optsZh: [
      "把数据看作 16 位整数的序列，用反码加法求和，再把和的按位取反（反码）放入校验和字段",
      "用模 2 除法把数据除以生成多项式，把余数放入校验和字段",
      "统计数据中 1 的个数并附加一个奇偶校验位",
      "用共享密钥加密数据，并把散列值放入校验和字段"
    ],
    ans: [0],
    exp: "The Internet checksum is computed by summing all 16-bit words of the data with ones-complement (end-around carry) arithmetic and then complementing the result; the receiver sums all words including the checksum, and if the result is all 1s no error is detected. Option 2 describes CRC, which uses modulo-2 division, and option 3 describes a parity bit.",
    expZh: "Internet checksum 的做法是：用反码运算（进位回卷）把数据的所有 16 位字相加，再对结果取反；接收方把包括校验和在内的所有字相加，若结果全为 1 则认为未检出错误。第二个选项描述的是采用模 2 除法的 CRC，第三个选项描述的是奇偶校验位。",
    tip: "Internet checksum：16 位反码求和再取反；接收端相加检验为全 1",
    diff: 2
  },
  {
    id: "ch6-006",
    ch: 6,
    sec: "6.2 error detection and correction",
    type: "single",
    q: "Using CRC with data D = 101110 and generator G = 1001, what are the r CRC bits that the sender appends?",
    qZh: "使用 CRC，数据 D = 101110，生成多项式 G = 1001，发送方附加的 r 个 CRC 比特是什么？",
    opts: [
      "011",
      "111",
      "101",
      "000"
    ],
    optsZh: [
      "011",
      "111",
      "101",
      "000"
    ],
    ans: [0],
    exp: "G = 1001 has 4 bits, so r = 4 - 1 = 3 and the sender appends r = 3 zeros, giving 101110000. Doing modulo-2 division of 101110000 by 1001: the first four bits 1011 XOR 1001 give 0010; bring down bits and repeat the XOR wherever the leading bit is 1, which yields a remainder of 011. The sender transmits 101110011, and the receiver divides the whole received bit string by 1001 and expects a zero remainder.",
    expZh: "G = 1001 共 4 位，故 r = 4 − 1 = 3，发送方先附加 r = 3 个 0，得到 101110000。用 1001 对 101110000 做模 2 除法：前四位 1011 与 1001 异或得 0010；逐位下拉并继续在被除数首位为 1 处做异或，最终余数为 011。发送方发送 101110011，接收方用 1001 除整个接收比特串，期望余数为 0。",
    tip: "CRC：G 长 r+1 位 → 补 r 个 0 → 模 2 除 → 余数即 CRC",
    diff: 3
  },
  {
    id: "ch6-007",
    ch: 6,
    sec: "6.2 error detection and correction",
    type: "multi",
    q: "Which statements about CRC are correct? (choose all that apply)",
    qZh: "关于 CRC 的下列哪些说法正确？（多选）",
    opts: [
      "the CRC computation uses modulo-2 division of the data, padded with r zeros, by the generator G",
      "if the generator G has r+1 bits, then r CRC bits are appended to the data",
      "a CRC with r check bits detects all burst errors of length r or less",
      "a CRC can correct any number of bit errors, so no retransmission is ever needed"
    ],
    optsZh: [
      "CRC 计算是对补了 r 个 0 的数据用生成多项式 G 做模 2 除法",
      "若生成多项式 G 有 r+1 位，则在数据后附加 r 个 CRC 比特",
      "具有 r 个校验比特的 CRC 能发现所有长度不超过 r 的突发差错",
      "CRC 能纠正任意多个比特差错，因此永远不需要重传"
    ],
    ans: [0, 1, 2],
    exp: "CRC is defined by a generator G of r+1 bits: the sender pads the data with r zeros, performs modulo-2 division, and appends the r-bit remainder; the receiver checks that the remainder of the received string is zero. A well-chosen G guarantees detection of all burst errors shorter than r+1 bits, that is of length r or less. CRC is a detection code: it does not correct arbitrary errors, so frames still have to be retransmitted when an error is detected.",
    expZh: "CRC 由 r+1 位的生成多项式 G 定义：发送方在数据后补 r 个 0，做模 2 除法，把 r 位余数附加到数据后；接收方检查收到的比特串除以 G 的余数为 0。选择得当的 G 可以保证发现所有长度小于 r+1 位（即不超过 r 位）的突发差错。CRC 是检错码，不能纠正任意差错，检测到错误后帧仍需重传。",
    tip: "CRC：r+1 位 G → 补 r 个 0 → 余数 r 位；能检出 ≤ r 位的突发差错",
    diff: 2
  },
  {
    id: "ch6-008",
    ch: 6,
    sec: "6.3 multiple access protocols",
    type: "single",
    q: "What is the maximum efficiency of slotted ALOHA?",
    qZh: "slotted ALOHA 的最大效率是多少？",
    opts: [
      "1/e, approximately 0.37",
      "1/(2e), approximately 0.18",
      "1.0, because slots eliminate all collisions",
      "0.5, because only two nodes can share a slot"
    ],
    optsZh: [
      "1/e，约 0.37",
      "1/(2e)，约 0.18",
      "1.0，因为时隙消除了所有冲突",
      "0.5，因为一个时隙只能由两个节点共用"
    ],
    ans: [0],
    exp: "With N active nodes each transmitting in a slot with probability p, the probability that exactly one node transmits is Np(1-p)^(N-1). This expression is maximized at p = 1/N, giving (1 - 1/N)^(N-1), which tends to 1/e ≈ 0.37 as N grows large. Pure (unslotted) ALOHA is worse because it doubles the vulnerable period, so its maximum efficiency is 1/(2e) ≈ 0.18.",
    expZh: "若有 N 个活跃节点、每个节点以概率 p 在一个时隙内发送，则恰好只有一个节点发送的概率为 Np(1-p)^(N-1)。该式在 p = 1/N 时取最大，得到 (1 − 1/N)^(N-1)，当 N 很大时趋于 1/e ≈ 0.37。纯（非时隙）ALOHA 因为易损期加倍而更差，最大效率为 1/(2e) ≈ 0.18。",
    tip: "slotted ALOHA：成功率 Np(1-p)^(N-1)，p=1/N 时最大 1/e ≈ 0.37",
    diff: 2
  },
  {
    id: "ch6-009",
    ch: 6,
    sec: "6.3 multiple access protocols",
    type: "single",
    q: "In a slotted ALOHA network with N = 10 active nodes, each transmitting in a slot with probability p = 0.1. What is the probability that a given slot is successful?",
    qZh: "某 slotted ALOHA 网络有 N = 10 个活跃节点，每个节点在一个时隙内以概率 p = 0.1 发送。某个给定时隙成功（恰好只有一个节点发送）的概率是多少？",
    opts: [
      "0.387",
      "0.100",
      "0.349",
      "0.900"
    ],
    optsZh: [
      "0.387",
      "0.100",
      "0.349",
      "0.900"
    ],
    ans: [0],
    exp: "A slot succeeds when exactly one of the N nodes transmits: P = N * p * (1-p)^(N-1). Substituting N = 10 and p = 0.1 gives P = 10 * 0.1 * 0.9^9 = 1 * 0.3874 = 0.387. Option 2 forgets the (1-p)^(N-1) factor, option 4 forgets that the other nine nodes must stay silent, and 0.349 corresponds to a different N such as N = 20 with p = 0.05.",
    expZh: "当 N 个节点中恰好一个发送时该时隙成功：P = N × p × (1-p)^(N-1)。代入 N = 10、p = 0.1 得 P = 10 × 0.1 × 0.9^9 = 1 × 0.3874 = 0.387。第二个选项漏掉了 (1-p)^(N-1) 因子，第四个选项忽略了其余九个节点必须静默，而 0.349 对应的是另一个 N 取值（如 N = 20、p = 0.05）。",
    tip: "代入 Np(1-p)^(N-1)，注意 0.9^9 ≈ 0.387",
    diff: 3
  },
  {
    id: "ch6-010",
    ch: 6,
    sec: "6.3 multiple access protocols",
    type: "single",
    q: "Why is the maximum efficiency of pure ALOHA only 1/(2e) and not 1/e?",
    qZh: "为什么纯 ALOHA 的最大效率只有 1/(2e) 而不是 1/e？",
    opts: [
      "because a node transmits without slot boundaries, so a frame is vulnerable to collisions for two frame times instead of one",
      "because pure ALOHA requires every node to listen before transmitting, which adds a propagation delay",
      "because pure ALOHA uses exponential backoff while slotted ALOHA does not",
      "because pure ALOHA frames carry an extra CRC field that consumes bandwidth"
    ],
    optsZh: [
      "因为节点发送不受时隙边界约束，一帧的易损期是两个帧时长而不是一个",
      "因为纯 ALOHA 要求每个节点发送前先监听，从而增加了传播时延",
      "因为纯 ALOHA 使用指数退避而 slotted ALOHA 不使用",
      "因为纯 ALOHA 的帧多带一个 CRC 字段，占用了带宽"
    ],
    ans: [0],
    exp: "In slotted ALOHA a frame can only collide with frames sent in the same slot, so its vulnerable period is one frame time. In pure ALOHA a node may start at any instant, so a frame can be hit by a frame that started up to one frame time earlier or by one that starts during its own transmission, making the vulnerable period 2 * frame time; the success probability therefore becomes p(1-p)^(2(N-1)), maximized at 1/(2e) ≈ 0.18.",
    expZh: "在 slotted ALOHA 中，一帧只能与同一次时隙内发送的帧冲突，易损期为 1 个帧时长。在纯 ALOHA 中，节点可在任意时刻开始发送，因此一帧可能被前一帧时长内开始的帧或在其发送期间开始的帧破坏，易损期为 2 倍帧时长；于是成功概率变为 p(1-p)^(2(N-1))，最大值为 1/(2e) ≈ 0.18。",
    tip: "纯 ALOHA 易损期 = 2 个帧时长 → 效率 1/(2e)",
    diff: 3
  },
  {
    id: "ch6-011",
    ch: 6,
    sec: "6.3 multiple access protocols",
    type: "single",
    q: "In Ethernet CSMA/CD with binary exponential backoff, after the 4th consecutive collision for a frame, from which set does the adapter choose the random value K, and how long does it wait?",
    qZh: "在以 binary exponential backoff（二进制指数退避）工作的以太网 CSMA/CD 中，某帧连续发生第 4 次冲突后，适配器从哪个集合中取随机值 K？要等待多久？",
    opts: [
      "K is chosen from {0, 1, ..., 15} and the adapter waits K * 512 bit times",
      "K is chosen from {0, 1, ..., 3} and the adapter waits K * 512 bit times",
      "K is chosen from {0, 1, ..., 7} and the adapter waits K * 512 bit times",
      "K is chosen from {0, 1, ..., 15} and the adapter waits a fixed 15 * 512 bit times"
    ],
    optsZh: [
      "K 从 {0, 1, ..., 15} 中选取，适配器等待 K × 512 比特时间",
      "K 从 {0, 1, ..., 3} 中选取，适配器等待 K × 512 比特时间",
      "K 从 {0, 1, ..., 7} 中选取，适配器等待 K × 512 比特时间",
      "K 从 {0, 1, ..., 15} 中选取，适配器固定等待 15 × 512 比特时间"
    ],
    ans: [0],
    exp: "After the m-th collision the adapter chooses K at random from the set {0, 1, ..., 2^m - 1} and waits K * 512 bit times before sensing the channel again. With m = 4 the set is {0, 1, ..., 15}, and K is random rather than always the largest value. Option 3 is the set for m = 3, and option 2 is the set for m = 2.",
    expZh: "第 m 次冲突后，适配器从集合 {0, 1, ..., 2^m − 1} 中随机取 K，并等待 K × 512 比特时间后再次监听信道。m = 4 时集合为 {0, 1, ..., 15}，且 K 是随机取值而非总取最大值。第三个选项对应 m = 3 的集合，第二个选项对应 m = 2 的集合。",
    tip: "binary exponential backoff：第 m 次冲突取 K ∈ {0,…,2^m−1}，等 K×512 比特时间",
    diff: 3
  },
  {
    id: "ch6-012",
    ch: 6,
    sec: "6.3 multiple access protocols",
    type: "multi",
    q: "Which statements about CSMA/CD as used in Ethernet are correct? (choose all that apply)",
    qZh: "关于以太网中使用的 CSMA/CD 的下列哪些说法正确？（多选）",
    opts: [
      "an adapter senses the channel before transmitting and aborts its transmission as soon as it detects a collision",
      "after a collision the adapter uses binary exponential backoff to choose a random waiting time",
      "the minimum frame size of 64 bytes ensures that a sender is still transmitting when a collision signal reaches it",
      "CSMA/CD requires a token that circulates around a logical ring"
    ],
    optsZh: [
      "适配器在发送前先监听信道，一旦检测到冲突就立即中止发送",
      "冲突之后适配器使用 binary exponential backoff 选择随机等待时间",
      "64 字节的最小帧长保证冲突信号传回发送方时它仍在发送",
      "CSMA/CD 需要一个在逻辑环上循环传递的令牌"
    ],
    ans: [0, 1, 2],
    exp: "CSMA/CD means carrier sense multiple access with collision detection: the adapter listens before sending, keeps listening while sending, and aborts as soon as it detects a collision, then runs binary exponential backoff. The 64-byte minimum frame size guarantees that a sending adapter is still transmitting when the collision signal arrives, so it can always detect the collision. A circulating token belongs to token-passing protocols, which are taking-turns protocols, not CSMA/CD.",
    expZh: "CSMA/CD 即载波监听多路访问/冲突检测：适配器发送前监听、发送中继续监听，一旦检测到冲突就立即中止，随后执行 binary exponential backoff。64 字节最小帧长保证冲突信号到达时发送方仍在发送，因此必定能检测到冲突。循环传递的令牌属于令牌传递（taking-turns）协议，与 CSMA/CD 无关。",
    tip: "CSMA/CD：先听后发、边发边听、冲突即停 + 指数退避；令牌是另一类协议",
    diff: 2
  },
  {
    id: "ch6-013",
    ch: 6,
    sec: "6.3 multiple access protocols",
    type: "multi",
    q: "Match the multiple access protocols to their class. Which groupings are correct? (choose all that apply)",
    qZh: "把多路访问协议与其类别对应起来，下列哪些归类是正确的？（多选）",
    opts: [
      "channel partitioning protocols: TDMA and FDMA divide the channel by time or by frequency",
      "random access protocols: slotted ALOHA, ALOHA and CSMA/CD allow collisions and recover from them",
      "taking-turns protocols: polling and token passing let nodes transmit in a controlled order",
      "CSMA/CD is a taking-turns protocol because nodes take turns after a collision"
    ],
    optsZh: [
      "channel partitioning 协议：TDMA 与 FDMA 分别按时间或频率划分信道",
      "random access 协议：slotted ALOHA、ALOHA 与 CSMA/CD 允许冲突并从冲突中恢复",
      "taking-turns 协议：polling 与 token passing 让节点按受控顺序发送",
      "CSMA/CD 属于 taking-turns 协议，因为冲突后节点会轮流发送"
    ],
    ans: [0, 1, 2],
    exp: "The three broad classes are channel partitioning (TDMA, FDMA, CDMA), random access (ALOHA, slotted ALOHA, CSMA, CSMA/CD, CSMA/CA) and taking turns (polling, token passing, DOCSIS). CSMA/CD is a random access protocol: nodes transmit whenever they like and resolve collisions afterwards; it does not pre-arrange a turn order, so option 4 is wrong.",
    expZh: "三大类分别是 channel partitioning（TDMA、FDMA、CDMA）、random access（ALOHA、slotted ALOHA、CSMA、CSMA/CD、CSMA/CA）与 taking turns（polling、token passing、DOCSIS）。CSMA/CD 属于随机访问协议：节点想发就发，事后解决冲突，并不预先安排发送次序，故第四个选项错误。",
    tip: "三类：划分信道 / 随机访问 / 轮流（polling、token）",
    diff: 2
  },
  {
    id: "ch6-014",
    ch: 6,
    sec: "6.3 multiple access protocols",
    type: "tf",
    q: "In slotted ALOHA, a node may start transmitting only at the beginning of a time slot.",
    qZh: "在 slotted ALOHA 中，节点只能在时隙的起点开始发送。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Slotted ALOHA assumes all frames consist of exactly L bits and time is divided into slots of L/R seconds; nodes are synchronized so that transmission can begin only at slot boundaries. This halves the vulnerable period compared with pure ALOHA, because a frame can collide only with frames sent in the same slot, which raises the maximum efficiency from 1/(2e) to 1/e.",
    expZh: "slotted ALOHA 假定所有帧长恰为 L 比特、时间被划分为 L/R 秒的时隙；节点保持同步，只能在时隙边界开始发送。与纯 ALOHA 相比这使易损期减半，因为一帧只可能与本时隙内发送的帧冲突，从而把最大效率从 1/(2e) 提高到 1/e。",
    tip: "slotted ALOHA 的关键：时隙同步，只在边界开始发送",
    diff: 2
  },
  {
    id: "ch6-015",
    ch: 6,
    sec: "6.4 LANs",
    type: "single",
    q: "Which statement about MAC addresses is correct?",
    qZh: "关于 MAC 地址的下列哪项说法正确？",
    opts: [
      "a MAC address is 48 bits long, is flat with no hierarchy, and is usually burned into the adapter ROM",
      "a MAC address is 32 bits long and encodes the subnet prefix like an IP address",
      "a MAC address is assigned by DNS when the host first contacts the network",
      "the broadcast MAC address is 00:00:00:00:00:00"
    ],
    optsZh: [
      "MAC 地址长 48 位，是平面的、没有层次结构，通常固化在适配器的 ROM 中",
      "MAC 地址长 32 位，像 IP 地址一样编码了子网前缀",
      "MAC 地址在主机首次入网时由 DNS 分配",
      "广播 MAC 地址是 00:00:00:00:00:00"
    ],
    ans: [0],
    exp: "A MAC (LAN) address is 48 bits: it is burned into the adapter ROM, is flat with no hierarchical structure like an IP prefix, and is used to move a frame from one adapter to another on the same link. The broadcast address is FF:FF:FF:FF:FF:FF, and DNS resolves names to IP addresses, never to MAC addresses.",
    expZh: "MAC（LAN）地址为 48 位：它固化在适配器 ROM 中，是平面的、不像 IP 前缀那样具有层次结构，用于在同一条链路上把帧从一个适配器送到另一个适配器。广播地址是 FF:FF:FF:FF:FF:FF，而 DNS 只把名字解析为 IP 地址，与 MAC 地址无关。",
    tip: "MAC：48 位、平面、烧录在网卡；广播 FF:FF:FF:FF:FF:FF",
    diff: 1
  },
  {
    id: "ch6-016",
    ch: 6,
    sec: "6.4 LANs",
    type: "single",
    q: "Host A in a LAN wants to send an IP datagram to host B in the same subnet but only knows B's IP address. How does ARP resolve this?",
    qZh: "局域网中的主机 A 要向同一子网内的主机 B 发送 IP 数据报，但只知道 B 的 IP 地址。ARP 如何完成解析？",
    opts: [
      "A broadcasts an ARP query containing B's IP address, B replies with its MAC address in a unicast ARP response, and A caches the mapping in its ARP table",
      "A sends the query to the default gateway, which returns B's MAC address from the DNS record",
      "B periodically broadcasts its IP to MAC mapping to every host in every subnet of the Internet",
      "A uses the subnet mask to compute B's MAC address arithmetically"
    ],
    optsZh: [
      "A 广播包含 B 的 IP 地址的 ARP 查询，B 用单播 ARP 响应回复自己的 MAC 地址，A 把该映射缓存到 ARP 表中",
      "A 把查询发给默认网关，由网关从 DNS 记录中返回 B 的 MAC 地址",
      "B 定期把自己的 IP 到 MAC 映射广播给 Internet 中每个子网的每台主机",
      "A 用子网掩码通过算术运算计算出 B 的 MAC 地址"
    ],
    ans: [0],
    exp: "ARP resolves an IP address to a MAC address inside the same subnet: the query is broadcast to all adapters on the LAN (destination MAC FF:FF:FF:FF:FF:FF), the node whose IP matches replies directly to the querying host, and the host stores the mapping in its ARP table with a TTL, typically about 20 minutes. ARP never consults DNS, and MAC addresses cannot be computed arithmetically.",
    expZh: "ARP 在同一子网内把 IP 地址解析为 MAC 地址：查询以广播方式发到该局域网所有适配器（目的 MAC 为 FF:FF:FF:FF:FF:FF），IP 匹配的节点直接回复查询方，主机把该映射连带 TTL（通常约 20 分钟）存入 ARP 表。ARP 不会查询 DNS，MAC 地址也无法通过算术运算得出。",
    tip: "ARP：同子网内广播查询、单播应答、缓存并带 TTL",
    diff: 2
  },
  {
    id: "ch6-017",
    ch: 6,
    sec: "6.4 LANs",
    type: "single",
    q: "What is the correct order of the fields in an Ethernet frame?",
    qZh: "以太网帧各字段的正确顺序是什么？",
    opts: [
      "preamble, destination address, source address, type, data, CRC",
      "preamble, source address, destination address, CRC, type, data",
      "destination address, preamble, type, source address, data, CRC",
      "type, preamble, destination address, source address, data, CRC"
    ],
    optsZh: [
      "前导码、目的地址、源地址、类型、数据、CRC",
      "前导码、源地址、目的地址、CRC、类型、数据",
      "目的地址、前导码、类型、源地址、数据、CRC",
      "类型、前导码、目的地址、源地址、数据、CRC"
    ],
    ans: [0],
    exp: "An Ethernet frame is: 8-byte preamble used to synchronize the receiver clocks, 6-byte destination MAC address, 6-byte source MAC address, 2-byte type field indicating the network-layer protocol, the data field carrying the IP datagram (46 to 1500 bytes), and finally the 4-byte CRC for error detection. The preamble comes first and the CRC is the trailer, so the other options are wrong.",
    expZh: "以太网帧依次为：8 字节前导码（用于接收方时钟同步）、6 字节目的 MAC 地址、6 字节源 MAC 地址、2 字节类型字段（指明网络层协议）、承载 IP 数据报的数据字段（46 至 1500 字节），最后是 4 字节 CRC 用于差错检测。前导码在最前，CRC 是尾部，故其余选项均错。",
    tip: "以太网帧：前导码→目的→源→类型→数据(46-1500)→CRC(4)",
    diff: 2
  },
  {
    id: "ch6-018",
    ch: 6,
    sec: "6.4 LANs",
    type: "single",
    q: "A switch with an empty forwarding table receives a frame from host A on port 1, and the frame is destined for host B, which is not yet in the table. What does the switch do?",
    qZh: "一台转发表为空的交换机在端口 1 收到主机 A 发来的帧，该帧的目的地是主机 B，而 B 尚未出现在表中。交换机会怎么做？",
    opts: [
      "it records the entry A to port 1, and because the destination is unknown it floods the frame out all ports except port 1",
      "it drops the frame because the destination is not in its forwarding table",
      "it records the entry A to port 1 and sends the frame only to the port where the default gateway is attached",
      "it sends the frame back out port 1 to ask host A for the location of host B"
    ],
    optsZh: [
      "记录 A 对应端口 1，由于目的地未知，把该帧从除端口 1 以外的所有端口泛洪出去",
      "因为转发表中没有该目的地而丢弃该帧",
      "记录 A 对应端口 1，并只把帧发往默认网关所在的端口",
      "把帧从端口 1 发回去，向主机 A 询问主机 B 的位置"
    ],
    ans: [0],
    exp: "A switch is self-learning: it records the source address of every incoming frame together with the port on which it arrived, so here it adds A to port 1. Since the destination B is not in the table, the switch floods the frame on all interfaces except the one it arrived on; when B replies, its own source address is learned and subsequent frames to B are forwarded only to that port.",
    expZh: "交换机具有自学习能力：它把每个到来帧的源地址与到达端口一起记录，因此此处记下 A 对应端口 1。由于表中没有目的地址 B，交换机把该帧从除入端口以外的所有接口泛洪出去；当 B 回复时，其源地址被学到，之后发往 B 的帧只转发到该端口。",
    tip: "自学习：记源地址；目的未知则泛洪（不含入端口）",
    diff: 3
  },
  {
    id: "ch6-019",
    ch: 6,
    sec: "6.4 LANs",
    type: "multi",
    q: "Which statements about link-layer switches are correct? (choose all that apply)",
    qZh: "关于链路层交换机（link-layer switch）的下列哪些说法正确？（多选）",
    opts: [
      "a switch is transparent: hosts do not address frames to the switch and are unaware of its presence",
      "a switch is plug-and-play: it builds its forwarding table by self-learning, with no configuration needed",
      "each switch port is its own collision domain when the port is in full duplex",
      "a switch must be assigned an IP address before it can forward frames"
    ],
    optsZh: [
      "交换机是透明的：主机不会把帧寻址到交换机，也不知道它的存在",
      "交换机即插即用：通过自学习建立转发表，无需配置",
      "当端口工作在全双工模式时，每个交换机端口各自构成一个冲突域",
      "交换机必须先分配 IP 地址才能转发帧"
    ],
    ans: [0, 1, 2],
    exp: "Switches are transparent (hosts address frames only to other hosts, using MAC addresses), plug-and-play (the forwarding table is learned from source addresses and entries are aged out when they are not refreshed), and they isolate collision domains so each port is a separate collision domain. Forwarding is done with MAC addresses at layer 2, so no IP address is required for the switching function itself.",
    expZh: "交换机是透明的（主机只按 MAC 地址把帧寻址到其他主机，并不知道交换机存在），即插即用（转发表从源地址学习而来，长期未被刷新的表项会被老化删除），并且隔离冲突域，使每个端口成为独立冲突域。转发在二层依靠 MAC 地址完成，因此转发功能本身不需要 IP 地址。",
    tip: "交换机：透明 + 自学习即插即用 + 每端口一个冲突域",
    diff: 3
  },
  {
    id: "ch6-020",
    ch: 6,
    sec: "6.4 LANs",
    type: "single",
    q: "What is the main purpose of VLANs, and what does a trunk port do?",
    qZh: "VLAN 的主要目的是什么？trunk port（干道端口）起什么作用？",
    opts: [
      "VLANs let one physical switch be partitioned into several isolated logical LANs, and a trunk port carries frames of multiple VLANs between switches using the 802.1Q tag",
      "VLANs increase the bit rate of a switch port, and a trunk port aggregates several physical links into one",
      "VLANs replace IP subnets, and a trunk port translates MAC addresses into IP addresses",
      "VLANs encrypt all frames on a LAN, and a trunk port holds the encryption keys"
    ],
    optsZh: [
      "VLAN 让一台物理交换机被划分为多个相互隔离的逻辑局域网，trunk port 用 802.1Q 标记在多台交换机之间承载多个 VLAN 的帧",
      "VLAN 提高交换机端口的比特率，trunk port 把多条物理链路聚合成一条",
      "VLAN 取代 IP 子网，trunk port 把 MAC 地址翻译成 IP 地址",
      "VLAN 对局域网中所有帧加密，trunk port 保存加密密钥"
    ],
    ans: [0],
    exp: "A VLAN-capable switch can be configured so that its ports belong to different virtual LANs: frames from one VLAN are not forwarded to ports of another VLAN, which gives traffic isolation, a separate broadcast domain per VLAN, and easier management without buying extra switches. When VLANs span several switches, a trunk port carries frames of many VLANs and uses the 802.1Q tag in the frame header to identify the VLAN of each frame.",
    expZh: "支持 VLAN 的交换机可以把各端口划分到不同的虚拟局域网：某个 VLAN 的帧不会被转发到另一 VLAN 的端口，从而实现流量隔离、每个 VLAN 独立广播域，并在不额外购置交换机的情况下简化管理。当 VLAN 跨越多台交换机时，trunk port 承载多个 VLAN 的帧，并利用帧首部的 802.1Q 标记识别每个帧所属的 VLAN。",
    tip: "VLAN = 一台交换机切成多个隔离逻辑网；trunk 用 802.1Q 标记跨交换机",
    diff: 2
  },
  {
    id: "ch6-021",
    ch: 6,
    sec: "6.4 LANs",
    type: "tf",
    q: "A link-layer switch builds its forwarding table by self-learning from the source addresses of the frames it receives, not by running a routing protocol.",
    qZh: "链路层交换机通过从收到的帧的源地址进行自学习来建立转发表，而不是通过运行路由协议。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "The switch learns: when a frame arrives on a port, the switch records the frame's source MAC address together with that port, and it deletes an entry if no frame from that address arrives for some time. It therefore needs neither configuration nor a routing protocol; routers, by contrast, compute their tables with routing protocols such as OSPF or BGP.",
    expZh: "交换机会学习：当某个端口收到帧时，它把该帧的源 MAC 地址与该端口一起记录，若某地址在一段时间内没有帧到达则删除对应表项。因此它既不需要配置，也不需要路由协议；相比之下，路由器要用 OSPF、BGP 等路由协议计算自己的表。",
    tip: "交换机自学习建表；路由器靠路由协议建表",
    diff: 2
  },
  {
    id: "ch6-022",
    ch: 6,
    sec: "6.5 link virtualization: MPLS",
    type: "single",
    q: "How does MPLS forward a packet at a label-switch router?",
    qZh: "在 label-switch router（标签交换路由器）上，MPLS 如何转发分组？",
    opts: [
      "a fixed-length label is inserted between the link-layer header and the IP header, and the router forwards using the label value rather than the destination IP address",
      "the IP header is replaced by an MPLS header, so the destination address is lost",
      "the router uses only the destination MAC address of the frame, exactly like a normal switch",
      "the router always forwards according to the destination IP address and ignores any label"
    ],
    optsZh: [
      "在链路层首部与 IP 首部之间插入定长标签，路由器依据标签值而不是目的 IP 地址转发",
      "用 MPLS 首部取代 IP 首部，因此目的地址会丢失",
      "路由器像普通交换机一样仅使用帧的目的 MAC 地址转发",
      "路由器总是按目的 IP 地址转发，忽略任何标签"
    ],
    ans: [0],
    exp: "An MPLS-capable router inserts a fixed-length label between the link-layer frame header and the IP datagram header. A label-switch router then looks up the label in its MPLS forwarding table and sends the packet out the corresponding interface with a possibly new label, which is much cheaper than a longest prefix match on the IP address. The IP header is still present and is not discarded.",
    expZh: "支持 MPLS 的路由器在链路层帧首部与 IP 数据报首部之间插入定长标签。标签交换路由器随后用该标签查 MPLS 转发表，把分组从相应接口送出并可能改写为新标签，这比对 IP 地址做最长前缀匹配便宜得多。IP 首部依然保留，并没有被丢弃。",
    tip: "MPLS：标签插在二层与 IP 之间，按标签查表转发",
    diff: 2
  },
  {
    id: "ch6-023",
    ch: 6,
    sec: "6.5 link virtualization: MPLS",
    type: "tf",
    q: "MPLS can be used for traffic engineering because forwarding decisions may be based on the label rather than on the destination IP address alone.",
    qZh: "MPLS 可用于流量工程（traffic engineering），因为转发决策可以基于标签，而不只是基于目的 IP 地址。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Because a label-switch router forwards on the label, paths need not follow the shortest path that IP routing would choose: an ISP can establish explicit label-switched paths and steer different flows over different links to balance load and avoid congestion. This ability to override destination-based routing is the essence of MPLS traffic engineering.",
    expZh: "由于标签交换路由器按标签转发，路径不必遵循 IP 路由所选出的最短路径：ISP 可以建立显式的标签交换路径，把不同流量引导到不同链路上，从而均衡负载、规避拥塞。这种可以摆脱基于目的地址路由的能力，正是 MPLS 流量工程的本质。",
    tip: "MPLS 按标签转发 → 可规划显式路径，做流量工程",
    diff: 2
  },
  {
    id: "ch6-024",
    ch: 6,
    sec: "6.6 data center networking",
    type: "single",
    q: "In a typical data center network, what is the role of a top-of-rack (TOR) switch and of a load balancer?",
    qZh: "在典型的数据中心网络中，top-of-rack（TOR，机架顶部交换机）与 load balancer（负载均衡器）分别起什么作用？",
    opts: [
      "the TOR switch connects the hosts in one rack to the rest of the data center, while the load balancer distributes external requests across a set of servers",
      "the TOR switch assigns IP addresses with DHCP, while the load balancer resolves domain names",
      "the TOR switch encrypts all traffic inside the data center, while the load balancer stores the web pages",
      "the TOR switch connects the data center to the Internet, while the load balancer provides the power supply"
    ],
    optsZh: [
      "TOR 交换机把一个机架内的主机连接到数据中心其余部分，负载均衡器把外部请求分摊到一组服务器上",
      "TOR 交换机用 DHCP 分配 IP 地址，负载均衡器负责解析域名",
      "TOR 交换机对数据中心内的所有流量加密，负载均衡器存储网页",
      "TOR 交换机把数据中心连到 Internet，负载均衡器提供供电"
    ],
    ans: [0],
    exp: "Data centers are built hierarchically: hosts sit in racks, each rack has a top-of-rack switch, and TOR switches connect upward to tier-2 and tier-1 switches and border routers. A load balancer sits in front of the servers, receives external requests and spreads them across the servers, so that a service can be replicated for scale and availability.",
    expZh: "数据中心按层次构建：主机放在机架中，每个机架有一台 TOR 交换机，TOR 向上连接到二层、一层交换机以及边界路由器。负载均衡器位于服务器之前，接收外部请求并分摊到各服务器，使服务可以通过复制来获得规模与可用性。",
    tip: "数据中心：TOR → tier-2/tier-1 → border router；负载均衡器分摊请求",
    diff: 2
  },
  {
    id: "ch6-025",
    ch: 6,
    sec: "6.6 data center networking",
    type: "multi",
    q: "Which statements about data center networking are correct? (choose all that apply)",
    qZh: "关于数据中心网络的下列哪些说法正确？（多选）",
    opts: [
      "services are often replicated on many hosts behind a load balancer for scale and reliability",
      "a hierarchical design with racks, TOR switches and higher-tier switches is common in data centers",
      "multi-path routing such as equal cost multi-path can be used to utilize the rich interconnect bandwidth",
      "data center networks always use a single switch so that no routing protocol is needed"
    ],
    optsZh: [
      "服务通常复制到负载均衡器后方的多台主机上，以获得规模与可靠性",
      "机架、TOR 交换机与更高层交换机组成的分层设计在数据中心中很常见",
      "可以采用等价多路径（equal cost multi-path）等多路径路由来利用丰富的互联带宽",
      "数据中心网络总是只使用一台交换机，因此不需要任何路由协议"
    ],
    ans: [0, 1, 2],
    exp: "Modern data centers replicate services across many servers behind a load balancer, interconnect racks with TOR switches in a hierarchy (often with redundant tier-2 and tier-1 switches), and exploit the resulting multiple paths with techniques such as equal cost multi-path routing. A large data center obviously contains many switches, so option 4 is false.",
    expZh: "现代数据中心把服务复制到负载均衡器后方的众多服务器上，用 TOR 交换机构成分层结构互联各机架（二层、一层交换机常有冗余），并借助等价多路径路由等技术利用由此产生的多条路径。大型数据中心显然包含许多交换机，因此第四个选项错误。",
    tip: "数据中心：服务复制 + 负载均衡 + 分层 + 多路径（ECMP）",
    diff: 2
  },
  {
    id: "ch6-026",
    ch: 6,
    sec: "6.7 a day in the life of a web request",
    type: "single",
    q: "A student's laptop is switched on with no IP address and wants to fetch a web page. In which order are the protocols used?",
    qZh: "某学生的笔记本电脑刚开机、尚无 IP 地址，要访问一个网页。所用协议的正确顺序是什么？",
    opts: [
      "DHCP, then ARP, then DNS, then the TCP three-way handshake, then HTTP",
      "DNS, then DHCP, then HTTP, then ARP, then the TCP three-way handshake",
      "ARP, then HTTP, then DNS, then DHCP, then the TCP three-way handshake",
      "the TCP three-way handshake, then DHCP, then DNS, then ARP, then HTTP"
    ],
    optsZh: [
      "DHCP，然后 ARP，然后 DNS，然后 TCP 三次握手，然后 HTTP",
      "DNS，然后 DHCP，然后 HTTP，然后 ARP，然后 TCP 三次握手",
      "ARP，然后 HTTP，然后 DNS，然后 DHCP，然后 TCP 三次握手",
      "TCP 三次握手，然后 DHCP，然后 DNS，然后 ARP，然后 HTTP"
    ],
    ans: [0],
    exp: "The laptop first needs its own configuration, so it runs DHCP (DHCP request encapsulated in UDP, IP and Ethernet, broadcast) to learn its IP address, subnet mask, default gateway and local DNS server. It then needs the gateway's MAC address to send the DNS query, so it uses ARP for the default gateway; the DNS query then resolves the server name. Next TCP establishes a connection with the three-way handshake, and only then is the HTTP GET sent.",
    expZh: "笔记本首先需要自身配置，于是运行 DHCP（DHCP 请求封装在 UDP、IP 与以太网帧中，以广播方式发送），获得自己的 IP 地址、子网掩码、默认网关与本地 DNS 服务器。随后它需要网关的 MAC 地址才能发出 DNS 查询，故用 ARP 解析默认网关；接着 DNS 查询解析出服务器名对应的地址。之后 TCP 通过三次握手建立连接，最后才发送 HTTP GET。",
    tip: "经典顺序：DHCP → ARP(网关) → DNS → TCP 三次握手 → HTTP",
    diff: 3
  },
  {
    id: "ch6-027",
    ch: 6,
    sec: "6.7 a day in the life of a web request",
    type: "single",
    q: "Which four pieces of information does a DHCP client obtain from a DHCP server?",
    qZh: "DHCP 客户端从 DHCP 服务器获得哪四项信息？",
    opts: [
      "its own IP address, the subnet mask, the address of the default gateway router, and the address of the local DNS server",
      "its own MAC address, the IP address of the switch, the port number of the web server, and the CRC polynomial",
      "the IP address of the web server, its AS number, the BGP AS-PATH, and the VLAN identifier",
      "the SSID, the WPA key, the ARP table, and the routing protocol to run"
    ],
    optsZh: [
      "自身的 IP 地址、子网掩码、默认网关路由器地址、本地 DNS 服务器地址",
      "自身的 MAC 地址、交换机的 IP 地址、Web 服务器的端口号、CRC 生成多项式",
      "Web 服务器的 IP 地址、其 AS 号、BGP 的 AS-PATH、VLAN 标识",
      "SSID、WPA 密钥、ARP 表、要运行的路由协议"
    ],
    ans: [0],
    exp: "In the DHCP scenario of the slides, the client receives its own IP address, the address of the first-hop router (default gateway), the address of the local DNS server, and the network mask (with the prefix length identifying the subnet). The MAC address is already burned into the adapter, and DNS names, BGP attributes and VLAN identifiers are not handed out by DHCP.",
    expZh: "在课件的 DHCP 场景中，客户端获得自己的 IP 地址、第一跳路由器（默认网关）地址、本地 DNS 服务器地址以及网络掩码（由前缀长度确定所在子网）。MAC 地址本来就固化在适配器中，而 DNS 名称、BGP 属性与 VLAN 标识都不是 DHCP 分发的。",
    tip: "DHCP 四件套：本机 IP、掩码、默认网关、DNS 服务器",
    diff: 2
  },
  {
    id: "ch6-028",
    ch: 6,
    sec: "6.7 a day in the life of a web request",
    type: "single",
    q: "After obtaining the web server's IP address from DNS, the client must send the IP datagram off the subnet. Which MAC address does it put in the frame, and how does it obtain it?",
    qZh: "从 DNS 获得 Web 服务器的 IP 地址后，客户端需要把 IP 数据报发到子网之外。它在帧中填入哪个 MAC 地址？又如何获得该地址？",
    opts: [
      "the MAC address of the default gateway router, obtained by an ARP query for the gateway's IP address",
      "the MAC address of the web server, obtained by broadcasting an ARP query to the whole Internet",
      "the MAC address of the DNS server, obtained from the DHCP reply message",
      "the broadcast MAC address FF:FF:FF:FF:FF:FF, so that any router may forward the frame"
    ],
    optsZh: [
      "默认网关路由器的 MAC 地址，通过对网关 IP 地址发起 ARP 查询获得",
      "Web 服务器的 MAC 地址，通过向整个 Internet 广播 ARP 查询获得",
      "DNS 服务器的 MAC 地址，从 DHCP 应答报文中获得",
      "广播 MAC 地址 FF:FF:FF:FF:FF:FF，以便任意路由器都能转发该帧"
    ],
    ans: [0],
    exp: "The destination IP address is the web server, which lies outside the client's subnet, so the frame must be sent to the first-hop router: the client therefore uses ARP to resolve the default gateway's IP address into its MAC address and puts that MAC address in the destination field of the frame, while the IP datagram still carries the server's IP address. ARP works only inside one subnet, so a server's MAC address is never resolved across the Internet.",
    expZh: "目的 IP 地址是 Web 服务器，而它在客户端所在子网之外，因此帧必须发给第一跳路由器：客户端用 ARP 把默认网关的 IP 地址解析为其 MAC 地址，并填入帧的目的字段，而 IP 数据报中承载的仍是服务器的 IP 地址。ARP 只在一个子网内有效，绝不会跨 Internet 解析服务器的 MAC 地址。",
    tip: "跨子网：帧的目的 MAC 是网关的 MAC（ARP 网关），IP 目的仍是服务器",
    diff: 2
  },
  {
    id: "ch6-029",
    ch: 6,
    sec: "6.7 a day in the life of a web request",
    type: "tf",
    q: "The HTTP GET message is sent only after the TCP three-way handshake with the web server has completed.",
    qZh: "只有在与 Web 服务器的 TCP 三次握手完成之后，才会发送 HTTP GET 报文。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "TCP is connection oriented: the client sends a SYN segment, the server answers with SYNACK, and the client replies with ACK carrying the HTTP request. HTTP therefore cannot send the GET before the handshake completes, because the connection is not established until that third segment has been sent.",
    expZh: "TCP 是面向连接的：客户端发送 SYN 报文段，服务器回以 SYNACK，客户端再回以携带 HTTP 请求的 ACK。因此 HTTP 无法在握手完成之前发送 GET，因为在第三个报文段被发出前连接尚未建立。",
    tip: "TCP 三次握手完成后才发 HTTP 请求（GET 可搭载在第三个 ACK 中）",
    diff: 2
  },
  {
    id: "ch6-030",
    ch: 6,
    sec: "6.7 a day in the life of a web request",
    type: "multi",
    q: "In the 'day in the life of a web request' scenario, which statements are correct? (choose all that apply)",
    qZh: "在＂一次 Web 请求的完整过程＂场景中，下列哪些说法正确？（多选）",
    opts: [
      "the DHCP request is broadcast so that any DHCP server on the subnet may answer",
      "the ARP query is broadcast within the local subnet and the reply is unicast",
      "the DNS query is carried in a UDP segment addressed to port 53 of the DNS server",
      "the client needs the web server's MAC address, which it obtains with ARP across the Internet"
    ],
    optsZh: [
      "DHCP 请求以广播方式发送，使子网内任一 DHCP 服务器都可以应答",
      "ARP 查询在本子网内广播，而应答以单播方式返回",
      "DNS 查询承载在发往 DNS 服务器 53 端口的 UDP 报文段中",
      "客户端需要 Web 服务器的 MAC 地址，并跨 Internet 用 ARP 获得该地址"
    ],
    ans: [0, 1, 2],
    exp: "The scenario chains these protocols: the DHCP request is broadcast because the client has no address yet and does not know the server; the ARP query is broadcast on the local link with a unicast reply; DNS uses UDP with well-known port 53 to resolve the server name; and the datagram leaves the subnet with the gateway's MAC address because ARP cannot cross a router, so option 4 is false.",
    expZh: "该场景把这些协议串起来：DHCP 请求以广播发送，因为客户端此时还没有地址、也不知道服务器在哪里；ARP 查询在本地链路上广播并以单播应答；DNS 使用 UDP 的知名端口 53 解析服务器名；数据报以网关的 MAC 地址离开子网，因为 ARP 无法穿过路由器，故第四个选项错误。",
    tip: "全链条：DHCP 广播 → ARP 本地广播 → DNS(UDP 53) → TCP → HTTP",
    diff: 3
  }
]);
