import { ModuleData } from '../types/textbook';

export const MODULES_1_4: ModuleData[] = [
  // =========================================================================
  // MODULE 1: INTRODUCTION TO COMPUTERS
  // =========================================================================
  {
    id: 'module-1',
    number: 1,
    partNumber: 1,
    title: 'Introduction to Computers',
    duration: '2 Weeks',
    level: 'Beginner',
    introduction:
      'Welcome to your very first module at Junior Computer Mastery Academy! Every great digital builder starts with curiosity. In this module, you will discover what a computer truly is, how raw facts become useful information, how computers grew from wooden beads to pocket-sized smartphones, and how computers help people around the world every single day.',
    objectives: [
      'Define a computer in your own words without reading from the textbook.',
      'Explain the difference between raw data and useful information with examples.',
      'Describe the five generations of computers from early counting tools to modern devices.',
      'Identify seven types of computers and match each one to a real-life job.',
      'List eight everyday sectors where computers are used.',
      'Explain five advantages and three challenges or disadvantages of computers.',
    ],
    chapters: [
      {
        id: 'm1-ch1',
        number: 'Chapter 1',
        title: 'Understanding Computers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Have you ever watched a shopkeeper add up prices on a machine, or seen a doctor check your temperature on a glowing screen? Behind those clever tools sits a computer. A computer is an electronic machine that accepts raw data, processes it using stored instructions, produces useful information, and saves it for future use.',
          },
          {
            type: 'vocab',
            terms: [
              { term: 'Computer', meaning: 'An electronic machine that takes in data, works on it according to instructions, gives out useful results, and stores information.' },
              { term: 'Data', meaning: 'Raw, unorganised facts, numbers, letters, or symbols before they are processed—for example, the numbers 80, 75, and 85 on their own.' },
              { term: 'Information', meaning: 'Processed and organised data that now makes clear sense—for example, "John scored an average of 80 marks in his exam."' },
              { term: 'Process', meaning: 'The thinking or calculating work a computer does to turn raw data into useful information.' },
            ],
          },
          {
            type: 'diagram',
            id: 'ipo-cycle',
            label: 'Fig 1.2',
            caption: 'Every computer follows four simple steps: Input, Process, Output, and Storage (the IPO cycle).',
          },
          {
            type: 'subheading',
            text: 'How Data Becomes Information (An Everyday Comparison)',
          },
          {
            type: 'paragraph',
            text: 'Think about baking a cake in your kitchen. Flour, sugar, eggs, and butter sitting separately on the table are like raw data—helpful ingredients, yet not a cake! Mixing and baking them in the oven is processing. The warm, finished cake placed on a plate is information—something meaningful and ready to enjoy.',
          },
          {
            type: 'subheading',
            text: 'Characteristics of Computers',
          },
          {
            type: 'list',
            items: [
              'Speed: Computers perform millions of calculations in a single second—much faster than the human brain doing long sums by hand.',
              'Accuracy: When given correct data and clear instructions, computers do not make careless spelling or arithmetic mistakes.',
              'Diligence: Unlike people, computers never grow tired, sleepy, or bored when repeating the same job a thousand times.',
              'Storage: A tiny chip inside a modern laptop can hold thousands of books, photos, songs, and school projects.',
              'Versatility: One computer can help you write a story in the morning, calculate maths averages at noon, and code a game in the afternoon.',
              'Automation: Once started, a computer follows a list of instructions step by step automatically.',
            ],
          },
          {
            type: 'callout',
            variant: 'real-life',
            title: 'Why People and Students Use Computers',
            items: [
              'Students use computers to type neat assignments, watch science explanations, practise multiplication tables, learn touch typing, and design creative projects.',
              'Families and workers use computers to write letters, keep budgets, talk with relatives far away, and read the latest news safely.',
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Did You Know? (Origins of the Word "Computer")',
            items: [
              'Over 300 years ago, the word "computer" was actually a job title for a HUMAN mathematician who sat at a wooden desk doing long arithmetic calculations by hand!',
              'Modern electronic computers took over that name because they compute the exact same kinds of sums millions of times faster without making tired errors.',
            ],
          },
          {
            type: 'callout',
            variant: 'revision',
            title: 'Chapter 1 Revision Corner',
            items: [
              'What are the four stages of the IPO cycle in order? (Input → Process → Output → Storage)',
              'Give two examples of raw data from your classroom and turn them into useful information.',
              'Name any four characteristics of a computer.',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself',
            items: [
              'Write down one everyday problem at home (such as planning a family shopping list) and explain what the Input, Process, Output, and Storage would be if a computer helped you.',
            ],
          },
          {
            type: 'callout',
            variant: 'think',
            title: 'Think About It',
            items: [
              'If a student types the wrong numbers into a calculator—say 4 + 5 instead of 40 + 5—is the mistake the computer’s fault or the human’s fault? (Computer scientists call this GIGO: Garbage In, Garbage Out!)',
            ],
          },
        ],
      },
      {
        id: 'm1-ch2',
        number: 'Chapter 2',
        title: 'History of Computers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Computers did not always look like sleek laptops! Long before electricity existed, human beings invented clever tools to count sheep, measure grain, and track days of the year. First came fingers, pebbles, tally marks on cave walls, and knotted ropes—these were our earliest counting devices.',
          },
          {
            type: 'paragraph',
            text: 'Around 4,000 years ago, people invented the abacus—a wooden frame holding rows of sliding beads. Skilled users can still add, subtract, multiply, and divide rapidly on an abacus today. In the 1600s and 1800s, inventors such as Blaise Pascal and Charles Babbage created mechanical calculators using metal gears. Charles Babbage is honoured as the "Father of the Computer" because his Analytical Engine inspired modern computing, and Ada Lovelace wrote the world’s first computer algorithm.',
          },
          {
            type: 'diagram',
            id: 'computer-generations',
            label: 'Fig 1.1',
            caption: 'Over eight decades, computers shrank from entire rooms to tiny chips faster than millions of early machines combined.',
          },
          {
            type: 'table',
            caption: 'Table 1.1 — The Five Generations of Computers',
            headers: ['Generation', 'Approximate Period', 'Main Technology', 'Key Features'],
            rows: [
              ['First Generation', '1940–1956', 'Vacuum tubes', 'Huge (filled whole rooms), very hot, used lots of electricity (e.g. ENIAC).'],
              ['Second Generation', '1956–1963', 'Transistors', 'Smaller, faster, cooler, and more reliable than vacuum tubes.'],
              ['Third Generation', '1964–1971', 'Integrated Circuits (ICs)', 'Multiple transistors packed onto silicon chips; keyboards and monitors appeared.'],
              ['Fourth Generation', '1971–Present', 'Microprocessors', 'An entire CPU placed on one chip; personal desktop computers and laptops began.'],
              ['Fifth Generation', 'Present–Future', 'Artificial Intelligence (AI)', 'Smart systems that understand speech, recognise images, and assist humans.'],
            ],
          },
          {
            type: 'subheading',
            text: 'Modern Computers: Laptops, Tablets, and Smartphones',
          },
          {
            type: 'paragraph',
            text: 'Once microprocessors became small and affordable, computers moved off giant laboratory floors and onto school desks and into backpacks. First came desktop computers, then folding laptops with built-in batteries, followed by touch-screen tablets and smartphones that combine a phone, camera, map, and pocket computer in one hand.',
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Did You Know?',
            items: [
              'The smartphone in an adult’s pocket today is millions of times more powerful than the computer used to guide astronauts to the Moon in 1969!',
              'The first computer bug was literally a real moth found stuck inside a giant relay switch in 1947! That is why fixing errors in programmes is still called "debugging" today.',
            ],
          },
          {
            type: 'subheading',
            text: 'From Room-Sized Machines to Pocket Computers',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              '1940s–1950s (First Gen): ENIAC weighed nearly 30 tonnes and filled an entire classroom—yet it could not save photos or run Word!',
              '1970s–1980s (Personal Computers): Microprocessors made home desktop PCs affordable for families and schools for the first time.',
              '1990s–2000s (Laptops): Folding screens, trackpads, and rechargeable batteries let learners carry computers inside backpacks.',
              '2007–Present (Tablets & Smartphones): Multi-touch glass screens combined a camera, GPS map, music player, web browser, and telephone into one flat pocket device.',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Family History Talk',
            items: [
              'Ask a parent or grandparent what the FIRST computer or mobile phone they ever used looked like. Write three differences between that machine and a laptop today.',
            ],
          },
        ],
      },
      {
        id: 'm1-ch3',
        number: 'Chapter 3',
        title: 'Types of Computers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Not all computers look the same because different jobs need different sizes and speeds. A computer that predicts hurricanes for an entire country needs far more power than a computer used to type a birthday card.',
          },
          {
            type: 'table',
            caption: 'Table 1.2 — Seven Main Types of Computers',
            headers: ['Type', 'Size & Portability', 'Typical Uses'],
            rows: [
              ['Desktop Computer', 'Stays on a desk with separate monitor, tower, keyboard, and mouse.', 'School labs, offices, home study desks, graphic design.'],
              ['Laptop Computer', 'Folding portable computer with built-in screen, keyboard, touchpad, and battery.', 'Students, teachers, travellers, remote workers.'],
              ['Tablet Computer', 'Flat, lightweight touchscreen computer with no attached keyboard.', 'Reading e-books, drawing with a stylus, educational apps.'],
              ['Smartphone', 'Fits in a pocket; runs apps and makes phone calls.', 'Communication, maps, photography, quick learning checks.'],
              ['Server', 'Powerful computer stored in racks that serves files and websites to many users.', 'Running school websites, cloud folders, email, and games.'],
              ['Mainframe Computer', 'Very large, extremely reliable system handling thousands of transactions at once.', 'Major banks, airlines, and national census offices.'],
              ['Supercomputer', 'Fastest and largest computer on Earth—fills giant halls.', 'Weather forecasting, space exploration, medical research.'],
            ],
          },
        ],
      },
      {
        id: 'm1-ch4',
        number: 'Chapter 4',
        title: 'Uses of Computers in Everyday Life',
        blocks: [
          {
            type: 'paragraph',
            text: 'Look around your town or city and you will notice computers quietly helping almost every profession work faster and more accurately.',
          },
          {
            type: 'list',
            items: [
              'Education: Digital textbooks, interactive maths quizzes, virtual science experiments, typing tutors, and online research.',
              'Banking: Automated Teller Machines (ATMs), recording deposits safely, mobile transfers, and preventing accounting errors.',
              'Hospitals: Storing patient medical records, reading X-rays and scans, monitoring heartbeats, and scheduling appointments.',
              'Communication: Sending emails, video calling family abroad, sharing school announcements, and instant messaging.',
              'Entertainment: Watching educational cartoons, listening to music, playing thoughtful strategy games, and editing family videos.',
              'Transportation: Flight booking, air-traffic control, train timetables, GPS maps, and traffic lights.',
              'Business: Supermarket barcode scanners, printing receipts, designing adverts, and tracking shop stock.',
              'Scientific Research: Predicting rainfall, analysing DNA, tracking wildlife, and controlling space telescopes.',
            ],
          },
        ],
      },
      {
        id: 'm1-ch5',
        number: 'Chapter 5',
        title: 'Advantages and Disadvantages of Computers',
        blocks: [
          {
            type: 'subheading',
            text: 'Key Advantages',
          },
          {
            type: 'list',
            items: [
              'Speed: Finishes complex calculations and typing tasks rapidly.',
              'Accuracy: Produces dependable results when fed correct inputs.',
              'Storage: Keeps thousands of documents neatly without filling wooden cabinets.',
              'Reliability: Works consistently without fatigue.',
              'Automation: Repeats routine jobs (like checking attendance totals) automatically.',
            ],
          },
          {
            type: 'subheading',
            text: 'Challenges and Disadvantages (And How to Stay Safe)',
          },
          {
            type: 'list',
            items: [
              'Cybercrime: Dishonest people sometimes try to steal passwords, money, or private photos online. Always follow safety rules!',
              'Computer Addiction: Spending too many hours gaming or watching videos takes time away from reading, homework, sports, and family.',
              'Health Challenges: Sitting poorly for too long causes eye strain, neck pain, sore wrists, and headaches.',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'The 20–20–20 Healthy Eyes Rule',
            items: [
              'Every 20 minutes spent looking at a screen, look at an object at least 20 feet (6 metres) away for 20 seconds.',
              'Sit upright with both feet flat on the floor and take regular active breaks outdoors.',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistakes in Module 1',
            items: [
              'Thinking only a desktop PC counts as a computer — smartphones, ATMs, tablets, and smart TVs are computers too!',
              'Thinking a computer is "smarter than humans" — computers are faster at maths and memory, yet humans have creativity, kindness, moral judgement, and imagination.',
            ],
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Module 1 Classroom Activities',
            items: [
              'Identify five types of computers you have seen at home, in school, or in pictures.',
              'Write down ten places in your community where computers are used.',
              'In your notebook, draw a desktop computer and label its monitor, system unit, keyboard, and mouse.',
              'Explain five ways a computer helps you become a better student.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Assessment Checkpoint: Ask the student to close this textbook and explain in two or three clear sentences what a computer is, naming one input, one process, and one output example.',
              'Tip for Home: Agree together on healthy screen-time boundaries (for example, 45–60 minutes of learning time followed by active outdoor play).',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which of the following best defines a computer?', options: ['A wooden box for keeping books', 'An electronic machine that processes data into information', 'A machine that only plays music', 'A manual writing board'], correctIndex: 1, explanation: 'A computer accepts data, processes it with instructions, outputs information, and stores it.' },
        { question: 'Raw, unorganised facts and numbers are called:', options: ['Information', 'Outputs', 'Data', 'Software'], correctIndex: 2, explanation: 'Data consists of raw facts before processing.' },
        { question: 'Which ancient tool used sliding beads on a wooden frame for counting?', options: ['Keyboard', 'Abacus', 'Monitor', 'Scanner'], correctIndex: 1, explanation: 'The abacus is one of the earliest counting devices.' },
        { question: 'First-generation computers used which main technology?', options: ['Microprocessors', 'Transistors', 'Vacuum tubes', 'Artificial intelligence'], correctIndex: 2, explanation: 'First-generation machines (1940–1956) used large glass vacuum tubes.' },
        { question: 'Who is famously honoured as the "Father of the Computer"?', options: ['Charles Babbage', 'Isaac Newton', 'Thomas Edison', 'Albert Einstein'], correctIndex: 0, explanation: 'Charles Babbage designed the Analytical Engine.' },
        { question: 'Which type of computer is the fastest and used for weather forecasting?', options: ['Tablet', 'Smartphone', 'Supercomputer', 'Desktop'], correctIndex: 2, explanation: 'Supercomputers perform vast numbers of calculations per second.' },
        { question: 'What does GIGO stand for?', options: ['Good Input, Good Output', 'Garbage In, Garbage Out', 'Great Internet, Great Office', 'Go Inside, Get Out'], correctIndex: 1, explanation: 'Wrong input always leads to wrong output.' },
        { question: 'Which of these is a disadvantage of excessive computer use?', options: ['High accuracy', 'Fast storage', 'Eye strain and poor posture', 'Automation'], correctIndex: 2, explanation: 'Too much screen time harms eyes and posture if breaks are skipped.' },
        { question: 'Which generation introduced microprocessors on a single chip?', options: ['First', 'Second', 'Third', 'Fourth'], correctIndex: 3, explanation: 'Fourth-generation computers brought personal desktops and laptops using microprocessors.' },
        { question: 'In hospitals, computers are mainly used to:', options: ['Bake bread', 'Store patient records and read scans', 'Paint classroom walls', 'Grow vegetables'], correctIndex: 1, explanation: 'Doctors rely on computers for accurate patient records and scans.' },
      ],
      shortAnswers: [
        { question: 'Define a computer in your own words.', answer: 'A computer is an electronic machine that accepts raw data, processes it according to instructions, produces useful information, and stores it for later use.' },
        { question: 'State one difference between data and information.', answer: 'Data is raw and unorganised (e.g. 80, 75, 85), whereas information is processed and meaningful (e.g. "Average score is 80").' },
        { question: 'Name three characteristics of a computer.', answer: 'Speed, accuracy, storage, reliability, diligence, versatility, or automation (any three).' },
        { question: 'Mention four places where computers are used.', answer: 'Schools, banks, hospitals, supermarkets, airports, offices, or homes (any four).' },
        { question: 'List two healthy habits when using a computer.', answer: 'Follow the 20–20–20 eye rule and sit upright with regular movement breaks.' },
      ],
      practicalTasks: [
        'Point to or name five types of computers from real life or textbook pictures.',
        'Sort a list of 6 items into "Raw Data" and "Useful Information".',
        'Draw a desktop computer in your notebook and label four main parts.',
        'Demonstrate the correct upright sitting posture at a study desk.',
        'Explain verbally to your teacher what a computer is without reading from the book.',
      ],
      assignment: 'Interview a parent, teacher, or shopkeeper. Write five sentences describing how they use a computer, tablet, or smartphone in their daily work.',
      moduleTestTitle: 'Module 1 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Draw and label the four stages of the IPO cycle (4 marks).',
        'List the five generations of computers with their main component (5 marks).',
        'Distinguish between a laptop, a server, and a supercomputer (6 marks).',
        'Give three advantages and two disadvantages of using computers (5 marks).',
      ],
      markingGuide: [
        'IPO cycle: 1 mark each for Input, Process, Output, Storage in correct order.',
        'Generations: 1 mark each for Vacuum Tubes, Transistors, Integrated Circuits, Microprocessors, AI.',
        'Types: 2 marks each for accurate size/use distinction.',
        'Advantages/Disadvantages: 1 mark per clear, relevant point.',
      ],
    },
    summary:
      'A computer turns raw data into meaningful information through Input, Process, Output, and Storage. Over five generations, computers evolved from room-sized vacuum-tube machines into fast laptops, tablets, smartphones, servers, mainframes, and supercomputers that power schools, banks, hospitals, transport, and science.',
    keyPoints: [
      'Data = raw facts; Information = processed, meaningful facts.',
      'Computers are fast, accurate, reliable, and store huge amounts of work.',
      'Charles Babbage designed the Analytical Engine; fifth-generation computers use AI.',
      'Always balance screen time with outdoor play, good posture, and eye breaks.',
    ],
  },

  // =========================================================================
  // MODULE 2: COMPUTER HARDWARE
  // =========================================================================
  {
    id: 'module-2',
    number: 2,
    partNumber: 2,
    title: 'Computer Hardware',
    duration: '1 Week',
    level: 'Beginner',
    introduction:
      'Every physical piece of a computer that you can see and touch is called hardware. Just as a bicycle needs wheels, pedals, a chain, and handlebars to move, a computer needs input, output, processing, storage, memory, and port hardware to work smoothly.',
    objectives: [
      'Define computer hardware and explain why physical components are essential.',
      'Classify devices correctly as Input, Output, Processing, or Storage.',
      'Explain the roles of the CPU, Motherboard, Processor, and GPU.',
      'Distinguish clearly between RAM (temporary working memory) and Secondary Storage.',
      'Identify USB, HDMI, Audio, Ethernet, and Charging ports safely.',
    ],
    chapters: [
      {
        id: 'm2-ch1',
        number: 'Chapter 1',
        title: 'Understanding Computer Hardware',
        blocks: [
          {
            type: 'paragraph',
            text: 'Computer hardware refers to all the physical, touchable parts of a computer system—both outside the case (like the monitor and mouse) and hidden inside it (like the processor chip and memory sticks). Without hardware, computer programmes would have nowhere to run, no way to receive your commands, and no screen to display your work.',
          },
          {
            type: 'diagram',
            id: 'desktop-hardware',
            label: 'Fig 2.1',
            caption: 'A classic desktop computer joins together input devices, output devices, and a system unit holding the brain and storage.',
          },
        ],
      },
      {
        id: 'm2-ch2',
        number: 'Chapter 2',
        title: 'Input Devices',
        blocks: [
          {
            type: 'paragraph',
            text: 'An input device sends data, text, pictures, sounds, or commands INTO the computer so it knows what you want it to do.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Keyboard: Lets you type letters, numbers, punctuation, and shortcuts.',
              'Mouse: Moves the pointer on screen to click, select, drag, and scroll.',
              'Scanner: Captures printed paper photos or documents as digital files.',
              'Microphone: Records your voice or music into the computer.',
              'Webcam: Captures live video and photos for lessons and video calls.',
              'Joystick: Used to steer characters and vehicles in games and flight simulators.',
              'Touchscreen: Lets you give commands directly by tapping the glass screen with your finger or stylus.',
            ],
          },
        ],
      },
      {
        id: 'm2-ch3',
        number: 'Chapter 3',
        title: 'Output Devices',
        blocks: [
          {
            type: 'paragraph',
            text: 'An output device brings processed information OUT of the computer so humans can see, hear, or hold it on paper.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Monitor: Displays words, pictures, videos, and games on a screen (soft copy).',
              'Printer: Produces ink-on-paper copies of documents and drawings (hard copy).',
              'Speakers: Play music, video audio, and sound effects aloud for a room.',
              'Headphones: Let one learner listen privately without disturbing classmates.',
              'Projector: Enlarges the computer screen onto a classroom wall or whiteboard.',
            ],
          },
          {
            type: 'table',
            caption: 'Table 2.1 — Quick Comparison: Input vs Output Devices',
            headers: ['Direction', 'Common Examples', 'Everyday Analogy'],
            rows: [
              ['Input (Into PC)', 'Keyboard, Mouse, Scanner, Microphone, Webcam, Joystick', 'Your eyes and ears taking in information'],
              ['Output (Out of PC)', 'Monitor, Printer, Speakers, Headphones, Projector', 'Your voice or handwriting sharing answers'],
            ],
          },
        ],
      },
      {
        id: 'm2-ch4',
        number: 'Chapter 4',
        title: 'Processing Devices',
        blocks: [
          {
            type: 'paragraph',
            text: 'Inside the system unit (or beneath a laptop’s keyboard) sit the electronic components that actually think, calculate, and draw graphics.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Central Processing Unit (CPU): Known as the "brain" of the computer—it fetches instructions, performs calculations, and directs every other component.',
              'Motherboard: The large main green circuit board that connects the CPU, RAM, storage, ports, and power together like a city road network.',
              'Processor: The silicon microchip inside the CPU socket (such as Intel Core, AMD Ryzen, or Apple M-series chips) that executes billions of tiny steps per second.',
              'Graphics Processing Unit (GPU): A specialist processor dedicated to drawing crisp pictures, smooth 3D games, animations, and videos.',
            ],
          },
        ],
      },
      {
        id: 'm2-ch5',
        number: 'Chapter 5',
        title: 'Storage Devices',
        blocks: [
          {
            type: 'paragraph',
            text: 'Storage devices keep your files, school projects, photos, and operating system safe even after you switch the computer OFF.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Hard Disk Drive (HDD): Uses spinning magnetic discs; holds large amounts of data at low cost, though it is slower and delicate if dropped.',
              'Solid State Drive (SSD): Stores data on fast flash memory chips with no moving parts—laptops with SSDs start up in seconds!',
              'USB Flash Drive (Memory Stick): Pocket-sized portable storage for carrying assignments between home and school.',
              'Memory Card (SD / microSD): Tiny storage card used inside digital cameras, tablets, and smartphones.',
              'Optical Disc (CD / DVD / Blu-ray): Flat shiny round discs read by a laser beam—less common on modern laptops today.',
            ],
          },
        ],
      },
      {
        id: 'm2-ch6',
        number: 'Chapter 6',
        title: 'Computer Memory: RAM, ROM, Primary & Secondary',
        blocks: [
          {
            type: 'paragraph',
            text: 'Imagine doing your homework at a wooden desk next to a tall bookshelf. The desktop where your open workbook and pencil sit right now is like RAM—fast to reach, limited in size, and cleared tidy when you finish! The bookshelf holding all your notebooks even when the lights go out is like Secondary Storage (HDD or SSD).',
          },
          {
            type: 'table',
            caption: 'Table 2.2 — Memory & Storage Explained',
            headers: ['Memory Type', 'Category', 'What Happens When Power Turns Off?'],
            rows: [
              ['RAM (Random Access Memory)', 'Primary Memory', 'Volatile — everything unsaved is cleared immediately. Holds currently open apps.'],
              ['ROM (Read-Only Memory)', 'Primary Memory', 'Non-volatile — keeps permanent start-up instructions safely.'],
              ['SSD / HDD / Flash Drive', 'Secondary Memory (Storage)', 'Non-volatile — keeps saved files, photos, and apps permanently.'],
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistake: Confusing RAM with Storage',
            items: [
              'Students sometimes ask, "If I have 16 GB of RAM, can I save 16 GB of photos there?" No! RAM only holds open programmes while the computer is ON. Always save files to your SSD, HDD, or flash drive.',
            ],
          },
        ],
      },
      {
        id: 'm2-ch7',
        number: 'Chapter 7',
        title: 'Computer Ports',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ports are the shaped sockets along the edges of a laptop or back of a desktop tower where cables and accessories plug in.',
          },
          {
            type: 'diagram',
            id: 'computer-ports',
            label: 'Fig 2.2',
            caption: 'Never force a plug into a port—always match the shape gently before pushing.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'USB Ports (USB-A rectangular / USB-C oval): Connect mice, keyboards, flash drives, printers, and phones.',
              'HDMI Port: Sends clear picture and sound to a TV, monitor, or classroom projector.',
              'Audio Ports (3.5mm round jack): Plug in headphones, speakers, or a microphone.',
              'Ethernet Port: Connects a network cable for fast, reliable wired internet.',
              'Charging Port: Supplies electrical power to recharge a laptop battery safely.',
            ],
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Hands-On Hardware Lab',
            items: [
              'Examine the sides of a laptop and locate at least three different ports.',
              'Plug a wired or wireless mouse receiver gently into a USB port and test moving the pointer.',
              'Insert a USB flash drive safely, inspect it in File Explorer, then ask your teacher to show you "Eject".',
              'Explain aloud using the desk-and-bookshelf comparison why RAM differs from an SSD.',
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Did You Know? (How Fast Is a CPU?)',
            items: [
              'A modern 3 GHz laptop processor performs roughly THREE BILLION tiny clock ticks every single second—so fast that light barely travels 10 centimetres between two ticks!',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Port Detective',
            items: [
              'Look at the HDMI port and the USB-A port side by side. Sketch both shapes in your notebook and label one device that plugs into each.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Never open a desktop power supply unit (PSU) with children. Use pictures or unplugged low-voltage accessories (mice, flash drives, HDMI cables) for safe hands-on identification.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What is computer hardware?', options: ['Songs played on a computer', 'Physical, touchable parts of a computer', 'Websites on the internet', 'Typed stories'], correctIndex: 1, explanation: 'Hardware includes all physical parts you can see and touch.' },
        { question: 'Which of the following is an INPUT device?', options: ['Printer', 'Speakers', 'Microphone', 'Projector'], correctIndex: 2, explanation: 'A microphone sends sound into the computer.' },
        { question: 'A printer creates a:', options: ['Hard copy', 'Soft copy', 'Sound file', 'USB port'], correctIndex: 0, explanation: 'Printed paper output is called a hard copy.' },
        { question: 'Which component is called the "brain" of the computer?', options: ['Mouse', 'CPU', 'Monitor', 'Flash drive'], correctIndex: 1, explanation: 'The Central Processing Unit executes instructions and calculations.' },
        { question: 'Which device connects all internal components together?', options: ['Scanner', 'Motherboard', 'Headphones', 'Joystick'], correctIndex: 1, explanation: 'The motherboard links CPU, RAM, storage, and ports.' },
        { question: 'Which processor specialises in drawing graphics and 3D games?', options: ['GPU', 'USB', 'HDMI', 'DVD'], correctIndex: 0, explanation: 'The Graphics Processing Unit handles images, animations, and video rendering.' },
        { question: 'Which storage drive is faster and has NO moving parts?', options: ['HDD', 'SSD', 'Optical disc', 'Tape'], correctIndex: 1, explanation: 'Solid State Drives use fast flash chips with no spinning discs.' },
        { question: 'What happens to data in RAM when the computer loses power?', options: ['It prints automatically', 'It is cleared (lost)', 'It turns into a PDF', 'It moves to the projector'], correctIndex: 1, explanation: 'RAM is volatile temporary working memory.' },
        { question: 'Which port sends video and audio to a classroom projector or TV?', options: ['Audio jack', 'HDMI port', 'Ethernet port', 'Charging port'], correctIndex: 1, explanation: 'HDMI transmits high-definition picture and sound.' },
        { question: 'Which port accepts a wired internet cable?', options: ['Ethernet port', 'Microphone jack', 'HDMI port', 'SD card slot'], correctIndex: 0, explanation: 'Ethernet cables connect PCs directly to routers.' },
      ],
      shortAnswers: [
        { question: 'Name three input devices and three output devices.', answer: 'Input: Keyboard, Mouse, Microphone. Output: Monitor, Printer, Speakers.' },
        { question: 'What is the job of the motherboard?', answer: 'It connects and allows communication between the CPU, RAM, storage drives, ports, and power.' },
        { question: 'Explain the difference between RAM and Secondary Storage.', answer: 'RAM temporarily holds currently open work and clears when switched off; secondary storage (SSD/HDD) saves files permanently.' },
        { question: 'Why is an SSD better than an HDD for carrying in a school bag?', answer: 'An SSD is faster and has no fragile spinning parts, so it handles movement much better.' },
        { question: 'Why must you never force a USB plug into a port?', answer: 'Forcing a plug upside down or into the wrong port can bend pins and permanently damage both the cable and computer.' },
      ],
      practicalTasks: [
        'Identify 15 computer components from textbook diagrams or classroom hardware.',
        'Connect a mouse to a USB port cleanly and test clicking.',
        'Connect a flash drive, confirm it appears on screen, and safely eject it.',
        'Point out the charging port, audio jack, and HDMI port on a laptop.',
        'Sort 8 pictured devices into Input, Output, Processing, and Storage.',
      ],
      assignment: 'Create a two-column chart in your notebook showing 5 Hardware Items found at home or school and noting whether each is Input, Output, or Storage.',
      moduleTestTitle: 'Module 2 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Classify Keyboard, Printer, CPU, RAM, SSD, Webcam, Speakers, and HDMI Cable into their correct category (8 marks).',
        'Explain why ROM is needed when starting a computer (3 marks).',
        'Compare HDD and SSD in two sentences (4 marks).',
        'List five computer ports and state one accessory that connects to each (5 marks).',
      ],
      markingGuide: [
        '1 mark per correct hardware classification.',
        'ROM holds permanent start-up instructions.',
        'SSD: faster, no moving parts; HDD: spinning disc, usually cheaper per gigabyte.',
        '1 mark per port + matching accessory.',
      ],
    },
    summary:
      'Hardware includes every physical component of a computer: input devices send data in, processing chips (CPU/GPU/motherboard) calculate and draw, output devices display results, RAM provides fast temporary working space, ROM stores start-up rules, secondary storage keeps files permanently, and ports connect accessories safely.',
    keyPoints: [
      'Hardware = physical parts you can touch.',
      'CPU is the brain; GPU handles graphics; Motherboard connects everything.',
      'RAM forgets when power is off; SSD/HDD remembers saved files.',
      'Never force plugs into USB, HDMI, Audio, Ethernet, or charging ports.',
    ],
  },

  // =========================================================================
  // MODULE 3: COMPUTER SOFTWARE
  // =========================================================================
  {
    id: 'module-3',
    number: 3,
    partNumber: 2,
    title: 'Computer Software',
    duration: '1 Week',
    level: 'Beginner',
    introduction:
      'If hardware is the body of the computer, software is the set of instructions that tells that body what to do! Without software, even the most expensive laptop would sit silently displaying a blank black screen.',
    objectives: [
      'Define computer software and contrast it clearly with hardware.',
      'Distinguish between System Software and Application Software.',
      'Explain Operating Systems, Utility Programmes, and Device Drivers.',
      'Recognise the uses of nine key software applications used in this course.',
    ],
    chapters: [
      {
        id: 'm3-ch1',
        number: 'Chapter 1',
        title: 'Understanding Software & Its Categories',
        blocks: [
          {
            type: 'paragraph',
            text: 'Computer software is a collection of programmes, apps, and step-by-step instructions that tell hardware how to perform tasks. You cannot pick software up in your hand like a mouse—instead, you see it working on your screen when you type an essay, paint a flag, or watch a science lesson.',
          },
          {
            type: 'vocab',
            terms: [
              { term: 'Hardware vs Software', meaning: 'Hardware is the physical machine (like a piano). Software is the sheet music telling the machine what tune to play.' },
              { term: 'System Software', meaning: 'Core software that runs the computer hardware itself and prepares it for user apps (e.g. Windows, utility tools, device drivers).' },
              { term: 'Application Software', meaning: 'Programmes built to help people perform specific tasks like writing, calculating, drawing, or browsing (e.g. Word, Chrome, Scratch).' },
              { term: 'Operating System (OS)', meaning: 'The master manager software (such as Windows 11, macOS, or Linux) that coordinates memory, files, hardware, and apps.' },
              { term: 'Utility Programme', meaning: 'Helper software that keeps a computer healthy—for example, antivirus scanners, disk cleanup, and backup tools.' },
              { term: 'Device Driver', meaning: 'A tiny translator programme that teaches the operating system how to talk to a specific printer, webcam, or mouse.' },
            ],
          },
          {
            type: 'subheading',
            text: 'Educational Applications & Computer Games',
          },
          {
            type: 'paragraph',
            text: 'Educational apps make learning interactive—for example, typing tutors, maths quizzes, encyclopaedias, and language apps. Thoughtful computer games (like puzzle games, Scratch projects, and chess trainers) also build logic, timing, and problem-solving skills when balanced with healthy screen-time limits.',
          },
        ],
      },
      {
        id: 'm3-ch2',
        number: 'Chapter 2',
        title: 'Nine Essential Programmes You Will Use',
        blocks: [
          {
            type: 'table',
            caption: 'Table 3.1 — Key Software Applications and Their Uses',
            headers: ['Programme', 'Category', 'Main Purpose'],
            rows: [
              ['Microsoft Windows', 'Operating System (System)', 'Manages the desktop, files, Wi-Fi, sound, and launches all other apps.'],
              ['Microsoft Word', 'Application (Word Processor)', 'Typing and formatting letters, reports, school projects, and newsletters.'],
              ['Microsoft Excel', 'Application (Spreadsheet)', 'Organising numbers, calculating exam totals/averages, and drawing charts.'],
              ['Microsoft PowerPoint', 'Application (Presentation)', 'Building slide shows with text, pictures, transitions, and animations.'],
              ['Microsoft Paint', 'Application (Drawing)', 'Creating simple colourful illustrations, flags, cards, and quick edits.'],
              ['Google Chrome', 'Application (Web Browser)', 'Visiting educational websites, watching approved videos, and researching.'],
              ['VLC Media Player', 'Application (Media)', 'Playing saved audio clips and educational videos smoothly offline.'],
              ['Calculator', 'Application (Utility/Tool)', 'Quickly checking arithmetic sums, percentages, and multiplication.'],
              ['Scratch', 'Application (Programming)', 'Coding animations, interactive stories, and maths games with colourful blocks.'],
            ],
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Practical Activity: Software Detective',
            items: [
              'Open the Windows Start Menu and scroll through the installed apps.',
              'Write down 10 applications installed on your computer in your notebook.',
              'Next to each name, write whether it is System Software or Application Software and explain in one sentence what it does.',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistake: Thinking Windows and Word Are the Same Thing',
            items: [
              'Windows is the Operating System that runs the whole computer and shows the Desktop. Microsoft Word is an Application installed ON TOP of Windows specifically for typing documents.',
            ],
          },
          {
            type: 'callout',
            variant: 'real-life',
            title: 'How Software Updates Protect You',
            items: [
              'Software engineers constantly release updates to fix bugs, improve speed, and block new viruses. Always let a trusted adult review and run Windows and antivirus updates regularly.',
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Did You Know?',
            items: [
              'Software engineers write computer programmes using special languages like Python, Scratch, and JavaScript—just as you will learn later in this textbook!',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Show the student one real example of a device driver working automatically (for instance, plugging in headphones or a mouse and watching Windows say "Setting up device").',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Software can best be described as:', options: ['Cables and plugs', 'Instructions and programmes that tell hardware what to do', 'A plastic screen cover', 'A wooden computer table'], correctIndex: 1, explanation: 'Software provides the instructions executed by hardware.' },
        { question: 'Which software manages the whole computer and lets you open apps?', options: ['Operating System', 'Calculator', 'Microsoft Paint', 'VLC'], correctIndex: 0, explanation: 'An operating system like Windows controls hardware and runs apps.' },
        { question: 'Which of these is a word processor?', options: ['Excel', 'PowerPoint', 'Microsoft Word', 'Chrome'], correctIndex: 2, explanation: 'Word is designed for typing and formatting documents.' },
        { question: 'Which programme is best for calculating examination totals and averages?', options: ['Paint', 'Excel', 'Calculator app only', 'VLC'], correctIndex: 1, explanation: 'Excel automates table calculations with formulas and charts.' },
        { question: 'A device driver helps the computer:', options: ['Drive a real car', 'Communicate with a specific printer or webcam', 'Draw circles', 'Delete homework'], correctIndex: 1, explanation: 'Drivers translate between Windows and hardware devices.' },
        { question: 'Which software is used to browse websites?', options: ['Google Chrome', 'Microsoft Word', 'Scratch', 'Paint'], correctIndex: 0, explanation: 'Chrome is a web browser.' },
        { question: 'Antivirus software is an example of a:', options: ['Presentation app', 'Utility programme', 'Webpage', 'Joystick'], correctIndex: 1, explanation: 'Utilities protect and maintain the computer.' },
        { question: 'Which application is used to play saved videos offline?', options: ['VLC Media Player', 'Notepad', 'Excel', 'Calculator'], correctIndex: 0, explanation: 'VLC plays video and audio files.' },
        { question: 'Scratch is primarily used to learn:', options: ['Carpentry', 'Block-based programming and games', 'Car repair', 'Cooking'], correctIndex: 1, explanation: 'Scratch teaches coding logic visually.' },
        { question: 'If hardware is a piano, software is the:', options: ['Wood', 'Keys', 'Sheet music', 'Bench'], correctIndex: 2, explanation: 'Sheet music tells the piano what to play, just as software directs hardware.' },
      ],
      shortAnswers: [
        { question: 'Write two differences between hardware and software.', answer: 'Hardware is physical and can be touched (monitor, mouse); software is digital instructions you see running on screen (Word, Chrome).' },
        { question: 'Give two examples of System Software.', answer: 'Microsoft Windows (operating system) and antivirus / disk cleanup utility (or device driver).' },
        { question: 'Which Microsoft Office app would you pick for a class slideshow, and why?', answer: 'Microsoft PowerPoint, because it lets you design visual slides with images, transitions, and animations.' },
        { question: 'What is a utility programme? Give one example.', answer: 'A helper programme that keeps the computer safe and tidy, such as antivirus software or Disk Cleanup.' },
        { question: 'Why should educational apps be used alongside fun games?', answer: 'Educational apps build core school skills while keeping learning active and enjoyable.' },
      ],
      practicalTasks: [
        'Open the Start Menu and identify ten installed applications.',
        'Launch Calculator, solve 45 × 12, then close it cleanly.',
        'Launch Microsoft Paint and draw a quick smiley face.',
        'Match five school tasks to the best application for each.',
        'Identify one utility programme (such as Windows Security) on the computer.',
      ],
      assignment: 'List five apps on a family computer or tablet and write down whether each is System Software, an Educational App, a Productivity Tool, or a Media/Game App.',
      moduleTestTitle: 'Module 3 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Define System Software and Application Software with two examples each (6 marks).',
        'Explain the job of an Operating System, a Utility Programme, and a Device Driver (6 marks).',
        'State the use of Word, Excel, PowerPoint, Chrome, and Scratch (5 marks).',
        'Why is hardware useless without software? (3 marks).',
      ],
      markingGuide: [
        '3 marks each for accurate System vs Application definitions + examples.',
        '2 marks each for OS, Utility, Driver.',
        '1 mark per correct app description.',
        '3 marks for explaining that hardware needs instructions to operate.',
      ],
    },
    summary:
      'Software brings hardware to life. System software (operating systems like Windows, utilities, and device drivers) manages the machine, while application software (Word, Excel, PowerPoint, Paint, Chrome, VLC, Calculator, Scratch) helps you create, calculate, research, play, and learn.',
    keyPoints: [
      'Hardware = touchable body; Software = instructions.',
      'Windows is the operating system that runs your apps.',
      'Choose the right app for each job: Word for documents, Excel for numbers, PowerPoint for slides, Scratch for coding.',
    ],
  },

  // =========================================================================
  // MODULE 4: COMPUTER OPERATIONS
  // =========================================================================
  {
    id: 'module-4',
    number: 4,
    partNumber: 3,
    title: 'Computer Operations: Mouse, Touchpad & Keyboard',
    duration: '2 Weeks',
    level: 'Beginner',
    introduction:
      'Now it is time to place your hands on the computer and take control! In Module 4, you will master every click, scroll, and drag of the mouse and laptop touchpad, learn the job of every major keyboard key, and unlock 16 time-saving keyboard shortcuts used by professionals worldwide.',
    objectives: [
      'Perform single-click, double-click, right-click, drag, drop, scroll, and multi-select accurately.',
      'Use laptop touchpad gestures including two-finger scroll and pinch-to-zoom.',
      'Identify alphabet, number, function, navigation, symbol, and modifier keys.',
      'Apply 16 essential keyboard shortcuts fluently in everyday tasks.',
    ],
    chapters: [
      {
        id: 'm4-ch1',
        number: 'Chapter 1',
        title: 'Understanding the Mouse',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hold the mouse gently with your index finger resting on the left button, your middle finger on the right button, and your thumb guiding the side. Do not squeeze it tightly—smooth, relaxed movements give you the best control!',
          },
          {
            type: 'diagram',
            id: 'mouse-guide',
            label: 'Fig 4.1',
            caption: 'Your index finger handles most clicks (Left Button) while your middle finger opens shortcut menus (Right Button).',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Single-Click (Left): Press once and release to select an icon, button, or link.',
              'Double-Click (Left): Press twice rapidly ("click-click") to open a file, folder, or desktop app.',
              'Right-Click: Press the right button once to open a shortcut menu showing actions like Rename, Copy, or Delete.',
              'Dragging & Dropping: Point at an object, hold the left button down, slide it to a new place, then release.',
              'Scrolling: Roll the centre wheel forward to move UP a page and backward to move DOWN.',
              'Selecting Multiple Items: Hold Ctrl and click individual files, OR drag a neat selection box across a group of icons.',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistakes with the Mouse',
            items: [
              'Moving the mouse while double-clicking! Keep your wrist still when clicking twice so Windows opens the icon instead of dragging it.',
              'Using the right button by mistake to open apps. Remember: Left selects and opens; Right shows options.',
            ],
          },
        ],
      },
      {
        id: 'm4-ch2',
        number: 'Chapter 2',
        title: 'Understanding the Touchpad',
        blocks: [
          {
            type: 'paragraph',
            text: 'A laptop has a flat touch-sensitive rectangle called a touchpad right below the keyboard so you can work even without an external mouse.',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Moving the Pointer: Slide one finger gently across the pad.',
              'Single Tapping: Tap lightly once with one finger (same as left-click).',
              'Double Tapping: Tap twice quickly with one finger to open files.',
              'Two-Finger Scrolling: Place two fingers side by side and slide both up or down to scroll webpages.',
              'Right-Clicking: Tap once with two fingers together, OR press the bottom-right corner.',
              'Zooming (Pinch): Move two fingers apart to zoom in, or pinch them closer to zoom out.',
              'Dragging Objects: Hold down the bottom-left corner with your thumb while sliding another finger to move the item.',
            ],
          },
        ],
      },
      {
        id: 'm4-ch3',
        number: 'Chapter 3',
        title: 'Understanding the Keyboard',
        blocks: [
          {
            type: 'paragraph',
            text: 'A standard keyboard arranges keys into clear neighbourhoods: alphabet keys (QWERTY), number keys, function keys (F1–F12), navigation keys, special character symbols (!, @, #, $, %), and modifier keys (Shift, Ctrl, Alt, Windows key).',
          },
          {
            type: 'diagram',
            id: 'keyboard-zones',
            label: 'Fig 4.2',
            caption: 'Learning the zones of your keyboard makes typing and shortcuts feel natural and fast.',
          },
          {
            type: 'table',
            caption: 'Table 4.1 — Essential Keyboard Keys and Their Functions',
            headers: ['Key Name', 'What It Does'],
            rows: [
              ['Enter', 'Starts a new line when typing, or confirms/opens a selected item.'],
              ['Spacebar', 'Leaves one blank space between words (longest key at the bottom).'],
              ['Backspace', 'Deletes the character to the LEFT of the flashing cursor.'],
              ['Delete', 'Deletes the character to the RIGHT of the cursor, or deletes a selected file.'],
              ['Shift', 'Hold while pressing a letter for a capital, or a number key for its top symbol (like ! or ?).'],
              ['Caps Lock', 'Switches ALL typed letters to UPPERCASE until pressed again.'],
              ['Ctrl & Alt', 'Modifier keys held together with other keys to run fast shortcuts.'],
              ['Tab', 'Jumps the cursor forward cleanly by one tab stop or moves to the next form box.'],
              ['Esc (Escape)', 'Cancels a pop-up menu or exits full-screen mode.'],
              ['Arrow Keys', 'Move the typing cursor or game character Up, Down, Left, or Right.'],
              ['Windows Key', 'Opens or closes the Start Menu quickly.'],
              ['Home / End', 'Jumps to the very beginning (Home) or very end (End) of a line.'],
            ],
          },
        ],
      },
      {
        id: 'm4-ch4',
        number: 'Chapter 4',
        title: '16 Essential Keyboard Shortcuts',
        blocks: [
          {
            type: 'paragraph',
            text: 'Shortcuts let your hands stay on the keyboard instead of moving back and forth to the mouse. Hold the first key down, tap the second key once, then release both.',
          },
          {
            type: 'table',
            caption: 'Table 4.2 — Master These 16 Shortcuts',
            headers: ['Shortcut', 'Action', 'Memory Tip'],
            rows: [
              ['Ctrl + C', 'Copy', 'C for Copy'],
              ['Ctrl + V', 'Paste', 'V sits right beside C'],
              ['Ctrl + X', 'Cut (Move)', 'X looks like scissors'],
              ['Ctrl + Z', 'Undo last mistake', 'Z zaps mistakes away!'],
              ['Ctrl + Y', 'Redo undone action', 'Bring it back'],
              ['Ctrl + A', 'Select All', 'A for All'],
              ['Ctrl + S', 'Save document', 'S for Save often!'],
              ['Ctrl + P', 'Print document', 'P for Print'],
              ['Ctrl + N', 'New document', 'N for New'],
              ['Ctrl + O', 'Open existing file', 'O for Open'],
              ['Ctrl + F', 'Find a word on page', 'F for Find'],
              ['Alt + Tab', 'Switch open apps', 'Jump between windows'],
              ['Win + E', 'Open File Explorer', 'E for Explorer'],
              ['Win + D', 'Show Desktop', 'D for Desktop'],
              ['Win + L', 'Lock Computer', 'L for Lock when stepping away'],
              ['Ctrl + Shift + Esc', 'Open Task Manager', 'Check or close frozen apps'],
            ],
          },
          {
            type: 'steps',
            title: 'Guided Shortcut Practice (Try Every Step Live!)',
            items: [
              { step: 'Open Notepad (Start → type Notepad → Enter) and type: "I am mastering keyboard shortcuts!"', result: 'The sentence appears on the blank page.' },
              { step: 'Press Ctrl + A, then Ctrl + C, click on a new line below, and press Ctrl + V twice.', result: 'You now have three identical lines without retyping!' },
              { step: 'Highlight the middle line, press Ctrl + X, then press Ctrl + Z.', result: 'Ctrl + X removes the line; Ctrl + Z immediately rescues it back!' },
              { step: 'Press Win + D twice.', result: 'First press hides all windows to show the Desktop; second press brings Notepad right back!' },
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Zero-Mouse Challenge',
            items: [
              'Try opening File Explorer (Win + E), jumping back to Notepad (Alt + Tab), saving your file (Ctrl + S), and locking the screen (Win + L) WITHOUT touching the mouse once!',
            ],
          },
          {
            type: 'callout',
            variant: 'project',
            title: 'Module 4 Practical Project',
            items: [
              'Open Notepad or Word, type a 4-sentence paragraph about your favourite sport.',
              'Use Ctrl + A, Ctrl + C, and Ctrl + V to duplicate it; then test Ctrl + Z to undo.',
              'Save it with Ctrl + S onto the Desktop as My_Practice.txt.',
              'Right-click the file to rename it Sport_Story.txt, then drag it into a new folder called Practice.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Tape a small copy of the 16 Shortcuts table near the study desk for two weeks until Ctrl + S, Ctrl + C, Ctrl + V, and Ctrl + Z become automatic muscle memory.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which mouse action opens a folder or programme icon on the desktop?', options: ['Right-click', 'Double left-click', 'Scrolling down', 'Dragging'], correctIndex: 1, explanation: 'Double-clicking with the left button opens icons.' },
        { question: 'Which mouse button opens a shortcut menu with Rename and Delete?', options: ['Left button', 'Scroll wheel', 'Right button', 'Cable'], correctIndex: 2, explanation: 'Right-click displays context actions.' },
        { question: 'How do you scroll up or down on a laptop touchpad?', options: ['Tap with your palm', 'Slide two fingers up or down', 'Press Esc', 'Turn off the laptop'], correctIndex: 1, explanation: 'Two-finger sliding scrolls smoothly.' },
        { question: 'Which key erases the letter to the LEFT of the cursor?', options: ['Spacebar', 'Backspace', 'Enter', 'Tab'], correctIndex: 1, explanation: 'Backspace removes text behind the cursor.' },
        { question: 'Which shortcut SAVES your document quickly?', options: ['Ctrl + P', 'Ctrl + Z', 'Ctrl + S', 'Ctrl + X'], correctIndex: 2, explanation: 'Ctrl + S saves your current work immediately.' },
        { question: 'Which shortcut UNDOES your last mistake?', options: ['Ctrl + C', 'Ctrl + V', 'Ctrl + Z', 'Ctrl + A'], correctIndex: 2, explanation: 'Ctrl + Z undoes the previous action.' },
        { question: 'Which shortcut selects ALL text or files in a window?', options: ['Ctrl + A', 'Ctrl + O', 'Alt + Tab', 'Win + L'], correctIndex: 0, explanation: 'Ctrl + A selects everything.' },
        { question: 'What does Windows + E open?', options: ['Task Manager', 'File Explorer', 'Recycle Bin', 'Paint'], correctIndex: 1, explanation: 'Win + E launches File Explorer.' },
        { question: 'Which key jumps the cursor to the very END of the current line?', options: ['Home', 'End', 'Esc', 'Caps Lock'], correctIndex: 1, explanation: 'End moves straight to the end of the line.' },
        { question: 'Why should you press Win + L before leaving a shared computer?', options: ['To print a page', 'To lock the screen for privacy', 'To delete files', 'To zoom in'], correctIndex: 1, explanation: 'Win + L protects your session while you step away.' },
      ],
      shortAnswers: [
        { question: 'Explain the difference between Copy (Ctrl + C) and Cut (Ctrl + X).', answer: 'Copy keeps the original in place and makes a duplicate; Cut removes the original so it can be moved to a new location with Paste.' },
        { question: 'State the difference between Backspace and Delete.', answer: 'Backspace removes characters to the left of the cursor; Delete removes characters to the right or deletes selected files.' },
        { question: 'When would you hold the Shift key?', answer: 'When typing a capital letter or accessing the upper symbol on a key (like !, ?, or @).' },
        { question: 'Explain how to drag and drop a desktop icon.', answer: 'Point at the icon, press and hold the left mouse button, slide it to the new spot, and let go.' },
        { question: 'What is Task Manager (Ctrl + Shift + Esc) used for?', answer: 'It shows running programmes and allows you to safely close an application that has stopped responding.' },
      ],
      practicalTasks: [
        'Open and close three applications cleanly using the mouse.',
        'Select four different desktop items at once using a drag box or Ctrl-click.',
        'Type one sentence using Shift for a capital letter and a question mark.',
        'Demonstrate Ctrl + C, Ctrl + V, Ctrl + Z, and Ctrl + S without looking at the book.',
        'Use Alt + Tab to switch between two open windows.',
      ],
      assignment: 'Practise five shortcuts each day for one week until you can press Ctrl + S, Ctrl + C, Ctrl + V, Ctrl + Z, and Win + D from memory.',
      moduleTestTitle: 'Module 4 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Write the exact shortcut for: Copy, Paste, Cut, Undo, Save, Print, Find, and Lock Computer (8 marks).',
        'Explain four touchpad gestures (4 marks).',
        'Describe the functions of Enter, Tab, Esc, and Home (4 marks).',
        'List the steps to create, save, rename, and move a text file into a folder (4 marks).',
      ],
      markingGuide: [
        '1 mark per accurate shortcut combination.',
        '1 mark per valid touchpad gesture.',
        '1 mark per accurate key definition.',
        '4 marks for logical, complete file-handling steps.',
      ],
    },
    summary:
      'Smooth mouse, touchpad, and keyboard control is the foundation of fast computer work. Knowing key zones and mastering 16 core shortcuts saves hours of time and builds real confidence.',
    keyPoints: [
      'Left-click selects; double left-click opens; right-click shows options.',
      'Hold Shift for capitals and top symbols; Backspace deletes left, Delete deletes right.',
      'Press Ctrl + S every few minutes so you never lose hard work.',
    ],
  },
];
