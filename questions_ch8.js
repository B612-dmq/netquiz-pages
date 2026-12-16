window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: 'ch8-001',
    ch: 8,
    sec: '8.1',
    type: 'single',
    q: 'Which security goal is achieved when only the sender and the intended receiver can understand the contents of a message?',
    qZh: '当只有发送方和预期接收方能读懂报文内容时，实现的是哪一项安全目标？',
    opts: [
      'Confidentiality',
      'Authentication',
      'Message integrity',
      'Access and availability'
    ],
    optsZh: [
      '机密性（confidentiality）',
      '身份鉴别（authentication）',
      '报文完整性（message integrity）',
      '访问与可用性（access and availability）'
    ],
    ans: [0],
    exp: 'Confidentiality hides the contents from Trudy: the plaintext is turned into ciphertext, and only the sender and the intended receiver hold the key needed to recover it.',
    expZh: '机密性把明文变成密文，只有持有密钥的收发双方能还原内容，从而对 Trudy 隐藏报文内容。',
    tip: '加密解决机密性，不解决认证与完整性',
    diff: 1
  },
  {
    id: 'ch8-002',
    ch: 8,
    sec: '8.1',
    type: 'tf',
    q: 'When Trudy injects a message into a connection and claims to be Alice, she is attacking the authentication goal.',
    qZh: 'Trudy 向连接中注入报文并声称自己是 Alice，此时她攻击的是身份鉴别这一安全目标。',
    opts: ['True', 'False'],
    optsZh: ['正确', '错误'],
    ans: [0],
    exp: 'Authentication means the two parties can confirm who they are talking to, so impersonation targets authentication, whereas eavesdropping targets confidentiality and modification targets message integrity.',
    expZh: '身份鉴别使双方确认对方身份，故假冒身份攻击认证目标；窃听攻击机密性，篡改攻击完整性。',
    tip: '假冒身份攻击认证目标',
    diff: 2
  },
  {
    id: 'ch8-003',
    ch: 8,
    sec: '8.2',
    type: 'single',
    q: 'Which pair of values correctly describes DES?',
    qZh: '下面哪一组数值正确描述了 DES？',
    opts: [
      'A 64-bit block size and a 56-bit key',
      'A 128-bit block size and a 128-bit key',
      'A 64-bit block size and a 128-bit key',
      'A 128-bit block size and a 56-bit key'
    ],
    optsZh: [
      '分组 64 比特，密钥 56 比特',
      '分组 128 比特，密钥 128 比特',
      '分组 64 比特，密钥 128 比特',
      '分组 128 比特，密钥 56 比特'
    ],
    ans: [0],
    exp: 'DES is a symmetric block cipher that works on 64-bit blocks with a 56-bit key, and AES is the 128-bit block cipher with 128, 192 or 256-bit keys that replaced it.',
    expZh: 'DES 是按 64 比特分组、56 比特密钥的对称分组密码；取代它的 AES 分组 128 比特，密钥可选 128/192/256 比特。',
    tip: 'DES 56位密钥；AES 128位分组',
    diff: 1
  },
  {
    id: 'ch8-004',
    ch: 8,
    sec: '8.2',
    type: 'single',
    q: 'With RSA parameters p = 5, q = 11 and e = 3, what is the ciphertext for the message m = 12?',
    qZh: 'RSA 参数取 p = 5、q = 11、e = 3 时，对报文 m = 12 加密得到的密文是多少？',
    opts: ['23', '12', '27', '45'],
    optsZh: ['23', '12', '27', '45'],
    ans: [0],
    exp: 'n = p*q = 55, and 12^3 = 1728 = 31*55 + 23, so c = m^e mod n = 23. The value 27 is d, because 3*27 = 81 = 2*40 + 1.',
    expZh: 'n=p*q=55，12^3=1728=31×55+23，故 c=23。27 是私钥 d，因 3×27=81=2×40+1。',
    tip: 'c=m^e mod n，n=pq',
    diff: 3
  },
  {
    id: 'ch8-005',
    ch: 8,
    sec: '8.2',
    type: 'multi',
    q: 'Which statements about public key cryptography are correct? (Choose all that apply)',
    qZh: '关于公钥密码，下列哪些说法正确？（多选）',
    opts: [
      'RSA encryption computes c = m^e mod n, with n = p*q and the public pair (n, e)',
      'Diffie-Hellman lets two parties derive a shared symmetric key over an insecure channel',
      'RSA decryption uses the public exponent e together with the public modulus n',
      'Diffie-Hellman alone authenticates the participants, so no signature or certificate is needed',
      'Public key operations are far slower than DES or AES, so they usually carry only a session key'
    ],
    optsZh: [
      'RSA 加密计算 c = m^e mod n，其中 n = p*q，公钥为 (n, e)',
      'Diffie-Hellman 让双方在不安全信道上协商出共享的对称密钥',
      'RSA 解密使用公开指数 e 与公开模数 n',
      'Diffie-Hellman 本身就能认证参与者，因此不需要签名或证书',
      '公钥运算比 DES 或 AES 慢得多，因此通常只用于承载会话密钥'
    ],
    ans: [0, 1, 4],
    exp: 'RSA decrypts with the private exponent d, since e*d = 1 mod (p-1)(q-1), so option 3 is wrong; plain Diffie-Hellman has no authentication and falls to a man-in-the-middle, so option 4 is wrong.',
    expZh: 'RSA 解密用私钥 d，由 e×d≡1 mod (p-1)(q-1) 求得；DH 无认证，易受中间人攻击，故两项均错。',
    tip: '解密用 d；DH 需签名才能防中间人',
    diff: 3
  },
  {
    id: 'ch8-006',
    ch: 8,
    sec: '8.3',
    type: 'single',
    q: 'How does Alice create a digital signature for a message digest so that Bob can verify the message really comes from her?',
    qZh: '为了让 Bob 能验证报文确实来自 Alice，她如何对报文摘要生成数字签名？',
    opts: [
      'She encrypts the digest with her own private key, and Bob decrypts it with her public key',
      'She encrypts the digest with her own public key, and Bob decrypts it with her private key',
      'She encrypts the digest with the Bob public key, and Bob decrypts it with the Bob private key',
      'She encrypts the whole message with the Bob public key and keeps no digest'
    ],
    optsZh: [
      '她用自己的私钥加密摘要，Bob 用她的公钥解密验证',
      '她用自己的公钥加密摘要，Bob 用她的私钥解密验证',
      '她用 Bob 的公钥加密摘要，Bob 用自己的私钥解密验证',
      '她用 Bob 的公钥加密整个报文，不保留摘要'
    ],
    ans: [0],
    exp: 'A signature is the digest encrypted with the signer private key, so anyone can check it with the signer public key. Only Alice holds her private key, which also gives non-repudiation.',
    expZh: '数字签名是用签名者私钥加密的摘要，任何人可用其公钥验证；只有 Alice 持有私钥，因此同时具备不可否认性。',
    tip: '签名用私钥，验证用公钥',
    diff: 1
  },
  {
    id: 'ch8-007',
    ch: 8,
    sec: '8.3',
    type: 'single',
    q: 'Which pair gives the digest lengths produced by MD5 and SHA-1?',
    qZh: 'MD5 与 SHA-1 生成的摘要长度分别是多少？',
    opts: [
      'MD5 produces 128 bits and SHA-1 produces 160 bits',
      'MD5 produces 160 bits and SHA-1 produces 128 bits',
      'Both produce 128 bits',
      'MD5 produces 256 bits and SHA-1 produces 160 bits'
    ],
    optsZh: [
      'MD5 为 128 比特，SHA-1 为 160 比特',
      'MD5 为 160 比特，SHA-1 为 128 比特',
      '两者都是 128 比特',
      'MD5 为 256 比特，SHA-1 为 160 比特'
    ],
    ans: [0],
    exp: 'MD5 outputs a 128-bit message digest and SHA-1 a 160-bit one; both are one-way and collision resistant hash functions used inside MACs and digital signatures.',
    expZh: 'MD5 输出 128 比特摘要，SHA-1 输出 160 比特摘要；两者都是单向、抗碰撞的哈希函数，用于 MAC 与数字签名。',
    tip: 'MD5 128位，SHA-1 160位',
    diff: 1
  },
  {
    id: 'ch8-008',
    ch: 8,
    sec: '8.4',
    type: 'single',
    q: 'In ap4.0 Alice sends a nonce R and Bob signs it. What attack does this counter?',
    qZh: '在 ap4.0 中 Alice 发送随机数 nonce R，由 Bob 对其签名。这防范的是哪种攻击？',
    opts: [
      'A playback attack in which Trudy resends a recorded exchange',
      'A denial of service attack that floods the server',
      'A hash collision found in the shared digest',
      'Eavesdropping on the password as it crosses the link'
    ],
    optsZh: [
      '重放攻击：Trudy 重新发送此前录制下的交互内容',
      '泛洪服务器的拒绝服务攻击',
      '共享摘要中出现的哈希碰撞',
      '在链路上窃听明文口令'
    ],
    ans: [0],
    exp: 'A nonce is a number used only once, so a recorded reply to an old nonce is stale; ap4.0 thus defeats playback, while ap3.1 defeats playback only with the shared key and hash.',
    expZh: 'nonce 是一次性随机数，对旧 nonce 的录制应答即为过期；ap4.0 因此能防重放，而 ap3.1 靠共享密钥加哈希也防重放。',
    tip: 'nonce 一次性，防重放',
    diff: 2
  },
  {
    id: 'ch8-009',
    ch: 8,
    sec: '8.4',
    type: 'tf',
    q: 'In ap2.0 Bob trusts the source IP address carried in the datagram as evidence that the sender is really Alice.',
    qZh: '在 ap2.0 中，Bob 信赖数据报里的源 IP 地址，以此作为发送方确实是 Alice 的证据。',
    opts: ['True', 'False'],
    optsZh: ['正确', '错误'],
    ans: [0],
    exp: 'ap2.0 does check the source IP address, but Trudy can spoof that address, so the check is worthless; ap3.0 instead sends a hash of the password so the password itself is not revealed.',
    expZh: 'ap2.0 确实校验源 IP，但 Trudy 可以伪造（IP spoofing），该校验无效；ap3.0 改为发送口令的哈希，避免口令泄露。',
    tip: 'ap2.0 靠IP背书，可被伪造',
    diff: 2
  },
  {
    id: 'ch8-010',
    ch: 8,
    sec: '8.4',
    type: 'multi',
    q: 'Which statements about the end-point authentication protocols ap1.0 to ap5.0 are correct? (Choose all that apply)',
    qZh: '关于端点鉴别协议 ap1.0 至 ap5.0，下列哪些说法正确？（多选）',
    opts: [
      'ap3.0 sends a hash of the password so an eavesdropper cannot learn the password itself',
      'ap3.1 adds a shared secret key to the hash, so replaying a recorded hash fails',
      'ap4.0 uses a nonce so that every authentication exchange is fresh',
      'ap5.0 uses a certificate from a certification authority to bind the public key to Bob',
      'ap1.0 already prevents playback attacks because the password is sent in cleartext'
    ],
    optsZh: [
      'ap3.0 发送口令的哈希，窃听者无法直接得到口令本身',
      'ap3.1 在哈希中加入共享密钥，重放录制下来的哈希会失败',
      'ap4.0 使用 nonce，使每次鉴别交互都是新鲜的',
      'ap5.0 用认证机构签发的证书把公钥与 Bob 绑定',
      'ap1.0 直接发送明文口令，因此已经能防止重放攻击'
    ],
    ans: [0, 1, 2, 3],
    exp: 'ap1.0 sends the password in cleartext, so Trudy reads and replays it; each later version fixes one hole, and ap5.0 finally uses certificates so Trudy cannot substitute her own public key.',
    expZh: 'ap1.0 明文口令可被窃听并重放；后续版本逐一修补漏洞，ap5.0 最终用证书防止 Trudy 替换成自己的公钥。',
    tip: 'ap1→ap5 依次补漏洞',
    diff: 3
  },
  {
    id: 'ch8-011',
    ch: 8,
    sec: '8.5',
    type: 'single',
    q: 'How does PGP combine symmetric and public key encryption to send a secure e-mail?',
    qZh: 'PGP 如何结合对称加密与公钥加密来发送安全电子邮件？',
    opts: [
      'The message is encrypted with a one-time symmetric session key, and that session key is encrypted with the receiver public key',
      'The message is encrypted with the receiver public key, and the signature is encrypted with a symmetric key',
      'The message is encrypted with the sender public key, and the session key is encrypted with the sender private key',
      'The message is sent in cleartext and only the digest is encrypted'
    ],
    optsZh: [
      '报文用一次性对称会话密钥加密，会话密钥再用接收方公钥加密',
      '报文用接收方公钥加密，签名用对称密钥加密',
      '报文用发送方公钥加密，会话密钥用发送方私钥加密',
      '报文以明文发送，只对摘要加密'
    ],
    ans: [0],
    exp: 'This hybrid scheme, K_S(m) plus K_B(K_S), keeps the fast symmetric cipher for the bulk data and uses the slower public key operation only for a short session key.',
    expZh: '混合方案为 K_S(m) 与 K_B(K_S)：大数据用快速对称密码，公钥运算只用于加密短会话密钥。',
    tip: '对称加密报文，公钥封装会话密钥',
    diff: 2
  },
  {
    id: 'ch8-012',
    ch: 8,
    sec: '8.5',
    type: 'tf',
    q: 'In secure e-mail Alice signs the message with her private key first, and then the message plus signature are encrypted for confidentiality.',
    qZh: '在安全电子邮件中，Alice 先用自己的私钥对报文签名，然后再把报文与签名一起加密以保证机密性。',
    opts: ['True', 'False'],
    optsZh: ['正确', '错误'],
    ans: [0],
    exp: 'Signing first preserves the evidence of origin, then the whole block is encrypted under a fresh session key, which itself is wrapped with the receiver public key.',
    expZh: '先签名以保留来源证据，再整体用新会话密钥加密，会话密钥再用接收方公钥封装。',
    tip: '先签名后加密，签名不能被他人替换',
    diff: 2
  },
  {
    id: 'ch8-013',
    ch: 8,
    sec: '8.6',
    type: 'single',
    q: 'How many keys does the TLS key block provide, and how are they used?',
    qZh: 'TLS 的密钥块共提供几个密钥，如何使用？',
    opts: [
      'Four keys: one encryption key and one MAC key for each direction',
      'Two keys: a single encryption key and a single MAC key shared by both directions',
      'Three keys: encryption key, MAC key and the pre-master secret',
      'One key: the master secret is used directly as the encryption key'
    ],
    optsZh: [
      '四个密钥：每个方向各一个加密密钥和一个 MAC 密钥',
      '两个密钥：两个方向共用一个加密密钥和一个 MAC 密钥',
      '三个密钥：加密密钥、MAC 密钥和 pre-master secret',
      '一个密钥：直接用 master secret 作为加密密钥'
    ],
    ans: [0],
    exp: 'The key block holds E_B and M_B for the server direction and E_A and M_A for the client direction, derived from the master secret plus the client and server nonces.',
    expZh: '密钥块含服务端方向的 E_B、M_B 与客户端方向的 E_A、M_A，均由 master secret 加上双方 nonce 推导得出。',
    tip: '四个密钥：两方向各一对 E、M',
    diff: 2
  },
  {
    id: 'ch8-014',
    ch: 8,
    sec: '8.6',
    type: 'multi',
    q: 'Which operations does the TLS record protocol perform on outgoing application data? (Choose all that apply)',
    qZh: 'TLS 记录协议对发出的应用数据执行哪些操作？（多选）',
    opts: [
      'Fragment the data into records of manageable size',
      'Compute a MAC over the record using the negotiated MAC key',
      'Encrypt the record with the negotiated encryption key',
      'Sign every record with the server private key for non-repudiation',
      'Recompute the master secret for each record that is sent'
    ],
    optsZh: [
      '把数据切分成大小可控的记录',
      '用协商好的 MAC 密钥对记录计算 MAC',
      '用协商好的加密密钥对记录加密',
      '为不可否认性用服务端私钥对每条记录签名',
      '为每条发送的记录重新计算 master secret'
    ],
    ans: [0, 1, 2],
    exp: 'The record protocol fragments, optionally compresses, appends a MAC computed with the MAC key and encrypts with the encryption key; the handshake, not the record protocol, sets up the master secret and keys.',
    expZh: '记录协议依次分片、追加 MAC、再加密；master secret 与密钥由握手阶段生成。',
    tip: '记录协议：分片 → MAC → 加密',
    diff: 2
  },
  {
    id: 'ch8-015',
    ch: 8,
    sec: '8.7',
    type: 'single',
    q: 'What is the essential difference between the IPsec AH and ESP protocols?',
    qZh: 'IPsec 中 AH 与 ESP 两个协议的本质区别是什么？',
    opts: [
      'Both authenticate and detect modification, but only ESP can encrypt the payload for confidentiality',
      'AH encrypts the payload, while ESP only authenticates it',
      'AH works only in tunnel mode, while ESP works only in transport mode',
      'AH is used for e-mail, while ESP is used for VPN tunnels'
    ],
    optsZh: [
      '两者都能认证并检测篡改，但只有 ESP 能加密载荷提供机密性',
      'AH 加密载荷，ESP 只做认证',
      'AH 只能用于隧道模式，ESP 只能用于传输模式',
      'AH 用于电子邮件，ESP 用于 VPN 隧道'
    ],
    ans: [0],
    exp: 'AH inserts a header with a hash over the datagram but leaves the payload readable; ESP adds encryption, and it can also be used in either transport or tunnel mode.',
    expZh: 'AH 在头部放入对数据报计算的哈希，载荷仍可读；ESP 提供加密，且两种模式都可用。',
    tip: 'AH 不加密，ESP 加密，二者都认证',
    diff: 1
  },
  {
    id: 'ch8-016',
    ch: 8,
    sec: '8.7',
    type: 'multi',
    q: 'Which statements about IPsec transport mode and tunnel mode are correct? (Choose all that apply)',
    qZh: '关于 IPsec 传输模式与隧道模式，下列哪些说法正确？（多选）',
    opts: [
      'In transport mode the original IP header stays visible and only part of the datagram is protected',
      'In tunnel mode the whole original datagram becomes the payload of a new datagram with a new IP header',
      'In tunnel mode the added outer IP header costs another 20 bytes before the ESP overhead',
      'Transport mode encrypts the original IP header together with the payload',
      'Tunnel mode can only be used between two hosts on the same subnet'
    ],
    optsZh: [
      '传输模式保留原 IP 头部可见，只保护数据报的一部分',
      '隧道模式把整个原数据报当作新数据报的载荷，并加新的 IP 头部',
      '隧道模式新增的外层 IP 头部占 20 字节，另加 ESP 开销',
      '传输模式会把原 IP 头部与载荷一起加密',
      '隧道模式只能用于同一子网内的两台主机之间'
    ],
    ans: [0, 1, 2],
    exp: 'Transport mode protects the upper-layer payload and keeps the original addresses visible, while tunnel mode encapsulates the entire datagram behind a new 20-byte IP header, which is what VPN gateways do.',
    expZh: '传输模式保护上层载荷、原地址可见；隧道模式把整个数据报封装在新的 20 字节 IP 头部之后，VPN 网关正是这样用的。',
    tip: '传输模式护载荷，隧道模式整包封装换头',
    diff: 3
  },
  {
    id: 'ch8-017',
    ch: 8,
    sec: '8.7',
    type: 'single',
    q: 'In IPsec, what does the Security Parameter Index carried in the AH or ESP header identify?',
    qZh: 'IPsec 中 AH 或 ESP 头部携带的 SPI（Security Parameter Index）标识什么？',
    opts: [
      'The security association that the receiver must use to process the datagram',
      'The public key of the sending host',
      'The sequence number of the datagram inside the current association',
      'The IP address of the certification authority that issued the keys'
    ],
    optsZh: [
      '接收方处理该数据报时必须使用的安全关联（security association）',
      '发送主机的公钥',
      '该数据报在当前关联内的序号',
      '签发密钥的认证机构 IP 地址'
    ],
    ans: [0],
    exp: 'The receiver combines the SPI, the destination address and the protocol to look up the SA in its security association database, which gives the keys and algorithms to apply.',
    expZh: '接收方用 SPI、目的地址与协议三元组在 SAD 中查出安全关联，从而得到应使用的密钥与算法。',
    tip: 'SPI+目的地址+协议→SA',
    diff: 2
  },
  {
    id: 'ch8-018',
    ch: 8,
    sec: '8.8',
    type: 'single',
    q: 'A WEP sender emits 100 frames per second and the 24-bit IV space has 2^24 = 16,777,216 values. Roughly how long until IVs start repeating?',
    qZh: '某 WEP 发送方每秒发送 100 帧，24 比特 IV 空间共 2^24 = 16,777,216 个取值。大约多久后 IV 开始重复？',
    opts: [
      'About 47 hours',
      'About 47 minutes',
      'About 4.7 days',
      'About 47 seconds'
    ],
    optsZh: [
      '约 47 小时',
      '约 47 分钟',
      '约 4.7 天',
      '约 47 秒'
    ],
    ans: [0],
    exp: '2^24 / 100 = 167,772 seconds, which is about 46.6 hours; after the IV wraps, keystreams repeat and Trudy can recover plaintext and forge frames.',
    expZh: '2^24 ÷ 100 = 167,772 秒 ≈ 46.6 小时；IV 回绕后密钥流重复，Trudy 可还原明文并伪造帧。',
    tip: '24 位 IV 空间小 → 密钥流复用',
    diff: 3
  },
  {
    id: 'ch8-019',
    ch: 8,
    sec: '8.8',
    type: 'single',
    q: 'How does 802.11i (WPA2) obtain fresh keys for each session?',
    qZh: '802.11i（WPA2）如何为每次会话获得新鲜的密钥？',
    opts: [
      'It runs EAP authentication with an authentication server and a four-way handshake that derives the pairwise key',
      'It relies on the static WEP key stored in the access point and the client',
      'It encrypts the IV with the master key so that IVs never repeat',
      'It distributes one shared key to all clients of the basic service set'
    ],
    optsZh: [
      '用 EAP 与认证服务器完成鉴别，再通过四次握手推导出成对密钥',
      '依赖接入点与客户端中静态配置的 WEP 密钥',
      '用主密钥加密 IV，使 IV 永不重复',
      '把一个共享密钥分发给该基本服务集内的所有客户端'
    ],
    ans: [0],
    exp: '802.11i separates authentication (EAP, often over EAPoL to a RADIUS server) from key derivation: the four-way handshake yields a fresh pairwise key per session, unlike the static WEP key.',
    expZh: '把鉴别（EAP 经 EAPoL 到 RADIUS）与密钥推导分开，四次握手生成新鲜成对密钥，不同于静态 WEP 密钥。',
    tip: 'EAP 鉴别 + 四次握手派生会话密钥',
    diff: 2
  },
  {
    id: 'ch8-020',
    ch: 8,
    sec: '8.8',
    type: 'multi',
    q: 'Which statements about firewalls and intrusion detection systems are correct? (Choose all that apply)',
    qZh: '关于防火墙与入侵检测系统，下列哪些说法正确？（多选）',
    opts: [
      'A stateless packet filter decides on each datagram alone, using an access control list of header fields',
      'A stateful packet filter keeps a connection table, so it can admit return traffic for a session started from inside',
      'An application gateway filters and relays traffic at the application layer, for example HTTP',
      'An IDS inspects payloads for known attack signatures and raises alarms without necessarily dropping packets',
      'A stateless packet filter can tell whether a datagram belongs to an existing TCP connection'
    ],
    optsZh: [
      '无状态分组过滤器逐包独立判断，依据头部字段的访问控制列表（ACL）',
      '有状态分组过滤器维护连接表，可放行由内网发起的会话的返回流量',
      '应用网关在应用层过滤并中继流量，例如 HTTP',
      'IDS 检查载荷中的已知攻击特征并告警，但不一定丢包',
      '无状态分组过滤器能判断数据报是否属于已存在的 TCP 连接'
    ],
    ans: [0, 1, 2, 3],
    exp: 'A stateless filter sees each datagram in isolation and cannot know about existing connections, which is exactly what the stateful table adds; an IDS detects and alarms, while an IPS also blocks.',
    expZh: '无状态过滤器孤立看每个数据报，无法判断是否属于已有连接，这正是状态表带来的能力；IDS 只检测告警，IPS 才会阻断。',
    tip: '无状态看 ACL，有状态看连接表',
    diff: 3
  }
]);
