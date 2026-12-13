const oneLinerNotes = {
  python: {
    title: "Python (NCERT 11–12)",
    icon: "🐍",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. Core Basics & Data Types",
        body: "Python is an interpreted, dynamically typed, high-level language created by Guido van Rossum. Because it is dynamically typed, variable types are determined at runtime. Core data types are divided into Mutable (can be modified in-place: List, Dictionary, Set) and Immutable (cannot be modified after creation: int, float, bool, str, Tuple).",
        tip: "Exam Trap: A single-element tuple MUST have a trailing comma, e.g., t = (5,). Without the comma, Python treats (5) as an integer."
      },
      {
        heading: "2. Operators, Slicing & Functions",
        body: "Division '/' always returns a float (10 / 2 = 5.0), whereas '//' performs Floor Division and rounds down to the nearest integer (-7 // 2 = -4). Slicing uses [start : stop : step], where 'stop' is excluded and step -1 reverses the sequence. Functions are defined with 'def'; default parameters must always appear after non-default parameters.",
        tip: "Identity vs Equality: '==' compares values, while 'is' checks if both variables point to the exact same memory location."
      },
      {
        heading: "3. File Handling & Pickle Module",
        body: "Text files use 'r' (read), 'w' (overwrite/create), and 'a' (append). Binary files use 'rb', 'wb', and 'ab'. Opening in 'w' mode erases existing data, whereas 'a' preserves it. For binary serialization, the pickle module uses pickle.dump(obj, file) to write and pickle.load(file) to read Python objects back.",
        tip: "Pointer Methods: seek(offset) moves the file pointer to a specific byte; tell() returns its current byte position."
      }
    ]
  },

  dbms: {
    title: "DBMS & SQL",
    icon: "🗄️",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. Relational Model & Keys",
        body: "In a relational table, Degree is the number of attributes (columns) and Cardinality is the number of tuples (rows). A Candidate Key is a minimal Super Key that uniquely identifies a row. One Candidate Key is chosen as the Primary Key (cannot be NULL or duplicate), while the remaining ones are Alternate Keys. A Foreign Key links two tables to maintain Referential Integrity.",
        tip: "Quick Formula: Every Primary Key is a Candidate Key, and every Candidate Key is a Super Key—but not vice versa."
      },
      {
        heading: "2. SQL Command Categories",
        body: "DDL (CREATE, ALTER, DROP, TRUNCATE) defines structure and is auto-committed. DML (SELECT, INSERT, UPDATE, DELETE) manipulates data and can be rolled back. DCL (GRANT, REVOKE) controls permissions, and TCL (COMMIT, ROLLBACK, SAVEPOINT) manages transactions. Aggregate functions (COUNT, SUM, AVG, MAX, MIN) ignore NULL values except COUNT(*).",
        tip: "WHERE vs HAVING: WHERE filters individual rows before grouping; HAVING filters grouped results after GROUP BY."
      },
      {
        heading: "3. Normalization & ACID Properties",
        body: "Normalization reduces redundancy and anomalies. 1NF eliminates multivalued attributes (atomic values only); 2NF eliminates Partial Dependency; 3NF eliminates Transitive Dependency; BCNF ensures every determinant is a Candidate Key. Database transactions must follow ACID: Atomicity (all or nothing), Consistency, Isolation, and Durability.",
        tip: "DELETE vs TRUNCATE vs DROP: DELETE removes specific rows (slowest, rollback possible); TRUNCATE removes all rows; DROP deletes the entire table."
      }
    ]
  },

  os: {
    title: "Operating Systems",
    icon: "⚙️",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. Process States & CPU Scheduling",
        body: "A process moves through New, Ready, Running, Waiting (Blocked), and Terminated states, tracked by its Process Control Block (PCB). Non-preemptive scheduling includes FCFS (suffers from Convoy Effect) and SJF (gives minimum average waiting time). Preemptive scheduling includes SRTF and Round Robin (uses a Time Quantum, best for time-sharing systems).",
        tip: "Starvation: Priority Scheduling and SJF can cause starvation for low-priority/long jobs; solved using Aging."
      },
      {
        heading: "2. Deadlock & Synchronization",
        body: "Deadlock occurs only when all 4 Coffman conditions hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Deadlock Avoidance uses Dijkstra's Banker's Algorithm to check for a Safe State. Semaphores solve the Critical Section problem using wait(P) and signal(V) operations.",
        tip: "Mutex vs Semaphore: A Binary Semaphore (0 or 1) acts like a Mutex lock to enforce mutual exclusion."
      },
      {
        heading: "3. Memory Management & Paging",
        body: "Fixed partitioning and Paging suffer from Internal Fragmentation; Variable partitioning and Segmentation suffer from External Fragmentation (solved by Compaction). Virtual Memory uses Demand Paging to run processes larger than RAM. When the CPU spends more time swapping pages than executing instructions, it is called Thrashing.",
        tip: "Belady's Anomaly: Increasing memory frames can actually increase page faults in FIFO—never in LRU or Optimal."
      }
    ]
  },

  digital: {
    title: "Digital Logic",
    icon: "🔌",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. Number Systems & Complements",
        body: "Computers represent signed negative numbers using 2's Complement because it has only one representation for zero and simplifies subtraction into addition. To find 2's complement, invert all bits (1's complement) and add 1. BCD (Binary Coded Decimal) encodes each decimal digit (0–9) into 4 bits; Excess-3 is BCD + 3 (a self-complementing code).",
        tip: "Gray Code: Adjacent numbers differ by only 1 bit, which minimizes errors in K-Maps and rotary encoders."
      },
      {
        heading: "2. Logic Gates, Boolean Algebra & K-Map",
        body: "NAND and NOR are Universal Gates because any Boolean expression can be implemented using only NAND or only NOR gates. De Morgan's Laws state: (A + B)' = A' · B' and (A · B)' = A' + B'. A Karnaugh Map (K-Map) with n variables has 2ⁿ cells arranged in Gray Code order to simplify Boolean expressions.",
        tip: "XOR Gate: Output is 1 when inputs are different (odd number of 1s); XNOR output is 1 when inputs are equal."
      },
      {
        heading: "3. Combinational & Sequential Circuits",
        body: "Combinational circuits (no memory) depend only on current inputs: Half Adder (Sum = A⊕B, Carry = A·B), Full Adder (2 Half Adders + 1 OR gate), Multiplexer (2ⁿ inputs, n select lines, 1 output), and Decoder (n inputs, 2ⁿ outputs). Sequential circuits use Flip-Flops (1-bit memory) with a clock: SR, JK, D, and T Flip-Flops.",
        tip: "JK Flip-Flop: Solves the invalid state (S=1, R=1) of an SR Flip-Flop by toggling the output when J=1, K=1."
      }
    ]
  },

  networks: {
    title: "Computer Networks",
    icon: "🌐",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. OSI Model & Network Devices",
        body: "The 7 OSI layers from bottom to top are: Physical (bits), Data Link (frames), Network (packets), Transport (segments), Session, Presentation (encryption/compression), and Application. Repeaters and Hubs work at Layer 1; Bridges and Switches at Layer 2 (MAC address); Routers at Layer 3 (IP address); Gateways operate across all layers.",
        tip: "Mnemonic (Bottom to Top): Please Do Not Throw Sausage Pizza Away."
      },
      {
        heading: "2. IP Addressing & Subnetting",
        body: "IPv4 is 32 bits (4 octets, dotted decimal), IPv6 is 128 bits (hexadecimal), and a MAC address is 48 bits. Classful IPv4 ranges: Class A (1–126), Class B (128–191), Class C (192–223), Class D (224–239, Multicast), Class E (240–255, Experimental). 127.0.0.1 is reserved for Loopback testing.",
        tip: "Private IPs: 10.x.x.x (Class A), 172.16–31.x.x (Class B), and 192.168.x.x (Class C) are not routable on the public internet."
      },
      {
        heading: "3. Protocols & Port Numbers",
        body: "TCP is connection-oriented, uses a 3-way handshake (SYN, SYN-ACK, ACK), and guarantees delivery. UDP is connectionless, faster, and used for DNS, DHCP, and live streaming. DNS maps domain names to IPs; ARP maps IP addresses to MAC addresses; SMTP sends emails while POP3/IMAP receive them.",
        tip: "Must-Know Ports: FTP (20/21), SSH (22), Telnet (23), SMTP (25), DNS (53), HTTP (80), POP3 (110), HTTPS (443)."
      }
    ]
  },

  dsa: {
    title: "Data Structures & Algorithms",
    icon: "🌳",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. Linear Data Structures",
        body: "Arrays provide O(1) random access via contiguous memory, while Linked Lists allow O(1) insertion/deletion at known positions using pointers. Stacks follow LIFO (used in recursion, undo, infix-to-postfix conversion). Queues follow FIFO (used in CPU scheduling, print spooling, and BFS traversal).",
        tip: "Circular Queue: Solves the wasted space problem of a simple linear array queue using modulo arithmetic (rear + 1) % size."
      },
      {
        heading: "2. Trees, BST & Graphs",
        body: "A Binary Tree has at most 2 children per node; a Complete Binary Tree with n nodes has height ⌊log₂ n⌋. In a Binary Search Tree (BST), Left < Root < Right—so Inorder traversal (Left-Root-Right) always prints elements in sorted ascending order. For Graphs, BFS uses a Queue (finds shortest path in unweighted graphs) and DFS uses a Stack/Recursion.",
        tip: "Spanning Tree: A graph with V vertices has a Spanning Tree with exactly V − 1 edges and no cycles (Prim's & Kruskal's algorithms)."
      },
      {
        heading: "3. Searching, Sorting & Complexity",
        body: "Linear Search runs in O(n); Binary Search requires a sorted array and runs in O(log n). Merge Sort guarantees O(n log n) in best, average, and worst cases (uses O(n) extra space). Quick Sort is O(n log n) on average but O(n²) in the worst case (already sorted array with poor pivot). Hash Tables offer O(1) average lookup.",
        tip: "Stable Sorts: Insertion Sort, Bubble Sort, and Merge Sort preserve the relative order of equal elements; Quick Sort and Heap Sort do not."
      }
    ]
  },

  coa: {
    title: "Computer Org. & Architecture",
    icon: "🖥️",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. CPU Registers & Instruction Cycle",
        body: "The Instruction Cycle consists of Fetch, Decode, and Execute. Key registers: Program Counter (PC) holds the address of the next instruction; Instruction Register (IR) holds the currently executing instruction; MAR holds the memory address; MDR/MBR holds the data being transferred; Accumulator (AC) stores intermediate ALU results.",
        tip: "PC Auto-Increment: Immediately after fetching an instruction, the PC increments to point to the next instruction in memory."
      },
      {
        heading: "2. Memory Hierarchy & Cache",
        body: "From fastest/smallest to slowest/largest: Registers → L1/L2/L3 Cache → RAM (Main Memory) → Secondary Storage (SSD/HDD). Cache Memory exploits the Principle of Locality of Reference (Temporal: recently used data; Spatial: nearby addresses). SRAM (flip-flops) is faster and used in Cache; DRAM (capacitors) needs periodic refreshing and is used in RAM.",
        tip: "Cache Mapping: Direct Mapping is simplest, Fully Associative is most flexible, and Set-Associative balances both."
      },
      {
        heading: "3. I/O Transfer, Pipelining & RISC vs CISC",
        body: "I/O transfer modes include Programmed I/O, Interrupt-Driven I/O, and DMA (Direct Memory Access, which transfers data directly between I/O and RAM without continuous CPU involvement). Pipelining increases instruction throughput (not single-instruction latency). RISC uses fixed-length instructions and load/store architecture; CISC uses variable-length, complex instructions.",
        tip: "Speedup Limit: Ideal speedup of a k-stage pipeline is k, reduced in practice by Structural, Data, and Control hazards."
      }
    ]
  },

  web: {
    title: "Web Tech & Cyber Security",
    icon: "🔒",
    readTime: "2 min read",
    sections: [
      {
        heading: "1. HTML, CSS & Client-Server Basics",
        body: "HTML defines the structure of a webpage, CSS controls visual styling and layout, and JavaScript handles client-side interactivity. HTTP is a stateless protocol. GET requests append form data to the URL (visible, bookmarkable, limited length), whereas POST sends data inside the request body (safer for sensitive or large payloads).",
        tip: "Cookies vs Sessions: Cookies are small text files stored on the user's browser; Sessions store user state securely on the server."
      },
      {
        heading: "2. Common Cyber Threats & Malware",
        body: "Phishing tricks users into revealing passwords via fake emails or websites. Ransomware encrypts a victim's files and demands payment for the decryption key. A Virus attaches to a host file and needs user action to spread, whereas a Worm self-replicates across networks independently. A Trojan disguises itself as legitimate software.",
        tip: "SQL Injection: Attackers inject malicious SQL into input forms; prevented using Prepared Statements (Parameterized Queries)."
      },
      {
        heading: "3. Cryptography, HTTPS & Firewalls",
        body: "Symmetric Encryption (AES, DES) uses a single shared secret key for both encryption and decryption—fast for bulk data. Asymmetric Encryption (RSA) uses a Public Key to encrypt and a Private Key to decrypt. HTTPS combines HTTP with SSL/TLS encryption (Port 443). A Firewall monitors and filters incoming and outgoing network traffic based on security rules.",
        tip: "Digital Signature: Created by encrypting a message hash with the sender's Private Key, ensuring Authentication and Non-Repudiation."
      }
    ]
  }
};
