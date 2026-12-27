export interface FriendlyErrorGuide {
  errorType: string;
  friendlyTitle: string;
  friendlyExplanation: string;
  howToFix: string;
  practicePrompt: string;
  practiceStarterCode: string;
  practiceExpectedContains: string;
}

const ERROR_GUIDES: Record<string, Omit<FriendlyErrorGuide, 'errorType'>> = {
  SyntaxError: {
    friendlyTitle: 'Python Spelling or Punctuation Slip (SyntaxError)',
    friendlyExplanation:
      'Python could not read one of your lines because a symbol is missing or in the wrong place—like a missing colon (:), quote ("), or closing parenthesis ).',
    howToFix:
      'Check the highlighted line (and the line just above it!) for matching quotes, matching parentheses (), and a colon : at the end of if, for, while, def, or class lines.',
    practicePrompt: 'Fix the missing parenthesis and quote so this line prints "Adventure Ready!".',
    practiceStarterCode: 'print("Adventure Ready!)\n',
    practiceExpectedContains: 'Adventure Ready!',
  },
  IndentationError: {
    friendlyTitle: 'Spacing Alignment Issue (IndentationError)',
    friendlyExplanation:
      'Python uses leading spaces (usually 4 spaces) to know which lines belong inside an if statement, loop, or function.',
    howToFix:
      'Line up code inside a block with 4 spaces (press Tab), and keep top-level lines all the way to the left.',
    practicePrompt: 'Fix the indentation inside the loop so it prints "Go!" 3 times.',
    practiceStarterCode: 'for i in range(3):\nprint("Go!")\n',
    practiceExpectedContains: 'Go!',
  },
  NameError: {
    friendlyTitle: 'Unknown Name (NameError)',
    friendlyExplanation:
      'You used a variable or function name that Python has not seen yet. Sometimes this is a tiny typo or uppercase/lowercase mismatch.',
    howToFix:
      'Check the spelling and capitalization of your variable or function name, and make sure you create it before using it.',
    practicePrompt: 'Fix the variable name typo so the hero score prints 50.',
    practiceStarterCode: 'hero_score = 50\nprint(hero_scor)\n',
    practiceExpectedContains: '50',
  },
  TypeError: {
    friendlyTitle: 'Mismatched Data Types (TypeError)',
    friendlyExplanation:
      'You tried to combine or use two different kinds of data in a way Python does not allow—like adding text ("Score: ") directly to a number (10).',
    howToFix:
      'Convert values to match using str(), int(), or float(), or use an f-string like f"Score: {score}".',
    practicePrompt: 'Fix the TypeError so it prints "Level: 5".',
    practiceStarterCode: 'level = 5\nprint("Level: " + level)\n',
    practiceExpectedContains: 'Level: 5',
  },
  ZeroDivisionError: {
    friendlyTitle: 'Dividing by Zero (ZeroDivisionError)',
    friendlyExplanation:
      'In math and Python, dividing any number by 0 is impossible.',
    howToFix:
      'Check the denominator before dividing with an if statement, or make sure the divisor is not 0.',
    practicePrompt: 'Change the divisor or guard against zero so the program prints 5.0 safely.',
    practiceStarterCode: 'coins = 20\nplayers = 0\n# Fix players to 4 so coins split evenly\nprint(coins / players)\n',
    practiceExpectedContains: '5.0',
  },
  IndexError: {
    friendlyTitle: 'List Position Out of Range (IndexError)',
    friendlyExplanation:
      'Remember that Python starts counting list positions at 0! If a list has 3 items, the valid positions are 0, 1, and 2—not 3.',
    howToFix:
      'Use an index smaller than len(my_list), or use -1 to get the last item safely.',
    practicePrompt: 'Fix the index so it prints the last item ("shield").',
    practiceStarterCode: 'gear = ["map", "torch", "shield"]\nprint(gear[3])\n',
    practiceExpectedContains: 'shield',
  },
  KeyError: {
    friendlyTitle: 'Missing Dictionary Key (KeyError)',
    friendlyExplanation:
      'You asked a dictionary for a key that is not stored inside it.',
    howToFix:
      'Double-check the exact key spelling, or use my_dict.get("key", "default") to stay safe.',
    practicePrompt: 'Fix the dictionary lookup so it prints "gold".',
    practiceStarterCode: 'chest = {"treasure": "gold"}\nprint(chest["treasures"])\n',
    practiceExpectedContains: 'gold',
  },
  ValueError: {
    friendlyTitle: 'Unexpected Value (ValueError)',
    friendlyExplanation:
      'The data type was right, but the value itself could not be converted—like trying to turn the word "hello" into an int().',
    howToFix:
      'Make sure strings passed to int() or float() actually contain digits.',
    practicePrompt: 'Fix the string value so int() succeeds and prints 12.',
    practiceStarterCode: 'text = "twelve"\nnumber = int(text)\nprint(number)\n',
    practiceExpectedContains: '12',
  },
  AttributeError: {
    friendlyTitle: 'Action Not Available on This Object (AttributeError)',
    friendlyExplanation:
      'You called a method (like .append() or .upper()) on something that does not have that method, or misspelled the method name.',
    howToFix:
      'Check what type of data the variable holds (string, list, int, etc.) and verify the method name.',
    practicePrompt: 'Fix the string method name so it prints "HELLO".',
    practiceStarterCode: 'word = "hello"\nprint(word.uppercase())\n',
    practiceExpectedContains: 'HELLO',
  },
};

export function explainPythonError(errorType?: string, rawMessage?: string): FriendlyErrorGuide {
  const cleanType = (errorType || 'RuntimeError').trim();
  const matched = ERROR_GUIDES[cleanType];

  if (matched) {
    return {
      errorType: cleanType,
      ...matched,
    };
  }

  return {
    errorType: cleanType,
    friendlyTitle: `Python Hit a Bump (${cleanType})`,
    friendlyExplanation: rawMessage
      ? `Python paused and reported: "${rawMessage}". Every programmer sees errors—they are clues that help us improve our code!`
      : 'Python ran into an unexpected problem while running your code. Read the message and check each line step by step.',
    howToFix:
      'Try using Code Tracing Mode to watch each line execute and spot where the value becomes unexpected.',
    practicePrompt: 'Write a working print statement that outputs "Bug squashed!".',
    practiceStarterCode: '# Fix or write a working line below\nprint("Bug squashed!")\n',
    practiceExpectedContains: 'Bug squashed!',
  };
}
