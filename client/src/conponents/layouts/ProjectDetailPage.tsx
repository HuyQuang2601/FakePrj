// src/components/pages/ProjectDetailPage.tsx
import React, { useEffect, useState } from 'react';
import { Card, Avatar, Button, message, Input, Select } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import type { RootState } from '../../redux/store';
import { setTasks } from '../../redux/taskSlice';
import { fetchProject, fetchTasks, fetchUser } from '../../apis/api';
import ProjectManagementLayout from '../layouts/ProjectManagementLayout';
import TaskTable from '../tables/TaskTable';
import TaskModal from '../modals/TaskModal';
import type { IProject } from '../../interfaces/project.interface';
import type { ITask } from '../../interfaces/task.interface';

interface Member {
  initials: string;
  fullName: string;
  role: string;
}

const getInitials = (fullName: string): string => {
  return fullName
    .split(' ')
    .map((n) => n[0]?.toUpperCase() || '')
    .join('')
    .slice(0, 2); // Lấy tối đa 2 ký tự đầu
};

const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [modalVisible, setModalVisible] = useState(false);
  const [project, setProject] = useState<IProject | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const tasks = useSelector((state: RootState) => state.tasks.tasks) || [];
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);

  useEffect(() => {
    if (!currentUser) {
      message.warning('Vui lòng đăng nhập để truy cập trang này!');
      navigate('/login');
      return;
    }

    if (!projectId) {
      setError('ID dự án không hợp lệ');
      setLoading(false);
      message.error('Không tìm thấy ID dự án!');
      return;
    }

    const loadProject = async () => {
      try {
        setLoading(true);
        setError(null);
        const proj = await fetchProject(projectId);
        if (!proj) {
          throw new Error('Dữ liệu dự án không hợp lệ');
        }
        setProject(proj);

        // Lấy thông tin thành viên
        const membersWithInfo = await Promise.all(
          (proj.members || []).map(async (m: { userId: string; role: string }) => {
            try {
              const user = await fetchUser(m.userId);
              return {
                initials: getInitials(user.fullName || 'Unknown'),
                fullName: user.fullName || 'Unknown',
                role: m.role || 'Member',
              };
            } catch (userError) {
              console.error(`Lỗi khi lấy thông tin user ${m.userId}:`, userError);
              return {
                initials: '??',
                fullName: 'Unknown',
                role: m.role || 'Member',
              };
            }
          })
        );
        setMembers(membersWithInfo);
      } catch (error) {
        console.error('Lỗi khi tải dự án:', error);
        setError(`Không thể tải thông tin dự án: ${getErrorMessage(error)}`);
        message.error(`Không thể tải thông tin dự án: ${getErrorMessage(error)}`);
      } finally {
        setLoading(false);
      }
    };

    const loadTasks = async () => {
      try {
        const data: ITask[] = await fetchTasks(projectId);
        dispatch(setTasks(data));
      } catch (error) {
        console.error('Lỗi khi tải danh sách nhiệm vụ:', error);
        message.error(`Không thể tải danh sách nhiệm vụ: ${getErrorMessage(error)}`);
      }
    };

    loadProject();
    loadTasks();
  }, [projectId, dispatch, currentUser, navigate]);

  // Hàm hỗ trợ để lấy message lỗi
  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
      return error.message;
    }
    return String(error) || 'Lỗi không xác định';
  };

  if (loading) return <div>Đang tải...</div>;
  if (error) return <div>Lỗi: {error}</div>;
  if (!project) return <div>Không tìm thấy dự án!</div>;

  return (
    <ProjectManagementLayout noStyle>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 20,
        }}
      >
        <div style={{ flex: 1, maxWidth: 648 }}>
          <h1 style={{ fontWeight: 600, fontSize: 22, marginBottom: 20 }}>
            {project.name || 'Dự án không tên'}
          </h1>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              marginBottom: 20,
            }}
          >
            <img
              alt="Project"
              src={project.image || 'https://st.quantrimang.com/photos/image/2018/01/10/hinh-nen-4k-4.jpg'}
              style={{ width: 218, height: 163, marginRight: 20 }}
              onError={(e) => {
                e.currentTarget.src = 'https://st.quantrimang.com/photos/image/2018/01/10/hinh-nen-4k-4.jpg';
              }}
            />
            <Card.Meta description={project.description || 'Không có mô tả'} style={{ flex: 1 }} />
          </div>
          <Button
            type="primary"
            style={{
              fontWeight: 500,
              borderRadius: 6,
            }}
            onClick={() => setModalVisible(true)}
          >
            + Thêm Nhiệm Vụ
          </Button>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            maxWidth: 386,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              marginBottom: 10,
              alignItems: 'center',
            }}
          >
            <h3 style={{ marginRight: 10 }}>Thành viên</h3>
            <Button
              type="default"
              style={{
                fontWeight: 500,
                borderRadius: 6,
              }}
            >
              + Thêm thành viên
            </Button>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              marginBottom: 10,
            }}
          >
            {members.map((member, index) => (
              <div
                key={index}
                style={{ display: 'flex', alignItems: 'center', textAlign: 'left' }}
              >
                <Avatar
                  size={40}
                  style={{
                    backgroundColor: index === 0 ? '#1890ff' : '#722ed1',
                    fontWeight: 500,
                    fontSize: 24,
                    marginRight: 10,
                  }}
                >
                  {member.initials}
                </Avatar>
                <div>
                  <div>{member.fullName}</div>
                  <div style={{ fontSize: 12, color: '#888' }}>{member.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              marginTop: 130,
            }}
          >
            <Select
              defaultValue="Sắp xếp"
              style={{ width: 150 }}
              options={[
                { value: 'name', label: 'Tên' },
                { value: 'status', label: 'Trạng thái' },
                { value: 'date', label: 'Ngày' },
              ]}
            />
            <Input.Search
              placeholder="Tìm kiếm nhiệm vụ"
              style={{ width: 220 }}
              onSearch={(value) => console.log('Tìm kiếm:', value)}
            />
          </div>
        </div>
      </div>

      <TaskTable tasks={tasks} members={members} />

      <TaskModal
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        projectId={projectId}
        members={members}
      />
    </ProjectManagementLayout>
  );
};

export default ProjectDetailPage;