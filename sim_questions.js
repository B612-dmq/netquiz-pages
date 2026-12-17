/* ============================================================
   同类错题（相似变体）题库 · SIM_BANK
   ------------------------------------------------------------
   维护规则（后续追加新错题的变体时照此写）：
   1) 每一组 = 一道原型错题 + 2~4 道同考点变体；同组用同一个 simOf 值。
   2) 变体不能只改数字：必须改变提问视角或条件（反向设计 / 剩余容量 /
      可行性判断 / 多选辨析等），但考的核心概念一致。
   3) 字段与 questions_chN.js 完全一致：
      id / ch / sec / type / q / qZh / opts / optsZh / ans / exp / expZh / tip / diff
      额外 4 个字段（本模块专用，渲染时展示）：
      simOf    分组键
      simTitle 分组标题（中文）
      variant  该变体与原型的关系（中文，一句话）
      srcQ / srcZh / srcAns  原型题干（英文）/ 中文 / 原型答案，仅分组头部展示
   4) id 统一为 sim-xxx-001 形式，不得与主题库 ch{N}-xxx 冲突。
   5) q / opts / exp 仅英文，不得含汉字；exp <= 45 词，expZh <= 70 字，tip <= 20 字。
   6) 追加后运行 temp\check_sim.js 做字段校验。
   ============================================================ */
window.SIM_BANK = window.SIM_BANK || [];

/* ---- 组 1：电路交换 · 环形拓扑 2 跳连接容量（原型：Kurose 1.3 顺时针 2-hop 最大连接数） ---- */
window.SIM_BANK.push([
  {
    id: 'sim-cs-001', ch: 1, sec: '1.3', type: 'single', diff: 2,
    simOf: 'circuit-switch-ring-2hop',
    simTitle: '电路交换 · 环形拓扑 2 跳连接容量',
    srcQ: 'Suppose that every connection requires 2 consecutive hops, and calls are connected clockwise (A to C, B to D, C to A, D to B). What is the maximum number of connections that can be ongoing in the network at any one time?',
    srcZh: '四台交换机顺时针成环，每条连接需 2 段连续线路且只按顺时针建立，求任意时刻最多可同时进行的连接数。',
    srcAns: '原型答案 31（见图）',
    variant: '反向设计：给定四向需求，反推每条链路至少要几条电路（不再求连接数上限）。',
    q: 'Switches A, B, C and D form a clockwise ring (links A-B, B-C, C-D, D-A). Every call occupies exactly 2 consecutive links and is set up clockwise only. A traffic plan must carry, at the same time, 15 calls A-to-C, 10 calls C-to-A, 20 calls B-to-D and 12 calls D-to-B. If all four links are provisioned with the same number of circuits N, what is the smallest N that makes the plan feasible?',
    qZh: '交换机 A、B、C、D 顺时针成环，每条连接占 2 段连续线路且只能顺时针建立。现需同时承载：A→C 15 条、C→A 10 条、B→D 20 条、D→B 12 条。若四条链路的电路数相同均为 N，N 最小取多少才能满足需求？',
    opts: [
      '27 circuits, because A-B carries 15 + 12 calls',
      '30 circuits, because C-D carries 10 + 20 calls',
      '35 circuits, because B-C carries 15 + 20 calls',
      '45 circuits, because 15 + 10 + 20 + 12 must all fit'
    ],
    optsZh: [
      '27 条：只要看 A–B 承载的 15 + 12',
      '30 条：只要看 C–D 承载的 10 + 20',
      '35 条：B–C 承载 15 + 20，是最忙链路',
      '45 条：四向需求总和都要装进每条链路'
    ],
    ans: [2],
    exp: 'Link B-C carries both A-to-C (15) and B-to-D (20) demands, so it needs 35 circuits. A-B needs 27, C-D 30, D-A 22. Equal links mean N equals the busiest link load: 35.',
    expZh: 'B→D 与 A→C 都经过 B–C，故 B–C 需 15+20=35 条；A–B 需 27、C–D 需 30、D–A 需 22。各链路电路数相同，N 取最忙链路，即 35。',
    tip: '每条调用占两跳，按链路求和取最大'
  },
  {
    id: 'sim-cs-002', ch: 1, sec: '1.3', type: 'single', diff: 3,
    simOf: 'circuit-switch-ring-2hop',
    simTitle: '电路交换 · 环形拓扑 2 跳连接容量',
    srcQ: 'Suppose that every connection requires 2 consecutive hops, and calls are connected clockwise (A to C, B to D, C to A, D to B). What is the maximum number of connections that can be ongoing in the network at any one time?',
    srcZh: '四台交换机顺时针成环，每条连接需 2 段连续线路且只按顺时针建立，求任意时刻最多可同时进行的连接数。',
    srcAns: '原型答案 31（见图）',
    variant: '条件加码：先有连接占用容量，再问还能接入多少条（多流竞争，不能简单相加）。',
    q: 'In the same clockwise ring, A-B has 12 circuits, B-C has 20, C-D has 15 and D-A has 10. Every call takes exactly 2 consecutive hops clockwise. Right now 8 calls A-to-C and 6 calls C-to-A are already established. At most how many more clockwise 2-hop calls, in any of the four directions, can be admitted simultaneously?',
    qZh: '同一顺时针环网中，A–B 有 12 条电路、B–C 20 条、C–D 15 条、D–A 10 条，每条连接固定占 2 段连续线路。当前已建立 8 条 A→C 和 6 条 C→A。此时四个方向上最多还能再同时接入多少条连接？',
    opts: ['9', '12', '13', '14'],
    optsZh: [
      '9 条（只按最紧的链路估算）',
      '12 条（把四个方向各自剩余直接相加的部分）',
      '13 条（受 A–B 与 D–A 双重瓶颈约束的上限）',
      '14 条（剩余总电路数除以 2）'
    ],
    ans: [2],
    exp: 'Free circuits: A-B 4, B-C 12, C-D 9, D-A 4. Let x, y, z, w be A-to-C, C-to-A, B-to-D, D-to-B calls: x+w<=4, y+w<=4, x+z<=12, y+z<=9. x=4, y=1, z=8 gives 13; 14 is infeasible.',
    expZh: '先扣掉已占用：AB4/BC12/CD9/DA4。四向新增受 x+w≤4、y+w≤4、x+z≤12、y+z≤9 制约，最优 13，14 无解。',
    tip: '剩余容量下多流竞争，需联立约束'
  },
  {
    id: 'sim-cs-003', ch: 1, sec: '1.3', type: 'multi', diff: 3,
    simOf: 'circuit-switch-ring-2hop',
    simTitle: '电路交换 · 环形拓扑 2 跳连接容量',
    srcQ: 'Suppose that every connection requires 2 consecutive hops, and calls are connected clockwise (A to C, B to D, C to A, D to B). What is the maximum number of connections that can be ongoing in the network at any one time?',
    srcZh: '四台交换机顺时针成环，每条连接需 2 段连续线路且只按顺时针建立，求任意时刻最多可同时进行的连接数。',
    srcAns: '原型答案 31（见图）',
    variant: '概念辨析：把「上限怎么来」「瓶颈在哪条链路」「能否绕过单向约束」拆成多选判断。',
    q: 'In a clockwise ring A-B-C-D-A, links A-B and C-D each have 10 circuits while B-C and D-A each have 6. Every call occupies exactly 2 consecutive links. Which statements are true?',
    qZh: '在顺时针环网 A-B-C-D-A 中，A–B 与 C–D 各有 10 条电路，B–C 与 D–A 各有 6 条，每条连接固定占 2 段连续线路。下列哪些说法正确？',
    opts: [
      'With clockwise routing only, A-to-C and C-to-A calls together cannot exceed 12, because B-C and D-A have only 6 circuits each.',
      'To carry 8 calls from A to C clockwise, link B-C must be upgraded to at least 8 circuits.',
      'Since A-B and C-D each have 10 circuits, the ring can hold 20 calls at any one time.',
      'If counter-clockwise routing such as A-D-C is also allowed, up to 12 calls from A to C can be carried without upgrading any link.'
    ],
    optsZh: [
      '仅顺时针时，A→C 与 C→A 合计不会超过 12 条，因为 B–C 与 D–A 各只有 6 条。',
      '若要顺时针承载 8 条 A→C，B–C 至少要扩到 8 条电路。',
      '既然 A–B 与 C–D 各有 10 条，环网任意时刻可容纳 20 条连接。',
      '若同时允许 A-D-C 这类逆时针路由，则不改任何链路也能承载最多 12 条 A→C。'
    ],
    ans: [0, 1, 3],
    exp: 'Clockwise, A-to-C is capped at min(10, 6) = 6 and C-to-A at 6, so 12 total; 20 ignores the 6-circuit bottleneck. Eight A-to-C calls need 8 circuits on B-C. The reverse path A-D-C adds 6 more, reaching 12.',
    expZh: '顺时针 A→C、C→A 各 6 条，合计上限 12，说 20 忽略了 6 条瓶颈；8 条 A→C 需 B–C≥8；逆时针 A–D–C 可再补 6 条，共 12。',
    tip: '顺/逆时针两条路径链路互不重叠'
  }
]);
