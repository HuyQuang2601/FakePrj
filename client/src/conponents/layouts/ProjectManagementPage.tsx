// src/components/pages/ProjectManagementPage.tsx
import React, { useEffect, useState } from "react";
import { Button, Input, message, Typography, Row, Col } from "antd";
import ProjectManagementLayout from "../../conponents/layouts/ProjectManagementLayout";
import ProjectTable from "../../conponents/tables/ProjectTable";
import ProjectModal from "../../conponents/modals/ProjectModal";
import { useDispatch } from "react-redux";
import { setProjects } from "../../redux/projectSlice";
import { fetchProjects } from "../../apis/api";
import { useAppSelector } from "../../redux/store";
import type { IProject } from "../../redux/projectSlice";
import { useNavigate } from "react-router-dom";
import type { TablePaginationConfig } from "antd/es/table";

const { Title } = Typography;

const ProjectManagementPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<IProject | null>(null);
  const [searchValue, setSearchValue] = useState<string>("");
  const [filteredProjects, setFilteredProjects] = useState<IProject[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const dispatch = useDispatch();
  const projects = useAppSelector((state) => state.projects.projects ?? []);
  const user = useAppSelector((state) => state.auth.currentUser);
  const navigate = useNavigate();

  // Cập nhật filteredProjects khi projects thay đổi
  useEffect(() => {
    setFilteredProjects(projects);
  }, [projects]);

  useEffect(() => {
    const storedUserId = localStorage.getItem("currentUserId");
    console.log("Checking login status:", { user, storedUserId });
    if (!storedUserId || !user) {
      console.warn("User not logged in, redirecting to /login");
      message.warning("Vui lòng đăng nhập để truy cập trang này!");
      navigate("/login", { replace: true });
      return;
    }

    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        if (Array.isArray(data)) {
          const filtered = data.filter((project) =>
            project.members.some((member: any) => member.userId === user.id)
          );
          console.log("Raw projects from API:", data);
          console.log("Filtered projects for user:", filtered);
          dispatch(setProjects(filtered));
        } else {
          throw new Error("Dữ liệu từ API không phải là mảng.");
        }
      } catch (error) {
        console.error("Lỗi khi tải dự án:", error);
        message.error("Không thể tải danh sách dự án. Vui lòng thử lại sau.");
      }
    };

    if (user?.id) {
      loadProjects();
    }
  }, [dispatch, user, navigate]);

  const handleSearch = (value: string) => {
    setSearchValue(value);
    console.log("Tìm kiếm dự án:", value);
    if (!value) {
      setFilteredProjects(projects);
      return;
    }
    const lowerValue = value.toLowerCase();
    const filtered = projects.filter((project) =>
      project.name.toLowerCase().includes(lowerValue)
    );
    setFilteredProjects(filtered);
  };

  const handlePageChange = (page: number, newPageSize: number) => {
    console.log("Page changed:", { page, newPageSize });
    setCurrentPage(page);
    if (newPageSize !== pageSize) {
      setPageSize(newPageSize);
    }
  };

  const handleEdit = (project: IProject) => {
    console.log("Editing project:", project);
    setEditingProject(project);
    setModalOpen(true);
  };

  const handleAdd = () => {
    console.log("Opening modal to add new project");
    setEditingProject(null);
    setModalOpen(true);
  };

  const handleCancel = () => {
    console.log("Closing modal, resetting editingProject");
    setModalOpen(false);
    setEditingProject(null);
  };

  // Xử lý sau khi thêm dự án thành công
  const handleAddSuccess = () => {
    setSearchValue(""); // Xóa tìm kiếm
    setFilteredProjects(projects); // Cập nhật danh sách hiển thị
  };

  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const paginationConfig: TablePaginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: filteredProjects.length,
    onChange: handlePageChange,
    showSizeChanger: true,
    pageSizeOptions: ["5", "10", "20"],
  };

  return (
    <ProjectManagementLayout pagination={paginationConfig}>
      <div
        style={{
          background: "#fff",
          padding: 0,
          width: "100%",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <Row
          justify="space-between"
          align="middle"
          style={{ marginBottom: 24 }}
        >
          <Col>
            <Title level={4} style={{ fontWeight: 600, marginBottom: 16 }}>
              Quản Lý Dự Án Nhóm
            </Title>
          </Col>
          <Col></Col>
        </Row>

        <Row
          justify="space-between"
          align="middle"
          style={{ marginBottom: 24 }}
        >
          <Col>
            <Button
              type="primary"
              onClick={handleAdd}
              style={{
                fontWeight: 500,
                borderRadius: 6,
                padding: "18px 25px",
                marginRight: 16,
              }}
            >
              + Thêm Dự Án
            </Button>
          </Col>
          <Col>
            <Input.Search
              placeholder="Tìm kiếm dự án"
              allowClear
              style={{ width: 433 }}
              onSearch={handleSearch}
              value={searchValue} 
              onChange={(e) => setSearchValue(e.target.value)} 
            />
          </Col>
        </Row>

        <div>
          <Title
            level={4}
            style={{ marginBottom: 16, fontWeight: 600, color: "#000" }}
          >
            Danh Sách Dự Án
          </Title>

          <ProjectTable
            projects={paginatedProjects}
            onEdit={handleEdit}
            pagination={false}
          />
        </div>
      </div>

      <ProjectModal
        open={modalOpen}
        onCancel={handleCancel}
        editingProject={editingProject}
        onAddSuccess={handleAddSuccess}
      />
    </ProjectManagementLayout>
  );
};

export default ProjectManagementPage;
