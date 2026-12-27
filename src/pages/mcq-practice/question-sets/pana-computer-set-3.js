// PANA Academy – Quick Learner Book for Computer Engineering License Preparation
// Past Question Set, Set 3 (99 of the book's 100 questions).
// Questions, options and answers follow the book's answer key. Explanations
// are written in our own words to match the book's answers.
// The book's Q39 (transformation matrix) is left out: its matrix is not printed
// and the answer key gives no answer for it.
export default {
  id: "pana-computer-past-set-3",
  title: "Computer Engineering – Past Question Set 3",
  subject: "Computer Engineering",
  description: "99 past licence-exam questions with the book's answer key.",
  source: {
    book: "Quick Learner Book for Computer Engineering License Preparation",
    authors: "PANA Academy",
    publisher: "Maitighar, Kathmandu",
    pages: "Past Question Set – Set 3",
    note: "Questions and answers are from the book. Explanations are in our own words, following the book's answers.",
  },
  questions: [
    // Q1
    {
      question: "What is the default port number for HTTP?",
      options: ["21", "80", "443", "25"],
      answer: "B",
      explanation: "HTTP listens on port 80. The others are FTP control (21), HTTPS (443) and SMTP (25).",
    },
    // Q2
    {
      question: "Who appoints the auditor for the Nepal Engineering Council (NEC)?",
      options: ["Nepal Engineering Association", "Office of the Auditor General", "Nepal Engineering Council itself", "Government of Nepal"],
      answer: "D",
      explanation: "According to the book, NEC's auditor is appointed by the Government of Nepal. Check the latest NEC Act for the current wording.",
    },
    // Q3
    {
      question: "Before starting a Bachelor's program in engineering in Nepal, which organization must approve the institution first?",
      options: ["Ministry of Education", "Nepal Engineering Council", "Tribhuvan University", "University Grants Commission"],
      answer: "B",
      explanation: "NEC is the body that recognises engineering colleges and their programs, so the book gives NEC approval as the first step.",
    },
    // Q4
    {
      question: "The cardinality of 0^4 is ______ types.",
      options: ["1", "2", "3", "4"],
      answer: "A",
      explanation: "0^4 stands for exactly one string, 0000, so the set it describes has a single element.",
    },
    // Q5
    {
      question: "Which of the following sets of strings are common to both the regular expressions (a+b*)* and (a+b)*?",
      options: [
        "Strings consisting only of 'a'",
        "Strings consisting only of 'b'",
        "Strings consisting of any combination of 'a' and 'b', including sequences of only 'b'",
        "Strings consisting of 'a' and 'b' in any order, including the empty string",
      ],
      answer: "D",
      explanation: "Both expressions describe the same language: every string over {a, b}, including the empty string. So everything in one is also in the other.",
    },
    // Q6
    {
      question: "What type of output does an integrator op-amp produce when a square wave input is applied?",
      options: ["Sine wave", "Square wave", "Triangle wave", "None"],
      answer: "C",
      explanation: "Integrating a constant level gives a straight ramp. As the square wave switches between its two levels, the ramp goes up and then down, forming a triangle wave.",
    },
    // Q7
    {
      question: "Two wires have the same length. One wire has a cross-sectional area n times the other. If the resistance of the smaller cross-sectional area wire is 40 Ω, what is the resistance of the other wire?",
      options: ["40n Ω", "40/n Ω", "40n² Ω", "40/n² Ω"],
      answer: "B",
      explanation: "R = ρL/A. With the same material and length, making the area n times larger makes the resistance n times smaller: 40/n Ω.",
    },
    // Q8
    {
      question: "Which circuit is used to perform logical operations in a computer system?",
      options: ["Multiplexer", "ALU (Arithmetic Logic Unit)", "Flip-Flop", "Decoder"],
      answer: "B",
      explanation: "The ALU carries out logic operations (AND, OR, NOT, XOR) as well as arithmetic. A multiplexer selects an input, a flip-flop stores a bit and a decoder activates one of several outputs.",
    },
    // Q9
    {
      question: "What is the network address of the IP address 192.10.16.32/25?",
      options: ["192.10.16.32", "192.10.16.0", "192.10.16.64", "192.10.16.128"],
      answer: "B",
      explanation: "A /25 mask (255.255.255.128) splits the last octet into 0–127 and 128–255. Host 32 falls in the first block, so the network address is 192.10.16.0.",
    },
    // Q10
    {
      question: "What is the z-transform of X(n) = 3^n * X(n+1)?",
      options: [
        "X(z) / (1 − 3z⁻¹)",
        "z·X(z) / (1 − 3z⁻¹)",
        "z·X(z) / (1 + 3z⁻¹)",
        "X(z) / (1 + 3z⁻¹)",
      ],
      answer: "B",
      explanation: "Read * as convolution, which becomes multiplication in the z-domain. 3ⁿ (for n ≥ 0) gives 1/(1 − 3z⁻¹) and x(n+1) gives z·X(z), so the product is z·X(z)/(1 − 3z⁻¹).",
    },
    // Q11
    {
      question: "The Fourier Transform is used primarily for which of the following purposes?",
      options: [
        "To convert a signal from time domain to frequency domain",
        "To compress the data of a signal",
        "To calculate the energy of a signal",
        "To filter out noise from a signal",
      ],
      answer: "A",
      explanation: "The Fourier transform shows which frequencies make up a time signal. Compression and filtering may use that result, but they are not its main purpose.",
    },
    // Q12
    {
      question: "In multiple inheritance, which class object is used to access all members?",
      options: ["Base", "Derived", "Parent", "Any of the base classes"],
      answer: "B",
      explanation: "The derived class inherits from every base class, so only its object can reach the accessible members of all of them. A base object knows only its own members.",
    },
    // Q13
    {
      question: "In the declaration <class T>, what does T represent?",
      options: ["The name of the class", "A template type parameter", "A fixed data type", "The class constructor"],
      answer: "B",
      explanation: "T is a placeholder for a type. The compiler replaces it with a real type such as int or float when the template is used.",
    },
    // Q14
    {
      question: "What is the primary purpose of using a namespace in programming?",
      options: [
        "To encapsulate code and avoid naming conflicts",
        "To define the main function of a program",
        "To define the structure of a class",
        "To store global variables only",
      ],
      answer: "A",
      explanation: "A namespace groups related names together, so two libraries can use the same name without clashing, for example std::sort and mylib::sort.",
    },
    // Q15
    {
      question: "What is the phase relationship between the input current and the output voltage in a common collector transistor configuration?",
      options: ["0 degrees", "90 degrees", "270 degrees", "180 degrees"],
      answer: "A",
      explanation: "A common collector stage is an emitter follower: the output at the emitter rises and falls with the input, so there is no phase shift. The common emitter stage is the one that inverts by 180°.",
    },
    // Q16
    {
      question: "The TRAP input is typically:",
      options: ["Positive edge triggered", "Level triggered", "Both positive edge and level triggered", "None of the above"],
      answer: "B",
      explanation: "The book treats TRAP as level triggered: the signal has to stay high to be recognised by the processor.",
      note: "In the 8085, TRAP is both edge and level triggered: it needs a rising edge and must then stay high. Most textbooks would choose (c). Answer as the book does for this question.",
    },
    // Q17
    {
      question: "What is the prefix form of the expression A * b / c - d?",
      options: ["- * A b / c d", "- / * A b c d", "/ - * A b c d", "* - A b / c d"],
      answer: "B",
      explanation: "* and / have equal precedence and go left to right, so the expression is ((A * b) / c) − d. Moving each operator to the front gives - / * A b c d.",
    },
    // Q18
    {
      question: "What is the entity used to design in VHDL called?",
      options: ["Entity", "Architecture", "Process", "Module"],
      answer: "A",
      explanation: "In VHDL, the entity declares a design's name and its input and output ports. The architecture describes how it works inside, and \"module\" is a Verilog term.",
    },
    // Q19
    {
      question: "Which protocol controls the data transfer?",
      options: ["TCP", "HTTP", "FTP", "IP"],
      answer: "A",
      explanation: "TCP (Transmission Control Protocol) manages the transfer itself: ordering, acknowledgements, retransmission and flow control. HTTP and FTP run on top of it, and IP only addresses and routes packets.",
    },
    // Q20
    {
      question: "When a file is transferred from one system to another, what is it called?",
      options: ["Uploading", "Downloading", "Data Transfer", "File Sharing"],
      answer: "C",
      explanation: "Data transfer is the general term for moving data between systems in either direction. Uploading and downloading each describe only one direction.",
    },
    // Q21
    {
      question: "CDMA (Code Division Multiple Access) makes it possible to:",
      options: [
        "Send multiple data at a time",
        "Allow multiple users to access the channel at the same time",
        "Increase the bandwidth of communication channels",
        "Improve the speed of data transfer",
      ],
      answer: "B",
      explanation: "Each CDMA user gets a unique spreading code, so many users can share the same frequency band at the same time and still be separated at the receiver.",
    },
    // Q22
    {
      question: "Interleaving is used to obtain ______ diversity.",
      options: ["Time", "Frequency", "Polarization", "Antenna"],
      answer: "A",
      explanation: "Interleaving spreads neighbouring bits out over time, so a short fade damages scattered bits instead of a long run, which error correction can then repair.",
    },
    // Q23
    {
      question: "A packet firewall operates at which layer of the OSI model?",
      options: ["Layer 2 (Data Link Layer)", "Layer 3 (Network Layer)", "Layer 6 (Presentation Layer)", "Layer 7 (Application Layer)"],
      answer: "B",
      explanation: "A packet-filtering firewall decides mainly from IP header details such as source and destination addresses, which belong to the network layer. Many also check layer 4 port numbers.",
    },
    // Q24
    {
      question: "The current flowing through a capacitor is called:",
      options: ["Displacement current", "Conduction current", "Leakage current", "Charging current"],
      answer: "A",
      explanation: "No charge actually crosses the insulator between the plates. The changing electric field there acts as a current, which Maxwell called displacement current.",
    },
    // Q25
    {
      question: "If the modulation index of FDM (Frequency Division Multiplexing) is increased, then:",
      options: ["Signal power also increases", "Bandwidth requirements increase", "Signal-to-noise ratio decreases", "Carrier frequency decreases"],
      answer: "B",
      explanation: "A larger modulation index means a larger frequency deviation and more significant sidebands, so more bandwidth is needed. Carson's rule: BW ≈ 2(β + 1)fm.",
      note: "Modulation index is a property of FM (frequency modulation), so \"FDM\" here is probably a misprint for FM.",
    },
    // Q26
    {
      question: "Z-transformation is used for:",
      options: [
        "Solving linear differential equations",
        "Analyzing discrete-time signals and systems",
        "Transforming continuous signals to discrete signals",
        "Analyzing analog filters",
      ],
      answer: "B",
      explanation: "The z-transform does for discrete-time signals what the Laplace transform does for continuous ones, turning difference equations into algebra.",
    },
    // Q27
    {
      question: "If zeros are added to a signal, this process is known as:",
      options: ["Zero Padding", "Signal Amplification", "Noise Filtering", "Signal Modulation"],
      answer: "A",
      explanation: "Zero padding adds zeros to the end of a signal, for example to reach a power-of-two length before an FFT.",
    },
    // Q28
    {
      question: "What is the time complexity of the dequeue operation in a queue implemented using a linked list?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      answer: "A",
      explanation: "Dequeue only moves the front pointer to the next node, which takes the same time however long the queue is.",
    },
    // Q29
    {
      question: "What is the average time taken to search in a sequential (linear) data structure with n elements?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      answer: "B",
      explanation: "On average about half of the elements, roughly n/2, are checked before the target is found. Dropping the constant gives O(n).",
    },
    // Q30
    {
      question: "What is Ipsilon IP Switching?",
      options: [
        "A technique to accelerate data transmission by using IP over Ethernet",
        "A method for switching IP packets through a network without examining the IP header",
        "A technology for switching IP addresses in dynamic routing protocols",
        "A method for encrypting IP packets for secure transmission",
      ],
      answer: "B",
      explanation: "Ipsilon's method detects a long-lasting flow of packets and gives it a label. Later packets are switched in hardware by that label, without a routing lookup on each IP header.",
    },
    // Q31
    {
      question: "Which of the following is most time-critical?",
      options: ["Email", "File Transfer", "Internet Telephone", "All are equally time-critical"],
      answer: "C",
      explanation: "A live voice call breaks up if packets arrive late. Email and file transfers can wait a few seconds without harm.",
    },
    // Q32
    {
      question: "Which of the following is not a standard position for elements in web design?",
      options: ["Bottom", "Top", "Auxiliary", "Side"],
      answer: "C",
      explanation: "Top, bottom and side are common places for page elements such as headers, footers and sidebars. \"Auxiliary\" is not a position; it is a type of view in engineering drawing.",
    },
    // Q33
    {
      question: "How can an invalid BCD be made valid?",
      options: ["By adding 3", "By subtracting 3", "By adding 6", "By subtracting 6"],
      answer: "C",
      explanation: "BCD uses only 0–9 of the 16 possible 4-bit codes. Adding 6 (0110) skips the 6 unused codes and produces the correct digit and carry.",
    },
    // Q34
    {
      question: "Copper has same length. Area of one is fourth the other. If the smaller wire has resistance of 40 Ω, what is the resistance of the other?",
      options: ["160 Ω", "80 Ω", "40 Ω", "10 Ω"],
      answer: "D",
      explanation: "Resistance is inversely proportional to area. The larger wire has 4 times the area, so its resistance is 40/4 = 10 Ω.",
    },
    // Q35
    {
      question: "How many types of shearing transformations are there?",
      options: ["1", "3", "6", "9"],
      answer: "B",
      explanation: "The book counts three: shear along the X-axis, along the Y-axis and, in 3D, along the Z-axis.",
    },
    // Q36
    {
      question: "TRAP is which type of trigger?",
      options: ["Negative level", "Positive level", "Edge-triggered", "Level-triggered"],
      answer: "B",
      explanation: "TRAP is active high, so the book classes it as positive-level triggered.",
      note: "In the 8085, TRAP needs both a rising edge and a high level that is held. Answer as the book does for this question.",
    },
    // Q37
    {
      question: "Why are special-purpose microprocessors made?",
      options: [
        "To handle general-purpose tasks",
        "To handle specific tasks like signal processing, robotics, or specific computations",
        "To perform all tasks faster than general-purpose microprocessors",
        "To be compatible with multiple types of software",
      ],
      answer: "B",
      explanation: "A special-purpose processor, such as a DSP chip, is built to do one kind of job very well. It is not faster at everything.",
    },
    // Q38
    {
      question: "What is included in the RISC (Reduced Instruction Set Computer) architecture?",
      options: [
        "Complex instructions and few registers",
        "Simple instructions executed in multiple clock cycles",
        "Large number of registers, fixed instruction size, and pipeline processing",
        "Variable instruction size and no pipelining",
      ],
      answer: "C",
      explanation: "RISC uses simple, fixed-length instructions that suit pipelining, plus many registers to cut down on memory access. Complex, variable-length instructions are typical of CISC.",
    },
    // Q39 is left out: the matrix is not printed and the key gives no answer.
    // Q40
    {
      question: "SR flip flop is called:",
      options: ["Monostable", "Bistable multivibrator", "Astable multivibrator", "Schmitt trigger"],
      answer: "B",
      explanation: "A flip-flop has two stable states, 0 and 1, and stays in one until an input changes it. That makes it a bistable multivibrator.",
    },
    // Q41
    {
      question: "What is the time complexity of Enqueue operation in a Queue?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      answer: "A",
      explanation: "Enqueue adds the new item directly at the rear using the rear pointer, so the time does not depend on the queue's length.",
    },
    // Q42
    {
      question: "Which of the following is NOT used to implement looping?",
      options: ["for", "if-else", "while", "do-while"],
      answer: "B",
      explanation: "if-else chooses between two paths once. for, while and do-while repeat a block of code.",
    },
    // Q43
    {
      question: "What is the duty cycle of an astable multivibrator?",
      options: ["25%", "50%", "75%", "60%"],
      answer: "B",
      explanation: "A symmetrical astable multivibrator spends equal time high and low, which is a 50% duty cycle.",
      note: "This holds for the symmetrical circuit. With unequal timing parts, or a basic 555 astable circuit, the duty cycle is different.",
    },
    // Q44
    {
      question: "Who appoints the auditor for NEC?",
      options: ["Government of Nepal", "NEC", "NEA", "Engineering Council"],
      answer: "A",
      explanation: "According to the book, NEC's auditor is appointed by the Government of Nepal. Check the latest NEC Act for the current wording.",
    },
    // Q45
    {
      question: "In <class T>, what does T stand for?",
      options: ["Coherence Term", "Abstract Term", "Class Template", "Target Class"],
      answer: "C",
      explanation: "T belongs to C++ template syntax, so \"Class Template\" is the matching option. More exactly, T is the template's type parameter.",
    },
    // Q46
    {
      question: "What is the use of 'B' grade pencil?",
      options: ["Drawing lines", "Construction line", "Heavy sketching", "Shading"],
      answer: "D",
      explanation: "B pencils have soft, dark lead that suits shading. Harder H grades are used for fine drawing and construction lines.",
    },
    // Q47
    {
      question: "Interleaving is a type of ______ diversity.",
      options: ["Time", "Frequency", "Space", "Power"],
      answer: "A",
      explanation: "Interleaving sends neighbouring bits at different times, so a single short fade does not hit them all. That is time diversity.",
    },
    // Q48
    {
      question: "Superposition theorem is NOT applicable for:",
      options: ["Power circuits", "Voltage circuits", "Current circuits", "Resistive circuits"],
      answer: "C",
      explanation: "The book's answer is (c), current circuits.",
      note: "The usual textbook answer is power (a): power depends on the square of current or voltage, so it is not linear and cannot be added up source by source. Superposition does work for currents and voltages in linear circuits.",
    },
    // Q49
    {
      question: "The output of a JK Flip-flop with J = 1, K = 1, and a clock pulse frequency of 20 kHz will result in a frequency toggle of:",
      options: ["20 kHz", "10 kHz", "40 kHz", "5 kHz"],
      answer: "B",
      explanation: "With J = K = 1 the output flips once per clock pulse, so a full output cycle takes two pulses: 20/2 = 10 kHz.",
    },
    // Q50
    {
      question: "The Fourier Transform is used to convert a signal from the:",
      options: [
        "Frequency domain to Time domain",
        "Time domain to Frequency domain",
        "Time domain to Spatial domain",
        "Spatial domain to Time domain",
      ],
      answer: "B",
      explanation: "The forward Fourier transform goes from time to frequency. The inverse transform goes back from frequency to time.",
    },
    // Q51
    {
      question: "Find the SWR, if the reflection coefficient is 0.8.",
      options: ["4.5", "18", "5", "9"],
      answer: "D",
      explanation: "SWR = (1 + |Γ|)/(1 − |Γ|) = 1.8/0.2 = 9.",
    },
    // Q52
    {
      question: "What is the cardinality of the set A = {1, 2, 3, 4}?",
      options: ["4", "5", "3", "0"],
      answer: "A",
      explanation: "Cardinality is the number of elements in a set, and A has four.",
    },
    // Q53
    {
      question: "What is a B pencil primarily used for?",
      options: [
        "Creating fine, light lines for detailed writing",
        "Drawing, sketching, and shading",
        "Erasing mistakes on paper",
        "Marking permanent lines on surfaces",
      ],
      answer: "B",
      explanation: "The soft lead of a B pencil leaves dark, smooth marks, which is ideal for sketching and shading. 2B and 4B are softer and darker still.",
    },
    // Q54
    {
      question: "Two wires of the same length are made from the same material but have cross-sectional areas in the ratio of 1:4. What is the ratio of their resistances (R1:R2)?",
      options: ["1:2", "1:4", "4:1", "2:1"],
      answer: "C",
      explanation: "R is proportional to 1/A, so the ratio is reversed: R1:R2 = A2:A1 = 4:1.",
    },
    // Q55
    {
      question: "The prefix form of A - B / (C * D ^ E) is?",
      options: ["-/^ACBDE", "-ABCD^DE", "-A/B*C^DE", "-A/BC^DE"],
      answer: "C",
      explanation: "Work from the inside out: D^E → ^DE, then C * (D^E) → *C^DE, then B / (…) → /B*C^DE, and finally A − (…) → -A/B*C^DE.",
      note: "The book prints options (c) and (d) identically, without the *. Option (c) is shown here as the answer key writes it.",
    },
    // Q56
    {
      question: "The authority to appoint the members of the Nepal Engineering Council (NEC) is vested in:",
      options: ["The President of Nepal", "Government of Nepal", "The Ministry of Education", "The National Planning Commission"],
      answer: "B",
      explanation: "According to the book, the Government of Nepal appoints the Council's members. Check the latest NEC Act for the full details.",
    },
    // Q57
    {
      question: "What is the Network ID of the IP address 203.17.10.7/24?",
      options: ["203.17.10.7", "203.17.10.0", "203.17.10.255", "203.17.0.0"],
      answer: "B",
      explanation: "A /24 mask keeps the first three octets and sets the last to zero: 203.17.10.0. The address ending in .255 is this network's broadcast address.",
    },
    // Q58
    {
      question: "A finite automaton is used to recognize which type of grammar?",
      options: ["Context-Free Grammar", "Regular Grammar", "Context-Sensitive Grammar", "Unrestricted Grammar"],
      answer: "B",
      explanation: "Finite automata recognise exactly the regular languages, which are Type 3 in the Chomsky hierarchy. Context-free grammars need a pushdown automaton.",
    },
    // Q59
    {
      question: "What is the size of a private limited company in Nepal (minimum and maximum)?",
      options: ["3 and 25", "2 and 50", "5 and 50", "1 and 101"],
      answer: "D",
      explanation: "According to the book, a private company in Nepal can have from 1 up to 101 shareholders.",
    },
    // Q60
    {
      question: "Calculate the SWR (Standing Wave Ratio) and reflection coefficient if the characteristic impedance is 50 Ω and the impedance of the antenna is 75 Ω.",
      options: [
        "SWR = 1.5, Reflection coefficient = 0.2",
        "SWR = 2, Reflection coefficient = 0.5",
        "SWR = 3, Reflection coefficient = 0.6",
        "SWR = 1.8, Reflection coefficient = 0.3",
      ],
      answer: "A",
      explanation: "Γ = (75 − 50)/(75 + 50) = 25/125 = 0.2, and SWR = (1 + 0.2)/(1 − 0.2) = 1.5.",
    },
    // Q61
    {
      question: "If there are two conductors and the resistance of the small one is 40 Ω, if the area of the larger conductor is 4 times the small one, find its resistance.",
      options: ["10 Ω", "20 Ω", "40 Ω", "16 Ω"],
      answer: "A",
      explanation: "Taking the same length and material, 4 times the area means a quarter of the resistance: 40/4 = 10 Ω.",
    },
    // Q62
    {
      question: "What is the port of HTTP?",
      options: ["21", "80", "443", "25"],
      answer: "B",
      explanation: "HTTP uses port 80, while its secure version, HTTPS, uses port 443.",
    },
    // Q63
    {
      question: "What is the formula for cost overrun in project management?",
      options: [
        "Cost overrun = Actual Cost - Planned Cost",
        "Cost overrun = (Planned Cost / Actual Cost) x 100",
        "Cost overrun = Planned Cost + Buffer Cost",
        "Cost overrun = Total Cost - Overhead",
      ],
      answer: "A",
      explanation: "A cost overrun is the amount by which actual spending goes beyond the budget, so subtract the planned cost from the actual cost.",
    },
    // Q64
    {
      question: "If there are two conditions X and Y represented as (p + q) and (p + r), what is the relation among them?",
      options: ["X is a subset of Y", "Y is a subset of X", "X ∩ Y = 0", "None"],
      answer: "D",
      explanation: "q and r are independent, so neither condition contains the other. They are not disjoint either, because both are true whenever p is true. None of the relations fits.",
    },
    // Q65
    {
      question: "If there are 128 pages in the TLB header in 4-way set-associative and 4K words, what is the number of bits for the TLB header?",
      options: ["11", "20", "18", "21"],
      answer: "B",
      explanation: "A 4K page needs a 12-bit offset. Assuming a 32-bit virtual address, 32 − 12 = 20 bits remain for the virtual page number.",
      note: "The question does not give the address size; 32 bits is assumed to reach the book's answer. If only the tag is meant, the 5 set-index bits (128/4 = 32 sets) also come off, leaving 15.",
    },
    // Q66
    {
      question: "What does the <class T> represent?",
      options: ["Generic class", "Previous class", "Template class", "Terminal class"],
      answer: "C",
      explanation: "template <class T> begins a C++ template, where T stands for a type that is supplied later. \"Template class\" is the option that matches the syntax.",
    },
    // Q67
    {
      question: "If a JK flip-flop is supplied with 20 kHz input at both inputs 'J' and 'K', what is the output?",
      options: ["0", "1", "Square wave 20 kHz", "Square wave 10 kHz"],
      answer: "D",
      explanation: "The intended idea is toggle mode: the output changes state once per input cycle, so it is a square wave at half the frequency, 10 kHz.",
    },
    // Q68
    {
      question: "How to access component 'e' in a structure with nested elements?",
      options: ["p.e", "p->e", "p->z->e", "s.e"],
      answer: "C",
      explanation: "Here e sits inside the nested structure z, so you go through z first. p->z->e works when p points to the outer structure and z is itself a pointer.",
    },
    // Q69
    {
      question: "What is the duty cycle of an astable multivibrator?",
      options: ["50%", "25%", "75%", "100%"],
      answer: "A",
      explanation: "In a symmetrical astable multivibrator, the high and low times are equal, giving a 50% duty cycle.",
      note: "The book's key prints \"b) 50%\", but 50% is option (a) in this question.",
    },
    // Q70
    {
      question: "Which of the following protocols is responsible for reliable transfer of data?",
      options: ["TCP", "FTP", "UDP", "SIP"],
      answer: "A",
      explanation: "TCP numbers its segments, waits for acknowledgements and resends anything lost. UDP does none of this.",
    },
    // Q71
    {
      question: "What is the size of a public limited company in Nepal (minimum and maximum)?",
      options: ["3 and 25", "7 and no limit", "2 and 500", "5 and 100"],
      answer: "B",
      explanation: "According to the book, a public company needs at least 7 shareholders and has no upper limit.",
    },
    // Q72
    {
      question: "What does TLB stand for?",
      options: ["Translation Lookup Buffer", "Time Loop Buffer", "Table Load Balancer", "Transfer Logic Buffer"],
      answer: "A",
      explanation: "The TLB is a small, fast cache of recent virtual-to-physical address translations. Its usual full name is Translation Lookaside Buffer.",
    },
    // Q73
    {
      question: "In memory-mapped I/O, what is correct?",
      options: [
        "Memory & address have the same space",
        "Memory & address have separate space",
        "Memory and CPU share the same I/O",
        "CPU and device share identical ports",
      ],
      answer: "A",
      explanation: "In memory-mapped I/O, devices and memory share one address space, so ordinary memory instructions can also access devices. Isolated I/O uses a separate space.",
    },
    // Q74
    {
      question: "Which protocol is used to transfer file?",
      options: ["TCP", "FTP", "HTTP", "ICMP"],
      answer: "B",
      explanation: "FTP (File Transfer Protocol) is designed for moving files. It runs over TCP, which provides the reliable delivery underneath.",
    },
    // Q75
    {
      question: "How many bits are used to represent TLB page in a set-associative cache with 128 pages?",
      options: ["11", "15", "18", "32"],
      answer: "C",
      explanation: "The book's answer is 18 bits, but it shows no working.",
      note: "The question leaves out the address size, page size and associativity. In the well-known version (32-bit address, 4 KB pages, 128 entries, 4-way), the tag is 32 − 12 − 5 = 15 bits, option (b).",
    },
    // Q76
    {
      question: "What happens to the power if the modulation index is increased?",
      options: ["Power increases linearly", "Power decreases exponentially", "Power remains constant", "Power decreases linearly"],
      answer: "A",
      explanation: "In AM, a higher modulation index puts more power into the sidebands, so the total transmitted power goes up. (a) is the only option where it increases.",
      note: "The rise is not truly linear: for AM, Pt = Pc(1 + m²/2), which grows with the square of m. In FM, total power stays constant.",
    },
    // Q77
    {
      question: "How to send a character using structures in C?",
      options: ["Use struct with pointers", "Use unions", "Use arrays of structs", "Use nested structs"],
      answer: "A",
      explanation: "Put the character in a struct and pass a pointer to it. The function can then read or change the character without copying the whole structure.",
    },
    // Q78
    {
      question: "What is the purpose of a special processor?",
      options: [
        "To perform general-purpose computing",
        "To manage specific functions efficiently",
        "To increase the speed of networking",
        "To reduce energy consumption",
      ],
      answer: "B",
      explanation: "A special-purpose processor, such as a GPU or DSP, is designed around one type of work so that it does that work efficiently.",
    },
    // Q79
    {
      question: "Which layer is responsible for fragmenting packets into smaller units?",
      options: ["Application layer", "Transport layer", "Network layer", "Data link layer"],
      answer: "C",
      explanation: "IP, at the network layer, splits a packet into fragments when it is larger than the next link's MTU. The transport layer's similar job is called segmentation.",
    },
    // Q80
    {
      question: "What does Fourier Transformation do?",
      options: ["Time-domain to space-domain", "Time-domain to frequency-domain", "Frequency-domain to time-domain", "Space-domain to time-domain"],
      answer: "B",
      explanation: "It rewrites a time signal as the set of frequencies it contains. Option (c) is the inverse Fourier transform.",
    },
    // Q81
    {
      question: "Which component of a soft-switch is responsible for managing voice or video sessions?",
      options: ["Media gateway", "Call agent", "Signal router", "Session manager"],
      answer: "D",
      explanation: "The book names the session manager as the part that sets up, maintains and ends voice or video sessions.",
      note: "Many references give this call-control role to the call agent, also called the media gateway controller. Answer as the book does for this question.",
    },
    // Q82
    {
      question: "Interleaving is used to combat what type of diversity?",
      options: ["Time diversity", "Space diversity", "Frequency diversity", "Polarization diversity"],
      answer: "A",
      explanation: "Interleaving works by spreading data over time. Strictly, it provides time diversity and what it combats is burst errors from fading.",
    },
    // Q83
    {
      question: "Which header is responsible for error detection in IPv4?",
      options: ["Frame header", "Transport header", "Network header", "Checksum header"],
      answer: "C",
      explanation: "The IPv4 header is the network-layer header, and its Header Checksum field detects errors in that header. The checksum is a field, not a header of its own.",
    },
    // Q84
    {
      question: "Which is a time-sensitive task?",
      options: ["File transfer", "File download", "E-mail", "Mobile telephony"],
      answer: "D",
      explanation: "Phone calls happen in real time, so delay is noticed at once. The other three still work if data arrives a little late.",
    },
    // Q85
    {
      question: "Which is not a primary view?",
      options: ["Top", "Bottom", "Side", "Auxiliary"],
      answer: "D",
      explanation: "The primary (principal) views in engineering drawing are front, rear, top, bottom, left and right. An auxiliary view is drawn on an inclined plane to show a slanted face in its true shape.",
    },
    // Q86
    {
      question: "If the cash flow increases by a constant amount every year, which of the following series is it called?",
      options: ["Linear gradient", "Gradient", "Geometric", "Arithmetic"],
      answer: "D",
      explanation: "Adding the same amount each year makes an arithmetic series. A geometric series changes by a constant percentage instead.",
      note: "Engineering economics books also call this a linear (or arithmetic) gradient series, so option (a) describes the same thing. Answer as the book does for this question.",
    },
    // Q87
    {
      question: "Superposition Theorem is not used for the calculation of:",
      options: ["Voltage", "Current", "Power", "Resistance"],
      answer: "D",
      explanation: "The book's answer is (d). Superposition adds up the voltages and currents caused by each source, and resistance is a fixed property of the circuit, not a response to a source.",
      note: "The usual textbook answer is power (c), because power depends on the square of current or voltage and cannot be added source by source.",
    },
    // Q88
    {
      question: "Which wave is produced when we integrate a square wave?",
      options: ["Sinusoidal wave", "Triangular wave", "Step wave", "Ramp wave"],
      answer: "B",
      explanation: "Each flat half of the square wave integrates to a straight slope, first up and then down, which together make a triangular wave.",
    },
    // Q89
    {
      question: "Which type of circuit is used to implement logic gates?",
      options: ["Analog circuit", "Digital circuit", "Timer circuit", "Linear circuit"],
      answer: "B",
      explanation: "Logic gates work with two levels, 0 and 1, which is what defines a digital circuit.",
    },
    // Q90
    {
      question: "What is it called when you send information from main memory of one computer to another computer?",
      options: ["Data transmission", "Memory mapping", "Data sharing", "Synchronization"],
      answer: "A",
      explanation: "Sending data from one computer to another over a link is data transmission.",
    },
    // Q91
    {
      question: "Which is the incorrect statement about namespace?",
      options: [
        "Namespace has public and private access",
        "Namespace keyword is used at the beginning of the definition",
        "Namespace allows logical grouping",
        "Namespaces help avoid naming conflicts",
      ],
      answer: "A",
      explanation: "In C++, public and private are access specifiers for classes and structs, not for namespaces. The other three statements are true.",
    },
    // Q92
    {
      question: "In multiple inheritance, which object is used to access the elements of both base and derived classes?",
      options: ["Super object", "Derived object", "Base object", "This pointer"],
      answer: "B",
      explanation: "A derived object holds its own members plus those inherited from every base class. A base object knows nothing about the derived class's members.",
    },
    // Q93
    {
      question: "What contains the threads of execution?",
      options: ["Process", "Thread", "Operating System", "Kernel"],
      answer: "A",
      explanation: "A process holds one or more threads, which share its memory and open files. The operating system schedules them but is not their container.",
    },
    // Q94
    {
      question: "In memory-mapped I/O, which statement is correct?",
      options: [
        "Memory and I/O addresses have the same space",
        "I/O devices use unique addresses",
        "CPU cannot access I/O directly",
        "Hardware controls memory entirely",
      ],
      answer: "A",
      explanation: "Device registers are given addresses inside the normal memory address space, so the CPU reads and writes them just like memory.",
    },
    // Q95
    {
      question: "Who appoints the registrar of NEC?",
      options: ["Nepal Engineering Association", "Office of the Auditor General", "Nepal Engineering Council itself", "Government of Nepal"],
      answer: "D",
      explanation: "According to the book, NEC's registrar is appointed by the Government of Nepal. Check the latest NEC Act for the current wording.",
    },
    // Q96
    {
      question: "An institution willing to teach engineering should take permission from which authority first?",
      options: ["Ministry of Education", "Nepal Engineering Council", "Tribhuvan University", "University Grants Commission"],
      answer: "B",
      explanation: "The book's answer is NEC, the body that recognises engineering institutions and their programs.",
    },
    // Q97
    {
      question: "How many types of cardinality are there?",
      options: ["2", "3", "4", "5"],
      answer: "C",
      explanation: "In database relationships there are four: one-to-one, one-to-many, many-to-one and many-to-many.",
    },
    // Q98
    {
      question: "How many types of shedding are there?",
      options: ["2", "3", "4", "5"],
      answer: "B",
      explanation: "The book's answer is 3, with no working shown.",
      note: "\"Shedding\" may be a misprint for \"shading\". Computer graphics has three common shading models, which fits the answer: flat, Gouraud and Phong.",
    },
    // Q99
    {
      question: "Where is the next instruction in a microprocessor stored?",
      options: ["Program counter", "Instruction register", "Accumulator", "ALU"],
      answer: "A",
      explanation: "The program counter holds the address of the next instruction to fetch. The instruction register holds the one being executed now.",
    },
    // Q100
    {
      question: "Full form of \"RASP\" (Networking) is:",
      options: [
        "Runtime Application Self-Protection",
        "Reliable Address and Service Provision",
        "Routing Application Service Protocol",
        "Random Address Service Protocol",
      ],
      answer: "A",
      explanation: "RASP is a security tool that runs inside an application, watching its behaviour and blocking attacks as they happen.",
    },
  ],
};