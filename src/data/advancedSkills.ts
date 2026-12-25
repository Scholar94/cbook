export interface AdvancedSkillItem {
  number: number;
  title: string;
  explanation: string;
  example: string;
  activity: string;
}

export const ADVANCED_SKILLS: AdvancedSkillItem[] = [
  {
    number: 1,
    title: 'Computer Maintenance',
    explanation:
      'Just as brushing your teeth keeps them healthy, gentle care keeps a computer fast and long-lasting! Wipe screens only with a soft dry microfibre cloth, keep food and drinks well away from the keyboard, leave air vents unblocked, run Windows Updates with adult help, and scan periodically with antivirus protection.',
    example: 'Setting a Friday habit: empty Downloads, remove duplicate screenshots, close unused tabs, and shut down cleanly.',
    activity: 'With a parent or teacher, inspect your study laptop’s vents and clean the outer lid gently with a dry cloth (computer switched OFF).',
  },
  {
    number: 2,
    title: 'Computer Troubleshooting',
    explanation:
      'Troubleshooting means staying calm and solving simple computer problems step by step like a detective instead of panicking! Check cables first (is it plugged in?), check Mute/Volume if sound vanishes, check Wi-Fi if pages stop loading, close frozen apps via Task Manager (Ctrl + Shift + Esc), and restart cleanly.',
    example: 'If a wireless mouse stops moving, check (1) power switch under mouse, (2) battery, and (3) USB receiver plugged snugly.',
    activity: 'Walk through the "4-Step Detective Check" on three pretend problems: no sound, slow app, and blank monitor.',
  },
  {
    number: 3,
    title: 'Printing and Print Settings',
    explanation:
      'Printing turns digital work into crisp paper copies without wasting ink or trees. Always inspect Print Preview first (Ctrl + P), select Portrait or Landscape, pick exact Page Ranges (e.g. Pages 1–2 only), choose Greyscale/Black & White for drafts, and toggle Double-Sided printing when available.',
    example: 'Printing only Page 1 of a 5-page report to save paper while checking margins.',
    activity: 'Open a Word file, press Ctrl + P, and explain the printer name, copies, orientation, and page range settings WITHOUT printing unnecessarily.',
  },
  {
    number: 4,
    title: 'PDF Management',
    explanation:
      'PDF (Portable Document Format) locks documents so fonts, pictures, and page breaks stay identical across phones, tablets, and computers. You can export PDFs directly from Word, Excel, PowerPoint, or Canva—and view, zoom, bookmark, and read them inside Chrome or Edge.',
    example: 'Sending your headteacher a finished 3-page report as Report.pdf instead of an editable Word file.',
    activity: 'Export a school worksheet to PDF, open it inside Chrome, and verify it cannot be accidentally mistyped.',
  },
  {
    number: 5,
    title: 'Cloud Computing',
    explanation:
      'Cloud computing means saving files and running tools (like OneDrive, Google Drive, or Canva) on secure, professionally cooled servers accessible over the internet. If a home laptop breaks, your backed-up schoolwork stays safe in the cloud! Always sign out on shared school computers.',
    example: 'Writing a project on a school laptop, saving it to an approved school cloud folder, and opening it at home.',
    activity: 'Draw a picture showing how one approved cloud folder connects a home laptop and a school desktop.',
  },
  {
    number: 6,
    title: 'Database Fundamentals',
    explanation:
      'A database is an organised digital collection of records arranged in tables with Rows (one full record, like one student) and Columns (fields, like Name, Age, Class, Grade). Libraries, hospitals, and schools rely on databases to search thousands of entries accurately in milliseconds!',
    example: 'A library database storing Book Title, Author, Shelf Number, and Borrowed Status (Yes/No).',
    activity: 'Design a 5-row Book Library table in Excel with columns: Book ID, Title, Author, Category, Available.',
  },
  {
    number: 7,
    title: 'Robotics',
    explanation:
      'Robotics joins computer science, electronics, and mechanical engineering to build physical machines that Sense (light, distance, sound), Think (code instructions), and Act (wheels, arms, lights, buzzers). Schools often teach beginner robotics with LEGO kits, micro:bit, or safe simulated robots.',
    example: 'A line-following robot car uses a tiny light sensor to stay inside a black tape track.',
    activity: 'Draw a helpful classroom robot and label at least two Sensors, one Processor brain, and two Actions (arms/wheels/lights).',
  },
  {
    number: 8,
    title: 'Digital Photography',
    explanation:
      'Taking strong photos requires patience more than expensive gear! Use the Rule of Thirds (place the subject slightly off-centre), face gentle natural window light, hold the camera steady with both hands, clean the lens gently, and ALWAYS ask permission before photographing other people.',
    example: 'Stepping beside a window to photograph your science poster sharply without dark harsh shadows.',
    activity: 'Take three supervised photos of a book, plant, or drawing comparing messy lighting vs bright steady window lighting.',
  },
  {
    number: 9,
    title: 'Video Editing',
    explanation:
      'Video editing arranges short recorded clips, photos, titles, and gentle soundtracks into a clear story. Beginners can use free built-in tools (such as Microsoft Clipchamp on Windows) to Trim awkward beginnings/ends, Split clips, insert title cards, keep audio clear, and export .mp4 videos.',
    example: 'Recording a 45-second video explaining your Solar System slides, trimming pauses, and adding a clean title card.',
    activity: 'Write a 3-scene storyboard in your notebook (Opening Title → Main Explanation → Thank You Ending) before filming.',
  },
  {
    number: 10,
    title: 'Digital Research',
    explanation:
      'Skilled digital researchers plan questions BEFORE opening a browser. Break broad topics into clear keywords, skim trusted sources (Khan Academy, BBC Bitesize, NatGeo Kids), write short bullet notes in your OWN words, and record the website title/URL as a source credit!',
    example: 'Searching "why leaves change colour autumn BBC Bitesize" instead of typing only "trees".',
    activity: 'Choose one historical invention, collect 3 verified facts from 2 trusted sites, and cite both website names neatly.',
  },
];
