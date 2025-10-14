import React, { useState } from "react";
import {
  Input,
  Typography,
  Row,
  Col,
  Table,
  Tag,
  Select,
  Modal,
  Button,
} from "antd";
import ProjectManagementLayout from "../../conponents/layouts/ProjectManagementLayout";
import { DownOutlined, RightOutlined, EditOutlined } from "@ant-design/icons";

const { Title } = Typography;
const { Option } = Select;

// 🔹 Dữ liệu mẫu cố định
const sampleProjects = [
  {
    name: "Xây dựng website thương mại điện tử",
    tasks: [
      {
        id: "1",
        name: "Soạn thảo đề cương dự án",
        priority: "Thấp",
        status: "In Progress",
        startDate: "2025-02-24",
        dueDate: "2025-02-27",
        progress: "Đúng tiến độ",
      },
      {
        id: "2",
        name: "Thiết kế giao diện",
        priority: "Trung bình",
        status: "Pending",
        startDate: "2025-02-25",
        dueDate: "2025-02-28",
        progress: "Có rủi ro",
      },
      {
        id: "3",
        name: "Phát triển API backend",
        priority: "Cao",
        status: "Done",
        startDate: "2025-02-22",
        dueDate: "2025-02-26",
        progress: "Trễ hạn",
      },
    ],
  },
  {
    name: "Phát triển ứng dụng di động",
    tasks: [
      {
        id: "4",
        name: "Lên lịch họp kickoff",
        priority: "Thấp",
        status: "In Progress",
        startDate: "2025-02-24",
        dueDate: "2025-02-27",
        progress: "Có rủi ro",
      },
    ],
  },
  {
    name: "Quản lý dữ liệu khách hàng",
    tasks: [
      
    ],
  },
];

const MyTaskPage: React.FC = () => {
  const [searchValue, setSearchValue] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<string[]>([
    "Xây dựng website thương mại điện tử",
  ]);
  const [sortValue, setSortValue] = useState<string>("Mặc định");
  const [isModalVisible, setIsModalVisible] = useState(false);

  // ✅ Toggle ẩn/hiện nhóm project
  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) =>
      prev.includes(groupName)
        ? prev.filter((g) => g !== groupName)
        : [...prev, groupName]
    );
  };

  // ✅ Mở / đóng modal
  const showModal = () => setIsModalVisible(true);
  const handleCancel = () => setIsModalVisible(false);

  // ✅ Hàm định dạng ngày dạng "MM - DD"
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${month} - ${day}`;
  };

  // ✅ Cột bảng
  const columns = [
    {
      title: "Tên Nhiệm Vụ",
      dataIndex: "name",
      key: "name",
      align: "center" as const,
      render: (text: string, record: any) => {
        if (record.isGroupRow) {
          const isExpanded = expandedGroups.includes(record.groupName);
          return (
            <div
              style={{
                fontWeight: 800,
                cursor: "pointer",
                userSelect: "none",
                fontSize: 16,
                textAlign: "left",
              }}
              onClick={() => toggleGroup(record.groupName)}
            >
              {isExpanded ? <DownOutlined /> : <RightOutlined />}{" "}
              {record.groupName}
            </div>
          );
        }
        return <div style={{ textAlign: "left" }}>{text}</div>;
      },
    },
    {
      title: "Độ Ưu Tiên",
      dataIndex: "priority",
      key: "priority",
      align: "center" as const,
      render: (priority: string, record: any) => {
        if (record.isGroupRow) return null;
        let color = "#0DCAF0";
        if (priority === "Trung bình") color = "#FFA500";
        if (priority === "Cao") color = "#DC3545";
        return <Tag color={color}>{priority}</Tag>;
      },
    },
    {
      title: "Trạng Thái",
      dataIndex: "status",
      key: "status",
      align: "center" as const,
      render: (status: string, record: any) =>
        record.isGroupRow ? null : (
          <span
            onClick={showModal}
            style={{
              color: "#000",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <EditOutlined style={{ color: "#000" }} />
            {status}
          </span>
        ),
    },
    {
      title: "Ngày Bắt Đầu",
      dataIndex: "startDate",
      key: "startDate",
      align: "center" as const,
      render: (date: string, record: any) =>
        record.isGroupRow ? null : (
          <span style={{ color: "#0D6EFD", fontWeight: 500 }}>
            {formatDate(date)}
          </span>
        ),
    },
    {
      title: "Hạn Chót",
      dataIndex: "dueDate",
      key: "dueDate",
      align: "center" as const,
      render: (date: string, record: any) =>
        record.isGroupRow ? null : (
          <span style={{ color: "#0D6EFD", fontWeight: 500 }}>
            {formatDate(date)}
          </span>
        ),
    },
    {
      title: "Tiến Độ",
      dataIndex: "progress",
      key: "progress",
      align: "center" as const,
      render: (progress: string, record: any) => {
        if (record.isGroupRow) return null;
        let color = "#198754";
        if (progress === "Có rủi ro") color = "#FFA500";
        if (progress === "Trễ hạn") color = "#DC3545";
        return <Tag color={color}>{progress}</Tag>;
      },
    },
  ];

  // ✅ Dữ liệu hiển thị nhóm theo Project
  const tableData = sampleProjects.flatMap((project) => {
    const groupRow = {
      key: `group-${project.name}`,
      isGroupRow: true,
      groupName: project.name,
    };
    const filteredTasks = project.tasks.filter((task) =>
      task.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    const visibleTasks = expandedGroups.includes(project.name)
      ? filteredTasks.map((task) => ({ ...task, key: task.id }))
      : [];
    return [groupRow, ...visibleTasks];
  });

  return (
    <ProjectManagementLayout noStyle>
      {/* 🔹 Tiêu đề trang */}
      <Title level={3} style={{ fontWeight: 600, marginBottom: 24 }}>
        Quản lý nhiệm vụ
      </Title>

      {/* 🔹 Thanh công cụ */}
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col></Col>
        <Col>
          <Row gutter={16}>
            <Col>
              <Select
                value={sortValue}
                onChange={setSortValue}
                style={{ width: 150 }}
              >
                <Option value="Mặc định">Sắp xếp theo</Option>
                <Option value="Ngày bắt đầu">Ngày bắt đầu</Option>
                <Option value="Hạn chót">Hạn chót</Option>
              </Select>
            </Col>
            <Col>
              <Input.Search
                placeholder="Tìm kiếm nhiệm vụ"
                allowClear
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                style={{ width: 300 }}
              />
            </Col>
          </Row>
        </Col>
      </Row>

      {/* 🔹 Vùng hiển thị bảng */}
      <div
        style={{
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "20px",
          minHeight: 500,
        }}
      >
        <Title
          level={4}
          style={{ fontWeight: 600, margin: 0, marginBottom: 16 }}
        >
          Danh Sách Nhiệm Vụ
        </Title>

        <Table
          columns={columns}
          dataSource={tableData}
          pagination={false}
          bordered
          style={{ backgroundColor: "white" }}
          rowClassName={(record) => (record.isGroupRow ? "group-row" : "")}
        />

        {/* 🔹 Style bổ sung */}
        <style>
          {`
            .ant-table-thead > tr > th {
              font-weight: 800 !important;
              font-size: 15px;
            }
            .group-row td {
              font-weight: bold;
              border-right: none !important;
            }
          `}
        </style>
      </div>

            {/* 🔹 Modal cập nhật trạng thái */}
      <Modal
        title={null} // ẩn tiêu đề mặc định để tự thiết kế
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <Button key="cancel" onClick={handleCancel}>
            Hủy
          </Button>,
          <Button key="ok" type="primary" onClick={handleCancel}>
            Xác nhận
          </Button>,
        ]}
        centered
      >
        {/* Tiêu đề tùy chỉnh */}
        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            textAlign: "start",
            marginBottom: 8,
          }}
        >
          Cập nhật trạng thái
        </div>

        {/* Gạch dưới tiêu đề */}
        <div
          style={{
            height: 1,
            backgroundColor: "#d9d9d9",
            width: "100%",
            margin: "0",
            borderRadius: 2,
          }}
        />

        {/* Nội dung */}
        <p style={{ textAlign: "start", fontSize: 16, marginBottom: 8 }}>
          Xác nhận cập nhật trạng thái nhiệm vụ?
        </p>

        {/* Gạch dưới nội dung */}
        <div
          style={{
            height: 1,
            backgroundColor: "#d9d9d9",
            width: "100%",
            margin: "0 auto 16px",
          }}
        />
      </Modal>

    </ProjectManagementLayout>
  );
};

export default MyTaskPage;
