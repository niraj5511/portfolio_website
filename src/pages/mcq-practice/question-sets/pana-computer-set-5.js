// PANA Academy – Quick Learner Book for Computer Engineering License Preparation
// Past Question Set, Set 5 (100 questions).
// Questions, options and answers follow the book's answer key. Explanations
// are written in our own words to match the book's answers.
// Q65, Q90, Q92 and Q96 have only two or three options in the book.
export default {
  id: "pana-computer-past-set-5",
  title: "Computer Engineering – Past Question Set 5",
  subject: "Computer Engineering",
  description: "100 past licence-exam questions with the book's answer key.",
  source: {
    book: "Quick Learner Book for Computer Engineering License Preparation",
    authors: "PANA Academy",
    publisher: "Maitighar, Kathmandu",
    pages: "Past Question Set – Set 5",
    note: "Questions and answers are from the book. Explanations are in our own words, following the book's answers.",
  },
  questions: [
    // Q1
    {
      question: "What is the purpose of software testing in the SDLC?",
      options: [
        "To improve the user interface",
        "To speed up the release process",
        "To reduce the development time",
        "To detect defects and ensure the software meets requirements",
      ],
      answer: "D",
      explanation: "Testing runs the software to find faults and to check that it does what was asked for, before users depend on it.",
    },
    // Q2
    {
      question: "The Nepal Engineering Association (NEA) is registered under which legislative framework in Nepal?",
      options: [
        "Nepal Engineering Council Act, 2055",
        "National NGO Act, 2034",
        "Professional Organizations Act, 2025",
        "Institutions Registration Act, 2034 (Sanstha Darta Ain)",
      ],
      answer: "B",
      explanation: "The book's answer is the National NGO Act, 2034.",
      note: "Set 4 of the same book gives the Society Registration Act, 2034 for this fact, which matches option (d), Sanstha Darta Ain. Check the Act's official name before your exam.",
    },
    // Q3
    {
      question: "Which of the following logic gates is considered a universal gate?",
      options: ["AND", "OR", "NAND", "XOR"],
      answer: "C",
      explanation: "NOT, AND and OR can all be built from NAND gates alone, so any logic circuit can be made with them. NOR is the other universal gate.",
    },
    // Q4
    {
      question: "In the 8086 microprocessor, which 16-bit register points to the top of the stack?",
      options: ["Base Pointer (BP)", "Instruction Pointer (IP)", "Stack Pointer (SP)", "Destination Index (DI)"],
      answer: "C",
      explanation: "SP holds the offset of the top of the stack within the stack segment, and it changes with every PUSH and POP. BP is used to reach data deeper in the stack.",
    },
    // Q5
    {
      question: "Which of the following is NOT a necessary condition for deadlock?",
      options: ["Mutual Exclusion", "Circular Wait", "Preemption", "Hold and Wait"],
      answer: "C",
      explanation: "Deadlock needs no preemption, meaning resources cannot be taken away by force. If preemption is allowed, a deadlock can be broken.",
    },
    // Q6
    {
      question: "What data structure stores all information about a process in an OS?",
      options: ["File Control Block (FCB)", "Process Control Block (PCB)", "Task Management Table", "Segment Register"],
      answer: "B",
      explanation: "The PCB keeps a process's ID, state, program counter, registers and memory details, so the OS can pause it and resume it later.",
    },
    // Q7
    {
      question: "The term \"Instructions per second\" indicates:",
      options: ["Memory speed", "CPU clock speed", "Processing performance", "Cache efficiency"],
      answer: "C",
      explanation: "It measures how much work a processor completes each second, often given in MIPS. Clock speed counts cycles, and one instruction may take several.",
    },
    // Q8
    {
      question: "Zener diode is mainly used as a:",
      options: ["Rectifier", "Oscillator", "Voltage regulator", "Amplifier"],
      answer: "C",
      explanation: "In reverse breakdown, the voltage across a Zener diode stays almost constant while the current changes, which is what a regulator needs.",
    },
    // Q9
    {
      question: "Syntax of a friend function in C++ is:",
      options: ["friend void function();", "void friend function();", "friend function void();", "void function friend();"],
      answer: "A",
      explanation: "The usual form puts the keyword friend first, then the return type and the function name, inside the class definition.",
    },
    // Q10
    {
      question: "Which protocol is used for real-time applications?",
      options: ["TCP", "FTP", "UDP", "HTTP"],
      answer: "C",
      explanation: "UDP does not set up a connection or resend lost packets, so delay stays low. For live voice and video, a small loss is better than a pause.",
    },
    // Q11
    {
      question: "Dominance Law in Boolean algebra states:",
      options: ["A + 0 = A", "A + 1 = 1", "A · 1 = A", "A · 0 = 0"],
      answer: "B",
      explanation: "ORing anything with 1 always gives 1, so the 1 dominates whatever A is. Options (a) and (c) are identity laws.",
      note: "A · 0 = 0 (d) is the other half of the dominance law, so it is also correct. Answer as the book does for this question.",
    },
    // Q12
    {
      question: "Ratio of height to width of a screen is called:",
      options: ["Resolution", "Aspect ratio", "Pixel density", "Frame rate"],
      answer: "B",
      explanation: "Aspect ratio compares a screen's two sides. Resolution counts its pixels, and frame rate counts the images shown each second.",
      note: "Aspect ratio is normally given as width to height, such as 16:9, which is how Q20 of this set defines it.",
    },
    // Q13
    {
      question: "One major advantage of linked list over array is:",
      options: ["Faster access", "Fixed size", "Dynamic size", "Less memory usage"],
      answer: "C",
      explanation: "A linked list grows and shrinks one node at a time. In exchange, access is slower and each node needs extra memory for its pointer.",
    },
    // Q14
    {
      question: "Space and time complexity of a linked list is:",
      options: ["O(n) space, O(1) insertion", "O(1) space, O(n) insertion", "O(n) space, O(n) insertion", "O(1) space, O(1) insertion"],
      answer: "A",
      explanation: "n items need n nodes, so space is O(n). Inserting at the head or at a known node only changes a few pointers, which is O(1).",
    },
    // Q15
    {
      question: "Zener diode allows reverse current when:",
      options: ["Forward biased", "Breakdown voltage is reached", "Reverse biased slightly", "Zero voltage"],
      answer: "B",
      explanation: "Below the Zener voltage, only a tiny leakage current flows in reverse. At the breakdown voltage, the diode conducts strongly without being damaged, as long as the current is limited.",
    },
    // Q16
    {
      question: "Function used to close a file in C++ is:",
      options: ["close()", "end()", "fclose()", "file.close()"],
      answer: "D",
      explanation: "close() is a member function of a file stream, so it is called on the stream object, as in file.close(). fclose() is the C function.",
    },
    // Q17
    {
      question: "Number of phase shifts required in an RC oscillator is:",
      options: ["90°", "180°", "270°", "360°"],
      answer: "C",
      explanation: "The book's answer is 270°, but it shows no working.",
      note: "The usual textbook answer is 180° (b): three RC sections give 180° and the inverting amplifier adds another 180°, for a loop total of 360°.",
    },
    // Q18
    {
      question: "A network process is uniquely identified by:",
      options: ["MAC address", "Port number", "IP address + Port number", "URL"],
      answer: "C",
      explanation: "The IP address finds the machine and the port number finds the process on it. Together they form a socket address.",
    },
    // Q19
    {
      question: "Which flip-flop does NOT suffer from race-around condition?",
      options: ["SR", "JK", "T", "Master–Slave JK"],
      answer: "D",
      explanation: "In a master-slave JK, the master and slave work on opposite clock levels, so the output can change only once per clock pulse.",
      note: "Race-around is a problem of toggling (J = K = 1), so an SR flip-flop does not have it either; its problem is the invalid S = R = 1 state. Answer as the book does for this question.",
    },
    // Q20
    {
      question: "Aspect ratio means:",
      options: ["Screen size", "Pixel count", "Ratio of width to height", "Frame resolution"],
      answer: "C",
      explanation: "It compares width with height. A 1920 × 1080 screen, for example, has an aspect ratio of 16:9.",
    },
    // Q21
    {
      question: "Naive Bayes is a:",
      options: ["Regression algorithm", "Clustering algorithm", "Classification algorithm", "Sorting algorithm"],
      answer: "C",
      explanation: "It uses Bayes' theorem to pick the most probable class for an item, assuming the features are independent. Spam filtering is a common use.",
    },
    // Q22
    {
      question: "Necessary conditions for deadlock include:",
      options: ["Mutual exclusion, hold & wait, no preemption, circular wait", "Starvation", "Paging", "Scheduling"],
      answer: "A",
      explanation: "All four conditions must hold at the same time for a deadlock to happen. Breaking any one of them prevents it.",
    },
    // Q23
    {
      question: "Process Control Block (PCB) stores:",
      options: ["Program code", "Process information", "Stack memory", "I/O devices"],
      answer: "B",
      explanation: "The PCB is the OS's record about a process: its state, ID, registers and scheduling details. The code and stack are in the process's own memory.",
    },
    // Q24
    {
      question: "Context-free grammar is used in:",
      options: ["Lexical analysis", "Syntax analysis", "Semantic analysis", "Code optimization"],
      answer: "B",
      explanation: "The parser checks a program's structure against a context-free grammar. Lexical analysis uses regular expressions instead.",
    },
    // Q25
    {
      question: "Host IP address refers to:",
      options: ["Network address", "Broadcast address", "Device identifier in a network", "Gateway address"],
      answer: "C",
      explanation: "A host address identifies one device on a network. The network address names the whole network, and the broadcast address reaches every device on it.",
    },
    // Q26
    {
      question: "Interrupt instruction in 8085 microprocessor is:",
      options: ["INT", "RST", "CALL", "TRAP"],
      answer: "B",
      explanation: "RST 0 to RST 7 are the 8085's software interrupt instructions. INT belongs to the 8086, and TRAP is a hardware interrupt pin, not an instruction.",
    },
    // Q27
    {
      question: "Which line clipping algorithm is used in computer graphics?",
      options: ["Bresenham", "Cohen–Sutherland", "DDA", "Flood fill"],
      answer: "B",
      explanation: "Cohen–Sutherland gives each endpoint a 4-bit region code to quickly accept, reject or clip a line. Bresenham and DDA draw lines, and flood fill colours areas.",
    },
    // Q28
    {
      question: "How many layers are there in the OSI model?",
      options: ["5", "6", "7", "8"],
      answer: "C",
      explanation: "From bottom to top: Physical, Data Link, Network, Transport, Session, Presentation and Application.",
    },
    // Q29
    {
      question: "Out of 7 NEC members, what is the minimum number of female members required?",
      options: ["1", "2", "3", "4"],
      answer: "B",
      explanation: "According to the book, at least two of the seven members must be women. Check the latest NEC Act for the current rule.",
    },
    // Q30
    {
      question: "All keywords in C are in ______",
      options: ["Lower Case letters", "Upper Case letters", "Camel Case letters", "None of the mentioned"],
      answer: "D",
      explanation: "The book's answer is (d). One way to support it: newer C standards added keywords such as _Bool and _Complex, which are not all lowercase.",
      note: "The usual textbook answer is lowercase (a), since the 32 original keywords (int, if, while and so on) are all lowercase.",
    },
    // Q31
    {
      question: "Line voltage equals phase voltage in which connection?",
      options: ["Delta connection", "Star connection", "Series connection", "Parallel connection"],
      answer: "A",
      explanation: "In a delta, each phase is connected directly between two lines, so VL = VP. In a star, VL = √3 VP.",
    },
    // Q32
    {
      question: "What is the voltage equation of a sinusoidal waveform?",
      options: ["v = Vt", "v = Vm sin(ωt)", "v = V/ω", "v = V cos t"],
      answer: "B",
      explanation: "Vm is the peak value and ω = 2πf is the angular frequency, so v swings between +Vm and −Vm.",
    },
    // Q33
    {
      question: "Relationship between line and phase voltage in star connection is:",
      options: ["VL = VP", "VL = √3 VP", "VP = √3 VL", "VL = 3 VP"],
      answer: "B",
      explanation: "Each line voltage is the difference of two phase voltages 120° apart, which gives √3 (about 1.732) times the phase voltage.",
    },
    // Q34
    {
      question: "Zener diode is mainly used for:",
      options: ["Amplification", "Regulation", "Switching", "Rectification"],
      answer: "B",
      explanation: "Its nearly constant breakdown voltage makes it suitable for keeping an output voltage steady.",
    },
    // Q35
    {
      question: "Deadlock is a situation where:",
      options: ["CPU is idle", "Processes wait indefinitely", "Memory overflow occurs", "Paging happens"],
      answer: "B",
      explanation: "Each process holds something another one needs and waits for it, so none of them can ever continue.",
    },
    // Q36
    {
      question: "Distortion is high and linearity is low in which amplifier?",
      options: ["Class A", "Class B", "Class AB", "Class C"],
      answer: "D",
      explanation: "A class C amplifier conducts for less than half of each cycle, so the waveform is heavily distorted. It is efficient, though, and is used in tuned radio circuits.",
    },
    // Q37
    {
      question: "A NULL pointer stores:",
      options: ["Address 0", "Garbage value", "Address of a variable", "Random value"],
      answer: "A",
      explanation: "NULL is treated as address 0 and means the pointer points to nothing valid. An uninitialised pointer is the one that holds garbage.",
    },
    // Q38
    {
      question: "In star–delta transformation, if star impedance is Z₁, delta impedance is:",
      options: ["Z₁", "2Z₁", "3Z₁", "Z₁/3"],
      answer: "C",
      explanation: "For balanced impedances, ZΔ = 3·ZY. Going from delta to star, divide by 3 instead.",
    },
    // Q39
    {
      question: "Project risk management deals with:",
      options: ["Cost estimation", "Identifying and controlling risks", "Scheduling", "Procurement"],
      answer: "B",
      explanation: "It covers finding what could go wrong, judging how serious it is, and planning how to avoid or reduce it.",
    },
    // Q40
    {
      question: "Which flip-flop does not suffer from race-around condition?",
      options: ["JK", "SR", "T", "Master–Slave JK"],
      answer: "D",
      explanation: "The master-slave JK was designed to remove race-around: the slave copies the master only after the clock changes level.",
      note: "An SR flip-flop does not toggle, so it does not have race-around either. Answer as the book does for this question.",
    },
    // Q41
    {
      question: "Which logic gate is used to detect overflow?",
      options: ["NAND", "AND", "OR", "NOR"],
      answer: "C",
      explanation: "The book's answer is OR. An OR gate can combine separate overflow conditions into a single signal.",
      note: "The usual answer is XOR, which is not among the options: signed overflow = (carry into the sign bit) XOR (carry out of it). Q93 of this set gives XOR.",
    },
    // Q42
    {
      question: "In which network architecture do all computers have equal power?",
      options: ["Client–server network", "Hierarchical network", "Peer-to-peer (P2P) network", "Centralized network"],
      answer: "C",
      explanation: "In a P2P network, every computer can both offer and use services, with no central server in charge.",
    },
    // Q43
    {
      question: "The value of alpha (α) in project management represents:",
      options: ["Cost factor", "Risk factor", "Learning curve exponent", "Efficiency factor"],
      answer: "C",
      explanation: "The book takes α as the exponent in the learning curve formula, which shows how the time per unit falls as the same work is repeated.",
    },
    // Q44
    {
      question: "Space complexity of Greedy Best First Search is:",
      options: ["O(1)", "O(bd)", "O(b^d)", "O(d)"],
      answer: "C",
      explanation: "In the worst case it keeps every generated node in memory. With branching factor b and depth d, that grows as b^d.",
    },
    // Q45
    {
      question: "How many types of parsing are there?",
      options: ["One", "Two", "Three", "Four"],
      answer: "B",
      explanation: "The two types are top-down parsing, from the start symbol towards the input, and bottom-up parsing, from the input back to the start symbol.",
    },
    // Q46
    {
      question: "Which is the fastest memory?",
      options: ["Register", "Cache", "RAM", "Disk"],
      answer: "A",
      explanation: "Registers are inside the CPU and are read within about one clock cycle. After them come cache, RAM and then disk.",
    },
    // Q47
    {
      question: "The loopback network address is:",
      options: ["192.168.1.1", "127.0.0.1", "255.255.255.0", "0.0.0.0"],
      answer: "B",
      explanation: "Traffic sent to 127.0.0.1 (localhost) returns to the same machine, which is useful for testing network software.",
    },
    // Q48
    {
      question: "If a 3 Ω resistor is connected in delta, its equivalent star resistance is:",
      options: ["1 Ω", "3 Ω", "6 Ω", "9 Ω"],
      answer: "A",
      explanation: "With 3 Ω in each arm of the delta, RY = RΔ/3 = 3/3 = 1 Ω.",
    },
    // Q49
    {
      question: "Types of parsing are:",
      options: ["Predictive and recursive", "Top-down and bottom-up", "Lexical and syntax", "Static and dynamic"],
      answer: "B",
      explanation: "LL parsers work top-down and LR parsers work bottom-up. Predictive and recursive-descent parsing are both kinds of top-down parsing.",
    },
    // Q50
    {
      question: "Space complexity of Best First Search is:",
      options: ["O(b)", "O(d)", "O(b^d)", "O(1)"],
      answer: "C",
      explanation: "Best-first search stores all the nodes it generates so it can always pick the most promising one, so memory use grows exponentially with depth.",
    },
    // Q51
    {
      question: "Which of the following is NOT a keyword in C?",
      options: ["if", "while", "fun", "for"],
      answer: "C",
      explanation: "if, while and for are reserved words in C. fun is an ordinary name that you can use for a variable or function.",
    },
    // Q52
    {
      question: "A bar chart is mainly suitable for:",
      options: ["Large and complex project", "Small project", "Research project", "Uncertain project"],
      answer: "B",
      explanation: "A bar (Gantt) chart is easy to read but does not show clearly how activities depend on each other. Large projects use CPM or PERT networks.",
    },
    // Q53
    {
      question: "Warshall algorithm is used to find:",
      options: ["Shortest path", "Minimum spanning tree", "Transitive closure", "Maximum flow"],
      answer: "C",
      explanation: "Warshall's algorithm finds which vertices can be reached from which others. The related Floyd–Warshall algorithm finds shortest paths.",
    },
    // Q54
    {
      question: "Constructors in inheritance are invoked in:",
      options: ["Derived to base order", "Base to derived order", "Random order", "Reverse order"],
      answer: "B",
      explanation: "The base part has to exist before the derived part can build on it. Destructors run in the opposite order.",
    },
    // Q55
    {
      question: "Single inheritance means:",
      options: ["One base and multiple derived classes", "Multiple base classes", "One base and one derived class", "Multiple inheritance"],
      answer: "C",
      explanation: "One class inherits from exactly one base class. One base with several derived classes is hierarchical inheritance.",
    },
    // Q56
    {
      question: "Size of address bus in 8086 microprocessor is:",
      options: ["8-bit", "16-bit", "20-bit", "32-bit"],
      answer: "C",
      explanation: "Its 20 address lines can reach 2²⁰ bytes, which is 1 MB of memory. The 8086's data bus is 16 bits wide.",
    },
    // Q57
    {
      question: "A circular queue is full when:",
      options: ["rear = front", "rear = front − 1", "(rear + 1) % size = front", "rear = size"],
      answer: "C",
      explanation: "If moving rear one place forward would land on front, no free slot is left. The % size makes rear wrap around to the start of the array.",
    },
    // Q58
    {
      question: "Full form of PERT is:",
      options: [
        "Program Evaluation and Review Technique",
        "Project Evaluation and Review Tool",
        "Process Evaluation Review Technique",
        "Project Execution Review Tool",
      ],
      answer: "A",
      explanation: "PERT plans projects with uncertain activity times, using optimistic, most likely and pessimistic estimates.",
    },
    // Q59
    {
      question: "Depreciation at 20% of 20,000 is:",
      options: ["2,000", "3,000", "4,000", "5,000"],
      answer: "C",
      explanation: "0.20 × 20,000 = 4,000.",
    },
    // Q60
    {
      question: "For binary search, an array must be:",
      options: ["Random", "Sorted", "Reversed", "Indexed"],
      answer: "B",
      explanation: "Binary search compares with the middle item and drops half of the array. That works only if the items are in order.",
    },
    // Q61
    {
      question: "Which is NOT involved in Theory of Computation?",
      options: ["Automata Theory", "Computability Theory", "Complexity Theory", "Computational Theory"],
      answer: "D",
      explanation: "The three branches are automata, computability and complexity theory. \"Computational theory\" is only another name for the whole subject.",
    },
    // Q62
    {
      question: "If all cells in a 4×4 K-map are 1, the simplified output is:",
      options: ["0", "1", "A + B", "A · B"],
      answer: "B",
      explanation: "All 16 cells form one group, which removes every variable. The output is always 1.",
    },
    // Q63
    {
      question: "Regarding static functions, which statement is true?",
      options: ["They are global", "Scope is limited to file", "They can be inherited", "They are dynamic"],
      answer: "B",
      explanation: "In C, a function declared static can be called only from the source file it is defined in.",
    },
    // Q64
    {
      question: "STL container that uses key–value pairs is:",
      options: ["Vector", "Map", "Stack", "Queue"],
      answer: "B",
      explanation: "std::map stores a value under each unique key and keeps the keys sorted. The others store single values.",
    },
    // Q65
    {
      question: "FET is a:",
      options: ["Current-controlled device", "Voltage-controlled device"],
      answer: "B",
      explanation: "The gate-to-source voltage controls the drain current, and almost no current enters the gate. A BJT is the current-controlled one.",
    },
    // Q66
    {
      question: "In CISC architecture, instructions are stored in:",
      options: ["CMOS", "Register", "Memory", "Diode"],
      answer: "C",
      explanation: "A program's instructions are kept in memory, and the CPU fetches them from there one after another.",
    },
    // Q67
    {
      question: "Nepal Engineering Council (NEC) is a:",
      options: ["Private organization", "Government body", "Autonomous statutory body", "NGO"],
      answer: "C",
      explanation: "NEC was created by an Act of law (2055 BS), which makes it statutory, and it manages its own affairs, which makes it autonomous.",
    },
    // Q68
    {
      question: "Fuzzy logic produces:",
      options: ["One output", "Two outputs", "Multiple outputs", "No output"],
      answer: "C",
      explanation: "Boolean logic allows only two results, 0 or 1. Fuzzy logic can give any degree of truth between them, so many values are possible.",
    },
    // Q69
    {
      question: "Fuzzy logic is based on:",
      options: ["Boolean logic", "Probabilistic logic", "Approximate reasoning", "Binary logic"],
      answer: "C",
      explanation: "It works with partly true ideas such as \"warm\" or \"nearly full\", closer to how people reason than strict true or false.",
    },
    // Q70
    {
      question: "Diagram used to transform use-case into behavior is:",
      options: ["Class diagram", "Sequence diagram", "ER diagram", "Component diagram"],
      answer: "B",
      explanation: "A sequence diagram shows the messages objects exchange, in time order, to carry out a use case. The other three describe structure.",
    },
    // Q71
    {
      question: "Log record ⟨Ti, X, V1, V2⟩ represents:",
      options: ["Transaction ID and variable update", "Old and new value of data item", "Commit record", "Abort record"],
      answer: "B",
      explanation: "Transaction Ti changed data item X from its old value V1 to its new value V2. The database uses these values to undo or redo the change after a crash.",
    },
    // Q72
    {
      question: "Syntax of a pure virtual function is:",
      options: ["virtual void f();", "void f() = 0;", "virtual void f() = 0;", "void virtual f();"],
      answer: "C",
      explanation: "It needs both the keyword virtual and = 0. A class with a pure virtual function is abstract, so you cannot create objects of it.",
    },
    // Q73
    {
      question: "RGB pixel value range is:",
      options: ["0–4", "0–127", "0–255", "0–1024"],
      answer: "C",
      explanation: "Each colour channel normally uses 8 bits, which gives 2⁸ = 256 levels, from 0 to 255.",
    },
    // Q74
    {
      question: "Which is NOT required in 2D viewing transformation?",
      options: ["Translation", "Scaling", "Rotation", "Projection"],
      answer: "D",
      explanation: "Projection turns a 3D scene into a flat image. A 2D scene is already flat, so it does not need it.",
    },
    // Q75
    {
      question: "Matrix size used for 3D transformations is:",
      options: ["2×2", "3×3", "4×4", "5×5"],
      answer: "C",
      explanation: "Homogeneous coordinates add a fourth value to (x, y, z), so translation can also be done by matrix multiplication. That needs a 4×4 matrix.",
    },
    // Q76
    {
      question: "Fastest and most expensive memory is:",
      options: ["Cache", "RAM", "Register", "ROM"],
      answer: "C",
      explanation: "Registers are at the top of the memory hierarchy: the fastest, the smallest and the most costly per bit.",
    },
    // Q77
    {
      question: "Digital signature is created using:",
      options: ["Hash", "Symmetric key", "Asymmetric key", "Private key"],
      answer: "D",
      explanation: "The sender signs the message's hash with their own private key, and anyone can check it with the matching public key. The key pair is asymmetric, but the private key is what creates the signature.",
    },
    // Q78
    {
      question: "Hierarchical inheritance is a subset of:",
      options: ["Multilevel inheritance", "Hybrid inheritance", "Single inheritance", "Multiple inheritance"],
      answer: "B",
      explanation: "Hybrid inheritance combines two or more types of inheritance, and hierarchical is often one of them.",
    },
    // Q79
    {
      question: "Which is NOT a knowledge representation method?",
      options: ["Semantic network", "Frames", "Production rules", "Inferential knowledge"],
      answer: "D",
      explanation: "Semantic networks, frames and production rules are ways to store knowledge. Inferential knowledge is what you get by reasoning from it.",
    },
    // Q80
    {
      question: "Which of the following is NOT a method of knowledge representation?",
      options: ["Declarative", "Procedural", "Representational knowledge", "Semantic network"],
      answer: "C",
      explanation: "Declarative (facts), procedural (how to do something) and semantic networks are standard terms. \"Representational knowledge\" is not a standard method.",
    },
    // Q81
    {
      question: "The relationship between α (alpha) and β (beta) in a transistor is:",
      options: ["β = α / (1 − α)", "β = 1 − α", "α = β + 1", "α = β / (1 + β)"],
      answer: "A",
      explanation: "With α = IC/IE, β = IC/IB and IE = IC + IB, you get β = α/(1 − α). For example, α = 0.99 gives β = 99.",
      note: "Option (d) is the same relation solved for α, so it is also correct. Answer as the book does for this question.",
    },
    // Q82
    {
      question: "Phase angle between voltage and current in series RLC circuit at resonance is:",
      options: ["90°", "45°", "0°", "180°"],
      answer: "C",
      explanation: "At resonance XL = XC, so they cancel and the circuit acts like a pure resistor, with voltage and current in phase.",
    },
    // Q83
    {
      question: "If a 3-ohm resistor is connected in delta, equivalent star resistance is:",
      options: ["0.5 Ω", "1 Ω", "3 Ω", "9 Ω"],
      answer: "B",
      explanation: "For three equal resistors, RY = RΔ/3 = 3/3 = 1 Ω.",
    },
    // Q84
    {
      question: "Which oscillator is used to generate a square wave?",
      options: ["RC oscillator", "LC oscillator", "Wien bridge oscillator", "Multivibrator"],
      answer: "D",
      explanation: "An astable multivibrator switches back and forth between two levels, which makes a square wave. The other three produce sine waves.",
    },
    // Q85
    {
      question: "PUFF expert system is used for:",
      options: ["Medical diagnosis", "Lung disease diagnosis", "Weather forecasting", "Power system control"],
      answer: "B",
      explanation: "PUFF interprets lung (pulmonary) function tests. Option (a) is true in general, but (b) is the exact purpose.",
    },
    // Q86
    {
      question: "How many 2:1 multiplexers are required to construct a 4:1 multiplexer?",
      options: ["2", "3", "4", "5"],
      answer: "B",
      explanation: "Two of them choose between the four inputs, and a third chooses between those two outputs.",
    },
    // Q87
    {
      question: "Which of the following is NOT a decoder?",
      options: ["BCD to decimal decoder", "Binary to Gray code converter", "3-to-8 decoder", "2-to-4 decoder"],
      answer: "B",
      explanation: "A decoder activates one output line for each input code. A binary-to-Gray circuit only changes one code into another, using XOR gates.",
    },
    // Q88
    {
      question: "Assigning different meanings to the same operator is called:",
      options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
      answer: "C",
      explanation: "This is operator overloading, a form of compile-time polymorphism. For example, + can add numbers or join strings.",
    },
    // Q89
    {
      question: "During ADD and SUB instructions, condition flags are:",
      options: ["Not affected", "Reset", "Updated based on result", "Deleted"],
      answer: "C",
      explanation: "Arithmetic instructions set flags such as Zero, Sign, Carry and Parity to describe the result, and conditional jumps then use them.",
    },
    // Q90
    {
      question: "Which I/O technique uses an 8-bit address bus?",
      options: ["Programmed I/O", "Memory-mapped I/O"],
      answer: "A",
      explanation: "The book means port-based I/O: in the 8085, IN and OUT use an 8-bit port address. Memory-mapped I/O uses the full 16-bit address.",
    },
    // Q91
    {
      question: "Which real-time system has no strict time constraint?",
      options: ["Hard real-time", "Soft real-time", "Firm real-time", "Embedded real-time"],
      answer: "B",
      explanation: "In a soft real-time system, such as video streaming, a missed deadline only lowers quality. In a hard one, such as an airbag, it is a failure.",
    },
    // Q92
    {
      question: "Which entity can take control of system resources?",
      options: ["System", "Thread", "Task"],
      answer: "C",
      explanation: "The book's answer is the task: a running unit of work that is given resources such as CPU time, memory and devices.",
    },
    // Q93
    {
      question: "Overflow flag is represented using which logic operation?",
      options: ["AND", "OR", "XOR", "NAND"],
      answer: "C",
      explanation: "Signed overflow happens when the carry into the sign bit differs from the carry out of it. XOR gives 1 exactly when two bits differ.",
    },
    // Q94
    {
      question: "In printf(\"%d\", a = &y);, variable a represents:",
      options: ["Value of y", "Address of y", "Garbage value", "Null"],
      answer: "B",
      explanation: "The & operator gives a variable's memory address, so a receives the address of y, not its value.",
    },
    // Q95
    {
      question: "Language { aⁿbⁿ | n ≥ 0 } generates:",
      options: ["Equal number of a's followed by b's", "Any number of a's and b's", "Only a's", "Only b's"],
      answer: "A",
      explanation: "The same n is used for both letters, giving strings such as ab and aabb, plus the empty string. This language is context-free but not regular.",
    },
    // Q96
    {
      question: "Which algorithm updates neural-network weights using one sample at a time?",
      options: ["Backpropagation", "Gradient Descent", "Stochastic Gradient Descent"],
      answer: "C",
      explanation: "SGD changes the weights after each training sample. Ordinary (batch) gradient descent uses the whole dataset for every update.",
    },
    // Q97
    {
      question: "A contractor cannot be held liable for project failure due to:",
      options: ["Poor planning", "Natural disaster", "Lack of skill", "Delay in execution"],
      answer: "B",
      explanation: "A natural disaster is outside the contractor's control, and contracts usually cover it with a force majeure clause. The other three are the contractor's responsibility.",
    },
    // Q98
    {
      question: "Testing individual software components is called:",
      options: ["Integration testing", "System testing", "Unit testing", "Acceptance testing"],
      answer: "C",
      explanation: "Unit testing checks one function or class on its own. Integration testing then checks that the parts work together.",
    },
    // Q99
    {
      question: "Ratio of double-size A4 paper is:",
      options: ["1 : 1", "1 : √2", "√2 : 1", "2 : 1"],
      answer: "C",
      explanation: "Double-size A4 is A3. All ISO A sizes have the same shape, with the long side √2 times the short side, so long : short is √2 : 1.",
      note: "1 : √2 (b) is the same ratio written as short side to long side. Answer as the book does for this question.",
    },
    // Q100
    {
      question: "A router receives a packet with the destination address 132.7.21.84. Find the network address of the packet.",
      options: ["1.32.7", "132.7", "13.27", "21.84"],
      answer: "B",
      explanation: "The first octet, 132, is between 128 and 191, so this is a class B address. Its first 16 bits, 132.7, are the network part and 21.84 is the host part.",
    },
  ],
};