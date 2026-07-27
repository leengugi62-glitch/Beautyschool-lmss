// ============================================================
// FBHDC ISLMS — Central Database (localStorage)
// ALL pages use this file to read/write data
// ============================================================

const DB = {
  // ── Initialize default data ──────────────────────────────
  init() {
    if (!localStorage.getItem('fbhdc_initialized')) {
      this.set('students', [
        { id:'FBHDC-001', firstName:'Amina', lastName:'Hassan', email:'amina@email.com', phone:'+254701234567', gender:'Female', course:'Hair Dressing', mode:'Full Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-002', firstName:'Grace', lastName:'Wanjiku', email:'grace@email.com', phone:'+254702345678', gender:'Female', course:'Makeup Artistry', mode:'Full Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-003', firstName:'Fatuma', lastName:'Ali', email:'fatuma@email.com', phone:'+254703456789', gender:'Female', course:'Nail Technology', mode:'Part Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-004', firstName:'John', lastName:'Kamau', email:'john@email.com', phone:'+254704567890', gender:'Male', course:'Barbering', mode:'Weekend', status:'Suspended', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-005', firstName:'Mercy', lastName:'Akinyi', email:'mercy@email.com', phone:'+254705678901', gender:'Female', course:'Skin Care', mode:'Full Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-006', firstName:'Zawadi', lastName:'Mwangi', email:'zawadi@email.com', phone:'+254706789012', gender:'Female', course:'Cosmetology', mode:'Full Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-007', firstName:'Halima', lastName:'Osman', email:'halima@email.com', phone:'+254707890123', gender:'Female', course:'Beauty Therapy', mode:'Part Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-008', firstName:'Peter', lastName:'Otieno', email:'peter@email.com', phone:'+254708901234', gender:'Male', course:'Hair Coloring', mode:'Weekend', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-009', firstName:'Aisha', lastName:'Noor', email:'aisha@email.com', phone:'+254709012345', gender:'Female', course:'Eyelash & Brow Styling', mode:'Full Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' },
        { id:'FBHDC-010', firstName:'Samuel', lastName:'Njoroge', email:'samuel@email.com', phone:'+254710123456', gender:'Male', course:'Braiding & Weaving', mode:'Part Time', status:'Active', year:'2026', term:'Term 1', admittedDate:'01 Jan 2026' }
      ]);
      this.set('applications', [
        { id:1, firstName:'Brian', lastName:'Mwenda', email:'brian@email.com', phone:'+254711234567', gender:'Male', course:'Hair Dressing', mode:'Full Time', term:'Term 2', year:'2026', education:'KCSE', motivation:'I love hair styling', status:'Pending', date:'20 Jul 2026' },
        { id:2, firstName:'Lydia', lastName:'Wambua', email:'lydia@email.com', phone:'+254712345678', gender:'Female', course:'Makeup Artistry', mode:'Full Time', term:'Term 2', year:'2026', education:'KCSE', motivation:'Passionate about makeup', status:'Pending', date:'21 Jul 2026' },
        { id:3, firstName:'Kevin', lastName:'Ochieng', email:'kevin@email.com', phone:'+254713456789', gender:'Male', course:'Barbering', mode:'Weekend', term:'Term 2', year:'2026', education:'KCSE', motivation:'Want to be a barber', status:'Pending', date:'22 Jul 2026' }
      ]);
      this.set('staff', [
        { id:'STAFF-001', firstName:'James', lastName:'Kamau', role:'Senior Lecturer', dept:'Hair Dressing', phone:'+254701000001', email:'james@fbhdc.ac.ke', joined:'2018-01-15', status:'Active' },
        { id:'STAFF-002', firstName:'Fatuma', lastName:'Said', role:'Lecturer', dept:'Hair Coloring', phone:'+254702000002', email:'fatuma@fbhdc.ac.ke', joined:'2020-03-01', status:'Active' },
        { id:'STAFF-003', firstName:'Grace', lastName:'Muthoni', role:'Lecturer', dept:'Beauty Therapy', phone:'+254703000003', email:'grace@fbhdc.ac.ke', joined:'2019-06-01', status:'Active' },
        { id:'STAFF-004', firstName:'Hassan', lastName:'Ali', role:'Lecturer', dept:'Cosmetology', phone:'+254704000004', email:'hassan@fbhdc.ac.ke', joined:'2021-01-10', status:'Active' },
        { id:'STAFF-005', firstName:'Aisha', lastName:'Noor', role:'Admin Officer', dept:'Administration', phone:'+254706000006', email:'aisha@fbhdc.ac.ke', joined:'2020-05-01', status:'Active' }
      ]);
      this.set('grades', [
        { studentId:'FBHDC-001', unit:'Hair Cutting Basics', code:'HD-101', term:'Term 1 - 2026', theory:78, practical:85, assignment:90, total:84, grade:'B', remarks:'Pass' },
        { studentId:'FBHDC-001', unit:'Hair Coloring Techniques', code:'HD-102', term:'Term 1 - 2026', theory:90, practical:88, assignment:92, total:90, grade:'A', remarks:'Distinction' },
        { studentId:'FBHDC-001', unit:'Scalp Treatment', code:'HD-103', term:'Term 1 - 2026', theory:75, practical:80, assignment:78, total:78, grade:'B', remarks:'Pass' },
        { studentId:'FBHDC-002', unit:'Bridal Makeup', code:'MA-101', term:'Term 1 - 2026', theory:92, practical:95, assignment:88, total:92, grade:'A', remarks:'Distinction' },
        { studentId:'FBHDC-003', unit:'Nail Art Basics', code:'NT-101', term:'Term 1 - 2026', theory:65, practical:70, assignment:68, total:68, grade:'C', remarks:'Pass' },
        { studentId:'FBHDC-004', unit:'Fade Techniques', code:'BB-101', term:'Term 1 - 2026', theory:40, practical:38, assignment:42, total:40, grade:'F', remarks:'Fail' },
        { studentId:'FBHDC-005', unit:'Facial Treatments', code:'SC-101', term:'Term 1 - 2026', theory:88, practical:91, assignment:86, total:88, grade:'A', remarks:'Distinction' }
      ]);
      this.set('attendance', [
        { studentId:'FBHDC-001', name:'Amina Hassan', unit:'Hair Cutting Basics', date:'2026-07-22', status:'Present', remark:'' },
        { studentId:'FBHDC-002', name:'Grace Wanjiku', unit:'Bridal Makeup', date:'2026-07-22', status:'Present', remark:'' },
        { studentId:'FBHDC-003', name:'Fatuma Ali', unit:'Nail Art Basics', date:'2026-07-22', status:'Absent', remark:'Sick' },
        { studentId:'FBHDC-004', name:'John Kamau', unit:'Fade Techniques', date:'2026-07-22', status:'Absent', remark:'Suspended' },
        { studentId:'FBHDC-005', name:'Mercy Akinyi', unit:'Facial Treatments', date:'2026-07-22', status:'Present', remark:'' }
      ]);
      this.set('fees', [
        { studentId:'FBHDC-001', name:'Amina Hassan', course:'Hair Dressing', term:'Term 1 - 2026', total:45000, paid:45000, balance:0, status:'Paid' },
        { studentId:'FBHDC-002', name:'Grace Wanjiku', course:'Makeup Artistry', term:'Term 1 - 2026', total:50000, paid:30000, balance:20000, status:'Partial' },
        { studentId:'FBHDC-003', name:'Fatuma Ali', course:'Nail Technology', term:'Term 1 - 2026', total:40000, paid:40000, balance:0, status:'Paid' },
        { studentId:'FBHDC-004', name:'John Kamau', course:'Barbering', term:'Term 1 - 2026', total:35000, paid:0, balance:35000, status:'Unpaid' },
        { studentId:'FBHDC-005', name:'Mercy Akinyi', course:'Skin Care', term:'Term 1 - 2026', total:42000, paid:42000, balance:0, status:'Paid' },
        { studentId:'FBHDC-006', name:'Zawadi Mwangi', course:'Cosmetology', term:'Term 1 - 2026', total:45000, paid:22500, balance:22500, status:'Partial' },
        { studentId:'FBHDC-007', name:'Halima Osman', course:'Beauty Therapy', term:'Term 1 - 2026', total:43000, paid:43000, balance:0, status:'Paid' },
        { studentId:'FBHDC-008', name:'Peter Otieno', course:'Hair Coloring', term:'Term 1 - 2026', total:44000, paid:0, balance:44000, status:'Unpaid' },
        { studentId:'FBHDC-009', name:'Aisha Noor', course:'Eyelash & Brow Styling', term:'Term 1 - 2026', total:41000, paid:41000, balance:0, status:'Paid' },
        { studentId:'FBHDC-010', name:'Samuel Njoroge', course:'Braiding & Weaving', term:'Term 1 - 2026', total:38000, paid:19000, balance:19000, status:'Partial' }
      ]);
      this.set('payments', []);
      this.set('finance', [
        { id:1, date:'2026-06-01', desc:'Fee payment — Amina Hassan', category:'Student Fees', type:'Income', amount:45000 },
        { id:2, date:'2026-06-01', desc:'Fee payment — Mercy Akinyi', category:'Student Fees', type:'Income', amount:42000 },
        { id:3, date:'2026-05-30', desc:'Staff salaries — May 2026', category:'Staff Salary', type:'Expense', amount:550000 },
        { id:4, date:'2026-05-25', desc:'Beauty supplies & equipment', category:'Supplies', type:'Expense', amount:80000 },
        { id:5, date:'2026-05-31', desc:'Monthly savings — May 2026', category:'Savings', type:'Savings', amount:200000 }
      ]);
      this.set('unitRegistrations', [
        { id:1, studentId:'FBHDC-001', studentName:'Amina Hassan', course:'Hair Dressing', unit:'Hair Cutting Basics', code:'HD-101', term:'Term 2 - 2026', date:'01 Jul 2026', status:'Approved' },
        { id:2, studentId:'FBHDC-002', studentName:'Grace Wanjiku', course:'Makeup Artistry', unit:'Bridal Makeup', code:'MA-101', term:'Term 2 - 2026', date:'01 Jul 2026', status:'Pending' },
        { id:3, studentId:'FBHDC-003', studentName:'Fatuma Ali', course:'Nail Technology', unit:'Nail Art Advanced', code:'NT-201', term:'Term 2 - 2026', date:'02 Jul 2026', status:'Pending' }
      ]);
      this.set('supplementary', [
        { id:1, studentId:'FBHDC-004', studentName:'John Kamau', unit:'Fade Techniques', code:'BB-101', score:40, type:'Supplementary', examDate:'25 Jul 2026', fee:2000, status:'Scheduled', newScore:null }
      ]);
      this.set('graduation', [
        { studentId:'FBHDC-001', name:'Amina Hassan', course:'Hair Dressing', fees:true, grades:true, attendance:true, library:true, status:'Cleared', certIssued:false },
        { studentId:'FBHDC-002', name:'Grace Wanjiku', course:'Makeup Artistry', fees:true, grades:true, attendance:true, library:true, status:'Cleared', certIssued:false },
        { studentId:'FBHDC-003', name:'Fatuma Ali', course:'Nail Technology', fees:true, grades:false, attendance:true, library:true, status:'Pending', certIssued:false },
        { studentId:'FBHDC-005', name:'Mercy Akinyi', course:'Skin Care', fees:true, grades:true, attendance:true, library:true, status:'Cleared', certIssued:false },
        { studentId:'FBHDC-007', name:'Halima Osman', course:'Beauty Therapy', fees:true, grades:true, attendance:true, library:false, status:'Pending', certIssued:false }
      ]);
      this.set('nextStudentNum', 11);
      this.set('nextAppId', 4);
      this.set('nextStaffNum', 6);
      this.set('fbhdc_initialized', true);
    }
  },
  get(key) {
    try { return JSON.parse(localStorage.getItem('fbhdc_' + key)) || []; }
    catch(e) { return []; }
  },
  set(key, val) {
    localStorage.setItem('fbhdc_' + key, JSON.stringify(val));
  },
  // ── Students ─────────────────────────────────────────────
  getStudents() { return this.get('students'); },
  addStudent(s) {
    const list = this.getStudents();
    const num = this.get('nextStudentNum') || 11;
    s.id = 'FBHDC-' + String(num).padStart(3,'0');
    s.admittedDate = new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
    list.push(s);
    this.set('students', list);
    this.set('nextStudentNum', num + 1);
    // also add fees record
    const fees = this.get('fees');
    fees.push({ studentId:s.id, name:`${s.firstName} ${s.lastName}`, course:s.course, term:'Term 1 - 2026', total:45000, paid:0, balance:45000, status:'Unpaid' });
    this.set('fees', fees);
    return s.id;
  },
  updateStudent(id, data) {
    const list = this.getStudents().map(s => s.id===id ? {...s,...data} : s);
    this.set('students', list);
  },
  deleteStudent(id) {
    this.set('students', this.getStudents().filter(s => s.id!==id));
  },
  // ── Applications ─────────────────────────────────────────
  getApplications() { return this.get('applications'); },
  addApplication(app) {
    const list = this.getApplications();
    const id = this.get('nextAppId') || (list.length + 1);
    app.id = id; app.status = 'Pending';
    app.date = new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
    list.push(app);
    this.set('applications', list);
    this.set('nextAppId', id + 1);
    return id;
  },
  approveApplication(id) {
    const apps = this.getApplications();
    const app = apps.find(a => a.id === id);
    if (!app) return;
    app.status = 'Approved';
    this.set('applications', apps);
    // create student
    return this.addStudent({
      firstName: app.firstName, lastName: app.lastName,
      email: app.email, phone: app.phone,
      gender: app.gender, course: app.course,
      mode: app.mode, status: 'Active',
      year: app.year, term: app.term
    });
  },
  rejectApplication(id) {
    const apps = this.getApplications().map(a => a.id===id ? {...a, status:'Rejected'} : a);
    this.set('applications', apps);
  },
  // ── Grades ───────────────────────────────────────────────
  getGrades() { return this.get('grades'); },
  saveGrade(g) {
    const list = this.getGrades();
    const idx = list.findIndex(x => x.studentId===g.studentId && x.code===g.code && x.term===g.term);
    if (idx >= 0) list[idx] = g; else list.push(g);
    this.set('grades', list);
  },
  deleteGrade(studentId, code, term) {
    this.set('grades', this.getGrades().filter(g => !(g.studentId===studentId && g.code===code && g.term===term)));
  },
  // ── Attendance ───────────────────────────────────────────
  getAttendance() { return this.get('attendance'); },
  saveAttendance(records) {
    const all = this.getAttendance();
    records.forEach(r => {
      const idx = all.findIndex(x => x.studentId===r.studentId && x.date===r.date && x.unit===r.unit);
      if (idx>=0) all[idx]=r; else all.push(r);
    });
    this.set('attendance', all);
  },
  // ── Fees ─────────────────────────────────────────────────
  getFees() { return this.get('fees'); },
  recordPayment(studentId, amount, method, ref) {
    const fees = this.getFees();
    const idx = fees.findIndex(f => f.studentId===studentId);
    if (idx>=0) {
      fees[idx].paid += amount;
      fees[idx].balance = Math.max(0, fees[idx].total - fees[idx].paid);
      fees[idx].status = fees[idx].balance<=0 ? 'Paid' : fees[idx].paid>0 ? 'Partial' : 'Unpaid';
      this.set('fees', fees);
    }
    const payments = this.get('payments');
    payments.push({ studentId, amount, method, ref, date: new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) });
    this.set('payments', payments);
  },
  // ── Staff ────────────────────────────────────────────────
  getStaff() { return this.get('staff'); },
  addStaff(s) {
    const list = this.getStaff();
    const num = this.get('nextStaffNum') || (list.length + 1);
    s.id = 'STAFF-' + String(num).padStart(3,'0');
    list.push(s);
    this.set('staff', list);
    this.set('nextStaffNum', num + 1);
    return s.id;
  },
  updateStaff(id, data) {
    this.set('staff', this.getStaff().map(s => s.id===id ? {...s,...data} : s));
  },
  deleteStaff(id) {
    this.set('staff', this.getStaff().filter(s => s.id!==id));
  },
  // ── Finance ──────────────────────────────────────────────
  getFinance() { return this.get('finance'); },
  addFinance(f) {
    const list = this.getFinance();
    f.id = Date.now();
    list.unshift(f);
    this.set('finance', list);
  },
  // ── Unit Registrations ───────────────────────────────────
  getUnitRegistrations() { return this.get('unitRegistrations'); },
  addUnitRegistration(r) {
    const list = this.getUnitRegistrations();
    r.id = Date.now();
    r.date = new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
    r.status = 'Pending';
    list.unshift(r);
    this.set('unitRegistrations', list);
  },
  approveUnitReg(id) {
    this.set('unitRegistrations', this.getUnitRegistrations().map(r => r.id===id ? {...r,status:'Approved'} : r));
  },
  rejectUnitReg(id) {
    this.set('unitRegistrations', this.getUnitRegistrations().map(r => r.id===id ? {...r,status:'Rejected'} : r));
  },
  // ── Supplementary ────────────────────────────────────────
  getSupplementary() { return this.get('supplementary'); },
  addSupplementary(s) {
    const list = this.getSupplementary();
    s.id = Date.now();
    list.unshift(s);
    this.set('supplementary', list);
  },
  // ── Graduation ───────────────────────────────────────────
  getGraduation() { return this.get('graduation'); },
  updateGraduation(studentId, data) {
    const list = this.getGraduation();
    const idx = list.findIndex(g => g.studentId===studentId);
    if (idx>=0) { list[idx]={...list[idx],...data}; this.set('graduation', list); }
  },
  issueCertificate(studentId) {
    this.updateGraduation(studentId, { certIssued: true });
  },
  // ── Auth ────────────────────────────────────────────────
  login(username, password, role) {
    if (role==='admin' && username==='admin' && password==='admin123') {
      localStorage.setItem('fbhdc_loggedIn','admin');
      localStorage.setItem('fbhdc_user',JSON.stringify({role:'admin',name:'Admin',id:'admin'}));
      return true;
    }
    if (role==='student' && password==='student123') {
      const s = this.getStudents().find(s => s.id===username);
      if (s) {
        localStorage.setItem('fbhdc_loggedIn','student');
        localStorage.setItem('fbhdc_user',JSON.stringify({role:'student',name:`${s.firstName} ${s.lastName}`,id:s.id}));
        return true;
      }
    }
    return false;
  },
  logout() {
    localStorage.removeItem('fbhdc_loggedIn');
    localStorage.removeItem('fbhdc_user');
  },
  getUser() {
    try { return JSON.parse(localStorage.getItem('fbhdc_user')); } catch(e) { return null; }
  },
  isLoggedIn(role) {
    return localStorage.getItem('fbhdc_loggedIn') === role;
  }
};
// Initialize on load
DB.init();
