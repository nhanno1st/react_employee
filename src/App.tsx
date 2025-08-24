import { ConfigProvider } from 'antd'
import './App.css'
import { Employee } from './components/employee'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Route, Routes, BrowserRouter } from 'react-router-dom';

const queryClient = new QueryClient();  


function App() {


  return (
    <ConfigProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Employee />} />
          </Routes>
        </BrowserRouter>

      </QueryClientProvider>
    </ConfigProvider>

  )
}

export default App
