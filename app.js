// Application Data
const appData = {
  currentUser: null,
  users: {
    'alex.chen@student.nct.ca': {
      id: 'user_001',
      name: 'Alex Chen',
      email: 'alex.chen@student.nct.ca',
      role: 'student',
      skills: ['React', 'Node.js', 'Python', 'UI/UX Design'],
      experience_level: 'intermediate',
      year_of_study: '3rd Year Computer Science',
      availability: 'full_time',
      bio: 'Passionate about building user-centric applications with modern web technologies',
      points: 245,
      badges: ['first_timer', 'team_player', 'code_master'],
      hackathons_participated: 3,
      team_id: 'team_001'
    },
    'jashandeep.kaur@student.nct.ca': {
      id: 'user_004',
      name: 'Jashandeep Kaur',
      email: 'jashandeep.kaur@student.nct.ca',
      role: 'student',
      skills: ['Java', 'Spring Boot', 'MySQL', 'Angular'],
      experience_level: 'intermediate',
      year_of_study: '2nd Year Software Development',
      availability: 'full_time',
      bio: 'Full-stack developer passionate about enterprise applications and database optimization',
      points: 85,
      badges: ['first_timer', 'team_player'],
      hackathons_participated: 1,
      team_id: 'team_001'
    },
    'nehajeet.kaur@student.nct.ca': {
      id: 'user_005',
      name: 'Nehajeet Kaur',
      email: 'nehajeet.kaur@student.nct.ca',
      role: 'student',
      skills: ['Python', 'Django', 'PostgreSQL', 'Machine Learning'],
      experience_level: 'advanced',
      year_of_study: '3rd Year Computer Science',
      availability: 'full_time',
      bio: 'AI enthusiast with focus on natural language processing and data analytics',
      points: 145,
      badges: ['first_timer', 'code_master', 'innovation_star'],
      hackathons_participated: 2,
      team_id: 'team_002'
    },
    'anmol.singh@student.nct.ca': {
      id: 'user_006',
      name: 'Anmol Singh',
      email: 'anmol.singh@student.nct.ca',
      role: 'student',
      skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      experience_level: 'intermediate',
      year_of_study: '2nd Year Web Development',
      availability: 'part_time',
      bio: 'MERN stack developer with interests in modern web technologies and user experience',
      points: 95,
      badges: ['first_timer', 'team_player'],
      hackathons_participated: 1,
      team_id: 'team_003'
    },
    'sukhpal.singh@student.nct.ca': {
      id: 'user_007',
      name: 'Sukhpal Singh',
      email: 'sukhpal.singh@student.nct.ca',
      role: 'student',
      skills: ['C#', '.NET', 'Azure', 'SQL Server'],
      experience_level: 'intermediate',
      year_of_study: '3rd Year Software Engineering',
      availability: 'full_time',
      bio: 'Microsoft technology stack specialist with cloud development experience',
      points: 110,
      badges: ['first_timer', 'team_player', 'code_master'],
      hackathons_participated: 1,
      team_id: 'team_002'
    },
    'ravi.ravi@student.nct.ca': {
      id: 'user_008',
      name: 'Ravi Ravi',
      email: 'ravi.ravi@student.nct.ca',
      role: 'student',
      skills: ['Flutter', 'Dart', 'Firebase', 'UI/UX Design'],
      experience_level: 'beginner',
      year_of_study: '1st Year Mobile App Development',
      availability: 'full_time',
      bio: 'Mobile app developer focused on cross-platform development and user interface design',
      points: 45,
      badges: ['first_timer'],
      hackathons_participated: 1,
      team_id: 'team_003'
    },
    'sarah.johnson@nct.ca': {
      id: 'user_002',
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@nct.ca',
      role: 'mentor',
      expertise: ['Machine Learning', 'Data Science', 'Research Methods'],
      department: 'Computer Science',
      experience_years: 8,
      mentor_rating: 4.8,
      points: 180
    },
    'm.rodriguez@nct.ca': {
      id: 'user_003',
      name: 'Prof. Michael Rodriguez',
      email: 'm.rodriguez@nct.ca',
      role: 'judge',
      expertise: ['Software Engineering', 'System Architecture', 'Innovation Management'],
      judging_experience: '5+ years',
      points: 320,
      projects_judged: 47
    },
    'admin@nct.ca': {
      id: 'user_009',
      name: 'NCT Admin',
      email: 'admin@nct.ca',
      role: 'coordinator',
      points: 500
    }
  },
  events: {
    'hack_2025_spring': {
      id: 'hack_2025_spring',
      name: 'Spring Innovation Challenge 2025',
      description: 'Build solutions for sustainable technology and environmental challenges',
      start_date: '2025-03-15T09:00:00Z',
      end_date: '2025-03-17T18:00:00Z',
      registration_deadline: '2025-03-10T23:59:59Z',
      max_team_size: 4,
      status: 'upcoming',
      categories: ['Sustainability', 'AI/ML', 'Web Development', 'Mobile Apps'],
      prizes: {
        first: '$5000',
        second: '$3000',
        third: '$1500',
        special_awards: ['Best UI/UX', 'Most Innovative', "People's Choice"]
      },
      registrations: 156,
      teams_formed: 42
    },
    'hack_2025_winter': {
      id: 'hack_2025_winter',
      name: 'Winter HealthTech Hackathon',
      description: 'Develop healthcare solutions using emerging technologies',
      start_date: '2025-01-20T09:00:00Z',
      end_date: '2025-01-22T18:00:00Z',
      registration_deadline: '2025-01-15T23:59:59Z',
      max_team_size: 5,
      status: 'completed',
      categories: ['Healthcare', 'IoT', 'Data Analytics', 'Blockchain'],
      registrations: 203,
      teams_formed: 51,
      projects_submitted: 47
    }
  },
  projects: {
    'proj_001': {
      id: 'proj_001',
      title: 'EcoTrack - Carbon Footprint Monitor',
      description: 'AI-powered mobile app that tracks and reduces personal carbon footprint through gamification',
      team_id: 'team_001',
      team_name: 'EcoWarriors',
      hackathon_id: 'hack_2025_winter',
      technologies: ['React Native', 'TensorFlow', 'Firebase', 'Node.js'],
      submission_status: 'submitted',
      github_url: 'https://github.com/team001/ecotrack',
      demo_url: 'https://ecotrack-demo.herokuapp.com',
      category: 'Sustainability',
      scores: {
        technical: 8.5,
        innovation: 9.0,
        business: 7.5,
        presentation: 8.0,
        ux: 8.5
      },
      total_score: 8.3
    },
    'proj_002': {
      id: 'proj_002',
      title: 'HealthAI Assistant',
      description: 'Machine learning powered health monitoring system with predictive analytics',
      team_id: 'team_002',
      team_name: 'HealthTech Innovators',
      hackathon_id: 'hack_2025_winter',
      technologies: ['Python', 'TensorFlow', 'Django', 'PostgreSQL'],
      submission_status: 'in_progress',
      github_url: 'https://github.com/team002/healthai',
      demo_url: 'https://healthai-demo.azurewebsites.net',
      category: 'Healthcare',
      scores: {
        technical: 0,
        innovation: 0,
        business: 0,
        presentation: 0,
        ux: 0
      },
      total_score: 0
    },
    'proj_003': {
      id: 'proj_003',
      title: 'ConnectU - Student Networking Platform',
      description: 'Social platform connecting students based on interests and academic goals',
      team_id: 'team_003',
      team_name: 'NextGen Developers',
      hackathon_id: 'hack_2025_spring',
      technologies: ['React', 'Node.js', 'MongoDB', 'Flutter'],
      submission_status: 'planning',
      github_url: 'https://github.com/team003/connectu',
      demo_url: 'https://connectu-demo.vercel.app',
      category: 'Web Development',
      scores: {
        technical: 0,
        innovation: 0,
        business: 0,
        presentation: 0,
        ux: 0
      },
      total_score: 0
    }
  },
  teams: {
    'team_001': {
      id: 'team_001',
      name: 'EcoWarriors',
      hackathon_id: 'hack_2025_winter',
      members: ['Alex Chen', 'Jashandeep Kaur'],
      leader: 'Alex Chen',
      skills: ['React', 'Node.js', 'Python', 'Java', 'Spring Boot', 'MySQL', 'UI/UX Design'],
      project_id: 'proj_001',
      status: 'active'
    },
    'team_002': {
      id: 'team_002',
      name: 'HealthTech Innovators',
      hackathon_id: 'hack_2025_winter',
      members: ['Nehajeet Kaur', 'Sukhpal Singh'],
      leader: 'Nehajeet Kaur',
      skills: ['Python', 'Django', 'PostgreSQL', 'Machine Learning', 'C#', '.NET', 'Azure', 'SQL Server'],
      project_id: 'proj_002',
      status: 'active'
    },
    'team_003': {
      id: 'team_003',
      name: 'NextGen Developers',
      hackathon_id: 'hack_2025_spring',
      members: ['Anmol Singh', 'Ravi Ravi'],
      leader: 'Anmol Singh',
      skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Flutter', 'Dart', 'Firebase', 'UI/UX Design'],
      project_id: 'proj_003',
      status: 'forming'
    }
  },
  badges: {
    first_timer: { name: 'First Timer', description: 'Participated in first hackathon', icon: '🎯' },
    team_player: { name: 'Team Player', description: 'Successfully collaborated in a team', icon: '🤝' },
    innovation_star: { name: 'Innovation Star', description: 'Received high innovation scores', icon: '⭐' },
    code_master: { name: 'Code Master', description: 'Excellent technical implementation', icon: '💻' },
    pitch_perfect: { name: 'Pitch Perfect', description: 'Outstanding presentation skills', icon: '🎤' }
  },
  notifications: [
    { id: 1, type: 'deadline_reminder', message: 'Spring Innovation Challenge registration closes in 2 days!', time: '2 hours ago', read: false },
    { id: 2, type: 'team_invitation', message: 'Nehajeet Kaur invited you to join HealthTech Innovators team', time: '3 hours ago', read: false },
    { id: 3, type: 'system_update', message: '5 new students joined the platform! Check out the updated student directory.', time: '4 hours ago', read: false },
    { id: 4, type: 'team_formation', message: 'New team "NextGen Developers" formed for Spring Challenge', time: '5 hours ago', read: false },
    { id: 5, type: 'mentor_message', message: 'Dr. Sarah Johnson: "Great progress on your projects! Keep up the excellent work."', time: '6 hours ago', read: false },
    { id: 6, type: 'results_announced', message: 'Winter HealthTech Hackathon results are now available', time: '1 day ago', read: false }
  ],
  chatConversations: {
    'conv_001': {
      id: 'conv_001',
      type: 'team',
      participants: ['Alex Chen', 'Jashandeep Kaur'],
      team_id: 'team_001',
      title: 'EcoWarriors Team Chat',
      messages: [
        { id: 1, sender: 'Alex Chen', content: 'Hey team! Ready to work on our EcoTrack project?', timestamp: '2025-01-25T10:00:00Z', read: true },
        { id: 2, sender: 'Jashandeep Kaur', content: 'Absolutely! I\'ve been researching the carbon tracking APIs.', timestamp: '2025-01-25T10:15:00Z', read: true },
        { id: 3, sender: 'Alex Chen', content: 'Great! Let\'s set up our development environment first.', timestamp: '2025-01-25T10:30:00Z', read: false }
      ],
      unread_count: 1
    },
    'conv_002': {
      id: 'conv_002',
      type: 'mentor',
      participants: ['Dr. Sarah Johnson', 'Alex Chen'],
      title: 'Mentoring Session - Alex Chen',
      messages: [
        { id: 1, sender: 'Dr. Sarah Johnson', content: 'Hi Alex! How is your project progressing?', timestamp: '2025-01-26T14:00:00Z', read: true },
        { id: 2, sender: 'Alex Chen', content: 'Going well! We\'re working on the ML algorithm for carbon tracking.', timestamp: '2025-01-26T14:15:00Z', read: true },
        { id: 3, sender: 'Dr. Sarah Johnson', content: 'Excellent! Have you considered using clustering algorithms?', timestamp: '2025-01-26T14:30:00Z', read: false }
      ],
      unread_count: 1
    },
    'conv_003': {
      id: 'conv_003',
      type: 'general',
      participants: ['All Students'],
      title: 'Spring Innovation Challenge - General',
      messages: [
        { id: 1, sender: 'NCT Admin', content: 'Welcome to Spring Innovation Challenge 2025!', timestamp: '2025-03-01T09:00:00Z', read: true },
        { id: 2, sender: 'NCT Admin', content: 'Registration deadline is March 10th. Don\'t miss out!', timestamp: '2025-03-05T10:00:00Z', read: true },
        { id: 3, sender: 'Alex Chen', content: 'Looking forward to this hackathon!', timestamp: '2025-03-06T15:30:00Z', read: true }
      ],
      unread_count: 0
    }
  },
  feedbackData: {
    'feedback_001': {
      id: 'feedback_001',
      from_user: 'Dr. Sarah Johnson',
      to_user: 'Alex Chen',
      type: 'mentor_feedback',
      project_id: 'proj_001',
      rating: 9,
      category: 'Technical Implementation',
      comment: 'Excellent use of React Native and clean code structure. Your component architecture is well thought out.',
      date: '2025-01-25T10:30:00Z',
      read: false
    },
    'feedback_002': {
      id: 'feedback_002',
      from_user: 'Prof. Michael Rodriguez',
      to_user: 'Nehajeet Kaur',
      type: 'judge_feedback',
      project_id: 'proj_002',
      rating: 8,
      category: 'Innovation',
      comment: 'Creative approach to health monitoring with ML. Consider expanding the predictive models.',
      date: '2025-01-26T14:15:00Z',
      read: false
    },
    'feedback_003': {
      id: 'feedback_003',
      from_user: 'Dr. Sarah Johnson',
      to_user: 'Ravi Ravi',
      type: 'mentor_feedback',
      project_id: 'proj_003',
      rating: 7,
      category: 'UI/UX Design',
      comment: 'Good design principles, consider accessibility improvements and better color contrast.',
      date: '2025-03-10T16:45:00Z',
      read: false
    }
  },
  progressData: {
    'user_001': {
      overall_progress: 75,
      milestones: [
        { name: 'Project Planning', completed: true, date: '2025-01-20T00:00:00Z' },
        { name: 'UI/UX Design', completed: true, date: '2025-01-22T00:00:00Z' },
        { name: 'Backend Development', completed: true, date: '2025-01-25T00:00:00Z' },
        { name: 'Frontend Implementation', completed: false, target_date: '2025-01-28T00:00:00Z' },
        { name: 'Testing & Deployment', completed: false, target_date: '2025-01-30T00:00:00Z' }
      ],
      recent_activities: [
        { activity: 'Completed carbon tracking algorithm', date: '2025-01-25T15:30:00Z' },
        { activity: 'Added user authentication', date: '2025-01-24T11:20:00Z' },
        { activity: 'Designed app wireframes', date: '2025-01-22T09:45:00Z' }
      ]
    }
  },
  judgingCriteria: [
    { name: 'Technical Implementation', description: 'Quality of code, use of technology, scalability', weight: 30, max_score: 10 },
    { name: 'Innovation & Creativity', description: 'Originality of idea, creative problem-solving', weight: 25, max_score: 10 },
    { name: 'Business Impact', description: 'Market potential, feasibility, problem-solving effectiveness', weight: 20, max_score: 10 },
    { name: 'Presentation Quality', description: 'Clarity of pitch, visual aids, communication skills', weight: 15, max_score: 10 },
    { name: 'User Experience', description: 'Design, usability, accessibility', weight: 10, max_score: 10 }
  ]
};

// Application State
let currentView = 'dashboard';
let currentUser = null;

// DOM Elements
const loginPage = document.getElementById('loginPage');
const mainApp = document.getElementById('mainApp');
const loginForm = document.getElementById('loginForm');
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Event listeners
  loginForm.addEventListener('submit', handleLogin);
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('notificationBtn').addEventListener('click', toggleNotifications);
  document.getElementById('profileBtn').addEventListener('click', toggleProfile);
  
  // Navigation event listeners
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const view = e.currentTarget.getAttribute('data-view');
      switchView(view);
    });
  });
  
  // Team action buttons
  document.getElementById('createTeamBtn').addEventListener('click', showCreateTeamModal);
  document.getElementById('findTeamBtn').addEventListener('click', () => switchView('teams'));
  
  // Feedback buttons
  document.getElementById('viewProgressBtn').addEventListener('click', showProgressModal);
  document.getElementById('viewFeedbackBtn').addEventListener('click', () => loadFeedback());
  
  // Profile button
  document.getElementById('editProfileBtn').addEventListener('click', showEditProfileModal);
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.notifications')) {
      document.getElementById('notificationDropdown').classList.remove('active');
    }
    if (!e.target.closest('.user-profile')) {
      document.querySelector('.profile-dropdown').classList.remove('active');
    }
  });

  // Modal overlay click to close
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });
}

// Authentication
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;
  
  // Demo credentials mapping
  const demoCredentials = {
    'alex.chen@student.nct.ca': 'alexc2025',
    'jashandeep.kaur@student.nct.ca': 'jkaur2025',
    'nehajeet.kaur@student.nct.ca': 'nkaur2025',
    'anmol.singh@student.nct.ca': 'asingh2025',
    'sukhpal.singh@student.nct.ca': 'ssingh2025',
    'ravi.ravi@student.nct.ca': 'rravi2025',
    'sarah.johnson@nct.ca': 'mentor2025',
    'm.rodriguez@nct.ca': 'judge2025',
    'admin@nct.ca': 'admin2025'
  };
  
  const user = appData.users[email];
  const expectedPassword = demoCredentials[email];
  
  if (user && user.role === role && password === expectedPassword) {
    currentUser = user;
    appData.currentUser = user;
    showMainApp();
  } else {
    alert('Invalid credentials or role mismatch. Please check the demo credentials and try again.');
  }
}

function handleLogout() {
  currentUser = null;
  appData.currentUser = null;
  showLoginPage();
}

function showLoginPage() {
  loginPage.classList.add('active');
  mainApp.classList.remove('active');
}

function showMainApp() {
  loginPage.classList.remove('active');
  mainApp.classList.add('active');
  
  // Update user info in header
  document.getElementById('userName').textContent = currentUser.name;
  document.getElementById('userRole').textContent = currentUser.role;
  
  // Show/hide navigation based on role
  updateNavigationForRole();
  
  // Load dashboard
  switchView('dashboard');
  
  // Load notifications
  loadNotifications();
}

// Mentor Enhancement Functions
function provideFeedback(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  const content = `
    <form id="feedbackForm">
      <div class="form-group">
        <label class="form-label">Feedback Category</label>
        <select id="feedbackCategory" class="form-control" required>
          <option value="Technical Implementation">Technical Implementation</option>
          <option value="Team Collaboration">Team Collaboration</option>
          <option value="Project Planning">Project Planning</option>
          <option value="Innovation">Innovation</option>
          <option value="Presentation Skills">Presentation Skills</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Rating (1-10)</label>
        <input type="range" id="feedbackRating" class="form-control" min="1" max="10" value="8" oninput="updateRatingDisplay()">
        <div style="text-align: center; margin-top: 8px;">
          <span id="ratingDisplay" style="font-size: 24px; font-weight: bold; color: var(--color-primary);">8</span>/10
        </div>
      </div>
      
      <div class="form-group">
        <label class="form-label">Detailed Feedback</label>
        <textarea id="feedbackComment" class="form-control" rows="4" required placeholder="Provide constructive feedback and suggestions..."></textarea>
      </div>
      
      <div class="form-group">
        <label class="form-label">Recommendations for Improvement</label>
        <textarea id="feedbackRecommendations" class="form-control" rows="3" placeholder="Suggest specific areas for improvement..."></textarea>
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="submitFeedback('${teamId}')">Submit Feedback</button>
  `;
  
  showModal(`Provide Feedback - ${team.name}`, content, footer);
}

function updateRatingDisplay() {
  const rating = document.getElementById('feedbackRating').value;
  document.getElementById('ratingDisplay').textContent = rating;
}

function submitFeedback(teamId) {
  const team = appData.teams[teamId];
  const category = document.getElementById('feedbackCategory').value;
  const rating = parseInt(document.getElementById('feedbackRating').value);
  const comment = document.getElementById('feedbackComment').value;
  const recommendations = document.getElementById('feedbackRecommendations').value;
  
  if (!comment) {
    showNotificationFeedback('Please provide detailed feedback.');
    return;
  }
  
  const feedbackId = 'feedback_' + Date.now();
  const fullComment = comment + (recommendations ? `\n\nRecommendations: ${recommendations}` : '');
  
  appData.feedbackData[feedbackId] = {
    id: feedbackId,
    from_user: currentUser.name,
    to_user: team.members[0], // First member as representative
    type: 'mentor_feedback',
    team_id: teamId,
    rating: rating,
    category: category,
    comment: fullComment,
    date: new Date().toISOString(),
    read: false
  };
  
  showNotificationFeedback(`Feedback submitted to ${team.name}!`);
  closeModal();
}

function scheduleSession(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  const content = `
    <form id="sessionForm">
      <div class="form-group">
        <label class="form-label">Session Title</label>
        <input type="text" id="sessionTitle" class="form-control" required placeholder="e.g., Technical Architecture Review">
      </div>
      
      <div class="form-group">
        <label class="form-label">Date & Time</label>
        <input type="datetime-local" id="sessionDateTime" class="form-control" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Duration (minutes)</label>
        <select id="sessionDuration" class="form-control" required>
          <option value="30">30 minutes</option>
          <option value="45">45 minutes</option>
          <option value="60" selected>1 hour</option>
          <option value="90">1.5 hours</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Session Agenda</label>
        <textarea id="sessionAgenda" class="form-control" rows="3" placeholder="What will be covered in this session?"></textarea>
      </div>
      
      <div class="form-group">
        <label class="form-label">Meeting Platform</label>
        <select id="sessionPlatform" class="form-control" required>
          <option value="zoom">Zoom</option>
          <option value="teams">Microsoft Teams</option>
          <option value="meet">Google Meet</option>
          <option value="discord">Discord</option>
        </select>
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="confirmSession('${teamId}')">Schedule Session</button>
  `;
  
  showModal(`Schedule Session - ${team.name}`, content, footer);
}

function confirmSession(teamId) {
  const title = document.getElementById('sessionTitle').value;
  const dateTime = document.getElementById('sessionDateTime').value;
  const duration = document.getElementById('sessionDuration').value;
  const agenda = document.getElementById('sessionAgenda').value;
  const platform = document.getElementById('sessionPlatform').value;
  
  if (!title || !dateTime) {
    showNotificationFeedback('Please fill in all required fields.');
    return;
  }
  
  // Add notification
  appData.notifications.unshift({
    id: Date.now(),
    type: 'session_scheduled',
    message: `Mentoring session "${title}" scheduled for ${new Date(dateTime).toLocaleDateString()}`,
    time: 'Just now',
    read: false
  });
  
  updateNotificationCount();
  showNotificationFeedback('Mentoring session scheduled successfully!');
  closeModal();
}

function viewAllTeamsForMentoring() {
  const teams = Object.values(appData.teams);
  
  const content = `
    <div class="mentoring-teams">
      <h4>Teams Available for Mentoring</h4>
      
      <div class="teams-list">
        ${teams.map(team => {
          const needsMentor = !team.mentor_assigned;
          const project = team.project_id ? appData.projects[team.project_id] : null;
          
          return `
            <div class="mentoring-team-card" style="background: ${needsMentor ? 'var(--color-bg-4)' : 'var(--color-surface)'}; border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 16px; margin: 12px 0;">
              <div class="team-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <div>
                  <h5 style="margin: 0;">${team.name}</h5>
                  <p style="margin: 4px 0; font-size: 13px; color: var(--color-text-secondary);">${team.members.length} members • ${team.status}</p>
                  ${needsMentor ? '<span class="status status--warning">Needs Mentor</span>' : '<span class="status status--success">Has Mentor</span>'}
                </div>
                <button class="btn btn--primary btn--sm" onclick="mentorTeam('${team.id}')">Mentor Team</button>
              </div>
              
              <div class="team-details" style="font-size: 13px;">
                <p><strong>Members:</strong> ${team.members.join(', ')}</p>
                <p><strong>Skills:</strong> ${team.skills.slice(0, 4).join(', ')}${team.skills.length > 4 ? '...' : ''}</p>
                ${project ? `<p><strong>Project:</strong> ${project.title}</p>` : '<p style="color: var(--color-text-secondary);">No project started yet</p>'}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  showModal('Teams for Mentoring', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function updateNavigationForRole() {
  const role = currentUser.role;
  const navBtns = {
    teams: document.getElementById('teamsNavBtn'),
    projects: document.getElementById('projectsNavBtn'),
    judging: document.getElementById('judgingNavBtn'),
    analytics: document.getElementById('analyticsNavBtn')
  };
  
  // Reset all navigation visibility
  Object.values(navBtns).forEach(btn => btn.style.display = 'none');
  
  // Show navigation based on role
  const chatBtn = document.getElementById('chatNavBtn');
  const feedbackBtn = document.getElementById('feedbackNavBtn');
  
  // Show chat and feedback for all roles
  if (chatBtn) chatBtn.style.display = 'block';
  if (feedbackBtn) feedbackBtn.style.display = 'block';
  
  switch(role) {
    case 'student':
      navBtns.teams.style.display = 'block';
      navBtns.projects.style.display = 'block';
      break;
    case 'mentor':
      navBtns.teams.style.display = 'block';
      navBtns.projects.style.display = 'block';
      break;
    case 'judge':
      navBtns.judging.style.display = 'block';
      navBtns.projects.style.display = 'block';
      break;
    case 'coordinator':
      navBtns.teams.style.display = 'block';
      navBtns.projects.style.display = 'block';
      navBtns.analytics.style.display = 'block';
      document.getElementById('createEventBtn').style.display = 'block';
      break;
  }
}

// View Management
function switchView(viewName) {
  // Update navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-view') === viewName) {
      btn.classList.add('active');
    }
  });
  
  // Update views
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  
  const targetView = document.getElementById(viewName + 'View');
  if (targetView) {
    targetView.classList.add('active');
    currentView = viewName;
    
    // Load view content
    switch(viewName) {
      case 'dashboard':
        loadDashboard();
        break;
      case 'events':
        loadEvents();
        break;
      case 'teams':
        loadTeams();
        break;
      case 'projects':
        loadProjects();
        break;
      case 'judging':
        loadJudging();
        break;
      case 'analytics':
        loadAnalytics();
        break;
      case 'leaderboard':
        loadLeaderboard();
        break;
      case 'chat':
        loadChat();
        break;
      case 'feedback':
        loadFeedback();
        break;
      case 'profile':
        loadProfile();
        break;
    }
  }
}

// Dashboard
function loadDashboard() {
  const dashboardContent = document.getElementById('dashboardContent');
  const role = currentUser.role;
  
  let dashboardTitle = '';
  let dashboardSubtitle = '';
  
  switch(role) {
    case 'student':
      dashboardTitle = 'Welcome back, ' + currentUser.name.split(' ')[0] + '!';
      dashboardSubtitle = 'Ready to build something amazing?';
      break;
    case 'mentor':
      dashboardTitle = 'Mentor Dashboard';
      dashboardSubtitle = 'Guide the next generation of innovators';
      break;
    case 'judge':
      dashboardTitle = 'Judge Dashboard';
      dashboardSubtitle = 'Evaluate and score amazing projects';
      break;
    case 'coordinator':
      dashboardTitle = 'Admin Dashboard';
      dashboardSubtitle = 'Manage hackathons and oversee operations';
      break;
  }
  
  document.getElementById('dashboardTitle').textContent = dashboardTitle;
  document.getElementById('dashboardSubtitle').textContent = dashboardSubtitle;
  
  dashboardContent.innerHTML = getDashboardContent(role);
  
  // Add event listeners for dashboard actions
  addDashboardEventListeners();
}

function getDashboardContent(role) {
  switch(role) {
    case 'student':
      return getStudentDashboard();
    case 'mentor':
      return getMentorDashboard();
    case 'judge':
      return getJudgeDashboard();
    case 'coordinator':
      return getCoordinatorDashboard();
    default:
      return '<div class="card"><div class="card__body">Dashboard content not available.</div></div>';
  }
}

function getStudentDashboard() {
  const user = currentUser;
  const upcomingEvent = Object.values(appData.events).find(e => e.status === 'upcoming');
  const userTeam = user.team_id ? appData.teams[user.team_id] : null;
  const userProject = userTeam ? appData.projects[userTeam.project_id] : null;
  
  // Get personalized recommendations based on user skills
  const skillRecommendations = getSkillBasedRecommendations(user);
  
  return `
    <div class="dashboard-card" style="background: ${getPersonalizedBg(user.id)}; border-left: 4px solid var(--color-primary);">
      <h3><i class="fas fa-user card-icon"></i>Welcome ${user.name.split(' ')[0]}!</h3>
      <div class="stat-grid">
        <div class="stat-item">
          <span class="stat-value">${user.points}</span>
          <span class="stat-label">Points</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${user.badges ? user.badges.length : 0}</span>
          <span class="stat-label">Badges</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${user.hackathons_participated || 0}</span>
          <span class="stat-label">Hackathons</span>
        </div>
      </div>
      <p><strong>Specialization:</strong> ${getSpecializationText(user)}</p>
      <p><strong>Year:</strong> ${user.year_of_study}</p>
      <p><strong>Experience:</strong> ${user.experience_level}</p>
      ${user.availability === 'part_time' ? '<p><span class="status status--warning">Part-time availability</span></p>' : ''}
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-users card-icon"></i>Your Team</h3>
      ${userTeam ? `
        <div class="team-info">
          <h4>${userTeam.name} ${userTeam.leader === user.name ? '(Leader)' : ''}</h4>
          <p><strong>Members:</strong> ${userTeam.members.join(', ')}</p>
          <p><strong>Project:</strong> ${userProject ? userProject.title : 'No project assigned'}</p>
          <p><strong>Status:</strong> <span class="status status--${userTeam.status === 'active' ? 'success' : 'info'}">${userTeam.status}</span></p>
          <div class="team-actions">
            <button class="btn btn--primary btn--sm" onclick="viewTeam('${userTeam.id}')">Team Details</button>
            ${userProject ? `<button class="btn btn--secondary btn--sm" onclick="viewProject('${userProject.id}')">View Project</button>` : ''}
          </div>
        </div>
      ` : `
        <div class="team-status">
          <p>You're not part of a team yet. Join one for the upcoming hackathon!</p>
          <button class="btn btn--primary" onclick="findTeammates()">Find Team</button>
          <button class="btn btn--secondary" onclick="switchView('teams')">Browse Teams</button>
        </div>
      `}
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-lightbulb card-icon"></i>Recommended for You</h3>
      <div class="recommendations">
        ${skillRecommendations}
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-calendar card-icon"></i>Upcoming Events</h3>
      ${upcomingEvent ? `
        <div class="event-summary">
          <h4>${upcomingEvent.name}</h4>
          <p>${upcomingEvent.description}</p>
          <p><strong>Date:</strong> ${formatDate(upcomingEvent.start_date)}</p>
          <p><strong>Registration Deadline:</strong> ${formatDate(upcomingEvent.registration_deadline)}</p>
          ${getEventRelevance(user, upcomingEvent)}
          <button class="btn btn--primary" onclick="registerForEvent('${upcomingEvent.id}')">Register Now</button>
        </div>
      ` : '<p>No upcoming events.</p>'}
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-trophy card-icon"></i>Achievements</h3>
      <div class="badges-preview">
        ${user.badges ? user.badges.map(badgeId => {
          const badge = appData.badges[badgeId];
          return badge ? `<span class="badge" title="${badge.name}: ${badge.description}">${badge.icon}</span>` : '';
        }).join(' ') : '<p>No badges earned yet. Complete your first project to earn badges!</p>'}
      </div>
      ${user.badges && user.badges.length > 0 ? '<button class="btn btn--outline btn--sm" onclick="switchView(\'leaderboard\')">View Leaderboard</button>' : ''}
      <div class="progress-info" style="margin-top: 12px; font-size: 14px; color: var(--color-text-secondary);">
        <p>Next milestone: ${getNextMilestone(user)}</p>
      </div>
    </div>
  `;
}

function getMentorDashboard() {
  const user = currentUser;
  
  return `
    <div class="dashboard-card">
      <h3><i class="fas fa-chalkboard-teacher card-icon"></i>Mentoring Overview</h3>
      <div class="stat-grid">
        <div class="stat-item">
          <span class="stat-value">3</span>
          <span class="stat-label">Active Teams</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${user.mentor_rating || 'N/A'}</span>
          <span class="stat-label">Rating</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${user.experience_years}</span>
          <span class="stat-label">Years Exp.</span>
        </div>
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-users card-icon"></i>Assigned Teams</h3>
      <div class="team-list">
        <div class="team-item">
          <h4>Green Coders</h4>
          <p>Working on: EcoTrack - Carbon Footprint Monitor</p>
          <div class="team-actions">
            <button class="btn btn--sm btn--primary" onclick="chatWithTeam('team_001')">Chat</button>
            <button class="btn btn--sm btn--outline" onclick="viewTeamProgress('team_001')">View Progress</button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-comments card-icon"></i>Recent Feedback</h3>
      <p>"Great guidance on our ML implementation!" - Alex Chen</p>
      <p>"Thanks for the architecture advice." - Sarah Kim</p>
      <button class="btn btn--outline btn--sm">View All Feedback</button>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-calendar-check card-icon"></i>Upcoming Sessions</h3>
      <div class="session-list">
        <div class="session-item">
          <p><strong>Today, 3:00 PM</strong> - Team consultation with Green Coders</p>
        </div>
        <div class="session-item">
          <p><strong>Tomorrow, 10:00 AM</strong> - Technical review session</p>
        </div>
      </div>
    </div>
  `;
}

function getJudgeDashboard() {
  const user = currentUser;
  const projectsToJudge = Object.values(appData.projects).length;
  
  return `
    <div class="dashboard-card">
      <h3><i class="fas fa-gavel card-icon"></i>Judging Overview</h3>
      <div class="stat-grid">
        <div class="stat-item">
          <span class="stat-value">${projectsToJudge}</span>
          <span class="stat-label">Projects to Judge</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${user.projects_judged || 0}</span>
          <span class="stat-label">Total Judged</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${user.judging_experience}</span>
          <span class="stat-label">Experience</span>
        </div>
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-clipboard-list card-icon"></i>Pending Evaluations</h3>
      <div class="project-queue">
        <div class="project-item">
          <h4>EcoTrack - Carbon Footprint Monitor</h4>
          <p>Team: Green Coders</p>
          <button class="btn btn--primary btn--sm" onclick="startJudging('proj_001')">Start Judging</button>
        </div>
        <div class="project-item">
          <h4>HealthBot - AI Medical Assistant</h4>
          <p>Team: MedTech Innovators</p>
          <button class="btn btn--primary btn--sm" onclick="startJudging('proj_002')">Start Judging</button>
        </div>
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-chart-bar card-icon"></i>Judging Progress</h3>
      <div class="progress-overview">
        <p>Winter HealthTech Hackathon: <strong>0/2 completed</strong></p>
        <div class="progress-bar" style="width: 100%; height: 8px; background: var(--color-secondary); border-radius: 4px;">
          <div style="width: 0%; height: 100%; background: var(--color-primary); border-radius: 4px;"></div>
        </div>
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-star card-icon"></i>Judging Criteria</h3>
      <ul>
        <li>Technical Implementation (30%)</li>
        <li>Innovation & Creativity (25%)</li>
        <li>Business Impact (20%)</li>
        <li>Presentation Quality (15%)</li>
        <li>User Experience (10%)</li>
      </ul>
    </div>
  `;
}

function getCoordinatorDashboard() {
  const totalUsers = Object.keys(appData.users).length;
  const students = Object.values(appData.users).filter(u => u.role === 'student');
  const activeEvents = Object.values(appData.events).filter(e => e.status === 'upcoming').length;
  const completedEvents = Object.values(appData.events).filter(e => e.status === 'completed').length;
  const totalProjects = Object.keys(appData.projects).length;
  const activeTeams = Object.keys(appData.teams).length;
  
  return `
    <div class="dashboard-card">
      <h3><i class="fas fa-chart-line card-icon"></i>Platform Overview</h3>
      <div class="stat-grid">
        <div class="stat-item">
          <span class="stat-value">${totalUsers}</span>
          <span class="stat-label">Total Users</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${students.length}</span>
          <span class="stat-label">Students</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${activeTeams}</span>
          <span class="stat-label">Active Teams</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${totalProjects}</span>
          <span class="stat-label">Projects</span>
        </div>
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-users card-icon"></i>Student Directory</h3>
      <div class="student-summary">
        ${students.map(student => {
          const team = student.team_id ? appData.teams[student.team_id] : null;
          return `
            <div class="student-row" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; margin: 4px 0; background: ${getPersonalizedBg(student.id)}; border-radius: var(--radius-base);">
              <div>
                <strong>${student.name}</strong><br>
                <small style="color: var(--color-text-secondary);">${student.year_of_study} | ${student.points} points</small>
              </div>
              <div style="text-align: right; font-size: 12px;">
                ${team ? `Team: ${team.name}` : 'No team'}<br>
                <span style="color: var(--color-text-secondary);">${student.skills.slice(0, 2).join(', ')}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <button class="btn btn--outline btn--sm" style="margin-top: 12px;" onclick="viewAllUsers()">Manage All Users</button>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-calendar card-icon"></i>Event Management</h3>
      <div class="event-summary">
        <p><strong>Spring Innovation Challenge 2025</strong></p>
        <div class="event-stats" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 12px 0;">
          <div style="text-align: center; padding: 8px; background: var(--color-bg-1); border-radius: var(--radius-sm);">
            <div style="font-weight: 600; color: var(--color-primary);">162</div>
            <div style="font-size: 11px;">Registrations</div>
          </div>
          <div style="text-align: center; padding: 8px; background: var(--color-bg-3); border-radius: var(--radius-sm);">
            <div style="font-weight: 600; color: var(--color-success);">3</div>
            <div style="font-size: 11px;">Teams Formed</div>
          </div>
        </div>
        <div class="event-actions">
          <button class="btn btn--primary btn--sm" onclick="manageEvent('hack_2025_spring')">Manage Event</button>
          <button class="btn btn--secondary btn--sm" onclick="sendNotifications()">Send Updates</button>
        </div>
      </div>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-trophy card-icon"></i>Team Performance</h3>
      <div class="team-performance">
        ${Object.values(appData.teams).map(team => {
          const project = team.project_id ? appData.projects[team.project_id] : null;
          return `
            <div style="display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--color-card-border-inner);">
              <span><strong>${team.name}</strong> (${team.members.length} members)</span>
              <span style="font-size: 12px; color: var(--color-text-secondary);">
                ${project ? `Project: ${project.submission_status}` : 'No project'}
              </span>
            </div>
          `;
        }).join('')}
      </div>
      <button class="btn btn--outline btn--sm" style="margin-top: 12px;" onclick="switchView('analytics')">View Analytics</button>
    </div>
    
    <div class="dashboard-card">
      <h3><i class="fas fa-bell card-icon"></i>Quick Actions</h3>
      <div class="quick-actions" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
        <button class="btn btn--primary btn--sm" onclick="createEvent()">Create Event</button>
        <button class="btn btn--secondary btn--sm" onclick="sendAnnouncement()">Send Announcement</button>
        <button class="btn btn--outline btn--sm" onclick="generateReport()">Generate Report</button>
        <button class="btn btn--outline btn--sm" onclick="manageTeams()">Manage Teams</button>
      </div>
    </div>
  `;
}

function addDashboardEventListeners() {
  // Add any dashboard-specific event listeners here
}

// Helper functions for personalized dashboards
function getPersonalizedBg(userId) {
  const backgrounds = {
    'user_001': 'var(--color-bg-1)', // Alex - Blue
    'user_004': 'var(--color-bg-2)', // Jashandeep - Yellow
    'user_005': 'var(--color-bg-3)', // Nehajeet - Green
    'user_006': 'var(--color-bg-4)', // Anmol - Red
    'user_007': 'var(--color-bg-5)', // Sukhpal - Purple
    'user_008': 'var(--color-bg-6)'  // Ravi - Orange
  };
  return backgrounds[userId] || 'var(--color-bg-1)';
}

function getSpecializationText(user) {
  const specializations = {
    'user_001': 'Full-Stack Web Development',
    'user_004': 'Java Enterprise Development',
    'user_005': 'AI/ML & Data Science',
    'user_006': 'MERN Stack Development',
    'user_007': 'Microsoft Technologies & Cloud',
    'user_008': 'Mobile App Development'
  };
  return specializations[user.id] || 'General Software Development';
}

function getSkillBasedRecommendations(user) {
  const recommendations = {
    'user_001': `
      <p><strong>🎯 Focus Areas:</strong> Advanced React patterns, Node.js performance optimization</p>
      <p><strong>📚 Suggested Learning:</strong> GraphQL, Docker, Kubernetes</p>
      <p><strong>🤝 Team Matching:</strong> Backend developers, Data scientists</p>
    `,
    'user_004': `
      <p><strong>🎯 Focus Areas:</strong> Spring Boot microservices, Database optimization</p>
      <p><strong>📚 Suggested Learning:</strong> Spring Security, Redis, Apache Kafka</p>
      <p><strong>🤝 Team Matching:</strong> Frontend developers, DevOps specialists</p>
    `,
    'user_005': `
      <p><strong>🎯 Focus Areas:</strong> Deep Learning, NLP projects, Data pipeline optimization</p>
      <p><strong>📚 Suggested Learning:</strong> MLOps, TensorFlow Extended, PyTorch</p>
      <p><strong>🤝 Team Matching:</strong> Full-stack developers, Product managers</p>
    `,
    'user_006': `
      <p><strong>🎯 Focus Areas:</strong> MERN stack optimization, Modern React patterns</p>
      <p><strong>📚 Suggested Learning:</strong> Next.js, TypeScript, Testing frameworks</p>
      <p><strong>🤝 Team Matching:</strong> Backend developers, UI/UX designers</p>
      <p><small>⏰ <em>Part-time schedule considered for project planning</em></small></p>
    `,
    'user_007': `
      <p><strong>🎯 Focus Areas:</strong> Azure cloud architecture, .NET Core development</p>
      <p><strong>📚 Suggested Learning:</strong> Azure DevOps, Blazor, Entity Framework</p>
      <p><strong>🤝 Team Matching:</strong> Frontend developers, Mobile developers</p>
    `,
    'user_008': `
      <p><strong>🎯 Focus Areas:</strong> Flutter widgets, Firebase integration, Mobile UX</p>
      <p><strong>📚 Suggested Learning:</strong> State management (Bloc/Provider), Animations</p>
      <p><strong>🤝 Team Matching:</strong> Backend developers, Experienced mentors</p>
      <p><small>🌟 <em>Great beginner-friendly hackathons available!</em></small></p>
    `
  };
  return recommendations[user.id] || '<p>Explore various technology stacks and find your passion!</p>';
}

function getEventRelevance(user, event) {
  const relevantCategories = {
    'user_001': ['Web Development', 'AI/ML'],
    'user_004': ['Web Development', 'Sustainability'],
    'user_005': ['AI/ML', 'Healthcare', 'Data Analytics'],
    'user_006': ['Web Development', 'Mobile Apps'],
    'user_007': ['Web Development', 'Healthcare'],
    'user_008': ['Mobile Apps', 'Web Development']
  };
  
  const userRelevant = relevantCategories[user.id] || [];
  const matchingCategories = event.categories.filter(cat => userRelevant.includes(cat));
  
  if (matchingCategories.length > 0) {
    return `<p style="color: var(--color-success); font-size: 14px;">✨ Perfect match for your ${matchingCategories.join(', ')} skills!</p>`;
  }
  return '';
}

function getNextMilestone(user) {
  const points = user.points || 0;
  if (points < 50) return 'Earn 50 points to unlock Team Leader badge';
  if (points < 100) return 'Reach 100 points for Advanced Developer status';
  if (points < 200) return 'Get 200 points to become a Mentor candidate';
  return 'You\'re in the top tier! Aim for hackathon victories!';
}

// Events
function loadEvents() {
  const eventsGrid = document.getElementById('eventsGrid');
  const events = Object.values(appData.events);
  
  eventsGrid.innerHTML = events.map(event => `
    <div class="event-card">
      <div class="event-header">
        <h3 class="event-title">${event.name}</h3>
        <p class="event-date">${formatDate(event.start_date)} - ${formatDate(event.end_date)}</p>
        <span class="status status--${event.status === 'upcoming' ? 'info' : 'success'}">${event.status}</span>
      </div>
      <div class="event-body">
        <p class="event-description">${event.description}</p>
        <div class="event-meta">
          <div class="meta-item">
            <i class="fas fa-users"></i>
            <span>Max Team Size: ${event.max_team_size}</span>
          </div>
          <div class="meta-item">
            <i class="fas fa-calendar-alt"></i>
            <span>Registration Deadline: ${formatDate(event.registration_deadline)}</span>
          </div>
          <div class="meta-item">
            <i class="fas fa-trophy"></i>
            <span>First Prize: ${event.prizes.first}</span>
          </div>
          <div class="meta-item">
            <i class="fas fa-tags"></i>
            <span>${event.categories.length} Categories</span>
          </div>
        </div>
        <div class="event-categories">
          <strong>Categories:</strong>
          ${event.categories.map(cat => `<span class="skill-tag">${cat}</span>`).join(' ')}
        </div>
        <div class="event-actions">
          ${event.status === 'upcoming' ? 
            `<button class="btn btn--primary" onclick="registerForEvent('${event.id}')">Register</button>` :
            `<button class="btn btn--outline" onclick="viewEventResults('${event.id}')">View Results</button>`
          }
          <button class="btn btn--secondary" onclick="viewEventDetails('${event.id}')">Details</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Teams
function viewTeam(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  const project = team.project_id ? appData.projects[team.project_id] : null;
  
  const content = `
    <div class="team-details">
      <h3>${team.name}</h3>
      <p><strong>Leader:</strong> ${team.leader || 'Not assigned'}</p>
      <p><strong>Status:</strong> <span class="status status--${team.status === 'active' ? 'success' : 'info'}">${team.status}</span></p>
      <p><strong>Hackathon:</strong> ${appData.events[team.hackathon_id]?.name || 'Unknown'}</p>
      
      <h4>Team Members (${team.members.length}):</h4>
      <div class="member-list">
        ${team.members.map(memberName => {
          const member = Object.values(appData.users).find(u => u.name === memberName);
          return `
            <div class="member-card" style="background: var(--color-bg-1); padding: 12px; margin: 8px 0; border-radius: var(--radius-base);">
              <strong>${memberName}</strong> ${member && team.leader === memberName ? '👑 Leader' : ''}<br>
              <small>${member ? member.year_of_study : 'Student'}</small><br>
              <div class="member-skills">
                ${member ? member.skills.slice(0, 3).map(skill => `<span class="skill-tag" style="font-size: 11px;">${skill}</span>`).join(' ') : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
      
      <h4>Combined Skills:</h4>
      <div class="skills-overview">
        ${team.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join(' ')}
      </div>
      
      ${project ? `
        <h4>Current Project:</h4>
        <div class="project-preview">
          <h5>${project.title}</h5>
          <p>${project.description}</p>
          <p><strong>Status:</strong> <span class="status status--${project.submission_status === 'submitted' ? 'success' : 'warning'}">${project.submission_status}</span></p>
          <p><strong>Technologies:</strong> ${project.technologies.join(', ')}</p>
        </div>
      ` : '<p><em>No project assigned yet.</em></p>'}
    </div>
  `;
  
  showModal('Team Details', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function findTeammates() {
  // Enhanced team finder with skill matching
  const availableStudents = Object.values(appData.users).filter(u => 
    u.role === 'student' && u.id !== currentUser.id && !u.team_id
  );
  
  // Calculate compatibility scores
  const compatibleStudents = availableStudents.map(student => {
    let compatibilityScore = 0;
    
    // Skill overlap
    const commonSkills = currentUser.skills?.filter(skill => 
      student.skills?.includes(skill)
    ) || [];
    compatibilityScore += commonSkills.length * 10;
    
    // Experience level compatibility
    const experienceLevels = { beginner: 1, intermediate: 2, advanced: 3 };
    const levelDiff = Math.abs(
      experienceLevels[currentUser.experience_level] - experienceLevels[student.experience_level]
    );
    compatibilityScore += (3 - levelDiff) * 5;
    
    // Availability match
    if (currentUser.availability === student.availability) {
      compatibilityScore += 15;
    }
    
    return { ...student, compatibilityScore, commonSkills };
  }).sort((a, b) => b.compatibilityScore - a.compatibilityScore);
  
  const content = `
    <div class="teammate-finder">
      <div class="finder-header" style="margin-bottom: 20px; text-align: center;">
        <h4>AI-Powered Teammate Matching</h4>
        <p style="color: var(--color-text-secondary); font-size: 14px;">Based on your skills, experience, and availability</p>
      </div>
      
      <div class="compatibility-matches">
        ${compatibleStudents.slice(0, 6).map(student => `
          <div class="match-card" style="background: ${getPersonalizedBg(student.id)}; border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 16px; margin: 12px 0;">
            <div class="match-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <h5 style="margin: 0;">${student.name}</h5>
                <p style="margin: 4px 0; font-size: 13px; color: var(--color-text-secondary);">${student.year_of_study}</p>
              </div>
              <div class="compatibility-score" style="text-align: center;">
                <div style="font-size: 20px; font-weight: bold; color: var(--color-primary);">${student.compatibilityScore}%</div>
                <div style="font-size: 11px; color: var(--color-text-secondary);">Match</div>
              </div>
            </div>
            
            <div class="match-details">
              <div style="margin-bottom: 8px;">
                <strong>Shared Skills:</strong>
                ${student.commonSkills.length > 0 ? 
                  student.commonSkills.map(skill => `<span class="skill-tag" style="font-size: 10px; margin: 2px;">${skill}</span>`).join('') :
                  '<span style="font-size: 12px; color: var(--color-text-secondary);">No direct overlap</span>'
                }
              </div>
              
              <div style="margin-bottom: 8px;">
                <strong>Their Skills:</strong>
                ${student.skills.filter(s => !student.commonSkills.includes(s)).slice(0, 3).map(skill => 
                  `<span class="skill-tag" style="font-size: 10px; margin: 2px; background: var(--color-secondary);">${skill}</span>`
                ).join('')}
              </div>
              
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
                <div style="font-size: 12px; color: var(--color-text-secondary);">
                  ${student.experience_level} • ${student.availability.replace('_', ' ')}
                </div>
                <button class="btn btn--primary btn--sm" onclick="inviteToTeam('${student.id}')">Invite</button>
              </div>
            </div>
          </div>
        `).join('')}
        
        ${compatibleStudents.length === 0 ? 
          '<div class="empty-state" style="text-align: center; padding: 40px; color: var(--color-text-secondary);"><p>No available teammates found. Try updating your skills in profile settings.</p></div>' :
          ''
        }
      </div>
    </div>
  `;
  
  showModal('Find Teammates', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function loadTeams() {
  const teamsContent = document.getElementById('teamsContent');
  const teams = Object.values(appData.teams);
  
  if (currentUser.role === 'student') {
    // Show personalized team finder for students
    const availableStudents = Object.values(appData.users).filter(u => 
      u.role === 'student' && u.id !== currentUser.id && !u.team_id
    );
    
    teamsContent.innerHTML = `
      <div class="team-formation-section">
        <div class="dashboard-card">
          <h3><i class="fas fa-users-cog card-icon"></i>Student Directory</h3>
          <p>Connect with fellow students to form teams for hackathons.</p>
          
          <div class="student-directory">
            ${Object.values(appData.users).filter(u => u.role === 'student').map(student => {
              const isCurrentUser = student.id === currentUser.id;
              const teamInfo = student.team_id ? appData.teams[student.team_id] : null;
              
              return `
                <div class="student-card" style="background: ${getPersonalizedBg(student.id)}; margin: 12px 0; padding: 16px; border-radius: var(--radius-lg); border: 1px solid var(--color-card-border);">
                  <div class="student-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                    <div>
                      <h4 style="margin: 0;">${student.name} ${isCurrentUser ? '(You)' : ''}</h4>
                      <p style="margin: 4px 0; font-size: 13px; color: var(--color-text-secondary);">${student.year_of_study}</p>
                      <p style="margin: 0; font-size: 12px; color: var(--color-text-secondary);">Experience: ${student.experience_level}</p>
                    </div>
                    <div style="text-align: right;">
                      <span class="stat-value" style="font-size: 18px;">${student.points}</span>
                      <span class="stat-label" style="font-size: 11px;">points</span>
                    </div>
                  </div>
                  
                  <div class="student-skills" style="margin-bottom: 12px;">
                    ${student.skills.map(skill => `<span class="skill-tag" style="font-size: 11px; margin: 2px;">${skill}</span>`).join('')}
                  </div>
                  
                  <div class="student-status">
                    ${teamInfo ? `
                      <p style="margin: 0; font-size: 13px;"><strong>Team:</strong> ${teamInfo.name}</p>
                      <span class="status status--success">In Team</span>
                    ` : `
                      <p style="margin: 0; font-size: 13px; color: var(--color-text-secondary);">Available for team formation</p>
                      ${!isCurrentUser && !currentUser.team_id ? `<button class="btn btn--primary btn--sm" style="margin-top: 8px;" onclick="inviteToTeam('${student.id}')">Invite to Team</button>` : ''}
                    `}
                  </div>
                  
                  ${student.bio ? `<p style="margin: 8px 0 0 0; font-size: 12px; font-style: italic; color: var(--color-text-secondary);">${student.bio}</p>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
      
      <div class="current-teams-section">
        <h3 style="margin: 24px 0 16px 0;">Current Teams</h3>
        <div class="teams-grid">
          ${teams.map(team => {
            const maxSize = appData.events[team.hackathon_id]?.max_team_size || 4;
            const isUserTeam = currentUser.team_id === team.id;
            
            return `
              <div class="team-card" style="${isUserTeam ? 'border: 2px solid var(--color-primary); background: var(--color-bg-1);' : ''}">
                <div class="team-header">
                  <h4>${team.name} ${isUserTeam ? '(Your Team)' : ''}</h4>
                  <span class="status status--${team.status === 'active' ? 'success' : 'info'}">${team.status}</span>
                </div>
                <div class="team-members">
                  <strong>Members (${team.members.length}/${maxSize}):</strong><br>
                  ${team.members.map(member => {
                    const isLeader = team.leader === member;
                    return `<span class="member-tag" style="${isLeader ? 'background: var(--color-primary); color: var(--color-btn-primary-text);' : ''}">${member} ${isLeader ? '👑' : ''}</span>`;
                  }).join('')}
                </div>
                <div class="skills-list">
                  <strong>Combined Skills:</strong><br>
                  ${team.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
                ${team.project_id ? `
                  <div class="team-project" style="margin: 12px 0; padding: 8px; background: var(--color-bg-3); border-radius: var(--radius-sm);">
                    <strong>Project:</strong> ${appData.projects[team.project_id]?.title || 'Unknown'}<br>
                    <small>Status: ${appData.projects[team.project_id]?.submission_status || 'Unknown'}</small>
                  </div>
                ` : ''}
                <div class="team-actions">
                  ${!isUserTeam && team.members.length < maxSize ? 
                    `<button class="btn btn--primary btn--sm" onclick="requestToJoin('${team.id}')">Request to Join</button>` : 
                    ''
                  }
                  <button class="btn btn--outline btn--sm" onclick="viewTeam('${team.id}')">View Details</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  } else {
    // Mentor/Judge/Coordinator view remains the same
    teamsContent.innerHTML = `
      <div class="teams-overview">
        <div class="stat-grid">
          <div class="stat-item">
            <span class="stat-value">${teams.length}</span>
            <span class="stat-label">Total Teams</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${teams.filter(t => t.status === 'active').length}</span>
            <span class="stat-label">Active Teams</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${teams.reduce((sum, t) => sum + t.members.length, 0)}</span>
            <span class="stat-label">Total Members</span>
          </div>
        </div>
        
        ${currentUser.role === 'mentor' ? `
          <div class="mentor-actions" style="margin: 20px 0; text-align: center;">
            <button class="btn btn--primary" onclick="viewAllTeamsForMentoring()">View Teams Needing Mentorship</button>
          </div>
        ` : ''}
      </div>
      
      <div class="teams-grid">
        ${teams.map(team => `
          <div class="team-card">
            <div class="team-header">
              <h4>${team.name}</h4>
              <span class="status status--${team.status === 'active' ? 'success' : 'info'}">${team.status}</span>
            </div>
            <div class="team-members">
              <strong>Members (${team.members.length}):</strong><br>
              ${team.members.map(member => `<span class="member-tag">${member}</span>`).join('')}
            </div>
            <div class="skills-list">
              <strong>Skills:</strong><br>
              ${team.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
            ${team.project_id ? `
              <div class="team-project">
                <strong>Project:</strong> ${appData.projects[team.project_id]?.title || 'Unknown'}
              </div>
            ` : ''}
            <div class="team-actions">
              ${currentUser.role === 'mentor' ? 
                `<button class="btn btn--primary btn--sm" onclick="mentorTeam('${team.id}')">Mentor Team</button>` :
                currentUser.role === 'coordinator' ?
                `<button class="btn btn--outline btn--sm" onclick="manageTeam('${team.id}')">Manage Team</button>` :
                `<button class="btn btn--outline btn--sm" onclick="viewTeam('${team.id}')">View Details</button>`
              }
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
}

// Projects
function loadProjects() {
  const projectsContent = document.getElementById('projectsContent');
  const projects = Object.values(appData.projects);
  
  if (currentUser.role === 'student') {
    document.getElementById('submitProjectBtn').style.display = 'block';
    document.getElementById('submitProjectBtn').onclick = () => showSubmitProjectModal();
  } else {
    document.getElementById('submitProjectBtn').style.display = 'none';
  }
  
  projectsContent.innerHTML = `
    <div class="projects-grid">
      ${projects.map(project => `
        <div class="project-card">
          <div class="project-header">
            <h4 class="project-title">${project.title}</h4>
            <p class="project-team">Team: ${project.team_name}</p>
            <span class="status status--${project.submission_status === 'submitted' ? 'success' : 'warning'}">${project.submission_status}</span>
          </div>
          <p class="project-description">${project.description}</p>
          <div class="project-tech">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${project.github_url}" target="_blank" class="project-link">
              <i class="fab fa-github"></i> GitHub
            </a>
            <a href="${project.demo_url}" target="_blank" class="project-link">
              <i class="fas fa-external-link-alt"></i> Live Demo
            </a>
          </div>
          ${project.scores ? `
            <div class="project-scores">
              <p><strong>Score: ${project.total_score}/10</strong></p>
              <div class="score-breakdown">
                <small>Technical: ${project.scores.technical} | Innovation: ${project.scores.innovation} | Business: ${project.scores.business}</small>
              </div>
            </div>
          ` : ''}
          <div class="project-actions">
            ${currentUser.role === 'judge' ? 
              `<button class="btn btn--primary btn--sm" onclick="startJudging('${project.id}')">Judge Project</button>` :
              `<button class="btn btn--outline btn--sm" onclick="viewProject('${project.id}')">View Details</button>`
            }
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// Judging
function loadJudging() {
  if (currentUser.role !== 'judge') {
    document.getElementById('judgingContent').innerHTML = '<p>Access denied. This section is for judges only.</p>';
    return;
  }
  
  const judgingContent = document.getElementById('judgingContent');
  const projects = Object.values(appData.projects);
  
  judgingContent.innerHTML = `
    <div class="judging-overview">
      <div class="stat-grid">
        <div class="stat-item">
          <span class="stat-value">${projects.length}</span>
          <span class="stat-label">Total Projects</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">0</span>
          <span class="stat-label">Judged</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${projects.length}</span>
          <span class="stat-label">Remaining</span>
        </div>
      </div>
    </div>
    
    ${projects.map(project => `
      <div class="judging-project">
        <div class="project-header">
          <h3>${project.title}</h3>
          <p><strong>Team:</strong> ${project.team_name}</p>
          <p><strong>Category:</strong> ${project.category}</p>
        </div>
        
        <div class="project-description">
          <p>${project.description}</p>
        </div>
        
        <div class="project-tech">
          <strong>Technologies:</strong>
          ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        
        <div class="project-links" style="margin: 16px 0;">
          <a href="${project.github_url}" target="_blank" class="project-link">
            <i class="fab fa-github"></i> GitHub Repository
          </a>
          <a href="${project.demo_url}" target="_blank" class="project-link">
            <i class="fas fa-external-link-alt"></i> Live Demo
          </a>
        </div>
        
        <div class="scoring-criteria">
          ${appData.judgingCriteria.map((criterion, index) => `
            <div class="criterion">
              <div class="criterion-header">
                <span class="criterion-name">${criterion.name}</span>
                <span class="criterion-weight">${criterion.weight}%</span>
              </div>
              <p class="criterion-description">${criterion.description}</p>
              <div class="score-input">
                <input type="range" class="score-slider" min="0" max="${criterion.max_score}" value="${project.scores ? project.scores[getCriterionKey(criterion.name)] || 0 : 0}" 
                       onchange="updateScore('${project.id}', '${getCriterionKey(criterion.name)}', this.value)">
                <span class="score-value" id="score-${project.id}-${getCriterionKey(criterion.name)}">${project.scores ? project.scores[getCriterionKey(criterion.name)] || 0 : 0}</span>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="total-score">
          <div class="total-score-label">Total Weighted Score</div>
          <div class="total-score-value" id="total-score-${project.id}">${project.total_score || '0.0'}</div>
        </div>
        
        <div class="judging-actions">
          <textarea class="form-control" placeholder="Add feedback and comments..." rows="3"></textarea>
          <div style="margin-top: 12px;">
            <button class="btn btn--primary" onclick="submitJudgment('${project.id}')">Submit Judgment</button>
            <button class="btn btn--secondary" onclick="saveProgress('${project.id}')">Save Progress</button>
          </div>
        </div>
      </div>
    `).join('')}
  `;
}

function getCriterionKey(criterionName) {
  const keyMap = {
    'Technical Implementation': 'technical',
    'Innovation & Creativity': 'innovation',
    'Business Impact': 'business',
    'Presentation Quality': 'presentation',
    'User Experience': 'ux'
  };
  return keyMap[criterionName] || criterionName.toLowerCase().replace(/[^a-z]/g, '');
}

function updateScore(projectId, criterion, score) {
  // Update the display
  document.getElementById(`score-${projectId}-${criterion}`).textContent = score;
  
  // Calculate total weighted score
  const project = appData.projects[projectId];
  if (!project.scores) project.scores = {};
  project.scores[criterion] = parseFloat(score);
  
  // Calculate weighted total
  let totalScore = 0;
  appData.judgingCriteria.forEach(c => {
    const key = getCriterionKey(c.name);
    const scoreValue = project.scores[key] || 0;
    totalScore += (scoreValue * c.weight / 100);
  });
  
  project.total_score = totalScore.toFixed(1);
  document.getElementById(`total-score-${projectId}`).textContent = project.total_score;
}

// Analytics
function loadAnalytics() {
  if (currentUser.role !== 'coordinator') {
    document.getElementById('analyticsContent').innerHTML = '<p>Access denied. This section is for coordinators only.</p>';
    return;
  }
  
  const analyticsContent = document.getElementById('analyticsContent');
  
  analyticsContent.innerHTML = `
    <div class="analytics-overview">
      <div class="stat-grid">
        <div class="stat-item">
          <span class="stat-value">${Object.keys(appData.users).length}</span>
          <span class="stat-label">Total Users</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${Object.keys(appData.events).length}</span>
          <span class="stat-label">Total Events</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${Object.keys(appData.projects).length}</span>
          <span class="stat-label">Projects Submitted</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${Object.keys(appData.teams).length}</span>
          <span class="stat-label">Teams Formed</span>
        </div>
      </div>
    </div>
    
    <div class="chart-container">
      <h3 class="chart-title">User Roles Distribution</h3>
      <canvas id="rolesChart"></canvas>
    </div>
    
    <div class="chart-container">
      <h3 class="chart-title">Event Participation Over Time</h3>
      <canvas id="participationChart"></canvas>
    </div>
    
    <div class="chart-container">
      <h3 class="chart-title">Project Categories</h3>
      <canvas id="categoriesChart"></canvas>
    </div>
  `;
  
  // Load charts
  setTimeout(() => {
    loadAnalyticsCharts();
  }, 100);
}

function loadAnalyticsCharts() {
  const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
  
  // Roles distribution chart
  const rolesData = {};
  Object.values(appData.users).forEach(user => {
    rolesData[user.role] = (rolesData[user.role] || 0) + 1;
  });
  
  new Chart(document.getElementById('rolesChart'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(rolesData).map(role => role.charAt(0).toUpperCase() + role.slice(1)),
      datasets: [{
        data: Object.values(rolesData),
        backgroundColor: colors.slice(0, Object.keys(rolesData).length)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
  
  // Participation chart
  new Chart(document.getElementById('participationChart'), {
    type: 'line',
    data: {
      labels: ['Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025'],
      datasets: [{
        label: 'Registrations',
        data: [203, 0, 156, 0],
        borderColor: colors[0],
        backgroundColor: colors[0] + '20',
        fill: true
      }, {
        label: 'Projects Submitted',
        data: [47, 0, 0, 0],
        borderColor: colors[1],
        backgroundColor: colors[1] + '20',
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
  
  // Categories chart
  const categoriesData = {};
  Object.values(appData.projects).forEach(project => {
    categoriesData[project.category] = (categoriesData[project.category] || 0) + 1;
  });
  
  new Chart(document.getElementById('categoriesChart'), {
    type: 'bar',
    data: {
      labels: Object.keys(categoriesData),
      datasets: [{
        label: 'Projects',
        data: Object.values(categoriesData),
        backgroundColor: colors.slice(0, Object.keys(categoriesData).length)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

// Leaderboard
function loadLeaderboard() {
  const leaderboardContent = document.getElementById('leaderboardContent');
  const filter = document.getElementById('leaderboardFilter').value || 'overall_points';
  
  // Get all users with points and sort them
  const users = Object.values(appData.users).filter(user => user.points);
  
  users.sort((a, b) => {
    switch(filter) {
      case 'overall_points':
        return (b.points || 0) - (a.points || 0);
      case 'hackathons_participated':
        return (b.hackathons_participated || 0) - (a.hackathons_participated || 0);
      case 'badges_earned':
        return (b.badges?.length || 0) - (a.badges?.length || 0);
      case 'mentor_rating':
        return (b.mentor_rating || 0) - (a.mentor_rating || 0);
      default:
        return (b.points || 0) - (a.points || 0);
    }
  });
  
  leaderboardContent.innerHTML = `
    <div class="leaderboard-stats" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
      <div class="stat-card" style="background: var(--color-bg-1); padding: 16px; border-radius: var(--radius-lg); text-align: center;">
        <div class="stat-value">${users.filter(u => u.role === 'student').length}</div>
        <div class="stat-label">Active Students</div>
      </div>
      <div class="stat-card" style="background: var(--color-bg-3); padding: 16px; border-radius: var(--radius-lg); text-align: center;">
        <div class="stat-value">${Math.round(users.reduce((sum, u) => sum + (u.points || 0), 0) / users.length)}</div>
        <div class="stat-label">Average Points</div>
      </div>
      <div class="stat-card" style="background: var(--color-bg-5); padding: 16px; border-radius: var(--radius-lg); text-align: center;">
        <div class="stat-value">${users.reduce((sum, u) => sum + (u.badges?.length || 0), 0)}</div>
        <div class="stat-label">Total Badges</div>
      </div>
      <div class="stat-card" style="background: var(--color-bg-6); padding: 16px; border-radius: var(--radius-lg); text-align: center;">
        <div class="stat-value">${Object.keys(appData.teams).length}</div>
        <div class="stat-label">Active Teams</div>
      </div>
    </div>
    
    <div class="leaderboard-table">
      <div class="leaderboard-header">
        <div>Rank</div>
        <div>Student</div>
        <div>Points</div>
        <div>Specialization</div>
        <div>Team</div>
        <div>Badges</div>
      </div>
      ${users.map((user, index) => {
        const rank = index + 1;
        const rankClass = rank === 1 ? 'gold' : rank === 2 ? 'silver' : rank === 3 ? 'bronze' : '';
        const userTeam = user.team_id ? appData.teams[user.team_id] : null;
        const isCurrentUser = user.id === currentUser.id;
        
        return `
          <div class="leaderboard-row" style="${isCurrentUser ? 'background: var(--color-bg-1); border-left: 3px solid var(--color-primary);' : ''}">
            <div class="rank ${rankClass}">
              ${rank <= 3 ? (rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉') : rank}
            </div>
            <div class="user-avatar">
              <div class="avatar-circle" style="background: ${getPersonalizedBg(user.id)};">${user.name.charAt(0)}</div>
              <div>
                <div style="font-weight: ${isCurrentUser ? '600' : '500'};">${user.name} ${isCurrentUser ? '(You)' : ''}</div>
                <div style="font-size: 12px; color: var(--color-text-secondary);">${user.year_of_study || user.role}</div>
              </div>
            </div>
            <div style="font-weight: 600; color: var(--color-primary);">${user.points || 0}</div>
            <div style="font-size: 13px;">${getSpecializationText(user).split(' ')[0]} ${getSpecializationText(user).includes('Development') ? 'Dev' : getSpecializationText(user).includes('Science') ? 'Science' : 'Tech'}</div>
            <div style="font-size: 12px;">${userTeam ? userTeam.name : '—'}</div>
            <div class="badges">
              ${user.badges ? user.badges.slice(0, 3).map(badgeId => {
                const badge = appData.badges[badgeId];
                return badge ? `<span class="badge" title="${badge.name}">${badge.icon}</span>` : '';
              }).join('') : '—'}
              ${user.badges && user.badges.length > 3 ? `<span style="font-size: 10px; color: var(--color-text-secondary);">+${user.badges.length - 3}</span>` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
    
    <div class="student-spotlight" style="margin: 32px 0;">
      <h3>Student Spotlights</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
        ${users.filter(u => u.role === 'student').slice(0, 3).map((user, idx) => {
          const achievements = getStudentAchievements(user);
          return `
            <div class="spotlight-card" style="background: ${getPersonalizedBg(user.id)}; padding: 20px; border-radius: var(--radius-lg); border: 1px solid var(--color-card-border);">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                <div class="avatar-circle" style="background: var(--color-primary);">${user.name.charAt(0)}</div>
                <div>
                  <h4 style="margin: 0;">${user.name}</h4>
                  <p style="margin: 0; font-size: 13px; color: var(--color-text-secondary);">${user.year_of_study}</p>
                </div>
              </div>
              <p style="font-size: 13px; margin-bottom: 12px;">${user.bio}</p>
              <div style="font-size: 12px; color: var(--color-text-secondary);">
                <strong>Achievement:</strong> ${achievements}
              </div>
              <div style="margin-top: 8px;">
                ${user.skills.slice(0, 3).map(skill => `<span class="skill-tag" style="font-size: 10px;">${skill}</span>`).join(' ')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
    
    <div class="badge-grid" style="margin-top: 32px;">
      <h3>Achievement System</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px;">
        ${Object.entries(appData.badges).map(([id, badge]) => `
          <div class="badge-item ${currentUser.badges && currentUser.badges.includes(id) ? 'earned' : ''}">
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-description">${badge.description}</div>
            ${currentUser.badges && currentUser.badges.includes(id) ? 
              '<div style="margin-top: 8px;"><span class="status status--success">Earned!</span></div>' :
              '<div style="margin-top: 8px;"><span class="status status--info">Not yet earned</span></div>'
            }
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  // Add filter change listener
  document.getElementById('leaderboardFilter').addEventListener('change', loadLeaderboard);
}

function getStudentAchievements(user) {
  const achievements = {
    'user_001': 'Highest overall score with 245 points and strong full-stack skills',
    'user_004': 'Rising Java developer with solid enterprise development foundation', 
    'user_005': 'AI/ML specialist with advanced Python and data science expertise',
    'user_006': 'Versatile MERN stack developer balancing studies and development',
    'user_007': 'Microsoft tech expert with cloud development experience',
    'user_008': 'Promising mobile developer showing rapid growth in Flutter'
  };
  return achievements[user.id] || 'Active participant in hackathon community';
}

// Profile
function loadProfile() {
  const profileContent = document.getElementById('profileContent');
  const user = currentUser;
  
  profileContent.innerHTML = `
    <div class="profile-section">
      <div class="dashboard-card">
        <h3><i class="fas fa-user card-icon"></i>Personal Information</h3>
        <div class="form-group">
          <label class="form-label">Name</label>
          <input type="text" class="form-control" value="${user.name}" readonly>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" class="form-control" value="${user.email}" readonly>
        </div>
        <div class="form-group">
          <label class="form-label">Role</label>
          <input type="text" class="form-control" value="${user.role}" readonly>
        </div>
        ${user.bio ? `
          <div class="form-group">
            <label class="form-label">Bio</label>
            <textarea class="form-control" rows="3" readonly>${user.bio}</textarea>
          </div>
        ` : ''}
      </div>
      
      <div class="dashboard-card">
        <h3><i class="fas fa-chart-bar card-icon"></i>Statistics</h3>
        <div class="stat-grid">
          <div class="stat-item">
            <span class="stat-value">${user.points || 0}</span>
            <span class="stat-label">Total Points</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${user.badges ? user.badges.length : 0}</span>
            <span class="stat-label">Badges Earned</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${user.hackathons_participated || user.projects_judged || 0}</span>
            <span class="stat-label">${user.role === 'judge' ? 'Projects Judged' : 'Hackathons'}</span>
          </div>
          ${user.mentor_rating ? `
            <div class="stat-item">
              <span class="stat-value">${user.mentor_rating}</span>
              <span class="stat-label">Mentor Rating</span>
            </div>
          ` : ''}
        </div>
      </div>
      
      ${user.skills ? `
        <div class="dashboard-card">
          <h3><i class="fas fa-code card-icon"></i>Skills</h3>
          <div class="skills-list">
            ${user.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </div>
      ` : ''}
      
      ${user.expertise ? `
        <div class="dashboard-card">
          <h3><i class="fas fa-star card-icon"></i>Expertise</h3>
          <div class="skills-list">
            ${user.expertise.map(exp => `<span class="skill-tag">${exp}</span>`).join('')}
          </div>
        </div>
      ` : ''}
      
      ${user.badges && user.badges.length > 0 ? `
        <div class="dashboard-card">
          <h3><i class="fas fa-trophy card-icon"></i>Earned Badges</h3>
          <div class="badge-grid">
            ${user.badges.map(badgeId => {
              const badge = appData.badges[badgeId];
              return badge ? `
                <div class="badge-item earned">
                  <div class="badge-icon">${badge.icon}</div>
                  <div class="badge-name">${badge.name}</div>
                  <div class="badge-description">${badge.description}</div>
                </div>
              ` : '';
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function toggleNotifications() {
  const dropdown = document.getElementById('notificationDropdown');
  dropdown.classList.toggle('active');
}

function toggleProfile() {
  const dropdown = document.querySelector('.profile-dropdown');
  dropdown.classList.toggle('active');
}

function loadNotifications() {
  const notificationList = document.getElementById('notificationList');
  
  notificationList.innerHTML = appData.notifications.map(notification => `
    <div class="notification-item" style="padding: 12px 16px; border-bottom: 1px solid var(--color-card-border-inner); cursor: pointer;" ${!notification.read ? 'style="background: var(--color-bg-1);"' : ''}>
      <div style="font-weight: 500; margin-bottom: 4px;">${notification.message}</div>
      <div style="font-size: 12px; color: var(--color-text-secondary);">${notification.time}</div>
    </div>
  `).join('');
}

// Modal Functions
function showModal(title, content, footer = '') {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = content;
  document.getElementById('modalFooter').innerHTML = footer;
  modalOverlay.classList.add('active');
}

function closeModal() {
  modalOverlay.classList.remove('active');
}

function showSubmitProjectModal() {
  const content = `
    <form id="projectSubmissionForm">
      <div class="form-group">
        <label class="form-label">Project Title</label>
        <input type="text" class="form-control" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-control" rows="4" required></textarea>
      </div>
      
      <div class="form-group">
        <label class="form-label">Team Name</label>
        <input type="text" class="form-control" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Category</label>
        <select class="form-control" required>
          <option value="">Select category</option>
          <option value="Sustainability">Sustainability</option>
          <option value="AI/ML">AI/ML</option>
          <option value="Web Development">Web Development</option>
          <option value="Mobile Apps">Mobile Apps</option>
          <option value="Healthcare">Healthcare</option>
          <option value="IoT">IoT</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Technologies Used</label>
        <input type="text" class="form-control" placeholder="React, Node.js, Python (comma separated)" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">GitHub Repository URL</label>
        <input type="url" class="form-control" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Live Demo URL</label>
        <input type="url" class="form-control" required>
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="submitProject()">Submit Project</button>
  `;
  
  showModal('Submit Project', content, footer);
}

// Chat System
function loadChat() {
  const chatContent = document.getElementById('chatContent');
  const conversations = Object.values(appData.chatConversations);
  
  chatContent.innerHTML = `
    <div class="chat-container" style="display: grid; grid-template-columns: 300px 1fr; gap: 24px; height: 600px;">
      <div class="conversation-list" style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 16px; overflow-y: auto;">
        <h3 style="margin: 0 0 16px 0;">Conversations</h3>
        ${conversations.map(conv => `
          <div class="conversation-item" onclick="openConversation('${conv.id}')" style="padding: 12px; margin: 8px 0; border-radius: var(--radius-base); cursor: pointer; transition: background-color var(--duration-fast); ${conv.unread_count > 0 ? 'background: var(--color-bg-1); border-left: 3px solid var(--color-primary);' : 'background: var(--color-secondary);'}">
            <div style="display: flex; justify-content: between; align-items: center;">
              <div style="flex: 1;">
                <div style="font-weight: 500; margin-bottom: 4px;">${conv.title}</div>
                <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">
                  ${conv.type === 'team' ? '👥 Team Chat' : conv.type === 'mentor' ? '🎓 Mentor Session' : '📢 General'}
                </div>
                <div style="font-size: 11px; color: var(--color-text-secondary);">
                  ${conv.messages.length > 0 ? conv.messages[conv.messages.length - 1].content.substring(0, 40) + '...' : 'No messages'}
                </div>
              </div>
              ${conv.unread_count > 0 ? `<span class="notification-count" style="background: var(--color-primary); color: white; font-size: 10px; padding: 2px 6px; border-radius: var(--radius-full); margin-left: 8px;">${conv.unread_count}</span>` : ''}
            </div>
          </div>
        `).join('')}
        <button class="btn btn--primary btn--full-width" style="margin-top: 16px;" onclick="showNewChatModal()">Start New Chat</button>
      </div>
      
      <div class="chat-area" id="chatArea" style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); display: flex; flex-direction: column;">
        <div class="chat-placeholder" style="flex: 1; display: flex; align-items: center; justify-content: center; color: var(--color-text-secondary);">
          <div style="text-align: center;">
            <i class="fas fa-comments" style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
            <p>Select a conversation to start chatting</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function openConversation(convId) {
  const conversation = appData.chatConversations[convId];
  if (!conversation) return;
  
  // Mark messages as read
  conversation.unread_count = 0;
  conversation.messages.forEach(msg => msg.read = true);
  
  const chatArea = document.getElementById('chatArea');
  chatArea.innerHTML = `
    <div class="chat-header" style="padding: 16px; border-bottom: 1px solid var(--color-card-border); background: var(--color-bg-1);">
      <h4 style="margin: 0;">${conversation.title}</h4>
      <p style="margin: 4px 0 0 0; font-size: 13px; color: var(--color-text-secondary);">
        ${conversation.type === 'team' ? '👥 Team Chat' : conversation.type === 'mentor' ? '🎓 Mentor Session' : '📢 General'} • 
        ${conversation.participants.join(', ')}
      </p>
    </div>
    
    <div class="messages-container" style="flex: 1; padding: 16px; overflow-y: auto; max-height: 400px;">
      ${conversation.messages.map(msg => `
        <div class="message" style="margin-bottom: 16px; ${msg.sender === currentUser.name ? 'text-align: right;' : ''}">
          <div class="message-bubble" style="display: inline-block; max-width: 70%; padding: 8px 12px; border-radius: var(--radius-base); ${msg.sender === currentUser.name ? 'background: var(--color-primary); color: var(--color-btn-primary-text);' : 'background: var(--color-secondary); color: var(--color-text);'}">
            ${msg.sender !== currentUser.name ? `<div style="font-size: 11px; font-weight: 500; margin-bottom: 4px; opacity: 0.8;">${msg.sender}</div>` : ''}
            <div>${msg.content}</div>
            <div style="font-size: 10px; margin-top: 4px; opacity: 0.7;">${formatTime(msg.timestamp)}</div>
          </div>
        </div>
      `).join('')}
    </div>
    
    <div class="message-input" style="padding: 16px; border-top: 1px solid var(--color-card-border);">
      <div style="display: flex; gap: 8px;">
        <input type="text" id="messageInput" class="form-control" placeholder="Type your message..." style="flex: 1;" onkeypress="if(event.key==='Enter') sendMessage('${convId}')">
        <button class="btn btn--primary" onclick="sendMessage('${convId}')">Send</button>
      </div>
    </div>
  `;
  
  // Scroll to bottom
  const messagesContainer = chatArea.querySelector('.messages-container');
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function sendMessage(convId) {
  const messageInput = document.getElementById('messageInput');
  const message = messageInput.value.trim();
  
  if (!message) return;
  
  const conversation = appData.chatConversations[convId];
  const newMessage = {
    id: conversation.messages.length + 1,
    sender: currentUser.name,
    content: message,
    timestamp: new Date().toISOString(),
    read: true
  };
  
  conversation.messages.push(newMessage);
  messageInput.value = '';
  
  // Refresh the conversation
  openConversation(convId);
  
  // Show success feedback
  showNotificationFeedback('Message sent successfully!');
}

function showNewChatModal() {
  const availableUsers = Object.values(appData.users).filter(u => u.id !== currentUser.id);
  
  const content = `
    <form id="newChatForm">
      <div class="form-group">
        <label class="form-label">Chat Type</label>
        <select id="chatType" class="form-control" required onchange="updateChatParticipants()">
          <option value="">Select chat type</option>
          <option value="direct">Direct Message</option>
          <option value="team">Team Chat</option>
          <option value="mentor">Mentor Session</option>
        </select>
      </div>
      
      <div class="form-group" id="participantsGroup" style="display: none;">
        <label class="form-label">Participants</label>
        <select id="chatParticipants" class="form-control" required>
          <option value="">Select participant</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Chat Title</label>
        <input type="text" id="chatTitle" class="form-control" required placeholder="Enter chat title">
      </div>
      
      <div class="form-group">
        <label class="form-label">Initial Message</label>
        <textarea id="initialMessage" class="form-control" rows="3" placeholder="Start the conversation..."></textarea>
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="createNewChat()">Start Chat</button>
  `;
  
  showModal('Start New Chat', content, footer);
}

// Feedback System
function loadFeedback() {
  const feedbackContent = document.getElementById('feedbackContent');
  const userFeedback = Object.values(appData.feedbackData).filter(f => 
    f.to_user === currentUser.name || f.from_user === currentUser.name
  );
  
  feedbackContent.innerHTML = `
    <div class="feedback-tabs" style="margin-bottom: 24px;">
      <button class="btn btn--primary" onclick="showFeedbackReceived()">Received Feedback</button>
      <button class="btn btn--secondary" onclick="showFeedbackGiven()" style="margin-left: 8px;">Given Feedback</button>
      <button class="btn btn--outline" onclick="showProgressTracking()" style="margin-left: 8px;">Progress Tracking</button>
    </div>
    
    <div id="feedbackDisplay">
      <div class="feedback-section">
        <h3>Recent Feedback Received</h3>
        ${userFeedback.filter(f => f.to_user === currentUser.name).map(feedback => `
          <div class="feedback-card" style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 20px; margin: 16px 0; ${!feedback.read ? 'border-left: 4px solid var(--color-primary);' : ''}">
            <div class="feedback-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <h4 style="margin: 0;">${feedback.category}</h4>
                <p style="margin: 4px 0 0 0; font-size: 13px; color: var(--color-text-secondary);">From: ${feedback.from_user}</p>
              </div>
              <div class="rating" style="display: flex; align-items: center; gap: 8px;">
                <span class="rating-score" style="font-size: 24px; font-weight: bold; color: var(--color-primary);">${feedback.rating}</span>
                <span style="color: var(--color-text-secondary);">/10</span>
              </div>
            </div>
            
            <div class="feedback-content">
              <p style="line-height: 1.6;">${feedback.comment}</p>
              <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--color-card-border-inner); font-size: 12px; color: var(--color-text-secondary);">
                <span class="status status--${feedback.type === 'mentor_feedback' ? 'info' : 'success'}">${feedback.type.replace('_', ' ')}</span>
                <span style="margin-left: 12px;">${formatDate(feedback.date)}</span>
                ${!feedback.read ? '<span style="margin-left: 12px; color: var(--color-primary); font-weight: 500;">New!</span>' : ''}
              </div>
            </div>
          </div>
        `).join('')}
        
        ${userFeedback.filter(f => f.to_user === currentUser.name).length === 0 ? 
          '<div class="empty-state" style="text-align: center; padding: 40px; color: var(--color-text-secondary);"><p>No feedback received yet.</p></div>' : 
          ''
        }
      </div>
    </div>
  `;
  
  // Mark feedback as read
  userFeedback.forEach(f => f.read = true);
}

function showProgressTracking() {
  const userProgress = appData.progressData[currentUser.id];
  
  if (!userProgress) {
    document.getElementById('feedbackDisplay').innerHTML = `
      <div class="progress-section">
        <h3>Progress Tracking</h3>
        <div class="empty-state" style="text-align: center; padding: 40px; color: var(--color-text-secondary);">
          <p>No progress data available yet.</p>
        </div>
      </div>
    `;
    return;
  }
  
  document.getElementById('feedbackDisplay').innerHTML = `
    <div class="progress-section">
      <h3>Your Progress</h3>
      
      <div class="overall-progress" style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 20px; margin-bottom: 20px;">
        <h4>Overall Progress: ${userProgress.overall_progress}%</h4>
        <div class="progress-bar" style="width: 100%; height: 12px; background: var(--color-secondary); border-radius: var(--radius-full); overflow: hidden;">
          <div style="width: ${userProgress.overall_progress}%; height: 100%; background: var(--color-primary); transition: width var(--duration-normal);"></div>
        </div>
      </div>
      
      <div class="milestones" style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 20px; margin-bottom: 20px;">
        <h4>Project Milestones</h4>
        ${userProgress.milestones.map((milestone, index) => `
          <div class="milestone-item" style="display: flex; align-items: center; padding: 12px 0; border-bottom: ${index === userProgress.milestones.length - 1 ? 'none' : '1px solid var(--color-card-border-inner)'};">
            <div class="milestone-status" style="width: 24px; height: 24px; border-radius: 50%; background: ${milestone.completed ? 'var(--color-success)' : 'var(--color-secondary)'}; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
              ${milestone.completed ? '<i class="fas fa-check" style="color: white; font-size: 12px;"></i>' : '<i class="fas fa-circle" style="color: var(--color-text-secondary); font-size: 8px;"></i>'}
            </div>
            <div style="flex: 1;">
              <div style="font-weight: 500;">${milestone.name}</div>
              <div style="font-size: 12px; color: var(--color-text-secondary);">
                ${milestone.completed ? 
                  `Completed on ${formatDate(milestone.date)}` : 
                  `Target: ${formatDate(milestone.target_date)}`
                }
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      
      <div class="recent-activities" style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 20px;">
        <h4>Recent Activities</h4>
        ${userProgress.recent_activities.map(activity => `
          <div class="activity-item" style="padding: 8px 0; border-bottom: 1px solid var(--color-card-border-inner);">
            <div style="font-weight: 500;">${activity.activity}</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">${formatDate(activity.date)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Action Functions
function registerForEvent(eventId) {
  const event = appData.events[eventId];
  if (event) {
    showNotificationFeedback(`Successfully registered for ${event.name}!`);
    // Update registration count
    event.registrations = (event.registrations || 0) + 1;
    loadEvents();
  }
}

function findMatches() {
  alert('AI-powered teammate matching feature coming soon!');
}

function inviteToTeam(studentId) {
  const student = Object.values(appData.users).find(u => u.id === studentId);
  if (student) {
    showNotificationFeedback(`Team invitation sent to ${student.name}! They will be notified to join your team.`);
    
    // Add notification to system
    appData.notifications.unshift({
      id: Date.now(),
      type: 'team_invitation',
      message: `${currentUser.name} invited you to join their team`,
      time: 'Just now',
      read: false
    });
    
    updateNotificationCount();
  }
}

// Team Action Functions
function reassignMembers(teamId) {
  showNotificationFeedback('Member reassignment tool opened!');
}

function changeTeamLeader(teamId) {
  showNotificationFeedback('Team leader changed successfully!');
}

function mergeTeam(teamId) {
  showNotificationFeedback('Team merge initiated!');
}

function dissolveTeam(teamId) {
  showNotificationFeedback('Team dissolution processed!');
}

function editTeam(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  const content = `
    <form id="editTeamForm">
      <div class="form-group">
        <label class="form-label">Team Name</label>
        <input type="text" id="editTeamName" class="form-control" value="${team.name}" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Status</label>
        <select id="editTeamStatus" class="form-control" required>
          <option value="forming" ${team.status === 'forming' ? 'selected' : ''}>Forming</option>
          <option value="active" ${team.status === 'active' ? 'selected' : ''}>Active</option>
          <option value="completed" ${team.status === 'completed' ? 'selected' : ''}>Completed</option>
          <option value="disbanded" ${team.status === 'disbanded' ? 'selected' : ''}>Disbanded</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Team Leader</label>
        <select id="editTeamLeader" class="form-control" required>
          ${team.members.map(member => 
            `<option value="${member}" ${team.leader === member ? 'selected' : ''}>${member}</option>`
          ).join('')}
        </select>
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="saveTeamEdits('${teamId}')">Save Changes</button>
  `;
  
  showModal('Edit Team', content, footer);
}

function saveTeamEdits(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  team.name = document.getElementById('editTeamName').value;
  team.status = document.getElementById('editTeamStatus').value;
  team.leader = document.getElementById('editTeamLeader').value;
  
  showNotificationFeedback('Team details updated successfully!');
  closeModal();
  manageTeams();
}

function viewTeamDetails(teamId) {
  viewTeam(teamId);
}

function requestToJoin(teamId) {
  const team = appData.teams[teamId];
  if (team) {
    showNotificationFeedback(`Request sent to join ${team.name}!`);
    
    // Add notification
    appData.notifications.unshift({
      id: Date.now(),
      type: 'team_request',
      message: `${currentUser.name} requested to join ${team.name}`,
      time: 'Just now',
      read: false
    });
    
    updateNotificationCount();
  }
}

function startJudging(projectId) {
  switchView('judging');
  // Scroll to the specific project
  setTimeout(() => {
    const projectElement = document.querySelector(`[data-project-id="${projectId}"]`);
    if (projectElement) {
      projectElement.scrollIntoView({ behavior: 'smooth' });
    }
  }, 100);
}

function submitProject() {
  const form = document.getElementById('projectSubmissionForm');
  const formData = new FormData(form);
  
  // Create new project
  const newProjectId = 'proj_' + Date.now();
  const newProject = {
    id: newProjectId,
    title: form.querySelector('input[type="text"]').value,
    description: form.querySelector('textarea').value,
    team_name: form.querySelectorAll('input[type="text"]')[1].value,
    category: form.querySelector('select').value,
    technologies: form.querySelectorAll('input[type="text"]')[2].value.split(',').map(t => t.trim()),
    github_url: form.querySelectorAll('input[type="url"]')[0].value,
    demo_url: form.querySelectorAll('input[type="url"]')[1].value,
    submission_status: 'submitted',
    scores: { technical: 0, innovation: 0, business: 0, presentation: 0, ux: 0 },
    total_score: 0
  };
  
  appData.projects[newProjectId] = newProject;
  
  showNotificationFeedback('Project submitted successfully!');
  closeModal();
  loadProjects();
}

function submitJudgment(projectId) {
  const project = appData.projects[projectId];
  if (project) {
    // Add feedback
    const feedbackId = 'feedback_' + Date.now();
    appData.feedbackData[feedbackId] = {
      id: feedbackId,
      from_user: currentUser.name,
      to_user: project.team_name,
      type: 'judge_feedback',
      project_id: projectId,
      rating: Math.round(project.total_score),
      category: 'Overall Assessment',
      comment: 'Comprehensive evaluation completed. Great work on this project!',
      date: new Date().toISOString(),
      read: false
    };
    
    showNotificationFeedback('Judgment submitted successfully!');
    loadJudging();
  }
}

function saveProgress(projectId) {
  showNotificationFeedback('Progress saved!');
}

function createEvent() {
  if (currentUser.role !== 'coordinator') {
    showNotificationFeedback('Access denied. Only coordinators can create events.');
    return;
  }
  
  const content = `
    <form id="createEventForm">
      <div class="form-group">
        <label class="form-label">Event Name</label>
        <input type="text" id="eventName" class="form-control" required placeholder="Enter event name">
      </div>
      
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea id="eventDescription" class="form-control" rows="3" required placeholder="Describe the hackathon theme and objectives"></textarea>
      </div>
      
      <div class="form-group">
        <label class="form-label">Start Date & Time</label>
        <input type="datetime-local" id="eventStartDate" class="form-control" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">End Date & Time</label>
        <input type="datetime-local" id="eventEndDate" class="form-control" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Registration Deadline</label>
        <input type="datetime-local" id="eventRegDeadline" class="form-control" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Maximum Team Size</label>
        <select id="eventMaxTeamSize" class="form-control" required>
          <option value="2">2 members</option>
          <option value="3">3 members</option>
          <option value="4" selected>4 members</option>
          <option value="5">5 members</option>
          <option value="6">6 members</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Categories (comma separated)</label>
        <input type="text" id="eventCategories" class="form-control" required placeholder="Web Development, AI/ML, Mobile Apps, etc.">
      </div>
      
      <div class="form-group">
        <label class="form-label">First Prize</label>
        <input type="text" id="eventFirstPrize" class="form-control" required placeholder="$5000">
      </div>
      
      <div class="form-group">
        <label class="form-label">Second Prize</label>
        <input type="text" id="eventSecondPrize" class="form-control" required placeholder="$3000">
      </div>
      
      <div class="form-group">
        <label class="form-label">Third Prize</label>
        <input type="text" id="eventThirdPrize" class="form-control" required placeholder="$1500">
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="submitNewEvent()">Create Event</button>
  `;
  
  showModal('Create New Event', content, footer);
}

function submitNewEvent() {
  const eventName = document.getElementById('eventName').value;
  const eventDescription = document.getElementById('eventDescription').value;
  const startDate = document.getElementById('eventStartDate').value;
  const endDate = document.getElementById('eventEndDate').value;
  const regDeadline = document.getElementById('eventRegDeadline').value;
  const maxTeamSize = document.getElementById('eventMaxTeamSize').value;
  const categories = document.getElementById('eventCategories').value;
  const firstPrize = document.getElementById('eventFirstPrize').value;
  const secondPrize = document.getElementById('eventSecondPrize').value;
  const thirdPrize = document.getElementById('eventThirdPrize').value;
  
  if (!eventName || !eventDescription || !startDate || !endDate || !regDeadline) {
    showNotificationFeedback('Please fill in all required fields.');
    return;
  }
  
  const newEventId = 'hack_' + Date.now();
  const newEvent = {
    id: newEventId,
    name: eventName,
    description: eventDescription,
    start_date: new Date(startDate).toISOString(),
    end_date: new Date(endDate).toISOString(),
    registration_deadline: new Date(regDeadline).toISOString(),
    max_team_size: parseInt(maxTeamSize),
    status: 'upcoming',
    categories: categories.split(',').map(c => c.trim()),
    prizes: {
      first: firstPrize,
      second: secondPrize,
      third: thirdPrize,
      special_awards: ['Best Innovation', 'Best Design', 'People\'s Choice']
    },
    registrations: 0,
    teams_formed: 0
  };
  
  appData.events[newEventId] = newEvent;
  
  // Add notification
  appData.notifications.unshift({
    id: Date.now(),
    type: 'system_update',
    message: `New hackathon event "${eventName}" has been created!`,
    time: 'Just now',
    read: false
  });
  
  updateNotificationCount();
  showNotificationFeedback(`Event "${eventName}" created successfully!`);
  closeModal();
  loadEvents();
}

function sendAnnouncement() {
  if (currentUser.role !== 'coordinator') {
    showNotificationFeedback('Access denied. Only coordinators can send announcements.');
    return;
  }
  
  const content = `
    <form id="announcementForm">
      <div class="form-group">
        <label class="form-label">Announcement Title</label>
        <input type="text" id="announcementTitle" class="form-control" required placeholder="Important Update">
      </div>
      
      <div class="form-group">
        <label class="form-label">Message</label>
        <textarea id="announcementMessage" class="form-control" rows="4" required placeholder="Enter your announcement message..."></textarea>
      </div>
      
      <div class="form-group">
        <label class="form-label">Target Audience</label>
        <select id="announcementAudience" class="form-control" required>
          <option value="all">All Users</option>
          <option value="student">Students Only</option>
          <option value="mentor">Mentors Only</option>
          <option value="judge">Judges Only</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Priority Level</label>
        <select id="announcementPriority" class="form-control" required>
          <option value="info">Information</option>
          <option value="important">Important</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="submitAnnouncement()">Send Announcement</button>
  `;
  
  showModal('Send Announcement', content, footer);
}

function submitAnnouncement() {
  const title = document.getElementById('announcementTitle').value;
  const message = document.getElementById('announcementMessage').value;
  const audience = document.getElementById('announcementAudience').value;
  const priority = document.getElementById('announcementPriority').value;
  
  if (!title || !message) {
    showNotificationFeedback('Please fill in all fields.');
    return;
  }
  
  // Add to notifications for all targeted users
  appData.notifications.unshift({
    id: Date.now(),
    type: 'system_announcement',
    message: `📢 ${title}: ${message}`,
    time: 'Just now',
    read: false,
    priority: priority
  });
  
  updateNotificationCount();
  showNotificationFeedback(`Announcement sent to ${audience === 'all' ? 'all users' : audience + 's'}!`);
  closeModal();
}

function generateReport() {
  if (currentUser.role !== 'coordinator') {
    showNotificationFeedback('Access denied. Only coordinators can generate reports.');
    return;
  }
  
  const content = `
    <div class="report-generation">
      <h4>Platform Analytics Report</h4>
      
      <div class="report-sections">
        <div class="report-section" style="background: var(--color-bg-1); padding: 16px; border-radius: var(--radius-base); margin: 12px 0;">
          <h5>📊 User Statistics</h5>
          <div class="report-stats" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>Total Users: <strong>${Object.keys(appData.users).length}</strong></div>
            <div>Students: <strong>${Object.values(appData.users).filter(u => u.role === 'student').length}</strong></div>
            <div>Mentors: <strong>${Object.values(appData.users).filter(u => u.role === 'mentor').length}</strong></div>
            <div>Judges: <strong>${Object.values(appData.users).filter(u => u.role === 'judge').length}</strong></div>
          </div>
        </div>
        
        <div class="report-section" style="background: var(--color-bg-3); padding: 16px; border-radius: var(--radius-base); margin: 12px 0;">
          <h5>🏆 Event Metrics</h5>
          <div class="report-stats" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>Total Events: <strong>${Object.keys(appData.events).length}</strong></div>
            <div>Active Events: <strong>${Object.values(appData.events).filter(e => e.status === 'upcoming').length}</strong></div>
            <div>Total Registrations: <strong>${Object.values(appData.events).reduce((sum, e) => sum + (e.registrations || 0), 0)}</strong></div>
            <div>Teams Formed: <strong>${Object.keys(appData.teams).length}</strong></div>
          </div>
        </div>
        
        <div class="report-section" style="background: var(--color-bg-5); padding: 16px; border-radius: var(--radius-base); margin: 12px 0;">
          <h5>💻 Project Insights</h5>
          <div class="report-stats" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>Projects Submitted: <strong>${Object.keys(appData.projects).length}</strong></div>
            <div>Completed Projects: <strong>${Object.values(appData.projects).filter(p => p.submission_status === 'submitted').length}</strong></div>
            <div>Average Score: <strong>${(Object.values(appData.projects).reduce((sum, p) => sum + (p.total_score || 0), 0) / Object.keys(appData.projects).length || 0).toFixed(1)}</strong></div>
            <div>Judged Projects: <strong>${Object.values(appData.projects).filter(p => p.total_score > 0).length}</strong></div>
          </div>
        </div>
        
        <div class="report-section" style="background: var(--color-bg-6); padding: 16px; border-radius: var(--radius-base); margin: 12px 0;">
          <h5>💬 Engagement Metrics</h5>
          <div class="report-stats" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>Chat Conversations: <strong>${Object.keys(appData.chatConversations).length}</strong></div>
            <div>Feedback Given: <strong>${Object.keys(appData.feedbackData).length}</strong></div>
            <div>Active Notifications: <strong>${appData.notifications.length}</strong></div>
            <div>Total Points Earned: <strong>${Object.values(appData.users).reduce((sum, u) => sum + (u.points || 0), 0)}</strong></div>
          </div>
        </div>
      </div>
      
      <div class="report-actions" style="margin-top: 20px; text-align: center;">
        <button class="btn btn--primary" onclick="exportReport()">Export as PDF</button>
        <button class="btn btn--secondary" onclick="exportReport('csv')" style="margin-left: 8px;">Export as CSV</button>
      </div>
    </div>
  `;
  
  showModal('Analytics Report', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function exportReport(format = 'pdf') {
  showNotificationFeedback(`Report exported as ${format.toUpperCase()}! Check your downloads folder.`);
  closeModal();
}

// Enhanced Search and Filtering
function addSearchAndFilters() {
  const searchHtml = `
    <div class="search-filters" style="background: var(--color-surface); padding: 16px; border-radius: var(--radius-lg); margin-bottom: 20px; border: 1px solid var(--color-card-border);">
      <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
        <div style="flex: 1; min-width: 200px;">
          <input type="text" id="searchInput" class="form-control" placeholder="Search teams, users, projects..." oninput="performSearch()">
        </div>
        <select id="filterRole" class="form-control" style="width: auto;" onchange="applyFilters()">
          <option value="">All Roles</option>
          <option value="student">Students</option>
          <option value="mentor">Mentors</option>
          <option value="judge">Judges</option>
        </select>
        <select id="filterStatus" class="form-control" style="width: auto;" onchange="applyFilters()">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="forming">Forming</option>
          <option value="completed">Completed</option>
        </select>
        <button class="btn btn--outline btn--sm" onclick="clearFilters()">Clear</button>
      </div>
    </div>
  `;
  
  return searchHtml;
}

function performSearch() {
  const query = document.getElementById('searchInput')?.value.toLowerCase() || '';
  
  if (!query) {
    applyFilters();
    return;
  }
  
  // This would filter the current view based on search query
  showNotificationFeedback(`Searching for "${query}"...`);
}

function applyFilters() {
  const roleFilter = document.getElementById('filterRole')?.value || '';
  const statusFilter = document.getElementById('filterStatus')?.value || '';
  
  showNotificationFeedback('Filters applied successfully!');
}

function clearFilters() {
  if (document.getElementById('searchInput')) document.getElementById('searchInput').value = '';
  if (document.getElementById('filterRole')) document.getElementById('filterRole').value = '';
  if (document.getElementById('filterStatus')) document.getElementById('filterStatus').value = '';
  
  showNotificationFeedback('Filters cleared!');
}

function viewAllUsers() {
  const content = `
    <div class="user-management">
      <h4>All Platform Users</h4>
      <div class="user-list">
        ${Object.values(appData.users).map(user => {
          const team = user.team_id ? appData.teams[user.team_id] : null;
          return `
            <div class="user-item" style="padding: 12px; margin: 8px 0; border: 1px solid var(--color-card-border); border-radius: var(--radius-base); background: ${user.role === 'student' ? getPersonalizedBg(user.id) : 'var(--color-surface)'};">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                  <h5 style="margin: 0 0 4px 0;">${user.name}</h5>
                  <p style="margin: 0; font-size: 13px; color: var(--color-text-secondary);">${user.email}</p>
                  <p style="margin: 4px 0 0 0; font-size: 12px;">
                    <span class="status status--info">${user.role}</span>
                    ${user.year_of_study ? `| ${user.year_of_study}` : ''}
                    ${team ? `| Team: ${team.name}` : ''}
                  </p>
                </div>
                <div style="text-align: right;">
                  <div style="font-weight: 600; color: var(--color-primary);">${user.points || 0} pts</div>
                  <div style="font-size: 11px; color: var(--color-text-secondary);">
                    ${user.badges ? `${user.badges.length} badges` : 'No badges'}
                  </div>
                </div>
              </div>
              ${user.skills ? `
                <div style="margin-top: 8px;">
                  ${user.skills.slice(0, 4).map(skill => `<span class="skill-tag" style="font-size: 10px; margin: 2px;">${skill}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  showModal('User Directory', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function manageTeams() {
  if (currentUser.role !== 'coordinator') {
    showNotificationFeedback('Access denied. Only coordinators can manage teams.');
    return;
  }
  
  const teams = Object.values(appData.teams);
  
  const content = `
    <div class="team-management">
      <div class="management-actions" style="margin-bottom: 20px; text-align: center;">
        <button class="btn btn--primary btn--sm" onclick="balanceTeams()">Auto-Balance Teams</button>
        <button class="btn btn--secondary btn--sm" onclick="assignMentors()" style="margin-left: 8px;">Assign Mentors</button>
        <button class="btn btn--outline btn--sm" onclick="resolveConflicts()" style="margin-left: 8px;">Resolve Conflicts</button>
      </div>
      
      <div class="teams-management-list">
        ${teams.map(team => {
          const project = team.project_id ? appData.projects[team.project_id] : null;
          const event = appData.events[team.hackathon_id];
          
          return `
            <div class="management-team-card" style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: 16px; margin: 12px 0;">
              <div class="team-management-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <div>
                  <h5 style="margin: 0;">${team.name}</h5>
                  <p style="margin: 4px 0; font-size: 13px; color: var(--color-text-secondary);">Event: ${event?.name || 'Unknown'}</p>
                  <span class="status status--${team.status === 'active' ? 'success' : team.status === 'forming' ? 'warning' : 'info'}">${team.status}</span>
                </div>
                <div class="team-actions">
                  <button class="btn btn--sm btn--outline" onclick="editTeam('${team.id}')">Edit</button>
                  <button class="btn btn--sm btn--secondary" onclick="viewTeamDetails('${team.id}')" style="margin-left: 4px;">Details</button>
                </div>
              </div>
              
              <div class="team-info" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; font-size: 13px;">
                <div>
                  <strong>Members:</strong> ${team.members.length}/${event?.max_team_size || 4}<br>
                  <small style="color: var(--color-text-secondary);">${team.members.join(', ')}</small>
                </div>
                <div>
                  <strong>Leader:</strong> ${team.leader || 'Not assigned'}<br>
                  <strong>Project:</strong> ${project ? project.title : 'Not started'}
                </div>
                <div>
                  <strong>Skills:</strong><br>
                  ${team.skills.slice(0, 3).map(skill => `<span class="skill-tag" style="font-size: 10px; margin: 1px;">${skill}</span>`).join('')}
                  ${team.skills.length > 3 ? `<span style="font-size: 11px; color: var(--color-text-secondary);">+${team.skills.length - 3}</span>` : ''}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  showModal('Team Management', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function balanceTeams() {
  showNotificationFeedback('Teams auto-balanced based on skills and experience levels!');
}

function assignMentors() {
  showNotificationFeedback('Mentors automatically assigned to teams based on expertise!');
}

function resolveConflicts() {
  showNotificationFeedback('Team conflicts resolved and members redistributed!');
}

function manageTeam(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  const content = `
    <div class="single-team-management">
      <h4>Manage ${team.name}</h4>
      
      <div class="team-actions-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 20px 0;">
        <button class="btn btn--primary" onclick="reassignMembers('${teamId}')">Reassign Members</button>
        <button class="btn btn--secondary" onclick="changeTeamLeader('${teamId}')">Change Leader</button>
        <button class="btn btn--outline" onclick="mergeTeam('${teamId}')">Merge Team</button>
        <button class="btn btn--outline" onclick="dissolveTeam('${teamId}')">Dissolve Team</button>
      </div>
      
      <div class="team-details" style="background: var(--color-bg-1); padding: 16px; border-radius: var(--radius-base);">
        <h5>Current Status</h5>
        <p><strong>Status:</strong> ${team.status}</p>
        <p><strong>Members:</strong> ${team.members.join(', ')}</p>
        <p><strong>Leader:</strong> ${team.leader}</p>
        <p><strong>Skills:</strong> ${team.skills.join(', ')}</p>
      </div>
    </div>
  `;
  
  showModal('Manage Team', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

// Additional interaction functions
function viewEventDetails(eventId) {
  const event = appData.events[eventId];
  if (!event) return;
  
  const content = `
    <div class="event-details">
      <h4>${event.name}</h4>
      <p><strong>Description:</strong> ${event.description}</p>
      <p><strong>Start Date:</strong> ${formatDate(event.start_date)}</p>
      <p><strong>End Date:</strong> ${formatDate(event.end_date)}</p>
      <p><strong>Registration Deadline:</strong> ${formatDate(event.registration_deadline)}</p>
      <p><strong>Max Team Size:</strong> ${event.max_team_size}</p>
      <p><strong>Status:</strong> <span class="status status--${event.status === 'upcoming' ? 'info' : 'success'}">${event.status}</span></p>
      
      <h5>Categories:</h5>
      <div class="categories">
        ${event.categories.map(cat => `<span class="skill-tag">${cat}</span>`).join(' ')}
      </div>
      
      <h5>Prizes:</h5>
      <ul>
        <li><strong>First Place:</strong> ${event.prizes.first}</li>
        <li><strong>Second Place:</strong> ${event.prizes.second}</li>
        <li><strong>Third Place:</strong> ${event.prizes.third}</li>
      </ul>
      
      <h5>Special Awards:</h5>
      <ul>
        ${event.prizes.special_awards.map(award => `<li>${award}</li>`).join('')}
      </ul>
      
      ${event.registrations ? `<p><strong>Current Registrations:</strong> ${event.registrations}</p>` : ''}
      ${event.teams_formed ? `<p><strong>Teams Formed:</strong> ${event.teams_formed}</p>` : ''}
    </div>
  `;
  
  showModal('Event Details', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function viewProject(projectId) {
  const project = appData.projects[projectId];
  if (!project) return;
  
  const content = `
    <div class="project-details">
      <h4>${project.title}</h4>
      <p><strong>Team:</strong> ${project.team_name}</p>
      <p><strong>Description:</strong> ${project.description}</p>
      <p><strong>Category:</strong> ${project.category}</p>
      
      <h5>Technologies:</h5>
      <div class="tech-list">
        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join(' ')}
      </div>
      
      <h5>Links:</h5>
      <p>
        <a href="${project.github_url}" target="_blank" class="project-link">
          <i class="fab fa-github"></i> GitHub Repository
        </a>
      </p>
      <p>
        <a href="${project.demo_url}" target="_blank" class="project-link">
          <i class="fas fa-external-link-alt"></i> Live Demo
        </a>
      </p>
      
      ${project.scores ? `
        <h5>Scores:</h5>
        <div class="score-summary">
          <p><strong>Technical Implementation:</strong> ${project.scores.technical}/10</p>
          <p><strong>Innovation & Creativity:</strong> ${project.scores.innovation}/10</p>
          <p><strong>Business Impact:</strong> ${project.scores.business}/10</p>
          <p><strong>Presentation Quality:</strong> ${project.scores.presentation}/10</p>
          <p><strong>User Experience:</strong> ${project.scores.ux}/10</p>
          <hr>
          <p><strong>Total Score:</strong> ${project.total_score}/10</p>
        </div>
      ` : ''}
    </div>
  `;
  
  showModal('Project Details', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

// Create Team Modal
function showCreateTeamModal() {
  const content = `
    <form id="createTeamForm">
      <div class="form-group">
        <label class="form-label">Team Name</label>
        <input type="text" id="teamName" class="form-control" required placeholder="Enter team name">
      </div>
      
      <div class="form-group">
        <label class="form-label">Team Description</label>
        <textarea id="teamDescription" class="form-control" rows="3" required placeholder="Describe your team's vision and goals"></textarea>
      </div>
      
      <div class="form-group">
        <label class="form-label">Hackathon Event</label>
        <select id="teamEvent" class="form-control" required>
          <option value="">Select event</option>
          ${Object.values(appData.events).filter(e => e.status === 'upcoming').map(event => 
            `<option value="${event.id}">${event.name}</option>`
          ).join('')}
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Required Skills</label>
        <input type="text" id="requiredSkills" class="form-control" placeholder="JavaScript, Python, UI/UX Design (comma separated)">
      </div>
      
      <div class="form-group">
        <label class="form-label">Team Size Limit</label>
        <select id="teamSizeLimit" class="form-control" required>
          <option value="2">2 members</option>
          <option value="3">3 members</option>
          <option value="4" selected>4 members</option>
          <option value="5">5 members</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">Project Category</label>
        <select id="projectCategory" class="form-control">
          <option value="">Select category (optional)</option>
          <option value="Web Development">Web Development</option>
          <option value="Mobile Apps">Mobile Apps</option>
          <option value="AI/ML">AI/ML</option>
          <option value="Sustainability">Sustainability</option>
          <option value="Healthcare">Healthcare</option>
          <option value="IoT">IoT</option>
        </select>
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="createTeam()">Create Team</button>
  `;
  
  showModal('Create New Team', content, footer);
}

function createTeam() {
  const form = document.getElementById('createTeamForm');
  const teamName = document.getElementById('teamName').value;
  const teamDescription = document.getElementById('teamDescription').value;
  const teamEvent = document.getElementById('teamEvent').value;
  const requiredSkills = document.getElementById('requiredSkills').value;
  const teamSizeLimit = document.getElementById('teamSizeLimit').value;
  const projectCategory = document.getElementById('projectCategory').value;
  
  if (!teamName || !teamDescription || !teamEvent) {
    showNotificationFeedback('Please fill in all required fields.');
    return;
  }
  
  const newTeamId = 'team_' + Date.now();
  const newTeam = {
    id: newTeamId,
    name: teamName,
    description: teamDescription,
    hackathon_id: teamEvent,
    members: [currentUser.name],
    leader: currentUser.name,
    skills: currentUser.skills || [],
    required_skills: requiredSkills ? requiredSkills.split(',').map(s => s.trim()) : [],
    size_limit: parseInt(teamSizeLimit),
    category: projectCategory,
    status: 'forming',
    created_date: new Date().toISOString()
  };
  
  appData.teams[newTeamId] = newTeam;
  
  // Update current user's team
  currentUser.team_id = newTeamId;
  appData.users[currentUser.email].team_id = newTeamId;
  
  // Add notification
  appData.notifications.unshift({
    id: Date.now(),
    type: 'team_formation',
    message: `New team "${teamName}" created successfully!`,
    time: 'Just now',
    read: false
  });
  
  updateNotificationCount();
  showNotificationFeedback(`Team "${teamName}" created successfully!`);
  closeModal();
  loadTeams();
  loadDashboard(); // Refresh dashboard to show new team
}

// Enhanced Profile Settings
function showEditProfileModal() {
  const user = currentUser;
  
  const content = `
    <form id="editProfileForm">
      <div class="form-group">
        <label class="form-label">Display Name</label>
        <input type="text" id="editName" class="form-control" value="${user.name}" required>
      </div>
      
      <div class="form-group">
        <label class="form-label">Bio</label>
        <textarea id="editBio" class="form-control" rows="3" placeholder="Tell others about yourself...">${user.bio || ''}</textarea>
      </div>
      
      ${user.role === 'student' ? `
        <div class="form-group">
          <label class="form-label">Year of Study</label>
          <select id="editYear" class="form-control">
            <option value="1st Year" ${user.year_of_study?.includes('1st') ? 'selected' : ''}>1st Year</option>
            <option value="2nd Year" ${user.year_of_study?.includes('2nd') ? 'selected' : ''}>2nd Year</option>
            <option value="3rd Year" ${user.year_of_study?.includes('3rd') ? 'selected' : ''}>3rd Year</option>
            <option value="4th Year" ${user.year_of_study?.includes('4th') ? 'selected' : ''}>4th Year</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Experience Level</label>
          <select id="editExperience" class="form-control">
            <option value="beginner" ${user.experience_level === 'beginner' ? 'selected' : ''}>Beginner</option>
            <option value="intermediate" ${user.experience_level === 'intermediate' ? 'selected' : ''}>Intermediate</option>
            <option value="advanced" ${user.experience_level === 'advanced' ? 'selected' : ''}>Advanced</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Availability</label>
          <select id="editAvailability" class="form-control">
            <option value="full_time" ${user.availability === 'full_time' ? 'selected' : ''}>Full Time</option>
            <option value="part_time" ${user.availability === 'part_time' ? 'selected' : ''}>Part Time</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Skills (comma separated)</label>
          <textarea id="editSkills" class="form-control" rows="2" placeholder="JavaScript, Python, React, etc.">${user.skills ? user.skills.join(', ') : ''}</textarea>
        </div>
      ` : ''}
      
      <div class="form-group">
        <label class="form-label">Communication Preference</label>
        <select id="editCommPreference" class="form-control">
          <option value="Email">Email</option>
          <option value="Slack">Slack</option>
          <option value="Teams">Microsoft Teams</option>
          <option value="Discord">Discord</option>
          <option value="WhatsApp">WhatsApp</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">GitHub Profile (optional)</label>
        <input type="url" id="editGithub" class="form-control" value="${user.github || ''}" placeholder="https://github.com/username">
      </div>
      
      <div class="form-group">
        <label class="form-label">LinkedIn Profile (optional)</label>
        <input type="url" id="editLinkedin" class="form-control" value="${user.linkedin || ''}" placeholder="https://linkedin.com/in/username">
      </div>
    </form>
  `;
  
  const footer = `
    <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
    <button class="btn btn--primary" onclick="saveProfile()">Save Changes</button>
  `;
  
  showModal('Edit Profile', content, footer);
}

function saveProfile() {
  const form = document.getElementById('editProfileForm');
  
  // Update user data
  const updates = {
    name: document.getElementById('editName').value,
    bio: document.getElementById('editBio').value,
    communication_preference: document.getElementById('editCommPreference').value,
    github: document.getElementById('editGithub').value,
    linkedin: document.getElementById('editLinkedin').value
  };
  
  if (currentUser.role === 'student') {
    updates.year_of_study = document.getElementById('editYear').value + ' ' + (currentUser.year_of_study?.split(' ').slice(1).join(' ') || 'Computer Science');
    updates.experience_level = document.getElementById('editExperience').value;
    updates.availability = document.getElementById('editAvailability').value;
    
    const skillsText = document.getElementById('editSkills').value;
    updates.skills = skillsText ? skillsText.split(',').map(s => s.trim()).filter(s => s) : [];
  }
  
  // Apply updates
  Object.assign(currentUser, updates);
  Object.assign(appData.users[currentUser.email], updates);
  
  // Update header
  document.getElementById('userName').textContent = currentUser.name;
  
  showNotificationFeedback('Profile updated successfully!');
  closeModal();
  loadProfile();
}

// Progress Modal
function showProgressModal() {
  const userProgress = appData.progressData[currentUser.id] || {
    overall_progress: 0,
    milestones: [],
    recent_activities: []
  };
  
  const content = `
    <div class="progress-modal-content">
      <div class="progress-summary" style="text-align: center; margin-bottom: 20px;">
        <h4>Overall Progress</h4>
        <div class="circular-progress" style="width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(var(--color-primary) 0deg ${userProgress.overall_progress * 3.6}deg, var(--color-secondary) ${userProgress.overall_progress * 3.6}deg 360deg); display: flex; align-items: center; justify-content: center; margin: 0 auto;">
          <div style="width: 80px; height: 80px; background: var(--color-surface); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: bold; color: var(--color-primary);">
            ${userProgress.overall_progress}%
          </div>
        </div>
      </div>
      
      <div class="milestone-progress">
        <h4>Current Milestones</h4>
        ${userProgress.milestones.length > 0 ? userProgress.milestones.map(milestone => `
          <div class="milestone-item" style="display: flex; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--color-card-border-inner);">
            <div class="milestone-checkbox" style="width: 20px; height: 20px; border-radius: 4px; background: ${milestone.completed ? 'var(--color-success)' : 'var(--color-secondary)'}; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
              ${milestone.completed ? '<i class="fas fa-check" style="color: white; font-size: 10px;"></i>' : ''}
            </div>
            <div style="flex: 1;">
              <div style="font-weight: 500;">${milestone.name}</div>
              <div style="font-size: 12px; color: var(--color-text-secondary);">
                ${milestone.completed ? 'Completed' : 'In Progress'}
              </div>
            </div>
          </div>
        `).join('') : '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No milestones set yet.</p>'}
      </div>
    </div>
  `;
  
  showModal('Progress Overview', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

// Mentor Team functionality
function mentorTeam(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  const content = `
    <div class="mentor-team-details">
      <h4>${team.name}</h4>
      <p><strong>Members:</strong> ${team.members.join(', ')}</p>
      <p><strong>Status:</strong> <span class="status status--${team.status === 'active' ? 'success' : 'info'}">${team.status}</span></p>
      
      <div class="mentoring-actions" style="margin: 20px 0;">
        <button class="btn btn--primary btn--full-width" onclick="startMentorSession('${teamId}')" style="margin-bottom: 8px;">Start Mentoring Session</button>
        <button class="btn btn--secondary btn--full-width" onclick="provideFeedback('${teamId}')" style="margin-bottom: 8px;">Provide Feedback</button>
        <button class="btn btn--outline btn--full-width" onclick="scheduleSession('${teamId}')">Schedule Future Session</button>
      </div>
      
      <div class="team-progress" style="background: var(--color-bg-1); padding: 16px; border-radius: var(--radius-base); margin: 16px 0;">
        <h5>Team Progress Insights</h5>
        <p style="font-size: 14px; line-height: 1.5;">This team is ${team.status === 'active' ? 'actively working' : 'still forming'}. Consider providing guidance on project planning and technical architecture.</p>
      </div>
    </div>
  `;
  
  showModal('Mentor Team', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function startMentorSession(teamId) {
  const team = appData.teams[teamId];
  closeModal();
  
  // Create a new chat conversation
  const convId = 'conv_mentor_' + Date.now();
  appData.chatConversations[convId] = {
    id: convId,
    type: 'mentor',
    participants: [currentUser.name, ...team.members],
    team_id: teamId,
    title: `Mentoring Session - ${team.name}`,
    messages: [{
      id: 1,
      sender: currentUser.name,
      content: `Hello ${team.name} team! I'm here to help with your project. What would you like to discuss today?`,
      timestamp: new Date().toISOString(),
      read: true
    }],
    unread_count: 0
  };
  
  switchView('chat');
  setTimeout(() => openConversation(convId), 100);
}

// Helper Functions
function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function showNotificationFeedback(message) {
  // Create a temporary notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: var(--color-success);
    color: white;
    padding: 12px 20px;
    border-radius: var(--radius-base);
    box-shadow: var(--shadow-lg);
    z-index: 3000;
    font-size: 14px;
    font-weight: 500;
    opacity: 0;
    transform: translateX(100%);
    transition: all var(--duration-normal) var(--ease-standard);
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';
  }, 10);
  
  // Animate out and remove
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => document.body.removeChild(notification), 300);
  }, 3000);
}

function updateNotificationCount() {
  const unreadCount = appData.notifications.filter(n => !n.read).length;
  const countElement = document.querySelector('.notification-count');
  if (countElement) {
    countElement.textContent = unreadCount;
    countElement.style.display = unreadCount > 0 ? 'block' : 'none';
  }
  loadNotifications();
}

function createNewChat() {
  const chatType = document.getElementById('chatType').value;
  const chatTitle = document.getElementById('chatTitle').value;
  const initialMessage = document.getElementById('initialMessage').value;
  
  if (!chatType || !chatTitle) {
    showNotificationFeedback('Please fill in all required fields.');
    return;
  }
  
  const newConvId = 'conv_' + Date.now();
  const newConversation = {
    id: newConvId,
    type: chatType === 'direct' ? 'general' : chatType,
    participants: [currentUser.name],
    title: chatTitle,
    messages: initialMessage ? [{
      id: 1,
      sender: currentUser.name,
      content: initialMessage,
      timestamp: new Date().toISOString(),
      read: true
    }] : [],
    unread_count: 0
  };
  
  appData.chatConversations[newConvId] = newConversation;
  
  closeModal();
  loadChat();
  setTimeout(() => openConversation(newConvId), 100);
  showNotificationFeedback('New chat created successfully!');
}

function updateChatParticipants() {
  const chatType = document.getElementById('chatType').value;
  const participantsGroup = document.getElementById('participantsGroup');
  const participantsSelect = document.getElementById('chatParticipants');
  
  if (chatType) {
    participantsGroup.style.display = 'block';
    
    let options = '<option value="">Select participant</option>';
    
    if (chatType === 'mentor') {
      // Show mentors
      Object.values(appData.users).filter(u => u.role === 'mentor').forEach(mentor => {
        options += `<option value="${mentor.id}">${mentor.name}</option>`;
      });
    } else {
      // Show all other users
      Object.values(appData.users).filter(u => u.id !== currentUser.id).forEach(user => {
        options += `<option value="${user.id}">${user.name} (${user.role})</option>`;
      });
    }
    
    participantsSelect.innerHTML = options;
  } else {
    participantsGroup.style.display = 'none';
  }
}

// Additional Utility Functions for Enhanced Features
function chatWithTeam(teamId) {
  const team = appData.teams[teamId];
  if (!team) return;
  
  // Find existing team conversation or create new one
  let conversation = Object.values(appData.chatConversations).find(conv => 
    conv.team_id === teamId && conv.type === 'team'
  );
  
  if (!conversation) {
    const convId = 'conv_team_' + Date.now();
    conversation = {
      id: convId,
      type: 'team',
      participants: team.members,
      team_id: teamId,
      title: `${team.name} Team Chat`,
      messages: [],
      unread_count: 0
    };
    appData.chatConversations[convId] = conversation;
  }
  
  switchView('chat');
  setTimeout(() => openConversation(conversation.id), 100);
}

function viewTeamProgress(teamId) {
  showProgressModal(); // Show general progress for now
}

function viewEventResults(eventId) {
  const event = appData.events[eventId];
  if (!event) return;
  
  const eventProjects = Object.values(appData.projects).filter(p => p.hackathon_id === eventId);
  const sortedProjects = eventProjects.sort((a, b) => (b.total_score || 0) - (a.total_score || 0));
  
  const content = `
    <div class="event-results">
      <h4>${event.name} - Results</h4>
      
      <div class="results-summary" style="background: var(--color-bg-1); padding: 16px; border-radius: var(--radius-base); margin-bottom: 20px;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; text-align: center;">
          <div>
            <div style="font-size: 20px; font-weight: bold; color: var(--color-primary);">${eventProjects.length}</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">Projects Submitted</div>
          </div>
          <div>
            <div style="font-size: 20px; font-weight: bold; color: var(--color-success);">${sortedProjects.filter(p => p.total_score > 0).length}</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">Projects Judged</div>
          </div>
          <div>
            <div style="font-size: 20px; font-weight: bold; color: var(--color-warning);">${event.registrations || 0}</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">Total Registrations</div>
          </div>
        </div>
      </div>
      
      <div class="winners" style="margin-bottom: 20px;">
        <h5>🏆 Winners</h5>
        ${sortedProjects.slice(0, 3).map((project, index) => {
          const medals = ['🥇', '🥈', '🥉'];
          const prizes = [event.prizes.first, event.prizes.second, event.prizes.third];
          
          return `
            <div class="winner-card" style="display: flex; align-items: center; background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: var(--radius-base); padding: 12px; margin: 8px 0;">
              <div style="font-size: 24px; margin-right: 12px;">${medals[index]}</div>
              <div style="flex: 1;">
                <div style="font-weight: bold;">${project.title}</div>
                <div style="font-size: 13px; color: var(--color-text-secondary);">Team: ${project.team_name} • Score: ${project.total_score}/10</div>
              </div>
              <div style="text-align: right; color: var(--color-primary); font-weight: bold;">
                ${prizes[index]}
              </div>
            </div>
          `;
        }).join('')}
      </div>
      
      <div class="all-projects">
        <h5>All Submissions</h5>
        <div class="results-table" style="max-height: 300px; overflow-y: auto;">
          ${sortedProjects.map((project, index) => `
            <div class="result-row" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--color-card-border-inner);">
              <div>
                <span style="font-weight: 500;">#${index + 1} ${project.title}</span>
                <div style="font-size: 12px; color: var(--color-text-secondary);">${project.team_name}</div>
              </div>
              <div style="text-align: right;">
                <div style="font-weight: bold; color: var(--color-primary);">${project.total_score || 'Not judged'}</div>
                <div style="font-size: 11px; color: var(--color-text-secondary);">${project.category}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  
  showModal('Event Results', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

function manageEvent(eventId) {
  const event = appData.events[eventId];
  if (!event) return;
  
  const content = `
    <div class="event-management">
      <h4>Manage ${event.name}</h4>
      
      <div class="event-actions" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 20px 0;">
        <button class="btn btn--primary" onclick="editEvent('${eventId}')">Edit Event Details</button>
        <button class="btn btn--secondary" onclick="manageRegistrations('${eventId}')">Manage Registrations</button>
        <button class="btn btn--outline" onclick="exportEventData('${eventId}')">Export Data</button>
        <button class="btn btn--outline" onclick="sendEventUpdate('${eventId}')">Send Update</button>
      </div>
      
      <div class="event-stats" style="background: var(--color-bg-1); padding: 16px; border-radius: var(--radius-base);">
        <h5>Event Statistics</h5>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
          <div>Registrations: <strong>${event.registrations || 0}</strong></div>
          <div>Teams Formed: <strong>${event.teams_formed || 0}</strong></div>
          <div>Status: <strong>${event.status}</strong></div>
          <div>Categories: <strong>${event.categories.length}</strong></div>
        </div>
      </div>
    </div>
  `;
  
  showModal('Event Management', content, '<button class="btn btn--primary" onclick="closeModal()">Close</button>');
}

// Initialize leaderboard filter listener
document.addEventListener('DOMContentLoaded', function() {
  const leaderboardFilter = document.getElementById('leaderboardFilter');
  if (leaderboardFilter) {
    leaderboardFilter.addEventListener('change', loadLeaderboard);
  }
});