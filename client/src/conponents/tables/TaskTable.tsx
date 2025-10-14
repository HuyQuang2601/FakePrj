import React, { useState } from "react";
import { Table, Tag, Button, Space, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { ITask } from "../../interfaces/task.interface";
import { useDispatch } from "react-redux";
import { deleteTask } from "../../redux/taskSlice";
import DeleteConfirmModal from "../modals/DeleteConfirmModal";
import { DownOutlined, RightOutlined } from "@ant-design/icons";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TaskModal from "../modals/TaskModal"; // ✅ import modal
import dayjs from "dayjs";

interface Member {
  userId: string;
  initials: string;
  fullName: string;
  role: string;
}

interface TaskTableProps {
  tasks: ITask[];
  members?: Member[];
}

// ✅ 3 thành viên mặc định
const defaultMembers: Member[] = [
  { userId: "1", initials: "AN", fullName: "An Nguyễn", role: "Project Owner" },
  { userId: "2", initials: "BN", fullName: "Bách Nguyễn", role: "Frontend Developer" },
  { userId: "3", initials: "QN", fullName: "Quý Ngọ", role: "Backend Developer" },
];

const TaskTable: React.FC<TaskTableProps> = ({ tasks, members = [] }) => {
  const dispatch = useDispatch();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(["To do"]);
  const [editingTask, setEditingTask] = useState<ITask | null>(null);

  const availableMembers = members.length > 0 ? members : defaultMembers;

  const handleDelete = (id: string) => {
    dispatch(deleteTask(id));
    toast.success("Nhiệm vụ đã được xóa!");
    setIsModalVisible(false);
  };

  const handleEdit = (record: ITask) => {
    setEditingTask(record);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingTask(null);
  };

  const showDeleteConfirm = (id: string) => {
    setTaskToDelete(id);
  };

  const handleConfirm = () => {
    if (taskToDelete) {
      handleDelete(taskToDelete);
      setTaskToDelete(null);
    }
  };



const formatDate = (dateString: string) => {
  if (!dateString) return "";
  const date = dayjs(dateString, "DD/MM/YYYY"); // 👈 parse đúng định dạng bạn đã lưu
  if (!date.isValid()) return "";
  return date.format("MM - DD"); // hoặc "DD/MM" tùy bạn muốn hiển thị
};

  const getFullNameFromId = (userId: string) => {
    const member = defaultMembers.find((m) => m.userId === userId);
    return member ? member.fullName : userId;
  };

  const columns: ColumnsType<any> = [
    {
      title: "Tên Nhiệm Vụ",
      dataIndex: "name",
      key: "name",
      align: "center",
      width: "30%",
      render: (text, record) => {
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
              {isExpanded ? <DownOutlined /> : <RightOutlined />} {record.groupName}
            </div>
          );
        }
        return <div style={{ textAlign: "left" }}>{text}</div>;
      },
    },
    {
      title: "Người Phụ Trách",
      dataIndex: "assignee",
      key: "assignee",
      align: "center",
      render: (assignee, record) =>
        record.isGroupRow ? null : <span>{getFullNameFromId(assignee)}</span>,
    },
    {
      title: "Ưu Tiên",
      dataIndex: "priority",
      key: "priority",
      align: "center",
      render: (priority, record) => {
        if (record.isGroupRow) return null;
        let color = "#0DCAF0";
        if (priority === "Trung bình") color = "#FFA500";
        if (priority === "Cao") color = "#DC3545";
        return <Tag color={color}>{priority}</Tag>;
      },
    },
    {
      title: "Ngày Bắt Đầu",
      dataIndex: "startDate",
      key: "startDate",
      align: "center",
      render: (date, record) =>
        record.isGroupRow ? null : (
          <span style={{ color: "#0D6EFD" }}>{formatDate(date)}</span>
        ),
    },
    {
      title: "Hạn Chót",
      dataIndex: "dueDate",
      key: "dueDate",
      align: "center",
      render: (date, record) =>
        record.isGroupRow ? null : (
          <span style={{ color: "#0D6EFD" }}>{formatDate(date)}</span>
        ),
    },
    {
      title: "Tiến Độ",
      dataIndex: "progress",
      key: "progress",
      align: "center",
      render: (progress, record) => {
        if (record.isGroupRow) return null;
        let color = "#198754";
        if (progress === "Có rủi ro") color = "#FFA500";
        if (progress === "Trễ hạn") color = "#DC3545";
        return <Tag color={color}>{progress}</Tag>;
      },
    },
    {
      title: "Hành Động",
      key: "action",
      align: "center",
      render: (_, record) =>
        record.isGroupRow ? null : (
          <Space size="small">
            <Button
              style={{
                color: "black",
                backgroundColor: "#FFC107",
                padding: "15px 10px",
              }}
              type="link"
              size="small"
              onClick={() => handleEdit(record)}
            >
              Sửa
            </Button>
            <Button
              style={{
                color: "white",
                backgroundColor: "#DC3545",
                padding: "15px 10px",
              }}
              type="link"
              size="small"
              danger
              onClick={() => showDeleteConfirm(record.id)}
            >
              Xóa
            </Button>
          </Space>
        ),
    },
  ];

  const groupedTasks = {
    "To Do": tasks.filter((t) => t.status === "To Do"),
    "In Progress": tasks.filter((t) => t.status === "Đang Tiến Hành"),
    Pending: tasks.filter((t) => t.status === "Trễ Hạn"),
    Done: tasks.filter((t) => t.status === "Hoàn Thành"),
  };

  const tableData = Object.entries(groupedTasks).flatMap(
    ([groupName, groupData]) => {
      const groupRow = {
        key: `group-${groupName}`,
        isGroupRow: true,
        groupName,
      };
      const childRows = expandedGroups.includes(groupName)
        ? groupData.map((task) => ({ ...task, key: task.id }))
        : [];
      return [groupRow, ...childRows];
    }
  );

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) =>
      prev.includes(groupName)
        ? prev.filter((g) => g !== groupName)
        : [...prev, groupName]
    );
  };

  return (
    <div
      style={{
        border: "1px solid #d9d9d9",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
      }}
    >
      <h2 style={{ margin: 0, padding: "15px", backgroundColor: "white",borderRadius: 8}}>
        Danh Sách Nhiệm Vụ
      </h2>

      <Table
        style={{ padding: "0 15px 40px 15px", backgroundColor: "white",borderRadius: 8 }}
        columns={columns}
        dataSource={tableData}
        pagination={false}
        bordered
        rowClassName={(record) => (record.isGroupRow ? "group-row" : "")}
      />

      {/* ✅ Modal thêm/sửa */}
      <TaskModal
        open={isModalVisible}
        onCancel={handleCancel}
        editingTask={editingTask}
      />

      <DeleteConfirmModal
        open={!!taskToDelete}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirm}
      />

      <ToastContainer position="top-right" autoClose={2000} />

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
  );
};

export default TaskTable;
