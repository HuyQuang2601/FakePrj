// src/interfaces/task.interface.ts
export interface ITask {
  id: string;
  name: string;
  status: 'To Do' | 'Đang Tiến Hành' | 'Hoàn Thành' | 'Trễ Hạn';
  startDate: string; // Định dạng: 'DD/MM/YYYY'
  dueDate: string;   // Định dạng: 'DD/MM/YYYY'
  progress: 'Đúng tiến độ' | 'Có rủi ro' | 'Trễ hạn'; // Thay đổi thành trạng thái
  assignee?: string; // ID hoặc tên người phụ trách
  priority: 'Thấp' | 'Trung bình' | 'Cao'; // Thêm trường ưu tiên
  projectId: string; // ID của dự án liên quan
}