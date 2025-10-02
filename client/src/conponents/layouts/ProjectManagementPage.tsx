// src/pages/ProjectManagementPage.tsx
import React, { useEffect } from 'react';
import { Button } from 'antd';
import ProjectManagementLayout from '../../conponents/layouts/ProjectManagementLayout';
import TaskTable from '../../conponents/tables/TaskTable';
import TaskModal from '../../conponents/modals/TaskModal'
import { useDispatch } from 'react-redux';
import { setTasks } from '../../redux/taskSlice';
import { fetchTasks } from '../../apis/api';

const ProjectManagementPage: React.FC = () => {
  const [modalVisible, setModalVisible] = React.useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await fetchTasks();
        dispatch(setTasks(data));
      } catch (error) {
        console.error('Lỗi khi tải danh sách nhiệm vụ:', error);
      }
    };
    loadTasks();
  }, [dispatch]);

  return (
    <ProjectManagementLayout>
      <div className="mb-4">
        <Button type="primary" onClick={() => setModalVisible(true)}>Thêm Nhiệm Vụ</Button>
      </div>
      <TaskTable /> 
      <TaskModal visible={modalVisible} onCancel={() => setModalVisible(false)} />
    </ProjectManagementLayout>
  );
};

export default ProjectManagementPage;