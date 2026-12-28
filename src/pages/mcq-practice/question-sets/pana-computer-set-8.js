// PANA Academy – Quick Learner Book for Computer Engineering License Preparation
// Past Question Set, Set 8 (100 questions).
// Questions, options and answers follow the book's answer key. Explanations
// are written in our own words to match the book's answers.
export default {
  id: "pana-computer-past-set-8",
  title: "Computer Engineering – Past Question Set 8",
  subject: "Computer Engineering",
  description: "100 past licence-exam questions with the book's answer key.",
  source: {
    book: "Quick Learner Book for Computer Engineering License Preparation",
    authors: "PANA Academy",
    publisher: "Maitighar, Kathmandu",
    pages: "Past Question Set – Set 8",
    note: "Questions and answers are from the book. Explanations are in our own words, following the book's answers.",
  },
  questions: [
    // Q1
    {
      question: "In a client-server architecture, there is a component that acts as a bridge or \"glue\" between the client and server to enable communication and data exchange. What is this component called?",
      options: ["Firmware", "Middleware", "System Software", "Package"],
      answer: "B",
      explanation: "Middleware sits in the middle and lets the two sides work together, even if they run on different platforms. Firmware is software built into hardware.",
    },
    // Q2
    {
      question: "In artificial intelligence, heuristic search techniques use additional information to guide the search process more efficiently toward a goal. What type of search does this represent?",
      options: ["Breadth First Search", "Depth First Search", "Informed Search", "Uninformed Search"],
      answer: "C",
      explanation: "A heuristic is extra knowledge that estimates how close a state is to the goal, so the search is \"informed\". BFS and DFS have no such knowledge.",
    },
    // Q3
    {
      question: "In computer graphics, a rectangular region in world coordinate space that defines what portion of the scene will be displayed is known as:",
      options: ["Viewport", "Window", "Frame Buffer", "Clipping Area"],
      answer: "B",
      explanation: "The window selects what is shown, in world coordinates. The viewport is the area of the screen where it is shown.",
    },
    // Q4
    {
      question: "Which digital device takes multiple input signals and produces a coded output representing the active input line?",
      options: ["Decoder", "Multiplexer", "Encoder", "Demultiplexer"],
      answer: "C",
      explanation: "An 8-to-3 encoder, for example, gives the 3-bit number of whichever of its 8 inputs is active. A decoder does the reverse.",
    },
    // Q5
    {
      question: "In propositional logic, a statement that evaluates to true for all possible truth values of its variables is known as:",
      options: ["Contradiction", "Contingency", "Tautology", "Fallacy"],
      answer: "C",
      explanation: "P ∨ ¬P is a simple example. A contradiction is always false, and a contingency is sometimes true and sometimes false.",
    },
    // Q6
    {
      question: "Race condition is a common problem in flip-flops when outputs become unpredictable. Which flip-flop design is specifically used to eliminate this issue?",
      options: ["RS Flip-Flop", "JK Flip-Flop", "T Flip-Flop", "Master-Slave Flip-Flop"],
      answer: "D",
      explanation: "It has two stages working on opposite clock levels, so a change at the output cannot travel back to the input in the same pulse.",
    },
    // Q7
    {
      question: "In the OSI model, which layer is responsible for ensuring reliable process-to-process communication between applications running on different hosts?",
      options: ["Network Layer", "Data Link Layer", "Transport Layer", "Session Layer"],
      answer: "C",
      explanation: "The transport layer uses port numbers to connect processes, and TCP adds reliability. The network layer delivers only from host to host.",
    },
    // Q8
    {
      question: "In engineering drawing, there is a projection method where the object is placed between the observer and the projection plane. Which projection method is this?",
      options: ["First Angle Projection", "Third Angle Projection", "Isometric Projection", "Oblique Projection"],
      answer: "A",
      explanation: "In first angle projection the order is observer, object, plane. In third angle projection, the plane is between the observer and the object.",
    },
    // Q9
    {
      question: "A router is a networking device used to forward data packets between networks. At which layer of the OSI model does it primarily operate?",
      options: ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"],
      answer: "C",
      explanation: "A router reads the destination IP address and chooses the next hop, which is network layer work. A switch works at the data link layer using MAC addresses.",
    },
    // Q10
    {
      question: "Which of the following is NOT considered a standard inference procedure used in artificial intelligence or logical reasoning systems?",
      options: ["Forward Chaining", "Backward Chaining", "Resolution Refutation", "Modus Ponens"],
      answer: "D",
      explanation: "The book's view is that modus ponens is a single rule of inference (from P and P → Q, conclude Q), while the other three are complete procedures.",
      note: "Set 6 of the same book has a similar question and gives refutation as the answer. Read the options and wording carefully if this appears in the exam.",
    },
    // Q11
    {
      question: "Consider a C program where a character array is defined and accessed using a pointer. What will be the output when accessing the third element using pointer arithmetic?\ne.g. char arr[] = \"abcde\";\nint *p = &arr;\nprintf(\"%c\", *(p+2));",
      options: ["First character", "Second character", "Third character", "Undefined behavior"],
      answer: "C",
      explanation: "p + 2 moves two elements past the first, so *(p+2) is the third character, 'c'.",
      note: "This is true for char *p = arr;. The code prints int *p, where p + 2 would jump 8 bytes (with a 4-byte int), past the end of the array, which is undefined behaviour (d).",
    },
    // Q12
    {
      question: "Which searching algorithm is known to use the least amount of memory while performing search operations on a dataset?",
      options: ["Linear Search", "Binary Search", "Breadth First Search", "Depth First Search"],
      answer: "A",
      explanation: "Linear search checks items one at a time and needs no extra storage. BFS needs a queue and DFS needs a stack.",
      note: "Binary search written with a loop also needs only constant extra memory, but its data must be sorted first. Answer as the book does for this question.",
    },
    // Q13
    {
      question: "When comparing graph traversal techniques, which one is generally considered more space-efficient due to lower memory requirements?",
      options: ["Breadth First Search", "Depth First Search", "Best First Search", "Uniform Cost Search"],
      answer: "B",
      explanation: "DFS keeps only the path it is following and the untried branches beside it. BFS has to store a whole level of nodes, which can be very large.",
    },
    // Q14
    {
      question: "The Intel 8086 microprocessor can operate in two different modes depending on system configuration. Which of the following correctly represents those modes?",
      options: ["User Mode and Kernel Mode", "Max Mode and Min Mode", "Real Mode and Protected Mode", "Single Mode and Dual Mode"],
      answer: "B",
      explanation: "Minimum mode is for a single processor, and maximum mode is for several. Protected mode came later, with the 80286.",
    },
    // Q15
    {
      question: "In UML (Unified Modeling Language), which diagram is used to represent the static structure of a system, including classes, attributes, and relationships?",
      options: ["Sequence Diagram", "Activity Diagram", "Class Diagram", "State Diagram"],
      answer: "C",
      explanation: "A class diagram shows what the system is made of. The other three show behaviour, or how it changes over time.",
    },
    // Q16
    {
      question: "Which of the following is the most widely used standard technology for implementing Local Area Networks (LANs)?",
      options: ["CSMA/CA", "Ethernet", "Token Ring", "FDDI"],
      answer: "B",
      explanation: "Ethernet (IEEE 802.3) is used in almost all wired LANs. Token Ring and FDDI are outdated, and CSMA/CA is an access method, not a LAN technology.",
    },
    // Q17
    {
      question: "In file system implementation, which table is typically used by the operating system to manage information about open files and their attributes?",
      options: ["Hash Table", "Symbol Table", "File Table", "Directory Table"],
      answer: "C",
      explanation: "The open file table keeps details such as the current position and access mode of each open file. Symbol tables are used by compilers.",
    },
    // Q18
    {
      question: "The BIOS (Basic Input/Output System) plays a crucial role during system startup. Which component primarily uses BIOS services?",
      options: ["Application Programs", "Compiler", "Operating System", "Database System"],
      answer: "C",
      explanation: "The BIOS tests the hardware and loads the operating system, which relies on BIOS services while it starts up.",
    },
    // Q19
    {
      question: "The N-Queens problem is a classic example in artificial intelligence and backtracking algorithms. What is the number of possible solutions for the 8-Queens problem?",
      options: ["64", "72", "92", "128"],
      answer: "C",
      explanation: "There are 92 valid arrangements in total. Treating rotations and reflections as the same leaves 12.",
    },
    // Q20
    {
      question: "The pumping lemma is a fundamental concept in automata theory. It is primarily used to prove which of the following?",
      options: ["A language is context-free", "A language is not context-free", "A language is regular", "A language is not regular"],
      answer: "D",
      explanation: "Every regular language satisfies the lemma, so a language that breaks it cannot be regular. A separate pumping lemma exists for context-free languages, but without that wording the regular one is meant.",
    },
    // Q21
    {
      question: "In TCP (Transmission Control Protocol), which mechanism is used to control the flow of data between sender and receiver to avoid congestion and data loss?",
      options: ["Stop and Wait", "Sliding Window", "Token Passing", "Polling"],
      answer: "B",
      explanation: "The window is the amount of data that may be sent before an acknowledgement arrives. The receiver changes its size to match what it can handle.",
    },
    // Q22
    {
      question: "In software engineering and procurement processes, what does the acronym RFP stand for?",
      options: ["Request for Process", "Ready for Production", "Request for Proposal", "Report for Planning"],
      answer: "C",
      explanation: "An organisation issues an RFP to describe what it needs and to invite suppliers to propose a solution and a price.",
    },
    // Q23
    {
      question: "When a square wave signal is applied as input to an operational amplifier configured as an integrator, what type of waveform is typically produced at the output?",
      options: ["Sine Wave", "Triangular Wave", "Square Wave", "Constant Signal"],
      answer: "B",
      explanation: "Each constant half of the square wave makes the output rise or fall in a straight line, and together these lines form a triangular wave.",
    },
    // Q24
    {
      question: "Inline functions in programming languages like C++ are expanded during compilation. When exactly is an inline function executed?",
      options: ["At runtime during execution", "At compile time through expansion", "During linking phase", "Only when called recursively"],
      answer: "B",
      explanation: "The book is asking about expansion: the compiler replaces the call with the function's own code at compile time.",
      note: "Strictly, an inline function is expanded at compile time but its code still runs at runtime (a), like any other code. Answer as the book does for this question.",
    },
    // Q25
    {
      question: "In digital electronics, which flip-flop is commonly preferred in theoretical questions due to its simplicity and ability to toggle its state with each clock pulse?",
      options: ["RS Flip-Flop", "JK Flip-Flop", "T Flip-Flop", "D Flip-Flop"],
      answer: "C",
      explanation: "T stands for toggle: with T = 1, the output flips on every clock pulse. This makes it useful in counters.",
    },
    // Q26
    {
      question: "In automata theory, consider the regular expression AB + C*, where \"+\" denotes union and \"*\" denotes Kleene closure. Which of the following best describes the language represented by this expression?",
      options: ["A followed by B or C", "AB followed by exactly one C", "AB or zero or more occurrences of C", "A or B followed by C"],
      answer: "C",
      explanation: "The order is star first, then joining, then union, so it means (AB) or (C*). It accepts AB, the empty string, C, CC and so on.",
    },
    // Q27
    {
      question: "In microprocessor debugging environments, the INT 3 interrupt is a special instruction used by programmers during program execution. What is its primary purpose?",
      options: ["Handling arithmetic overflow", "Setting breakpoints during debugging", "Detecting divide-by-zero errors", "Enforcing memory protection"],
      answer: "B",
      explanation: "INT 3 is only one byte long, so a debugger can place it over any instruction to stop the program there. Divide errors use INT 0 and overflow uses INT 4.",
    },
    // Q28
    {
      question: "A Non-deterministic Finite Automaton (NFA) allows multiple possible transitions for a given state and input. Which class of formal languages can such automata recognize?",
      options: ["Context-free languages", "Regular languages", "Context-sensitive languages", "Recursive languages"],
      answer: "B",
      explanation: "Every NFA can be converted into a DFA, so both accept exactly the regular languages. Non-determinism does not add power here.",
    },
    // Q29
    {
      question: "In C++ object-oriented programming, when a class is inherited using private inheritance, how are the public members of the base class treated in the derived class?",
      options: ["They remain public", "They become protected", "They become private", "They cannot be accessed at all"],
      answer: "C",
      explanation: "Both public and protected members of the base become private in the derived class. The derived class can still use them, but outside code cannot.",
    },
    // Q30
    {
      question: "The communication standard RS-232 has been widely used for connecting peripherals and communication devices. What type of data transmission interface does it represent?",
      options: ["Parallel interface", "Wireless interface", "Serial interface", "Optical interface"],
      answer: "C",
      explanation: "RS-232 sends bits one after another along a line, which is serial transmission. A parallel interface sends several bits at once on separate lines.",
    },
    // Q31
    {
      question: "In graph traversal algorithms, Breadth First Search (BFS) explores nodes level by level starting from the source node. Which data structure is essential for implementing this traversal?",
      options: ["Stack", "Tree", "Priority Queue", "Queue"],
      answer: "D",
      explanation: "A queue gives back nodes in the order they were found, so one level is finished before the next begins. DFS uses a stack.",
    },
    // Q32
    {
      question: "The A* search algorithm is widely used in artificial intelligence for pathfinding and graph traversal. It combines heuristic evaluation with which of the following strategies?",
      options: ["Depth First Search", "Breadth First Search", "Best First Search", "Hill Climbing"],
      answer: "C",
      explanation: "A* is a best-first search that always expands the node with the lowest f(n) = g(n) + h(n): the cost so far plus the estimated cost to the goal.",
    },
    // Q33
    {
      question: "The Wumpus World problem is a well-known example in artificial intelligence used to study intelligent agents. How is its environment best classified?",
      options: ["Fully observable", "Deterministic", "Partially observable", "Episodic"],
      answer: "C",
      explanation: "The agent senses only its own square (a breeze, a smell or a glitter), not the whole cave. The world is also deterministic, but partial observability is its key feature.",
    },
    // Q34
    {
      question: "Iterative Deepening Search (IDS) combines the benefits of BFS and DFS. Considering b as branching factor and d as depth, what is its space complexity?",
      options: ["O(b^d)", "O(d^b)", "O(bd)", "O(b + d)"],
      answer: "C",
      explanation: "It runs a depth-limited DFS again and again, so it needs only DFS-sized memory, while still finding the shallowest goal like BFS.",
    },
    // Q35
    {
      question: "For real-time applications such as online gaming and video streaming, minimizing latency is critical. Which transport layer protocol is generally preferred in such cases?",
      options: ["TCP", "FTP", "HTTP", "UDP"],
      answer: "D",
      explanation: "UDP skips connection setup and retransmission, so there is less delay. FTP and HTTP are application layer protocols.",
    },
    // Q36
    {
      question: "In computer networking, resources on the internet are identified using standardized addressing schemes. What does the acronym URL stand for?",
      options: ["Uniform Resource Locator", "Universal Resource Link", "Uniform Reference Link", "Universal Resource Locator"],
      answer: "A",
      explanation: "A URL such as https://example.com/page gives both the protocol and the location of a resource. The U stands for Uniform, not Universal.",
    },
    // Q37
    {
      question: "In the 8085 microprocessor, the instruction MOV A, M transfers data from memory to the accumulator. Which addressing mode is used in this instruction?",
      options: ["Immediate addressing", "Direct addressing", "Register addressing", "Register indirect addressing"],
      answer: "D",
      explanation: "M means the memory location whose address is in the HL register pair. The instruction finds its data through a register, so it is register indirect.",
    },
    // Q38
    {
      question: "To achieve the fastest possible addition of two 4-bit binary numbers, which combination of adders is most appropriate in digital circuit design?",
      options: ["Four Full Adders", "Two Half Adders and two Full Adders", "One Half Adder and three Full Adders", "Three Half Adders and one Full Adder"],
      answer: "C",
      explanation: "The lowest bit has no carry coming in, so a half adder is enough there. The other three bits must add a carry, so they need full adders.",
    },
    // Q39
    {
      question: "In object-oriented programming, a container class is designed to hold and manage multiple elements efficiently. What does it typically store?",
      options: ["Only member functions", "Only objects", "Objects and primitive data types", "Only pointers"],
      answer: "C",
      explanation: "A vector, for example, can hold int values just as easily as objects of your own class.",
    },
    // Q40
    {
      question: "In database transaction management, a shared lock allows multiple transactions to access the same data simultaneously under certain conditions. Which statement best describes this behavior?",
      options: ["Only one transaction can read", "Multiple transactions can read simultaneously", "Only one transaction can write", "Multiple transactions can write simultaneously"],
      answer: "B",
      explanation: "Reading does not change data, so many transactions can share the lock. Writing needs an exclusive lock, held by one transaction only.",
    },
    // Q41
    {
      question: "Static member functions in C++ belong to the class rather than any specific object. Which of the following best describes their accessibility?",
      options: ["They can access all data members", "They can access only static data members", "They can access only non-static members", "They cannot access any data"],
      answer: "B",
      explanation: "They have no this pointer, so they do not know which object's non-static data to use. Static data belongs to the class, so they can reach it.",
    },
    // Q42
    {
      question: "During PPP (Point-to-Point Protocol) communication, different configuration parameters are negotiated before data transfer begins. In which phase does this negotiation occur?",
      options: ["Authentication phase", "Network layer phase", "Link Control Protocol (LCP) phase", "Termination phase"],
      answer: "C",
      explanation: "LCP sets up the link first, agreeing on things such as the maximum frame size and the authentication method. Authentication comes after it.",
    },
    // Q43
    {
      question: "A USB flash drive is a commonly used portable storage device. Which type of memory technology does it use to store data?",
      options: ["ROM", "RAM", "Cache", "Flash memory"],
      answer: "D",
      explanation: "Flash memory keeps data without power and can be rewritten many times. RAM and cache lose their contents when the power goes off.",
    },
    // Q44
    {
      question: "In programming languages like Python, exceptions are predefined error-handling constructs. These are generally defined in which type of module?",
      options: ["User-defined module", "Math module", "System module", "Standard module"],
      answer: "D",
      explanation: "Exceptions such as ValueError and TypeError come with Python itself, in its built-in module, so you can use them without importing anything.",
    },
    // Q45
    {
      question: "In accounting, assets lose value over time due to depreciation. What term is used to describe the value of an asset after depreciation each year?",
      options: ["Salvage value", "Market value", "Book value", "Residual value"],
      answer: "C",
      explanation: "Book value = original cost − total depreciation so far. Salvage (residual) value is what is left at the end of the asset's life.",
    },
    // Q46
    {
      question: "When a file is opened in write mode in C programming, the file pointer is positioned at the beginning. What value does the ftell() function return immediately after opening the file?",
      options: ["-1", "EOF", "1", "0"],
      answer: "D",
      explanation: "ftell() gives the distance in bytes from the start of the file, and at the start that is 0. It returns −1 only on an error.",
    },
    // Q47
    {
      question: "Firewalls are used to protect networks by filtering traffic. Which type of firewall examines only packet headers without tracking connection states?",
      options: ["Application firewall", "Stateful firewall", "Proxy firewall", "Packet filtering firewall"],
      answer: "D",
      explanation: "It judges each packet on its own by IP address, port and protocol. A stateful firewall also remembers which connection each packet belongs to.",
    },
    // Q48
    {
      question: "In engineering drawing, isometric projection is a method used to represent three-dimensional objects. Under which category does it fall?",
      options: ["Perspective projection", "Orthographic projection", "Axonometric projection", "Oblique projection"],
      answer: "C",
      explanation: "Axonometric projections show an object turned so that three faces are visible, and in the isometric type all three axes are shortened equally. Axonometric is itself a kind of orthographic projection, but (c) is more exact.",
    },
    // Q49
    {
      question: "The process of converting high-level programming code into machine or assembly language instructions is known as:",
      options: ["Interpretation", "Execution", "Linking", "Compilation"],
      answer: "D",
      explanation: "A compiler translates the whole program before it runs. An interpreter translates and runs it bit by bit, and a linker joins compiled files together.",
    },
    // Q50
    {
      question: "A relational schema is said to be in Boyce-Codd Normal Form (BCNF) when which condition is satisfied?",
      options: ["No transitive dependency exists", "Every non-key attribute depends on the primary key", "Every determinant is a candidate key", "Only one candidate key exists"],
      answer: "C",
      explanation: "If X → Y holds, X must be able to identify a whole row. This is stricter than 3NF.",
    },
    // Q51
    {
      question: "The efficiency of amplifiers varies based on design. What is the approximate efficiency range of a transformer-coupled Class A amplifier?",
      options: ["10–20%", "25–30%", "35–50%", "60–70%"],
      answer: "C",
      explanation: "The transformer avoids wasting DC power in the load, so the maximum rises from 25% to 50% in theory. Real circuits get somewhat less.",
    },
    // Q52
    {
      question: "In operating systems, the problem of ensuring that only one process enters a critical section at a time is known as:",
      options: ["Memory management", "Deadlock handling", "Process synchronization", "File management"],
      answer: "C",
      explanation: "Synchronisation controls the order in which processes use shared data, using tools such as mutexes and semaphores.",
    },
    // Q53
    {
      question: "Starvation in operating systems occurs when a process waits indefinitely for resources. This issue is primarily associated with which area?",
      options: ["Memory allocation", "CPU scheduling", "Disk scheduling", "Process creation"],
      answer: "B",
      explanation: "With priority scheduling, a low-priority process may never get the CPU if higher ones keep arriving. Aging, which slowly raises its priority, solves this.",
    },
    // Q54
    {
      question: "In software engineering, a module with high cohesion is considered good design practice. What does this imply?",
      options: ["It performs multiple unrelated tasks", "It performs a single well-defined task", "It depends heavily on other modules", "It shares global data extensively"],
      answer: "B",
      explanation: "Everything inside a highly cohesive module works towards one job, which makes it easier to understand, test and reuse.",
    },
    // Q55
    {
      question: "The concept of low coupling in software design refers to minimizing dependencies between modules. Which statement best describes this?",
      options: ["Modules are tightly connected", "Modules are largely independent", "Modules share many global variables", "Modules communicate excessively"],
      answer: "B",
      explanation: "With low coupling, you can change one module with little effect on the others. Good design aims for low coupling and high cohesion.",
    },
    // Q56
    {
      question: "Memory compaction is a technique used in operating systems to manage fragmentation. What is its main purpose?",
      options: ["Reduce internal fragmentation", "Increase paging speed", "Eliminate external fragmentation", "Improve CPU utilization"],
      answer: "C",
      explanation: "External fragmentation is free memory split into small scattered gaps. Compaction moves processes together so the gaps become one usable block.",
    },
    // Q57
    {
      question: "Race condition is an issue in sequential circuits. Which flip-flop design is specifically used to eliminate this problem?",
      options: ["SR Flip-Flop", "JK Flip-Flop", "D Flip-Flop", "Master-Slave Flip-Flop"],
      answer: "D",
      explanation: "The master takes in the inputs during one half of the clock, and the slave updates the output during the other half, so the output cannot race.",
    },
    // Q58
    {
      question: "Dynamic Host Configuration Protocol (DHCP) is used in networking for automatic configuration. What does it primarily assign to devices?",
      options: ["MAC address", "IP address", "Port number", "Hostname"],
      answer: "B",
      explanation: "DHCP lends each device an IP address and usually also gives the subnet mask, gateway and DNS server. MAC addresses are set by the manufacturer.",
    },
    // Q59
    {
      question: "In C++ programming, constructors are special member functions of a class. What is their primary purpose?",
      options: ["Destroy an object", "Initialize an object", "Call virtual functions", "Overload operators"],
      answer: "B",
      explanation: "A constructor runs automatically when an object is created and gives its members their starting values. Destroying an object is the destructor's job.",
    },
    // Q60
    {
      question: "Virtual functions in object-oriented programming are used to achieve dynamic behavior in programs. What is their main purpose?",
      options: ["Reduce overloading", "Enable runtime polymorphism", "Make functions static", "Increase memory usage"],
      answer: "B",
      explanation: "When called through a base class pointer, a virtual function runs the version that belongs to the actual object, decided while the program runs.",
    },
    // Q61
    {
      question: "Consider the expression involving bitwise shift and comma operator in C/C++: int result = a<<b, b<<c;. How is this expression interpreted?",
      options: ["0", "1", "Undefined behavior", "Syntax error"],
      answer: "A",
      explanation: "The book says result takes the value of a<<b and the b<<c part is worked out but thrown away. It reaches 0 by assuming a = 0.",
      note: "As printed, this will not compile, so (d) is the strict answer: after int, the comma separates declarations, and \"b<<c\" is not a valid one. Without int, result = a<<b, b<<c; works as the book describes.",
    },
    // Q62
    {
      question: "An SR flip-flop has certain valid and invalid input conditions. How many valid states does it have?",
      options: ["1", "2", "3", "4"],
      answer: "C",
      explanation: "The three valid input conditions are hold (00), reset (S=0, R=1) and set (S=1, R=0). S = R = 1 is invalid.",
    },
    // Q63
    {
      question: "In a common-emitter amplifier configuration, what is the formula for no-load voltage gain (Av)?",
      options: ["Av = RC / re", "Av = −RC / re", "Av = re / RC", "Av = gm × RC"],
      answer: "B",
      explanation: "re is the emitter's small AC resistance, about 26 mV/IE. The minus sign shows that the output is inverted, with a 180° phase shift.",
    },
    // Q64
    {
      question: "When light travels through a medium with high absorption, how does its intensity change?",
      options: ["It increases exponentially", "It remains constant", "It decreases exponentially", "It drops instantly to zero"],
      answer: "C",
      explanation: "The Beer–Lambert law gives I = I₀e^(−αx): each equal thickness of material absorbs the same fraction of the light that is left.",
    },
    // Q65
    {
      question: "In data communication, what is \"noise\" best defined as?",
      options: ["Redundancy added for error correction", "Unwanted random variations introduced during transmission", "Alteration of signal shape", "Weakening of signal strength"],
      answer: "B",
      explanation: "Noise is unwanted energy added to the signal, such as thermal noise. A changed shape is distortion, and weakening is attenuation.",
    },
    // Q66
    {
      question: "In a 1-to-4 demultiplexer with S1=0, S0=0 and input=0, what are all the outputs?",
      options: ["Y0=1, others=0", "All outputs = 0", "Y0=0, Y1=1, Y2=0, Y3=0", "All outputs = 1"],
      answer: "B",
      explanation: "S1S0 = 00 connects the input to Y0, but the input is 0, so Y0 = 0. The outputs that are not selected are also 0.",
    },
    // Q67
    {
      question: "What is the standard adder configuration used for adding two 4-bit binary numbers?",
      options: ["Four Full Adders", "Two Half Adders and two Full Adders", "Three Full Adders and one Half Adder", "Four Half Adders"],
      answer: "A",
      explanation: "The standard 4-bit adder uses the same full adder for every bit, so it can also accept a carry-in and be joined to others. Three full adders and one half adder also work; Q38 of this set gives that one.",
    },
    // Q68
    {
      question: "Which of the following is a sequential circuit?",
      options: ["Encoder", "Decoder", "Adder", "Counter"],
      answer: "D",
      explanation: "A counter has to remember its present count to find the next one, so it contains flip-flops. The others depend only on their current inputs.",
    },
    // Q69
    {
      question: "How many NOT gates are required to implement all input combinations for a 4×1 multiplexer?",
      options: ["1", "2", "3", "4"],
      answer: "B",
      explanation: "There are two select lines, S1 and S0, and one NOT gate is needed for each to get S1' and S0'.",
    },
    // Q70
    {
      question: "Which of the following is considered a universal gate?",
      options: ["AND", "OR", "NAND", "XOR"],
      answer: "C",
      explanation: "Any logic function can be built from NAND gates alone. The same is true of NOR.",
    },
    // Q71
    {
      question: "Which storage device supports direct (random) access to data?",
      options: ["Magnetic tape", "Hard disk", "Paper tape", "Sequential file"],
      answer: "B",
      explanation: "A hard disk head can move straight to the track it needs. A tape has to be wound through everything that comes before.",
    },
    // Q72
    {
      question: "What does VHDL stand for?",
      options: ["Virtual Hardware Description Language", "VHSIC Hardware Description Language", "Variable Hardware Design Language", "Verified Hardware Development Language"],
      answer: "B",
      explanation: "VHSIC itself stands for Very High Speed Integrated Circuit.",
    },
    // Q73
    {
      question: "In mutual exclusion, if Process B is currently in its critical section, what must Processes A and C do?",
      options: ["Enter their critical sections simultaneously", "Wait until B exits its critical section", "Terminate immediately", "Share the critical section with B"],
      answer: "B",
      explanation: "Mutual exclusion means only one process may be in the critical section at a time, so the others wait their turn.",
    },
    // Q74
    {
      question: "What operations do semaphores use for synchronization?",
      options: ["Lock and Unlock", "Wait and Signal", "Open and Close", "Push and Pop"],
      answer: "B",
      explanation: "wait() (also called P) lowers the semaphore and may block the process. signal() (also called V) raises it and can wake a waiting one. Lock and unlock belong to a mutex.",
    },
    // Q75
    {
      question: "The Dining Philosophers problem in operating systems primarily illustrates which concept?",
      options: ["Deadlock and resource allocation", "Starvation only", "CPU scheduling", "Memory paging"],
      answer: "A",
      explanation: "If every philosopher picks up one fork and waits for the other, nobody can eat. It shows how sharing limited resources can lead to deadlock.",
    },
    // Q76
    {
      question: "Which software development methodology is iterative, incremental and emphasizes flexibility and collaboration?",
      options: ["Linear", "Documentation-driven", "Agile", "Waterfall"],
      answer: "C",
      explanation: "Agile teams deliver working software in short cycles and adjust to customer feedback. Waterfall finishes each phase before moving on.",
    },
    // Q77
    {
      question: "Which level of software testing verifies individual components or functions in isolation?",
      options: ["System testing", "Integration testing", "Unit testing", "User acceptance testing"],
      answer: "C",
      explanation: "Unit testing is the lowest level: it checks one function or module at a time, usually by the developer.",
    },
    // Q78
    {
      question: "Which ISO standard is specifically certifiable for quality management systems?",
      options: ["ISO 9000", "ISO 9001", "ISO 14000", "ISO 9004"],
      answer: "B",
      explanation: "Organisations are certified against ISO 9001. ISO 9000 explains the terms, ISO 9004 gives guidance for improvement, and ISO 14000 is about the environment.",
    },
    // Q79
    {
      question: "Which ISO standard specifies requirements for quality management systems?",
      options: ["ISO 9000", "ISO 9001", "ISO 9004", "ISO 14000"],
      answer: "B",
      explanation: "ISO 9001 lists what a quality management system must do. The other ISO 9000 family members only support it with terms and guidance.",
    },
    // Q80
    {
      question: "Which UML diagram best represents interactions between actors and a system's functional requirements?",
      options: ["Class diagram", "Use Case diagram", "Data Flow diagram", "Sequence diagram"],
      answer: "B",
      explanation: "It shows who uses the system (actors) and what they can do with it (use cases). A data flow diagram is not part of UML.",
    },
    // Q81
    {
      question: "In project management, what is the primary purpose of a baseline?",
      options: ["To track and measure project performance and deviations", "To define the project budget only", "To conduct risk analysis", "To manage staffing plans"],
      answer: "A",
      explanation: "The baseline is the approved plan for scope, time and cost. Comparing actual progress with it shows how far the project has drifted.",
    },
    // Q82
    {
      question: "In Critical Path Method (CPM), what does \"crashing\" mean?",
      options: ["Delaying the project timeline", "Reducing project cost", "Reducing project duration by adding resources", "Stopping the project"],
      answer: "C",
      explanation: "Extra workers, overtime or equipment shorten activities on the critical path. It saves time but usually raises the direct cost.",
    },
    // Q83
    {
      question: "What is the purpose of dummy activities (dashed arrows) in CPM networks?",
      options: ["To consume time", "To consume resources", "To show logical dependencies without consuming time or resources", "To reduce project cost"],
      answer: "C",
      explanation: "A dummy activity has zero duration. It only shows that one activity must wait for another.",
    },
    // Q84
    {
      question: "In animation, what effect does decreasing frame delay have?",
      options: ["Slows the animation", "Makes animation faster and smoother", "Increases resolution", "Changes bitmap to vector"],
      answer: "B",
      explanation: "A shorter delay between frames means more frames each second. For example, going from 100 ms to 40 ms raises the rate from 10 to 25 frames per second.",
    },
    // Q85
    {
      question: "In 2D graphics transformation, what does a scaling factor of 0.5 do to an object?",
      options: ["Doubles the object size", "Reduces the object to half its original size", "Rotates the object", "Reflects the object"],
      answer: "B",
      explanation: "Every length is multiplied by 0.5, so width and height are halved. (The area becomes a quarter.)",
    },
    // Q86
    {
      question: "Which 2D transformation produces a mirror image of an object across an axis?",
      options: ["Rotation", "Reflection", "Shearing", "Translation"],
      answer: "B",
      explanation: "Reflection across the x-axis, for example, turns (x, y) into (x, −y).",
    },
    // Q87
    {
      question: "Which transformation directly changes the size of an object by multiplying its coordinates?",
      options: ["Rotation", "Reflection", "Shear", "Scaling"],
      answer: "D",
      explanation: "Scaling gives x' = x·Sx and y' = y·Sy. Rotation and reflection keep the size the same, and shear slants the shape.",
    },
    // Q88
    {
      question: "In the Cohen-Sutherland line clipping algorithm, into how many regions is 2D space divided?",
      options: ["4", "6", "9", "12"],
      answer: "C",
      explanation: "The clipping window is the middle region, with 8 more around it. Each region has its own 4-bit code, and the window's code is 0000.",
    },
    // Q89
    {
      question: "How many electron guns does a shadow mask CRT use to produce color?",
      options: ["1", "2", "3", "4"],
      answer: "C",
      explanation: "There is one gun each for red, green and blue. The shadow mask makes sure each beam hits only the phosphor dots of its own colour.",
    },
    // Q90
    {
      question: "Who appoints the Vice-Chairman of the Nepal Engineering Council (NEC)?",
      options: ["Prime Minister", "Council of Ministers", "President", "Parliament"],
      answer: "B",
      explanation: "According to the book, the appointment is made by the Council of Ministers, meaning the Government of Nepal. Check the latest NEC Act for the current wording.",
    },
    // Q91
    {
      question: "Who was the first Registrar of the Nepal Engineering Council?",
      options: ["Er. Ram Prasad Shrestha", "Er. Bindeshwor Yadav", "Er. Mohan Bahadur Basnet", "Er. Gopal Prasad Sigdel"],
      answer: "B",
      explanation: "The book's answer is Er. Bindeshwor Yadav.",
    },
    // Q92
    {
      question: "After amendments ensuring gender representation, how many female members must the Nepal Engineering Council have at minimum?",
      options: ["2", "3", "4", "5"],
      answer: "C",
      explanation: "According to the book, the amended rule requires at least 4 female members.",
      note: "Set 5 of the same book says at least 2, but that question is worded differently (\"out of 7 NEC members\"). Check the latest NEC Act before your exam.",
    },
    // Q93
    {
      question: "Ethics is a branch of which discipline that studies moral values and principles?",
      options: ["Computer science", "Philosophy", "Law", "Technology"],
      answer: "B",
      explanation: "Ethics, or moral philosophy, asks what is right and wrong. Law sets rules that can be enforced, which is not the same thing.",
    },
    // Q94
    {
      question: "Which type of ethics governs conduct in organizational and professional contexts including codes of conduct?",
      options: ["Personal ethics", "Professional ethics", "Social ethics", "Legal ethics"],
      answer: "B",
      explanation: "Professional ethics covers how members of a profession should act at work, for example the NEC code of conduct for engineers.",
    },
    // Q95
    {
      question: "The Time Value of Money concept states that present money is more valuable than future money. What is the primary reason?",
      options: ["Inflation only", "Earning potential, inflation, and opportunity cost", "Exchange rate fluctuations", "Government taxation"],
      answer: "B",
      explanation: "Money you have now can be invested to earn more, while waiting costs you that chance and lets inflation reduce its buying power.",
    },
    // Q96
    {
      question: "A contract obtained through coercion, fraud, or misrepresentation is best described as:",
      options: ["Valid and enforceable", "Voidable at the aggrieved party's option", "Legally binding", "Always void"],
      answer: "B",
      explanation: "The party who was forced or misled can choose to cancel the contract or keep it. A void contract has no legal effect from the start.",
    },
    // Q97
    {
      question: "Which element is most essential for ensuring the validity of a contract?",
      options: ["Offer", "Acceptance", "Free consent", "Signature"],
      answer: "C",
      explanation: "Offer and acceptance are also needed, but the book stresses that without free consent the contract can be cancelled by the affected party.",
    },
    // Q98
    {
      question: "The Turing Test is used to evaluate which capability of a machine?",
      options: ["Alpha testing ability", "Beta testing ability", "Ability to exhibit intelligent behavior indistinguishable from a human", "Black box testing ability"],
      answer: "C",
      explanation: "Alan Turing proposed it in 1950: a machine passes if a person chatting with it by text cannot tell it from a human.",
    },
    // Q99
    {
      question: "Which of the following is NOT a desirable characteristic of a good control system?",
      options: ["Accuracy", "Stability", "Slow response time", "Reliability"],
      answer: "C",
      explanation: "A good control system should react quickly to changes as well as being accurate, stable and reliable.",
    },
    // Q100
    {
      question: "Maximum efficiency of Class-A amplifier is:",
      options: ["25%", "50%", "75%", "100%"],
      answer: "A",
      explanation: "25% is the limit for a class A amplifier with a direct resistive load. With transformer coupling, the limit is 50%, as in Q51 of this set.",
    },
  ],
};