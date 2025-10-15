export const challengesCategory = {
  id: 'challenges',
  name: 'JavaScript Practice Challenges',
  nameUrdu: 'JavaScript Challenges',
  icon: '🚀',
  description: 'Real-world JavaScript challenges aur practice problems',
  topics: [
    {
      id: 'js-fundamentals',
      name: 'JS Fundamentals',
      nameUrdu: 'Bunyadi Challenges',
      description: 'Strings, numbers, aur logic par challenges',
      exercises: [
        {
          id: 1,
          title: 'Reverse String',
          titleUrdu: 'String Ulta Karna',
          description: 'Diye gaye string ko reverse karke return karein.',
          descriptionUrdu: 'String ko array mein convert kar ke reverse kar sakte hain.',
          starterCode: 'function solution(str) {\n  // String reverse karein\n  \n}',
          solution: 'function solution(str) {\n  return str.split("").reverse().join("");\n}',
          testCases: [
            { input: ['hello'], expected: 'olleh', description: 'hello ko reverse' },
            { input: ['JavaScript'], expected: 'tpircSavaJ', description: 'JavaScript reverse' }
          ],
          hints: ['split("") se array banaye', 'reverse() aur join("") use karein']
        },
        {
          id: 2,
          title: 'Palindrome Check',
          titleUrdu: 'Palindrome Test',
          description: 'Check karein ke string palindrome hai ya nahi.',
          descriptionUrdu: 'Palindrome wo string jo ulti seedhi ek jaise ho (jaise "madam").',
          starterCode: 'function solution(str) {\n  // Palindrome check karein\n  \n}',
          solution: 'function solution(str) {\n  const reversed = str.split("").reverse().join("");\n  return str === reversed;\n}',
          testCases: [
            { input: ['madam'], expected: true, description: 'madam palindrome hai' },
            { input: ['hello'], expected: false, description: 'hello palindrome nahi' }
          ],
          hints: ['String ko reverse karke original se compare karein']
        },
        {
          id: 3,
          title: 'FizzBuzz',
          titleUrdu: 'FizzBuzz Game',
          description: 'Agar number 3 se divisible to "Fizz", 5 se to "Buzz", dono se to "FizzBuzz", warna number.',
          descriptionUrdu: 'Ye classic programming challenge hai.',
          starterCode: 'function solution(n) {\n  // FizzBuzz logic\n  \n}',
          solution: 'function solution(n) {\n  if (n % 3 === 0 && n % 5 === 0) return "FizzBuzz";\n  if (n % 3 === 0) return "Fizz";\n  if (n % 5 === 0) return "Buzz";\n  return n;\n}',
          testCases: [
            { input: [15], expected: 'FizzBuzz', description: '15 dono se divisible' },
            { input: [9], expected: 'Fizz', description: '9 sirf 3 se' },
            { input: [10], expected: 'Buzz', description: '10 sirf 5 se' },
            { input: [7], expected: 7, description: '7 kisi se nahi' }
          ],
          hints: ['Pehle dono conditions check karein', 'Modulo operator % use karein']
        }
      ]
    },
    {
      id: 'js-arrays',
      name: 'JS Arrays',
      nameUrdu: 'Array Challenges',
      description: 'Array operations aur real challenges',
      exercises: [
        {
          id: 1,
          title: 'Find Maximum',
          titleUrdu: 'Sabse Bada Number',
          description: 'Array mein sabse bada number find karein.',
          descriptionUrdu: 'Math.max() ya loop use kar sakte hain.',
          starterCode: 'function solution(arr) {\n  // Maximum find karein\n  \n}',
          solution: 'function solution(arr) {\n  return Math.max(...arr);\n}',
          testCases: [
            { input: [[1, 5, 3, 9, 2]], expected: 9, description: '9 sabse bada' },
            { input: [[10, 20, 15]], expected: 20, description: '20 maximum' }
          ],
          hints: ['Math.max(...arr) spread operator ke sath']
        },
        {
          id: 2,
          title: 'Remove Duplicates',
          titleUrdu: 'Duplicate Hatana',
          description: 'Array se duplicate values hataye.',
          descriptionUrdu: 'Set use karke duplicates hata sakte hain.',
          starterCode: 'function solution(arr) {\n  // Duplicates remove karein\n  \n}',
          solution: 'function solution(arr) {\n  return [...new Set(arr)];\n}',
          testCases: [
            { input: [[1, 2, 2, 3, 3, 4]], expected: [1, 2, 3, 4], description: 'Unique values' }
          ],
          hints: ['new Set(arr) se unique values milti hain', 'Spread operator [...] use karein']
        },
        {
          id: 3,
          title: 'Chunk Array',
          titleUrdu: 'Array Tukron Mein',
          description: 'Array ko diye gaye size ke chunks mein tod dein.',
          descriptionUrdu: 'Loop aur slice() method use karein.',
          starterCode: 'function solution(arr, size) {\n  // Array ko chunks mein\n  \n}',
          solution: 'function solution(arr, size) {\n  const chunks = [];\n  for (let i = 0; i < arr.length; i += size) {\n    chunks.push(arr.slice(i, i + size));\n  }\n  return chunks;\n}',
          testCases: [
            { input: [[1, 2, 3, 4, 5], 2], expected: [[1, 2], [3, 4], [5]], description: 'Size 2 chunks' }
          ],
          hints: ['Loop mein i += size karein', 'slice(i, i + size) use karein']
        }
      ]
    },
    {
      id: 'js-objects',
      name: 'JS Objects',
      nameUrdu: 'Object Challenges',
      description: 'Object creation aur manipulation',
      exercises: [
        {
          id: 1,
          title: 'Merge Objects',
          titleUrdu: 'Objects Milana',
          description: 'Do objects ko merge karke return karein.',
          descriptionUrdu: 'Spread operator se objects merge kar sakte hain.',
          starterCode: 'function solution(obj1, obj2) {\n  // Objects merge karein\n  \n}',
          solution: 'function solution(obj1, obj2) {\n  return { ...obj1, ...obj2 };\n}',
          testCases: [
            { input: [{ a: 1 }, { b: 2 }], expected: { a: 1, b: 2 }, description: 'Merged object' }
          ],
          hints: ['{ ...obj1, ...obj2 }']
        },
        {
          id: 2,
          title: 'Count Properties',
          titleUrdu: 'Properties Ginna',
          description: 'Object mein kitni properties hain count karein.',
          descriptionUrdu: 'Object.keys() ka length check karein.',
          starterCode: 'function solution(obj) {\n  // Properties count karein\n  \n}',
          solution: 'function solution(obj) {\n  return Object.keys(obj).length;\n}',
          testCases: [
            { input: [{ a: 1, b: 2, c: 3 }], expected: 3, description: '3 properties' }
          ],
          hints: ['Object.keys(obj).length']
        }
      ]
    },
    {
      id: 'js-dates',
      name: 'JS Dates',
      nameUrdu: 'Date Challenges',
      description: 'Date objects ke sath kaam karna',
      exercises: [
        {
          id: 1,
          title: 'Current Year',
          titleUrdu: 'Current Saal',
          description: 'Current year return karein.',
          descriptionUrdu: 'new Date() se current date milti hai.',
          starterCode: 'function solution() {\n  // Current year\n  \n}',
          solution: 'function solution() {\n  return new Date().getFullYear();\n}',
          testCases: [
            { input: [], expectedType: 'number', description: 'Year number hona chahiye' }
          ],
          hints: ['new Date().getFullYear()']
        }
      ]
    },
    {
      id: 'js-sets',
      name: 'JS Sets',
      nameUrdu: 'Set Challenges',
      description: 'Sets create karna aur un par operations',
      exercises: [
        {
          id: 1,
          title: 'Create Set',
          titleUrdu: 'Set Banana',
          description: 'Array se Set banaye aur size return karein.',
          descriptionUrdu: 'Set mein sirf unique values hoti hain.',
          starterCode: 'function solution(arr) {\n  // Set banaye\n  \n}',
          solution: 'function solution(arr) {\n  const mySet = new Set(arr);\n  return mySet.size;\n}',
          testCases: [
            { input: [[1, 2, 2, 3, 3]], expected: 3, description: '3 unique values' }
          ],
          hints: ['new Set(arr)', '.size property use karein']
        }
      ]
    }
  ]
};

