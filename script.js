// ============================================================================
// HERITAGE INSTITUTE CLUB PORTAL - COMPLETE JAVASCRIPT
// ============================================================================

// ============================================================================
// CONFIGURATION & GLOBAL VARIABLES
// ============================================================================

const API_URL = 'api.php'; // Change this when you add PHP backend
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

// Complete club data - FIXED ARRAY WITH ALL REQUIRED FIELDS
const ALL_CLUBS = [
    // ACADEMIC & TECHNICAL CLUBS (1-10)
    { 
        club_id: 1, club_name: 'Coding / Programming Club', category: 'academic', description: 'Focus on competitive programming, algorithms, and data structures. Prepare for hackathons and coding interviews.', 
        member_count: 250, faculty_name: 'Dr. Rajesh Kumar', head_name: 'Rohit Sharma',
        mentor_name: 'Dr. Rajesh Kumar (Faculty)', mentor_phone: '+91 98765 10001', mentor_email: 'rajesh.kumar@heritage.edu.in',
        meeting_days: 'Every Saturday', meeting_time: '2:00 PM', meeting_room: 'CSE Lab - 101',
        activities: ['Hackathons', 'Competitive Programming', 'Workshops on DSA']
    },
    { 
        club_id: 2, club_name: 'Robotics Club', category: 'technical', description: 'Design, build, and program autonomous and remote-controlled robots for various competitions.', 
        member_count: 120, faculty_name: 'Dr. Amit Singh', head_name: 'Simran Gupta',
        mentor_name: 'Dr. Amit Singh (Faculty)', mentor_phone: '+91 98765 10002', mentor_email: 'amit.singh@heritage.edu.in',
        meeting_days: 'Tuesdays and Thursdays', meeting_time: '4:00 PM', meeting_room: 'Robotics Workshop',
        activities: ['Robot Building Challenges', 'Annual Tech Fest Exhibit', 'Basic Arduino Workshop']
    },
    { 
        club_id: 3, club_name: 'AI/ML Research Group', category: 'technical', description: 'Explore and implement cutting-edge algorithms in Artificial Intelligence and Machine Learning.', 
        member_count: 85, faculty_name: 'Prof. Deepa Roy', head_name: 'Arjun Das',
        mentor_name: 'Prof. Deepa Roy (Faculty)', mentor_phone: '+91 98765 10003', mentor_email: 'deepa.roy@heritage.edu.in',
        meeting_days: 'Every Monday', meeting_time: '5:30 PM', meeting_room: 'CSE Seminar Hall',
        activities: ['Research Presentations', 'Deep Learning Projects', 'TensorFlow Workshops']
    },
    { 
        club_id: 4, club_name: 'Cyber Security & Ethical Hacking', category: 'technical', description: 'Learn network security, penetration testing, and digital forensics. Participate in CTFs.', 
        member_count: 150, faculty_name: 'Prof. S. K. Mitra', head_name: 'Priya Verma',
        mentor_name: 'Prof. S. K. Mitra (Faculty)', mentor_phone: '+91 98765 10004', mentor_email: 'sk.mitra@heritage.edu.in',
        meeting_days: 'Every Friday', meeting_time: '6:00 PM', meeting_room: 'E-Block Basement Lab',
        activities: ['CTF Competitions', 'Network Scanning Demos', 'Security Audits']
    },
    { 
        club_id: 5, club_name: 'Data Science & Analytics Forum', category: 'academic', description: 'Work with real-world datasets, practice data visualization, and learn statistical modeling.', 
        member_count: 110, faculty_name: 'Dr. Neha Jha', head_name: 'Rohan Bose',
        mentor_name: 'Dr. Neha Jha (Faculty)', mentor_phone: '+91 98765 10005', mentor_email: 'neha.jha@heritage.edu.in',
        meeting_days: 'Alternate Wednesdays', meeting_time: '4:00 PM', meeting_room: 'IT Department Classroom',
        activities: ['Kaggle Competitions', 'Data Viz Workshops', 'R/Python Sessions']
    },
    { 
        club_id: 6, club_name: 'Civil Engineering Innovators', category: 'academic', description: 'Focus on sustainable infrastructure, structural design software, and model building.', 
        member_count: 65, faculty_name: 'Prof. Anil Dubey', head_name: 'Sneha Reddy',
        mentor_name: 'Prof. Anil Dubey (Faculty)', mentor_phone: '+91 98765 10006', mentor_email: 'anil.dubey@heritage.edu.in',
        meeting_days: 'Every Thursday', meeting_time: '3:30 PM', meeting_room: 'Civil Engineering Lab',
        activities: ['Structural Design Software Training', 'Model Building', 'Site Visits']
    },
    { 
        club_id: 7, club_name: 'Mechanical Design & Fabrication', category: 'technical', description: 'Work on CAD modeling, 3D printing, and manufacturing processes. Build mechanical prototypes.', 
        member_count: 90, faculty_name: 'Dr. Vinay Saxena', head_name: 'Kunal Adhikari',
        mentor_name: 'Dr. Vinay Saxena (Faculty)', mentor_phone: '+91 98765 10007', mentor_email: 'vinay.saxena@heritage.edu.in',
        meeting_days: 'Tuesdays and Fridays', meeting_time: '5:00 PM', meeting_room: 'Mechanical Workshop',
        activities: ['3D Printing Demos', 'CAD Competitions', 'Metal Fabrication']
    },
    { 
        club_id: 8, club_name: 'Electronics & Communication Society', category: 'technical', description: 'Explore embedded systems, PCB design, VLSI, and modern communication technologies.', 
        member_count: 130, faculty_name: 'Prof. G. S. Rao', head_name: 'Megha Sharma',
        mentor_name: 'Prof. G. S. Rao (Faculty)', mentor_phone: '+91 98765 10008', mentor_email: 'gs.rao@heritage.edu.in',
        meeting_days: 'Every Wednesday', meeting_time: '4:30 PM', meeting_room: 'VLSI Lab',
        activities: ['PCB Design Workshops', 'Embedded Systems Projects', 'VLSI Training']
    },
    { 
        club_id: 9, club_name: 'Biotechnology Research Cell', category: 'academic', description: 'Focus on genetic engineering, fermentation technology, and bio-informatics projects.', 
        member_count: 45, faculty_name: 'Dr. P. C. Sen', head_name: 'Vanya Singh',
        mentor_name: 'Dr. P. C. Sen (Faculty)', mentor_phone: '+91 98765 10009', mentor_email: 'pc.sen@heritage.edu.in',
        meeting_days: 'Alternate Saturdays', meeting_time: '11:00 AM', meeting_room: 'Biotech Lab - 2',
        activities: ['Bioinformatics Training', 'Gene Editing Seminars', 'Fermentation Projects']
    },
    { 
        club_id: 10, club_name: 'Blockchain Technology Group', category: 'technical', description: 'Study decentralized ledger technology, smart contracts, and cryptocurrency development.', 
        member_count: 75, faculty_name: 'Dr. Alok Nath', head_name: 'Jatin Malik',
        mentor_name: 'Dr. Alok Nath (Faculty)', mentor_phone: '+91 98765 10010', mentor_email: 'alok.nath@heritage.edu.in',
        meeting_days: 'Every Monday', meeting_time: '6:30 PM', meeting_room: 'IT Seminar Hall',
        activities: ['Solidity Programming', 'Crypto Trading Basics', 'Decentralized Apps']
    },
    
    // CULTURAL & ARTS CLUBS (11-20)
    { 
        club_id: 11, club_name: 'Dance Troupe (Footloose)', category: 'cultural', description: 'Practice and perform classical, contemporary, and folk dance forms for college events.', 
        member_count: 55, faculty_name: 'Prof. Nandita Ghosh', head_name: 'Aishwarya Nair',
        mentor_name: 'Prof. Nandita Ghosh (Faculty)', mentor_phone: '+91 98765 10011', mentor_email: 'nandita.ghosh@heritage.edu.in',
        meeting_days: 'Mon, Wed, Fri', meeting_time: '5:00 PM', meeting_room: 'Auditorium Backstage',
        activities: ['Annual Fest Performance', 'Choreography Workshops', 'Inter-college Competitions']
    },
    { 
        club_id: 12, club_name: 'Music Society (Harmonics)', category: 'cultural', description: 'A platform for vocalists and instrumentalists. Organize jamming sessions and concerts.', 
        member_count: 70, faculty_name: 'Dr. Subhashini Iyer', head_name: 'Karan Mehra',
        mentor_name: 'Dr. Subhashini Iyer (Faculty)', mentor_phone: '+91 98765 10012', mentor_email: 'subhashini.iyer@heritage.edu.in',
        meeting_days: 'Every Tuesday', meeting_time: '6:00 PM', meeting_room: 'Music Room',
        activities: ['Open Mic Nights', 'Band Practice', 'Annual Concert']
    },
    { 
        club_id: 13, club_name: 'Dramatics Club (StageCraft)', category: 'cultural', description: 'Produce and perform plays, street theatre, and mimes. Focus on acting and set design.', 
        member_count: 40, faculty_name: 'Prof. Rakesh Tandon', head_name: 'Shreya Paul',
        mentor_name: 'Prof. Rakesh Tandon (Faculty)', mentor_phone: '+91 98765 10013', mentor_email: 'rakesh.tandon@heritage.edu.in',
        meeting_days: 'Wednesdays and Saturdays', meeting_time: '4:00 PM', meeting_room: 'Mini Theatre',
        activities: ['Play Productions', 'Street Theatre', 'Acting Workshops']
    },
    { 
        club_id: 14, club_name: 'Photography Club (Clickers)', category: 'cultural', description: 'Capture campus life, organize photo walks, and learn professional editing and composition.', 
        member_count: 95, faculty_name: 'Prof. Kamal Gupta', head_name: 'Siddharth Roy',
        mentor_name: 'Prof. Kamal Gupta (Faculty)', mentor_phone: '+91 98765 10014', mentor_email: 'kamal.gupta@heritage.edu.in',
        meeting_days: 'Alternate Sundays', meeting_time: '10:00 AM', meeting_room: 'Design Lab',
        activities: ['Photo Walks', 'Editing Software Training', 'Annual Photo Exhibition']
    },
    { 
        club_id: 15, club_name: 'Fine Arts & Sketching Club (Canvas)', category: 'cultural', description: 'Explore painting, sketching, digital art, and mural creation.', 
        member_count: 60, faculty_name: 'Ms. Anita Das', head_name: 'Divya Kapoor',
        mentor_name: 'Ms. Anita Das (Faculty)', mentor_phone: '+91 98765 10015', mentor_email: 'anita.das@heritage.edu.in',
        meeting_days: 'Every Thursday', meeting_time: '3:00 PM', meeting_room: 'Art Studio',
        activities: ['Canvas Painting', 'Sketching Sessions', 'Mural Projects']
    },
    { 
        club_id: 16, club_name: 'Literary & Debating Society', category: 'cultural', description: 'Improve public speaking, debating skills, and creative writing. Host literary events.', 
        member_count: 80, faculty_name: 'Dr. Ritu Sharma', head_name: 'Ankita Singh',
        mentor_name: 'Dr. Ritu Sharma (Faculty)', mentor_phone: '+91 98765 10016', mentor_email: 'ritu.sharma@heritage.edu.in',
        meeting_days: 'Every Wednesday', meeting_time: '3:00 PM', meeting_room: 'Seminar Hall - 2',
        activities: ['Debate', 'Essay Competition', 'Annual Magazine', 'Poetry Slam']
    },
    { 
        club_id: 17, club_name: 'Fashion & Styling Club', category: 'cultural', description: 'Organize fashion shows, style shoots, and learn about garment design and event coordination.', 
        member_count: 35, faculty_name: 'Prof. Leena Dastur', head_name: 'Vikram Seth',
        mentor_name: 'Prof. Leena Dastur (Faculty)', mentor_phone: '+91 98765 10017', mentor_email: 'leena.dastur@heritage.edu.in',
        meeting_days: 'Alternate Fridays', meeting_time: '4:30 PM', meeting_room: 'Activity Centre',
        activities: ['Fashion Shows', 'Styling Workshops', 'Portfolio Shoots']
    },
    { 
        club_id: 18, club_name: 'Film & Videography Club', category: 'cultural', description: 'Produce short films, documentaries, and event coverage videos. Focus on editing and direction.', 
        member_count: 50, faculty_name: 'Mr. Rohan Desai', head_name: 'Ishaan Mitra',
        mentor_name: 'Mr. Rohan Desai (Faculty)', mentor_phone: '+91 98765 10018', mentor_email: 'rohan.desai@heritage.edu.in',
        meeting_days: 'Every Monday', meeting_time: '6:00 PM', meeting_room: 'Media Room',
        activities: ['Short Film Production', 'Editing Software Training', 'Documentary Screening']
    },
    { 
        club_id: 19, club_name: 'Cuisine & Culinary Club', category: 'cultural', description: 'Explore various cooking styles, host food festivals, and organize competitive cooking events.', 
        member_count: 40, faculty_name: 'Mrs. Deepali Sen', head_name: 'Jheel Adhikari',
        mentor_name: 'Mrs. Deepali Sen (Faculty)', mentor_phone: '+91 98765 10019', mentor_email: 'deepali.sen@heritage.edu.in',
        meeting_days: 'Alternate Saturdays', meeting_time: '2:00 PM', meeting_room: 'Hostel Mess Kitchen',
        activities: ['Cooking Competitions', 'Food Festivals', 'Baking Workshops']
    },
    { 
        club_id: 20, club_name: 'Poetry & Spoken Word Group', category: 'cultural', description: 'A safe space for writing and performing poetry. Host open-mic nights.', 
        member_count: 25, faculty_name: 'Prof. Arnab Basu', head_name: 'Tanya Ghosh',
        mentor_name: 'Prof. Arnab Basu (Faculty)', mentor_phone: '+91 98765 10020', mentor_email: 'arnab.basu@heritage.edu.in',
        meeting_days: 'Every Tuesday', meeting_time: '4:00 PM', meeting_room: 'Open Air Theatre',
        activities: ['Open Mic Nights', 'Poetry Writing Workshops', 'Recitation Events']
    },
    
    // SOCIAL & OUTREACH CLUBS (21-30)
    { 
        club_id: 21, club_name: 'National Service Scheme (NSS)', category: 'social', description: 'Engage in community service, blood donation camps, and environmental cleanliness drives.', 
        member_count: 300, faculty_name: 'Dr. K. N. Murthy', head_name: 'Suresh Menon',
        mentor_name: 'Dr. K. N. Murthy (Faculty)', mentor_phone: '+91 98765 10021', mentor_email: 'kn.murthy@heritage.edu.in',
        meeting_days: 'Alternate Sundays', meeting_time: '9:00 AM', meeting_room: 'NSS Office',
        activities: ['Blood Donation Drives', 'Cleanliness Campaigns', 'Community Teaching']
    },
    { 
        club_id: 22, club_name: 'Environmental & Green Club', category: 'social', description: 'Focus on sustainability, tree plantation drives, and promoting eco-friendly practices on campus.', 
        member_count: 100, faculty_name: 'Prof. Sumita Das', head_name: 'Akash Parekh',
        mentor_name: 'Prof. Sumita Das (Faculty)', mentor_phone: '+91 98765 10022', mentor_email: 'sumita.das@heritage.edu.in',
        meeting_days: 'Every Friday', meeting_time: '3:00 PM', meeting_room: 'Biology Lab',
        activities: ['Tree Plantation', 'Waste Management Initiatives', 'Eco-Seminars']
    },
    { 
        club_id: 23, club_name: 'Rotaract Club', category: 'social', description: 'Part of Rotary International, focusing on professional development and community service projects.', 
        member_count: 120, faculty_name: 'Dr. R. S. Bhattacharya', head_name: 'Aditi Nair',
        mentor_name: 'Dr. R. S. Bhattacharya (Faculty)', mentor_phone: '+91 98765 10023', mentor_email: 'rs.bhattacharya@heritage.edu.in',
        meeting_days: 'Alternate Tuesdays', meeting_time: '5:30 PM', meeting_room: 'Seminar Hall - 3',
        activities: ['Fundraising Events', 'Professional Development Talks', 'Community Outreach']
    },
    { 
        club_id: 24, club_name: 'Student Mentorship Program', category: 'social', description: 'Senior students guide freshmen on academic and college life challenges.', 
        member_count: 70, faculty_name: 'Dr. Pranav Singh', head_name: 'Devansh Jain',
        mentor_name: 'Dr. Pranav Singh (Faculty)', mentor_phone: '+91 98765 10024', mentor_email: 'pranav.singh@heritage.edu.in',
        meeting_days: 'Every Monday', meeting_time: '4:00 PM', meeting_room: 'Central Library Room',
        activities: ['Guidance Sessions', 'Exam Prep Tips', 'Fresher Welcoming']
    },
    { 
        club_id: 25, club_name: 'Health & Wellness Committee', category: 'social', description: 'Organize yoga sessions, fitness challenges, and mental health awareness workshops.', 
        member_count: 50, faculty_name: 'Mrs. Malini Rao', head_name: 'Isha Khan',
        mentor_name: 'Mrs. Malini Rao (Faculty)', mentor_phone: '+91 98765 10025', mentor_email: 'malini.rao@heritage.edu.in',
        meeting_days: 'Every Wednesday', meeting_time: '6:30 AM', meeting_room: 'Sports Complex',
        activities: ['Yoga Sessions', 'Fitness Challenges', 'Mental Health Workshops']
    },
    { 
        club_id: 26, club_name: 'Gender Sensitization Cell', category: 'social', description: 'Conduct workshops and discussions to promote gender equality and respectful behavior.', 
        member_count: 30, faculty_name: 'Prof. Anjali Mehta', head_name: 'Ritu Varma',
        mentor_name: 'Prof. Anjali Mehta (Faculty)', mentor_phone: '+91 98765 10026', mentor_email: 'anjali.mehta@heritage.edu.in',
        meeting_days: 'Alternate Thursdays', meeting_time: '5:00 PM', meeting_room: 'Counselling Room',
        activities: ['Workshops', 'Discussions', 'Awareness Campaigns']
    },
    { 
        club_id: 27, club_name: 'Disaster Management Team', category: 'social', description: 'Train students in first-aid, evacuation procedures, and emergency response.', 
        member_count: 45, faculty_name: 'Mr. Sanjay Ghosh', head_name: 'Vikas Dubey',
        mentor_name: 'Mr. Sanjay Ghosh (Faculty)', mentor_phone: '+91 98765 10027', mentor_email: 'sanjay.ghosh@heritage.edu.in',
        meeting_days: 'Every Saturday', meeting_time: '10:00 AM', meeting_room: 'Safety Office',
        activities: ['First Aid Training', 'Mock Drills', 'Emergency Response']
    },
    { 
        club_id: 28, club_name: 'Digital Literacy Volunteers', category: 'social', description: 'Teach basic computer skills and internet usage to non-technical staff and local community members.', 
        member_count: 20, faculty_name: 'Dr. Abhijit Kar', head_name: 'Nikhil Roy',
        mentor_name: 'Dr. Abhijit Kar (Faculty)', mentor_phone: '+91 98765 10028', mentor_email: 'abhijit.kar@heritage.edu.in',
        meeting_days: 'Every Sunday', meeting_time: '1:00 PM', meeting_room: 'IT Lab - 2',
        activities: ['Basic Computer Skills Training', 'Internet Usage', 'Email Setup']
    },
    { 
        club_id: 29, club_name: 'Road Safety Awareness Group', category: 'social', description: 'Promote safe driving, helmet usage, and traffic rule awareness among students.', 
        member_count: 35, faculty_name: 'Prof. Hemant Patel', head_name: 'Pooja Taneja',
        mentor_name: 'Prof. Hemant Patel (Faculty)', mentor_phone: '+91 98765 10029', mentor_email: 'hemant.patel@heritage.edu.in',
        meeting_days: 'Alternate Fridays', meeting_time: '3:00 PM', meeting_room: 'Auditorium Foyer',
        activities: ['Awareness Campaigns', 'Helmet Distribution Drives', 'Traffic Rule Workshops']
    },
    { 
        club_id: 30, club_name: 'Animal Welfare Initiative', category: 'social', description: 'Care for stray animals on campus and organize adoption/sterilization drives.', 
        member_count: 15, faculty_name: 'Dr. Mitali Shah', head_name: 'Zoya Ali',
        mentor_name: 'Dr. Mitali Shah (Faculty)', mentor_phone: '+91 98765 10030', mentor_email: 'mitali.shah@heritage.edu.in',
        meeting_days: 'Every Sunday', meeting_time: '4:00 PM', meeting_room: 'Vet Corner',
        activities: ['Stray Feeding', 'Adoption Drives', 'Vet Check-ups']
    },

    // SPORTS & ADVENTURE CLUBS (31-40)
    { 
        club_id: 31, club_name: 'Cricket Club', category: 'sports', description: 'Organize inter-department and inter-college cricket tournaments.', 
        member_count: 150, faculty_name: 'Mr. Alok Singh', head_name: 'Gaurav Yadav',
        mentor_name: 'Mr. Alok Singh (Faculty)', mentor_phone: '+91 98765 10031', mentor_email: 'alok.singh@heritage.edu.in',
        meeting_days: 'Mon, Wed, Fri', meeting_time: '5:30 PM', meeting_room: 'Cricket Ground',
        activities: ['Practice Matches', 'Inter-College Tournaments', 'Net Practice']
    },
    { 
        club_id: 32, club_name: 'Football Team (The Strikers)', category: 'sports', description: 'Regular practice sessions and participation in competitive football leagues.', 
        member_count: 90, faculty_name: 'Mr. B. R. Kulkarni', head_name: 'Rahul Khanna',
        mentor_name: 'Mr. B. R. Kulkarni (Faculty)', mentor_phone: '+91 98765 10032', mentor_email: 'br.kulkarni@heritage.edu.in',
        meeting_days: 'Tues, Thu, Sat', meeting_time: '5:00 PM', meeting_room: 'Football Field',
        activities: ['League Matches', 'Fitness Training', 'Tactical Sessions']
    },
    { 
        club_id: 33, club_name: 'Basketball Club', category: 'sports', description: 'Train for the university-level basketball championship.', 
        member_count: 50, faculty_name: 'Mrs. Neeta Verma', head_name: 'Deepika Rao',
        mentor_name: 'Mrs. Neeta Verma (Faculty)', mentor_phone: '+91 98765 10033', mentor_email: 'neeta.verma@heritage.edu.in',
        meeting_days: 'Every Monday', meeting_time: '6:00 PM', meeting_room: 'Basketball Court',
        activities: ['Scrimmages', 'Drills', 'Tournament Prep']
    },
    { 
        club_id: 34, club_name: 'Badminton & Table Tennis', category: 'sports', description: 'Focus on indoor racquet sports for fitness and competition.', 
        member_count: 75, faculty_name: 'Prof. Manish Gupta', head_name: 'Vivek Malhotra',
        mentor_name: 'Prof. Manish Gupta (Faculty)', mentor_phone: '+91 98765 10034', mentor_email: 'manish.gupta@heritage.edu.in',
        meeting_days: 'Daily (Morning)', meeting_time: '7:00 AM', meeting_room: 'Indoor Stadium',
        activities: ['Tournaments', 'Friendly Matches', 'Skill Coaching']
    },
    { 
        club_id: 35, club_name: 'Adventure & Trekking Club', category: 'adventure', description: 'Organize regular treks, hiking trips, and mountaineering workshops.', 
        member_count: 80, faculty_name: 'Dr. Anand Ghosh', head_name: 'Neha Bisht',
        mentor_name: 'Dr. Anand Ghosh (Faculty)', mentor_phone: '+91 98765 10035', mentor_email: 'anand.ghosh@heritage.edu.in',
        meeting_days: 'Alternate Weekends', meeting_time: 'Varies', meeting_room: 'Adventure Office',
        activities: ['Local Treks', 'Mountaineering Workshops', 'Camping']
    },
    { 
        club_id: 36, club_name: 'Yoga & Meditation Group', category: 'sports', description: 'Daily morning sessions for physical and mental well-being.', 
        member_count: 40, faculty_name: 'Mrs. Snehlata Roy', head_name: 'Soham Dutta',
        mentor_name: 'Mrs. Snehlata Roy (Faculty)', mentor_phone: '+91 98765 10036', mentor_email: 'snehlata.roy@heritage.edu.in',
        meeting_days: 'Every Day', meeting_time: '6:00 AM', meeting_room: 'Open Air Stage',
        activities: ['Daily Yoga', 'Meditation Sessions', 'Wellness Retreats']
    },
    { 
        club_id: 37, club_name: 'Athletics & Marathon Runners', category: 'sports', description: 'Train for track and field events and long-distance running competitions.', 
        member_count: 65, faculty_name: 'Mr. P. V. Sharma', head_name: 'Preeti Nagar',
        mentor_name: 'Mr. P. V. Sharma (Faculty)', mentor_phone: '+91 98765 10037', mentor_email: 'pv.sharma@heritage.edu.in',
        meeting_days: 'Mon, Wed, Fri', meeting_time: '5:30 AM', meeting_room: 'Running Track',
        activities: ['Track Training', 'Marathon Participation', 'Endurance Challenges']
    },
    { 
        club_id: 38, club_name: 'Chess & Strategy Games Club', category: 'sports', description: 'Host intra-college chess tournaments and strategy game leagues.', 
        member_count: 55, faculty_name: 'Dr. Rajeev Pillai', head_name: 'Aryan Kumar',
        mentor_name: 'Dr. Rajeev Pillai (Faculty)', mentor_phone: '+91 98765 10038', mentor_email: 'rajeev.pillai@heritage.edu.in',
        meeting_days: 'Every Tuesday', meeting_time: '3:00 PM', meeting_room: 'Common Room - 2',
        activities: ['Chess Tournaments', 'Strategy Game Nights', 'Coaching Sessions']
    },
    { 
        club_id: 39, club_name: 'Water Sports & Swimming Club', category: 'sports', description: 'Swimming training, water polo, and life-saving skill workshops.', 
        member_count: 30, faculty_name: 'Prof. Divya Jain', head_name: 'Tarun Saxena',
        mentor_name: 'Prof. Divya Jain (Faculty)', mentor_phone: '+91 98765 10039', mentor_email: 'divya.jain@heritage.edu.in',
        meeting_days: 'Daily (Evening)', meeting_time: '6:00 PM', meeting_room: 'Swimming Pool',
        activities: ['Swimming Lessons', 'Water Polo', 'Life Saving Skills']
    },
    { 
        club_id: 40, club_name: 'Gymnastics & Calisthenics Club', category: 'sports', description: 'Focus on bodyweight training, flexibility, and physical discipline.', 
        member_count: 25, faculty_name: 'Mr. Sandeep Malik', head_name: 'Kavya Rao',
        mentor_name: 'Mr. Sandeep Malik (Faculty)', mentor_phone: '+91 98765 10040', mentor_email: 'sandeep.malik@heritage.edu.in',
        meeting_days: 'Tuesdays and Thursdays', meeting_time: '5:00 PM', meeting_room: 'Gymnasium',
        activities: ['Bodyweight Training', 'Flexibility Drills', 'Acrobatics']
    },

    // MISCELLANEOUS & PROFESSIONAL CLUBS (41-42)
    { 
        club_id: 41, club_name: 'Entrepreneurship Cell (E-Cell)', category: 'professional', description: 'Fostering innovation, conducting startup boot camps, and connecting students with VCs.', 
        member_count: 105, faculty_name: 'Dr. Alok Verma', head_name: 'Samar Singh',
        mentor_name: 'Dr. Alok Verma (Faculty)', mentor_phone: '+91 98765 10041', mentor_email: 'alok.verma@heritage.edu.in',
        meeting_days: 'Every Saturday', meeting_time: '1:00 PM', meeting_room: 'Management Seminar Hall',
        activities: ['Startup Bootcamps', 'Pitching Competitions', 'Networking Events']
    },
    { 
        club_id: 42, club_name: 'Toastmasters International Chapter', category: 'professional', description: 'Develop communication and leadership skills through structured public speaking practice.', 
        member_count: 60, faculty_name: 'Prof. Vivek Dubey', head_name: 'Nisha Soni',
        mentor_name: 'Prof. Vivek Dubey (Faculty)', mentor_phone: '+91 98765 10042', mentor_email: 'vivek.dubey@heritage.edu.in',
        meeting_days: 'Every Friday', meeting_time: '6:00 PM', meeting_room: 'Auditorium - 2',
        activities: ['Prepared Speeches', 'Table Topics', 'Evaluation Sessions']
    }
];

// USER DATA (Mock for Demo)
const MOCK_USERS = [
    { user_id: 1, full_name: 'Admin User', email: 'admin@heritage.edu.in', password: 'admin123', role: 'admin', roll_number: 'N/A', department: 'Administration', year_of_study: 'N/A' },
    { user_id: 2, full_name: 'Rajesh Sen', email: 'rajesh.sen@heritage.edu.in', password: 'user123', role: 'student', roll_number: '12345678', department: 'Computer Science', year_of_study: '3' },
    { user_id: 3, full_name: 'Priya Das', email: 'priya.das@heritage.edu.in', password: 'user123', role: 'student', roll_number: '87654321', department: 'Electronics', year_of_study: '2' }
];

// MOCK DATA for user's clubs and requests
const USER_CLUBS = [
    { user_id: 2, club_id: 1, join_date: '2024-01-15' }, // Rajesh is in Coding Club
    { user_id: 2, club_id: 21, join_date: '2023-09-01' }, // Rajesh is in NSS
    { user_id: 3, club_id: 3, join_date: '2024-03-20' }  // Priya is in AI/ML Group
];

const JOIN_REQUESTS = [
    { request_id: 1, user_id: 2, club_id: 3, reason: 'Interested in neural networks.', status: 'pending', date: '2025-05-10' },
    { request_id: 2, user_id: 3, club_id: 1, reason: 'Want to participate in ICPC.', status: 'approved', date: '2025-04-01' },
    { request_id: 3, user_id: 2, club_id: 11, reason: 'Love contemporary dance.', status: 'rejected', date: '2025-03-05' }
];

const MOCK_EVENTS = [
    { event_id: 1, club_id: 1, title: 'Hacktoberfest 2025', date: '2025-10-20', venue: 'IT Seminar Hall', description: 'A 24-hour hackathon focused on open-source contributions.', category: 'technical' },
    { event_id: 2, club_id: 13, title: 'Annual Street Play Competition', date: '2025-11-05', venue: 'Main Gate', description: 'Nukkad Natak competition on social awareness themes.', category: 'cultural' },
    { event_id: 3, club_id: 22, title: 'Campus Tree Plantation Drive', date: '2025-08-15', venue: 'New Block Lawn', description: 'Help plant 100 new saplings across the campus.', category: 'social' },
    { event_id: 4, club_id: 32, title: 'Intra-College Football League', date: '2025-09-01', venue: 'Sports Ground', description: 'A month-long football league for all departments.', category: 'sports' }
];

const EVENT_REGISTRATIONS = [
    { user_id: 2, event_id: 1 },
    { user_id: 2, event_id: 3 }
];
// ============================================================================
// END OF CONFIGURATION & GLOBAL VARIABLES
// ============================================================================


// ============================================================================
// CORE UI & UTILITY FUNCTIONS
// ============================================================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.className = toast.className.replace('show', '');
    }, 3000);
}

function openModal(id) {
    document.getElementById(id).style.display = 'block';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// Function to handle opening the join modal with correct club info
function openJoinModal(clubId, clubName) {
    if (!currentUser) {
        showToast('Please log in to join a club.', 'error');
        openModal('loginModal');
        return;
    }
    
    document.getElementById('clubNameDisplay').textContent = clubName;
    document.getElementById('joinClubId').value = clubId;
    openModal('joinModal');
}

// Function to display club cards in a specific container
function displayClubsInContainer(clubs, container) {
    if (!container) return;

    if (clubs.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-light); grid-column: 1 / -1;">No clubs match your criteria.</p>';
        return;
    }
    
    container.innerHTML = clubs.map(club => `
        <div class="club-card" onclick="window.location.href='clubdetails.html?id=${club.club_id}'">
            <div class="club-header">
                <h3 class="club-name">${club.club_name}</h3>
                <span class="club-category">${club.category.toUpperCase()}</span>
            </div>
            <p class="club-description">${club.description}</p>
            <div class="club-stats">
                <span>👥 ${club.member_count} Members</span>
                <span>👤 Head: ${club.head_name}</span>
            </div>
            <button class="btn btn-secondary join-btn" onclick="event.stopPropagation(); openJoinModal(${club.club_id}, '${club.club_name}');">
                Join Club
            </button>
        </div>
    `).join('');
}


// Function to display the user's current clubs on the student dashboard
function displayMyClubs(clubs, container) {
    if (!container) return;
    
    if (clubs.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-light); grid-column: 1 / -1;">You are not yet a member of any clubs. Explore the <a href="index.html#clubs-section" style="color: var(--color-primary);">Clubs Section</a>!</p>';
        document.getElementById('myClubsCount').textContent = '0';
        return;
    }
    
    container.innerHTML = clubs.map(club => `
        <div class="club-card" onclick="window.location.href='clubdetails.html?id=${club.club_id}'" style="cursor: pointer;">
            <div class="club-header">
                <h3 class="club-name">${club.club_name}</h3>
                <span class="club-category" style="background: var(--color-secondary);">MEMBER</span>
            </div>
            <p class="club-description">Joined on: ${club.join_date}</p>
            <div class="club-stats">
                <span>👤 Head: ${club.head_name}</span>
            </div>
        </div>
    `).join('');
    
    document.getElementById('myClubsCount').textContent = clubs.length;
}

// Function to update Login/Logout button display in the header
function updateHeaderUI() {
    const userSection = document.getElementById('userSection');
    if (!userSection) return;

    if (currentUser) {
        const dashboardLink = currentUser.role === 'admin' ? 'admindashboard.html' : 'studentdashboard.html';
        userSection.innerHTML = `
            <a href="${dashboardLink}" class="btn btn-secondary" style="margin-right: 10px;">My Dashboard</a>
            <button class="btn btn-primary" onclick="logout()">Logout</button>
        `;
    } else {
        userSection.innerHTML = `
            <button class="btn btn-secondary" onclick="openModal('loginModal')">Login</button>
            <button class="btn btn-primary" onclick="openModal('registerModal')">Register</button>
        `;
    }
}

// ============================================================================
// AUTHENTICATION AND FORMS
// ============================================================================

function login(event) {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value.trim().toLowerCase();
    const password = form.password.value.trim();

    const user = MOCK_USERS.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('user', JSON.stringify(currentUser));
        showToast(`Login successful. Welcome, ${user.full_name.split(' ')[0]}!`);
        closeModal('loginModal');
        
        // Redirect to appropriate dashboard
        if (currentUser.role === 'admin') {
            window.location.href = 'admindashboard.html';
        } else {
            window.location.href = 'studentdashboard.html';
        }
    } else {
        showToast('Invalid email or password.', 'error');
    }
}

function register(event) {
    event.preventDefault();
    const form = event.target;
    
    const newUser = {
        user_id: MOCK_USERS.length + 1,
        full_name: form.full_name.value.trim(),
        email: form.email.value.trim().toLowerCase(),
        password: form.password.value.trim(),
        role: 'student',
        roll_number: form.roll_number.value.trim(),
        department: form.department.value,
        year_of_study: form.year_of_study.value
    };
    
    // Simple validation
    if (MOCK_USERS.some(u => u.email === newUser.email)) {
        showToast('Registration failed: Email already exists.', 'error');
        return;
    }

    // Add new user (in a real app, this would be an API call)
    MOCK_USERS.push(newUser);
    currentUser = newUser;
    localStorage.setItem('user', JSON.stringify(currentUser));
    
    showToast('Registration successful! You are now logged in.');
    closeModal('registerModal');
    form.reset();
    
    setTimeout(() => {
        window.location.href = 'studentdashboard.html';
    }, 100);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('user');
    showToast('You have been logged out.');
    window.location.href = 'index.html';
}

function initializeForms() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.addEventListener('submit', login);

    const registerForm = document.getElementById('registerForm');
    if (registerForm) registerForm.addEventListener('submit', register);
    
    const joinForm = document.getElementById('joinForm');
    if (joinForm) joinForm.addEventListener('submit', handleJoinClub);
}

function handleJoinClub(event) {
    event.preventDefault();
    if (!currentUser) {
        showToast('Error: Must be logged in to submit.', 'error');
        return;
    }
    
    const form = event.target;
    const clubId = parseInt(form.club_id.value);
    const reason = form.reason.value.trim();
    
    // Mocking the creation of a join request
    const newRequest = {
        request_id: JOIN_REQUESTS.length + 1,
        user_id: currentUser.user_id,
        club_id: clubId,
        reason: reason,
        status: 'pending',
        date: new Date().toISOString().split('T')[0]
    };
    
    JOIN_REQUESTS.push(newRequest);
    showToast('Application submitted successfully! Check your dashboard for status.');
    closeModal('joinModal');
    form.reset();
}

// ============================================================================
// DASHBOARD FUNCTIONS
// ============================================================================

function populateProfileForm() {
    if (!currentUser) return;
    
    const fields = ['profileName', 'profileEmail', 'profileRoll', 'profileDepartment', 'profileYear'];
    const values = [currentUser.full_name, currentUser.email, currentUser.roll_number, currentUser.department, currentUser.year_of_study];
    
    fields.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element) element.value = values[index];
    });
}

function loadMyClubs() {
    const myClubsContainer = document.getElementById('myClubsContainer');
    if (!myClubsContainer || !currentUser) return;
    
    const clubIds = USER_CLUBS.filter(uc => uc.user_id === currentUser.user_id).map(uc => ({ club_id: uc.club_id, join_date: uc.join_date }));
    const myClubs = ALL_CLUBS.filter(club => clubIds.some(id => id.club_id === club.club_id)).map(club => ({
        ...club,
        join_date: clubIds.find(id => id.club_id === club.club_id).join_date
    }));
    
    displayMyClubs(myClubs, myClubsContainer);
}

function loadMyEvents() {
    const container = document.getElementById('myEventsContainer');
    if (!container || !currentUser) return;
    
    const myEventIds = EVENT_REGISTRATIONS.filter(reg => reg.user_id === currentUser.user_id).map(reg => reg.event_id);
    const myEvents = MOCK_EVENTS.filter(event => myEventIds.includes(event.event_id));
    
    if (myEvents.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-light); grid-column: 1 / -1;">You are not registered for any events.</p>';
        document.getElementById('myEventsCount').textContent = '0';
        return;
    }

    container.innerHTML = myEvents.map(event => `
        <div class="event-card" style="cursor: default;">
            <h4>📅 ${event.title}</h4>
            <p><strong>Club:</strong> ${ALL_CLUBS.find(c => c.club_id === event.club_id).club_name}</p>
            <p><strong>Date:</strong> ${event.date}</p>
            <p><strong>Venue:</strong> ${event.venue}</p>
            <p>${event.description}</p>
            <button class="btn btn-primary" style="margin-top: 1rem;">View Details</button>
        </div>
    `).join('');
    
    document.getElementById('myEventsCount').textContent = myEvents.length;
}

function loadJoinRequests() {
    const container = document.getElementById('joinRequestsContainer');
    if (!container || !currentUser) return;
    
    const userRequests = JOIN_REQUESTS.filter(r => r.user_id === currentUser.user_id);
    
    if (userRequests.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-light);">No pending join requests.</p>';
        document.getElementById('pendingRequestsCount').textContent = '0';
        return;
    }
    
    container.innerHTML = userRequests.map(request => {
        const club = ALL_CLUBS.find(c => c.club_id === request.club_id);
        const statusColor = request.status === 'pending' ? '#f39c12' : request.status === 'approved' ? '#10b981' : '#ef4444';
        const statusText = request.status.toUpperCase();
        
        return `
            <div style="background: rgba(250, 243, 224, 0.1); padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; border-left: 5px solid ${statusColor};">
                <h4 style="color: var(--color-light); display: flex; justify-content: space-between; align-items: center;">
                    ${club ? club.club_name : 'Unknown Club'} 
                    <span style="font-size: 0.8rem; background: ${statusColor}; padding: 0.2rem 0.5rem; border-radius: 5px; color: #333;">${statusText}</span>
                </h4>
                <p>Date Submitted: ${request.date}</p>
                <p style="margin-top: 0.5rem; font-style: italic; opacity: 0.8;">Reason: ${request.reason}</p>
            </div>
        `;
    }).join('');

    document.getElementById('pendingRequestsCount').textContent = userRequests.filter(r => r.status === 'pending').length;
}

// ============================================================================
// ADMIN REQUEST APPROVAL FUNCTIONS
// ============================================================================

function loadAdminRequests() {
    const container = document.getElementById('adminRequestsContainer');
    if (!container) return;
    
    const pendingRequests = JOIN_REQUESTS.filter(r => r.status === 'pending');
    
    if (pendingRequests.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--color-light); padding: 2rem;">No pending join requests.</p>';
        return;
    }
    
    container.innerHTML = pendingRequests.map(request => {
        const club = ALL_CLUBS.find(c => c.club_id === request.club_id);
        const user = MOCK_USERS.find(u => u.user_id === request.user_id);
        
        return `
            <div style="background: rgba(250, 243, 224, 0.1); padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; border-left: 5px solid #f39c12; display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem;">
                <div style="flex: 1;">
                    <h4 style="color: var(--color-light); margin-bottom: 0.5rem;">
                        ${club ? club.club_name : 'Unknown Club'}
                    </h4>
                    <p><strong>Student:</strong> ${user ? user.full_name : 'Unknown'} (ID: ${user ? user.user_id : 'N/A'})</p>
                    <p><strong>Email:</strong> ${user ? user.email : 'N/A'}</p>
                    <p><strong>Roll Number:</strong> ${user ? user.roll_number : 'N/A'}</p>
                    <p><strong>Date Submitted:</strong> ${request.date}</p>
                    <p style="margin-top: 0.5rem; font-style: italic; opacity: 0.8;"><strong>Reason:</strong> ${request.reason}</p>
                </div>
                <div style="display: flex; gap: 0.5rem; flex-direction: column;">
                    <button class="btn btn-primary" onclick="approveRequest(${request.request_id})" style="background: #10b981; min-width: 120px;">
                        ✅ Approve
                    </button>
                    <button class="btn btn-secondary" onclick="rejectRequest(${request.request_id})" style="background: #ef4444; min-width: 120px; color: white;">
                        ❌ Reject
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function approveRequest(requestId) {
    const request = JOIN_REQUESTS.find(r => r.request_id === requestId);
    if (!request) {
        showToast('Request not found.', 'error');
        return;
    }
    
    // Update request status
    request.status = 'approved';
    
    // Add user to club
    const userClubExists = USER_CLUBS.some(uc => uc.user_id === request.user_id && uc.club_id === request.club_id);
    if (!userClubExists) {
        USER_CLUBS.push({
            user_id: request.user_id,
            club_id: request.club_id,
            join_date: new Date().toISOString().split('T')[0]
        });
    }
    
    showToast('Request approved! Student has been added to the club.', 'success');
    loadAdminRequests();
}

function rejectRequest(requestId) {
    const request = JOIN_REQUESTS.find(r => r.request_id === requestId);
    if (!request) {
        showToast('Request not found.', 'error');
        return;
    }
    
    // Update request status
    request.status = 'rejected';
    
    showToast('Request rejected!', 'default');
    loadAdminRequests();
}

function loadStudentDashboard() {
    if (!currentUser || currentUser.role !== 'student') {
        window.location.href = 'index.html'; // Redirect if not logged in or not a student
        return;
    }
    document.getElementById('welcomeName').textContent = currentUser.full_name.split(' ')[0];
    populateProfileForm();
    loadMyClubs();
    loadMyEvents();
    loadJoinRequests();
}

function loadAdminDashboard() {
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = 'index.html'; // Redirect if not admin
        return;
    }
    
    // Populate stats
    document.getElementById('totalClubsCount').textContent = ALL_CLUBS.length;
    document.getElementById('totalUsersCount').textContent = MOCK_USERS.length;
    document.getElementById('pendingRequestsAdminCount').textContent = JOIN_REQUESTS.filter(r => r.status === 'pending').length;
    
    // Populate club select dropdowns
    const clubSelects = document.querySelectorAll('#addEventForm select[name="club_id"], #editClubForm select[name="club_id"]');
    clubSelects.forEach(select => {
        select.innerHTML = '<option value="">Select Club</option>' + ALL_CLUBS.map(club => `<option value="${club.club_id}">${club.club_name}</option>`).join('');
    });
    
    // Load pending join requests for approval
    loadAdminRequests();
    
    // Load management tables/lists (omitted for brevity, but this is where they would go)
}

function loadClubDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const clubId = parseInt(urlParams.get('id'));

    const clubDetailsContainer = document.getElementById('clubDetailsContainer');

    if (!clubId) {
        clubDetailsContainer.innerHTML = '<p style="text-align: center; color: var(--color-light); margin-top: 5rem;">Error: Club ID not specified.</p>';
        return;
    }

    const club = ALL_CLUBS.find(c => c.club_id === clubId);

    if (!club) {
        clubDetailsContainer.innerHTML = '<p style="text-align: center; color: var(--color-light); margin-top: 5rem;">Error: Club not found.</p>';
        return;
    }
    
    // Check if the current user is already a member (to disable the button)
    const isMember = currentUser && USER_CLUBS.some(uc => uc.user_id === currentUser.user_id && uc.club_id === clubId);
    
    // Check if the current user has a pending request for this club
    const hasPendingRequest = currentUser && JOIN_REQUESTS.some(r => r.user_id === currentUser.user_id && r.club_id === clubId && r.status === 'pending');

    let buttonHtml = '';
    if (isMember) {
        buttonHtml = `<button class="btn btn-secondary" disabled style="background-color: #556B2F; color: white;">✅ You are a Member</button>`;
    } else if (hasPendingRequest) {
        buttonHtml = `<button class="btn btn-secondary" disabled style="background-color: #f39c12; color: white;">⏳ Request Pending...</button>`;
    } else {
        buttonHtml = `
            <button class="btn btn-primary" onclick="openJoinModal(${club.club_id}, '${club.club_name}')">
                Request to Join
            </button>
        `;
    }

    // Generate the HTML based on the user's desired format
    clubDetailsContainer.innerHTML = `
        <div class="club-details-banner">
            <h1>${club.club_name}</h1>
            
            <div class="mentor-info-block" style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 8px; margin-top: 1.5rem; border: 1px solid var(--color-primary);">
                <p><strong>Mentor:</strong> ${club.mentor_name || club.faculty_name}</p>
                <p><strong>Phone:</strong> ${club.mentor_phone || 'N/A'}</p>
                <p><strong>Email:</strong> ${club.mentor_email || 'N/A'}</p>
                <p><strong>Meeting Days:</strong> ${club.meeting_days || 'Varies'}, ${club.meeting_time || 'Varies'}</p>
                <p><strong>Room:</strong> ${club.meeting_room || 'Contact Mentor'}</p>
            </div>
            
            <div style="margin-top: 2rem;">
                <h3 style="color: var(--color-light);">📝 Description:</h3>
                <p>${club.description}</p>
            </div>
            
            <div style="margin-top: 2rem; display: flex; flex-wrap: wrap; gap: 2rem; align-items: center;">
                <div>
                    <h3 style="color: var(--color-light);">📌 Members Count:</h3>
                    <p style="font-size: 1.5rem; font-weight: bold; color: var(--color-primary);">${club.member_count}</p>
                </div>
                <div>
                    <h3 style="color: var(--color-light);">📌 Activities:</h3>
                    <p>${club.activities ? club.activities.join(', ') : 'No listed activities.'}</p>
                </div>
            </div>

            <div style="margin-top: 3rem;">
                ${buttonHtml}
            </div>
        </div>
    `;

    // Load Events specific to this club
    const clubEvents = MOCK_EVENTS.filter(e => e.club_id === clubId);
    if (clubEvents.length > 0) {
        const eventsContainer = document.getElementById('clubEventsContainer');
        eventsContainer.innerHTML = clubEvents.map(event => `
            <div class="event-card">
                <h4>📅 ${event.title}</h4>
                <p><strong>Date:</strong> ${event.date}</p>
                <p><strong>Venue:</strong> ${event.venue}</p>
                <p>${event.description}</p>
            </div>
        `).join('');
        document.getElementById('clubEventsSection').style.display = 'block';
    } else {
         document.getElementById('clubEventsSection').style.display = 'none';
    }
    
    // Hide loading spinner if it was present
    const loadingSpinner = document.querySelector('#clubDetailsContainer .loading-spinner');
    if (loadingSpinner) {
        loadingSpinner.style.display = 'none';
    }
}


// ============================================================================
// SEARCH AND FILTER
// ============================================================================

function initializeSearchAndFilter() {
    const searchInput = document.getElementById('searchInput');
    const filterSelect = document.getElementById('categoryFilter');

    if (searchInput) {
        searchInput.addEventListener('input', applySearchAndFilter);
    }
    if (filterSelect) {
        filterSelect.addEventListener('change', applySearchAndFilter);
    }
}

function applySearchAndFilter() {
    const searchInput = document.getElementById('searchInput');
    const filterSelect = document.getElementById('categoryFilter');
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const category = filterSelect ? filterSelect.value : 'all';

    let filteredClubs = ALL_CLUBS;

    // Filter by category
    if (category !== 'all') {
        filteredClubs = filteredClubs.filter(club => club.category === category);
    }

    // Filter by search term (name or description)
    if (searchTerm) {
        filteredClubs = filteredClubs.filter(club => 
            club.club_name.toLowerCase().includes(searchTerm) ||
            club.description.toLowerCase().includes(searchTerm)
        );
    }

    // Display the filtered results
    const clubContainer = document.getElementById('clubsContainer');
    if (clubContainer) {
        displayClubsInContainer(filteredClubs, clubContainer);
    }
}

// ============================================================================
// PAGE LOADERS
// ============================================================================

// Function alias used by search and filter to display clubs on index.html
function displayClubs(clubs) {
    const container = document.getElementById('clubsContainer');
    if (container) {
        displayClubsInContainer(clubs, container);
    }
}

// Main function to load all content on the home page (index.html)
function loadIndexPage() {
    const clubContainer = document.getElementById('clubsContainer');
    // CRITICAL FIX: Display all clubs using the data defined at the top
    if (clubContainer) {
        displayClubs(ALL_CLUBS); 
    }
    
    updateHeaderUI();
}

function getCurrentPage() {
    return window.location.pathname.split('/').pop();
}

function updateUserUI() {
    updateHeaderUI();
}

// ============================================================================
// EXECUTION: Run the main functions when the page finishes loading
// ============================================================================

window.addEventListener('DOMContentLoaded', () => {
    // 1. Setup UI
    updateUserUI();
    initializeForms();
    initializeSearchAndFilter();
    
    // 2. Page-specific initialization
    const currentPage = getCurrentPage();
    
    if (currentPage === 'index.html' || currentPage === '') {
        // --- FIXED EXECUTION: Load clubs on the homepage ---
        loadIndexPage();
    } else if (currentPage === 'clubdetails.html') {
        loadClubDetails();
    } else if (currentPage === 'studentdashboard.html') {
        loadStudentDashboard();
    } else if (currentPage === 'admindashboard.html') {
        loadAdminDashboard();
    }
    
    // Optional: Show welcome message for logged-in users on their first visit
    if (currentUser && currentPage === 'index.html') {
        setTimeout(() => {
            showToast(`Welcome back, ${currentUser.full_name.split(' ')[0]}!`);
        }, 500);
    }

    console.log('🎓 Heritage Club Portal - JavaScript Loaded Successfully!');
});