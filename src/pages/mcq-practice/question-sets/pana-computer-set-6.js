// PANA Academy – Quick Learner Book for Computer Engineering License Preparation
// Past Question Set, Set 6 (99 of the book's 100 questions).
// Questions, options and answers follow the book's answer key. Explanations
// are written in our own words to match the book's answers.
// The book's Q85 (number of engineering professions recognized by NEC) is left
// out: the book prints "options missing". Its key gives the answer as 13.
// Q58 and Q68 have only two options in the book.
export default {
  id: "pana-computer-past-set-6",
  title: "Computer Engineering – Past Question Set 6",
  subject: "Computer Engineering",
  description: "99 past licence-exam questions with the book's answer key.",
  source: {
    book: "Quick Learner Book for Computer Engineering License Preparation",
    authors: "PANA Academy",
    publisher: "Maitighar, Kathmandu",
    pages: "Past Question Set – Set 6",
    note: "Questions and answers are from the book. Explanations are in our own words, following the book's answers.",
  },
  questions: [
    // Q1
    {
      question: "The first Artificial Intelligence agent was developed at:",
      options: ["MIT", "Stanford University", "Harvard University", "Oxford University"],
      answer: "B",
      explanation: "The book refers to Shakey the robot, built at the Stanford Research Institute from the late 1960s. It could sense its surroundings and plan its own actions.",
    },
    // Q2
    {
      question: "Minimum qualification to register in NEC is:",
      options: ["Diploma", "Bachelor's degree in Engineering", "Master's degree", "PhD"],
      answer: "B",
      explanation: "NEC registers engineers who hold at least a recognised bachelor's degree in engineering.",
    },
    // Q3
    {
      question: "Number of flip-flops in the 8085 flag register is:",
      options: ["5", "6", "7", "8"],
      answer: "A",
      explanation: "The 8085 has five flags: Sign, Zero, Auxiliary Carry, Parity and Carry. The register is 8 bits wide, but the other three bits are not used.",
    },
    // Q4
    {
      question: "Convert the following binary notation to hexadecimal notation: 10000000 00001011 00000011 00011111",
      options: ["0x 80 0B 03 1E", "0x 81 0B 04 1E", "0x 80 0C 03 1F", "0x 80 0B 03 1F"],
      answer: "D",
      explanation: "Convert four bits at a time: 1000 0000 = 80, 0000 1011 = 0B, 0000 0011 = 03 and 0001 1111 = 1F.",
      note: "The book's key prints \"B, NEA Act, 2041\" here, which belongs to a different question. The answer shown is worked out from the conversion.",
    },
    // Q5
    {
      question: "Composite transformation refers to:",
      options: ["Single transformation", "Multiple transformations applied sequentially", "Inverse transformation", "Parallel transformation"],
      answer: "B",
      explanation: "Several transformations, such as translate, rotate and translate back, are combined into one by multiplying their matrices.",
    },
    // Q6
    {
      question: "Defuzzifier functions are used to:",
      options: ["Convert crisp input to fuzzy", "Convert fuzzy output to crisp value", "Train fuzzy systems", "Store fuzzy rules"],
      answer: "B",
      explanation: "The defuzzifier gives one exact number from a fuzzy result, for example by finding the centroid. The fuzzifier does option (a).",
    },
    // Q7
    {
      question: "Which is an unsupervised learning method?",
      options: ["Decision Tree", "Naive Bayes", "K-means clustering", "Linear regression"],
      answer: "C",
      explanation: "K-means groups similar data points without being given any labels. The other three learn from labelled examples.",
    },
    // Q8
    {
      question: "Number of layers in OSI reference model is:",
      options: ["5", "6", "7", "8"],
      answer: "C",
      explanation: "The seven layers are Physical, Data Link, Network, Transport, Session, Presentation and Application.",
    },
    // Q9
    {
      question: "Required qualification for a foreign engineer to register in NEC is:",
      options: ["Diploma from Nepal", "Bachelor's degree recognized by NEC", "Experience only", "Master's degree compulsory"],
      answer: "B",
      explanation: "According to the book, a foreign engineer also needs a bachelor's degree that NEC recognises. Check NEC's current rules for the full list of documents.",
    },
    // Q10
    {
      question: "TCP/IP layer corresponding to OSI Network layer is:",
      options: ["Application", "Transport", "Internet", "Network Access"],
      answer: "C",
      explanation: "Both handle IP addressing and routing. The TCP/IP Network Access layer covers the OSI Data Link and Physical layers.",
    },
    // Q11
    {
      question: "Which of the following is NOT an inference mechanism?",
      options: ["Forward chaining", "Backward chaining", "Refutation", "Modus ponens"],
      answer: "C",
      explanation: "The book treats refutation as a way of proving something, by assuming its opposite and finding a contradiction, not as an inference mechanism. The other three derive new facts from rules.",
    },
    // Q12
    {
      question: "UML diagram that describes system vocabulary is:",
      options: ["Use case diagram", "Sequence diagram", "Class diagram", "Activity diagram"],
      answer: "C",
      explanation: "A class diagram names the main things in a system, with their attributes and relationships, so it acts as the system's vocabulary.",
    },
    // Q13
    {
      question: "Number of 16-bit registers in 8085 microprocessor is:",
      options: ["2", "3", "4", "5"],
      answer: "B",
      explanation: "The book's answer is 3, but it does not list them.",
      note: "The usual textbook answer is 2 (a): the Program Counter and the Stack Pointer. BC, DE and HL are pairs of 8-bit registers that can work together as 16 bits.",
    },
    // Q14
    {
      question: "How many hardware interrupts are available in the 8085 microprocessor?",
      options: ["3", "4", "5", "6"],
      answer: "C",
      explanation: "They are TRAP, RST 7.5, RST 6.5, RST 5.5 and INTR, listed from highest to lowest priority.",
    },
    // Q15
    {
      question: "Supervised learning differs from unsupervised learning because:",
      options: [
        "Supervised learning uses unlabeled data",
        "Unsupervised learning uses labeled data",
        "Supervised learning uses labeled data",
        "Unsupervised learning uses output labels",
      ],
      answer: "C",
      explanation: "In supervised learning, every training example comes with its correct answer. Unsupervised learning looks for patterns without any answers.",
    },
    // Q16
    {
      question: "What is the output of the given C program?",
      options: ["a", "b", "c", "d"],
      answer: "C",
      explanation: "According to the book, the output is c.",
      note: "The book prints this question without its program, so it can only be answered from the book's key.",
    },
    // Q17
    {
      question: "Which of the following is a stable filter?",
      options: ["RC filter", "LC filter", "Crystal oscillator", "Op-amp filter"],
      answer: "A",
      explanation: "An RC filter uses only a resistor and a capacitor, so it cannot build up oscillations. LC circuits can ring, op-amp filters can oscillate through feedback, and a crystal oscillator is not a filter.",
    },
    // Q18
    {
      question: "Recursive languages are:",
      options: ["Closed under intersection", "Closed under complementation", "Recursively enumerable", "All of the above"],
      answer: "D",
      explanation: "A recursive language has a Turing machine that always halts, so all three statements hold. Every recursive language is also recursively enumerable, but not the other way round.",
    },
    // Q19
    {
      question: "The given C++ code represents which type of inheritance?",
      options: ["Single inheritance", "Multilevel inheritance", "Hierarchical inheritance", "Hybrid inheritance"],
      answer: "C",
      explanation: "According to the book, the code shows hierarchical inheritance, where two or more classes derive from the same base class.",
      note: "The book prints this question without its code, so it can only be answered from the book's key.",
    },
    // Q20
    {
      question: "The C function call fwrite(str, strlen(str)+1, 1, filePointer) is used to:",
      options: ["Write a string without null character", "Write a string including null character", "Read a string from file", "Append file contents"],
      answer: "B",
      explanation: "strlen() does not count the ending '\\0', so adding 1 makes fwrite() write that null character too.",
    },
    // Q21
    {
      question: "Isometric projection is:",
      options: ["An orthographic projection of pictorial type", "An oblique projection", "Both A and B", "None of the above"],
      answer: "A",
      explanation: "Its projection lines are perpendicular to the drawing plane, which makes it orthographic, and it shows three faces at once like a picture. In an oblique projection, the lines meet the plane at a slant.",
    },
    // Q22
    {
      question: "Changing the drawing scale from 1:100 to 1:50 causes the area to:",
      options: ["Increase 400%", "Increase 200%", "Decrease 200%", "Decrease 400%"],
      answer: "A",
      explanation: "Every length on the drawing doubles, so the area becomes 2 × 2 = 4 times as large, which is 400% of the original.",
      note: "Strictly, going from 100% to 400% is an increase of 300%. Answer as the book does for this question.",
    },
    // Q23
    {
      question: "Increase in fauna and decrease in flora would be harmful due to increase in:",
      options: ["Diseases", "CO", "O₂", "Radioactive pollution"],
      answer: "A",
      explanation: "The book's answer is diseases. More animals and fewer plants upset the balance of an ecosystem, which can help diseases spread.",
      note: "The expected effect on the air is a rise in CO₂ (carbon dioxide), because animals give it out and plants absorb it. Option (b) is printed as CO in the book.",
    },
    // Q24
    {
      question: "Which ethical view states that engineers must conform to professional standards and employment duties?",
      options: ["Utilitarian view", "Rights-based view", "Minimalist view", "Virtue ethics view"],
      answer: "C",
      explanation: "The minimalist view sets the lowest level of responsibility: follow the accepted standards and do what the job requires, and nothing more.",
    },
    // Q25
    {
      question: "Which professional view moves beyond the minimalist view?",
      options: ["Utilitarian view", "Reasonable care view", "Relativist view", "Legal view"],
      answer: "B",
      explanation: "The reasonable care view expects engineers to think ahead and protect people who could be harmed, even where the standards do not say so.",
    },
    // Q26
    {
      question: "Informing the public or higher authority about unethical or illegal acts by an employer is called:",
      options: ["Delegation", "Arbitration", "Whistleblowing", "Litigation"],
      answer: "C",
      explanation: "A whistleblower reports wrongdoing inside an organisation. Arbitration and litigation are ways to settle disputes.",
    },
    // Q27
    {
      question: "Full personal accountability for professional actions reflects which level of responsibility?",
      options: ["Minimal responsibility", "Organizational responsibility", "Professional responsibility", "Moral responsibility"],
      answer: "D",
      explanation: "Moral responsibility belongs to the person: you answer for your own actions, whatever the organisation or the rules say.",
    },
    // Q28
    {
      question: "Maintaining a neat and orderly workplace demonstrates:",
      options: ["Time management skill", "Organizational skill", "Communication skill", "Leadership skill"],
      answer: "B",
      explanation: "Keeping things in order so they are easy to find and use is an organisational skill.",
    },
    // Q29
    {
      question: "How many parameters can a C++ conversion operator take?",
      options: ["One", "Two", "Zero", "Any number"],
      answer: "C",
      explanation: "A conversion operator, such as operator int(), converts the object it is called on, so it takes no parameters. It has no written return type either.",
    },
    // Q30
    {
      question: "Regarding functions and templates in C++, which statement is incorrect?",
      options: [
        "Overloaded functions can be redefined",
        "Templates can be redefined",
        "Macros are more efficient than templates",
        "Function overloading supports polymorphism",
      ],
      answer: "C",
      explanation: "Templates are also resolved at compile time, so macros have no speed advantage. Templates check types as well, which macros do not.",
    },
    // Q31
    {
      question: "In a series RC circuit with R = 4 Ω and C = 2 µF, the time constant (τ) is:",
      options: ["2 µs", "4 µs", "8 µs", "16 µs"],
      answer: "C",
      explanation: "τ = RC = 4 Ω × 2 µF = 8 µs.",
    },
    // Q32
    {
      question: "In a series RLC circuit, the total applied voltage is:",
      options: ["20 V", "24 V", "36 V", "40 V"],
      answer: "B",
      explanation: "The book's answer is 24 V. The method is V = √(VR² + (VL − VC)²), because the voltages are not in phase and cannot simply be added.",
      note: "The book prints this question without the circuit values, so it can only be answered from the book's key.",
    },
    // Q33
    {
      question: "In a Class B amplifier, adding a bypass capacitor to the emitter terminal:",
      options: [
        "Decreases voltage gain and increases input impedance",
        "Increases voltage gain and decreases input impedance",
        "Increases both voltage gain and input impedance",
        "Decreases both voltage gain and input impedance",
      ],
      answer: "B",
      explanation: "For AC signals, the capacitor shorts out the emitter resistor and removes its negative feedback. The gain goes up, and the input impedance falls because RE no longer adds to it.",
    },
    // Q34
    {
      question: "An 8-stage ripple counter with 75 ns delay has maximum input frequency approximately:",
      options: ["1 MHz", "1.6 MHz", "3.3 MHz", "5 MHz"],
      answer: "B",
      explanation: "The clock must ripple through all 8 stages: 8 × 75 ns = 600 ns. So f = 1/600 ns ≈ 1.67 MHz, and 1.6 MHz is the closest option.",
    },
    // Q35
    {
      question: "Which of the following is not a standard multiplexer configuration?",
      options: ["4-to-2", "8-to-3", "16-to-4", "10-to-4"],
      answer: "D",
      explanation: "The first three follow the pattern 2ⁿ to n, and 10 is not a power of two.",
      note: "4-to-2, 8-to-3 and 16-to-4 are really encoder sizes, and 10-to-4 is a decimal-to-BCD encoder. A multiplexer has one output, as in 4-to-1 or 8-to-1. Answer as the book does for this question.",
    },
    // Q36
    {
      question: "What is the data bus width of the Intel 8086 microprocessor?",
      options: ["8-bit", "12-bit", "16-bit", "20-bit"],
      answer: "C",
      explanation: "The 8086 moves 16 bits of data at a time. Its address bus is 20 bits wide.",
    },
    // Q37
    {
      question: "Which memory is the fastest and smallest in the memory hierarchy?",
      options: ["RAM", "Registers", "Cache", "Magnetic disk"],
      answer: "B",
      explanation: "Registers sit inside the CPU itself. Moving down through cache, RAM and disk, memory gets larger but slower.",
    },
    // Q38
    {
      question: "The intersection of a Context-Free Language with a Regular Language is:",
      options: ["Regular", "Context-free", "Context-sensitive", "Recursive"],
      answer: "B",
      explanation: "A pushdown automaton can run the regular language's finite automaton alongside its own work, so the result is still context-free. The intersection of two context-free languages may not be.",
    },
    // Q39
    {
      question: "The Pumping Lemma for Context-Free Languages is mainly used to:",
      options: ["Prove a language is regular", "Prove a language is not regular", "Prove a language is not context-free", "Construct automata"],
      answer: "C",
      explanation: "Every context-free language satisfies the lemma, so one that breaks it, such as aⁿbⁿcⁿ, cannot be context-free. Passing the test does not prove a language is context-free.",
    },
    // Q40
    {
      question: "Which UML diagram shows behavior and time-ordered interaction between objects?",
      options: ["Class diagram", "Sequence diagram", "Use case diagram", "Activity diagram"],
      answer: "B",
      explanation: "Time runs down the page in a sequence diagram, and arrows show the messages passing between objects in order.",
    },
    // Q41
    {
      question: "The memory management technique that shifts processes to form one large free memory block is called:",
      options: ["Paging", "Segmentation", "Compaction", "Swapping"],
      answer: "C",
      explanation: "Compaction moves the processes together so the scattered free gaps join into one block. It cures external fragmentation.",
    },
    // Q42
    {
      question: "A process in an operating system is generally considered to be:",
      options: ["Tightly coupled", "Loosely coupled", "Strongly dependent", "Hardware dependent"],
      answer: "B",
      explanation: "Each process has its own memory and resources, so processes are largely independent. Threads of one process share memory and are more tightly coupled.",
    },
    // Q43
    {
      question: "The four components of a search problem in Artificial Intelligence are:",
      options: ["States, operators, goal test, path cost", "Nodes, edges, graph, tree", "Inputs, outputs, memory, control", "Heuristic, cost, time, space"],
      answer: "A",
      explanation: "You need the states (including where you start), the actions that move between them, a test for reaching the goal, and a way to measure each path's cost.",
    },
    // Q44
    {
      question: "In DBMS, ACID stands for:",
      options: [
        "Atomicity, Consistency, Isolation, Durability",
        "Accuracy, Consistency, Integrity, Durability",
        "Atomicity, Concurrency, Isolation, Dependency",
        "Access, Control, Integrity, Data",
      ],
      answer: "A",
      explanation: "A transaction happens fully or not at all, keeps the data valid, does not interfere with others, and stays saved once committed.",
    },
    // Q45
    {
      question: "Which of the following is not a keyword in C?",
      options: ["while", "static", "fun", "return"],
      answer: "C",
      explanation: "while, static and return are reserved words. fun is just an ordinary identifier.",
    },
    // Q46
    {
      question: "What is the correct syntax of a pure virtual function in C++?",
      options: ["virtual void f();", "void f() = 0;", "virtual void f() = 0;", "void virtual f();"],
      answer: "C",
      explanation: "= 0 marks the function as having no body in this class, and only a virtual function can be marked this way. Derived classes must define it.",
    },
    // Q47
    {
      question: "Constructors in inheritance are called in which order?",
      options: ["Derived to base", "Base to derived", "Random order", "Reverse order"],
      answer: "B",
      explanation: "The base class is built first, then the derived class. Destructors go the other way.",
    },
    // Q48
    {
      question: "Assigning multiple meanings to the same operator is known as:",
      options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
      answer: "C",
      explanation: "Polymorphism means \"many forms\". Operator overloading is one kind, where an operator behaves differently for different types.",
    },
    // Q49
    {
      question: "Which STL container stores data in key-value pairs?",
      options: ["Vector", "Stack", "Map", "Queue"],
      answer: "C",
      explanation: "A map links each unique key to a value, for example a roll number to a name.",
    },
    // Q50
    {
      question: "A class derived directly from a single base class demonstrates:",
      options: ["Multiple inheritance", "Multilevel inheritance", "Single inheritance", "Hybrid inheritance"],
      answer: "C",
      explanation: "One derived class with one base class is single inheritance. Multiple inheritance needs two or more base classes.",
    },
    // Q51
    {
      question: "In the statement printf(\"%d\", a = &y);, variable a stores:",
      options: ["Value of y", "Address of y", "Garbage value", "NULL"],
      answer: "B",
      explanation: "&y means \"the address of y\", and the assignment puts that address into a.",
    },
    // Q52
    {
      question: "Which statement is true regarding static member functions in C++?",
      options: [
        "They can access non-static members directly",
        "They belong to objects of a class",
        "They can be called without creating an object",
        "They are virtual by default",
      ],
      answer: "C",
      explanation: "A static member function belongs to the class itself, so you call it as ClassName::function(). It has no this pointer, so it cannot use non-static members directly.",
    },
    // Q53
    {
      question: "To perform Binary Search on an array, the array must be:",
      options: ["Random", "Unsorted", "Sorted", "Indexed"],
      answer: "C",
      explanation: "Each step discards half of the array by comparing with the middle item, which only works when the items are in order.",
    },
    // Q54
    {
      question: "Size of address bus in Intel 8086 microprocessor is:",
      options: ["16-bit", "18-bit", "20-bit", "24-bit"],
      answer: "C",
      explanation: "20 address lines give 2²⁰ = 1,048,576 addresses, which is 1 MB of memory.",
    },
    // Q55
    {
      question: "Number of 2:1 multiplexers required to construct one 4:1 multiplexer is:",
      options: ["2", "3", "4", "5"],
      answer: "B",
      explanation: "Two multiplexers take the four inputs in pairs, and a third selects between their outputs: 2 + 1 = 3.",
    },
    // Q56
    {
      question: "If all cells in a 4×4 Karnaugh Map contain 1, the simplified output is:",
      options: ["0", "1", "A + B", "A·B"],
      answer: "B",
      explanation: "The function is 1 for every input combination, so no variable matters and the output is simply 1.",
    },
    // Q57
    {
      question: "Overflow flag is typically detected using which logic operation?",
      options: ["AND", "OR", "XOR", "NAND"],
      answer: "C",
      explanation: "The carry into the sign bit is XORed with the carry out of it. If they differ, the signed result did not fit.",
    },
    // Q58
    {
      question: "Which I/O technique uses an 8-bit address bus?",
      options: ["Programmed I/O", "Memory-mapped I/O"],
      answer: "A",
      explanation: "The book means port-based I/O, where the 8085's IN and OUT instructions use an 8-bit port address. Memory-mapped I/O uses 16-bit addresses.",
    },
    // Q59
    {
      question: "During ADD and SUB instructions, condition flags are:",
      options: ["Not affected", "Reset", "Updated based on result", "Disabled"],
      answer: "C",
      explanation: "The flags record facts about the result, such as whether it was zero, negative or produced a carry.",
    },
    // Q60
    {
      question: "Space complexity of Best-First Search is:",
      options: ["O(1)", "O(bd)", "O(b^d)", "O(d)"],
      answer: "C",
      explanation: "It keeps all generated nodes in memory. With b branches at each of d levels, that can reach about b^d nodes.",
    },
    // Q61
    {
      question: "Two primary types of parsing are:",
      options: ["Lexical and Syntax", "Top-down and Bottom-up", "Static and Dynamic", "Recursive and Iterative"],
      answer: "B",
      explanation: "Top-down parsing builds the parse tree from the root, and bottom-up parsing builds it from the leaves.",
    },
    // Q62
    {
      question: "Which is not a main branch of Theory of Computation?",
      options: ["Automata Theory", "Computability Theory", "Complexity Theory", "Computational Theory"],
      answer: "D",
      explanation: "The three main branches are automata, computability and complexity. \"Computational theory\" is just another name for the whole field.",
    },
    // Q63
    {
      question: "Language L = {aⁿbⁿ | n ≥ 0} generates:",
      options: ["Any number of a's and b's", "Equal number of a's followed by b's", "Only a's", "Only b's"],
      answer: "B",
      explanation: "n is the same for both letters and all the a's come first, as in ab, aabb and aaabbb. With n = 0 you get the empty string.",
    },
    // Q64
    {
      question: "Algorithm that updates weights using one training sample at a time is:",
      options: ["Gradient Descent", "Backpropagation", "Stochastic Gradient Descent", "Batch Learning"],
      answer: "C",
      explanation: "SGD updates after every sample, so it learns quickly but less smoothly. Backpropagation computes the gradients; it is not the update rule.",
    },
    // Q65
    {
      question: "PUFF Expert System is used for:",
      options: ["Heart disease diagnosis", "Lung disease diagnosis", "Weather prediction", "Power system control"],
      answer: "B",
      explanation: "PUFF interprets the results of breathing (pulmonary function) tests to help diagnose lung disease.",
    },
    // Q66
    {
      question: "Fuzzy Logic systems typically produce:",
      options: ["Binary outputs only", "Single crisp output", "Multiple outputs with fuzzy truth values", "Boolean outputs"],
      answer: "C",
      explanation: "Fuzzy rules give degrees of truth between 0 and 1, and several can be partly true at once. A separate defuzzifier is needed to get a crisp value.",
    },
    // Q67
    {
      question: "Inferential knowledge representation is mainly based on:",
      options: ["Frames", "Semantic networks", "Logical inference rules", "Procedural steps"],
      answer: "C",
      explanation: "It represents knowledge as formal logic, so new facts can be worked out from known ones using inference rules.",
    },
    // Q68
    {
      question: "FET is a:",
      options: ["Current-controlled device", "Voltage-controlled device"],
      answer: "B",
      explanation: "The voltage at the gate controls the current from drain to source, while the gate itself draws almost no current.",
    },
    // Q69
    {
      question: "Relationship between α and β of a transistor is:",
      options: ["β = α / (1 − α)", "α = β / (1 − β)", "α = β + 1", "β = α + 1"],
      answer: "A",
      explanation: "It follows from IE = IC + IB. For example, α = 0.98 gives β = 0.98/0.02 = 49. The reverse form is α = β/(1 + β), so option (b) has the wrong sign.",
    },
    // Q70
    {
      question: "Phase angle between voltage and current at resonance in RLC circuit is:",
      options: ["90°", "45°", "0°", "180°"],
      answer: "C",
      explanation: "The inductive and capacitive reactances cancel, leaving only resistance, so voltage and current are in phase.",
    },
    // Q71
    {
      question: "Three 3 Ω resistors in delta converted to star give star resistance of:",
      options: ["0.5 Ω", "1 Ω", "3 Ω", "9 Ω"],
      answer: "B",
      explanation: "Each star resistor = (3 × 3)/(3 + 3 + 3) = 9/9 = 1 Ω.",
    },
    // Q72
    {
      question: "Oscillator used to generate square wave is:",
      options: ["LC oscillator", "RC oscillator", "Wien bridge oscillator", "Multivibrator"],
      answer: "D",
      explanation: "A multivibrator flips between two voltage levels, which gives a square wave. The others are sine wave oscillators.",
    },
    // Q73
    {
      question: "Real-time system with no strict deadline constraints is:",
      options: ["Hard real-time", "Soft real-time", "Firm real-time", "Embedded real-time"],
      answer: "B",
      explanation: "A soft real-time system still works when a deadline is missed, only with lower quality, as in video calls.",
    },
    // Q74
    {
      question: "Circular queue is full when:",
      options: ["rear = front", "(rear + 1) % size = front", "rear = size − 1", "front = 0"],
      answer: "B",
      explanation: "The next position after rear is already taken by front, so there is no room for a new item. rear = size − 1 is the test for a simple linear queue.",
    },
    // Q75
    {
      question: "UML diagram used to convert use-case into behavior is:",
      options: ["Class diagram", "Sequence diagram", "ER diagram", "Component diagram"],
      answer: "B",
      explanation: "It shows step by step how objects exchange messages to carry out the use case.",
    },
    // Q76
    {
      question: "Testing individual software modules is called:",
      options: ["System testing", "Integration testing", "Unit testing", "Acceptance testing"],
      answer: "C",
      explanation: "Unit tests check each module alone. Integration, system and acceptance testing follow as the parts are put together.",
    },
    // Q77
    {
      question: "Entity with highest control over system resources is:",
      options: ["Thread", "Task", "System", "Process"],
      answer: "D",
      explanation: "The operating system gives resources such as memory and open files to a process. Threads only share the resources of the process they belong to.",
    },
    // Q78
    {
      question: "In CISC architecture, instructions are stored in:",
      options: ["Register", "Memory", "Cache", "CMOS"],
      answer: "B",
      explanation: "Programs are held in main memory, and the CPU fetches the instructions from there. Cache only keeps temporary copies.",
    },
    // Q79
    {
      question: "Full form of PERT is:",
      options: [
        "Program Evaluation and Review Technique",
        "Project Evaluation and Review Tool",
        "Process Evaluation Review Technique",
        "Project Execution Review Technique",
      ],
      answer: "A",
      explanation: "PERT is a network method for planning projects whose activity times are uncertain. It uses three time estimates for each activity.",
    },
    // Q80
    {
      question: "Bar chart is best suited for:",
      options: ["Large complex projects", "Small projects", "Research projects", "Strategic planning"],
      answer: "B",
      explanation: "With only a few activities, a bar chart is simple and clear. In large projects, it does not show how activities depend on each other.",
    },
    // Q81
    {
      question: "Log record ⟨Ti, X, V1, V2⟩ represents:",
      options: ["Commit operation", "Old and new values of data item", "Transaction abort", "Lock information"],
      answer: "B",
      explanation: "It says that transaction Ti changed X from V1 (old) to V2 (new). V1 is used to undo the change and V2 to redo it.",
    },
    // Q82
    {
      question: "RGB pixel value range (8-bit) is:",
      options: ["0–4", "0–127", "0–255", "0–1023"],
      answer: "C",
      explanation: "8 bits can store 2⁸ = 256 values, from 0 to 255, for each of red, green and blue.",
    },
    // Q83
    {
      question: "Matrix used for 3D transformations is:",
      options: ["3×3", "4×4", "5×5", "2×2"],
      answer: "B",
      explanation: "Homogeneous coordinates add one extra row and column, so translation, rotation and scaling can all be done with a single 4×4 matrix.",
    },
    // Q84
    {
      question: "Warshall algorithm is used to find:",
      options: ["Shortest path", "Transitive closure", "Minimum spanning tree", "Maximum flow"],
      answer: "B",
      explanation: "It shows, for every pair of vertices, whether a path exists between them. Floyd's version finds the shortest path lengths.",
    },
    // Q85 is left out: the book has no options for it (its key says 13).
    // Q86
    {
      question: "Nepal Engineering Council (NEC) is a:",
      options: ["Private body", "NGO", "Autonomous statutory body", "Government ministry"],
      answer: "C",
      explanation: "It was set up by law, under the NEC Act 2055, and runs its own affairs.",
    },
    // Q87
    {
      question: "Depreciation of asset worth 20,000 at 20% is:",
      options: ["2,000", "3,000", "4,000", "5,000"],
      answer: "C",
      explanation: "20% of 20,000 = 0.20 × 20,000 = 4,000.",
    },
    // Q88
    {
      question: "Contractor is not liable for project failure due to:",
      options: ["Poor supervision", "Design error", "Natural disaster", "Delay"],
      answer: "C",
      explanation: "An earthquake or flood is beyond anyone's control, and contracts usually treat it as force majeure.",
    },
    // Q89
    {
      question: "Algorithm used to fill polygon interior pixels is:",
      options: ["Bresenham", "Scan-line", "Cohen–Sutherland", "DDA"],
      answer: "B",
      explanation: "It goes down the image row by row and fills the pixels between the polygon's edges. Bresenham and DDA draw lines, and Cohen–Sutherland clips them.",
    },
    // Q90
    {
      question: "Reflection about arbitrary plane requires:",
      options: ["Single transformation", "Composite transformation", "Scaling only", "Translation only"],
      answer: "B",
      explanation: "The plane is first moved and rotated onto a main plane, then the reflection is done, and then the earlier steps are reversed.",
    },
    // Q91
    {
      question: "Primitive transformation is:",
      options: ["Rotation", "Reflection", "Scaling", "All of the above"],
      answer: "D",
      explanation: "The book counts all three as basic transformations, each of which can be written as a single matrix.",
    },
    // Q92
    {
      question: "Types of geometric projections are:",
      options: ["1", "2 (Perspective & Parallel)", "3", "4"],
      answer: "B",
      explanation: "In parallel projection, the projection lines never meet. In perspective projection, they meet at one point, so distant objects look smaller.",
    },
    // Q93
    {
      question: "Worst-case space complexity of Greedy Best-First Search is:",
      options: ["O(d)", "O(bd)", "O(b^d)", "O(1)"],
      answer: "C",
      explanation: "In the worst case, the heuristic does not help and nearly every node is generated and kept in memory.",
    },
    // Q94
    {
      question: "First autonomous AI agent was developed at:",
      options: ["Stanford", "MIT", "Harvard", "Oxford"],
      answer: "A",
      explanation: "This is Shakey the robot, from the Stanford Research Institute, which could plan and carry out its own actions.",
    },
    // Q95
    {
      question: "Expert Systems like MYCIN originated at:",
      options: ["MIT", "Stanford University", "Carnegie Mellon", "Harvard"],
      answer: "B",
      explanation: "MYCIN was developed at Stanford in the 1970s to help identify blood infections and suggest antibiotics.",
    },
    // Q96
    {
      question: "Defuzzifier converts:",
      options: ["Crisp → Fuzzy", "Fuzzy → Crisp", "Boolean → Fuzzy", "Numeric → Symbolic"],
      answer: "B",
      explanation: "It is the last stage of a fuzzy system, turning the fuzzy result into one usable number. Crisp → Fuzzy is the fuzzifier's job.",
    },
    // Q97
    {
      question: "Example of Unsupervised Learning algorithm is:",
      options: ["Linear Regression", "SVM", "K-Means Clustering", "Naive Bayes"],
      answer: "C",
      explanation: "K-means finds groups in data that has no labels. The other three need labelled training data.",
    },
    // Q98
    {
      question: "Number of non-mirror solutions of 8-Queens problem is:",
      options: ["12", "46", "92", "8"],
      answer: "A",
      explanation: "The puzzle has 92 solutions in total. Counting rotations and reflections of the same arrangement as one leaves 12 basic solutions.",
      note: "If only mirror images are removed and rotations still count as different, the number is 92/2 = 46 (b). Answer as the book does for this question.",
    },
    // Q99
    {
      question: "Number of flip-flops in 8085 Flag Register is:",
      options: ["4", "5", "6", "8"],
      answer: "B",
      explanation: "One flip-flop is used for each flag: Sign, Zero, Auxiliary Carry, Parity and Carry.",
    },
    // Q100
    {
      question: "Non-Maskable Interrupt (NMI) in 8085 is:",
      options: ["RST 7.5", "INTR", "TRAP", "RST 5.5"],
      answer: "C",
      explanation: "TRAP has the highest priority and cannot be disabled by software. It is meant for emergencies such as a power failure.",
    },
  ],
};