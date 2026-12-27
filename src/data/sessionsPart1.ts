import { SessionContent } from '../types';

export const SESSIONS_PART_1: SessionContent[] = [
  {
    id: 1,
    world: 'World 1: Base Camp',
    worldColor: '#3b82f6',
    title: 'The Basics',
    subtitle: 'Printing messages, sep/end formatting, comments, and execution order',
    estimatedMinutes: 10,
    learningGoals: [
      'Write multi-line Python programs using print() with multiple arguments',
      'Use sep= and end= inside print() to control spacing and line breaks',
      'Use comments (#) to document sections and trace top-to-bottom execution',
    ],
    explanation: [
      {
        heading: 'Talking to the Computer with print()',
        body: 'In Python, print() displays text or numbers in the console. You can pass multiple items separated by commas, like print("Level", 1, sep=": "), or keep two prints on one line with end=" ".',
        tip: 'Python is case-sensitive: print() works, but Print() causes a NameError.',
      },
      {
        heading: 'Comments & Escape Characters',
        body: 'Lines starting with # are ignored by Python. Inside quotes, \\n creates a new line and \\t inserts a tab space.',
      },
    ],
    tutorExample: {
      title: 'Explorer Mission Ticket',
      description: 'Run and trace how print(), sep=, and \\n format a structured mission card.',
      code: `# Coding Adventure 1 — Mission Ticket
print("CODING", "ADVENTURE", "1", sep=" - ")
print("Status:", end=" ")
print("READY")
print("Line 1\\nLine 2\\nStars to collect:", 96)
`,
      talkingPoints: [
        'Ask what sep=" - " changed between the three words.',
        'Ask why "Status:" and "READY" appeared on the same line.',
        'Trace how \\n splits one print() call into multiple lines.',
      ],
    },
    exercises: [
      {
        id: 's1-ex1',
        title: 'Formatted Mission Banner',
        prompt: 'Write a program with a comment at the top that prints a 3-line banner: line 1 is "=== MISSION 1 ===", line 2 prints "Hero" and "Ready" separated by " -> " using sep=" -> ", and line 3 prints your favorite subject.',
        starterCode: '# Write your 3-line mission banner below\n',
        hints: [
          'Use print("Hero", "Ready", sep=" -> ") for line 2.',
          'Remember to include at least one # comment and 3 output lines total.',
        ],
        check: {
          codeIncludes: ['#', 'sep='],
          outputIncludes: ['=== MISSION 1 ===', 'Hero -> Ready'],
          minOutputLines: 3,
          description: 'Includes a comment, uses sep=, and prints 3 lines including "Hero -> Ready".',
        },
      },
      {
        id: 's1-ex2',
        title: 'Same-Line Countdown',
        prompt: 'Use THREE separate print() calls with end=" " on the first two so the output appears on ONE line as: 3 2 1 GO!',
        starterCode: '# Use 3 print() calls and end=" " so everything prints on one line\n',
        hints: [
          'First call: print(3, end=" ")',
          'Second call: print(2, 1, end=" ") and third call: print("GO!")',
        ],
        check: {
          codeIncludes: ['end='],
          outputIncludes: ['3 2 1 GO!'],
          description: 'Uses end= to print "3 2 1 GO!" on a single line.',
        },
      },
      {
        id: 's1-ex3',
        title: 'Challenge: Debug the Broken Receipt',
        prompt: 'Fix all 3 bugs in the starter code (wrong capitalization, missing quote, and missing closing parenthesis) so it prints a clean 3-line receipt with "Total: 15".',
        starterCode: 'Print("=== SHOP RECEIPT ===")\nprint("Apple: 5\nprint("Juice: 10")\nprint("Total:", 5 + 10\n',
        hints: [
          'Line 1: Print should be lowercase print.',
          'Line 2 is missing a closing quote " and ), and line 4 is missing ).',
        ],
        check: {
          outputIncludes: ['=== SHOP RECEIPT ===', 'Apple: 5', 'Total: 15'],
          minOutputLines: 3,
          description: 'Fixes all 3 syntax/name errors and prints the full receipt.',
        },
      },
    ],
    homework: {
      title: 'About Me Console Poster',
      prompt: 'Create a structured console poster with at least 5 print() lines introducing yourself: name, favorite hobby, one coding goal, and a 2-column ASCII box using sep= and \\n. Include at least 2 comments.',
      starterCode: '# About Me Console Poster\n# Write your code below\n',
      checklist: [
        'At least 5 printed lines using sep= or \\n',
        'At least 2 helpful comments (#)',
        'Runs cleanly with zero errors',
      ],
    },
    quiz: [
      {
        id: 's1-q1',
        question: 'Which Python statement correctly displays the word Hello?',
        options: ['echo("Hello")', 'print("Hello")', 'Print("Hello")', 'show(Hello)'],
        correctIndex: 1,
        hint: 'Python uses a lowercase 5-letter function name for console output.',
        explanation: 'print("Hello") uses the built-in lowercase print function with quotes around text.',
      },
      {
        id: 's1-q2',
        question: 'What is the exact output of print("A", "B", "C", sep="-")?',
        options: ['A B C', 'A-B-C', '-A-B-C-', 'ABC'],
        correctIndex: 1,
        hint: 'sep controls what goes BETWEEN each argument.',
        explanation: 'sep="-" places a hyphen between A, B, and C, producing A-B-C.',
      },
      {
        id: 's1-q3',
        question: 'What does this code print?',
        codeSnippet: 'print("Hi", end="!")\nprint("Bye")',
        options: ['Hi! on line 1, Bye on line 2', 'Hi!Bye on one line', 'Hi Bye!', 'SyntaxError'],
        correctIndex: 1,
        hint: 'end="!" replaces the normal newline at the end of print().',
        explanation: 'Because end="!" removes the newline, "Bye" prints immediately after "Hi!" on the same line.',
      },
      {
        id: 's1-q4',
        question: 'What does Python do with a line like # print("Secret")?',
        options: ['Prints Secret', 'Prints # Secret', 'Completely ignores the line', 'Raises a SyntaxError'],
        correctIndex: 2,
        hint: 'Look at the very first character of the line.',
        explanation: 'Anything after # on a line is a comment and is skipped by Python.',
      },
      {
        id: 's1-q5',
        question: 'What does \\n inside a string do when printed?',
        options: ['Prints the letter n', 'Starts a new line', 'Deletes the previous word', 'Adds 4 spaces'],
        correctIndex: 1,
        hint: 'n stands for "newline".',
        explanation: '\\n is the newline escape character, moving subsequent text onto the next line.',
      },
      {
        id: 's1-q6',
        question: 'Which error occurs if you write Print("Hi") with a capital P?',
        options: ['ZeroDivisionError', 'NameError', 'IndexError', 'KeyError'],
        correctIndex: 1,
        hint: 'Python thinks Print is an unknown variable or function name.',
        explanation: 'Because Python is case-sensitive, Print is undefined and raises a NameError.',
      },
    ],
  },

  {
    id: 2,
    world: 'World 1: Base Camp',
    worldColor: '#3b82f6',
    title: 'Mathematical Operations and Debugging',
    subtitle: 'Order of operations (PEMDAS), floor division, exponents, and multi-bug debugging',
    estimatedMinutes: 10,
    learningGoals: [
      'Use +, -, *, /, //, %, and ** accurately in multi-step formulas',
      'Predict outputs using Python\'s order of operations (PEMDAS)',
      'Diagnose and fix SyntaxError, NameError, TypeError, and ZeroDivisionError',
    ],
    explanation: [
      {
        heading: 'Order of Operations Matters',
        body: 'Python follows PEMDAS: Parentheses (), Exponents **, Multiplication/Division (*, /, //, %), then Addition/Subtraction (+, -). Use parentheses whenever you want addition to happen first!',
        tip: '7 / 2 is 3.5 (float), 7 // 2 is 3 (floor int), and 7 % 2 is 1 (remainder).',
      },
      {
        heading: 'Systematic Debugging',
        body: 'Never guess randomly when debugging! Read the error type, check the line number (and the line right above it), and test with Code Tracing Mode.',
      },
    ],
    reviewActivity: {
      fromSession: 1,
      prompt: 'Warm-Up (Session 1): Print "Math" and "Lab" on one line separated by " :: " using sep=.',
      starterCode: '# Use print() with sep=" :: "\n',
      expectedOutputContains: ['Math :: Lab'],
      hint: 'Write print("Math", "Lab", sep=" :: ").',
    },
    tutorExample: {
      title: 'Arcade Ticket & Prize Splitter',
      description: 'Trace every calculation step and see how // and % work together.',
      code: `round1 = 18
round2 = 27
multiplier = 2
bonus = 3 ** 2  # 9

total = (round1 + round2) * multiplier + bonus
prizes = total // 25
leftover = total % 25

print("Total tickets:", total)
print("Full prizes:", prizes, "| Leftover tickets:", leftover)
`,
      talkingPoints: [
        'Have the student calculate total by hand BEFORE running it (45 * 2 + 9 = 99).',
        'Ask what total would be without the parentheses around (round1 + round2).',
      ],
    },
    exercises: [
      {
        id: 's2-ex1',
        title: 'Theme Park Group Budget',
        prompt: '5 friends each pay 14 coins for tickets plus a shared 20-coin parking fee, split evenly among all 5 friends. Calculate and print the grand total (90) and exact cost per friend (18.0).',
        starterCode: 'friends = 5\nticket = 14\nparking = 20\n# Compute total and per_friend, then print both\n',
        hints: [
          'total = friends * ticket + parking',
          'per_friend = total / friends',
        ],
        check: {
          outputIncludes: ['90', '18.0'],
          minOutputLines: 2,
          description: 'Prints 90 (total) and 18.0 (cost per friend).',
        },
      },
      {
        id: 's2-ex2',
        title: 'Packing Boxes with // and %',
        prompt: 'You have 53 apples and each box holds 6 apples. Use // and % to print how many full boxes you can pack (8) and how many apples are left over (5).',
        starterCode: 'apples = 53\nbox_size = 6\n# Use // for full boxes and % for leftover apples\n',
        hints: [
          'boxes = apples // box_size',
          'leftover = apples % box_size',
        ],
        check: {
          codeIncludes: ['//', '%'],
          outputIncludes: ['8', '5'],
          description: 'Uses // and % to print 8 full boxes and 5 leftover.',
        },
      },
      {
        id: 's2-ex3',
        title: 'Challenge: Squash 3 Different Bugs',
        prompt: 'Fix the NameError, ZeroDivisionError, and missing parentheses in the formula so it computes the average of 80, 90, and 100 and prints "Average: 90.0".',
        starterCode: 'a = 80\nb = 90\nc = 100\ncount = 0\n# Fix count to 3, fix variable typo, and add parentheses for true average\navg = a + b + d / count\nprint("Average:", avg)\n',
        hints: [
          'Change count = 0 to count = 3 and d to c.',
          'Wrap (a + b + c) in parentheses before dividing by count!',
        ],
        check: {
          outputIncludes: ['Average: 90.0'],
          description: 'Fixes all 3 bugs and prints "Average: 90.0".',
        },
      },
    ],
    homework: {
      title: 'Smart Store Discount Calculator',
      prompt: 'A customer buys 3 hoodies at 35 coins each and 2 caps at 15 coins each. They have a 20% discount coupon (multiply subtotal by 0.80). Compute and print the subtotal, discount amount, final price, and how many 10-coin bills plus leftover coins are needed using // and %.',
      starterCode: '# Smart Store Discount Calculator\nhoodies = 3\ncaps = 2\n# Write your calculations below\n',
      checklist: [
        'Computes subtotal (135), 20% discount (27.0), and final total (108.0)',
        'Uses // and % cleanly',
        'Includes clear labels and comments',
      ],
    },
    quiz: [
      {
        id: 's2-q1',
        question: 'What is the output of print(2 + 3 * 4 ** 2)?',
        options: ['144', '50', '80', '26'],
        correctIndex: 1,
        hint: 'Follow PEMDAS: exponent (**) first, then *, then +.',
        explanation: '4 ** 2 = 16, then 3 * 16 = 48, then 2 + 48 = 50.',
      },
      {
        id: 's2-q2',
        question: 'What is the difference between 15 / 4 and 15 // 4?',
        options: [
          'Both equal 3.75',
          '15 / 4 is 3.75 and 15 // 4 is 3',
          '15 / 4 is 3 and 15 // 4 is 3.75',
          '15 // 4 gives the remainder 3',
        ],
        correctIndex: 1,
        hint: '/ is true division (float); // is floor division (whole number).',
        explanation: '15 / 4 returns 3.75 while 15 // 4 drops the decimal and returns 3.',
      },
      {
        id: 's2-q3',
        question: 'What does 29 % 6 evaluate to?',
        options: ['4', '5', '4.83', '1'],
        correctIndex: 1,
        hint: '6 * 4 = 24. How much is left to reach 29?',
        explanation: '29 divided by 6 is 4 with a remainder of 5, so 29 % 6 is 5.',
      },
      {
        id: 's2-q4',
        question: 'Which formula correctly computes the average of x, y, and z?',
        options: ['x + y + z / 3', '(x + y + z) / 3', 'x + (y + z) / 3', '(x + y + z) // 0'],
        correctIndex: 1,
        hint: 'Without parentheses, only z gets divided by 3!',
        explanation: '(x + y + z) / 3 adds all three values first before dividing by 3.',
      },
      {
        id: 's2-q5',
        question: 'What error happens if you run print("Score: " + 100)?',
        options: ['ZeroDivisionError', 'NameError', 'TypeError', 'SyntaxError'],
        correctIndex: 2,
        hint: 'You are trying to add a string and an integer with +.',
        explanation: 'Python cannot concatenate str and int with +, raising a TypeError.',
      },
      {
        id: 's2-q6',
        question: 'What is the result of (10 - 2) ** 2 // 4?',
        options: ['16', '8', '2', '4'],
        correctIndex: 0,
        hint: 'Evaluate parentheses first (8), then square it (64), then floor divide by 4.',
        explanation: '(10 - 2) = 8, 8 ** 2 = 64, and 64 // 4 = 16.',
      },
    ],
  },

  {
    id: 3,
    world: 'World 1: Base Camp',
    worldColor: '#3b82f6',
    title: 'Repeat Loops',
    subtitle: 'Counting up, counting down, step sizes in range(start, stop, step), and patterns',
    estimatedMinutes: 10,
    learningGoals: [
      'Use range(n), range(start, stop), and range(start, stop, step)',
      'Count backwards using a negative step like range(10, 0, -2)',
      'Build visual patterns and running calculations inside repeat loops',
    ],
    explanation: [
      {
        heading: 'Three Ways to Use range()',
        body: 'range(5) -> 0,1,2,3,4. range(2, 6) -> 2,3,4,5. range(0, 11, 2) -> 0,2,4,6,8,10 (counting by 2s!). You can even count down with a negative step: range(5, 0, -1).',
        tip: 'The stop number is NEVER included—Python stops right before it!',
      },
      {
        heading: 'Inside vs Outside the Loop',
        body: 'Indented lines repeat every turn. Unindented lines below the loop run only ONCE after the loop finishes.',
      },
    ],
    reviewActivity: {
      fromSession: 2,
      prompt: 'Warm-Up (Session 2): Print how many full weeks (// 7) and extra days (% 7) are in 25 days.',
      starterCode: 'days = 25\n# Print full weeks and extra days\n',
      expectedOutputContains: ['3', '4'],
      hint: 'print(days // 7) and print(days % 7).',
    },
    tutorExample: {
      title: 'Rocket Countdown & Boost Pattern',
      description: 'Trace how negative step counts down from 5 to 1!',
      code: `for sec in range(5, 0, -1):
    print(f"T-minus {sec}... " + "." * sec)

print("LIFTOFF!")
`,
      talkingPoints: [
        'Trace sec going 5 -> 4 -> 3 -> 2 -> 1 and stopping before 0.',
        'Ask what range(2, 11, 2) would produce.',
      ],
    },
    exercises: [
      {
        id: 's3-ex1',
        title: 'Even Number Printer',
        prompt: 'Use a for loop with range(start, stop, step) to print all even numbers from 2 to 12 (2, 4, 6, 8, 10, 12).',
        starterCode: '# Use range(2, 13, 2)\n',
        hints: [
          'Remember stop is excluded, so use 13 to include 12.',
          'for n in range(2, 13, 2): print(n)',
        ],
        check: {
          codeIncludes: ['for ', 'range('],
          outputIncludes: ['2', '6', '12'],
          minOutputLines: 6,
          description: 'Prints the 6 even numbers from 2 to 12.',
        },
      },
      {
        id: 's3-ex2',
        title: 'Reverse Pyramid',
        prompt: 'Use a countdown range(5, 0, -1) to print a shrinking star pyramid: *****, ****, ***, **, *.',
        starterCode: '# Count down from 5 to 1 and print "*" multiplied by the counter\n',
        hints: [
          'Start with: for rows in range(5, 0, -1):',
          'Inside the loop: print("*" * rows)',
        ],
        check: {
          codeIncludes: ['for ', 'range(', '-1'],
          outputIncludes: ['*****', '***', '*'],
          minOutputLines: 5,
          description: 'Prints 5 lines shrinking from ***** down to *.',
        },
      },
      {
        id: 's3-ex3',
        title: 'Challenge: Sum of 1 to 10',
        prompt: 'Create total = 0 before a loop, use range(1, 11) to add every number from 1 to 10 into total, and print "Sum: 55" ONCE after the loop.',
        starterCode: '# Calculate the sum of 1..10 using a for loop\n',
        hints: [
          'total = 0 before the loop, then total = total + i inside.',
          'Put print("Sum:", total) unindented AFTER the loop.',
        ],
        check: {
          codeIncludes: ['for ', 'range('],
          outputIncludes: ['Sum: 55'],
          description: 'Loops 1..10 and prints "Sum: 55" after the loop.',
        },
      },
    ],
    homework: {
      title: 'Times Table & Squares Grid',
      prompt: 'Use a loop with range(1, 13) to print a neat table showing each number n, 9 * n, and n ** 2 (e.g., "1 | 9x1=9 | sq=1" up to 12).',
      starterCode: '# Print 1 to 12 with 9*n and n**2\n',
      checklist: [
        'Uses range(1, 13) to cover 1 through 12',
        'Displays both 9 * n and n ** 2 on each line',
        'Prints a header line before the loop and a footer after',
      ],
    },
    quiz: [
      {
        id: 's3-q1',
        question: 'What numbers does range(2, 10, 3) generate?',
        options: ['2, 5, 8', '2, 5, 8, 10', '3, 6, 9', '2, 4, 6, 8'],
        correctIndex: 0,
        hint: 'Start at 2, add 3 each time, and stop before 10.',
        explanation: '2 -> 5 -> 8 (next would be 11, which is >= 10), so it produces 2, 5, 8.',
      },
      {
        id: 's3-q2',
        question: 'How many times does "Go" print in this snippet?',
        codeSnippet: 'for i in range(3):\n    print("Go")\nprint("Go")',
        options: ['3', '4', '6', '1'],
        correctIndex: 1,
        hint: 'Notice the last print("Go") is NOT indented!',
        explanation: 'The loop prints "Go" 3 times, then the unindented print("Go") runs 1 more time = 4 total.',
      },
      {
        id: 's3-q3',
        question: 'Which range() counts backwards: 4, 3, 2, 1?',
        options: ['range(4, 1, -1)', 'range(4, 0, -1)', 'range(1, 4, -1)', 'range(4, 0)'],
        correctIndex: 1,
        hint: 'Remember the stop value is excluded, and you need a negative step!',
        explanation: 'range(4, 0, -1) starts at 4, subtracts 1 each turn, and stops before 0 (giving 4, 3, 2, 1).',
      },
      {
        id: 's3-q4',
        question: 'What happens if you forget to indent the line inside a for loop?',
        options: ['It runs normally', 'IndentationError', 'NameError', 'ZeroDivisionError'],
        correctIndex: 1,
        hint: 'Python requires indentation after a colon (:).',
        explanation: 'An unindented statement immediately after a for header causes an IndentationError.',
      },
      {
        id: 's3-q5',
        question: 'What does this code print?',
        codeSnippet: 'x = 0\nfor i in range(1, 4):\n    x = x + i\nprint(x)',
        options: ['3', '6', '10', '1 2 3'],
        correctIndex: 1,
        hint: 'Add 1 + 2 + 3.',
        explanation: 'range(1, 4) produces 1, 2, 3, and 0 + 1 + 2 + 3 = 6.',
      },
      {
        id: 's3-q6',
        question: 'What does print("#" * 4) output?',
        options: ['#4', '####', 'Error', '# # # #'],
        correctIndex: 1,
        hint: 'Multiplying a string by an integer repeats the string.',
        explanation: '"#" * 4 repeats "#" four times to make "####".',
      },
    ],
  },

  {
    id: 4,
    world: 'World 1: Base Camp',
    worldColor: '#3b82f6',
    title: 'Variables and Data Types',
    subtitle: 'Reassigning variables, swapping values, type casting, and Boolean flags',
    estimatedMinutes: 10,
    learningGoals: [
      'Store and update str, int, float, and bool variables cleanly',
      'Swap two variables and trace variable updates step by step',
      'Convert between types safely with int(), float(), str(), and bool()',
    ],
    explanation: [
      {
        heading: 'Dynamic Variables & Swapping',
        body: 'Variables change over time: score = 10 then score = score + 5 updates score to 15. In Python you can even swap two variables in one line: a, b = b, a!',
      },
      {
        heading: 'Type Casting Rules',
        body: 'int("25") becomes 25, float("3.5") becomes 3.5, and str(99) becomes "99". Watch out: int(3.9) truncates (chops off) the decimal to 3—it does NOT round up!',
        tip: 'Check any value\'s type with type(val).__name__.',
      },
    ],
    reviewActivity: {
      fromSession: 3,
      prompt: 'Warm-Up (Session 3): Use a loop with range(10, 0, -2) to print 10, 8, 6, 4, 2.',
      starterCode: '# Countdown by 2s\n',
      expectedOutputContains: ['10', '6', '2'],
      hint: 'for n in range(10, 0, -2): print(n)',
    },
    tutorExample: {
      title: 'Hero Upgrade & Variable Swap',
      description: 'Trace how variables update and how a, b = b, a swaps slots!',
      code: `left_hand = "torch"
right_hand = "shield"
left_hand, right_hand = right_hand, left_hand

hp_text = "85"
bonus = 15.5
total_hp = int(hp_text) + bonus

print("Left:", left_hand, "| Right:", right_hand)
print("Total HP:", total_hp, "| Type:", type(total_hp).__name__)
`,
      talkingPoints: [
        'Trace line 3 to show how both variables swap simultaneously.',
        'Ask why total_hp became a float instead of an int (int + float = float).',
      ],
    },
    exercises: [
      {
        id: 's4-ex1',
        title: 'String Math Fixer',
        prompt: 'You received price = "19.5" and qty = "4" as strings. Convert them to float and int, multiply them, and print "Total: 78.0".',
        starterCode: 'price = "19.5"\nqty = "4"\n# Convert both and print "Total: 78.0"\n',
        hints: [
          'Use float(price) * int(qty).',
          'Print f"Total: {total}".',
        ],
        check: {
          codeIncludes: ['float(', 'int('],
          outputIncludes: ['Total: 78.0'],
          description: 'Converts string inputs with float() and int() and prints Total: 78.0.',
        },
      },
      {
        id: 's4-ex2',
        title: 'Swap the Players',
        prompt: 'Given player1 = "Maya" and player2 = "Noah", swap their values (without retyping the names!) and print "P1: Noah" and "P2: Maya".',
        starterCode: 'player1 = "Maya"\nplayer2 = "Noah"\n# Swap player1 and player2 below\n',
        hints: [
          'Use player1, player2 = player2, player1 (or a temp variable).',
        ],
        check: {
          outputIncludes: ['P1: Noah', 'P2: Maya'],
          description: 'Swaps the two variables and prints P1: Noah and P2: Maya.',
        },
      },
      {
        id: 's4-ex3',
        title: 'Challenge: Type Inspector',
        prompt: 'Create 4 variables holding str, int, float, and bool. Print each variable\'s type name using type(x).__name__ so all 4 type names appear in the console.',
        starterCode: '# Create 4 variables of different types and print type(x).__name__ for each\n',
        hints: [
          'Example: a = "hi"; print(type(a).__name__) prints str.',
          'Do the same for an int, a float, and a bool (True/False).',
        ],
        check: {
          codeIncludes: ['type('],
          outputIncludes: ['str', 'int', 'float', 'bool'],
          description: 'Prints all four type names: str, int, float, and bool.',
        },
      },
    ],
    homework: {
      title: 'RPG Character Level-Up Tracker',
      prompt: 'Store a character\'s name (str), level (int), xp (int), speed (float), and shield_on (bool). Simulate 2 level-ups by updating level, xp, and speed, flip shield_on, and print a clean before/after stat sheet.',
      starterCode: '# RPG Character Level-Up Tracker\n',
      checklist: [
        'Uses all 4 core data types (str, int, float, bool)',
        'Updates variables cleanly with math',
        'Prints a clear Before and After summary',
      ],
    },
    quiz: [
      {
        id: 's4-q1',
        question: 'What does int(7.9) return in Python?',
        options: ['8', '7', '7.9', 'ValueError'],
        correctIndex: 1,
        hint: 'int() truncates decimals toward zero—it does not round.',
        explanation: 'int(7.9) drops the .9 and returns 7.',
      },
      {
        id: 's4-q2',
        question: 'What is the output of print("5" + "3")?',
        options: ['8', '53', 'TypeError', '5 3'],
        correctIndex: 1,
        hint: 'Both values are strings, so + joins them side by side.',
        explanation: 'Adding two strings concatenates them: "5" + "3" -> "53".',
      },
      {
        id: 's4-q3',
        question: 'What is the type of 10 + 2.0?',
        options: ['int', 'float', 'str', 'bool'],
        correctIndex: 1,
        hint: 'Mixing int and float in math always produces which type?',
        explanation: 'Adding an int and a float promotes the result to float (12.0).',
      },
      {
        id: 's4-q4',
        question: 'What happens if you run int("12.5")?',
        options: ['Returns 12', 'Returns 13', 'Raises a ValueError', 'Returns "12"'],
        correctIndex: 2,
        hint: 'A string with a decimal point cannot go straight into int()!',
        explanation: 'int("12.5") raises ValueError—you must convert via int(float("12.5")).',
      },
      {
        id: 's4-q5',
        question: 'What does this code print?',
        codeSnippet: 'a = 10\nb = a\na = 25\nprint(a, b)',
        options: ['25 25', '25 10', '10 25', '10 10'],
        correctIndex: 1,
        hint: 'Changing a later does NOT change b.',
        explanation: 'b copied the value 10 before a was reassigned to 25, so it prints 25 10.',
      },
      {
        id: 's4-q6',
        question: 'Which of these is a valid Boolean literal in Python?',
        options: ['true', 'TRUE', 'False', '"True"'],
        correctIndex: 2,
        hint: 'Python Booleans are capitalized with no quotes.',
        explanation: 'Only True and False (exact capitalization, no quotes) are bool literals.',
      },
    ],
  },

  {
    id: 5,
    world: 'World 1: Base Camp',
    worldColor: '#3b82f6',
    title: 'Character Strings and String Methods',
    subtitle: 'Slicing with steps, reversing strings, splitting, joining, and method chaining',
    estimatedMinutes: 10,
    learningGoals: [
      'Slice substrings with [start:stop] and reverse strings with [::-1]',
      'Clean and transform text using .strip(), .title(), .replace(), .count(), and .find()',
      'Split sentences into words with .split() and join them back with .join()',
    ],
    explanation: [
      {
        heading: 'Power Slicing',
        body: 'word[start:stop:step] lets you extract any slice! word[:4] gets the first 4 letters, word[-3:] gets the last 3, and word[::-1] reverses the entire string!',
      },
      {
        heading: 'Splitting & Counting',
        body: 'sentence.split() breaks text into a list of words. text.count("a") counts how many times "a" appears, and text.find("cat") returns the starting index (or -1 if not found).',
        tip: 'Strings are immutable: s.upper() creates a new string and leaves s unchanged unless you assign s = s.upper().',
      },
    ],
    reviewActivity: {
      fromSession: 4,
      prompt: 'Warm-Up (Session 4): Convert x = "4.8" to float, add 1.2, and print 6.0.',
      starterCode: 'x = "4.8"\n# Convert to float and add 1.2\n',
      expectedOutputContains: ['6.0'],
      hint: 'print(float(x) + 1.2)',
    },
    tutorExample: {
      title: 'Secret Decoder & Word Counter',
      description: 'Explore slicing, reversing with [::-1], .split(), and .count().',
      code: `raw = "   python coding adventure   "
clean = raw.strip().title()
words = clean.split()
reversed_first = words[0][::-1]

print("Clean:", clean)
print("Word count:", len(words))
print("First word reversed:", reversed_first)
print("Letter 'o' count:", clean.lower().count("o"))
`,
      talkingPoints: [
        'Ask why we called clean.lower().count("o") instead of just clean.count("o").',
        'Try slicing clean[-9:] to grab the last word.',
      ],
    },
    exercises: [
      {
        id: 's5-ex1',
        title: 'Mirror Word Reverser',
        prompt: 'Given code_word = "Adventure", print it reversed ("erutnevdA") using [::-1] and also print its last 4 letters ("ture") using negative slicing.',
        starterCode: 'code_word = "Adventure"\n# Print reversed word and last 4 letters\n',
        hints: [
          'Reversed: code_word[::-1]',
          'Last 4 letters: code_word[-4:]',
        ],
        check: {
          codeIncludes: ['[::-1]'],
          outputIncludes: ['erutnevdA', 'ture'],
          description: 'Reverses code_word and slices its last 4 characters.',
        },
      },
      {
        id: 's5-ex2',
        title: 'Clean, Split & Rejoin',
        prompt: 'Clean messy = "  red,blue,green  " using .strip(), split it on "," using .split(","), and print the joined result with " | " using " | ".join(...).',
        starterCode: 'messy = "  red,blue,green  "\n# Strip, split by comma, and join with " | "\n',
        hints: [
          'parts = messy.strip().split(",")',
          'print(" | ".join(parts))',
        ],
        check: {
          codeIncludes: ['.split(', '.join('],
          outputIncludes: ['red | blue | green'],
          description: 'Outputs "red | blue | green" using strip, split, and join.',
        },
      },
      {
        id: 's5-ex3',
        title: 'Challenge: Email Domain Extractor',
        prompt: 'Given email = "  Maya.Star@CodingCamp.ORG  ", clean and lowercase it, find "@" or split on "@", and print the username ("maya.star") and domain ("codingcamp.org").',
        starterCode: 'email = "  Maya.Star@CodingCamp.ORG  "\n# Extract and print lowercase username and domain\n',
        hints: [
          'clean = email.strip().lower()',
          'user, domain = clean.split("@")',
        ],
        check: {
          outputIncludes: ['maya.star', 'codingcamp.org'],
          description: 'Prints "maya.star" and "codingcamp.org".',
        },
      },
    ],
    homework: {
      title: 'Secret Cipher & Username Forge',
      prompt: 'Take a messy full_name like "  samira  patel  ". Clean it, split into first and last names, build an agent tag: first 2 letters of first name + reversed last name + total letter count, all lowercase. Print the clean name, initials, and agent tag.',
      starterCode: 'full_name = "  samira  patel  "\n# Build the clean name, initials, and agent tag\n',
      checklist: [
        'Uses .strip(), .split(), slicing, and [::-1]',
        'Prints clean title-cased name, initials, and lowercase agent tag',
        'No extra spaces in output',
      ],
    },
    quiz: [
      {
        id: 's5-q1',
        question: 'If s = "Python", what does s[1:4] return?',
        options: ['"Pyt"', '"yth"', '"ytho"', '"tho"'],
        correctIndex: 1,
        hint: 'Index 1 is "y", and slice stops BEFORE index 4.',
        explanation: 'Indices 1, 2, 3 are y, t, h -> "yth".',
      },
      {
        id: 's5-q2',
        question: 'What does "radar"[::-1] return?',
        options: ['"r"', '"radar"', '"rad"', 'IndexError'],
        correctIndex: 1,
        hint: '[::-1] reverses a string, and "radar" is a palindrome!',
        explanation: '"radar" reversed is still "radar".',
      },
      {
        id: 's5-q3',
        question: 'What does this code print?',
        codeSnippet: 'word = "hello"\nword.upper()\nprint(word)',
        options: ['HELLO', 'hello', 'Hello', 'None'],
        correctIndex: 1,
        hint: 'Did we save the result of word.upper() back into word?',
        explanation: 'Strings are immutable! Because word.upper() was not assigned back to word, word stays "hello".',
      },
      {
        id: 's5-q4',
        question: 'What does "a-b-c".split("-") return?',
        options: ['"abc"', '["a", "b", "c"]', '["a-b-c"]', '3'],
        correctIndex: 1,
        hint: '.split() breaks a string into a list.',
        explanation: 'Splitting on "-" creates the 3-item list ["a", "b", "c"].',
      },
      {
        id: 's5-q5',
        question: 'What does "banana".count("na") return?',
        options: ['1', '2', '3', '6'],
        correctIndex: 1,
        hint: 'Count how many times "na" appears in ba-na-na.',
        explanation: '"na" appears twice in "banana".',
      },
      {
        id: 's5-q6',
        question: 'What does "python".find("z") return?',
        options: ['0', 'False', '-1', 'ValueError'],
        correctIndex: 2,
        hint: '.find() returns a special negative number when not found.',
        explanation: '.find() returns -1 whenever the substring does not exist.',
      },
    ],
  },

  {
    id: 6,
    world: 'World 1: Base Camp',
    worldColor: '#3b82f6',
    title: 'Arrays and Lists',
    subtitle: 'Indexing, slicing, mutating lists, sorting descending, and nested 2D lists',
    estimatedMinutes: 10,
    sectionProjectBadge: 'World 1 Mini-Project',
    learningGoals: [
      'Create, slice, and mutate lists with .append(), .insert(), .pop(), and .remove()',
      'Sort lists ascending and descending with .sort(reverse=True)',
      'Read elements from a 2D list (list of lists) like grid[0][1]',
    ],
    explanation: [
      {
        heading: 'List Mutability & Methods',
        body: 'Lists can grow, shrink, and reorder in place! .insert(0, x) puts x at the front, .pop() removes and returns the last item, and .sort(reverse=True) sorts highest-to-lowest.',
      },
      {
        heading: 'Slicing & 2D Lists',
        body: 'Just like strings, nums[:3] gets the first 3 items. Lists can also contain other lists: matrix = [[1, 2], [3, 4]], where matrix[1][0] is 3!',
        tip: 'Use sum(nums), min(nums), and max(nums) to inspect numeric lists quickly.',
      },
    ],
    reviewActivity: {
      fromSession: 5,
      prompt: 'Warm-Up (Session 5): Split "dog cat bird" into words and print the second word in uppercase.',
      starterCode: 'text = "dog cat bird"\n# Split and print CAT\n',
      expectedOutputContains: ['CAT'],
      hint: 'words = text.split(); print(words[1].upper())',
    },
    tutorExample: {
      title: 'Leaderboard & 2D Treasure Map',
      description: 'Trace how .pop(), .insert(), .sort(reverse=True), and 2D indexing work.',
      code: `scores = [72, 95, 84, 60]
scores.append(91)
dropped = scores.pop(3)  # removes 60
scores.sort(reverse=True)

print("Dropped:", dropped)
print("Top 3:", scores[:3])
print("Best:", max(scores), "| Total:", sum(scores))

grid = [["Tree", "Gem"], ["River", "Key"]]
print("Row 1, Col 0:", grid[1][0])
`,
      talkingPoints: [
        'Ask what scores.pop(3) returned and why index 3 was 60.',
        'Ask how to access "Key" from grid (grid[1][1]).',
      ],
    },
    exercises: [
      {
        id: 's6-ex1',
        title: 'Top 3 High Scores',
        prompt: 'Given scores = [55, 92, 78, 88, 64], append 99, sort descending (reverse=True), and print only the top 3 scores using slicing [:3].',
        starterCode: 'scores = [55, 92, 78, 88, 64]\n# Append 99, sort descending, and print top 3\n',
        hints: [
          'scores.append(99); scores.sort(reverse=True)',
          'print(scores[:3])',
        ],
        check: {
          codeIncludes: ['.append(', 'reverse=True'],
          outputIncludes: ['99', '92', '88'],
          description: 'Prints [99, 92, 88] as the top 3 scores.',
        },
      },
      {
        id: 's6-ex2',
        title: 'Queue Manager with insert & pop',
        prompt: 'Start with line = ["Ben", "Chloe", "Dan"]. Insert "Ava" at index 0, remove the last person using .pop() into a variable, and print both the removed person ("Dan") and the updated list.',
        starterCode: 'line = ["Ben", "Chloe", "Dan"]\n# Insert Ava at index 0, pop last person, print both\n',
        hints: [
          'line.insert(0, "Ava")',
          'last = line.pop(); print(last); print(line)',
        ],
        check: {
          codeIncludes: ['.insert(', '.pop('],
          outputIncludes: ['Dan', 'Ava'],
          description: 'Inserts Ava at front, pops Dan, and prints both.',
        },
      },
      {
        id: 's6-ex3',
        title: 'Challenge: 2D Grid Treasure Hunter',
        prompt: 'Given board = [[10, 20], [30, 40], [50, 60]], compute and print the sum of the diagonal/corner elements board[0][0] + board[1][1] + board[2][1] (110).',
        starterCode: 'board = [[10, 20], [30, 40], [50, 60]]\n# Access the 3 cells and print their sum (110)\n',
        hints: [
          'board[0][0] is 10, board[1][1] is 40, board[2][1] is 60.',
        ],
        check: {
          codeIncludes: ['board['],
          outputIncludes: ['110'],
          description: 'Indexes the 2D list and prints 110.',
        },
      },
    ],
    homework: {
      title: 'World 1 Mini-Project: Adventure Inventory & Leaderboard',
      prompt: 'Combine Sessions 1–6! Clean an explorer name with string methods, manage an items list (.append, .insert, .remove, .sort), and track 5 mission scores (compute sum, min, max, average, and top 3). Print a formatted dashboard with loops!',
      starterCode: '# World 1 Mini-Project: Adventure Inventory & Leaderboard\n',
      checklist: [
        'Cleans explorer name with string methods',
        'Uses .append(), .remove(), and .sort() on items',
        'Computes sum, average, and top 3 scores from a list',
      ],
      isSectionProject: true,
    },
    quiz: [
      {
        id: 's6-q1',
        question: 'What does nums.pop() do when called with no arguments?',
        options: [
          'Removes and returns the FIRST item',
          'Removes and returns the LAST item',
          'Clears the entire list',
          'Sorts the list',
        ],
        correctIndex: 1,
        hint: 'Pop takes from the end of the stack by default.',
        explanation: 'list.pop() removes and returns the last element (index -1).',
      },
      {
        id: 's6-q2',
        question: 'If grid = [[1, 2, 3], [4, 5, 6]], what is grid[1][2]?',
        options: ['2', '3', '5', '6'],
        correctIndex: 3,
        hint: 'Row 1 is [4, 5, 6]; index 2 inside that row is the last element.',
        explanation: 'grid[1] is [4, 5, 6], and index 2 of that list is 6.',
      },
      {
        id: 's6-q3',
        question: 'What does this code print?',
        codeSnippet: 'a = [10, 20, 30, 40]\nprint(a[1:3])',
        options: ['[10, 20, 30]', '[20, 30]', '[20, 30, 40]', '[10, 30]'],
        correctIndex: 1,
        hint: 'Start at index 1 (20), stop before index 3 (40).',
        explanation: 'Slicing [1:3] includes index 1 and 2 -> [20, 30].',
      },
      {
        id: 's6-q4',
        question: 'How do you sort a list named scores from HIGHEST to LOWEST?',
        options: ['scores.sort(down=True)', 'scores.sort(reverse=True)', 'scores.reverse()', 'scores.high()'],
        correctIndex: 1,
        hint: 'Pass reverse=True to .sort().',
        explanation: 'scores.sort(reverse=True) sorts in descending order in place.',
      },
      {
        id: 's6-q5',
        question: 'What is the difference between .append(x) and .insert(0, x)?',
        options: [
          'No difference',
          '.append adds to the end; .insert(0, x) adds to the beginning',
          '.insert deletes index 0',
          '.append only works on numbers',
        ],
        correctIndex: 1,
        hint: 'Index 0 is the very start of the list.',
        explanation: '.append(x) places x at the end, while .insert(0, x) shifts items right and places x at index 0.',
      },
      {
        id: 's6-q6',
        question: 'What error happens when you run [1, 2, 3][3]?',
        options: ['KeyError', 'ValueError', 'IndexError', 'TypeError'],
        correctIndex: 2,
        hint: 'Valid indices are 0, 1, 2.',
        explanation: 'Index 3 is out of range for a 3-item list, raising IndexError.',
      },
    ],
  },
];
