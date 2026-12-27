// PANA Academy – Quick Learner Book for Computer Engineering License Preparation
// Past Question Set, Set 4 (100 questions).
// Questions, options and answers follow the book's answer key. Explanations
// are written in our own words to match the book's answers.
export default {
  id: "pana-computer-past-set-4",
  title: "Computer Engineering – Past Question Set 4",
  subject: "Computer Engineering",
  description: "100 past licence-exam questions with the book's answer key.",
  source: {
    book: "Quick Learner Book for Computer Engineering License Preparation",
    authors: "PANA Academy",
    publisher: "Maitighar, Kathmandu",
    pages: "Past Question Set – Set 4",
    note: "Questions and answers are from the book. Explanations are in our own words, following the book's answers.",
  },
  questions: [
    // Q1
    {
      question: "Dense index is?",
      options: ["Secondary index", "Contains entries for all records", "Sparse index", "Clustered index"],
      answer: "B",
      explanation: "A dense index has an entry for every record (every search-key value) in the file. A sparse index keeps entries for only some of them, usually one per block.",
    },
    // Q2
    {
      question: "In ANN, complexity depends on?",
      options: ["Number of epochs", "Number of layers", "Activation function", "Training dataset"],
      answer: "A",
      explanation: "The book means training complexity: each epoch is one full pass over the training data, so more epochs mean more computation.",
      note: "If the question means the complexity of the network itself, the usual answer is the number of layers and neurons (b). Answer as the book does for this question.",
    },
    // Q3
    {
      question: "Which is FALSE for a standard library?",
      options: ["Precompiled", "Provides common functions", "Does not require linking", "Saves development time"],
      answer: "C",
      explanation: "Library code is already compiled, but the linker still has to connect it to your program, so saying it needs no linking is false.",
    },
    // Q4
    {
      question: "In a use case diagram, we use?",
      options: ["Exclusion", "Inclusion", "Aggregation", "Polymorphism"],
      answer: "B",
      explanation: "The <<include>> relationship shows that one use case always uses the behaviour of another. Aggregation belongs to class diagrams.",
    },
    // Q5
    {
      question: "Inheritance problem in C++ programming:\nclass Base1;\nclass Base2;\nclass Derived : public Base1, public Base2;\nFor a derived object, the constructor of:",
      options: ["Base1 is called", "Both Base1 and Base2 are called", "Only Derived is called", "None of the above"],
      answer: "B",
      explanation: "Creating a Derived object runs the constructor of every base class first, in the order they are listed (Base1, then Base2), and then Derived's own constructor.",
    },
    // Q6
    {
      question: "When expected budget is completely accomplished, it is termed as?",
      options: ["Cost value", "Planned value", "Forecast value", "Wasted value"],
      answer: "B",
      explanation: "Planned value (PV) is the approved budget for the work scheduled up to a given date. The budgeted value of work actually completed is called earned value, which is not among the options.",
    },
    // Q7
    {
      question: "MYCIN and JPT 500 backward planner are examples of?",
      options: ["Heuristics", "Rule-based systems", "Expert systems", "Neural networks"],
      answer: "C",
      explanation: "MYCIN is a classic expert system that used backward chaining over a set of rules to suggest treatment for blood infections. Expert systems like this are usually rule-based, but (c) is the name for the whole system.",
    },
    // Q8
    {
      question: "How many states are required for a 4-bit counter?",
      options: ["4", "8", "16", "32"],
      answer: "C",
      explanation: "An n-bit counter has 2ⁿ states, so 4 bits give 2⁴ = 16 states, counting from 0 to 15.",
    },
    // Q9
    {
      question: "In client-server architecture, \"glue\" refers to?",
      options: ["Backend", "Frontend", "Middleware", "Database"],
      answer: "C",
      explanation: "Middleware sits between the client and the server and connects them, which is why it is described as the glue.",
    },
    // Q10
    {
      question: "Bluetooth is also called?",
      options: ["LAN", "WAN", "PAN", "MAN"],
      answer: "C",
      explanation: "Bluetooth links devices around one person, usually within about 10 m, which makes it a personal area network (PAN).",
    },
    // Q11
    {
      question: "Which network uses a public network for access?",
      options: ["Intranet", "VPN", "Extranet", "LAN"],
      answer: "B",
      explanation: "A VPN creates an encrypted tunnel through a public network such as the internet, so users can reach a private network securely.",
    },
    // Q12
    {
      question: "Which of the following is true for TRAP?",
      options: ["Non-maskable and asynchronous", "Maskable and synchronous", "Non-maskable and inverted", "None of the above"],
      answer: "A",
      explanation: "TRAP cannot be disabled by software, and it comes from outside hardware at any moment, not in step with the program.",
    },
    // Q13
    {
      question: "BFS uses:",
      options: ["Stack", "Queue", "Array", "Tree"],
      answer: "B",
      explanation: "Breadth-first search visits nodes level by level, so the first node found is the first explored. That first-in, first-out order is a queue.",
    },
    // Q14
    {
      question: "System of function in C which takes structure pointer:",
      options: ["Array passing", "Structure pointer passing", "Void pointer passing", "Integer pointer passing"],
      answer: "B",
      explanation: "Passing a pointer to a structure lets the function work on the original structure without copying it, for example void show(struct Student *s).",
    },
    // Q15
    {
      question: "Maximum height of AVL tree for N nodes is?",
      options: ["2·log2(N)", "2·N", "N^2 + 1", "N + 1"],
      answer: "A",
      explanation: "An AVL tree stays balanced, so its height grows with log N. The tight limit is about 1.44·log₂(N), and 2·log₂(N) is a common simple upper bound.",
    },
    // Q16
    {
      question: "Demand page fault algorithm (Formula for page faults):",
      options: ["E = (1 − p)·t + p·x", "E = 1 − p(+t)", "E = p·t + x", "None of the above"],
      answer: "A",
      explanation: "This is the effective access time. With page fault rate p, memory access time t and page fault service time x, a normal access happens (1 − p) of the time and a fault happens p of the time.",
    },
    // Q17
    {
      question: "Maximum number of bits for 2000 primary memory addresses:",
      options: ["2^2000", "log2(2000)", "2000^2", "None of the above"],
      answer: "B",
      explanation: "n bits can address 2ⁿ locations, so n = log₂(2000) ≈ 10.97, which is rounded up to 11 bits.",
    },
    // Q18
    {
      question: "Zener diode given (values):",
      options: [
        "10V voltage, 25–40V current range, Zener current = 5mA",
        "Voltage = 5V, Current = 10mA",
        "Voltage = 20V, Current range 15–30mA",
        "None of the above",
      ],
      answer: "D",
      explanation: "The book says none of the listed values match typical Zener diode operating values.",
      note: "The question seems incomplete in the book: the given values are missing, so it can only be answered from the book's key.",
    },
    // Q19
    {
      question: "Which of the following is FALSE for use case diagrams?",
      options: ["Use case can be inserted anytime", "Collaborative diagrams include activities", "Use cases represent actors", "Use cases can include exceptions"],
      answer: "B",
      explanation: "The book marks (b) as false because use case diagrams show how actors interact with the system, not its activities.",
      note: "Option (c) is also false: a use case represents a function of the system, while actors are the users outside it. Answer as the book does for this question.",
    },
    // Q20
    {
      question: "Custom process:",
      options: ["Larger size", "Smaller size and low power management", "Fixed-size processes", "Single-thread execution"],
      answer: "B",
      explanation: "A custom chip, such as an ASIC, contains only the hardware its task needs, so it can be smaller and use less power.",
    },
    // Q21
    {
      question: "Atomicity refers to?",
      options: ["Transaction management", "Data integrity", "Record-level locks", "Log management"],
      answer: "A",
      explanation: "Atomicity is the A in ACID: a transaction either completes fully or has no effect at all.",
    },
    // Q22
    {
      question: "Query ______ that evaluate total number of cost value for:",
      options: ["Evaluator", "Parser", "Optimizer", "Loader"],
      answer: "C",
      explanation: "The query optimizer estimates the cost of different ways to run a query and picks the cheapest. The parser only checks syntax.",
    },
    // Q23
    {
      question: "How many parallel TCP connections can be used for FTP?",
      options: ["1", "2", "3", "4"],
      answer: "B",
      explanation: "FTP uses one connection for control commands (port 21) and a separate one for the data (port 20 in active mode).",
    },
    // Q24
    {
      question: "Collections of disjunctive states is called?",
      options: ["Clause", "Literal", "Predicate", "Rule"],
      answer: "A",
      explanation: "In logic, a clause is a set of literals joined by OR (a disjunction), such as A ∨ ¬B ∨ C.",
    },
    // Q25
    {
      question: "On scaling with Sx and Sy. Where Sn1 ≠ Sn2 then:",
      options: ["Uniform-based scale", "Non-uniform scale", "Not possible", "Scalable measure"],
      answer: "B",
      explanation: "Different factors along x and y stretch the object by different amounts, so its proportions change. That is non-uniform (differential) scaling.",
    },
    // Q26
    {
      question: "Knowledge base provides:",
      options: ["Rules and facts", "Knowledge acquisition", "Expert systems", "Data inference"],
      answer: "A",
      explanation: "The knowledge base stores the rules and facts of an expert system, and the inference engine reasons with them.",
    },
    // Q27
    {
      question: "Assembler converts structural programs into:",
      options: ["Assembly code", "High-level code", "Machine language", "Object code"],
      answer: "C",
      explanation: "An assembler translates assembly instructions into machine language. Its output file is also called object code, but the book's answer is (c).",
    },
    // Q28
    {
      question: "Negative impact of technologies in society:",
      options: ["Lower labor", "Mass communication", "Environmental distortion", "Standard specialization"],
      answer: "C",
      explanation: "Pollution, e-waste and overuse of resources harm the environment. The other options are treated as benefits or neutral effects.",
    },
    // Q29
    {
      question: "Invalid BCD to valid:",
      options: ["Add 1010", "Add 1011", "Add 1111", "Subtract 1100"],
      answer: "A",
      explanation: "The book's answer is (a). The method is to add 6 to any 4-bit result above 9, which skips the six unused codes.",
      note: "6 in binary is 0110, not 1010 (which is 10), so the option looks like a misprint. Later questions in this set use 0110 correctly.",
    },
    // Q30
    {
      question: "Non-maskable interrupt:",
      options: ["IRQ", "TRAP", "RESET", "Clock interrupt"],
      answer: "B",
      explanation: "In the 8085, TRAP is the one interrupt that software cannot disable.",
    },
    // Q31
    {
      question: "Circular queue rear/front condition when full:",
      options: ["rear = N − 1", "rear = (front + 1) mod N", "front + 1 = rear", "rear = front − 1"],
      answer: "B",
      explanation: "The book's answer is (b). The mod N part makes the positions wrap around from the end of the array back to the start.",
      note: "The standard full condition is front = (rear + 1) mod N, so rear is just behind front. The book has the two swapped. Answer as the book does for this question.",
    },
    // Q32
    {
      question: "In scaling with S1 and S2 where S1 ≠ S2, which of the following is true?",
      options: ["Scale is not possible", "Uniform-based scale", "Non-uniform scale", "None of the above"],
      answer: "C",
      explanation: "Uniform scaling needs equal factors. When S1 and S2 differ, the object's shape is distorted, which is non-uniform scaling.",
    },
    // Q33
    {
      question: "Which component gives rules and facts?",
      options: ["Knowledge Base", "Knowledge Acquisition", "Inference Engine", "Decision Support"],
      answer: "A",
      explanation: "The knowledge base holds the rules and facts. The inference engine only applies them to reach conclusions.",
    },
    // Q34
    {
      question: "In a BJT, if the collector-base junction is reverse-biased and the base-emitter junction is forward-biased, which region is the BJT operating in?",
      options: ["Saturation region", "Active region", "Cutoff region", "Reverse active region"],
      answer: "B",
      explanation: "This is the active region, used for amplification. With both junctions forward-biased the BJT is in saturation, and with both reverse-biased it is in cutoff.",
    },
    // Q35
    {
      question: "The assembler converts structural programs into which format?",
      options: ["Object Code", "Source Code", "Assembly Code", "Machine Code"],
      answer: "D",
      explanation: "An assembler turns assembly language into machine code. The file it produces is also called object code, but the book's answer is (d).",
    },
    // Q36
    {
      question: "What is an example of grouping multiple tasks and executing them?",
      options: ["Batch Processing System", "Real-Time Processing", "Parallel Processing", "Sequential Processing"],
      answer: "A",
      explanation: "A batch system collects similar jobs and runs them together as a group, without user interaction. Payroll processing is a typical example.",
    },
    // Q37
    {
      question: "Which is a negative impact of technologies in society?",
      options: ["Lesser Labour", "Mass Communication", "Environmental Distortion", "Standard Specialization"],
      answer: "C",
      explanation: "Damage to the environment, such as pollution and e-waste, is the clear harm among these options.",
    },
    // Q38
    {
      question: "Mod-10 ripple counters have which terminal counter?",
      options: ["1010", "1001", "0110", "1110"],
      answer: "B",
      explanation: "A mod-10 counter runs from 0 to 9 and then resets. Its last valid count is 9, which is 1001. State 1010 appears only briefly to trigger the reset.",
    },
    // Q39
    {
      question: "How can invalid BCD values be made valid?",
      options: ["Subtract 1010", "Add 0110", "Add 1001", "Subtract 1111"],
      answer: "B",
      explanation: "Adding 6 (0110) skips the six 4-bit codes that BCD does not use, giving the correct digit and a carry.",
    },
    // Q40
    {
      question: "Which of the following is not maskable?",
      options: ["Hardware Interrupt", "Software Interrupt", "Timer Interrupt", "TRAP"],
      answer: "D",
      explanation: "TRAP is the 8085's non-maskable interrupt: the processor must always respond to it.",
    },
    // Q41
    {
      question: "In a circular queue, if the rear equals the front and an addition is attempted, what is the condition?",
      options: ["Rear = N - 1", "Rear = (Front + 1) mod N", "Front = Rear = 0", "Queue is empty"],
      answer: "B",
      explanation: "The book uses (b) as its test for a full circular queue, with mod N handling the wrap-around.",
      note: "The standard full condition is Front = (Rear + 1) mod N. The book has the two swapped. Answer as the book does for this question.",
    },
    // Q42
    {
      question: "What is true for TRAP?",
      options: ["Non-maskable and vectored", "Maskable and vectored", "Maskable and non-vectored", "Non-maskable and non-vectored"],
      answer: "A",
      explanation: "TRAP cannot be masked, and it always jumps to a fixed address (0024H in the 8085), which makes it vectored.",
    },
    // Q43
    {
      question: "Breadth First Search uses:",
      options: ["Stack", "Queue", "Priority Queue", "Recursion"],
      answer: "B",
      explanation: "BFS keeps the nodes waiting to be explored in a queue. A stack or recursion gives depth-first search instead.",
    },
    // Q44
    {
      question: "Syntax for structure passing as a formal argument to a function in C programming:",
      options: ["return data type, function name (parameter structure)", "return structure type, function name()", "Both a and b", "None of the above"],
      answer: "A",
      explanation: "A formal argument goes inside the function's parentheses, for example void show(struct Student s). Option (b) has no parameter; it describes returning a structure.",
    },
    // Q45
    {
      question: "In order to change the position of a circle and ellipse, which parameter should be scaled?",
      options: ["Radius and center", "Center", "Circumference", "Radius"],
      answer: "B",
      explanation: "The centre fixes where the shape sits, so changing it moves the whole circle or ellipse. The radius affects only the size.",
    },
    // Q46
    {
      question: "Virtual memory process resides in:",
      options: ["RAM", "ROM", "External storage", "Secondary storage"],
      answer: "D",
      explanation: "Virtual memory uses secondary storage, such as a hard disk or SSD, as an extension of RAM. Pages are brought into RAM when they are needed.",
    },
    // Q47
    {
      question: "An interrupt that stops current execution and executes a new process goes into:",
      options: ["ISR", "Execution Unit", "Control Unit", "None of the above"],
      answer: "A",
      explanation: "The CPU saves its current state and jumps to the Interrupt Service Routine (ISR), then returns to the original program.",
    },
    // Q48
    {
      question: "NEC board was formed by:",
      options: ["1992", "2071", "2055", "2060"],
      answer: "C",
      explanation: "The Nepal Engineering Council was set up under the Nepal Engineering Council Act, 2055 (BS).",
    },
    // Q49
    {
      question: "Which of the following is not an error detection technique?",
      options: ["Parity Check", "Checksum", "Hamming Code", "Multiplexing"],
      answer: "D",
      explanation: "Multiplexing combines several signals onto one channel and does not check for errors. The Hamming code can both detect and correct them.",
    },
    // Q50
    {
      question: "In a push-down automata, at least one state has a transition. It is:",
      options: ["Non-regular", "Regular", "Finite", "Context-free"],
      answer: "D",
      explanation: "Pushdown automata recognise context-free languages. Their stack gives them the memory that finite automata lack.",
    },
    // Q51
    {
      question: "To fill the interior of a polygon, which algorithm is used?",
      options: ["Scanline", "Flood-fill", "Boundary-fill", "a and b"],
      answer: "D",
      explanation: "Scanline fills a polygon row by row between its edges. Flood-fill spreads outward from a starting point inside the shape.",
      note: "Boundary-fill (c) can also fill a polygon's interior. Answer as the book does for this question.",
    },
    // Q52
    {
      question: "RS232 is also called:",
      options: ["UART", "USART", "Both a and b", "None of the above"],
      answer: "D",
      explanation: "RS-232 is a standard for the electrical signals of serial communication. UART and USART are the hardware that sends and receives the data.",
    },
    // Q53
    {
      question: "Which cable is used to join two traditional routers?",
      options: ["Straight cable", "Crossover cable", "Coaxial cable", "Optical cable"],
      answer: "B",
      explanation: "Two similar devices transmit on the same pins, so a crossover cable swaps the transmit and receive pairs. Newer devices with auto-MDIX do this automatically.",
    },
    // Q54
    {
      question: "In series connection, the sum of currents is:",
      options: ["Maximum", "Zero", "Same as total current", "None of the above"],
      answer: "C",
      explanation: "A series circuit has only one path, so the same current flows through every component and equals the total current.",
    },
    // Q55
    {
      question: "In a CMOS, it is known for:",
      options: ["High power consumption", "Low power consumption", "Medium power consumption", "High voltage"],
      answer: "B",
      explanation: "In a steady state, one of the two complementary transistors is always off, so almost no current flows. Power is used mainly while switching.",
    },
    // Q56
    {
      question: "Superposition theorem can be applied in:",
      options: ["Linear circuits", "Non-linear circuits", "Digital circuits", "Both linear and non-linear circuits"],
      answer: "A",
      explanation: "Adding up the effect of each source separately works only when response is proportional to input, which means linear circuits.",
    },
    // Q57
    {
      question: "Class B amplifier operates in the:",
      options: ["Active region", "Cut-off region", "Saturation region", "Both active and cut-off regions"],
      answer: "D",
      explanation: "Each transistor in a class B amplifier is active for one half of the cycle and cut off for the other half.",
    },
    // Q58
    {
      question: "Which protocol is used for data transfer and controlling memory-generated issues?",
      options: ["FTP", "HTTP", "SMTP", "DNS"],
      answer: "A",
      explanation: "FTP is the protocol made for transferring files. HTTP carries web pages, SMTP sends email and DNS resolves names.",
    },
    // Q59
    {
      question: "In circular queue, if rear = front + 1, then:",
      options: ["The queue is full", "The queue is empty", "The queue is neither full nor empty", "None of the above"],
      answer: "A",
      explanation: "The book treats rear = front + 1 as the full condition for a circular queue.",
      note: "In the standard version, the queue is full when front = rear + 1 (mod N), so the book has the two swapped. Answer as the book does for this question.",
    },
    // Q60
    {
      question: "On scaling with Sx and Sy, where Sx ≠ Sy, the scale is:",
      options: ["Uniform scale", "Non-uniform scale", "Perspective scale", "None of the above"],
      answer: "B",
      explanation: "Unequal factors change the object's proportions, for example turning a square into a rectangle. That is non-uniform scaling.",
    },
    // Q61
    {
      question: "The part of the rule engine that gives rules and facts is called:",
      options: ["Knowledge base", "Knowledge acquisition", "Inference engine", "Both a and c"],
      answer: "A",
      explanation: "Rules and facts are stored in the knowledge base. Knowledge acquisition is the process of collecting them.",
    },
    // Q62
    {
      question: "Grouping of multiple tasks and executing them is called:",
      options: ["Real-time system", "Time-sharing system", "Batch processing system", "Multiprocessing system"],
      answer: "C",
      explanation: "Collecting similar jobs and running them as one group is batch processing. Time-sharing instead switches quickly between users.",
    },
    // Q63
    {
      question: "Negative effects of technology on society include:",
      options: ["Lower labor", "Mass communication", "Environmental distortion", "Standard specialization"],
      answer: "C",
      explanation: "Technology can damage the environment through pollution, waste and heavy use of resources.",
    },
    // Q64
    {
      question: "Invalid BCD can be made valid by adding:",
      options: ["3", "5", "6", "9"],
      answer: "C",
      explanation: "Four bits have 16 codes and BCD uses 10 of them. Adding 6 skips the unused ones when a result is above 9.",
    },
    // Q65
    {
      question: "Which of the following is not maskable?",
      options: ["TRAP", "RST", "Interrupt", "Timer"],
      answer: "A",
      explanation: "TRAP is always accepted by the 8085, while RST 5.5, 6.5 and 7.5 can be masked by software.",
    },
    // Q66
    {
      question: "VHDL bus is what?",
      options: ["A single signal", "A collection of signals", "A type of array", "A clock signal"],
      answer: "B",
      explanation: "A bus is a group of related signals handled together, such as 8 data lines. In VHDL it is usually declared as a std_logic_vector.",
    },
    // Q67
    {
      question: "What does PEAS stand for in Artificial Intelligence?",
      options: [
        "Performance, Environment, Actuators, Sensors",
        "Parameters, Efficiency, Algorithms, Systems",
        "Planning, Execution, Analysis, Storage",
        "Processing, Evaluation, Architecture, Simulation",
      ],
      answer: "A",
      explanation: "PEAS describes an agent's task: how success is measured, where it works, what it acts with and what it senses with.",
    },
    // Q68
    {
      question: "Which of the following features are present in a crossword puzzle?",
      options: ["Clues and grids", "Randomized letters", "Numeric codes", "Color-coded blocks"],
      answer: "A",
      explanation: "A crossword is a grid of squares that is filled in by solving clues.",
    },
    // Q69
    {
      question: "Which of the following is true about the Spiral Model in software development?",
      options: ["It is a linear development model", "It emphasizes risk analysis", "It does not include prototyping", "It is suitable only for small projects"],
      answer: "B",
      explanation: "Every loop of the spiral includes identifying and reducing risks, often with prototypes. This suits large, risky projects.",
    },
    // Q70
    {
      question: "Which of the following is NOT part of Context-Free Grammar (CFG)?",
      options: ["Terminals", "Non-terminals", "Production rules", "Transition states"],
      answer: "D",
      explanation: "A CFG consists of terminals, non-terminals, production rules and a start symbol. States and transitions belong to automata.",
    },
    // Q71
    {
      question: "Which of the following is the correct syntax for passing a 2D array as a formal argument to a function in C?",
      options: [
        "void function(int arr[][3]);",
        "void function(int arr[3][3]);",
        "void function(int arr[3][3], int size);",
        "void function(int arr[3][]);",
      ],
      answer: "A",
      explanation: "The compiler needs the number of columns to locate each element, so the second dimension must be given. The first may be left empty.",
      note: "int arr[3][3], as in option (b), also compiles in C. Only (d) is wrong, because its second dimension is missing. Answer as the book does for this question.",
    },
    // Q72
    {
      question: "Which of the following is a key objective of Software Quality Assurance (SQA)?",
      options: [
        "To ensure the software meets functional requirements without considering performance",
        "To verify that the development process is followed and that quality standards are maintained",
        "To write the source code of the application",
        "To reduce the development cost by limiting testing",
      ],
      answer: "B",
      explanation: "SQA focuses on the process: making sure agreed methods and standards are followed so that defects are prevented.",
    },
    // Q73
    {
      question: "Which of the following is most closely associated with a \"control process\"?",
      options: ["Microswitch", "Microphone", "Camera Sensor", "Human Opt (Human vision)"],
      answer: "A",
      explanation: "A microswitch opens or closes a circuit when pressed, so it directly controls equipment such as machine safety doors. The others mainly sense information.",
    },
    // Q74
    {
      question: "For the equation i = i₀ sin(ωt + θ), what is the time period T?",
      options: ["T = 2π/θ", "T = 2π/ω", "T = ω/2π", "T = ω/θ"],
      answer: "B",
      explanation: "One full cycle is 2π radians and the angle grows at ω radians per second, so T = 2π/ω. Option (c), ω/2π, is the frequency, and θ is only the starting phase.",
    },
    // Q75
    {
      question: "According to the Nepal Engineering Council (NEC) Act, 2055 (1999), what is the maximum fine imposed for practicing engineering without proper registration?",
      options: ["2,000 rupees", "3,000 rupees", "25,000 rupees", "10,000 rupees"],
      answer: "B",
      explanation: "According to the book, the NEC Act 2055 sets the fine at up to 3,000 rupees. Laws can be amended, so check the latest version of the Act.",
    },
    // Q76
    {
      question: "Where is the file directory stored?",
      options: ["File Allocation Table (FAT)", "Boot sector", "Cache memory", "BIOS"],
      answer: "A",
      explanation: "Among these options, only the FAT is part of how a disk keeps track of its files. The boot sector and BIOS are for starting the computer, and cache is temporary.",
      note: "Strictly, the FAT records which clusters each file uses. File names and details are kept in separate directory entries on the disk.",
    },
    // Q77
    {
      question: "In a processor, what are the types of data manipulation commands?",
      options: ["Arithmetic, Logical, Shift", "Read, Write, Transfer", "Arithmetic, Storage, Interrupt", "Logical, Rotate, Register transfer"],
      answer: "A",
      explanation: "Data manipulation instructions change data and fall into three groups: arithmetic, logical (bitwise) and shift. Read, write and transfer only move data.",
    },
    // Q78
    {
      question: "How to send a character from a file?",
      options: ["Using fgetc() function", "Using fprintf() function", "Using fread() function", "Using fputc() function"],
      answer: "D",
      explanation: "fputc() sends one character to a file, for example fputc('A', fp).",
      note: "The wording \"from a file\" is confusing: fputc() writes a character to a file, while fgetc() reads one from it.",
    },
    // Q79
    {
      question: "Forbidden state in SR flip-flop is:",
      options: ["S=0, R=0", "S=0, R=1", "S=1, R=0", "S=1, R=1"],
      answer: "D",
      explanation: "S = R = 1 asks the flip-flop to set and reset at the same time, so the result is not predictable.",
    },
    // Q80
    {
      question: "Coincidence gate is:",
      options: ["AND", "OR", "XOR", "XNOR"],
      answer: "D",
      explanation: "XNOR outputs 1 when its two inputs are equal (they coincide). XOR does the opposite.",
    },
    // Q81
    {
      question: "Line voltage and phase voltage in star connection are related as:",
      options: ["VL = VP", "VL = √3 VP", "VP = √3 VL", "VL = 3 VP"],
      answer: "B",
      explanation: "In a star connection, the line voltage is the difference of two phase voltages 120° apart, which works out to √3 times the phase voltage.",
    },
    // Q82
    {
      question: "In delta connection, line current is:",
      options: ["IL = IP", "IL = √3 IP", "IP = √3 IL", "IL = 3 IP"],
      answer: "B",
      explanation: "In a balanced delta, each line current is the difference of two phase currents, giving IL = √3 IP. The line and phase voltages are equal.",
    },
    // Q83
    {
      question: "Tenure of NEC members is:",
      options: ["3 years", "4 years", "5 years", "2 years"],
      answer: "B",
      explanation: "According to the book, members of the Nepal Engineering Council serve for 4 years. Check the latest NEC Act for the current term.",
    },
    // Q84
    {
      question: "Minimum qualification for NEC registration is:",
      options: ["Diploma", "Bachelor in Engineering", "Master's degree", "PhD"],
      answer: "B",
      explanation: "NEC registers engineers who hold at least a recognised bachelor's degree in engineering.",
    },
    // Q85
    {
      question: "NEA was established under:",
      options: ["Electricity Act 2049", "NEA Act 2041", "Company Act", "Energy Act"],
      answer: "B",
      explanation: "Here NEA is the Nepal Electricity Authority, set up under the Nepal Electricity Authority Act, 2041 (BS).",
    },
    // Q86
    {
      question: "Corporate tax rate (FY 2023) was approximately:",
      options: ["20%", "25%", "30%", "35%"],
      answer: "B",
      explanation: "The book gives 25%, Nepal's general corporate rate. Some sectors, such as banks, pay a different rate, and rates can change each year.",
    },
    // Q87
    {
      question: "IPv6 address length is:",
      options: ["32-bit (decimal)", "64-bit (binary)", "128-bit (hexadecimal)", "256-bit (decimal)"],
      answer: "C",
      explanation: "An IPv6 address is 128 bits long, written as eight groups of four hexadecimal digits. IPv4 is the 32-bit one, written in decimal.",
    },
    // Q88
    {
      question: "SSL (Secure Sockets Layer) is located at which OSI layer?",
      options: ["Application layer", "Presentation layer", "Transport layer", "Session layer"],
      answer: "B",
      explanation: "Encryption is a presentation layer job in the OSI model, so SSL is placed there. In practice, it works between the application and the transport layer (TCP).",
    },
    // Q89
    {
      question: "Nepal Engineers' Association (NEA) was established under which Act?",
      options: ["Company Act", "Engineering Council Act", "Society Registration Act, 2034", "Social Welfare Act"],
      answer: "C",
      explanation: "According to the book, the Association is registered under the Society Registration Act, 2034. It is a separate body from the Nepal Engineering Council.",
    },
    // Q90
    {
      question: "Output when a NAND gate is connected to a NOT gate is:",
      options: ["OR gate", "AND gate", "NOR gate", "XOR gate"],
      answer: "B",
      explanation: "NAND is an inverted AND. Inverting it again with a NOT gate cancels the inversion and leaves AND.",
    },
    // Q91
    {
      question: "Function of seekg() in C++ is:",
      options: ["Reads data from file", "Writes data to file", "Sets the position of the file pointer for reading", "Returns current file position"],
      answer: "C",
      explanation: "seekg() moves the \"get\" (read) pointer to a chosen place in the file. seekp() does the same for the write pointer.",
    },
    // Q92
    {
      question: "Function that gives current position in a file in C++ is:",
      options: ["seekg()", "seekp()", "tellg()", "tellp()"],
      answer: "C",
      explanation: "tellg() returns the current read position. tellp() (d) does the same for the write position, but the book means reading.",
    },
    // Q93
    {
      question: "Interest given yearly but compounded semi-annually is called:",
      options: ["Simple interest", "Effective interest", "Nominal interest", "Compound interest"],
      answer: "C",
      explanation: "A yearly rate quoted without counting the compounding within the year is the nominal rate. The effective rate includes it: 10% compounded semi-annually is effectively 10.25%.",
    },
    // Q94
    {
      question: "Which of the following is a Non-Maskable Interrupt (NMI)?",
      options: ["RST 5.5", "RST 6.5", "INTR", "TRAP"],
      answer: "D",
      explanation: "RST 5.5, RST 6.5 and INTR can all be disabled by software in the 8085, but TRAP cannot.",
    },
    // Q95
    {
      question: "Which of the following is a valid IPv6 address?",
      options: ["192.168.1.1", "255.255.255.0", "2001:0db8:85a3:0000:0000:8a2e:0370:7334", "127.0.0.1"],
      answer: "C",
      explanation: "IPv6 addresses have eight hexadecimal groups separated by colons. The other three are in IPv4 dotted decimal form.",
    },
    // Q96
    {
      question: "Central device used in Star topology is:",
      options: ["Repeater", "Router", "Hub / Switch", "Bridge"],
      answer: "C",
      explanation: "In a star topology, every device has its own cable to a central hub or switch, which passes the data on.",
    },
    // Q97
    {
      question: "Expert systems were first developed at:",
      options: ["MIT", "Harvard University", "Stanford University", "Oxford University"],
      answer: "C",
      explanation: "Early expert systems such as DENDRAL and MYCIN were created at Stanford University.",
    },
    // Q98
    {
      question: "A defuzzifier in fuzzy logic system:",
      options: ["Converts crisp input to fuzzy values", "Converts fuzzy values to crisp output", "Generates fuzzy rules", "Stores fuzzy sets"],
      answer: "B",
      explanation: "The defuzzifier turns the fuzzy result into one exact number that a device can use, such as a fan speed. The fuzzifier does the opposite at the input.",
    },
    // Q99
    {
      question: "In a neuron, chemical reactions occur at the:",
      options: ["Axon", "Dendrite", "Cell body", "Synapse"],
      answer: "D",
      explanation: "At a synapse, one neuron releases chemicals called neurotransmitters that carry the signal across the gap to the next neuron.",
    },
    // Q100
    {
      question: "In a Star (Y) connection, the relationship between Line Voltage (VL) and Phase Voltage (VP) is:",
      options: ["VL = VP", "VL = √3 VP", "VP = √3 VL", "VL = 3 VP"],
      answer: "B",
      explanation: "VL = √3 × VP in a star connection. For example, a 230 V phase voltage gives a line voltage of about 400 V.",
    },
  ],
};