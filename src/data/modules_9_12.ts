import { ModuleData } from '../types/textbook';

export const MODULES_9_12: ModuleData[] = [
  // =========================================================================
  // MODULE 9: MICROSOFT WORD MASTERY
  // =========================================================================
  {
    id: 'module-9',
    number: 9,
    partNumber: 5,
    title: 'Microsoft Word Mastery',
    duration: '3 Weeks',
    level: 'Intermediate',
    introduction:
      'Microsoft Word is the world’s best-known word processor—used by students, teachers, authors, doctors, and scientists to type everything from short letters to full books! Across three practical weeks, you will move from typing simple sentences to designing tables, headers, certificates, newsletters, and print-ready PDFs.',
    objectives: [
      'Create, edit, select, copy, save, open, and close Word documents confidently.',
      'Format fonts, sizes, styles, colours, highlighting, alignment, spacing, bullets, numbering, borders, orientation, margins, and page colour.',
      'Insert tables, pictures, shapes, WordArt, page borders, headers, footers, and page numbers.',
      'Produce letters, school reports, newsletters, certificates, PDF exports, and print jobs.',
    ],
    chapters: [
      {
        id: 'm9-ch1',
        number: 'Week 1',
        title: 'Word Fundamentals',
        blocks: [
          {
            type: 'diagram',
            id: 'word-interface',
            label: 'Fig 9.1',
            caption: 'The Microsoft Word Ribbon groups tools under tabs like Home, Insert, Layout, References, and Review.',
          },
          {
            type: 'steps',
            title: 'Creating, Saving, and Re-opening a Document',
            items: [
              { step: 'Open Word from the Start Menu and click Blank document.', result: 'A crisp white virtual sheet appears with a flashing typing cursor.' },
              { step: 'Type your text, pressing Enter ONLY at the end of a paragraph (Word wraps lines automatically!).', result: 'Text flows neatly across the page.' },
              { step: 'Select text by clicking and dragging, double-clicking a word, triple-clicking a paragraph, or pressing Ctrl + A.', result: 'Selected words appear softly shaded so you can edit or copy them.' },
              { step: 'Save with Ctrl + S → choose MY COMPUTER SCHOOL → English/Computer Studies → enter a clear filename → Save.', result: 'Notice the filename now appears on the blue title bar.' },
              { step: 'Close Word cleanly and re-open the saved file via File → Open (Ctrl + O).', result: 'Your saved words return exactly as left.' },
            ],
          },
        ],
      },
      {
        id: 'm9-ch2',
        number: 'Week 2',
        title: 'Text & Page Formatting',
        blocks: [
          {
            type: 'paragraph',
            text: 'Formatting makes a document pleasant and effortless to read. Choose clean, readable fonts (like Calibri, Arial, or Aptos), size 11–12 pt for body paragraphs, and 16–24 pt Bold for headings.',
          },
          {
            type: 'table',
            caption: 'Table 9.1 — Core Formatting Tools on the Home & Layout Tabs',
            headers: ['Tool', 'Keyboard Shortcut', 'Best Classroom Use'],
            rows: [
              ['Bold / Italic / Underline', 'Ctrl+B / Ctrl+I / Ctrl+U', 'Emphasise headings, book titles, and key terms'],
              ['Font Colour & Highlight', 'Home tab A / Marker icon', 'Colour titles subtly; highlight revision clues'],
              ['Alignment (Left, Centre, Right, Justify)', 'Ctrl+L / E / R / J', 'Centre titles; left-align body paragraphs'],
              ['Line & Paragraph Spacing', 'Home → Line Spacing', '1.15 or 1.5 spacing gives words breathing room'],
              ['Bullets & Numbering', 'Home → Bullets / 1-2-3', 'Lists (bullets) and ordered steps (numbers)'],
              ['Borders & Shading', 'Home → Borders icon', 'Box important notes or definitions cleanly'],
              ['Page Orientation', 'Layout → Orientation', 'Portrait (tall reports) or Landscape (certificates)'],
              ['Page Margins & Colour', 'Layout / Design tabs', 'Keep 1-inch margins; use pale colours for posters'],
            ],
          },
        ],
      },
      {
        id: 'm9-ch3',
        number: 'Week 3',
        title: 'Advanced Word Skills, PDF Export & Projects',
        blocks: [
          {
            type: 'list',
            items: [
              'Tables: Insert → Table → choose columns × rows to organise timetables, score sheets, or comparisons.',
              'Pictures & Shapes: Insert → Pictures (or Shapes). Always choose Layout Options → Wrap Text → Square or In Front of Text so images move smoothly!',
              'WordArt & Page Borders: Design → Page Borders for neat certificate frames; Insert → WordArt for decorative headers.',
              'Headers, Footers & Page Numbers: Insert → Header/Footer/Page Number places your name, title, and page numbers automatically on every sheet.',
              'Converting to PDF: File → Save As → choose "PDF (*.pdf)" under Save as type. PDF locks your layout so it looks identical everywhere.',
              'Printing: Press Ctrl + P, verify the selected printer, page range, copies, and Preview before clicking Print.',
            ],
          },
          {
            type: 'callout',
            variant: 'project',
            title: 'Five Word Mastery Projects (+ Final Assessment)',
            items: [
              'Project 1 — Professional Personal Profile (1 page with photo box, hobbies list, and strengths table).',
              'Project 2 — School Assignment (Title, Introduction, Main Content with picture & table, Conclusion).',
              'Project 3 — Birthday Invitation Card (Landscape page, colourful border, WordArt headline, venue table).',
              'Project 4 — One-Page School Newsletter (2 columns, club news, upcoming dates, footer).',
              'Project 5 — Certificate of Achievement (Landscape, ornate page border, centred student name, signature line).',
              'Final Assessment: Create a polished three-page school project on a Science or History topic with cover title, table, picture, header/footer, page numbers, and export a PDF copy.',
            ],
          },
          {
            type: 'steps',
            title: 'Step-by-Step Tutorial: Making a Certificate of Achievement',
            items: [
              { step: 'Click Layout → Orientation → Landscape so the page is wider than tall.', result: 'Your sheet turns sideways like a real award certificate.' },
              { step: 'Click Design → Page Borders → choose Box or Art border in dark blue or gold.', result: 'A crisp decorative frame surrounds all four edges.' },
              { step: 'Press Ctrl + E to centre text; type "CERTIFICATE OF ACHIEVEMENT" (26 pt Bold), "Presented to", the student’s name (30 pt), and the award reason (14 pt).', result: 'Every line sits balanced down the middle of the sheet.' },
              { step: 'Add signature/date lines using underscores, then save as Certificate.docx AND File → Save As → PDF.', result: 'You now have a print-ready certificate that never shifts alignment!' },
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistakes in Microsoft Word',
            items: [
              'Using the Spacebar twenty times to centre a title — ALWAYS use Centre Align (Ctrl + E)!',
              'Forgetting to check Spell Check red wavy lines (right-click underlined words or press F7 to fix spelling cleanly).',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance',
            items: [
              'Before printing any student report, review Print Preview together to check margins, accidental blank extra pages, and readable body font size (11–12 pt).',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which shortcut makes selected text BOLD?', options: ['Ctrl + I', 'Ctrl + B', 'Ctrl + U', 'Ctrl + L'], correctIndex: 1, explanation: 'Ctrl + B toggles Bold.' },
        { question: 'Which tab contains Tables, Pictures, Shapes, Headers, and Page Numbers?', options: ['Insert', 'View', 'Mailings', 'Review'], correctIndex: 0, explanation: 'The Insert tab adds visual and structural items.' },
        { question: 'Which page orientation is wider than it is tall (great for certificates)?', options: ['Portrait', 'Landscape', 'Vertical', 'Justify'], correctIndex: 1, explanation: 'Landscape lays the page sideways.' },
        { question: 'Why do we press Enter only at the end of a paragraph?', options: ['To turn off Word', 'Because Word wraps lines automatically', 'To delete words', 'To print faster'], correctIndex: 1, explanation: 'Word wraps text to the next line cleanly on its own.' },
        { question: 'Which option stops an inserted picture from pushing text awkwardly?', options: ['Wrap Text', 'Spell Check', 'Zoom', 'Undo'], correctIndex: 0, explanation: 'Wrap Text lets you place pictures neatly beside or behind text.' },
        { question: 'What is placed automatically along the BOTTOM of every page?', options: ['Title bar', 'Footer', 'Header', 'WordArt'], correctIndex: 1, explanation: 'Footers hold page numbers and notes at the bottom.' },
        { question: 'Which format locks your Word layout identically for sharing and printing?', options: ['.mp3', '.pdf', '.py', '.txt'], correctIndex: 1, explanation: 'PDF preserves exact fonts, images, and layout.' },
        { question: 'Which alignment lines text up down the middle of the page?', options: ['Left', 'Right', 'Centre', 'Justify'], correctIndex: 2, explanation: 'Centre alignment (Ctrl + E) suits titles and invitations.' },
        { question: 'To create a step-by-step recipe list, which list type is best?', options: ['Numbered list', 'Page border', 'Landscape', 'WordArt'], correctIndex: 0, explanation: 'Numbered lists show exact sequence.' },
        { question: 'Which shortcut opens the Print preview screen?', options: ['Ctrl + S', 'Ctrl + P', 'Ctrl + Z', 'Ctrl + F'], correctIndex: 1, explanation: 'Ctrl + P opens Print settings and preview.' },
      ],
      shortAnswers: [
        { question: 'Write the difference between a Header and a Footer.', answer: 'A Header appears automatically at the top margin of each page; a Footer appears at the bottom margin (often holding page numbers).' },
        { question: 'Why is converting a finished report to PDF useful?', answer: 'A PDF keeps your exact layout, fonts, and images intact on any computer or phone without accidental editing.' },
        { question: 'When should you use Bullets instead of Numbering?', answer: 'Use bullets for unordered groups (like favourite fruits) and numbering for ordered steps or rankings.' },
        { question: 'Explain how to insert a 3-column by 4-row table in Word.', answer: 'Click Insert → Table → drag across 3 columns and down 4 rows, then click to insert.' },
        { question: 'List three things you check in Print Preview before printing.', answer: 'Correct printer selected, page count/margins fit neatly, no cut-off words, and correct orientation.' },
      ],
      practicalTasks: [
        'Create and save a neatly formatted one-page Personal Profile.',
        'Insert a 3×4 table listing your favourite school subjects, teacher, and favourite topic.',
        'Add a Header with your name and a Footer with automatic page numbering.',
        'Design a Landscape Birthday Invitation with a page border.',
        'Export one Word document as a PDF inside MY COMPUTER SCHOOL → Assignments.',
      ],
      assignment: 'Write a friendly formal letter to your school headteacher suggesting one new activity for the Computer Club. Format it cleanly and save as Club_Letter.docx.',
      moduleTestTitle: 'Module 9 Final Practical Assessment (30 Marks)',
      moduleTestQuestions: [
        'Create a 3-page school project with clear title, headings, formatted paragraphs, 1.15 spacing, bullets (10 marks).',
        'Include at least one inserted picture (with Wrap Text) and one neat table (8 marks).',
        'Include Headers, Footers, automatic page numbering, and a page border on Page 1 (6 marks).',
        'Save as .docx AND export a clean .pdf inside MY COMPUTER SCHOOL → Projects (6 marks).',
      ],
      markingGuide: [
        'Award marks for visual hierarchy, spelling accuracy, aligned margins, clean wrapping, and accurate PDF export.',
      ],
    },
    summary:
      'Microsoft Word helps you craft clean, authoritative documents. Combining clear text formatting, tables, images, headers/footers, page borders, and PDF export turns any school project into publication-quality work.',
    keyPoints: [
      'Use Ctrl+B/I/U for emphasis; Ctrl+E centres titles; Ctrl+S saves often.',
      'Always use Wrap Text after inserting pictures.',
      'Export finished assignments to PDF when sharing or printing.',
    ],
  },

  // =========================================================================
  // MODULE 10: MICROSOFT EXCEL MASTERY
  // =========================================================================
  {
    id: 'module-10',
    number: 10,
    partNumber: 6,
    title: 'Microsoft Excel Mastery',
    duration: '3 Weeks',
    level: 'Intermediate',
    introduction:
      'Welcome to the world of spreadsheets! Microsoft Excel is like a giant intelligent sheet of squared maths paper that never gets tired of adding, averaging, sorting, and drawing charts. When you change one number, Excel recalculates every total automatically in a blink!',
    objectives: [
      'Identify Workbooks, Worksheets, Rows, Columns, Cells, and Cell References (e.g. B2).',
      'Enter, edit, format data, and adjust column widths and row heights cleanly.',
      'Write accurate formulas using =SUM, =AVERAGE, =MAX, =MIN, =COUNT, and arithmetic operators (+, −, *, /).',
      'Calculate percentages, sort tables, build attendance registers & score sheets, and create bar & pie charts.',
    ],
    chapters: [
      {
        id: 'm10-ch1',
        number: 'Week 1',
        title: 'Excel Fundamentals',
        blocks: [
          {
            type: 'vocab',
            terms: [
              { term: 'Workbook', meaning: 'The entire Excel file (.xlsx) containing one or more tabs.' },
              { term: 'Worksheet', meaning: 'One individual grid page inside a workbook (Sheet1, Sheet2, etc.).' },
              { term: 'Row', meaning: 'A horizontal line of boxes numbered 1, 2, 3, ...' },
              { term: 'Column', meaning: 'A vertical line of boxes labelled A, B, C, ...' },
              { term: 'Cell & Cell Reference', meaning: 'One single box where a row and column meet. Its address is Column + Row (e.g. B2).' },
            ],
          },
          {
            type: 'diagram',
            id: 'excel-interface',
            label: 'Fig 10.1',
            caption: 'Every Excel formula begins with an equals sign (=). Notice cell E2 uses =SUM(B2:D2) to add John’s three scores automatically!',
          },
          {
            type: 'list',
            items: [
              'Entering & Editing Data: Click a cell, type text or numbers, press Enter. Double-click or press F2 to edit inside a cell.',
              'Adjusting Width & Height: Drag the boundary line between column letters (A | B), or double-click that line for instant AutoFit!',
              'Formatting Cells: Apply bold header shading, borders, currency/percentage signs, and neat alignment.',
            ],
          },
        ],
      },
      {
        id: 'm10-ch2',
        number: 'Week 2',
        title: 'Mathematical Calculations & Essential Formulas',
        blocks: [
          {
            type: 'table',
            caption: 'Table 10.1 — Essential Excel Formulas & Arithmetic Operators',
            headers: ['Formula / Operator', 'Example', 'What It Calculates'],
            rows: [
              ['Addition (+)', '=A1+B1', 'Adds two cells together'],
              ['Subtraction (−)', '=A1-B1', 'Subtracts B1 from A1'],
              ['Multiplication (*)', '=A1*B1', 'Multiplies A1 by B1 (uses asterisk *)'],
              ['Division (/)', '=A1/B1', 'Divides A1 by B1 (uses forward slash /)'],
              ['SUM', '=SUM(A1:A5)', 'Adds all numbers from A1 through A5'],
              ['AVERAGE', '=AVERAGE(A1:A5)', 'Finds the mean (average) of the range'],
              ['MAX', '=MAX(A1:A5)', 'Finds the highest score in the range'],
              ['MIN', '=MIN(A1:A5)', 'Finds the lowest score in the range'],
              ['COUNT', '=COUNT(A1:A5)', 'Counts how many cells contain numbers'],
              ['Percentage', '=(E2/300)*100', 'Finds score out of 300 as a percentage'],
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistakes in Excel',
            items: [
              'Forgetting the equals sign (=): If you type SUM(B2:D2) without =, Excel treats it as plain words instead of calculating!',
              'Seeing #### inside a cell: Do not panic! It simply means the column is too narrow to show the number. Double-click the column edge to widen it.',
              'Using "x" for multiplication instead of "*": Always use asterisk * for multiply and slash / for divide.',
            ],
          },
        ],
      },
      {
        id: 'm10-ch3',
        number: 'Week 3',
        title: 'Practical Project: Examination Result Sheet & Charts',
        blocks: [
          {
            type: 'paragraph',
            text: 'Excel shines when analysing real school data such as class attendance registers (counting P for Present) and examination result sheets. Let us build the exact class score sheet below and verify every number!',
          },
          {
            type: 'table',
            caption: 'Table 10.2 — Practical Project Data & Verified Formula Results',
            headers: ['Student (A)', 'Maths (B)', 'English (C)', 'Science (D)', 'Total (E)', 'Average (F)', 'Percentage (G)'],
            rows: [
              ['John', '80', '75', '85', '=SUM(B2:D2) → 240', '=AVERAGE(B2:D2) → 80.0', '=E2/300 → 80%'],
              ['Mary', '90', '85', '80', '=SUM(B3:D3) → 255', '=AVERAGE(B3:D3) → 85.0', '=E3/300 → 85%'],
              ['Peter', '70', '65', '75', '=SUM(B4:D4) → 210', '=AVERAGE(B4:D4) → 70.0', '=E4/300 → 70%'],
            ],
          },
          {
            type: 'paragraph',
            text: 'To find the class Highest Total use =MAX(E2:E4) which returns 255 (Mary). To find the Lowest Total use =MIN(E2:E4) which returns 210 (Peter). To sort from highest to lowest score, highlight the table → Data → Sort → Total (Largest to Smallest).',
          },
          {
            type: 'diagram',
            id: 'excel-chart',
            label: 'Fig 10.2',
            caption: 'Advanced Challenge: Highlight student names and averages, then click Insert → Column/Bar Chart to compare scores visually.',
          },
          {
            type: 'steps',
            title: 'Creating a Bar Chart or Pie Chart in 4 Steps',
            items: [
              { step: 'Select column A (John, Mary, Peter), hold Ctrl, and select column F (Average scores).', result: 'Both columns are neatly highlighted.' },
              { step: 'Click the Insert tab → Charts group → choose Clustered Column/Bar Chart (or Pie Chart).', result: 'A chart appears right on your worksheet.' },
              { step: 'Double-click the chart title and type "Students’ Average Examination Scores".', result: 'Readers understand your chart immediately.' },
              { step: 'Check Page Layout → Orientation (Landscape) before printing (Ctrl + P).', result: 'Your table and chart fit on a single neat sheet.' },
            ],
          },
          {
            type: 'table',
            caption: 'Table 10.3 — Bonus Worked Example: Weekly Class Attendance Register',
            headers: ['Student', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Days Present (=COUNTIF)'],
            rows: [
              ['John', 'P', 'P', 'P', 'A', 'P', '=COUNTIF(B2:F2,"P") → 4'],
              ['Mary', 'P', 'P', 'P', 'P', 'P', '=COUNTIF(B3:F3,"P") → 5'],
              ['Peter', 'P', 'A', 'P', 'P', 'P', '=COUNTIF(B4:F4,"P") → 4'],
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Live Spreadsheet Magic!',
            items: [
              'Change Peter’s Maths score in cell B4 from 70 to 95. Watch Excel automatically update his Total (235), Average (78.3), Percentage (78.3%), AND lift his bar on the chart instantly!',
            ],
          },
          {
            type: 'callout',
            variant: 'real-life',
            title: 'Where Adults Use Spreadsheets Every Day',
            items: [
              'Supermarket managers track daily sales, teachers compute term report averages, banks calculate interest, and families plan monthly shopping budgets in Excel.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Every Excel formula MUST start with which symbol?', options: ['+', '=', '#', '*'], correctIndex: 1, explanation: 'The equals sign tells Excel to calculate a formula.' },
        { question: 'Where column C and row 5 intersect, what is the cell reference?', options: ['5C', 'C5', 'C+5', 'Row5'], correctIndex: 1, explanation: 'Column letter always comes before row number.' },
        { question: 'Which formula adds numbers from A1 through A5?', options: ['=ADD(A1:A5)', '=SUM(A1:A5)', '=TOTAL(A1:A5)', '=PLUS(A1:A5)'], correctIndex: 1, explanation: '=SUM(A1:A5) sums the entire range.' },
        { question: 'Which symbol performs MULTIPLICATION in Excel?', options: ['x', '×', '*', '/'], correctIndex: 2, explanation: 'Excel uses the asterisk (*) for multiplication.' },
        { question: 'What does =MAX(B2:B4) return for scores 80, 90, and 70?', options: ['70', '80', '90', '240'], correctIndex: 2, explanation: 'MAX finds the largest value.' },
        { question: 'What does =MIN(B2:B4) return for scores 80, 90, and 70?', options: ['70', '80', '90', '3'], correctIndex: 0, explanation: 'MIN finds the smallest value.' },
        { question: 'What does =COUNT(A1:A5) measure?', options: ['Average', 'How many cells contain numbers', 'Largest word', 'Font size'], correctIndex: 1, explanation: 'COUNT tallies numeric cells.' },
        { question: 'If a cell displays #####, what should you do?', options: ['Delete Excel', 'Widen the column', 'Turn off the computer', 'Change colour to red'], correctIndex: 1, explanation: '##### means the column is too narrow to show the number.' },
        { question: 'Calculate Mary’s total if her scores are Maths 90, English 85, Science 80:', options: ['240', '255', '210', '265'], correctIndex: 1, explanation: '90 + 85 + 80 = 255.' },
        { question: 'Which tab inserts Bar Charts and Pie Charts?', options: ['Insert', 'Review', 'Home', 'File'], correctIndex: 0, explanation: 'All chart types live on the Insert tab.' },
      ],
      shortAnswers: [
        { question: 'Explain the difference between a Workbook and a Worksheet.', answer: 'A Workbook is the whole Excel file (.xlsx); a Worksheet is one single tab/grid page inside it.' },
        { question: 'Write the Excel formula to find the average of cells B2, C2, and D2.', answer: '=AVERAGE(B2:D2)' },
        { question: 'Calculate Peter’s total and average (Maths 70, English 65, Science 75).', answer: 'Total = 210; Average = 210 ÷ 3 = 70.' },
        { question: 'Why is a formula better than typing an answer manually?', answer: 'If a score changes later, Excel updates the total, average, and chart automatically without recalculating by hand.' },
        { question: 'Name two charts you can build in Excel and one use for each.', answer: 'Bar/Column Chart (comparing students’ scores) and Pie Chart (showing parts of a whole percentage budget).' },
      ],
      practicalTasks: [
        'Enter John, Mary, and Peter’s exact subject scores into Excel with bold styled headers.',
        'Use =SUM and =AVERAGE formulas to calculate Totals and Averages for all three students.',
        'Add rows below calculating Highest (=MAX), Lowest (=MIN), and Count (=COUNT).',
        'Sort the table by Total score from highest to lowest.',
        'Insert a labelled Bar Chart showing students’ average scores and save as Exam_Results.xlsx.',
      ],
      assignment: 'Create a simple 5-day pocket-money or lunch expense tracker in Excel using =SUM to find your weekly total and =AVERAGE for daily average.',
      moduleTestTitle: 'Module 10 Comprehensive Practical Test (25 Marks)',
      moduleTestQuestions: [
        'Accurate data entry, borders, header formatting, and AutoFit widths (6 marks).',
        'Correct =SUM, =AVERAGE, =MAX, =MIN, and Percentage formulas (10 marks).',
        'Cleanly labelled Bar Chart comparing average scores (5 marks).',
        'Saved as Exam_Results.xlsx inside MY COMPUTER SCHOOL → Mathematics (4 marks).',
      ],
      markingGuide: [
        'Click cells E2:F4 in Excel to verify genuine formulas are used, NOT manually typed totals!',
      ],
    },
    summary:
      'Microsoft Excel turns rows, columns, and cells into a dynamic calculating machine. Mastering formulas (=SUM, =AVERAGE, =MAX, =MIN, =COUNT), sorting, percentages, and charts equips you to analyse real data effortlessly.',
    keyPoints: [
      'Always begin every formula with =.',
      'Use * to multiply and / to divide.',
      'Check #### by widening the column.',
      'Use charts to make numbers tell a visual story.',
    ],
  },

  // =========================================================================
  // MODULE 11: MICROSOFT POWERPOINT MASTERY
  // =========================================================================
  {
    id: 'module-11',
    number: 11,
    partNumber: 7,
    title: 'Microsoft PowerPoint Mastery',
    duration: '2 Weeks',
    level: 'Intermediate',
    introduction:
      'Have you ever stood in front of a class to explain the Solar System or your favourite science topic? Microsoft PowerPoint helps you turn ideas into crisp, colourful slideshows that capture your audience’s attention while you speak with confidence.',
    objectives: [
      'Create presentations, add slides, select layouts, apply themes, and style backgrounds.',
      'Insert text, pictures, shapes, tables, charts, audio, video, and slide numbers.',
      'Apply smooth slide transitions, purposeful object animations, and presentation timings.',
      'Deliver a clear ten-slide presentation orally in Presentation Mode (F5).',
    ],
    chapters: [
      {
        id: 'm11-ch1',
        number: 'Week 1',
        title: 'PowerPoint Fundamentals',
        blocks: [
          {
            type: 'diagram',
            id: 'powerpoint-interface',
            label: 'Fig 11.1',
            caption: 'Thumbnail slides sit on the left while you design the active slide in the centre stage.',
          },
          {
            type: 'list',
            items: [
              'Slides & Layouts: Click Home → New Slide and pick Title Slide, Title and Content, or Two Content depending on what you are showing.',
              'Keep Slides Clean (The 6×6 Guide): Aim for short, clear bullet points—never paste giant essays onto a slide!',
              'Pictures & Shapes: Insert pictures relevant to your topic and frame headings neatly with clean shapes.',
              'Themes & Backgrounds: Use Design → Themes to give every slide matching fonts and harmonious colours automatically.',
            ],
          },
        ],
      },
      {
        id: 'm11-ch2',
        number: 'Week 2',
        title: 'Transitions, Animations, Media & Oral Delivery',
        blocks: [
          {
            type: 'list',
            items: [
              'Slide Transitions: Movement between ONE slide and the NEXT (e.g. Fade or Push). Stick to 1–2 calm transitions across a deck.',
              'Object Animations: Movement applied to individual text or pictures ON a slide (Entrance, Emphasis, Exit). Avoid dizzying spins!',
              'Adding Audio, Video, Tables & Charts: Found on the Insert tab to enrich science or school presentations.',
              'Slide Numbering: Insert → Slide Number keeps long decks organised for teachers.',
              'Presentation Mode & Timing: Press F5 to start full-screen from Slide 1 (Esc exits). Use Slide Show → Rehearse Timings to practise pacing.',
              'Saving & Exporting: Save as .pptx to edit later, OR File → Export → Create PDF/Video.',
            ],
          },
          {
            type: 'callout',
            variant: 'project',
            title: 'Six Practice Topics & Final Ten-Slide Presentation',
            items: [
              'Mini practice topics: (1) My Family, (2) My School, (3) The Human Body, (4) The Solar System, (5) Environmental Pollution, (6) The Importance of Education.',
              'FINAL PROJECT: Build a ten-slide presentation titled "THE IMPORTANCE OF COMPUTER EDUCATION TO CHILDREN".',
            ],
          },
          {
            type: 'table',
            caption: 'Table 11.1 — Blueprint for Your 10-Slide Final Presentation',
            headers: ['Slide', 'Title', 'Key Visual / Bullet Suggestion'],
            rows: [
              ['1', 'Title Slide', 'Topic title, student name, class, date + laptop image'],
              ['2', 'Introduction', 'Why computers matter to every 10-year-old today'],
              ['3', 'Learning & Research', 'Finding verified science/history facts online'],
              ['4', 'Office Skills', 'Word reports, Excel charts, PowerPoint talks'],
              ['5', 'Digital Creativity', 'Drawing cards, posters, logos in Paint/Canva'],
              ['6', 'Coding & Games', 'Building Scratch quizzes, websites, Python apps'],
              ['7', 'Internet Safety', 'Secret passwords, safe links, asking trusted adults'],
              ['8', 'Future Opportunities', 'Jobs using technology (doctors, engineers, teachers)'],
              ['9', 'Tips for Students', 'Healthy posture, 20–20–20 rule, regular practice'],
              ['10', 'Conclusion & Thank You', '1-sentence takeaway + friendly "Questions?" closing'],
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Mistakes in PowerPoint',
            items: [
              'Reading word-for-word off the screen with your back to the audience — keep bullets short so you can speak naturally!',
              'Using bouncing spinning animations on every bullet point, which distracts viewers from your facts.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What is one individual page inside a PowerPoint presentation called?', options: ['Sheet', 'Slide', 'Row', 'Folder'], correctIndex: 1, explanation: 'PowerPoint decks are composed of slides.' },
        { question: 'Which key starts your slideshow full-screen from Slide 1?', options: ['F5', 'F1', 'Esc', 'Tab'], correctIndex: 0, explanation: 'F5 launches Presentation Mode.' },
        { question: 'What moves you from ONE slide to the NEXT with a visual effect?', options: ['Transition', 'Animation', 'Formula', 'Hyperlink'], correctIndex: 0, explanation: 'Transitions operate between slides.' },
        { question: 'What makes a single title or picture fly onto a slide?', options: ['Transition', 'Object Animation', 'Margins', 'Header'], correctIndex: 1, explanation: 'Animations animate items within a slide.' },
        { question: 'Which tab gives every slide a matching colour scheme and font style?', options: ['Design (Themes)', 'Review', 'Insert', 'View'], correctIndex: 0, explanation: 'Themes ensure visual consistency.' },
        { question: 'Good slides should contain:', options: ['Giant 20-line paragraphs', 'Short, clear bullets and crisp pictures', 'Tiny yellow text on white', 'Ten different loud animations'], correctIndex: 1, explanation: 'Audience-friendly slides stay brief and readable.' },
        { question: 'Which extension belongs to a PowerPoint presentation?', options: ['.docx', '.xlsx', '.pptx', '.py'], correctIndex: 2, explanation: '.pptx stores PowerPoint files.' },
        { question: 'Which key exits full-screen Presentation Mode?', options: ['Enter', 'Esc', 'Shift', 'Spacebar'], correctIndex: 1, explanation: 'Esc returns you to editing view.' },
        { question: 'Why should speakers practise aloud before presenting?', options: ['To build confidence, clear voice, and good timing', 'To delete slides', 'To avoid eye contact', 'To read silently'], correctIndex: 0, explanation: 'Oral rehearsal improves pacing and confidence.' },
        { question: 'Where do you add automatic slide numbers?', options: ['Insert → Slide Number', 'Paint bucket', 'Formula bar', 'Recycle Bin'], correctIndex: 0, explanation: 'Insert handles headers, footers, and slide numbers.' },
      ],
      shortAnswers: [
        { question: 'Explain the difference between a Transition and an Animation.', answer: 'A Transition is the visual effect between slides; an Animation is the effect on an individual object or text box on a slide.' },
        { question: 'Why is a consistent Theme better than picking random colours on every slide?', answer: 'Consistent themes look polished, readable, and professional so the audience focuses on your message.' },
        { question: 'List three tips for presenting clearly to an audience.', answer: 'Speak clearly, make eye contact (do not stare only at the screen), and explain points in your own words.' },
        { question: 'Name three things you can insert onto a PowerPoint slide.', answer: 'Text, pictures, shapes, tables, charts, audio, or video (any three).' },
        { question: 'What is the file extension for a saved PowerPoint deck?', answer: '.pptx' },
      ],
      practicalTasks: [
        'Create a 5-slide practice presentation on "The Solar System".',
        'Apply a clean Theme and appropriate layouts.',
        'Insert at least one relevant picture and one shape.',
        'Add subtle Fade transitions and one simple entrance animation.',
        'Deliver your 10-slide final presentation aloud using F5.',
      ],
      assignment: 'Outline 10 short bullet headlines in your notebook before designing your final presentation slides.',
      moduleTestTitle: 'Module 11 Final Oral & Slide Project (30 Marks)',
      moduleTestQuestions: [
        'All 10 required slides present with clear, short bullets (10 marks).',
        'Readable Theme, pictures, clean contrast, and slide numbers (8 marks).',
        'Tasteful transitions & animations without clutter (4 marks).',
        'Confident oral presentation and time control (8 marks).',
      ],
      markingGuide: [
        'Assess both digital slide craftsmanship and clear spoken communication.',
      ],
    },
    summary:
      'PowerPoint lets you combine brief key points, visual imagery, charts, and calm motion into engaging presentations. Clean themes and confident oral delivery make your ideas shine.',
    keyPoints: [
      'Short bullets + crisp visuals beat overcrowded text walls.',
      'Transitions = between slides; Animations = on slide objects.',
      'Press F5 to present and Esc to stop.',
    ],
  },

  // =========================================================================
  // MODULE 12: INTERNET AND WEB BROWSING
  // =========================================================================
  {
    id: 'module-12',
    number: 12,
    partNumber: 7,
    title: 'Internet and Web Browsing',
    duration: '2 Weeks',
    level: 'Intermediate',
    introduction:
      'The internet connects billions of computers across every continent so knowledge, maps, videos, and books can be shared in seconds. In this module, you will learn how the internet differs from the World Wide Web, how to search smartly for school topics, and how to judge whether an online fact is trustworthy.',
    objectives: [
      'Distinguish between the Internet (the roads/network) and the World Wide Web (the websites travelling on it).',
      'Use web browsers, address bars (URLs), tabs, search engines, and hyperlinks effectively.',
      'Download approved files and upload homework safely under adult supervision.',
      'Evaluate online information and research using trusted child-friendly platforms.',
    ],
    chapters: [
      {
        id: 'm12-ch1',
        number: 'Chapter 1',
        title: 'Internet, World Wide Web, Browsers & URLs',
        blocks: [
          {
            type: 'vocab',
            terms: [
              { term: 'Internet', meaning: 'The giant worldwide network of physical cables, satellites, routers, and servers linking computers together.' },
              { term: 'World Wide Web (WWW)', meaning: 'The huge collection of webpages and websites that travel across the internet—like shops sitting along a road network.' },
              { term: 'Web Browser', meaning: 'The app used to view websites (e.g. Google Chrome, Microsoft Edge, Firefox).' },
              { term: 'Search Engine', meaning: 'A smart tool (like Google or Bing) that helps you find relevant webpages by typing keywords.' },
              { term: 'URL (Website Address)', meaning: 'The unique address typed into the browser bar, e.g. https://www.bbc.co.uk/bitesize.' },
              { term: 'Hyperlink', meaning: 'A clickable word, picture, or button that jumps straight to another webpage.' },
            ],
          },
          {
            type: 'diagram',
            id: 'browser-anatomy',
            label: 'Fig 12.1',
            caption: 'Always look for https:// (secure encrypted connection) and read the website name carefully before trusting a page.',
          },
        ],
      },
      {
        id: 'm12-ch2',
        number: 'Chapter 2',
        title: 'Smart Research, Safe Downloads & Trusted Sites',
        blocks: [
          {
            type: 'subheading',
            text: 'Three Golden Rules for Evaluating Online Information',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Check WHO wrote it: Prefer trusted schools, museums, science agencies, and encyclopaedias (.edu, .gov, .ac.uk, or well-known educational publishers).',
              'Check WHEN it was updated: Science and geography facts change over time.',
              'Double-check across TWO sources: Compare what you find on a website with a textbook or a second trusted site!',
            ],
          },
          {
            type: 'subheading',
            text: 'Recommended Free Educational Websites',
          },
          {
            type: 'list',
            items: [
              'Khan Academy — https://www.khanacademy.org (Maths, science, and computer lessons).',
              'BBC Bitesize — https://www.bbc.co.uk/bitesize (Fun UK primary & secondary guides).',
              'National Geographic Kids — https://kids.nationalgeographic.com (Animals, space, maps, and history).',
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Safe Downloading & Uploading Rules',
            items: [
              'Ask a parent or teacher BEFORE downloading any file, PDF, or game.',
              'Only upload homework onto approved school portals—never upload personal family photos to unknown sites.',
            ],
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Guided Online Research Activities',
            items: [
              'Search for "photosynthesis for kids" and write three simple facts in your own words.',
              'List the eight planets of the Solar System in order from the Sun.',
              'Find the capitals of five African countries (e.g. Nigeria, Kenya, Egypt, Ghana, South Africa).',
              'Watch one short approved educational science video on Khan Academy or BBC Bitesize.',
              'Research one inspiring fact about Nigerian history.',
              'With adult supervision, download one approved educational PDF into MY COMPUTER SCHOOL → Science.',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Keyword Sharpshooter',
            items: [
              'Compare searching just "planets" vs searching "order of eight planets from the sun for kids BBC Bitesize". Which search gives cleaner, safer school results immediately?',
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Did You Know? (Who Invented the World Wide Web?)',
            items: [
              'In 1989, British scientist Sir Tim Berners-Lee invented the World Wide Web (including HTML, URLs, and the first web browser) so scientists worldwide could share research papers effortlessly!',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which analogy best separates the Internet from the World Wide Web?', options: ['Internet = roads; Web = shops/websites on the roads', 'They are both printers', 'Web = cables; Internet = paper', 'Neither uses computers'], correctIndex: 0, explanation: 'The internet is the network infrastructure; the Web is the content.' },
        { question: 'Which app is a web browser?', options: ['Microsoft Word', 'Google Chrome', 'Scratch', 'Calculator'], correctIndex: 1, explanation: 'Chrome, Edge, and Firefox display webpages.' },
        { question: 'A clickable word or image that takes you to another page is a:', options: ['Hyperlink', 'Keyboard', 'Margin', 'Folder'], correctIndex: 0, explanation: 'Hyperlinks connect webpages together.' },
        { question: 'What does "https://" at the start of a URL indicate?', options: ['A broken computer', 'A more secure encrypted connection', 'Free ice cream', 'A PDF file'], correctIndex: 1, explanation: 'HTTPS encrypts data travelling between your browser and the site.' },
        { question: 'Saving a file FROM the internet TO your computer is called:', options: ['Uploading', 'Downloading', 'Printing', 'Deleting'], correctIndex: 1, explanation: 'Downloading brings files down to your device.' },
        { question: 'Sending a homework file FROM your laptop UP TO a school portal is:', options: ['Downloading', 'Uploading', 'Formatting', 'Cropping'], correctIndex: 1, explanation: 'Uploading sends local files onto a server.' },
        { question: 'What is the BEST habit when researching a school fact online?', options: ['Trust the very first rumour you read', 'Compare two trusted sources or check a textbook', 'Copy and paste without reading', 'Click every flashing advert'], correctIndex: 1, explanation: 'Cross-checking reliable sources ensures accuracy.' },
        { question: 'Which of these is a trusted free educational website?', options: ['Khan Academy', 'Unknown pop-up site', 'Free-Cheats-4U', 'Mystery Download'], correctIndex: 0, explanation: 'Khan Academy, BBC Bitesize, and NatGeo Kids are reputable learning sites.' },
        { question: 'Before downloading any file from the internet, you should:', options: ['Download it twice', 'Ask a parent or teacher for permission', 'Turn off your monitor', 'Tell a stranger online'], correctIndex: 1, explanation: 'Adult approval prevents malware and unsafe files.' },
        { question: 'Typing exact keywords like "planets solar system order" works best in a:', options: ['Search engine', 'Paint brush', 'Calculator', 'Recycle Bin'], correctIndex: 0, explanation: 'Search engines index webpages by clear keywords.' },
      ],
      shortAnswers: [
        { question: 'Explain the difference between a web browser and a search engine.', answer: 'A browser (Chrome, Edge) opens websites; a search engine (Google, Bing) is a website inside the browser that finds pages matching your keywords.' },
        { question: 'What is a URL?', answer: 'Uniform Resource Locator—the exact web address of a site or page, typed into the address bar.' },
        { question: 'Give two ways to check if an online article is trustworthy.', answer: 'Check who published it (trusted school/organisation) and verify the fact against a second reliable source or textbook.' },
        { question: 'Write the capitals of five African countries.', answer: 'Nigeria → Abuja; Ghana → Accra; Kenya → Nairobi; Egypt → Cairo; South Africa → Pretoria (administrative) / Cape Town (legislative) / Bloemfontein (judicial).' },
        { question: 'Why should students rewrite research facts in their own words?', answer: 'To understand the topic deeply and avoid copying someone else’s work (plagiarism).' },
      ],
      practicalTasks: [
        'Open a browser and navigate cleanly to BBC Bitesize or Khan Academy.',
        'Search safely for photosynthesis and summarise it in two sentences in Word.',
        'Open two tabs and switch between them smoothly.',
        'Bookmark one approved educational website with teacher permission.',
        'Download an approved educational PDF into MY COMPUTER SCHOOL → Science.',
      ],
      assignment: 'Research one planet in the Solar System using National Geographic Kids. Write 5 bullet facts plus the exact URL where you found them.',
      moduleTestTitle: 'Module 12 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Define Internet, World Wide Web, Browser, Search Engine, and Hyperlink (10 marks).',
        'Explain Downloading vs Uploading (4 marks).',
        'List three checks for evaluating whether an online source is reliable (6 marks).',
      ],
      markingGuide: [
        '2 marks each for accurate definitions; 4 marks clear Download/Upload distinction; 2 marks per reliability check.',
      ],
    },
    summary:
      'The internet links computers globally while the World Wide Web houses websites viewed through browsers. Clear search keywords, trusted educational sites, careful fact-checking, and adult-supervised downloads make online research safe and rewarding.',
    keyPoints: [
      'Browser opens websites; Search engine finds them.',
      'Look for https:// and trusted sources; cross-check facts.',
      'Never download files without parent or teacher permission.',
    ],
  },
];
