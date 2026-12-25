export interface ModuleStandardMapping {
  moduleNumber: number;
  title: string;
  ukKs2: string;
  csta1B: string;
  iste: string;
  unesco: string;
  supportTrack: string;
  coreTrack: string;
  stretchTrack: string;
}

export const STANDARDS_MATRIX: ModuleStandardMapping[] = [
  { moduleNumber: 1, title: 'Introduction to Computers', ukKs2: 'Recognise uses of technology beyond school', csta1B: '1B-CS-01 Device interactions', iste: '1.1 Empowered Learner', unesco: 'Devices & Software Operations', supportTrack: 'Match 5 everyday computers to pictures with a partner.', coreTrack: 'Draw and explain the Input → Process → Output cycle.', stretchTrack: 'Compare a smartwatch, ATM, and classroom PC using IPO.' },
  { moduleNumber: 2, title: 'Computer History & Generations', ukKs2: 'Understand how digital systems evolve', csta1B: '1B-IC-18 Effects on society', iste: '1.3 Knowledge Constructor', unesco: 'Digital Literacy Foundations', supportTrack: 'Order 3 timeline cards (abacus, desktop, tablet).', coreTrack: 'Summarise all 5 generations with one key invention each.', stretchTrack: 'Research one pioneer (e.g. Ada Lovelace or Grace Hopper).' },
  { moduleNumber: 3, title: 'Computer Hardware & Ports', ukKs2: 'Identify key system components & peripherals', csta1B: '1B-CS-02 Hardware/software model', iste: '1.1 Empowered Learner', unesco: 'Hardware Fundamentals', supportTrack: 'Point to monitor, keyboard, mouse, and USB port.', coreTrack: 'Classify 10 devices into Input, Output, and Storage.', stretchTrack: 'Complete the Port Matcher lab with 100% score.' },
  { moduleNumber: 4, title: 'Computer Software & Shortcuts', ukKs2: 'Use software effectively to accomplish goals', csta1B: '1B-CS-02 System vs application', iste: '1.1 Empowered Learner', unesco: 'Software Operations', supportTrack: 'Practise Ctrl+C, Ctrl+V, and Ctrl+Z on one sentence.', coreTrack: 'Distinguish OS, application, and utility software.', stretchTrack: 'Edit a paragraph using zero mouse clicks.' },
  { moduleNumber: 5, title: 'Operating Systems (Windows)', ukKs2: 'Navigate digital workspaces independently', csta1B: '1B-CS-03 Simple troubleshooting', iste: '1.1 Empowered Learner', unesco: 'Operating System Navigation', supportTrack: 'Pin and open one approved app from the taskbar.', coreTrack: 'Snap two windows side-by-side and adjust brightness.', stretchTrack: 'Explain safe shutdown vs sleep vs restart.' },
  { moduleNumber: 6, title: 'File & Folder Management', ukKs2: 'Organise, store, and retrieve digital content', csta1B: '1B-DA-06 Organise files/data', iste: '1.3 Knowledge Constructor', unesco: 'Information Management', supportTrack: 'Create MY COMPUTER SCHOOL and save one file.', coreTrack: 'Build full subfolder tree and explain 4 extensions.', stretchTrack: 'Score 6/6 in the Folder Organisation Sorter lab.' },
  { moduleNumber: 7, title: 'Touch Typing Mastery', ukKs2: 'Use keyboard efficiently and safely', csta1B: '1B-CS-01 Ergonomic device use', iste: '1.1 Empowered Learner', unesco: 'Basic Input Fluency', supportTrack: 'Complete Home Row drill with ≥85% accuracy.', coreTrack: 'Reach 15–20 WPM at ≥92% accuracy.', stretchTrack: 'Reach 25+ WPM on the Digital Safety Pledge drill.' },
  { moduleNumber: 8, title: 'Digital Art & Paint', ukKs2: 'Create and edit digital imagery', csta1B: '1B-AP-15 Creative digital artefacts', iste: '1.6 Creative Communicator', unesco: 'Digital Content Creation', supportTrack: 'Draw 3 shapes with fill colours.', coreTrack: 'Create a labelled Nigerian Flag or poster.', stretchTrack: 'Compare PNG vs JPG file size after exporting.' },
  { moduleNumber: 9, title: 'Word Processing (MS Word)', ukKs2: 'Combine text & images to present information', csta1B: '1B-IC-20 Accessible document design', iste: '1.6 Creative Communicator', unesco: 'Document Production', supportTrack: 'Type 1 paragraph with Bold title & bullets.', coreTrack: 'Design a formatted table and school certificate.', stretchTrack: 'Export a print-ready PDF using headings & margins.' },
  { moduleNumber: 10, title: 'Spreadsheets (MS Excel)', ukKs2: 'Collect, analyse, evaluate & present data', csta1B: '1B-DA-07 Interpret data charts', iste: '1.5 Computational Thinker', unesco: 'Data Literacy & Analysis', supportTrack: 'Enter a 4-row mark table and use AutoSum.', coreTrack: 'Use SUM, AVERAGE, MAX, MIN & build a column chart.', stretchTrack: 'Add =COUNTIF to an attendance register.' },
  { moduleNumber: 11, title: 'Presentations (PowerPoint)', ukKs2: 'Select and combine media for an audience', csta1B: '1B-IC-20 Clear presentation design', iste: '1.6 Creative Communicator', unesco: 'Digital Communication', supportTrack: 'Build 3 clean slides with one image each.', coreTrack: 'Build a 10-slide presentation with simple transitions.', stretchTrack: 'Deliver a 2-minute spoken talk without reading slides.' },
  { moduleNumber: 12, title: 'Internet & Web Research', ukKs2: 'Use search technologies effectively & critically', csta1B: '1B-NI-04 Digital information flow', iste: '1.3 Knowledge Constructor', unesco: 'Information Evaluation', supportTrack: 'Identify browser address bar, back, and refresh.', coreTrack: 'Compare 2 sources to verify one science fact.', stretchTrack: 'Write short search keywords without full sentences.' },
  { moduleNumber: 13, title: 'Email & Digital Communication', ukKs2: 'Communicate safely & respectfully online', csta1B: '1B-IC-20 Respectful digital etiquette', iste: '1.2 Digital Citizen', unesco: 'Collaboration & Netiquette', supportTrack: 'Label Inbox, Sent, Drafts, and @ symbol.', coreTrack: 'Draft a polite teacher email with clear subject.', stretchTrack: 'Proofread and compare poor vs polite email tone.' },
  { moduleNumber: 14, title: 'Internet Safety & Cybersecurity', ukKs2: 'Recognise acceptable/unacceptable behaviour', csta1B: '1B-NI-05 Protect personal information', iste: '1.2 Digital Citizen', unesco: 'Safety & Privacy Protection', supportTrack: 'Name 3 private details never shared online.', coreTrack: 'Pass all 5 online safety scenarios & phishing check.', stretchTrack: 'Design a family passphrase formula & safety poster.' },
  { moduleNumber: 15, title: 'Graphic Design & Creativity', ukKs2: 'Evaluate and refine digital content for purpose', csta1B: '1B-AP-15 Iterative creative design', iste: '1.6 Creative Communicator', unesco: 'Visual Content Creation', supportTrack: 'Use 2 readable colours and 1 image.', coreTrack: 'Create Reading Club flyer using 2 fonts & 3 colours.', stretchTrack: 'Use layers in Photopea to export a transparent PNG logo.' },
  { moduleNumber: 16, title: 'Computer Networking', ukKs2: 'Understand computer networks & the internet', csta1B: '1B-NI-04 Packets & networks', iste: '1.1 Empowered Learner', unesco: 'Network Connectivity', supportTrack: 'Distinguish wired cable vs wireless Wi-Fi.', coreTrack: 'Draw a school LAN linking PCs, router, modem, printer.', stretchTrack: 'Run the safe 4-step Wi-Fi troubleshooting checklist.' },
  { moduleNumber: 17, title: 'Scratch Programming', ukKs2: 'Design, write & debug sequence/selection/repetition', csta1B: '1B-AP-10/11/12 Loops & variables', iste: '1.5 Computational Thinker', unesco: 'Block-Based Programming', supportTrack: 'Animate a sprite to walk and say Hello.', coreTrack: 'Build the 5-question Scratch Maths Quiz Game.', stretchTrack: 'Add a countdown timer and high score variable.' },
  { moduleNumber: 18, title: 'HTML & CSS Web Development', ukKs2: 'Create content for the World Wide Web', csta1B: '1B-AP-15 Multi-file web project', iste: '1.6 Creative Communicator', unesco: 'Web Publishing Basics', supportTrack: 'Edit heading and colour inside the HTML/CSS Lab.', coreTrack: 'Build 6-section Personal Website with fictional contact.', stretchTrack: 'Add a custom CSS theme and books card section.' },
  { moduleNumber: 19, title: 'Python Programming', ukKs2: 'Solve problems with text-based code & logic', csta1B: '1B-AP-10/12 Variables, conditionals, loops', iste: '1.5 Computational Thinker', unesco: 'Text-Based Programming', supportTrack: 'Run welcome.py in the Browser Python Runner.', coreTrack: 'Complete the 5-question Maths Exam Programme.', stretchTrack: 'Wrap the quiz inside a replayable while loop.' },
  { moduleNumber: 20, title: 'Artificial Intelligence', ukKs2: 'Evaluate emerging digital systems critically', csta1B: '1B-IC-18 Impact of AI on society', iste: '1.2 Digital Citizen & 1.3 Constructor', unesco: 'AI Competency & Ethics', supportTrack: 'Name 2 everyday AI helpers and 2 safety rules.', coreTrack: 'Fact-check an AI explanation against a textbook.', stretchTrack: 'Design a labelled helper robot with sensors & ethics rule.' },
];

export const PLACEMENT_QUESTIONS = [
  { question: 'Which sequence shows how a computer works?', options: ['Output → Input → Process', 'Input → Process → Output', 'Delete → Save → Print'], correct: 1, moduleRef: 1 },
  { question: 'Which keyboard shortcut copies selected text?', options: ['Ctrl + V', 'Ctrl + C', 'Ctrl + Z'], correct: 1, moduleRef: 4 },
  { question: 'Which file extension belongs to an Excel spreadsheet?', options: ['.docx', '.xlsx', '.png'], correct: 1, moduleRef: 10 },
  { question: 'Which formula adds cells A1 through A5?', options: ['=SUM(A1:A5)', '=PLUS(A1-A5)', '=ADD(A1;A5)'], correct: 0, moduleRef: 10 },
  { question: 'Which email folder stores unfinished letters?', options: ['Sent', 'Drafts', 'Recycle Bin'], correct: 1, moduleRef: 13 },
  { question: 'A fake message trying to steal your password is:', options: ['Phishing', 'Cropping', 'Typing'], correct: 0, moduleRef: 14 },
  { question: 'What is the world’s largest Wide Area Network (WAN)?', options: ['Bluetooth', 'The Internet', 'A USB hub'], correct: 1, moduleRef: 16 },
  { question: 'In Scratch, a character that performs actions is a:', options: ['Sprite', 'Row', 'Folder'], correct: 0, moduleRef: 17 },
  { question: 'Which language controls webpage colours and layout?', options: ['HTML', 'CSS', 'MP3'], correct: 1, moduleRef: 18 },
  { question: 'In Python, what wraps input() when reading whole numbers?', options: ['int()', 'bold()', 'show()'], correct: 0, moduleRef: 19 },
];

export const EDITORIAL_METADATA = {
  edition: '2026.1 International Standard Edition',
  isbnPlaceholder: 'ISBN: [Insert Publisher ISBN-13]',
  curriculumVersion: 'JCMA-v2026.1 (42 Weeks · 20 Modules)',
  licence: '© 2026 Junior Computer Mastery Academy · School Classroom & Educational Print Licence',
  complianceNote: 'Designed for under-13 learners following UK Children’s Code (AADC), GDPR-K, and COPPA privacy-by-design principles: zero advertising, zero third-party behavioural tracking, and local-first storage by default.',
  softwareReviewLog: [
    { year: '2026', area: 'AI Literacy & Safety', update: 'Added Module 20 worked fact-check, 6 safety rules, and supervised-only classroom guidelines.' },
    { year: '2026', area: 'Web & Python Labs', update: 'Integrated offline HTML/CSS sandbox and zero-install browser Python runner for low-bandwidth schools.' },
    { year: '2026', area: 'Free/Paid Transparency', update: 'Labelled Microsoft 365 (paid) with free offline LibreOffice alternatives and Canva (freemium).' },
    { year: '2026', area: 'International Standards', update: 'Mapped all 20 modules to UK KS2 Computing, CSTA 1B, ISTE Students, and UNESCO Digital Literacy.' },
  ],
};
