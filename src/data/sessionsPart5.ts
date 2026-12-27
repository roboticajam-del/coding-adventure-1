import { SessionContent } from '../types';

export const SESSIONS_PART_5: SessionContent[] = [
  {
    id: 23,
    world: 'World 5: Python Mastery',
    worldColor: '#0ea5e9',
    title: 'Tuples, Unpacking, and Immutability',
    subtitle: 'Immutable sequences, star unpacking (*rest), zip(), and tuples as dictionary keys',
    estimatedMinutes: 10,
    learningGoals: [
      'Create tuples (including 1-element tuples with a trailing comma) and understand immutability',
      'Unpack tuples cleanly with a, *middle, b = data and pair lists with zip()',
      'Use tuples as dictionary keys (like 2D coordinates) where lists are not allowed',
    ],
    explanation: [
      {
        heading: 'Why Tuples When Lists Exist?',
        body: 'Tuples use parentheses (10, 20) and CANNOT be modified after creation. That immutability protects fixed data (like RGB colors or GPS coordinates) and lets tuples be used as dictionary keys or inside sets!',
        tip: 'A 1-item tuple MUST have a trailing comma: (5,) is a tuple, whereas (5) is just the integer 5!',
      },
      {
        heading: 'Star Unpacking & zip()',
        body: 'first, *rest = (10, 20, 30, 40) puts 10 in first and [20, 30, 40] in rest! And zip(names, scores) pairs two lists into tuples for clean looping.',
      },
    ],
    reviewActivity: {
      fromSession: 22,
      prompt: 'Warm-Up (Session 22): Run a SQLite query to print the top 1 score from [("A", 40), ("B", 90)].',
      starterCode: 'import sqlite3\nc = sqlite3.connect(":memory:").cursor()\nc.execute("CREATE TABLE s (n TEXT, p INT)")\nc.executemany("INSERT INTO s VALUES (?, ?)", [("A", 40), ("B", 90)])\n# SELECT top 1 ordered by p DESC\n',
      expectedOutputContains: ['B', '90'],
      hint: 'c.execute("SELECT n, p FROM s ORDER BY p DESC LIMIT 1"); print(c.fetchone())',
    },
    tutorExample: {
      title: 'Coordinate Map & Star Unpacking',
      description: 'See how tuples work as dict keys and how zip() + star unpacking simplify code.',
      code: `treasure_map = {
    (0, 0): "Camp",
    (2, 3): "Gold Chest",
}
print("At (2, 3):", treasure_map[(2, 3)])

scores = (98, 87, 82, 75, 60)
top, *middle, lowest = scores
print("Top:", top, "| Middle:", middle, "| Lowest:", lowest)

names = ["Maya", "Leo"]
pts = [95, 88]
for n, p in zip(names, pts):
    print(f"{n}: {p}")
`,
      talkingPoints: [
        'Ask what happens if we try treasure_map[[2, 3]] = "Gold" (TypeError: unhashable type list!).',
        'Show why single = (42,) needs a comma.',
      ],
    },
    exercises: [
      {
        id: 's23-ex1',
        title: 'Star Unpacking Medals',
        prompt: 'Given results = ("Aria", "Ben", "Cleo", "Dan", "Eli"), unpack first, second, *others = results and print first, second, and len(others) (3).',
        starterCode: 'results = ("Aria", "Ben", "Cleo", "Dan", "Eli")\n# Unpack first, second, *others and print\n',
        hints: [
          'first, second, *others = results',
          'print(first, second, len(others))',
        ],
        check: {
          codeIncludes: ['*others'],
          outputIncludes: ['Aria', 'Ben', '3'],
          description: 'Uses star unpacking and prints Aria, Ben, and 3.',
        },
      },
      {
        id: 's23-ex2',
        title: 'Pair Lists with zip()',
        prompt: 'Use zip() to loop over items = ["Pen", "Book", "Bag"] and prices = [2, 12, 25] and print "<item>: $<price>" for each.',
        starterCode: 'items = ["Pen", "Book", "Bag"]\nprices = [2, 12, 25]\n# Loop using zip(items, prices)\n',
        hints: [
          'for item, price in zip(items, prices): print(f"{item}: ${price}")',
        ],
        check: {
          codeIncludes: ['zip('],
          outputIncludes: ['Pen: $2', 'Book: $12', 'Bag: $25'],
          description: 'Pairs both lists with zip() and prints all 3 lines.',
        },
      },
      {
        id: 's23-ex3',
        title: 'Challenge: Tuple Grid Dictionary',
        prompt: 'Create a dict board with tuple keys (0, 1): "X" and (1, 1): "O". Look up (1, 1) and use .get((2, 2), "Empty") to print "O" and "Empty".',
        starterCode: '# Create board dict with tuple keys and query both coordinates\n',
        hints: [
          'board = {(0, 1): "X", (1, 1): "O"}',
          'print(board[(1, 1)], board.get((2, 2), "Empty"))',
        ],
        check: {
          codeIncludes: ['(0, 1)', '.get('],
          outputIncludes: ['O', 'Empty'],
          description: 'Uses tuple coordinates as dict keys and prints O and Empty.',
        },
      },
    ],
    homework: {
      title: 'RGB Color Palette Manager',
      prompt: 'Store 4 named colors mapped to immutable RGB tuples like {"sky": (135, 206, 235)}. Loop over .items(), unpack r, g, b = rgb, and compute each color\'s brightness (r + g + b) // 3.',
      starterCode: '# RGB Color Palette Manager\n',
      checklist: [
        'Uses RGB tuples inside a dictionary',
        'Unpacks r, g, b cleanly in a loop',
        'Prints each color name and average brightness',
      ],
    },
    quiz: [
      {
        id: 's23-q1',
        question: 'What is `type((42))` vs `type((42,))` in Python?',
        options: [
          'Both are tuple',
          '(42) is int; (42,) is tuple',
          '(42) is tuple; (42,) is list',
          'SyntaxError',
        ],
        correctIndex: 1,
        hint: 'A single-element tuple requires a trailing comma.',
        explanation: 'Without a comma, parentheses just group an expression; (42,) creates a 1-tuple.',
      },
      {
        id: 's23-q2',
        question: 'What happens if you run `t = (1, 2, 3); t[0] = 9`?',
        options: ['t becomes (9, 2, 3)', 'Raises TypeError because tuples are immutable', 't becomes [9, 2, 3]', 'Nothing'],
        correctIndex: 1,
        hint: 'Can you change an element inside a tuple?',
        explanation: 'Tuples do not support item assignment and raise TypeError.',
      },
      {
        id: 's23-q3',
        question: 'Why can a tuple `(1, 2)` be a dictionary key, while a list `[1, 2]` cannot?',
        options: [
          'Tuples are shorter',
          'Tuples are immutable (hashable), whereas lists are mutable (unhashable)',
          'Lists only hold strings',
          'Dictionaries reject brackets',
        ],
        correctIndex: 1,
        hint: 'Dictionary keys must not change after insertion.',
        explanation: 'Only hashable (immutable) objects like tuples of immutables can serve as dict keys.',
      },
      {
        id: 's23-q4',
        question: 'What is the value of `rest` after `a, *rest, b = (1, 2, 3, 4, 5)`?',
        options: ['(2, 3, 4)', '[2, 3, 4]', '2', '[2, 3, 4, 5]'],
        correctIndex: 1,
        hint: 'Starred unpacking always collects into a list!',
        explanation: 'a=1, b=5, and *rest collects the middle elements into the list [2, 3, 4].',
      },
      {
        id: 's23-q5',
        question: 'What does `list(zip([1, 2], ["a", "b", "c"]))` return?',
        options: [
          '[(1, "a"), (2, "b")]',
          '[(1, "a"), (2, "b"), (None, "c")]',
          'IndexError',
          '[1, 2, "a", "b", "c"]',
        ],
        correctIndex: 0,
        hint: 'zip() stops at the shortest iterable.',
        explanation: 'zip() pairs elements up to the length of the shorter sequence -> [(1, "a"), (2, "b")].',
      },
      {
        id: 's23-q6',
        question: 'Which tuple method counts how many times a value appears?',
        options: ['.length()', '.count()', '.tally()', '.freq()'],
        correctIndex: 1,
        hint: 'Same method name as strings and lists.',
        explanation: 't.count(x) returns the number of occurrences of x in tuple t.',
      },
    ],
  },

  {
    id: 24,
    world: 'World 5: Python Mastery',
    worldColor: '#0ea5e9',
    title: 'Advanced Functions: *args, **kwargs, and Lambda',
    subtitle: 'Variable-length arguments (*args / **kwargs) and concise anonymous lambda functions',
    estimatedMinutes: 10,
    learningGoals: [
      'Accept any number of positional arguments with *args',
      'Accept any number of named keyword arguments with **kwargs',
      'Write compact single-expression anonymous functions using lambda',
    ],
    explanation: [
      {
        heading: 'Flexible Inputs: *args and **kwargs',
        body: 'In def total(*args):, Python collects all extra positional arguments into a tuple named args! In def profile(**kwargs):, extra keyword arguments (like age=12, city="Cairo") become a dictionary named kwargs!',
      },
      {
        heading: 'One-Line Lambda Functions',
        body: 'lambda x: x * 2 creates a small unnamed function on the fly—perfect for quick math or passing as a sorting key!',
        tip: 'Parameter order when combining all types: def f(regular, *args, default=1, **kwargs):',
      },
    ],
    reviewActivity: {
      fromSession: 23,
      prompt: 'Warm-Up (Session 23): Unpack first, *rest = (10, 20, 30, 40) and print sum(rest) (90).',
      starterCode: 'first, *rest = (10, 20, 30, 40)\n# Print sum(rest)\n',
      expectedOutputContains: ['90'],
      hint: 'print(sum(rest))',
    },
    tutorExample: {
      title: 'Flexible Calculator & Profile Builder',
      description: 'Trace how *args becomes a tuple, **kwargs becomes a dict, and lambda squares numbers.',
      code: `def multiply_all(*args):
    res = 1
    for n in args:
        res *= n
    return res

def show_profile(name, **kwargs):
    print(f"=== {name} ===")
    for k, v in kwargs.items():
        print(f"  {k}: {v}")

square = lambda x: x ** 2

print("Product:", multiply_all(2, 3, 4))
show_profile("Maya", level=5, track="Python")
print("Square of 7:", square(7))
`,
      talkingPoints: [
        'Point out that *args is a tuple and **kwargs is a dict inside the function.',
        'Ask when a normal def is better than a lambda (multi-line logic or reusable named helpers).',
      ],
    },
    exercises: [
      {
        id: 's24-ex1',
        title: 'Any-Count Average with *args',
        prompt: 'Write avg_all(*args) that returns the average of any number of arguments (or 0 if none). Print avg_all(10, 20, 30) (20.0) and avg_all(5, 15) (10.0).',
        starterCode: 'def avg_all(*args):\n    # Return average of args (or 0 if empty)\n    pass\n\nprint(avg_all(10, 20, 30))\nprint(avg_all(5, 15))\n',
        hints: [
          'if not args: return 0',
          'return sum(args) / len(args)',
        ],
        check: {
          codeIncludes: ['*args', 'return '],
          outputIncludes: ['20.0', '10.0'],
          description: 'Computes averages for variable argument counts with *args.',
        },
      },
      {
        id: 's24-ex2',
        title: 'Settings Merger with **kwargs',
        prompt: 'Write build_tag(base, **kwargs) that returns a dict with "base": base plus all key-value pairs from kwargs. Print build_tag("Hero", hp=100, speed=8).',
        starterCode: 'def build_tag(base, **kwargs):\n    # Combine base and kwargs into a dict and return it\n    pass\n\nprint(build_tag("Hero", hp=100, speed=8))\n',
        hints: [
          'result = {"base": base}; result.update(kwargs); return result',
        ],
        check: {
          codeIncludes: ['**kwargs', 'return '],
          outputIncludes: ["'base': 'Hero'", "'hp': 100", "'speed': 8"],
          description: 'Merges base and **kwargs into a dictionary.',
        },
      },
      {
        id: 's24-ex3',
        title: 'Challenge: Lambda Expression Duo',
        prompt: 'Create a lambda add_bonus = lambda score, b: score + b and a lambda is_adult = lambda age: age >= 18. Print add_bonus(85, 10) (95) and is_adult(16) (False).',
        starterCode: '# Define both lambdas and print the two results\n',
        hints: [
          'add_bonus = lambda score, b: score + b',
          'is_adult = lambda age: age >= 18',
        ],
        check: {
          codeIncludes: ['lambda '],
          outputIncludes: ['95', 'False'],
          description: 'Uses lambda expressions to print 95 and False.',
        },
      },
    ],
    homework: {
      title: 'Dynamic Order Summary Engine',
      prompt: 'Write summarize_order(customer, *items, **options) that prints the customer name, lists all ordered items from *items (count + comma-separated), and prints any optional flags from **options (like express=True, gift_wrap=True). Test with 2 different orders!',
      starterCode: '# Dynamic Order Summary Engine\n',
      checklist: [
        'Uses customer, *items, and **options in one function',
        'Handles different numbers of items and keyword options cleanly',
        'Tested on at least 2 calls',
      ],
    },
    quiz: [
      {
        id: 's24-q1',
        question: 'Inside `def f(*args):`, what data type is `args`?',
        options: ['list', 'tuple', 'dict', 'set'],
        correctIndex: 1,
        hint: 'Positional varargs are packed into an immutable sequence.',
        explanation: '*args collects positional arguments into a tuple.',
      },
      {
        id: 's24-q2',
        question: 'Inside `def f(**kwargs):`, what data type is `kwargs`?',
        options: ['list', 'tuple', 'dict', 'str'],
        correctIndex: 2,
        hint: 'Keyword arguments have name=value pairs!',
        explanation: '**kwargs collects keyword arguments into a dictionary.',
      },
      {
        id: 's24-q3',
        question: 'What does `(lambda x, y: x * y + 1)(3, 4)` return?',
        options: ['12', '13', '8', 'SyntaxError'],
        correctIndex: 1,
        hint: 'Substitute x=3 and y=4.',
        explanation: '3 * 4 + 1 = 13.',
      },
      {
        id: 's24-q4',
        question: 'Which statement is TRUE about Python lambda functions?',
        options: [
          'They can contain multiple statements and loops',
          'They contain a single expression whose value is automatically returned',
          'They require the return keyword',
          'They cannot take 2 parameters',
        ],
        correctIndex: 1,
        hint: 'lambda has no explicit return keyword.',
        explanation: 'A lambda evaluates one expression and returns its result automatically.',
      },
      {
        id: 's24-q5',
        question: 'What does `nums = [2, 5]; print(max(*nums))` do?',
        options: ['Unpacks nums into max(2, 5) and prints 5', 'SyntaxError', 'Prints [2, 5]', 'TypeError'],
        correctIndex: 0,
        hint: '* in a function CALL unpacks a list/tuple into positional arguments!',
        explanation: '*nums unpacks [2, 5] into separate arguments 2 and 5, returning 5.',
      },
      {
        id: 's24-q6',
        question: 'Which parameter order is valid in Python?',
        options: [
          'def f(**kwargs, *args):',
          'def f(a, *args, **kwargs):',
          'def f(*args, a, **kwargs, b):',
          'def f(**kwargs, a):',
        ],
        correctIndex: 1,
        hint: 'Regular params first, then *args, then **kwargs last.',
        explanation: 'def f(a, *args, **kwargs): follows Python\'s required parameter ordering.',
      },
    ],
  },

  {
    id: 25,
    world: 'World 5: Python Mastery',
    worldColor: '#0ea5e9',
    title: 'Higher-Order Functions: map(), filter(), and sorted() Keys',
    subtitle: 'Transforming with map(), selecting with filter(), and custom sorting with key=lambda',
    estimatedMinutes: 10,
    learningGoals: [
      'Transform sequences cleanly using map(func, iterable)',
      'Select matching elements using filter(predicate, iterable)',
      'Sort complex lists of tuples or dicts using sorted(data, key=lambda x: ...)',
    ],
    explanation: [
      {
        heading: 'Functions That Accept Other Functions',
        body: 'map(fn, items) applies fn to every item; filter(fn, items) keeps only items where fn returns True. Wrap either in list(...) to see the results!',
      },
      {
        heading: 'Custom Sorting with key=',
        body: 'Want to sort students by score instead of name? Pass key=lambda s: s["score"] to sorted() or max()—Python calls your key function on each item to decide the order!',
        tip: 'sorted() returns a NEW list without mutating the original list.',
      },
    ],
    reviewActivity: {
      fromSession: 24,
      prompt: 'Warm-Up (Session 24): Write a lambda `triple = lambda x: x * 3` and print triple(9) (27).',
      starterCode: '# Define triple lambda and print triple(9)\n',
      expectedOutputContains: ['27'],
      hint: 'triple = lambda x: x * 3; print(triple(9))',
    },
    tutorExample: {
      title: 'Leaderboard Sorter with map, filter & key=',
      description: 'Combine map(), filter(), and sorted(..., key=lambda) on real student data.',
      code: `raw_prices = ["10", "25", "8", "40"]
nums = list(map(int, raw_prices))
affordable = list(filter(lambda p: p <= 25, nums))
print("Affordable:", affordable)

players = [("Leo", 75), ("Maya", 95), ("Zoe", 88)]
ranked = sorted(players, key=lambda p: p[1], reverse=True)
print("Ranked:", ranked)
print("Winner:", max(players, key=lambda p: p[1])[0])
`,
      talkingPoints: [
        'Show how map(int, raw_prices) converted all strings to ints in one readable call.',
        'Ask what key=lambda p: p[1] picks from each (name, score) tuple.',
      ],
    },
    exercises: [
      {
        id: 's25-ex1',
        title: 'Clean & Convert with map()',
        prompt: 'Use list(map(lambda w: w.strip().upper(), words)) on words = ["  py ", " code", "fun  "] and print ["PY", "CODE", "FUN"].',
        starterCode: 'words = ["  py ", " code", "fun  "]\n# Use map() to clean and uppercase every word\n',
        hints: [
          'cleaned = list(map(lambda w: w.strip().upper(), words))',
        ],
        check: {
          codeIncludes: ['map('],
          outputIncludes: ["'PY'", "'CODE'", "'FUN'"],
          description: 'Uses map() to produce ["PY", "CODE", "FUN"].',
        },
      },
      {
        id: 's25-ex2',
        title: 'Filter Passing Scores',
        prompt: 'Use list(filter(lambda s: s >= 70, scores)) on scores = [55, 82, 68, 91, 70] and print [82, 91, 70].',
        starterCode: 'scores = [55, 82, 68, 91, 70]\n# Use filter() to keep scores >= 70\n',
        hints: [
          'passed = list(filter(lambda s: s >= 70, scores)); print(passed)',
        ],
        check: {
          codeIncludes: ['filter('],
          outputIncludes: ['[82, 91, 70]'],
          description: 'Uses filter() to output [82, 91, 70].',
        },
      },
      {
        id: 's25-ex3',
        title: 'Challenge: Sort Dictionaries by Price',
        prompt: 'Given items = [{"name": "Tent", "price": 50}, {"name": "Map", "price": 5}, {"name": "Torch", "price": 12}], use sorted() with key=lambda x: x["price"] and print the cheapest item\'s name ("Map") and most expensive ("Tent").',
        starterCode: 'items = [{"name": "Tent", "price": 50}, {"name": "Map", "price": 5}, {"name": "Torch", "price": 12}]\n# Sort by price using sorted(..., key=lambda ...)\n',
        hints: [
          'by_price = sorted(items, key=lambda x: x["price"])',
          'print(by_price[0]["name"], by_price[-1]["name"])',
        ],
        check: {
          codeIncludes: ['sorted(', 'key='],
          outputIncludes: ['Map', 'Tent'],
          description: 'Sorts dicts by price and prints Map and Tent.',
        },
      },
    ],
    homework: {
      title: 'Product Catalog Analyzer',
      prompt: 'Given 5 product dicts (name, price, rating), use filter() to keep items with rating >= 4.0, map() to apply a 10% discount, and sorted(..., key=...) to rank by discounted price. Print the formatted catalog.',
      starterCode: '# Product Catalog Analyzer\n',
      checklist: [
        'Uses filter(), map(), and sorted(..., key=lambda ...)',
        'Preserves original list without mutating it',
        'Prints a clean ranked summary',
      ],
    },
    quiz: [
      {
        id: 's25-q1',
        question: 'What does `list(map(len, ["hi", "python", "a"]))` return?',
        options: ['[2, 6, 1]', '["hi", "python", "a"]', '9', 'TypeError'],
        correctIndex: 0,
        hint: 'map applies len() to each string in the list.',
        explanation: 'len("hi")=2, len("python")=6, len("a")=1 -> [2, 6, 1].',
      },
      {
        id: 's25-q2',
        question: 'What does `list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4, 5]))` return?',
        options: ['[1, 3, 5]', '[2, 4]', '[False, True, False, True, False]', '2'],
        correctIndex: 1,
        hint: 'filter keeps elements where the function returns True.',
        explanation: 'Only 2 and 4 satisfy x % 2 == 0 -> [2, 4].',
      },
      {
        id: 's25-q3',
        question: 'What does `sorted(["pear", "fig", "banana"], key=len)` return?',
        options: ['["banana", "fig", "pear"]', '["fig", "pear", "banana"]', '["banana", "pear", "fig"]', '[3, 4, 6]'],
        correctIndex: 1,
        hint: 'Sorted by string length: 3, 4, 6!',
        explanation: 'fig (3), pear (4), banana (6) -> ["fig", "pear", "banana"].',
      },
      {
        id: 's25-q4',
        question: 'What is the difference between `nums.sort()` and `sorted(nums)`?',
        options: [
          'No difference',
          'nums.sort() modifies nums in place and returns None; sorted(nums) returns a new sorted list',
          'sorted() only works on strings',
          'nums.sort() returns a new list',
        ],
        correctIndex: 1,
        hint: 'One mutates in place; the other returns a new list.',
        explanation: 'list.sort() sorts in place (returning None), while sorted() builds and returns a fresh sorted list.',
      },
      {
        id: 's25-q5',
        question: 'What does `max([("A", 10), ("B", 50), ("C", 30)], key=lambda x: x[1])` return?',
        options: ['50', '("B", 50)', '("C", 30)', '"B"'],
        correctIndex: 1,
        hint: 'max() returns the winning element from the iterable, not just the key value!',
        explanation: 'It compares by x[1] and returns the winning tuple ("B", 50).',
      },
      {
        id: 's25-q6',
        question: 'Why do we wrap `map(...)` or `filter(...)` in `list(...)` when printing?',
        options: [
          'Because map/filter return lazy iterators rather than lists directly',
          'Otherwise Python throws a SyntaxError',
          'To sort the results',
          'To remove duplicates',
        ],
        correctIndex: 0,
        hint: 'Printing map(...) directly shows <map object at 0x...>.',
        explanation: 'In Python 3, map and filter return lazy iterators; list() materializes their values.',
      },
    ],
  },

  {
    id: 26,
    world: 'World 5: Python Mastery',
    worldColor: '#0ea5e9',
    title: 'Recursion and Problem Solving',
    subtitle: 'Base cases, recursive steps, call stack tracing, factorials, and Fibonacci',
    estimatedMinutes: 10,
    learningGoals: [
      'Identify the two essential parts of recursion: base case and recursive step',
      'Write recursive functions for countdown, factorial, sum of a list, and Fibonacci',
      'Trace recursive calls on the call stack and avoid RecursionError',
    ],
    explanation: [
      {
        heading: 'A Function That Calls Itself',
        body: 'Recursion solves a big problem by breaking it into a smaller version of the SAME problem! Every recursive function MUST have (1) a Base Case where it stops, and (2) a Recursive Case that moves closer to the base case.',
        tip: 'Without a base case (or if the input never shrinks), Python hits RecursionError (maximum recursion depth exceeded)!',
      },
    ],
    reviewActivity: {
      fromSession: 25,
      prompt: 'Warm-Up (Session 25): Sort ["kiwi", "strawberry", "fig"] by length using sorted(..., key=len) and print it.',
      starterCode: 'fruits = ["kiwi", "strawberry", "fig"]\n# Print sorted by length\n',
      expectedOutputContains: ["'fig'", "'kiwi'", "'strawberry'"],
      hint: 'print(sorted(fruits, key=len))',
    },
    tutorExample: {
      title: 'Factorial & Countdown Call Stack',
      description: 'Use Code Tracing Mode to watch factorial(4) call factorial(3) -> 2 -> 1 and unwind!',
      code: `def factorial(n):
    if n <= 1:          # Base case
        return 1
    return n * factorial(n - 1)  # Recursive step

print("4! =", factorial(4))
print("5! =", factorial(5))
`,
      talkingPoints: [
        'Trace factorial(4) in Code Tracing Mode! Watch the function stack deepen and then return 1 -> 2 -> 6 -> 24.',
        'Ask what happens if we remove if n <= 1: return 1 (RecursionError!).',
      ],
    },
    exercises: [
      {
        id: 's26-ex1',
        title: 'Recursive Sum 1 to N',
        prompt: 'Write a recursive function sum_to(n) that returns 0 when n <= 0, else n + sum_to(n - 1). Print sum_to(5) (15) and sum_to(10) (55).',
        starterCode: 'def sum_to(n):\n    # Base case + recursive step\n    pass\n\nprint(sum_to(5))\nprint(sum_to(10))\n',
        hints: [
          'if n <= 0: return 0',
          'return n + sum_to(n - 1)',
        ],
        check: {
          codeIncludes: ['def sum_to(', 'sum_to('],
          outputIncludes: ['15', '55'],
          description: 'Recursively sums 1..n and prints 15 and 55.',
        },
      },
      {
        id: 's26-ex2',
        title: 'Recursive Power Function',
        prompt: 'Write power(base, exp) recursively: if exp == 0 return 1, else return base * power(base, exp - 1). Print power(2, 6) (64).',
        starterCode: 'def power(base, exp):\n    # Base case exp == 0 -> 1\n    pass\n\nprint(power(2, 6))\n',
        hints: [
          'if exp == 0: return 1',
          'return base * power(base, exp - 1)',
        ],
        check: {
          codeIncludes: ['def power(', 'power('],
          outputIncludes: ['64'],
          description: 'Computes 2^6 = 64 recursively.',
        },
      },
      {
        id: 's26-ex3',
        title: 'Challenge: Recursive Fibonacci',
        prompt: 'Write fib(n) where fib(0)=0, fib(1)=1, and fib(n)=fib(n-1)+fib(n-2). Print fib(6) (8) and fib(7) (13).',
        starterCode: 'def fib(n):\n    # Base cases n <= 1 -> n, else fib(n-1) + fib(n-2)\n    pass\n\nprint(fib(6))\nprint(fib(7))\n',
        hints: [
          'if n <= 1: return n',
          'return fib(n - 1) + fib(n - 2)',
        ],
        check: {
          codeIncludes: ['def fib(', 'fib('],
          outputIncludes: ['8', '13'],
          description: 'Computes Fibonacci numbers 8 and 13 recursively.',
        },
      },
    ],
    homework: {
      title: 'Recursive List & String Toolkit',
      prompt: 'Write two recursive functions without using loops: (1) list_sum(nums) returning the sum of a list (base case: empty list -> 0; recursive: nums[0] + list_sum(nums[1:])), and (2) reverse_str(s) returning s reversed recursively. Test both!',
      starterCode: '# Recursive List & String Toolkit\n',
      checklist: [
        'No for or while loops used',
        'Clear base cases for empty list / empty string',
        'Tested with multiple inputs',
      ],
    },
    quiz: [
      {
        id: 's26-q1',
        question: 'What are the two required parts of a valid recursive function?',
        options: [
          'A for loop and a while loop',
          'A base case (stopping condition) and a recursive step moving toward it',
          'A class and a database',
          'A global variable and a print statement',
        ],
        correctIndex: 1,
        hint: 'One tells it when to stop; the other shrinks the problem.',
        explanation: 'Every recursion needs a base case to terminate and a recursive step that reduces the problem.',
      },
      {
        id: 's26-q2',
        question: 'What error happens if a recursive function has NO base case?',
        options: ['IndexError', 'RecursionError', 'KeyError', 'ZeroDivisionError'],
        correctIndex: 1,
        hint: 'The call stack overflows Python\'s recursion limit.',
        explanation: 'Infinite recursion raises RecursionError: maximum recursion depth exceeded.',
      },
      {
        id: 's26-q3',
        question: 'What does `factorial(3)` return?',
        codeSnippet: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)',
        options: ['3', '6', '9', '1'],
        correctIndex: 1,
        hint: '3 * 2 * 1 = ?',
        explanation: '3 * factorial(2) = 3 * 2 * 1 = 6.',
      },
      {
        id: 's26-q4',
        question: 'What does this recursive function return for `f(4)`?',
        codeSnippet: 'def f(n):\n    if n == 0:\n        return 0\n    return 2 + f(n - 1)',
        options: ['4', '6', '8', '16'],
        correctIndex: 2,
        hint: 'It adds 2 four times.',
        explanation: '2 + 2 + 2 + 2 + 0 = 8.',
      },
      {
        id: 's26-q5',
        question: 'Where does Python keep track of active recursive function calls while they wait to return?',
        options: ['In a text file', 'On the call stack', 'In SQLite', 'In a set'],
        correctIndex: 1,
        hint: 'Each call pushes a frame onto a stack.',
        explanation: 'Python stores each active function frame on the call stack until it returns.',
      },
      {
        id: 's26-q6',
        question: 'In Fibonacci (0, 1, 1, 2, 3, 5, 8...), what is `fib(5)`?',
        options: ['3', '5', '8', '13'],
        correctIndex: 1,
        hint: 'fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=?',
        explanation: 'fib(5) = fib(4) + fib(3) = 3 + 2 = 5.',
      },
    ],
  },

  {
    id: 27,
    world: 'World 5: Python Mastery',
    worldColor: '#0ea5e9',
    title: 'Exception Handling (try, except, else, finally, raise)',
    subtitle: 'Catching runtime errors gracefully, cleanup with finally, and raising custom errors',
    estimatedMinutes: 10,
    learningGoals: [
      'Catch specific exceptions (ValueError, ZeroDivisionError, KeyError) with try / except',
      'Use else (runs when no error occurred) and finally (always runs for cleanup)',
      'Validate inputs and raise meaningful exceptions with raise ValueError(...)',
    ],
    explanation: [
      {
        heading: 'Handling Errors Without Crashing',
        body: 'Wrap risky code in try: and catch specific failures in except ValueError: or except ZeroDivisionError:. Always catch SPECIFIC error types rather than a bare except: so real bugs do not hide!',
      },
      {
        heading: 'else, finally, and raise',
        body: 'else: runs ONLY if try succeeded with zero errors. finally: ALWAYS runs (error or not—great for closing files!). And raise ValueError("Age must be positive") lets your own functions reject bad data cleanly.',
      },
    ],
    reviewActivity: {
      fromSession: 26,
      prompt: 'Warm-Up (Session 26): Write recursive count_down(n) printing 3, 2, 1 (stopping when n <= 0).',
      starterCode: 'def count_down(n):\n    if n <= 0:\n        return\n    # Print n and recurse with n - 1\n\ncount_down(3)\n',
      expectedOutputContains: ['3', '2', '1'],
      hint: 'print(n); count_down(n - 1)',
    },
    tutorExample: {
      title: 'Bulletproof Number Divider',
      description: 'See try, multiple except blocks, else, and finally working together.',
      code: `def divide_inputs(a_text, b_text):
    try:
        a = int(a_text)
        b = int(b_text)
        result = a / b
    except ValueError:
        print("Error: Please enter valid whole numbers!")
    except ZeroDivisionError:
        print("Error: Cannot divide by zero!")
    else:
        print(f"Success: {a} / {b} = {result}")
    finally:
        print("--- Attempt finished ---")

divide_inputs("20", "4")
divide_inputs("20", "0")
divide_inputs("abc", "5")
`,
      talkingPoints: [
        'Notice how finally prints on ALL three calls, while else prints ONLY on the first call!',
        'Discuss why catching specific exceptions gives much friendlier messages.',
      ],
    },
    exercises: [
      {
        id: 's27-ex1',
        title: 'Safe Integer Parser',
        prompt: 'Write safe_int(text, default=0) using try / except ValueError so it returns int(text) when valid or default when invalid. Print safe_int("42") (42) and safe_int("hello", -1) (-1).',
        starterCode: 'def safe_int(text, default=0):\n    # Use try / except ValueError\n    pass\n\nprint(safe_int("42"))\nprint(safe_int("hello", -1))\n',
        hints: [
          'try: return int(text)\nexcept ValueError: return default',
        ],
        check: {
          codeIncludes: ['try:', 'except ValueError'],
          outputIncludes: ['42', '-1'],
          description: 'Catches ValueError and prints 42 and -1.',
        },
      },
      {
        id: 's27-ex2',
        title: 'List Lookup with IndexError Guard',
        prompt: 'Write safe_get(items, idx) using try / except IndexError returning items[idx] or "Out of range". Print safe_get(["a", "b"], 1) and safe_get(["a", "b"], 5).',
        starterCode: 'def safe_get(items, idx):\n    # Use try / except IndexError\n    pass\n\nprint(safe_get(["a", "b"], 1))\nprint(safe_get(["a", "b"], 5))\n',
        hints: [
          'try: return items[idx]\nexcept IndexError: return "Out of range"',
        ],
        check: {
          codeIncludes: ['try:', 'except IndexError'],
          outputIncludes: ['b', 'Out of range'],
          description: 'Handles IndexError cleanly and prints b and Out of range.',
        },
      },
      {
        id: 's27-ex3',
        title: 'Challenge: Raise Custom Validation Error',
        prompt: 'Write set_age(age) that raises ValueError("Invalid age") if age < 0, else returns age. Test calling set_age(-5) inside a try / except ValueError as e: and print str(e) ("Invalid age").',
        starterCode: 'def set_age(age):\n    # Raise ValueError("Invalid age") if age < 0\n    pass\n\n# Call set_age(-5) inside try / except ValueError as e:\n',
        hints: [
          'if age < 0: raise ValueError("Invalid age")',
          'try: set_age(-5)\nexcept ValueError as e: print(e)',
        ],
        check: {
          codeIncludes: ['raise ValueError', 'except ValueError'],
          outputIncludes: ['Invalid age'],
          description: 'Raises and catches ValueError("Invalid age").',
        },
      },
    ],
    homework: {
      title: 'Resilient Data Cleaner',
      prompt: 'Given raw_rows = ["100/5", "80/0", "bad/2", "60/3"], loop through each row, split on "/", parse ints, divide inside try/except (handling both ValueError and ZeroDivisionError), count successes, and use finally to log total rows processed.',
      starterCode: 'raw_rows = ["100/5", "80/0", "bad/2", "60/3"]\n# Safely parse and divide every row\n',
      checklist: [
        'Handles both ValueError and ZeroDivisionError separately',
        'Uses else and/or finally cleanly',
        'Prints successful quotients (20.0, 20.0) without crashing',
      ],
    },
    quiz: [
      {
        id: 's27-q1',
        question: 'When does a `finally:` block execute?',
        options: [
          'Only when an error occurs',
          'Only when NO error occurs',
          'ALWAYS, whether an exception occurred or not',
          'Only inside loops',
        ],
        correctIndex: 2,
        hint: 'Think of cleanup that must always happen.',
        explanation: 'finally always runs after try/except/else finish.',
      },
      {
        id: 's27-q2',
        question: 'When does the `else:` block attached to a `try` statement execute?',
        options: [
          'When an exception was caught',
          'Only when the try block finished with NO exceptions',
          'Always',
          'Never',
        ],
        correctIndex: 1,
        hint: 'It is the "no error happened" path.',
        explanation: 'try...else runs strictly when try raised no exception.',
      },
      {
        id: 's27-q3',
        question: 'Which keyword lets your own function trigger an exception when input is invalid?',
        options: ['throw', 'raise', 'error', 'catch'],
        correctIndex: 1,
        hint: 'JavaScript uses throw; Python uses a 5-letter word starting with r.',
        explanation: 'Python uses raise (e.g., raise ValueError("Negative")).',
      },
      {
        id: 's27-q4',
        question: 'What does this code print?',
        codeSnippet: 'try:\n    x = int("abc")\nexcept ValueError:\n    print("Bad int")\nfinally:\n    print("Done")',
        options: ['Bad int only', 'Done only', 'Bad int then Done', 'Crashes with ValueError'],
        correctIndex: 2,
        hint: 'except catches the error, and finally always runs after.',
        explanation: 'int("abc") raises ValueError -> prints "Bad int", then finally prints "Done".',
      },
      {
        id: 's27-q5',
        question: 'Why should you avoid a bare `except:` with no exception type?',
        options: [
          'It is a SyntaxError',
          'It catches everything blindly and can hide unexpected bugs',
          'It only catches TypeError',
          'It makes code run slower',
        ],
        correctIndex: 1,
        hint: 'Specificity helps debugging!',
        explanation: 'Catching specific exception types keeps real bugs visible while handling expected failures.',
      },
      {
        id: 's27-q6',
        question: 'How do you access the error message object inside an except clause?',
        options: ['except ValueError -> e:', 'except ValueError as e:', 'except ValueError(e):', 'catch e:'],
        correctIndex: 1,
        hint: 'Use the `as` keyword.',
        explanation: 'except ValueError as e: binds the exception instance to e.',
      },
    ],
  },

  {
    id: 28,
    world: 'World 5: Python Mastery',
    worldColor: '#0ea5e9',
    title: 'File Handling, CSV, and JSON Data',
    subtitle: 'Reading/writing files with `with open(...)`, parsing CSV rows, and serializing JSON',
    estimatedMinutes: 10,
    sectionProjectBadge: 'World 5 Mini-Project',
    learningGoals: [
      'Read and write text files safely using `with open(path, mode) as f:`',
      'Serialize Python dicts/lists to JSON and parse them back with `json.dumps` / `json.loads`',
      'Parse structured tabular text using Python\'s built-in `csv` module',
    ],
    explanation: [
      {
        heading: 'Safe File I/O with Context Managers (`with`)',
        body: 'Always open files using `with open("notes.txt", "w") as f:` — Python automatically closes the file when the block ends, even if an error happens! Modes: "r" read, "w" write/overwrite, "a" append.',
      },
      {
        heading: 'JSON & CSV Built Into Python',
        body: 'import json turns Python dicts/lists into portable JSON text with json.dumps() and loads them back with json.loads(). import csv parses comma-separated tables cleanly!',
      },
    ],
    reviewActivity: {
      fromSession: 27,
      prompt: 'Warm-Up (Session 27): Wrap int("99x") in try/except ValueError to print "Caught!".',
      starterCode: '# Catch ValueError and print "Caught!"\n',
      expectedOutputContains: ['Caught!'],
      hint: 'try: int("99x")\nexcept ValueError: print("Caught!")',
    },
    tutorExample: {
      title: 'File Save, JSON Round-Trip & CSV Parser',
      description: 'Write a real file in Python\'s virtual filesystem, read it back, and convert JSON!',
      code: `import json
import csv

# 1. Write & read a text file safely with "with"
with open("mission_log.txt", "w") as f:
    f.write("Day 1: Launch\\n")
    f.write("Day 2: Orbit\\n")

with open("mission_log.txt", "r") as f:
    print("File lines:", len(f.readlines()))

# 2. JSON round-trip
profile = {"name": "Maya", "stars": 72, "skills": ["lists", "sql"]}
text = json.dumps(profile)
restored = json.loads(text)
print("JSON restored:", restored["name"], restored["stars"])
`,
      talkingPoints: [
        'Explain why `with open(...) as f:` is safer than calling f.close() manually.',
        'Point out that JSON strings look just like Python dicts/lists (with double quotes!).',
      ],
    },
    exercises: [
      {
        id: 's28-ex1',
        title: 'Write, Append & Read a File',
        prompt: 'Write "Line 1\\n" to "demo.txt" ("w"), append "Line 2\\n" ("a"), then read and print the full content.',
        starterCode: '# Write Line 1, append Line 2, then read and print demo.txt\n',
        hints: [
          'with open("demo.txt", "w") as f: f.write("Line 1\\n")',
          'with open("demo.txt", "a") as f: f.write("Line 2\\n")',
          'with open("demo.txt", "r") as f: print(f.read())',
        ],
        check: {
          codeIncludes: ['with open(', '"a"'],
          outputIncludes: ['Line 1', 'Line 2'],
          description: 'Writes, appends, and reads both lines from demo.txt.',
        },
      },
      {
        id: 's28-ex2',
        title: 'JSON Serialization & Parsing',
        prompt: 'Import json, save data = {"course": "Python", "sessions": 36} to "course.json" with json.dump(), read it back with json.load(), and print "Python: 36".',
        starterCode: 'import json\ndata = {"course": "Python", "sessions": 36}\n# Save with json.dump, load back with json.load, and print\n',
        hints: [
          'with open("course.json", "w") as f: json.dump(data, f)',
          'with open("course.json", "r") as f: loaded = json.load(f)',
        ],
        check: {
          codeIncludes: ['import json', 'json.dump', 'json.load'],
          outputIncludes: ['Python: 36'],
          description: 'Saves and reloads JSON file and prints "Python: 36".',
        },
      },
      {
        id: 's28-ex3',
        title: 'Challenge: CSV Score Averager',
        prompt: 'Write a CSV file "grades.csv" with header "name,score" and rows Maya,90 and Leo,80. Read it with csv.DictReader and print the average score (85.0).',
        starterCode: 'import csv\nwith open("grades.csv", "w") as f:\n    f.write("name,score\\nMaya,90\\nLeo,80\\n")\n# Read with csv.DictReader and print average (85.0)\n',
        hints: [
          'with open("grades.csv", "r") as f: rows = list(csv.DictReader(f))',
          'scores = [int(r["score"]) for r in rows]; print(sum(scores) / len(scores))',
        ],
        check: {
          codeIncludes: ['csv.DictReader'],
          outputIncludes: ['85.0'],
          description: 'Parses grades.csv with csv.DictReader and prints 85.0.',
        },
      },
    ],
    homework: {
      title: 'World 5 Mini-Project: JSON Expense Tracker with Error Handling',
      prompt: 'Combine World 5 skills (tuples, *args/lambda, sorted key=, try/except, and JSON file I/O)! Save a list of expense dicts to "expenses.json", reload it safely inside try/except FileNotFoundError, sort by amount descending using sorted(..., key=lambda), and print total & top expense.',
      starterCode: 'import json\n# World 5 Mini-Project: JSON Expense Tracker\n',
      checklist: [
        'Saves and loads JSON using with open()',
        'Wraps file read in try / except FileNotFoundError',
        'Uses sorted(..., key=lambda) to find top expense',
      ],
      isSectionProject: true,
    },
    quiz: [
      {
        id: 's28-q1',
        question: 'Why is `with open("a.txt", "r") as f:` recommended over `f = open(...)`?',
        options: [
          'It automatically closes the file when exiting the block, even if an error occurs',
          'It makes the file read-only forever',
          'It encrypts the file',
          'open() without with is a SyntaxError',
        ],
        correctIndex: 0,
        hint: 'Context managers guarantee cleanup.',
        explanation: 'with acts as a context manager that guarantees f.close() runs automatically.',
      },
      {
        id: 's28-q2',
        question: 'What is the difference between file mode `"w"` and `"a"`?',
        options: [
          '"w" appends; "a" overwrites',
          '"w" creates/overwrites the file from scratch; "a" appends to the end',
          '"a" is read-only',
          'No difference',
        ],
        correctIndex: 1,
        hint: 'w = write (fresh), a = append.',
        explanation: 'Mode "w" erases existing content; mode "a" adds new text to the end.',
      },
      {
        id: 's28-q3',
        question: 'What does `json.loads(\'{"x": 10}\')` return?',
        options: ['A JSON string', 'A Python dict {"x": 10}', 'A list', '10'],
        correctIndex: 1,
        hint: 'loads = "load string" -> Python object.',
        explanation: 'json.loads() parses a JSON string into native Python dicts/lists.',
      },
      {
        id: 's28-q4',
        question: 'Which exception is raised when opening a missing file in `"r"` mode?',
        options: ['KeyError', 'FileNotFoundError', 'IndexError', 'ZeroDivisionError'],
        correctIndex: 1,
        hint: 'Look at the exact English name.',
        explanation: 'Opening a nonexistent file for reading raises FileNotFoundError.',
      },
      {
        id: 's28-q5',
        question: 'What does `csv.DictReader(f)` give you for each row?',
        options: [
          'A single string',
          'A dictionary keyed by the CSV header column names',
          'An integer',
          'A set',
        ],
        correctIndex: 1,
        hint: 'DictReader uses the first line as keys!',
        explanation: 'Each row becomes a dict like {"name": "Maya", "score": "90"}.',
      },
      {
        id: 's28-q6',
        question: 'What is the difference between `json.dumps()` and `json.dump()`?',
        options: [
          'dumps returns a JSON string; dump writes JSON directly into a file object',
          'No difference',
          'dump deletes the file',
          'dumps only works on lists',
        ],
        correctIndex: 0,
        hint: 'The trailing "s" stands for "string".',
        explanation: 'json.dumps() returns a str; json.dump(obj, file) writes to an open file.',
      },
    ],
  },
];
