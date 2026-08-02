import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Stats from './models/Stats.js';

dotenv.config();

const projectsData = [
  {
    title: 'Doctor Queue System',
    sub: 'Real-time Clinic Queue Manager',
    description: 'Designed a real-time hospital clinic queue manager. Features receptionist controllers, estimated wait timers, average consultation logs, and a dedicated patient tracker showing members ahead.',
    tag: 'Featured Web App',
    link: 'https://queue-management-system-frontend-eight.vercel.app/reception',
    github: 'https://github.com/akashroy8210',
    tags: ['React JS', 'Node JS', 'Express JS', 'WebSocket', 'Socket', 'REST API'],
    iconType: 'ClipboardList'
  },
  {
    title: 'Technopedia Portal',
    sub: 'Technothlon Learning Platform',
    description: 'Overhauled the user interface and added a year-wise Past Year Questions (PYQs) archive system for the official learning and quiz portal of Technothlon, the international school championship organized by IIT Guwahati.',
    tag: 'Campus Contribution',
    link: 'https://technothlon.techniche.org.in/technopedia-login',
    github: 'https://github.com/akashroy8210',
    tags: ['React JS', 'Tailwind CSS', 'Node JS', 'Express JS', 'REST API'],
    iconType: 'BookOpen'
  },
  {
    title: 'Anka Surprise',
    sub: 'Custom Surprise Experience Startup',
    description: 'My live surprise experiences startup. We design, package, and ship premium customized surprise gift boxes and plan curated anniversary/birthday experience packages. The platform handles direct ordering, personalization parameters, and automated tracking integrations.',
    tag: 'Live Business',
    link: 'https://ankasurprise.in',
    tags: ['E-Commerce', 'Node JS', 'MongoDB', 'Business Operations', 'Logistics'],
    iconType: 'Gift'
  },
  {
    title: 'QuizFlow',
    sub: 'Vite React Quiz App',
    description: 'An interactive React-based quiz application that allows real-time score tracking, category selections, and timed challenges.',
    tag: 'Interactive Quiz App',
    link: 'https://akashroy8210.github.io/quiz-app/',
    github: 'https://github.com/akashroy8210/quiz-app',
    tags: ['React JS', 'JavaScript', 'HTML CSS', 'Vite'],
    iconType: 'FolderGit2'
  }
];

async function seedDatabase() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
    console.log('Connecting to database:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected to Database.');

    // Seed Projects
    await Project.deleteMany({});
    console.log('Cleared existing projects.');
    await Project.insertMany(projectsData);
    console.log('Seeded projects successfully.');

    // Initialize Stats
    const statsExist = await Stats.findOne({});
    if (!statsExist) {
      await Stats.create({ pageViews: 0, messagesCount: 0 });
      console.log('Initialized global stats counter.');
    } else {
      console.log('Global stats counter already initialized.');
    }

    console.log('Seeding finished.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding database failed:', error);
    process.exit(1);
  }
}

seedDatabase();
