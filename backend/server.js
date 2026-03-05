// server.js – Full Backend for School Management System (SQL + XAMPP)
// Updated with user-student link, improved filtering, and /api/users endpoint

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Sequelize, DataTypes } = require('sequelize');

// ==================== 1. DATABASE CONNECTION ====================
const sequelize = new Sequelize(
  process.env.DB_NAME || 'school',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false
  }
);

// ==================== 2. DEFINE MODELS ====================
const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'teacher', 'student'), defaultValue: 'student' },
  studentId: { type: DataTypes.INTEGER, allowNull: true } // link to Student
});

const Student = sequelize.define('Student', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  class: { type: DataTypes.STRING, allowNull: false },
  rollNumber: { type: DataTypes.STRING, allowNull: false, unique: true },
  parentName: DataTypes.STRING,
  parentPhone: DataTypes.STRING,
  address: DataTypes.TEXT
});

const Attendance = sequelize.define('Attendance', {
  date: { type: DataTypes.DATEONLY, allowNull: false },
  status: { type: DataTypes.ENUM('present', 'absent'), allowNull: false }
}, {
  indexes: [{ unique: true, fields: ['studentId', 'date'] }]
});

const Mark = sequelize.define('Mark', {
  subject: { type: DataTypes.STRING, allowNull: false },
  exam: { type: DataTypes.STRING, allowNull: false },
  marksObtained: { type: DataTypes.FLOAT, allowNull: false },
  totalMarks: { type: DataTypes.FLOAT, allowNull: false }
});

const Fee = sequelize.define('Fee', {
  amount: { type: DataTypes.FLOAT, allowNull: false },
  dueDate: { type: DataTypes.DATEONLY, allowNull: false },
  status: { type: DataTypes.ENUM('paid', 'pending'), defaultValue: 'pending' },
  paidDate: DataTypes.DATEONLY,
  transactionId: DataTypes.STRING
});

// ==================== 3. ASSOCIATIONS ====================
// User belongs to Student (optional)
User.belongsTo(Student, { foreignKey: 'studentId', as: 'student' });

Attendance.belongsTo(Student, { foreignKey: 'studentId', onDelete: 'CASCADE' });
Attendance.belongsTo(User, { foreignKey: 'markedById', as: 'marker', onDelete: 'SET NULL' });

Mark.belongsTo(Student, { foreignKey: 'studentId', onDelete: 'CASCADE' });

Fee.belongsTo(Student, { foreignKey: 'studentId', onDelete: 'CASCADE' });

Student.hasMany(Attendance, { foreignKey: 'studentId' });
Student.hasMany(Mark, { foreignKey: 'studentId' });
Student.hasMany(Fee, { foreignKey: 'studentId' });
Student.hasOne(User, { foreignKey: 'studentId' }); // a student can have one user account

// ==================== 4. HOOKS & INSTANCE METHODS ====================
User.beforeCreate(async (user) => {
  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(user.password, salt);
});

User.prototype.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

// ==================== 5. MIDDLEWARE ====================
const authMiddleware = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'mysecretkey');
    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password'] },
      include: [{ model: Student, as: 'student' }] // include linked student data
    });
    if (!user) throw new Error();
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// ==================== 6. CONTROLLERS ====================
// Auth Controller
const register = async (req, res) => {
  try {
    const { name, email, password, role, studentId } = req.body;
    let user = await User.findOne({ where: { email } });
    if (user) return res.status(400).json({ message: 'User already exists' });

    // If role is student, optionally link to a student record
    if (role === 'student' && studentId) {
      const student = await Student.findByPk(studentId);
      if (!student) return res.status(400).json({ message: 'Student not found' });
    }

    user = await User.create({ name, email, password, role, studentId });

    const payload = { id: user.id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'mysecretkey', { expiresIn: '1d' });

    res.status(201).json({
      token,
      user: {
        id: user.id,
        name,
        email,
        role,
        studentId: user.studentId
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({
      where: { email },
      include: [{ model: Student, as: 'student' }]
    });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { id: user.id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'mysecretkey', { expiresIn: '1d' });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email,
        role: user.role,
        studentId: user.studentId,
        student: user.student // include full student details if needed
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getMe = async (req, res) => {
  res.json(req.user);
};

// User Controller (NEW)
const getUsers = async (req, res) => {
  try {
    const { role } = req.query;
    const where = {};
    if (role) where.role = role;

    const users = await User.findAll({
      where,
      attributes: { exclude: ['password'] }, // never send passwords
      include: [{ model: Student, as: 'student' }]
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student Controller
const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    await student.update(req.body);
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    await student.destroy();
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Attendance Controller
const markAttendance = async (req, res) => {
  try {
    const { studentId, date, status } = req.body;
    const [attendance, created] = await Attendance.upsert({
      studentId,
      date,
      status,
      markedById: req.user.id
    });
    // fetch with student details to return
    const result = await Attendance.findByPk(attendance.id, {
      include: [Student]
    });
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getAttendance = async (req, res) => {
  try {
    const { date, studentId, className } = req.query;
    const where = {};
    if (date) where.date = date;
    if (studentId) where.studentId = studentId;

    const include = [{
      model: Student,
      where: className ? { class: className } : {}
    }];

    const attendance = await Attendance.findAll({
      where,
      include
    });
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Marks Controller
const addMarks = async (req, res) => {
  try {
    const mark = await Mark.create(req.body);
    const result = await Mark.findByPk(mark.id, { include: [Student] });
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getMarks = async (req, res) => {
  try {
    const { studentId, exam } = req.query;
    const where = {};
    if (studentId) where.studentId = studentId;
    if (exam) where.exam = exam;

    const marks = await Mark.findAll({
      where,
      include: [Student]
    });
    res.json(marks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Fees Controller
const createFee = async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    const result = await Fee.findByPk(fee.id, { include: [Student] });
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getFees = async (req, res) => {
  try {
    const { studentId, status } = req.query;
    const where = {};
    if (studentId) where.studentId = studentId;
    if (status) where.status = status;

    const fees = await Fee.findAll({
      where,
      include: [Student]
    });
    res.json(fees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const payFee = async (req, res) => {
  try {
    const fee = await Fee.findByPk(req.params.id);
    if (!fee) return res.status(404).json({ message: 'Fee record not found' });
    await fee.update({
      status: 'paid',
      paidDate: new Date().toISOString().split('T')[0]
    });
    const result = await Fee.findByPk(fee.id, { include: [Student] });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ==================== 7. ROUTES ====================
const app = express();
app.use(cors());
app.use(express.json());

// Auth routes
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);
app.get('/api/auth/me', authMiddleware, getMe);

// User routes (NEW)
app.get('/api/users', authMiddleware, getUsers);

// Student routes
app.post('/api/students', authMiddleware, createStudent);
app.get('/api/students', authMiddleware, getStudents);
app.get('/api/students/:id', authMiddleware, getStudentById);
app.put('/api/students/:id', authMiddleware, updateStudent);
app.delete('/api/students/:id', authMiddleware, deleteStudent);

// Attendance routes
app.post('/api/attendance', authMiddleware, markAttendance);
app.get('/api/attendance', authMiddleware, getAttendance);

// Marks routes
app.post('/api/marks', authMiddleware, addMarks);
app.get('/api/marks', authMiddleware, getMarks);

// Fees routes
app.post('/api/fees', authMiddleware, createFee);
app.get('/api/fees', authMiddleware, getFees);
app.put('/api/fees/:id/pay', authMiddleware, payFee);

// ==================== 8. DATABASE SYNC & SERVER START ====================
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true })  // use { force: true } to reset tables
  .then(async () => {
    console.log('✅ Database synced');

    // Create a default admin user if none exists
    const adminExists = await User.findOne({ where: { role: 'admin' } });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@school.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('✅ Default admin created (admin@school.com / admin123)');
    }

    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error('❌ DB sync error:', err));