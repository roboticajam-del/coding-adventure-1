import { SessionContent } from '../types';

export const SESSIONS_PART_6: SessionContent[] = [
  {
    id: 29,
    world: 'World 6: Advanced Builders',
    worldColor: '#6366f1',
    title: 'OOP Inheritance, super(), and Polymorphism',
    subtitle: 'Reusing parent classes, overriding methods, super().__init__(), and polymorphic loops',
    estimatedMinutes: 10,
    learningGoals: [
      'Create child classes that inherit attributes and methods from a parent class',
      'Use super().__init__(...) to extend a parent constructor cleanly',
      'Override methods in subclasses to achieve polymorphism across a shared interface',
    ],
    explanation: [
      {
        heading: 'Inheritance & super()',
        body: 'Inheritance lets a subclass (class Dog(Animal):) automatically get everything from Animal, then add or customize its own behavior! Use super().__init__(name) to let the parent initialize shared fields.',
      },
      {
        heading: 'Polymorphism ("Many Forms")',
        body: 'When Dog and Cat both override speak(), you can loop over pets = [Dog("Milo"), Cat("Luna")] and call pet.speak() on every item—each object responds in its own way!',
      },
    ],
    reviewActivity: {
      fromSession: 28,
      prompt: 'Warm-Up (Session 28): Parse \'{"level": 29}\' with json.loads() and print 29.',
      starterCode: 'import json\n# Parse JSON string and print 29\n',
      expectedOutputContains: ['29'],
      hint: 'print(json.loads(\'{"level": 29}\')["level"])',
    },
    tutorExample: {
      title: 'Animal Kingdom Polymorphism',
      description: 'Watch super() initialize shared attributes and polymorphism call each subclass\'s speak().',
      code: `class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "..."

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed
    def speak(self):
        return f"{self.name} ({self.breed}) says Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says Meow!"

for pet in [Dog("Milo", "Beagle"), Cat("Luna")]:
    print(pet.speak())
`,
      talkingPoints: [
        'Point out how Cat did not even need its own __init__—it inherited Animal.__init__!',
        'Show isinstance(Dog("Milo", "Beagle"), Animal) is True.',
      ],
    },
    exercises: [
      {
        id: 's29-ex1',
        title: 'Vehicle & ElectricCar Subclass',
        prompt: 'Define Vehicle(brand) with info() returning "<brand> vehicle". Define ElectricCar(Vehicle) adding battery_kwh via super().__init__(brand) and overriding info() to return "<brand> EV (<battery_kwh> kWh)". Print ElectricCar("Nova", 75).info().',
        starterCode: 'class Vehicle:\n    def __init__(self, brand):\n        self.brand = brand\n    def info(self):\n        return f"{self.brand} vehicle"\n\n# Define ElectricCar(Vehicle) using super()\n',
        hints: [
          'super().__init__(brand); self.battery_kwh = battery_kwh',
        ],
        check: {
          codeIncludes: ['class ElectricCar(Vehicle)', 'super().__init__'],
          outputIncludes: ['Nova EV (75 kWh)'],
          description: 'Uses inheritance + super() to print "Nova EV (75 kWh)".',
        },
      },
      {
        id: 's29-ex2',
        title: 'Polymorphic Shapes Area',
        prompt: 'Create Shape base class, plus Rect(w, h) and Square(side) subclasses each with an area() method. Loop over [Rect(3, 4), Square(5)] and print the total area (12 + 25 = 37).',
        starterCode: 'class Shape:\n    def area(self):\n        return 0\n\n# Define Rect and Square subclasses and sum their areas\n',
        hints: [
          'total = sum(s.area() for s in [Rect(3, 4), Square(5)]); print(total)',
        ],
        check: {
          codeIncludes: ['class Rect(Shape)', 'class Square(Shape)'],
          outputIncludes: ['37'],
          description: 'Computes polymorphic total area 37.',
        },
      },
      {
        id: 's29-ex3',
        title: 'Challenge: isinstance() Type Checker',
        prompt: 'Given class User and class Admin(User), create a = Admin() and print isinstance(a, Admin) (True) and isinstance(a, User) (True).',
        starterCode: 'class User:\n    pass\nclass Admin(User):\n    pass\n# Create Admin() and print both isinstance checks\n',
        hints: [
          'a = Admin(); print(isinstance(a, Admin), isinstance(a, User))',
        ],
        check: {
          codeIncludes: ['isinstance('],
          outputIncludes: ['True'],
          description: 'Verifies subclass is an instance of both Admin and User.',
        },
      },
    ],
    homework: {
      title: 'RPG Character Class Hierarchy',
      prompt: 'Create a base Character(name, hp) class and two subclasses: Warrior(Character) (adds armor) and Mage(Character) (adds mana). Override attack() in each subclass and simulate a polymorphic party loop calling attack() on 3 characters.',
      starterCode: '# RPG Character Class Hierarchy\n',
      checklist: [
        'Base class + 2 subclasses using super().__init__',
        'Each subclass overrides attack()',
        'Loops polymorphically over a mixed party list',
      ],
    },
    quiz: [
      {
        id: 's29-q1',
        question: 'What does `super().__init__(name)` do inside a child class?',
        options: [
          'Deletes the parent class',
          'Calls the parent class\'s __init__ method to initialize inherited attributes',
          'Creates a global variable',
          'Imports a module',
        ],
        correctIndex: 1,
        hint: 'super() refers to the superclass (parent).',
        explanation: 'super().__init__(...) delegates shared setup to the parent constructor.',
      },
      {
        id: 's29-q2',
        question: 'What is "method overriding"?',
        options: [
          'Defining a method in a child class with the same name as a parent method to customize its behavior',
          'Deleting a method',
          'Calling a method twice',
          'Using *args',
        ],
        correctIndex: 0,
        hint: 'Like Dog replacing Animal.speak().',
        explanation: 'Overriding lets a subclass provide its own implementation of an inherited method.',
      },
      {
        id: 's29-q3',
        question: 'If `class Dog(Animal): pass` and `d = Dog()`, what is `isinstance(d, Animal)`?',
        options: ['False', 'True', 'TypeError', 'None'],
        correctIndex: 1,
        hint: 'Every Dog IS an Animal!',
        explanation: 'isinstance() returns True for both the object\'s own class and any parent class.',
      },
      {
        id: 's29-q4',
        question: 'What is polymorphism in OOP?',
        options: [
          'Writing code in multiple files',
          'Different classes sharing the same method name so one loop can work on all of them',
          'Having multiple variables with the same name',
          'Using while loops only',
        ],
        correctIndex: 1,
        hint: '"Poly" = many, "morph" = forms.',
        explanation: 'Polymorphism lets uniform code call .speak() or .area() on different object types.',
      },
      {
        id: 's29-q5',
        question: 'If a child class does NOT define its own `__init__`, what happens when you create an instance?',
        options: [
          'Raises TypeError',
          'It automatically inherits and runs the parent\'s __init__',
          'Attributes are all None',
          'SyntaxError',
        ],
        correctIndex: 1,
        hint: 'Remember Cat(Animal) in the example!',
        explanation: 'Subclasses inherit their parent\'s __init__ automatically if not overridden.',
      },
      {
        id: 's29-q6',
        question: 'Which syntax defines `Cat` as a subclass of `Animal`?',
        options: ['class Cat extends Animal:', 'class Cat(Animal):', 'class Cat -> Animal:', 'subclass Cat of Animal:'],
        correctIndex: 1,
        hint: 'Python puts the parent class inside parentheses.',
        explanation: 'class Child(Parent): is Python\'s inheritance syntax.',
      },
    ],
  },

  {
    id: 30,
    world: 'World 6: Advanced Builders',
    worldColor: '#6366f1',
    title: 'Encapsulation, @property, and Class/Static Methods',
    subtitle: 'Private attributes (_balance), @property getters/setters, @classmethod, and @staticmethod',
    estimatedMinutes: 10,
    learningGoals: [
      'Protect internal attributes using underscore conventions and @property getters/setters',
      'Track shared class-wide state with class attributes and @classmethod',
      'Add helper utilities to a class with @staticmethod',
    ],
    explanation: [
      {
        heading: 'Encapsulation with @property',
        body: 'Encapsulation hides internal details (like self._temp) and exposes a safe @property getter and @temp.setter that validates changes before saving them!',
      },
      {
        heading: '@classmethod vs @staticmethod',
        body: 'A @classmethod receives cls (the class itself) and can inspect class variables or build alternate constructors. A @staticmethod is a neat helper function grouped inside the class that needs neither self nor cls.',
      },
    ],
    reviewActivity: {
      fromSession: 29,
      prompt: 'Warm-Up (Session 29): Create class A with hi() returning "A" and class B(A) overriding hi() to return "B". Print B().hi().',
      starterCode: '# Define A and subclass B overriding hi()\n',
      expectedOutputContains: ['B'],
      hint: 'class A:\n    def hi(self): return "A"\nclass B(A):\n    def hi(self): return "B"\nprint(B().hi())',
    },
    tutorExample: {
      title: 'Thermostat with @property & Instance Counter',
      description: 'See how @property validates temperature bounds and cls.count tracks every created object!',
      code: `class Thermostat:
    count = 0  # Class attribute shared by all instances

    def __init__(self, temp=22):
        Thermostat.count += 1
        self._temp = temp

    @property
    def temp(self):
        return self._temp

    @temp.setter
    def temp(self, value):
        if 15 <= value <= 30:
            self._temp = value
        else:
            print("Blocked invalid temp:", value)

    @staticmethod
    def c_to_f(c):
        return c * 9 / 5 + 32

t = Thermostat(20)
t.temp = 25
t.temp = 99  # blocked!
print("Temp:", t.temp, "| F:", Thermostat.c_to_f(t.temp), "| Count:", Thermostat.count)
`,
      talkingPoints: [
        'Notice t.temp = 25 looks like normal attribute access, yet runs our validation setter!',
        'Point out why c_to_f is a @staticmethod (it does not use self or cls).',
      ],
    },
    exercises: [
      {
        id: 's30-ex1',
        title: 'Validated @property Score',
        prompt: 'Create a Player class with _score and @property score + @score.setter that ignores negative values. Set p.score = 50, try p.score = -10, and print p.score (50).',
        starterCode: 'class Player:\n    def __init__(self):\n        self._score = 0\n    # Add @property score and @score.setter\n',
        hints: [
          '@property\ndef score(self): return self._score',
          '@score.setter\ndef score(self, val):\n    if val >= 0: self._score = val',
        ],
        check: {
          codeIncludes: ['@property', '.setter'],
          outputIncludes: ['50'],
          description: 'Blocks negative scores via @score.setter and prints 50.',
        },
      },
      {
        id: 's30-ex2',
        title: 'Class Counter with @classmethod',
        prompt: 'Create a Robot class with class attribute total = 0 incremented in __init__, and a @classmethod how_many(cls) returning cls.total. Create 3 Robots and print Robot.how_many() (3).',
        starterCode: 'class Robot:\n    total = 0\n    # Increment Robot.total in __init__ and add @classmethod how_many(cls)\n',
        hints: [
          '@classmethod\ndef how_many(cls): return cls.total',
        ],
        check: {
          codeIncludes: ['@classmethod', 'cls'],
          outputIncludes: ['3'],
          description: 'Tracks 3 Robot instances via @classmethod and prints 3.',
        },
      },
      {
        id: 's30-ex3',
        title: 'Challenge: @staticmethod Helper',
        prompt: 'Add a @staticmethod is_valid_email(s) to class Validator returning ("@" in s and "." in s). Print Validator.is_valid_email("a@b.com") (True) and Validator.is_valid_email("nope") (False).',
        starterCode: 'class Validator:\n    # Add @staticmethod is_valid_email(s)\n    pass\n',
        hints: [
          '@staticmethod\ndef is_valid_email(s): return "@" in s and "." in s',
        ],
        check: {
          codeIncludes: ['@staticmethod'],
          outputIncludes: ['True', 'False'],
          description: 'Uses @staticmethod without creating an instance to print True and False.',
        },
      },
    ],
    homework: {
      title: 'Smart Bank Vault Class',
      prompt: 'Build a Vault class with class attribute total_vaults = 0, private _pin and _balance, @property balance (read-only!), deposit(amt), and @staticmethod is_strong_pin(pin) (checks len(pin) == 4 and pin.isdigit()). Test all features!',
      starterCode: '# Smart Bank Vault Class\n',
      checklist: [
        'Uses @property, @staticmethod, and a class attribute',
        'Protects _balance from direct negative overwrites',
        'Demonstrates strong vs weak PIN check',
      ],
    },
    quiz: [
      {
        id: 's30-q1',
        question: 'What is the main benefit of `@property` and `@name.setter`?',
        options: [
          'They let you add validation logic while keeping clean attribute syntax like obj.temp = 25',
          'They delete attributes automatically',
          'They replace __init__',
          'They make code run in SQLite',
        ],
        correctIndex: 0,
        hint: 'Getters/setters without ugly get_x()/set_x() calls!',
        explanation: '@property provides controlled, validated access with clean dot syntax.',
      },
      {
        id: 's30-q2',
        question: 'What is the first parameter passed to a `@classmethod`?',
        options: ['self', 'cls (the class itself)', 'Nothing', 'args'],
        correctIndex: 1,
        hint: 'Instance methods get self; class methods get...',
        explanation: '@classmethod receives cls, the class object itself.',
      },
      {
        id: 's30-q3',
        question: 'What is the first automatic parameter passed to a `@staticmethod`?',
        options: ['self', 'cls', 'None — it receives only the arguments you explicitly pass', 'super'],
        correctIndex: 2,
        hint: 'Static methods behave like plain functions living inside a class namespace.',
        explanation: '@staticmethod receives neither self nor cls.',
      },
      {
        id: 's30-q4',
        question: 'What does a single leading underscore like `self._balance` signal in Python?',
        options: [
          'It is a SyntaxError',
          'Convention: intended for internal/private use inside the class',
          'It is a constant global',
          'It converts to a string',
        ],
        correctIndex: 1,
        hint: 'Python\'s encapsulation convention.',
        explanation: 'A leading underscore tells other programmers not to touch the attribute directly.',
      },
      {
        id: 's30-q5',
        question: 'Where is a class attribute (like `count = 0` defined directly inside `class Robot:`) shared?',
        options: [
          'Only on the first object',
          'Shared across the class and all instances of that class',
          'Deleted after __init__',
          'Only inside static methods',
        ],
        correctIndex: 1,
        hint: 'Class attributes belong to the class itself.',
        explanation: 'Every instance can read the shared class attribute.',
      },
      {
        id: 's30-q6',
        question: 'If a `@property` has NO `.setter` defined, what happens when someone tries `obj.balance = 500`?',
        options: ['Sets balance to 500', 'Raises AttributeError (read-only property)', 'Prints None', 'Ignored silently'],
        correctIndex: 1,
        hint: 'Without a setter, the property is read-only!',
        explanation: 'Assigning to a getter-only @property raises AttributeError.',
      },
    ],
  },

  {
    id: 31,
    world: 'World 6: Advanced Builders',
    worldColor: '#6366f1',
    title: 'Iterators, Generators (yield), and Comprehensions',
    subtitle: 'Lazy sequences with yield, next(), generator expressions, and dict/set comprehensions',
    estimatedMinutes: 10,
    learningGoals: [
      'Write memory-efficient generator functions using yield instead of building huge lists',
      'Step through iterators manually with iter() and next()',
      'Build dict comprehensions ({k: v for ...}) and generator expressions ((x for ...))',
    ],
    explanation: [
      {
        heading: 'Lazy Generation with yield',
        body: 'Unlike return (which ends a function), yield pauses the function, hands out ONE value, and remembers its exact spot for the next step! Great for huge sequences without wasting RAM.',
      },
      {
        heading: 'Dict & Generator Comprehensions',
        body: 'Dict comprehension: {n: n**2 for n in range(1, 5)}. Generator expression (parentheses instead of brackets): sum(n * n for n in range(1000)) computes on the fly with tiny memory!',
      },
    ],
    reviewActivity: {
      fromSession: 30,
      prompt: 'Warm-Up (Session 30): Write a @staticmethod `double(x)` on class MathTool and print MathTool.double(8) (16).',
      starterCode: 'class MathTool:\n    # Add @staticmethod double(x)\n    pass\nprint(MathTool.double(8))\n',
      expectedOutputContains: ['16'],
      hint: '@staticmethod\ndef double(x): return x * 2',
    },
    tutorExample: {
      title: 'Countdown Generator & Dict Comprehension',
      description: 'Trace how yield pauses and resumes on each next() call!',
      code: `def count_up(limit):
    n = 1
    while n <= limit:
        yield n
        n += 1

gen = count_up(3)
print("Manual next:", next(gen), next(gen), next(gen))

squares_dict = {x: x * x for x in range(1, 5)}
print("Dict comp:", squares_dict)
print("Gen expr sum:", sum(x * x for x in range(1, 5)))
`,
      talkingPoints: [
        'Ask what happens if we call next(gen) a 4th time (StopIteration!).',
        'Explain why (x*x for x in range(1000000)) uses almost zero memory compared to [x*x for ...].',
      ],
    },
    exercises: [
      {
        id: 's31-ex1',
        title: 'Even Number Generator with yield',
        prompt: 'Write a generator function even_gen(limit) using yield to produce even numbers from 2 up to limit inclusive. Print list(even_gen(10)) -> [2, 4, 6, 8, 10].',
        starterCode: 'def even_gen(limit):\n    # Use yield to produce 2, 4, ..., limit\n    pass\n\nprint(list(even_gen(10)))\n',
        hints: [
          'for n in range(2, limit + 1, 2): yield n',
        ],
        check: {
          codeIncludes: ['yield '],
          outputIncludes: ['[2, 4, 6, 8, 10]'],
          description: 'Uses yield to generate [2, 4, 6, 8, 10].',
        },
      },
      {
        id: 's31-ex2',
        title: 'Dictionary Comprehension',
        prompt: 'Use a dict comprehension on words = ["cat", "python", "ai"] to map each word to its length: {"cat": 3, "python": 6, "ai": 2} and print it.',
        starterCode: 'words = ["cat", "python", "ai"]\n# Build lengths dict with a dict comprehension\n',
        hints: [
          'lengths = {w: len(w) for w in words}; print(lengths)',
        ],
        check: {
          codeIncludes: ['{', 'for '],
          outputIncludes: ["'cat': 3", "'python': 6", "'ai': 2"],
          description: 'Creates the word-length mapping using a dict comprehension.',
        },
      },
      {
        id: 's31-ex3',
        title: 'Challenge: Fibonacci Generator with next()',
        prompt: 'Write a generator fib_gen() that yields 0, 1, 1, 2, 3, 5... infinitely. Use next() in a loop of 6 turns to print the first 6 Fibonacci numbers.',
        starterCode: 'def fib_gen():\n    a, b = 0, 1\n    while True:\n        # yield a, then update a, b = b, a + b\n        pass\n\ng = fib_gen()\n# Print first 6 values using next(g)\n',
        hints: [
          'yield a; a, b = b, a + b',
          'print([next(g) for _ in range(6)])',
        ],
        check: {
          codeIncludes: ['yield ', 'next('],
          outputIncludes: ['0', '1', '2', '3', '5'],
          description: 'Yields the first 6 Fibonacci numbers via next().',
        },
      },
    ],
    homework: {
      title: 'Streaming Log Filter Generator',
      prompt: 'Write a generator filter_errors(lines) that yields only lines starting with "ERROR:". Feed it a list of 6 log lines, iterate over the generator, and also build a dict comprehension counting line lengths.',
      starterCode: '# Streaming Log Filter Generator\n',
      checklist: [
        'Uses yield inside filter_errors(lines)',
        'Uses a dict or set comprehension cleanly',
        'Prints only matching ERROR lines',
      ],
    },
    quiz: [
      {
        id: 's31-q1',
        question: 'How does `yield` differ from `return` inside a function?',
        options: [
          'yield pauses the function and returns one value at a time, resuming on the next step',
          'yield exits the program',
          'No difference',
          'yield only works on strings',
        ],
        correctIndex: 0,
        hint: 'Generators pause and resume!',
        explanation: 'yield turns a function into a lazy generator that preserves local state between next() calls.',
      },
      {
        id: 's31-q2',
        question: 'Which exception is raised when you call `next()` on an exhausted iterator?',
        options: ['IndexError', 'StopIteration', 'KeyError', 'EndError'],
        correctIndex: 1,
        hint: 'Signals that iteration has stopped.',
        explanation: 'Exhausted iterators raise StopIteration (which for loops catch automatically).',
      },
      {
        id: 's31-q3',
        question: 'What does `{x: x + 1 for x in [1, 2, 3]}` create?',
        options: ['[2, 3, 4]', '{1: 2, 2: 3, 3: 4}', '{2, 3, 4}', 'SyntaxError'],
        correctIndex: 1,
        hint: 'Notice the key: value syntax inside curly braces.',
        explanation: 'It is a dict comprehension producing {1: 2, 2: 3, 3: 4}.',
      },
      {
        id: 's31-q4',
        question: 'What is the main advantage of `(x * x for x in range(1000000))` over `[x * x for x in range(1000000)]`?',
        options: [
          'The generator expression uses tiny constant memory by computing one item at a time',
          'The generator expression is sortable in place',
          'No advantage',
          'It runs on a GPU',
        ],
        correctIndex: 0,
        hint: 'Lazy evaluation vs storing 1 million integers in RAM.',
        explanation: 'Generator expressions compute items lazily without allocating a huge list in memory.',
      },
      {
        id: 's31-q5',
        question: 'What happens if you loop over the SAME generator object a second time?',
        options: [
          'It repeats all values again',
          'It yields nothing because a generator can only be consumed once',
          'It runs backwards',
          'SyntaxError',
        ],
        correctIndex: 1,
        hint: 'Once exhausted, create a fresh generator call.',
        explanation: 'Generators are single-pass iterators; once exhausted they yield no more items.',
      },
      {
        id: 's31-q6',
        question: 'What does `it = iter([10, 20]); print(next(it))` output?',
        options: ['[10, 20]', '10', '20', '0'],
        correctIndex: 1,
        hint: 'First call to next() returns the first element.',
        explanation: 'next(it) yields 10.',
      },
    ],
  },

  {
    id: 32,
    world: 'World 6: Advanced Builders',
    worldColor: '#6366f1',
    title: 'Decorators and Closures',
    subtitle: 'Nested functions that remember outer state (closures) and wrapping functions with @decorator',
    estimatedMinutes: 10,
    learningGoals: [
      'Write closures—inner functions that remember variables from their enclosing scope',
      'Build a custom decorator function using @decorator syntax',
      'Wrap functions accepting *args and **kwargs so decorators work on any function',
    ],
    explanation: [
      {
        heading: 'Closures Remember Their Environment',
        body: 'When a function defines and returns an inner function, that inner function remembers the outer variables even after the outer function finishes! That is called a closure.',
      },
      {
        heading: 'Decorators Add Superpowers with @',
        body: 'A decorator takes a function, wraps it with extra behavior (like logging, timing, or uppercase formatting), and returns the wrapped function. Writing @logger above def greet(): is clean shorthand for greet = logger(greet)!',
      },
    ],
    reviewActivity: {
      fromSession: 31,
      prompt: 'Warm-Up (Session 31): Write a generator yielding 10, 20, 30 and print sum(gen()) (60).',
      starterCode: 'def tens():\n    yield 10\n    yield 20\n    yield 30\n# Print sum(tens())\n',
      expectedOutputContains: ['60'],
      hint: 'print(sum(tens()))',
    },
    tutorExample: {
      title: 'Multiplier Closure & Logging Decorator',
      description: 'See a closure remember factor=3 and a @log_call decorator announce every call!',
      code: `def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply

triple = make_multiplier(3)
print("Closure triple(7):", triple(7))

def log_call(fn):
    def wrapper(*args, **kwargs):
        print(f"[LOG] Calling {fn.__name__}...")
        result = fn(*args, **kwargs)
        print(f"[LOG] Result: {result}")
        return result
    return wrapper

@log_call
def add(a, b):
    return a + b

add(8, 12)
`,
      talkingPoints: [
        'Explain that @log_call above def add is identical to add = log_call(add).',
        'Ask why wrapper(*args, **kwargs) makes log_call reusable on ANY function.',
      ],
    },
    exercises: [
      {
        id: 's32-ex1',
        title: 'Adder Closure Factory',
        prompt: 'Write make_adder(n) returning an inner function that adds n to x. Create add10 = make_adder(10) and print add10(25) (35).',
        starterCode: 'def make_adder(n):\n    # Return inner function adding n\n    pass\n\nadd10 = make_adder(10)\nprint(add10(25))\n',
        hints: [
          'def inner(x): return x + n\nreturn inner',
        ],
        check: {
          codeIncludes: ['def make_adder(', 'return '],
          outputIncludes: ['35'],
          description: 'Creates a closure add10 and prints 35.',
        },
      },
      {
        id: 's32-ex2',
        title: 'Shout Decorator (@shout)',
        prompt: 'Write a decorator shout(fn) whose wrapper returns fn(*args, **kwargs).upper(). Decorate greet(name) returning f"hello {name}" and print greet("maya") -> "HELLO MAYA".',
        starterCode: 'def shout(fn):\n    # Define wrapper returning fn(*args, **kwargs).upper()\n    pass\n\n@shout\ndef greet(name):\n    return f"hello {name}"\n\nprint(greet("maya"))\n',
        hints: [
          'def wrapper(*args, **kwargs): return fn(*args, **kwargs).upper()\nreturn wrapper',
        ],
        check: {
          codeIncludes: ['@shout', 'def wrapper'],
          outputIncludes: ['HELLO MAYA'],
          description: 'Transforms return value with @shout to print "HELLO MAYA".',
        },
      },
      {
        id: 's32-ex3',
        title: 'Challenge: Double-Run Decorator',
        prompt: 'Write a decorator run_twice(fn) that calls fn(*args, **kwargs) TWO times. Decorate cheer() printing "Go!" and call cheer() once so "Go!" prints twice.',
        starterCode: 'def run_twice(fn):\n    # Wrapper calls fn twice\n    pass\n\n@run_twice\ndef cheer():\n    print("Go!")\n\ncheer()\n',
        hints: [
          'def wrapper(*args, **kwargs):\n    fn(*args, **kwargs)\n    fn(*args, **kwargs)\nreturn wrapper',
        ],
        check: {
          codeIncludes: ['@run_twice'],
          outputIncludes: ['Go!'],
          minOutputLines: 2,
          description: 'Prints "Go!" twice from a single decorated call.',
        },
      },
    ],
    homework: {
      title: 'Access Guard Decorator',
      prompt: 'Build a decorator require_positive(fn) that checks if the first argument is > 0; if not, returns "Blocked: must be positive", else calls fn(*args, **kwargs). Apply it to withdraw(amount) and test with 50 and -10!',
      starterCode: '# Access Guard Decorator\n',
      checklist: [
        'Uses @require_positive decorator syntax',
        'Uses *args, **kwargs in wrapper',
        'Blocks negative input and allows positive input',
      ],
    },
    quiz: [
      {
        id: 's32-q1',
        question: 'What is `@my_dec` written above `def hello():` shorthand for?',
        options: [
          'my_dec = hello()',
          'hello = my_dec(hello)',
          'hello() + my_dec()',
          'import my_dec',
        ],
        correctIndex: 1,
        hint: 'The decorator wraps hello and reassigns its name.',
        explanation: '@my_dec passes hello into my_dec and binds hello to the returned wrapper.',
      },
      {
        id: 's32-q2',
        question: 'What is a closure in Python?',
        options: [
          'Closing a file with f.close()',
          'An inner function that remembers variables from its enclosing outer function even after the outer function finishes',
          'A while loop that stops',
          'A database commit',
        ],
        correctIndex: 1,
        hint: 'Think of make_multiplier(3) remembering factor=3.',
        explanation: 'A closure captures free variables from its enclosing scope.',
      },
      {
        id: 's32-q3',
        question: 'Why do decorator wrappers usually take `(*args, **kwargs)`?',
        options: [
          'To make the decorator work on functions with ANY number of positional or keyword arguments',
          'Because Python forbids named parameters in wrappers',
          'To turn results into tuples',
          'Only for decoration',
        ],
        correctIndex: 0,
        hint: 'Makes the decorator universal!',
        explanation: '*args and **kwargs forward all arguments transparently to the wrapped function.',
      },
      {
        id: 's32-q4',
        question: 'If a decorator wrapper forgets `return fn(*args, **kwargs)`, what will the decorated function return?',
        options: ['The original return value', 'None', 'SyntaxError', '0'],
        correctIndex: 1,
        hint: 'Functions without return hand back None.',
        explanation: 'Without returning the inner call\'s result, the wrapper returns None.',
      },
      {
        id: 's32-q5',
        question: 'Can you stack TWO decorators on the same function?',
        options: ['No, only one', 'Yes, they wrap from bottom to top', 'Only on classes', 'SyntaxError'],
        correctIndex: 1,
        hint: '@outer on top of @inner means outer(inner(fn)).',
        explanation: 'Multiple decorators compose cleanly from innermost (bottom) to outermost (top).',
      },
      {
        id: 's32-q6',
        question: 'What does `make_pow(2)(5)` return if `make_pow(e)` returns `lambda x: x ** e`?',
        options: ['10', '25', '32', '7'],
        correctIndex: 1,
        hint: 'make_pow(2) returns a squaring function, then called with 5.',
        explanation: '5 ** 2 = 25.',
      },
    ],
  },

  {
    id: 33,
    world: 'World 6: Advanced Builders',
    worldColor: '#6366f1',
    title: 'Regular Expressions (re Module)',
    subtitle: 'Searching, extracting with re.findall(), replacing with re.sub(), and pattern tokens',
    estimatedMinutes: 10,
    learningGoals: [
      'Use Python\'s re module: re.search(), re.findall(), and re.sub()',
      'Write core regex tokens: \\d (digit), \\w (word char), +, *, ?, ^, $, and [a-z]',
      'Extract numbers, hashtags, or validate formats cleanly using raw strings r"..."',
    ],
    explanation: [
      {
        heading: 'Pattern Superpowers with import re',
        body: 'Regular expressions (regex) match patterns in text! Always use raw strings like r"\\d+" so backslashes stay clean. \\d matches a digit, + means "one or more", \\w matches letters/digits/underscore.',
      },
      {
        heading: 'The Big 3 re Functions',
        body: 're.findall(pattern, text) returns a list of ALL matches; re.search(pattern, text) finds the first match (or None); re.sub(pattern, repl, text) replaces every match!',
      },
    ],
    reviewActivity: {
      fromSession: 32,
      prompt: 'Warm-Up (Session 32): Write a closure make_prefix(p) returning lambda s: p + s, and print make_prefix("Hi ")("Alex").',
      starterCode: '# Define make_prefix closure\n',
      expectedOutputContains: ['Hi Alex'],
      hint: 'def make_prefix(p): return lambda s: p + s; print(make_prefix("Hi ")("Alex"))',
    },
    tutorExample: {
      title: 'Number & Hashtag Extractor',
      description: 'Extract all numbers and hashtags from messy text and redact digits with re.sub()!',
      code: `import re

post = "Scored 95 pts on #Python and 100 on #SQL! Code: 4821"
numbers = re.findall(r"\\d+", post)
tags = re.findall(r"#\\w+", post)
masked = re.sub(r"\\d", "*", post)

print("Numbers:", numbers)
print("Hashtags:", tags)
print("Masked:", masked)
`,
      talkingPoints: [
        'Explain why r"\\d+" (with +) grabs "95", "100", "4821" instead of individual digits "9", "5", ...',
        'Ask what re.search(r"\\d+", "no digits") returns (None!).',
      ],
    },
    exercises: [
      {
        id: 's33-ex1',
        title: 'Extract & Sum All Numbers',
        prompt: 'Use re.findall(r"\\d+", text) on text = "Order: 3 apples, 12 pears, 5 figs" to extract the numbers, convert to int, and print their sum (20).',
        starterCode: 'import re\ntext = "Order: 3 apples, 12 pears, 5 figs"\n# Extract numbers with re.findall and print their sum (20)\n',
        hints: [
          'nums = [int(n) for n in re.findall(r"\\d+", text)]; print(sum(nums))',
        ],
        check: {
          codeIncludes: ['import re', 're.findall'],
          outputIncludes: ['20'],
          description: 'Extracts 3, 12, 5 via regex and prints 20.',
        },
      },
      {
        id: 's33-ex2',
        title: 'Collapse Extra Spaces with re.sub()',
        prompt: 'Use re.sub(r"\\s+", " ", messy).strip() on messy = "Python   is    awesome!" and print "Python is awesome!".',
        starterCode: 'import re\nmessy = "Python   is    awesome!"\n# Collapse multiple spaces into one using re.sub\n',
        hints: [
          'print(re.sub(r"\\s+", " ", messy).strip())',
        ],
        check: {
          codeIncludes: ['re.sub'],
          outputIncludes: ['Python is awesome!'],
          description: 'Replaces repeated whitespace with a single space.',
        },
      },
      {
        id: 's33-ex3',
        title: 'Challenge: Validate 4-Digit Code',
        prompt: 'Write is_pin(s) returning bool(re.fullmatch(r"\\d{4}", s)). Print is_pin("4821") (True), is_pin("48a1") (False), and is_pin("12345") (False).',
        starterCode: 'import re\ndef is_pin(s):\n    # Use re.fullmatch(r"\\d{4}", s)\n    pass\n\nprint(is_pin("4821"), is_pin("48a1"), is_pin("12345"))\n',
        hints: [
          'return bool(re.fullmatch(r"\\d{4}", s))',
        ],
        check: {
          codeIncludes: ['re.fullmatch'],
          outputIncludes: ['True False False'],
          description: 'Validates exact 4-digit PINs with re.fullmatch.',
        },
      },
    ],
    homework: {
      title: 'Log & Contact Extractor',
      prompt: 'Given a multi-line message containing emails (like maya@camp.org), dates (YYYY-MM-DD), and phone numbers (###-####), use re.findall() to extract all 3 categories and print a clean summary.',
      starterCode: 'import re\ntext = "Contact maya@camp.org or leo@school.edu on 2026-12-26 at 555-1234."\n# Extract emails, dates, and phone numbers\n',
      checklist: [
        'Uses raw regex strings r"..."',
        'Extracts emails, dates (\\d{4}-\\d{2}-\\d{2}), and phones (\\d{3}-\\d{4})',
        'Prints all 3 extracted lists clearly',
      ],
    },
    quiz: [
      {
        id: 's33-q1',
        question: 'What does `re.findall(r"\\d+", "A12 B3 C45")` return?',
        options: ['["1", "2", "3", "4", "5"]', '["12", "3", "45"]', '[12, 3, 45]', '"12"'],
        correctIndex: 1,
        hint: '\\d+ matches one or more consecutive digits as strings.',
        explanation: 're.findall returns matching substrings: ["12", "3", "45"].',
      },
      {
        id: 's33-q2',
        question: 'Why do we prefix regex patterns with `r"..."` (raw strings)?',
        options: [
          'To make them run faster',
          'So backslashes like \\d and \\s are passed literally to regex instead of being interpreted by Python strings',
          'To reverse the pattern',
          'Required for all Python strings',
        ],
        correctIndex: 1,
        hint: 'Raw strings ignore backslash escapes like \\n or \\t.',
        explanation: 'Raw strings keep backslashes intact for the regex engine.',
      },
      {
        id: 's33-q3',
        question: 'What does `re.sub(r"[aeiou]", "*", "code")` return?',
        options: ['"c*d*"', '"*o*e"', '"****"', '["o", "e"]'],
        correctIndex: 0,
        hint: '[aeiou] matches any lowercase vowel.',
        explanation: 'o and e are replaced with *, producing "c*d*".',
      },
      {
        id: 's33-q4',
        question: 'What does `re.search(r"cat", "dog")` return?',
        options: ['False', 'None', '""', 'IndexError'],
        correctIndex: 1,
        hint: 'When no match is found, re.search returns Python\'s empty value.',
        explanation: 're.search() returns a Match object on success, or None if not found.',
      },
      {
        id: 's33-q5',
        question: 'In regex, what does `\\d{3}` match?',
        options: ['The digit 3', 'Exactly 3 digits in a row', 'At least 3 letters', '3 spaces'],
        correctIndex: 1,
        hint: '{n} specifies an exact repetition count.',
        explanation: '\\d{3} matches exactly three consecutive digits (like "555").',
      },
      {
        id: 's33-q6',
        question: 'What is the difference between `re.search()` and `re.fullmatch()`?',
        options: [
          'search matches anywhere inside the string; fullmatch requires the ENTIRE string to match the pattern',
          'No difference',
          'fullmatch returns a list',
          'search replaces text',
        ],
        correctIndex: 0,
        hint: 'fullmatch is ideal for validating whole inputs like PINs!',
        explanation: 're.fullmatch ensures there are no extra characters before or after the pattern.',
      },
    ],
  },

  {
    id: 34,
    world: 'World 6: Advanced Builders',
    worldColor: '#6366f1',
    title: 'Standard Library: collections, math, random & statistics',
    subtitle: 'Counter, defaultdict, math utilities, seeded random simulations, and statistics',
    estimatedMinutes: 10,
    sectionProjectBadge: 'World 6 Mini-Project',
    learningGoals: [
      'Count items effortlessly with collections.Counter and .most_common()',
      'Use math (sqrt, ceil, floor, pi) and statistics (mean, median, mode)',
      'Run reproducible simulations with random.seed(), random.randint(), and random.choice()',
    ],
    explanation: [
      {
        heading: 'Batteries Included!',
        body: 'Python\'s standard library gives you battle-tested tools right out of the box: Counter(words).most_common(2) finds the top 2 words in one line, statistics.median(nums) finds the true middle value, and random.seed(42) makes random experiments repeatable!',
      },
    ],
    reviewActivity: {
      fromSession: 33,
      prompt: 'Warm-Up (Session 33): Use re.findall(r"\\d+", "v2.5 build 34") to print ["2", "5", "34"].',
      starterCode: 'import re\n# Print all number strings\n',
      expectedOutputContains: ["'2'", "'5'", "'34'"],
      hint: 'print(re.findall(r"\\d+", "v2.5 build 34"))',
    },
    tutorExample: {
      title: 'Dice Roll Simulator & Stats Analyzer',
      description: 'Combine random, Counter, statistics, and math in a mini data-science script!',
      code: `import math
import random
import statistics
from collections import Counter

random.seed(7)
rolls = [random.randint(1, 6) for _ in range(30)]
counts = Counter(rolls)

print("Most common roll:", counts.most_common(1))
print("Mean:", round(statistics.mean(rolls), 2), "| Median:", statistics.median(rolls))
print("Hypotenuse of 3 & 4:", math.sqrt(3**2 + 4**2))
`,
      talkingPoints: [
        'Explain why random.seed(7) makes the rolls identical every time we test!',
        'Compare mean vs median when a dataset has an extreme outlier.',
      ],
    },
    exercises: [
      {
        id: 's34-ex1',
        title: 'Top 2 Words with Counter',
        prompt: 'Use collections.Counter on words = ["py", "sql", "py", "ai", "sql", "py"] and print counts.most_common(2) -> [("py", 3), ("sql", 2)].',
        starterCode: 'from collections import Counter\nwords = ["py", "sql", "py", "ai", "sql", "py"]\n# Print top 2 most common words\n',
        hints: [
          'print(Counter(words).most_common(2))',
        ],
        check: {
          codeIncludes: ['Counter', 'most_common'],
          outputIncludes: ["('py', 3)", "('sql', 2)"],
          description: 'Uses Counter.most_common(2) cleanly.',
        },
      },
      {
        id: 's34-ex2',
        title: 'Mean vs Median with statistics',
        prompt: 'Import statistics and compute mean and median of salaries = [10, 12, 14, 15, 100]. Print "Mean: 30.2, Median: 14".',
        starterCode: 'import statistics\nsalaries = [10, 12, 14, 15, 100]\n# Compute and print mean and median\n',
        hints: [
          'print(f"Mean: {statistics.mean(salaries)}, Median: {statistics.median(salaries)}")',
        ],
        check: {
          codeIncludes: ['statistics.mean', 'statistics.median'],
          outputIncludes: ['Mean: 30.2, Median: 14'],
          description: 'Computes both mean (30.2) and median (14).',
        },
      },
      {
        id: 's34-ex3',
        title: 'Challenge: Math Ceil & Circle Area',
        prompt: 'Import math. Compute the area of a circle with r = 5 (math.pi * r ** 2) rounded up with math.ceil() and print 79.',
        starterCode: 'import math\nr = 5\n# Compute math.ceil(math.pi * r ** 2) and print\n',
        hints: [
          'print(math.ceil(math.pi * r ** 2))',
        ],
        check: {
          codeIncludes: ['math.pi', 'math.ceil'],
          outputIncludes: ['79'],
          description: 'Uses math.pi and math.ceil to print 79.',
        },
      },
    ],
    homework: {
      title: 'World 6 Mini-Project: Text & Simulation Analytics Lab',
      prompt: 'Combine World 6 skills (OOP class, regex, Counter, statistics, and seeded random)! Build a TextAnalyzer class that extracts words with re.findall(r"[a-zA-Z]+", text.lower()), finds the top 3 words with Counter, and reports mean & median word length using statistics.',
      starterCode: 'import re\nimport statistics\nfrom collections import Counter\n# World 6 Mini-Project: TextAnalyzer class\n',
      checklist: [
        'Uses a Python class with clean methods',
        'Uses re.findall, Counter.most_common, and statistics',
        'Tested on a multi-sentence paragraph',
      ],
      isSectionProject: true,
    },
    quiz: [
      {
        id: 's34-q1',
        question: 'What does `Counter("abracadabra").most_common(1)` return?',
        options: ['[("a", 5)]', '"a"', '5', '{"a": 5}'],
        correctIndex: 0,
        hint: 'most_common(k) returns a list of (item, count) tuples.',
        explanation: '"a" appears 5 times, so most_common(1) returns [("a", 5)].',
      },
      {
        id: 's34-q2',
        question: 'Why do programmers call `random.seed(42)` during testing?',
        options: [
          'To make random numbers reproducible and identical across runs',
          'To stop random numbers from working',
          'To sort the numbers',
          'To pick 42 every time',
        ],
        correctIndex: 0,
        hint: 'Same seed -> same sequence of pseudo-random numbers!',
        explanation: 'Setting a fixed seed makes simulations repeatable for debugging and testing.',
      },
      {
        id: 's34-q3',
        question: 'What is the difference between `math.floor(4.2)` and `math.ceil(4.2)`?',
        options: [
          'floor is 4; ceil is 5',
          'floor is 5; ceil is 4',
          'Both are 4',
          'Both are 5',
        ],
        correctIndex: 0,
        hint: 'floor rounds DOWN, ceiling rounds UP.',
        explanation: 'math.floor(4.2) = 4 and math.ceil(4.2) = 5.',
      },
      {
        id: 's34-q4',
        question: 'What is `statistics.median([1, 2, 100])`?',
        options: ['34.33', '2', '100', '1'],
        correctIndex: 1,
        hint: 'Median is the middle value when sorted.',
        explanation: 'The middle value of [1, 2, 100] is 2 (unaffected by the outlier 100!).',
      },
      {
        id: 's34-q5',
        question: 'What does `random.randint(1, 6)` include?',
        options: [
          '1 through 5 only',
          'Both endpoints 1 AND 6 (inclusive)',
          'Only even numbers',
          'Floats between 1 and 6',
        ],
        correctIndex: 1,
        hint: 'Unlike range(), randint(a, b) includes BOTH a and b!',
        explanation: 'random.randint(1, 6) returns a random integer n with 1 <= n <= 6.',
      },
      {
        id: 's34-q6',
        question: 'Which function picks one random element from a non-empty list `colors`?',
        options: ['random.pick(colors)', 'random.choice(colors)', 'random.one(colors)', 'random.select(colors)'],
        correctIndex: 1,
        hint: 'Think of making a random "choice".',
        explanation: 'random.choice(seq) returns a randomly chosen item from seq.',
      },
    ],
  },
];
