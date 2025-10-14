import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

interface AuthState {
  currentUser: User | null;
}

const initialState: AuthState = {
  currentUser: null,
};

// Lấy dữ liệu từ localStorage và xử lý lỗi
const storedUserId = localStorage.getItem("currentUserId");
if (storedUserId) {
  try {
    const parsedUserId = JSON.parse(storedUserId);
    if (parsedUserId && typeof parsedUserId === "string") {
      // Tạm thời không gán trực tiếp vì cần dữ liệu đầy đủ từ API
      initialState.currentUser = null; // Sẽ cập nhật sau khi login
    } else {
      localStorage.removeItem("currentUserId");
    }
  } catch (error) {
    console.warn("Lỗi parse dữ liệu userId từ localStorage:", error);
    localStorage.removeItem("currentUserId");
  }
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<User>) => {
      if (action.payload && typeof action.payload === "object" && "id" in action.payload) {
        state.currentUser = action.payload;
        localStorage.setItem("currentUserId", JSON.stringify(action.payload.id));
      } else {
        console.error("Payload không hợp lệ trong loginSuccess", action.payload);
        state.currentUser = null;
      }
    },
    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem("currentUserId");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;