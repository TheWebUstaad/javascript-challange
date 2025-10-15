export const domCategory = {
  id: 'dom',
  name: 'DOM Manipulation',
  nameUrdu: 'DOM Manipulation',
  icon: '🧠',
  description: 'Browser mein HTML elements ko select aur modify karna',
  topics: [
    {
      id: 'dom-selectors',
      name: 'DOM Selector Methods',
      nameUrdu: 'DOM Selectors',
      description: 'Elements ko querySelector se select karna',
      exercises: [
        {
          id: 1,
          title: 'querySelector',
          titleUrdu: 'Element Select Karna',
          description: 'Class "container" wala element select karein.',
          descriptionUrdu: 'querySelector se CSS selector use karke element select kar sakte hain.',
          starterCode: 'function solution() {\n  // .container select karein\n  // Note: Browser environment required\n  return "querySelector(\'.container\')";\n}',
          solution: 'function solution() {\n  // Real DOM:\n  // return document.querySelector(\'.container\');\n  return "querySelector(\'.container\')";\n}',
          testCases: [
            { input: [], expectedType: 'string', description: 'Query selector syntax' }
          ],
          hints: ['document.querySelector(\'.className\')']
        },
        {
          id: 2,
          title: 'querySelectorAll',
          titleUrdu: 'Sab Elements Select Karna',
          description: 'Saare "item" class wale elements select karein.',
          descriptionUrdu: 'querySelectorAll se multiple elements mil jate hain.',
          starterCode: 'function solution() {\n  // Saare .item elements\n  return "querySelectorAll(\'.item\')";\n}',
          solution: 'function solution() {\n  // Real DOM:\n  // return document.querySelectorAll(\'.item\');\n  return "querySelectorAll(\'.item\')";\n}',
          testCases: [
            { input: [], expectedType: 'string', description: 'Query selector all syntax' }
          ],
          hints: ['document.querySelectorAll(\'.item\')']
        }
      ]
    },
    {
      id: 'dom-events',
      name: 'Events & User Interaction',
      nameUrdu: 'Events aur User Actions',
      description: 'Click aur input events handle karna',
      exercises: [
        {
          id: 1,
          title: 'Click Event',
          titleUrdu: 'Click Event Handler',
          description: 'Click event handler ka code likhein.',
          descriptionUrdu: 'addEventListener se events handle karte hain.',
          starterCode: 'function solution() {\n  // Click event syntax\n  return "element.addEventListener(\'click\', function)";\n}',
          solution: 'function solution() {\n  // Real code:\n  // element.addEventListener(\'click\', () => {\n  //   console.log(\'Clicked!\');\n  // });\n  return "element.addEventListener(\'click\', function)";\n}',
          testCases: [
            { input: [], expectedType: 'string', description: 'Event listener syntax' }
          ],
          hints: ['addEventListener(\'click\', callback)']
        }
      ]
    },
    {
      id: 'dom-manipulation',
      name: 'DOM Manipulation',
      nameUrdu: 'DOM Change Karna',
      description: 'Elements create, remove aur modify karna',
      exercises: [
        {
          id: 1,
          title: 'Create Element',
          titleUrdu: 'Element Banana',
          description: 'Naya div element banane ka syntax.',
          descriptionUrdu: 'document.createElement se naye elements bana sakte hain.',
          starterCode: 'function solution() {\n  // Div create karne ka syntax\n  return "document.createElement(\'div\')";\n}',
          solution: 'function solution() {\n  return "document.createElement(\'div\')";\n}',
          testCases: [
            { input: [], expected: "document.createElement('div')", description: 'Create element syntax' }
          ],
          hints: ['document.createElement(tagName)']
        }
      ]
    },
    {
      id: 'dom-fundamentals',
      name: 'DOM Fundamentals',
      nameUrdu: 'DOM Basics',
      description: 'DOM ke mixed exercises',
      exercises: [
        {
          id: 1,
          title: 'InnerHTML vs TextContent',
          titleUrdu: 'Text Set Karna',
          description: 'Element ka text change karne ke do tareeke.',
          descriptionUrdu: 'innerHTML HTML ke sath kaam karta hai, textContent sirf text ke sath.',
          starterCode: 'function solution() {\n  // Text set karne ke methods\n  return ["innerHTML", "textContent"];\n}',
          solution: 'function solution() {\n  return ["innerHTML", "textContent"];\n}',
          testCases: [
            { input: [], expected: ["innerHTML", "textContent"], description: 'Dono methods' }
          ],
          hints: ['innerHTML aur textContent']
        }
      ]
    }
  ]
};

