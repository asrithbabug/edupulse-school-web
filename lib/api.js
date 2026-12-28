// Stable compatibility gateway. Feature implementations live in lib/api/.
export { ApiError } from './api/client';
import { authApi } from './api/auth';
import { fileApi } from './api/files';
import { schoolApi } from './api/school';

export const api = { ...authApi, ...schoolApi, ...fileApi };
export default api;
