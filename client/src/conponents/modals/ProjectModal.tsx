import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Upload, Button } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadFile } from "antd/es/upload/interface";
import { useDispatch, useSelector } from "react-redux";
import { addProject, updateProject } from "../../redux/projectSlice";
import { createProject, updateProjectApi } from "../../apis/api";
import type { RootState } from "../../redux/store";
import { toast } from "react-toastify";
import type { IProject } from "../../redux/projectSlice";

interface ProjectModalProps {
  open: boolean;
  onCancel: () => void;
  editingProject?: IProject | null;
  onAddSuccess?: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({
  open,
  onCancel,
  editingProject,
  onAddSuccess,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.currentUser);

  // ✅ Khi mở modal để sửa, load dữ liệu vào form
  useEffect(() => {
    if (editingProject) {
      form.setFieldsValue({
        projectName: editingProject.name,
        description: editingProject.description,
      });

      if (editingProject.image) {
        setFileList([
          {
            uid: "-1",
            name: "project-image",
            status: "done",
            url: editingProject.image,
          },
        ]);
      }
    } else {
      form.resetFields();
      setFileList([]);
    }
  }, [editingProject, form]);

  // ✅ Xử lý chọn ảnh: tạo URL preview
  const handleFileChange = ({ fileList }: { fileList: UploadFile[] }) => {
    const updatedList = fileList.map((file) => {
      if (file.originFileObj) {
        return {
          ...file,
          preview: URL.createObjectURL(file.originFileObj),
        };
      }
      return file;
    });
    setFileList(updatedList);
  };

  // ✅ Khi submit form
  const onFinish = async (values: any) => {
    try {
      const imageUrl = fileList[0]?.preview || fileList[0]?.url || "";

      const projectData = {
        name: values.projectName.trim(),
        description: values.description.trim(),
        image: imageUrl,
        members: [
          {
            userId: user?.id || "",
            role: user?.role === "projectOwner" ? "Project owner" : "member",
          },
        ],
      };

      if (editingProject) {
        // Cập nhật dự án
        const updatedProject = await updateProjectApi(editingProject.id, projectData);
        dispatch(updateProject(updatedProject));
        toast.success("Cập nhật dự án thành công!");
      } else {
        // Tạo dự án mới
        const newProject = await createProject(projectData);
        dispatch(addProject(newProject));
        toast.success("Thêm dự án thành công!");
      }

      form.resetFields();
      setFileList([]);
      onCancel();
      onAddSuccess?.();
    } catch (error) {
      console.error("Lỗi khi lưu dự án:", error);
      toast.error("Không thể lưu dự án. Vui lòng thử lại!");
    }
  };

  return (
    <Modal
      title={editingProject ? "Sửa Dự Án" : "Thêm Dự Án"}
      open={open}
      onCancel={() => {
        form.resetFields();
        setFileList([]);
        onCancel();
      }}
      footer={null}
      destroyOnClose
    >
      <Form form={form} onFinish={onFinish} layout="vertical">
        {/* 📝 Tên dự án */}
        <Form.Item
          label="Tên Dự Án"
          name="projectName"
          rules={[
            { required: true, message: "Vui lòng nhập tên dự án!" },
            {
              validator: (_, value) => {
                if (!value || value.trim().length < 3)
                  return Promise.reject("Tên dự án phải có ít nhất 3 ký tự!");
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input placeholder="Nhập tên dự án" />
        </Form.Item>

        {/* 📖 Mô tả */}
        <Form.Item
          label="Mô Tả"
          name="description"
          rules={[
            { required: true, message: "Vui lòng nhập mô tả dự án!" },
            {
              validator: (_, value) => {
                if (!value || value.trim().length < 10)
                  return Promise.reject("Mô tả phải có ít nhất 10 ký tự!");
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input.TextArea placeholder="Nhập mô tả dự án" rows={4} />
        </Form.Item>

        {/* 🖼️ Ảnh minh họa */}
        <Form.Item label="Ảnh Dự Án">
          <Upload
            listType="picture"
            beforeUpload={() => false} // không upload lên server
            fileList={fileList}
            onChange={handleFileChange}
            maxCount={1}
          >
            <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
          </Upload>

          {/* Hiển thị preview ảnh */}
          {fileList.length > 0 && (
            <div style={{ marginTop: 12, textAlign: "center" }}>
              <img
                src={fileList[0].preview || fileList[0].url}
                alt="preview"
                style={{
                  width: "100%",
                  maxWidth: 280,
                  borderRadius: 8,
                  boxShadow: "0 0 6px rgba(0,0,0,0.2)",
                }}
              />
            </div>
          )}
        </Form.Item>

        {/* Nút Lưu */}
        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
            {editingProject ? "Cập Nhật Dự Án" : "Thêm Dự Án"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProjectModal;
