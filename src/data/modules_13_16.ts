import { ModuleData } from '../types/textbook';

export const MODULES_13_16: ModuleData[] = [
  // =========================================================================
  // MODULE 13: EMAIL AND DIGITAL COMMUNICATION
  // =========================================================================
  {
    id: 'module-13',
    number: 13,
    partNumber: 8,
    title: 'Email and Digital Communication',
    duration: '1 Week',
    level: 'Intermediate',
    introduction:
      'Electronic mail (email) sends letters, homework files, and invitations across the world in a single second—with no paper stamp required! In this module, you will learn how to read an email address, organise Inbox, Sent, and Draft folders, attach Word documents, and write polite messages under parent or school supervision.',
    objectives: [
      'Explain how email works and identify the parts of an email address (username@domain).',
      'Use Inbox, Sent, Drafts, Compose, Subject lines, Reply, Forward, and Attachments.',
      'Practise polite, respectful email etiquette every time you write.',
      'Use ONLY a parent-managed or school-managed email account safely.',
    ],
    chapters: [
      {
        id: 'm13-ch1',
        number: 'Chapter 1',
        title: 'Understanding Email & Key Folders',
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Account Safety Requirement',
            items: [
              'Children aged 10 should ONLY use a parent-managed or school-managed email account. Never create secret accounts or exchange messages with strangers online.',
            ],
          },
          {
            type: 'vocab',
            terms: [
              { term: 'Email (Electronic Mail)', meaning: 'Digital letters sent over the internet from one email address to another.' },
              { term: 'Email Address', meaning: 'Always has three parts: username + @ ("at" symbol) + provider domain (e.g. john.student@school-academy.example).' },
              { term: 'Inbox', meaning: 'The folder where newly received emails arrive.' },
              { term: 'Sent Messages', meaning: 'A record copy of every email you have successfully sent.' },
              { term: 'Drafts', meaning: 'Unfinished emails saved automatically so you can polish and send them later.' },
              { term: 'Attachment', meaning: 'A file (like a Word document, PDF, or photo) clipped onto an email using the paperclip icon.' },
            ],
          },
          {
            type: 'diagram',
            id: 'email-window',
            label: 'Fig 13.1',
            caption: 'A clear subject line, polite greeting, attached Word file, and careful proofread make a great student email.',
          },
        ],
      },
      {
        id: 'm13-ch2',
        number: 'Chapter 2',
        title: 'Composing, Replying, Forwarding & Etiquette',
        blocks: [
          {
            type: 'steps',
            title: 'How to Compose and Send an Email with an Attachment',
            items: [
              { step: 'Click Compose (or New Mail) in your approved school/parent account.', result: 'A blank message window opens.' },
              { step: 'Type the exact recipient address in the "To:" field (check every dot and letter!).', result: 'No typos mean it reaches the right person.' },
              { step: 'Write a short, descriptive Subject line (e.g. "Maths Homework — Week 12").', result: 'The reader knows the topic before opening.' },
              { step: 'Type a polite greeting, a concise message, and a closing with your name.', result: 'Shows respect and clear communication.' },
              { step: 'Click the paperclip icon (Attach) → select your Word document from MY COMPUTER SCHOOL → wait until it finishes uploading.', result: 'The attached filename appears below the message.' },
              { step: 'Read once to fix spelling errors, then click Send (or close the draft window to save under Drafts).', result: 'Check the Sent folder to verify it left cleanly!' },
            ],
          },
          {
            type: 'list',
            items: [
              'Reply vs Forward: Reply sends your answer back to the sender. Forward passes the message along to another approved person (always ask first before forwarding someone else’s email!).',
              'Email Etiquette: Never type in ALL CAPITAL LETTERS (it looks like shouting!), always include a subject line, use "please" and "thank you", and never send angry messages.',
            ],
          },
          {
            type: 'table',
            caption: 'Table 13.1 — Comparing a Poor Email vs a Polite Student Email',
            headers: ['Part of Email', 'Poor Email (Avoid)', 'Polite Student Email (Great!)'],
            rows: [
              ['Subject', '(blank) or "HELO!!"', 'Science Homework: Plant Parts — Mary (Year 5)'],
              ['Greeting', 'hey u', 'Dear Mrs Adeyemi,'],
              ['Message Body', 'check dis file fast', 'Please find my completed Science worksheet attached. Thank you for helping me in class today.'],
              ['Attachment', 'Untitled1.docx', 'Mary_PlantParts_Week13.docx'],
              ['Closing', '(none)', 'Kind regards, Mary'],
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Why Does Every Email Address Use the @ Symbol?',
            items: [
              'In 1971, computer engineer Ray Tomlinson sent the very first networked email. He picked the @ ("at") symbol from his typewriter keyboard because it almost never appeared in people’s names—clearly separating WHO you are from WHICH computer server holds your mailbox!',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Email Mistakes',
            items: [
              'Clicking Send and forgetting the attachment! Always double-check the paperclip filename appears before sending.',
              'Typing the wrong letter in an email address (e.g. a comma instead of a dot)—one typo bounces your letter back or sends it to the wrong person.',
              'Using Reply All on a class group message when only your teacher needed the answer.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance (Module 13)',
            items: [
              'Set up a supervised school or family mailbox with strict contact lists before practical lessons. Practise composing and saving Drafts offline first if internet access is limited, then review tone, spelling, and safe attachment habits together before clicking Send.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which symbol appears in EVERY valid email address?', options: ['#', '@', '$', '%'], correctIndex: 1, explanation: 'The @ ("at") symbol separates the username from the mail domain.' },
        { question: 'Where do newly received emails appear?', options: ['Drafts', 'Sent', 'Inbox', 'Recycle Bin'], correctIndex: 2, explanation: 'Incoming mail arrives in the Inbox.' },
        { question: 'Where is an unfinished email stored before you send it?', options: ['Drafts', 'Sent', 'Desktop', 'Downloads'], correctIndex: 0, explanation: 'Drafts save work-in-progress messages.' },
        { question: 'Which icon lets you clip a Word document to an email?', options: ['Scissors', 'Paperclip (Attach)', 'Paint bucket', 'Camera'], correctIndex: 1, explanation: 'The paperclip represents file attachments.' },
        { question: 'What is the purpose of the Subject line?', options: ['To enter your secret password', 'To summarise the topic of the email briefly', 'To hide your name', 'To delete messages'], correctIndex: 1, explanation: 'Clear subject lines help recipients prioritise emails.' },
        { question: 'Why should you avoid typing an entire email in ALL CAPS?', options: ['It takes less ink', 'It looks like you are shouting', 'Computers cannot read capitals', 'It shrinks the font'], correctIndex: 1, explanation: 'Good digital etiquette keeps tone friendly.' },
        { question: 'Which button sends an existing email to a different approved person?', options: ['Reply', 'Forward', 'Undo', 'Bold'], correctIndex: 1, explanation: 'Forward passes a message onward.' },
        { question: 'Whose permission should a 10-year-old have for an email account?', options: ['A stranger online', 'A parent or school teacher', 'Nobody', 'A pop-up advert'], correctIndex: 1, explanation: 'Use only parent-managed or school-managed accounts.' },
        { question: 'Where can you double-check that your assignment email was delivered out?', options: ['Sent folder', 'Paint', 'Taskbar', 'Calculator'], correctIndex: 0, explanation: 'Sent holds copies of outgoing emails.' },
        { question: 'Which of these is a good Subject line for schoolwork?', options: ['hi', 'READ NOW!!!', 'Science Project: Plants — Mary', '(blank)'], correctIndex: 2, explanation: 'It states the exact subject and sender clearly.' },
      ],
      shortAnswers: [
        { question: 'Name the three main parts of an email address.', answer: 'Username, the @ symbol, and the domain/provider name.' },
        { question: 'Explain the difference between Reply and Forward.', answer: 'Reply answers the original sender; Forward sends a copy of the message to another person.' },
        { question: 'Write three rules of polite email etiquette.', answer: 'Include a clear subject line, greet politely and say thank you, and avoid ALL CAPS or rude words.' },
        { question: 'Why is the Drafts folder helpful?', answer: 'It keeps unfinished emails safe so you can review or attach a file later before clicking Send.' },
        { question: 'Give one reason why a child should never open unexpected email attachments from strangers.', answer: 'Unknown attachments can hide computer viruses or phishing scams.' },
      ],
      practicalTasks: [
        'Under supervision, click Compose and enter an approved teacher/parent address.',
        'Write a clear Subject line and polite 3-sentence message.',
        'Attach a Word file from MY COMPUTER SCHOOL.',
        'Save the email as a Draft, re-open it from Drafts, and verify the attachment is still present.',
        'Send the message (if approved) and reply politely to a teacher confirmation.',
      ],
      assignment: 'Write a neat draft email in your notebook to your teacher explaining what you enjoyed most in Module 12.',
      moduleTestTitle: 'Module 13 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Define Email, Inbox, Sent, Drafts, and Attachment (10 marks).',
        'Identify the username and domain in david.okafor@junioracademy.edu (2 marks).',
        'Write a polite sample email submitting a Science assignment (8 marks: To, Subject, Greeting, Body, Closing).',
      ],
      markingGuide: [
        '2 marks each per definition; 2 marks address parts; 8 marks complete polite email layout.',
      ],
    },
    summary:
      'Email makes fast, polite written communication possible worldwide. Knowing Inbox, Sent, Drafts, Subject lines, Attachments, Reply, Forward, and etiquette keeps digital conversations respectful and safe inside supervised accounts.',
    keyPoints: [
      'Always use a clear Subject line, greeting, and sign-off.',
      'Paperclip = Attach file. Check Sent to confirm delivery.',
      'Never reply to strangers or open mystery attachments.',
    ],
  },

  // =========================================================================
  // MODULE 14: INTERNET SAFETY AND CYBERSECURITY
  // =========================================================================
  {
    id: 'module-14',
    number: 14,
    partNumber: 8,
    title: 'Internet Safety and Cybersecurity',
    duration: '1 Week',
    level: 'Intermediate',
    introduction:
      'Just as you look both ways before crossing a busy road and lock your front door at night, staying safe online requires smart habits! Cybersecurity is the practice of protecting computers, personal information, and people from online dangers.',
    objectives: [
      'Define cybersecurity, personal information, online privacy, and digital footprints.',
      'Create strong, memorable passwords and understand phishing, scams, malware, and viruses.',
      'Recognise cyberbullying and know how to report uncomfortable content to a trusted adult.',
      'Apply all eight essential child internet safety rules across real-life scenarios.',
    ],
    chapters: [
      {
        id: 'm14-ch1',
        number: 'Chapter 1',
        title: 'Protecting Yourself, Your Passwords & Your Privacy',
        blocks: [
          {
            type: 'vocab',
            terms: [
              { term: 'Cybersecurity', meaning: 'Protecting computers, networks, accounts, and personal data from theft, damage, or bad actors.' },
              { term: 'Personal Information', meaning: 'Private details that identify you—full name, home address, phone number, school name, passwords, and bank details.' },
              { term: 'Phishing', meaning: 'Fake emails, texts, or websites pretending to be a trusted bank or game to trick people into giving away passwords.' },
              { term: 'Malware & Virus', meaning: 'Harmful software hidden in unsafe downloads or links that damages files, slows devices, or spies on users.' },
              { term: 'Cyberbullying', meaning: 'Using phones, chats, or games to tease, threaten, embarrass, or exclude someone repeatedly online.' },
              { term: 'Digital Footprint', meaning: 'The permanent trail of posts, photos, searches, and comments you leave behind on the internet.' },
            ],
          },
          {
            type: 'table',
            caption: 'Table 14.1 — Strong Password Rules',
            headers: ['Weak Password (Avoid!)', 'Why It Is Weak', 'Strong Passphrase Habit (Better!)'],
            rows: [
              ['123456 or password', 'Guessed in less than 1 second', 'Use 12+ characters combining 3 random words + number + symbol'],
              ['john2016', 'Uses real name & birth year', 'Never include your name, pet, or birthday'],
              ['Same password everywhere', 'One leak unlocks every account', 'Use unique passwords (saved safely by parents)'],
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Invent a 3-Word Passphrase Formula',
            items: [
              'Think of three unrelated fun things (never your real name, pet, or birthday!), put a symbol between them, and add a number—for example: Purple#Mango!Bicycle47. Count the characters: over 20 letters and symbols, super hard for computers to guess, yet easy to picture in your head!',
              'Important safety rule: Practise building imaginary passphrases in your notebook first—never share your real account password with classmates!',
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Why Do Scam Messages Often Contain Spelling Mistakes?',
            items: [
              'Many phishing emails rush you with panic words like "ACT NOW!" or "ACCOUNT LOCKED TODAY!" and have awkward grammar. Scammers deliberately try to trigger fear so you click before checking carefully. Calm readers always pause, check the real sender address, and ask a trusted adult!',
            ],
          },
        ],
      },
      {
        id: 'm14-ch2',
        number: 'Chapter 2',
        title: 'Eight Golden Internet Safety Rules & Scenario Check',
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'Eight Non-Negotiable Safety Rules',
            items: [
              'Never disclose passwords to anyone except your parents or authorised guardians.',
              'Never share home addresses with strangers online.',
              'Never share school details or uniforms with unknown people online.',
              'Never meet online strangers in real life without parental involvement.',
              'Never download unknown files, pirated games, or "free cheats".',
              'Never click suspicious links, pop-up prize warnings, or mystery emails.',
              'Never respond to cyberbullying alone—do not retaliate; screenshot/save evidence with an adult.',
              'Always inform a trusted adult immediately about uncomfortable online experiences.',
            ],
          },
          {
            type: 'callout',
            variant: 'real-life',
            title: 'Responsible Social Media & Digital Footprints',
            items: [
              'Before posting anything online, ask: "Would I be proud if my headteacher, parents, and future self read this?" Remember: once shared online, a message can stay forever!',
            ],
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Practical Assessment: Five Online Situations (What Should You Do?)',
            items: [
              'Scenario 1: A pop-up flashes "CONGRATULATIONS! YOU WON A FREE TABLET—CLICK HERE!" → Close the tab immediately and tell an adult.',
              'Scenario 2: Someone in an online game asks, "Which school do you attend and where do you live?" → Refuse politely or leave the chat; never share personal details; inform a parent.',
              'Scenario 3: A classmate sends mean messages repeatedly in a group chat → Do NOT reply angrily; save proof, block/report, and show a parent or teacher right away.',
              'Scenario 4: An email claims your school account will close unless you type your password on a strange link → Classic phishing! Never click or type your password; verify with your teacher.',
              'Scenario 5: A friend offers you a mystery USB drive or link to a "free cracked game" → Do not plug it in or download it; unsafe files may contain malware/viruses.',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Cybersecurity Mistakes',
            items: [
              'Trusting a padlock icon alone: HTTPS encrypts the connection so eavesdroppers cannot read it, yet fake phishing websites can still buy a padlock! Always check the spelling of the website address too.',
              'Reusing one simple password on every game and school site.',
              'Posting a photo showing your school badge, street sign, or house number online.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance (Module 14)',
            items: [
              'Discuss digital safety calmly rather than through fear. Turn on child-friendly safe search filters, enable two-step verification on parent-managed accounts, and agree together on clear family screen rules so children always feel safe coming to you immediately if something feels wrong.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What is cybersecurity?', options: ['Buying fast gaming chairs', 'Protecting computers and personal data from online threats', 'Drawing logos', 'Typing fast'], correctIndex: 1, explanation: 'Cybersecurity keeps devices, accounts, and people safe online.' },
        { question: 'Which of these is PRIVATE personal information you must keep safe?', options: ['Your favourite colour', 'Home address & school name', 'Name of a planet', 'A maths formula'], correctIndex: 1, explanation: 'Addresses, phone numbers, and school details must stay private.' },
        { question: 'A fake message trying to trick you into giving away your password is called:', options: ['Phishing', 'Formatting', 'Browsing', 'Scrolling'], correctIndex: 0, explanation: 'Phishing disguises itself as a trusted sender.' },
        { question: 'Harmful software that damages files or slows a computer is:', options: ['Malware / Virus', 'WordArt', 'Theme', 'Header'], correctIndex: 0, explanation: 'Malware includes viruses and spyware.' },
        { question: 'Which password is the strongest?', options: ['123456', 'mary10', 'Blue!Tiger*Tree49', 'qwerty'], correctIndex: 2, explanation: 'Long combinations of words, capitals, numbers, and symbols resist guessing.' },
        { question: 'What is a Digital Footprint?', options: ['A muddy shoe print', 'The trail of posts, photos, and activity left online', 'A mouse pad', 'A keyboard key'], correctIndex: 1, explanation: 'Online actions leave lasting traces.' },
        { question: 'If someone bullies you online, what is the SAFEST response?', options: ['Send meaner messages back', 'Ignore it silently forever', 'Do not reply alone—tell a trusted adult and report it', 'Share your password'], correctIndex: 2, explanation: 'Trusted adults can block, report, and protect you.' },
        { question: 'A stranger in a game invites you to meet at a park alone. You should:', options: ['Go quietly', 'Tell a parent/guardian immediately and never meet alone', 'Send your address', 'Take a friend'], correctIndex: 1, explanation: 'Never meet online strangers without parental involvement.' },
        { question: 'Why should you avoid clicking "You won a free phone!" pop-ups?', options: ['They are usually scams or malware links', 'They fix slow laptops', 'They teach typing', 'They save batteries'], correctIndex: 0, explanation: 'Too-good-to-be-true pop-ups are classic scams.' },
        { question: 'Who may safely know your school account password?', options: ['Your best friend', 'Strangers in games', 'Your parent/guardian', 'Everyone in class'], correctIndex: 2, explanation: 'Never share passwords with friends or strangers.' },
      ],
      shortAnswers: [
        { question: 'Define phishing in simple words.', answer: 'A trick email, text, or fake website pretending to be trustworthy in order to steal passwords or personal details.' },
        { question: 'List four examples of personal information.', answer: 'Full name, home address, phone number, school name, passwords, or private photos (any four).' },
        { question: 'What makes a password strong?', answer: 'At least 12 characters combining uppercase, lowercase, numbers, and symbols—without personal names or birthdays.' },
        { question: 'Explain what cyberbullying is.', answer: 'Bullying or hurting someone repeatedly using digital devices, messages, games, or social media.' },
        { question: 'Write down five golden internet safety rules.', answer: 'Keep passwords secret, never share addresses/school details, never meet strangers, never click suspicious links or unknown downloads, always tell a trusted adult.' },
      ],
      practicalTasks: [
        'Act out or explain the safest response to all five scenarios in Chapter 2.',
        'Sort 8 example passwords into "Weak" and "Strong".',
        'Inspect a sample email message with your teacher to spot three phishing warning signs.',
        'Create a colourful Internet Safety Poster listing five rules (hand-drawn or in Paint/Word).',
        'Promise aloud to ask a trusted adult whenever something online feels strange or unkind.',
      ],
      assignment: 'Share your Internet Safety Poster with your family and ask one adult to sign underneath after discussing your home online rules.',
      moduleTestTitle: 'Module 14 Safety & Scenarios Test (25 Marks)',
      moduleTestQuestions: [
        'Evaluate the 5 real-life online scenarios with safe actions (15 marks, 3 marks each).',
        'Define Cybersecurity, Malware, Phishing, and Digital Footprint (4 marks).',
        'Write six internet safety rules from memory (6 marks).',
      ],
      markingGuide: [
        'Award full marks when responses consistently protect privacy, reject suspicious links/downloads, and involve trusted adults.',
      ],
    },
    summary:
      'Smart digital citizens protect their privacy, use strong passwords, spot phishing and malware early, reject cyberbullying, guard their digital footprint, and speak promptly to trusted adults whenever anything online feels wrong.',
    keyPoints: [
      'Private info stays private: passwords, address, school details.',
      'Suspicious link or pop-up? Close it—never click!',
      'Always tell a parent or teacher about uncomfortable online moments.',
    ],
  },

  // =========================================================================
  // MODULE 15: GRAPHIC DESIGN AND DIGITAL CREATIVITY
  // =========================================================================
  {
    id: 'module-15',
    number: 15,
    partNumber: 9,
    title: 'Graphic Design and Digital Creativity',
    duration: '3 Weeks',
    level: 'Intermediate',
    introduction:
      'Graphic design is the art of combining words, colours, shapes, and photographs to communicate a message clearly and beautifully—from book covers and school adverts to birthday flyers and personal logos! In this module, you will build strong design eyes using Paint, Canva, and Photopea.',
    objectives: [
      'Apply design fundamentals: colour harmony, typography, font pairing, shapes, alignment, spacing, and visual balance.',
      'Create birthday flyers, invitation cards, greeting cards, school posters, logos, and social graphics.',
      'Practise image editing: background removal, cropping, resizing, text effects, layering, colour correction, and clean exporting.',
    ],
    chapters: [
      {
        id: 'm15-ch1',
        number: 'Week 1',
        title: 'Graphic Design Fundamentals',
        blocks: [
          {
            type: 'paragraph',
            text: 'Recommended tools: Microsoft Paint (free offline built into Windows), Canva (https://www.canva.com — freemium; offline free option: LibreOffice Draw), and Photopea (https://www.photopea.com — free browser editor for layered photo work).',
          },
          {
            type: 'list',
            items: [
              'What Is Graphics / Graphic Design?: Visual artwork and arranged text made to inform, advertise, teach, or inspire viewers quickly.',
              'Colour Combinations: Pick 2–3 harmonious colours (e.g. Royal Blue + Crisp White + Marigold Yellow). Ensure HIGH contrast between text and background!',
              'Typography & Font Selection: Pair at most TWO clean fonts—one bold display font for the title and one simple easy-to-read body font.',
              'Shapes & Images: Use sharp, stretched-free photos (hold corners when resizing so faces never look squashed!).',
              'Alignment, Spacing (White Space) & Balance: Line headings neatly along edges or centre, leave open space so designs breathe, and balance heavy elements across left and right.',
            ],
          },
          {
            type: 'table',
            caption: 'Table 15.1 — High Contrast vs Low Contrast Colour Choices',
            headers: ['Background Colour', 'Hard-to-Read Text (Avoid)', 'Easy-to-Read Text (Use!)'],
            rows: [
              ['Crisp White (#FFFFFF)', 'Pale yellow or light grey', 'Deep navy blue, charcoal black, or forest green'],
              ['Deep Navy (#1E3A8A)', 'Black or dark purple', 'Pure white or bright marigold yellow'],
              ['Soft Cream (#FEF3C7)', 'Orange-yellow or white', 'Espresso brown or royal blue'],
              ['Dark Emerald (#064E3B)', 'Dark blue or maroon', 'White or pale mint'],
            ],
          },
        ],
      },
      {
        id: 'm15-ch2',
        number: 'Week 2',
        title: 'Practical Designs (Flyers, Cards, Posters & Logos)',
        blocks: [
          {
            type: 'list',
            items: [
              'Birthday Flyers & Invitation Cards: Clear "Who, What, When, Where" hierarchy plus joyful accent graphics.',
              'Greeting Cards: Heartfelt short message paired with warm balanced illustrations.',
              'School Posters & Social Media Graphics: Big 3–5 word headline visible from across a classroom!',
              'Simple Logos: Memorable, uncomplicated icon + bold wordmark that looks sharp even when shrunk small.',
            ],
          },
          {
            type: 'steps',
            title: 'Step-by-Step Tutorial: Build a School Reading Club Flyer (Canva or LibreOffice Draw)',
            items: [
              { step: 'Create a new A4 or Poster canvas with a crisp light background (white or very pale blue).', result: 'A clean printable page appears.' },
              { step: 'Place a bold headline at the top: "JOIN THE READING CLUB!" in deep navy blue (largest font size).', result: 'Viewers immediately notice what the poster is about.' },
              { step: 'Add one clear book illustration or icon in the centre, resizing ONLY from a corner handle.', result: 'Sharp, unstretched focal artwork.' },
              { step: 'Add a neat box underneath with three short lines: When (Every Wednesday, 2:00 PM) · Where (School Library) · Who (Years 4–6).', result: 'All essential facts appear at a glance.' },
              { step: 'Leave wide margins around the edges, check alignment guides, and export as PDF Print (for paper) or PNG (for digital sharing).', result: 'A balanced, classroom-ready flyer!' },
            ],
          },
          {
            type: 'callout',
            variant: 'real-life',
            title: 'Real-Life Application: Where Graphic Design Works Every Day',
            items: [
              'Notice book covers in your library, road safety signs outside school, food packaging labels, and app icons on a tablet. Every single one uses contrast, tidy fonts, and breathing space so people understand the message in under three seconds!',
            ],
          },
        ],
      },
      {
        id: 'm15-ch3',
        number: 'Week 3',
        title: 'Advanced Junior Image Editing & Five Projects',
        blocks: [
          {
            type: 'list',
            items: [
              'Layering (Photopea / Canva): Imagine clear plastic sheets stacked on top of each other—background on bottom, photo in middle, headline text on top!',
              'Cropping & Resizing: Cut distracting backgrounds cleanly and match exact dimensions before exporting.',
              'Background Removal: Isolate a subject cleanly onto a transparent PNG background (note: automated Magic Remove features may require Canva Pro; Photopea offers manual free selection tools).',
              'Text Effects & Colour Correction: Subtle shadows for legibility; balanced brightness and contrast so photos look natural.',
              'Exporting Designs: Export PNG for sharp graphics/logos, JPG for photos, and PDF Print for crisp paper flyers.',
            ],
          },
          {
            type: 'callout',
            variant: 'project',
            title: 'Five Required Graphic Design Projects',
            items: [
              'Design a colourful Birthday Flyer (title, date, fictional venue, cake/balloons).',
              'Design a School Advertisement Flyer (promoting a Reading or Coding Club).',
              'Create a Christmas Greeting Card with balanced typography and border.',
              'Design a Personal Monogram or Icon Logo (your initials + favourite hobby shape).',
              'Create a Motivational Classroom Poster (e.g. "Keep Learning, Keep Creating!").',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Graphic Design Mistakes',
            items: [
              'Squeezing text right up against the edges of the page—always leave generous margins!',
              'Using 5 different fancy fonts on one tiny flyer, making it exhausting to read.',
              'Placing bright text directly on top of a busy photograph without a soft dark or light panel behind the words.',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: The Three-Second Squint Test',
            items: [
              'Step two metres back from your screen and squint slightly at your finished poster. Can you STILL spot the main headline and the date? If yes, your visual hierarchy and contrast are strong! If everything blurs together, enlarge the title and remove extra decorations.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What is the maximum number of different fonts recommended in one simple poster?', options: ['Ten fonts', 'Two harmonious fonts', 'Twenty fonts', 'One per letter'], correctIndex: 1, explanation: 'Two well-paired fonts keep designs neat and readable.' },
        { question: 'Why should you leave empty breathing space (white space) on a flyer?', options: ['To look lazy', 'To keep the message clean, calm, and easy to read', 'To waste ink', 'To hide the title'], correctIndex: 1, explanation: 'Empty space directs the eye straight to key facts.' },
        { question: 'How do you resize a photo WITHOUT stretching or squashing it?', options: ['Pull only the middle side handle', 'Drag strictly from a corner handle', 'Crop off the face', 'Use the eraser'], correctIndex: 1, explanation: 'Corner handles preserve aspect ratio.' },
        { question: 'Which free browser tool supports professional layers similar to Photoshop?', options: ['Photopea', 'Calculator', 'Notepad', 'VLC'], correctIndex: 0, explanation: 'Photopea provides layered editing in the browser.' },
        { question: 'Think of Layers in image editing like:', options: ['Stacked transparent sheets you can arrange in front or behind', 'Water in a cup', 'A single flat brick', 'Audio cables'], correctIndex: 0, explanation: 'Each layer can be edited without disturbing others.' },
        { question: 'Which colour pairing gives the HIGHEST readability for a headline?', options: ['Pale yellow on white', 'Dark navy blue on crisp white', 'Light green on bright green', 'Dark grey on black'], correctIndex: 1, explanation: 'Strong light/dark contrast makes words effortless to read.' },
        { question: 'Which export format is best for a logo needing a transparent background?', options: ['.mp3', '.png', '.txt', '.xlsx'], correctIndex: 1, explanation: 'PNG supports crisp edges and transparency.' },
        { question: 'What does Alignment mean in graphic design?', options: ['Scattering words randomly', 'Lining up text and images neatly along shared invisible edges', 'Making text blurry', 'Adding ten emojis'], correctIndex: 1, explanation: 'Clean alignment instantly looks professional.' },
        { question: 'Canva is described honestly as:', options: ['100% paid only', 'Freemium (free tier + optional paid Pro features)', 'An operating system', 'A printer driver'], correctIndex: 1, explanation: 'Many templates are free, while some premium assets require Pro.' },
        { question: 'Which export format is best when printing a crisp school poster?', options: ['PDF Print', '.mp3', '.py', '.html'], correctIndex: 0, explanation: 'PDF Print preserves sharp quality and dimensions.' },
      ],
      shortAnswers: [
        { question: 'Explain the importance of colour contrast in a poster.', answer: 'High contrast between text and background ensures readers can read your headline clearly from across a room.' },
        { question: 'What is typography?', answer: 'The art of choosing, sizing, spacing, and arranging text fonts cleanly.' },
        { question: 'State one advantage of using Layers in Photopea or Canva.', answer: 'You can move, hide, or recolour text and pictures independently without ruining the background.' },
        { question: 'Name three key pieces of information every event flyer should show.', answer: 'What the event is, When (date & time), and Where (venue) — plus Who is hosting.' },
        { question: 'Why should logos stay simple instead of overly detailed?', answer: 'Simple logos remain recognisable and sharp even when printed very small on badges or icons.' },
      ],
      practicalTasks: [
        'Build a balanced colour palette of 3 harmonious colours in your notebook or Canva.',
        'Crop and brighten a sample picture cleanly in Photopea or Paint.',
        'Design your School Advertisement Flyer with clear headline, date, and venue.',
        'Design a Personal Logo combining a shape and your initials.',
        'Export one design as PNG and one print-ready flyer as PDF.',
      ],
      assignment: 'Create a Motivational Poster featuring a short positive quote for your study wall using at most 2 fonts and 3 colours.',
      moduleTestTitle: 'Module 15 Design Portfolio Evaluation (25 Marks)',
      moduleTestQuestions: [
        'Clear headline hierarchy & readable typography (6 marks).',
        'Strong colour contrast & harmonious palette (5 marks).',
        'Neat alignment, spacing, and visual balance (6 marks).',
        'Unstretched imagery + correct PNG/PDF export into MY COMPUTER SCHOOL → Pictures (8 marks).',
      ],
      markingGuide: [
        'Grade clarity and intentional visual restraint over decorative clutter.',
      ],
    },
    summary:
      'Great graphic design communicates clearly through harmonious colours, paired typography, neat alignment, breathing space, crisp imagery, and layered editing across Paint, Canva, and Photopea.',
    keyPoints: [
      'Use at most 2 fonts and 3 colours per design.',
      'Always resize pictures from the corners.',
      'High contrast + generous spacing = clear design.',
    ],
  },

  // =========================================================================
  // MODULE 16: COMPUTER NETWORKING
  // =========================================================================
  {
    id: 'module-16',
    number: 16,
    partNumber: 9,
    title: 'Computer Networking',
    duration: '1 Week',
    level: 'Intermediate',
    introduction:
      'Have you ever wondered how five computers in a school lab can all print to ONE single printer, or how your tablet connects wirelessly across the living room? The secret is computer networking—linking devices together so they can communicate and share resources.',
    objectives: [
      'Explain what a computer network is and why computers communicate.',
      'Distinguish clearly between LAN (Local Area Network) and WAN (Wide Area Network).',
      'Identify Wi-Fi, Routers, Modems, Ethernet cables, and Bluetooth.',
      'Connect safely to approved Wi-Fi and Bluetooth devices under adult supervision.',
    ],
    chapters: [
      {
        id: 'm16-ch1',
        number: 'Chapter 1',
        title: 'Networks, LAN vs WAN & Core Hardware',
        blocks: [
          {
            type: 'diagram',
            id: 'network-lan-wan',
            label: 'Fig 16.1',
            caption: 'A LAN links devices inside one building; a Modem connects that LAN out to the global WAN (the Internet).',
          },
          {
            type: 'vocab',
            terms: [
              { term: 'Computer Network', meaning: 'Two or more computers/devices connected by cables or wireless waves to share files, printers, and internet.' },
              { term: 'LAN (Local Area Network)', meaning: 'A network covering a small area—like a single room, home, or school computer lab.' },
              { term: 'WAN (Wide Area Network)', meaning: 'A giant network connecting LANs across cities, countries, and continents. The Internet is the world’s largest WAN!' },
              { term: 'Router', meaning: 'The smart traffic director inside your home/school that shares Wi-Fi and directs data to the right laptop or phone.' },
              { term: 'Modem', meaning: 'The gateway box linking your home network to your Internet Service Provider (ISP) line.' },
              { term: 'Network (Ethernet) Cable', meaning: 'A physical plug-in cable giving fast, stable wired internet between a PC and a router.' },
              { term: 'Wi-Fi', meaning: 'Wireless radio signals allowing laptops, tablets, and phones to join a LAN without cables.' },
              { term: 'Bluetooth', meaning: 'Short-range wireless connection (usually within 10 metres) linking headphones, mice, or sharing a small file between two nearby devices.' },
            ],
          },
          {
            type: 'callout',
            variant: 'real-life',
            title: 'Why Networking Matters',
            items: [
              'Sharing printers and scanners saves money for schools and offices.',
              'Sharing files across a classroom network lets teachers send worksheets quickly.',
              'Connecting devices together lets families enjoy video calls, research, and cloud backups.',
            ],
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Module 16 Hands-On Lab',
            items: [
              'Locate the Wi-Fi router at home or school (do NOT unplug cables or press reset buttons!).',
              'Check whether your device shows Wi-Fi bars or an Ethernet wired icon.',
              'Under supervision, pair two Bluetooth devices (e.g. wireless headphones and a laptop).',
              'Explain aloud the difference between LAN and WAN using your school and the world as examples.',
            ],
          },
          {
            type: 'table',
            caption: 'Table 16.1 — Comparing Ethernet, Wi-Fi, and Bluetooth',
            headers: ['Connection Type', 'Cable Needed?', 'Typical Distance', 'Best Everyday Use'],
            rows: [
              ['Ethernet Cable', 'Yes (wired plug)', 'Up to 100 m along walls', 'Fast, super-steady desktop PCs & school lab computers'],
              ['Wi-Fi', 'No (wireless radio)', 'One home, office, or school floor', 'Laptops, tablets, and phones sharing internet freely'],
              ['Bluetooth', 'No (short wireless)', 'About 10 metres', 'Headphones, wireless mice, speakers, and tiny quick transfers'],
            ],
          },
          {
            type: 'steps',
            title: 'Simple Safe Troubleshooting When Wi-Fi Drops (Ask an Adult First!)',
            items: [
              { step: 'Check the network icon on your taskbar/top bar—is Aeroplane Mode accidentally switched ON?', result: 'Switching Aeroplane Mode OFF restores wireless radios.' },
              { step: 'Notice the Wi-Fi signal bars—are you too far away from the router or behind thick concrete walls?', result: 'Moving closer often improves speed immediately.' },
              { step: 'Check whether other approved devices at home/school also lost connection.', result: 'If every device is offline, the router or ISP line may need attention.' },
              { step: 'Ask a parent or teacher to inspect the router lights or gently restart the router (wait 30 seconds before powering back on).', result: 'Fresh restarts clear temporary network glitches safely!' },
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Almost All Global Internet Travels Under the Ocean!',
            items: [
              'We often picture the internet floating through space satellites, yet more than 95% of international internet data actually zooms at the speed of light through glass fibre-optic cables laid deep along the ocean floor—connecting Nigeria, Europe, Asia, and the Americas!',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common Networking Mistakes',
            items: [
              'Connecting automatically to unknown open "Free Public Wi-Fi" without adult approval—unsafe networks can spy on unencrypted browsing.',
              'Confusing a Router with a Modem: remember, the Modem talks to your Internet Provider outside, while the Router shares Wi-Fi inside.',
              'Unplugging random router cables or pressing the tiny pinhole "Reset" button—which wipes out home Wi-Fi settings!',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance (Module 16)',
            items: [
              'If your school lacks live router hardware in class, draw a wall map or use yarn strings connecting four desks to a cardboard box labelled "Router" and one box labelled "Printer". Passing paper "data packets" helps 10-year-olds truly grasp how networks move messages!',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What does LAN stand for?', options: ['Large Air Network', 'Local Area Network', 'Laptop And Notebook', 'Light Audio Node'], correctIndex: 1, explanation: 'LAN connects devices in one home, room, or school.' },
        { question: 'What is the BIGGEST Wide Area Network (WAN) in the world?', options: ['A classroom printer', 'Bluetooth headphones', 'The Internet', 'A USB flash drive'], correctIndex: 2, explanation: 'The Internet links networks worldwide.' },
        { question: 'Which device directs Wi-Fi traffic to laptops and phones inside a building?', options: ['Router', 'Mouse', 'Scanner', 'Speaker'], correctIndex: 0, explanation: 'Routers manage local network traffic and Wi-Fi.' },
        { question: 'Which wireless technology connects headphones or shares small files within ~10 metres?', options: ['Ethernet', 'Bluetooth', 'HDMI', 'Power cable'], correctIndex: 1, explanation: 'Bluetooth handles short-range personal connections.' },
        { question: 'A school lab linking 20 PCs to 1 shared printer is an example of a:', options: ['LAN', 'WAN', 'GPU', 'ROM'], correctIndex: 0, explanation: 'One building’s shared network is a LAN.' },
        { question: 'Which device translates internet signals coming from your ISP into your home?', options: ['Modem', 'Joystick', 'Projector', 'Keyboard'], correctIndex: 0, explanation: 'Modems bridge external internet lines to local routers.' },
        { question: 'Which cable provides a fast wired network connection?', options: ['Audio cable', 'Ethernet cable', 'USB mouse cable', 'Ribbon cable'], correctIndex: 1, explanation: 'Ethernet cables plug into RJ-45 network ports.' },
        { question: 'Why should students keep Bluetooth switched OFF when not needed on public trips?', options: ['To save battery and prevent unwanted connections', 'To brighten the screen', 'To type faster', 'To print PDFs'], correctIndex: 0, explanation: 'Turning off unused wireless radios saves battery and improves safety.' },
        { question: 'Which statement about Wi-Fi is TRUE?', options: ['It uses water pipes', 'It uses wireless radio signals', 'It works only on printers', 'It stores Word files'], correctIndex: 1, explanation: 'Wi-Fi transmits data via radio waves.' },
        { question: 'Before sharing files over a network, always make sure you connect to:', options: ['Any free stranger network', 'An approved, trusted network', 'An unknown phone', 'Unprotected open Wi-Fi with passwords'], correctIndex: 1, explanation: 'Trusted networks keep private files safe.' },
      ],
      shortAnswers: [
        { question: 'State one clear difference between LAN and WAN.', answer: 'A LAN covers a small local area like a home or school; a WAN spans cities, countries, or the whole globe.' },
        { question: 'Give two reasons why schools connect computers in a network.', answer: 'To share expensive hardware (like one printer) and share files, worksheets, and internet access easily.' },
        { question: 'Explain the role of a Router and a Modem.', answer: 'The Modem connects the building to the Internet Service Provider; the Router distributes that connection across local devices via Wi-Fi or cables.' },
        { question: 'Compare Wi-Fi and Bluetooth.', answer: 'Wi-Fi connects devices to a local network/internet across a house or school; Bluetooth connects nearby gadgets directly over short distances.' },
        { question: 'Why is an Ethernet cable sometimes preferred over Wi-Fi?', answer: 'Wired Ethernet gives steadier, faster speed without wall interference.' },
      ],
      practicalTasks: [
        'Point out a real router or modem and describe its flashing status lights without unplugging anything.',
        'Explain in your own words how Wi-Fi carries a website to a laptop.',
        'Connect to an approved Wi-Fi network under supervision.',
        'Pair wireless headphones or a nearby phone via Bluetooth under supervision.',
        'Draw a labelled LAN diagram for a 4-computer school lab sharing one printer.',
      ],
      assignment: 'Count how many devices at home connect to Wi-Fi (phones, laptops, smart TV, tablets) and list them in your notebook.',
      moduleTestTitle: 'Module 16 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Define LAN, WAN, Router, Modem, Wi-Fi, and Bluetooth (12 marks).',
        'Sketch a simple LAN connected through a Modem to the Internet WAN (5 marks).',
        'Give three benefits of computer networking (3 marks).',
      ],
      markingGuide: [
        '2 marks each for accurate definitions; 5 marks clear diagram; 1 mark per valid benefit.',
      ],
    },
    summary:
      'Computer networks let devices communicate and share printers, files, and internet access. LANs link rooms and schools, WANs span the globe, modems connect to ISPs, routers share Wi-Fi, Ethernet cables link steadily, and Bluetooth handles short-range pairing.',
    keyPoints: [
      'LAN = local building; WAN = worldwide (Internet).',
      'Modem connects to ISP; Router connects your devices.',
      'Only join approved networks and turn Bluetooth off when finished.',
    ],
  },
];
