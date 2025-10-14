import type { IProject } from '../interfaces/project.interface';
import type { ITask } from '../interfaces/task.interface';

// Hàm hỗ trợ để lấy message từ error
const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error) || 'Lỗi không xác định';
};

// ================== PROJECT API ==================

// Tạo dự án mới
export const createProject = async (projectData: Omit<IProject, 'id'>): Promise<IProject> => {
  try {
    const response = await fetch('http://localhost:5000/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!response.ok) throw new Error(`Không thể tạo dự án: ${response.statusText}`);
    const data = await response.json();
    if (!data.id) throw new Error('Dữ liệu dự án trả về không chứa ID');
    return data;
  } catch (error) {
    console.error('Lỗi khi tạo dự án:', error);
    throw new Error(`Không thể tạo dự án: ${getErrorMessage(error)}`);
  }
};

// Cập nhật dự án
export const updateProjectApi = async (id: string, projectData: Partial<IProject>): Promise<IProject> => {
  if (!id) throw new Error('ID dự án không hợp lệ');
  try {
    const response = await fetch(`http://localhost:5000/projects/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
    if (!response.ok) throw new Error(`Không thể cập nhật dự án: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error('Lỗi khi cập nhật dự án:', error);
    throw new Error(`Không thể cập nhật dự án: ${getErrorMessage(error)}`);
  }
};

// Xóa dự án
export const deleteProjectApi = async (id: string): Promise<void> => {
  if (!id) throw new Error('ID dự án không hợp lệ');
  try {
    const response = await fetch(`http://localhost:5000/projects/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error(`Không thể xóa dự án: ${response.statusText}`);
  } catch (error) {
    console.error('Lỗi khi xóa dự án:', error);
    throw new Error(`Không thể xóa dự án: ${getErrorMessage(error)}`);
  }
};

// Lấy danh sách dự án
export const fetchProjects = async (userId?: string): Promise<IProject[]> => {
  try {
    let url = 'http://localhost:5000/projects';
    if (userId) {
      url += `?_embed=members&members.userId=${userId}`;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Không thể tải danh sách dự án: ${response.statusText}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Dữ liệu trả về không phải mảng');
    return data;
  } catch (error) {
    console.error('Lỗi khi tải danh sách dự án:', error);
    throw new Error(`Không thể tải danh sách dự án: ${getErrorMessage(error)}`);
  }
};

// Lấy thông tin một dự án
export const fetchProject = async (id: string): Promise<IProject> => {
  if (!id) throw new Error('ID dự án không hợp lệ');
  try {
    const response = await fetch(`http://localhost:5000/projects/${id}?_embed=members`);
    if (!response.ok) throw new Error(`Không thể tải dự án: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error('Lỗi khi tải dự án:', error);
    throw new Error(`Không thể tải dự án: ${getErrorMessage(error)}`);
  }
};

// ================== TASK API ==================

// Tạo nhiệm vụ mới
export const createTask = async (taskData: Omit<ITask, 'id'>): Promise<ITask> => {
  try {
    const response = await fetch('http://localhost:5000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) throw new Error(`Không thể tạo nhiệm vụ: ${response.statusText}`);
    const data = await response.json();
    if (!data.id) throw new Error('Dữ liệu nhiệm vụ trả về không chứa ID');
    return data;
  } catch (error) {
    console.error('Lỗi khi tạo nhiệm vụ:', error);
    throw new Error(`Không thể tạo nhiệm vụ: ${getErrorMessage(error)}`);
  }
};

// ✅ Cập nhật nhiệm vụ (sửa task)
export const updateTask = async (id: string, taskData: Partial<ITask>): Promise<ITask> => {
  if (!id) throw new Error('ID nhiệm vụ không hợp lệ');
  try {
    const response = await fetch(`http://localhost:5000/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) throw new Error(`Không thể cập nhật nhiệm vụ: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error('Lỗi khi cập nhật nhiệm vụ:', error);
    throw new Error(`Không thể cập nhật nhiệm vụ: ${getErrorMessage(error)}`);
  }
};

// ✅ Xóa nhiệm vụ
export const deleteTaskApi = async (id: string): Promise<void> => {
  if (!id) throw new Error('ID nhiệm vụ không hợp lệ');
  try {
    const response = await fetch(`http://localhost:5000/tasks/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error(`Không thể xóa nhiệm vụ: ${response.statusText}`);
  } catch (error) {
    console.error('Lỗi khi xóa nhiệm vụ:', error);
    throw new Error(`Không thể xóa nhiệm vụ: ${getErrorMessage(error)}`);
  }
};

// Lấy danh sách nhiệm vụ, có thể lọc theo projectId
export const fetchTasks = async (projectId?: string): Promise<ITask[]> => {
  try {
    let url = 'http://localhost:5000/tasks';
    if (projectId) {
      url += `?projectId=${projectId}`;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Không thể tải danh sách nhiệm vụ: ${response.statusText}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Dữ liệu trả về không phải mảng');
    return data;
  } catch (error) {
    console.error('Lỗi khi tải danh sách nhiệm vụ:', error);
    throw new Error(`Không thể tải danh sách nhiệm vụ: ${getErrorMessage(error)}`);
  }
};

// ================== USER API ==================

export const fetchUser = async (id: string): Promise<any> => {
  if (!id) throw new Error('ID người dùng không hợp lệ');
  try {
    const response = await fetch(`http://localhost:5000/users/${id}`);
    if (!response.ok) throw new Error(`Không thể tải thông tin người dùng: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error('Lỗi khi tải thông tin người dùng:', error);
    throw new Error(`Không thể tải thông tin người dùng: ${getErrorMessage(error)}`);
  }
};
