import { ModuleData } from '../types/textbook';

export const MODULES_17_20: ModuleData[] = [
  // =========================================================================
  // MODULE 17: SCRATCH PROGRAMMING
  // =========================================================================
  {
    id: 'module-17',
    number: 17,
    partNumber: 10,
    title: 'Scratch Programming',
    duration: '3 Weeks',
    level: 'Advanced Junior',
    introduction:
      'You are no longer just a computer user—starting today, you are a computer PROGRAMMER! Scratch uses bright interlocking coding blocks so you can think like a software engineer, design animations, and build real interactive games without worrying about tiny typing typos.',
    objectives: [
      'Define programming, coding, algorithms, and commands in simple English.',
      'Navigate the Scratch Stage, Sprites, Costumes, and colour-coded block categories.',
      'Use sequences, loops, conditionals (if/else), variables, operators, sounds, and keyboard controls.',
      'Build, test, and debug six creative projects culminating in a Mathematics Quiz Game.',
    ],
    chapters: [
      {
        id: 'm17-ch1',
        number: 'Week 1',
        title: 'Introduction to Programming & Scratch Basics',
        blocks: [
          {
            type: 'vocab',
            terms: [
              { term: 'Programming / Coding', meaning: 'Writing clear, step-by-step instructions that tell a computer exactly what to do.' },
              { term: 'Algorithm', meaning: 'A neat ordered recipe of steps to solve a problem (like brushing your teeth or solving a maths quiz).' },
              { term: 'Command', meaning: 'One single instruction block—such as "move 10 steps".' },
              { term: 'Sprite', meaning: 'Any character or object (cat, car, ball, spaceship) that moves and interacts on screen.' },
              { term: 'Stage', meaning: 'The background theatre where your sprites perform (measured by X left-right and Y up-down coordinates).' },
              { term: 'Debugging', meaning: 'Finding and fixing mistakes ("bugs") in a programme so it works properly.' },
            ],
          },
          {
            type: 'list',
            items: [
              'Motion Blocks (Blue): Move, turn, glide, bounce off edges, and set X/Y positions.',
              'Looks Blocks (Purple): Say speech bubbles, switch costumes, grow/shrink, hide, and show.',
              'Events Blocks (Yellow): Start scripts with "when green flag clicked" or "when [space] key pressed".',
            ],
          },
          {
            type: 'diagram',
            id: 'scratch-blocks',
            label: 'Fig 17.1',
            caption: 'Each colour group in Scratch has one clear purpose—snap blocks together like digital LEGO bricks!',
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Created Specially for Young Inventors!',
            items: [
              'Scratch was invented at the MIT Media Lab so children aged 8–16 could create real games, animations, and stories using drag-and-drop puzzle blocks. Every sprite stands on a hidden maths grid: X goes from −240 (far left) to +240 (far right), and Y goes from −180 (bottom) to +180 (top)—with (0, 0) right in the dead centre!',
            ],
          },
        ],
      },
      {
        id: 'm17-ch2',
        number: 'Week 2',
        title: 'Loops, Conditionals, Variables, Operators & Controls',
        blocks: [
          {
            type: 'list',
            items: [
              'Sequential Instructions: Blocks run from TOP to BOTTOM in exact order.',
              'Repetition & Loops (Orange Control): "repeat (10)" and "forever" keep actions running smoothly without copying blocks ten times!',
              'Conditional Statements (Control): "if <...> then ... else ..." lets your game make smart decisions (e.g. if touching wall, bounce back!).',
              'Variables (Dark Orange): Named memory boxes such as "score", "timer", or "lives" that change as you play.',
              'Operators (Green): Maths and comparison blocks (+, −, *, /, =, <, >, pick random 1 to 12).',
              'Sound (Pink) & Keyboard Controls: Play cheering effects and steer sprites using "when [right arrow] key pressed".',
            ],
          },
        ],
      },
      {
        id: 'm17-ch3',
        number: 'Week 3',
        title: 'Six Game Projects & Final Maths Quiz Game',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Animated Character: Glide a sprite across the stage while switching costumes and saying "Hello!"',
              'Dancing Character: Repeat next costume + turn + wait 0.3 seconds + play upbeat drum loop.',
              'Simple Racing Game: Arrow keys steer two cars across a track; first touching finish line broadcasts "Winner!"',
              'Maze Game: Draw walls; if sprite touches wall colour, return to Start X/Y; touch treasure to win.',
              'Interactive Storytelling Project: Two characters exchange timed dialogue across changing backdrops.',
              'FINAL PROJECT — Mathematics Quiz Game: Uses variables (score, num1, num2) and random operators to ask questions and award +1 point for every correct answer!',
            ],
          },
          {
            type: 'code',
            language: 'text',
            title: 'Scratch Final Project Script (Mathematics Quiz Game — Pseudocode Blocks)',
            code: `when green flag clicked
set [score v] to (0)
repeat (5)
    set [num1 v] to (pick random (1) to (12))
    set [num2 v] to (pick random (1) to (12))
    ask (join [What is ] (join (num1) (join [ + ] (num2)))) and wait
    if <(answer) = ((num1) + (num2))> then
        say [Correct! Well done!] for (1.5) seconds
        change [score v] by (1)
    else
        say (join [Nice try! Answer was ] ((num1) + (num2))) for (2) seconds
    end
end
say (join [Game Over! Your score: ] (score)) for (3) seconds`,
            explanation: [
              'set [score] to (0): Resets score cleanly at the start of every new game.',
              'repeat (5): Runs five random addition questions inside one neat loop.',
              'pick random (1) to (12): Creates fresh numbers every round.',
              'if/else: Checks the player’s typed answer against num1 + num2 and updates score.',
            ],
          },
          {
            type: 'code',
            language: 'text',
            title: 'Scratch Project Scripts — Projects 1 to 5 (Pseudocode Blocks)',
            code: `--- Project 1: Animated Character ---
when green flag clicked
go to x: (-180) y: (0)
say [Hello! Watch me walk!] for (2) seconds
repeat (12)
    move (20) steps
    next costume
    wait (0.2) seconds
end

--- Project 2: Dancing Character ---
when green flag clicked
repeat (8)
    next costume
    turn right (15) degrees
    play sound [Dance Drum v] until done
    turn left (15) degrees
    wait (0.25) seconds
end

--- Project 3: Simple Racing Game (Player 1 Car) ---
when green flag clicked
go to x: (-180) y: (50)
forever
    if <key [right arrow v] pressed?> then
        change x by (8)
    end
    if <touching color [#ef4444 (finish line)]?> then
        say [Player 1 Wins!] for (3) seconds
        stop [all v]
    end
end

--- Project 4: Maze Game ---
when green flag clicked
go to x: (-190) y: (-120)
forever
    if <key [up arrow v] pressed?> then change y by (5)
    if <key [down arrow v] pressed?> then change y by (-5)
    if <key [left arrow v] pressed?> then change x by (-5)
    if <key [right arrow v] pressed?> then change x by (5)
    if <touching color [#1e3a8a (maze wall)]?> then
        go to x: (-190) y: (-120)
    end
    if <touching [Treasure v]?> then
        say [You escaped the maze!] for (3) seconds
        stop [all v]
    end
end

--- Project 5: Interactive Storytelling (Sprite 1: Maya) ---
when green flag clicked
switch backdrop to [School Gate v]
say [Ready for our computer club today?] for (2.5) seconds
broadcast [reply v]
wait (2.5) seconds
switch backdrop to [Computer Lab v]
say [Let us build a Scratch game together!] for (3) seconds`,
            explanation: [
              'Project 1 & 2 combine Loops, Motion, Looks, and Sound so characters walk and dance smoothly.',
              'Project 3 & 4 use forever + if-then keyboard steering plus colour/sprite collision detection.',
              'Project 5 uses broadcast [reply] so a second character knows exactly when to answer back!',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Debugging Challenge: Spot the Bug!',
            items: [
              'Bug 1: "My score jumped to 25 instead of resetting to 0!" → Fix: Add "set [score] to (0)" right under the green flag.',
              'Bug 2: "My sprite vanished off the screen!" → Fix: Add "go to x: (0) y: (0)" when starting.',
              'Bug 3: "Wait—my sprite moves way too fast!" → Fix: Insert "wait (0.2) seconds" inside your loop.',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Upgrade Any Game!',
            items: [
              'Add a countdown Timer variable (start at 30, repeat 30 times: wait 1 second, change timer by −1) to your Maze or Racing game.',
              'Add a High Score variable that updates only when (score) > (high score).',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance (Module 17)',
            items: [
              'Install Scratch Desktop (free offline) if classroom internet is slow. Encourage learners to build one small script, click the green flag immediately to test it, and explain their blocks aloud—speaking code in plain English builds deep logical thinking!',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What is an algorithm?', options: ['A broken monitor', 'A step-by-step set of instructions to solve a task', 'A USB flash drive', 'A website advert'], correctIndex: 1, explanation: 'Algorithms define clear ordered steps.' },
        { question: 'In Scratch, a character or object you programme is called a:', options: ['Sprite', 'Row', 'Folder', 'Cable'], correctIndex: 0, explanation: 'Sprites perform scripts on the Stage.' },
        { question: 'Which block category starts a script when the green flag is clicked?', options: ['Motion', 'Events', 'Looks', 'Variables'], correctIndex: 1, explanation: 'Events blocks trigger scripts.' },
        { question: 'Which control block repeats actions a fixed number of times?', options: ['say hello', 'repeat (10)', 'hide', 'next costume'], correctIndex: 1, explanation: 'Loops prevent repeating blocks manually.' },
        { question: 'What is used to remember a player’s current SCORE or LIVES?', options: ['Variable', 'Backdrop', 'Paint bucket', 'Microphone'], correctIndex: 0, explanation: 'Variables store changing data values.' },
        { question: 'Finding and fixing mistakes in code is called:', options: ['Cropping', 'Debugging', 'Uploading', 'Formatting'], correctIndex: 1, explanation: 'Debugging corrects logical errors.' },
        { question: 'Which block checks whether a condition is TRUE before running code?', options: ['if <...> then', 'stop all', 'play sound', 'show'], correctIndex: 0, explanation: 'Conditionals make decisions based on truth.' },
        { question: 'Which green operator chooses random numbers for a maths quiz?', options: ['pick random 1 to 12', 'change size', 'go to x:0 y:0', 'broadcast'], correctIndex: 0, explanation: 'Random numbers make quizzes replayable.' },
        { question: 'What does X control on the Scratch Stage?', options: ['Sound volume', 'Left and right position', 'Up and down position', 'Font colour'], correctIndex: 1, explanation: 'X moves horizontally; Y moves vertically.' },
        { question: 'Why must we place "set [score] to (0)" under the green flag?', options: ['So old points from the last game do not carry over', 'To make the cat bigger', 'To stop music', 'To save battery'], correctIndex: 0, explanation: 'Initialising variables ensures fair scoring.' },
      ],
      shortAnswers: [
        { question: 'Explain the difference between a Sprite and the Stage.', answer: 'A Sprite is a movable character/object; the Stage is the background area where sprites act.' },
        { question: 'What is a Loop? Give one example from a dancing animation.', answer: 'A Loop repeats instructions automatically—for example, repeating "next costume" and "wait 0.3 seconds" ten times.' },
        { question: 'Explain how an if-else statement works in a quiz game.', answer: 'If the player’s answer equals the right total, add 1 point; otherwise display the correct answer.' },
        { question: 'Why is Debugging an important part of being a programmer?', answer: 'Every programmer makes mistakes; testing and debugging systematically makes programmes accurate and fun.' },
        { question: 'Name two variables you would add to a racing game.', answer: 'Speed, Timer, Laps, or Score/Wins (any two).' },
      ],
      practicalTasks: [
        'Animate a Sprite to walk across the Stage switching costumes.',
        'Create a dancing character with background music and a repeat loop.',
        'Build keyboard controls (arrow keys) moving a sprite in four directions.',
        'Create and test the 5-question Mathematics Quiz Game awarding +1 per right answer.',
        'Find and fix at least one deliberately placed bug in a Scratch script.',
      ],
      assignment: 'Upgrade your Maths Quiz Game to ask multiplication questions (×) instead of addition, and add a cheering sound for correct answers.',
      moduleTestTitle: 'Module 17 Scratch Game Assessment (30 Marks)',
      moduleTestQuestions: [
        'Working green flag setup resetting score to 0 (5 marks).',
        'Correct loop asking 5 random maths questions (8 marks).',
        'Accurate if/else checking answer and updating score variable (10 marks).',
        'Clear speech feedback, sound/looks polish, and neat debugging (7 marks).',
      ],
      markingGuide: [
        'Run the game twice consecutively to confirm score resets properly and wrong answers display accurate help.',
      ],
    },
    summary:
      'Scratch introduces true computer science ideas—algorithms, sequences, loops, conditionals, variables, operators, coordinates, and debugging—through visual block-based storytelling and game creation.',
    keyPoints: [
      'Always reset variables (like score = 0) when the green flag is clicked.',
      'Loops repeat smartly; if/else makes decisions.',
      'Bugs are normal—test often and fix one piece at a time.',
    ],
  },

  // =========================================================================
  // MODULE 18: HTML AND CSS WEB DEVELOPMENT
  // =========================================================================
  {
    id: 'module-18',
    number: 18,
    partNumber: 11,
    title: 'HTML and CSS Web Development',
    duration: '4 Weeks',
    level: 'Advanced Junior',
    introduction:
      'Every website you visit—from Khan Academy to BBC Bitesize—is built on two remarkable languages: HTML (which provides the words, headings, pictures, and structure) and CSS (which paints the colours, fonts, borders, and layout). In four exciting weeks, you will build and preview your very own complete Personal Website!',
    objectives: [
      'Explain websites, webpages, HTML tags, attributes, tables, forms, buttons, inputs, media, and divs.',
      'Explain every single line of your first HTML webpage.',
      'Apply Inline, Internal, and External CSS including colours, fonts, borders, margins, padding, width/height, and alignment.',
      'Build a working multi-section Personal Website (Home, About Me, My School, My Hobbies, My Pictures, fictional Contact).',
    ],
    chapters: [
      {
        id: 'm18-ch1',
        number: 'Week 1',
        title: 'HTML Fundamentals & Your First Webpage',
        blocks: [
          {
            type: 'paragraph',
            text: 'Recommended free software: Visual Studio Code (VS Code) for writing code, and Google Chrome (or Edge) to open and view your saved .html files right on your computer offline!',
          },
          {
            type: 'steps',
            title: 'Setting Up Your First Website Folder in VS Code',
            items: [
              { step: 'Inside MY COMPUTER SCHOOL, create a new folder named my_website (and inside it, an images folder).', result: 'Keeps HTML, CSS, and pictures cleanly grouped.' },
              { step: 'Open Visual Studio Code → File → Open Folder → choose my_website.', result: 'Your project folder appears in the left Explorer panel.' },
              { step: 'Click the New File icon and type index.html (lowercase, zero spaces!).', result: 'A blank webpage file opens ready for HTML.' },
              { step: 'Save with Ctrl + S, then double-click index.html inside File Explorer.', result: 'Your webpage opens instantly inside Chrome or Edge!' },
            ],
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'The Very First Website Is Still Online!',
            items: [
              'In 1991, British scientist Sir Tim Berners-Lee published the world’s very first webpage using simple HTML text links—no photos, no videos, and no CSS colours! CSS arrived a few years later so designers could paint websites cleanly.',
            ],
          },
          {
            type: 'vocab',
            terms: [
              { term: 'Website vs Webpage', meaning: 'A webpage is one single page (.html). A website is a linked collection of webpages belonging together (like pages inside a book).' },
              { term: 'HTML', meaning: 'HyperText Markup Language — the skeleton and content of every webpage.' },
              { term: 'HTML Tag', meaning: 'Instructions wrapped in angle brackets like <h1> and </h1> telling the browser what each piece of content is.' },
            ],
          },
          {
            type: 'code',
            language: 'html',
            title: 'My First Website (index.html)',
            code: `<!DOCTYPE html>
<html>
<head>
    <title>My First Website</title>
</head>
<body>
    <h1>Welcome to My Website</h1>
    <p>My name is John.</p>
    <p>I am learning computer programming.</p>
</body>
</html>`,
            explanation: [
              '<!DOCTYPE html>: Tells the browser this file uses modern HTML5.',
              '<html> ... </html>: Wraps the entire webpage from start to finish.',
              '<head> ... </head>: Holds invisible page information like the tab title and CSS links.',
              '<title>My First Website</title>: Sets the words displayed on the browser tab.',
              '<body> ... </body>: Holds everything visitors actually see on the screen.',
              '<h1>Welcome to My Website</h1>: Creates the largest main heading (h1 to h6 exist).',
              '<p> ... </p>: Creates clean paragraphs of text.',
            ],
          },
          {
            type: 'html-preview',
            title: 'Live Browser Output: My First Website',
            html: '<h1>Welcome to My Website</h1><p>My name is John.</p><p>I am learning computer programming.</p>',
          },
          {
            type: 'table',
            caption: 'Table 18.1 — Essential HTML Tags for Beginners',
            headers: ['Tag', 'Purpose', 'Example'],
            rows: [
              ['<h1> – <h6>', 'Headings (largest to smallest)', '<h2>About Me</h2>'],
              ['<p>', 'Paragraph text', '<p>I enjoy reading.</p>'],
              ['<img>', 'Inserts a picture (uses src & alt attributes)', '<img src="school.jpg" alt="My school">'],
              ['<a>', 'Hyperlink to another page', '<a href="about.html">About</a>'],
              ['<ul> / <ol> & <li>', 'Bullet or numbered list items', '<ul><li>Reading</li></ul>'],
              ['<div>', 'Invisible box container grouping sections', '<div class="card">...</div>'],
              ['<header> / <nav> / <main> / <section> / <footer>', 'Meaningful semantic page landmarks', '<header><h1>Title</h1></header>'],
              ['<strong> & <em>', 'Important bold text & italic emphasis', '<strong>Important</strong>'],
              ['<br> & <hr>', 'Line break & horizontal divider line (self-closing)', 'Line 1<br>Line 2'],
            ],
          },
        ],
      },
      {
        id: 'm18-ch2',
        number: 'Week 2',
        title: 'More HTML: Tables, Forms, Buttons, Media & Attributes',
        blocks: [
          {
            type: 'code',
            language: 'html',
            title: 'Tables, Contact Form & Media Examples',
            code: `<!-- Simple Table -->
<table border="1">
  <tr><th>Subject</th><th>Score</th></tr>
  <tr><td>Mathematics</td><td>85</td></tr>
</table>

<!-- Friendly Form & Button (fictional details only) -->
<form>
  <label>Your Name:</label>
  <input type="text" placeholder="Type name here">
  <button type="submit">Say Hello</button>
</form>

<!-- Audio & Video Tags -->
<audio controls src="song.mp3"></audio>
<video controls width="320" src="clip.mp4"></video>`,
            explanation: [
              'border="1", src="...", alt="...", width="320", and type="text" are HTML attributes—extra details placed inside opening tags.',
              '<tr> creates a table row, <th> creates a bold header cell, and <td> creates a normal data cell.',
              '<input> accepts user typing; <button> creates a clickable button.',
              '<audio controls> and <video controls> display play/pause bars when valid local media files exist.',
            ],
          },
        ],
      },
      {
        id: 'm18-ch3',
        number: 'Week 3',
        title: 'CSS Fundamentals & The Box Model',
        blocks: [
          {
            type: 'paragraph',
            text: 'CSS (Cascading Style Sheets) dresses up your HTML! You can apply CSS in three ways: Inline (inside one tag’s style="" attribute), Internal (inside a <style> tag in <head>), or External (inside a separate style.css file linked with <link rel="stylesheet" href="style.css"> — best for full websites!).',
          },
          {
            type: 'code',
            language: 'css',
            title: 'Styling Example (style.css)',
            code: `body {
    background-color: lightblue;
    font-family: Arial;
}

h1 {
    color: darkblue;
    text-align: center;
}

p {
    font-size: 20px;
}`,
            explanation: [
              'background-color: lightblue; → Paints the whole page background soft light blue.',
              'font-family: Arial; → Sets a clean, modern font across the body.',
              'color: darkblue; → Colours heading letters deep navy blue.',
              'text-align: center; → Moves the heading into the horizontal centre.',
              'font-size: 20px; → Enlarges paragraph letters to 20 pixels so they read easily.',
            ],
          },
          {
            type: 'html-preview',
            title: 'Live Browser Output: HTML + CSS Combined',
            html: '<h1>Welcome to My Website</h1><p>My name is John.</p><p>I am learning computer programming and CSS styling!</p>',
            css: 'body { background-color: lightblue; font-family: Arial; } h1 { color: darkblue; text-align: center; } p { font-size: 20px; }',
          },
          {
            type: 'diagram',
            id: 'css-box-model',
            label: 'Fig 18.1',
            caption: 'Every HTML element is a box surrounded by Padding (inner cushion), Border (outline), and Margin (outer breathing space).',
          },
        ],
      },
      {
        id: 'm18-ch4',
        number: 'Week 4',
        title: 'Final Project: MY PERSONAL WEBSITE',
        blocks: [
          {
            type: 'paragraph',
            text: 'Save this complete project inside a folder called my_website (two files side by side: index.html and style.css), plus a subfolder called images for your drawings. Double-click index.html to launch it in Chrome! Notice how we use responsive max-width and strictly fictional contact information for safety.',
          },
          {
            type: 'code',
            language: 'html',
            title: 'Complete Working Project — index.html',
            code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>MY PERSONAL WEBSITE</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>MY PERSONAL WEBSITE</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#about">About Me</a>
      <a href="#school">My School</a>
      <a href="#hobbies">My Hobbies</a>
      <a href="#pictures">My Pictures</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="home" class="card">
      <h2>Home</h2>
      <p>Hello and welcome! I built this website using HTML and CSS.</p>
    </section>

    <section id="about" class="card">
      <h2>About Me</h2>
      <p>My name is John (example student), aged 10. I enjoy learning coding, maths, and science.</p>
    </section>

    <section id="school" class="card">
      <h2>My School</h2>
      <p>I attend Junior Computer Mastery Academy, where we practise typing, Office, Scratch, and Python.</p>
    </section>

    <section id="hobbies" class="card">
      <h2>My Hobbies</h2>
      <ul>
        <li>Reading science books</li>
        <li>Drawing digital cards in Paint</li>
        <li>Building Scratch maths games</li>
      </ul>
    </section>

    <section id="pictures" class="card">
      <h2>My Pictures</h2>
      <p>Place your picture files inside the images/ folder and link them with &lt;img src="images/card.png" alt="My art"&gt;.</p>
    </section>

    <section id="contact" class="card">
      <h2>Contact Information (Fictional Safety Example)</h2>
      <p>Email: student.example@academy-demo.invalid</p>
      <p>Town: Example City (never post real home addresses online!)</p>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Junior Computer Mastery Academy Student Project</p>
  </footer>
</body>
</html>`,
          },
          {
            type: 'code',
            language: 'css',
            title: 'Complete Working Stylesheet — style.css',
            code: `body {
  font-family: Arial, sans-serif;
  background-color: #f0f7ff;
  color: #1e293b;
  margin: 0;
  padding: 0;
}

header {
  background-color: #1d4ed8;
  color: white;
  padding: 20px;
  text-align: center;
}

nav a {
  color: #fef08a;
  text-decoration: none;
  margin: 0 10px;
  font-weight: bold;
}

main {
  max-width: 820px;
  margin: 20px auto;
  padding: 0 16px;
}

.card {
  background-color: white;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 18px;
  margin-bottom: 16px;
}

h2 {
  color: #1e3a8a;
  margin-top: 0;
}

footer {
  text-align: center;
  padding: 14px;
  font-size: 13px;
  color: #475569;
}`,
          },
          {
            type: 'html-preview',
            title: 'Live Browser Output: MY PERSONAL WEBSITE',
            html: `<header><h1>MY PERSONAL WEBSITE</h1><nav><a href="#home">Home</a><a href="#about">About Me</a><a href="#school">My School</a><a href="#hobbies">My Hobbies</a><a href="#contact">Contact</a></nav></header><main><section class="card"><h2>Home</h2><p>Hello and welcome! I built this website using HTML and CSS.</p></section><section class="card"><h2>My Hobbies</h2><ul><li>Reading science books</li><li>Building Scratch games</li></ul></section></main>`,
            css: `body{font-family:Arial,sans-serif;background:#f0f7ff;color:#1e293b;margin:0;padding:0;}header{background:#1d4ed8;color:#fff;padding:14px;text-align:center;}header h1{margin:0 0 8px;font-size:20px;}nav a{color:#fef08a;text-decoration:none;margin:0 8px;font-size:12px;font-weight:bold;}main{padding:14px;}.card{background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin-bottom:10px;}h2{color:#1e3a8a;margin:0 0 6px;font-size:15px;}p,ul{margin:0;font-size:13px;}`,
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common HTML & CSS Mistakes (Watch Out for Spelling!)',
            items: [
              'British vs CSS Spelling: In our English writing we spell "colour" and "centre", BUT inside CSS code you MUST type American spelling: color: darkblue; and text-align: center; — otherwise the browser ignores the line!',
              'Forgetting closing tags like </h1> or </p>, causing styles to spill over the rest of the page.',
              'Forgetting Ctrl + S before refreshing the browser—always save first, then press F5!',
              'Misspelling image folder paths (e.g. writing src="pic.png" when the file lives inside images/pic.png).',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Customise Your Website Theme',
            items: [
              'Try changing header background-color to #065f46 (forest green) and nav a color to #fde68a (soft gold).',
              'Add a new <section id="books" class="card"> listing your three favourite story or science books.',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance (Module 18)',
            items: [
              'Remind learners that local .html files open completely safely offline on their own computer—nothing is published to the public internet unless an adult intentionally uploads it. Check that practice pages always contain fictional contact addresses.',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What does HTML do on a webpage?', options: ['Adds structure and content', 'Cleans viruses', 'Connects Wi-Fi', 'Prints posters only'], correctIndex: 0, explanation: 'HTML supplies headings, text, links, images, and tables.' },
        { question: 'Which tag creates the LARGEST main heading?', options: ['<p>', '<h6>', '<h1>', '<title>'], correctIndex: 2, explanation: '<h1> is the top-level heading.' },
        { question: 'Which tag wraps visible webpage content shown to visitors?', options: ['<head>', '<body>', '<title>', '<link>'], correctIndex: 1, explanation: 'All visible elements live inside <body>.' },
        { question: 'Which language controls colours, fonts, spacing, and layout?', options: ['CSS', 'HTML', 'Python', 'MP3'], correctIndex: 0, explanation: 'Cascading Style Sheets handle visual styling.' },
        { question: 'Which CSS method keeps styles neatly inside a separate style.css file?', options: ['Inline CSS', 'External CSS', 'Hidden CSS', 'Bold CSS'], correctIndex: 1, explanation: 'External CSS styles multiple pages cleanly from one file.' },
        { question: 'Which attribute gives a picture its file location inside <img>?', options: ['href', 'src', 'bold', 'text'], correctIndex: 1, explanation: 'src="images/pic.png" specifies the image source.' },
        { question: 'Which box-model layer adds space INSIDE the border around text?', options: ['Margin', 'Padding', 'Font', 'Title'], correctIndex: 1, explanation: 'Padding cushions content inside the border; Margin spaces outside.' },
        { question: 'Which tag builds a clickable hyperlink?', options: ['<a>', '<div>', '<tr>', '<ul>'], correctIndex: 0, explanation: '<a href="..."> links pages together.' },
        { question: 'Why should students use fictional addresses on practice Contact pages?', options: ['To protect personal privacy online', 'To make text pink', 'Because browsers block real words', 'To load faster'], correctIndex: 0, explanation: 'Never publish private contact details publicly.' },
        { question: 'Which CSS property centres heading text?', options: ['text-align: center;', 'font-size: 20px;', 'background-color: blue;', 'border: 1px;'], correctIndex: 0, explanation: 'text-align aligns text horizontally.' },
      ],
      shortAnswers: [
        { question: 'Explain the difference between HTML and CSS.', answer: 'HTML provides the structure and content (headings, paragraphs, images); CSS controls colours, fonts, borders, spacing, and visual layout.' },
        { question: 'What is the difference between <head> and <body>?', answer: '<head> stores metadata, tab title, and stylesheet links; <body> contains everything visible on screen.' },
        { question: 'Name the three ways to add CSS to a webpage.', answer: 'Inline CSS, Internal CSS (<style>), and External CSS (separate .css file).' },
        { question: 'Explain Margin vs Padding.', answer: 'Margin creates empty space outside a box’s border; Padding creates cushion space inside the border around the content.' },
        { question: 'Why do we test our HTML website inside a browser after every edit?', answer: 'Testing immediately reveals missing closing tags, broken links, or layout mistakes before moving forward.' },
      ],
      practicalTasks: [
        'Type and save the first HTML example as index.html and open it in Chrome.',
        'Add an <h2>, a bulleted list of 3 favourite subjects, and a small 2×2 table.',
        'Create style.css and apply the lightblue background, darkblue heading, and 20px paragraph CSS.',
        'Complete MY PERSONAL WEBSITE with all 6 required sections and fictional Contact info.',
        'Verify every navigation link jumps cleanly to its matching section.',
      ],
      assignment: 'Add a "Favourite Quote" card box to your Personal Website using CSS border, padding, background-color, and text-align: center.',
      moduleTestTitle: 'Module 18 Personal Website Final Assessment (30 Marks)',
      moduleTestQuestions: [
        'Valid HTML5 skeleton and all 6 required sections (10 marks).',
        'Working navigation menu links and organised folder structure (6 marks).',
        'External style.css cleanly styling colours, fonts, borders, padding, margins (8 marks).',
        'Fictional safe contact info + accurate browser display (6 marks).',
      ],
      markingGuide: [
        'Verify index.html opens neatly with zero broken tags and clean visual contrast.',
      ],
    },
    summary:
      'HTML builds the structure of every webpage while CSS brings colour, typography, borders, and layout. Putting both together lets you create responsive, multi-section websites right inside VS Code and Chrome.',
    keyPoints: [
      'HTML = content/skeleton; CSS = style/clothes.',
      'Close every paired tag (<p>...</p>).',
      'Always use fictional details in practice contact pages.',
    ],
  },

  // =========================================================================
  // MODULE 19: PYTHON PROGRAMMING
  // =========================================================================
  {
    id: 'module-19',
    number: 19,
    partNumber: 12,
    title: 'Python Programming',
    duration: '4 Weeks',
    level: 'Advanced Junior',
    introduction:
      'Python is one of the friendliest AND most powerful text-based programming languages in the world—used by scientists, web developers, and AI engineers! Because Python reads almost like plain English, it is the perfect next step after Scratch.',
    objectives: [
      'Write and run Python scripts using print(), comments, variables, integers, floats, and strings.',
      'Perform arithmetic (+, −, *, /, % modulus), gather user input(), and convert types with int().',
      'Write smart logic using if/else, comparison operators, logical operators, for/while loops, and functions.',
      'Build and test six working Python projects culminating in a Computer-Based Mathematics Examination Programme.',
    ],
    chapters: [
      {
        id: 'm19-ch1',
        number: 'Week 1',
        title: 'Python Fundamentals',
        blocks: [
          {
            type: 'paragraph',
            text: 'Access Python completely free by installing Python from python.org (which includes the simple offline editor IDLE) or writing .py files inside Visual Studio Code.',
          },
          {
            type: 'code',
            language: 'python',
            title: 'Your First Python Programme (welcome.py)',
            code: `# My first Python programme
name = "John"
print("Welcome", name)

age = 10
print("I am", age, "years old")`,
            explanation: [
              '# My first Python programme → A comment ignored by Python, written for humans to understand the code.',
              'name = "John" → Creates a string (text) variable called name storing "John".',
              'print("Welcome", name) → Displays: Welcome John',
              'age = 10 → Creates an integer (whole number) variable storing 10 (no quotes around numbers!).',
              'print("I am", age, "years old") → Displays: I am 10 years old',
            ],
          },
          {
            type: 'code',
            language: 'text',
            title: 'Sample Terminal Output — welcome.py',
            code: `Welcome John
I am 10 years old`,
          },
          {
            type: 'callout',
            variant: 'did-you-know',
            title: 'Why Is Python Named After a Comedy Show?',
            items: [
              'Dutch programmer Guido van Rossum created Python in 1991. He was not thinking about snakes—he named it after a famous British comedy programme called "Monty Python’s Flying Circus" because he wanted programming to feel fun and readable!',
            ],
          },
        ],
      },
      {
        id: 'm19-ch2',
        number: 'Week 2',
        title: 'Mathematical Programming, User Input & Type Conversion',
        blocks: [
          {
            type: 'diagram',
            id: 'python-flow',
            label: 'Fig 19.1',
            caption: 'input() always returns text (string). Wrap it in int() whenever you need to do maths!',
          },
          {
            type: 'table',
            caption: 'Table 19.1 — Python Arithmetic & Comparison Operators',
            headers: ['Category', 'Symbol', 'Meaning', 'Example → Output'],
            rows: [
              ['Arithmetic', '+', 'Addition', '8 + 2 → 10'],
              ['Arithmetic', '-', 'Subtraction', '8 - 2 → 6'],
              ['Arithmetic', '*', 'Multiplication', '8 * 2 → 16'],
              ['Arithmetic', '/', 'Division', '8 / 2 → 4.0'],
              ['Arithmetic', '%', 'Modulus (remainder)', '9 % 2 → 1'],
              ['Comparison', '==  !=', 'Equal to / Not equal to', '5 == 5 → True'],
              ['Comparison', '>  <  >=  <=', 'Greater / Less comparisons', '10 > 3 → True'],
              ['Logical', 'and / or / not', 'Combine conditions', 'age >= 10 and age <= 12'],
            ],
          },
          {
            type: 'code',
            language: 'python',
            title: 'Adding Two User Numbers (adder.py)',
            code: `first_number = int(input("Enter first number: "))
second_number = int(input("Enter second number: "))

answer = first_number + second_number

print("The answer is:", answer)`,
            explanation: [
              'input("Enter first number: ") pauses and waits for the user to type something.',
              'int(...) converts the typed text (e.g. "12") into a real whole number (12).',
              'answer = first_number + second_number calculates the sum and saves it.',
              'print("The answer is:", answer) displays the final result cleanly (e.g. entering 12 and 8 prints: The answer is: 20).',
            ],
          },
          {
            type: 'code',
            language: 'text',
            title: 'Sample Terminal Output — adder.py',
            code: `Enter first number: 12
Enter second number: 8
The answer is: 20`,
          },
        ],
      },
      {
        id: 'm19-ch3',
        number: 'Week 3',
        title: 'Programming Logic: If/Else, Loops & Functions',
        blocks: [
          {
            type: 'code',
            language: 'python',
            title: 'If/Else, For Loop, While Loop & Simple Function',
            code: `# 1. If-else decision (notice indentation: 4 spaces!)
score = 82
if score >= 80:
    print("Excellent work!")
else:
    print("Keep practising!")

# 2. For loop (counts 1 to 5)
for i in range(1, 6):
    print("Count:", i)

# 3. While loop (runs while condition stays true)
num = 1
while num <= 3:
    print("Step", num)
    num = num + 1

# 4. Simple reusable function
def greet(student):
    print("Hello,", student, "— ready to code?")

greet("Mary")`,
          },
          {
            type: 'code',
            language: 'text',
            title: 'Sample Terminal Output — If/Else, Loops & Function',
            code: `Excellent work!
Count: 1
Count: 2
Count: 3
Count: 4
Count: 5
Step 1
Step 2
Step 3
Hello, Mary — ready to code?`,
          },
        ],
      },
      {
        id: 'm19-ch4',
        number: 'Week 4',
        title: 'Six Practical Python Projects & Final Exam Programme',
        blocks: [
          {
            type: 'code',
            language: 'python',
            title: 'Project 1 & 2 — Simple Calculator & Multiplication Table',
            code: `# Simple Calculator
a = float(input("First number: "))
op = input("Choose (+, -, *, /): ")
b = float(input("Second number: "))

if op == "+":
    print("Result:", a + b)
elif op == "-":
    print("Result:", a - b)
elif op == "*":
    print("Result:", a * b)
elif op == "/" and b != 0:
    print("Result:", a / b)
else:
    print("Invalid operation or division by zero.")

# Multiplication Table Generator
table = int(input("Which times table? "))
for i in range(1, 13):
    print(table, "x", i, "=", table * i)`,
          },
          {
            type: 'code',
            language: 'text',
            title: 'Sample Terminal Output — Projects 1 & 2',
            code: `First number: 18
Choose (+, -, *, /): *
Second number: 3
Result: 54.0

Which times table? 7
7 x 1 = 7
7 x 2 = 14
...
7 x 12 = 84`,
          },
          {
            type: 'code',
            language: 'python',
            title: 'Project 3 & 6 — Age Calculator & Student Grading System',
            code: `# Age Calculator
birth_year = int(input("Enter birth year: "))
current_year = 2026
print("Approximate age:", current_year - birth_year)

# Student Grading System
mark = int(input("Enter exam score (0-100): "))
if mark >= 90:
    print("Grade: A — Excellent")
elif mark >= 80:
    print("Grade: B — Very Good")
elif mark >= 70:
    print("Grade: C — Good")
elif mark >= 60:
    print("Grade: D — Satisfactory")
elif mark >= 50:
    print("Grade: E — Needs Improvement")
else:
    print("Grade: F — Requires Further Training")`,
          },
          {
            type: 'code',
            language: 'text',
            title: 'Sample Terminal Output — Projects 3 & 6',
            code: `Enter birth year: 2016
Approximate age: 10

Enter exam score (0-100): 84
Grade: B — Very Good`,
          },
          {
            type: 'code',
            language: 'python',
            title: 'Project 4 — Standalone Mathematics Quiz (maths_quiz.py)',
            code: `# Standalone 3-Question Mathematics Quiz
score = 0

q1 = int(input("What is 9 + 6? "))
if q1 == 15:
    print("Correct!")
    score = score + 1
else:
    print("Good try! The answer is 15.")

q2 = int(input("What is 7 * 5? "))
if q2 == 35:
    print("Correct!")
    score = score + 1
else:
    print("Good try! The answer is 35.")

q3 = int(input("What is 18 / 3? "))
if q3 == 6:
    print("Correct!")
    score = score + 1
else:
    print("Good try! The answer is 6.")

print("Final Quiz Score:", score, "out of 3")`,
          },
          {
            type: 'code',
            language: 'python',
            title: 'Project 5 — Number Guessing Game',
            code: `import random
secret = random.randint(1, 10)
guess = int(input("Guess a number between 1 and 10: "))

if guess == secret:
    print("Bravo! You guessed", secret)
else:
    print("Almost! The secret number was", secret)`,
          },
          {
            type: 'code',
            language: 'python',
            title: 'FINAL PROJECT — Computer-Based Mathematics Examination Programme',
            code: `print("=== JUNIOR ACADEMY MATHS EXAM ===")
student = input("Enter your name: ")
score = 0

questions = [
    ("8 + 7 = ", 15),
    ("12 - 5 = ", 7),
    ("6 * 4 = ", 24),
    ("20 / 5 = ", 4),
    ("15 % 4 (remainder) = ", 3),
]

for prompt, correct_ans in questions:
    user_ans = int(input(prompt))
    if user_ans == correct_ans:
        print("Correct!")
        score = score + 1
    else:
        print("Not quite. Correct answer:", correct_ans)

percentage = (score / len(questions)) * 100
print("Student:", student)
print("Score:", score, "/", len(questions), "(", percentage, "%)")
if percentage >= 80:
    print("Result: Distinction! Well done.")
elif percentage >= 50:
    print("Result: Pass! Keep improving.")
else:
    print("Result: Practise again!")`,
          },
          {
            type: 'code',
            language: 'text',
            title: 'Sample Terminal Output — Running the Final Maths Exam Programme',
            code: `=== JUNIOR ACADEMY MATHS EXAM ===
Enter your name: Mary
8 + 7 = 15
Correct!
12 - 5 = 7
Correct!
6 * 4 = 24
Correct!
20 / 5 = 4
Correct!
15 % 4 (remainder) = 2
Not quite. Correct answer: 3
Student: Mary
Score: 4 / 5 ( 80.0 %)
Result: Distinction! Well done.`,
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Python Debugging Checklist',
            items: [
              'Forgetting int() around input(): "5" + "3" prints "53" (joined text!) instead of 8!',
              'Missing colon (:) after if, else, for, while, or def.',
              'Uneven indentation: Keep exactly 4 spaces inside every block.',
              'Missing closing quote or bracket: Count pairs carefully!',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Make Your Python Quiz Replayable',
            items: [
              'Wrap your guessing game or maths quiz inside a while loop asking: play_again = input("Play again? (yes/no): ") so players can try for 100% without restarting the file!',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance (Module 19)',
            items: [
              'Read Python error messages calmly together from the BOTTOM line up—SyntaxError usually points to a missing bracket or colon, while ValueError happens when someone types letters into int(input()). Treating errors as helpful clues builds resilient coders!',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'Which Python function displays text or numbers on screen?', options: ['show()', 'print()', 'display()', 'write()'], correctIndex: 1, explanation: 'print() outputs to the terminal.' },
        { question: 'Which symbol starts a comment ignored by Python?', options: ['//', '#', '<!--', '--'], correctIndex: 1, explanation: 'Python comments begin with #.' },
        { question: 'What does int(input(...)) do?', options: ['Deletes text', 'Reads user typing and converts it into a whole number', 'Prints colours', 'Draws circles'], correctIndex: 1, explanation: 'input() returns text; int() turns it into an integer.' },
        { question: 'What is the output of print(9 % 2)?', options: ['4.5', '1', '18', '7'], correctIndex: 1, explanation: '% (modulus) gives the remainder after division: 9 ÷ 2 = 4 remainder 1.' },
        { question: 'Which operator tests whether two numbers are EQUAL?', options: ['=', '==', '!=', '+'], correctIndex: 1, explanation: '= assigns a variable; == compares equality.' },
        { question: 'What does "5" + "3" give if you forget int()?', options: ['8', '"53"', '2', '15'], correctIndex: 1, explanation: 'Adding two strings joins them together.' },
        { question: 'Which punctuation mark MUST end an if or for header line?', options: [';', ':', '.', ','], correctIndex: 1, explanation: 'Python requires a colon (:) before indented code blocks.' },
        { question: 'Which keyword creates a reusable function?', options: ['func', 'def', 'make', 'run'], correctIndex: 1, explanation: 'def defines a Python function.' },
        { question: 'Which extension belongs to Python source files?', options: ['.html', '.py', '.css', '.docx'], correctIndex: 1, explanation: 'Python scripts end with .py.' },
        { question: 'How many times does "for i in range(1, 6):" repeat?', options: ['4 times', '5 times (1, 2, 3, 4, 5)', '6 times', 'Forever'], correctIndex: 1, explanation: 'range(1, 6) stops right before 6.' },
      ],
      shortAnswers: [
        { question: 'What is a variable? Give one string example and one integer example.', answer: 'A named container for storing data. String: name = "John"; Integer: age = 10.' },
        { question: 'Explain the difference between = and == in Python.', answer: '= stores a value inside a variable; == checks whether two values are equal.' },
        { question: 'What does the modulus operator (%) calculate?', answer: 'The remainder left over after dividing one number by another (e.g. 10 % 3 = 1).' },
        { question: 'Why is indentation (4 spaces) required inside if/else and loops?', answer: 'Python uses indentation to know which lines belong inside the decision or loop block.' },
        { question: 'Write the exact output of: x = 7; print("Score:", x * 2)', answer: 'Score: 14' },
      ],
      practicalTasks: [
        'Run the welcome.py script replacing John with your own name and age.',
        'Run adder.py testing 12 + 8 and verify it prints 20.',
        'Build and run the Multiplication Table Generator for the 7 times table.',
        'Test the Student Grading System with marks 92, 74, and 45.',
        'Complete and run the 5-question Computer-Based Mathematics Examination Programme.',
      ],
      assignment: 'Add two extra questions (multiplication and subtraction) to your Final Maths Examination Programme and test it with a classmate.',
      moduleTestTitle: 'Module 19 Python Practical Test (30 Marks)',
      moduleTestQuestions: [
        'Variables, input(), int(), and clean output display (8 marks).',
        'Working arithmetic calculations including guard against division by zero (6 marks).',
        'Correct if/elif/else grading or score evaluation logic (8 marks).',
        'Working loop iterating through quiz questions + debugging neatness (8 marks).',
      ],
      markingGuide: [
        'Execute each .py file with sample inputs to confirm zero syntax or indentation errors.',
      ],
    },
    summary:
      'Python turns human ideas into clean executable code using variables, data types, input/output, arithmetic, modulus, if/else logic, loops, and functions. Every working calculator, table generator, and quiz proves you are thinking like a real programmer!',
    keyPoints: [
      'Wrap input() with int() or float() before calculating.',
      'Use == for comparison, : after headers, and 4-space indentation.',
      'Save Python files with .py.',
    ],
  },

  // =========================================================================
  // MODULE 20: ARTIFICIAL INTELLIGENCE AND MODERN TECHNOLOGY
  // =========================================================================
  {
    id: 'module-20',
    number: 20,
    partNumber: 13,
    title: 'Artificial Intelligence and Modern Technology',
    duration: '2 Weeks',
    level: 'Advanced Junior',
    introduction:
      'In our final core module, you will explore the technology shaping tomorrow: Artificial Intelligence (AI), Machine Learning, Robotics, Voice Assistants, and Image Recognition. More importantly, you will become a WISE, honest, and safe young user who leads technology instead of blindly copying it!',
    objectives: [
      'Define Artificial Intelligence (AI), Machine Learning, and Robotics in simple language.',
      'Describe how AI helps in education, healthcare, transportation, agriculture, and communication.',
      'Identify voice assistants, image recognition, and AI-generated content.',
      'Explain AI advantages, limitations (mistakes!), and practise all six AI safety rules.',
    ],
    chapters: [
      {
        id: 'm20-ch1',
        number: 'Chapter 1',
        title: 'What Is AI, Machine Learning & Robotics?',
        blocks: [
          {
            type: 'vocab',
            terms: [
              { term: 'Artificial Intelligence (AI)', meaning: 'Computer software trained to perform tasks that usually need human intelligence—such as reading, recognising photos, translating languages, or answering questions.' },
              { term: 'Machine Learning (ML)', meaning: 'A way AI learns by studying thousands of examples (like cat vs dog photos) to spot patterns instead of relying on fixed hand-written rules alone.' },
              { term: 'Robotics', meaning: 'Building physical machines (robots) with sensors and motors that can move, lift, sort, or assist people—often guided by AI.' },
              { term: 'Voice Assistant', meaning: 'Software (such as smart speaker helpers) that listens to spoken words and responds aloud.' },
              { term: 'Image Recognition', meaning: 'AI identifying objects, plants, road signs, or handwriting inside pictures.' },
              { term: 'AI-Generated Content', meaning: 'Text, drawings, quizzes, or audio created automatically by an AI tool from a user prompt.' },
            ],
          },
          {
            type: 'diagram',
            id: 'ai-pipeline',
            label: 'Fig 20.1',
            caption: 'AI predicts answers from patterns in its training data—so human checking with books and teachers is ALWAYS required.',
          },
        ],
      },
      {
        id: 'm20-ch2',
        number: 'Chapter 2',
        title: 'Where AI Helps & Responsible Safety Rules',
        blocks: [
          {
            type: 'list',
            items: [
              'Education: Explains tough science topics simply, creates extra maths practice, and helps translate languages.',
              'Healthcare: Assists doctors in spotting patterns on X-rays and reminders for medicines (human doctors still decide care!).',
              'Transportation: Smart traffic lights, navigation maps avoiding jams, and driver-assistance safety sensors.',
              'Agriculture: Detects thirsty crops or leaf diseases from drone photographs to help farmers harvest more food.',
              'Communication: Live captions for deaf learners, spam filters, and instant voice translation.',
            ],
          },
          {
            type: 'subheading',
            text: 'Advantages vs Limitations of AI',
          },
          {
            type: 'paragraph',
            text: 'AI saves time, sparks ideas, works day and night, and handles massive data quickly. However, AI has real limits: it does NOT truly feel emotions, does NOT replace human creativity or friendship, and sometimes invents confident-sounding WRONG facts ("hallucinations")!',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Six Mandatory AI Safety & Honesty Rules',
            items: [
              'AI can make mistakes — never assume an AI answer is 100% right.',
              'AI must NOT replace your own thinking, reading, and problem-solving.',
              'Always check AI-generated facts against trusted textbooks or teachers.',
              'Never submit personal information (full name, school, address, photos, passwords) to AI tools.',
              'A teacher or parent must supervise every AI session for children.',
              'Never use AI to cheat or copy homework pretending it is your own work!',
            ],
          },
          {
            type: 'callout',
            variant: 'practise',
            title: 'Module 20 Supervised Practical Activities',
            items: [
              'With an adult, ask an approved AI tool to explain photosynthesis simply for a 10-year-old.',
              'Generate five practice multiplication or fraction questions and solve them YOURSELF first!',
              'Ask AI to explain a tricky science topic (like the water cycle) using an everyday comparison.',
              'Compare an AI answer word-for-word against your school textbook. Write one thing that matched and one detail missing or inaccurate.',
              'Look carefully for any exaggerated or incorrect statement inside an AI-generated paragraph.',
              'Create a short educational story together with AI assistance, then rewrite the ending in your own words!',
            ],
          },
          {
            type: 'table',
            caption: 'Table 20.1 — Worked Fact-Check Example: Comparing an AI Paragraph vs School Textbook (Photosynthesis)',
            headers: ['Statement Checked', 'Sample AI Output', 'Textbook Check & Verdict'],
            rows: [
              ['Main ingredient', 'Plants use sunlight, water, and carbon dioxide to make food.', 'Matches textbook exactly — Accurate!'],
              ['Where it happens', 'It happens mostly in green leaves using chlorophyll.', 'Matches textbook — Accurate!'],
              ['Mistake to catch!', 'Plants perform photosynthesis at midnight using moonlight.', 'WRONG! Moonlight is far too weak; plants make food in daylight — always verify!'],
            ],
          },
          {
            type: 'callout',
            variant: 'think',
            title: 'Think About It: What Makes Humans Irreplaceable?',
            items: [
              'Computers and AI calculate faster than any human brain, yet only humans truly feel empathy, friendship, honesty, curiosity, and real-world responsibility. What kind of job would you enjoy doing alongside helpful tools in the future?',
            ],
          },
          {
            type: 'callout',
            variant: 'mistake',
            title: 'Common AI Mistakes to Avoid',
            items: [
              'Copying an AI-written paragraph word-for-word into homework instead of learning and writing in your own voice.',
              'Typing private names, photos, school uniforms, or family phone numbers into public AI chats.',
              'Assuming confident, polite wording guarantees truth—AI can invent wrong dates or science facts politely!',
            ],
          },
          {
            type: 'callout',
            variant: 'challenge',
            title: 'Challenge Yourself: Design a Helpful Future School Robot',
            items: [
              'Sketch a friendly robot on paper that helps your school library or playground (e.g. sorting returned books or watering plants). Label 2 sensors (how it sees/hears), 1 motor/action (what it moves), and 1 human safety rule!',
            ],
          },
          {
            type: 'callout',
            variant: 'guidance',
            title: 'Parent & Teacher Guidance (Module 20)',
            items: [
              'Model honest fact-checking live on a projector or shared screen: ask an age-appropriate question, highlight one useful idea, and cross-check one claim inside a trusted science textbook or encyclopaedia. Praise curiosity, original writing, and critical questioning!',
            ],
          },
        ],
      },
    ],
    assessment: {
      mcqs: [
        { question: 'What does AI stand for?', options: ['Automated Internet', 'Artificial Intelligence', 'App Icons', 'Audio Input'], correctIndex: 1, explanation: 'Artificial Intelligence enables software to recognise patterns and assist tasks.' },
        { question: 'How does Machine Learning improve?', options: ['By sleeping', 'By finding patterns across many examples/data', 'By unplugging power', 'By deleting files'], correctIndex: 1, explanation: 'ML trains models on example datasets.' },
        { question: 'Which field uses AI-equipped drones to spot diseased crop leaves?', options: ['Agriculture', 'Carpentry', 'Swimming', 'Typing'], correctIndex: 0, explanation: 'Smart farming protects harvests and saves water.' },
        { question: 'Physical machines with sensors and motors guided by code are part of:', options: ['Robotics', 'WordArt', 'Spreadsheets', 'Margins'], correctIndex: 0, explanation: 'Robotics blends hardware engineering with software.' },
        { question: 'Can an AI tool make confident-sounding mistakes?', options: ['Never—AI is always 100% right', 'Yes—AI can make mistakes and must be checked', 'Only on Fridays', 'Only in Paint'], correctIndex: 1, explanation: 'Always verify AI output against trusted sources.' },
        { question: 'Which information should you NEVER type into an AI chatbot?', options: ['"Explain volcanoes"', 'Your full name, address, school, or password', '"Give 3 maths sums"', 'Questions about planets'], correctIndex: 1, explanation: 'Protect private personal information at all times.' },
        { question: 'Using AI to copy a whole homework essay as your own is:', options: ['Smart teamwork', 'Dishonest cheating', 'Debugging', 'Formatting'], correctIndex: 1, explanation: 'AI is a study helper, never a substitute for your own thinking.' },
        { question: 'Who should supervise a ten-year-old’s use of AI tools?', options: ['Strangers online', 'A parent or teacher', 'Nobody', 'A pop-up advert'], correctIndex: 1, explanation: 'Adult guidance ensures safe, honest learning.' },
        { question: 'Spotting a cat inside a photograph is called:', options: ['Image recognition', 'Spreadsheet sorting', 'USB ejection', 'Word wrapping'], correctIndex: 0, explanation: 'Image recognition classifies visual content.' },
        { question: 'When comparing an AI answer to a school textbook, the BEST habit is to:', options: ['Delete the textbook', 'Cross-check facts and think critically', 'Copy blindly', 'Never read again'], correctIndex: 1, explanation: 'Critical thinking keeps learners accurate and independent.' },
      ],
      shortAnswers: [
        { question: 'Define Artificial Intelligence in your own words.', answer: 'Computer technology designed to learn patterns from data and perform smart tasks like answering questions, recognising pictures, or understanding speech.' },
        { question: 'Give three examples of how AI helps people in everyday life.', answer: 'Helping doctors check scans, live traffic/navigation maps, farming crop scanners, voice assistants, and study practice questions (any three).' },
        { question: 'Why must you check AI answers against textbooks or teachers?', answer: 'Because AI predicts words from patterns and can occasionally invent inaccurate or outdated information.' },
        { question: 'Explain the difference between AI and a physical Robot.', answer: 'AI is software (the smart thinking code); a Robot is a physical machine with sensors and motors that can move and act in the real world.' },
        { question: 'State four AI safety rules for students.', answer: 'Never share personal info, always verify facts, never cheat/copy, always use with parent or teacher supervision.' },
      ],
      practicalTasks: [
        'Compare a supervised AI explanation of photosynthesis with a textbook paragraph.',
        'Generate 5 maths practice sums with AI and solve them independently on paper.',
        'Spot one fact to verify or improve inside an AI-generated story.',
        'Identify three voice assistant or image recognition tools used in everyday homes.',
        'Write your own 4-rule "Responsible AI Pledge" in Word or your notebook.',
      ],
      assignment: 'Ask a parent to help you brainstorm one helpful robot or AI invention that could make school libraries or hospitals cleaner and kinder. Draw and label it!',
      moduleTestTitle: 'Module 20 Comprehensive Test (20 Marks)',
      moduleTestQuestions: [
        'Define AI, Machine Learning, and Robotics (6 marks).',
        'Explain one helpful AI use in Education, Healthcare, Agriculture, and Transport (8 marks).',
        'List all six AI safety & honesty rules (6 marks).',
      ],
      markingGuide: [
        '2 marks each for accurate concepts; 2 marks per sector example; 1 mark per safety rule.',
      ],
    },
    summary:
      'Artificial Intelligence, Machine Learning, and Robotics are transforming schools, hospitals, farms, and transport. Used honestly under supervision—checking facts, protecting privacy, and keeping your own brain in charge—AI becomes a powerful study companion!',
    keyPoints: [
      'AI can make mistakes: always verify with books and teachers.',
      'Never share private details or copy AI answers as your own work.',
      'Human creativity, kindness, and critical thinking matter most.',
    ],
  },
];
