// src/components/tables/ProjectTable.tsx
import React, { useState } from 'react';
import { Table, Button, Space } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { IProject } from '../../interfaces/project.interface';
import { useDispatch } from 'react-redux';
import { deleteProject } from '../../redux/projectSlice';
import { deleteProjectApi } from '../../apis/api';
import DeleteConfirmModal from '../modals/DeleteConfirmModal';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import '../../styles/input.css'

interface ProjectTableProps {
  projects: IProject[];
  onEdit?: (project: IProject) => void;
  pagination?: TablePaginationConfig;
}

const ProjectTable: React.FC<ProjectTableProps> = ({ projects, onEdit, pagination }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const showDeleteModal = (id: string) => {
    if (!id) {
      toast.error('ID dự án không hợp lệ!');
      return;
    }
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedId) return;
    try {
      await deleteProjectApi(selectedId);
      dispatch(deleteProject(selectedId));
      toast.success('Dự án đã được xóa!');
    } catch (error) {
      console.error('Lỗi khi xóa dự án:', error);
      toast.error('Không thể xóa dự án!');
    } finally {
      setIsModalOpen(false);
      setSelectedId(null);
    }
  };

  const handleEdit = (record: IProject) => {
    onEdit?.(record);
  };

  const handleDetail = (record: IProject) => {
    if (!record.id) {
      console.error('Project ID is undefined or invalid:', record);
      toast.error('Không thể truy cập chi tiết. ID dự án không hợp lệ!');
      return;
    }
    navigate(`/project-detail/${record.id}`);
  };

  const columns: ColumnsType<IProject> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      align: 'center',
      width: 100,
      render: (_text, _record, index) =>
        index + 1 + (pagination?.current ? (pagination.current - 1) * (pagination.pageSize || 10) : 0),
    },
    {
      title: 'Tên Dự Án',
      dataIndex: 'name',
      key: 'name',
      align: 'left',
      render: (text) => <span style={{ fontWeight: 500, color: '#000' }}>{text}</span>,
    },
    {
      title: 'Hành Động',
      key: 'action',
      align: 'center',
      width: 300,
      render: (_text, record: IProject) => (
        <Space size="middle">
          <Button
            type="primary"
            onClick={() => handleEdit(record)}
            style={{
              backgroundColor: '#FFC107',
              borderColor: '#FFC107',
              color: '#000',
              fontWeight: 500,
            }}
          >
            Sửa
          </Button>
          <Button
            danger
            onClick={() => showDeleteModal(record.id)}
            style={{
              backgroundColor: '#F44336',
              borderColor: '#F44336',
              color: 'white',
              fontWeight: 500,
            }}
          >
            Xóa
          </Button>
          <Button
            type="primary"
            onClick={() => handleDetail(record)}
            style={{
              backgroundColor: '#2196F3',
              borderColor: '#2196F3',
              fontWeight: 500,
            }}
          >
            Chi tiết
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
      />

      <Table
      className="project-table"
        columns={columns}
        dataSource={projects.map((project) => ({
          ...project,
          key: project.id,
        }))}
        rowKey="id"
        pagination={pagination}
        bordered
        style={{overflow: 'hidden', marginBottom: '40px', borderRadius: '0px'}}
      />

      

      <DeleteConfirmModal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />

      
    </>
  );
};

export default ProjectTable;
