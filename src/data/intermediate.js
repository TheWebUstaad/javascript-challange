export const intermediateCategory = {
  id: 'intermediate',
  name: 'Intermediate JavaScript',
  nameUrdu: 'Darmiyana JavaScript',
  icon: '⚙️',
  description: 'Advanced concepts jaise array methods, scope, aur async programming',
  topics: [
    {
      id: 'array-methods',
      name: 'Array Methods',
      nameUrdu: 'Array Methods',
      description: 'map(), filter(), reduce() jaise methods seekhiye',
      exercises: [
        {
          id: 1,
          title: 'Array Map',
          titleUrdu: 'Map Method',
          description: 'Array ke har number ko double karke naya array return karein.',
          descriptionUrdu: 'map() method se har element par koi operation kar sakte hain.',
          starterCode: 'function solution(arr) {\n  // Map use karein\n  \n}',
          solution: 'function solution(arr) {\n  return arr.map(num => num * 2);\n}',
          testCases: [
            { input: [[1, 2, 3]], expected: [2, 4, 6], description: 'Har number double' },
            { input: [[5, 10]], expected: [10, 20], description: '5 aur 10 double' }
          ],
          hints: ['arr.map(num => num * 2)']
        },
        {
          id: 2,
          title: 'Array Filter',
          titleUrdu: 'Filter Method',
          description: 'Sirf even numbers return karein.',
          descriptionUrdu: 'filter() se conditions ke basis par elements select kar sakte hain.',
          starterCode: 'function solution(arr) {\n  // Filter use karein\n  \n}',
          solution: 'function solution(arr) {\n  return arr.filter(num => num % 2 === 0);\n}',
          testCases: [
            { input: [[1, 2, 3, 4, 5]], expected: [2, 4], description: 'Sirf even numbers' }
          ],
          hints: ['num % 2 === 0 even number check karta hai']
        },
        {
          id: 3,
          title: 'Array Reduce',
          titleUrdu: 'Reduce Method',
          description: 'Array ke saare numbers ka sum nikale.',
          descriptionUrdu: 'reduce() se array ko ek single value mein convert kar sakte hain.',
          starterCode: 'function solution(arr) {\n  // Reduce use karein\n  \n}',
          solution: 'function solution(arr) {\n  return arr.reduce((sum, num) => sum + num, 0);\n}',
          testCases: [
            { input: [[1, 2, 3, 4]], expected: 10, description: '1+2+3+4 = 10' }
          ],
          hints: ['reduce((sum, num) => sum + num, 0)']
        }
      ]
    },
    {
      id: 'objects-2',
      name: 'Objects II',
      nameUrdu: 'Advanced Objects',
      description: 'Advanced object features aur utilities',
      exercises: [
        {
          id: 1,
          title: 'Object.keys()',
          titleUrdu: 'Object Ki Keys',
          description: 'Object ki saari keys ka array return karein.',
          descriptionUrdu: 'Object.keys() se object ki saari property names mil jati hain.',
          starterCode: 'function solution(obj) {\n  // Object.keys() use karein\n  \n}',
          solution: 'function solution(obj) {\n  return Object.keys(obj);\n}',
          testCases: [
            { input: [{ name: 'Ali', age: 25 }], expected: ['name', 'age'], description: 'Keys array' }
          ],
          hints: ['Object.keys(obj)']
        },
        {
          id: 2,
          title: 'Object.values()',
          titleUrdu: 'Object Ki Values',
          description: 'Object ki saari values ka array return karein.',
          descriptionUrdu: 'Object.values() se saari values mil jati hain.',
          starterCode: 'function solution(obj) {\n  // Object.values() use karein\n  \n}',
          solution: 'function solution(obj) {\n  return Object.values(obj);\n}',
          testCases: [
            { input: [{ name: 'Ali', age: 25 }], expected: ['Ali', 25], description: 'Values array' }
          ],
          hints: ['Object.values(obj)']
        }
      ]
    },
    {
      id: 'scope',
      name: 'Scope',
      nameUrdu: 'Scope',
      description: 'Function, block aur global scope samajhiye',
      exercises: [
        {
          id: 1,
          title: 'Let vs Const',
          titleUrdu: 'Let aur Const',
          description: 'const variable ko reassign nahi kar sakte.',
          descriptionUrdu: 'const unchangeable variables ke liye use hota hai.',
          starterCode: 'function solution() {\n  const x = 10;\n  // x ko 20 set karne ki koshish karein\n  return x;\n}',
          solution: 'function solution() {\n  const x = 10;\n  // const ko reassign nahi kar sakte\n  // x = 20; // Error!\n  return x;\n}',
          testCases: [
            { input: [], expected: 10, description: 'x 10 hi rahega' }
          ],
          hints: ['const variables change nahi hote']
        }
      ]
    },
    {
      id: 'functions-2',
      name: 'Functions II',
      nameUrdu: 'Advanced Functions',
      description: 'Arrow functions aur rest parameters',
      exercises: [
        {
          id: 1,
          title: 'Arrow Function',
          titleUrdu: 'Arrow Function',
          description: 'Arrow function se do numbers ka sum return karein.',
          descriptionUrdu: 'Arrow functions => syntax use karte hain.',
          starterCode: 'const add = // Arrow function banaye\n\nfunction solution(a, b) {\n  return add(a, b);\n}',
          solution: 'const add = (a, b) => a + b;\n\nfunction solution(a, b) {\n  return add(a, b);\n}',
          testCases: [
            { input: [5, 10], expected: 15, description: '5 + 10' }
          ],
          hints: ['const add = (a, b) => a + b;']
        },
        {
          id: 2,
          title: 'Rest Parameters',
          titleUrdu: 'Rest Parameters',
          description: 'Unlimited arguments ka sum return karein.',
          descriptionUrdu: '...rest se jitne marzi arguments le sakte hain.',
          starterCode: 'function sum(...numbers) {\n  // Saare numbers ka sum\n  \n}',
          solution: 'function sum(...numbers) {\n  return numbers.reduce((total, num) => total + num, 0);\n}',
          testCases: [
            { input: [1, 2, 3, 4, 5], expected: 15, description: '1+2+3+4+5' }
          ],
          hints: ['reduce() use karein']
        }
      ]
    },
    {
      id: 'async',
      name: 'Async JS',
      nameUrdu: 'Asynchronous JavaScript',
      description: 'setTimeout, Promises, async/await ka use',
      exercises: [
        {
          id: 1,
          title: 'Promise Banana',
          titleUrdu: 'Pehla Promise',
          description: 'Ek promise banaye jo "Success" resolve kare.',
          descriptionUrdu: 'Promises asynchronous operations ke liye use hote hain.',
          starterCode: 'function solution() {\n  // Promise banaye\n  \n}',
          solution: 'function solution() {\n  return new Promise((resolve) => {\n    resolve("Success");\n  });\n}',
          testCases: [
            { input: [], expectedType: 'promise', description: 'Promise return kare' }
          ],
          hints: ['new Promise((resolve) => resolve("Success"))']
        }
      ]
    }
  ]
};

