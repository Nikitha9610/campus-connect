// Pre-seeded & Mock Campus Data for Campus Connect

export const INITIAL_STUDENT_PROFILE = {
  id: 'STU-2024-8842',
  name: 'C.NIKITHA REDDY',
  email: 'cnr207952@gmail.com',
  rollNo: '24HM1A3324',
  department: 'Computer Science & Engineering(AI&ML)',
  branch: 'CSE(AI&ML)',
  semester: 6,
  section: 'A',
  batch: '2024 - 2028',
  cgpa: 9.00,
  currentSgpa: 8.69,
  overallAttendance: 78,
  riskLevel: 'HIGH',
  mentor: {
    name: 'Mrs.K.LAKSHMI KALA',
    designation: 'Associate Professor, Dept. of CSE(AI&ML)',
    email: 'lakshmikala@gmail.com',
    cabin: 'Tech Block 3, Room 407'
  },
  skills: ['Python', 'React', 'Data Structures', 'Machine Learning', 'SQL'],
  interests: ['AI/ML', 'Web Dev', 'Hackathons', 'Cloud', 'Cybersecurity']
}

export const INITIAL_SUBJECTS = [
  {
    id: 'CS601',
    code: 'CS601',
    name: 'BDA',
    faculty: 'Mrs.M.GANGA LATHA',
    credits: 4,
    attended: 10,
    total: 20,
    internalPassMarks: 15, // out of 25
    color: 'from-blue-500 to-indigo-600',
    schedule: 'Mon, Wed, Fri (10:00 AM)',
    syllabus: [
      { unit: 'Unit 1', title: 'Search Algorithms & Heuristics', completed: true },
      { unit: 'Unit 2', title: 'Knowledge Representation & Logic', completed: true },
      { unit: 'Unit 3', title: 'Supervised Learning (Regression & Classification)', completed: true },
      { unit: 'Unit 4', title: 'Neural Networks & Deep Learning', completed: false },
      { unit: 'Unit 5', title: 'Reinforcement Learning & Ethics', completed: false }
    ],
    resources: [
      { name: 'Lecture 1-12 Notes (PDF)', size: '4.2 MB', url: '#' },
      { name: 'Lab 4 - Neural Net PyTorch Notebook', size: '1.8 MB', url: '#' }
    ]
  },
  {
    id: 'CS602',
    code: 'CS602',
    name: 'FSD',
    faculty: 'Mr.V.JAGADEESWARA REDDY',
    credits: 4,
    attended: 10,
    total: 20,
    internalPassMarks: 15,
    color: 'from-emerald-500 to-teal-600',
    schedule: 'Tue, Thu (09:00 AM)',
    syllabus: [
      { unit: 'Unit 1', title: 'Relational Model & Relational Algebra', completed: true },
      { unit: 'Unit 2', title: 'Advanced SQL & Normalization', completed: true },
      { unit: 'Unit 3', title: 'Transaction Processing & Concurrency', completed: true },
      { unit: 'Unit 4', title: 'NoSQL Databases (MongoDB, Cassandra)', completed: false },
      { unit: 'Unit 5', title: 'Distributed Databases & Indexing', completed: false }
    ],
    resources: [
      { name: 'Normalization Cheat Sheet (PDF)', size: '2.1 MB', url: '#' },
      { name: 'MongoDB Aggregation Pipeline Guide', size: '3.4 MB', url: '#' }
    ]
  },
  {
    id: 'CS603',
    code: 'CS603',
    name: 'PA',
    faculty: 'Mrs.K.LAKSHMI KALA',
    credits: 3,
    attended: 10,
    total: 20,
    internalPassMarks: 15,
    color: 'from-purple-500 to-pink-600',
    schedule: 'Mon, Wed (02:00 PM)',
    syllabus: [
      { unit: 'Unit 1', title: 'OSI & TCP/IP Protocol Stack', completed: true },
      { unit: 'Unit 2', title: 'Data Link Layer & Flow Control', completed: true },
      { unit: 'Unit 3', title: 'Routing Algorithms (OSPF, BGP)', completed: true },
      { unit: 'Unit 4', title: 'Transport Layer & TCP Congestion Control', completed: false },
      { unit: 'Unit 5', title: 'Network Security & Cryptography', completed: false }
    ],
    resources: [
      { name: 'Wireshark Packet Analysis Lab Guide', size: '5.1 MB', url: '#' },
      { name: 'Subnetting Practical Workbook', size: '1.5 MB', url: '#' }
    ]
  },
  {
    id: 'CS604',
    code: 'CS604',
    name: 'IQC',
    faculty: 'Dr.O.HOMA KESAV',
    credits: 3,
    attended: 7,
    total: 20,
    internalPassMarks: 15,
    color: 'from-amber-500 to-orange-600',
    schedule: 'Tue, Fri (11:15 AM)',
    syllabus: [
      { unit: 'Unit 1', title: 'Cloud Architecture & Service Models', completed: true },
      { unit: 'Unit 2', title: 'Virtualization & Containerization (Docker)', completed: true },
      { unit: 'Unit 3', title: 'Container Orchestration (Kubernetes)', completed: true },
      { unit: 'Unit 4', title: 'CI/CD Pipelines with GitHub Actions', completed: false },
      { unit: 'Unit 5', title: 'Serverless & Cloud Security', completed: false }
    ],
    resources: [
      { name: 'Docker & K8s Hands-on Handbook', size: '6.3 MB', url: '#' }
    ]
  },
  {
    id: 'CS605',
    code: 'CS605',
    name: 'CC',
    faculty: 'Mrs.O.V.SOWMYA',
    credits: 3,
    attended: 10,
    total: 20,
    internalPassMarks: 15,
    color: 'from-rose-500 to-red-600',
    schedule: 'Thu, Fri (03:00 PM)',
    syllabus: [
      { unit: 'Unit 1', title: 'Lexical Analysis & Regular Expressions', completed: true },
      { unit: 'Unit 2', title: 'Syntax Analysis & Parsing (LL, LR)', completed: true },
      { unit: 'Unit 3', title: 'Syntax Directed Translation & Type Checking', completed: false },
      { unit: 'Unit 4', title: 'Intermediate Code Generation', completed: false },
      { unit: 'Unit 5', title: 'Code Optimization & Target Code Gen', completed: false }
    ],
    resources: [
      { name: 'Lex & Yacc Guide for Beginners', size: '3.8 MB', url: '#' }
    ]
  }
]

export const INITIAL_TIMETABLE = {
  Monday: [
    { time: '09:00 - 10:00 AM', subject: 'BDA', code: 'C3309', room: '406', faculty: 'Mrs.M.GANGA LATHA' },
    { time: '10:00 - 10:50 AM', subject: 'CC', code: 'C3308', room: '406', faculty: 'Mrs.O.V.SOWMYA' },
    { time: '10:50 - 11:40 PM', subject: 'RES', code: 'E0202', room: '406', faculty: 'Mr.C.BRAHMANANDA BABU' },
    { time: '11:40 - 12:30 PM', subject: 'BDA', code: 'C3309', room: '406', faculty: 'Mrs.M.GANGA LATHA' },
    { time: '12:30 - 1:20 PM', subject: 'LAUNCH BREAK'},
    { time: '01:20 - 02:10 PM', subject: 'PA', code: 'E302C', room: '406', faculty:'Mrs.K.LAKSHMI KALA' },
    { time: '02:10 - 03:00 PM', subject: 'FSD', code: 'C3301', room: '406', faculty: 'Mr.V.JAGADEESWARA REDDY' },
    { time: '03:00 - 03:50 PM', subject: 'PA', code: 'E302C', room: '406', faculty: 'Mrs.K.LAKSHMI KALA' }
  ],
  Tuesday: [
    { time: '09:00 - 10:00 AM', subject: 'IQC', code: 'E333A', room: '406', faculty: 'Dr.O.HOMA KESAV' },
    { time: '10:00 - 10:50 AM', subject: 'BDA', code: 'C3308', room: '406', faculty: 'Mrs.M.GANGA LATHA' },
    { time: '10:50 - 11:40 PM', subject: 'CC', code: 'C3309', room: '406', faculty: 'Mrs.O.V.SOWMYA' },
    { time: '11:40 - 12:30 PM', subject: 'RES', code: 'E0202', room: '406', faculty: 'Mr.C.BRAHMANANDA BABU' },
    { time: '12:30 - 1:20 PM', subject: 'LAUNCH BREAK'},
    { time: '01:20 - 03:50 PM', subject: 'FSD LAB', code: 'C3312', room: '1B-LAB', faculty:'Mr.V.JAGADEESWARA REDDY' },
    
  ],
  Wednesday: [
    { time: '09:00 - 10:00 AM', subject: 'RES', code: 'E0202', room: '406', faculty: 'Mr.C.BRAHMANANDA BABU' },
    { time: '10:00 - 10:50 AM', subject: 'FSD', code: 'C3310', room: '406', faculty: 'Mr.V.JAGADEESWARA REDDY' },
    { time: '10:50 - 11:40 PM', subject: 'IQC', code: 'E333A', room: '406', faculty: 'Dr.O.HOMA KESAV' },
    { time: '11:40 - 12:30 PM', subject: 'PA', code: 'E302C', room: '406', faculty: 'Mrs.K.LAKSHMI KALA' },
    { time: '12:30 - 1:20 PM', subject: 'LAUNCH BREAK'},
    { time: '01:20 - 03:50 PM', subject: 'soft skills lab', code: 'c1e01', room: 'E-CLASS', faculty:'Dr.T.KIRANMAYI/Mrs.G.LAVANYA' },
    
  ],
  Thursday: [
    { time: '09:00 - 10:00 AM', subject: 'PA', code: 'E302C', room: '406', faculty: 'Mrs.K.LAKSHMI KALA' },
    { time: '10:00 - 10:50 AM', subject: 'IQC', code: 'E333A', room: '406', faculty: 'Dr.O.HOMA KESAV' },
    { time: '10:50 - 11:40 PM', subject: 'BDA', code: 'C3308', room: '406', faculty: 'Mrs.M.GANGA LATHA' },
    { time: '11:40 - 12:30 PM', subject: 'FSD', code: 'C3310', room: '406', faculty: 'Mr.V.JAGADEESWARA REDDY' },
    { time: '12:30 - 1:20 PM', subject: 'LAUNCH BREAK'},
    { time: '01:20 - 02:10 PM', subject: 'RES', code: 'E0202', room: '406', faculty:'Mr.C.BRAHMANANDA BABU' },
    { time: '02:10 - 03:00 PM', subject: 'CC', code: 'C3308', room: '406', faculty: 'Mrs.M.GANGA LATHA' },
    { time: '03:00 - 03:50 PM', subject: 'SPORTS' }
  ],
  Friday: [
    { time: '09:00 - 10:00 AM', subject: 'FSD', code: 'C3310', room: '406', faculty: 'Mrs.M.GANGA LATHA' },
    { time: '10:00 - 10:50 AM', subject: 'CC', code: 'C3308', room: '406', faculty: 'Mrs.O.V.SOWMYA' },
    { time: '10:50 - 11:40 PM', subject: 'IQC', code: 'E333A', room: '406', faculty: 'Dr.O.HOMA KESAV' },
    { time: '11:40 - 12:30 PM', subject: 'RES', code: 'E0202', room: '406', faculty: 'Mr.C.BRAHMANANDA BABU' },
    { time: '12:30 - 1:20 PM', subject: 'LAUNCH BREAK'},
    { time: '01:20 - 02:10 PM', subject: 'BDA', code: 'CC3309', room: '406', faculty:'Mrs.M.GANGA LATHA' },
    { time: '02:10 - 03:00 PM', subject: 'IPR', room: '406', faculty: 'Mrs.G.LAVANYA' },
    { time: '03:00 - 03:50 PM', subject: 'NPTEL' }
  ],
  Saturday: [
    { time: '10:00 - 10:50 AM', subject: 'CC', code: 'C3308', room: '406', faculty: 'Mrs.O.V.SOWMYA' },
    { time: '10:50 - 12:30 PM', subject: 'BDA LAB', code: 'C3311', room: '1B-LAB', faculty: 'Mrs.M.GANGA LATHA/Mr.S.VEERA SUDHAKAR' },
    { time: '12:30 - 1:20 PM', subject: 'LAUNCH BREAK'},
    { time: '01:20 - 02:10 PM', subject: 'PA', code: 'E302C', room: '406', faculty:'Mrs.K.LAKSHMI KALA' },
    { time: '02:10 - 03:00 PM', subject: 'FSD', code: 'C3301', room: '406', faculty: 'Mr.V.JAGADEESWARA REDDY' },
    { time: '03:00 - 03:50 PM', subject: 'IQC', code: 'E302C', room: '406', faculty: 'Dr.O.HOMA KESAV' }
  ]
}

export const INITIAL_ASSIGNMENTS = [
  {
    id: 'ASG-101',
    subjectId: 'CS601',
    subjectName: 'PA',
    title: 'SEMINAR',
    dueDate: '2026-12-23',
    maxMarks: 20,
    status: 'Pending', // 'Submitted' | 'Graded' | 'Pending'
    description: 'PRESENTATION.',
    submittedDate: null,
    score: null
  }
]

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ANN-01',
    title: 'Mid-1 Examination Schedule Announced',
    category: 'Academics',
    date: 'jan 28, 2027',
    urgency: 'Important',
    content: 'Mid-term examinations for 6th-semester B.Tech students will commence from Jan 25, 2027.'
  },
  {
    id: 'ANN-02',
    title: 'Campus Hackathon 2026 Registration Open',
    category: 'Events',
    date: 'dec 19, 2026',
    urgency: 'Highlight',
    content: 'conducted by seniors'
  },
  {
    id: 'ANN-03',
    title: 'college Maintenance & Wi-Fi Upgrade Notice',
    category: 'Campus Facilities',
    date: 'dec 15,2026',
    urgency: 'Notice',
    content: 'Wi-Fi access points in Tech Block 3 .'
  }
]

export const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-2026-001',
    title: 'High-speed Wi-Fi dropping frequently ',
    category: 'IT & Wi-Fi',
    description: 'The access points in Tech Block 3 Room 406 ',
    status: 'In Progress', // 'Submitted' | 'Under Review' | 'In Progress' | 'Resolved'
    urgency: 'Medium',
    isAnonymous: false,
    studentName: 'Dhanush Reddy',
    studentRoll: '24HM1a3325',
    submittedAt: '2026-08-24T14:30:00Z',
    location: 'Tech Block 3, 3RD Floor',
    timeline: [
      { status: 'Submitted', date: 'dec 15, 2026', note: 'Grievance ticket created' },
      { status: 'Under Review', date: 'dec 20, 2026', note: 'Assigned to Campus Network Operations team' },
      { status: 'In Progress', date: 'dec 21, 2026', note: 'Cisco AP firmware update and cable diagnostics underway' }
    ],
    adminResponse: 'Network team has replaced the faulty switch in rack 4B. Verification will be completed by Aug 29.'
  },
  {
    id: 'CMP-2026-002',
    title: 'Air conditioning malfunction in Main Seminar Hall B',
    category: 'Infrastructure',
    description: 'Two split AC units are leaking water and causing excessive humidity during club events.',
    status: 'Resolved',
    urgency: 'Low',
    isAnonymous: true,
    studentName: 'Anonymous Student',
    studentRoll: 'Hidden',
    submittedAt: '2026-08-18T09:15:00Z',
    location: 'Main Seminar Hall B',
    timeline: [
      { status: 'Submitted', date: 'Aug 18, 2026', note: 'Ticket logged' },
      { status: 'Resolved', date: 'Aug 20, 2026', note: 'Facility maintenance serviced and unclogged condensate pipes' }
    ],
    adminResponse: 'Maintenance team serviced all units and checked coolant levels.'
  }
]

export const INITIAL_REQUESTS = [
  {
    id: 'REQ-2026-104',
    type: 'On-Duty (OD)',
    purpose: 'Smart India Hackathon 2026 Grand Finale Participation',
    startDate: 'dec 19,2026',
    endDate: 'dec 24,2026',
    daysCount: 5,
    status: 'Approved', // 'Pending' | 'Approved' | 'Rejected'
    appliedAt: '2026-12-23',
    reviewer: 'Dr.O.HOMA KESAV (HOD CSE(AI&ML))',
    comments: 'Approved. Best of luck for SIH 2026 Finals!',
    attachments: ['SIH_Shortlist_Letter.pdf'],
    token: 'OD-AUTH-99482-VERIFIED',
    qrData: 'CAMPUS-OD-REQ-2026-104-STU21CS042-APPROVED'
  },
  {
    id: 'REQ-2026-106',
    type: 'Bonafide Certificate',
    purpose: 'Application for State Higher Education Merit Scholarship',
    startDate: 'dec 15,2026',
    endDate: 'dec 20,2026',
    daysCount: 5,
    status: 'Pending',
    appliedAt: '2026-12-19',
    reviewer: 'Academic Registrar Office',
    comments: 'Document under verification by registrar office.',
    attachments: ['Scholarship_Notification.pdf'],
    token: 'REQ-BONAFIDE-PENDING',
    qrData: 'BONAFIDE-REQ-2026-106-PROCESSING'
  }
]

export const INITIAL_CERTIFICATES = [
  {
    id: 'CERT-2026-HACK-091',
    certNumber: 'CAMPUS-2026-CS-0912',
    title: '1st Prize Winner - GenAI & LLM Hackathon 2026',
    category: 'Hackathon & Competitions',
    studentName: 'C.NIKITHA REDDY',
    rollNo: '24HM1A3324',
    issuedDate: '2026-12-15',
    issuer: 'Google Developer Student Clubs & Dept. of CSE(AI&ML)',
    signatories: [
      { name: 'Dr.O.HOMA KESAV', title: 'Head of Department, CSE(AI&ML)' },
      { name: 'Dr.A.SUDHAKAR REDDY', title: 'Dean of Student Affairs' }
    ],
    badgeColor: 'gold',
    description: 'For outstanding innovation and technical excellence in building the autonomous campus multi-agent system.',
    verified: true,
    hash: 'e83f9c2d1b84e7a602394fa9817e0b5c'
  }
]

export const INITIAL_AI_RECOMMENDATIONS = [
  {
    id: 'REC-01',
    title: 'HackCampus 2026: 36-Hour National Flagship Hackathon',
    type: 'Hackathon',
    matchScore: 98,
    matchReason: 'Top match based on your high proficiency in Python, React, and interest in AI/ML.',
    date: 'dec 19, 2026',
    mode: 'OFFLINE (Campus Auditorium)',
    tags: ['AI/ML', 'Web Dev', 'Grand Cash Prizes', 'Free Food'],
    actionUrl: '/events',
    urgency: 'Registrations closing in 4 days'
  },
  {
    id: 'REC-02',
    title: 'Masterclass on PyTorch & Generative Multimodal Agents',
    type: 'Workshop',
    matchScore: 94,
    matchReason: 'Directly reinforces your ongoing CS601 course syllabus and upcoming Unit 4 Neural Networks.',
    date: 'jan 5th, 2027',
    mode: 'HYBRID',
    tags: ['Deep Learning', 'PyTorch', 'Certificate', 'Hands-on'],
    actionUrl: '/events',
    urgency: 'Limited to 60 seats'
  }
]
