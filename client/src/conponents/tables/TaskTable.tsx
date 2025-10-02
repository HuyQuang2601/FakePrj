// src/components/tables/TaskTable.tsx
import React, { useEffect } from 'react';
import { Table, Tag, Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ITask } from '../../interfaces/task.interface';
import { useDispatch, useSelector } from 'react-redux';
import { setTasks } from '../../redux/taskSlice';
import { fetchTasks } from '../../apis/api'; 

interface RootState {
  tasks: {
    tasks: ITask[];
  };
}

const TaskTable: React.FC = () => {
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);

  useEffect(() => {
    const loadTasks = async () => {
      const data = await fetchTasks();
      dispatch(setTasks(data));
    };
    loadTasks();
  }, [dispatch]);

  const columns: ColumnsType<ITask> = [
    { title: 'Tên Nhiệm Vụ', dataIndex: 'name', key: 'name' },
    {
      title: 'Trạng Thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'blue';
        if (status === 'Hoàn Thành') color = 'green';
        if (status === 'Trễ Hạn') color = 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    { title: 'Ngày Bắt Đầu', dataIndex: 'startDate', key: 'startDate' },
    { title: 'Hạn Chót', dataIndex: 'dueDate', key: 'dueDate' },
    {
      title: 'Tiến Độ',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress) => {
        let color = 'green';
        if (progress === 'Có rủi ro') color = 'yellow';
        if (progress === 'Trễ hạn') color = 'red';
        return <Tag color={color}>{progress}</Tag>;
      },
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => {
        let color = 'green';
        if (priority === 'Trung bình') color = 'yellow';
        if (priority === 'Cao') color = 'red';
        return <Tag color={color}>{priority}</Tag>;
      },
    },
    {
      title: 'Hành Động',
      key: 'action',
      render: () => (
        <div>
          <Button type="link" size="small">Sửa</Button>
          <Button type="link" size="small" danger>Xóa</Button>
        </div>
      ),
    },
  ];

  return <Table columns={columns} dataSource={tasks} rowKey="id" pagination={{ pageSize: 5 }} />;
};

export default TaskTable;