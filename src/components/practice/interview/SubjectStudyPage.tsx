"use client";

import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaBookOpen, FaCheckCircle, FaExternalLinkAlt, FaLightbulb } from "react-icons/fa";

type Subject = "os" | "cn" | "oops";

type Topic = { title: string; explanation: string; keyPoints: string[]; example?: string };
type Question = { question: string; answer: string };
type SubjectData = {
  code: string;
  title: string;
  subtitle: string;
  overview: string;
  studyOrder: string[];
  topics: Topic[];
  comparisons: { title: string; left: string; right: string; rows: [string, string, string][] };
  questions: Question[];
  practical: string[];
  sources: { name: string; description: string; url: string }[];
  caveat: string;
};

const data: Record<Subject, SubjectData> = {
  os: {
    code: "OS",
    title: "Operating Systems",
    subtitle: "Understand how programs get CPU time, memory, files, and safe access to shared resources.",
    overview: "An operating system is the resource manager and abstraction layer between applications and hardware. For interviews, focus on the mechanisms and the trade-offs: what problem a mechanism solves, how it works, and what can go wrong.",
    studyOrder: ["Processes and threads", "CPU scheduling", "Concurrency and synchronization", "Deadlocks", "Memory management and virtual memory", "File systems and I/O", "Protection and system calls"],
    topics: [
      { title: "1. Process, process states, and context switching", explanation: "A process is a running program together with its execution state and resources. Typical states are new, ready, running, waiting/blocked, and terminated. The OS scheduler selects a ready task; a context switch saves the current execution context and restores another. A context switch is overhead: while it happens, useful application work is not being done.", keyPoints: ["Know the difference between a program on disk and a process in execution.", "A blocked process is waiting for an event such as I/O; it is not simply waiting for CPU time.", "A process control block stores information the OS needs to manage a process.", "A mode switch (user/kernel) is not automatically a process context switch."], example: "When a program waits for disk input, the OS can run another ready process instead of leaving the CPU idle." },
      { title: "2. Threads and multithreading", explanation: "A thread is an execution stream within a process. Threads in the same process normally share code, data, and address space, while each thread has its own stack and CPU register context. Threads can improve responsiveness and overlap work, but shared mutable state introduces race conditions.", keyPoints: ["Process: resource and protection boundary in many OS designs; thread: schedulable execution unit.", "User-level and kernel-level threads differ in who manages/schedules them.", "Concurrency means tasks make progress in overlapping periods; parallelism means they execute at the same instant.", "More threads do not automatically mean better performance."], example: "A web server can handle separate requests concurrently, but shared counters or caches must be protected." },
      { title: "3. CPU scheduling", explanation: "The scheduler chooses which ready task runs. Scheduling policies balance throughput, response time, waiting time, turnaround time, fairness, and deadline requirements. No single algorithm is best for every workload.", keyPoints: ["FCFS: simple, but long jobs can delay short jobs (convoy effect).", "SJF: shortest next CPU burst first; optimal average waiting time when burst lengths are known, but exact future bursts are not known in general.", "Round Robin: time quantum gives interactive tasks turns; too-large quantum approaches FCFS, too-small quantum increases context-switch overhead.", "Priority scheduling can starve low-priority tasks; aging can gradually raise their priority.", "Preemptive scheduling can interrupt a running task; non-preemptive scheduling waits for it to yield/block/finish."], example: "Practise calculating waiting time and turnaround time from an arrival/burst-time table for FCFS, SJF, Priority, and Round Robin." },
      { title: "4. Race conditions and critical sections", explanation: "A race condition occurs when a result depends on the timing/interleaving of concurrent operations on shared state. A critical section is code that accesses shared data and must obey a synchronization protocol.", keyPoints: ["A correct critical-section solution aims for mutual exclusion, progress, and bounded waiting (in the classic formulation).", "An operation such as count++ is usually a read-modify-write sequence, not necessarily atomic.", "Locks protect invariants; keep critical sections short and avoid inconsistent lock ordering.", "Know the difference between a race condition and a data race in language memory models."], example: "Two threads both read balance=100, subtract 30, and write 70; one update is lost unless the operation is synchronized." },
      { title: "5. Mutexes, semaphores, monitors, and condition variables", explanation: "A mutex provides exclusive ownership of a protected critical section. A semaphore is a counter with atomic wait/signal operations and can coordinate access to a limited number of resources or signal events. A monitor combines shared state with operations that enforce synchronization; condition variables let threads sleep until a predicate may be true.", keyPoints: ["Binary semaphore and mutex are not identical: mutex ownership semantics matter.", "Always wait in a loop on a condition variable because waking does not guarantee the condition is true.", "Use semaphores for resource counts or signaling; use a mutex to protect shared invariants.", "Understand producer-consumer and readers-writers at a conceptual level."], example: "A bounded buffer uses slots/items counts plus mutual exclusion to coordinate producers and consumers." },
      { title: "6. Deadlocks", explanation: "A deadlock is a set of tasks permanently waiting for events that only another task in the set can cause. The four Coffman conditions are mutual exclusion, hold-and-wait, no preemption, and circular wait; all four must hold simultaneously for a deadlock to occur.", keyPoints: ["Prevention structurally breaks at least one necessary condition.", "Avoidance (such as the Banker's algorithm) grants requests only when the system remains in a safe state.", "Detection allows deadlocks to occur and then detects cycles/blocked resource allocations; recovery may preempt or terminate tasks.", "A resource-allocation graph helps reason about cycles; with one instance per resource type, a cycle implies deadlock."], example: "Thread A locks X then requests Y; thread B locks Y then requests X. Enforcing a global lock order prevents this circular wait." },
      { title: "7. Memory management and virtual memory", explanation: "Virtual memory gives each process a virtual address space and lets the OS/hardware map virtual pages to physical frames. Paging avoids external fragmentation in physical allocation, while page tables and a TLB accelerate translation. A page fault occurs when a referenced page is not currently mapped as present; it may require loading data from storage.", keyPoints: ["Virtual addresses are translated by the MMU using page tables; a TLB caches translations.", "A page fault is not necessarily an error; it can be a normal part of demand paging.", "Know internal vs external fragmentation and paging vs segmentation.", "Page replacement policies include FIFO, LRU, and Optimal (theoretical benchmark).", "Thrashing occurs when excessive paging leaves little time for useful execution."], example: "For a page size of 4 KiB, split a virtual address into a virtual page number and a 12-bit page offset." },
      { title: "8. File systems, storage, and I/O", explanation: "A file system organizes persistent data and metadata. The OS provides file operations, directory structures, permissions, buffering/caching, and mechanisms for consistency and recovery. I/O devices are commonly accessed through device drivers and interrupts or polling.", keyPoints: ["Distinguish file data from metadata such as size, owner, permissions, and timestamps.", "A file descriptor/handle is a process-visible reference to an open resource.", "Buffering smooths producer/consumer speed differences; caching keeps reusable data closer to the CPU.", "Know the broad purpose of journaling and why crashes complicate file-system consistency."], example: "Explain what happens at a high level when an application opens a file, reads bytes, and closes it." },
      { title: "9. System calls, user mode, and kernel mode", explanation: "Applications request privileged OS services through system-call interfaces. User mode restricts what code can do directly; kernel mode permits privileged operations. The transition is controlled so an application cannot arbitrarily access protected hardware or another process's memory.", keyPoints: ["A system call is an interface to a kernel service, not simply any library function.", "A library call may or may not invoke a system call.", "Interrupts and exceptions are different events that transfer control to privileged handling code.", "Protection and isolation are core reasons for privilege levels."], example: "A program's read() call may enter the kernel to retrieve data from an open file descriptor." },
    ],
    comparisons: { title: "High-value comparisons", left: "Concept A", right: "Concept B", rows: [["Process", "Own address space/resources (typical model)", "Execution container with shared process resources"], ["Concurrency", "Tasks overlap in progress", "—"], ["Parallelism", "Tasks execute simultaneously on multiple cores", "—"], ["Paging", "Fixed-size pages/frames", "Segmentation uses variable-sized logical regions"], ["Mutex", "Ownership-based mutual exclusion", "Semaphore uses a counter and wait/signal operations"]] },
    questions: [
      { question: "What happens during a context switch?", answer: "The OS saves the outgoing task's CPU context, selects another runnable task, restores its context, and resumes it. Explain that switching has overhead and may involve address-space changes." },
      { question: "Can two threads of the same process communicate without IPC?", answer: "Yes. They share the process address space, so they can access shared objects. That also means shared mutable data needs synchronization." },
      { question: "What is the difference between a mutex and a semaphore?", answer: "A mutex protects exclusive access and typically has an owner. A semaphore maintains a count and can represent available resource instances or event signals. Avoid saying they are interchangeable." },
      { question: "What are the four necessary conditions for deadlock?", answer: "Mutual exclusion, hold-and-wait, no preemption, and circular wait. Give a prevention strategy that breaks one condition." },
      { question: "What is a page fault?", answer: "An exception raised when a virtual address translation cannot be satisfied as currently mapped. The OS may load the page, create a mapping, or reject an invalid access." },
      { question: "Why do we need virtual memory?", answer: "It provides process isolation and a convenient address-space abstraction, supports demand paging, and allows programs to use an address space independent of physical layout." },
      { question: "What is starvation and how can it be reduced?", answer: "A task waits indefinitely because others keep getting resources/CPU. Aging, fair queues, or bounded-waiting policies can help." },
      { question: "What is the difference between user mode and kernel mode?", answer: "They are privilege levels. User code must request protected services through controlled entry points; kernel code can execute privileged instructions and manage system resources." },
    ],
    practical: ["Draw process-state transitions and explain each transition.", "Solve one scheduling example by hand for FCFS, SJF, Priority, and Round Robin.", "Write pseudocode for a producer-consumer bounded buffer and identify every shared variable.", "Create a two-thread counter race, then fix it with a mutex/atomic operation.", "Draw a resource-allocation graph for a deadlock and show how lock ordering avoids it.", "Translate sample virtual addresses using a small page table and page size."],
    sources: [
      { name: "Operating Systems: Three Easy Pieces — University of Wisconsin–Madison authors", description: "Free, university-authored textbook covering virtualization, concurrency, and persistence; use its chapters as the primary learning text.", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
      { name: "Microsoft Learn — Processes and Threads", description: "Official platform documentation for process and thread concepts; examples are Windows-specific, so use it to clarify terminology rather than as the only OS textbook.", url: "https://learn.microsoft.com/en-us/windows/win32/procthread/" },
      { name: "Microsoft Learn — Synchronizing Execution of Multiple Threads", description: "Practical documentation on mutexes, semaphores, condition variables, and race/deadlock prevention.", url: "https://learn.microsoft.com/en-us/windows/win32/procthread/synchronizing-execution-of-multiple-threads" },
    ],
    caveat: "Operating systems differ in implementation details. Learn the general concepts first, and treat Windows/Linux-specific behavior as examples rather than universal rules.",
  },
  cn: {
    code: "CN",
    title: "Computer Networks",
    subtitle: "Follow what happens when an application sends data across a network—from DNS lookup to packets and secure HTTP.",
    overview: "A network is a system of interconnected devices that exchange data using layered protocols. Interviews test whether you can reason across layers and trace a real request, not just recite port numbers.",
    studyOrder: ["Network models and encapsulation", "Application layer: HTTP, DNS, email", "Transport layer: TCP and UDP", "Network layer: IP, routing, subnetting", "Link layer: Ethernet, MAC, ARP", "Security: TLS and certificates", "Browser-to-server request walkthrough"],
    topics: [
      { title: "1. OSI and TCP/IP models", explanation: "Layering separates responsibilities so different technologies can interoperate. The OSI model is a seven-layer reference model; the Internet protocol suite is commonly taught with four or five layers. Encapsulation adds protocol headers as data moves down the stack; decapsulation removes them at the receiver.", keyPoints: ["OSI: Physical, Data Link, Network, Transport, Session, Presentation, Application.", "TCP/IP teaching models commonly combine OSI's top layers into Application and distinguish Link, Internet, Transport, Application.", "A packet at the network layer is carried inside a link-layer frame; a transport segment/datagram is carried inside an IP packet.", "Models are conceptual tools; real implementations do not always map neatly one-to-one."], example: "HTTP data is carried by TCP (or QUIC for HTTP/3), then IP, then a link technology such as Ethernet or Wi-Fi." },
      { title: "2. IP addressing, subnetting, and routing", explanation: "IP provides logical addressing and forwarding between networks. Routers inspect destination IP addresses and choose a next hop using routing information. Subnet masks/prefix lengths identify which bits represent the network prefix.", keyPoints: ["IPv4 addresses are 32 bits; IPv6 addresses are 128 bits.", "CIDR notation such as /24 indicates the prefix length, not the number of hosts.", "A host uses its subnet information to decide whether a destination is local or needs a gateway.", "Routing is hop-by-hop; the link-layer destination changes at each routed hop while the end-to-end IP destination usually remains the same (ignoring NAT/tunneling).", "Know private IPv4 ranges, loopback, and the purpose of a default route."], example: "For 192.168.1.0/24, the first 24 bits are the network prefix; practise identifying network address, broadcast address, and usable host range." },
      { title: "3. TCP and UDP", explanation: "TCP provides a reliable, in-order byte stream with connection management, retransmission, flow control, and congestion control. UDP provides datagrams without TCP's built-in reliability or connection setup; applications can build additional behavior on top.", keyPoints: ["TCP uses sequence numbers, acknowledgements, checksums, and retransmission to provide reliability.", "The three-way handshake synchronizes initial sequence numbers and establishes connection state.", "Flow control protects the receiver; congestion control responds to network capacity/congestion.", "UDP preserves message boundaries but does not guarantee delivery, ordering, or duplicate suppression.", "Choose based on application needs—not the simplistic claim that UDP is always faster."], example: "A file transfer commonly needs reliable ordered delivery; a real-time voice/video app may prefer timeliness and tolerate some packet loss." },
      { title: "4. Ports, sockets, and multiplexing", explanation: "IP addresses identify hosts/interfaces at the network layer; transport ports identify application endpoints on a host. A socket is an OS/API abstraction used by applications to communicate. Port numbers let many application conversations share network interfaces.", keyPoints: ["A TCP connection is identified by local/remote IP and port plus protocol (the four-tuple).", "Servers listen on a port; clients typically use an ephemeral source port.", "A port number alone does not identify a process globally.", "Know the common defaults: HTTP 80, HTTPS 443, DNS 53, SSH 22, SMTP 25 (defaults can be changed)."], example: "Two browser tabs can connect to the same server port because their client-side endpoints/connections differ." },
      { title: "5. DNS", explanation: "The Domain Name System is a distributed, hierarchical naming system. A resolver obtains records that map names to data such as IP addresses. Caching reduces repeated lookups, with TTL controlling cache lifetime.", keyPoints: ["Know stub resolver, recursive resolver, root, TLD, and authoritative name server roles.", "A and AAAA records map names to IPv4 and IPv6 addresses; CNAME creates an alias; MX identifies mail exchangers.", "DNS commonly uses UDP, but TCP is also required/used in specified cases; do not claim DNS is UDP-only.", "DNS resolution and establishing a transport connection are separate steps."], example: "Trace a lookup for www.example.com from a client cache miss through recursive and authoritative resolution." },
      { title: "6. HTTP, HTTPS, and web communication", explanation: "HTTP is a stateless application-level request/response protocol. A request includes a method, target, headers, and optionally a body; a response includes a status code, headers, and optionally a body. HTTPS means HTTP is protected by TLS; modern HTTP versions may use different transports.", keyPoints: ["Know safe/idempotent method concepts: GET is safe; PUT and DELETE are idempotent by semantics; POST is generally not idempotent.", "Understand status-code classes: 2xx success, 3xx redirection, 4xx client error, 5xx server error.", "Headers carry metadata; cookies can maintain state across otherwise stateless requests.", "HTTP/1.1, HTTP/2, and HTTP/3 differ in framing and transport; HTTP/3 uses QUIC over UDP.", "Do not say HTTPS is a separate application protocol; it is HTTP secured with TLS."], example: "Explain a GET /products request and a 200 response with JSON, including headers and caching." },
      { title: "7. TLS, certificates, and security", explanation: "TLS establishes a secure channel that aims to provide confidentiality, integrity, and peer authentication. Certificates bind a public key to an identity and are validated through a trust chain. A handshake negotiates parameters and establishes traffic keys.", keyPoints: ["Encryption hides content; integrity detects tampering; authentication helps verify the peer.", "A certificate being present does not automatically mean a site is trustworthy; hostname, validity, chain, and trust checks matter.", "TLS is not the same as hashing or encoding.", "TLS 1.3 is specified by the IETF; check the current RFC because standards can be revised."], example: "Describe at a high level how a browser validates a server certificate before sending protected application data." },
      { title: "8. Ethernet, MAC, ARP, switches, and routers", explanation: "A MAC address is used for delivery on a local link; an IP address supports logical addressing across networks. Ethernet switches forward frames within a LAN using learned MAC-address tables. ARP resolves an IPv4 next-hop address to a link-layer address on a local network.", keyPoints: ["A router forwards IP packets between networks; a switch commonly forwards link-layer frames within a LAN.", "ARP is for IPv4; IPv6 uses Neighbor Discovery.", "When a destination is remote, a host sends the frame to its default gateway's MAC address, not the remote server's MAC.", "MAC addresses are link-local delivery identifiers, not end-to-end Internet routing addresses."], example: "Trace what happens when a laptop on a home LAN sends an IP packet to a server outside its subnet." },
      { title: "9. Congestion, reliability, and performance", explanation: "Network performance depends on bandwidth, latency, loss, and congestion. Throughput is achieved data rate; goodput excludes protocol overhead/retransmitted data. Congestion occurs when offered load exceeds available network capacity.", keyPoints: ["Bandwidth is capacity; latency is delay; throughput is achieved rate.", "RTT is round-trip time; it affects interactive performance and transport behavior.", "Packet loss may trigger retransmission in reliable transports and can indicate congestion or link errors.", "Differentiate receiver flow control from network congestion control."], example: "A link can have high bandwidth but still feel slow for small interactive requests if round-trip latency is high." },
    ],
    comparisons: { title: "High-value comparisons", left: "Concept A", right: "Concept B", rows: [["TCP", "Reliable, ordered byte stream", "UDP: datagrams, no built-in delivery/order guarantee"], ["IP address", "Logical network-layer addressing", "MAC address: local-link frame delivery"], ["Switch", "Forwards frames using MAC learning (typical L2 switch)", "Router: forwards packets between IP networks"], ["Flow control", "Protects the receiver from being overwhelmed", "Congestion control: responds to network load"], ["HTTP", "Application protocol semantics", "HTTPS: HTTP protected using TLS"]] },
    questions: [
      { question: "What happens when you enter a URL in a browser?", answer: "A good answer traces URL parsing, cache checks and DNS resolution, transport setup (TCP or QUIC depending on HTTP version), TLS for HTTPS, HTTP request/response, and browser rendering. Mention that caching and connection reuse can skip some steps." },
      { question: "Explain the TCP three-way handshake.", answer: "Client sends SYN, server replies SYN-ACK, and client sends ACK. It synchronizes initial sequence numbers and establishes connection state; it is not a data-encryption handshake." },
      { question: "TCP vs UDP—when would you use each?", answer: "TCP offers reliable ordered byte-stream semantics. UDP offers datagrams with lower protocol machinery and no built-in reliability; applications choose it when they need message boundaries or custom latency/reliability trade-offs." },
      { question: "What is the difference between a MAC address and an IP address?", answer: "MAC addresses are used for delivery on a local link; IP addresses provide logical addressing and routing across networks. A router changes the link-layer frame at each hop." },
      { question: "How does DNS work?", answer: "A stub resolver asks a recursive resolver, which may consult root, TLD, and authoritative servers, then returns and caches the answer according to TTL. Mention A/AAAA and CNAME records." },
      { question: "What is the difference between a switch and a router?", answer: "A typical Layer 2 switch forwards frames based on MAC addresses within a LAN; a router forwards IP packets between networks using routing tables." },
      { question: "What does HTTPS actually protect?", answer: "TLS aims to provide confidentiality, integrity, and authentication for the connection. Explain certificate validation and avoid saying it makes a website inherently safe." },
      { question: "What is the difference between flow control and congestion control?", answer: "Flow control prevents a sender from overrunning the receiver; congestion control adapts sending behavior to the network's capacity and congestion." },
    ],
    practical: ["Draw OSI and TCP/IP stacks and map HTTP, TCP, IP, Ethernet, and DNS.", "Calculate network and broadcast addresses for /24, /26, and /28 subnets.", "Use browser developer tools to inspect request methods, status codes, headers, and timing.", "Use nslookup/dig to inspect A, AAAA, and MX records for a domain.", "Use ping and traceroute/tracert to compare reachability and route behavior.", "Explain a browser HTTPS request end-to-end without skipping DNS, transport, TLS, or HTTP."],
    sources: [
      { name: "Computer Networking: A Top-Down Approach — Pearson", description: "Kurose and Ross's university textbook; use it as the main structured course text for application, transport, network, and link layers.", url: "https://www.pearson.com/en-us/subject-catalog/p/computer-networking/P200000013385" },
      { name: "IETF RFC 9293 — Transmission Control Protocol", description: "Internet Standards Track specification for TCP; authoritative protocol reference, best used after learning the concepts from a textbook.", url: "https://www.rfc-editor.org/rfc/rfc9293.html" },
      { name: "IETF RFC 9110 — HTTP Semantics", description: "Internet Standard describing HTTP semantics, methods, status codes, and shared protocol concepts.", url: "https://www.rfc-editor.org/rfc/rfc9110.html" },
      { name: "IETF RFC 1034 — Domain Names", description: "Foundational Internet Standard explaining the DNS naming system and its concepts.", url: "https://www.rfc-editor.org/rfc/rfc1034.html" },
      { name: "IETF RFC 9846 — TLS 1.3", description: "Current TLS 1.3 specification surfaced by the IETF RFC Editor; use it as a protocol reference, not a beginner-first tutorial.", url: "https://www.rfc-editor.org/rfc/rfc9846.html" },
    ],
    caveat: "Port numbers and protocol versions are conventions/standards, not unchangeable laws. HTTP/3 uses QUIC over UDP, and DNS can use TCP as well as UDP; avoid outdated one-line rules.",
  },
  oops: {
    code: "OOP",
    title: "Object-Oriented Programming",
    subtitle: "Learn how to model software with objects, protect invariants, and choose inheritance or composition thoughtfully.",
    overview: "Object-oriented programming organises code around objects that combine state and behavior. Interview answers should connect definitions to design decisions, trade-offs, and a small example in a language you actually use.",
    studyOrder: ["Classes, objects, and constructors", "Encapsulation and abstraction", "Inheritance and polymorphism", "Overloading and overriding", "Interfaces and abstract classes", "Composition and relationships", "SOLID principles and design patterns", "Exceptions, immutability, and equality"],
    topics: [
      { title: "1. Classes, objects, fields, and methods", explanation: "A class defines a type and the structure/operations its objects expose. An object is a runtime instance with identity, state, and behavior. Fields represent state; methods define behavior. A constructor establishes a valid initial state.", keyPoints: ["Class is a blueprint/type; object is an instance.", "Instance members belong to each object; static/class members belong to the type.", "Constructors initialise objects and should preserve class invariants.", "Do not confuse a reference/variable with the object it refers to."], example: "A BankAccount class may hold a private balance and expose deposit/withdraw methods that validate amounts." },
      { title: "2. Encapsulation and information hiding", explanation: "Encapsulation groups state and behavior behind a controlled interface. Information hiding keeps implementation details private so callers depend on stable contracts rather than internal representation.", keyPoints: ["Keep fields private when callers should not mutate them arbitrarily.", "Expose operations that preserve invariants instead of unrestricted setters.", "Encapsulation is not merely writing getters and setters for every field.", "A class should own the rules that keep its state valid."], example: "A withdraw(amount) method checks that amount is positive and that sufficient funds exist before changing the balance." },
      { title: "3. Abstraction", explanation: "Abstraction exposes essential behavior while hiding unnecessary implementation detail. An interface or abstract type can describe what a component does without requiring callers to know how it does it.", keyPoints: ["Abstraction is about the contract/essential view; encapsulation is about bundling and controlling access to state/implementation.", "Depend on stable interfaces rather than concrete implementation details.", "A good abstraction reduces the amount of detail a caller must understand."], example: "A PaymentGateway interface can expose charge() while card, wallet, and test implementations handle their own details." },
      { title: "4. Inheritance and polymorphism", explanation: "Inheritance creates a subtype relationship where a derived class reuses or specialises behavior from a base class. Runtime polymorphism lets code use a base/interface type while the actual object's overridden implementation is selected dynamically.", keyPoints: ["Use inheritance for a genuine 'is-a' substitutable relationship, not just to reuse code.", "Overridden methods should preserve the expectations of the base type (Liskov Substitution Principle).", "Prefer composition when a component 'has-a' collaborator or when behavior needs to vary independently.", "Know single/multiple inheritance differences in your language."], example: "A Shape interface with Circle and Rectangle implementations allows render(Shape) to work without knowing the concrete shape." },
      { title: "5. Overloading vs overriding", explanation: "Overloading defines multiple methods with the same name but different parameter lists; the compiler chooses based on the call's types/signature. Overriding replaces inherited instance-method behavior in a subtype; runtime dispatch selects the implementation based on the object's dynamic type.", keyPoints: ["Overloading is generally compile-time resolution; overriding supports runtime polymorphism.", "Return type alone is not sufficient to overload a method in Java.", "Static methods are hidden rather than overridden in Java.", "Use language-specific terminology: C++ virtual functions, Java override rules, and JavaScript prototype behavior are not identical."], example: "print(int) and print(String) are overloads; Dog overriding Animal.speak() is an override." },
      { title: "6. Interfaces and abstract classes", explanation: "An interface defines a contract a type agrees to implement. An abstract class is a partially implemented base type that cannot be instantiated directly and may hold shared state or implementation. The exact capabilities differ by language.", keyPoints: ["Use an interface for a capability/contract that unrelated types can implement.", "Use an abstract class when closely related types share state or implementation.", "Java supports implementing multiple interfaces but extending one class; C++ has multiple inheritance with different design trade-offs.", "Avoid treating an interface as simply a class with no methods; modern languages may allow default implementations."], example: "Flyable can be implemented by Bird and Drone even though they do not share a meaningful common base class." },
      { title: "7. Composition, aggregation, and association", explanation: "Association is a general relationship between objects. Aggregation models a whole-part relationship where parts can exist independently. Composition is a stronger ownership/lifetime relationship where the whole controls the part's lifecycle (language and domain conventions matter).", keyPoints: ["Composition often gives more flexibility than deep inheritance hierarchies.", "A Car has an Engine (composition is a common model); a Student may be associated with a Course.", "Do not overstate UML diamonds as runtime language features; they are modelling conventions."], example: "A notification service can compose an EmailSender or SmsSender strategy rather than inherit from a giant base service." },
      { title: "8. SOLID design principles", explanation: "SOLID is a set of design guidelines for maintainable object-oriented systems. They are heuristics, not laws to apply mechanically.", keyPoints: ["Single Responsibility: a module should have one coherent reason to change.", "Open/Closed: extend behavior without repeatedly modifying stable existing code.", "Liskov Substitution: subtypes should be usable wherever the base type is expected.", "Interface Segregation: clients should not depend on methods they do not use.", "Dependency Inversion: high-level policy should depend on abstractions, not concrete low-level details."], example: "Inject a PaymentGateway interface into CheckoutService so payment providers can be changed or tested without rewriting checkout logic." },
      { title: "9. Constructors, destructors, immutability, and copying", explanation: "Object lifecycle rules vary by language. Constructors establish invariants; destructors/finalizers/resource-management mechanisms handle cleanup; immutable objects cannot change their observable state after construction. Copying may be shallow or deep depending on the language and object graph.", keyPoints: ["Prefer immutable value objects when practical; they reduce shared-state bugs.", "In C++, understand RAII, copy/move constructors, and deterministic destruction.", "In Java, use try-with-resources for AutoCloseable resources; garbage collection does not automatically close files/sockets.", "Avoid relying on finalizers for resource cleanup."], example: "A configuration object created once and never mutated is easier to share safely across threads." },
      { title: "10. Exceptions, equality, and object contracts", explanation: "Exceptions represent error/exceptional control flow. Equality and hashing contracts matter when objects are stored in sets/maps. Design APIs so failure modes and object identity/value semantics are explicit.", keyPoints: ["Distinguish object identity from logical/value equality.", "In Java, equal objects must have equal hash codes; overriding equals without hashCode breaks hash-based collections.", "Catch exceptions at a level that can meaningfully recover or add context; do not silently swallow them.", "Use exceptions for exceptional failures, not routine branching."], example: "Two separate Money objects with the same currency and amount may be value-equal while having different object identities." },
    ],
    comparisons: { title: "High-value comparisons", left: "Concept A", right: "Concept B", rows: [["Abstraction", "Expose essential contract; hide complexity", "Encapsulation: bundle state/behavior and control access"], ["Overloading", "Same name, different parameter list; compile-time resolution", "Overriding: subtype replaces inherited behavior; runtime dispatch"], ["Interface", "Contract/capability; often supports multiple implementations", "Abstract class: shared base state/implementation may be provided"], ["Inheritance", "An 'is-a' subtype relationship", "Composition: a 'has-a' relationship/delegation"], ["Identity", "Whether two references denote the same object", "Equality: whether objects represent equivalent values"]] },
    questions: [
      { question: "Explain the four pillars of OOP.", answer: "Encapsulation controls access to state and bundles behavior; abstraction exposes essential contracts; inheritance models subtype reuse/specialisation; polymorphism lets one interface/type represent multiple concrete behaviors. Give one coherent example." },
      { question: "What is the difference between abstraction and encapsulation?", answer: "Abstraction focuses on what a component exposes and hides complexity; encapsulation groups state/behavior and controls access to implementation. They complement each other." },
      { question: "Overloading vs overriding?", answer: "Overloading uses the same method name with different parameter lists and is generally resolved at compile time. Overriding changes inherited instance-method behavior and enables runtime dispatch." },
      { question: "When would you choose composition over inheritance?", answer: "Choose composition when the relationship is 'has-a', when behavior should be replaceable, or when inheritance creates tight coupling/deep hierarchies. Use inheritance for a true substitutable subtype." },
      { question: "Interface vs abstract class?", answer: "An interface is primarily a contract/capability; an abstract class can share state and implementation among related types. Explain the exact language rules for the language you use." },
      { question: "What is polymorphism?", answer: "Code written against a common type can work with different concrete implementations. Runtime polymorphism commonly uses overriding and dynamic dispatch." },
      { question: "Explain SOLID briefly.", answer: "State all five principles accurately, then give one practical example such as depending on a PaymentGateway abstraction rather than constructing a provider inside CheckoutService." },
      { question: "Why are getters and setters not automatically good encapsulation?", answer: "If every field is exposed through unrestricted getters/setters, callers still depend on internal representation and can violate invariants. Expose meaningful operations that preserve valid state." },
    ],
    practical: ["Model a BankAccount with private state and invariant-preserving operations.", "Create a Shape interface/base type and two implementations; explain dynamic dispatch.", "Refactor a deep inheritance example into composition and compare coupling.", "Design a notification service using an interface and dependency injection.", "Give one example for each SOLID principle and identify a violation in a small code sample.", "In your chosen language, demonstrate equality vs identity and the correct hash contract."],
    sources: [
      { name: "Oracle Java Tutorials — Object-Oriented Programming Concepts", description: "Official Java learning material covering objects, classes, inheritance, interfaces, and encapsulation. The tutorial notes that it targets JDK 8; use it for core concepts and verify newer language details in current Java documentation.", url: "https://docs.oracle.com/javase/tutorial/java/concepts/" },
      { name: "Oracle Java Tutorials — Classes and Objects", description: "Official reference for classes, fields, methods, constructors, access control, and object creation.", url: "https://docs.oracle.com/javase/tutorial/java/javaOO/" },
      { name: "Oracle Java Tutorials — Interfaces and Inheritance", description: "Official material for interfaces, inheritance, overriding, abstract classes, and polymorphism.", url: "https://docs.oracle.com/javase/tutorial/java/IandI/" },
      { name: "C++ Core Guidelines — Classes and Class Hierarchies", description: "Community-maintained guidelines associated with the C++ community, useful for class design, invariants, interfaces, and avoiding overexposed state.", url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-class" },
    ],
    caveat: "OOP features are language-specific. Learn the shared design ideas, then verify syntax and rules for Java, C++, C#, Python, or JavaScript separately. The linked Oracle tutorial is an older JDK 8 tutorial, so it is not a reference for the newest Java features.",
  },
};

export default function SubjectStudyPage({ subject }: { subject: Subject }) {
  const item = data[subject];
  return (
    <main className="min-h-screen bg-[#080B16] px-4 pb-20 pt-7 text-white sm:px-7 sm:pt-10 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/practice/interview" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.08]">
          <FaArrowLeft aria-hidden="true" /> Interview preparation
        </Link>

        <header className="mt-8 rounded-[2rem] border border-violet-300/15 bg-[radial-gradient(ellipse_at_top_right,_rgba(124,58,237,0.2),_transparent_50%),linear-gradient(135deg,#11172a,#0c1020_65%)] p-6 sm:p-10 lg:p-12">
          <span className="inline-flex rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-violet-200">{item.code} • Interview notes</span>
          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">{item.title}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{item.subtitle}</p>
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-400">{item.overview}</p>
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {item.studyOrder.map((step, index) => (
              <div key={step} className="flex gap-3 rounded-xl border border-white/[0.07] bg-black/15 p-3">
                <span className="text-xs font-black text-violet-300">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-xs leading-5 text-slate-300">{step}</span>
              </div>
            ))}
          </div>
        </header>

        <section className="pt-12">
          <div className="mb-6 flex items-center gap-3">
            <FaBookOpen className="text-xl text-violet-300" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">Study notes</p>
              <h2 className="text-2xl font-black">Core concepts, explained</h2>
            </div>
          </div>
          <div className="space-y-4">
            {item.topics.map((topic) => (
              <article key={topic.title} className="rounded-2xl border border-white/[0.09] bg-[#111827] p-5 sm:p-7">
                <h3 className="text-lg font-bold text-white sm:text-xl">{topic.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{topic.explanation}</p>
                <ul className="mt-4 space-y-2">
                  {topic.keyPoints.map((point) => <li key={point} className="flex gap-2 text-sm leading-6 text-slate-400"><FaCheckCircle className="mt-1 shrink-0 text-xs text-violet-300" />{point}</li>)}
                </ul>
                {topic.example && <p className="mt-4 rounded-xl border border-violet-300/10 bg-violet-300/[0.05] p-4 text-sm leading-6 text-slate-300"><span className="font-bold text-violet-200">Example: </span>{topic.example}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="pt-12">
          <h2 className="text-2xl font-black">Important comparisons</h2>
          <p className="mt-2 text-sm text-slate-400">Be able to explain both sides and when each is appropriate.</p>
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.09]">
            <div className="grid grid-cols-3 bg-white/[0.06] text-xs font-bold text-slate-200 sm:text-sm">
              <div className="p-3 sm:p-4">Topic</div><div className="p-3 sm:p-4">{item.comparisons.left}</div><div className="p-3 sm:p-4">{item.comparisons.right}</div>
            </div>
            {item.comparisons.rows.map((row) => (
              <div key={row[0]} className="grid grid-cols-3 border-t border-white/[0.07] text-xs leading-5 text-slate-300 sm:text-sm">
                {row.map((cell, index) => <div key={index} className={`p-3 sm:p-4 ${index === 0 ? "font-semibold text-white" : ""}`}>{cell}</div>)}
              </div>
            ))}
          </div>
        </section>

        <section className="pt-12">
          <div className="mb-5 flex items-center gap-3">
            <FaLightbulb className="text-xl text-amber-300" aria-hidden="true" />
            <h2 className="text-2xl font-black">Common interview questions</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {item.questions.map((qa, index) => (
              <details key={qa.question} className="group rounded-xl border border-white/[0.09] bg-[#111827] p-4 sm:p-5">
                <summary className="cursor-pointer list-none text-sm font-semibold leading-6 text-white marker:hidden">
                  <span className="mr-2 text-xs font-black text-violet-300">{String(index + 1).padStart(2, "0")}</span>{qa.question}
                  <span className="float-right ml-2 text-violet-300 transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-7 text-slate-400">{qa.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pt-12">
          <h2 className="text-2xl font-black">Learn by doing</h2>
          <p className="mt-2 text-sm text-slate-400">Try these tasks without looking at the answer first. Explain your reasoning out loud.</p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {item.practical.map((task, index) => (
              <div key={task} className="flex gap-3 rounded-xl border border-white/[0.08] bg-[#111827] p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-300/10 text-xs font-bold text-emerald-200">{index + 1}</span>
                <p className="text-sm leading-6 text-slate-300">{task}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-12">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">Verified learning references</p>
            <h2 className="mt-2 text-2xl font-black">Go deeper with trusted sources</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Primary textbooks, standards bodies, and official documentation. Start with the textbook/tutorial, then consult standards when you need exact protocol or language behavior.</p>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {item.sources.map((source) => (
              <a key={source.name} href={source.url} target="_blank" rel="noreferrer" className="group rounded-xl border border-white/[0.09] bg-[#111827] p-4 transition hover:border-violet-300/30 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold leading-6 text-white">{source.name}</h3>
                  <FaExternalLinkAlt className="mt-1 shrink-0 text-xs text-slate-500 group-hover:text-violet-300" />
                </div>
                <p className="mt-2 text-xs leading-6 text-slate-400">{source.description}</p>
              </a>
            ))}
          </div>
          <p className="mt-4 rounded-xl border border-amber-300/10 bg-amber-300/[0.04] p-4 text-xs leading-6 text-slate-400"><span className="font-bold text-amber-200">Accuracy note: </span>{item.caveat}</p>
        </section>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/practice/interview" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white"><FaArrowLeft /> Back to all interview subjects</Link>
          <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-2 text-sm font-semibold text-violet-200 hover:text-white">Back to top <FaArrowRight /></a>
        </div>
      </div>
    </main>
  );
}
