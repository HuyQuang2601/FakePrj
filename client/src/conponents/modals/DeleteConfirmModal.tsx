// src/components/modals/DeleteConfirmModal.tsx
import React from "react";
import { Modal, Button } from "antd";

interface DeleteConfirmModalProps {
  open: boolean; 
  onCancel: () => void; 
  onConfirm: () => void; 
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  open,
  onCancel,
  onConfirm,
}) => {
  return (
    <Modal
      title="Xác nhận xoá"
      open={open}
      onCancel={onCancel}
      centered
      footer={[
        <Button
          key="cancel"
          onClick={onCancel}
          style={{
            backgroundColor: "#7d7d7d",
            color: "white",
            border: "none",
            borderRadius: 6,
            
          }}
        >
          Hủy
        </Button>,
        <Button
          key="delete"
          danger
          type="primary"
          onClick={onConfirm}
          style={{
            backgroundColor: "#F44336",
            borderColor: "#F44336",
            borderRadius: 6,
          }}
        >
          Xóa
        </Button>,
      ]}
    >
      <p>Bạn chắc chắn muốn xoá dự án này?</p>
    </Modal>
  );
};

export default DeleteConfirmModal;
