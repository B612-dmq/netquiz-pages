window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: "ch5-001",
    ch: 5,
    sec: "5.1 introduction",
    type: "single",
    q: "Which task belongs to the network control plane rather than the data plane?",
    qZh: "下列哪项任务属于 network control plane（网络控制平面）而不是数据平面？",
    opts: [
      "computing the least-cost path from a source to a destination over the whole network",
      "moving a datagram from an input port to the appropriate output port using the forwarding table",
      "decrementing the TTL field of a datagram as it passes through a router",
      "queueing and scheduling datagrams at the output port"
    ],
    optsZh: [
      "在整个网络上计算从源到目的的最小代价路径",
      "依据转发表把数据报从输入端口移动到合适的输出端口",
      "数据报经过路由器时把 TTL 字段减 1",
      "在输出端口对数据报进行排队与调度"
    ],
    ans: [0],
    exp: "The control plane is the network-wide logic that determines how a datagram is routed among routers along the end-to-end path, which includes running routing protocols and computing least-cost paths. Per-packet lookup, TTL decrementing and output queueing all happen inside a single router and are data-plane functions.",
    expZh: "control plane（控制平面）是网络范围的逻辑，决定数据报沿端到端路径如何在路由器之间被路由，包括运行路由协议、计算最小代价路径。逐包查表、递减 TTL、输出排队都发生在单台路由器内部，属于数据平面功能。",
    tip: "控制平面 = 全局路径计算；逐包查表/排队 = 数据平面",
    diff: 1
  },
  {
    id: "ch5-002",
    ch: 5,
    sec: "5.1 introduction",
    type: "tf",
    q: "In the traditional per-router control plane, a remote controller computes and installs the forwarding tables of all routers.",
    qZh: "在传统的 per-router control plane（逐路由器控制平面）中，由远程控制器计算并下发所有路由器的转发表。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [1],
    exp: "The statement describes the SDN control plane, not the per-router one. In the traditional per-router control plane, individual routing algorithm components in each and every router interact with each other in the control plane, and each router computes its own forwarding table. Only with software-defined networking is the control plane logically centralized in a distinct, typically remote controller.",
    expZh: "该说法描述的是 SDN 控制平面，而不是 per-router 控制平面。在传统的 per-router control plane 中，每台路由器里的路由算法组件彼此交互，各路由器自行计算自己的转发表；只有在 software-defined networking 中，控制平面才被逻辑集中到一个独立的（通常远程的）控制器上。",
    tip: "per-router：各路由器自己算；SDN：集中控制器下发",
    diff: 1
  },
  {
    id: "ch5-003",
    ch: 5,
    sec: "5.1 introduction",
    type: "multi",
    q: "Which of the following are functions of the network control plane? (choose all that apply)",
    qZh: "下列哪些是 network control plane（网络控制平面）的功能？（多选）",
    opts: [
      "exchange routing information with the other routers",
      "compute least-cost paths with an algorithm such as Dijkstra's algorithm",
      "install the forwarding table entries that the input port uses for lookup",
      "encapsulate the datagram into a link-layer frame before transmission"
    ],
    optsZh: [
      "与其他路由器交换路由信息",
      "用 Dijkstra 算法等算法计算最小代价路径",
      "下发输入端口查表时使用的转发表项",
      "发送前把数据报封装成链路层帧"
    ],
    ans: [0, 1, 2],
    exp: "The control plane determines the paths: routers (or an SDN controller) exchange reachability and link-state information, run a routing algorithm to compute least-cost paths, and install the resulting entries into the forwarding tables used by the data plane. Encapsulation into a link-layer frame is done by the link layer at the output port, so option 4 belongs to the data plane.",
    expZh: "控制平面决定路径：路由器（或 SDN 控制器）交换可达性与链路状态信息，运行路由算法计算最小代价路径，并把结果写入数据平面使用的转发表。封装成链路层帧是输出端口上链路层的工作，故第四个选项属于数据平面。",
    tip: "控制平面：交换路由信息 → 算路径 → 装表；封装属链路层",
    diff: 2
  },
  {
    id: "ch5-004",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "single",
    q: "How does a link-state (LS) routing algorithm work?",
    qZh: "link-state（LS，链路状态）路由算法是如何工作的？",
    opts: [
      "every router broadcasts link-state packets to all other routers, and then each node computes least-cost paths with Dijkstra's algorithm",
      "each router sends its entire routing table to all other routers at regular intervals",
      "each router asks its neighbors for their distance vectors and computes paths with the Bellman-Ford equation",
      "a central server computes all paths and pushes them into the routers with OpenFlow"
    ],
    optsZh: [
      "每台路由器把链路状态分组广播给所有其他路由器，然后每个节点用 Dijkstra 算法计算最小代价路径",
      "每台路由器定期把整张路由表发给所有其他路由器",
      "每台路由器向邻居索取距离向量，并用 Bellman-Ford 方程计算路径",
      "由中心服务器计算所有路径，并用 OpenFlow 下推到路由器"
    ],
    ans: [0],
    exp: "In an LS algorithm every node broadcasts link-state packets containing the identities and costs of its attached links to all other routers, so that every node ends up with the complete topology; each node then independently runs Dijkstra's algorithm on that map. Option 3 describes the distance vector algorithm, and option 4 describes an SDN-style centralized control plane rather than LS routing.",
    expZh: "在 LS 算法中，每个节点把包含自身所连链路标识与代价的链路状态分组广播给所有其他路由器，于是每个节点都获得完整拓扑；随后各节点独立在该拓扑上运行 Dijkstra 算法。第三个选项描述的是 distance vector 算法，第四个选项描述的是 SDN 式集中控制平面，而非 LS 路由。",
    tip: "LS = 泛洪链路状态给全网 + 各节点跑 Dijkstra",
    diff: 2
  },
  {
    id: "ch5-005",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "tf",
    q: "Running Dijkstra's algorithm at a single node produces the least-cost paths from that node to all other nodes in the network.",
    qZh: "在单个节点上运行 Dijkstra 算法，可以得到从该节点到网络中所有其他节点的最小代价路径。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Dijkstra's algorithm is a single-source shortest path algorithm: it iteratively adds to the set N of nodes with known least-cost paths the node with the smallest current cost, then relaxes its neighbors. When the algorithm terminates, every node has both its least cost from the source and its predecessor, so the full least-cost path tree is known.",
    expZh: "Dijkstra 算法是单源最短路径算法：它反复把当前代价最小的节点加入已知最小代价集合 N，并松弛该节点的邻居。算法结束时，每个节点都有自己到源的最小代价与前驱，因此完整的以源为根的最小代价路径树即可得到。",
    tip: "Dijkstra = 单源，一次运行得到到所有节点的最小代价",
    diff: 2
  },
  {
    id: "ch5-006",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "single",
    q: "A network has links u-v with cost 2, u-w with cost 5, u-x with cost 1, v-w with cost 3, v-x with cost 2, w-x with cost 3, w-y with cost 1, and x-y with cost 1. After running Dijkstra's algorithm at node u, what is the least cost from u to w and which next hop is used?",
    qZh: "某网络的链路代价为：u-v 为 2，u-w 为 5，u-x 为 1，v-w 为 3，v-x 为 2，w-x 为 3，w-y 为 1，x-y 为 1。在节点 u 运行 Dijkstra 算法后，从 u 到 w 的最小代价以及所使用的下一跳是什么？",
    opts: [
      "cost 3, next hop x",
      "cost 5, next hop w",
      "cost 4, next hop x",
      "cost 3, next hop y"
    ],
    optsZh: [
      "代价 3，下一跳 x",
      "代价 5，下一跳 w",
      "代价 4，下一跳 x",
      "代价 3，下一跳 y"
    ],
    ans: [0],
    exp: "Step 1: D(u)=0. Neighbors: D(v)=2, D(w)=5, D(x)=1. Step 2: add x (cost 1); relax: D(v)=min(2, 1+2)=2, D(w)=min(5, 1+3)=4, D(y)=1+1=2. Step 3: add v (cost 2); D(w)=min(4, 2+3)=4. Step 4: add y (cost 2); D(w)=min(4, 2+1)=3 via y, and y was reached from x, so the path is u-x-y-w with cost 1+1+1=3. Step 5: add w (cost 3). The first hop on that path is x, so the next hop is x and the cost is 3.",
    expZh: "第一步：D(u)=0，邻居 D(v)=2、D(w)=5、D(x)=1。第二步：加入 x（代价 1），松弛得 D(v)=min(2,1+2)=2、D(w)=min(5,1+3)=4、D(y)=1+1=2。第三步：加入 v（代价 2），D(w)=min(4,2+3)=4。第四步：加入 y（代价 2），D(w)=min(4,2+1)=3，经 y 更优，而 y 由 x 到达，故路径为 u-x-y-w，代价 1+1+1=3。第五步：加入 w。该路径第一跳是 x，因此下一跳为 x、代价为 3。",
    tip: "Dijkstra 手工算：逐轮加入最小代价节点并松弛邻居",
    diff: 3
  },
  {
    id: "ch5-007",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "single",
    q: "Node x has two neighbors: y with link cost 2 and z with link cost 10. Node y reports D_y(z) = 4 and node z reports D_z(z) = 0. Using the Bellman-Ford equation, what is D_x(z) and which next hop does x use?",
    qZh: "节点 x 有两个邻居：y（链路代价 2）与 z（链路代价 10）。节点 y 报告 D_y(z) = 4，节点 z 报告 D_z(z) = 0。用 Bellman-Ford 方程计算，D_x(z) 是多少？x 使用哪个下一跳？",
    opts: [
      "D_x(z) = 6, next hop y",
      "D_x(z) = 10, next hop z",
      "D_x(z) = 4, next hop y",
      "D_x(z) = 14, next hop z"
    ],
    optsZh: [
      "D_x(z) = 6，下一跳 y",
      "D_x(z) = 10，下一跳 z",
      "D_x(z) = 4，下一跳 y",
      "D_x(z) = 14，下一跳 z"
    ],
    ans: [0],
    exp: "The Bellman-Ford equation is d_x(y) = min over neighbors v of { c(x,v) + d_v(y) }. Here D_x(z) = min{ c(x,y) + D_y(z), c(x,z) + D_z(z) } = min{ 2 + 4, 10 + 0 } = min{6, 10} = 6, achieved through neighbor y. Option 2 forgets to add the link cost from x to z, option 3 ignores c(x,y), and option 4 adds both costs together instead of taking the minimum.",
    expZh: "Bellman-Ford 方程为 d_x(y) = 对所有邻居 v 取 { c(x,v) + d_v(y) } 的最小值。此处 D_x(z) = min{ c(x,y) + D_y(z), c(x,z) + D_z(z) } = min{ 2 + 4, 10 + 0 } = min{6, 10} = 6，经由邻居 y 取得。第二个选项忘记加上 x 到 z 的链路代价，第三个选项漏了 c(x,y)，第四个选项把两个代价相加而不是取最小值。",
    tip: "Bellman-Ford：D_x(y) = min_v{c(x,v)+D_v(y)}",
    diff: 3
  },
  {
    id: "ch5-008",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "single",
    q: "Why does the count-to-infinity problem occur in distance vector routing?",
    qZh: "distance vector 路由中为什么会发生 count-to-infinity（计数到无穷）问题？",
    opts: [
      "bad news travels slowly: an increase in a link cost propagates only one hop per update round, while stale distance vectors keep advertising the old cheap path",
      "because each router floods link-state packets to the whole network before running Dijkstra's algorithm",
      "because the Bellman-Ford equation has no solution when a link cost increases",
      "because BGP withdraws routes that it learned through eBGP"
    ],
    optsZh: [
      "坏消息传播得慢：链路代价的增加每轮只传播一跳，而过时的距离向量仍在通告旧的廉价路径",
      "因为每台路由器在运行 Dijkstra 前把链路状态分组泛洪到全网",
      "因为链路代价增加时 Bellman-Ford 方程无解",
      "因为 BGP 会撤销通过 eBGP 学到的路由"
    ],
    ans: [0],
    exp: "In DV routing a node only learns through its neighbors, so when a link cost rises, the neighbors may still believe the old cheap route exists and keep advertising it; the new, larger cost then increases by one hop per exchange round and the network counts to infinity. LS and BGP are not the cause, and the Bellman-Ford equation always has a solution, it is just fed stale information.",
    expZh: "在 DV 路由中，节点只能通过邻居获知信息，因此链路代价上升时，邻居可能仍相信旧的廉价路由存在并继续通告；新的更大代价每轮交互只增加一跳，于是出现计数到无穷。LS 与 BGP 都不是原因，Bellman-Ford 方程本身总有解，只是被喂入了过时信息。",
    tip: "count-to-infinity 源于坏消息传播慢 + 邻居互相通告旧路径",
    diff: 2
  },
  {
    id: "ch5-009",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "multi",
    q: "Which statements about poisoned reverse are correct? (choose all that apply)",
    qZh: "关于 poisoned reverse（毒性逆转）的下列哪些说法正确？（多选）",
    opts: [
      "if Z routes through Y to get to X, then Z tells Y that its distance to X is infinity",
      "poisoned reverse removes the count-to-infinity problem for two-node loops, but not for loops involving three or more nodes",
      "poisoned reverse requires that every node know the complete network topology",
      "count-to-infinity is triggered by an increase in link cost, which is bad news for the network"
    ],
    optsZh: [
      "若 Z 经由 Y 到达 X，则 Z 告诉 Y 它到 X 的距离是无穷大",
      "poisoned reverse 可以消除两个节点之间的计数到无穷，但对涉及三个及以上节点的环路无效",
      "poisoned reverse 要求每个节点掌握完整网络拓扑",
      "count-to-infinity 由链路代价增加触发，这对网络是坏消息"
    ],
    ans: [0, 1, 3],
    exp: "Poisoned reverse is the trick in which a node advertises an infinite distance back to the neighbor it uses as next hop, so that the neighbor cannot build a route through it. It only defeats loops of two nodes; loops of three or more nodes can still count to infinity. It works purely with the distance vectors that a node already receives from its neighbors, so it does not need the complete topology, which makes option 3 false.",
    expZh: "poisoned reverse 的做法是：节点对它作为下一跳的那个邻居反向通告无穷大的距离，使该邻居无法经由它构造路由。它只能破解两个节点之间的环路，三个及以上节点的环路仍可能计数到无穷。它只利用节点本就从邻居收到的距离向量，不需要完整拓扑，故第三个选项错误。",
    tip: "poisoned reverse：对下一跳邻居反向谎报无穷；只解决两节点环路",
    diff: 2
  },
  {
    id: "ch5-010",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "tf",
    q: "An LS algorithm requires every node to know the complete network topology, whereas a DV algorithm only requires each node to know the distance vectors of its own neighbors.",
    qZh: "LS 算法要求每个节点掌握完整网络拓扑，而 DV 算法只要求每个节点知道自己邻居的距离向量。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "LS nodes flood their link-state packets so that every node obtains the full map, and each node then runs Dijkstra independently, which costs O(n) messages per node and O(n^2) computation. DV nodes only exchange their own distance vector with directly attached neighbors and iterate the Bellman-Ford equation, so the state and the messages are local. This difference also explains why DV converges more slowly and can suffer from count-to-infinity.",
    expZh: "LS 节点泛洪链路状态分组，使每个节点都获得完整拓扑，然后各自运行 Dijkstra，代价约为每节点 O(n) 条消息、O(n^2) 计算量。DV 节点只与直连邻居交换自己的距离向量，并迭代 Bellman-Ford 方程，因此状态与消息都是局部的。这一差异也解释了 DV 收敛更慢、且会出现 count-to-infinity 的原因。",
    tip: "LS 全拓扑 + Dijkstra；DV 仅邻居距离向量 + Bellman-Ford",
    diff: 2
  },
  {
    id: "ch5-011",
    ch: 5,
    sec: "5.2 routing protocols",
    type: "single",
    q: "Which description matches the distance vector (DV) routing algorithm?",
    qZh: "下列哪项描述符合 distance vector（DV，距离向量）路由算法？",
    opts: [
      "iterative, asynchronous and distributed: each node notifies its neighbors only when its distance vector changes",
      "centralized: one node collects all link states and computes all paths",
      "broadcast based: every node floods its distance vector to the entire network in every round",
      "connection oriented: a session is established between every pair of routers before distances are exchanged"
    ],
    optsZh: [
      "迭代、异步、分布式：每个节点仅在其距离向量发生变化时才通知邻居",
      "集中式：一个节点收集所有链路状态并计算所有路径",
      "基于广播：每个节点每轮都把距离向量泛洪到全网",
      "面向连接：每对路由器之间先建立会话再交换距离"
    ],
    ans: [0],
    exp: "The slides stress that DV is iterative (it continues until no more updates are exchanged), asynchronous (it does not require all nodes to operate in lockstep), and distributed (each node receives information only from directly attached neighbors); a node sends its distance vector to a neighbor only when it changes. Flooding to the whole network is the LS behavior, and DV needs no session setup.",
    expZh: "课件强调 DV 是迭代的（直到不再交换更新为止）、异步的（不需要所有节点同步运行）和分布式的（每个节点只从直连邻居获得信息）；节点仅在自己距离向量改变时向邻居发送。向全网泛洪是 LS 的行为，DV 也不需要建立会话。",
    tip: "DV 三特征：iterative / asynchronous / distributed，变化才通告",
    diff: 2
  },
  {
    id: "ch5-012",
    ch: 5,
    sec: "5.3 intra-AS routing in the Internet: OSPF",
    type: "single",
    q: "Why is routing in the Internet organized hierarchically into autonomous systems?",
    qZh: "为什么 Internet 的路由要按自治系统分层组织？",
    opts: [
      "for scale, since hundreds of millions of destinations cannot fit in one routing table, and for administrative autonomy, since each network wants to control its own routing",
      "because the link layer cannot carry routing updates between different LAN technologies",
      "because Dijkstra's algorithm cannot run on a graph with more than 100 nodes",
      "because BGP requires every router in the Internet to know the intra-AS topology of every other AS"
    ],
    optsZh: [
      "一是规模：数亿个目的地址无法放进同一张路由表；二是管理自主：每个网络希望自己控制内部路由",
      "因为链路层无法在不同局域网技术之间承载路由更新",
      "因为 Dijkstra 算法无法在超过 100 个节点的图上运行",
      "因为 BGP 要求 Internet 中每台路由器都知道其他所有 AS 的内部拓扑"
    ],
    ans: [0],
    exp: "Hierarchical routing with autonomous systems solves two problems: scale, because a single flat routing table for hundreds of millions of destinations is impossible, and administrative autonomy, because each ISP wants to run and administer its own network as it wishes. The other options are factually wrong: Dijkstra works on large graphs, BGP hides intra-AS details rather than exposing them, and the link layer has nothing to do with the choice.",
    expZh: "以自治系统为单位的分层路由解决两个问题：规模，因为把数亿个目的地址放在一张平面路由表里不可行；管理自主，因为每个 ISP 希望按自己的意愿运行和管理网络。其他选项都不符合事实：Dijkstra 可以处理大图，BGP 恰恰是隐藏而不是暴露 AS 内部细节，链路层与此选择无关。",
    tip: "分层路由两大动因：scale + administrative autonomy",
    diff: 1
  },
  {
    id: "ch5-013",
    ch: 5,
    sec: "5.3 intra-AS routing in the Internet: OSPF",
    type: "single",
    q: "Which description of OSPF is correct?",
    qZh: "关于 OSPF 的下列哪项描述正确？",
    opts: [
      "a link-state intra-AS protocol that floods link-state advertisements to all routers in the AS and uses Dijkstra's algorithm",
      "a distance vector inter-AS protocol used to exchange reachability between autonomous systems",
      "a path-vector protocol that advertises the complete AS-PATH to a destination prefix",
      "a transport-layer protocol that carries HTTP requests between routers"
    ],
    optsZh: [
      "一种链路状态型 AS 内部协议，把链路状态通告泛洪给 AS 内所有路由器，并用 Dijkstra 算法计算路径",
      "一种距离向量型的 AS 间协议，用于在自治系统之间交换可达性信息",
      "一种路径向量协议，向目的前缀通告完整的 AS-PATH",
      "一种传输层协议，在路由器之间承载 HTTP 请求"
    ],
    ans: [0],
    exp: "OSPF is an intra-AS (interior gateway) routing protocol: each router floods link-state advertisements containing its attached links and costs to all other routers in the AS, and each router runs Dijkstra's algorithm on the resulting map. It also carries a checksum and supports authentication. Option 2 and option 3 describe BGP, which is the inter-AS path-vector protocol, and option 4 is nonsense.",
    expZh: "OSPF 是 AS 内部（interior gateway）路由协议：每台路由器把包含自身所连链路与代价的链路状态通告泛洪给 AS 内所有其他路由器，各路由器在所得到的拓扑上运行 Dijkstra 算法；它还携带校验和并支持鉴别。第二、第三个选项描述的是 BGP，即 AS 间的路径向量协议，第四个选项完全错误。",
    tip: "OSPF = link-state + 泛洪 LSA + Dijkstra，AS 内部协议",
    diff: 2
  },
  {
    id: "ch5-014",
    ch: 5,
    sec: "5.3 intra-AS routing in the Internet: OSPF",
    type: "multi",
    q: "Which statements about hierarchical OSPF are correct? (choose all that apply)",
    qZh: "关于 hierarchical OSPF（分层 OSPF）的下列哪些说法正确？（多选）",
    opts: [
      "an area border router belongs to two areas and summarizes the distances to the networks in its own area",
      "the backbone of the OSPF hierarchy is area 0",
      "a boundary router connects the autonomous system to the rest of the Internet",
      "every router in the AS must know the complete topology of every area"
    ],
    optsZh: [
      "area border router（区域边界路由器）同时属于两个区域，并汇总到自己所在区域内各网络的距离",
      "OSPF 层次结构的骨干是 area 0（区域 0）",
      "boundary router（边界路由器）把该自治系统连接到 Internet 的其余部分",
      "AS 内的每台路由器都必须知道所有区域的完整拓扑"
    ],
    ans: [0, 1, 2],
    exp: "Hierarchical OSPF divides an AS into areas: area border routers belong to two areas and summarize the distances to the networks inside their area, the backbone area is area 0, and boundary routers connect the AS to the rest of the Internet. The whole point of the hierarchy is that most routers only need detailed topology of their own area, which makes option 4 false.",
    expZh: "hierarchical OSPF 把 AS 划分为若干区域：area border router（区域边界路由器）属于两个区域，并汇总本区域内各网络的距离；骨干区域是 area 0；boundary router 把该 AS 连接到 Internet 的其余部分。分层的意义正在于多数路由器只需知道自己所在区域的详细拓扑，因此第四个选项错误。",
    tip: "OSPF 分层：area 0 骨干 + area border router 汇总 + boundary router 连外部",
    diff: 2
  },
  {
    id: "ch5-015",
    ch: 5,
    sec: "5.3 intra-AS routing in the Internet: OSPF",
    type: "tf",
    q: "OSPF messages are carried inside TCP segments between neighboring routers.",
    qZh: "OSPF 报文通过 TCP 报文段在相邻路由器之间传输。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [1],
    exp: "OSPF messages are carried directly in IP datagrams, not in TCP or UDP segments. Among the routing protocols discussed in the course, BGP is the one that uses TCP (port 179) as its transport. The statement is therefore false.",
    expZh: "OSPF 报文直接封装在 IP 数据报中传输，不使用 TCP 或 UDP 报文段。在本课程讨论的路由协议中，使用 TCP（端口 179）作为传输层的是 BGP。因此该说法错误。",
    tip: "OSPF 直接跑在 IP 上；BGP 跑在 TCP 179 上",
    diff: 2
  },
  {
    id: "ch5-016",
    ch: 5,
    sec: "5.4 routing among the ISPs: BGP",
    type: "single",
    q: "What is the difference between eBGP and iBGP sessions?",
    qZh: "eBGP 与 iBGP 会话之间的区别是什么？",
    opts: [
      "eBGP is a session between peers in two different ASes used to obtain subnet reachability information, while iBGP is a session between routers in the same AS used to propagate that information inside the AS",
      "eBGP is used inside one AS, while iBGP is used between two ASes",
      "eBGP exchanges intra-domain costs, while iBGP exchanges only MAC addresses",
      "eBGP is a link-state protocol, while iBGP is a distance vector protocol"
    ],
    optsZh: [
      "eBGP 是两个不同 AS 中的对等体之间的会话，用于获得子网可达性信息；iBGP 是同一 AS 内路由器之间的会话，用于把这些信息传播到 AS 内部",
      "eBGP 在单个 AS 内使用，而 iBGP 在两个 AS 之间使用",
      "eBGP 交换域内代价，而 iBGP 只交换 MAC 地址",
      "eBGP 是链路状态协议，而 iBGP 是距离向量协议"
    ],
    ans: [0],
    exp: "eBGP (external BGP) is the session between BGP peers in two different ASes: with it an AS obtains subnet reachability information from neighboring ASes. iBGP (internal BGP) is the session between BGP peers within the same AS, used to distribute the externally learned reachability information to all AS-internal routers. Option 2 reverses the roles, and options 3 and 4 invent properties BGP does not have.",
    expZh: "eBGP（external BGP）是两个不同 AS 中对等体之间的会话，AS 借此从邻居 AS 获得子网可达性信息。iBGP（internal BGP）是同一 AS 内 BGP 对等体之间的会话，用于把从外部学到的可达性信息分发给 AS 内所有路由器。第二个选项把两者角色对调，第三、四个选项编造了 BGP 并不具备的特性。",
    tip: "eBGP 跨 AS 学可达性；iBGP 在 AS 内部分发",
    diff: 2
  },
  {
    id: "ch5-017",
    ch: 5,
    sec: "5.4 routing among the ISPs: BGP",
    type: "single",
    q: "Router 2d in AS2 learns the prefix X through gateway router 2a with intra-domain cost 5, and through gateway router 2b with intra-domain cost 9. Both routes have the same AS-PATH length and the same local preference. Under hot potato routing, which gateway does 2d use?",
    qZh: "AS2 中的路由器 2d 经网关路由器 2a 学到前缀 X，域内代价为 5；经网关路由器 2b 也学到该前缀，域内代价为 9。两条路由的 AS-PATH 长度与 local preference 都相同。按 hot potato routing（热土豆路由），2d 将使用哪个网关？",
    opts: [
      "gateway 2a, because it has the least intra-domain cost",
      "gateway 2b, because its inter-domain cost must be smaller",
      "gateway 2a, because it has the shorter AS-PATH",
      "either one, because hot potato routing ignores intra-domain cost"
    ],
    optsZh: [
      "网关 2a，因为它的域内代价最小",
      "网关 2b，因为它的域间代价一定更小",
      "网关 2a，因为它的 AS-PATH 更短",
      "两者皆可，因为 hot potato routing 忽略域内代价"
    ],
    ans: [0],
    exp: "Hot potato routing means handing the packet off to the closest gateway as quickly as possible: among the candidate routes the router chooses the local gateway with the least intra-domain cost and ignores the inter-domain cost beyond that gateway. Here 2a costs 5 and 2b costs 9, so 2a is chosen. Option 3 is wrong because the AS-PATH lengths are equal by assumption, and option 2 plus 4 contradict the definition of hot potato routing.",
    expZh: "hot potato routing 就是尽快把分组交给最近的网关：在候选路由中，路由器选择域内代价最小的本地网关，并不关心该网关之外的域间代价。此处 2a 代价 5、2b 代价 9，故选 2a。第三个选项错误，因为题目已假设两者 AS-PATH 长度相同；第二、四个选项与 hot potato routing 的定义矛盾。",
    tip: "hot potato：取域内代价最小的网关，不管域间代价",
    diff: 3
  },
  {
    id: "ch5-018",
    ch: 5,
    sec: "5.4 routing among the ISPs: BGP",
    type: "multi",
    q: "Which statements about BGP attributes and route selection are correct? (choose all that apply)",
    qZh: "关于 BGP 属性与路由选择的下列哪些说法正确？（多选）",
    opts: [
      "the AS-PATH attribute contains the sequence of ASes through which the advertisement for a prefix has passed",
      "the NEXT-HOP attribute is the IP address of the router at the start of the AS-PATH",
      "the decision process prefers the route with the highest local preference, then the shortest AS-PATH, then the closest NEXT-HOP",
      "BGP runs over UDP so that advertisements reach neighbors faster"
    ],
    optsZh: [
      "AS-PATH 属性包含该前缀的通告所经过的 AS 序列",
      "NEXT-HOP 属性是 AS-PATH 起始处那台路由器的 IP 地址",
      "决策过程优先选择 local preference 最高的路由，其次 AS-PATH 最短的路由，再次 NEXT-HOP 最近的路由",
      "BGP 运行在 UDP 之上，以便通告更快到达邻居"
    ],
    ans: [0, 1, 2],
    exp: "BGP advertisements carry the prefix plus attributes: AS-PATH is the sequence of ASes the advertisement has traversed (also used to detect loops), and NEXT-HOP is the IP address of the first router in the AS-PATH, that is the gateway whose intra-domain cost hot potato routing minimizes. The selection order is highest local preference, then shortest AS-PATH, then closest NEXT-HOP, then tie-breaking with BGP identifiers. BGP uses TCP, not UDP, so option 4 is false.",
    expZh: "BGP 通告携带前缀与属性：AS-PATH 是通告所经过的 AS 序列（也用于检测环路），NEXT-HOP 是 AS-PATH 起始处第一台路由器的 IP 地址，也就是 hot potato routing 要最小化域内代价的那个网关。选择顺序为：local preference 最高、AS-PATH 最短、NEXT-HOP 最近，最后用 BGP 标识符打破平局。BGP 使用 TCP 而非 UDP，故第四个选项错误。",
    tip: "BGP 选路顺序：local pref → 最短 AS-PATH → 最近 NEXT-HOP；跑在 TCP 上",
    diff: 3
  },
  {
    id: "ch5-019",
    ch: 5,
    sec: "5.4 routing among the ISPs: BGP",
    type: "single",
    q: "Why is BGP called a path-vector protocol, and what extra capability does that give the network?",
    qZh: "为什么说 BGP 是 path-vector（路径向量）协议？这给网络带来了什么额外能力？",
    opts: [
      "because it advertises the complete path, as a sequence of ASes, to a destination prefix, which allows policy based routing and loop detection",
      "because it advertises only the distance to each destination, without any path information",
      "because it distributes link-state packets describing the internal topology of each AS",
      "because it forwards packets along the reverse of the path travelled by the routing update"
    ],
    optsZh: [
      "因为它把到达某目的前缀的完整路径（即 AS 序列）通告出去，从而实现基于策略的路由和环路检测",
      "因为它只通告到各目的地的距离，不携带任何路径信息",
      "因为它分发描述每个 AS 内部拓扑的链路状态分组",
      "因为它让分组沿着路由更新所走路径的反方向转发"
    ],
    ans: [0],
    exp: "BGP is called a path-vector protocol because the advertisement contains the complete AS-PATH, not just a cost. Knowing the whole path lets an AS apply policy (for example, refusing to carry traffic through some other AS) and lets a router detect loops by seeing its own AS in the AS-PATH. Option 2 describes a distance vector, option 3 an intra-AS link-state protocol such as OSPF.",
    expZh: "BGP 被称为 path-vector 协议，是因为通告中包含完整的 AS-PATH，而不只是一个代价值。知道整条路径，AS 才能实施策略（例如拒绝让流量经过某个 AS），路由器也能通过在 AS-PATH 中看到自己的 AS 而检测环路。第二个选项描述的是距离向量，第三个选项描述的是 OSPF 这类 AS 内部链路状态协议。",
    tip: "path-vector = 通告完整 AS-PATH → 支持策略路由 + 环路检测",
    diff: 2
  },
  {
    id: "ch5-020",
    ch: 5,
    sec: "5.4 routing among the ISPs: BGP",
    type: "tf",
    q: "BGP uses TCP as its transport protocol.",
    qZh: "BGP 使用 TCP 作为其传输层协议。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "BGP peers establish a TCP connection (well-known port 179) and exchange BGP messages over it, which gives the protocol reliable, in-order delivery of routing updates without implementing its own retransmission. This contrasts with OSPF, which runs directly over IP.",
    expZh: "BGP 对等体之间先建立 TCP 连接（知名端口 179），再在其上交换 BGP 报文，这样路由更新获得可靠、按序的传输，无需自己实现重传。这与直接跑在 IP 之上的 OSPF 形成对比。",
    tip: "BGP over TCP 179；OSPF 直接跑在 IP 上",
    diff: 2
  },
  {
    id: "ch5-021",
    ch: 5,
    sec: "5.4 routing among the ISPs: BGP",
    type: "single",
    q: "A router has three candidate BGP routes for the same prefix, all with the same local preference: route A with AS-PATH length 3 and NEXT-HOP cost 4, route B with AS-PATH length 2 and NEXT-HOP cost 9, route C with AS-PATH length 2 and NEXT-HOP cost 6. Which route is selected?",
    qZh: "某路由器对同一前缀有三条候选 BGP 路由，local preference 均相同：路由 A 的 AS-PATH 长度为 3、NEXT-HOP 代价 4；路由 B 的 AS-PATH 长度为 2、NEXT-HOP 代价 9；路由 C 的 AS-PATH 长度为 2、NEXT-HOP 代价 6。最终选择哪条路由？",
    opts: [
      "route C",
      "route A",
      "route B",
      "route A, because it has the smallest NEXT-HOP cost"
    ],
    optsZh: [
      "路由 C",
      "路由 A",
      "路由 B",
      "路由 A，因为它的 NEXT-HOP 代价最小"
    ],
    ans: [0],
    exp: "Apply the decision process in order. Local preference is equal, so move on. Shortest AS-PATH: routes B and C have length 2 against 3 for A, so A is eliminated even though its NEXT-HOP cost is the smallest. Closest NEXT-HOP among B and C: cost 6 beats cost 9, so route C wins. Option 4 fails because AS-PATH is compared before NEXT-HOP cost.",
    expZh: "按决策过程顺序比较。local preference 相同，继续。比较 AS-PATH 长度：B、C 为 2，A 为 3，因此即使 A 的 NEXT-HOP 代价最小也被淘汰。再在 B、C 之间比 NEXT-HOP 代价：6 优于 9，故选路由 C。第四个选项错误，因为 AS-PATH 的比较先于 NEXT-HOP 代价。",
    tip: "BGP 决策是字典序：先比 AS-PATH，再比 NEXT-HOP 代价",
    diff: 3
  },
  {
    id: "ch5-022",
    ch: 5,
    sec: "5.5 the SDN control plane",
    type: "single",
    q: "In an SDN architecture, what are the northbound and southbound APIs?",
    qZh: "在 SDN 体系结构中，northbound API 与 southbound API 分别是什么？",
    opts: [
      "the northbound API connects the controller to the network-control applications, and the southbound API connects the controller to the data-plane switches",
      "the northbound API connects the switches to each other, and the southbound API connects routers to hosts",
      "the northbound API carries user data, and the southbound API carries routing updates inside an AS",
      "both APIs are internal to a switch and are not visible to the controller"
    ],
    optsZh: [
      "northbound API 连接控制器与网络控制应用，southbound API 连接控制器与数据平面交换机",
      "northbound API 连接交换机彼此，southbound API 连接路由器与主机",
      "northbound API 承载用户数据，southbound API 承载 AS 内部的路由更新",
      "两个 API 都是交换机内部的，控制器看不到"
    ],
    ans: [0],
    exp: "The SDN controller, also called a network operating system, sits between the applications and the switches: the northbound API is the interface to the network-control applications, and the southbound API, typically OpenFlow, is the interface used to install match-plus-action flow entries in the data-plane switches, while also receiving state updates from them.",
    expZh: "SDN 控制器（也称网络操作系统）位于应用与交换机之间：northbound API 是与网络控制应用之间的接口，southbound API（通常是 OpenFlow）用于向数据平面交换机下发 match-plus-action 流表项，同时接收交换机上报的状态。",
    tip: "northbound → 应用；southbound → 交换机（OpenFlow）",
    diff: 2
  },
  {
    id: "ch5-023",
    ch: 5,
    sec: "5.5 the SDN control plane",
    type: "single",
    q: "What is the role of the Service Abstraction Layer (SAL) in the ONOS controller?",
    qZh: "ONOS 控制器中 Service Abstraction Layer（SAL，服务抽象层）的作用是什么？",
    opts: [
      "it abstracts the different southbound protocols so that applications see a uniform interface",
      "it stores the forwarding tables of all switches and forwards the packets itself",
      "it replaces BGP by computing inter-domain routes with Dijkstra's algorithm",
      "it provides the physical link between the controller and the switches"
    ],
    optsZh: [
      "它抽象不同的 southbound 协议，使上层应用看到统一的接口",
      "它存储所有交换机的转发表并自己转发分组",
      "它用 Dijkstra 算法计算域间路由以取代 BGP",
      "它提供控制器与交换机之间的物理链路"
    ],
    ans: [0],
    exp: "In ONOS the Service Abstraction Layer sits between the distributed core and the southbound protocols: it hides the differences between protocols such as OpenFlow and other device interfaces and offers a uniform, protocol-independent interface to the applications. It does not forward packets itself, does not replace BGP, and obviously does not provide physical links.",
    expZh: "在 ONOS 中，Service Abstraction Layer 位于分布式内核与 southbound 协议之间：它屏蔽 OpenFlow 等不同协议与设备接口之间的差异，向上层应用提供统一、与协议无关的接口。它自身不转发分组，也不取代 BGP，更不提供物理链路。",
    tip: "SAL：屏蔽下层协议差异，向应用提供统一接口",
    diff: 2
  },
  {
    id: "ch5-024",
    ch: 5,
    sec: "5.5 the SDN control plane",
    type: "multi",
    q: "Which statements about the SDN control plane are correct? (choose all that apply)",
    qZh: "关于 SDN 控制平面的下列哪些说法正确？（多选）",
    opts: [
      "the controller maintains the network state, such as link status and host information",
      "the data-plane switches keep simple flow tables and forward according to the installed match-plus-action entries",
      "OpenFlow is an example of a southbound API used to install flow entries",
      "each switch runs its own intra-domain routing protocol and computes the end-to-end path independently"
    ],
    optsZh: [
      "控制器维护网络状态，如链路状态与主机信息",
      "数据平面交换机维护简单的流表，按已安装的 match-plus-action 表项转发",
      "OpenFlow 是用于安装流表项的 southbound API 的一个例子",
      "每台交换机运行自己的域内路由协议并独立计算端到端路径"
    ],
    ans: [0, 1, 2],
    exp: "In SDN the intelligence is moved into a logically centralized controller that maintains the network state, decides paths and installs flow entries; the switches become simple fast forwarding devices that apply the installed match-plus-action rules received through a southbound API such as OpenFlow. Option 4 describes the traditional per-router control plane, which SDN explicitly replaces.",
    expZh: "在 SDN 中，智能被上移到逻辑集中的控制器：它维护网络状态、决定路径并下发流表项；交换机则成为简单的快速转发设备，执行通过 OpenFlow 之类 southbound API 收到的 match-plus-action 规则。第四个选项描述的是传统 per-router 控制平面，而这正是 SDN 要取代的。",
    tip: "SDN：控制器掌握状态与决策；交换机只装流表转发",
    diff: 2
  },
  {
    id: "ch5-025",
    ch: 5,
    sec: "5.6 ICMP: the Internet Control Message Protocol",
    type: "single",
    q: "What is ICMP used for?",
    qZh: "ICMP 用于什么？",
    opts: [
      "by hosts and routers to communicate network-layer information such as error reporting and echo request and reply",
      "to transport reliable byte streams between application processes",
      "to resolve an IP address into a MAC address inside a subnet",
      "to distribute link-state advertisements inside an autonomous system"
    ],
    optsZh: [
      "供主机与路由器传递网络层信息，如差错报告以及回送请求与回送应答",
      "在应用进程之间传输可靠的字节流",
      "在子网内把 IP 地址解析为 MAC 地址",
      "在自治系统内部传播链路状态通告"
    ],
    ans: [0],
    exp: "ICMP is the network-layer protocol used by hosts and routers to communicate network-layer information: it reports errors (destination unreachable, TTL expired) and supports echo request and echo reply, which ping uses. Reliable byte streams are TCP, address resolution is ARP, and link-state flooding within an AS is OSPF.",
    expZh: "ICMP 是供主机与路由器传递网络层信息的网络层协议：它报告差错（destination unreachable、TTL expired），并支持 echo request 与 echo reply，ping 正是基于后者。可靠字节流是 TCP 的职责，地址解析是 ARP，AS 内部的链路状态泛洪是 OSPF。",
    tip: "ICMP = 网络层差错报告 + echo（ping 的基础）",
    diff: 1
  },
  {
    id: "ch5-026",
    ch: 5,
    sec: "5.6 ICMP: the Internet Control Message Protocol",
    type: "single",
    q: "Which ICMP type and code value is sent by a router when a datagram's TTL expires?",
    qZh: "数据报的 TTL 归零时，路由器发送的 ICMP 类型与代码值是什么？",
    opts: [
      "type 11, code 0 (TTL expired)",
      "type 0, code 0 (echo reply)",
      "type 8, code 0 (echo request)",
      "type 3, code 3 (port unreachable)"
    ],
    optsZh: [
      "type 11、code 0（TTL expired，TTL 超时）",
      "type 0、code 0（echo reply，回送应答）",
      "type 8、code 0（echo request，回送请求）",
      "type 3、code 3（port unreachable，端口不可达）"
    ],
    ans: [0],
    exp: "The ICMP type and code fields identify the message: type 0 code 0 is echo reply, type 3 code 3 is port unreachable, type 8 code 0 is echo request, and type 11 code 0 is TTL expired. When a router decrements TTL to zero it discards the datagram and sends type 11 code 0 back to the source, which is exactly the mechanism Traceroute exploits.",
    expZh: "ICMP 的 type 与 code 字段标识报文种类：type 0 code 0 是 echo reply，type 3 code 3 是 port unreachable，type 8 code 0 是 echo request，type 11 code 0 是 TTL expired。路由器把 TTL 减到 0 时丢弃数据报，并向源端发送 type 11 code 0，这正是 Traceroute 所利用的机制。",
    tip: "TTL 超时 = type 11 code 0；不可达 = type 3；echo = type 8 / type 0",
    diff: 2
  },
  {
    id: "ch5-027",
    ch: 5,
    sec: "5.6 ICMP: the Internet Control Message Protocol",
    type: "single",
    q: "How does Traceroute determine the routers along the path to a destination, and why does it stop at the destination?",
    qZh: "Traceroute 如何确定到目的地的路径上的路由器？为什么到目的地时停止？",
    opts: [
      "it sends probes with increasing TTL values so each router in turn returns an ICMP TTL-expired message, and it stops when the destination returns ICMP port unreachable because the probe used a port no application listens on",
      "it sends ICMP echo requests with TTL equal to 255 and counts how many replies arrive",
      "it reads the full path from the AS-PATH attribute of BGP advertisements",
      "it uses ARP requests to each router so that each one returns its MAC address"
    ],
    optsZh: [
      "它发送 TTL 依次递增的探测报文，使沿途每台路由器轮流返回 ICMP TTL 超时报文；当目的主机因探测报文使用了无人监听的端口而返回 ICMP 端口不可达时即停止",
      "它发送 TTL 固定为 255 的 ICMP 回送请求，并统计收到的应答数量",
      "它从 BGP 通告的 AS-PATH 属性中读出完整路径",
      "它对沿途每台路由器发送 ARP 请求，让它们返回各自的 MAC 地址"
    ],
    ans: [0],
    exp: "Traceroute sends a series of UDP segments destined for an unused, very high port number with TTL set to 1, then 2, then 3, and so on. The n-th router in the path receives TTL 0 and returns ICMP type 11 code 0 (TTL expired), which reveals its address and the round-trip time. When the probe finally reaches the destination host, that host finds no application on the chosen port and returns ICMP type 3 code 3 (port unreachable), which tells Traceroute the path is complete.",
    expZh: "Traceroute 向一个未被使用的高端口号连续发送 UDP 报文段，TTL 依次设为 1、2、3……。路径上第 n 台路由器收到 TTL 0 后返回 ICMP type 11 code 0（TTL 超时），从而暴露其地址与往返时间。当探测报文最终到达目的主机时，该主机发现所选端口没有应用监听，便返回 ICMP type 3 code 3（端口不可达），Traceroute 由此判定路径已走完。",
    tip: "Traceroute：TTL 递增触发 type 11；目的端返回 type 3 code 3 结束",
    diff: 3
  },
  {
    id: "ch5-028",
    ch: 5,
    sec: "5.6 ICMP: the Internet Control Message Protocol",
    type: "multi",
    q: "Which statements about ICMP are correct? (choose all that apply)",
    qZh: "关于 ICMP 的下列哪些说法正确？（多选）",
    opts: [
      "ICMP messages are carried inside IP datagrams",
      "ping uses ICMP echo request and echo reply messages",
      "Traceroute relies on ICMP TTL-expired messages returned by routers",
      "ICMP is a transport-layer protocol used to carry application data"
    ],
    optsZh: [
      "ICMP 报文封装在 IP 数据报中传输",
      "ping 使用 ICMP 的 echo request 与 echo reply 报文",
      "Traceroute 依赖路由器返回的 ICMP TTL 超时报文",
      "ICMP 是用于承载应用数据的传输层协议"
    ],
    ans: [0, 1, 2],
    exp: "ICMP is technically part of the network layer: its messages are carried as the payload of IP datagrams. It provides error reporting (destination unreachable, TTL expired) and query messages (echo request and echo reply), which ping uses directly, while Traceroute exploits the TTL-expired errors. ICMP carries no application data, so option 4 is false.",
    expZh: "严格来说 ICMP 属于网络层：它的报文作为 IP 数据报的有效载荷传输。它提供差错报告（目标不可达、TTL 超时）与查询类报文（echo request、echo reply），ping 直接使用后者，Traceroute 则利用 TTL 超时差错。ICMP 不承载应用数据，故第四个选项错误。",
    tip: "ICMP 属网络层，封装在 IP 内；ping 用 echo，Traceroute 用 TTL 超时",
    diff: 2
  },
  {
    id: "ch5-029",
    ch: 5,
    sec: "5.7 network management and SNMP",
    type: "single",
    q: "How does an SNMP management station obtain detailed management data from a managed device?",
    qZh: "SNMP 管理站如何从被管设备获取详尽的管理数据？",
    opts: [
      "it sends GetRequest, GetNextRequest and GetBulkRequest messages to the agent, which reads the device MIB and answers with Response messages",
      "it reads the device log files over FTP and parses them locally",
      "it subscribes to OSPF link-state advertisements and extracts the management data",
      "it uses ICMP echo requests whose payload carries the requested object identifiers"
    ],
    optsZh: [
      "它向 agent 发送 GetRequest、GetNextRequest、GetBulkRequest 报文，代理读取设备的 MIB 并以 Response 报文答复",
      "它通过 FTP 读取设备日志文件并在本地解析",
      "它订阅 OSPF 的链路状态通告并从中提取管理数据",
      "它使用 ICMP 回送请求，把所需的对象标识写在有效载荷里"
    ],
    ans: [0],
    exp: "The SNMP manager runs on a management station and the agent runs on the managed device: the manager asks for managed objects in the device MIB using GetRequest, GetNextRequest (for table traversal) and GetBulkRequest, sets values with SetRequest, and the agent replies with Response messages. The agent can also send unsolicited Trap messages, for example to report a failed interface.",
    expZh: "SNMP manager 运行在管理站上，agent 运行在被管设备上：manager 用 GetRequest、GetNextRequest（用于遍历表）和 GetBulkRequest 索取设备 MIB 中的管理对象，用 SetRequest 设置取值，agent 以 Response 报文答复。agent 也可以主动发送 Trap 报文，例如报告某个接口故障。",
    tip: "SNMP：manager ↔ agent，请求 MIB 用 Get*，异常主动 Trap",
    diff: 1
  },
  {
    id: "ch5-030",
    ch: 5,
    sec: "5.7 network management and SNMP",
    type: "multi",
    q: "Which statements about network management and SNMP are correct? (choose all that apply)",
    qZh: "关于 network management 与 SNMP 的下列哪些说法正确？（多选）",
    opts: [
      "the MIB organizes the management data of a device as a set of managed objects",
      "Trap messages are sent by the agent without an explicit request from the manager",
      "SetRequest lets the manager modify MIB values on a managed device",
      "SNMP is the protocol that carries OSPF link-state advertisements between routers"
    ],
    optsZh: [
      "MIB 把设备的管理数据组织为一组 managed objects（被管对象）",
      "Trap 报文由 agent 主动发送，无需 manager 显式请求",
      "SetRequest 允许 manager 修改被管设备上的 MIB 取值",
      "SNMP 是在路由器之间承载 OSPF 链路状态通告的协议"
    ],
    ans: [0, 1, 2],
    exp: "The network management framework consists of a managing server, managed devices with an SNMP agent, the MIB that structures the device data as managed objects, and the SNMP protocol with its six message types: GetRequest, GetNextRequest, GetBulkRequest, SetRequest, Response and Trap. Traps are agent-initiated notifications, SetRequest writes MIB values, and OSPF is a completely separate routing protocol, so option 4 is false.",
    expZh: "网络管理体系由管理服务器、带 SNMP agent 的被管设备、把设备数据组织为 managed objects 的 MIB，以及含六种报文的 SNMP 协议组成：GetRequest、GetNextRequest、GetBulkRequest、SetRequest、Response 与 Trap。Trap 是 agent 主动发出的通知，SetRequest 用于写 MIB，OSPF 则是完全独立的路由协议，故第四个选项错误。",
    tip: "管理框架 = manager + agent + MIB + SNMP（含 Trap 主动上报）",
    diff: 2
  }
]);
