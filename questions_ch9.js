window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: 'ch9-001',
    ch: 9,
    sec: '9.1',
    type: 'single',
    q: 'Why does a streaming client buffer received frames and delay playout instead of playing each frame the moment it arrives?',
    qZh: '流式播放的客户端为什么要把收到的帧缓存起来、延迟播放，而不是一到达就立即播放？',
    opts: [
      'Because variable network delay would otherwise leave gaps in playback',
      'Because the server always sends frames slower than the playout rate',
      'Because HTTP cannot carry video data',
      'Because video frames must be decoded in reverse order'
    ],
    optsZh: [
      '因为网络时延抖动（jitter）会在播放时造成画面中断',
      '因为服务器发送帧的速率总是低于播放速率',
      '因为 HTTP 无法承载视频数据',
      '因为视频帧必须逆序解码'
    ],
    ans: [0],
    exp: 'The continuous playout constraint requires the client to render frame n exactly Delta after frame n-1; if delay jitter D(i) varies, a frame may arrive later than its playout time, so the client buffers and starts playback after an initial delay.',
    expZh: '连续播放约束要求客户端每隔固定 Delta 渲染下一帧；若时延抖动 D(i) 变化，帧可能晚于播放时刻到达，因此要缓冲并设初始播放延迟。',
    tip: '缓冲 + 初始延迟用来吸收 jitter',
    diff: 1
  },
  {
    id: 'ch9-002',
    ch: 9,
    sec: '9.1',
    type: 'single',
    q: 'What is the trade-off when a client chooses the initial playout delay?',
    qZh: '客户端选择初始播放延迟（initial playout delay）时面临的权衡是什么？',
    opts: [
      'A large initial delay tolerates more jitter but postpones the start of playback',
      'A large initial delay reduces the bandwidth needed from the server',
      'A small initial delay removes the need for any client buffer',
      'A small initial delay guarantees every frame meets its playout deadline'
    ],
    optsZh: [
      '初始延迟越大越能容忍抖动，但开始播放的时间被推后',
      '初始延迟越大，需要的服务器带宽越少',
      '初始延迟越小，就不需要客户端缓冲区',
      '初始延迟越小，就能保证每帧都赶上播放期限'
    ],
    ans: [0],
    exp: 'With a buffer holding q seconds of video, playout starts at d(0) + q, so a larger q absorbs larger jitter but adds startup latency; a smaller q starts faster and risks missed deadlines.',
    expZh: '缓存 q 秒视频意味着播放从 d(0)+q 开始：q 越大越能吸收抖动但启动更慢，q 越小启动快但易错过播放期限。',
    tip: 'q 越大越抗抖动，启动越慢',
    diff: 2
  },
  {
    id: 'ch9-003',
    ch: 9,
    sec: '9.1',
    type: 'tf',
    q: 'Video compression exploits both spatial redundancy within a frame and temporal redundancy between successive frames.',
    qZh: '视频压缩同时利用帧内空间冗余（spatial redundancy）与相邻帧之间的时间冗余（temporal redundancy）。',
    opts: ['True', 'False'],
    optsZh: ['正确', '错误'],
    ans: [0],
    exp: 'Spatial coding sends one frame as a still image, for example a 352x240 luminance array plus two 176x120 chrominance arrays, while temporal coding sends motion vectors and differences instead of repeating a frame 30 times per second.',
    expZh: '空间编码把一帧当静态图像（如 352×240 亮度 + 两块 176×120 色度），时间编码用运动矢量与差分代替每秒 30 次的整帧重发。',
    tip: '帧内空间冗余 + 帧间时间冗余',
    diff: 2
  },
  {
    id: 'ch9-004',
    ch: 9,
    sec: '9.1',
    type: 'single',
    q: 'How does constant bit rate encoding differ from variable bit rate encoding?',
    qZh: '恒定比特率编码与可变比特率编码有何区别？',
    opts: [
      'CBR encodes at a fixed rate regardless of scene content, while VBR varies the rate with the amount of spatial and temporal redundancy',
      'CBR is used only for audio and VBR only for video',
      'CBR produces better quality on complex scenes because it always uses the maximum rate',
      'VBR needs a CBR stream as a base layer and cannot be decoded alone'
    ],
    optsZh: [
      'CBR 不论画面内容都以固定速率编码，VBR 则按冗余量多少改变速率',
      'CBR 只用于音频，VBR 只用于视频',
      'CBR 对复杂画面画质更好，因为它总用最大速率',
      'VBR 必须以 CBR 码流作基础层，不能单独解码'
    ],
    ans: [0],
    exp: 'With CBR the encoder emits a fixed number of bits each interval, so simple scenes waste bits; VBR spends more bits on complex scenes and fewer on simple ones, giving steadier quality at a fluctuating rate.',
    expZh: 'CBR 每个时间间隔输出固定比特数，简单画面会浪费比特；VBR 在复杂画面多给比特、简单画面少给，以波动的速率换取更稳定的画质。',
    tip: 'CBR 固定速率，VBR 速率随画面变化',
    diff: 1
  },
  {
    id: 'ch9-005',
    ch: 9,
    sec: '9.2',
    type: 'single',
    q: 'In DASH, what role does the manifest file play?',
    qZh: '在 DASH 中，manifest 文件起什么作用？',
    opts: [
      'It lists the alternative versions of the video, each with its own bitrate and URL, so the client can choose per chunk',
      'It stores the video frames in a single fixed-bitrate file',
      'It carries the RTCP receiver reports back to the server',
      'It performs call admission control for the video session'
    ],
    optsZh: [
      '它列出视频的多个版本及其码率与 URL，供客户端按块选择',
      '它把视频帧保存为单一固定码率文件',
      '它把 RTCP 接收方报告回送给服务器',
      '它为视频会话执行呼叫接纳控制'
    ],
    ans: [0],
    exp: 'The manifest advertises several versions at, for example, 300 kbps and 1 Mbps; the client requests chunks of a few seconds and switches to a lower version when its measured bandwidth drops.',
    expZh: 'manifest 公布多个版本（如 300 kbps 与 1 Mbps），客户端按几秒一块请求，带宽下降时切换到低码率版本。',
    tip: 'manifest 驱动自适应',
    diff: 2
  },
  {
    id: 'ch9-006',
    ch: 9,
    sec: '9.2',
    type: 'single',
    q: 'Which CDN deployment philosophy places many small clusters deep inside ISP access networks?',
    qZh: '哪一种 CDN 部署思路是把许多小集群深入部署到 ISP 的接入网内部？',
    opts: [
      'Enter deep',
      'Bring home',
      'Progressive download',
      'Client-side prefetching'
    ],
    optsZh: [
      'Enter deep（深入接入网部署）',
      'Bring home（就近部署到 IXP 附近）',
      '渐进式下载（progressive download）',
      '客户端预取'
    ],
    ans: [0],
    exp: 'Enter deep scatters clusters inside many access ISPs to shorten the path to users, at the cost of many sites to maintain; bring home uses fewer, larger clusters near IXPs and peering points.',
    expZh: 'enter deep 把集群放进多个 ISP 接入网以缩短用户路径，站点多难维护；bring home 在 IXP 附近用更少更大的集群。',
    tip: '深部署 vs 就近部署',
    diff: 2
  },
  {
    id: 'ch9-007',
    ch: 9,
    sec: '9.2',
    type: 'tf',
    q: 'The total end-to-end delay of a streamed frame is the network delay it suffers plus the time it spends waiting in the client buffer.',
    qZh: '一个流式播放帧的端到端总时延等于它在网络中经历的时延加上它在客户端缓冲区中等待的时间。',
    opts: ['True', 'False'],
    optsZh: ['正确', '错误'],
    ans: [0],
    exp: 'If a frame suffers network delay d and then waits shortfall seconds in the buffer, the user-visible delay is d plus that waiting time, so buffering trades added delay for smooth playback.',
    expZh: '若某帧经历网络时延 d，又在缓冲区等待若干秒，则用户可见延迟为 d 加上该等待时间，缓冲就是用额外时延换平滑播放。',
    tip: '端到端时延 = 网络时延 + 缓冲等待',
    diff: 1
  },
  {
    id: 'ch9-008',
    ch: 9,
    sec: '9.2',
    type: 'multi',
    q: 'Which statements about DASH and CDNs are correct? (Choose all that apply)',
    qZh: '关于 DASH 与 CDN，下列哪些说法正确？（多选）',
    opts: [
      'Enter deep places many small clusters inside ISP access networks to keep the path to users short',
      'Bring home deploys a smaller number of larger clusters near IXPs and peering points',
      'A DASH client measures its available bandwidth and switches to a lower bitrate chunk when the rate drops',
      'A DASH manifest lists the available versions and their bitrates',
      'DASH requires the client to pick one bitrate and keep it for the whole video'
    ],
    optsZh: [
      'enter deep 在 ISP 接入网内部署许多小集群，让到用户的路径更短',
      'bring home 在 IXP 与对等互联点附近部署数量更少、规模更大的集群',
      'DASH 客户端测量可用带宽，速率下降时切换到低码率的分块',
      'DASH 的 manifest 列出可用版本及其码率',
      'DASH 要求客户端选定一个码率并在整个视频中保持不变'
    ],
    ans: [0, 1, 2, 3],
    exp: 'DASH is client-driven: the manifest lists versions, for example at 300 kbps and 1 Mbps, and the client adapts per chunk, so a fixed bitrate contradicts the whole design.',
    expZh: 'DASH 由客户端主导：manifest 列出如 300 kbps、1 Mbps 等版本，客户端逐块自适应，固定码率与设计初衷矛盾。',
    tip: 'DASH 逐块自适应，不是固定码率',
    diff: 3
  },
  {
    id: 'ch9-009',
    ch: 9,
    sec: '9.3',
    type: 'single',
    q: 'How does adaptive playout delay differ from fixed playout delay for VoIP?',
    qZh: '在 VoIP 中，自适应播放延迟与固定播放延迟有何区别？',
    opts: [
      'Adaptive delay recomputes the delay at the start of each talkspurt and stays fixed within the talkspurt',
      'Adaptive delay keeps one delay for the whole call and never adjusts',
      'Adaptive delay drops every packet whose delay exceeds the average',
      'Adaptive delay removes the need for a sequence number in RTP'
    ],
    optsZh: [
      '自适应在每个 talkspurt 开始时重算延迟，并在该 talkspurt 内保持不变',
      '自适应在整通话中固定一个延迟，从不调整',
      '自适应丢弃所有时延超过平均值的分组',
      '自适应使 RTP 不再需要序号字段'
    ],
    ans: [0],
    exp: 'Per talkspurt adaptation is practical because lengthening the delay mid-talkspurt would insert an audible gap; the delay is recomputed when a new talkspurt begins, for example from the observed d(i) values.',
    expZh: '中途加长延迟会产生可听空隙，故只在新 talkspurt 开始时依据观测的 d(i) 重算延迟。',
    tip: '自适应按 talkspurt 重算',
    diff: 1
  },
  {
    id: 'ch9-010',
    ch: 9,
    sec: '9.3',
    type: 'single',
    q: 'Packets i and i+1 are sent 20 ms apart but arrive at the receiver 35 ms apart. What is the jitter of this pair?',
    qZh: '分组 i 与 i+1 的发送间隔为 20 ms，而在接收端的到达间隔为 35 ms。这一对分组的抖动是多少？',
    opts: ['15 ms', '35 ms', '20 ms', '55 ms'],
    optsZh: ['15 ms', '35 ms', '20 ms', '55 ms'],
    ans: [0],
    exp: 'Jitter is the difference between the arrival spacing and the sending spacing: |35 - 20| = 15 ms, so the second packet was delayed 15 ms more than the first.',
    expZh: '抖动等于到达间隔与发送间隔之差的绝对值：|35-20| = 15 ms，即第二个分组比第一个多延迟了 15 ms。',
    tip: '抖动等于到达间隔与发送间隔之差',
    diff: 3
  },
  {
    id: 'ch9-011',
    ch: 9,
    sec: '9.3',
    type: 'multi',
    q: 'Which statements about FEC and interleaving are correct? (Choose all that apply)',
    qZh: '关于 FEC 与交织，下列哪些说法正确？（多选）',
    opts: [
      'Simple FEC sends a redundant encoded version of the previous packet, which costs extra bandwidth',
      'Piggybacking a lower-quality stream lets the receiver rebuild a lost packet from the next one',
      'Interleaving spreads the audio units of consecutive packets over time so one loss does not destroy the stream',
      'Interleaving adds parity bits to every packet so losses can be corrected in place',
      'Interleaving removes jitter without any added delay'
    ],
    optsZh: [
      '简单 FEC 发送前一个分组的冗余编码副本，会额外占用带宽',
      '附带低质量流（piggyback）让接收方能用后一个分组重建丢失的分组',
      '交织把相邻分组的话音单元在时间上打散，使单次丢包不毁掉整段音频',
      '交织给每个分组加上校验位，从而就地纠错',
      '交织可以在不增加任何延迟的情况下消除抖动'
    ],
    ans: [0, 1, 2],
    exp: 'FEC buys loss tolerance with bandwidth: sending a redundant copy adds 100 percent overhead when one extra packet per original is sent, and interleaving buys loss tolerance with delay instead of bits.',
    expZh: 'FEC 用带宽换抗丢包：每个原分组多发一个冗余分组意味着 100% 开销；交织则用延迟而非比特来换抗丢包能力。',
    tip: 'FEC 多花带宽，交织多花延迟',
    diff: 2
  },
  {
    id: 'ch9-012',
    ch: 9,
    sec: '9.3',
    type: 'tf',
    q: 'Interleaving increases the delay of the stream, because the audio units of several packets are spread out over time.',
    qZh: '交织会增加流的延迟，因为若干个分组的话音单元被在时间上打散重排。',
    opts: ['True', 'False'],
    optsZh: ['正确', '错误'],
    ans: [0],
    exp: 'Interleaving rearranges the 20 ms units of each packet so a single loss damages only small pieces, but the receiver must wait for the spreading window, for example 4 packets times 5 ms equals 20 ms.',
    expZh: '交织重排每个分组内的话音单元，使单次丢包只毁小片段，但需等整个打散窗口，如 4×5 ms = 20 ms。',
    tip: '交织用延迟换抗丢包，不增加比特',
    diff: 2
  },
  {
    id: 'ch9-013',
    ch: 9,
    sec: '9.3',
    type: 'single',
    q: 'How does Skype usually handle a call when a direct UDP path between the two peers cannot be established?',
    qZh: '当两个对端之间无法建立直接的 UDP 通路时，Skype 通常如何处理通话？',
    opts: [
      'It relays the media through a supernode that both peers can reach',
      'It abandons the call because RTP cannot traverse NATs',
      'It switches to RTCP to carry the audio samples',
      'It falls back to the SIP proxy to carry the voice stream'
    ],
    optsZh: [
      '通过双方都能到达的 supernode 中继媒体流',
      '直接放弃通话，因为 RTP 无法穿越 NAT',
      '改用 RTCP 承载音频采样',
      '退回由 SIP 代理承载语音流'
    ],
    ans: [0],
    exp: 'Skype uses supernodes as relays when direct connectivity fails, preferring UDP for media and falling back to TCP when UDP is blocked, with proprietary FEC to hide loss.',
    expZh: 'Skype 在直连失败时用 supernode 做中继，媒体优先走 UDP、UDP 被封时退回 TCP，并用专有 FEC 掩盖丢包。',
    tip: 'supernode 中继转发',
    diff: 2
  },
  {
    id: 'ch9-014',
    ch: 9,
    sec: '9.4',
    type: 'single',
    q: 'Which set of fields belongs to the RTP header?',
    qZh: '下列哪一组字段属于 RTP 头部？',
    opts: [
      'Payload type, sequence number, timestamp and synchronization source identifier',
      'Source port, destination port, checksum and urgent pointer',
      'Pre-master secret, master secret and cipher suite',
      'INVITE, ACK and BYE'
    ],
    optsZh: [
      '载荷类型、序号、时间戳与同步源标识（SSRC）',
      '源端口、目的端口、校验和与紧急指针',
      'pre-master secret、master secret 与加密套件',
      'INVITE、ACK 与 BYE'
    ],
    ans: [0],
    exp: 'The RTP header carries the payload type, a sequence number for loss detection, a timestamp for playout timing and the SSRC identifying the source, while ports and checksums belong to UDP.',
    expZh: 'RTP 头部含载荷类型、用于检测丢包的序号、用于播放定时的时间戳以及标识源的 SSRC；端口与校验和属于 UDP。',
    tip: 'RTP 头：类型/序号/时间戳/SSRC',
    diff: 1
  },
  {
    id: 'ch9-015',
    ch: 9,
    sec: '9.4',
    type: 'single',
    q: 'What is the purpose of RTCP?',
    qZh: 'RTCP 的作用是什么？',
    opts: [
      'It exchanges sender and receiver reports so participants learn loss rates and delay but it does not carry media',
      'It carries the audio and video samples instead of RTP',
      'It reserves bandwidth along the path before the call starts',
      'It translates between SIP addresses and IP addresses'
    ],
    optsZh: [
      '交换发送方与接收方报告，让参与者获知丢包率与时延，但它不承载媒体',
      '代替 RTP 承载音视频采样',
      '通话开始前在路径上预留带宽',
      '在 SIP 地址与 IP 地址之间做转换'
    ],
    ans: [0],
    exp: 'RTCP is the control companion of RTP: sender reports give the packets and bytes sent and receiver reports give loss rate and interarrival jitter, for example 5 percent loss, which the sender can use to adapt.',
    expZh: 'RTCP 是 RTP 的控制伙伴：发送方报告给出已发分组与字节数，接收方报告给出丢包率与到达间隔抖动，例如 5% 丢包，发送方可据此调整。',
    tip: 'RTCP 反馈 QoS，不传媒体',
    diff: 1
  },
  {
    id: 'ch9-016',
    ch: 9,
    sec: '9.4',
    type: 'multi',
    q: 'Which statements about SIP are correct? (Choose all that apply)',
    qZh: '关于 SIP，下列哪些说法正确？（多选）',
    opts: [
      'INVITE, ACK and BYE are SIP signaling messages used to set up and tear down a call',
      'A SIP proxy or a SIP redirect server can be used to locate the callee',
      'SIP addresses have the form sip:alice@example.com',
      'SIP itself carries the voice samples between the two parties',
      'SIP replaces RTP and RTCP for media transport'
    ],
    optsZh: [
      'INVITE、ACK 与 BYE 是用于建立与拆除通话的 SIP 信令消息',
      '可用 SIP 代理服务器或重定向服务器来定位被叫方',
      'SIP 地址的形式为 sip:alice@example.com',
      'SIP 本身在两个用户之间承载语音采样',
      'SIP 取代 RTP 与 RTCP 来传输媒体'
    ],
    ans: [0, 1, 2],
    exp: 'SIP is signaling only: INVITE, ACK and BYE set up and end sessions, a proxy forwards requests while a redirect server returns a new address, and the media itself flows in RTP over UDP.',
    expZh: 'SIP 只做信令：INVITE、ACK、BYE 建立与结束会话，代理转发、重定向返回新地址，媒体走 RTP over UDP。',
    tip: 'SIP 建立/拆除会话，媒体走 RTP',
    diff: 2
  },
  {
    id: 'ch9-017',
    ch: 9,
    sec: '9.4',
    type: 'multi',
    q: 'Which statements about RTP are correct? (Choose all that apply)',
    qZh: '关于 RTP，下列哪些说法正确？（多选）',
    opts: [
      'RTP runs on top of UDP and usually in the application layer above it',
      'RTP provides no guarantee of timely delivery or of quality of service',
      'RTP timestamps let the receiver reconstruct the original timing and remove jitter',
      'RTP retransmits lost packets over TCP to repair the stream',
      'RTP can be used for both conversational voice and streaming stored video'
    ],
    optsZh: [
      'RTP 运行在 UDP 之上，通常被视为其上的应用层协议',
      'RTP 不保证及时投递，也不提供服务质量保证',
      'RTP 时间戳让接收方重建原始时间关系并去除抖动',
      'RTP 通过 TCP 重传丢失分组来修复码流',
      'RTP 既可用于会话式语音，也可用于流式存储视频'
    ],
    ans: [0, 1, 2, 4],
    exp: 'RTP is a thin framing protocol: it adds payload type, sequence number and timestamp but no retransmission or QoS, since a retransmitted 20 ms sample would arrive too late to play.',
    expZh: 'RTP 是轻量封装协议：加上载荷类型、序号与时间戳，但不重传、不保证 QoS，因为重传的 20 ms 采样到达时已来不及播放。',
    tip: 'RTP 只封装定时，不重传不保 QoS',
    diff: 2
  },
  {
    id: 'ch9-018',
    ch: 9,
    sec: '9.5',
    type: 'single',
    q: 'A 10 Mbps link is shared by two flows with WFQ weights 3 and 1. What rate does each flow get when both are backlogged?',
    qZh: '一条 10 Mbps 链路由两个流共享，WFQ 权重分别为 3 与 1。当两流都有积压时，各自获得多少带宽？',
    opts: [
      '7.5 Mbps and 2.5 Mbps',
      '5 Mbps and 5 Mbps',
      '9 Mbps and 1 Mbps',
      '6 Mbps and 4 Mbps'
    ],
    optsZh: [
      '7.5 Mbps 与 2.5 Mbps',
      '5 Mbps 与 5 Mbps',
      '9 Mbps 与 1 Mbps',
      '6 Mbps 与 4 Mbps'
    ],
    ans: [0],
    exp: 'WFQ splits the link in proportion to the weights: 3/4 of 10 Mbps is 7.5 Mbps and 1/4 is 2.5 Mbps, whereas round robin would give 5 Mbps each.',
    expZh: 'WFQ 按权重比例分：10×3/4 = 7.5 Mbps，10×1/4 = 2.5 Mbps；轮询才各得 5 Mbps。',
    tip: 'WFQ 按权重比例分带宽',
    diff: 3
  },
  {
    id: 'ch9-019',
    ch: 9,
    sec: '9.5',
    type: 'single',
    q: 'A token bucket has bucket size b = 250 KB and token rate r = 2 Mbps. What is the maximum number of bytes that can be sent in a 500 ms interval?',
    qZh: '令牌桶桶容量 b = 250 KB、令牌速率 r = 2 Mbps。在 500 ms 的时间区间内最多能发送多少字节？',
    opts: [
      '375 KB',
      '250 KB',
      '500 KB',
      '625 KB'
    ],
    optsZh: [
      '375 KB',
      '250 KB',
      '500 KB',
      '625 KB'
    ],
    ans: [0],
    exp: 'The bound is b + r*t = 250,000 + 2,000,000 * 0.5 = 250,000 + 125,000 = 375,000 bytes, so 375 KB can burst out in half a second.',
    expZh: '上限 b + r*t = 250,000 + 125,000 = 375,000 字节，即 375 KB。',
    tip: 'b + r*t 即区间内最大发送量',
    diff: 3
  },
  {
    id: 'ch9-020',
    ch: 9,
    sec: '9.5',
    type: 'multi',
    q: 'Which statements about QoS architectures are correct? (Choose all that apply)',
    qZh: '关于 QoS 体系结构，下列哪些说法正确？（多选）',
    opts: [
      'DiffServ marks packets with a DSCP value so that routers apply a per-hop behavior to each class',
      'Expedited forwarding gives one class priority treatment, which keeps its queueing delay small',
      'IntServ reserves resources for each individual flow using RSVP signaling',
      'DiffServ requires every core router to keep per-flow state for each application flow',
      'Call admission control refuses a new flow when the network cannot meet its stated requirement'
    ],
    optsZh: [
      'DiffServ 用 DSCP 标记分组，使路由器对每个类施加相应的逐跳行为',
      '加速转发（expedited forwarding）让某一类获得优先处理，从而保持较小排队时延',
      'IntServ 用 RSVP 信令为每条单独的流预留资源',
      'DiffServ 要求每个核心路由器为每条应用流维护逐流状态',
      '呼叫接纳控制在网络无法满足要求时拒绝新流'
    ],
    ans: [0, 1, 2, 4],
    exp: 'DiffServ keeps state per class rather than per flow, which is exactly why it scales, so option 4 is false; IntServ keeps per-flow reservations and needs RSVP plus admission control.',
    expZh: 'DiffServ 只按类维护状态而非逐流，正因如此可扩展，故第 4 项错；IntServ 逐流预留，需要 RSVP 与接纳控制。',
    tip: '按类聚合 vs 逐流预留',
    diff: 3
  }
]);
