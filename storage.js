/**
 * Smart Entry Management System (SEMS)
 * Vanilla JavaScript application logic & LocalStorage persistence.
 */

const STORAGE_KEYS = {
  SESSION: 'sems_session',
  STUDENTS: 'sems_students',
  STAFF: 'sems_staff',
  VISITORS: 'sems_visitors',
  LOGS: 'sems_logs'
};

const SECTION_TITLES = {
  dashboard: 'Dashboard',
  students: 'Student Management',
  staff: 'Staff Management',
  visitors: 'Visitor Management',
  tracking: 'Entry & Exit Tracking',
  qrcode: 'QR Code Demo',
  reports: 'Daily Reports'
};

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getCurrentTimeString() {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
}

function createSeedData() {
  const today = getTodayISO();
  return {
    students: [
      { id: 'STU-2026-101', name: 'Aarav Sharma', department: 'Computer Science', phone: '9876543210', email: 'aarav.s@college.edu', inside: true },
      { id: 'STU-2026-102', name: 'Priya Menon', department: 'Electrical Engineering', phone: '9845012345', email: 'priya.m@college.edu', inside: true },
      { id: 'STU-2026-103', name: 'Rohan Verma', department: 'Mechanical Engineering', phone: '9811223344', email: 'rohan.v@college.edu', inside: false },
      { id: 'STU-2026-104', name: 'Ananya Iyer', department: 'Business Administration', phone: '9822334455', email: 'ananya.i@college.edu', inside: true },
      { id: 'STU-2026-105', name: 'Kabir Patel', department: 'Civil Engineering', phone: '9833445566', email: 'kabir.p@college.edu', inside: false },
      { id: 'STU-2026-106', name: 'Sneha Reddy', department: 'Biotechnology', phone: '9866778899', email: 'sneha.r@college.edu', inside: true }
    ],
    staff: [
      { id: 'STF-101', name: 'Dr. Meera Nair', department: 'Computer Science', phone: '9810011223', role: 'Head of Department', inside: true },
      { id: 'STF-102', name: 'Vikram Deshmukh', department: 'Administration', phone: '9820022334', role: 'Campus Registrar', inside: true },
      { id: 'STF-103', name: 'Suresh Kumar', department: 'Campus Security', phone: '9830033445', role: 'Chief Security Supervisor', inside: true },
      { id: 'STF-104', name: 'Lakshmi Krishnan', department: 'Library', phone: '9840044556', role: 'Senior Librarian', inside: false },
      { id: 'STF-105', name: 'Arjun Malhotra', department: 'Electrical Engineering', phone: '9850055667', role: 'Lab Coordinator', inside: true }
    ],
    visitors: [
      { id: 'VIS-501', name: 'Rajesh Kulkarni', phone: '9890112233', purpose: 'Admission Inquiry', host: 'Vikram Deshmukh', inside: true, registeredDate: today, registeredTime: '09:15 AM' },
      { id: 'VIS-502', name: 'Neha Kapoor', phone: '9891223344', purpose: 'Guest Lecture', host: 'Dr. Meera Nair', inside: true, registeredDate: today, registeredTime: '10:05 AM' },
      { id: 'VIS-503', name: 'Manoj Tiwari', phone: '9892334455', purpose: 'IT Equipment Delivery', host: 'Arjun Malhotra', inside: false, registeredDate: today, registeredTime: '08:40 AM' }
    ],
    logs: [
      { id: 'LOG-1006', date: today, time: '10:05:12 AM', personId: 'VIS-502', name: 'Neha Kapoor', category: 'Visitor', gate: 'Main Gate', action: 'Entry', recordedBy: 'Security Staff', notes: 'Guest Lecture badge issued' },
      { id: 'LOG-1005', date: today, time: '09:42:08 AM', personId: 'STU-2026-103', name: 'Rohan Verma', category: 'Student', gate: 'North Gate', action: 'Exit', recordedBy: 'Security Staff', notes: 'Half-day leave pass' },
      { id: 'LOG-1004', date: today, time: '09:30:44 AM', personId: 'VIS-503', name: 'Manoj Tiwari', category: 'Visitor', gate: 'Main Gate', action: 'Exit', recordedBy: 'Security Staff', notes: 'Delivery completed' },
      { id: 'LOG-1003', date: today, time: '09:15:19 AM', personId: 'VIS-501', name: 'Rajesh Kulkarni', category: 'Visitor', gate: 'Admin Block', action: 'Entry', recordedBy: 'Admin', notes: 'Admission desk appointment' },
      { id: 'LOG-1002', date: today, time: '08:55:02 AM', personId: 'STU-2026-101', name: 'Aarav Sharma', category: 'Student', gate: 'Main Gate', action: 'Entry', recordedBy: 'Security Staff', notes: 'ID card checked' },
      { id: 'LOG-1001', date: today, time: '08:30:11 AM', personId: 'STF-101', name: 'Dr. Meera Nair', category: 'Staff', gate: 'Admin Block', action: 'Entry', recordedBy: 'Security Staff', notes: 'Morning arrival' }
    ]
  };
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initializeStorage() {
  const seed = createSeedData();
  if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) writeStorage(STORAGE_KEYS.STUDENTS, seed.students);
  if (!localStorage.getItem(STORAGE_KEYS.STAFF)) writeStorage(STORAGE_KEYS.STAFF, seed.staff);
  if (!localStorage.getItem(STORAGE_KEYS.VISITORS)) writeStorage(STORAGE_KEYS.VISITORS, seed.visitors);
  if (!localStorage.getItem(STORAGE_KEYS.LOGS)) writeStorage(STORAGE_KEYS.LOGS, seed.logs);
}

function getStudents() {
  return readStorage(STORAGE_KEYS.STUDENTS, []);
}

function getStaff() {
  return readStorage(STORAGE_KEYS.STAFF, []);
}

function getVisitors() {
  return readStorage(STORAGE_KEYS.VISITORS, []);
}

function getLogs() {
  return readStorage(STORAGE_KEYS.LOGS, []);
}

function getSession() {
  return readStorage(STORAGE_KEYS.SESSION, null);
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, type = 'default') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
  toast.setAttribute('role', 'status');

  const textSpan = document.createElement('span');
  textSpan.textContent = message;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'toast-close';
  closeBtn.setAttribute('aria-label', 'Dismiss notification');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => toast.remove());

  toast.appendChild(textSpan);
  toast.appendChild(closeBtn);
  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 4000);
}

/* Confirmation Modal Helper */
let pendingConfirmHandler = null;

function openConfirmModal({ title, message, confirmLabel = 'Confirm', onConfirm }) {
  const modal = document.getElementById('confirm-modal');
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  document.getElementById('confirm-accept-btn').textContent = confirmLabel;
  pendingConfirmHandler = onConfirm;
  modal.classList.remove('hidden');
}

function closeConfirmModal() {
  document.getElementById('confirm-modal').classList.add('hidden');
  pendingConfirmHandler = null;
}

/* Details Modal Helper */
function openDetailsModal(title, items) {
  const modal = document.getElementById('details-modal');
  document.getElementById('details-title').textContent = title;
  const body = document.getElementById('details-body');
  body.innerHTML = `
    <div class="details-grid">
      ${items
        .map(
          (item) => `
        <div class="detail-item">
          <span class="detail-label">${escapeHTML(item.label)}</span>
          <span class="detail-value">${escapeHTML(item.value || '—')}</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
  modal.classList.remove('hidden');
}

function closeDetailsModal() {
  document.getElementById('details-modal').classList.add('hidden');
}

/* Authentication & Gmail Validation */
function isValidGmail(email) {
  const trimmed = email.trim();
  return /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(trimmed);
}

function updateAuthUI() {
  const session = getSession();
  const loginView = document.getElementById('login-view');
  const appShell = document.getElementById('app-shell');

  if (session && session.email) {
    loginView.classList.add('hidden');
    appShell.classList.remove('hidden');
    document.getElementById('sidebar-user-role').textContent = session.role;
    document.getElementById('sidebar-user-email').textContent = session.email;
    document.getElementById('topbar-user-role').textContent = session.role;
    document.getElementById('topbar-user-email').textContent = session.email;
    refreshAllViews();
  } else {
    appShell.classList.add('hidden');
    loginView.classList.remove('hidden');
  }
}

function setupLoginHandlers() {
  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const emailError = document.getElementById('login-email-error');
  const passwordError = document.getElementById('login-password-error');
  const formAlert = document.getElementById('login-form-alert');
  const toggleBtn = document.getElementById('toggle-password-btn');
  const eyeOpen = document.getElementById('eye-open-icon');
  const eyeClosed = document.getElementById('eye-closed-icon');
  const fillDemoBtn = document.getElementById('fill-demo-btn');

  toggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    toggleBtn.setAttribute('aria-pressed', String(isPassword));
    eyeOpen.classList.toggle('hidden', isPassword);
    eyeClosed.classList.toggle('hidden', !isPassword);
  });

  fillDemoBtn.addEventListener('click', () => {
    const selectedRole = document.querySelector('input[name="loginRole"]:checked')?.value || 'Admin';
    emailInput.value = selectedRole === 'Admin' ? 'campus.admin@gmail.com' : 'security.gate@gmail.com';
    passwordInput.value = 'Campus@2026';
    emailError.classList.add('hidden');
    passwordError.classList.add('hidden');
    formAlert.classList.add('hidden');
    emailInput.classList.remove('input-invalid');
    passwordInput.classList.remove('input-invalid');
  });

  emailInput.addEventListener('input', () => {
    if (!emailInput.value.trim()) {
      emailError.classList.add('hidden');
      emailInput.classList.remove('input-invalid');
      return;
    }
    if (isValidGmail(emailInput.value)) {
      emailError.classList.add('hidden');
      emailInput.classList.remove('input-invalid');
    }
  });

  passwordInput.addEventListener('input', () => {
    if (passwordInput.value.trim()) {
      passwordError.classList.add('hidden');
      passwordInput.classList.remove('input-invalid');
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    emailError.classList.add('hidden');
    passwordError.classList.add('hidden');
    formAlert.classList.add('hidden');
    emailInput.classList.remove('input-invalid');
    passwordInput.classList.remove('input-invalid');

    const role = document.querySelector('input[name="loginRole"]:checked')?.value || 'Admin';
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email) {
      emailError.textContent = 'Gmail address is required.';
      emailError.classList.remove('hidden');
      emailInput.classList.add('input-invalid');
      valid = false;
    } else if (!isValidGmail(email)) {
      emailError.textContent = 'Invalid email. Please enter a valid Gmail address ending in @gmail.com.';
      emailError.classList.remove('hidden');
      emailInput.classList.add('input-invalid');
      valid = false;
    }

    if (!password) {
      passwordError.textContent = 'Password is required.';
      passwordError.classList.remove('hidden');
      passwordInput.classList.add('input-invalid');
      valid = false;
    } else if (password.length < 4) {
      passwordError.textContent = 'Password must be at least 4 characters.';
      passwordError.classList.remove('hidden');
      passwordInput.classList.add('input-invalid');
      valid = false;
    }

    if (!valid) {
      formAlert.textContent = 'Please fix the highlighted errors before signing in.';
      formAlert.classList.remove('hidden');
      return;
    }

    writeStorage(STORAGE_KEYS.SESSION, {
      email,
      role,
      loginAt: new Date().toISOString()
    });

    form.reset();
    if (passwordInput.type === 'text') {
      passwordInput.type = 'password';
      eyeOpen.classList.remove('hidden');
      eyeClosed.classList.add('hidden');
    }

    updateAuthUI();
    navigateToSection('dashboard');
    showToast(`Signed in as ${role} (${email})`, 'success');
  });

  function handleLogout() {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    updateAuthUI();
    showToast('You have been logged out.', 'default');
  }

  document.getElementById('sidebar-logout-btn').addEventListener('click', handleLogout);
  document.getElementById('topbar-logout-btn').addEventListener('click', handleLogout);
}

/* Navigation & Mobile Drawer */
function navigateToSection(sectionKey) {
  if (!SECTION_TITLES[sectionKey]) return;

  document.querySelectorAll('.page-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `section-${sectionKey}`);
  });

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.section === sectionKey);
  });

  document.getElementById('topbar-page-title').textContent = SECTION_TITLES[sectionKey];
  closeMobileSidebar();

  if (sectionKey === 'dashboard') renderDashboard();
  if (sectionKey === 'students') renderStudents();
  if (sectionKey === 'staff') renderStaff();
  if (sectionKey === 'visitors') renderVisitors();
  if (sectionKey === 'tracking') renderTracking();
  if (sectionKey === 'qrcode') renderQRSection();
  if (sectionKey === 'reports') renderReports();
}

function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-backdrop').classList.remove('hidden');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-backdrop').classList.add('hidden');
}

function setupNavigation() {
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => navigateToSection(btn.dataset.section));
  });

  document.querySelectorAll('[data-nav-target]').forEach((btn) => {
    btn.addEventListener('click', () => navigateToSection(btn.dataset.navTarget));
  });

  document.getElementById('sidebar-open-btn').addEventListener('click', openMobileSidebar);
  document.getElementById('sidebar-close-btn').addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);
}

/* Dashboard Rendering */
function calculateOccupancyStats() {
  const students = getStudents();
  const staff = getStaff();
  const visitors = getVisitors();

  const studentsInside = students.filter((s) => s.inside).length;
  const staffInside = staff.filter((s) => s.inside).length;
  const visitorsInside = visitors.filter((v) => v.inside).length;

  return {
    totalStudents: students.length,
    totalStaff: staff.length,
    totalVisitors: visitors.length,
    studentsInside,
    staffInside,
    visitorsInside,
    totalInside: studentsInside + staffInside + visitorsInside
  };
}

function renderDashboard() {
  const stats = calculateOccupancyStats();
  document.getElementById('kpi-total-students').textContent = stats.totalStudents;
  document.getElementById('kpi-students-inside').textContent = stats.studentsInside;
  document.getElementById('kpi-total-staff').textContent = stats.totalStaff;
  document.getElementById('kpi-staff-inside').textContent = stats.staffInside;
  document.getElementById('kpi-total-visitors').textContent = stats.totalVisitors;
  document.getElementById('kpi-visitors-inside').textContent = stats.visitorsInside;
  document.getElementById('kpi-inside-campus').textContent = stats.totalInside;

  const breakdownList = document.getElementById('occupancy-breakdown-list');
  const maxBase = Math.max(stats.totalInside, 1);
  const breakdownItems = [
    { label: 'Students Inside', count: stats.studentsInside, total: stats.totalStudents },
    { label: 'Staff Inside', count: stats.staffInside, total: stats.totalStaff },
    { label: 'Visitors Inside', count: stats.visitorsInside, total: stats.totalVisitors }
  ];

  breakdownList.innerHTML = breakdownItems
    .map((item) => {
      const pct = Math.round((item.count / maxBase) * 100);
      return `
        <div class="breakdown-item">
          <div class="breakdown-meta">
            <span>${escapeHTML(item.label)}</span>
            <span class="tabular-nums">${item.count} / ${item.total}</span>
          </div>
          <div class="breakdown-bar-track">
            <div class="breakdown-bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  const logs = getLogs().slice(0, 8);
  const tbody = document.getElementById('dashboard-recent-tbody');
  const emptyEl = document.getElementById('dashboard-recent-empty');

  if (logs.length === 0) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  tbody.innerHTML = logs
    .map(
      (log) => `
      <tr>
        <td>
          <div class="cell-primary">${escapeHTML(log.name)}</div>
          <div class="cell-sub mono-code">${escapeHTML(log.personId)}</div>
        </td>
        <td>${escapeHTML(log.category)}</td>
        <td>${escapeHTML(log.gate)}</td>
        <td>
          <span class="status-label ${log.action === 'Entry' ? 'status-entry' : 'status-exit'}">
            ${log.action === 'Entry' ? '&#8594; Entry' : '&#8592; Exit'}
          </span>
        </td>
        <td class="tabular-nums">${escapeHTML(log.date)} · ${escapeHTML(log.time)}</td>
      </tr>
    `
    )
    .join('');
}

/* Student Management */
function renderStudents() {
  const students = getStudents();
  const query = document.getElementById('student-search-input').value.trim().toLowerCase();
  const deptFilter = document.getElementById('student-dept-filter').value;
  const statusFilter = document.getElementById('student-status-filter').value;

  const filtered = students.filter((s) => {
    const matchesQuery =
      !query ||
      s.id.toLowerCase().includes(query) ||
      s.name.toLowerCase().includes(query) ||
      s.phone.toLowerCase().includes(query) ||
      s.department.toLowerCase().includes(query);
    const matchesDept = deptFilter === 'all' || s.department === deptFilter;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'inside' && s.inside) ||
      (statusFilter === 'outside' && !s.inside);
    return matchesQuery && matchesDept && matchesStatus;
  });

  const tbody = document.getElementById('students-tbody');
  const emptyEl = document.getElementById('students-empty');

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  tbody.innerHTML = filtered
    .map(
      (s) => `
      <tr>
        <td class="mono-code">${escapeHTML(s.id)}</td>
        <td class="cell-primary">${escapeHTML(s.name)}</td>
        <td>${escapeHTML(s.department)}</td>
        <td>
          <div class="tabular-nums">${escapeHTML(s.phone)}</div>
          ${s.email ? `<div class="cell-sub">${escapeHTML(s.email)}</div>` : ''}
        </td>
        <td>
          <span class="status-label ${s.inside ? 'status-inside' : 'status-outside'}">
            ${s.inside ? 'Inside Campus' : 'Outside'}
          </span>
        </td>
        <td class="text-right">
          <div class="table-actions">
            <button type="button" class="action-link" data-student-action="view" data-id="${escapeHTML(s.id)}">View</button>
            <button type="button" class="action-link action-link-teal" data-student-action="edit" data-id="${escapeHTML(s.id)}">Edit</button>
            <button type="button" class="action-link action-link-danger" data-student-action="delete" data-id="${escapeHTML(s.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');
}

function setupStudentHandlers() {
  const formPanel = document.getElementById('student-form-panel');
  const form = document.getElementById('student-form');
  const formTitle = document.getElementById('student-form-title');
  const editIdInput = document.getElementById('student-edit-id');
  const idInput = document.getElementById('student-id-input');
  const nameInput = document.getElementById('student-name-input');
  const deptInput = document.getElementById('student-dept-input');
  const contactInput = document.getElementById('student-contact-input');
  const emailInput = document.getElementById('student-email-input');
  const errorBox = document.getElementById('student-form-error');

  function openFormForCreate() {
    form.reset();
    editIdInput.value = '';
    idInput.disabled = false;
    formTitle.textContent = 'Add New Student';
    errorBox.classList.add('hidden');
    formPanel.classList.remove('hidden');
    idInput.focus();
  }

  function closeForm() {
    formPanel.classList.add('hidden');
    form.reset();
    editIdInput.value = '';
    idInput.disabled = false;
    errorBox.classList.add('hidden');
  }

  document.getElementById('toggle-student-form-btn').addEventListener('click', openFormForCreate);
  document.getElementById('empty-add-student-btn').addEventListener('click', openFormForCreate);
  document.getElementById('close-student-form-btn').addEventListener('click', closeForm);
  document.getElementById('cancel-student-form-btn').addEventListener('click', closeForm);

  document.getElementById('student-search-input').addEventListener('input', renderStudents);
  document.getElementById('student-dept-filter').addEventListener('change', renderStudents);
  document.getElementById('student-status-filter').addEventListener('change', renderStudents);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.classList.add('hidden');

    const editOriginalId = editIdInput.value.trim();
    const id = idInput.value.trim();
    const name = nameInput.value.trim();
    const department = deptInput.value.trim();
    const phone = contactInput.value.trim();
    const email = emailInput.value.trim();

    if (!id || !name || !department || !phone) {
      errorBox.textContent = 'Please complete all required fields: Student ID, Full Name, Department, and Contact Phone.';
      errorBox.classList.remove('hidden');
      return;
    }

    if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
      errorBox.textContent = 'Please enter a valid contact phone number (7–15 digits).';
      errorBox.classList.remove('hidden');
      return;
    }

    const students = getStudents();

    if (editOriginalId) {
      const idx = students.findIndex((s) => s.id === editOriginalId);
      if (idx !== -1) {
        students[idx] = {
          ...students[idx],
          name,
          department,
          phone,
          email
        };
        writeStorage(STORAGE_KEYS.STUDENTS, students);
        showToast(`Updated student ${name}.`, 'success');
      }
    } else {
      const duplicate = students.some((s) => s.id.toLowerCase() === id.toLowerCase());
      if (duplicate) {
        errorBox.textContent = `A student with ID "${id}" already exists.`;
        errorBox.classList.remove('hidden');
        return;
      }
      students.unshift({
        id,
        name,
        department,
        phone,
        email,
        inside: false
      });
      writeStorage(STORAGE_KEYS.STUDENTS, students);
      showToast(`Added student ${name} (${id}).`, 'success');
    }

    closeForm();
    refreshAllViews();
  });

  document.getElementById('students-tbody').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-student-action]');
    if (!btn) return;
    const action = btn.dataset.studentAction;
    const id = btn.dataset.id;
    const students = getStudents();
    const student = students.find((s) => s.id === id);
    if (!student) return;

    if (action === 'view') {
      openDetailsModal('Student Details', [
        { label: 'Student ID', value: student.id },
        { label: 'Full Name', value: student.name },
        { label: 'Department', value: student.department },
        { label: 'Phone Number', value: student.phone },
        { label: 'Email', value: student.email || 'Not provided' },
        { label: 'Campus Status', value: student.inside ? 'Inside Campus' : 'Outside Campus' }
      ]);
    } else if (action === 'edit') {
      editIdInput.value = student.id;
      idInput.value = student.id;
      idInput.disabled = true;
      nameInput.value = student.name;
      deptInput.value = student.department;
      contactInput.value = student.phone;
      emailInput.value = student.email || '';
      formTitle.textContent = `Edit Student (${student.id})`;
      errorBox.classList.add('hidden');
      formPanel.classList.remove('hidden');
      nameInput.focus();
    } else if (action === 'delete') {
      openConfirmModal({
        title: 'Delete Student Record',
        message: `Remove ${student.name} (${student.id}) from the student directory? This will also update campus totals.`,
        confirmLabel: 'Delete Student',
        onConfirm: () => {
          const updated = getStudents().filter((s) => s.id !== id);
          writeStorage(STORAGE_KEYS.STUDENTS, updated);
          refreshAllViews();
          showToast(`Deleted student ${student.name}.`, 'default');
        }
      });
    }
  });
}

/* Staff Management */
function renderStaff() {
  const staffList = getStaff();
  const query = document.getElementById('staff-search-input').value.trim().toLowerCase();
  const deptFilter = document.getElementById('staff-dept-filter').value;

  const filtered = staffList.filter((m) => {
    const matchesQuery =
      !query ||
      m.id.toLowerCase().includes(query) ||
      m.name.toLowerCase().includes(query) ||
      m.phone.toLowerCase().includes(query) ||
      m.department.toLowerCase().includes(query);
    const matchesDept = deptFilter === 'all' || m.department === deptFilter;
    return matchesQuery && matchesDept;
  });

  const tbody = document.getElementById('staff-tbody');
  const emptyEl = document.getElementById('staff-empty');

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  tbody.innerHTML = filtered
    .map(
      (m) => `
      <tr>
        <td class="mono-code">${escapeHTML(m.id)}</td>
        <td>
          <div class="cell-primary">${escapeHTML(m.name)}</div>
          ${m.role ? `<div class="cell-sub">${escapeHTML(m.role)}</div>` : ''}
        </td>
        <td>${escapeHTML(m.department)}</td>
        <td class="tabular-nums">${escapeHTML(m.phone)}</td>
        <td>
          <span class="status-label ${m.inside ? 'status-inside' : 'status-outside'}">
            ${m.inside ? 'Inside Campus' : 'Outside'}
          </span>
        </td>
        <td class="text-right">
          <div class="table-actions">
            <button type="button" class="action-link" data-staff-action="view" data-id="${escapeHTML(m.id)}">View</button>
            <button type="button" class="action-link action-link-teal" data-staff-action="edit" data-id="${escapeHTML(m.id)}">Edit</button>
            <button type="button" class="action-link action-link-danger" data-staff-action="delete" data-id="${escapeHTML(m.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');
}

function setupStaffHandlers() {
  const formPanel = document.getElementById('staff-form-panel');
  const form = document.getElementById('staff-form');
  const formTitle = document.getElementById('staff-form-title');
  const editIdInput = document.getElementById('staff-edit-id');
  const idInput = document.getElementById('staff-id-input');
  const nameInput = document.getElementById('staff-name-input');
  const deptInput = document.getElementById('staff-dept-input');
  const contactInput = document.getElementById('staff-contact-input');
  const roleInput = document.getElementById('staff-role-input');
  const errorBox = document.getElementById('staff-form-error');

  function openFormForCreate() {
    form.reset();
    editIdInput.value = '';
    idInput.disabled = false;
    formTitle.textContent = 'Add Staff Member';
    errorBox.classList.add('hidden');
    formPanel.classList.remove('hidden');
    idInput.focus();
  }

  function closeForm() {
    formPanel.classList.add('hidden');
    form.reset();
    editIdInput.value = '';
    idInput.disabled = false;
    errorBox.classList.add('hidden');
  }

  document.getElementById('toggle-staff-form-btn').addEventListener('click', openFormForCreate);
  document.getElementById('empty-add-staff-btn').addEventListener('click', openFormForCreate);
  document.getElementById('close-staff-form-btn').addEventListener('click', closeForm);
  document.getElementById('cancel-staff-form-btn').addEventListener('click', closeForm);

  document.getElementById('staff-search-input').addEventListener('input', renderStaff);
  document.getElementById('staff-dept-filter').addEventListener('change', renderStaff);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.classList.add('hidden');

    const editOriginalId = editIdInput.value.trim();
    const id = idInput.value.trim();
    const name = nameInput.value.trim();
    const department = deptInput.value.trim();
    const phone = contactInput.value.trim();
    const role = roleInput.value.trim();

    if (!id || !name || !department || !phone) {
      errorBox.textContent = 'Please complete all required fields: Staff ID, Full Name, Department, and Contact Phone.';
      errorBox.classList.remove('hidden');
      return;
    }

    if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
      errorBox.textContent = 'Please enter a valid contact phone number (7–15 digits).';
      errorBox.classList.remove('hidden');
      return;
    }

    const staffList = getStaff();

    if (editOriginalId) {
      const idx = staffList.findIndex((m) => m.id === editOriginalId);
      if (idx !== -1) {
        staffList[idx] = {
          ...staffList[idx],
          name,
          department,
          phone,
          role
        };
        writeStorage(STORAGE_KEYS.STAFF, staffList);
        showToast(`Updated staff member ${name}.`, 'success');
      }
    } else {
      const duplicate = staffList.some((m) => m.id.toLowerCase() === id.toLowerCase());
      if (duplicate) {
        errorBox.textContent = `A staff member with ID "${id}" already exists.`;
        errorBox.classList.remove('hidden');
        return;
      }
      staffList.unshift({
        id,
        name,
        department,
        phone,
        role,
        inside: false
      });
      writeStorage(STORAGE_KEYS.STAFF, staffList);
      showToast(`Added staff member ${name} (${id}).`, 'success');
    }

    closeForm();
    refreshAllViews();
  });

  document.getElementById('staff-tbody').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-staff-action]');
    if (!btn) return;
    const action = btn.dataset.staffAction;
    const id = btn.dataset.id;
    const staffList = getStaff();
    const member = staffList.find((m) => m.id === id);
    if (!member) return;

    if (action === 'view') {
      openDetailsModal('Staff Details', [
        { label: 'Staff ID', value: member.id },
        { label: 'Full Name', value: member.name },
        { label: 'Department', value: member.department },
        { label: 'Designation', value: member.role || 'Staff Member' },
        { label: 'Contact Phone', value: member.phone },
        { label: 'Campus Status', value: member.inside ? 'Inside Campus' : 'Outside Campus' }
      ]);
    } else if (action === 'edit') {
      editIdInput.value = member.id;
      idInput.value = member.id;
      idInput.disabled = true;
      nameInput.value = member.name;
      deptInput.value = member.department;
      contactInput.value = member.phone;
      roleInput.value = member.role || '';
      formTitle.textContent = `Edit Staff (${member.id})`;
      errorBox.classList.add('hidden');
      formPanel.classList.remove('hidden');
      nameInput.focus();
    } else if (action === 'delete') {
      openConfirmModal({
        title: 'Delete Staff Record',
        message: `Remove ${member.name} (${member.id}) from the staff directory?`,
        confirmLabel: 'Delete Staff',
        onConfirm: () => {
          const updated = getStaff().filter((m) => m.id !== id);
          writeStorage(STORAGE_KEYS.STAFF, updated);
          refreshAllViews();
          showToast(`Deleted staff record ${member.name}.`, 'default');
        }
      });
    }
  });
}

/* Visitor Management */
function renderVisitors() {
  const visitors = getVisitors();
  const query = document.getElementById('visitor-search-input').value.trim().toLowerCase();
  const statusFilter = document.getElementById('visitor-status-filter').value;

  const filtered = visitors.filter((v) => {
    const matchesQuery =
      !query ||
      v.name.toLowerCase().includes(query) ||
      v.phone.toLowerCase().includes(query) ||
      v.purpose.toLowerCase().includes(query) ||
      v.host.toLowerCase().includes(query) ||
      v.id.toLowerCase().includes(query);
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'inside' && v.inside) ||
      (statusFilter === 'exited' && !v.inside);
    return matchesQuery && matchesStatus;
  });

  const tbody = document.getElementById('visitors-tbody');
  const emptyEl = document.getElementById('visitors-empty');

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  tbody.innerHTML = filtered
    .map(
      (v) => `
      <tr>
        <td>
          <div class="cell-primary">${escapeHTML(v.name)}</div>
          <div class="cell-sub mono-code">${escapeHTML(v.id)} · ${escapeHTML(v.registeredTime || '')}</div>
        </td>
        <td class="tabular-nums">${escapeHTML(v.phone)}</td>
        <td>${escapeHTML(v.purpose)}</td>
        <td>${escapeHTML(v.host)}</td>
        <td>
          <span class="status-label ${v.inside ? 'status-inside' : 'status-outside'}">
            ${v.inside ? 'Inside Campus' : 'Checked Out'}
          </span>
        </td>
        <td class="text-right">
          <div class="table-actions">
            <button type="button" class="action-link action-link-teal" data-visitor-action="toggle" data-id="${escapeHTML(v.id)}">
              ${v.inside ? 'Check Out' : 'Check In'}
            </button>
            <button type="button" class="action-link action-link-danger" data-visitor-action="delete" data-id="${escapeHTML(v.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');
}

function setupVisitorHandlers() {
  const form = document.getElementById('visitor-form');
  const nameInput = document.getElementById('visitor-name-input');
  const phoneInput = document.getElementById('visitor-phone-input');
  const purposeInput = document.getElementById('visitor-purpose-input');
  const hostInput = document.getElementById('visitor-host-input');
  const checkInNow = document.getElementById('visitor-checkin-now');
  const errorBox = document.getElementById('visitor-form-error');

  document.getElementById('visitor-search-input').addEventListener('input', renderVisitors);
  document.getElementById('visitor-status-filter').addEventListener('change', renderVisitors);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.classList.add('hidden');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const purpose = purposeInput.value.trim();
    const host = hostInput.value.trim();

    if (!name || !phone || !purpose || !host) {
      errorBox.textContent = 'Please complete all visitor fields: Name, Phone Number, Purpose, and Person to Meet.';
      errorBox.classList.remove('hidden');
      return;
    }

    if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
      errorBox.textContent = 'Please enter a valid phone number (7–15 digits).';
      errorBox.classList.remove('hidden');
      return;
    }

    const visitors = getVisitors();
    const nextNum = 500 + visitors.length + Math.floor(Math.random() * 90 + 10);
    const visitorId = `VIS-${nextNum}`;
    const isInside = checkInNow.checked;
    const today = getTodayISO();
    const timeStr = getCurrentTimeString();

    const newVisitor = {
      id: visitorId,
      name,
      phone,
      purpose,
      host,
      inside: isInside,
      registeredDate: today,
      registeredTime: timeStr
    };

    visitors.unshift(newVisitor);
    writeStorage(STORAGE_KEYS.VISITORS, visitors);

    if (isInside) {
      appendMovementLog({
        personId: visitorId,
        name,
        category: 'Visitor',
        gate: 'Main Gate',
        action: 'Entry',
        notes: `Purpose: ${purpose} (Meet: ${host})`
      });
    }

    form.reset();
    checkInNow.checked = true;
    refreshAllViews();
    showToast(`Registered visitor ${name} (${visitorId}).`, 'success');
  });

  document.getElementById('visitors-tbody').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-visitor-action]');
    if (!btn) return;
    const action = btn.dataset.visitorAction;
    const id = btn.dataset.id;
    const visitors = getVisitors();
    const visitor = visitors.find((v) => v.id === id);
    if (!visitor) return;

    if (action === 'toggle') {
      const nextAction = visitor.inside ? 'Exit' : 'Entry';
      recordPersonMovement({
        category: 'Visitor',
        personId: visitor.id,
        action: nextAction,
        gate: 'Main Gate',
        notes: `Visitor desk ${nextAction.toLowerCase()}`
      });
      refreshAllViews();
      showToast(`${visitor.name} marked as ${nextAction === 'Entry' ? 'Inside Campus' : 'Checked Out'}.`, 'success');
    } else if (action === 'delete') {
      openConfirmModal({
        title: 'Delete Visitor Record',
        message: `Remove visitor record for ${visitor.name} (${visitor.id})?`,
        confirmLabel: 'Delete Record',
        onConfirm: () => {
          const updated = getVisitors().filter((v) => v.id !== id);
          writeStorage(STORAGE_KEYS.VISITORS, updated);
          refreshAllViews();
          showToast(`Deleted visitor ${visitor.name}.`, 'default');
        }
      });
    }
  });
}

/* Entry & Exit Tracking Core Logic */
function appendMovementLog({ personId, name, category, gate, action, notes = '' }) {
  const session = getSession();
  const logs = getLogs();
  const newLog = {
    id: `LOG-${Date.now().toString().slice(-6)}`,
    date: getTodayISO(),
    time: getCurrentTimeString(),
    personId,
    name,
    category,
    gate,
    action,
    recordedBy: session ? session.role : 'Staff',
    notes
  };
  logs.unshift(newLog);
  writeStorage(STORAGE_KEYS.LOGS, logs);
  return newLog;
}

function recordPersonMovement({ category, personId, action, gate, notes = '' }) {
  const isEntry = action === 'Entry';
  let personName = '';

  if (category === 'Student') {
    const students = getStudents();
    const idx = students.findIndex((s) => s.id === personId);
    if (idx === -1) return null;
    students[idx].inside = isEntry;
    personName = students[idx].name;
    writeStorage(STORAGE_KEYS.STUDENTS, students);
  } else if (category === 'Staff') {
    const staffList = getStaff();
    const idx = staffList.findIndex((m) => m.id === personId);
    if (idx === -1) return null;
    staffList[idx].inside = isEntry;
    personName = staffList[idx].name;
    writeStorage(STORAGE_KEYS.STAFF, staffList);
  } else if (category === 'Visitor') {
    const visitors = getVisitors();
    const idx = visitors.findIndex((v) => v.id === personId);
    if (idx === -1) return null;
    visitors[idx].inside = isEntry;
    personName = visitors[idx].name;
    writeStorage(STORAGE_KEYS.VISITORS, visitors);
  }

  return appendMovementLog({
    personId,
    name: personName,
    category,
    gate,
    action,
    notes
  });
}

function populatePersonSelect(selectEl, category) {
  let list = [];
  if (category === 'Student') list = getStudents();
  else if (category === 'Staff') list = getStaff();
  else if (category === 'Visitor') list = getVisitors();

  if (list.length === 0) {
    selectEl.innerHTML = `<option value="">No ${category.toLowerCase()} records available</option>`;
    return [];
  }

  selectEl.innerHTML = list
    .map(
      (item) =>
        `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)} (${escapeHTML(item.id)}) · ${
          item.inside ? 'Inside' : 'Outside'
        }</option>`
    )
    .join('');

  return list;
}

function renderTracking() {
  const stats = calculateOccupancyStats();
  document.getElementById('tracking-occupancy-count').textContent = stats.totalInside;

  const categorySelect = document.getElementById('tracking-category');
  const personSelect = document.getElementById('tracking-person');
  const actionSelect = document.getElementById('tracking-action');

  const currentSelection = personSelect.value;
  const list = populatePersonSelect(personSelect, categorySelect.value);
  if (currentSelection && list.some((p) => p.id === currentSelection)) {
    personSelect.value = currentSelection;
  }

  const activePerson = list.find((p) => p.id === personSelect.value);
  if (activePerson) {
    actionSelect.value = activePerson.inside ? 'Exit' : 'Entry';
  }

  const query = document.getElementById('tracking-search-input').value.trim().toLowerCase();
  const actionFilter = document.getElementById('tracking-action-filter').value;
  const categoryFilter = document.getElementById('tracking-category-filter').value;

  const logs = getLogs().filter((log) => {
    const matchesQuery =
      !query ||
      log.name.toLowerCase().includes(query) ||
      log.personId.toLowerCase().includes(query) ||
      log.gate.toLowerCase().includes(query);
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    return matchesQuery && matchesAction && matchesCategory;
  });

  const tbody = document.getElementById('tracking-tbody');
  const emptyEl = document.getElementById('tracking-empty');

  if (logs.length === 0) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  tbody.innerHTML = logs
    .map(
      (log) => `
      <tr>
        <td class="tabular-nums">${escapeHTML(log.date)}</td>
        <td class="tabular-nums">${escapeHTML(log.time)}</td>
        <td>
          <div class="cell-primary">${escapeHTML(log.name)}</div>
          <div class="cell-sub mono-code">${escapeHTML(log.personId)}</div>
        </td>
        <td>${escapeHTML(log.category)}</td>
        <td>${escapeHTML(log.gate)}</td>
        <td>
          <span class="status-label ${log.action === 'Entry' ? 'status-entry' : 'status-exit'}">
            ${log.action === 'Entry' ? '&#8594; Entry' : '&#8592; Exit'}
          </span>
        </td>
      </tr>
    `
    )
    .join('');
}

function setupTrackingHandlers() {
  const categorySelect = document.getElementById('tracking-category');
  const personSelect = document.getElementById('tracking-person');
  const actionSelect = document.getElementById('tracking-action');
  const gateSelect = document.getElementById('tracking-gate');
  const notesInput = document.getElementById('tracking-notes');
  const errorBox = document.getElementById('tracking-form-error');
  const form = document.getElementById('tracking-form');

  categorySelect.addEventListener('change', () => {
    const list = populatePersonSelect(personSelect, categorySelect.value);
    if (list[0]) {
      actionSelect.value = list[0].inside ? 'Exit' : 'Entry';
    }
  });

  personSelect.addEventListener('change', () => {
    const list =
      categorySelect.value === 'Student'
        ? getStudents()
        : categorySelect.value === 'Staff'
          ? getStaff()
          : getVisitors();
    const person = list.find((p) => p.id === personSelect.value);
    if (person) {
      actionSelect.value = person.inside ? 'Exit' : 'Entry';
    }
  });

  document.getElementById('tracking-search-input').addEventListener('input', renderTracking);
  document.getElementById('tracking-action-filter').addEventListener('change', renderTracking);
  document.getElementById('tracking-category-filter').addEventListener('change', renderTracking);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.classList.add('hidden');

    const category = categorySelect.value;
    const personId = personSelect.value;
    const action = actionSelect.value;
    const gate = gateSelect.value;
    const notes = notesInput.value.trim();

    if (!personId) {
      errorBox.textContent = `Please add a ${category.toLowerCase()} record first before logging gate movement.`;
      errorBox.classList.remove('hidden');
      return;
    }

    const log = recordPersonMovement({ category, personId, action, gate, notes });
    if (!log) {
      errorBox.textContent = 'Selected record could not be found.';
      errorBox.classList.remove('hidden');
      return;
    }

    notesInput.value = '';
    refreshAllViews();
    showToast(`Recorded ${action} for ${log.name} at ${gate}.`, 'success');
  });

  function updateClock() {
    const el = document.getElementById('tracking-live-clock');
    if (el) {
      el.textContent = `${getTodayISO()} · ${getCurrentTimeString()}`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);
}

/* QR Code Demonstration (Deterministic Client-Side Matrix) */
function drawDemoQRMatrix(canvas, seedText) {
  const ctx = canvas.getContext('2d');
  const size = 21;
  const padding = 2;
  const totalModules = size + padding * 2;
  const cell = Math.floor(canvas.width / totalModules);
  const offset = Math.floor((canvas.width - cell * totalModules) / 2);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const matrix = Array.from({ length: size }, () => Array(size).fill(false));

  function setFinder(r0, c0) {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        matrix[r0 + r][c0 + c] = isBorder || isInner;
      }
    }
  }

  setFinder(0, 0);
  setFinder(0, size - 7);
  setFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      const isTiming = r === 6 || c === 6;
      if (inTopLeft || inTopRight || inBottomLeft || isTiming) continue;

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      matrix[r][c] = (hash >>> 0) % 2 === 0;
    }
  }

  ctx.fillStyle = '#0f294a';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) {
        ctx.fillRect(offset + (c + padding) * cell, offset + (r + padding) * cell, cell, cell);
      }
    }
  }
}

function renderQRSection() {
  const categorySelect = document.getElementById('qr-category-select');
  const personSelect = document.getElementById('qr-person-select');
  const category = categorySelect.value;
  const previousValue = personSelect.value;

  const list = populatePersonSelect(personSelect, category);
  if (previousValue && list.some((p) => p.id === previousValue)) {
    personSelect.value = previousValue;
  }

  const selected = list.find((p) => p.id === personSelect.value);
  const canvas = document.getElementById('qr-canvas');
  const badgeCategory = document.getElementById('qr-pass-category');
  const passName = document.getElementById('qr-pass-name');
  const passId = document.getElementById('qr-pass-id');
  const passMeta = document.getElementById('qr-pass-meta');
  const passStatus = document.getElementById('qr-pass-status');

  badgeCategory.textContent = category;

  if (!selected) {
    passName.textContent = 'No record available';
    passId.textContent = '--';
    passMeta.textContent = `Add a ${category.toLowerCase()} record to preview QR pass`;
    passStatus.textContent = '--';
    drawDemoQRMatrix(canvas, 'EMPTY-DEMO-PASS');
    return;
  }

  passName.textContent = selected.name;
  passId.textContent = selected.id;
  passMeta.textContent =
    category === 'Visitor'
      ? `${selected.purpose} · Meet: ${selected.host}`
      : `${selected.department} · ${selected.phone}`;
  passStatus.textContent = selected.inside ? 'Inside Campus' : 'Outside Campus';
  passStatus.className = selected.inside ? 'text-teal' : 'text-navy';

  drawDemoQRMatrix(canvas, `${category}:${selected.id}:${selected.name}`);
}

function setupQRHandlers() {
  const categorySelect = document.getElementById('qr-category-select');
  const personSelect = document.getElementById('qr-person-select');
  const gateSelect = document.getElementById('qr-gate-select');

  categorySelect.addEventListener('change', renderQRSection);
  personSelect.addEventListener('change', renderQRSection);

  function simulateScan(action) {
    const category = categorySelect.value;
    const personId = personSelect.value;
    const gate = gateSelect.value;

    if (!personId) {
      showToast('No registered person selected for QR demo scan.', 'error');
      return;
    }

    const log = recordPersonMovement({
      category,
      personId,
      action,
      gate,
      notes: 'Simulated QR pass scan (frontend demo)'
    });

    if (log) {
      refreshAllViews();
      showToast(`Simulated QR ${action} recorded for ${log.name} at ${gate}.`, 'success');
    }
  }

  document.getElementById('qr-sim-entry-btn').addEventListener('click', () => simulateScan('Entry'));
  document.getElementById('qr-sim-exit-btn').addEventListener('click', () => simulateScan('Exit'));
}

/* Reports Section */
function getFilteredReportLogs() {
  const dateFilter = document.getElementById('report-date-filter').value;
  const categoryFilter = document.getElementById('report-category-filter').value;
  const actionFilter = document.getElementById('report-action-filter').value;

  return getLogs().filter((log) => {
    const matchesDate = !dateFilter || log.date === dateFilter;
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    return matchesDate && matchesCategory && matchesAction;
  });
}

function renderReports() {
  const filteredLogs = getFilteredReportLogs();
  const entriesCount = filteredLogs.filter((l) => l.action === 'Entry').length;
  const exitsCount = filteredLogs.filter((l) => l.action === 'Exit').length;
  const stats = calculateOccupancyStats();

  document.getElementById('report-total-count').textContent = filteredLogs.length;
  document.getElementById('report-entries-count').textContent = entriesCount;
  document.getElementById('report-exits-count').textContent = exitsCount;
  document.getElementById('report-inside-count').textContent = stats.totalInside;

  const tbody = document.getElementById('reports-tbody');
  const emptyEl = document.getElementById('reports-empty');

  if (filteredLogs.length === 0) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  tbody.innerHTML = filteredLogs
    .map(
      (log) => `
      <tr>
        <td class="tabular-nums">${escapeHTML(log.date)}</td>
        <td class="tabular-nums">${escapeHTML(log.time)}</td>
        <td class="mono-code">${escapeHTML(log.personId)}</td>
        <td class="cell-primary">${escapeHTML(log.name)}</td>
        <td>${escapeHTML(log.category)}</td>
        <td>${escapeHTML(log.gate)}</td>
        <td>
          <span class="status-label ${log.action === 'Entry' ? 'status-entry' : 'status-exit'}">
            ${log.action === 'Entry' ? '&#8594; Entry' : '&#8592; Exit'}
          </span>
        </td>
        <td>${escapeHTML(log.recordedBy)}</td>
      </tr>
    `
    )
    .join('');
}

function setupReportHandlers() {
  const dateInput = document.getElementById('report-date-filter');
  dateInput.value = getTodayISO();

  dateInput.addEventListener('change', renderReports);
  document.getElementById('report-category-filter').addEventListener('change', renderReports);
  document.getElementById('report-action-filter').addEventListener('change', renderReports);

  document.getElementById('report-all-dates-btn').addEventListener('click', () => {
    dateInput.value = '';
    renderReports();
  });

  document.getElementById('export-csv-btn').addEventListener('click', () => {
    const rows = getFilteredReportLogs();
    if (rows.length === 0) {
      showToast('No report rows available to export.', 'error');
      return;
    }

    const headers = ['Log ID', 'Date', 'Time', 'Person ID', 'Name', 'Category', 'Gate', 'Action', 'Recorded By', 'Notes'];
    const csvLines = [
      headers.join(','),
      ...rows.map((r) =>
        [r.id, r.date, r.time, r.personId, r.name, r.category, r.gate, r.action, r.recordedBy, r.notes || '']
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(',')
      )
    ];

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `campus-entry-report-${dateInput.value || 'all-dates'}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Report exported as CSV.', 'success');
  });

  document.getElementById('reset-demo-btn').addEventListener('click', () => {
    openConfirmModal({
      title: 'Reset Demo Data',
      message: 'Restore all sample students, staff, visitors, and entry/exit logs back to the initial demonstration state?',
      confirmLabel: 'Reset Data',
      onConfirm: () => {
        const seed = createSeedData();
        writeStorage(STORAGE_KEYS.STUDENTS, seed.students);
        writeStorage(STORAGE_KEYS.STAFF, seed.staff);
        writeStorage(STORAGE_KEYS.VISITORS, seed.visitors);
        writeStorage(STORAGE_KEYS.LOGS, seed.logs);
        dateInput.value = getTodayISO();
        refreshAllViews();
        showToast('Demo records restored.', 'success');
      }
    });
  });
}

function setupModalHandlers() {
  document.getElementById('confirm-close-btn').addEventListener('click', closeConfirmModal);
  document.getElementById('confirm-cancel-btn').addEventListener('click', closeConfirmModal);
  document.getElementById('confirm-accept-btn').addEventListener('click', () => {
    if (typeof pendingConfirmHandler === 'function') {
      pendingConfirmHandler();
    }
    closeConfirmModal();
  });

  document.getElementById('details-close-btn').addEventListener('click', closeDetailsModal);
  document.getElementById('details-done-btn').addEventListener('click', closeDetailsModal);
}

function refreshAllViews() {
  renderDashboard();
  renderStudents();
  renderStaff();
  renderVisitors();
  renderTracking();
  renderQRSection();
  renderReports();
}

function initApp() {
  initializeStorage();
  setupModalHandlers();
  setupLoginHandlers();
  setupNavigation();
  setupStudentHandlers();
  setupStaffHandlers();
  setupVisitorHandlers();
  setupTrackingHandlers();
  setupQRHandlers();
  setupReportHandlers();
  updateAuthUI();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
