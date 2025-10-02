// src/components/modals/TaskModal.tsx
import React from 'react';
import { Modal, Form, Input, Select, DatePicker, Button, message } from 'antd';
import type { Dayjs } from 'dayjs'; // Sử dụng Dayjs thay vì Moment
import type { ITask } from '../../interfaces/task.interface';
import { createTask } from '../../apis/api';
import { useDispatch } from 'react-redux';
import { addTask } from '../../redux/taskSlice';
const { Option } = Select;

// Định nghĩa interface cho giá trị form
interface TaskFormValues {
  taskName: string;
  status: 'To Do' | 'Đang Tiến Hành' | 'Hoàn Thành';
  startDate: Dayjs;
  dueDate: Dayjs;
  progress: 'Đúng tiến độ' | 'Có rủi ro' | 'Trễ hạn';
  assignee: string;
  priority: 'Thấp' | 'Trung bình' | 'Cao';
}

interface TaskModalProps {
  visible: boolean;
  onCancel: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ visible, onCancel }) => {
  const [form] = Form.useForm<TaskFormValues>();
  const dispatch = useDispatch();

  const onFinish = async (values: TaskFormValues) => {
    const task: ITask = {
      id: Date.now().toString(),
      name: values.taskName,
      status: values.status,
      startDate: values.startDate.format('DD/MM/YYYY'),
      dueDate: values.dueDate.format('DD/MM/YYYY'),
      progress: values.progress,
      assignee: values.assignee,
      priority: values.priority,
    };
    try {
      const newTask = await createTask(task);
      dispatch(addTask(newTask));
      message.success('Thêm nhiệm vụ thành công!');
      onCancel();
      form.resetFields();
    } catch {
      message.error('Thêm nhiệm vụ thất bại!');
    }
  };

  return (
    <Modal
      title="Thêm Nhiệm Vụ"
      visible={visible}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>Hủy</Button>,
        <Button key="submit" type="primary" onClick={() => form.submit()}>Lưu</Button>,
      ]}
    >
      <Form form={form} name="taskForm" onFinish={onFinish} layout="vertical">
        <Form.Item
          label="Tên Nhiệm Vụ"
          name="taskName"
          rules={[{ required: true, message: 'Tên nhiệm vụ là bắt buộc!' }]}
        >
          <Input placeholder="Nhập tên nhiệm vụ" />
        </Form.Item>
        <Form.Item
          label="Trạng Thái"
          name="status"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
        >
          <Select placeholder="Chọn trạng thái">
            <Option value="To Do">To Do</Option>
            <Option value="Đang Tiến Hành">Đang Tiến Hành</Option>
            <Option value="Hoàn Thành">Hoàn Thành</Option>
          </Select>
        </Form.Item>
        <Form.Item
          label="Ngày Bắt Đầu"
          name="startDate"
          rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          label="Hạn Chót"
          name="dueDate"
          rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          label="Tiến Độ"
          name="progress"
          rules={[{ required: true, message: 'Vui lòng chọn tiến độ!' }]}
        >
          <Select placeholder="Chọn tiến độ">
            <Option value="Đúng tiến độ">Đúng tiến độ</Option>
            <Option value="Có rủi ro">Có rủi ro</Option>
            <Option value="Trễ hạn">Trễ hạn</Option>
          </Select>
        </Form.Item>
        <Form.Item
          label="Người Phụ Trách"
          name="assignee"
          rules={[{ required: true, message: 'Vui lòng chọn người phụ trách!' }]}
        >
          <Select placeholder="Chọn người phụ trách">
            <Option value="AN">AN</Option>
            <Option value="BA">BA</Option>
            <Option value="DU">DU</Option>
          </Select>
        </Form.Item>
        <Form.Item
          label="Ưu tiên"
          name="priority"
          rules={[{ required: true, message: 'Vui lòng chọn ưu tiên!' }]}
        >
          <Select placeholder="Chọn mức ưu tiên">
            <Option value="Thấp">Thấp</Option>
            <Option value="Trung bình">Trung bình</Option>
            <Option value="Cao">Cao</Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskModal;