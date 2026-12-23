const chapters = [
  {
    name: 'First steps', icon: '✳', lessons: [
      ['Your first program', 'Programs are instructions. Start by asking Meow to print a friendly message.', 'print("Hello, world!")', 'Run the same line in the Coding lab and change the message.'],
      ['Print a second line', 'Each print call starts a new line in the console.', 'print("First line")\nprint("Second line")', 'Keep each instruction on its own line.'],
      ['Print a number', 'Numbers do not need quote marks. Meow prints numeric values directly.', 'print(42)', 'Try another whole number.'],
      ['Print more than one thing', 'Separate print arguments with commas to put a space between values.', 'print("Score:", 8)', 'Arguments are evaluated from left to right.'],
      ['Use a comment', 'A hash starts a comment. Meow ignores the rest of that line.', '# This is a note\nprint("Comments explain code")', 'Use comments to explain why, not to repeat what the code says.'],
      ['Run a small script', 'A script is a sequence of instructions that Meow runs from top to bottom.', 'print("Ready")\nprint("Set")\nprint("Meow!")', 'Order matters: instructions run in the order you write them.'],
      ['Print a calculation', 'Meow can calculate an expression before printing its result.', 'print(6 * 7)', 'Try changing one of the numbers.'],
      ['Print true or false', 'Booleans are the values true and false, without quotation marks.', 'print(true)\nprint(false)', 'A quoted "true" is text; an unquoted true is a boolean.'],
      ['Make a tiny greeting', 'Combine text and a value in one print call to make a simple greeting.', 'let name = "Milo"\nprint("Hi,", name)', 'You will learn how let works in the next chapter.'],
      ['First steps review', 'Put comments, text, numbers, and multiple instructions together.', '# My first Meow program\nprint("Paws:", 4)\nprint("Ready to learn")', 'You have written and run your first Meow program.']
    ]
  },
  {
    name: 'Values & variables', icon: '◇', lessons: [
      ['Create a variable', 'Use let to give a value a name you can reuse.', 'let lives = 9\nprint(lives)', 'Variable names should describe the value they hold.'],
      ['Change a variable', 'Assign a new value to an existing variable with =.', 'let score = 0\nscore = 10\nprint(score)', 'Use let when creating a name and = when updating it.'],
      ['Store some text', 'Text values use double quotes and are called strings.', 'let pet = "cat"\nprint(pet)', 'The quotes are part of the syntax, not the value.'],
      ['Store a decimal', 'Numbers with a decimal point can represent fractional values.', 'let price = 3.5\nprint(price)', 'Use a dot for the decimal point.'],
      ['Store a boolean', 'A boolean stores either true or false, useful for yes-or-no facts.', 'let is_ready = true\nprint(is_ready)', 'Boolean names often start with is, has, or can.'],
      ['Pick a clear name', 'Names can use letters, numbers, and underscores, but should begin with a letter or underscore.', 'let player_score = 120\nprint(player_score)', 'Prefer player_score over a vague name like x.'],
      ['Reuse a value', 'Use the variable name in later expressions instead of repeating its value.', 'let price = 4\nlet count = 3\nprint(price * count)', 'Changing price updates the calculation automatically.'],
      ['Update step by step', 'An assignment can use the current value to calculate its replacement.', 'let score = 10\nscore = score + 5\nprint(score)', 'The right side is calculated before the assignment happens.'],
      ['Give values new names', 'Two variables can refer to values that happen to be equal.', 'let first = 7\nlet second = first\nprint(second)', 'A variable stores a value, not a link to its old name.'],
      ['Variables review', 'Combine different kinds of values and update a score.', 'let player = "Mina"\nlet score = 3\nscore = score + 2\nprint(player, "scored", score)', 'Good names make code easier to read.']
    ]
  },
  {
    name: 'Math & operators', icon: '＋', lessons: [
      ['Add values', 'The + operator adds two numbers.', 'print(4 + 3)', 'Addition also joins two strings together.'],
      ['Subtract values', 'The - operator finds the difference between numbers.', 'print(10 - 4)', 'The result can be negative.'],
      ['Multiply values', 'The * operator multiplies numbers.', 'print(6 * 7)', 'Multiplication uses an asterisk.'],
      ['Divide values', 'The / operator divides one number by another.', 'print(20 / 4)', 'Check that the divisor is not zero.'],
      ['Find a remainder', 'The % operator gives the remainder after integer division.', 'print(10 % 3)', 'Remainders are handy for alternating patterns.'],
      ['Follow order of operations', 'Multiplication and division happen before addition and subtraction.', 'print(2 + 3 * 4)', 'The result is 14, not 20.'],
      ['Group with parentheses', 'Parentheses make a group calculate first.', 'print((2 + 3) * 4)', 'Use parentheses to make intent obvious.'],
      ['Compare two values', 'Comparison operators such as > produce a boolean result.', 'print(8 > 5)\nprint(2 == 9)', 'Two equals signs compare values; one equals sign assigns.'],
      ['Check equality', 'Use == to ask whether two values are equal and != to ask if they differ.', 'print(4 == 4)\nprint(4 != 5)', 'Comparisons are often used in if conditions.'],
      ['Math review', 'Calculate a total, then compare it with a target.', 'let total = 3 * 8 + 4\nprint("Total:", total)\nprint(total >= 25)', 'Break a long calculation into named steps when it helps.']
    ]
  },
  {
    name: 'Make decisions', icon: '⌁', lessons: [
      ['Check a condition', 'A condition is an expression that evaluates to true or false.', 'let age = 12\nprint(age >= 10)', 'Try changing age to see the result change.'],
      ['Run an if block', 'An if statement runs its indented body only when its condition is true.', 'let score = 80\nif score >= 50:\n  print("You passed!")', 'Indent the lines that belong to the if block.'],
      ['Choose with else', 'An else block runs when the if condition is false.', 'let raining = false\nif raining:\n  print("Take an umbrella")\nelse:\n  print("Enjoy the sun")', 'else lines up with its matching if.'],
      ['Compare greater or equal', 'Use >= when the boundary value should count as a match.', 'let points = 10\nif points >= 10:\n  print("Level up!")', 'Boundary checks prevent off-by-one mistakes.'],
      ['Compare less than', 'Use < or <= to check whether a value is below a limit.', 'let temperature = 18\nif temperature < 20:\n  print("Bring a jacket")', 'Choose < versus <= based on whether the edge counts.'],
      ['Combine conditions with and', 'and is true only when both conditions are true.', 'let age = 15\nlet has_ticket = true\nif age >= 13 and has_ticket:\n  print("Welcome!")', 'Both sides of and need to be true.'],
      ['Combine conditions with or', 'or is true when at least one of its conditions is true.', 'let is_weekend = false\nlet is_holiday = true\nif is_weekend or is_holiday:\n  print("Time to relax")', 'Use or when either option is enough.'],
      ['Nest a decision', 'Put an if statement inside another block when a second check depends on the first.', 'let score = 90\nif score >= 50:\n  if score >= 90:\n    print("Excellent!")', 'Keep nested blocks indented consistently.'],
      ['Choose between two values', 'Use if and else to make two clear outcomes.', 'let number = 7\nif number % 2 == 0:\n  print("even")\nelse:\n  print("odd")', 'The remainder tells you whether a number divides evenly by two.'],
      ['Decision review', 'Combine comparisons and branches to classify a score.', 'let score = 72\nif score >= 80:\n  print("Great")\nelse:\n  print("Keep practicing")', 'Test both paths by changing the score.']
    ]
  },
  {
    name: 'Loops & repetition', icon: '⟳', lessons: [
      ['Repeat with range', 'A for loop runs its indented body once for each number in range.', 'for i in range(3):\n  print("Meow!")', 'range(3) produces 0, 1, and 2.'],
      ['Read the loop counter', 'The loop variable contains the current range value.', 'for paw in range(4):\n  print("paw", paw)', 'The counter starts at zero.'],
      ['Count to a limit', 'range stops before its end value, so range(1, 4) gives 1, 2, and 3.', 'for n in range(1, 4):\n  print(n)', 'The end value is exclusive.'],
      ['Add up a sequence', 'Update an accumulator inside a loop to keep a running total.', 'let total = 0\nfor n in range(1, 5):\n  total = total + n\nprint(total)', 'Initialize the total before the loop.'],
      ['Repeat a calculation', 'A loop can apply the same calculation to several values.', 'for n in range(1, 4):\n  print(n * n)', 'This prints the first three square numbers.'],
      ['Use a while loop', 'A while loop repeats as long as its condition stays true.', 'let count = 0\nwhile count < 3:\n  print(count)\n  count = count + 1', 'Always make sure the condition will eventually become false.'],
      ['Stop a while loop', 'Change the condition variable inside the loop so the program can move on.', 'let countdown = 3\nwhile countdown > 0:\n  print(countdown)\n  countdown = countdown - 1\nprint("Go!")', 'A missing update can make a loop run forever.'],
      ['Nest two loops', 'A loop can contain another loop to repeat work in rows and columns.', 'for row in range(2):\n  for col in range(3):\n    print(row, col)', 'The inner loop finishes before the outer loop advances.'],
      ['Find a total with a loop', 'Use a loop and an accumulator to sum a range of numbers.', 'let sum = 0\nfor n in range(1, 6):\n  sum = sum + n\nprint("Sum:", sum)', 'Try extending the range to include more values.'],
      ['Loops review', 'Use a loop, a condition, and a running total together.', 'let total = 0\nfor n in range(1, 6):\n  if n > 2:\n    total = total + n\nprint(total)', 'Small building blocks can solve surprisingly big problems.']
    ]
  },
  {
    name: 'Functions', icon: 'ƒ', lessons: [
      ['Define a function', 'Use fn to give a reusable block of code a name.', 'fn say_hi():\n  print("Hi!")\n\nsay_hi()', 'Defining a function does not run it; calling it does.'],
      ['Call a function twice', 'Call the same function whenever you want to reuse its instructions.', 'fn purr():\n  print("mrrp")\n\npurr()\npurr()', 'One definition can have many calls.'],
      ['Pass an argument', 'A parameter gives a function a value to work with.', 'fn greet(name):\n  print("Hello,", name)\n\ngreet("Ada")', 'name is the parameter; "Ada" is the argument.'],
      ['Use two parameters', 'Functions can receive multiple arguments in their declared order.', 'fn add(a, b):\n  print(a + b)\n\nadd(3, 4)', 'The first argument fills a and the second fills b.'],
      ['Return a result', 'return sends a value from a function back to its caller.', 'fn double(n):\n  return n * 2\n\nprint(double(6))', 'Use return when the caller needs a result.'],
      ['Store a function result', 'A returned value can be stored in a variable or used in an expression.', 'fn square(n):\n  return n * n\n\nlet answer = square(5)\nprint(answer)', 'This keeps the calculation separate from how it is used.'],
      ['Compose functions', 'Call one function with the result of another function.', 'fn double(n):\n  return n * 2\n\nfn add_one(n):\n  return n + 1\n\nprint(add_one(double(3)))', 'Read nested calls from the inside out.'],
      ['Use a condition in a function', 'Functions can make decisions based on their parameters.', 'fn is_big(n):\n  if n > 10:\n    return true\n  else:\n    return false\n\nprint(is_big(12))', 'A return inside a chosen branch exits the function.'],
      ['Make a reusable total', 'Move a repeated calculation into a function with parameters.', 'fn rectangle_area(width, height):\n  return width * height\n\nprint(rectangle_area(4, 3))', 'A clear function name explains what its result means.'],
      ['Functions review', 'Define, call, and combine a helper to solve a small problem.', 'fn triple(n):\n  return n * 3\n\nlet result = triple(7)\nprint("Result:", result)', 'Functions make programs easier to organize and test.']
    ]
  },
  {
    name: 'Working with text', icon: 'Aa', lessons: [
      ['Create a string', 'Write text inside double quotes to make a string value.', 'let message = "hello"\nprint(message)', 'Text without quotes is treated as a name.'],
      ['Join strings', 'The + operator joins two strings into one.', 'let first = "Me"\nlet second = "ow"\nprint(first + second)', 'Both operands need to be strings for text joining.'],
      ['Print text with values', 'Use commas in print to show text beside numbers and other values.', 'let level = 7\nprint("Level:", level)', 'Comma-separated print arguments include a space.'],
      ['Use a string parameter', 'Pass text into functions just like you pass numbers.', 'fn welcome(name):\n  print("Welcome,", name)\n\nwelcome("Kai")', 'Parameters make a greeting work for different people.'],
      ['Compare strings', 'Equality comparisons can check whether two strings match.', 'let answer = "meow"\nif answer == "meow":\n  print("Correct!")', 'String comparisons are case-sensitive.'],
      ['Build a message', 'Combine variables and text with multiple print arguments.', 'let pet = "Nori"\nlet sound = "mrrp"\nprint(pet, "says", sound)', 'Use meaningful values instead of hard-coding every message.'],
      ['Repeat a message', 'A loop can print a string many times without repeating the line of code.', 'for i in range(3):\n  print("purr")', 'Change the range to control how many times it prints.'],
      ['Make a simple banner', 'Use separate print calls to draw a tiny text banner.', 'print("********")\nprint("* MEOW *")\nprint("********")', 'Console programs can create simple text art.'],
      ['Choose text with a condition', 'Use a boolean condition to select which message to display.', 'let score = 4\nif score >= 5:\n  print("You win")\nelse:\n  print("Try again")', 'Keep each message in the branch where it belongs.'],
      ['Text review', 'Combine a string, a function, and a loop to print a greeting.', 'fn greet(name):\n  print("Hello,", name)\n\nfor i in range(2):\n  greet("Meow learner")', 'Small language features work together naturally.']
    ]
  },
  {
    name: 'Think like a programmer', icon: '⌘', lessons: [
      ['Break a problem into steps', 'Write a plan as a few small instructions before tackling the full task.', '# Plan: calculate, then display\nlet price = 5\nlet count = 3\nlet total = price * count\nprint(total)', 'Named intermediate values make a plan visible in code.'],
      ['Trace a variable', 'Follow each assignment in order to know what a variable contains.', 'let count = 1\ncount = count + 2\ncount = count * 2\nprint(count)', 'Write down each new value when you trace a program.'],
      ['Trace a loop', 'A loop repeats its body with a different counter value each time.', 'let total = 0\nfor n in range(1, 4):\n  total = total + n\nprint(total)', 'Track both the counter and the accumulator.'],
      ['Test a boundary', 'Check values just below, on, and above a comparison boundary.', 'let score = 10\nif score >= 10:\n  print("at least ten")', 'Boundary tests catch many condition mistakes.'],
      ['Use a helper function', 'Give a repeated piece of logic one named home.', 'fn is_even(n):\n  return n % 2 == 0\n\nprint(is_even(8))', 'A function can turn a calculation into a readable question.'],
      ['Count matching values', 'Combine a loop, a condition, and a counter to count items that match.', 'let matches = 0\nfor n in range(1, 6):\n  if n > 3:\n    matches = matches + 1\nprint(matches)', 'Update the counter only when the condition is true.'],
      ['Find the largest value', 'Keep the best value seen so far and replace it when a larger value appears.', 'let largest = 0\nfor n in range(1, 6):\n  if n > largest:\n    largest = n\nprint(largest)', 'Initialize the starting value to suit the input range.'],
      ['Make a countdown', 'A countdown is a useful pattern: start high, print, then move toward the stop condition.', 'let n = 5\nwhile n > 0:\n  print(n)\n  n = n - 1', 'The update makes progress toward the loop ending.'],
      ['Debug with print', 'Print an intermediate value to see what your program is doing.', 'let total = 6 * 7\nprint("Debug total:", total)', 'Remove temporary debug prints after you find the issue.'],
      ['Problem-solving review', 'Plan a small calculation, put it in a helper, then print the result.', 'fn points(level):\n  return level * 10\n\nlet total = points(4)\nprint("Points:", total)', 'Solve one clear step at a time.']
    ]
  },
  {
    name: 'Code craft', icon: '✎', lessons: [
      ['Keep steps readable', 'Put one clear instruction on each line so a program is easy to scan.', 'let price = 4\nlet count = 3\nlet total = price * count\nprint(total)', 'Readable code is easier to change and debug.'],
      ['Name things well', 'Choose names that explain what a value represents.', 'let minutes_per_hour = 60\nlet hours = 2\nprint(minutes_per_hour * hours)', 'A longer clear name is better than a short mysterious one.'],
      ['Add a helpful comment', 'Comments can explain the reason behind a calculation or decision.', '# Each level is worth ten points\nlet points_per_level = 10\nprint(points_per_level * 3)', 'Keep comments accurate when you update the code.'],
      ['Avoid repeated code', 'A function lets you write a repeated action once and call it many times.', 'fn cheer(name):\n  print("You can do it,", name)\n\ncheer("Kai")\ncheer("Lee")', 'If the same logic appears more than once, consider a helper.'],
      ['Calculate once', 'Store a result in a variable when you use it in more than one place.', 'let width = 4\nlet height = 3\nlet area = width * height\nprint("Area:", area)', 'A named result explains what the calculation means.'],
      ['Trace a return value', 'Follow the input through a function to understand its returned result.', 'fn add_tax(price):\n  return price + price * 0.1\n\nprint(add_tax(20))', 'Try another price and trace each step.'],
      ['Test both branches', 'Run a decision with values that make its condition true and false.', 'let score = 45\nif score >= 50:\n  print("pass")\nelse:\n  print("try again")', 'Testing only one path can leave bugs hidden.'],
      ['Check loop limits', 'Use a small range to verify exactly how many times a loop runs.', 'for step in range(1, 4):\n  print("Step", step)', 'Remember that range leaves out its end value.'],
      ['Build from helpers', 'Combine small functions to keep each part of a program focused.', 'fn double(n):\n  return n * 2\n\nfn total_after_bonus(n):\n  return double(n) + 5\n\nprint(total_after_bonus(6))', 'Small helpers make larger programs easier to understand.'],
      ['Code craft review', 'Use clear names, a helper, and a loop to create a readable program.', 'fn show_level(level):\n  print("Level", level, "ready")\n\nfor level in range(1, 4):\n  show_level(level)', 'You now have tools to keep code understandable as it grows.']
    ]
  },
  {
    name: 'Mini projects', icon: '✦', lessons: [
      ['Greeting machine', 'Create a greeting function and call it with different names.', 'fn greet(name):\n  print("Welcome,", name)\n\ngreet("Alex")\ngreet("Sam")', 'Change the names or the greeting text.'],
      ['Paw counter', 'Use a loop to count and print a sequence of paw numbers.', 'for paw in range(1, 6):\n  print("Paw", paw)', 'The last value in range is not included.'],
      ['Simple scoreboard', 'Track a score using a variable and update it after each round.', 'let score = 0\nscore = score + 10\nscore = score + 5\nprint("Score:", score)', 'Try adding another round to the score.'],
      ['Even or odd', 'Use the remainder operator to tell whether a number is even or odd.', 'let number = 13\nif number % 2 == 0:\n  print("even")\nelse:\n  print("odd")', 'Try numbers that are divisible by two and those that are not.'],
      ['Times table', 'Multiply a chosen number by each counter value in a loop.', 'let number = 4\nfor i in range(1, 6):\n  print(number, "x", i, "=", number * i)', 'Change number to make a different times table.'],
      ['Countdown launch', 'Count down with a while loop and print a launch message at the end.', 'let seconds = 3\nwhile seconds > 0:\n  print(seconds)\n  seconds = seconds - 1\nprint("Launch!")', 'The final print runs after the loop finishes.'],
      ['Rectangle calculator', 'Use a function to calculate the area of rectangles with different dimensions.', 'fn area(width, height):\n  return width * height\n\nprint(area(3, 4))\nprint(area(5, 2))', 'A reusable function saves you from repeating the formula.'],
      ['Fizz-free number game', 'Label numbers by checking conditions and use a loop to show several results.', 'for n in range(1, 6):\n  if n % 2 == 0:\n    print(n, "is even")\n  else:\n    print(n, "is odd")', 'Try modifying the condition and message.'],
      ['Savings tracker', 'Add a regular deposit over several turns to calculate a running balance.', 'let savings = 0\nfor week in range(4):\n  savings = savings + 5\n  print("Week", week + 1, ":", savings)', 'A running total is a simple model of repeated deposits.'],
      ['Your own mini project', 'Choose a small idea and combine variables, decisions, loops, and functions.', 'fn cheer(name):\n  print("You can do it,", name)\n\nfor i in range(3):\n  cheer("Meow coder")', 'Make it yours: change the function, loop, and messages.']
    ]
  }
];

const examples = {
  starter: 'print("Meow, world!")\n\nlet power = 9\nfor i in range(power):\n  print("paw", i)',
  variables: 'let name = "Nori"\nlet age = 3\nprint(name, "is", age, "years old")',
  decisions: 'let score = 82\nif score >= 80:\n  print("Great work!")\nelse:\n  print("Keep practicing!")',
  loops: 'let total = 0\nfor n in range(1, 6):\n  total = total + n\nprint("Sum:", total)',
  functions: 'fn greet(name):\n  print("Hello,", name)\n\ngreet("Meow coder")'
};

const allLessons = chapters.flatMap((chapter, chapterIndex) =>
  chapter.lessons.map(([title, description, code, tip], index) => ({
    title, description, code, tip, chapter: chapter.name, chapterIndex,
    level: chapterIndex * 10 + index + 1
  }))
);

let selectedLevel = Number(localStorage.getItem('meow-level') || 1);
let completed = new Set(JSON.parse(localStorage.getItem('meow-completed') || '[]'));

function saveProgress() {
  localStorage.setItem('meow-level', String(selectedLevel));
  localStorage.setItem('meow-completed', JSON.stringify([...completed]));
}

function renderChapters() {
  const root = document.getElementById('chapter-list');
  root.replaceChildren();
  chapters.forEach((chapter, chapterIndex) => {
    const group = document.createElement('section');
    group.className = 'chapter-group';
    const heading = document.createElement('h3');
    heading.className = 'chapter-heading';
    heading.innerHTML = `<span>${chapter.icon}</span><span>${chapterIndex + 1}. ${chapter.name}</span><small>${completed.size >= (chapterIndex + 1) * 10 ? '✓' : ''}</small>`;
    group.append(heading);
    const list = document.createElement('div');
    list.className = 'chapter-levels';
    chapter.lessons.forEach((lesson, lessonIndex) => {
      const number = chapterIndex * 10 + lessonIndex + 1;
      const button = document.createElement('button');
      button.className = `level-button${number === selectedLevel ? ' selected' : ''}${completed.has(number) ? ' completed' : ''}`;
      button.innerHTML = `<span class="level-check">${completed.has(number) ? '✓' : String(number).padStart(2, '0')}</span><span>${lesson[0]}</span>`;
      button.addEventListener('click', () => selectLevel(number));
      list.append(button);
    });
    group.append(list);
    root.append(group);
  });
}

function renderProgress() {
  document.getElementById('progress-count').textContent = `${completed.size} / 100`;
  document.getElementById('progress-bar').style.width = `${completed.size}%`;
}

function selectLevel(number) {
  selectedLevel = Math.min(100, Math.max(1, number));
  const lesson = allLessons[selectedLevel - 1];
  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-description').textContent = lesson.description;
  document.getElementById('lesson-tip').textContent = lesson.tip;
  document.getElementById('lesson-code').textContent = lesson.code;
  document.getElementById('lesson-chapter').textContent = `CHAPTER ${String(lesson.chapterIndex + 1).padStart(2, '0')} · ${lesson.chapter.toUpperCase()}`;
  document.getElementById('lesson-level').textContent = `LEVEL ${String(selectedLevel).padStart(2, '0')} / 100`;
  document.getElementById('previous-level').disabled = selectedLevel === 1;
  document.getElementById('complete-level').textContent = completed.has(selectedLevel) ? 'Completed ✓' : selectedLevel === 100 ? 'Finish course ✓' : 'Mark complete →';
  renderChapters();
  renderProgress();
  saveProgress();
}

function tokenize(source) {
  const tokens = [];
  const indents = [0];
  const lines = source.replace(/\r/g, '').split('\n');
  lines.forEach((raw, index) => {
    const lineNumber = index + 1;
    const match = raw.match(/^[ \t]*/)[0];
    const indent = match.replace(/\t/g, '  ').length;
    const line = raw.slice(match.length);
    if (!line.trim() || line.trimStart().startsWith('#')) return;
    if (indent > indents[indents.length - 1]) {
      indents.push(indent);
      tokens.push({ type:'INDENT', line:lineNumber });
    } else if (indent < indents[indents.length - 1]) {
      while (indent < indents[indents.length - 1]) {
        indents.pop();
        tokens.push({ type:'DEDENT', line:lineNumber });
      }
      if (indent !== indents[indents.length - 1]) throw new Error(`Line ${lineNumber}: inconsistent indentation.`);
    }
    let i = 0;
    while (i < line.length) {
      const char = line[i];
      if (/\s/.test(char)) { i++; continue; }
      if (char === '"') {
        const start = i++;
        let escaped = false;
        while (i < line.length) {
          if (!escaped && line[i] === '"') { i++; break; }
          escaped = !escaped && line[i] === '\\';
          if (line[i] !== '\\') escaped = false;
          i++;
        }
        const literal = line.slice(start, i);
        try { tokens.push({ type:'STRING', value:JSON.parse(literal), line:lineNumber }); }
        catch { throw new Error(`Line ${lineNumber}: unfinished or invalid string.`); }
        continue;
      }
      const number = line.slice(i).match(/^\d+(?:\.\d+)?/);
      if (number) { tokens.push({ type:'NUMBER', value:Number(number[0]), line:lineNumber }); i += number[0].length; continue; }
      const word = line.slice(i).match(/^[A-Za-z_][A-Za-z0-9_]*/);
      if (word) { tokens.push({ type:'NAME', value:word[0], line:lineNumber }); i += word[0].length; continue; }
      const operator = ['==','!=','<=','>='].find(op => line.startsWith(op,i));
      if (operator) { tokens.push({ type:'OP', value:operator, line:lineNumber }); i += operator.length; continue; }
      if ('+-*/%<>=(),:'.includes(char)) { tokens.push({ type:'OP', value:char, line:lineNumber }); i++; continue; }
      throw new Error(`Line ${lineNumber}: unexpected character "${char}".`);
    }
    tokens.push({ type:'NEWLINE', line:lineNumber });
  });
  while (indents.length > 1) { indents.pop(); tokens.push({ type:'DEDENT', line:lines.length }); }
  tokens.push({ type:'EOF', line:lines.length });
  return tokens;
}

function parse(source) {
  const tokens = tokenize(source);
  let at = 0;
  const peek = () => tokens[at];
  const match = value => peek().value === value;
  const take = () => tokens[at++];
  const require = value => {
    if (!match(value)) throw new Error(`Line ${peek().line}: expected "${value}".`);
    return take();
  };
  const lineEnd = () => { if (peek().type === 'NEWLINE') take(); };
  const block = () => {
    if (peek().type !== 'INDENT') throw new Error(`Line ${peek().line}: expected an indented block.`);
    take();
    const body = [];
    while (peek().type !== 'DEDENT' && peek().type !== 'EOF') {
      if (peek().type === 'NEWLINE') { take(); continue; }
      body.push(statement());
    }
    if (peek().type === 'EOF') throw new Error(`Line ${peek().line}: expected an indented block.`);
    take();
    return body;
  };
  const argumentsList = end => {
    const args = [];
    if (!match(end)) {
      do { args.push(expression()); if (!match(',')) break; take(); } while (!match(end));
    }
    require(end);
    return args;
  };
  const primary = () => {
    const t = take();
    if (t.type === 'NUMBER' || t.type === 'STRING') return { kind:'literal', value:t.value };
    if (t.type === 'NAME' && (t.value === 'true' || t.value === 'false')) return { kind:'literal', value:t.value === 'true' };
    if (t.type === 'NAME' && t.value === 'nil') return { kind:'literal', value:null };
    if (t.type === 'NAME') {
      let node = { kind:'variable', name:t.value };
      while (match('(')) { take(); node = { kind:'call', callee:node, args:argumentsList(')') }; }
      return node;
    }
    if (t.value === '-') return { kind:'unary', op:'-', value:expression(30) };
    if (t.value === '(') { const node = expression(); require(')'); return node; }
    throw new Error(`Line ${t.line}: expected a value.`);
  };
  const precedence = { or:1, and:2, '==':3, '!=':3, '<':4, '<=':4, '>':4, '>=':4, '+':10, '-':10, '*':20, '/':20, '%':20 };
  function expression(min = 0) {
    let left = primary();
    while (true) {
      const op = peek().value;
      const rank = precedence[op] || 0;
      if (rank <= min) break;
      take();
      left = { kind:'binary', op, left, right:expression(rank) };
    }
    return left;
  }
  const statement = () => {
    if (peek().type === 'NAME' && peek().value === 'let') {
      take(); const name = take();
      if (name.type !== 'NAME') throw new Error(`Line ${name.line}: expected a variable name.`);
      require('='); const value = expression(); lineEnd();
      return { kind:'let', name:name.value, value };
    }
    if (peek().type === 'NAME' && peek().value === 'fn') {
      take(); const name = take();
      if (name.type !== 'NAME') throw new Error(`Line ${name.line}: expected a function name.`);
      require('('); const params = [];
      if (!match(')')) {
        do {
          const param = take();
          if (param.type !== 'NAME') throw new Error(`Line ${param.line}: expected a parameter name.`);
          params.push(param.value);
          if (!match(',')) break;
          take();
        } while (!match(')'));
      }
      require(')'); require(':'); lineEnd();
      return { kind:'function', name:name.value, params, body:block() };
    }
    if (peek().type === 'NAME' && ['if','while','for'].includes(peek().value)) {
      const kind = take().value;
      if (kind === 'for') {
        const name = take();
        if (name.type !== 'NAME') throw new Error(`Line ${name.line}: expected a loop variable.`);
        const inToken = take();
        if (inToken.value !== 'in') throw new Error(`Line ${inToken.line}: expected "in".`);
        const iterable = expression(); require(':'); lineEnd();
        const body = block();
        return { kind, name:name.value, iterable, body };
      }
      const test = expression(); require(':'); lineEnd();
      const body = block();
      let otherwise = [];
      if (kind === 'if' && peek().type === 'NAME' && peek().value === 'else') {
        take(); require(':'); lineEnd(); otherwise = block();
      }
      return { kind, test, body, otherwise };
    }
    if (peek().type === 'NAME' && peek().value === 'return') {
      take(); const value = expression(); lineEnd(); return { kind:'return', value };
    }
    if (peek().type === 'NAME' && peek().value === 'print') {
      take(); require('('); const args = argumentsList(')'); lineEnd(); return { kind:'print', args };
    }
    if (peek().type === 'NAME' && tokens[at+1]?.value === '=') {
      const name = take().value; take(); const value = expression(); lineEnd(); return { kind:'assign', name, value };
    }
    const value = expression(); lineEnd(); return { kind:'expression', value };
  };
  const statements = [];
  while (peek().type !== 'EOF') {
    if (peek().type === 'NEWLINE') { take(); continue; }
    if (peek().type === 'INDENT' || peek().type === 'DEDENT') throw new Error(`Line ${peek().line}: unexpected indentation.`);
    statements.push(statement());
  }
  return statements;
}

function runMeow(source) {
  const program = parse(source);
  const output = [];
  const globals = Object.create(null);
  let steps = 0;
  const tick = () => { if (++steps > 100000) throw new Error('Program stopped after 100,000 steps to prevent an infinite loop.'); };
  const lookup = (scope, name) => {
    for (let current = scope; current; current = current.parent) if (Object.hasOwn(current.values,name)) return current.values[name];
    throw new Error(`Unknown name "${name}".`);
  };
  const assign = (scope, name, value) => {
    for (let current = scope; current; current = current.parent) {
      if (Object.hasOwn(current.values,name)) { current.values[name] = value; return; }
    }
    throw new Error(`Cannot assign to unknown name "${name}". Use let first.`);
  };
  const truth = value => Boolean(value);
  function evaluate(node, scope) {
    switch (node.kind) {
      case 'literal': return node.value;
      case 'variable': return lookup(scope,node.name);
      case 'unary': return -Number(evaluate(node.value,scope));
      case 'binary': {
        const a = evaluate(node.left,scope);
        if (node.op === 'and') return truth(a) && truth(evaluate(node.right,scope));
        if (node.op === 'or') return truth(a) || truth(evaluate(node.right,scope));
        const b = evaluate(node.right,scope);
        switch(node.op) {
          case '+': return typeof a === 'string' || typeof b === 'string' ? String(a) + String(b) : Number(a) + Number(b);
          case '-': return Number(a) - Number(b);
          case '*': return Number(a) * Number(b);
          case '/': if (Number(b) === 0) throw new Error('Cannot divide by zero.'); return Number(a) / Number(b);
          case '%': if (Number(b) === 0) throw new Error('Cannot divide by zero.'); return Number(a) % Number(b);
          case '==': return a === b;
          case '!=': return a !== b;
          case '<': return a < b;
          case '<=': return a <= b;
          case '>': return a > b;
          case '>=': return a >= b;
        }
        throw new Error(`Unknown operator "${node.op}".`);
      }
      case 'call': {
        if (node.callee.kind !== 'variable') throw new Error('Only named functions can be called.');
        const name = node.callee.name;
        const args = node.args.map(arg => evaluate(arg,scope));
        if (name === 'range') {
          if (args.length < 1 || args.length > 2) throw new Error('range expects one or two numbers.');
          const start = args.length === 1 ? 0 : Number(args[0]);
          const end = Number(args[args.length - 1]);
          if (!Number.isInteger(start) || !Number.isInteger(end) || end - start > 100000) throw new Error('range expects integer bounds spanning at most 100,000 steps.');
          return Array.from({length:Math.max(0,end-start)},(_,i)=>start+i);
        }
        if (name === 'len') {
          if (args.length !== 1 || typeof args[0] !== 'string') throw new Error('len expects one string.');
          return args[0].length;
        }
        const fn = lookup(scope,name);
        if (!fn || fn.kind !== 'function-value') throw new Error(`"${name}" is not a function.`);
        if (args.length !== fn.params.length) throw new Error(`${name} expects ${fn.params.length} argument(s), got ${args.length}.`);
        const local = { values:Object.create(null), parent:fn.scope };
        fn.params.forEach((param,index) => { local.values[param] = args[index]; });
        const result = execute(fn.body,local);
        return result.returned ? result.value : null;
      }
    }
  }
  function execute(statements, scope) {
    for (const statement of statements) {
      tick();
      switch(statement.kind) {
        case 'let': scope.values[statement.name] = evaluate(statement.value,scope); break;
        case 'assign': assign(scope,statement.name,evaluate(statement.value,scope)); break;
        case 'print': output.push(statement.args.map(arg => String(evaluate(arg,scope) ?? 'nil')).join(' ')); break;
        case 'expression': evaluate(statement.value,scope); break;
        case 'function': scope.values[statement.name] = { kind:'function-value', params:statement.params, body:statement.body, scope }; break;
        case 'return': return { returned:true, value:evaluate(statement.value,scope) };
        case 'if': {
          const result = execute(truth(evaluate(statement.test,scope)) ? statement.body : statement.otherwise,scope);
          if (result.returned) return result;
          break;
        }
        case 'while': {
          while (truth(evaluate(statement.test,scope))) {
            tick();
            const result = execute(statement.body,scope);
            if (result.returned) return result;
          }
          break;
        }
        case 'for': {
          const values = evaluate(statement.iterable,scope);
          if (!Array.isArray(values)) throw new Error('for loops currently iterate over range(...).');
          for (const value of values) {
            tick(); scope.values[statement.name] = value;
            const result = execute(statement.body,scope);
            if (result.returned) return result;
          }
          break;
        }
      }
    }
    return { returned:false, value:null };
  }
  execute(program,{ values:globals, parent:null });
  return output.join('\n');
}

function setPage() {
  const page = location.hash === '#code' ? 'code' : 'learn';
  document.querySelectorAll('[data-page]').forEach(link => link.classList.toggle('active',link.dataset.page === page));
}

document.querySelectorAll('[data-page]').forEach(link => link.addEventListener('click',() => {
  if (link.dataset.page) setTimeout(setPage,0);
}));
window.addEventListener('hashchange',setPage);
setPage();
renderChapters();
selectLevel(selectedLevel);

document.getElementById('previous-level').addEventListener('click',() => selectLevel(selectedLevel-1));
document.getElementById('complete-level').addEventListener('click',() => {
  completed.add(selectedLevel);
  saveProgress();
  if (selectedLevel < 100) selectLevel(selectedLevel+1);
  else selectLevel(selectedLevel);
});
document.getElementById('try-lesson').addEventListener('click',() => {
  document.getElementById('code-editor').value = allLessons[selectedLevel-1].code;
  document.getElementById('code-output').textContent = 'Lesson loaded. Press Run code to try it.';
  document.getElementById('run-status').textContent = 'READY';
  location.hash = 'code';
});

const editor = document.getElementById('code-editor');
const picker = document.getElementById('example-picker');
editor.value = examples.starter;
picker.addEventListener('change',() => {
  editor.value = examples[picker.value];
  document.getElementById('code-output').textContent = 'Example loaded. Press Run code.';
});
document.getElementById('reset-code').addEventListener('click',() => {
  editor.value = examples[picker.value];
  document.getElementById('code-output').textContent = 'Example reset.';
});
document.getElementById('run-code').addEventListener('click',() => {
  const status = document.getElementById('run-status');
  const output = document.getElementById('code-output');
  status.textContent = 'RUNNING';
  try {
    const result = runMeow(editor.value);
    output.textContent = result || '(program finished with no output)';
    status.textContent = 'DONE';
  } catch (error) {
    output.textContent = `Meow error: ${error.message}`;
    status.textContent = 'ERROR';
  }
});
editor.addEventListener('keydown',event => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    document.getElementById('run-code').click();
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.setRangeText('  ',start,end,'end');
  }
});
