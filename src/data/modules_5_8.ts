import { ModuleData } from '../types/textbook';

export const MODULES_5_8: ModuleData[] = [
  // =========================================================================
  // MODULE 5: WINDOWS OPERATING SYSTEM
  // =========================================================================
  {
    id: 'module-5',
    number: 5,
    partNumber: 3,
    title: 'Windows Operating System',
    duration: '2 Weeks',
    level: 'Beginner',
    introduction:
      'Every time you switch on a Windows laptop or desktop, the first friendly screen you greet is the Windows Operating System. Think of Windows as the helpful school headteacher who organises classrooms, unlocks tools, connects Wi-Fi, manages sound, and ensures every app runs smoothly together.',
    objectives: [
      'Start, restart, and shut down a computer safely.',
      'Identify and navigate the Desktop, Start Menu, Taskbar, Icons, Recycle Bin, and File Explorer.',
      'Adjust display brightness, volume, wallpaper, and Wi-Fi connections.',
      'Personalise a desktop neatly and install/uninstall approved apps only with adult supervision.',
    ],
    chapters: [
      {
        id: 'm5-ch1',
        number: 'Chapter 1',
        title: 'Powering On, Shutting Down & The Windows Desktop',
        blocks: [
          {
            type: 'paragraph',
            text: 'Windows is the most widely used desktop and laptop operating system in schools and homes around the world. Learning how to start it properly and close it politely protects your files and keeps your computer fast for years.',
          },
          {
            type: 'steps',
            title: 'How to Start and Shut Down Safely',
            items: [
              { step: 'Starting Up: Press the Power button once and wait calmly for the Windows sign-in screen to appear.', result: 'You will see the lock screen, enter your PIN/password with supervision, and land on the Desktop.' },
              { step: 'Restarting: Click Start → Power icon → Restart whenever a computer feels sluggish or installs an update.', result: 'Windows closes apps safely and reloads cleanly.' },
              { step: 'Shutting Down Properly: Save all open work (Ctrl + S), close your apps, click Start → Power icon → Shut down.', result: 'Wait until the screen and lights turn completely off before closing the laptop lid or unplugging.' },
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Never Yank the Power Button!',
            items: [
              'Holding down the power button or unplugging a desktop while Windows is running can damage unsaved files and operating system data. Always use Start → Shut down.',
            ],
          },
          {
            type: 'diagram',
            id: 'windows-desktop',
            label: 'Fig 5.1',
            caption: 'The Windows Desktop keeps your wallpaper, icons, Recycle Bin, Start Menu, and Taskbar within one click.',
          },
          {
            type: 'list',
            items: [
              'Start Menu: Click the Windows icon on the Taskbar (or press the Windows key) to find apps, search files, and access Settings or Power.',
              'Taskbar: The long horizontal bar along the bottom displaying pinned apps, open windows, the clock, Wi-Fi icon, battery, and volume.',
              'Desktop Icons: Small clickable pictures giving quick access to folders, files, or apps.',
              'Recycle Bin: The safety wastebasket holding deleted files until you restore them or empty the bin permanently.',
              'File Explorer (Win + E): The window where you browse folders, Documents, Pictures, Downloads, and USB flash drives.',
            ],
          },
        ],
      },
      {
        id: 'm5-ch2',
        number: 'Chapter 2',
        title: 'Settings, Personalisation, Wi-Fi & Sound',
        blocks: [
          {
            type: 'paragraph',
            text: 'Windows Settings lets you tailor the computer comfortably to your eyes, ears, and study space.',
          },
          {
            type: 'steps',
            title: 'Everyday Settings Tasks',
            items: [
              { step: 'Personalise Wallpaper: Right-click an empty spot on the Desktop → Personalise → Background → pick a calm, clear picture.', result: 'Your new wallpaper fills the screen while icons stay readable.' },
              { step: 'Display Settings & Brightness: Open Settings → System → Display (or click the bottom-right Quick Settings icons) and slide Brightness to a comfortable level.', result: 'The screen becomes easier on your eyes in bright or dim rooms.' },
              { step: 'Adjust Volume: Click the speaker icon near the clock on the Taskbar and move the slider (or mute when needed).', result: 'Sound levels adjust immediately.' },
              { step: 'Connect to Wi-Fi: Click the network/globe icon on the Taskbar → select the approved home or school Wi-Fi → enter the password with adult permission.', result: 'The icon changes to curved Wi-Fi bars showing you are connected.' },
              { step: 'Installing / Uninstalling Apps: Only install or remove software from Settings → Apps with a parent or teacher present.', result: 'Keeps the computer free of unsafe downloads and viruses.' },
            ],
          },
          {
            type: 'callout',
            variant: 'project',
            title: 'Module 5 Mini Project: Personalise Your Desktop',
            items: [
              'Choose a neat, educational desktop wallpaper.',
              'Arrange desktop icons tidily by right-clicking → Sort by → Name.',
              'Create a personal user folder with your first name and add shortcuts to Word, Paint, and Chrome (with supervision).',
              'Demonstrate adjusting brightness, adjusting volume, switching between three open apps, and inspecting the Recycle Bin.',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistakes in Windows',
            items: [
              'Clicking "Empty Recycle Bin" before checking what is inside — permanently emptied files are very hard to recover!',
              'Leaving 20 apps open at once on an older laptop, making it feel slow and draining the battery quickly.',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Quick Settings Explorer',
            items: [
              'Click the bottom-right Wi-Fi/speaker/battery cluster (or press Win + A) to open Quick Settings. Name four handy controls you see there.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Create a dedicated Standard (non-administrator) Windows user account for the child if using a shared family computer, so system settings stay safely protected.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What is the safest way to turn off a Windows computer?', options: ['Pull out the plug', 'Start → Power → Shut down', 'Slam the lid shut', 'Press Delete'], correctIndex: 1, explanation: 'Using Shut down lets Windows close files cleanly.' },
        { question: 'Where do temporarily deleted files go in Windows?', options: ['Start Menu', 'Recycle Bin', 'Calculator', 'Wi-Fi bar'], correctIndex: 1, explanation: 'Deleted files wait inside the Recycle Bin so you can restore mistakes.' },
        { question: 'Which bar along the bottom holds open apps, clock, and Wi-Fi?', options: ['Title bar', 'Taskbar', 'Ribbon', 'Formula bar'], correctIndex: 1, explanation: 'The Taskbar sits at the bottom of the Windows desktop.' },
        { question: 'Which programme lets you browse files, folders, and USB drives?', options: ['File Explorer', 'Paint', 'PowerPoint', 'Word'], correctIndex: 0, explanation: 'File Explorer (Win + E) navigates all drives and folders.' },
        { question: 'When should you click "Restart"?', options: ['Never', 'When installing updates or fixing a slow system', 'Before typing a letter', 'When drawing in Paint'], correctIndex: 1, explanation: 'Restart reloads Windows cleanly.' },
        { question: 'Where can you change the desktop wallpaper?', options: ['Right-click Desktop → Personalise', 'Recycle Bin', 'Task Manager', 'Notepad'], correctIndex: 0, explanation: 'Personalise contains background and theme controls.' },
        { question: 'What should you ALWAYS do before installing a new programme?', options: ['Install everything fast', 'Ask a parent or teacher for permission', 'Turn off antivirus', 'Delete Documents'], correctIndex: 1, explanation: 'Adult supervision prevents unsafe or unwanted software.' },
        { question: 'Which icon on the Taskbar adjusts sound level?', options: ['Speaker icon', 'Clock', 'Recycle Bin', 'Folder icon'], correctIndex: 0, explanation: 'The speaker icon controls volume and mute.' },
        { question: 'Which setting helps if the screen looks too bright at night?', options: ['Wi-Fi', 'Screen brightness slider', 'Font colour', 'Microphone'], correctIndex: 1, explanation: 'Lowering brightness reduces eye strain.' },
        { question: 'Which shortcut opens the Start Menu instantly?', options: ['Ctrl + S', 'Windows key', 'Esc', 'Delete'], correctIndex: 1, explanation: 'Pressing the Windows key toggles the Start Menu.' },
      ],
      shortAnswers: [
        { question: 'List three things found on the Windows Taskbar.', answer: 'Start button, Search bar, pinned/open app icons, clock, volume icon, Wi-Fi icon, or battery indicator (any three).' },
        { question: 'Why is the Recycle Bin helpful to beginners?', answer: 'Because if you accidentally delete a file, you can open the Recycle Bin and restore it safely.' },
        { question: 'Explain the difference between Restart and Shut down.', answer: 'Shut down turns the computer completely off; Restart turns it off and immediately turns it back on cleanly.' },
        { question: 'How do you connect a laptop to an approved Wi-Fi network?', answer: 'Click the Wi-Fi/network icon on the Taskbar, choose the approved network name, click Connect, and enter the password with adult supervision.' },
        { question: 'Why must children never uninstall unknown apps alone?', answer: 'Removing an important system or school programme could stop other software or homework tools from working.' },
      ],
      practicalTasks: [
        'Change the desktop wallpaper to an appropriate educational image.',
        'Open the Start Menu and launch three applications (e.g. Paint, Calculator, Notepad).',
        'Switch smoothly among the three open applications using Alt + Tab or the Taskbar.',
        'Adjust screen brightness and speaker volume to comfortable levels.',
        'Open the Recycle Bin and check whether any files are inside.',
      ],
      assignment: 'Ask an adult to watch you perform a proper save, close, and Shut down sequence three times this week.',
      moduleTestTitle: 'Module 5 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Write the numbered steps to shut down a computer safely (4 marks).',
        'Explain the functions of Desktop, Start Menu, Taskbar, Recycle Bin, and File Explorer (10 marks).',
        'Describe how to personalise a desktop wallpaper and create a folder shortcut (6 marks).',
      ],
      markingGuide: [
        'Save → Close apps → Start → Power → Shut down (4 marks).',
        '2 marks each for accurate interface definitions.',
        '3 marks wallpaper + 3 marks shortcut creation steps.',
      ],
    },
    summary:
      'Windows provides a clean, organised workspace through the Desktop, Start Menu, Taskbar, Recycle Bin, File Explorer, and Settings. Powering down safely, adjusting brightness/volume, connecting to approved Wi-Fi, and asking supervision before installing apps keep your computer healthy.',
    keyPoints: [
      'Always use Start → Shut down, never yank power cables.',
      'Use Win + E for File Explorer and the Recycle Bin to rescue accidental deletions.',
      'Only connect to approved Wi-Fi and install apps with adult supervision.',
    ],
  },

  // =========================================================================
  // MODULE 6: FILE AND FOLDER MANAGEMENT
  // =========================================================================
  {
    id: 'module-6',
    number: 6,
    partNumber: 4,
    title: 'File and Folder Management',
    duration: '1 Week',
    level: 'Beginner',
    introduction:
      'Imagine throwing all your Maths worksheets, drawings, photos, and storybooks into one giant pile on the floor! Finding anything would take ages. On a computer, files and folders work like labelled ring-binders and school drawers that keep every project tidy and easy to find.',
    objectives: [
      'Explain what files, folders, and file extensions are.',
      'Create, rename, copy, move, delete, and restore files and folders independently.',
      'Identify 12 common file extensions (.docx, .xlsx, .pptx, .pdf, .jpg, .png, .mp3, .mp4, .html, .css, .py, .txt).',
      'Use USB flash drives safely and understand basic cloud storage.',
    ],
    chapters: [
      {
        id: 'm6-ch1',
        number: 'Chapter 1',
        title: 'Files, Folders & Everyday Operations',
        blocks: [
          {
            type: 'vocab',
            terms: [
              { term: 'File', meaning: 'A single digital item stored on a computer—such as one essay, one photograph, one song, or one spreadsheet.' },
              { term: 'Folder', meaning: 'A yellow container used to group related files and subfolders neatly together.' },
              { term: 'File Extension', meaning: 'The short ending after the dot in a file’s name (like .docx or .jpg) that tells Windows what kind of file it is.' },
              { term: 'Cloud Storage', meaning: 'Saving files safely on secure internet servers (like OneDrive or Google Drive) so you can reach them from another approved device.' },
            ],
          },
          {
            type: 'steps',
            title: 'Core File & Folder Skills',
            items: [
              { step: 'Create a Folder: Open File Explorer → right-click blank white space → New → Folder → type a clear name → press Enter.', result: 'A new yellow folder appears with your chosen name.' },
              { step: 'Rename: Right-click the file or folder → Rename (or press F2) → type the new name → press Enter.', result: 'Keep the file extension unchanged!' },
              { step: 'Copy vs Move: Copy (Ctrl + C then Ctrl + V) keeps a duplicate in both places. Cut/Move (Ctrl + X then Ctrl + V) relocates the file to the new folder.', result: 'Check inside the destination folder to confirm.' },
              { step: 'Delete & Restore: Press Delete to send a file to the Recycle Bin. To restore it, open Recycle Bin → right-click the file → Restore.', result: 'The file returns to its exact original folder.' },
              { step: 'Using a Flash Drive Safely: Insert gently, copy files to the USB drive letter, then click the small USB icon on the Taskbar → Eject before pulling it out.', result: 'Prevents corrupted or missing homework files.' },
            ],
          },
        ],
      },
      {
        id: 'm6-ch2',
        number: 'Chapter 2',
        title: 'Understanding 12 Essential File Extensions',
        blocks: [
          {
            type: 'table',
            caption: 'Table 6.1 — Common File Extensions Explained',
            headers: ['Extension', 'Type of File', 'Typical Programme'],
            rows: [
              ['.docx', 'Word document (formatted text, tables, pictures)', 'Microsoft Word'],
              ['.xlsx', 'Spreadsheet workbook (numbers, formulas, charts)', 'Microsoft Excel'],
              ['.pptx', 'Presentation slideshow', 'Microsoft PowerPoint'],
              ['.pdf', 'Portable Document Format (fixed layout for sharing & printing)', 'Browser / Adobe Reader'],
              ['.jpg / .jpeg', 'Compressed photograph', 'Photos / Paint / Photopea'],
              ['.png', 'Crisp picture supporting transparent backgrounds', 'Paint / Canva / Photopea'],
              ['.mp3', 'Audio / music / voice recording', 'VLC Media Player'],
              ['.mp4', 'Video clip with picture and sound', 'VLC Media Player'],
              ['.html', 'Webpage structure code', 'VS Code / Chrome'],
              ['.css', 'Webpage styling code (colours, fonts, layout)', 'VS Code'],
              ['.py', 'Python programming script', 'VS Code / Python IDLE'],
              ['.txt', 'Simple plain text file without formatting', 'Notepad'],
            ],
          },
          {
            type: 'diagram',
            id: 'folder-tree',
            label: 'Fig 6.1',
            caption: 'Build this exact MY COMPUTER SCHOOL folder structure inside Documents to organise your entire 42-week journey.',
          },
          {
            type: 'callout',
            variant: 'project',
            title: 'Module 6 Practical Project: MY COMPUTER SCHOOL',
            items: [
              'Open Documents and create a main folder named MY COMPUTER SCHOOL.',
              'Inside it, create 7 subfolders: Mathematics, English, Science, Computer Studies, Pictures, Projects, and Assignments.',
              'Create a small text note inside English called My_Poem.txt and a quick Paint sketch inside Pictures called My_Sketch.png.',
              'Practise copying My_Poem.txt into Assignments, then safely deleting the duplicate and restoring it from the Recycle Bin.',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistakes with Files & Folders',
            items: [
              'Saving everything directly onto the Downloads folder or Desktop so it becomes cluttered and hard to locate.',
              'Accidentally deleting the ".docx" or ".png" extension when renaming a file — always keep the ending after the dot intact!',
            ],
          },
          {
            type: 'callout',
            variant: 'real-life',
            title: 'Good Naming Habits Used by Professionals',
            items: [
              'Use clear descriptive names with no strange symbols: for example, Maths_Fractions_Week14.docx instead of newdoc1.docx.',
              'Include dates or module numbers so files line up neatly from oldest to newest.',
            ],
          },
          {
            type: 'callout',
            variant: 'revision',
            title: 'Quick Extension Memory Test',
            items: [
              'Without looking at Table 6.1, name the programme that opens: .docx, .xlsx, .pptx, .png, .mp4, .html, .py.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which item holds groups of related files neatly together?', options: ['Folder', 'Cursor', 'Taskbar', 'Scroll wheel'], correctIndex: 0, explanation: 'Folders organise related files and subfolders.' },
        { question: 'Which file extension belongs to a Microsoft Word document?', options: ['.xlsx', '.docx', '.mp3', '.py'], correctIndex: 1, explanation: '.docx is Word’s standard document extension.' },
        { question: 'A Microsoft Excel spreadsheet ends with:', options: ['.pptx', '.jpg', '.xlsx', '.txt'], correctIndex: 2, explanation: '.xlsx stores Excel workbooks.' },
        { question: 'Which extension represents a Python code file?', options: ['.py', '.html', '.pdf', '.png'], correctIndex: 0, explanation: 'Python scripts end with .py.' },
        { question: 'Which file type is best for sharing a fixed document that looks identical on every device?', options: ['.pdf', '.mp3', '.css', '.txt'], correctIndex: 0, explanation: 'PDF preserves exact layout and formatting.' },
        { question: 'Before pulling out a USB flash drive, you should:', options: ['Shake the laptop', 'Safely Eject it from the Taskbar', 'Rename every file', 'Empty the Recycle Bin'], correctIndex: 1, explanation: 'Ejecting finishes all writing so files stay intact.' },
        { question: 'Which extension is a video file?', options: ['.mp3', '.mp4', '.png', '.css'], correctIndex: 1, explanation: '.mp4 stores video with sound; .mp3 is audio only.' },
        { question: 'What is Cloud Storage?', options: ['Keeping paper in the sky', 'Saving files on secure internet servers', 'Cleaning dust off a monitor', 'A type of printer'], correctIndex: 1, explanation: 'Cloud services store backups online safely.' },
        { question: 'Which key is a fast shortcut to Rename a selected file?', options: ['F2', 'F12', 'Esc', 'Tab'], correctIndex: 0, explanation: 'Pressing F2 enters Rename mode.' },
        { question: 'Which extension styles colours and fonts on a website?', options: ['.html', '.css', '.xlsx', '.mp3'], correctIndex: 1, explanation: 'CSS stands for Cascading Style Sheets.' },
      ],
      shortAnswers: [
        { question: 'Define a file and a folder.', answer: 'A file is a single digital document, picture, video, or programme. A folder is a container used to store and organise files.' },
        { question: 'Why should you choose clear file names like Science_Plants.docx instead of doc1.docx?', answer: 'Descriptive names let you immediately know what is inside without opening every file.' },
        { question: 'Give one advantage of cloud storage.', answer: 'Files are backed up safely online and can be accessed on other approved devices even if your computer is damaged.' },
        { question: 'State what .pptx, .jpg, and .html files contain.', answer: '.pptx = PowerPoint presentation; .jpg = photograph/image; .html = webpage structure.' },
        { question: 'How do you restore a file accidentally deleted to the Recycle Bin?', answer: 'Open the Recycle Bin, right-click the file, and select Restore.' },
      ],
      practicalTasks: [
        'Create the main folder MY COMPUTER SCHOOL with all 7 required subfolders.',
        'Save a short Notepad file directly inside the Computer Studies subfolder.',
        'Copy a file from Computer Studies to Assignments and rename the copy.',
        'Delete a practice file and restore it cleanly from the Recycle Bin.',
        'Identify the file extension of five files on your computer.',
      ],
      assignment: 'Tidy up your practice folder by moving every stray desktop file created so far into its proper MY COMPUTER SCHOOL subfolder.',
      moduleTestTitle: 'Module 6 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Match 8 file extensions (.docx, .xlsx, .pptx, .pdf, .png, .mp3, .mp4, .py) to their file types (8 marks).',
        'Explain Copy vs Cut (Move) (4 marks).',
        'Write the steps to safely eject a USB flash drive (4 marks).',
        'Sketch a folder tree for a student studying Maths, English, and Science (4 marks).',
      ],
      markingGuide: [
        '1 mark per correct extension match.',
        'Copy keeps duplicate; Cut moves original (4 marks).',
        'Close files → Click USB icon → Eject → Wait for safe message → Remove (4 marks).',
        'Clear root folder with three organised subfolders (4 marks).',
      ],
    },
    summary:
      'Neat file and folder management saves time and prevents lost schoolwork. Knowing file extensions tells you which app opens each file, while safe USB ejection and cloud backups protect your projects.',
    keyPoints: [
      'Organise work inside MY COMPUTER SCHOOL and its 7 subfolders.',
      'Never rename the extension after the dot unless instructed.',
      'Always Eject flash drives safely before unplugging.',
    ],
  },

  // =========================================================================
  // MODULE 7: TYPING AND KEYBOARD MASTERY
  // =========================================================================
  {
    id: 'module-7',
    number: 7,
    partNumber: 4,
    title: 'Typing and Keyboard Mastery',
    duration: '3 Weeks',
    level: 'Developing',
    introduction:
      'Searching for keys with two pointing fingers slows your creativity! Touch typing teaches all ten fingers to remember where every key lives—just like a pianist playing without staring at the keys. Accuracy always comes FIRST; speed grows naturally with steady daily practice.',
    objectives: [
      'Place all ten fingers correctly on the Home Row (ASDF JKL;) and sit with healthy posture.',
      'Type words, sentences, paragraphs, capitals, punctuation, and numbers smoothly.',
      'Practise safely using free typing platforms (TypingClub, Typing.com, Keybr).',
      'Explain WPM (Words Per Minute) and complete a 150-word timed typing assessment.',
    ],
    chapters: [
      {
        id: 'm7-ch1',
        number: 'Chapter 1',
        title: 'Keyboard Familiarisation, Home Row & Posture',
        blocks: [
          {
            type: 'diagram',
            id: 'home-row',
            label: 'Fig 7.1',
            caption: 'Always return your fingers gently to the Home Row after reaching for upper or lower keys.',
          },
          {
            type: 'callout',
            variant: 'note',
            title: 'Proper Sitting Posture Checklist',
            items: [
              'Sit tall with your back gently supported by the chair.',
              'Keep both feet flat on the floor (or a small footrest).',
              'Bend elbows comfortably near a 90° angle; float wrists slightly above the desk—do not bend them sharply.',
              'Keep your eyes level with the top third of the screen about an arm’s length away.',
            ],
          },
        ],
      },
      {
        id: 'm7-ch2',
        number: 'Chapter 2',
        title: 'Typing Practice: Words, Sentences & Punctuation',
        blocks: [
          {
            type: 'paragraph',
            text: 'Start with simple Home Row drills (asdf jkl; sad lad flask fall dad ask glad), then add upper-row letters (e, i, r, u, t, y) and lower-row letters (c, v, m, n). Leave ONE single space after each word, full stop, or comma—never two or three! Hold Shift with your OPPOSITE hand when typing a capital letter.',
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Warm-Up Sentence Drills (Copy Accurately)',
            items: [
              'Practice makes steady progress every single day.',
              'The quick brown fox jumps over the lazy dog. (Contains every letter A–Z!)',
              'On Monday, 12 students scored 85% or higher in Computer Studies!',
            ],
          },
        ],
      },
      {
        id: 'm7-ch3',
        number: 'Chapter 3',
        title: 'Speed, Accuracy & Free Typing Platforms',
        blocks: [
          {
            type: 'paragraph',
            text: 'Typing speed is measured in WPM — Words Per Minute. One standard "word" equals five keystrokes (including spaces). Remember our golden rule: accuracy over speed! Typing 22 WPM with 98% accuracy is far better than typing 40 WPM filled with spelling errors.',
          },
          {
            type: 'table',
            caption: 'Table 7.1 — Junior Typing Performance Targets (WPM)',
            headers: ['Level', 'Target Speed', 'Target Accuracy'],
            rows: [
              ['Beginner', '10–15 WPM', '90% or higher'],
              ['Developing', '16–20 WPM', '93% or higher'],
              ['Intermediate', '21–30 WPM', '95% or higher'],
              ['Advanced Junior', '31–40 WPM', '97% or higher'],
            ],
          },
          {
            type: 'list',
            items: [
              'TypingClub (https://www.typingclub.com) — Step-by-step visual hand guides and fun short lessons.',
              'Typing.com (https://www.typing.com) — Structured beginner to advanced curriculum with timed tests.',
              'Keybr (https://www.keybr.com) — Smart drills focusing on the exact letters you need most practice with.',
            ],
          },
          {
            type: 'subheading',
            text: 'Three-Week Home Row to Speed Drill Plan',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Week 1 (Home Row Only): asdf jkl; · dad sad lad ask flask fall glad half dash.',
              'Week 2 (Upper & Lower Rows + Capitals): Reach gently from Home Row and snap fingers back; practise numbers 0–9 and symbols (! ? , . : ;).',
              'Week 3 (Copy & Timed Paragraphs): Copy 3 paragraphs from a favourite storybook accurately, then attempt the 150-word 5-minute check.',
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Did You Know? (Why Is the Keyboard Called QWERTY?)',
            items: [
              'Look at the top left letter row: Q-W-E-R-T-Y! It was arranged in the 1870s for early metal typewriters so fast neighbouring hammers would not jam together.',
            ],
          },
          {
            type: 'callout',
            variant: 'project',
            title: 'Practical Typing Examination (150 Words in 5 Minutes)',
            items: [
              'Open Microsoft Word and ask your teacher to start a 5-minute timer.',
              'Type this passage accurately (or a teacher-selected 150-word school story): "Learning to use a computer well is like discovering a superpower for the mind. Every day, students around the world type essays, calculate sums, design colourful posters, and build creative games. First, we begin slowly by placing our fingers on the home row keys. With patience, focus, and daily practice, our hands remember every letter without looking down at the keyboard. Good typing is never only about speed. Careful spelling, neat spacing, capital letters at the beginning of sentences, and tidy punctuation make every piece of writing clear and enjoyable to read. Always sit upright, relax your shoulders, keep both feet flat, and give your eyes a short rest after twenty minutes. Keep practising steadily, celebrate small improvements, and soon you will type paragraphs confidently for school projects, letters, websites, and Python programmes!"',
              'Teacher checks: Speed (WPM = words ÷ 5 minutes), Accuracy (%), Punctuation, Capitalisation, and Single Spacing.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Cover the student’s hands lightly with a clean sheet of paper ONLY after they already know the Home Row confidently. Never punish slow speed—celebrate every +1% accuracy jump!',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which keys form the Home Row?', options: ['QWERTY UIOP', 'ASDF JKL;', 'ZXCV BNM,', '1234 5678'], correctIndex: 1, explanation: 'Your fingers rest on A-S-D-F and J-K-L-;.' },
        { question: 'Which two keys have small raised bumps to guide your index fingers?', options: ['A and Z', 'F and J', 'E and I', 'S and L'], correctIndex: 1, explanation: 'Bumps on F and J let you find Home Row by touch.' },
        { question: 'Which fingers press the Spacebar?', options: ['Little fingers', 'Thumbs', 'Index fingers', 'Middle fingers'], correctIndex: 1, explanation: 'Either thumb comfortably presses the Spacebar.' },
        { question: 'What does WPM stand for?', options: ['Web Pages Made', 'Words Per Minute', 'Windows Power Mode', 'Weekly Practice Marks'], correctIndex: 1, explanation: 'WPM measures typing speed per minute.' },
        { question: 'Which matters MORE when learning touch typing?', options: ['Banging keys loudly', 'Accuracy over speed', 'Looking down constantly', 'Typing with one finger'], correctIndex: 1, explanation: 'Accuracy builds muscle memory; speed follows naturally.' },
        { question: 'How many spaces should follow a full stop or comma?', options: ['Zero', 'One single space', 'Three spaces', 'Five spaces'], correctIndex: 1, explanation: 'Modern word processing uses one single space.' },
        { question: 'To capitalise a letter typed with the RIGHT hand, hold Shift with your:', options: ['Right thumb', 'Left little finger', 'Both elbows', 'Nose'], correctIndex: 1, explanation: 'Using the opposite hand keeps typing balanced and fluid.' },
        { question: 'Which target range belongs to an Intermediate junior typist?', options: ['3–5 WPM', '10–15 WPM', '21–30 WPM', '80–90 WPM'], correctIndex: 2, explanation: '21–30 WPM is the Intermediate target.' },
        { question: 'Which sentence contains EVERY letter of the English alphabet?', options: ['Hello world!', 'The quick brown fox jumps over the lazy dog.', 'I love school.', 'Computers are fast.'], correctIndex: 1, explanation: 'A pangram uses all 26 letters A–Z.' },
        { question: 'Which of these is a free online typing platform recommended in this course?', options: ['TypingClub', 'PowerPoint', 'VLC Player', 'Calculator'], correctIndex: 0, explanation: 'TypingClub, Typing.com, and Keybr are free typing tutors.' },
      ],
      shortAnswers: [
        { question: 'List the eight Home Row letter/punctuation keys.', answer: 'A, S, D, F (left hand) and J, K, L, ; (right hand).' },
        { question: 'Explain what "touch typing" means.', answer: 'Typing accurately with all ten fingers without looking down at the keyboard.' },
        { question: 'Write three good posture habits while typing.', answer: 'Back straight, feet flat on the floor, elbows near 90°, eyes level with the screen.' },
        { question: 'If a student types 125 words in 5 minutes, what is their WPM?', answer: '125 ÷ 5 = 25 WPM (Intermediate target).' },
        { question: 'Why should accuracy be mastered before trying to type faster?', answer: 'Practising errors trains your fingers to make mistakes repeatedly; slow accurate typing builds reliable habits.' },
      ],
      practicalTasks: [
        'Demonstrate placing both hands on the Home Row with eyes closed.',
        'Complete 10 minutes of guided lessons on TypingClub, Typing.com, or Keybr.',
        'Type the pangram sentence five times accurately with zero spelling errors.',
        'Type a short numbered list using the number row and punctuation marks.',
        'Complete the 150-word 5-minute timed typing examination.',
      ],
      assignment: 'Practise touch typing for 15 minutes on Monday, Wednesday, and Friday. Record your WPM and Accuracy % in your notebook each week.',
      moduleTestTitle: 'Module 7 Typing Mastery Check (25 Marks)',
      moduleTestQuestions: [
        'Speed & Completion of 150-word passage in 5 minutes (10 marks).',
        'Accuracy % (deduct 1 mark per 3 spelling errors, max 7 marks).',
        'Correct capitalisation, punctuation, and single spacing (4 marks).',
        'Observed Home Row hand placement and sitting posture (4 marks).',
      ],
      markingGuide: [
        'Award full speed marks for 25–30+ WPM (or strong steady improvement toward 30 WPM).',
        'Verify single spaces, capital starts, and proper full stops/commas.',
      ],
    },
    summary:
      'Touch typing transforms how confidently you work on computers. Using Home Row finger positions, healthy posture, free practice platforms, and steady accuracy-first drills will help you reach 21–40 WPM.',
    keyPoints: [
      'Find F and J bumps without looking; thumbs rest on Spacebar.',
      'WPM = Words Per Minute. Always choose accuracy over speed.',
      'Practise 15 minutes regularly on TypingClub, Typing.com, or Keybr.',
    ],
  },

  // =========================================================================
  // MODULE 8: MICROSOFT PAINT AND DIGITAL DRAWING
  // =========================================================================
  {
    id: 'module-8',
    number: 8,
    partNumber: 5,
    title: 'Microsoft Paint and Digital Drawing',
    duration: '1 Week',
    level: 'Developing',
    introduction:
      'Before learning advanced graphic design apps, Microsoft Paint gives you a joyful digital sketchbook built right into Windows! You will draw shapes, fill bright colours, write titles, crop neatly, and export your artwork as real PNG or JPG image files.',
    objectives: [
      'Navigate the Microsoft Paint toolbar, brushes, shapes, and colour palette.',
      'Use Pencil, Brush, Eraser, Fill (paint bucket), Text, Crop, and Resize tools.',
      'Save and export finished drawings cleanly as PNG or JPG files.',
      'Complete creative drawing projects including a house, computer, Nigerian flag, school logo, landscape, and birthday card.',
    ],
    chapters: [
      {
        id: 'm8-ch1',
        number: 'Chapter 1',
        title: 'Exploring the Paint Interface & Tools',
        blocks: [
          {
            type: 'diagram',
            id: 'paint-interface',
            label: 'Fig 8.1',
            caption: 'Microsoft Paint places Tools, Brushes, Shapes, and Colours in one neat strip above your white canvas.',
          },
          {
            type: 'list',
            items: [
              'Pencil Tool: Draws thin freehand lines like a sharp graphite pencil.',
              'Brush Tool: Offers thicker artistic strokes (oil brush, crayon, marker, watercolour).',
              'Eraser Tool: Wipes away small mistakes cleanly.',
              'Fill Tool (Paint Bucket): Pours solid colour inside any completely closed shape.',
              'Shapes Tool: Draws crisp rectangles, circles, triangles, arrows, stars, and hearts instantly.',
              'Text Tool ("A"): Click anywhere on the canvas to type colourful greetings or labels.',
              'Colour Palette: Click Color 1 for outlines/brushes and pick custom shades if needed.',
              'Crop & Resize: Trim unwanted white edges (Crop) or adjust picture width/height (Resize).',
              'Save & Export: Click File → Save As → PNG (sharp logos/drawings) or JPEG (photos/cards).',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistake: Paint Spilling Across the Whole Canvas!',
            items: [
              'If clicking the Fill Bucket floods the entire page, your shape outline has a tiny gap! Press Ctrl + Z to undo, zoom in, seal the gap with the Pencil tool, and click Fill again.',
            ],
          },
        ],
      },
      {
        id: 'm8-ch2',
        number: 'Chapter 2',
        title: 'Six Practical Drawing Projects',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Draw a House: Rectangle walls, triangle roof, small window squares, brown door, bright yellow sun, green grass.',
              'Draw a Computer: Monitor rectangle with stand, system unit tower, keyboard box, mouse oval, and label each part with Text Tool.',
              'Draw the Nigerian Flag: Draw one neat rectangle divided into three equal vertical panels. Fill left and right with rich Green, leaving the centre crisp White. Save as Nigerian_Flag.png!',
              'Create a Simple School Logo: Combine a shield or circle shape, a book or star symbol inside, and your school name neatly centred.',
              'Draw a Beautiful Landscape: Blue sky gradient/block, rolling green hills, winding river, trees, clouds, and birds.',
              'Final Project — Colourful Birthday Greeting Card: Draw a border frame, balloons (ovals + lines), a layered cake with candles, and type "Happy Birthday!" in joyful colours and large clear font. Save inside MY COMPUTER SCHOOL → Pictures.',
            ],
          },
          {
            type: 'steps',
            title: 'Step-by-Step Tutorial: Drawing the Nigerian Flag Perfectly',
            items: [
              { step: 'Select the Rectangle shape and draw one wide box across the centre of your white canvas.', result: 'A crisp black outline box appears.' },
              { step: 'Use the Line tool (hold Shift to keep it straight!) to draw TWO vertical dividing lines separating the box into three equal sections.', result: 'Three even panels appear side by side.' },
              { step: 'Pick a rich Forest Green in Color 1, click the Fill (paint bucket) tool, and click inside the LEFT panel and the RIGHT panel.', result: 'Both outer stripes turn green while the middle stays bright white.' },
              { step: 'Use the Text tool (A) underneath to type "The Nigerian Flag — Green, White, Green" and save as Nigerian_Flag.png.', result: 'Your balanced flag artwork is ready for your portfolio!' },
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Double-Check Export Formats',
            items: [
              'Save your Birthday Card once as a .png and once as a .jpg inside Pictures. Right-click each → Properties and compare which file size is smaller!',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Encourage students to hold Shift while drawing vertical lines, squares, and circles—this single habit instantly makes digital artwork look neat and intentional.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which tool pours colour inside a closed shape instantly?', options: ['Eraser', 'Fill (paint bucket)', 'Text tool', 'Crop'], correctIndex: 1, explanation: 'The Fill tool colours enclosed areas in one click.' },
        { question: 'If paint floods the whole canvas when using Fill, what probably happened?', options: ['The screen is dusty', 'There is a small gap in the shape outline', 'You pressed Save', 'The mouse broke'], correctIndex: 1, explanation: 'Colour leaks through tiny gaps; undo and close the outline.' },
        { question: 'Which tool lets you type words on a Paint picture?', options: ['Text tool (A)', 'Pencil', 'Bucket', 'Magnifier'], correctIndex: 0, explanation: 'The A icon inserts editable text.' },
        { question: 'What does Crop do?', options: ['Adds music', 'Trims away unwanted outer parts of a picture', 'Prints five copies', 'Changes computer time'], correctIndex: 1, explanation: 'Crop keeps only the selected area.' },
        { question: 'Which format keeps sharp digital drawings and logos crisp?', options: ['.mp3', '.png', '.docx', '.xlsx'], correctIndex: 1, explanation: 'PNG preserves sharp edges and solid colours.' },
        { question: 'What are the three vertical colours of the Nigerian flag?', options: ['Red, White, Blue', 'Green, White, Green', 'Yellow, Green, Black', 'Blue, Yellow, Red'], correctIndex: 1, explanation: 'The Nigerian flag features equal green, white, and green vertical stripes.' },
        { question: 'Which shortcut immediately undoes a bad brush stroke?', options: ['Ctrl + Z', 'Ctrl + P', 'Ctrl + F', 'Win + L'], correctIndex: 0, explanation: 'Ctrl + Z undoes the last step.' },
        { question: 'To draw a perfectly round circle or straight square, hold which key while dragging?', options: ['Shift', 'Spacebar', 'Esc', 'Enter'], correctIndex: 0, explanation: 'Shift locks shapes to equal proportions.' },
        { question: 'Which tool lets you change the pixel width and height of an image?', options: ['Resize', 'Eraser', 'Pencil', 'Text'], correctIndex: 0, explanation: 'Resize scales the canvas or image dimensions.' },
        { question: 'Where should you save your finished Paint artworks?', options: ['Inside the Recycle Bin', 'MY COMPUTER SCHOOL → Pictures', 'System32 folder', 'Nowhere'], correctIndex: 1, explanation: 'Keeping artworks inside Pictures keeps everything tidy.' },
      ],
      shortAnswers: [
        { question: 'Explain the difference between Pencil and Brush tools in Paint.', answer: 'Pencil draws thin uniform lines; Brush offers thicker textured strokes such as marker, crayon, or watercolour.' },
        { question: 'Why is the Undo button (Ctrl + Z) so helpful while drawing?', answer: 'It lets you reverse an accidental stroke or colour spill in one second without starting over.' },
        { question: 'List the steps to save a Paint drawing as a PNG image.', answer: 'Click File → Save As → PNG picture → choose Pictures folder → type a clear filename → click Save.' },
        { question: 'How do you fix a colour leak from the Fill tool?', answer: 'Undo with Ctrl + Z, zoom in to find the tiny gap, close it with the Pencil tool, and click Fill again.' },
        { question: 'What is the purpose of the Resize tool?', answer: 'To make a drawing smaller or larger in pixels or percentage without cropping out its contents.' },
      ],
      practicalTasks: [
        'Draw and label a neat desktop computer in Paint.',
        'Draw the Nigerian flag with equal Green–White–Green vertical stripes.',
        'Draw a house with a sun and green garden using Shapes and Fill.',
        'Crop excess white border around one drawing and resize it cleanly.',
        'Design and save your colourful Birthday Greeting Card as Birthday_Card.png.',
      ],
      assignment: 'Create a simple school crest/logo in Paint using at least three shapes, two colours, and your school motto.',
      moduleTestTitle: 'Module 8 Practical Assessment (20 Marks)',
      moduleTestQuestions: [
        'Birthday Greeting Card creativity and neat layout (6 marks).',
        'Clean closed shapes with zero accidental paint leaks (5 marks).',
        'Readable typed greeting text and balanced colours (5 marks).',
        'Saved properly as .png inside MY COMPUTER SCHOOL → Pictures (4 marks).',
      ],
      markingGuide: [
        'Evaluate visual balance, neatness, proper tool use, and accurate file saving.',
      ],
    },
    summary:
      'Microsoft Paint teaches core digital art habits: drawing with shapes and brushes, closing outlines cleanly before filling, adding readable text, cropping neatly, and saving PNG/JPG images inside organised folders.',
    keyPoints: [
      'Hold Shift for perfect squares and circles.',
      'Always close shape gaps before using the Fill tool.',
      'Save digital art as .png inside MY COMPUTER SCHOOL → Pictures.',
    ],
  },
];
