import { NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// Simple rule-based coding assistant
function generateResponse(messages: Message[]): string {
  const lastMessage = messages[messages.length - 1].content.toLowerCase();

  // Code generation patterns
  if (lastMessage.includes('write') || lastMessage.includes('create') || lastMessage.includes('generate')) {
    if (lastMessage.includes('function') || lastMessage.includes('method')) {
      return generateCodeExample('function', lastMessage);
    }
    if (lastMessage.includes('class')) {
      return generateCodeExample('class', lastMessage);
    }
    if (lastMessage.includes('html') || lastMessage.includes('webpage')) {
      return generateCodeExample('html', lastMessage);
    }
    if (lastMessage.includes('api') || lastMessage.includes('endpoint')) {
      return generateCodeExample('api', lastMessage);
    }
    if (lastMessage.includes('component') || lastMessage.includes('react')) {
      return generateCodeExample('react', lastMessage);
    }
    return generateCodeExample('general', lastMessage);
  }

  // Debugging patterns
  if (lastMessage.includes('error') || lastMessage.includes('bug') || lastMessage.includes('fix') || lastMessage.includes('debug')) {
    return `Let me help you debug that! Here are some common approaches:

1. **Check the error message**: Read it carefully - it often tells you exactly what's wrong
2. **Console logging**: Add console.log() statements to track variable values
3. **Check syntax**: Look for missing brackets, semicolons, or typos
4. **Verify data types**: Ensure variables are the type you expect
5. **Review recent changes**: The bug likely appeared in recent code

Can you share the specific error message or code that's causing issues? I'll provide more targeted help!`;
  }

  // Explanation patterns
  if (lastMessage.includes('what is') || lastMessage.includes('explain') || lastMessage.includes('how does')) {
    if (lastMessage.includes('async') || lastMessage.includes('await')) {
      return `**Async/Await** makes asynchronous code look synchronous:

\`\`\`javascript
// Without async/await
fetch('/api/data')
  .then(res => res.json())
  .then(data => console.log(data));

// With async/await
async function getData() {
  const res = await fetch('/api/data');
  const data = await res.json();
  console.log(data);
}
\`\`\`

Benefits:
• Cleaner, more readable code
• Easier error handling with try/catch
• Better debugging experience`;
    }
    if (lastMessage.includes('promise')) {
      return `**Promises** represent future values in JavaScript:

\`\`\`javascript
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('Success!');
  }, 1000);
});

myPromise.then(value => console.log(value));
\`\`\`

States: pending → fulfilled/rejected`;
    }
    return `I'd be happy to explain that concept! Could you be more specific about what you'd like to learn? For example:
• Programming concepts (variables, loops, functions)
• Data structures (arrays, objects, trees)
• Design patterns
• Specific language features`;
  }

  // Language-specific help
  if (lastMessage.includes('python')) {
    return `**Python** is great for:
• Data science & ML
• Web development (Django, Flask)
• Automation scripts
• Quick prototyping

Example:
\`\`\`python
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
\`\`\`

What would you like to build with Python?`;
  }

  if (lastMessage.includes('javascript') || lastMessage.includes('js')) {
    return `**JavaScript** powers modern web development:

\`\`\`javascript
// Modern JS features
const greeting = (name) => \`Hello, \${name}!\`;
const [data, setData] = useState([]);

// Async operations
const fetchData = async () => {
  const response = await fetch('/api/data');
  return response.json();
};
\`\`\`

What JavaScript feature would you like help with?`;
  }

  // Best practices
  if (lastMessage.includes('best practice') || lastMessage.includes('optimize')) {
    return `**Coding Best Practices:**

1. **Write Clean Code**
   • Use meaningful variable names
   • Keep functions small and focused
   • Add comments for complex logic

2. **Error Handling**
   • Always handle errors gracefully
   • Provide helpful error messages
   • Use try/catch blocks

3. **Performance**
   • Avoid unnecessary loops
   • Cache computed values
   • Use efficient algorithms

4. **Testing**
   • Write unit tests
   • Test edge cases
   • Use integration tests

What specific aspect would you like to improve?`;
  }

  // Default response
  return `I can help you with various coding tasks:

**Code Generation**: Ask me to write functions, classes, or complete programs
**Debugging**: Share your error messages and I'll help troubleshoot
**Explanations**: Ask about any programming concept
**Best Practices**: Learn how to write better code
**Languages**: Python, JavaScript, TypeScript, Java, C++, and more

What would you like to work on?`;
}

function generateCodeExample(type: string, query: string): string {
  switch (type) {
    case 'function':
      return `Here's a function example based on your request:

\`\`\`javascript
function processData(input) {
  // Validate input
  if (!input) {
    throw new Error('Input is required');
  }

  // Process the data
  const result = input
    .trim()
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return result;
}

// Usage
const output = processData('hello world');
console.log(output); // "Hello World"
\`\`\`

Would you like me to modify this for your specific use case?`;

    case 'class':
      return `Here's a class example:

\`\`\`javascript
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
  }

  greet() {
    return \`Hello, I'm \${this.name}\`;
  }

  updateEmail(newEmail) {
    if (this.validateEmail(newEmail)) {
      this.email = newEmail;
      return true;
    }
    return false;
  }

  validateEmail(email) {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  }
}

// Usage
const user = new User('Alice', 'alice@example.com');
console.log(user.greet());
\`\`\``;

    case 'html':
      return `Here's a modern HTML template:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Webpage</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    .container {
      background: rgba(255, 255, 255, 0.1);
      padding: 30px;
      border-radius: 10px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Welcome!</h1>
    <p>This is your webpage.</p>
  </div>
</body>
</html>
\`\`\``;

    case 'api':
      return `Here's a REST API endpoint example:

\`\`\`javascript
// Express.js API endpoint
app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;

    // Validate input
    if (!name || !email) {
      return res.status(400).json({
        error: 'Name and email are required'
      });
    }

    // Create user
    const user = await db.users.create({
      name,
      email,
      createdAt: new Date()
    });

    res.status(201).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});
\`\`\``;

    case 'react':
      return `Here's a React component:

\`\`\`jsx
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const increment = () => {
    setCount(prev => prev + 1);
    setHistory(prev => [...prev, 'increment']);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
    setHistory(prev => [...prev, 'decrement']);
  };

  return (
    <div className="counter">
      <h2>Count: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <p>Actions: {history.length}</p>
    </div>
  );
}
\`\`\``;

    default:
      return `Here's a code template to get you started:

\`\`\`javascript
// Main function
function main() {
  console.log('Starting...');

  // Your code here
  const data = processInput();
  const result = transform(data);

  console.log('Result:', result);
  return result;
}

function processInput() {
  // Process input data
  return { status: 'processed' };
}

function transform(data) {
  // Transform the data
  return { ...data, transformed: true };
}

// Run the program
main();
\`\`\`

Let me know what you'd like to modify!`;
  }
}

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      );
    }

    const response = generateResponse(messages);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
