import React, { useEffect } from "react";
import { Modal, Form, Input, Select, DatePicker, Button } from "antd";
import dayjs from "dayjs";
import type { ITask } from "../../interfaces/task.interface";
import { createTask, updateTask } from "../../apis/api";
import { useDispatch, useSelector } from "react-redux";
import { addTask, updateTaskState } from "../../redux/taskSlice";
import { toast } from "react-toastify";
import type { RootState } from "../../redux/store";

const { Option } = Select;

interface TaskModalProps {
  open: boolean;
  onCancel: () => void;
  projectId?: string;
  editingTask?: ITask | null;
}

const defaultMembers = [
  { userId: "1", fullName: "An Nguyễn" },
  { userId: "2", fullName: "Bách Nguyễn" },
  { userId: "3", fullName: "Quý Ngọ" },
];

const TaskModal: React.FC<TaskModalProps> = ({
  open,
  onCancel,
  projectId,
  editingTask,
}) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.tasks.tasks || []);

  useEffect(() => {
    if (editingTask) {
      form.setFieldsValue({
        taskName: editingTask.name,
        status: editingTask.status,
        startDate: dayjs(editingTask.startDate, "DD/MM/YYYY"),
        dueDate: dayjs(editingTask.dueDate, "DD/MM/YYYY"),
        priority: editingTask.priority,
        progress: editingTask.progress,
        assignee: editingTask.assignee,
      });
    } else {
      form.resetFields();
    }
  }, [editingTask, form]);

  const onFinish = async (values: any) => {
    const taskData = {
      name: values.taskName.trim(),
      status: values.status,
      startDate: values.startDate.format("DD/MM/YYYY"),
      dueDate: values.dueDate.format("DD/MM/YYYY"),
      priority: values.priority,
      progress: values.progress,
      assignee: values.assignee,
      projectId: projectId || "",
    };

    try {
      if (editingTask) {
        const updated = await updateTask(editingTask.id, taskData);
        dispatch(updateTaskState(updated));
        toast.success("Cập nhật nhiệm vụ thành công!");
      } else {
        const newTask = await createTask(taskData);
        dispatch(addTask(newTask));
        toast.success("Thêm nhiệm vụ thành công!");
      }
      onCancel();
      form.resetFields();
    } catch (error: any) {
      toast.error(`Lỗi: ${error.message || "Không xác định"}`);
    }
  };

  return (
    <Modal
        title={editingTask ? "Sửa Nhiệm Vụ" : "Thêm Nhiệm Vụ"}
      open={open}
      onCancel={onCancel}
      footer={null}
      destroyOnClose
    >
      <Form form={form} onFinish={onFinish} layout="vertical">
        {/* ✅ Tên nhiệm vụ */}
        <Form.Item
          label="Tên Nhiệm Vụ"
          name="taskName"
          rules={[
            { required: true, message: "Vui lòng nhập tên nhiệm vụ!" },
            {
              min: 5,
              message: "Tên nhiệm vụ phải có ít nhất 5 ký tự!",
            },
            {
              max: 50,
              message: "Tên nhiệm vụ không được vượt quá 50 ký tự!",
            },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();
                const duplicate = tasks.some(
                  (t) =>
                    t.name.toLowerCase() === value.trim().toLowerCase() &&
                    (!editingTask || t.id !== editingTask.id)
                );
                if (duplicate) {
                  return Promise.reject(
                    new Error("Tên nhiệm vụ đã tồn tại, vui lòng chọn tên khác!")
                  );
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input placeholder="Nhập tên nhiệm vụ" />
        </Form.Item>

        {/* ✅ Người phụ trách */}
        <Form.Item
          label="Người phụ trách"
          name="assignee"
          rules={[{ required: true, message: "Vui lòng chọn người phụ trách!" }]}
        >
          <Select placeholder="Chọn người phụ trách">
            {defaultMembers.map((m) => (
              <Option key={m.userId} value={m.userId}>
                {m.fullName}
              </Option>
            ))}
          </Select>
        </Form.Item>

        {/* ✅ Trạng thái */}
        <Form.Item
          label="Trạng thái"
          name="status"
          rules={[{ required: true, message: "Vui lòng chọn trạng thái!" }]}
        >
          <Select>
            <Option value="To Do">To Do</Option>
            <Option value="Đang Tiến Hành">Đang Tiến Hành</Option>
            <Option value="Hoàn Thành">Hoàn Thành</Option>
          </Select>
        </Form.Item>

        {/* ✅ Ngày bắt đầu */}
        <Form.Item
          label="Ngày bắt đầu"
          name="startDate"
          rules={[
            { required: true, message: "Vui lòng chọn ngày bắt đầu!" },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();
                if (value.isBefore(dayjs(), "day")) {
                  return Promise.reject(
                    new Error("Ngày bắt đầu phải lớn hơn ngày hiện tại!")
                  );
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <DatePicker style={{ width: "100%" }} format="MM/DD/YYYY" />
        </Form.Item>

        {/* ✅ Hạn chót */}
        <Form.Item
          label="Hạn chót"
          name="dueDate"
          dependencies={["startDate"]}
          rules={[
            { required: true, message: "Vui lòng chọn hạn chót!" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                const start = getFieldValue("startDate");
                if (!value || !start) return Promise.resolve();
                if (value.isBefore(start, "day")) {
                  return Promise.reject(
                    new Error("Hạn chót phải lớn hơn ngày bắt đầu!")
                  );
                }
                return Promise.resolve();
              },
            }),
          ]}
        >
          <DatePicker style={{ width: "100%" }} format="MM/DD/YYYY" />
        </Form.Item>

        {/* ✅ Độ ưu tiên */}
        <Form.Item
          label="Độ ưu tiên"
          name="priority"
          rules={[{ required: true, message: "Vui lòng chọn độ ưu tiên!" }]}
        >
          <Select>
            <Option value="Thấp">Thấp</Option>
            <Option value="Trung bình">Trung bình</Option>
            <Option value="Cao">Cao</Option>
          </Select>
        </Form.Item>

        {/* ✅ Tiến độ */}
        <Form.Item
          label="Tiến độ"
          name="progress"
          rules={[{ required: true, message: "Vui lòng chọn tiến độ!" }]}
        >
          <Select>
            <Option value="Đúng tiến độ">Đúng tiến độ</Option>
            <Option value="Có rủi ro">Có rủi ro</Option>
            <Option value="Trễ hạn">Trễ hạn</Option>
          </Select>
        </Form.Item>

        {/* ✅ Nút lưu */}
        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
            {editingTask ? "Cập Nhật Nhiệm Vụ" : "Thêm Nhiệm Vụ"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskModal;
