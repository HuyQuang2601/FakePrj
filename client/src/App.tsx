// src/App.tsx
import React from 'react';
import AppRoutes from './routes'; 
import { Provider } from 'react-redux'; 
import { store } from './redux/store'; 
import './index.css'; 

const App: React.FC = () => {
  return (
    <Provider store={store}> 
      <AppRoutes /> 
    </Provider>
  );
};

export default App;