window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push([
  {
    id: "ch2-001",
    ch: 2,
    sec: "2.1 principles of network applications",
    type: "single",
    q: "In a client-server architecture, which statement is correct?",
    qZh: "关于 client-server（客户-服务器）体系结构，下列哪一项正确？",
    opts: [
      "clients request service from an always-on server, and clients do not communicate directly with each other",
      "peers communicate directly with each other and are only intermittently connected",
      "there is no always-on server, so every peer must be permanently online",
      "the server must be located in the same subnet as all of its clients"
    ],
    optsZh: [
      "客户向一直在线（always-on）的服务器请求服务，客户之间不直接通信",
      "对等方（peer）彼此直接通信，并且只是间歇性连接",
      "没有一直在线的服务器，因此每个对等方都必须永久在线",
      "服务器必须与它的所有客户位于同一个子网内"
    ],
    ans: [0],
    exp: "The courseware defines three features of the client-server architecture: (1) an always-on server, (2) clients request service from that server, and (3) clients do not communicate directly with each other. Direct peer communication and intermittent connectivity are features of the peer-to-peer architecture, and there is no requirement that server and clients share a subnet.",
    expZh: "课件给出了 client-server 体系结构的三个特征：①始终在线的服务器；②客户向该服务器请求服务；③客户之间不直接通信。对等方直接通信并且间歇连接，是 P2P 体系结构的特征；服务器与客户处在同一子网并不是该架构的要求。",
    tip: "client-server：always-on server + 客户不互连；P2P：peer 直连 + intermittent",
    diff: 1
  },
  {
    id: "ch2-002",
    ch: 2,
    sec: "2.1 principles of network applications",
    type: "tf",
    q: "To address a process on a host, the Internet uses the pair of the host IP address and the port number.",
    qZh: "为了在主机上定位一个进程，Internet 使用主机的 IP 地址与端口号这一对标识。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Slides: in order for a process to receive messages it must have an identifier, and a host device has a unique 32-bit IP address; the identifier of a process includes both the IP address and a port number. Example given in the courseware: HTTP server port 80, mail server port 25.",
    expZh: "课件指出：进程若要接收报文必须有一个标识符，而主机有唯一的 32 位 IP 地址；进程的标识符同时包含 IP 地址和端口号。课件给出的例子：HTTP 服务器端口 80，邮件服务器端口 25。",
    tip: "进程寻址 = IP 地址 + 端口号",
    diff: 1
  },
  {
    id: "ch2-003",
    ch: 2,
    sec: "2.1 principles of network applications",
    type: "single",
    q: "According to the courseware, which port numbers are used by an HTTP server and by a mail server?",
    qZh: "根据课件，HTTP 服务器与邮件服务器分别使用哪个端口号？",
    opts: [
      "80 for the HTTP server and 25 for the mail server",
      "25 for the HTTP server and 80 for the mail server",
      "80 for the HTTP server and 110 for the mail server",
      "53 for the HTTP server and 23 for the mail server"
    ],
    optsZh: [
      "HTTP 服务器 80，邮件服务器 25",
      "HTTP 服务器 25，邮件服务器 80",
      "HTTP 服务器 80，邮件服务器 110",
      "HTTP 服务器 53，邮件服务器 23"
    ],
    ans: [0],
    exp: "The slide on addressing processes gives HTTP server port 80 and mail server port 25. Port 53 is DNS and port 23 is Telnet, so they do not match the HTTP/mail example.",
    expZh: "进程寻址那一页幻灯片给出的例子是 HTTP 服务器端口 80、邮件服务器端口 25。端口 53 属于 DNS，端口 23 属于 Telnet，不符合 HTTP/邮件的例子。",
    tip: "HTTP 80，SMTP 25（POP3 110、DNS 53、Telnet 23）",
    diff: 1
  },
  {
    id: "ch2-004",
    ch: 2,
    sec: "2.1 principles of network applications",
    type: "multi",
    q: "Which of the following are transport service requirements that applications may have? (choose all that apply)",
    qZh: "下列哪些属于应用对传输服务可能提出的需求？（多选）",
    opts: [
      "data loss tolerance",
      "timing (delay) requirements",
      "throughput requirements",
      "the color depth of the display used by the client"
    ],
    optsZh: [
      "对数据丢失的容忍度",
      "时间（时延）要求",
      "吞吐量要求",
      "客户端显示器的颜色深度"
    ],
    ans: [0, 1, 2],
    exp: "The slide 'What transport service does an app need?' lists data loss, timing and throughput (and later security as an additional concern raised by TCP or UDP alone). Display color depth is a local device property and has nothing to do with transport service.",
    expZh: "课件「应用需要什么样的传输服务」一页列出 data loss、timing、throughput，并在讨论 TCP/UDP 之后补充了 security 需求。显示器颜色深度是本地设备属性，与传输服务无关。",
    tip: "应用四大需求：data loss / timing / throughput / security",
    diff: 1
  },
  {
    id: "ch2-005",
    ch: 2,
    sec: "2.1 principles of network applications",
    type: "single",
    q: "Which statement about SSL is correct?",
    qZh: "关于 SSL，下列哪一项正确？",
    opts: [
      "SSL provides an encrypted TCP connection, data integrity and end-point authentication, and it sits at the application layer",
      "SSL is a network-layer protocol that encrypts IP datagrams between routers",
      "SSL replaces TCP with an unreliable datagram service",
      "SSL can only be used on top of UDP and cannot be combined with HTTP"
    ],
    optsZh: [
      "SSL 提供加密的 TCP 连接、数据完整性和端点鉴别，并且位于应用层",
      "SSL 是网络层协议，在路由器之间加密 IP 数据报",
      "SSL 用不可靠的数据报服务取代 TCP",
      "SSL 只能用于 UDP 之上，不能与 HTTP 结合使用"
    ],
    ans: [0],
    exp: "The slide 'Securing TCP' states that neither TCP nor UDP provides encryption, so SSL provides an encrypted TCP connection, data integrity and end-point authentication, and that SSL is at the application layer; HTTPS is HTTP over SSL.",
    expZh: "课件「保护 TCP」一页指出：TCP 与 UDP 都不提供加密，因此 SSL 提供加密的 TCP 连接、数据完整性以及端点鉴别，并说明 SSL 位于应用层；HTTPS 就是 HTTP over SSL。",
    tip: "SSL = 应用层的加密 TCP（HTTPS = HTTP + SSL）",
    diff: 2
  },
  {
    id: "ch2-006",
    ch: 2,
    sec: "2.2 web and HTTP",
    type: "single",
    q: "A client fetches one base HTML file that references 5 small objects on the same server, using non-persistent HTTP with no parallel connections. Ignoring transmission time, how many RTTs are needed before the client has all 6 objects?",
    qZh: "客户端用非持久 HTTP、且不并行连接，获取 1 个基础 HTML 文件以及它引用的 5 个小对象（同一服务器）。忽略传输时间，客户端得到全部 6 个对象共需多少个 RTT？",
    opts: ["12 RTTs", "6 RTTs", "7 RTTs", "3 RTTs"],
    optsZh: ["12 个 RTT", "6 个 RTT", "7 个 RTT", "3 个 RTT"],
    ans: [0],
    exp: "Non-persistent HTTP: response time = 2 RTT + file transmission time per object, because one RTT is used to initiate the TCP connection and one RTT for the HTTP request/response. There are 6 objects in total, so total time = 6 x 2 RTT = 12 RTT (transmission time ignored). Persistent HTTP without pipelining would need 1 RTT for the connection plus 1 RTT per object, i.e. 1 + 6 = 7 RTT.",
    expZh: "非持久 HTTP 的响应时间为每个对象 2 个 RTT + 文件传输时间：1 个 RTT 用于建立 TCP 连接，1 个 RTT 用于 HTTP 请求/响应。共有 6 个对象，故总时间 = 6 × 2 RTT = 12 RTT（忽略传输时间）。若采用不带流水线的持久 HTTP，则需 1 个 RTT 建连 + 每个对象 1 个 RTT，即 1 + 6 = 7 RTT。",
    tip: "非持久：每个对象 2RTT；总 = 2RTT × N（含基础 HTML）",
    diff: 3
  },
  {
    id: "ch2-007",
    ch: 2,
    sec: "2.2 web and HTTP",
    type: "multi",
    q: "Which of the following are HTTP methods defined in HTTP/1.1 as described in the courseware? (choose all that apply)",
    qZh: "课件所描述的 HTTP/1.1 中定义了下列哪些 HTTP 方法？（多选）",
    opts: ["GET", "POST", "HEAD", "PUSH"],
    optsZh: ["GET", "POST", "HEAD", "PUSH"],
    ans: [0, 1, 2],
    exp: "The slide 'Method types' lists HTTP/1.0 methods GET, POST and HEAD, and HTTP/1.1 adds PUT and DELETE. PUSH is not an HTTP method; HTTP is a pull protocol in which the client initiates the transfer.",
    expZh: "课件「方法类型」一页列出 HTTP/1.0 的 GET、POST、HEAD，HTTP/1.1 又增加了 PUT 与 DELETE。PUSH 不是 HTTP 方法；HTTP 是客户端发起传输的拉（pull）协议。",
    tip: "HTTP 方法：GET / POST / HEAD / PUT / DELETE（无 PUSH）",
    diff: 1
  },
  {
    id: "ch2-008",
    ch: 2,
    sec: "2.2 web and HTTP",
    type: "single",
    q: "What does the HTTP status code 301 mean?",
    qZh: "HTTP 状态码 301 表示什么含义？",
    opts: [
      "Moved Permanently: the requested object has been moved",
      "Bad Request: the request message was not understood by the server",
      "Not Found: the requested document does not exist on this server",
      "HTTP Version Not Supported: the server does not support the requested version"
    ],
    optsZh: [
      "Moved Permanently：请求的对象已被永久移动",
      "Bad Request：服务器无法理解该请求报文",
      "Not Found：请求的文档不在此服务器上",
      "HTTP Version Not Supported：服务器不支持所请求的版本"
    ],
    ans: [0],
    exp: "Status code table in the courseware: 200 OK, 301 Moved Permanently (the object has moved), 400 Bad Request, 404 Not Found, 505 HTTP Version Not Supported. The status line carries the protocol version, status code and status phrase.",
    expZh: "课件状态码表：200 OK、301 Moved Permanently（对象已移动）、400 Bad Request、404 Not Found、505 HTTP Version Not Supported。状态行包含协议版本、状态码和状态短语。",
    tip: "301 = 已永久移动；404 = 找不到；400 = 请求无法理解",
    diff: 2
  },
  {
    id: "ch2-009",
    ch: 2,
    sec: "2.2 web and HTTP",
    type: "multi",
    q: "Which components are involved in HTTP cookies as described in the courseware? (choose all that apply)",
    qZh: "课件所述 HTTP cookie 涉及下列哪些组成部分？（多选）",
    opts: [
      "a Set-cookie header line in the HTTP response",
      "a cookie header line in the next HTTP request",
      "a cookie file kept on the user host and managed by the user browser",
      "a back-end database at the Web site",
      "an MX resource record cached in the local DNS name server"
    ],
    optsZh: [
      "HTTP 响应中的 Set-cookie 首部行",
      "下一次 HTTP 请求中的 cookie 首部行",
      "保存在用户主机上、由用户浏览器管理的 cookie 文件",
      "网站的后端数据库",
      "缓存在本地 DNS 名字服务器中的 MX 资源记录"
    ],
    ans: [0, 1, 2, 3],
    exp: "The four cookie components in the slides are: (1) the Set-cookie header line in the response, (2) the cookie header line in the next request, (3) the cookie file on the user host, (4) the back-end database at the site. Cookies are used because HTTP is stateless, and they can be used for authorization, shopping carts and recommendations. MX records belong to DNS, not to cookies.",
    expZh: "课件给出的四个 cookie 组成部分是：①响应中的 Set-cookie 首部行；②下一次请求中的 cookie 首部行；③用户主机上的 cookie 文件；④网站的后端数据库。使用 cookie 是因为 HTTP 是无状态协议，可用于授权、购物车和推荐。MX 记录属于 DNS，与 cookie 无关。",
    tip: "cookie 四要素：响应首部 + 请求首部 + 本地文件 + 后端数据库",
    diff: 2
  },
  {
    id: "ch2-010",
    ch: 2,
    sec: "2.2 web and HTTP",
    type: "single",
    q: "A Web cache holds a cached copy of an object. Which request makes the origin server return 304 Not Modified without sending the object again?",
    qZh: "Web 缓存中已有某对象的副本。采用哪种请求可以让源服务器返回 304 Not Modified 而不再发送该对象？",
    opts: [
      "a conditional GET carrying the header line If-modified-since with the date of the cached copy",
      "a GET request carrying the header line Cache-Control with the value no-store",
      "a HEAD request sent to the origin server instead of a GET request",
      "a POST request whose entity body contains the cached copy"
    ],
    optsZh: [
      "在请求首部带上 If-modified-since 及缓存副本日期的条件 GET 请求",
      "在请求首部带上 Cache-Control: no-store 的 GET 请求",
      "用 HEAD 请求代替 GET 请求发往源服务器",
      "实体主体中携带缓存副本的 POST 请求"
    ],
    ans: [0],
    exp: "Conditional GET works as follows: the cache includes the line If-modified-since: <date> in its request; if the cached copy is up to date the server replies with 304 Not Modified and does not include the object in the response body, which saves bandwidth.",
    expZh: "条件 GET 的流程是：缓存在请求中包含 If-modified-since: <date> 首部行；如果缓存副本仍然是最新的，服务器就回复 304 Not Modified，且响应体中不再携带该对象，从而节省带宽。",
    tip: "conditional GET：If-modified-since → 304 Not Modified",
    diff: 3
  },
  {
    id: "ch2-011",
    ch: 2,
    sec: "2.2 web and HTTP",
    type: "tf",
    q: "With persistent HTTP, multiple objects can be sent over a single TCP connection between the client and the server.",
    qZh: "在持久 HTTP 下，客户端与服务器之间可以在同一条 TCP 连接上发送多个对象。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "Non-persistent HTTP sends at most one object over a TCP connection and then closes it, so each object costs 2 RTT. Persistent HTTP keeps the connection open and allows multiple objects over the same TCP connection, which reduces the number of connection setups.",
    expZh: "非持久 HTTP 在一条 TCP 连接上至多发送一个对象随后关闭，因此每个对象要花 2 个 RTT。持久 HTTP 保持连接不关闭，允许在同一 TCP 连接上传输多个对象，减少了建立连接的次数。",
    tip: "persistent HTTP = 一条 TCP 连接传多个对象",
    diff: 1
  },
  {
    id: "ch2-012",
    ch: 2,
    sec: "2.3 electronic mail",
    type: "single",
    q: "Which statement about SMTP is correct?",
    qZh: "关于 SMTP，下列哪一项正确？",
    opts: [
      "SMTP is a push protocol that uses TCP port 25 to transfer e-mail from the client to the server",
      "SMTP is a pull protocol that uses TCP port 110 to retrieve mail from the mailbox",
      "SMTP deletes messages from the server as soon as they are downloaded by the recipient",
      "SMTP runs over UDP and therefore does not guarantee reliable delivery"
    ],
    optsZh: [
      "SMTP 是推（push）协议，使用 TCP 端口 25 把邮件从客户端传送到服务器",
      "SMTP 是拉（pull）协议，使用 TCP 端口 110 从邮箱中取回邮件",
      "SMTP 在收件人下载邮件后立即从服务器删除该邮件",
      "SMTP 运行在 UDP 之上，因此不保证可靠传送"
    ],
    ans: [0],
    exp: "SMTP [RFC 2821] uses TCP to reliably transfer e-mail from the client to the server on port 25, and it is a push protocol. Port 110 and mail retrieval belong to POP3, which is a pull protocol; deleting messages after download is a POP3 option, not an SMTP behaviour.",
    expZh: "SMTP [RFC 2821] 使用 TCP 在端口 25 上把邮件从客户端可靠地传送到服务器，属于推（push）协议。端口 110 与取回邮件属于 POP3（拉协议）；下载后删除邮件是 POP3 的一种选项，不是 SMTP 的行为。",
    tip: "SMTP：push、TCP 25、直接把邮件推到对方邮件服务器",
    diff: 2
  },
  {
    id: "ch2-013",
    ch: 2,
    sec: "2.3 electronic mail",
    type: "multi",
    q: "Which protocols can be used as mail access protocols to read e-mail from a mail server? (choose all that apply)",
    qZh: "下列哪些协议可以作为邮件访问协议，用于从邮件服务器读取邮件？（多选）",
    opts: ["POP3", "IMAP", "HTTP", "SMTP"],
    optsZh: ["POP3", "IMAP", "HTTP", "SMTP"],
    ans: [0, 1, 2],
    exp: "The slide 'Mail access protocols' names POP3 [RFC 1939], IMAP [RFC 1730] and HTTP (used by Web-based mail such as a browser client). SMTP is used for pushing mail between mail servers, not for the recipient retrieving mail from the mailbox.",
    expZh: "课件「邮件访问协议」列出 POP3 [RFC 1939]、IMAP [RFC 1730] 以及 HTTP（用于基于 Web 的邮件，例如浏览器客户端）。SMTP 用于在邮件服务器之间推送邮件，不用于收件人从邮箱取信。",
    tip: "取信：POP3 / IMAP / HTTP；发信与服务器间传送：SMTP",
    diff: 2
  },
  {
    id: "ch2-014",
    ch: 2,
    sec: "2.3 electronic mail",
    type: "single",
    q: "Which statement describes a key difference between POP3 and IMAP?",
    qZh: "下列哪一项说明 POP3 与 IMAP 的关键区别？",
    opts: [
      "IMAP keeps all messages at the server and maintains user state across sessions, while POP3 is stateless across sessions",
      "POP3 keeps all messages at the server while IMAP always deletes them after download",
      "IMAP runs over UDP while POP3 runs over TCP",
      "POP3 supports folders on the server while IMAP does not"
    ],
    optsZh: [
      "IMAP 把所有报文保留在服务器上并跨会话保持用户状态，而 POP3 跨会话是无状态的",
      "POP3 把所有报文保留在服务器上，而 IMAP 下载后总是删除它们",
      "IMAP 运行在 UDP 之上，POP3 运行在 TCP 之上",
      "POP3 支持服务器上的文件夹，而 IMAP 不支持"
    ],
    ans: [0],
    exp: "POP3 offers download-and-delete or download-and-keep and is stateless across sessions. IMAP keeps all messages at the server, allows the user to organize messages in folders on the server and keeps user state across sessions. Both are TCP-based application-layer protocols.",
    expZh: "POP3 提供「下载并删除」或「下载并保留」两种方式，跨会话无状态。IMAP 把所有报文保留在服务器，允许用户在服务器上用文件夹组织邮件，并跨会话保持用户状态。两者都是基于 TCP 的应用层协议。",
    tip: "IMAP：报文留在服务器 + 有状态 + 支持文件夹",
    diff: 2
  },
  {
    id: "ch2-015",
    ch: 2,
    sec: "2.3 electronic mail",
    type: "tf",
    q: "The RFC 822 mail message format consists of header lines such as To, From and Subject followed by an ASCII body.",
    qZh: "RFC 822 的邮件报文格式由 To、From、Subject 等首部行加上 ASCII 正文组成。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "The slide 'Mail message format' states that RFC 822 defines the text message format: header lines such as To, From, Subject, then a blank line, then the body in ASCII. Non-ASCII attachments are handled by MIME extensions.",
    expZh: "课件「邮件报文格式」一页说明 RFC 822 定义文本报文格式：To、From、Subject 等首部行，然后一个空行，再接 ASCII 正文。非 ASCII 的附件由 MIME 扩展来处理。",
    tip: "RFC 822：header lines + 空行 + ASCII body",
    diff: 2
  },
  {
    id: "ch2-016",
    ch: 2,
    sec: "2.4 DNS",
    type: "single",
    q: "In DNS name resolution, what distinguishes an iterated query from a recursive query?",
    qZh: "在 DNS 名字解析中，迭代查询与递归查询的区别是什么？",
    opts: [
      "with an iterated query the contacted server replies with the name of the next server to contact, while with a recursive query the contacted server takes the burden of resolving the name",
      "an iterated query is sent only to a root server, while a recursive query is sent only to an authoritative server",
      "a recursive query must be sent by the client itself, while iterated queries are sent only by root servers",
      "an iterated query caches records while a recursive query never caches any record"
    ],
    optsZh: [
      "迭代查询中，被查询的服务器回复下一个应当联系的服务器的名字；而递归查询中，被查询的服务器承担解析该名字的负担",
      "迭代查询只发给根服务器，递归查询只发给权威服务器",
      "递归查询必须由客户端自己发出，迭代查询只能由根服务器发出",
      "迭代查询会缓存记录，而递归查询从不缓存任何记录"
    ],
    ans: [0],
    exp: "The courseware contrast: iterated query - the contacted server replies with the name of the server to contact, meaning 'I do not know this name, but ask this server'. Recursive query - the name resolution burden is put on the contacted name server, which creates heavy load at upper levels of the hierarchy. In practice the query from the host to its local DNS server is recursive and the local server then performs iterated queries.",
    expZh: "课件对比：迭代查询——被查询服务器回复下一个应当联系的服务器的名字，相当于「我不知道这个名字，去问这台服务器」；递归查询——把名字解析的负担压在被查询的名字服务器上，导致层次结构上层负载很重。实际中主机到本地 DNS 服务器的查询是递归的，本地服务器再去执行迭代查询。",
    tip: "iterated：回「你去问它」；recursive：你替我问到底",
    diff: 3
  },
  {
    id: "ch2-017",
    ch: 2,
    sec: "2.4 DNS",
    type: "multi",
    q: "Which DNS resource record usages are correct? (choose all that apply)",
    qZh: "下列关于 DNS 资源记录用途的说法哪些正确？（多选）",
    opts: [
      "type=NS maps a domain to the hostname of an authoritative name server",
      "type=A maps a hostname to an IP address",
      "type=CNAME maps an alias name to a canonical name",
      "type=MX maps a domain to the name of its mail server",
      "type=AAAA maps a hostname to its MAC address"
    ],
    optsZh: [
      "type=NS 把域名映射到权威名字服务器的主机名",
      "type=A 把主机名映射到 IP 地址",
      "type=CNAME 把别名映射到规范名",
      "type=MX 把域名映射到其邮件服务器名",
      "type=AAAA 把主机名映射到 MAC 地址"
    ],
    ans: [0, 1, 2, 3],
    exp: "DNS resource records are of the form (name, value, type, ttl). The slides give: NS = domain to authoritative name server hostname, A = hostname to IP address, CNAME = alias to canonical name, MX = domain to mailserver name. AAAA is the IPv6 address record (128-bit IP), it never maps to a MAC address; MAC addresses are resolved by ARP.",
    expZh: "DNS 资源记录的形式为 (name, value, type, ttl)。课件列出：NS = 域名→权威名字服务器主机名，A = 主机名→IP 地址，CNAME = 别名→规范名，MX = 域名→邮件服务器名。AAAA 是 IPv6 地址记录（128 位 IP），绝不映射到 MAC 地址；MAC 地址由 ARP 解析。",
    tip: "NS/A/CNAME/MX 四种必记；AAAA 是 IPv6 地址，不是 MAC",
    diff: 2
  },
  {
    id: "ch2-018",
    ch: 2,
    sec: "2.4 DNS",
    type: "single",
    q: "Which statement about the DNS hierarchy is correct?",
    qZh: "下列关于 DNS 层次结构的说法哪一项正确？",
    opts: [
      "there are 13 logical root DNS servers worldwide, and the top-level domain servers are responsible for com, org, edu and all top-level country domains",
      "there is one root DNS server in each country, and root servers are responsible for com, org and edu",
      "there are 13 logical root DNS servers, and each ISP local name server is authoritative for com, org and edu",
      "there are 3 logical root DNS servers, and the authoritative servers of each organization are responsible for com, org and edu"
    ],
    optsZh: [
      "全世界有 13 个逻辑根 DNS 服务器，顶级域（TLD）服务器负责 com、org、edu 以及所有顶级国家域",
      "每个国家有一个根 DNS 服务器，根服务器负责 com、org 和 edu",
      "全世界有 13 个逻辑根 DNS 服务器，每个 ISP 的本地名字服务器是 com、org、edu 的权威服务器",
      "全世界有 3 个逻辑根 DNS 服务器，各组织的权威服务器负责 com、org 和 edu"
    ],
    ans: [0],
    exp: "DNS hierarchy: root DNS servers (13 logical servers, contacted by a local name server that cannot resolve a name), top-level domain servers (responsible for com, org, net, edu and all top-level country domains such as uk, fr, ca, jp) and authoritative DNS servers (an organization's own servers providing the authoritative mappings for its named hosts).",
    expZh: "DNS 层次结构：根 DNS 服务器（13 个逻辑服务器，由无法解析名字的本地名字服务器联系）、TLD 服务器（负责 com、org、net、edu 以及 uk、fr、ca、jp 等所有顶级国家域）、权威 DNS 服务器（组织自有的服务器，为本组织的名字主机提供权威映射）。",
    tip: "13 个逻辑根；TLD 管 com/org/edu 与国家级域",
    diff: 2
  },
  {
    id: "ch2-019",
    ch: 2,
    sec: "2.4 DNS",
    type: "single",
    q: "What is the role of a local DNS name server?",
    qZh: "本地 DNS 名字服务器的作用是什么？",
    opts: [
      "it acts as a proxy for the host that queries it and caches recent name-to-IP translations",
      "it stores the authoritative records for every domain in the Internet",
      "it converts MAC addresses into IP addresses on the local link",
      "it assigns IP addresses to hosts using DHCP"
    ],
    optsZh: [
      "它为自己所服务的主机充当代（proxy），并缓存最近的名字到 IP 地址的翻译结果",
      "它存储 Internet 中每个域的权威记录",
      "它在本地链路上把 MAC 地址转换为 IP 地址",
      "它用 DHCP 为主机分配 IP 地址"
    ],
    ans: [0],
    exp: "Each ISP has a local DNS name server, also called the default name server. It acts as a proxy for the host and caches recent translations, so repeated lookups do not travel to the hierarchy. Converting MAC to IP is ARP; assigning addresses dynamically is DHCP.",
    expZh: "每个 ISP 都有一个本地 DNS 名字服务器（也称默认名字服务器）。它为主机充当代（proxy），并缓存最近的翻译结果，使重复查询不必再走层次结构。MAC 到 IP 的转换是 ARP；动态分配地址是 DHCP。",
    tip: "local DNS = proxy + cache（默认名字服务器）",
    diff: 2
  },
  {
    id: "ch2-020",
    ch: 2,
    sec: "2.4 DNS",
    type: "tf",
    q: "DNS caching may return out-of-date records, and cached entries disappear after their TTL expires.",
    qZh: "DNS 缓存可能返回过期的记录，并且缓存条目在 TTL 到期后会消失。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [0],
    exp: "The slide 'DNS: caching and updating records' states that once a name server learns a mapping it caches it, that entries disappear after a TTL, and that cached entries may be out of date because the authoritative record may have changed in the meantime.",
    expZh: "课件「DNS：缓存与更新记录」指出：名字服务器学到映射后会缓存它，缓存条目在 TTL 到期后消失，并且由于权威记录可能在此期间已修改，缓存条目可能是过期的。",
    tip: "cache 好处：降低时延、减少上层负载；代价：可能过时",
    diff: 2
  },
  {
    id: "ch2-021",
    ch: 2,
    sec: "2.5 P2P applications",
    type: "single",
    q: "Under the BitTorrent tit-for-tat policy, to which peers does a peer send chunks?",
    qZh: "在 BitTorrent 的 tit-for-tat 策略下，一个对等方向哪些对等方发送数据块？",
    opts: [
      "to the four peers that are currently sending chunks to it at the highest rate, with the top four re-evaluated every 10 seconds",
      "to all peers in the torrent at exactly the same rate",
      "only to the tracker, which then redistributes the chunks",
      "in round-robin order to every peer that joins the torrent"
    ],
    optsZh: [
      "向当前以最高速率给它发送数据块的 4 个对等方发送，并且每 10 秒重新评估这前 4 名",
      "以完全相同的速率向 torrent 中所有对等方发送",
      "只发送给 tracker，再由 tracker 转发数据块",
      "按轮转顺序向每个加入 torrent 的对等方发送"
    ],
    ans: [0],
    exp: "BitTorrent uses tit-for-tat: a peer sends chunks to the four peers currently sending to it at the highest rate, and the top four are re-evaluated every 10 seconds. Every 30 seconds it also optimistically unchokes a randomly selected peer to give newcomers a chance.",
    expZh: "BitTorrent 采用 tit-for-tat：对等方向当前给它发送速率最高的 4 个对等方发送数据块，每 10 秒重新评估前 4 名。此外每 30 秒还会乐观地解除对一个随机选取的对等方的阻塞（optimistically unchoke），给新加入者机会。",
    tip: "tit-for-tat：前 4 名每 10s 重评；每 30s 乐观 unchoke 一个随机对等方",
    diff: 2
  },
  {
    id: "ch2-022",
    ch: 2,
    sec: "2.5 P2P applications",
    type: "multi",
    q: "Which statements about P2P file distribution are correct? (choose all that apply)",
    qZh: "关于 P2P 文件分发的说法哪些正确？（多选）",
    opts: [
      "the file is divided into chunks, and peers exchange chunks inside a torrent",
      "a joining peer obtains the list of participating peers from the tracker",
      "peers are intermittently connected and may come and go, which is called churn",
      "every peer must download the complete file from a single always-on server"
    ],
    optsZh: [
      "文件被划分为若干数据块（chunk），对等方在 torrent 内交换这些数据块",
      "新加入的对等方从 tracker 处获得参与该 torrent 的对等方列表",
      "对等方是间歇连接的，可能随时加入或离开，这被称为 churn",
      "每个对等方都必须从单一的一直在线服务器下载完整文件"
    ],
    ans: [0, 1, 2],
    exp: "In BitTorrent the file is divided into chunks, a torrent is the group of peers exchanging chunks of that file, and a joining peer gets the peer list from the tracker. Because peers are intermittently connected the population of a torrent churns. Downloading everything from a single always-on server describes the client-server model, not P2P.",
    expZh: "在 BitTorrent 中文件被划分为数据块，torrent 是交换该文件数据块的一组对等方，新加入者从 tracker 获取对等方列表。由于对等方间歇连接，torrent 的成员不断变化（churn）。从单一一直在线服务器下载全部内容描述的是 client-server 模型，不是 P2P。",
    tip: "chunk / torrent / tracker / churn 四个核心词",
    diff: 2
  },
  {
    id: "ch2-023",
    ch: 2,
    sec: "2.5 P2P applications",
    type: "single",
    q: "A file of F = 8 Mbit is distributed to N = 8 peers. The server upload rate is 1 Mbps and the minimum peer download rate is 4 Mbps. Using the client-server formula, what is the minimum distribution time?",
    qZh: "文件大小 F = 8 Mbit，分发给 N = 8 个对等方；服务器上行速率 1 Mbps，对等方最小下行速率 4 Mbps。按 client-server 公式，最小分发时间是多少？",
    opts: ["64 seconds", "8 seconds", "16 seconds", "2 seconds"],
    optsZh: ["64 秒", "8 秒", "16 秒", "2 秒"],
    ans: [0],
    exp: "Client-server distribution time = max{ N*F/u_s , F/d_min }. Here N*F/u_s = 8 x 8 Mbit / 1 Mbps = 64 s and F/d_min = 8 Mbit / 4 Mbps = 2 s, so the minimum distribution time is max{64, 2} = 64 seconds: the server must upload N copies of the file, which is the bottleneck. With P2P the same file needs only max{ F/u_s , F/d_min , N*F/(u_s + sum u_i) }, which grows much more slowly with N.",
    expZh: "client-server 分发时间 = max{ N*F/u_s , F/d_min }。此处 N*F/u_s = 8 × 8 Mbit ÷ 1 Mbps = 64 s，F/d_min = 8 Mbit ÷ 4 Mbps = 2 s，故最小分发时间为 max{64, 2} = 64 秒：服务器必须上传 N 份副本，是瓶颈所在。若用 P2P，同一文件只需 max{ F/u_s , F/d_min , N*F/(u_s + Σu_i) }，随 N 增长慢得多。",
    tip: "client-server 分发时间 = max{NF/u_s, F/d_min}；瓶颈通常是 NF/u_s",
    diff: 3
  },
  {
    id: "ch2-024",
    ch: 2,
    sec: "2.6 video streaming and content distribution networks",
    type: "single",
    q: "What is the essential idea of DASH (Dynamic Adaptive Streaming over HTTP)?",
    qZh: "DASH（基于 HTTP 的动态自适应流）的核心思想是什么？",
    opts: [
      "the server divides the video into chunks and the client uses a manifest file to request chunks at a rate that adapts to its available bandwidth",
      "the client downloads the entire video at a fixed rate before playout starts",
      "the server pushes every video to all clients at the same encoding rate",
      "the video is encoded at a constant bit rate and the client never changes its selection"
    ],
    optsZh: [
      "服务器把视频切分成若干数据块，客户端通过 manifest 文件按自身可用带宽自适应地请求不同速率的数据块",
      "客户端在开始播放前以固定速率下载整个视频",
      "服务器以相同的编码速率向所有客户端推送每个视频",
      "视频以恒定比特率编码，客户端从不改变所选的码率"
    ],
    ans: [0],
    exp: "DASH: the server divides the video into chunks, each chunk is stored and encoded at several different rates, and the client periodically estimates its available bandwidth and requests the next chunk at the rate it can sustain. The manifest (MIME type of the chunks) tells the client the URL of each version, so the client can switch rate from chunk to chunk.",
    expZh: "DASH：服务器把视频切分为数据块，每个块以多个不同码率编码存储；客户端周期性估算自身可用带宽，并按可承受的码率请求下一个块。manifest 文件给出各版本块的 URL，因此客户端可以逐块切换码率。",
    tip: "DASH = 切块 + 多码率 + manifest + 客户端自适应选码率",
    diff: 2
  },
  {
    id: "ch2-025",
    ch: 2,
    sec: "2.6 video streaming and content distribution networks",
    type: "single",
    q: "What is a CDN (content distribution network)?",
    qZh: "什么是 CDN（内容分发网络）？",
    opts: [
      "a distributed, application-level infrastructure that stores and serves content from multiple geographically dispersed sites",
      "a protocol that translates domain names into IP addresses",
      "a transport-layer protocol that provides a reliable byte stream",
      "a firewall that filters HTTP requests at the network layer"
    ],
    optsZh: [
      "一种分布式、应用层的基础设施，从多个地理上分散的站点存储并提供内容",
      "一种把域名翻译成 IP 地址的协议",
      "一种提供可靠字节流的传输层协议",
      "一种在网络层过滤 HTTP 请求的防火墙"
    ],
    ans: [0],
    exp: "A CDN is a distributed application-level infrastructure that stores and serves content from multiple geographically dispersed sites (examples in the courseware: Akamai, Limelight). Its goals are to reduce delay and bandwidth consumption by placing content close to users; types include enter deep (many small clusters) and bring home (fewer, larger sites with POPs).",
    expZh: "CDN 是分布式的应用层基础设施，从多个地理上分散的站点存储和提供内容（课件举例：Akamai、Limelight）。其目标是把内容放到离用户更近的位置以降低时延和带宽消耗；部署方式有 enter deep（大量小集群）与 bring home（较少但更大的站点，含 POP）。",
    tip: "CDN = 应用层分布式内容分发（Akamai、Limelight；enter deep / bring home）",
    diff: 1
  },
  {
    id: "ch2-026",
    ch: 2,
    sec: "2.6 video streaming and content distribution networks",
    type: "multi",
    q: "Which statements about video coding and CDNs are correct? (choose all that apply)",
    qZh: "关于视频编码与 CDN 的说法哪些正确？（多选）",
    opts: [
      "spatial coding uses redundancy within an image while temporal coding uses redundancy from one image to the next",
      "CBR keeps the encoding rate fixed while VBR lets the rate vary with the amount of coding",
      "a CDN can be a commercial CDN that serves many content providers, or be owned by a content provider such as Netflix",
      "DASH requires the client to request one single constant-bit-rate stream for the whole video"
    ],
    optsZh: [
      "空间编码利用一幅图像内部的冗余，而时间编码利用相邻图像之间的冗余",
      "CBR 保持编码速率固定，而 VBR 让速率随编码量变化",
      "CDN 既可以是服务多个内容提供商的商业 CDN，也可以由 Netflix 这类内容提供商自建",
      "DASH 要求客户端为整个视频请求单一的恒定比特率流"
    ],
    ans: [0, 1, 2],
    exp: "Video coding exploits spatial redundancy (within an image) and temporal redundancy (from one image to the next) to reduce the number of bits. CBR means a fixed encoding rate and VBR means the rate varies with the amount of spatial and temporal coding. A CDN may be an Akamai/Limelight style commercial CDN or a private CDN such as Netflix. DASH is the opposite of a single constant-rate stream: the client selects the rate chunk by chunk.",
    expZh: "视频编码利用空间冗余（图像内部）和时间冗余（相邻图像之间）来减少比特数。CBR 是固定编码速率，VBR 的速率随空间与时间编码量变化。CDN 可以是 Akamai/Limelight 这类商业 CDN，也可以是 Netflix 这类自建私有 CDN。DASH 恰恰不是单一恒定码率流：客户端逐块选择码率。",
    tip: "spatial=图内冗余，temporal=图间冗余；CBR 固定，VBR 变化；DASH 逐块选码率",
    diff: 2
  },
  {
    id: "ch2-027",
    ch: 2,
    sec: "2.6 video streaming and content distribution networks",
    type: "single",
    q: "Which statement about the Netflix case study in the courseware is correct?",
    qZh: "关于课件中 Netflix 案例的说法哪一项正确？",
    opts: [
      "Netflix stores and serves video from its own CDN sites and uses DASH over HTTP, uploading versions to CDN sites ahead of time",
      "Netflix streams video over UDP at a fixed encoding rate for every client",
      "Netflix relies on the BitTorrent tit-for-tat policy to distribute its videos",
      "Netflix requires the client to download the whole movie before playout can start"
    ],
    optsZh: [
      "Netflix 用自建的 CDN 站点存储并提供视频，采用基于 HTTP 的 DASH，并提前把各版本上传到 CDN 站点",
      "Netflix 用 UDP 以固定编码速率向每个客户端推流",
      "Netflix 依靠 BitTorrent 的 tit-for-tat 策略分发视频",
      "Netflix 要求客户端下载完整部电影后才开始播放"
    ],
    ans: [0],
    exp: "Netflix case study: it does not use storage-provider servers to stream; it uploads versions of each movie to its own CDN sites, and the client uses DASH over HTTP to request chunks, so playback can start after a small playout buffer. Netflix also registers content with CDN providers in some scenarios, but the streaming itself is done from its own CDN infrastructure.",
    expZh: "Netflix 案例：它并不直接从存储服务商的服务器推流，而是把每部影片的各个版本上传到自建 CDN 站点，客户端用基于 HTTP 的 DASH 请求数据块，因此只需少量播放缓冲即可开始播放。部分场景下 Netflix 也会向 CDN 提供商注册内容，但流媒体本身由自建的 CDN 基础设施提供。",
    tip: "Netflix：自建 CDN + DASH over HTTP + 预上传多版本",
    diff: 2
  },
  {
    id: "ch2-028",
    ch: 2,
    sec: "2.7 socket programming with UDP and TCP",
    type: "single",
    q: "In UDP socket programming, how is the socket identified and which calls carry the data?",
    qZh: "在 UDP socket 编程中，套接字如何标识，用哪些调用传送数据？",
    opts: [
      "the socket is identified by the pair of destination IP address and destination port, and data is sent with sendto and received with recvfrom on a SOCK_DGRAM socket",
      "the socket is identified by a 4-tuple, and the server must call listen and accept before any data can be sent",
      "the socket uses SOCK_STREAM, and the client must connect before the server can create the socket",
      "UDP sockets are fully reliable, so the application never needs to handle loss or reordering"
    ],
    optsZh: [
      "套接字由目的 IP 地址与目的端口号这一对标识，数据用 sendto 发送、用 recvfrom 接收，套接字类型为 SOCK_DGRAM",
      "套接字由四元组标识，服务器必须先调用 listen 与 accept 才能发送数据",
      "套接字类型为 SOCK_STREAM，客户端必须先 connect 服务器才能创建套接字",
      "UDP 套接字完全可靠，因此应用从不需要处理丢失或乱序"
    ],
    ans: [0],
    exp: "With UDP there is no handshake: the sender explicitly attaches the destination IP address and port number to each packet, and the socket is identified only by a 2-tuple. The API uses SOCK_DGRAM sockets with sendto/recvfrom, and the server must bind a port before receiving. UDP is best effort, so loss and reordering are possible and must be handled by the application if needed.",
    expZh: "UDP 没有握手：发送方为每个报文显式附上目的 IP 地址与端口号，套接字仅由二元组标识。API 使用 SOCK_DGRAM 套接字配合 sendto/recvfrom，服务器在接收前必须 bind 端口。UDP 是尽力而为的，可能出现丢失与乱序，必要时需由应用自己处理。",
    tip: "UDP：2-tuple + SOCK_DGRAM + sendto/recvfrom + 必须先 bind",
    diff: 3
  },
  {
    id: "ch2-029",
    ch: 2,
    sec: "2.7 socket programming with UDP and TCP",
    type: "multi",
    q: "Which statements about TCP socket programming are correct? (choose all that apply)",
    qZh: "关于 TCP socket 编程的说法哪些正确？（多选）",
    opts: [
      "the server creates a welcome socket, binds it to a port, calls listen and then accept",
      "the client must connect to the server before the two processes can exchange data",
      "there is no handshake at all, so the client may send data before contacting the server",
      "after accept returns, the server uses the new socket returned by accept to communicate with that client"
    ],
    optsZh: [
      "服务器先创建欢迎套接字、把它绑定到端口，然后调用 listen 与 accept",
      "客户端必须先连接到服务器，两个进程才能交换数据",
      "完全不存在握手，因此客户端可以在联系服务器之前就发送数据",
      "accept 返回后，服务器用 accept 返回的新套接字与该客户端通信"
    ],
    ans: [0, 1, 3],
    exp: "TCP socket programming: the server creates a TCP welcome socket, binds it to a port, calls listen, and then blocks in accept. The client creates a socket and calls connect, which triggers the TCP three-way handshake and creates a connection socket on the server side. The server then uses the new socket returned by accept (with the 4-tuple identifying that connection) to send and receive with that particular client.",
    expZh: "TCP socket 编程：服务器创建 TCP 欢迎套接字、绑定端口，调用 listen，然后阻塞在 accept。客户端创建套接字并调用 connect，这会触发 TCP 三次握手，并在服务器一侧生成连接套接字。随后服务器用 accept 返回的新套接字（由四元组唯一标识该连接）与特定客户端收发数据。",
    tip: "TCP 服务器：socket → bind → listen → accept（新套接字用于通信）；客户端：socket → connect",
    diff: 3
  },
  {
    id: "ch2-030",
    ch: 2,
    sec: "2.7 socket programming with UDP and TCP",
    type: "tf",
    q: "In a UDP socket program the client must always call connect before it can send a datagram.",
    qZh: "在 UDP socket 程序中，客户端必须先调用 connect 才能发送数据报。",
    opts: ["True", "False"],
    optsZh: ["正确", "错误"],
    ans: [1],
    exp: "With UDP there is no handshake and no connection: the client simply creates a SOCK_DGRAM socket and uses sendto, attaching the destination IP address and port number explicitly to each datagram. Calling connect on a UDP socket is only an optional convenience, not a requirement, whereas TCP requires connect before any data can be exchanged.",
    expZh: "UDP 没有握手也没有连接：客户端只需创建 SOCK_DGRAM 套接字并用 sendto 发送，每个数据报都要显式给出目的 IP 地址与端口号。对 UDP 套接字调用 connect 只是可选的便利做法，并非必需；而 TCP 必须先 connect 才能交换数据。",
    tip: "UDP 无连接：sendto 直接带目的地址；connect 是可选项",
    diff: 2
  }
]);
