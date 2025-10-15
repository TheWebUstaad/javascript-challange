export const beginnerCategory = {
  id: 'beginner',
  name: 'Beginner JavaScript',
  nameUrdu: 'Shuruati JavaScript',
  icon: '🔰',
  description: 'JavaScript ki bunyadi concepts seekhiye - variables se lekar loops tak',
  topics: [
    {
      id: 'variables',
      name: 'Variables',
      nameUrdu: 'Variables',
      description: 'Variables declare aur assign karna seekhiye',
      exercises: [
        {
          id: 1,
          title: 'Variable Declare Karna',
          titleUrdu: 'Pehla Variable Banana',
          description: 'Ek variable banaye jiska naam "myName" ho aur usmein apna naam string ke taur par store karein.',
          descriptionUrdu: 'Variable declare karna JavaScript ki sabse pehli skill hai. Yahan aapko "myName" naam ka variable banana hai.',
          starterCode: 'function solution() {\n  // Yahan apna code likhein\n  \n  return myName;\n}',
          solution: 'function solution() {\n  const myName = "Abdullah";\n  return myName;\n}',
          testCases: [
            { input: [], expectedType: 'string', description: 'String return hona chahiye' }
          ],
          hints: ['const keyword use karein', 'String ko quotes mein likhein']
        },
        {
          id: 2,
          title: 'Number Variable',
          titleUrdu: 'Number Store Karna',
          description: 'Ek variable "age" banaye aur usmein koi bhi number store karein.',
          descriptionUrdu: 'Numbers ko bina quotes ke likha jata hai. Ek variable banaye aur koi number assign karein.',
          starterCode: 'function solution() {\n  // Apni age ka number likhein\n  \n  return age;\n}',
          solution: 'function solution() {\n  const age = 25;\n  return age;\n}',
          testCases: [
            { input: [], expectedType: 'number', description: 'Number return hona chahiye' }
          ],
          hints: ['const age = 25', 'Number ko quotes ke bina likhein']
        },
        {
          id: 3,
          title: 'Do Variables Ka Sum',
          titleUrdu: 'Jama Karna',
          description: 'Do variables banaye (a=5, b=10) aur unka sum return karein.',
          descriptionUrdu: 'Variables ko + operator se jama kar sakte hain.',
          starterCode: 'function solution() {\n  // Do numbers banaye aur jama karein\n  \n  return result;\n}',
          solution: 'function solution() {\n  const a = 5;\n  const b = 10;\n  const result = a + b;\n  return result;\n}',
          testCases: [
            { input: [], expected: 15, description: '5 + 10 = 15' }
          ],
          hints: ['Pehle a aur b variables banaye', 'Phir a + b ka result save karein']
        }
      ]
    },
    {
      id: 'booleans',
      name: 'Booleans',
      nameUrdu: 'Sach aur Jhoot',
      description: 'True/False values ka use seekhiye',
      exercises: [
        {
          id: 1,
          title: 'True Return Karein',
          titleUrdu: 'Sach Wapas Bhejein',
          description: 'Ek function banaye jo true return kare.',
          descriptionUrdu: 'Boolean sirf do values hoti hain: true ya false.',
          starterCode: 'function solution() {\n  // True return karein\n  \n}',
          solution: 'function solution() {\n  return true;\n}',
          testCases: [
            { input: [], expected: true, description: 'true return hona chahiye' }
          ],
          hints: ['Sirf return true; likhein']
        },
        {
          id: 2,
          title: 'Comparison Operator',
          titleUrdu: 'Barabari Check Karna',
          description: '5 aur 5 ko compare karke result return karein (===).',
          descriptionUrdu: '=== operator se check karte hain ke dono values equal hain ya nahi.',
          starterCode: 'function solution() {\n  // 5 === 5 ka result return karein\n  \n}',
          solution: 'function solution() {\n  return 5 === 5;\n}',
          testCases: [
            { input: [], expected: true, description: '5 === 5 true hai' }
          ],
          hints: ['return 5 === 5;']
        }
      ]
    },
    {
      id: 'strings',
      name: 'Strings',
      nameUrdu: 'Text Manipulation',
      description: 'Text ko combine, slice, aur manipulate karna',
      exercises: [
        {
          id: 1,
          title: 'String Concatenation',
          titleUrdu: 'Do Strings Milana',
          description: '"Hello" aur "World" ko milaye aur return karein.',
          descriptionUrdu: 'Strings ko + operator se mila sakte hain.',
          starterCode: 'function solution() {\n  // Do strings milaye\n  \n}',
          solution: 'function solution() {\n  return "Hello" + " " + "World";\n}',
          testCases: [
            { input: [], expected: 'Hello World', description: 'Hello World milna chahiye' }
          ],
          hints: ['Beech mein space dalna na bhulein']
        },
        {
          id: 2,
          title: 'String Length',
          titleUrdu: 'String Ki Lambai',
          description: '"JavaScript" string ki length return karein.',
          descriptionUrdu: '.length property se string kitni lambi hai pata chal sakta hai.',
          starterCode: 'function solution() {\n  const word = "JavaScript";\n  // Length return karein\n  \n}',
          solution: 'function solution() {\n  const word = "JavaScript";\n  return word.length;\n}',
          testCases: [
            { input: [], expected: 10, description: 'JavaScript mein 10 characters hain' }
          ],
          hints: ['word.length use karein']
        }
      ]
    },
    {
      id: 'conditionals',
      name: 'Conditionals',
      nameUrdu: 'If/Else Statements',
      description: 'If/else se decision making',
      exercises: [
        {
          id: 1,
          title: 'Simple If Statement',
          titleUrdu: 'Pehli Shart',
          description: 'Agar number 10 se bada hai to "Bada" return karein, warna "Chota".',
          descriptionUrdu: 'If/else se conditions check karte hain.',
          starterCode: 'function solution(num) {\n  // If/else use karein\n  \n}',
          solution: 'function solution(num) {\n  if (num > 10) {\n    return "Bada";\n  } else {\n    return "Chota";\n  }\n}',
          testCases: [
            { input: [15], expected: 'Bada', description: '15 > 10' },
            { input: [5], expected: 'Chota', description: '5 < 10' }
          ],
          hints: ['if (num > 10) { ... } else { ... }']
        }
      ]
    },
    {
      id: 'functions',
      name: 'Functions I',
      nameUrdu: 'Functions Banana',
      description: 'Functions likhna aur arguments use karna',
      exercises: [
        {
          id: 1,
          title: 'Simple Function',
          titleUrdu: 'Pehla Function',
          description: 'Ek function banaye jo do numbers ka sum return kare.',
          descriptionUrdu: 'Functions reusable code blocks hain.',
          starterCode: 'function add(a, b) {\n  // Sum return karein\n  \n}',
          solution: 'function add(a, b) {\n  return a + b;\n}',
          testCases: [
            { input: [5, 10], expected: 15, description: '5 + 10 = 15' },
            { input: [20, 30], expected: 50, description: '20 + 30 = 50' }
          ],
          hints: ['return a + b;']
        }
      ]
    },
    {
      id: 'arrays',
      name: 'Arrays',
      nameUrdu: 'Arrays Basics',
      description: 'Arrays banana, access aur modify karna',
      exercises: [
        {
          id: 1,
          title: 'Array Banana',
          titleUrdu: 'Pehla Array',
          description: 'Ek array banaye jismein 3 numbers hon (1, 2, 3).',
          descriptionUrdu: 'Arrays mein multiple values store kar sakte hain.',
          starterCode: 'function solution() {\n  // Array banaye\n  \n}',
          solution: 'function solution() {\n  const numbers = [1, 2, 3];\n  return numbers;\n}',
          testCases: [
            { input: [], expected: [1, 2, 3], description: 'Array [1, 2, 3] hona chahiye' }
          ],
          hints: ['const numbers = [1, 2, 3];']
        },
        {
          id: 2,
          title: 'Array Element Access',
          titleUrdu: 'Pehla Element',
          description: 'Array ka pehla element return karein.',
          descriptionUrdu: 'Arrays zero-indexed hote hain, pehla element index 0 par hota hai.',
          starterCode: 'function solution(arr) {\n  // Pehla element return karein\n  \n}',
          solution: 'function solution(arr) {\n  return arr[0];\n}',
          testCases: [
            { input: [[10, 20, 30]], expected: 10, description: 'Pehla element 10 hai' }
          ],
          hints: ['arr[0] pehla element hai']
        }
      ]
    },
    {
      id: 'objects',
      name: 'Objects',
      nameUrdu: 'Objects Basics',
      description: 'Objects ke sath kaam karna aur unke properties access karna',
      exercises: [
        {
          id: 1,
          title: 'Object Banana',
          titleUrdu: 'Pehla Object',
          description: 'Ek object banaye jismein name aur age properties hon.',
          descriptionUrdu: 'Objects mein key-value pairs hote hain.',
          starterCode: 'function solution() {\n  // Object banaye\n  \n}',
          solution: 'function solution() {\n  const person = {\n    name: "Ali",\n    age: 25\n  };\n  return person;\n}',
          testCases: [
            { input: [], expectedType: 'object', description: 'Object return hona chahiye' }
          ],
          hints: ['const person = { name: "Ali", age: 25 };']
        }
      ]
    },
    {
      id: 'loops',
      name: 'Loops',
      nameUrdu: 'Loops',
      description: 'For aur While loops ka use karna',
      exercises: [
        {
          id: 1,
          title: 'For Loop',
          titleUrdu: 'Pehla Loop',
          description: '1 se 5 tak numbers ka array banaye for loop use karke.',
          descriptionUrdu: 'For loop se same kaam baar baar kar sakte hain.',
          starterCode: 'function solution() {\n  const numbers = [];\n  // For loop use karein\n  \n  return numbers;\n}',
          solution: 'function solution() {\n  const numbers = [];\n  for (let i = 1; i <= 5; i++) {\n    numbers.push(i);\n  }\n  return numbers;\n}',
          testCases: [
            { input: [], expected: [1, 2, 3, 4, 5], description: '1 se 5 tak array' }
          ],
          hints: ['for (let i = 1; i <= 5; i++) { numbers.push(i); }']
        }
      ]
    }
  ]
};

