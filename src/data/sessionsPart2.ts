import { SessionContent } from '../types';

export const SESSIONS_PART_2: SessionContent[] = [
  {
    id: 7,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'For Loops',
    subtitle: 'Accumulators, filtering inside loops, enumerate(), and nested loops',
    estimatedMinutes: 10,
    learningGoals: [
      'Loop directly over lists and strings with accumulator variables',
      'Use enumerate(items, start=1) to track both index and value',
      'Build a new transformed list inside a for loop and understand nested loops',
    ],
    explanation: [
      {
        heading: 'Transforming & Filtering Lists',
        body: 'Create an empty list result = [] before the loop, then loop over your data and .append() transformed values into result!',
      },
      {
        heading: 'Using enumerate() & Nested Loops',
        body: 'for idx, name in enumerate(team, 1): gives you 1, 2, 3 alongside each name. A loop inside another loop (nested loop) runs the inner loop completely for each step of the outer loop.',
        tip: 'Always initialize accumulators (total = 0 or result = []) BEFORE the loop!',
      },
    ],
    reviewActivity: {
      fromSession: 6,
      prompt: 'Warm-Up (Session 6): Sort [12, 5, 29, 8] descending and print the largest two numbers.',
      starterCode: 'nums = [12, 5, 29, 8]\n# Sort descending and print top 2\n',
      expectedOutputContains: ['29', '12'],
      hint: 'nums.sort(reverse=True); print(nums[:2])',
    },
    tutorExample: {
      title: 'Numbered Gem Ledger & Doubler',
      description: 'Trace how enumerate() numbers items and how doubled grows on every turn.',
      code: `gems = [10, 25, 15, 30]
doubled = []
total = 0

for idx, gem in enumerate(gems, 1):
    total += gem
    doubled.append(gem * 2)
    print(f"Chest #{idx}: {gem} -> Running total: {total}")

print("Doubled gems:", doubled)
`,
      talkingPoints: [
        'Trace idx, gem, total, and doubled step by step.',
        'Ask how many total iterations a nested loop of range(3) inside range(4) performs (12).',
      ],
    },
    exercises: [
      {
        id: 's7-ex1',
        title: 'Square Builder List',
        prompt: 'Loop through nums = [2, 4, 6, 8], append each number squared (n ** 2) into a new list called squares, and print squares ([4, 16, 36, 64]).',
        starterCode: 'nums = [2, 4, 6, 8]\nsquares = []\n# Fill squares using a for loop and print it\n',
        hints: [
          'for n in nums: squares.append(n ** 2)',
        ],
        check: {
          codeIncludes: ['for ', '.append('],
          outputIncludes: ['4', '16', '36', '64'],
          description: 'Builds and prints [4, 16, 36, 64] using a for loop.',
        },
      },
      {
        id: 's7-ex2',
        title: 'Vowel Counter',
        prompt: 'Loop over each character in word = "adventure" and count how many characters are in "aeiou". Print "Vowels: 4".',
        starterCode: 'word = "adventure"\ncount = 0\n# Count vowels in word\n',
        hints: [
          'for ch in word: if ch in "aeiou": count += 1',
        ],
        check: {
          codeIncludes: ['for '],
          outputIncludes: ['Vowels: 4'],
          description: 'Loops over "adventure" and prints "Vowels: 4".',
        },
      },
      {
        id: 's7-ex3',
        title: 'Challenge: Mini Grid Coordinates',
        prompt: 'Use a nested for loop with rows in range(1, 3) and cols in range(1, 4) to print all 6 coordinate pairs: (1,1), (1,2), (1,3), (2,1), (2,2), (2,3).',
        starterCode: '# Nested for loops for rows 1..2 and cols 1..3\n',
        hints: [
          'for r in range(1, 3):\n    for c in range(1, 4):\n        print(f"({r},{c})")',
        ],
        check: {
          codeIncludes: ['for '],
          outputIncludes: ['(1,1)', '(1,3)', '(2,3)'],
          minOutputLines: 6,
          description: 'Prints all 6 coordinate pairs using nested for loops.',
        },
      },
    ],
    homework: {
      title: 'Sales Report & Tax Calculator',
      prompt: 'Given prices = [12.0, 25.0, 8.5, 40.0, 14.5], use enumerate() to print each item numbered 1..5 with 10% tax added, build a taxed_prices list, and print the total and average.',
      starterCode: 'prices = [12.0, 25.0, 8.5, 40.0, 14.5]\n# Build taxed_prices, print numbered receipt, total, and average\n',
      checklist: [
        'Uses enumerate(prices, 1)',
        'Builds a new taxed_prices list with .append()',
        'Prints total and average cleanly',
      ],
    },
    quiz: [
      {
        id: 's7-q1',
        question: 'What happens if you put total = 0 INSIDE a for loop?',
        options: [
          'It sums the whole list faster',
          'It resets total to 0 on every iteration, losing previous values',
          'It causes a SyntaxError',
          'Nothing changes',
        ],
        correctIndex: 1,
        hint: 'Every turn of the loop runs all indented lines from the top.',
        explanation: 'Placing total = 0 inside the loop wipes out the running sum on every step.',
      },
      {
        id: 's7-q2',
        question: 'How many lines does this nested loop print?',
        codeSnippet: 'for a in range(3):\n    for b in range(4):\n        print(a, b)',
        options: ['7', '12', '3', '4'],
        correctIndex: 1,
        hint: 'Multiply outer iterations × inner iterations.',
        explanation: '3 outer turns × 4 inner turns = 12 printed lines.',
      },
      {
        id: 's7-q3',
        question: 'What does this code print?',
        codeSnippet: 'out = ""\nfor ch in "CAT":\n    out = ch + out\nprint(out)',
        options: ['CAT', 'TAC', 'C A T', 'CCC'],
        correctIndex: 1,
        hint: 'Notice ch is added to the FRONT of out on each step!',
        explanation: '"" -> "C" -> "AC" -> "TAC" (it reverses the string!).',
      },
      {
        id: 's7-q4',
        question: 'What does enumerate(["a", "b"], 1) yield?',
        options: ['(0, "a"), (1, "b")', '(1, "a"), (2, "b")', '("a", 1), ("b", 2)', '[1, 2]'],
        correctIndex: 1,
        hint: 'The second argument sets the starting index.',
        explanation: 'enumerate(items, 1) starts counting at 1: (1, "a") then (2, "b").',
      },
      {
        id: 's7-q5',
        question: 'What is the final value of total?',
        codeSnippet: 'total = 10\nfor n in [2, 3, 5]:\n    total -= n',
        options: ['10', '20', '0', '-10'],
        correctIndex: 2,
        hint: 'Start at 10 and subtract 2, then 3, then 5.',
        explanation: '10 - 2 = 8, 8 - 3 = 5, 5 - 5 = 0.',
      },
      {
        id: 's7-q6',
        question: 'Which loop visits every element of a list without needing indices?',
        options: ['for x in my_list:', 'for my_list in x:', 'loop my_list:', 'each x in my_list:'],
        correctIndex: 0,
        hint: 'Python uses for <item> in <collection>:.',
        explanation: 'for x in my_list: iterates directly over each item.',
      },
    ],
  },

  {
    id: 8,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'Helper Methods and Functions',
    subtitle: 'Modular program design, calling functions from functions, and tracing call order',
    estimatedMinutes: 10,
    learningGoals: [
      'Break a multi-part program into clean, single-purpose helper functions',
      'Call helper functions from inside a main() coordinator function',
      'Trace execution flow as Python jumps into and returns from functions',
    ],
    explanation: [
      {
        heading: 'Functions Calling Functions',
        body: 'Good programmers build small helpers (like print_header() and print_footer()) and combine them inside a top-level function like run_report().',
        tip: 'Always define a function BEFORE the line that calls it!',
      },
      {
        heading: 'Tracing Function Calls',
        body: 'When Python hits a function call, it pauses the current line, jumps into the function body, finishes every line inside, and jumps right back to the next line.',
      },
    ],
    reviewActivity: {
      fromSession: 7,
      prompt: 'Warm-Up (Session 7): Loop over [3, 6, 9] and print the running sum (18) at the end.',
      starterCode: 'nums = [3, 6, 9]\n# Sum with a for loop\n',
      expectedOutputContains: ['18'],
      hint: 'total = 0; for n in nums: total += n; print(total)',
    },
    tutorExample: {
      title: 'Structured Mission Briefing',
      description: 'Trace how run_briefing() jumps into line_bar() and status() in exact order.',
      code: `def line_bar():
    print("=" * 24)

def status():
    print("Shields: 100%")
    print("Fuel:    90%")

def run_briefing():
    line_bar()
    status()
    line_bar()

print("Starting...")
run_briefing()
print("All clear!")
`,
      talkingPoints: [
        'Trace the code! Ask the student to predict the exact order of lines before stepping.',
        'Ask what happens if run_briefing() is called BEFORE def line_bar().',
      ],
    },
    exercises: [
      {
        id: 's8-ex1',
        title: 'Box Frame Helpers',
        prompt: 'Define draw_border() printing "+--------+" and draw_middle() printing "| PYTHON |". Write draw_box() that calls them to draw a 3-line box, then call draw_box().',
        starterCode: '# Define draw_border, draw_middle, draw_box, then call draw_box()\n',
        hints: [
          'Inside draw_box(): call draw_border(), draw_middle(), draw_border().',
        ],
        check: {
          codeIncludes: ['def draw_border(', 'def draw_middle(', 'def draw_box('],
          outputIncludes: ['+--------+', '| PYTHON |'],
          minOutputLines: 3,
          description: 'Defines all 3 functions and draws the 3-line box.',
        },
      },
      {
        id: 's8-ex2',
        title: 'Looping Helper Calls',
        prompt: 'Define a helper lap_bell() that prints "Ding! Lap done." and call it 4 times using a for loop.',
        starterCode: '# Define lap_bell() and call it 4 times inside a for loop\n',
        hints: [
          'for _ in range(4): lap_bell()',
        ],
        check: {
          codeIncludes: ['def lap_bell(', 'for '],
          outputIncludes: ['Ding! Lap done.'],
          minOutputLines: 4,
          description: 'Calls lap_bell() 4 times using a loop.',
        },
      },
      {
        id: 's8-ex3',
        title: 'Challenge: Predict & Fix Order Bug',
        prompt: 'The starter code calls start_game() before load_assets() is defined, causing a NameError. Fix the order and add a finish_game() helper called at the end so it prints "Assets loaded", "Game on!", and "Victory!".',
        starterCode: 'def start_game():\n    load_assets()\n    print("Game on!")\n\nstart_game()\n\ndef load_assets():\n    print("Assets loaded")\n',
        hints: [
          'Move def load_assets(): ABOVE the call to start_game().',
          'Define finish_game() printing "Victory!" and call it after start_game().',
        ],
        check: {
          codeIncludes: ['def load_assets(', 'def finish_game('],
          outputIncludes: ['Assets loaded', 'Game on!', 'Victory!'],
          description: 'Fixes definition order and prints all 3 lines.',
        },
      },
    ],
    homework: {
      title: 'Modular Quiz Show Intro',
      prompt: 'Build 4 cooperating helper functions: show_title(), show_rules(), show_countdown() (using a loop 3..1), and start_show() which orchestrates all three. Call start_show() at the bottom.',
      starterCode: '# Modular Quiz Show Intro\n',
      checklist: [
        'Defines 4 cleanly named functions',
        'show_countdown() uses a loop',
        'start_show() calls all helpers in order',
      ],
    },
    quiz: [
      {
        id: 's8-q1',
        question: 'What happens if you call a function on line 1 before defining it on line 5?',
        options: ['Python finds it automatically', 'NameError', 'SyntaxError', 'It prints None'],
        correctIndex: 1,
        hint: 'Python reads top to bottom.',
        explanation: 'At line 1, the function has not been defined yet, so Python raises a NameError.',
      },
      {
        id: 's8-q2',
        question: 'What is the output order of this program?',
        codeSnippet: 'def b():\n    print("2")\ndef a():\n    print("1")\n    b()\n    print("3")\na()',
        options: ['2 1 3', '1 2 3', '1 3 2', '3 2 1'],
        correctIndex: 1,
        hint: 'Trace from a() at the bottom!',
        explanation: 'a() prints 1, calls b() which prints 2, then returns to a() and prints 3.',
      },
      {
        id: 's8-q3',
        question: 'What happens when you write my_func WITHOUT parentheses on its own line?',
        options: ['It calls the function', 'It does NOT run the function', 'It deletes the function', 'SyntaxError'],
        correctIndex: 1,
        hint: 'Parentheses () are what trigger execution.',
        explanation: 'Without (), Python just references the function object without calling it.',
      },
      {
        id: 's8-q4',
        question: 'Which statement best describes the DRY principle?',
        options: [
          'Do Repeat Yourself often',
          'Don\'t Repeat Yourself — reuse logic with functions and loops',
          'Delete Ready Yields',
          'Always use global variables',
        ],
        correctIndex: 1,
        hint: 'Functions eliminate copy-pasted blocks.',
        explanation: 'DRY stands for "Don\'t Repeat Yourself".',
      },
      {
        id: 's8-q5',
        question: 'Can a function call another function inside its body?',
        options: ['No', 'Yes, as long as the helper is defined before the call executes', 'Only once per program', 'Only inside loops'],
        correctIndex: 1,
        hint: 'Think of run_briefing() calling line_bar().',
        explanation: 'Helper functions routinely call other helper functions.',
      },
      {
        id: 's8-q6',
        question: 'Which function definition has a SyntaxError?',
        options: ['def greet():', 'def say_hi():', 'def 2fast():', 'def run_step_1():'],
        correctIndex: 2,
        hint: 'Function names follow the same naming rules as variables.',
        explanation: 'Identifiers cannot start with a digit, so def 2fast(): is a SyntaxError.',
      },
    ],
  },

  {
    id: 9,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'Parameters and Functions with Parameters',
    subtitle: 'Positional arguments, keyword arguments, defaults, and parameter order',
    estimatedMinutes: 10,
    learningGoals: [
      'Write functions accepting 2 or 3 parameters with sensible defaults',
      'Pass arguments both positionally and by keyword (e.g., role="Captain")',
      'Understand why default parameters must come AFTER required parameters',
    ],
    explanation: [
      {
        heading: 'Positional vs Keyword Arguments',
        body: 'When calling book_trip("Paris", days=5), "Paris" is matched by position and days=5 is matched by name (keyword argument), making calls super readable!',
        tip: 'Rule: In def f(a, b=10):, parameters WITH defaults must always come AFTER parameters without defaults.',
      },
    ],
    reviewActivity: {
      fromSession: 8,
      prompt: 'Warm-Up (Session 8): Define hello() printing "Ready!" and call it twice.',
      starterCode: '# Define and call hello() twice\n',
      expectedOutputContains: ['Ready!'],
      hint: 'def hello():\n    print("Ready!")\nhello()\nhello()',
    },
    tutorExample: {
      title: 'Flexible Quest Card Generator',
      description: 'Compare positional calls, default values, and keyword arguments.',
      code: `def quest_card(hero, reward=50, difficulty="Normal"):
    print(f"Hero: {hero} | Difficulty: {difficulty} | Reward: {reward} coins")

quest_card("Lina")
quest_card("Omar", 120)
quest_card("Zoe", difficulty="Hard", reward=200)
`,
      talkingPoints: [
        'Notice on the 3rd call, keyword arguments let us pass difficulty BEFORE reward!',
        'Ask what happens if we call quest_card() with zero arguments (TypeError for missing hero).',
      ],
    },
    exercises: [
      {
        id: 's9-ex1',
        title: 'Power Calculator Function',
        prompt: 'Write a function show_power(base, exp=2) that prints "<base> ^ <exp> = <result>". Call show_power(5) (uses default 2 -> 25) and show_power(2, 5) (-> 32).',
        starterCode: '# Define show_power(base, exp=2) and test both calls\n',
        hints: [
          'Use base ** exp inside the function.',
          'Call show_power(5) and show_power(2, 5).',
        ],
        check: {
          codeIncludes: ['def show_power(', 'exp=2'],
          outputIncludes: ['25', '32'],
          description: 'Uses default exp=2 and prints results 25 and 32.',
        },
      },
      {
        id: 's9-ex2',
        title: 'Repeat Message Helper',
        prompt: 'Define repeat_text(text, times=3) that uses a for loop to print text the requested number of times. Call it with ("Go!", 2) and ("Win!",) using default 3.',
        starterCode: '# Define repeat_text(text, times=3)\n',
        hints: [
          'for _ in range(times): print(text)',
        ],
        check: {
          codeIncludes: ['def repeat_text(', 'for '],
          outputIncludes: ['Go!', 'Win!'],
          minOutputLines: 5,
          description: 'Prints Go! twice and Win! 3 times (5 lines total).',
        },
      },
      {
        id: 's9-ex3',
        title: 'Challenge: Keyword Order Receipt',
        prompt: 'Write order_item(item, price, qty=1, tax_rate=0.1) that computes total = price * qty * (1 + tax_rate) and prints "<item>: <total>". Call it with keyword arguments: order_item(qty=2, item="Book", price=10) -> "Book: 22.0".',
        starterCode: '# Define order_item and call it with keyword arguments\n',
        hints: [
          'total = round(price * qty * (1 + tax_rate), 2)',
          'Call order_item(qty=2, item="Book", price=10).',
        ],
        check: {
          codeIncludes: ['def order_item(', 'qty=2'],
          outputIncludes: ['Book: 22.0'],
          description: 'Computes taxed total using keyword arguments and prints Book: 22.0.',
        },
      },
    ],
    homework: {
      title: 'Custom Scoreboard Formatter',
      prompt: 'Create format_match(team_a, score_a, team_b, score_b, sport="Soccer") that prints a neat 2-line match banner and the point difference using abs(score_a - score_b). Call it 3 times using positional, default, and keyword arguments.',
      starterCode: '# Custom Scoreboard Formatter\n',
      checklist: [
        'Accepts 4 required parameters + 1 default parameter',
        'Calculates point difference with abs()',
        'Demonstrates both positional and keyword calls',
      ],
    },
    quiz: [
      {
        id: 's9-q1',
        question: 'Which function header is INVALID in Python?',
        options: [
          'def f(a, b=1):',
          'def f(a=1, b=2):',
          'def f(a=1, b):',
          'def f(a, b, c=3):',
        ],
        correctIndex: 2,
        hint: 'Required parameters must come BEFORE default parameters.',
        explanation: 'def f(a=1, b): raises a SyntaxError because a non-default parameter follows a default parameter.',
      },
      {
        id: 's9-q2',
        question: 'What does this code print?',
        codeSnippet: 'def sub(a, b):\n    print(a - b)\n\nsub(b=3, a=10)',
        options: ['7', '-7', '13', 'TypeError'],
        correctIndex: 0,
        hint: 'Keyword arguments match by parameter name, not position!',
        explanation: 'a gets 10 and b gets 3, so 10 - 3 prints 7.',
      },
      {
        id: 's9-q3',
        question: 'What happens if you pass 3 arguments to def greet(name):?',
        options: ['Extra arguments are ignored', 'TypeError', 'NameError', 'It prints all 3'],
        correctIndex: 1,
        hint: 'Passing too many or too few arguments raises which error?',
        explanation: 'Python raises TypeError: greet() takes 1 positional argument but 3 were given.',
      },
      {
        id: 's9-q4',
        question: 'What does this code print?',
        codeSnippet: 'def tag(word, wrap="*"):\n    print(wrap + word + wrap)\n\ntag("OK", "#")',
        options: ['*OK*', '#OK#', '*#OK#*', 'OK'],
        correctIndex: 1,
        hint: '"#" overrides the default value "*".',
        explanation: 'Passing "#" sets wrap to "#", producing #OK#.',
      },
      {
        id: 's9-q5',
        question: 'Inside def add(x, y):, what are 4 and 9 called in add(4, 9)?',
        options: ['Parameters', 'Arguments', 'Keywords', 'Modules'],
        correctIndex: 1,
        hint: 'Parameters are in the def; values passed in the call are...',
        explanation: 'x and y are parameters; 4 and 9 are the arguments passed at call time.',
      },
      {
        id: 's9-q6',
        question: 'If you modify a parameter x = x + 1 inside a function, does an outside integer variable num change?',
        options: ['Yes, always', 'No, integers are immutable and x is a local variable', 'It causes an error', 'Only if x > 0'],
        correctIndex: 1,
        hint: 'Reassigning a local parameter does not affect the caller\'s integer.',
        explanation: 'Rebinding the local parameter x leaves the caller\'s variable untouched.',
      },
    ],
  },

  {
    id: 10,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'Comparison Operators',
    subtitle: 'Chained comparisons (10 <= x <= 20), string ordering, membership (in), and == vs =',
    estimatedMinutes: 10,
    learningGoals: [
      'Use all 6 comparison operators (==, !=, <, >, <=, >=) accurately',
      'Use Python\'s chained comparisons like 0 <= score <= 100',
      'Check membership with in / not in and understand string comparisons',
    ],
    explanation: [
      {
        heading: 'Chained Comparisons & Membership',
        body: 'Python lets you write math-style range checks: 10 <= age <= 15 is True when age is between 10 and 15 inclusive! You can also check membership with "a" in "cat" (True) or 5 not in [1, 2, 3] (True).',
        tip: 'String comparisons are case-sensitive: "Apple" == "apple" is False! Normalize with .lower() first.',
      },
    ],
    reviewActivity: {
      fromSession: 9,
      prompt: 'Warm-Up (Session 9): Write multiply(a, b=10) printing a * b and call multiply(7).',
      starterCode: '# Define multiply(a, b=10) and call multiply(7)\n',
      expectedOutputContains: ['70'],
      hint: 'def multiply(a, b=10): print(a * b); multiply(7)',
    },
    tutorExample: {
      title: 'Smart Range & Membership Lab',
      description: 'Test chained comparisons, case-insensitive checks, and list membership.',
      code: `age = 12
word = "Python"
banned = ["hack", "cheat"]

print("Teen/Tween (10..15):", 10 <= age <= 15)
print("Case-insensitive match:", word.lower() == "python")
print("Is 'py' in word?", "py" in word.lower())
print("Word allowed?", word.lower() not in banned)
`,
      talkingPoints: [
        'Ask why "py" in "Python" would be False without .lower().',
        'Discuss why 5 == 5.0 is True, but 5 == "5" is False.',
      ],
    },
    exercises: [
      {
        id: 's10-ex1',
        title: 'Chained Range Check',
        prompt: 'Given temp = 22, use a chained comparison 18 <= temp <= 26 to print True, and check temp < 0 or temp > 40 (or 30 <= temp <= 40) to print False.',
        starterCode: 'temp = 22\n# Print a True chained comparison and a False chained comparison\n',
        hints: [
          'print(18 <= temp <= 26)',
          'print(30 <= temp <= 40)',
        ],
        check: {
          codeIncludes: ['<='],
          outputIncludes: ['True', 'False'],
          minOutputLines: 2,
          description: 'Prints True and False using chained <= comparisons.',
        },
      },
      {
        id: 's10-ex2',
        title: 'Case-Insensitive Login Check',
        prompt: 'Compare saved = "CoachAlex" and typed = "coachalex" directly (False), then compare them case-insensitively with .lower() (True).',
        starterCode: 'saved = "CoachAlex"\ntyped = "coachalex"\n# Print exact comparison then case-insensitive comparison\n',
        hints: [
          'print(saved == typed)',
          'print(saved.lower() == typed.lower())',
        ],
        check: {
          codeIncludes: ['==', '.lower()'],
          outputIncludes: ['False', 'True'],
          description: 'Prints False for exact match and True for case-insensitive match.',
        },
      },
      {
        id: 's10-ex3',
        title: 'Challenge: Membership & Type Equality',
        prompt: 'Given items = ["map", "key", "torch"], print whether "key" is in items (True), whether "sword" is not in items (True), and whether 10 == "10" (False).',
        starterCode: 'items = ["map", "key", "torch"]\n# Print all three Boolean checks\n',
        hints: [
          'print("key" in items)',
          'print("sword" not in items)',
          'print(10 == "10")',
        ],
        check: {
          codeIncludes: [' in ', 'not in', '=='],
          outputIncludes: ['True', 'False'],
          minOutputLines: 3,
          description: 'Uses in, not in, and == to print True, True, False.',
        },
      },
    ],
    homework: {
      title: 'Access Eligibility Checker',
      prompt: 'Store age = 13, score = 88, name = "  Mia  ", and roster = ["mia", "leo", "zoe"]. Print 5 labeled Boolean checks: age between 10 and 16 (chained), score >= 85, cleaned lowercase name in roster, score != 100, and len(roster) == 3.',
      starterCode: '# Access Eligibility Checker\n',
      checklist: [
        'Uses chained comparison, in, >=, !=, and ==',
        'Normalizes name with .strip().lower()',
        'Prints 5 clear labeled True/False results',
      ],
    },
    quiz: [
      {
        id: 's10-q1',
        question: 'What does 5 == "5" evaluate to in Python?',
        options: ['True', 'False', 'TypeError', '5'],
        correctIndex: 1,
        hint: 'An integer and a string are different types.',
        explanation: '5 (int) and "5" (str) are not equal, so 5 == "5" is False.',
      },
      {
        id: 's10-q2',
        question: 'What does 5 == 5.0 evaluate to?',
        options: ['True', 'False', 'TypeError', '5.0'],
        correctIndex: 0,
        hint: 'Python compares numeric values across int and float.',
        explanation: '5 and 5.0 represent the same numeric value, so 5 == 5.0 is True.',
      },
      {
        id: 's10-q3',
        question: 'What is the result of 10 < 15 <= 15?',
        options: ['True', 'False', 'SyntaxError', '15'],
        correctIndex: 0,
        hint: 'Check both parts: 10 < 15 AND 15 <= 15.',
        explanation: 'Both 10 < 15 and 15 <= 15 are True, so the chained comparison is True.',
      },
      {
        id: 's10-q4',
        question: 'What does "cat" in "scatter" evaluate to?',
        options: ['True', 'False', 'IndexError', '1'],
        correctIndex: 0,
        hint: 'Look inside s-cat-ter!',
        explanation: '"cat" is a substring of "scatter", so in returns True.',
      },
      {
        id: 's10-q5',
        question: 'What does "Apple" == "apple" evaluate to?',
        options: ['True', 'False', 'None', 'SyntaxError'],
        correctIndex: 1,
        hint: 'Uppercase and lowercase letters have different character codes.',
        explanation: 'String equality is case-sensitive, so "Apple" == "apple" is False.',
      },
      {
        id: 's10-q6',
        question: 'What does 4 not in [1, 2, 3] evaluate to?',
        options: ['False', 'True', '4', 'SyntaxError'],
        correctIndex: 1,
        hint: 'Is 4 missing from the list?',
        explanation: 'Since 4 is not in [1, 2, 3], 4 not in [1, 2, 3] is True.',
      },
    ],
  },

  {
    id: 11,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'Conditional Expressions: if',
    subtitle: 'Guarding actions with if, nested if blocks, and combining loops with if',
    estimatedMinutes: 10,
    learningGoals: [
      'Write single and nested if blocks with clean 4-space and 8-space indentation',
      'Combine for loops with if statements to filter items in a list',
      'Predict which lines run when a condition is True vs False',
    ],
    explanation: [
      {
        heading: 'Combining for Loops with if',
        body: 'One of the most useful patterns in all of Python is putting an if inside a for loop! For example, looping over scores and counting only the ones >= 80.',
      },
      {
        heading: 'Nested if Statements',
        body: 'An if inside another if checks a second condition ONLY when the outer condition is already True. Indent the inner block by 8 spaces (2 tabs).',
        tip: 'Always double-check indentation: every level inside a colon adds 4 spaces.',
      },
    ],
    reviewActivity: {
      fromSession: 10,
      prompt: 'Warm-Up (Session 10): Print whether 75 is between 70 and 100 using a chained comparison.',
      starterCode: 'score = 75\n# Print chained comparison\n',
      expectedOutputContains: ['True'],
      hint: 'print(70 <= score <= 100)',
    },
    tutorExample: {
      title: 'High-Score Filter & VIP Gate',
      description: 'Trace how the if inside the for loop picks only scores >= 80!',
      code: `scores = [62, 85, 91, 74, 88]
high_count = 0

for s in scores:
    if s >= 80:
        high_count += 1
        print("High score found:", s)

print("Total high scores:", high_count)
`,
      talkingPoints: [
        'Trace the loop! Watch which turns enter the if block and which turns skip it.',
        'Ask what high_count would be if the cutoff changed to s > 85.',
      ],
    },
    exercises: [
      {
        id: 's11-ex1',
        title: 'Positive Number Filter',
        prompt: 'Loop through nums = [-5, 12, 0, 8, -3, 20] and use an if statement to print only the numbers strictly greater than 0, then print their count (3).',
        starterCode: 'nums = [-5, 12, 0, 8, -3, 20]\n# Print positive numbers and their count\n',
        hints: [
          'Start count = 0 before the loop.',
          'Inside for n in nums:, check if n > 0: print(n); count += 1',
        ],
        check: {
          codeIncludes: ['for ', 'if '],
          outputIncludes: ['12', '8', '20', '3'],
          description: 'Prints 12, 8, 20 and count 3.',
        },
      },
      {
        id: 's11-ex2',
        title: 'Nested Security Check',
        prompt: 'Given has_badge = True and pin = 4321, write a nested if: first check if has_badge:, and inside it check if pin == 4321: to print "Vault Opened!".',
        starterCode: 'has_badge = True\npin = 4321\n# Write nested if statements\n',
        hints: [
          'Indent the inner if by 4 spaces, and print("Vault Opened!") by 8 spaces.',
        ],
        check: {
          codeIncludes: ['if ', '=='],
          outputIncludes: ['Vault Opened!'],
          description: 'Uses nested if blocks to print "Vault Opened!".',
        },
      },
      {
        id: 's11-ex3',
        title: 'Challenge: Even Sum Accumulator',
        prompt: 'Loop through range(1, 11) and use an if statement (n % 2 == 0) to add ONLY even numbers into even_sum, then print "Even sum: 30".',
        starterCode: 'even_sum = 0\n# Sum only even numbers from 1 to 10\n',
        hints: [
          'for n in range(1, 11): if n % 2 == 0: even_sum += n',
        ],
        check: {
          codeIncludes: ['for ', 'if ', '%'],
          outputIncludes: ['Even sum: 30'],
          description: 'Sums even numbers 2+4+6+8+10 and prints "Even sum: 30".',
        },
      },
    ],
    homework: {
      title: 'Smart Inventory Alert System',
      prompt: 'Given stock = [15, 2, 0, 9, 4, 22] and names = ["Map", "Torch", "Rope", "Water", "Compass", "Snack"], loop with range(len(stock)) and use if statements to print "OUT OF STOCK: <item>" when stock is 0, and "LOW STOCK: <item>" when 1 <= stock <= 4.',
      starterCode: 'stock = [15, 2, 0, 9, 4, 22]\nnames = ["Map", "Torch", "Rope", "Water", "Compass", "Snack"]\n# Print stock alerts\n',
      checklist: [
        'Loops through all 6 items by index',
        'Flags Rope as OUT OF STOCK and Torch & Compass as LOW STOCK',
        'Uses clean indentation',
      ],
    },
    quiz: [
      {
        id: 's11-q1',
        question: 'What does this code print?',
        codeSnippet: 'x = 4\nif x > 10:\n    print("A")\n    print("B")\nprint("C")',
        options: ['A B C', 'B C', 'Only C', 'Nothing'],
        correctIndex: 2,
        hint: 'Both A and B are indented inside the False if.',
        explanation: '4 > 10 is False, so A and B are skipped. Only the unindented C prints.',
      },
      {
        id: 's11-q2',
        question: 'What is the output of this loop + if?',
        codeSnippet: 'c = 0\nfor n in [1, 2, 3, 4, 5]:\n    if n % 2 == 1:\n        c += 1\nprint(c)',
        options: ['2', '3', '5', '9'],
        correctIndex: 1,
        hint: 'n % 2 == 1 is True for odd numbers.',
        explanation: '1, 3, and 5 are odd, so c becomes 3.',
      },
      {
        id: 's11-q3',
        question: 'In a nested if, when does the inner if condition get checked?',
        options: [
          'Always',
          'Only when the outer if condition is True',
          'Only when the outer if condition is False',
          'Before the outer if',
        ],
        correctIndex: 1,
        hint: 'Python only enters the outer block if its condition is True.',
        explanation: 'If the outer if is False, Python skips the entire inner block.',
      },
      {
        id: 's11-q4',
        question: 'Which line causes a SyntaxError?',
        options: ['if score == 100:', 'if score >= 50:', 'if score = 100:', 'if score != 0:'],
        correctIndex: 2,
        hint: 'Single = is assignment, not comparison.',
        explanation: 'Using = instead of == inside an if header is a SyntaxError.',
      },
      {
        id: 's11-q5',
        question: 'What does this code print?',
        codeSnippet: 'total = 0\nfor x in [10, 5, 20]:\n    if x >= 10:\n        total += x\nprint(total)',
        options: ['35', '30', '20', '10'],
        correctIndex: 1,
        hint: 'Which numbers are >= 10?',
        explanation: '10 and 20 satisfy x >= 10, so total = 10 + 20 = 30.',
      },
      {
        id: 's11-q6',
        question: 'How many spaces should code inside a nested if (an if inside an if) usually be indented?',
        options: ['2 spaces', '4 spaces', '8 spaces', '0 spaces'],
        correctIndex: 2,
        hint: '4 spaces per nesting level.',
        explanation: 'Outer if body uses 4 spaces; inner if body uses 8 spaces.',
      },
    ],
  },

  {
    id: 12,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'Conditional Expressions: if / elif',
    subtitle: 'Multi-branch decision trees, ordering pitfalls, and grading scales',
    estimatedMinutes: 10,
    learningGoals: [
      'Build multi-branch if / elif chains with proper threshold ordering',
      'Spot and fix "unreachable elif" bugs caused by wrong condition order',
      'Combine for loops with if / elif to categorize a whole dataset',
    ],
    explanation: [
      {
        heading: 'Ordering Matters in if / elif!',
        body: 'Python checks conditions top-to-bottom and runs ONLY the first True branch. If you check score >= 60 BEFORE score >= 90, a score of 95 will match >= 60 first and NEVER reach >= 90!',
        tip: 'Always check the most specific or highest threshold FIRST.',
      },
    ],
    reviewActivity: {
      fromSession: 11,
      prompt: 'Warm-Up (Session 11): Loop over [5, 18, 22, 9] and print how many are >= 15 (2).',
      starterCode: 'vals = [5, 18, 22, 9]\n# Count how many are >= 15\n',
      expectedOutputContains: ['2'],
      hint: 'count = 0; for v in vals: if v >= 15: count += 1; print(count)',
    },
    tutorExample: {
      title: 'Batch Grade Classifier',
      description: 'Trace how each score in the list hits a different branch of if / elif!',
      code: `scores = [96, 82, 71, 55]

for s in scores:
    if s >= 90:
        grade = "A"
    elif s >= 80:
        grade = "B"
    elif s >= 70:
        grade = "C"
    elif s >= 0:
        grade = "Practice"
    print(f"Score {s} -> {grade}")
`,
      talkingPoints: [
        'Ask what breaks if we swap if s >= 90 and elif s >= 70.',
        'Trace all 4 turns of the loop so the student sees grade update each time.',
      ],
    },
    exercises: [
      {
        id: 's12-ex1',
        title: 'Fix the Broken Order Bug',
        prompt: 'The starter code prints "Bronze" for score = 95 because the branches are in the wrong order! Reorder the if/elif conditions so 95 prints "Gold".',
        starterCode: 'score = 95\nif score >= 50:\n    print("Bronze")\nelif score >= 75:\n    print("Silver")\nelif score >= 90:\n    print("Gold")\n',
        hints: [
          'Put >= 90 first, then >= 75, then >= 50.',
        ],
        check: {
          codeIncludes: ['if ', 'elif '],
          outputIncludes: ['Gold'],
          description: 'Reorders conditions so 95 prints "Gold".',
        },
      },
      {
        id: 's12-ex2',
        title: 'Shipping Fee Calculator',
        prompt: 'Loop over weights = [1, 4, 12] and use if / elif to print the shipping cost: <= 2 kg -> "$5", <= 10 kg -> "$12", > 10 kg -> "$25".',
        starterCode: 'weights = [1, 4, 12]\n# Loop and print $5, $12, $25 using if / elif\n',
        hints: [
          'if w <= 2: print("$5") elif w <= 10: print("$12") elif w > 10: print("$25")',
        ],
        check: {
          codeIncludes: ['for ', 'if ', 'elif '],
          outputIncludes: ['$5', '$12', '$25'],
          minOutputLines: 3,
          description: 'Classifies all 3 weights into $5, $12, and $25.',
        },
      },
      {
        id: 's12-ex3',
        title: 'Challenge: Classic FizzBuzz Preview',
        prompt: 'Loop n from 1 to 15 (range(1, 16)). If n % 15 == 0 print "FizzBuzz", elif n % 3 == 0 print "Fizz", elif n % 5 == 0 print "Buzz".',
        starterCode: '# Check % 15 FIRST, then % 3, then % 5!\n',
        hints: [
          'Why % 15 first? Because 15 is divisible by BOTH 3 and 5!',
          'for n in range(1, 16): if n % 15 == 0: print("FizzBuzz") ...',
        ],
        check: {
          codeIncludes: ['for ', 'if ', 'elif '],
          outputIncludes: ['Fizz', 'Buzz', 'FizzBuzz'],
          description: 'Prints Fizz, Buzz, and FizzBuzz in the right order.',
        },
      },
    ],
    homework: {
      title: 'Theme Park Ride Matcher',
      prompt: 'Loop over a list of 5 rider heights [95, 115, 130, 145, 165]. Use if / elif to assign each rider to: < 100 -> "Toddler Zone", < 125 -> "Junior Coaster", < 150 -> "Adventure Coaster", >= 150 -> "Mega Thrill". Count how many riders qualify for Mega Thrill!',
      starterCode: 'heights = [95, 115, 130, 145, 165]\n# Classify every rider and count Mega Thrill riders\n',
      checklist: [
        'Loops over all 5 heights with properly ordered if/elif',
        'Counts and prints how many riders qualify for Mega Thrill',
        'Clean output formatting',
      ],
    },
    quiz: [
      {
        id: 's12-q1',
        question: 'What does this code print when x = 92?',
        codeSnippet: 'if x >= 60:\n    print("Pass")\nelif x >= 90:\n    print("Honors")',
        options: ['Honors', 'Pass', 'Pass and Honors', 'Nothing'],
        correctIndex: 1,
        hint: 'Which condition is checked FIRST?',
        explanation: '92 >= 60 is True first, so Python prints "Pass" and skips the elif!',
      },
      {
        id: 's12-q2',
        question: 'What is the difference between using two separate `if` statements vs `if / elif`?',
        options: [
          'No difference',
          'Two separate ifs can BOTH run; if/elif runs AT MOST one branch',
          'elif always runs twice',
          'Separate ifs cannot use comparisons',
        ],
        correctIndex: 1,
        hint: 'Think about exclusivity.',
        explanation: 'Separate if statements are independent, whereas if/elif stops after the first True match.',
      },
      {
        id: 's12-q3',
        question: 'In FizzBuzz, why must `if n % 15 == 0:` come BEFORE `elif n % 3 == 0:`?',
        options: [
          'Because 15 is larger',
          'Because 15 is also divisible by 3, so checking % 3 first would print "Fizz" instead of "FizzBuzz"',
          'Python requires bigger numbers first',
          'It does not matter',
        ],
        correctIndex: 1,
        hint: 'What is 15 % 3?',
        explanation: 'Since 15 % 3 == 0 is True, checking % 3 first would catch 15 and skip FizzBuzz.',
      },
      {
        id: 's12-q4',
        question: 'How many elif branches can a single if statement have?',
        options: ['At most 1', 'At most 3', 'As many as you need', 'None'],
        correctIndex: 2,
        hint: 'Python does not limit the number of elifs.',
        explanation: 'You can chain as many elif clauses as your logic requires.',
      },
      {
        id: 's12-q5',
        question: 'What prints when n = 10?',
        codeSnippet: 'if n > 20:\n    print("A")\nelif n > 15:\n    print("B")',
        options: ['A', 'B', 'Nothing', 'Error'],
        correctIndex: 2,
        hint: 'Is 10 > 20 or 10 > 15?',
        explanation: 'Both conditions are False and there is no else, so nothing prints.',
      },
      {
        id: 's12-q6',
        question: 'Which keyword is a SyntaxError in Python?',
        options: ['if', 'elif', 'else if', 'else'],
        correctIndex: 2,
        hint: 'Python shortens two words into one 4-letter keyword.',
        explanation: 'Python uses elif, not "else if".',
      },
    ],
  },
];
