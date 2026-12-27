import { SessionContent } from '../types';

export const SESSIONS_PART_3: SessionContent[] = [
  {
    id: 13,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'Conditional Expressions: if / else and Boolean Logic',
    subtitle: 'Complete decision trees, truthy/falsy values, and ternary expressions',
    estimatedMinutes: 10,
    learningGoals: [
      'Build complete if / elif / else decision trees with guaranteed fallback paths',
      'Understand truthy vs falsy values in Python (empty string "", 0, empty list [])',
      'Use compact conditional expressions (x = "Yes" if ok else "No")',
    ],
    explanation: [
      {
        heading: 'Truthy & Falsy in Python',
        body: 'In Python, 0, "", [], and None are "falsy" (act like False in an if), while non-zero numbers and non-empty strings/lists are "truthy"! That lets you write if items: to check if a list is non-empty.',
      },
      {
        heading: 'Inline Conditional (Ternary)',
        body: 'For simple two-way assignments, Python allows: status = "Pass" if score >= 70 else "Retry".',
        tip: 'Use else: (never else condition:) as the final catch-all branch.',
      },
    ],
    reviewActivity: {
      fromSession: 12,
      prompt: 'Warm-Up (Session 12): Loop n from 1..6 and print "Fizz" if n % 3 == 0 else print n.',
      starterCode: '# Loop 1..6 with if / else\n',
      expectedOutputContains: ['1', 'Fizz', '5'],
      hint: 'for n in range(1, 7): if n % 3 == 0: print("Fizz") else: print(n)',
    },
    tutorExample: {
      title: 'Cart Checkout & Truthy Guard',
      description: 'See how if cart: checks whether the list has items before checking out.',
      code: `cart = ["Notebook", "Pen"]
member = True

if cart:
    shipping = 0 if member else 5
    print(f"Checking out {len(cart)} items. Shipping: \${shipping}")
else:
    print("Your cart is empty!")
`,
      talkingPoints: [
        'Empty cart to [] and run again to see the else branch fire.',
        'Flip member to False and watch the ternary expression pick 5.',
      ],
    },
    exercises: [
      {
        id: 's13-ex1',
        title: 'Even vs Odd Splitter',
        prompt: 'Loop over nums = [4, 7, 10, 13, 18]. Append even numbers to evens and odd numbers to odds using if / else, then print both lists.',
        starterCode: 'nums = [4, 7, 10, 13, 18]\nevens = []\nodds = []\n# Split nums into evens and odds\n',
        hints: [
          'if n % 2 == 0: evens.append(n) else: odds.append(n)',
        ],
        check: {
          codeIncludes: ['for ', 'if ', 'else:'],
          outputIncludes: ['[4, 10, 18]', '[7, 13]'],
          description: 'Splits nums into [4, 10, 18] and [7, 13].',
        },
      },
      {
        id: 's13-ex2',
        title: 'Truthy Empty-List Guard',
        prompt: 'Given scores = [], write an if / else that computes and prints the average if scores is non-empty, else prints "No scores yet" (avoiding ZeroDivisionError!).',
        starterCode: 'scores = []\n# Guard against empty list with if scores:\n',
        hints: [
          'if scores: print(sum(scores) / len(scores)) else: print("No scores yet")',
        ],
        check: {
          codeIncludes: ['if ', 'else:'],
          outputIncludes: ['No scores yet'],
          description: 'Safely handles empty list and prints "No scores yet".',
        },
      },
      {
        id: 's13-ex3',
        title: 'Challenge: Inline Ternary Tagger',
        prompt: 'Loop over temps = [12, 28, 19] and use a one-line ternary ("Warm" if t >= 20 else "Cool") to print "<t>: <label>" for each.',
        starterCode: 'temps = [12, 28, 19]\n# Use ternary inside a loop\n',
        hints: [
          'label = "Warm" if t >= 20 else "Cool"',
        ],
        check: {
          codeIncludes: ['if ', 'else '],
          outputIncludes: ['12: Cool', '28: Warm', '19: Cool'],
          description: 'Labels all 3 temperatures using a ternary expression.',
        },
      },
    ],
    homework: {
      title: 'Smart Password Validator',
      prompt: 'Check a password string: verify it is non-empty (truthy), has len >= 8, and is not all lowercase (password != password.lower()). Print clear pass/fail feedback for each rule using if/else.',
      starterCode: 'password = "Adventure26"\n# Check all 3 rules with if/else\n',
      checklist: [
        'Checks non-empty, length >= 8, and uppercase presence',
        'Uses if / else cleanly for each check',
        'Prints a final "Strong Password" or "Needs Improvement" verdict',
      ],
    },
    quiz: [
      {
        id: 's13-q1',
        question: 'Which of these values is FALSY in Python?',
        options: ['"False"', '[0]', '"" (empty string)', '-1'],
        correctIndex: 2,
        hint: 'Only empty containers, 0, False, and None are falsy.',
        explanation: '"" is empty so it is falsy. "False" (non-empty string), [0] (1-item list), and -1 (non-zero) are all truthy!',
      },
      {
        id: 's13-q2',
        question: 'What does this ternary expression evaluate to when n = 7?',
        codeSnippet: 'result = "Big" if n >= 10 else "Small"',
        options: ['"Big"', '"Small"', 'True', 'SyntaxError'],
        correctIndex: 1,
        hint: 'Is 7 >= 10 True or False?',
        explanation: '7 >= 10 is False, so the else value "Small" is chosen.',
      },
      {
        id: 's13-q3',
        question: 'What does this code print?',
        codeSnippet: 'items = []\nif items:\n    print("Has items")\nelse:\n    print("Empty")',
        options: ['Has items', 'Empty', '[]', 'Error'],
        correctIndex: 1,
        hint: 'An empty list [] is falsy.',
        explanation: 'Because items is empty, if items: is False and the else branch prints "Empty".',
      },
      {
        id: 's13-q4',
        question: 'In an if / elif / else block, how many branches are guaranteed to run?',
        options: ['Zero', 'Exactly one', 'At least two', 'All of them'],
        correctIndex: 1,
        hint: 'else catches everything if if/elif fail.',
        explanation: 'With an else clause present, exactly one branch always executes.',
      },
      {
        id: 's13-q5',
        question: 'Which line is a SyntaxError?',
        options: ['else:', 'elif x == 0:', 'else x == 0:', 'if not done:'],
        correctIndex: 2,
        hint: 'else cannot take a condition.',
        explanation: 'else: takes no condition—use elif x == 0: instead.',
      },
      {
        id: 's13-q6',
        question: 'What does bool("0") return in Python?',
        options: ['False', 'True', '0', 'ValueError'],
        correctIndex: 1,
        hint: '"0" is a non-empty string with 1 character!',
        explanation: 'Any non-empty string (even "0" or "False") is truthy, so bool("0") is True.',
      },
    ],
  },

  {
    id: 14,
    world: 'World 2: Logic Forest',
    worldColor: '#10b981',
    title: 'and, or, not, and While Loops',
    subtitle: 'Boolean operator precedence, break/continue, and loop invariants',
    estimatedMinutes: 10,
    sectionProjectBadge: 'World 2 Mini-Project',
    learningGoals: [
      'Combine complex conditions with and, or, not, and parentheses',
      'Control while loops cleanly using break and continue',
      'Trace while loops to verify they always terminate (no infinite loops!)',
    ],
    explanation: [
      {
        heading: 'Operator Precedence: not > and > or',
        body: 'Python evaluates not first, then and, then or. When mixing and and or, ALWAYS add parentheses so your intent is crystal clear: (is_vip or has_pass) and not is_banned.',
      },
      {
        heading: 'break and continue in Loops',
        body: 'break exits the loop immediately (great when you find what you searched for!). continue skips the rest of the current turn and jumps straight to the next iteration.',
        tip: 'In a while loop, always update your counter BEFORE continue so you never create an infinite loop!',
      },
    ],
    reviewActivity: {
      fromSession: 13,
      prompt: 'Warm-Up (Session 13): Print "Non-empty" if msg = "Hi" is truthy, else "Blank".',
      starterCode: 'msg = "Hi"\n# Check truthiness\n',
      expectedOutputContains: ['Non-empty'],
      hint: 'if msg: print("Non-empty") else: print("Blank")',
    },
    tutorExample: {
      title: 'Treasure Search with break & continue',
      description: 'Trace how continue skips traps and break stops as soon as "gold" is found!',
      code: `rooms = ["empty", "trap", "silver", "gold", "dragon"]
i = 0

while i < len(rooms):
    room = rooms[i]
    i += 1
    if room == "trap":
        print("Skipping trap!")
        continue
    print("Entered:", room)
    if room == "gold":
        print("Found the gold! Leaving early.")
        break
`,
      talkingPoints: [
        'Ask why "dragon" was never printed (break exited at "gold").',
        'Ask what would happen if i += 1 were placed AFTER continue (infinite loop!).',
      ],
    },
    exercises: [
      {
        id: 's14-ex1',
        title: 'Parentheses in Boolean Logic',
        prompt: 'A ride allows visitors if (age >= 10 or with_adult) and not is_closed. Set age = 8, with_adult = True, is_closed = False and print "Ride Open!" using that exact logic.',
        starterCode: 'age = 8\nwith_adult = True\nis_closed = False\n# Write the combined if condition with parentheses\n',
        hints: [
          'if (age >= 10 or with_adult) and not is_closed:',
        ],
        check: {
          codeIncludes: [' or ', ' and ', 'not '],
          outputIncludes: ['Ride Open!'],
          description: 'Uses or, and, and not with parentheses to print "Ride Open!".',
        },
      },
      {
        id: 's14-ex2',
        title: 'Double Until Over 100',
        prompt: 'Start with val = 3 and steps = 0. Use a while loop to double val (val *= 2) and add 1 to steps while val <= 100. Print "Value: 192, Steps: 6".',
        starterCode: 'val = 3\nsteps = 0\n# Double val until > 100\n',
        hints: [
          'while val <= 100: val *= 2; steps += 1',
          '3 -> 6 -> 12 -> 24 -> 48 -> 96 -> 192 (6 steps!).',
        ],
        check: {
          codeIncludes: ['while '],
          outputIncludes: ['192', '6'],
          description: 'Reaches 192 in 6 steps using a while loop.',
        },
      },
      {
        id: 's14-ex3',
        title: 'Challenge: Stop at Negative with break',
        prompt: 'Loop through nums = [10, 20, 5, -1, 50] with a while (or for) loop, summing positive numbers, and use break as soon as you hit a negative number so it prints "Sum: 35" (not 85!).',
        starterCode: 'nums = [10, 20, 5, -1, 50]\ntotal = 0\n# Sum until a negative number appears, then break\n',
        hints: [
          'Check if n < 0: break before adding to total.',
        ],
        check: {
          codeIncludes: ['break'],
          outputIncludes: ['Sum: 35'],
          description: 'Stops at -1 with break and prints "Sum: 35".',
        },
      },
    ],
    homework: {
      title: 'World 2 Mini-Project: Dungeon Quest Simulator',
      prompt: 'Combine World 2 skills (functions, if/elif/else, and/or/not, while loop, break/continue)! Simulate a hero (hp=30, coins=0) moving through events = ["coin", "trap", "potion", "boss", "coin"] using a while loop. Coins +10, trap -10 hp, potion +15 hp, boss requires hp >= 25 to win (+50 coins) else defeat (break!). Print step logs and final stats.',
      starterCode: '# World 2 Mini-Project: Dungeon Quest Simulator\nhp = 30\ncoins = 0\nevents = ["coin", "trap", "potion", "boss", "coin"]\n# Simulate the quest with a while loop\n',
      checklist: [
        'Uses while loop, if/elif/else, and break',
        'Updates hp and coins accurately across events',
        'Prints step-by-step log and final verdict',
      ],
      isSectionProject: true,
    },
    quiz: [
      {
        id: 's14-q1',
        question: 'What does `True or False and False` evaluate to in Python?',
        options: ['False', 'True', 'None', 'SyntaxError'],
        correctIndex: 1,
        hint: 'and has HIGHER precedence than or!',
        explanation: 'False and False is evaluated first (False), then True or False = True.',
      },
      {
        id: 's14-q2',
        question: 'What does `break` do inside a loop?',
        options: [
          'Skips only the current iteration',
          'Immediately exits the loop completely',
          'Restarts the loop from 0',
          'Crashes the program',
        ],
        correctIndex: 1,
        hint: 'break "breaks out" of the loop.',
        explanation: 'break terminates the innermost loop immediately.',
      },
      {
        id: 's14-q3',
        question: 'What does `continue` do inside a loop?',
        options: [
          'Stops the loop forever',
          'Skips the rest of the current turn and jumps to the next iteration',
          'Exits the entire program',
          'Doubles the loop counter',
        ],
        correctIndex: 1,
        hint: 'It continues directly to the next turn.',
        explanation: 'continue skips remaining lines in the current iteration and re-checks the loop condition.',
      },
      {
        id: 's14-q4',
        question: 'How many times does this while loop run?',
        codeSnippet: 'x = 1\nwhile x < 10:\n    x *= 3',
        options: ['2', '3', '4', 'Infinite'],
        correctIndex: 1,
        hint: 'Track x: 1 -> 3 -> 9 -> 27.',
        explanation: 'x=1 (runs -> 3), x=3 (runs -> 9), x=9 (runs -> 27), then 27 < 10 is False -> 3 runs.',
      },
      {
        id: 's14-q5',
        question: 'What is the result of `not (True and False)`?',
        options: ['False', 'True', 'None', 'Error'],
        correctIndex: 1,
        hint: 'Evaluate inside the parentheses first.',
        explanation: 'True and False is False, and not False is True.',
      },
      {
        id: 's14-q6',
        question: 'Why can putting `continue` BEFORE `i += 1` in a while loop be dangerous?',
        options: [
          'It causes a SyntaxError',
          'i never increments, creating an infinite loop',
          'Python deletes i',
          'It skips 2 items at once',
        ],
        correctIndex: 1,
        hint: 'If i += 1 is skipped, does the while condition ever change?',
        explanation: 'Skipping the counter update keeps i stuck at the same value forever.',
      },
    ],
  },

  {
    id: 15,
    world: 'World 3: Data Peaks',
    worldColor: '#8b5cf6',
    title: 'Sets and Dictionaries',
    subtitle: 'Set operations (union/intersection), frequency counting with dicts, and nested dicts',
    estimatedMinutes: 10,
    learningGoals: [
      'Use set operations: union (|), intersection (&), and difference (-)',
      'Build a frequency counter dictionary using .get(key, 0) + 1',
      'Read and update nested dictionaries cleanly',
    ],
    explanation: [
      {
        heading: 'Set Math: Union, Intersection, Difference',
        body: 'Sets support super-fast comparisons: a & b finds items in BOTH sets, a | b combines all unique items, and a - b finds items only in a!',
      },
      {
        heading: 'The Frequency Counter Pattern',
        body: 'Counting words or votes is a classic Python skill: counts[item] = counts.get(item, 0) + 1. Using .get(item, 0) safely starts at 0 the first time a key is seen!',
        tip: 'Use {} for an empty dictionary, and set() (NOT {}) for an empty set!',
      },
    ],
    reviewActivity: {
      fromSession: 14,
      prompt: 'Warm-Up (Session 14): Use a while loop to print 2, 4, 8, 16 (doubling while <= 16).',
      starterCode: 'n = 2\n# Double while <= 16\n',
      expectedOutputContains: ['2', '8', '16'],
      hint: 'while n <= 16: print(n); n *= 2',
    },
    tutorExample: {
      title: 'Word Counter & Common Skills Finder',
      description: 'See set intersection (&) and dictionary frequency counting in action.',
      code: `alex_skills = {"loops", "lists", "sql"}
maya_skills = {"lists", "classes", "sql"}
print("Shared skills:", alex_skills & maya_skills)
print("Only Alex:", alex_skills - maya_skills)

votes = ["apple", "banana", "apple", "cherry", "apple", "banana"]
counts = {}
for v in votes:
    counts[v] = counts.get(v, 0) + 1

print("Vote tally:", counts)
`,
      talkingPoints: [
        'Trace counts[v] = counts.get(v, 0) + 1 step by step!',
        'Ask what type {} creates (dict, NOT set!).',
      ],
    },
    exercises: [
      {
        id: 's15-ex1',
        title: 'Common Friends with Set Intersection',
        prompt: 'Given group_a = {"Maya", "Leo", "Zoe"} and group_b = {"Zoe", "Omar", "Leo"}, print the common members using & and the combined unique members count using len(group_a | group_b) (4).',
        starterCode: 'group_a = {"Maya", "Leo", "Zoe"}\ngroup_b = {"Zoe", "Omar", "Leo"}\n# Print intersection and len of union\n',
        hints: [
          'print(group_a & group_b)',
          'print(len(group_a | group_b))',
        ],
        check: {
          codeIncludes: ['&', '|'],
          outputIncludes: ['4'],
          description: 'Uses & and | to print shared friends and union count 4.',
        },
      },
      {
        id: 's15-ex2',
        title: 'Letter Frequency Counter',
        prompt: 'Count how many times each letter appears in word = "banana" using a dictionary and .get(), then print counts["a"] (3) and counts["n"] (2).',
        starterCode: 'word = "banana"\ncounts = {}\n# Count each letter with counts.get(ch, 0) + 1\n',
        hints: [
          'for ch in word: counts[ch] = counts.get(ch, 0) + 1',
        ],
        check: {
          codeIncludes: ['.get('],
          outputIncludes: ['3', '2'],
          description: 'Counts letters in "banana" and prints 3 and 2.',
        },
      },
      {
        id: 's15-ex3',
        title: 'Challenge: Nested Inventory Value',
        prompt: 'Given shop = {"torch": {"price": 8, "qty": 3}, "map": {"price": 5, "qty": 4}}, loop over shop.items() to compute and print the total value of all stock (8*3 + 5*4 = 44).',
        starterCode: 'shop = {"torch": {"price": 8, "qty": 3}, "map": {"price": 5, "qty": 4}}\n# Calculate total stock value (44)\n',
        hints: [
          'for name, info in shop.items(): total += info["price"] * info["qty"]',
        ],
        check: {
          codeIncludes: ['.items()'],
          outputIncludes: ['44'],
          description: 'Loops over the nested dictionary and prints 44.',
        },
      },
    ],
    homework: {
      title: 'Classroom Attendance & Quiz Tracker',
      prompt: 'Store a dictionary of 4 students mapped to their list of 3 quiz scores (e.g., {"Maya": [85, 90, 95], ...}). Loop over .items() to compute each student\'s average, and find the highest average student!',
      starterCode: '# Classroom Attendance & Quiz Tracker\n',
      checklist: [
        'Dictionary maps student names to lists of scores',
        'Loops over .items() to compute averages',
        'Identifies and prints the top student',
      ],
    },
    quiz: [
      {
        id: 's15-q1',
        question: 'What type does `x = {}` create in Python?',
        options: ['set', 'dict', 'list', 'tuple'],
        correctIndex: 1,
        hint: 'To make an empty set, you must write set().',
        explanation: '{} always creates an empty dictionary (dict).',
      },
      {
        id: 's15-q2',
        question: 'What does `{1, 2, 3} & {2, 3, 4}` return?',
        options: ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1}'],
        correctIndex: 1,
        hint: '& is set intersection (elements in BOTH).',
        explanation: 'Only 2 and 3 appear in both sets.',
      },
      {
        id: 's15-q3',
        question: 'What does `d = {"a": 1}; print(d.get("b", 99))` output?',
        options: ['KeyError', 'None', '99', '1'],
        correctIndex: 2,
        hint: 'The second argument to .get() is the fallback default.',
        explanation: 'Since "b" is not in d, .get("b", 99) returns the default value 99.',
      },
      {
        id: 's15-q4',
        question: 'What does `{1, 2, 3} - {2, 4}` return?',
        options: ['{1, 3}', '{4}', '{2}', '{1, 2, 3, 4}'],
        correctIndex: 0,
        hint: 'Set difference removes items of the right set from the left set.',
        explanation: 'Removing 2 from {1, 2, 3} leaves {1, 3}.',
      },
      {
        id: 's15-q5',
        question: 'What happens if you assign the same key twice in a dictionary: `d = {"a": 1, "a": 5}`?',
        options: ['KeyError', 'd["a"] becomes 5 (last value wins)', 'd["a"] becomes [1, 5]', 'd["a"] stays 1'],
        correctIndex: 1,
        hint: 'Dictionary keys must be unique.',
        explanation: 'The newer value overwrites the older one, so d["a"] is 5.',
      },
      {
        id: 's15-q6',
        question: 'Which method returns pairs of (key, value) for looping over a dictionary?',
        options: ['.pairs()', '.items()', '.entries()', '.both()'],
        correctIndex: 1,
        hint: 'Think of for k, v in d.____():',
        explanation: 'd.items() yields (key, value) tuples.',
      },
    ],
  },

  {
    id: 16,
    world: 'World 3: Data Peaks',
    worldColor: '#8b5cf6',
    title: 'Return Values',
    subtitle: 'Returning single & multiple values (tuples), early returns, and composing functions',
    estimatedMinutes: 10,
    learningGoals: [
      'Return values and compose functions like f(g(x))',
      'Use early return statements to handle edge cases cleanly',
      'Return multiple values at once and unpack them: low, high = get_bounds(nums)',
    ],
    explanation: [
      {
        heading: 'Early Returns & Returning Multiple Values',
        body: 'A function can return early when an edge case happens (like if not nums: return 0). Python also lets you return multiple values separated by commas: return min(nums), max(nums), then unpack with lo, hi = get_bounds(data)!',
        tip: 'Never confuse print(x) with return x—if a function only prints, calling result = fn() stores None!',
      },
    ],
    reviewActivity: {
      fromSession: 15,
      prompt: 'Warm-Up (Session 15): Count occurrences of items in ["x", "y", "x"] into a dict and print counts["x"] (2).',
      starterCode: 'items = ["x", "y", "x"]\ncounts = {}\n# Count using .get()\n',
      expectedOutputContains: ['2'],
      hint: 'for it in items: counts[it] = counts.get(it, 0) + 1; print(counts["x"])',
    },
    tutorExample: {
      title: 'Safe Divider & Multi-Return Stats',
      description: 'Trace early return and tuple unpacking!',
      code: `def safe_divide(a, b):
    if b == 0:
        return None
    return a / b

def min_max(nums):
    return min(nums), max(nums)

print("10 / 2 =", safe_divide(10, 2))
print("10 / 0 =", safe_divide(10, 0))

low, high = min_max([14, 5, 29, 8])
print(f"Range: {low} to {high} (spread = {high - low})")
`,
      talkingPoints: [
        'Trace safe_divide(10, 0) to see how return None exits BEFORE a / b runs!',
        'Show how low, high = min_max(...) unpacks two returned values cleanly.',
      ],
    },
    exercises: [
      {
        id: 's16-ex1',
        title: 'Multi-Return Min & Max',
        prompt: 'Write a function stats(nums) that returns BOTH sum(nums) and sum(nums) / len(nums). Unpack total, avg = stats([10, 20, 30, 40]) and print "Total: 100, Avg: 25.0".',
        starterCode: 'def stats(nums):\n    # Return total and average\n    pass\n\ntotal, avg = stats([10, 20, 30, 40])\nprint(f"Total: {total}, Avg: {avg}")\n',
        hints: [
          'total = sum(nums); return total, total / len(nums)',
        ],
        check: {
          codeIncludes: ['def stats(', 'return '],
          outputIncludes: ['Total: 100, Avg: 25.0'],
          description: 'Returns and unpacks both 100 and 25.0.',
        },
      },
      {
        id: 's16-ex2',
        title: 'Composing Two Functions',
        prompt: 'Write add_tax(price) returning price * 1.1 and apply_discount(price) returning price - 5. Compute and print add_tax(apply_discount(55)) (55.0).',
        starterCode: '# Define add_tax and apply_discount, then compose them\n',
        hints: [
          'apply_discount(55) returns 50; add_tax(50) returns 55.0.',
        ],
        check: {
          codeIncludes: ['def add_tax(', 'def apply_discount(', 'return '],
          outputIncludes: ['55.0'],
          description: 'Composes both returning functions to print 55.0.',
        },
      },
      {
        id: 's16-ex3',
        title: 'Challenge: Early-Return Palindrome Checker',
        prompt: 'Write is_palindrome(word) that cleans word with .strip().lower() and returns True if it equals its reverse [::-1], else False. Print is_palindrome("Racecar") and is_palindrome("Python").',
        starterCode: 'def is_palindrome(word):\n    # Return True if palindrome, else False\n    pass\n\nprint(is_palindrome("Racecar"))\nprint(is_palindrome("Python"))\n',
        hints: [
          'clean = word.strip().lower(); return clean == clean[::-1]',
        ],
        check: {
          codeIncludes: ['def is_palindrome(', 'return '],
          outputIncludes: ['True', 'False'],
          description: 'Returns True for "Racecar" and False for "Python".',
        },
      },
    ],
    homework: {
      title: 'Smart Currency & Tip Converter',
      prompt: 'Write split_bill(total, people, tip_pct=0.15) that returns TWO values: (grand_total, per_person) rounded to 2 decimals, with an early return (0, 0) if people <= 0. Test with (80, 4) and (100, 0).',
      starterCode: '# Smart Currency & Tip Converter\n',
      checklist: [
        'Handles people <= 0 with an early return',
        'Returns two values and unpacks them at the call site',
        'Tested on valid and zero-people cases',
      ],
    },
    quiz: [
      {
        id: 's16-q1',
        question: 'What does this code print?',
        codeSnippet: 'def double(x):\n    print(x * 2)\n\nres = double(5)\nprint(res)',
        options: ['10 then 10', '10 then None', 'Only 10', 'Only None'],
        correctIndex: 1,
        hint: 'double() prints 10, but does it have a return statement?',
        explanation: 'double(5) prints 10 and returns None, so res is None.',
      },
      {
        id: 's16-q2',
        question: 'What does this code print?',
        codeSnippet: 'def check(n):\n    if n < 0:\n        return "Neg"\n    return "Non-neg"\n\nprint(check(-3))',
        options: ['Neg', 'Non-neg', 'Both', 'None'],
        correctIndex: 0,
        hint: 'return exits the function immediately.',
        explanation: '-3 < 0 is True, so it returns "Neg" immediately and never reaches the second return.',
      },
      {
        id: 's16-q3',
        question: 'When a function runs `return 3, 7`, what Python type is returned?',
        options: ['list', 'tuple', 'dict', 'int'],
        correctIndex: 1,
        hint: 'Comma-separated return values are packed into an immutable sequence.',
        explanation: 'Python packs multiple return values into a tuple (3, 7).',
      },
      {
        id: 's16-q4',
        question: 'What is `f(g(3))` if `g(x)` returns `x + 2` and `f(x)` returns `x * 4`?',
        options: ['14', '20', '12', '24'],
        correctIndex: 1,
        hint: 'Evaluate the inner call g(3) first!',
        explanation: 'g(3) returns 5, then f(5) returns 5 * 4 = 20.',
      },
      {
        id: 's16-q5',
        question: 'What happens to a print("Hello") written INSIDE a function right AFTER `return 42`?',
        options: ['It prints Hello', 'It is unreachable and never runs', 'It raises a SyntaxError', 'It prints 42'],
        correctIndex: 1,
        hint: 'Execution leaves the function on the return line.',
        explanation: 'Code directly after an executed return is never reached.',
      },
      {
        id: 's16-q6',
        question: 'What is the output of `a, b = (10, 20); print(b - a)`?',
        options: ['-10', '10', '30', 'TypeError'],
        correctIndex: 1,
        hint: 'a gets 10 and b gets 20.',
        explanation: 'Tuple unpacking assigns a=10, b=20, so b - a = 10.',
      },
    ],
  },

  {
    id: 17,
    world: 'World 3: Data Peaks',
    worldColor: '#8b5cf6',
    title: 'Functions with Parameters: Practice and Review',
    subtitle: 'Scope (local vs global), list comprehensions, and multi-function pipelines',
    estimatedMinutes: 10,
    learningGoals: [
      'Understand local vs global variable scope cleanly',
      'Pass lists and dicts through multi-step function pipelines',
      'Write concise list comprehensions like [x * 2 for x in nums if x > 0]',
    ],
    explanation: [
      {
        heading: 'Local vs Global Scope',
        body: 'Variables created inside a function are LOCAL—they disappear when the function finishes. Pass data IN through parameters and send answers OUT through return rather than relying on globals!',
      },
      {
        heading: 'Bonus Tool: List Comprehensions',
        body: 'A list comprehension builds a filtered/transformed list in one readable line: evens = [n for n in nums if n % 2 == 0].',
      },
    ],
    reviewActivity: {
      fromSession: 16,
      prompt: 'Warm-Up (Session 16): Write is_even(n) returning True/False and print is_even(14) and is_even(9).',
      starterCode: '# Define is_even(n) using return\n',
      expectedOutputContains: ['True', 'False'],
      hint: 'def is_even(n): return n % 2 == 0',
    },
    tutorExample: {
      title: 'Score Pipeline with Helper Functions',
      description: 'See how clean_scores() feeds into summarize() with zero global variables.',
      code: `def clean_scores(raw_list):
    return [s for s in raw_list if 0 <= s <= 100]

def grade_summary(scores):
    valid = clean_scores(scores)
    avg = sum(valid) / len(valid)
    passed = [s for s in valid if s >= 70]
    return {"valid_count": len(valid), "avg": round(avg, 1), "passed": len(passed)}

data = [85, -5, 92, 110, 64, 78]
print(grade_summary(data))
`,
      talkingPoints: [
        'Point out how -5 and 110 were filtered out before computing the average!',
        'Ask what happens if we try to print(valid) outside grade_summary() (NameError — local scope!).',
      ],
    },
    exercises: [
      {
        id: 's17-ex1',
        title: 'Second Largest Finder',
        prompt: 'Write second_largest(nums) that removes duplicates (using set), sorts descending, and returns index 1. Print second_largest([10, 40, 40, 25, 30]) -> 30.',
        starterCode: 'def second_largest(nums):\n    # Deduplicate, sort descending, return index 1\n    pass\n\nprint(second_largest([10, 40, 40, 25, 30]))\n',
        hints: [
          'unique = sorted(set(nums), reverse=True)',
          'return unique[1]',
        ],
        check: {
          codeIncludes: ['def second_largest(', 'return '],
          outputIncludes: ['30'],
          description: 'Handles duplicate max values and returns 30.',
        },
      },
      {
        id: 's17-ex2',
        title: 'Word Length Dictionary Builder',
        prompt: 'Write word_lengths(words) that takes a list of strings and returns a dict mapping each word to its length. Print word_lengths(["hi", "python", "code"]).',
        starterCode: 'def word_lengths(words):\n    # Return dict mapping word -> len(word)\n    pass\n\nprint(word_lengths(["hi", "python", "code"]))\n',
        hints: [
          'out = {}; for w in words: out[w] = len(w); return out',
        ],
        check: {
          codeIncludes: ['def word_lengths(', 'return '],
          outputIncludes: ["'hi': 2", "'python': 6", "'code': 4"],
          description: 'Returns {"hi": 2, "python": 6, "code": 4}.',
        },
      },
      {
        id: 's17-ex3',
        title: 'Challenge: List Comprehension Filter',
        prompt: 'Write square_evens(nums) using a list comprehension to return the squares of ONLY even numbers in nums. Print square_evens([1, 2, 3, 4, 5, 6]) -> [4, 16, 36].',
        starterCode: 'def square_evens(nums):\n    # Use a list comprehension\n    pass\n\nprint(square_evens([1, 2, 3, 4, 5, 6]))\n',
        hints: [
          'return [n ** 2 for n in nums if n % 2 == 0]',
        ],
        check: {
          codeIncludes: ['def square_evens(', 'for ', 'if ', 'return '],
          outputIncludes: ['[4, 16, 36]'],
          description: 'Returns [4, 16, 36] using a filtered comprehension.',
        },
      },
    ],
    homework: {
      title: 'Mini Analytics Pipeline',
      prompt: 'Write 3 cooperating functions: parse_nums(csv_text) turning "10, 25, 40, 15, 30" into a list of ints, above_average(nums) returning only numbers greater than the average, and report(csv_text) printing count, average, and above-average values.',
      starterCode: '# Mini Analytics Pipeline\n',
      checklist: [
        '3 cleanly separated functions using parameters and return values',
        'Parses CSV string with .split(",") and int()',
        'Prints accurate average and above-average values',
      ],
    },
    quiz: [
      {
        id: 's17-q1',
        question: 'What happens when you run this code?',
        codeSnippet: 'def f():\n    secret = 42\nf()\nprint(secret)',
        options: ['Prints 42', 'Prints None', 'Raises NameError', 'Prints 0'],
        correctIndex: 2,
        hint: 'secret was created inside f().',
        explanation: 'secret is local to f() and does not exist outside it, causing a NameError.',
      },
      {
        id: 's17-q2',
        question: 'What does `[x * 2 for x in [1, 2, 3] if x > 1]` evaluate to?',
        options: ['[2, 4, 6]', '[4, 6]', '[2, 3]', '[1, 4, 6]'],
        correctIndex: 1,
        hint: 'Only 2 and 3 pass if x > 1, then each is doubled.',
        explanation: '2*2=4 and 3*2=6 -> [4, 6].',
      },
      {
        id: 's17-q3',
        question: 'If you pass a list `my_list` to a function and call `my_list.append(9)` inside it, what happens to the original list?',
        options: [
          'Nothing changes outside',
          'The original list IS modified because lists are mutable',
          'TypeError',
          'The list is deleted',
        ],
        correctIndex: 1,
        hint: 'Unlike integers and strings, lists can be mutated in place.',
        explanation: 'Mutating a list parameter modifies the same list object passed by the caller.',
      },
      {
        id: 's17-q4',
        question: 'What does `sorted({3, 1, 2}, reverse=True)` return?',
        options: ['{3, 2, 1}', '[3, 2, 1]', '[1, 2, 3]', 'TypeError'],
        correctIndex: 1,
        hint: 'sorted() always returns a new list.',
        explanation: 'sorted() returns a sorted list: [3, 2, 1].',
      },
      {
        id: 's17-q5',
        question: 'Why is passing parameters better than modifying global variables everywhere?',
        options: [
          'Parameters make functions reusable, predictable, and easier to test',
          'Global variables are forbidden in Python',
          'Parameters make code run slower',
          'There is no difference',
        ],
        correctIndex: 0,
        hint: 'Think about debugging and reusing functions.',
        explanation: 'Explicit parameters and return values prevent hidden side effects.',
      },
      {
        id: 's17-q6',
        question: 'What does this code print?',
        codeSnippet: 'x = 5\ndef change():\n    x = 99\nchange()\nprint(x)',
        options: ['99', '5', 'None', 'Error'],
        correctIndex: 1,
        hint: 'x = 99 creates a brand-new LOCAL variable inside change().',
        explanation: 'The outer global x remains 5 because change() only assigned a local x.',
      },
    ],
  },

  {
    id: 18,
    world: 'World 3: Data Peaks',
    worldColor: '#8b5cf6',
    title: 'Events',
    subtitle: 'Event dispatchers, multiple listeners per event, event payloads, and unknown event guards',
    estimatedMinutes: 10,
    learningGoals: [
      'Register multiple callback listeners for a single event name',
      'Pass event payload data (like amounts or coordinates) to callbacks',
      'Build a reusable dispatch(event_name, data) function that handles unknown events safely',
    ],
    explanation: [
      {
        heading: 'Multiple Listeners & Safe Dispatching',
        body: 'In real apps, ONE event (like "level_up") might trigger TWO handlers: play_sound() AND award_bonus()! Store a list of callbacks per event: listeners["level_up"] = [play_sound, award_bonus].',
        tip: 'Always check listeners.get(event_name, []) so an unrecognized event never crashes with KeyError!',
      },
    ],
    reviewActivity: {
      fromSession: 17,
      prompt: 'Warm-Up (Session 17): Use a list comprehension to return numbers > 5 from [2, 8, 4, 10] and print [8, 10].',
      starterCode: 'nums = [2, 8, 4, 10]\n# Print [8, 10]\n',
      expectedOutputContains: ['[8, 10]'],
      hint: 'print([n for n in nums if n > 5])',
    },
    tutorExample: {
      title: 'Multi-Listener Game Event Bus',
      description: 'Watch one event trigger multiple handlers and pass payload data!',
      code: `player = {"xp": 0, "alerts": 0}

def add_xp(amount):
    player["xp"] += amount
    print(f"+{amount} XP (Total: {player['xp']})")

def log_alert(amount):
    player["alerts"] += 1
    print(f"[Alert #{player['alerts']}] Earned {amount}!")

bus = {"quest_done": [add_xp, log_alert]}

def emit(event_name, payload):
    for handler in bus.get(event_name, []):
        handler(payload)

emit("quest_done", 50)
emit("unknown_event", 10)  # safely ignored!
`,
      talkingPoints: [
        'Trace emit("quest_done", 50) to see BOTH add_xp and log_alert run.',
        'Ask why emit("unknown_event", 10) did not crash (bus.get(..., [])).',
      ],
    },
    exercises: [
      {
        id: 's18-ex1',
        title: 'Safe Command Dispatcher',
        prompt: 'Create handlers {"heal": on_heal, "hit": on_hit} where each takes an amount and updates hp (start hp=50). Write dispatch(cmd, amt) that safely prints "Unknown" if cmd is missing. Run "hit" 15, "heal" 10, "fly" 5, and print hp (45).',
        starterCode: 'state = {"hp": 50}\n# Define on_heal, on_hit, handlers, and dispatch(cmd, amt)\n',
        hints: [
          'if cmd in handlers: handlers[cmd](amt) else: print("Unknown")',
        ],
        check: {
          codeIncludes: ['def dispatch('],
          outputIncludes: ['Unknown', '45'],
          description: 'Updates hp to 45 and safely prints "Unknown" for "fly".',
        },
      },
      {
        id: 's18-ex2',
        title: 'Two Listeners on One Event',
        prompt: 'Register TWO functions (notify_user and save_log) in a list under listeners["order"] and loop to call both with "Pizza" so console prints both "User: Pizza" and "Log: Pizza".',
        starterCode: '# Define notify_user(item), save_log(item), and trigger both from listeners["order"]\n',
        hints: [
          'listeners = {"order": [notify_user, save_log]}',
          'for fn in listeners["order"]: fn("Pizza")',
        ],
        check: {
          codeIncludes: ['def notify_user(', 'def save_log('],
          outputIncludes: ['User: Pizza', 'Log: Pizza'],
          description: 'Triggers both listeners for the "order" event.',
        },
      },
      {
        id: 's18-ex3',
        title: 'Challenge: Event Timeline Processor',
        prompt: 'Process a list of (event, value) tuples: [("add", 10), ("mul", 3), ("sub", 5)] starting from score = 0 using a handler dict that returns the new score, and print "Final: 25".',
        starterCode: 'timeline = [("add", 10), ("mul", 3), ("sub", 5)]\nscore = 0\n# Map add/mul/sub to functions and run the timeline\n',
        hints: [
          'def add(cur, v): return cur + v (same for mul and sub).',
          'for ev, val in timeline: score = ops[ev](score, val)',
        ],
        check: {
          codeIncludes: ['for '],
          outputIncludes: ['Final: 25'],
          description: 'Processes all 3 tuple events and prints "Final: 25".',
        },
      },
    ],
    homework: {
      title: 'Mini Vending Machine Event Controller',
      prompt: 'Build a vending machine state dict (balance=0, stock={"water": 2, "snack": 1}) with event handlers: insert_coin(amt), buy(item) (checks balance & stock!), and refund(). Run a sequence of 5 events including one failed purchase and print the final state.',
      starterCode: '# Mini Vending Machine Event Controller\n',
      checklist: [
        'Uses an event handler dictionary with payload arguments',
        'Validates balance and stock inside buy(item)',
        'Handles an invalid/failed event cleanly',
      ],
    },
    quiz: [
      {
        id: 's18-q1',
        question: 'What is the difference between `fn` and `fn()` in Python?',
        options: [
          'No difference',
          'fn is a reference to the function object; fn() executes the function right now',
          'fn() deletes the function',
          'fn causes a SyntaxError',
        ],
        correctIndex: 1,
        hint: 'Parentheses trigger a call.',
        explanation: 'Passing fn stores/registers the callback; adding () invokes it immediately.',
      },
      {
        id: 's18-q2',
        question: 'Why is `bus.get(event, [])` safer than `bus[event]` in an event dispatcher?',
        options: [
          'It runs faster only',
          'It avoids crashing with KeyError when an unregistered event arrives',
          'It automatically registers new events',
          'It sorts the handlers',
        ],
        correctIndex: 1,
        hint: 'What happens if event is not a key in bus?',
        explanation: '.get(event, []) returns an empty list instead of raising a KeyError.',
      },
      {
        id: 's18-q3',
        question: 'What does this code print?',
        codeSnippet: 'def hi(n):\n    print("Hi", n)\ndef bye(n):\n    print("Bye", n)\nfor f in [hi, bye]:\n    f("Sam")',
        options: ['Hi Sam only', 'Hi Sam then Bye Sam', 'TypeError', 'Nothing'],
        correctIndex: 1,
        hint: 'Each item in the list is a function that gets called with "Sam".',
        explanation: 'The loop calls hi("Sam") then bye("Sam").',
      },
      {
        id: 's18-q4',
        question: 'What is an event "payload"?',
        options: [
          'Extra data sent along with an event (such as click coordinates or score amount)',
          'The name of the Python file',
          'A syntax error message',
          'A type of loop',
        ],
        correctIndex: 0,
        hint: 'Think of cargo carried with the event.',
        explanation: 'Payload is the event-specific data passed as arguments to the handler.',
      },
      {
        id: 's18-q5',
        question: 'Can a single event trigger more than one callback function?',
        options: ['No, only one', 'Yes, by storing a list of callbacks for that event key', 'Only in SQLite', 'Only with while loops'],
        correctIndex: 1,
        hint: 'Think of bus["quest_done"] = [add_xp, log_alert].',
        explanation: 'Mapping an event name to a list of functions lets multiple listeners react to one event.',
      },
      {
        id: 's18-q6',
        question: 'Which bug happens if you write `handlers = {"click": on_click()}`?',
        options: [
          'on_click runs immediately during dict creation and stores its return value (usually None) instead of the function',
          'Nothing wrong',
          'SyntaxError',
          'Infinite loop',
        ],
        correctIndex: 0,
        hint: 'Watch those parentheses ()!',
        explanation: 'on_click() executes immediately, storing None instead of the callback function.',
      },
    ],
  },
];
