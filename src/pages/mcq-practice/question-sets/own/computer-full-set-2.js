// Our own practice questions: NEC Computer Engineering (ACtE), full syllabus.
// Same format as the exam: 100 questions of 1 mark, 10 from each chapter, with at
// least one from every topic, in syllabus order (the site shuffles them).
// `topic` is the syllabus topic number (see syllabus/nec-computer.js).
export default {
  id: "own-computer-mock-set-2",
  own: true,
  group: "full",
  minutes: 120,
  passPercent: 50,
  subject: "Full syllabus",
  title: "Full Syllabus – Practice Set 2",
  description: "100 questions, 1 mark each: 10 from every chapter.",
  questions: [
    // Q1
    {
      topic: "1.1",
      question: "What current does a 2 kW, 230 V electric geyser draw?",
      options: ["About 11.5 A", "About 0.115 A", "About 4.35 A", "About 8.7 A"],
      answer: "D",
      explanation: "I = P/V = 2000/230 ≈ 8.7 A.",
    },
    // Q2
    {
      topic: "1.1",
      question: "Three 4 Ω resistors are connected in star. What is each resistor in the equivalent delta?",
      options: ["12 Ω", "8 Ω", "1.33 Ω", "4 Ω"],
      answer: "A",
      explanation: "For equal resistors, RΔ = 3 × RY = 3 × 4 = 12 Ω. Going from delta to star, you divide by 3 instead.",
    },
    // Q3
    {
      topic: "1.2",
      question: "A series RLC circuit has R = 10 Ω, and its inductive reactance at resonance is 200 Ω. What is its quality factor Q?",
      options: ["20", "2000", "0.05", "210"],
      answer: "A",
      explanation: "Q = XL/R = 200/10 = 20. A higher Q gives a sharper resonance.",
    },
    // Q4
    {
      topic: "1.2",
      question: "A capacitor is charged from zero through a resistor. After one time constant, its voltage is about what percentage of the supply voltage?",
      options: ["63.2%", "100%", "36.8%", "50%"],
      answer: "A",
      explanation: "Vc = V(1 − e⁻¹) = 0.632 V. The remaining 36.8% is across the resistor. The capacitor is almost fully charged after five time constants.",
    },
    // Q5
    {
      topic: "1.2",
      question: "A source has Vth = 16 V and Rth = 8 Ω. What current flows when the load is chosen for maximum power transfer?",
      options: ["2 A", "4 A", "0.5 A", "1 A"],
      answer: "D",
      explanation: "For maximum power, RL = Rth = 8 Ω, so I = 16/(8 + 8) = 1 A.",
    },
    // Q6
    {
      topic: "1.3",
      question: "A balanced delta-connected load has a phase current of 10 A. What is the line current?",
      options: ["30 A", "About 5.77 A", "About 17.3 A", "10 A"],
      answer: "C",
      explanation: "In a balanced delta, IL = √3 × IP = 1.732 × 10 ≈ 17.3 A. In a star connection, the two currents are equal.",
    },
    // Q7
    {
      topic: "1.4",
      question: "Which element is added to pure silicon to make it n-type?",
      options: ["Boron", "Gallium", "Phosphorus", "Aluminium"],
      answer: "C",
      explanation: "Phosphorus has five valence electrons, so each atom gives one free electron. The other three have three valence electrons and make p-type silicon.",
    },
    // Q8
    {
      topic: "1.4",
      question: "A transistor has a base current of 50 µA and a collector current of 4.95 mA. What is the emitter current?",
      options: ["4.95 mA", "4.9 mA", "5.45 mA", "5 mA"],
      answer: "D",
      explanation: "IE = IC + IB = 4.95 mA + 0.05 mA = 5 mA.",
    },
    // Q9
    {
      topic: "1.5",
      question: "Which circuit is commonly used to convert a sine wave into a square wave?",
      options: ["Low-pass filter", "Voltage follower", "Schmitt trigger", "Integrator"],
      answer: "C",
      explanation: "A Schmitt trigger switches its output fully high or low as the input crosses two threshold levels. The gap between the levels (hysteresis) protects it from noise.",
    },
    // Q10
    {
      topic: "1.6",
      question: "An op-amp has a differential gain of 1000 and a common-mode gain of 0.1. What is its CMRR?",
      options: ["80 dB", "40 dB", "100 dB", "60 dB"],
      answer: "A",
      explanation: "CMRR = Ad/Ac = 1000/0.1 = 10⁴, and 20 log₁₀(10⁴) = 80 dB.",
    },
    // Q11
    {
      topic: "2.1",
      question: "What is the octal number 75 in binary?",
      options: ["1001011", "110101", "111110", "111101"],
      answer: "D",
      explanation: "Change each octal digit into three bits: 7 = 111 and 5 = 101, giving 111101. The value 1001011 is decimal 75.",
    },
    // Q12
    {
      topic: "2.1",
      question: "By De Morgan's theorem, (A + B)' is equal to:",
      options: ["(AB)'", "A'B'", "AB", "A' + B'"],
      answer: "B",
      explanation: "The complement of a sum is the product of the complements. The other form is (AB)' = A' + B'.",
    },
    // Q13
    {
      topic: "2.1",
      question: "What is the minimum number of 2-input NAND gates needed to build a 2-input XOR gate?",
      options: ["2", "4", "3", "5"],
      answer: "B",
      explanation: "The first gate makes (AB)', two more combine it with A and with B, and the fourth joins the results.",
    },
    // Q14
    {
      topic: "2.2",
      question: "In a half subtractor that finds A − B, what is the expression for the borrow output?",
      options: ["AB'", "A'B", "AB", "A ⊕ B"],
      answer: "B",
      explanation: "A borrow is needed only when A = 0 and B = 1. The difference output is A ⊕ B.",
    },
    // Q15
    {
      topic: "2.2",
      question: "What is the range of an 8-bit signed number in 2's complement form?",
      options: ["0 to 255", "−128 to +128", "−127 to +127", "−128 to +127"],
      answer: "D",
      explanation: "The range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1. There is only one zero, which leaves room for one extra negative number.",
    },
    // Q16
    {
      topic: "2.3",
      question: "How many different states does a 3-bit Johnson (twisted ring) counter have?",
      options: ["5", "6", "3", "8"],
      answer: "B",
      explanation: "An n-bit Johnson counter has 2n states, so 3 bits give 6. An ordinary ring counter of 3 bits has only 3.",
    },
    // Q17
    {
      topic: "2.3",
      question: "How is a JK flip-flop connected to work as a D flip-flop?",
      options: ["J = K = 1", "J = D' and K = D", "J = D and K = D'", "J = K = D"],
      answer: "C",
      explanation: "When D = 1, J sets the output, and when D = 0, K resets it. Joining J and K together makes a T flip-flop instead.",
    },
    // Q18
    {
      topic: "2.4",
      question: "What is the effect of the 8085 instruction XRA A?",
      options: ["It complements the accumulator", "It leaves the accumulator unchanged", "It sets the accumulator to FFH", "It clears the accumulator and sets the zero flag"],
      answer: "D",
      explanation: "Any number XORed with itself gives 0. This is a common one-byte way to clear A, and it also clears the carry flag.",
    },
    // Q19
    {
      topic: "2.5",
      question: "A UART sends 9600 bits per second using 1 start bit, 8 data bits, no parity and 1 stop bit. How many characters can it send per second?",
      options: ["9600", "800", "1200", "960"],
      answer: "D",
      explanation: "Each character takes 1 + 8 + 1 = 10 bits, so 9600/10 = 960 characters per second.",
    },
    // Q20
    {
      topic: "2.6",
      question: "How many interrupt request inputs does a single 8259 programmable interrupt controller have?",
      options: ["4", "16", "8", "64"],
      answer: "C",
      explanation: "One 8259 handles 8 requests, IR0 to IR7. With slave chips connected to a master, up to 64 can be handled.",
    },
    // Q21
    {
      topic: "3.1",
      question: "How many times does the body of this C loop run?\nfor (i = 1; i <= 10; i += 3)",
      options: ["10", "4", "3", "5"],
      answer: "B",
      explanation: "i takes the values 1, 4, 7 and 10. The next value, 13, fails the condition.",
    },
    // Q22
    {
      topic: "3.1",
      question: "For char s[] = \"NEPAL\"; in C, what are strlen(s) and sizeof(s)?",
      options: ["6 and 6", "6 and 5", "5 and 6", "5 and 5"],
      answer: "C",
      explanation: "strlen counts the 5 letters only. sizeof includes the null character '\\0' stored at the end.",
    },
    // Q23
    {
      topic: "3.1",
      question: "What does printf(\"%d\", 6 & 3 | 8); print in C?",
      options: ["11", "1", "8", "10"],
      answer: "D",
      explanation: "& is done before |. 6 & 3 = 110 & 011 = 010 = 2, and 2 | 8 = 0010 | 1000 = 1010 = 10.",
    },
    // Q24
    {
      topic: "3.2",
      question: "For a binary file opened in C, what does ftell(fp) return right after fseek(fp, 0, SEEK_END)?",
      options: ["The size of the file in bytes", "Zero", "EOF", "The number of lines in the file"],
      answer: "A",
      explanation: "The file position is now at the end, and ftell gives its distance in bytes from the start.",
    },
    // Q25
    {
      topic: "3.3",
      question: "A C++ function is declared as int add(int a, int b = 2, int c = 3); and returns a + b + c. What does add(5) return?",
      options: ["7", "5", "A compile error", "10"],
      answer: "D",
      explanation: "The missing arguments take their default values, so the result is 5 + 2 + 3 = 10.",
    },
    // Q26
    {
      topic: "3.3",
      question: "Memory is allocated with int *p = new int[10];. How should it be released?",
      options: ["delete[] p;", "delete p[10];", "free(p);", "delete p;"],
      answer: "A",
      explanation: "new[] must be matched with delete[]. Using plain delete or free here gives undefined behaviour.",
    },
    // Q27
    {
      topic: "3.4",
      question: "When an object of a derived class is destroyed in C++, in what order do the destructors run?",
      options: ["Only the base class destructor runs", "Base class first, then derived class", "Derived class first, then base class", "Only the derived class destructor runs"],
      answer: "C",
      explanation: "Destructors run in the opposite order to constructors, so the derived part is cleaned up while the base part still exists.",
    },
    // Q28
    {
      topic: "3.4",
      question: "A binary operator is overloaded as a member function in C++. How many explicit arguments does it take?",
      options: ["Two", "Three", "One", "None"],
      answer: "C",
      explanation: "The left operand is the object itself, reached through this, so only the right operand is passed. A friend function would take two.",
    },
    // Q29
    {
      topic: "3.5",
      question: "What does this C++ statement print?\ncout << fixed << setprecision(2) << 3.14159;",
      options: ["3.14159", "3.1", "3.14", "3.142"],
      answer: "C",
      explanation: "With fixed, setprecision(2) means two digits after the decimal point. Without fixed, it would mean two significant digits, giving 3.1.",
    },
    // Q30
    {
      topic: "3.6",
      question: "Inside a catch block, which C++ statement passes the same exception on to an outer handler?",
      options: ["rethrow;", "return;", "catch;", "throw;"],
      answer: "D",
      explanation: "throw with no operand rethrows the exception that is being handled, unchanged.",
    },
    // Q31
    {
      topic: "4.1",
      question: "What is the main advantage of a microprogrammed control unit over a hardwired one?",
      options: ["It works without a clock", "It is faster", "It needs no memory", "It is easier to change or extend"],
      answer: "D",
      explanation: "The control signals are stored as microinstructions in control memory, so they can be changed without redesigning the circuit. A hardwired unit is faster but harder to modify.",
    },
    // Q32
    {
      topic: "4.1",
      question: "Zero-address instructions such as ADD take their operands from:",
      options: ["The top of a stack", "The accumulator only", "The program counter", "Two memory addresses in the instruction"],
      answer: "A",
      explanation: "The instruction names no operands. It takes the top two items off the stack and pushes back the result.",
    },
    // Q33
    {
      topic: "4.1",
      question: "80% of a program's running time is made 4 times faster, and the rest is unchanged. What is the overall speedup?",
      options: ["2.5", "3.2", "4", "5"],
      answer: "A",
      explanation: "By Amdahl's law: 1/(0.2 + 0.8/4) = 1/0.4 = 2.5. The unchanged 20% limits the gain.",
    },
    // Q34
    {
      topic: "4.2",
      question: "How many 4K × 4 memory chips are needed to build a 16K × 8 memory?",
      options: ["4", "2", "16", "8"],
      answer: "D",
      explanation: "You need 16K/4K = 4 rows for the addresses and 8/4 = 2 chips per row for the word size: 4 × 2 = 8.",
    },
    // Q35
    {
      topic: "4.2",
      question: "What is the exponent bias in the IEEE 754 single-precision format?",
      options: ["127", "1023", "128", "255"],
      answer: "A",
      explanation: "The stored 8-bit exponent equals the true exponent plus 127. The bias of 1023 belongs to double precision.",
    },
    // Q36
    {
      topic: "4.3",
      question: "A crossbar switch connects 8 processors to 16 memory modules. How many crosspoints does it have?",
      options: ["256", "24", "128", "64"],
      answer: "C",
      explanation: "There is one switch for each processor-memory pair: 8 × 16 = 128. This high cost is the main drawback of a crossbar.",
    },
    // Q37
    {
      topic: "4.4",
      question: "An embedded product has an NRE cost of Rs. 2,000,000 and a unit cost of Rs. 100. What is the total cost per unit if 10,000 units are made?",
      options: ["Rs. 200", "Rs. 400", "Rs. 100", "Rs. 300"],
      answer: "D",
      explanation: "The one-time NRE (design) cost is shared: 2,000,000/10,000 = Rs. 200 per unit. Adding the Rs. 100 unit cost gives Rs. 300.",
    },
    // Q38
    {
      topic: "4.5",
      question: "In rate-monotonic scheduling, which task gets the highest priority?",
      options: ["The task with the shortest period", "The task with the longest execution time", "The task with the longest period", "The task that arrived first"],
      answer: "A",
      explanation: "Tasks that repeat more often get higher fixed priority. Earliest deadline first is a different method, where priorities change while running.",
    },
    // Q39
    {
      topic: "4.5",
      question: "What is the main effect of adding the integral term in a PID controller?",
      options: ["It amplifies only high-frequency noise", "It removes the steady-state error", "It makes the system open-loop", "It removes all overshoot"],
      answer: "B",
      explanation: "The integral adds up any remaining error over time and keeps correcting until the error is zero. Too much of it can increase overshoot.",
    },
    // Q40
    {
      topic: "4.6",
      question: "What hardware does this VHDL code describe, inside a process sensitive to clk?\nif rising_edge(clk) then q <= d; end if;",
      options: ["A D flip-flop", "A multiplexer", "A tri-state buffer", "A level-sensitive latch"],
      answer: "A",
      explanation: "q copies d only at the rising clock edge and holds its value otherwise. A latch would follow d for as long as the clock is high.",
    },
    // Q41
    {
      topic: "5.1",
      question: "A noisy channel has a bandwidth of 3000 Hz and a signal-to-noise ratio of 1023. What is its maximum data rate by Shannon's formula?",
      options: ["30 kbps", "300 kbps", "60 kbps", "3 kbps"],
      answer: "A",
      explanation: "C = B log₂(1 + S/N) = 3000 × log₂(1024) = 3000 × 10 = 30,000 bps.",
    },
    // Q42
    {
      topic: "5.1",
      question: "What are the data units of the transport, network and data link layers, in that order?",
      options: ["Segment, packet, frame", "Segment, frame, packet", "Frame, packet, segment", "Packet, segment, frame"],
      answer: "A",
      explanation: "Each layer adds its own header as data moves down: a segment goes inside a packet, and the packet goes inside a frame.",
    },
    // Q43
    {
      topic: "5.2",
      question: "How many parity bits does a single-error-correcting Hamming code need for 8 data bits?",
      options: ["5", "3", "4", "8"],
      answer: "C",
      explanation: "You need 2ʳ ≥ m + r + 1. With r = 3, 8 is less than 12, but with r = 4, 16 ≥ 13.",
    },
    // Q44
    {
      topic: "5.2",
      question: "Go-Back-N ARQ uses 3-bit sequence numbers. What is the largest sender window size?",
      options: ["8", "7", "4", "3"],
      answer: "B",
      explanation: "The limit is 2ᵐ − 1 = 7. With 8, the receiver could not tell new frames from resent ones. Selective Repeat allows only 4.",
    },
    // Q45
    {
      topic: "5.3",
      question: "Which algorithm does OSPF use to find the best routes?",
      options: ["The Bellman-Ford algorithm", "Dijkstra's shortest path algorithm", "Kruskal's algorithm", "Flooding only"],
      answer: "B",
      explanation: "Each OSPF router builds a map of its area from link state messages and then runs Dijkstra's algorithm on it. RIP uses Bellman-Ford.",
    },
    // Q46
    {
      topic: "5.3",
      question: "The network 172.16.0.0/16 is divided into /20 subnets. How many subnets are there?",
      options: ["20", "4096", "16", "4"],
      answer: "C",
      explanation: "20 − 16 = 4 bits are borrowed, which gives 2⁴ = 16 subnets. The value 4096 is the number of addresses in each subnet.",
    },
    // Q47
    {
      topic: "5.4",
      question: "TCP slow start begins with a congestion window of 1 segment. With no losses and each segment acknowledged, what is the window after 4 round trips?",
      options: ["8 segments", "5 segments", "16 segments", "4 segments"],
      answer: "C",
      explanation: "The window doubles every round trip: 1, 2, 4, 8, 16. After it reaches the threshold, it grows by only one segment per round trip.",
    },
    // Q48
    {
      topic: "5.5",
      question: "Which UDP port does an SNMP agent normally listen on for requests?",
      options: ["110", "25", "53", "161"],
      answer: "D",
      explanation: "SNMP managers query agents on port 161, and traps go to port 162. Port 25 is SMTP, 53 is DNS and 110 is POP3.",
    },
    // Q49
    {
      topic: "5.6",
      question: "Asha wants to send Bikash a secret message using public key encryption. Which key should she encrypt it with?",
      options: ["Bikash's public key", "Bikash's private key", "Her own private key", "Her own public key"],
      answer: "A",
      explanation: "Only Bikash's private key can decrypt it, so only he can read it. Using her own private key would create a signature, not secrecy.",
    },
    // Q50
    {
      topic: "5.6",
      question: "Which IPsec protocol encrypts the packet's data?",
      options: ["AH (Authentication Header)", "ESP (Encapsulating Security Payload)", "IKE (Internet Key Exchange)", "ICMP"],
      answer: "B",
      explanation: "ESP gives confidentiality and can also authenticate. AH only authenticates, and IKE sets up the keys.",
    },
    // Q51
    {
      topic: "6.1",
      question: "What is the smallest number of states in a DFA that accepts binary strings whose length is a multiple of 3?",
      options: ["2", "4", "3", "1"],
      answer: "C",
      explanation: "The states remember the length modulo 3: remainder 0 (accepting), 1 and 2.",
    },
    // Q52
    {
      topic: "6.1",
      question: "In a Moore machine, the output depends on:",
      options: ["The present input only", "The previous output only", "Both the present state and the present input", "The present state only"],
      answer: "D",
      explanation: "In a Mealy machine, the output depends on both the state and the input, so it often needs fewer states.",
    },
    // Q53
    {
      topic: "6.2",
      question: "A grammar is in Chomsky Normal Form. How many steps does it take to derive a string of length 5?",
      options: ["9", "10", "8", "5"],
      answer: "A",
      explanation: "A string of length n takes 2n − 1 steps: n − 1 to create the non-terminals and n to turn them into terminals. For n = 5, this is 9.",
    },
    // Q54
    {
      topic: "6.2",
      question: "Context-free languages are NOT closed under which operation?",
      options: ["Intersection", "Union", "Kleene star", "Concatenation"],
      answer: "A",
      explanation: "For example, {aⁿbⁿcᵐ} and {aᵐbⁿcⁿ} are both context-free, but their intersection {aⁿbⁿcⁿ} is not.",
    },
    // Q55
    {
      topic: "6.3",
      question: "Compared with a single-tape Turing machine, a multi-tape Turing machine:",
      options: ["Accepts more languages", "Accepts fewer languages", "Accepts the same languages but can be faster", "Can solve the halting problem"],
      answer: "C",
      explanation: "A single tape can simulate many tapes, with some extra steps. Extra tapes improve speed, not power.",
    },
    // Q56
    {
      topic: "6.4",
      question: "How does a vector (random-scan) display draw a line?",
      options: ["By switching liquid crystals row by row", "By copying the line from a printed image", "By lighting pixels one row at a time over the whole screen", "By moving the beam directly along the line"],
      answer: "D",
      explanation: "The beam goes only where there is something to draw, so lines are smooth. A raster display scans every row and can show jagged edges.",
    },
    // Q57
    {
      topic: "6.5",
      question: "What is the correct order of steps to scale an object about a fixed point other than the origin?",
      options: ["Scale, translate the point to the origin, translate back", "Translate the point to the origin, translate back, scale", "Scale only", "Translate the point to the origin, scale, translate back"],
      answer: "D",
      explanation: "Scaling is always done about the origin, so the fixed point is moved there first and returned afterwards.",
    },
    // Q58
    {
      topic: "6.5",
      question: "A window covers x = 2 to 12 and its viewport covers x = 100 to 200. Where does the window point x = 7 appear in the viewport?",
      options: ["150", "170", "70", "135"],
      answer: "A",
      explanation: "It keeps its relative position: (7 − 2)/(12 − 2) = 0.5, so xv = 100 + 0.5 × 100 = 150.",
    },
    // Q59
    {
      topic: "6.5",
      question: "The point (1, 3) is sheared in the x-direction with a shear factor of 2. What is the new point?",
      options: ["(3, 3)", "(1, 5)", "(7, 3)", "(2, 6)"],
      answer: "C",
      explanation: "x' = x + shx × y = 1 + 2 × 3 = 7, and y does not change.",
    },
    // Q60
    {
      topic: "6.6",
      question: "The point (6, 4, 8) is projected in perspective onto the plane z = 2, with the centre of projection at the origin. What are its projected x and y?",
      options: ["(6, 4)", "(3, 2)", "(24, 16)", "(1.5, 1)"],
      answer: "D",
      explanation: "By similar triangles, multiply by d/z = 2/8: x = 6/4 = 1.5 and y = 4/4 = 1.",
    },
    // Q61
    {
      topic: "7.1",
      question: "What is the postfix form of (A + B) * C − D?",
      options: ["A B C * + D −", "A B C + * D −", "A B + C D − *", "A B + C * D −"],
      answer: "D",
      explanation: "A + B is done first (A B +), then multiplied by C (A B + C *), and finally D is subtracted.",
    },
    // Q62
    {
      topic: "7.1",
      question: "The keys 10, 20 and 30 are inserted in that order into an empty AVL tree. Which key is at the root?",
      options: ["30", "20", "10", "There is no root until a fourth key is added"],
      answer: "B",
      explanation: "The three keys form a right-leaning chain, which is unbalanced. A single left rotation makes 20 the root, with 10 and 30 as its children.",
    },
    // Q63
    {
      topic: "7.2",
      question: "Which of these sorting algorithms has a worst-case time of O(n log n)?",
      options: ["Heap sort", "Quick sort", "Bubble sort", "Insertion sort"],
      answer: "A",
      explanation: "Heap sort is O(n log n) in every case. Quick sort is O(n log n) on average but can reach O(n²) in the worst case.",
    },
    // Q64
    {
      topic: "7.2",
      question: "How many edges does a spanning tree of a connected graph with 10 vertices have?",
      options: ["45", "20", "9", "10"],
      answer: "C",
      explanation: "A spanning tree of n vertices always has n − 1 edges. A complete graph of 10 vertices has 45.",
    },
    // Q65
    {
      topic: "7.3",
      question: "A relation R(A, B, C, D) has the functional dependencies A → B, B → C and C → D. What is its candidate key?",
      options: ["CD", "AB", "A", "B"],
      answer: "C",
      explanation: "A⁺ = {A, B, C, D}, so A alone determines everything. AB also does, but it is not minimal.",
    },
    // Q66
    {
      topic: "7.3",
      question: "Which relational algebra operation picks certain columns of a table?",
      options: ["Selection (σ)", "Union (∪)", "Projection (π)", "Cartesian product (×)"],
      answer: "C",
      explanation: "Projection keeps the named columns, like the list after SELECT in SQL. Selection picks rows, like the WHERE clause.",
    },
    // Q67
    {
      topic: "7.4",
      question: "The precedence graph of a schedule contains a cycle. The schedule is:",
      options: ["Always free of deadlock", "Conflict serializable", "Not conflict serializable", "A serial schedule"],
      answer: "C",
      explanation: "A cycle means each transaction would have to come before the other, so no equivalent serial order exists.",
    },
    // Q68
    {
      topic: "7.5",
      question: "Two processes arrive at time 0: P1 (burst 5 ms) and then P2 (burst 3 ms). With round robin and a 2 ms time quantum, when does P2 finish?",
      options: ["5 ms", "7 ms", "8 ms", "6 ms"],
      answer: "B",
      explanation: "The order is P1 (0–2), P2 (2–4), P1 (4–6), P2 (6–7) and P1 (7–8). P2 finishes at 7 ms and P1 at 8 ms.",
    },
    // Q69
    {
      topic: "7.6",
      question: "A TLB lookup takes 10 ns, a memory access takes 100 ns and the TLB hit ratio is 80%. With a one-level page table in memory, what is the effective access time?",
      options: ["120 ns", "210 ns", "130 ns", "110 ns"],
      answer: "C",
      explanation: "A hit takes 10 + 100 = 110 ns and a miss takes 10 + 100 + 100 = 210 ns. So 0.8 × 110 + 0.2 × 210 = 130 ns.",
    },
    // Q70
    {
      topic: "7.6",
      question: "With a page size of 4 KB, the logical address 8200 is in which page and at what offset (counting pages from 0)?",
      options: ["Page 1, offset 4104", "Page 2, offset 200", "Page 8, offset 200", "Page 2, offset 8"],
      answer: "D",
      explanation: "4 KB is 4096 bytes. 8200 ÷ 4096 = 2 with a remainder of 8.",
    },
    // Q71
    {
      topic: "8.1",
      question: "In the V-model, acceptance testing is planned from which development phase?",
      options: ["Coding", "Requirements analysis", "Architectural design", "Detailed (module) design"],
      answer: "B",
      explanation: "Acceptance testing checks the software against what the user asked for. Unit testing matches detailed design, and integration testing matches architectural design.",
    },
    // Q72
    {
      topic: "8.1",
      question: "\"The system should be user-friendly.\" What is the main problem with this requirement?",
      options: ["It describes the hardware", "It cannot be tested objectively", "It is a functional requirement", "It is too detailed"],
      answer: "B",
      explanation: "Nobody can prove it is met. A better version is: \"A new user can complete a booking in 5 minutes without help.\"",
    },
    // Q73
    {
      topic: "8.2",
      question: "A compiler passes its output from one stage to the next: scanner, parser, optimizer, code generator. Which architectural style is this?",
      options: ["Broadcast (event-based)", "Pipe and filter", "Peer-to-peer", "Client-server"],
      answer: "B",
      explanation: "Each stage is a filter that changes its input and passes the result along a pipe to the next stage.",
    },
    // Q74
    {
      topic: "8.3",
      question: "A field accepts whole numbers from 1 to 100. Which test values does boundary value analysis suggest?",
      options: ["50, 51, 52, 53", "1, 2, 3, 4", "0, 1, 100, 101", "25, 50, 75, 90"],
      answer: "C",
      explanation: "Mistakes often happen at the edges, for example writing < in place of <=. So you test just inside and just outside each limit.",
    },
    // Q75
    {
      topic: "8.3",
      question: "What is maturity level 3 of CMMI called?",
      options: ["Managed", "Defined", "Quantitatively Managed", "Optimizing"],
      answer: "B",
      explanation: "The five levels are Initial, Managed, Defined, Quantitatively Managed and Optimizing. At level 3, the whole organisation follows a standard process.",
    },
    // Q76
    {
      topic: "8.3",
      question: "Testing finds 30 defects in a program of 15,000 lines of code. What is the defect density?",
      options: ["0.5 defects per KLOC", "15 defects per KLOC", "45 defects per KLOC", "2 defects per KLOC"],
      answer: "D",
      explanation: "Defect density = defects/size = 30/15 KLOC = 2 per thousand lines.",
    },
    // Q77
    {
      topic: "8.4",
      question: "In a use case diagram, what does the <<extend>> relationship show?",
      options: ["An actor inheriting from another actor", "Behaviour that the base use case always includes", "The order in which use cases run", "Optional behaviour added to a base use case under some condition"],
      answer: "D",
      explanation: "For example, \"Apply discount\" may extend \"Pay bill\". Behaviour that is always needed is shown with <<include>>.",
    },
    // Q78
    {
      topic: "8.5",
      question: "Object A can use object B because B was passed as an argument to one of A's methods. What kind of visibility is this?",
      options: ["Local visibility", "Attribute visibility", "Parameter visibility", "Global visibility"],
      answer: "C",
      explanation: "It lasts only while that method runs. If B were stored in a field of A, it would be attribute visibility, which lasts longer.",
    },
    // Q79
    {
      topic: "8.5",
      question: "In which design pattern does an object automatically notify others when its state changes?",
      options: ["Observer", "Factory Method", "Adapter", "Singleton"],
      answer: "A",
      explanation: "Interested objects subscribe and are told about each change, for example when several charts update after one data change.",
    },
    // Q80
    {
      topic: "8.6",
      question: "A design class diagram shows the attribute − balance : double. How is it written in C++ code?",
      options: ["As a protected data member", "As a private data member", "As a static member function", "As a public data member"],
      answer: "B",
      explanation: "In UML, − means private, + means public and # means protected.",
    },
    // Q81
    {
      topic: "9.1",
      question: "In the PEAS description of a self-driving taxi, the steering wheel is a(n):",
      options: ["Part of the environment", "Actuator", "Sensor", "Performance measure"],
      answer: "B",
      explanation: "Actuators are what the agent acts with, such as the steering, brakes and horn. Cameras and GPS are sensors.",
    },
    // Q82
    {
      topic: "9.1",
      question: "How is the environment of the card game poker best described?",
      options: ["Fully observable, stochastic and single-agent", "Partially observable, stochastic and multi-agent", "Partially observable, deterministic and single-agent", "Fully observable, deterministic and single-agent"],
      answer: "B",
      explanation: "You cannot see the other players' cards, the cards are dealt at random, and there are several competing players.",
    },
    // Q83
    {
      topic: "9.2",
      question: "A search tree has a branching factor of 3. How many nodes are there in total from the root down to depth 2, counting the root as depth 0?",
      options: ["27", "13", "9", "6"],
      answer: "B",
      explanation: "Add up the levels: 1 + 3 + 9 = 13.",
    },
    // Q84
    {
      topic: "9.2",
      question: "What is a common weakness of simple hill climbing?",
      options: ["It can get stuck at a local maximum", "It works only on trees", "It always explores every state", "It needs exponential memory"],
      answer: "A",
      explanation: "It moves only to better neighbours, so it stops at any peak even if a higher one exists. Random restarts and simulated annealing help.",
    },
    // Q85
    {
      topic: "9.3",
      question: "Which formula correctly expresses \"Every student is hardworking\"?",
      options: ["∀x (Student(x) ∧ Hardworking(x))", "∃x (Student(x) ∧ Hardworking(x))", "∃x (Student(x) → Hardworking(x))", "∀x (Student(x) → Hardworking(x))"],
      answer: "D",
      explanation: "The formula ∀x with ∧ would say that everything in the world is a hardworking student. As a rule, ∀ goes with → and ∃ goes with ∧.",
    },
    // Q86
    {
      topic: "9.3",
      question: "How many independent probability values are needed for the full joint distribution of 5 Boolean variables?",
      options: ["10", "31", "32", "25"],
      answer: "B",
      explanation: "There are 2⁵ = 32 entries, but they must add up to 1, so 31 are independent. A Bayesian network usually needs far fewer.",
    },
    // Q87
    {
      topic: "9.4",
      question: "Which of these steps of natural language processing comes first?",
      options: ["Discourse integration", "Lexical analysis", "Pragmatic analysis", "Semantic analysis"],
      answer: "B",
      explanation: "The text is first split into words. The usual order is lexical, syntactic, semantic, discourse and pragmatic analysis.",
    },
    // Q88
    {
      topic: "9.5",
      question: "A decision tree node has 8 positive and 8 negative examples. What is its entropy?",
      options: ["1", "0", "2", "0.5"],
      answer: "A",
      explanation: "Entropy = −0.5 log₂ 0.5 − 0.5 log₂ 0.5 = 1, the highest value for two classes. A node with only one class has entropy 0.",
    },
    // Q89
    {
      topic: "9.6",
      question: "What is the output of the sigmoid activation function for an input of 0?",
      options: ["0", "−1", "0.5", "1"],
      answer: "C",
      explanation: "1/(1 + e⁰) = 1/2 = 0.5. The output always stays between 0 and 1.",
    },
    // Q90
    {
      topic: "9.6",
      question: "A perceptron weight is 0.4, the learning rate is 0.1, the input is 1, the target is 1 and the output is 0. What is the new weight?",
      options: ["0.5", "0.3", "0.4", "1.4"],
      answer: "A",
      explanation: "w = w + η(t − y)x = 0.4 + 0.1 × (1 − 0) × 1 = 0.5.",
    },
    // Q91
    {
      topic: "10.1",
      question: "In an engineering drawing, what do thin dashed lines usually represent?",
      options: ["Dimension lines", "Hidden edges", "Visible outlines", "Centre lines"],
      answer: "B",
      explanation: "Hidden edges are drawn with short dashes. Visible outlines are thick and continuous, and centre lines are chains of long and short dashes.",
    },
    // Q92
    {
      topic: "10.1",
      question: "A wall measures 8 cm on a drawing with a scale of 1:50. What is its actual length?",
      options: ["6.25 m", "40 m", "1.6 m", "4 m"],
      answer: "D",
      explanation: "Actual length = 8 cm × 50 = 400 cm = 4 m.",
    },
    // Q93
    {
      topic: "10.2",
      question: "A project costs Rs. 100,000 now and returns Rs. 60,000 at the end of each of the next 2 years. What is its NPV at 10%?",
      options: ["About +Rs. 4,132", "About −Rs. 4,132", "About +Rs. 20,000", "About +Rs. 9,091"],
      answer: "A",
      explanation: "60,000/1.1 + 60,000/1.21 = 54,545 + 49,587 = 104,132. Subtracting 100,000 gives +4,132, so the project is worthwhile at 10%.",
    },
    // Q94
    {
      topic: "10.2",
      question: "The internal rate of return (IRR) of a project is the interest rate at which:",
      options: ["The net present value is highest", "The payback period is zero", "The net present value is zero", "The depreciation is zero"],
      answer: "C",
      explanation: "At the IRR, the present value of the benefits equals that of the costs. A project is accepted if its IRR is at least the MARR.",
    },
    // Q95
    {
      topic: "10.2",
      question: "An asset costs Rs. 100,000 and is depreciated by the declining balance method at 20% a year. What is its book value after 2 years?",
      options: ["Rs. 64,000", "Rs. 60,000", "Rs. 80,000", "Rs. 51,200"],
      answer: "A",
      explanation: "Each year it keeps 80% of its value: 100,000 × 0.8² = Rs. 64,000. Straight-line depreciation of 20,000 a year would give Rs. 60,000.",
    },
    // Q96
    {
      topic: "10.3",
      question: "An activity has ES = 5, EF = 9, LS = 8 and LF = 12 (days). What is its total float?",
      options: ["4 days", "1 day", "7 days", "3 days"],
      answer: "D",
      explanation: "Total float = LS − ES = 8 − 5 = 3 days, and LF − EF gives the same. The value 4 days is the activity's duration.",
    },
    // Q97
    {
      topic: "10.3",
      question: "How does resource smoothing differ from resource levelling?",
      options: ["Smoothing adds more workers, while levelling removes them", "Smoothing keeps the project end date fixed, while levelling may extend it", "Smoothing applies only to critical activities, while levelling ignores them", "Smoothing may extend the project end date, while levelling keeps it fixed"],
      answer: "B",
      explanation: "Smoothing moves activities only within their float. Levelling puts the resource limit first, even if the project takes longer.",
    },
    // Q98
    {
      topic: "10.4",
      question: "A contractor buys insurance against fire at the site. Which risk response is this?",
      options: ["Risk transfer", "Risk avoidance", "Risk exploitation", "Risk acceptance"],
      answer: "A",
      explanation: "The financial loss is passed to the insurance company. The fire can still happen, so the risk has not been avoided.",
    },
    // Q99
    {
      topic: "10.5",
      question: "In occupational safety, which hazard control is the most effective?",
      options: ["Wearing personal protective equipment", "Eliminating the hazard", "Putting up warning signs", "Training the workers"],
      answer: "B",
      explanation: "The order from best to worst is elimination, substitution, engineering controls, administrative controls and protective equipment.",
    },
    // Q100
    {
      topic: "10.6",
      question: "The Regulations made under the Nepal Engineering Council Act are dated:",
      options: ["2071 BS", "2057 BS", "2055 BS", "2063 BS"],
      answer: "B",
      explanation: "The Act came first, in 2055 BS, and the Nepal Engineering Council Regulations followed in 2057 BS. Both have been amended since.",
    },
  ],
};