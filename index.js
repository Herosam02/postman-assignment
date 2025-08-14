// Go to the Body tab.
// Select raw.
// In the dropdown next to raw, select JSON (not Text). 


import express from 'express';
import morgan from 'morgan';

const app = express();

// ✅ Middlewares – must be before your routes
app.use(express.json()); // For application/json
app.use(express.urlencoded({ extended: true })); // For form submissions
app.use(morgan('dev'));

// Sample data
let backendCources = [
  {
    id: 1,
    name: 'John Doe',
    age: 20,
    grade: 'A',
    subjects: ['Math', 'Science', 'English']
  },
  {
    id: 2,
    name: 'Jane Smith',
    age: 22,
    grade: 'B',
    subjects: ['History', 'Math', 'Art']
  }
];

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to the Courses API');
});

// GET all courses
app.get('/courses', (req, res) => {
  res.json(backendCources);
});

// POST new course
app.post('/courses', (req, res) => {
  console.log('Headers:', req.headers);
  console.log('Incoming body:', req.body);

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      message: 'Request body is empty. Make sure you send JSON or form data.'
    });
  }

  const { name, age, grade, subjects } = req.body;

  if (!name || !age || !grade || !subjects) {
    return res.status(400).json({
      message: 'Please provide name, age, grade, and subjects'
    });
  }

  const newCourse = {
    id: backendCources.length + 1,
    name,
    age: parseInt(age),
    grade,
    subjects: Array.isArray(subjects) ? subjects : [subjects]
  };

  backendCources.push(newCourse);
  res.status(201).json(newCourse);
});

// PUT update course
app.put('/courses/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = backendCources.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Course not found' });
  }

  const { name, age, grade, subjects } = req.body;

  if (!name || !age || !grade || !subjects) {
    return res.status(400).json({
      message: 'Please provide name, age, grade, and subjects'
    });
  }

  backendCources[index] = {
    id,
    name,
    age: parseInt(age),
    grade,
    subjects: Array.isArray(subjects) ? subjects : [subjects]
  };

  res.json(backendCources[index]);
});

// DELETE course
app.delete('/courses/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = backendCources.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Course not found' });
  }

  backendCources.splice(index, 1);
  res.status(204).send();
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
