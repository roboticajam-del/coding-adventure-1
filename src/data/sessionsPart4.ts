import { SessionContent } from '../types';

export const SESSIONS_PART_4: SessionContent[] = [
  {
    id: 19,
    world: 'World 3: Data Peaks',
    worldColor: '#8b5cf6',
    title: 'Modulo, Time, and the datetime Module',
    subtitle: 'Wrap-around clock/cycle math with %, date arithmetic, and strftime formatting',
    estimatedMinutes: 10,
    sectionProjectBadge: 'World 3 Mini-Project',
    learningGoals: [
      'Use % for wrap-around cycles (12/24-hour clocks, rotating turns in a game)',
      'Convert seconds into H:MM:SS using // and %',
      'Calculate date differences (d2 - d1).days and format dates with .strftime()',
    ],
    explanation: [
      {
        heading: 'Wrap-Around Math with Modulo (%)',
        body: 'Modulo is magic for cycles! On a 24-hour clock, (22 + 5) % 24 = 3 (3:00 AM!). Rotating player turns across 4 players: players[turn % len(players)] never throws IndexError!',
      },
      {
        heading: 'Date Arithmetic with datetime',
        body: 'Subtracting two datetime.date objects gives a timedelta whose .days attribute tells you the exact number of days between them!',
        tip: 'Common strftime codes: %Y (4-digit year), %m (month), %d (day), %A (weekday name).',
      },
    ],
    reviewActivity: {
      fromSession: 18,
      prompt: 'Warm-Up (Session 18): Store a function ping(x) in a dict and trigger it with "OK" to print "Ping: OK".',
      starterCode: '# Register and call ping("OK")\n',
      expectedOutputContains: ['Ping: OK'],
      hint: 'def ping(x): print("Ping:", x); d = {"p": ping}; d["p"]("OK")',
    },
    tutorExample: {
      title: 'Clock Wrap & Days-Until-Launch Calculator',
      description: 'Combine modulo turn-rotation with datetime differences.',
      code: `import datetime

# 24-hour clock wrap-around
start_hour = 21
flight_hours = 7
arrival_hour = (start_hour + flight_hours) % 24
print(f"Arrival hour (24h): {arrival_hour}:00")

# Exact days between two dates
start = datetime.date(2026, 1, 1)
target = datetime.date(2026, 1, 25)
diff = target - start
print("Days between:", diff.days, "| Target weekday:", target.strftime("%A"))
`,
      talkingPoints: [
        'Ask what (21 + 7) % 24 equals (28 % 24 = 4).',
        'Try rotating players = ["A", "B", "C"] for turn in range(7) using players[turn % 3].',
      ],
    },
    exercises: [
      {
        id: 's19-ex1',
        title: 'Digital Clock Formatter (H:M:S)',
        prompt: 'Convert total_sec = 3725 into hours, minutes, and seconds using // and %, and print "1:02:05" (hint: f"{h}:{m:02d}:{s:02d}").',
        starterCode: 'total_sec = 3725\n# Compute h, m, s and print 1:02:05\n',
        hints: [
          'h = total_sec // 3600; rem = total_sec % 3600',
          'm = rem // 60; s = rem % 60; print(f"{h}:{m:02d}:{s:02d}")',
        ],
        check: {
          codeIncludes: ['//', '%'],
          outputIncludes: ['1:02:05'],
          description: 'Converts 3725 seconds into "1:02:05".',
        },
      },
      {
        id: 's19-ex2',
        title: 'Turn Rotator with Modulo',
        prompt: 'Given players = ["Maya", "Leo", "Zoe"], loop turn in range(5) and print players[turn % len(players)] so Maya and Leo get 2 turns and Zoe gets 1.',
        starterCode: 'players = ["Maya", "Leo", "Zoe"]\n# Print 5 rotating turns using %\n',
        hints: [
          'for turn in range(5): print(players[turn % len(players)])',
        ],
        check: {
          codeIncludes: ['for ', '%'],
          outputIncludes: ['Maya', 'Leo', 'Zoe'],
          minOutputLines: 5,
          description: 'Rotates cleanly across 5 turns using %.',
        },
      },
      {
        id: 's19-ex3',
        title: 'Challenge: Days Between Dates',
        prompt: 'Import datetime, create d1 = datetime.date(2026, 3, 1) and d2 = datetime.date(2026, 3, 29), compute (d2 - d1).days, and print "28 days (4 weeks)".',
        starterCode: 'import datetime\n# Compute exact days and whole weeks between d1 and d2\n',
        hints: [
          'days = (d2 - d1).days; weeks = days // 7',
        ],
        check: {
          codeIncludes: ['import datetime', '.days'],
          outputIncludes: ['28 days (4 weeks)'],
          description: 'Computes 28 days (4 weeks) using datetime subtraction.',
        },
      },
    ],
    homework: {
      title: 'World 3 Mini-Project: Study Sprint & Schedule Planner',
      prompt: 'Combine World 3 skills (dicts, return functions, modulo, and datetime)! Write format_hms(seconds), store 4 study tasks with seconds in a dict, compute total duration formatted as H:MM:SS, and print a 4-session schedule spaced every 3 days starting from today using datetime.timedelta!',
      starterCode: 'import datetime\n# World 3 Mini-Project: Study Sprint & Schedule Planner\n',
      checklist: [
        'Uses // and % inside format_hms(seconds) with return',
        'Uses datetime.date.today() and timedelta(days=...)',
        'Prints total time and 4 formatted session dates',
      ],
      isSectionProject: true,
    },
    quiz: [
      {
        id: 's19-q1',
        question: 'If it is 22:00 on a 24-hour clock, what hour is `(22 + 9) % 24`?',
        options: ['31', '7', '9', '1'],
        correctIndex: 1,
        hint: '31 - 24 = ?',
        explanation: '31 % 24 = 7, which is 7:00 AM the next morning.',
      },
      {
        id: 's19-q2',
        question: 'If `players = ["A", "B", "C"]`, what is `players[7 % 3]`?',
        options: ['"A"', '"B"', '"C"', 'IndexError'],
        correctIndex: 1,
        hint: 'What is 7 % 3?',
        explanation: '7 % 3 is 1, and players[1] is "B".',
      },
      {
        id: 's19-q3',
        question: 'What does `datetime.date(2026, 5, 10) - datetime.date(2026, 5, 1)` return?',
        options: ['9 (an int)', 'A timedelta object with .days == 9', '"9 days"', 'TypeError'],
        correctIndex: 1,
        hint: 'Subtracting two dates yields a timedelta.',
        explanation: 'Date subtraction returns a datetime.timedelta whose .days property is 9.',
      },
      {
        id: 's19-q4',
        question: 'What does `strftime("%Y-%m-%d")` format a date as?',
        options: ['DD/MM/YY', 'YYYY-MM-DD (e.g., 2026-12-26)', 'Month Day', 'Seconds since 1970'],
        correctIndex: 1,
        hint: '%Y is 4-digit year, %m is month, %d is day.',
        explanation: 'It produces ISO format like 2026-12-26.',
      },
      {
        id: 's19-q5',
        question: 'How many minutes are left over after extracting whole hours from 195 minutes (`195 % 60`)?',
        options: ['3', '15', '35', '45'],
        correctIndex: 1,
        hint: '60 * 3 = 180.',
        explanation: '195 - 180 = 15 leftover minutes.',
      },
      {
        id: 's19-q6',
        question: 'Which condition checks if `year` is a multiple of 4 AND NOT a multiple of 100?',
        options: [
          'year % 4 == 0 and year % 100 != 0',
          'year / 4 == 0 or year / 100 != 0',
          'year // 4 == 0 and year % 100 == 0',
          'year % 4 != 0',
        ],
        correctIndex: 0,
        hint: 'Multiple means remainder == 0; not a multiple means remainder != 0.',
        explanation: 'year % 4 == 0 and year % 100 != 0 is the core leap-year rule!',
      },
    ],
  },

  {
    id: 20,
    world: 'World 4: Builder\'s Citadel',
    worldColor: '#f59e0b',
    title: 'Objects and Class Definitions',
    subtitle: 'Encapsulation, __str__, validation in methods, and managing lists of objects',
    estimatedMinutes: 10,
    learningGoals: [
      'Define classes with __init__, attributes, methods, and custom __str__',
      'Protect object state with validation inside methods (e.g., clamping HP >= 0)',
      'Store and loop over a list of custom objects',
    ],
    explanation: [
      {
        heading: 'Custom Printing with __str__',
        body: 'Defining def __str__(self): lets you control how print(my_obj) displays your object! Without __str__, Python prints a cryptic memory address.',
      },
      {
        heading: 'Protecting State Inside Methods',
        body: 'Methods can enforce rules—for example, take_damage(dmg) ensures self.hp never drops below 0 using max(0, self.hp - dmg).',
        tip: 'Every instance method needs self as its first parameter, even if you pass 0 arguments when calling it!',
      },
    ],
    reviewActivity: {
      fromSession: 19,
      prompt: 'Warm-Up (Session 19): Print what hour (24h clock) is 10 hours after 19:00 using % 24 (5).',
      starterCode: 'print((19 + 10) % 24)\n',
      expectedOutputContains: ['5'],
      hint: '(19 + 10) % 24 = 5.',
    },
    tutorExample: {
      title: 'RPG Party with __str__ & Clamped HP',
      description: 'Create a list of Hero objects, call methods on them, and print them cleanly with __str__.',
      code: `class Hero:
    def __init__(self, name, hp=100):
        self.name = name
        self.hp = hp

    def take_damage(self, dmg):
        self.hp = max(0, self.hp - dmg)

    def is_alive(self):
        return self.hp > 0

    def __str__(self):
        return f"{self.name} (HP: {self.hp})"

party = [Hero("Aria", 40), Hero("Leo", 80)]
party[0].take_damage(55)
party[1].take_damage(20)

for h in party:
    print(h, "| Alive:", h.is_alive())
`,
      talkingPoints: [
        'Notice Aria took 55 damage from 40 HP, yet her HP stopped cleanly at 0!',
        'Show how print(h) automatically calls __str__.',
      ],
    },
    exercises: [
      {
        id: 's20-ex1',
        title: 'Wallet Class with Safe Withdraw',
        prompt: 'Create a Wallet class with owner and balance. Add deposit(amt) and spend(amt) (only subtracts if amt <= self.balance, returning True/False). Test depositing 50, spending 30 (True), spending 40 (False), and print balance (20).',
        starterCode: 'class Wallet:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    # Add deposit and spend methods\n',
        hints: [
          'In spend(self, amt): if amt <= self.balance: self.balance -= amt; return True else: return False',
        ],
        check: {
          codeIncludes: ['class Wallet', 'def spend(', 'return '],
          outputIncludes: ['True', 'False', '20'],
          description: 'Enforces balance check in spend() and prints True, False, 20.',
        },
      },
      {
        id: 's20-ex2',
        title: 'Custom __str__ & List of Products',
        prompt: 'Write a Product class with name and price plus __str__ returning "<name>: $<price>". Create a list of 3 Products, print each, and print the total price.',
        starterCode: 'class Product:\n    # Add __init__ and __str__\n    pass\n',
        hints: [
          'def __str__(self): return f"{self.name}: ${self.price}"',
          'total = sum(p.price for p in items)',
        ],
        check: {
          codeIncludes: ['class Product', 'def __str__'],
          minOutputLines: 4,
          description: 'Prints 3 formatted products via __str__ plus the total price.',
        },
      },
      {
        id: 's20-ex3',
        title: 'Challenge: Student Grade Average Class',
        prompt: 'Build a Student class with name and an empty list self.scores = []. Add add_score(s) and average() returning the mean (or 0 if empty). Add 80, 90, 100 to Student("Maya") and print "Maya: 90.0".',
        starterCode: 'class Student:\n    # Initialize name and self.scores = [], add add_score and average\n    pass\n',
        hints: [
          'def average(self): return sum(self.scores) / len(self.scores) if self.scores else 0',
        ],
        check: {
          codeIncludes: ['class Student', 'self.scores', 'def average('],
          outputIncludes: ['Maya: 90.0'],
          description: 'Tracks scores inside Student object and prints "Maya: 90.0".',
        },
      },
    ],
    homework: {
      title: 'Mini Pet Shelter Class System',
      prompt: 'Design a Pet class (name, species, adopted=False, energy=50) with play(), feed(amt), adopt(), and __str__(). Create a list of 3 pets, adopt 1, play/feed them, and print a shelter report showing only available (not adopted) pets.',
      starterCode: '# Mini Pet Shelter Class System\n',
      checklist: [
        'Uses __init__, __str__, and at least 3 methods',
        'Stores multiple Pet objects in a list',
        'Filters and prints available vs adopted pets',
      ],
    },
    quiz: [
      {
        id: 's20-q1',
        question: 'What special method controls what `print(my_object)` displays?',
        options: ['__print__', '__show__', '__str__', '__text__'],
        correctIndex: 2,
        hint: 'Short for "string".',
        explanation: '__str__(self) returns the human-readable string representation of an object.',
      },
      {
        id: 's20-q2',
        question: 'What happens if you forget `self` as the first parameter of a class method `def bark():` and call `dog.bark()`?',
        options: ['Runs normally', 'TypeError (1 positional argument was given)', 'NameError', 'SyntaxError'],
        correctIndex: 1,
        hint: 'Python automatically passes dog as the first argument!',
        explanation: 'Python passes the instance as the first argument, causing TypeError if self is missing.',
      },
      {
        id: 's20-q3',
        question: 'If `p1 = Pet("A")` and `p2 = Pet("B")`, does changing `p1.energy = 10` change `p2.energy`?',
        options: ['Yes', 'No, each instance has its own attributes on self', 'Only if both are dogs', 'Causes an error'],
        correctIndex: 1,
        hint: 'Each object is an independent instance.',
        explanation: 'Instance attributes stored on self belong strictly to that individual object.',
      },
      {
        id: 's20-q4',
        question: 'What does `self.hp = max(0, self.hp - dmg)` accomplish?',
        options: [
          'Sets hp to 0 always',
          'Prevents hp from ever dropping below 0',
          'Doubles damage',
          'Adds damage to hp',
        ],
        correctIndex: 1,
        hint: 'max(0, -15) returns 0.',
        explanation: 'Clamping with max(0, ...) guarantees hp stays >= 0.',
      },
      {
        id: 's20-q5',
        question: 'Can you store custom class objects inside a Python list or dictionary?',
        options: ['No', 'Yes, objects are first-class values like any other type', 'Only in sets', 'Only 1 object per list'],
        correctIndex: 1,
        hint: 'Think of party = [Hero("Aria"), Hero("Leo")].',
        explanation: 'Lists and dicts can freely hold custom class instances.',
      },
      {
        id: 's20-q6',
        question: 'What is the difference between a class and an object (instance)?',
        options: [
          'They are identical',
          'A class is the blueprint; an object is a concrete instance created from that blueprint',
          'An object defines methods; a class holds only numbers',
          'Classes cannot have variables',
        ],
        correctIndex: 1,
        hint: 'Cookie cutter vs cookie!',
        explanation: 'A class defines structure and behavior; each object is an individual instance.',
      },
    ],
  },

  {
    id: 21,
    world: 'World 4: Builder\'s Citadel',
    worldColor: '#f59e0b',
    title: 'Database I: Introduction and Basic Operations',
    subtitle: 'Full CRUD (Create, Read, Update, Delete), PRIMARY KEYs, and executemany()',
    estimatedMinutes: 10,
    learningGoals: [
      'Design SQLite tables with PRIMARY KEY and appropriate column types',
      'Perform full CRUD: INSERT, SELECT, UPDATE, and DELETE with ? parameters',
      'Insert batches cleanly using cur.executemany() and verify with fetchall()',
    ],
    explanation: [
      {
        heading: 'Full CRUD in SQLite',
        body: 'Every database app relies on 4 core operations (CRUD): Create (INSERT INTO), Read (SELECT), Update (UPDATE ... SET ... WHERE ...), and Delete (DELETE FROM ... WHERE ...).',
        tip: 'NEVER forget the WHERE clause in UPDATE or DELETE—without WHERE, SQL updates or deletes EVERY row in the table!',
      },
    ],
    reviewActivity: {
      fromSession: 20,
      prompt: 'Warm-Up (Session 20): Define class Box(w, h) with area() returning w * h and print Box(4, 5).area().',
      starterCode: '# Define Box with area()\n',
      expectedOutputContains: ['20'],
      hint: 'class Box: def __init__(self, w, h): self.w=w; self.h=h; def area(self): return self.w*self.h',
    },
    tutorExample: {
      title: 'Full CRUD Explorer Table',
      description: 'Watch CREATE, INSERT (executemany), UPDATE, DELETE, and SELECT work together.',
      code: `import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, stars INTEGER)")

cur.executemany(
    "INSERT INTO students (name, stars) VALUES (?, ?)",
    [("Maya", 20), ("Leo", 15), ("Zoe", 28)]
)
cur.execute("UPDATE students SET stars = stars + 5 WHERE name = ?", ("Leo",))
cur.execute("DELETE FROM students WHERE name = ?", ("Maya",))
conn.commit()

cur.execute("SELECT id, name, stars FROM students")
for row in cur.fetchall():
    print(row)
conn.close()
`,
      talkingPoints: [
        'Ask what would happen if we omitted WHERE name = ? in the DELETE statement!',
        'Point out stars = stars + 5 updating directly in SQL.',
      ],
    },
    exercises: [
      {
        id: 's21-ex1',
        title: 'Batch Insert & Read with executemany',
        prompt: 'Create table games (title TEXT, rating INTEGER), insert 3 games using cur.executemany(), and print all rows.',
        starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\n# Create table, executemany 3 games, SELECT and print\n',
        hints: [
          'cur.executemany("INSERT INTO games VALUES (?, ?)", [("Chess", 9), ("Maze", 8), ("Quest", 10)])',
        ],
        check: {
          codeIncludes: ['sqlite3', 'executemany', 'SELECT'],
          minOutputLines: 1,
          description: 'Uses executemany to insert 3 games and prints them.',
        },
      },
      {
        id: 's21-ex2',
        title: 'Safe UPDATE and DELETE',
        prompt: 'In the starter inventory table, increase "Potion" qty by 5 using UPDATE, delete "Rusty Key" using DELETE, and print remaining rows.',
        starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE inv (item TEXT, qty INTEGER)")\ncur.executemany("INSERT INTO inv VALUES (?, ?)", [("Potion", 2), ("Rusty Key", 1), ("Torch", 4)])\n# UPDATE Potion to 7 and DELETE Rusty Key, then SELECT and print\n',
        hints: [
          'cur.execute("UPDATE inv SET qty = qty + 5 WHERE item = ?", ("Potion",))',
          'cur.execute("DELETE FROM inv WHERE item = ?", ("Rusty Key",))',
        ],
        check: {
          codeIncludes: ['UPDATE', 'DELETE', 'WHERE'],
          outputIncludes: ['Potion', '7', 'Torch'],
          description: 'Updates Potion to 7, deletes Rusty Key, and prints remaining rows.',
        },
      },
      {
        id: 's21-ex3',
        title: 'Challenge: Fetch One vs Fetch All',
        prompt: 'Insert ("Aria", 95) and ("Ben", 82) into table scores (name TEXT, pts INTEGER). Query ONLY Aria using WHERE name = ? and cur.fetchone(), and print "Aria scored 95".',
        starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE scores (name TEXT, pts INTEGER)")\n# Insert both rows, fetchone for Aria, print "Aria scored 95"\n',
        hints: [
          'cur.execute("SELECT name, pts FROM scores WHERE name = ?", ("Aria",))',
          'name, pts = cur.fetchone(); print(f"{name} scored {pts}")',
        ],
        check: {
          codeIncludes: ['fetchone', 'WHERE'],
          outputIncludes: ['Aria scored 95'],
          description: 'Uses WHERE and fetchone() to print "Aria scored 95".',
        },
      },
    ],
    homework: {
      title: 'Personal Music Library CRUD',
      prompt: 'Create a SQLite table tracks (id INTEGER PRIMARY KEY, title TEXT, artist TEXT, plays INTEGER). Insert 4 tracks with executemany, increment plays on 2 tracks with UPDATE, delete 1 track with DELETE, and print a clean numbered report of remaining tracks.',
      starterCode: 'import sqlite3\n# Personal Music Library CRUD\n',
      checklist: [
        'Uses INTEGER PRIMARY KEY',
        'Demonstrates INSERT (executemany), UPDATE, DELETE, and SELECT',
        'Uses ? placeholders and closes the connection',
      ],
    },
    quiz: [
      {
        id: 's21-q1',
        question: 'What happens if you run `DELETE FROM students` WITHOUT a WHERE clause?',
        options: [
          'Deletes only the first row',
          'Deletes EVERY row in the students table',
          'Raises a SyntaxError',
          'Does nothing',
        ],
        correctIndex: 1,
        hint: 'WHERE limits which rows are affected.',
        explanation: 'Without WHERE, DELETE removes all rows from the table!',
      },
      {
        id: 's21-q2',
        question: 'What is the difference between `cur.fetchone()` and `cur.fetchall()`?',
        options: [
          'fetchone returns a single row tuple (or None); fetchall returns a list of all matching row tuples',
          'fetchall deletes rows',
          'fetchone returns a dictionary',
          'No difference',
        ],
        correctIndex: 0,
        hint: 'One vs all!',
        explanation: 'fetchone() grabs the next single row, while fetchall() returns a list of every remaining row.',
      },
      {
        id: 's21-q3',
        question: 'Why must a 1-item parameter tuple in sqlite3 have a trailing comma: `("Aria",)`?',
        options: [
          'Without the comma, ("Aria") is just a string, not a 1-element tuple',
          'SQLite requires commas at the end of strings',
          'It makes the query run faster',
          'Optional style preference only',
        ],
        correctIndex: 0,
        hint: 'Try type(("Aria")) vs type(("Aria",)) in Python!',
        explanation: 'In Python, ("Aria") is a str; ("Aria",) with a comma is a 1-tuple required by cur.execute().',
      },
      {
        id: 's21-q4',
        question: 'What does `CRUD` stand for in database programming?',
        options: [
          'Create, Read, Update, Delete',
          'Copy, Run, Undo, Debug',
          'Count, Round, Unpack, Display',
          'Class, Return, Union, Dict',
        ],
        correctIndex: 0,
        hint: 'The 4 basic data operations.',
        explanation: 'CRUD stands for Create (INSERT), Read (SELECT), Update (UPDATE), and Delete (DELETE).',
      },
      {
        id: 's21-q5',
        question: 'What does `cur.executemany()` let you do?',
        options: [
          'Connect to many databases at once',
          'Run the same parameterized SQL statement over a list of rows cleanly',
          'Close all tables',
          'Create 10 tables in one line',
        ],
        correctIndex: 1,
        hint: 'Great for batch inserts!',
        explanation: 'executemany() runs a SQL template once for each tuple in a sequence.',
      },
      {
        id: 's21-q6',
        question: 'What does `sqlite3.connect(":memory:")` create?',
        options: [
          'A temporary fast database stored in RAM for testing',
          'A file named memory.txt on Desktop',
          'A cloud database',
          'An error',
        ],
        correctIndex: 0,
        hint: '":memory:" lives in memory rather than on disk.',
        explanation: 'It creates an in-memory SQLite database that starts fresh each run.',
      },
    ],
  },

  {
    id: 22,
    world: 'World 4: Builder\'s Citadel',
    worldColor: '#f59e0b',
    title: 'Database II: Queries and a Small Project',
    subtitle: 'Compound WHERE (AND/OR), LIKE pattern matching, GROUP BY, and LIMIT',
    estimatedMinutes: 10,
    sectionProjectBadge: 'World 4 Mini-Project',
    learningGoals: [
      'Filter with compound WHERE (AND / OR), LIKE patterns, and LIMIT',
      'Summarize categories using GROUP BY with COUNT(*), SUM(), and AVG()',
      'Wrap SQLite queries cleanly inside a Python class',
    ],
    explanation: [
      {
        heading: 'GROUP BY, LIKE & LIMIT',
        body: 'GROUP BY groups rows by a column so you can compute totals per category (e.g., SELECT genre, COUNT(*) FROM books GROUP BY genre). LIKE "Py%" matches text starting with "Py", and LIMIT 3 returns only the top 3 rows!',
      },
    ],
    reviewActivity: {
      fromSession: 21,
      prompt: 'Warm-Up (Session 21): Create table p (n TEXT), insert ("A",) and ("B",), and print count of rows (2).',
      starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\n# Create, insert 2 rows, print len(cur.fetchall())\n',
      expectedOutputContains: ['2'],
      hint: 'cur.execute("CREATE TABLE p (n TEXT)"); cur.executemany("INSERT INTO p VALUES (?)", [("A",), ("B",)]); cur.execute("SELECT * FROM p"); print(len(cur.fetchall()))',
    },
    tutorExample: {
      title: 'Category Analytics with GROUP BY & LIMIT',
      description: 'Run real SQL analytics: GROUP BY, AVG, LIKE, and top-2 LIMIT!',
      code: `import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE courses (title TEXT, track TEXT, stars INTEGER)")
cur.executemany("INSERT INTO courses VALUES (?, ?, ?)", [
    ("Python Basics", "Code", 40),
    ("Python SQL", "Code", 55),
    ("Robotics 1", "Tech", 48),
    ("Web Design", "Design", 35),
    ("Game Art", "Design", 42),
])

print("--- By Track (GROUP BY) ---")
cur.execute("SELECT track, COUNT(*), AVG(stars) FROM courses GROUP BY track")
for row in cur.fetchall():
    print(row)

print("--- Top 2 Python Courses ---")
cur.execute("SELECT title, stars FROM courses WHERE title LIKE 'Python%' ORDER BY stars DESC LIMIT 2")
print(cur.fetchall())
conn.close()
`,
      talkingPoints: [
        'Explain how % inside SQL LIKE works as a wildcard (different from Python modulo!).',
        'Show how GROUP BY collapses 5 rows into 3 track summaries.',
      ],
    },
    exercises: [
      {
        id: 's22-ex1',
        title: 'Compound WHERE + LIMIT',
        prompt: 'Query items where category = "Gear" AND price <= 20, ordered by price DESC, LIMIT 2, and print the result.',
        starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE store (name TEXT, category TEXT, price INTEGER)")\ncur.executemany("INSERT INTO store VALUES (?, ?, ?)", [("Rope", "Gear", 10), ("Tent", "Gear", 45), ("Lantern", "Gear", 18), ("Compass", "Gear", 15), ("Apple", "Food", 3)])\n# SELECT name, price WHERE category="Gear" AND price <= 20 ORDER BY price DESC LIMIT 2\n',
        hints: [
          'cur.execute("SELECT name, price FROM store WHERE category = ? AND price <= ? ORDER BY price DESC LIMIT 2", ("Gear", 20))',
        ],
        check: {
          codeIncludes: ['WHERE', 'AND', 'ORDER BY', 'LIMIT'],
          outputIncludes: ['Lantern', 'Compass'],
          description: 'Returns Lantern (18) and Compass (15) using AND, ORDER BY, LIMIT.',
        },
      },
      {
        id: 's22-ex2',
        title: 'GROUP BY Team Totals',
        prompt: 'Use SELECT team, SUM(pts) FROM scores GROUP BY team ORDER BY SUM(pts) DESC to print each team\'s total ("Red" -> 35, "Blue" -> 25).',
        starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE scores (team TEXT, pts INTEGER)")\ncur.executemany("INSERT INTO scores VALUES (?, ?)", [("Red", 15), ("Blue", 25), ("Red", 20)])\n# Run GROUP BY query and print results\n',
        hints: [
          'cur.execute("SELECT team, SUM(pts) FROM scores GROUP BY team ORDER BY SUM(pts) DESC")',
        ],
        check: {
          codeIncludes: ['GROUP BY', 'SUM('],
          outputIncludes: ['Red', '35', 'Blue', '25'],
          description: 'Groups by team and prints Red: 35 and Blue: 25.',
        },
      },
      {
        id: 's22-ex3',
        title: 'Challenge: LIKE Search Query',
        prompt: 'Find all books whose title starts with "Python" using WHERE title LIKE "Python%" and print their count (2).',
        starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE books (title TEXT)")\ncur.executemany("INSERT INTO books VALUES (?)", [("Python 101",), ("SQL Guide",), ("Python Games",)])\n# Use LIKE "Python%" and print count\n',
        hints: [
          'cur.execute("SELECT COUNT(*) FROM books WHERE title LIKE ?", ("Python%",))',
          'print(cur.fetchone()[0])',
        ],
        check: {
          codeIncludes: ['LIKE'],
          outputIncludes: ['2'],
          description: 'Uses LIKE "Python%" and prints 2.',
        },
      },
    ],
    homework: {
      title: 'World 4 Mini-Project: School Library Database Manager',
      prompt: 'Combine classes (Session 20) + SQLite analytics (Sessions 21–22)! Build a LibraryDB class with add_book(title, genre, pages), search_title(prefix) using LIKE, genre_stats() using GROUP BY genre with COUNT(*) and AVG(pages), and top_longest(limit=3). Insert at least 6 books and run all methods!',
      starterCode: 'import sqlite3\n\nclass LibraryDB:\n    def __init__(self):\n        self.conn = sqlite3.connect(":memory:")\n        self.cur = self.conn.cursor()\n        self.cur.execute("CREATE TABLE books (title TEXT, genre TEXT, pages INTEGER)")\n    # Add your methods below\n',
      checklist: [
        'Wraps SQLite in a clean Python class',
        'Uses LIKE, GROUP BY, COUNT/AVG, ORDER BY DESC, and LIMIT',
        'Inserts 6+ books and displays formatted results',
      ],
      isSectionProject: true,
    },
    quiz: [
      {
        id: 's22-q1',
        question: 'What does `WHERE name LIKE "Ma%"` match in SQL?',
        options: [
          'Only the exact string "Ma%"',
          'Any name starting with "Ma" (like "Maya" or "Mark")',
          'Any name ending with "Ma"',
          'Numbers divisible by Ma',
        ],
        correctIndex: 1,
        hint: 'In SQL LIKE, % is a wildcard matching any 0 or more characters.',
        explanation: '"Ma%" matches any string that starts with "Ma".',
      },
      {
        id: 's22-q2',
        question: 'Which SQL clause lets you compute `AVG(score)` separately for each `grade_level`?',
        options: ['ORDER BY grade_level', 'GROUP BY grade_level', 'LIMIT grade_level', 'SPLIT BY grade_level'],
        correctIndex: 1,
        hint: 'It groups rows sharing the same value.',
        explanation: 'GROUP BY groups rows by column value so aggregates like AVG/COUNT/SUM run per group.',
      },
      {
        id: 's22-q3',
        question: 'What does `ORDER BY points DESC LIMIT 3` return?',
        options: [
          'The 3 lowest-scoring rows',
          'The 3 highest-scoring rows',
          'All rows with points == 3',
          'Deletes 3 rows',
        ],
        correctIndex: 1,
        hint: 'DESC puts highest first; LIMIT 3 keeps only the top 3.',
        explanation: 'Sorting descending and limiting to 3 returns the top 3 rows.',
      },
      {
        id: 's22-q4',
        question: 'In a SQL SELECT query, what is the correct clause order?',
        options: [
          'SELECT -> FROM -> WHERE -> GROUP BY -> ORDER BY -> LIMIT',
          'FROM -> SELECT -> LIMIT -> WHERE',
          'SELECT -> ORDER BY -> WHERE -> FROM',
          'WHERE -> SELECT -> FROM',
        ],
        correctIndex: 0,
        hint: 'Pick columns, pick table, filter rows, group, sort, limit.',
        explanation: 'SQL requires SELECT ... FROM ... WHERE ... GROUP BY ... ORDER BY ... LIMIT.',
      },
      {
        id: 's22-q5',
        question: 'Which condition matches rows where price is between 10 and 20 inclusive?',
        options: [
          'WHERE price >= 10 AND price <= 20',
          'WHERE price >= 10 OR price <= 20',
          'WHERE price == 10 && 20',
          'WHERE price < 10 AND price > 20',
        ],
        correctIndex: 0,
        hint: 'Both boundaries must hold at the same time (AND).',
        explanation: 'price >= 10 AND price <= 20 (or price BETWEEN 10 AND 20) requires both bounds.',
      },
      {
        id: 's22-q6',
        question: 'What does `SELECT COUNT(*) FROM tasks WHERE done = 1` return?',
        options: [
          'All completed task rows',
          'A single number: how many tasks have done = 1',
          'A list of task names',
          'Always 1',
        ],
        correctIndex: 1,
        hint: 'COUNT(*) aggregates matching rows into a count.',
        explanation: 'It returns the total count of rows matching WHERE done = 1.',
      },
    ],
  },

  {
    id: 35,
    world: 'World 7: Summit Finale',
    worldColor: '#ec4899',
    title: 'Review and Combine Course Topics',
    subtitle: 'Cross-topic mastery: strings, collections, functions, exceptions, files, OOP, regex & SQLite',
    estimatedMinutes: 10,
    learningGoals: [
      'Solve multi-step challenges combining 4–6 course topics from Sessions 1–34',
      'Spot subtle bugs across scope, mutability, recursion, exceptions, and SQL',
      'Architect and prototype your Session 36 Final Capstone Project',
    ],
    explanation: [
      {
        heading: 'Thinking Like a Software Engineer',
        body: 'Great programmers combine small tools: clean input with string/regex methods, guard edge cases with try/except, model entities with OOP classes, store & query records with JSON/SQLite, and summarize with Counter & statistics.',
      },
    ],
    reviewActivity: {
      fromSession: 34,
      prompt: 'Warm-Up (Session 34): Use collections.Counter on ["a", "b", "a", "a"] and print most_common(1).',
      starterCode: 'from collections import Counter\n# Print most_common(1)\n',
      expectedOutputContains: ["('a', 3)"],
      hint: 'print(Counter(["a", "b", "a", "a"]).most_common(1))',
    },
    tutorExample: {
      title: 'All-In-One Quest Tracker',
      description: 'Combines classes, string cleaning, datetime, loops, and SQLite in one compact program.',
      code: `import datetime
import sqlite3

class Quest:
    def __init__(self, title, points):
        self.title = title.strip().title()
        self.points = points
        self.date = datetime.date.today().strftime("%Y-%m-%d")

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE quests (title TEXT, points INTEGER, logged TEXT)")

quests = [Quest("  learn loops ", 20), Quest("build sql app", 35), Quest("master classes", 30)]
for q in quests:
    cur.execute("INSERT INTO quests VALUES (?, ?, ?)", (q.title, q.points, q.date))

cur.execute("SELECT title, points, logged FROM quests WHERE points >= 25 ORDER BY points DESC")
for row in cur.fetchall():
    print(f"[{row[2]}] {row[0]} (+{row[1]} pts)")
conn.close()
`,
      talkingPoints: [
        'Challenge the student to name 6 different course sessions represented in this script!',
        'Plan the Session 36 Final Project architecture together.',
      ],
    },
    exercises: [
      {
        id: 's35-ex1',
        title: 'Clean, Deduplicate & Rank',
        prompt: 'Write top_unique(names) that takes ["  maya ", "LEO", "maya", "zoe", "Leo"], cleans with .strip().title(), removes duplicates with set(), sorts alphabetically, and returns the list. Print it -> ["Leo", "Maya", "Zoe"].',
        starterCode: 'def top_unique(names):\n    # Clean, deduplicate, sort, and return\n    pass\n\nprint(top_unique(["  maya ", "LEO", "maya", "zoe", "Leo"]))\n',
        hints: [
          'cleaned = {n.strip().title() for n in names}; return sorted(cleaned)',
        ],
        check: {
          codeIncludes: ['def top_unique(', 'return '],
          outputIncludes: ["'Leo'", "'Maya'", "'Zoe'"],
          description: 'Cleans, deduplicates, and returns ["Leo", "Maya", "Zoe"].',
        },
      },
      {
        id: 's35-ex2',
        title: 'Class + Event Bus Combo',
        prompt: 'Create a Scoreboard class (points=0, add(n), reset()) and connect its methods to an events dict {"add": sb.add, "reset": sb.reset}. Trigger add(15), add(20), reset(), add(12) and print sb.points (12).',
        starterCode: 'class Scoreboard:\n    def __init__(self):\n        self.points = 0\n    # Add add(self, n) and reset(self)\n',
        hints: [
          'events = {"add": sb.add, "reset": sb.reset}',
          'events["add"](15); events["add"](20); events["reset"](); events["add"](12); print(sb.points)',
        ],
        check: {
          codeIncludes: ['class Scoreboard', 'def add(', 'def reset('],
          outputIncludes: ['12'],
          description: 'Dispatches class methods via an event dict and prints 12.',
        },
      },
      {
        id: 's35-ex3',
        title: 'Challenge: Datetime + SQLite Log',
        prompt: 'Create SQLite table logs (msg TEXT, day TEXT), insert 2 messages stamped with datetime.date.today().strftime("%Y-%m-%d"), and print the row count (2) and first message.',
        starterCode: 'import datetime\nimport sqlite3\n# Create table, insert 2 dated rows, query and print\n',
        hints: [
          'today = datetime.date.today().strftime("%Y-%m-%d")',
        ],
        check: {
          codeIncludes: ['import datetime', 'import sqlite3', 'strftime'],
          outputIncludes: ['2'],
          description: 'Combines datetime and sqlite3 to log and query 2 rows.',
        },
      },
    ],
    homework: {
      title: 'Final Project Architecture & Prototype',
      prompt: 'Draft your Final Project plan in comments AND write a working prototype containing at least 1 class, 2 helper functions with return values, and 1 SQLite table with a WHERE or ORDER BY query.',
      starterCode: '# Final Project Theme:\n# Planned Features:\n# Prototype below:\n',
      checklist: [
        'Clear theme and feature plan in comments',
        'Working class + returning helper functions + SQLite table',
        'Runs cleanly with zero errors',
      ],
    },
    quiz: [
      {
        id: 's35-q1',
        question: 'Which data structure gives O(1) fast lookup by a named key like "student_id"?',
        options: ['list', 'dict', 'int', 'str'],
        correctIndex: 1,
        hint: 'Key -> value mapping.',
        explanation: 'Dictionaries map keys directly to values for fast lookup.',
      },
      {
        id: 's35-q2',
        question: 'What is the output of `len({n.lower() for n in ["Cat", "cat", "DOG"]})`?',
        options: ['3', '2', '1', 'TypeError'],
        correctIndex: 1,
        hint: '"Cat".lower() and "cat".lower() are identical inside a set!',
        explanation: 'The set contains {"cat", "dog"}, so its length is 2.',
      },
      {
        id: 's35-q3',
        question: 'Which statement about mutable vs immutable types in Python is TRUE?',
        options: [
          'Strings and tuples are mutable; lists are immutable',
          'Lists, dicts, and sets are mutable; ints, floats, strings, and tuples are immutable',
          'Everything in Python is immutable',
          'Only integers are mutable',
        ],
        correctIndex: 1,
        hint: 'Can you do my_list[0] = 5? Yes. Can you do my_str[0] = "A"? No!',
        explanation: 'Lists, dicts, and sets can be modified in place; ints, floats, strings, and tuples cannot.',
      },
      {
        id: 's35-q4',
        question: 'What does this code print?',
        codeSnippet: 'def f(x, y=2):\n    return x ** y\nprint(f(3) + f(2, 3))',
        options: ['15', '17', '14', '25'],
        correctIndex: 1,
        hint: 'f(3) = 3**2 = 9; f(2, 3) = 2**3 = 8.',
        explanation: '9 + 8 = 17.',
      },
      {
        id: 's35-q5',
        question: 'When combining a class with SQLite, where is the best place to run `CREATE TABLE IF NOT EXISTS ...`?',
        options: ['Inside __init__ when the database manager object is created', 'Inside a comment', 'After conn.close()', 'Inside print()'],
        correctIndex: 0,
        hint: 'Set up the table once when initializing the object.',
        explanation: 'Running CREATE TABLE IF NOT EXISTS inside __init__ guarantees the table is ready for all methods.',
      },
      {
        id: 's35-q6',
        question: 'What is the smartest debugging approach when a 40-line program gives the wrong number?',
        options: [
          'Rewrite from scratch blindly',
          'Trace variable values step by step to isolate the first line where actual != expected',
          'Remove all functions',
          'Change random operators',
        ],
        correctIndex: 1,
        hint: 'Use Code Tracing Mode!',
        explanation: 'Stepping through execution reveals the exact line where logic diverges.',
      },
    ],
  },

  {
    id: 36,
    world: 'World 7: Summit Finale',
    worldColor: '#ec4899',
    title: 'Final Project and Final Exam',
    subtitle: 'Capstone Python application combining all 7 Worlds + comprehensive 15-question Final Exam',
    estimatedMinutes: 10,
    sectionProjectBadge: 'Final Capstone Project',
    learningGoals: [
      'Build and present a complete Python capstone project combining 6+ course topics',
      'Pass the comprehensive 15-question Coding Adventure 1 Final Exam',
      'Review your Progress Report and celebrate completing all 36 sessions!',
    ],
    explanation: [
      {
        heading: 'Welcome to the Summit!',
        body: 'You have mastered all 36 sessions of Coding Adventure 1—from Python basics and loops to functions, exceptions, files/JSON, OOP inheritance, generators, decorators, regex, and SQLite. Finish your capstone drills, submit your Final Project, and conquer the 15-question Final Exam!',
      },
    ],
    reviewActivity: {
      fromSession: 35,
      prompt: 'Final Warm-Up: Print "Summit 2026" along with today\'s formatted date (%Y-%m-%d) using datetime.',
      starterCode: 'import datetime\n# Print Summit 2026 + today\'s date\n',
      expectedOutputContains: ['Summit 2026'],
      hint: 'print("Summit 2026 -", datetime.date.today().strftime("%Y-%m-%d"))',
    },
    tutorExample: {
      title: 'Capstone Reference: Habit Tracker App',
      description: 'A complete mini-application combining class, datetime, SQLite GROUP BY, modulo, and formatting.',
      code: `import datetime
import sqlite3

class HabitApp:
    def __init__(self):
        self.conn = sqlite3.connect(":memory:")
        self.cur = self.conn.cursor()
        self.cur.execute("CREATE TABLE habits (name TEXT, minutes INTEGER, day TEXT)")

    def log(self, name, minutes):
        day = datetime.date.today().strftime("%Y-%m-%d")
        self.cur.execute("INSERT INTO habits VALUES (?, ?, ?)", (name.strip().title(), minutes, day))
        self.conn.commit()

    def report(self):
        self.cur.execute("SELECT name, SUM(minutes) FROM habits GROUP BY name ORDER BY SUM(minutes) DESC")
        rows = self.cur.fetchall()
        total = 0
        print("=== HABIT REPORT ===")
        for name, mins in rows:
            total += mins
            print(f"- {name}: {mins // 60}h {mins % 60}m")
        print(f"Grand Total: {total // 60}h {total % 60}m")

app = HabitApp()
app.log("python coding", 45)
app.log("python coding", 35)
app.log("reading", 40)
app.report()
`,
      talkingPoints: [
        'Walk through how GROUP BY summed the two "Python Coding" logs into 80m (1h 20m)!',
        'Review the student\'s capstone project together and leave final encouraging notes.',
      ],
    },
    exercises: [
      {
        id: 's36-ex1',
        title: 'Capstone Module 1: Full Stats Dictionary',
        prompt: 'Write analyze(nums) returning a dict with "count", "min", "max", and "avg" (rounded to 1 decimal), returning {} if nums is empty. Print analyze([75, 90, 85, 100]).',
        starterCode: 'def analyze(nums):\n    if not nums:\n        return {}\n    # Return dict with count, min, max, avg\n    pass\n\nprint(analyze([75, 90, 85, 100]))\n',
        hints: [
          'return {"count": len(nums), "min": min(nums), "max": max(nums), "avg": round(sum(nums)/len(nums), 1)}',
        ],
        check: {
          codeIncludes: ['def analyze(', 'return '],
          outputIncludes: ['4', '75', '100', '87.5'],
          description: 'Returns stats dict with count 4, min 75, max 100, avg 87.5.',
        },
      },
      {
        id: 's36-ex2',
        title: 'Capstone Module 2: Class + Validation',
        prompt: 'Create a QuizTracker class with total=0 and correct=0, a record(is_right) method, and a pct() method returning round(100 * correct / total, 1) (or 0 if total == 0). Record True, True, False, True and print pct() (75.0).',
        starterCode: 'class QuizTracker:\n    # Implement __init__, record(is_right), and pct()\n    pass\n',
        hints: [
          'def record(self, is_right): self.total += 1; self.correct += 1 if is_right else 0',
        ],
        check: {
          codeIncludes: ['class QuizTracker', 'def record(', 'def pct('],
          outputIncludes: ['75.0'],
          description: 'Tracks 3/4 correct answers and prints 75.0.',
        },
      },
      {
        id: 's36-ex3',
        title: 'Capstone Module 3: SQLite Leaderboard',
        prompt: 'Create SQLite table scores (name TEXT, team TEXT, pts INTEGER), insert 4 rows across 2 teams, and run a GROUP BY team query ordered by SUM(pts) DESC to print the winning team and total.',
        starterCode: 'import sqlite3\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\n# Create table, insert 4 rows, query GROUP BY team ORDER BY SUM(pts) DESC\n',
        hints: [
          'cur.execute("SELECT team, SUM(pts) FROM scores GROUP BY team ORDER BY SUM(pts) DESC")',
        ],
        check: {
          codeIncludes: ['sqlite3', 'GROUP BY', 'ORDER BY'],
          minOutputLines: 1,
          description: 'Runs a GROUP BY + ORDER BY leaderboard query in SQLite.',
        },
      },
    ],
    homework: {
      title: 'Coding Adventure 1 — Final Capstone Project',
      prompt: 'Submit your completed Final Project (in the editor or as an attached .py file)! Combine at least 5 topics: cleaned strings, loops/conditionals, returning functions, a custom class, datetime, and SQLite queries.',
      starterCode: '# Coding Adventure 1 — Final Capstone Project\nimport datetime\nimport sqlite3\n\n# Build your capstone project below!\n',
      checklist: [
        'Combines 5+ course topics seamlessly',
        'Clean modular structure (class + methods/functions)',
        'Zero runtime errors and clear console output',
        'Presented and reviewed with your tutor',
      ],
      isFinalProject: true,
    },
    quiz: [
      {
        id: 's36-q1',
        question: 'What is the output of `print(2 + 3 * 2 ** 3)`?',
        options: ['40', '26', '64', '14'],
        correctIndex: 1,
        hint: 'PEMDAS: ** first (8), then * (24), then + (26).',
        explanation: '2 ** 3 = 8, 3 * 8 = 24, 2 + 24 = 26.',
      },
      {
        id: 's36-q2',
        question: 'What does `print(17 // 5, 17 % 5)` output?',
        options: ['3.4 2', '3 2', '2 3', '3 5'],
        correctIndex: 1,
        hint: '// is floor division; % is remainder.',
        explanation: '17 // 5 = 3 and 17 % 5 = 2.',
      },
      {
        id: 's36-q3',
        question: 'What does `"  Python  ".strip().lower()[::-1]` evaluate to?',
        options: ['"python"', '"nohtyp"', '"NOHTYP"', '"  nohtyp  "'],
        correctIndex: 1,
        hint: 'Strip spaces, lowercase, then reverse.',
        explanation: 'Stripped and lowercased is "python"; reversed is "nohtyp".',
      },
      {
        id: 's36-q4',
        question: 'What does `list(range(10, 2, -3))` produce?',
        options: ['[10, 7, 4]', '[10, 7, 4, 1]', '[10, 8, 6, 4]', '[2, 5, 8]'],
        correctIndex: 0,
        hint: 'Start at 10, subtract 3 each time, stop before 2.',
        explanation: '10 -> 7 -> 4 (next is 1, which is <= 2), so [10, 7, 4].',
      },
      {
        id: 's36-q5',
        question: 'If `grid = [[1, 2], [3, 4], [5, 6]]`, what is `grid[-1][0]`?',
        options: ['1', '3', '5', '6'],
        correctIndex: 2,
        hint: 'grid[-1] is the last row [5, 6].',
        explanation: 'Index 0 of the last row [5, 6] is 5.',
      },
      {
        id: 's36-q6',
        question: 'What prints when `x = 85`?',
        codeSnippet: 'if x >= 60:\n    print("Pass")\nelif x >= 80:\n    print("Great")\nelse:\n    print("Try again")',
        options: ['Great', 'Pass', 'Pass and Great', 'Try again'],
        correctIndex: 1,
        hint: 'Watch the order of conditions!',
        explanation: 'Because 85 >= 60 is checked first and is True, Python prints "Pass" and skips elif.',
      },
      {
        id: 's36-q7',
        question: 'Which value is TRUTHY in Python?',
        options: ['0', '""', '[]', '"0"'],
        correctIndex: 3,
        hint: 'A non-empty string is always truthy.',
        explanation: '"0" has length 1, so it is truthy; 0, "", and [] are all falsy.',
      },
      {
        id: 's36-q8',
        question: 'What does `True or False and False` evaluate to?',
        options: ['False', 'True', 'None', 'SyntaxError'],
        correctIndex: 1,
        hint: 'and runs before or.',
        explanation: 'False and False is False; True or False is True.',
      },
      {
        id: 's36-q9',
        question: 'What does `{1, 2, 3} & {2, 3, 4}` return?',
        options: ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '[2, 3]'],
        correctIndex: 1,
        hint: '& computes set intersection.',
        explanation: '2 and 3 are present in both sets.',
      },
      {
        id: 's36-q10',
        question: 'What does this code print?',
        codeSnippet: 'def calc(a, b=3):\n    return a * b\nprint(calc(4) + calc(2, 5))',
        options: ['22', '18', '14', '26'],
        correctIndex: 0,
        hint: 'calc(4) uses b=3 -> 12; calc(2, 5) -> 10.',
        explanation: '12 + 10 = 22.',
      },
      {
        id: 's36-q11',
        question: 'What does `[n * n for n in [1, 2, 3, 4] if n % 2 == 0]` evaluate to?',
        options: ['[1, 4, 9, 16]', '[4, 16]', '[2, 4]', '[1, 9]'],
        correctIndex: 1,
        hint: 'Filter to even numbers (2, 4), then square each.',
        explanation: '2*2=4 and 4*4=16 -> [4, 16].',
      },
      {
        id: 's36-q12',
        question: 'What does `yield` inside a Python function create?',
        options: [
          'A lazy generator that produces values one at a time',
          'A syntax error',
          'A SQLite table',
          'A permanent global list',
        ],
        correctIndex: 0,
        hint: 'Generators pause and resume on each next() step.',
        explanation: 'Using yield turns a function into a memory-efficient generator.',
      },
      {
        id: 's36-q13',
        question: 'In `try / except / else / finally`, which block ALWAYS runs whether an exception occurred or not?',
        options: ['except', 'else', 'finally', 'try'],
        correctIndex: 2,
        hint: 'Used for guaranteed cleanup.',
        explanation: 'finally always executes after try/except/else.',
      },
      {
        id: 's36-q14',
        question: 'What does `re.findall(r"\\d+", "v3 build 36")` return?',
        options: ['["3", "36"]', '[3, 36]', '["3", "3", "6"]', '"36"'],
        correctIndex: 0,
        hint: '\\d+ grabs consecutive digits as strings.',
        explanation: 're.findall returns matching substrings: ["3", "36"].',
      },
      {
        id: 's36-q15',
        question: 'Which SQL query finds the top 3 students with `stars >= 50`, sorted highest first?',
        options: [
          'SELECT name, stars FROM students WHERE stars >= 50 ORDER BY stars DESC LIMIT 3',
          'GET name FROM students IF stars >= 50 TOP 3',
          'SELECT name FROM students LIMIT 3 WHERE stars >= 50',
          'SELECT name FROM students GROUP BY stars >= 50',
        ],
        correctIndex: 0,
        hint: 'Follow SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT.',
        explanation: 'SELECT ... FROM ... WHERE ... ORDER BY ... DESC LIMIT 3 is valid SQL.',
      },
    ],
  },
];
