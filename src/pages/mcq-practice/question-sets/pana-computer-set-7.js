// PANA Academy – Quick Learner Book for Computer Engineering License Preparation
// Past Question Set, Set 7 (100 questions).
// Questions, options and answers follow the book's answer key. Explanations
// are written in our own words to match the book's answers.
// Q33 has three correct options in the book's key, so its answer is a list.
export default {
  id: "pana-computer-past-set-7",
  title: "Computer Engineering – Past Question Set 7",
  subject: "Computer Engineering",
  description: "100 past licence-exam questions with the book's answer key.",
  source: {
    book: "Quick Learner Book for Computer Engineering License Preparation",
    authors: "PANA Academy",
    publisher: "Maitighar, Kathmandu",
    pages: "Past Question Set – Set 7",
    note: "Questions and answers are from the book. Explanations are in our own words, following the book's answers.",
  },
  questions: [
    // ---- Database & Software Engineering ----
    // Q1
    {
      question: "Which normal form follows the non-partial dependency rule?",
      options: ["First Normal Form (1NF)", "Second Normal Form (2NF)", "Third Normal Form (3NF)", "Boyce–Codd Normal Form (BCNF)"],
      answer: "B",
      explanation: "In 2NF, every non-key column must depend on the whole primary key, not just part of it. 3NF goes further and removes transitive dependencies.",
    },
    // Q2
    {
      question: "What does DataFrame refer to?",
      options: ["A database table", "A data structure in Python Pandas", "A Java collection", "A file system"],
      answer: "B",
      explanation: "A Pandas DataFrame holds data in labelled rows and columns, much like a spreadsheet, and is widely used for data analysis.",
    },
    // Q3
    {
      question: "Partial dependency is removed in:",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: "B",
      explanation: "A partial dependency is when a column depends on only part of a composite key. Moving it to its own table brings the design to 2NF.",
    },
    // Q4
    {
      question: "ACID property ensuring valid data is:",
      options: ["Atomicity", "Consistency", "Isolation", "Durability"],
      answer: "B",
      explanation: "Consistency means every transaction leaves the database obeying all its rules, such as keys and constraints.",
    },
    // Q5
    {
      question: "Which ACID property ensures the database remains valid throughout a transaction?",
      options: ["Atomicity", "Consistency", "Isolation", "Durability"],
      answer: "B",
      explanation: "Consistency takes the database from one valid state to another. Atomicity is about all-or-nothing, and durability is about surviving failures.",
    },
    // Q6
    {
      question: "Functional dependency in DBMS represents:",
      options: ["Relationship between attributes", "Relationship between tuples", "Relationship between tables", "Relationship between databases"],
      answer: "A",
      explanation: "X → Y means the value of attribute X fixes the value of attribute Y. A roll number, for example, determines a student's name.",
    },
    // Q7
    {
      question: "In transactions, ACID properties are checked by:",
      options: ["Scheduler", "Transaction manager", "Query processor", "Data dictionary"],
      answer: "B",
      explanation: "The transaction manager controls when transactions begin, commit and roll back, working with logging and locking to keep ACID.",
    },
    // Q8
    {
      question: "A schedule is conflict-serializable if:",
      options: ["It has no conflicts", "It is equivalent to a serial schedule", "It uses locks", "It avoids deadlock"],
      answer: "B",
      explanation: "If swapping non-conflicting operations can turn the schedule into one where transactions run one after another, it is conflict-serializable. The precedence graph then has no cycle.",
    },

    // ---- Artificial Intelligence & Machine Learning ----
    // Q9
    {
      question: "How many outputs are there in fuzzy logic systems?",
      options: ["Single crisp output", "Multiple crisp outputs", "Multiple fuzzy outputs", "Binary output"],
      answer: "C",
      explanation: "Several fuzzy rules can be partly true at the same time, each giving its own fuzzy output. Defuzzification later combines them into a crisp value.",
    },
    // Q10
    {
      question: "What does a fuzzifier do?",
      options: ["Converts fuzzy data to crisp", "Converts crisp input to fuzzy values", "Removes ambiguity", "Applies inference rules"],
      answer: "B",
      explanation: "It turns an exact input into degrees of membership. For example, 28 °C may become 0.7 \"warm\" and 0.3 \"hot\".",
    },
    // Q11
    {
      question: "What is the output of the 8-Queen problem?",
      options: ["A single solution", "Number of steps", "All possible valid arrangements", "A chessboard"],
      answer: "C",
      explanation: "The task is to find every way to place 8 queens so that none attacks another. There are 92 such arrangements.",
    },
    // Q12
    {
      question: "Who is known as the Father of Artificial Intelligence?",
      options: ["Alan Turing", "John McCarthy", "Marvin Minsky", "Herbert Simon"],
      answer: "B",
      explanation: "John McCarthy introduced the term \"artificial intelligence\" and helped organise the 1956 Dartmouth conference that launched the field.",
    },
    // Q13
    {
      question: "Which was the earliest neural network model?",
      options: ["Backpropagation", "Hopfield Network", "Perceptron", "CNN"],
      answer: "C",
      explanation: "Frank Rosenblatt's perceptron dates from the late 1950s, well before the other options. Backpropagation is a training method, not a network model.",
    },
    // Q14
    {
      question: "Learning using labeled data is called:",
      options: ["Unsupervised learning", "Reinforcement learning", "Supervised learning", "Semi-supervised learning"],
      answer: "C",
      explanation: "The label acts like a teacher's correct answer: the model compares its output with it and improves.",
    },
    // Q15
    {
      question: "A semantic network in Artificial Intelligence is represented using which structure?",
      options: ["Tree", "Table", "Graph", "Matrix"],
      answer: "C",
      explanation: "Concepts are the nodes and their relationships are labelled edges, such as Dog —is a→ Animal.",
    },
    // Q16
    {
      question: "Knowledge acquisition in an expert system means:",
      options: ["Coding rules", "Extracting knowledge from experts", "Debugging", "Inference"],
      answer: "B",
      explanation: "A knowledge engineer collects what human experts know, for example through interviews, and organises it for the knowledge base.",
    },
    // Q17
    {
      question: "MYCIN expert system was developed for:",
      options: ["Weather forecasting", "Blood disease diagnosis", "Financial analysis", "Network security"],
      answer: "B",
      explanation: "MYCIN identified bacteria causing serious blood infections and suggested suitable antibiotics.",
    },
    // Q18
    {
      question: "Fuzzy logic is fundamentally based on:",
      options: ["Two-valued set", "Crisp set", "Multi-valued set", "Binary set"],
      answer: "C",
      explanation: "Membership in a fuzzy set can be any value from 0 to 1. The other three options allow only \"in\" or \"out\".",
    },
    // Q19
    {
      question: "Artificial Intelligence is mainly based on:",
      options: ["Animal intelligence", "Machine intelligence", "Human intelligence", "Biological intelligence"],
      answer: "C",
      explanation: "AI tries to copy human abilities such as reasoning, learning and problem solving in machines.",
    },
    // Q20
    {
      question: "Which type of neural network is commonly used for speech recognition?",
      options: ["Weak neural network", "Strong neural network", "Cognitive neural network", "Static neural network"],
      answer: "B",
      explanation: "The book uses \"strong\" for networks powerful enough to follow sound patterns over time, such as recurrent networks (RNN, LSTM).",
      note: "\"Weak\" and \"strong\" are not standard names for neural networks. Answer as the book does for this question.",
    },
    // Q21
    {
      question: "ANN that supports voice & speech recognition:",
      options: ["Weak neural network", "Strong neural network", "Cognitive network", "Static network"],
      answer: "B",
      explanation: "By \"strong\", the book means deep networks with many hidden layers, which can learn the complex patterns in speech.",
      note: "\"Weak\" and \"strong\" are not standard names for neural networks. Answer as the book does for this question.",
    },
    // Q22
    {
      question: "Which type of learning uses both labeled and unlabeled data?",
      options: ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "Semi-supervised learning"],
      answer: "D",
      explanation: "It uses a small labelled set together with a large unlabelled one, which helps when labelling data is slow or expensive.",
    },
    // Q23
    {
      question: "Which is an unsupervised learning algorithm?",
      options: ["Linear regression", "K-means clustering", "Logistic regression", "Decision tree"],
      answer: "B",
      explanation: "K-means forms groups from similarity alone. The other three have to be trained with known answers.",
    },
    // Q24
    {
      question: "Which is a main subfield of NLP?",
      options: ["Syntax", "Robotics", "Vision", "Control systems"],
      answer: "A",
      explanation: "Natural language processing studies syntax (sentence structure), semantics (meaning) and pragmatics (use in context). The others are separate fields.",
    },
    // Q25
    {
      question: "Space complexity of Iterative Deepening DFS is:",
      options: ["b^d", "b·d", "log(b^d)", "b^d / 2"],
      answer: "B",
      explanation: "Like DFS, it stores only the current path and the siblings along it, about b nodes at each of d levels. Its time complexity is still about b^d.",
    },
    // Q26
    {
      question: "The number of solutions for the 4-queen problem is:",
      options: ["1", "2", "4", "8"],
      answer: "B",
      explanation: "On a 4×4 board there are exactly 2 arrangements, with queens in columns 2, 4, 1, 3 or 3, 1, 4, 2 going down the rows. They are mirror images of each other.",
    },

    // ---- Computer Architecture & Microprocessor ----
    // Q27
    {
      question: "How many flags are there in the 8085 microprocessor?",
      options: ["3", "5", "6", "8"],
      answer: "B",
      explanation: "The five flags are Sign, Zero, Auxiliary Carry, Parity and Carry.",
    },
    // Q28
    {
      question: "The 8086 microprocessor has how many modes?",
      options: ["1", "2", "3", "4"],
      answer: "B",
      explanation: "It has minimum mode for one processor and maximum mode for systems with several. The MN/MX pin selects between them.",
    },
    // Q29
    {
      question: "Which component initiates data transfer between CPU and I/O devices?",
      options: ["RAM", "DMA controller", "Control Unit", "ALU"],
      answer: "C",
      explanation: "The control unit produces the read and write signals that start each transfer. A DMA controller moves data between I/O and memory without the CPU.",
    },
    // Q30
    {
      question: "BCD (Binary Coded Decimal) uses how many bits?",
      options: ["2", "3", "4", "8"],
      answer: "C",
      explanation: "Each decimal digit needs 4 bits, because 3 bits can show only 8 values and there are 10 digits.",
    },
    // Q31
    {
      question: "I/O mapping in microprocessors is done using:",
      options: ["Memory addressing", "Separate I/O address space", "Registers only", "Stack"],
      answer: "B",
      explanation: "In I/O-mapped I/O, devices have their own addresses, separate from memory, and are reached with the IN and OUT instructions.",
    },
    // Q32
    {
      question: "8086 works in which mode in single processor systems?",
      options: ["Maximum mode", "Protected mode", "Minimum mode", "Real mode"],
      answer: "C",
      explanation: "In minimum mode, the 8086 produces all the bus control signals itself. Maximum mode uses a separate bus controller so that several processors can work together.",
    },
    // Q33
    {
      question: "Which option represents a valid BCD number?",
      options: ["0011", "1001", "0111", "1010"],
      answer: ["A", "B", "C"],
      explanation: "Valid BCD codes run from 0000 (0) to 1001 (9), so 0011 (3), 1001 (9) and 0111 (7) are all valid. Only 1010 (10) is not.",
      note: "The book's key accepts (a), (b) and (c). The question was probably meant to ask which one is invalid.",
    },
    // Q34
    {
      question: "What is the data format for USART?",
      options: ["Parallel", "Binary only", "Start bit, data bits, parity, stop bit", "ASCII only"],
      answer: "C",
      explanation: "In asynchronous mode, each character is sent as a frame: a start bit, the data bits, an optional parity bit and the stop bit(s).",
    },
    // Q35
    {
      question: "The BCD automatic correction code is:",
      options: ["0011", "0110", "1001", "0101"],
      answer: "B",
      explanation: "Adding 6 (0110) corrects a BCD sum above 9. For example, 1010 + 0110 = 1 0000, which is BCD for 10.",
    },
    // Q36
    {
      question: "After interrupt, program counter stores:",
      options: ["Current instruction", "Next instruction address", "Stack pointer", "Interrupt number"],
      answer: "B",
      explanation: "The program counter always holds the address of the next instruction. When an interrupt comes, that address is saved so the program can continue from there later.",
    },
    // Q37
    {
      question: "32-bit address bus maximum memory is:",
      options: ["2 GB", "4 GB", "8 GB", "16 GB"],
      answer: "B",
      explanation: "2³² = 4,294,967,296 bytes, which is 4 GB when each address holds one byte.",
    },
    // Q38
    {
      question: "Which I/O uses 8-bit address line in 8086?",
      options: ["Programmed I/O", "I/O-mapped I/O", "Memory-mapped I/O", "DMA"],
      answer: "B",
      explanation: "In I/O-mapped I/O, IN and OUT can take a fixed 8-bit port number, giving 256 ports. The 8086 can also use a 16-bit port address held in DX.",
    },
    // Q39
    {
      question: "How many bits are used to represent Memory-Mapped I/O?",
      options: ["4 bits", "8 bits", "16 bits", "32 bits"],
      answer: "B",
      explanation: "The book's answer is 8 bits, though its own hint says the number can vary with the processor.",
      note: "The usual answer for the 8085 is 16 bits (c), because a memory-mapped device uses a full memory address. 8 bits is the port address size in I/O-mapped I/O.",
    },
    // Q40
    {
      question: "DMA data transfer is initiated by:",
      options: ["I/O device", "Memory", "Processor", "Bus controller"],
      answer: "C",
      explanation: "The processor sets up the DMA controller with the address, the amount of data and the direction. The controller then moves the data by itself.",
      note: "The request to start each transfer (DREQ) comes from the I/O device, so some books choose (a). Answer as the book does for this question.",
    },
    // Q41
    {
      question: "Princeton architecture is also known as:",
      options: ["Harvard architecture", "Modified Harvard", "Von Neumann architecture", "RISC"],
      answer: "C",
      explanation: "It keeps instructions and data in one shared memory. Harvard architecture uses separate memories for each.",
    },
    // Q42
    {
      question: "Logical to physical address translation is handled by:",
      options: ["ALU", "Cache", "MMU", "Register"],
      answer: "C",
      explanation: "The Memory Management Unit converts each logical address using page tables, with help from the TLB for speed.",
    },
    // Q43
    {
      question: "Flip-flop is used for:",
      options: ["Arithmetic operations", "Memory storage", "Amplification", "Rectification"],
      answer: "B",
      explanation: "One flip-flop stores one bit. Groups of them make up registers and counters.",
    },
    // Q44
    {
      question: "Characteristic equation of JK flip-flop is:",
      options: ["Qn+1 = JQ' + KQ", "Qn+1 = JQ' + K'Q", "Qn+1 = JQ + KQ'", "Qn+1 = J'Q + KQ'"],
      answer: "B",
      explanation: "The output becomes 1 if it was 0 and J sets it (JQ'), or if it was 1 and K does not reset it (K'Q).",
    },
    // Q45
    {
      question: "RS Flip-Flop has how many valid input combinations?",
      options: ["2", "3", "4", "1"],
      answer: "B",
      explanation: "The valid ones are hold (R=0, S=0), set (R=0, S=1) and reset (R=1, S=0). R = S = 1 is not allowed.",
    },
    // Q46
    {
      question: "A Master-Slave Flip-Flop is designed to prevent:",
      options: ["Short circuits", "Race conditions", "Overvoltage", "Logic errors"],
      answer: "B",
      explanation: "The master and slave are never active at the same time, so the output changes only once per clock pulse instead of racing around.",
    },

    // ---- Data Structures & Algorithms ----
    // Q47
    {
      question: "What is the worst-case time complexity of Quick Sort?",
      options: ["O(n log n)", "O(log n)", "O(n²)", "O(n)"],
      answer: "C",
      explanation: "It happens when the pivot is always the smallest or largest item, for example with sorted data and a poor pivot choice. The average case is O(n log n).",
    },
    // Q48
    {
      question: "The main advantage of a linked list over an array is:",
      options: ["Faster access time", "Fixed size", "Dynamic memory allocation", "Less memory usage"],
      answer: "C",
      explanation: "Nodes are created and freed while the program runs, so the list can be any size. An array gives faster access but usually has a fixed size.",
    },
    // Q49
    {
      question: "Which is the container of data?",
      options: ["Variable", "Array", "Data structure", "Register"],
      answer: "C",
      explanation: "\"Data structure\" is the general term for any way of holding and organising data. An array is only one example of it.",
    },
    // Q50
    {
      question: "In which sorting technique is divide and exchange used?",
      options: ["Bubble sort", "Merge sort", "Quick sort", "Selection sort"],
      answer: "C",
      explanation: "Quick sort divides the array around a pivot and exchanges items so that smaller ones go to one side and larger ones to the other.",
    },
    // Q51
    {
      question: "Which sorting technique is most suitable for managing very large data sets (big data)?",
      options: ["Bubble sort", "Quick sort", "Merge sort", "Selection sort"],
      answer: "C",
      explanation: "Merge sort is always O(n log n) and can sort data on disk in pieces, then merge them, so the data does not have to fit in RAM.",
    },
    // Q52
    {
      question: "Partition and merge sort techniques are examples of:",
      options: ["Greedy method", "Divide and conquer", "Dynamic programming", "Backtracking"],
      answer: "B",
      explanation: "Both split a problem into smaller parts, solve those parts, and use the results to solve the whole. Partitioning is the key step of quick sort.",
    },
    // Q53
    {
      question: "What is the size of array int a[12] (int = 4 bytes)?",
      options: ["12 bytes", "24 bytes", "48 bytes", "96 bytes"],
      answer: "C",
      explanation: "12 elements × 4 bytes each = 48 bytes.",
    },
    // Q54
    {
      question: "If int occupies 2 bytes, the size of int a[12] is:",
      options: ["12 bytes", "18 bytes", "24 bytes", "48 bytes"],
      answer: "C",
      explanation: "12 elements × 2 bytes each = 24 bytes.",
    },

    // ---- Networking & Protocols ----
    // Q55
    {
      question: "X.25 protocol works in which OSI layer?",
      options: ["Physical", "Data Link", "Network", "Transport"],
      answer: "C",
      explanation: "X.25 is best known for its packet layer, which sets up virtual circuits at the network layer. The full standard also covers the two layers below.",
    },
    // Q56
    {
      question: "In which OSI layer is data segmentation performed?",
      options: ["Network", "Transport", "Session", "Data Link"],
      answer: "B",
      explanation: "The transport layer cuts application data into segments and puts them back together at the other end.",
    },
    // Q57
    {
      question: "A packet firewall operates at which OSI layer?",
      options: ["Physical", "Network", "Transport", "Application"],
      answer: "B",
      explanation: "It filters mainly on IP addresses, which are network layer information, and often checks port numbers too.",
    },
    // Q58
    {
      question: "In TCP/IP model, which layer is equivalent to the OSI Network layer?",
      options: ["Internet layer", "Transport layer", "Application layer", "Network access layer"],
      answer: "A",
      explanation: "The Internet layer is where IP works, handling addressing and routing just as the OSI Network layer does.",
    },
    // Q59
    {
      question: "Size of a MAC address is:",
      options: ["32 bits", "48 bits", "64 bits", "128 bits"],
      answer: "B",
      explanation: "It is 6 bytes long, written as six pairs of hexadecimal digits. 32 bits is IPv4 and 128 bits is IPv6.",
    },
    // Q60
    {
      question: "Which layer provides process-to-process delivery?",
      options: ["Network", "Transport", "Session", "Application"],
      answer: "B",
      explanation: "The transport layer uses port numbers to reach the right process. The network layer only gets data to the right host.",
    },
    // Q61
    {
      question: "Which protocol is used to transfer mail to mail server?",
      options: ["POP3", "IMAP", "SMTP", "FTP"],
      answer: "C",
      explanation: "SMTP sends mail to a server and between servers. POP3 and IMAP are for reading mail from a server.",
    },
    // Q62
    {
      question: "Which protocol supports real-time data transmission in the transport layer?",
      options: ["HTTP", "FTP", "TCP", "UDP"],
      answer: "D",
      explanation: "UDP sends data without waiting for acknowledgements, so the delay is small. TCP's retransmissions would cause pauses in live audio or video.",
    },
    // Q63
    {
      question: "In the TCP/IP model, transport-layer networking is mainly performed by:",
      options: ["TCP", "IP", "UDP", "ARP"],
      answer: "A",
      explanation: "TCP is the main transport protocol, giving reliable, ordered delivery. UDP is in the same layer but offers much less.",
    },
    // Q64
    {
      question: "Which of the following protocols belongs to the Transport Layer?",
      options: ["FTP", "SMTP", "HTTP", "TCP"],
      answer: "D",
      explanation: "FTP, SMTP and HTTP are application layer protocols that use TCP to carry their data.",
    },
    // Q65
    {
      question: "Loopback address in IPv4 is:",
      options: ["0.0.0.0", "127.0.0.1", "255.255.255.255", "192.168.1.1"],
      answer: "B",
      explanation: "127.0.0.1 points back to the same computer. 255.255.255.255 is the broadcast address, and 192.168.1.1 is a private address.",
    },
    // Q66
    {
      question: "Which of the following is NOT a function of the Network Layer?",
      options: ["Routing", "Internetworking", "Congestion control", "Error control"],
      answer: "D",
      explanation: "Error control is mainly the job of the data link and transport layers. IPv4 checks only its own header for errors.",
    },
    // Q67
    {
      question: "Main function of a firewall is to:",
      options: ["Increase speed", "Store data", "Filter network traffic", "Encrypt files"],
      answer: "C",
      explanation: "A firewall allows or blocks traffic according to a set of security rules.",
    },
    // Q68
    {
      question: "Ethernet works at which OSI layer?",
      options: ["Physical", "Data Link", "Network", "Transport"],
      answer: "B",
      explanation: "Ethernet's framing and MAC addressing belong to the data link layer. It also defines physical layer cabling, but (b) is the expected answer.",
    },
    // Q69
    {
      question: "Ethernet follows which IEEE standard?",
      options: ["IEEE 802.11", "IEEE 802.15", "IEEE 802.3", "IEEE 802.16"],
      answer: "C",
      explanation: "802.3 is Ethernet, 802.11 is Wi-Fi, 802.15 is for personal networks such as Bluetooth, and 802.16 is WiMAX.",
    },
    // Q70
    {
      question: "WLAN uses which multiple access technique?",
      options: ["CSMA/CD", "CSMA/CA", "TDMA", "FDMA"],
      answer: "B",
      explanation: "A wireless device cannot easily hear a collision while it is sending, so Wi-Fi tries to avoid collisions instead. CSMA/CD was used in shared wired Ethernet.",
    },
    // Q71
    {
      question: "Which type of socket is used by UDP?",
      options: ["Stream socket", "Datagram socket", "Raw socket", "Virtual socket"],
      answer: "B",
      explanation: "UDP sends separate, independent messages called datagrams. TCP uses stream sockets.",
    },
    // Q72
    {
      question: "In a token ring network, a token represents:",
      options: ["Data packet", "Control frame", "Permission to transmit", "Error signal"],
      answer: "C",
      explanation: "The token passes around the ring, and only the station holding it may send, so collisions do not occur.",
    },
    // Q73
    {
      question: "Which class of IP address is used for multicasting?",
      options: ["Class A", "Class B", "Class C", "Class D"],
      answer: "D",
      explanation: "Class D covers 224.0.0.0 to 239.255.255.255 and is used to send to a group of receivers. Classes A to C are for single hosts.",
    },

    // ---- Programming & Software Development ----
    // Q74
    {
      question: "How can the Diamond Problem be solved in multiple inheritance (C++)?",
      options: ["Using templates", "Using abstract classes", "Using virtual base classes", "Using interfaces only"],
      answer: "C",
      explanation: "With virtual inheritance, the shared base class appears only once in the final object, so its members are no longer ambiguous.",
    },
    // Q75
    {
      question: "In C++, which function is used to close a file?",
      options: ["fclose()", "file.close()", "fstream.close()", "closefile()"],
      answer: "B",
      explanation: "close() is called on the file object you created, here named file. fstream is the class name, not an object, and fclose() belongs to C.",
    },
    // Q76
    {
      question: "What is the use of an inline function in C++?",
      options: ["Reduce memory usage", "Avoid function call overhead", "Increase execution time", "Support recursion"],
      answer: "B",
      explanation: "The compiler may put the function's code directly where it is called, saving the cost of the call. This suits small functions.",
    },
    // Q77
    {
      question: "The ios::trunc mode in C++ file handling is used to:",
      options: ["Append data to a file", "Open file in read-only mode", "Truncate the file before writing", "Rename the file"],
      answer: "C",
      explanation: "It empties an existing file when it is opened. Use ios::app to keep the old contents and add to the end.",
    },
    // Q78
    {
      question: "Which function is used to close a file in C?",
      options: ["close()", "fclose()", "file.close()", "endfile()"],
      answer: "B",
      explanation: "fclose(fp) closes a file opened with fopen() and writes out any data still waiting in the buffer.",
    },

    // ---- Theory of Computation ----
    // Q79
    {
      question: "Which machine uses Type-2 language?",
      options: ["Finite Automata", "Push Down Automata (PDA)", "Turing Machine", "Register Machine"],
      answer: "B",
      explanation: "Type-2 languages are the context-free ones, and PDAs accept them. Finite automata match Type-3, and Turing machines match Type-0.",
    },
    // Q80
    {
      question: "Which automaton recognizes context-free languages?",
      options: ["Finite Automaton", "Pushdown Automaton", "Turing Machine", "Register Machine"],
      answer: "B",
      explanation: "Its stack lets it match nested pairs, such as brackets, which a finite automaton cannot do.",
    },
    // Q81
    {
      question: "Chomsky Normal Form (CNF) belongs to which class of grammar?",
      options: ["Context Sensitive", "Context Free", "Regular", "Recursive"],
      answer: "B",
      explanation: "CNF is a restricted way to write context-free grammars, where each rule is A → BC or A → a. The CYK parsing algorithm needs this form.",
    },
    // Q82
    {
      question: "The Church–Turing statement is considered as:",
      options: ["A hypothesis", "A mathematical formula", "A real machine", "A programming language"],
      answer: "A",
      explanation: "It says that anything that can be computed by a step-by-step method can be computed by a Turing machine. It is widely accepted but cannot be formally proved.",
    },
    // Q83
    {
      question: "Which of the following problems is unsolvable?",
      options: ["Halting problem", "Boolean satisfiability problem", "Both A and B", "None of the above"],
      answer: "A",
      explanation: "No algorithm can decide for every program whether it will stop. Boolean satisfiability can be hard and slow to solve, but it is always solvable.",
    },
    // Q84
    {
      question: "The production rule A → aB belongs to which normal form?",
      options: ["Chomsky Normal Form", "Greibach Normal Form", "Regular Normal Form", "Context-Sensitive Form"],
      answer: "B",
      explanation: "In Greibach Normal Form, each rule starts with one terminal followed by zero or more non-terminals, which fits a followed by B.",
    },
    // Q85
    {
      question: "A Turing Machine consists of:",
      options: ["Tape, head, control unit", "CPU and memory", "Registers only", "Stack and queue"],
      answer: "A",
      explanation: "It has an endless tape for data, a head that reads, writes and moves, and a finite control that decides each step.",
    },
    // Q86
    {
      question: "A Turing Machine is considered as:",
      options: ["Analog computing device", "Universal computing machine", "Digital circuit", "Finite automaton"],
      answer: "B",
      explanation: "It can carry out any algorithm, so it is used as the general model of what computers can do.",
    },
    // Q87
    {
      question: "The language L = {aⁿbⁿ | n ≥ 0} belongs to:",
      options: ["Regular language", "Context-free language", "Context-sensitive language", "Recursive language"],
      answer: "B",
      explanation: "Matching the number of a's and b's needs a stack, so it is not regular. Context-free languages also fall inside the classes in (c) and (d), but (b) is the most exact.",
    },

    // ---- Electronics & Circuit Theory ----
    // Q88
    {
      question: "Line voltage in AC is equal to:",
      options: ["√2 × Phase voltage", "√3 × Phase voltage", "Phase voltage ÷ √3", "Phase voltage"],
      answer: "B",
      explanation: "This is for a three-phase star connection: a 230 V phase voltage gives about 400 V between lines. In a delta connection, the two are equal.",
    },
    // Q89
    {
      question: "Relation between Line Voltage (VL) and Phase Voltage (VP) is:",
      options: ["VL = VP", "VL = √2 VP", "VL = √3 VP", "VL = VP/√3"],
      answer: "C",
      explanation: "In a star connection, the 120° difference between phases makes the line voltage √3 times the phase voltage. (VL = VP would be true for delta.)",
    },
    // Q90
    {
      question: "How many transistors are used in a Class-A amplifier?",
      options: ["1", "2", "3", "4"],
      answer: "A",
      explanation: "One transistor stays on for the full 360° of the signal. Class B push-pull amplifiers need two, one for each half.",
    },
    // Q91
    {
      question: "Why is biasing done in a BJT?",
      options: ["Increase current", "Reduce noise", "Stabilize operating point", "Increase gain"],
      answer: "C",
      explanation: "Biasing sets a steady Q-point in the active region, so the signal is amplified without being clipped.",
    },
    // Q92
    {
      question: "Maximum efficiency of Class-A amplifier is:",
      options: ["25%", "50%", "75%", "100%"],
      answer: "A",
      explanation: "The transistor draws current all the time, even with no signal, so at least three quarters of the power is lost as heat.",
      note: "25% is for a directly coupled resistive load. With transformer coupling, the maximum is 50%.",
    },
    // Q93
    {
      question: "What is the formula for the maximum efficiency of a Class-A power amplifier?",
      options: ["η = 25%", "η = 50%", "η = 75%", "η = 100%"],
      answer: "A",
      explanation: "The book takes the basic (series-fed) class A amplifier, where the highest AC output power is one quarter of the DC input power.",
      note: "A transformer-coupled class A amplifier can reach 50%. Use (b) only if the question mentions a transformer.",
    },
    // Q94
    {
      question: "A Class-A transformer coupled amplifier is used for:",
      options: ["High efficiency", "Impedance matching", "Switching", "Oscillation"],
      answer: "B",
      explanation: "The transformer makes a low-impedance load, such as a speaker, look like the higher impedance the transistor needs to deliver the most power.",
    },
    // Q95
    {
      question: "SI unit of power is:",
      options: ["Joule", "Watt", "Ampere", "Volt"],
      answer: "B",
      explanation: "One watt is one joule per second. Joule measures energy, ampere measures current and volt measures potential difference.",
    },
    // Q96
    {
      question: "In an RLC circuit, phase difference depends on:",
      options: ["R only", "L only", "C only", "R, L and C"],
      answer: "D",
      explanation: "In a series circuit, tan φ = (XL − XC)/R, so all three values (and the frequency) affect the angle.",
    },
    // Q97
    {
      question: "In an RLC circuit, the current depends on:",
      options: ["Resistance only", "Inductance only", "Capacitance only", "R, L and C"],
      answer: "D",
      explanation: "I = V/Z and, in a series circuit, Z = √(R² + (XL − XC)²), which includes all three.",
    },
    // Q98
    {
      question: "Power factor is the ratio of:",
      options: ["Apparent / real power", "Reactive / real power", "Real / apparent power", "Voltage / current"],
      answer: "C",
      explanation: "Power factor = P/S = cos φ. It shows how much of the supplied power does useful work.",
    },
    // Q99
    {
      question: "Power factor in DC circuit is:",
      options: ["0", "0.5", "1", "Depends on load"],
      answer: "C",
      explanation: "In steady DC there is no phase difference between voltage and current, so cos 0° = 1.",
    },
    // Q100
    {
      question: "The Hartley oscillator generates sinusoidal oscillations using which type of tuned circuit?",
      options: ["RC low-pass tuned circuit", "RC high-pass tuned circuit", "Band-pass LC tuned circuit", "Crystal tuned circuit"],
      answer: "C",
      explanation: "It uses an LC tank with a tapped inductor for feedback, and the tank picks out one frequency. A Colpitts oscillator taps the capacitors instead.",
    },
  ],
};