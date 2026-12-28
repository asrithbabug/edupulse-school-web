// Student API operations. The existing gateway remains the source of truth.
import api from '../api';

export const studentApi = {
  list: (params) => api.getStudents(params),
  get: (id) => api.getStudent(id),
  create: (form) => api.createStudent(form),
  update: (id, form) => api.updateStudent(id, form),
  remove: (id) => api.deleteStudent(id),
  attendance: (id) => api.getStudentAttendance(id),
  marks: (id) => api.getStudentMarks(id),
  fees: (id) => api.getStudentFees(id),
};
