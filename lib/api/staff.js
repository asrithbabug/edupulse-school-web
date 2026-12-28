// Staff API operations. The existing gateway remains the source of truth.
import api from '../api';

export const staffApi = {
  list: () => api.getTeachers(),
  create: (form) => api.createTeacher(form),
  update: (id, form) => api.updateTeacher(id, form),
  remove: (id) => api.deleteTeacher(id),
  permissions: () => api.getAllPermissions(),
  updatePermissions: (id, permissions) => api.updateTeacherPermissions(id, permissions),
};
