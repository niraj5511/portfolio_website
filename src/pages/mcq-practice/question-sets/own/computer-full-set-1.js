// Our own practice questions: NEC Computer Engineering (ACtE), full syllabus.
// Same format as the exam: 100 questions of 1 mark, 10 from each chapter, with at
// least one from every topic, in syllabus order (the site shuffles them).
// `topic` is the syllabus topic number (see syllabus/nec-computer.js).
export default {
  id: "own-computer-mock-set-1",
  own: true,
  group: "full",
  minutes: 120,
  passPercent: 50,
  subject: "Full syllabus",
  title: "Full Syllabus – Practice Set 1",
  description: "100 questions, 1 mark each: 10 from every chapter.",
  questions: [
    // Q1
    {
      topic: "1.1",
      question: "What is the resistance of a bulb rated 60 W, 240 V when it is working normally?",
      options: ["960 Ω", "14,400 Ω", "4 Ω", "240 Ω"],
      answer: "A",
      explanation: "R = V²/P = 240²/60 = 57,600/60 = 960 Ω.",
    },
    // Q2
    {
      topic: "1.1",
      question: "Two 10 Ω resistors in parallel are connected in series with a 5 Ω resistor across a 20 V supply. What is the total current?",
      options: ["4 A", "1 A", "0.8 A", "2 A"],
      answer: "D",
      explanation: "The parallel pair is 5 Ω, so the total is 5 + 5 = 10 Ω and I = 20/10 = 2 A.",
    },
    // Q3
    {
      topic: "1.2",
      question: "What is the time constant of a series circuit with L = 2 H and R = 4 Ω?",
      options: ["0.125 s", "0.5 s", "8 s", "2 s"],
      answer: "B",
      explanation: "For an RL circuit, τ = L/R = 2/4 = 0.5 s. (For an RC circuit it is R × C.)",
    },
    // Q4
    {
      topic: "1.2",
      question: "For maximum power transfer in an AC circuit, the load impedance should be:",
      options: ["Zero", "The complex conjugate of the source impedance", "Twice the source impedance", "Equal to the source impedance"],
      answer: "B",
      explanation: "The load reactance then cancels the source reactance, and the resistances match. For a purely resistive source, this becomes RL = RS.",
    },
    // Q5
    {
      topic: "1.3",
      question: "A sine wave voltage with a peak of 100 V is applied across a 50 Ω resistor. What is the average power?",
      options: ["200 W", "141 W", "50 W", "100 W"],
      answer: "D",
      explanation: "Vrms = 100/√2, so P = Vrms²/R = 5000/50 = 100 W. Using the peak value by mistake gives 200 W.",
    },
    // Q6
    {
      topic: "1.4",
      question: "A Zener diode used as a voltage regulator operates in which region?",
      options: ["Forward bias region", "Saturation region", "Cut-off region", "Reverse breakdown region"],
      answer: "D",
      explanation: "In breakdown, its voltage stays almost constant while the current changes. Used in forward bias, it acts like an ordinary diode.",
    },
    // Q7
    {
      topic: "1.4",
      question: "What is the peak inverse voltage (PIV) across each diode in a bridge rectifier with ideal diodes and a peak secondary voltage Vm?",
      options: ["2 Vm", "Vm/2", "Vm", "Vm/π"],
      answer: "C",
      explanation: "In a bridge, each non-conducting diode blocks the peak voltage once. A centre-tapped full-wave rectifier needs diodes rated for 2 Vm, where Vm is the peak of each half winding.",
    },
    // Q8
    {
      topic: "1.5",
      question: "A Wien bridge oscillator uses R = 10 kΩ and C = 0.01 µF. What is its frequency of oscillation?",
      options: ["About 10 kHz", "About 1.59 kHz", "About 650 Hz", "About 159 Hz"],
      answer: "B",
      explanation: "f = 1/(2πRC) = 1/(2π × 10⁴ × 10⁻⁸) ≈ 1592 Hz. The value 650 Hz would come from the RC phase-shift formula, which has an extra √6.",
    },
    // Q9
    {
      topic: "1.6",
      question: "An inverting summing amplifier has all its resistors equal. What is the output for inputs of 1 V and 2 V?",
      options: ["+2 V", "−3 V", "+3 V", "−1.5 V"],
      answer: "B",
      explanation: "With equal resistors, Vo = −(V1 + V2) = −(1 + 2) = −3 V.",
    },
    // Q10
    {
      topic: "1.6",
      question: "A triangular wave is applied to an op-amp differentiator. What is the output waveform?",
      options: ["Square wave", "Constant DC level", "Triangular wave", "Sine wave"],
      answer: "A",
      explanation: "A differentiator's output follows the slope of its input. A triangular wave has a constant slope that keeps changing sign, which gives a square wave.",
    },
    // Q11
    {
      topic: "2.1",
      question: "The hexadecimal number 2F is equal to which decimal number?",
      options: ["57", "46", "47", "37"],
      answer: "C",
      explanation: "2F = 2 × 16 + 15 = 47. (57 is the same number written in octal.)",
    },
    // Q12
    {
      topic: "2.1",
      question: "The Boolean expression A + A'B simplifies to:",
      options: ["AB", "B", "A", "A + B"],
      answer: "D",
      explanation: "A + A'B = (A + A')(A + B) = A + B. If A is 0, the result depends on B; if A is 1, the result is 1.",
    },
    // Q13
    {
      topic: "2.1",
      question: "In a 4-variable Karnaugh map, a group of 8 adjacent 1s eliminates how many variables?",
      options: ["1", "2", "4", "3"],
      answer: "D",
      explanation: "A group of 2ᵏ cells removes k variables. Since 8 = 2³, three variables are removed and one remains.",
    },
    // Q14
    {
      topic: "2.2",
      question: "What is the 8-bit 2's complement of 00010100?",
      options: ["11101011", "11101100", "11101101", "00010101"],
      answer: "B",
      explanation: "Invert the bits to get 11101011, then add 1 to get 11101100. This represents −20.",
    },
    // Q15
    {
      topic: "2.2",
      question: "The inputs of a full adder are A = 1, B = 1 and Cin = 1. What are its outputs?",
      options: ["Sum = 1, Carry = 1", "Sum = 0, Carry = 0", "Sum = 0, Carry = 1", "Sum = 1, Carry = 0"],
      answer: "A",
      explanation: "1 + 1 + 1 = 3, which is 11 in binary: a sum bit of 1 and a carry of 1.",
    },
    // Q16
    {
      topic: "2.3",
      question: "What is the minimum number of flip-flops needed to build a MOD-12 counter?",
      options: ["4", "3", "6", "12"],
      answer: "A",
      explanation: "You need 2ⁿ ≥ 12. Three flip-flops give only 8 states and four give 16, so four are needed.",
    },
    // Q17
    {
      topic: "2.3",
      question: "How many clock pulses are needed to load 4 bits into a 4-bit serial-in shift register?",
      options: ["16", "1", "8", "4"],
      answer: "D",
      explanation: "A serial input takes in one bit per clock pulse. A parallel-in register could load all 4 bits with one pulse.",
    },
    // Q18
    {
      topic: "2.4",
      question: "What does the 8085 accumulator hold after these instructions run?\nMVI A, 0FH\nADI 01H",
      options: ["10H", "0FH", "00H", "11H"],
      answer: "A",
      explanation: "MVI loads 0FH (15) and ADI adds 1, giving 16, which is 10H. The carry out of the lower four bits also sets the auxiliary carry flag.",
    },
    // Q19
    {
      topic: "2.5",
      question: "A memory chip has 12 address lines and 8 data lines. What is its capacity?",
      options: ["4 KB", "12 KB", "1 KB", "32 KB"],
      answer: "A",
      explanation: "2¹² = 4096 locations, each holding 8 bits (1 byte), which is 4 KB.",
    },
    // Q20
    {
      topic: "2.6",
      question: "What is the vector address of the RST 5 instruction in the 8085?",
      options: ["0028H", "0005H", "002CH", "0040H"],
      answer: "A",
      explanation: "The address is 8 × n: 8 × 5 = 40 in decimal, which is 28H. The address 002CH belongs to the RST 5.5 hardware interrupt.",
    },
    // Q21
    {
      topic: "3.1",
      question: "What does this C code print?\nint x = 5;\nprintf(\"%d\", x++ + 2);",
      options: ["7", "6", "5", "8"],
      answer: "A",
      explanation: "x++ gives the old value, 5, and increases x afterwards. So 5 + 2 = 7 is printed, and x becomes 6.",
    },
    // Q22
    {
      topic: "3.1",
      question: "What value does f(253) return?\nint f(int n) {\n  if (n == 0) return 0;\n  return n % 10 + f(n / 10);\n}",
      options: ["352", "253", "10", "3"],
      answer: "C",
      explanation: "The function adds the digits: 3 + 5 + 2 + 0 = 10. n % 10 takes the last digit and n / 10 removes it.",
    },
    // Q23
    {
      topic: "3.2",
      question: "What does this C code print?\nint a[5] = {10, 20, 30, 40, 50};\nint *p = a + 1;\nprintf(\"%d\", *(p + 2));",
      options: ["30", "20", "40", "50"],
      answer: "C",
      explanation: "p points to a[1], so p + 2 points to a[3], which holds 40.",
    },
    // Q24
    {
      topic: "3.2",
      question: "If an int takes 4 bytes, what is the size of union { int i; char c[8]; } in C?",
      options: ["12 bytes", "16 bytes", "4 bytes", "8 bytes"],
      answer: "D",
      explanation: "All members of a union share the same memory, so it is as large as its biggest member: the 8-byte array. A structure would need 12 bytes.",
    },
    // Q25
    {
      topic: "3.3",
      question: "A C++ class has one static data member and 5 objects of the class are created. How many copies of the static member exist?",
      options: ["0", "5", "1", "6"],
      answer: "C",
      explanation: "A static data member belongs to the class, so all objects share one copy. Non-static members would have 5 copies.",
    },
    // Q26
    {
      topic: "3.3",
      question: "Which is the usual form of the copy constructor for a C++ class named Test?",
      options: ["Test(Test t)", "Test(Test *t)", "Test(const Test &t)", "void Test(Test &t)"],
      answer: "C",
      explanation: "The object is passed by reference. Passing it by value would need the copy constructor itself to make the copy, so it is not allowed. Constructors have no return type.",
    },
    // Q27
    {
      topic: "3.4",
      question: "Which of the following C++ operators cannot be overloaded?",
      options: ["[] (subscript)", "+ (addition)", ":: (scope resolution)", "<< (stream insertion)"],
      answer: "C",
      explanation: "The operators ::, . (dot), .* and ?: cannot be overloaded. The other three commonly are.",
    },
    // Q28
    {
      topic: "3.4",
      question: "Class B is publicly derived from class A. How can B's member functions use the private members of A?",
      options: ["Only through the this pointer", "Directly, by name", "Only through A's public or protected functions", "They are not part of a B object at all"],
      answer: "C",
      explanation: "Private members do exist inside a B object, but B's own code cannot name them. Making them protected would allow direct access.",
    },
    // Q29
    {
      topic: "3.5",
      question: "When is it impossible to create an object of a C++ class?",
      options: ["When it has at least one pure virtual function", "When it has a friend function", "When it has at least one virtual function", "When it has a static member function"],
      answer: "A",
      explanation: "A pure virtual function makes the class abstract. It can still be used as a base class and for pointers and references.",
    },
    // Q30
    {
      topic: "3.6",
      question: "Which C++ handler catches an exception of any type?",
      options: ["catch (...)", "catch ()", "catch (all)", "catch (void)"],
      answer: "A",
      explanation: "The three dots match every exception. This handler must come last, after any handlers for specific types.",
    },
    // Q31
    {
      topic: "4.1",
      question: "An ideal 5-stage pipeline takes one clock cycle per stage. How many cycles does it need for 100 instructions with no stalls?",
      options: ["500", "100", "104", "105"],
      answer: "C",
      explanation: "The first instruction takes 5 cycles and each of the other 99 finishes one cycle later: 5 + 99 = 104. Without a pipeline, it would take 500.",
    },
    // Q32
    {
      topic: "4.1",
      question: "In which addressing mode is the operand itself part of the instruction?",
      options: ["Direct", "Immediate", "Indexed", "Register indirect"],
      answer: "B",
      explanation: "In immediate mode, as in ADD R1, #5, the value comes with the instruction, so no further memory access is needed to get it.",
    },
    // Q33
    {
      topic: "4.2",
      question: "A cache has a hit rate of 90%. A hit takes 10 ns and a miss takes 100 ns in total. What is the average access time?",
      options: ["55 ns", "10 ns", "91 ns", "19 ns"],
      answer: "D",
      explanation: "Average = 0.9 × 10 + 0.1 × 100 = 9 + 10 = 19 ns.",
    },
    // Q34
    {
      topic: "4.2",
      question: "A direct-mapped cache holds 16 KB of data in 16-byte blocks. How many bits are used for the line (index) field?",
      options: ["10", "14", "12", "4"],
      answer: "A",
      explanation: "The number of lines is 16 KB/16 B = 1024 = 2¹⁰, so 10 bits are needed. The block offset takes another 4 bits.",
    },
    // Q35
    {
      topic: "4.2",
      question: "In a write-back cache, when is main memory updated?",
      options: ["When a modified block is replaced", "On every read from the cache", "Only when the computer shuts down", "On every write to the cache"],
      answer: "A",
      explanation: "A dirty bit marks blocks that have changed, and they are copied to memory when they are removed from the cache. Updating memory on every write is called write-through.",
    },
    // Q36
    {
      topic: "4.3",
      question: "In the cycle-stealing mode of DMA, the DMA controller:",
      options: ["Uses the CPU registers to move the data", "Holds the bus until the whole block is transferred", "Takes the bus for one transfer at a time", "Waits until the CPU is switched off"],
      answer: "C",
      explanation: "It borrows a bus cycle, moves one byte or word, and gives the bus back, so the CPU is only slightly delayed. Holding the bus for a whole block is burst mode.",
    },
    // Q37
    {
      topic: "4.3",
      question: "In which I/O method does the CPU repeatedly check the status of a device?",
      options: ["Interrupt-driven I/O", "Direct memory access", "Programmed I/O", "I/O using a channel processor"],
      answer: "C",
      explanation: "This checking is called polling, and it wastes CPU time while the device is not ready. With interrupts, the device tells the CPU when it is ready.",
    },
    // Q38
    {
      topic: "4.4",
      question: "Which type of processor is a digital circuit designed to carry out exactly one program?",
      options: ["Application-specific instruction-set processor (ASIP)", "Single-purpose processor", "Microcontroller", "General-purpose processor"],
      answer: "B",
      explanation: "It needs no program memory, so it can be fast, small and low in power, but it cannot be reprogrammed. An ASIP is programmable for one class of applications.",
    },
    // Q39
    {
      topic: "4.5",
      question: "Which of the following is a closed-loop control system?",
      options: ["A toaster with a timer", "A traffic light with fixed timing", "An air conditioner with a thermostat", "A washing machine that runs for a set time"],
      answer: "C",
      explanation: "The thermostat measures the room temperature and feeds it back to control the cooling. The others follow a set time without checking the result.",
    },
    // Q40
    {
      topic: "4.6",
      question: "Which operator assigns a value to a signal in VHDL?",
      options: ["==", "=>", ":=", "<="],
      answer: "D",
      explanation: "Signals use <= and variables use :=. The symbol => is used for mapping, for example in port maps.",
    },
    // Q41
    {
      topic: "5.1",
      question: "Which device separates broadcast domains by default?",
      options: ["Repeater", "Hub", "Layer 2 switch", "Router"],
      answer: "D",
      explanation: "A router does not forward broadcasts from one network to another. A switch separates collision domains but still floods broadcasts.",
    },
    // Q42
    {
      topic: "5.1",
      question: "Which transmission medium is not affected by electromagnetic interference?",
      options: ["Unshielded twisted pair", "Optical fibre", "Coaxial cable", "Shielded twisted pair"],
      answer: "B",
      explanation: "Fibre carries light through glass, so electrical noise has no effect on it. Shielding reduces interference in copper cables but does not remove it completely.",
    },
    // Q43
    {
      topic: "5.2",
      question: "The data 1101 is sent with a CRC using the generator 1011. What CRC bits are added?",
      options: ["011", "010", "001", "110"],
      answer: "C",
      explanation: "Add three zeros to get 1101000 and divide by 1011 using XOR. The remainder is 001, so 1101001 is transmitted.",
    },
    // Q44
    {
      topic: "5.2",
      question: "What is the maximum channel efficiency of slotted ALOHA?",
      options: ["100%", "50%", "About 18.4%", "About 36.8%"],
      answer: "D",
      explanation: "The maximum is 1/e ≈ 0.368. Pure ALOHA reaches only half of that, 18.4%, because its frames can start at any time.",
    },
    // Q45
    {
      topic: "5.3",
      question: "How many usable host addresses are there in a /26 IPv4 subnet?",
      options: ["64", "30", "62", "126"],
      answer: "C",
      explanation: "A /26 leaves 6 host bits: 2⁶ = 64 addresses. Two are reserved for the network and broadcast addresses, leaving 62.",
    },
    // Q46
    {
      topic: "5.3",
      question: "What is the network address of the host 192.168.10.70/27?",
      options: ["192.168.10.32", "192.168.10.64", "192.168.10.0", "192.168.10.96"],
      answer: "B",
      explanation: "A /27 creates blocks of 32: 0, 32, 64, 96 and so on. Since 70 lies between 64 and 95, the network is 192.168.10.64.",
    },
    // Q47
    {
      topic: "5.3",
      question: "The count-to-infinity problem occurs in which type of routing?",
      options: ["Link state routing", "Flooding", "Distance vector routing", "Static routing"],
      answer: "C",
      explanation: "Routers know only what their neighbours tell them, so bad news about a failed link spreads slowly. RIP limits the problem by treating 16 hops as unreachable.",
    },
    // Q48
    {
      topic: "5.4",
      question: "What is the correct order of segments in the TCP three-way handshake?",
      options: ["SYN-ACK, SYN, ACK", "SYN, ACK, SYN-ACK", "ACK, SYN, SYN-ACK", "SYN, SYN-ACK, ACK"],
      answer: "D",
      explanation: "The client asks to connect (SYN), the server agrees and asks back (SYN-ACK), and the client confirms (ACK).",
    },
    // Q49
    {
      topic: "5.5",
      question: "Which DNS record maps a host name to an IPv6 address?",
      options: ["CNAME", "AAAA", "MX", "A"],
      answer: "B",
      explanation: "An A record holds a 32-bit IPv4 address, and AAAA holds a 128-bit IPv6 address. MX names the mail server, and CNAME gives an alias.",
    },
    // Q50
    {
      topic: "5.6",
      question: "In RSA with p = 3 and q = 11, what is the value of φ(n)?",
      options: ["30", "20", "14", "33"],
      answer: "B",
      explanation: "φ(n) = (p − 1)(q − 1) = 2 × 10 = 20. The value 33 is n = p × q.",
    },
    // Q51
    {
      topic: "6.1",
      question: "An NFA has 3 states. What is the largest number of states its equivalent DFA (by subset construction) can have?",
      options: ["6", "9", "3", "8"],
      answer: "D",
      explanation: "Each DFA state is a subset of the NFA's states, and a set of 3 has 2³ = 8 subsets, including the empty one.",
    },
    // Q52
    {
      topic: "6.1",
      question: "Which strings does the regular expression (0+1)*00 describe?",
      options: ["All binary strings starting with 00", "All binary strings ending in 00", "All binary strings with exactly two 0s", "All binary strings containing 00 anywhere"],
      answer: "B",
      explanation: "(0+1)* allows any string of 0s and 1s, and the 00 after it fixes the last two symbols.",
    },
    // Q53
    {
      topic: "6.2",
      question: "Which of the following languages is NOT context-free?",
      options: ["{aⁿbⁿcⁿ | n ≥ 0}", "{wwᴿ | w is a string of a's and b's}", "{aⁿbⁿ | n ≥ 0}", "{aⁿbᵐ | n, m ≥ 0}"],
      answer: "A",
      explanation: "One stack can match a's with b's, but it is then empty and cannot also check the c's. The other three can all be accepted by a pushdown automaton.",
    },
    // Q54
    {
      topic: "6.2",
      question: "A context-free grammar is ambiguous if some string in its language has:",
      options: ["More than one parse tree", "No leftmost derivation", "More than one symbol", "A parse tree with more than two levels"],
      answer: "A",
      explanation: "Two different parse trees mean two different structures for the same string. For example, E → E + E | E * E | a gives two trees for a + a * a.",
    },
    // Q55
    {
      topic: "6.3",
      question: "The language of the halting problem is:",
      options: ["Regular", "Recursively enumerable but not recursive", "Recursive", "Not recursively enumerable"],
      answer: "B",
      explanation: "A Turing machine can simulate the program and accept if it halts, but no machine can always say \"no\" when it does not.",
    },
    // Q56
    {
      topic: "6.3",
      question: "Problem A can be reduced to problem B in polynomial time, and B is in P. What can we conclude?",
      options: ["A is also in P", "A is NP-complete", "B is NP-complete", "A is undecidable"],
      answer: "A",
      explanation: "To solve A, convert it to B and then solve B. Both steps take polynomial time, so the whole process does too.",
    },
    // Q57
    {
      topic: "6.4",
      question: "How much memory does a frame buffer need for a 640 × 480 display with 24 bits per pixel?",
      options: ["1200 KB", "300 KB", "7200 KB", "900 KB"],
      answer: "D",
      explanation: "640 × 480 × 3 bytes = 921,600 bytes, and 921,600/1024 = 900 KB. Forgetting to divide bits by 8 gives 7200.",
    },
    // Q58
    {
      topic: "6.5",
      question: "The point (4, 3) is rotated 90° anticlockwise about the origin. What are its new coordinates?",
      options: ["(3, −4)", "(−4, −3)", "(−3, 4)", "(3, 4)"],
      answer: "C",
      explanation: "A 90° anticlockwise rotation changes (x, y) to (−y, x), so (4, 3) becomes (−3, 4). The point (3, −4) is the clockwise result.",
    },
    // Q59
    {
      topic: "6.5",
      question: "In Cohen-Sutherland clipping, the bitwise AND of the two endpoint codes is not zero. The line is:",
      options: ["Certain to cross the window", "Completely outside the window and rejected", "Completely inside the window and accepted", "Parallel to the window's edge"],
      answer: "B",
      explanation: "A non-zero result means both ends lie beyond the same side of the window, so no part can be visible. Both codes are 0000 when the line is completely inside.",
    },
    // Q60
    {
      topic: "6.6",
      question: "The point (2, 3, 4) is scaled about the origin with Sx = 2, Sy = 1 and Sz = 0.5. What is the new point?",
      options: ["(4, 4, 4.5)", "(4, 3, 2)", "(1, 3, 8)", "(4, 3, 8)"],
      answer: "B",
      explanation: "Each coordinate is multiplied by its own factor: 2 × 2 = 4, 3 × 1 = 3 and 4 × 0.5 = 2.",
    },
    // Q61
    {
      topic: "7.1",
      question: "What is the value of the postfix expression 5 3 2 * + 4 −?",
      options: ["12", "7", "3", "15"],
      answer: "B",
      explanation: "3 2 * gives 6, then 5 6 + gives 11, and 11 4 − gives 7.",
    },
    // Q62
    {
      topic: "7.1",
      question: "Which traversal of a binary search tree visits the keys in ascending order?",
      options: ["Post-order", "Pre-order", "In-order", "Level-order"],
      answer: "C",
      explanation: "In-order visits the left subtree (smaller keys), then the node, then the right subtree (larger keys).",
    },
    // Q63
    {
      topic: "7.1",
      question: "What is the maximum number of nodes in a binary tree of height 3, if the root is at height 0?",
      options: ["8", "7", "16", "15"],
      answer: "D",
      explanation: "The maximum is 2^(h+1) − 1 = 2⁴ − 1 = 15. The levels hold 1, 2, 4 and 8 nodes.",
    },
    // Q64
    {
      topic: "7.2",
      question: "What is the maximum number of elements binary search examines in a sorted array of 1000 elements?",
      options: ["10", "100", "1000", "500"],
      answer: "A",
      explanation: "Each step halves the search range. Since 2⁹ = 512 is less than 1000 and 2¹⁰ = 1024 is more, 10 steps are enough.",
    },
    // Q65
    {
      topic: "7.2",
      question: "The keys 23, 43 and 13 are inserted in that order into an empty hash table of size 10, using h(k) = k mod 10 and linear probing. In which slot is 13 stored?",
      options: ["5", "4", "3", "6"],
      answer: "A",
      explanation: "All three keys hash to slot 3. Key 23 takes slot 3, 43 moves on to slot 4, and 13 moves on to slot 5.",
    },
    // Q66
    {
      topic: "7.3",
      question: "Which SQL clause filters groups after an aggregate function has been applied?",
      options: ["ORDER BY", "DISTINCT", "HAVING", "WHERE"],
      answer: "C",
      explanation: "HAVING works on groups made by GROUP BY, for example HAVING COUNT(*) > 5. WHERE filters single rows before they are grouped.",
    },
    // Q67
    {
      topic: "7.4",
      question: "In the two-phase locking (2PL) protocol, once a transaction releases a lock, it:",
      options: ["Cannot obtain any new locks", "Must commit immediately", "Can still obtain shared locks", "Must be rolled back"],
      answer: "A",
      explanation: "Locks are only acquired in the growing phase and only released in the shrinking phase. This guarantees conflict serializability, but it does not prevent deadlock.",
    },
    // Q68
    {
      topic: "7.5",
      question: "Processes P1, P2 and P3 arrive at time 0 in that order, with CPU bursts of 5, 3 and 2 ms. What is the average waiting time under FCFS?",
      options: ["2.33 ms", "3.33 ms", "6 ms", "4.33 ms"],
      answer: "D",
      explanation: "The waiting times are 0, 5 and 8 ms, so the average is 13/3 ≈ 4.33 ms. Shortest job first would reduce it to 2.33 ms.",
    },
    // Q69
    {
      topic: "7.5",
      question: "A counting semaphore starts at 5. After 7 wait (P) and 3 signal (V) operations, what is its value?",
      options: ["8", "15", "1", "−2"],
      answer: "C",
      explanation: "Each wait subtracts 1 and each signal adds 1: 5 − 7 + 3 = 1.",
    },
    // Q70
    {
      topic: "7.6",
      question: "How many page faults occur for the reference string 1, 2, 3, 1, 4, 1, 2 with 3 empty frames and FIFO replacement?",
      options: ["4", "6", "7", "5"],
      answer: "B",
      explanation: "Pages 1, 2 and 3 fault, then 1 is a hit. Page 4 replaces 1, then 1 faults and replaces 2, and finally 2 faults and replaces 3: 6 faults in all.",
    },
    // Q71
    {
      topic: "8.1",
      question: "\"The system must respond to a search within 2 seconds.\" What kind of requirement is this?",
      options: ["Data requirement", "Feasibility requirement", "Non-functional requirement", "Functional requirement"],
      answer: "C",
      explanation: "It says how well the system must work, not what it must do. The search feature itself would be a functional requirement.",
    },
    // Q72
    {
      topic: "8.1",
      question: "A customer is unsure of the requirements and wants to see something working early. Which process model fits best?",
      options: ["Prototype model", "Big Bang model", "Waterfall model", "V-model"],
      answer: "A",
      explanation: "A quick working version lets the customer give feedback, which makes the requirements clear. The waterfall model and V-model need clear requirements at the start.",
    },
    // Q73
    {
      topic: "8.2",
      question: "In the Model-View-Controller (MVC) pattern, what is the main job of the controller?",
      options: ["To handle user input and update the model", "To store the application's data and rules", "To compile the source code", "To display data to the user"],
      answer: "A",
      explanation: "The model holds the data and rules, and the view displays them. The controller connects the user's actions to both.",
    },
    // Q74
    {
      topic: "8.2",
      question: "Which type of coupling between modules is the tightest and least desirable?",
      options: ["Control coupling", "Stamp coupling", "Data coupling", "Content coupling"],
      answer: "D",
      explanation: "In content coupling, one module directly uses or changes the inside of another. Data coupling, where only simple parameters are passed, is the loosest of these.",
    },
    // Q75
    {
      topic: "8.3",
      question: "A program's control flow graph has 9 edges, 7 nodes and one connected component. What is its cyclomatic complexity?",
      options: ["2", "4", "16", "3"],
      answer: "B",
      explanation: "V(G) = E − N + 2 = 9 − 7 + 2 = 4, so there are four independent paths to test.",
    },
    // Q76
    {
      topic: "8.3",
      question: "Running earlier tests again after a change, to check that nothing that worked has broken, is called:",
      options: ["Acceptance testing", "Stress testing", "Regression testing", "Alpha testing"],
      answer: "C",
      explanation: "A regression is a feature that used to work and has stopped working. These tests are often automated because they are run so often.",
    },
    // Q77
    {
      topic: "8.3",
      question: "By basic COCOMO, organic mode effort is E = 2.4 × (KLOC)^1.05 person-months. What is the effort for a 10 KLOC project?",
      options: ["About 40 person-months", "About 27 person-months", "About 12 person-months", "About 57 person-months"],
      answer: "B",
      explanation: "10^1.05 ≈ 11.22, and 2.4 × 11.22 ≈ 26.9 person-months. The values 40 and 57 are close to the semi-detached and embedded results.",
    },
    // Q78
    {
      topic: "8.4",
      question: "In a UML class diagram, a line with a filled (solid) diamond represents:",
      options: ["Aggregation", "Dependency", "Generalization", "Composition"],
      answer: "D",
      explanation: "In composition, the part cannot exist without the whole, like a room in a house. A hollow diamond shows aggregation, and a hollow triangle shows generalization.",
    },
    // Q79
    {
      topic: "8.5",
      question: "Which GRASP pattern gives a responsibility to the class that has the data needed to carry it out?",
      options: ["Information Expert", "Creator", "Controller", "Polymorphism"],
      answer: "A",
      explanation: "For example, a Sale object knows its line items, so it should calculate the total. The Creator pattern decides which class should create an object.",
    },
    // Q80
    {
      topic: "8.6",
      question: "A design class diagram shows one Order linked to many OrderLine objects. How is this usually written in the Order class?",
      options: ["As a single OrderLine attribute", "As a collection (list) of OrderLine objects", "As a subclass of OrderLine", "As a method named OrderLine"],
      answer: "B",
      explanation: "A one-to-many association becomes a list or array attribute. Inheritance would be wrong, because an Order is not a kind of OrderLine.",
    },
    // Q81
    {
      topic: "9.1",
      question: "A thermostat switches a heater on or off using only the current temperature reading. What type of agent is it?",
      options: ["Utility-based agent", "Goal-based agent", "Learning agent", "Simple reflex agent"],
      answer: "D",
      explanation: "It follows condition-action rules on the present input, with no memory, goals or learning.",
    },
    // Q82
    {
      topic: "9.2",
      question: "A* tree search is guaranteed to find the cheapest path if its heuristic:",
      options: ["Never overestimates the true cost to the goal", "Gives random values", "Is always greater than the path cost so far", "Always overestimates the true cost to the goal"],
      answer: "A",
      explanation: "Such a heuristic is called admissible. If it overestimated, A* could throw away the best path because it looked too expensive.",
    },
    // Q83
    {
      topic: "9.2",
      question: "Compared with plain minimax, alpha-beta pruning:",
      options: ["Works only in games with one player", "Gives the same move while examining fewer nodes", "Gives a better move by examining more nodes", "Gives a faster but only approximate move"],
      answer: "B",
      explanation: "It skips branches that cannot affect the final choice, so the result is the same as minimax to the same depth.",
    },
    // Q84
    {
      topic: "9.2",
      question: "In a minimax tree, MAX moves at the root and MIN chooses next. MIN's three nodes have the leaf values (3, 12), (8, 2) and (5, 6). What is the value at the root?",
      options: ["2", "3", "5", "12"],
      answer: "C",
      explanation: "MIN picks the smallest value at each node: 3, 2 and 5. MAX then picks the largest of these, which is 5.",
    },
    // Q85
    {
      topic: "9.3",
      question: "From P → Q and ¬Q, we conclude ¬P. Which rule of inference is this?",
      options: ["Modus tollens", "Hypothetical syllogism", "Modus ponens", "Disjunctive syllogism"],
      answer: "A",
      explanation: "If P were true, Q would be true, but Q is false, so P must be false. Modus ponens goes from P → Q and P to Q.",
    },
    // Q86
    {
      topic: "9.3",
      question: "A disease affects 1% of people. A test detects it in 90% of those who have it, but also gives a positive result for 10% of healthy people. If a person tests positive, what is the chance they have the disease?",
      options: ["About 8.3%", "50%", "About 1%", "90%"],
      answer: "A",
      explanation: "By Bayes' rule: (0.9 × 0.01)/(0.9 × 0.01 + 0.1 × 0.99) = 0.009/0.108 ≈ 0.083. The disease is rare, so most positive results come from healthy people.",
    },
    // Q87
    {
      topic: "9.4",
      question: "In the sentence \"She went to the bank\", it is unclear whether \"bank\" means a riverside or a financial institution. What kind of ambiguity is this?",
      options: ["Scope ambiguity", "Syntactic ambiguity", "Referential ambiguity", "Lexical ambiguity"],
      answer: "D",
      explanation: "One word has more than one meaning. Syntactic ambiguity is when the sentence structure can be read in more than one way.",
    },
    // Q88
    {
      topic: "9.5",
      question: "Which genetic algorithm operator makes small random changes to an individual's genes?",
      options: ["Elitism", "Mutation", "Selection", "Crossover"],
      answer: "B",
      explanation: "Mutation keeps variety in the population and helps it avoid getting stuck. Crossover combines genes from two parents.",
    },
    // Q89
    {
      topic: "9.6",
      question: "Which logic function cannot be learned by a single-layer perceptron?",
      options: ["OR", "XOR", "NAND", "AND"],
      answer: "B",
      explanation: "A single-layer perceptron separates the classes with one straight line. The XOR outputs cannot be split that way, so a hidden layer is needed.",
    },
    // Q90
    {
      topic: "9.6",
      question: "A neuron has inputs (1, 0, 1), weights (0.5, 0.4, 0.3) and a bias of −0.6. What is its net input?",
      options: ["−0.6", "0.6", "0.8", "0.2"],
      answer: "D",
      explanation: "Net = 1 × 0.5 + 0 × 0.4 + 1 × 0.3 − 0.6 = 0.2. With a step activation at 0, the output would be 1.",
    },
    // Q91
    {
      topic: "10.1",
      question: "What is the size of an A4 drawing sheet?",
      options: ["148 mm × 210 mm", "297 mm × 420 mm", "594 mm × 841 mm", "210 mm × 297 mm"],
      answer: "D",
      explanation: "Each A size is half the area of the one before it. The other options are A3 (297 × 420), A5 (148 × 210) and A1 (594 × 841).",
    },
    // Q92
    {
      topic: "10.2",
      question: "Rs. 100,000 is deposited at 10% interest per year, compounded annually. How much will it be after 2 years?",
      options: ["Rs. 110,000", "Rs. 120,000", "Rs. 133,100", "Rs. 121,000"],
      answer: "D",
      explanation: "F = P(1 + i)ⁿ = 100,000 × 1.1² = Rs. 121,000. Simple interest would give Rs. 120,000.",
    },
    // Q93
    {
      topic: "10.2",
      question: "A machine costs Rs. 500,000 and has a salvage value of Rs. 50,000 after 9 years. What is its yearly depreciation by the straight-line method?",
      options: ["Rs. 55,556", "Rs. 61,111", "Rs. 50,000", "Rs. 45,000"],
      answer: "C",
      explanation: "(Cost − salvage value)/life = (500,000 − 50,000)/9 = Rs. 50,000 per year.",
    },
    // Q94
    {
      topic: "10.2",
      question: "What is the effective annual interest rate for 12% per year compounded monthly?",
      options: ["12.36%", "12.00%", "13.20%", "12.68%"],
      answer: "D",
      explanation: "i = (1 + 0.12/12)¹² − 1 = 1.01¹² − 1 ≈ 12.68%. The value 12.36% is for half-yearly compounding.",
    },
    // Q95
    {
      topic: "10.3",
      question: "In PERT, an activity has an optimistic time of 4 days, a most likely time of 6 days and a pessimistic time of 14 days. What is its expected time?",
      options: ["8 days", "6 days", "7 days", "9 days"],
      answer: "C",
      explanation: "te = (to + 4tm + tp)/6 = (4 + 24 + 14)/6 = 42/6 = 7 days.",
    },
    // Q96
    {
      topic: "10.3",
      question: "In a CPM network, the critical path is:",
      options: ["The path with the highest cost", "The shortest path, which sets the minimum project duration", "The longest path, which sets the minimum project duration", "The path with the most activities"],
      answer: "C",
      explanation: "Activities on this path have zero total float, so a delay in any of them delays the whole project.",
    },
    // Q97
    {
      topic: "10.4",
      question: "What is the main purpose of a bid security (earnest money) in a tender?",
      options: ["To cover defects after the work is completed", "To discourage bidders from withdrawing their bids", "To pay the contractor in advance", "To pay for printing the tender documents"],
      answer: "B",
      explanation: "The bidder can lose the amount for withdrawing the bid or refusing to sign the contract after winning. Performance security protects the work after the contract is signed.",
    },
    // Q98
    {
      topic: "10.5",
      question: "Under professional engineering ethics, what should an engineer place first?",
      options: ["The profit of the employer", "The wishes of the client", "Finishing the project on schedule", "The safety, health and welfare of the public"],
      answer: "D",
      explanation: "Duties to clients and employers matter, but public safety comes first. An engineer who finds a danger should report it.",
    },
    // Q99
    {
      topic: "10.6",
      question: "The Nepal Engineering Council was established under which Act?",
      options: ["Nepal Engineering Council Act, 2055", "Labour Act, 2074", "Companies Act, 2063", "Nepal Electricity Authority Act, 2041"],
      answer: "A",
      explanation: "The Act of 2055 BS created the Council to regulate the engineering profession in Nepal, including the registration of engineers.",
    },
    // Q100
    {
      topic: "10.6",
      question: "Who may legally practise engineering in Nepal under the Nepal Engineering Council Act?",
      options: ["Any member of an engineers' association", "A person registered with the Council", "Anyone with an engineering degree", "Anyone with five years of site experience"],
      answer: "B",
      explanation: "A degree alone is not enough: the Act requires registration with the Council, and general registration now requires passing its examination.",
    },
  ],
};