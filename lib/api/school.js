import { data, list, query, request } from './client';

const digits = (value) => String(value ?? '').replace(/\D/g, '');
const lastTen = (value) => digits(value).slice(-10);
const yesNo = (value) => value === true || value === false ? value : typeof value === 'string' && value ? ['yes', 'true', '1'].includes(value.toLowerCase()) : undefined;
const mapStudent = (student) => ({ ...student, roll_no: student.admission_no, phone: student.contact?.phone ?? null, email: student.contact?.email ?? null });

function toAdmission(form) {
  const { pin, identification_marks: marks, vaccinated, qualified_for_promotion: qualified, ...rest } = form;
  const [mark1, mark2] = String(marks || '').split(';').map((part) => part.trim()).filter(Boolean);
  return { ...rest, aadhaar: digits(rest.aadhaar), parent_aadhaar: digits(rest.parent_aadhaar), parent_mobile: lastTen(rest.parent_mobile), pin_code: pin || undefined, identification_mark_1: mark1, identification_mark_2: mark2, vaccinated: yesNo(vaccinated), qualified_for_promotion: yesNo(qualified) };
}

function toStaff(form) {
  const payload = { ...form };
  if (payload.experience !== undefined && payload.experience !== null && payload.experience !== '') payload.experience = String(payload.experience);
  if (payload.aadhaar) payload.aadhaar = digits(payload.aadhaar);
  if (!payload.email) delete payload.email;
  delete payload.employee_id;
  return payload;
}

export const schoolApi = {
  getAdminDashboard: async () => { const result = await data('/dashboard'); return { ...result, total_teachers: result.total_staff }; },
  getSchoolProfile: () => data('/settings'),
  updateSchoolProfile: (profile) => { const allowed = ['name', 'address', 'city', 'state', 'phone', 'email', 'logo_url', 'settings']; const body = Object.fromEntries(Object.entries(profile || {}).filter(([key]) => allowed.includes(key))); if (!body.logo_url) delete body.logo_url; return data('/settings', { method: 'PATCH', body }); },
  getStudents: (params = {}) => list(`/students${query({ per_page: 500, ...params })}`, mapStudent),
  getStudent: async (id) => mapStudent(await data(`/students/${encodeURIComponent(id)}`)),
  createStudent: (form) => data('/students', { method: 'POST', body: toAdmission(form) }),
  updateStudent: (id, form) => data(`/students/${encodeURIComponent(id)}`, { method: 'PATCH', body: { name: form.name, class: form.class, section: form.section, parent_name: form.parent_name, parent_mobile: form.phone ? lastTen(form.phone) : undefined, parent_email: form.email || null } }),
  deleteStudent: (id) => request(`/students/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  getStudentAttendance: (id) => data(`/students/${encodeURIComponent(id)}/attendance`),
  getStudentMarks: (id) => data(`/students/${encodeURIComponent(id)}/marks`),
  getStudentFees: (id) => data(`/students/${encodeURIComponent(id)}/fees`),
  getClassOptions: async () => { const { data: students } = await schoolApi.getStudents(); return [...new Set(students.map((student) => student.class).filter(Boolean))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })); },
  getTeachers: () => list(`/staff${query({ per_page: 500 })}`),
  createTeacher: (form) => data('/staff', { method: 'POST', body: toStaff(form) }),
  updateTeacher: (id, form) => data(`/staff/${encodeURIComponent(id)}`, { method: 'PATCH', body: toStaff(form) }),
  deleteTeacher: (id) => request(`/staff/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  getAttendance: (params = '') => list(`/attendance?per_page=500${params ? `&${params}` : ''}`),
  getFees: () => list('/fees/summary', (row) => ({ ...row, total_fee: row.total })),
  getFeeStructure: () => data('/fee-structures'),
  assignFee: ({ student_id: studentId, class: className, fee_type, amount, due_date, description }) => data('/fees', { method: 'POST', body: { ...(studentId ? { student_ids: [String(studentId).trim().toUpperCase()] } : { class: className }), fee_type, amount: Number(amount), due_date, description: description || undefined } }),
  getUnpaidFees: async (studentId) => { const { data: fees } = await list(`/fees${query({ student_id: studentId, per_page: 100 })}`); return fees.filter((fee) => fee.status !== 'paid'); },
  recordPayment: ({ fee_id, paid_date, receipt_no, payment_mode }) => data('/payments', { method: 'POST', body: { fee_id, paid_date, receipt_no: receipt_no || undefined, payment_mode } }),
  getAnnouncements: async () => { const { data: rows } = await list(`/announcements${query({ per_page: 50 })}`); return rows.map((item) => ({ ...item, posted_by_name: item.posted_by?.name ?? null })); },
  createAnnouncement: (payload) => data('/announcements', { method: 'POST', body: payload }),
  getPermissionModules: () => data('/staff-permissions/modules'),
  getAllPermissions: () => data('/staff-permissions'),
  updateTeacherPermissions: (id, permissions) => request(`/staff/${encodeURIComponent(id)}/permissions`, { method: 'PUT', body: { permissions } }),
  getSubjects: () => data('/subjects'),
  createSubject: (form) => data('/subjects', { method: 'POST', body: form }),
  updateSubject: (id, form) => data(`/subjects/${id}`, { method: 'PATCH', body: form }),
  deleteSubject: (id) => request(`/subjects/${id}`, { method: 'DELETE' }),
  getTimetable: (className) => data(`/timetable${query({ class: className })}`),
  saveTimetableSlot: (slot) => data('/timetable', { method: 'POST', body: slot }),
  deleteTimetableSlot: (id) => request(`/timetable/${id}`, { method: 'DELETE' }),
  getExamTypes: () => data('/exam-types'),
  createExamType: (form) => data('/exam-types', { method: 'POST', body: form }),
  getAcademicCalendar: (month, year) => data(`/calendar${query({ month, year })}`),
  createCalendarEvent: (form) => data('/calendar', { method: 'POST', body: form }),
  deleteCalendarEvent: (id) => request(`/calendar/${id}`, { method: 'DELETE' }),
  getSupportTickets: () => list(`/support-tickets${query({ per_page: 100 })}`),
  createSupportTicket: (form) => data('/support-tickets', { method: 'POST', body: form }),
};
