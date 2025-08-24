import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from "../services/service";

import { Button, Card, DatePicker, message, Modal, Popconfirm, Space, Switch, Table, Tag } from 'antd';
import type { TableProps } from 'antd';
import type { EmployeeRequest, Employee as EmployeeType, EmployeeUpdate } from "../types/type";
import dayjs from "dayjs";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import {
  Form,
  Input,
  Select,
} from 'antd';
import { useState } from "react";
const { Option } = Select;



export const Employee = () => {
    const queryClient = useQueryClient();
      const [form] = Form.useForm();
      const [editingEmployee, setEditingEmployee] = useState<EmployeeType | null>(null);
      const [isModalOpen, setIsModalOpen] = useState(false);
    const {data: employees, isLoading} = useQuery({
        queryKey: ['employees'],
        queryFn: getEmployees
    });
    const formItemLayout = {
    labelCol: { span: 8 },
    wrapperCol: { span: 16 },
    };
    const createMutation = useMutation({
    mutationFn: createEmployee,
    onSuccess: () => {
        queryClient.invalidateQueries({queryKey: ['employees']});
        form.resetFields();
    },
    onError: (error:any) => {
        message.error(error.response?.data?.message || 'Error creating employee');

    }
    });

    const updateMutation = useMutation({
        mutationFn: ({id, data}: {id: number, data: EmployeeUpdate}) => updateEmployee(id, data),
        onSuccess: () => {
            message.success('Employee updated successfully');
            queryClient.invalidateQueries({queryKey: ['employees']});
            setIsModalOpen(false);
            setEditingEmployee(null);
            form.resetFields();
        },
        onError: (error:any) => {
            message.error(error.response?.data?.message || 'Error updating employee');
    
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => deleteEmployee(id),
        onSuccess: () => {
            message.success('Employee deleted successfully');
            queryClient.invalidateQueries({queryKey: ['employees']});
        },
        onError: (error:any) => {
            message.error(error.response?.data?.message || 'Error deleting employee');
    
        }
    });
    const handleDelete = (id: number) => {
        deleteMutation.mutate(id);
    }



    const handleCreate = () => {
        setEditingEmployee(null);
        setIsModalOpen(true);
        form.resetFields}

    const handleEdit = (employee: EmployeeType) => {
        setEditingEmployee(employee);
        form.setFieldsValue({
            fullName: employee.fullName,
            dateOfBirth: dayjs(employee.dateOfBirth),
            gender: employee.gender,
            phoneNumber: employee.phoneNumber,
            active: employee.active,
        });
        setIsModalOpen(true);
    }

        const handleSubmit = (values: any) => {
            const formattedValues = {
                ...values,
                dateOfBirth: values.dateOfBirth.format('YYYY-MM-DD')
            };

            if (editingEmployee) {
                const updateData: EmployeeUpdate = {
                    fullName: formattedValues.fullName,
                    dateOfBirth: formattedValues.dateOfBirth,
                    gender: formattedValues.gender,
                    phoneNumber: formattedValues.phoneNumber,
                    active: formattedValues.active,
                };
                updateMutation.mutate({id: editingEmployee.id!, data: updateData});
            } else {

            const createData: EmployeeRequest = {
                ...formattedValues,password: formattedValues.password,}


        createMutation.mutate(createData);
            }
        setIsModalOpen(false);
        }

const columns: TableProps<EmployeeType>['columns'] = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
  },
    {
    title: 'Full Name',
    dataIndex: 'fullName',
    key: 'fullName',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Date of Birth',
    dataIndex: 'dateOfBirth',
    key: 'dateOfBirth',
    render: (dateOfBirth: string) => 
        dayjs(dateOfBirth).format('DD/MM/YYYY'),
  },
  {
    title:'Phone Number',
    dataIndex: 'phoneNumber',
    key: 'phoneNumber',
  },

  {
    title: 'Gender',
    dataIndex: 'gender',
    key: 'gender',
    render: (gender: string) => (
        <Tag color={gender === 'NAM' ? 'blue' : gender === 'NU' ? 'pink' : 'green'}> 
        {gender}
        </Tag>
    ),
  },
    {
        title: 'Active',
        dataIndex: 'active',
        key: 'active',
        render: (active: boolean) => (
            <Tag color={active ? 'green' : 'red'}>
            {active ? 'Active' : 'Inactive'}
            </Tag>
        ),
    },
  {
    title: 'Action',
    key: 'action',
    render: (_: any, record: EmployeeType) => (
      <Space size="middle">
        <Button
            type="primary"
            icon={<EditOutlined/>}
            onClick={() => handleEdit(record)}
            size="small"/>

        <Popconfirm
        title="Are you sure to delete this employee?"
        onConfirm={() => handleDelete(record.id!)}
        okText="Yes"
        cancelText="No"
        >




        <Button
            icon={<DeleteOutlined/>}
            danger
            size="small"
        />
        </Popconfirm>
      </Space>
    ),
  },
];

  return (
    <Card>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
            <h2>Employee List</h2>
            <Button type="primary" onClick={handleCreate}>
                Add Employee
            </Button>



        </div>



    <Table<EmployeeType> columns={columns} 
    dataSource={employees}
    loading={isLoading}
    rowKey="id"
    pagination={{ pageSize: 2 }}
     />



     <Modal
        title="Add Employee"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        >
<Form
      {...formItemLayout}
      form={form}
      name="employeeForm"
      onFinish={handleSubmit}
      style={{ maxWidth: 600 }}
    >
      <Form.Item
        name="fullName"
        label="Full Name"
        rules={[{ required: true, message: 'Please input full name!' }]}
      >
        <Input />
      </Form.Item>
    {!editingEmployee && (
        <>
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: 'Please input email!' },
          { type: 'email', message: 'Please enter a valid email!' }
        ]}
      >
        <Input />
      </Form.Item>
        <Form.Item
        name="password"
        label="Password"
        rules={[{ required: true, message: 'Please input password!' }]}
        >
        <Input.Password />
        </Form.Item>
        </>
    )}


      <Form.Item
        name="dateOfBirth"
        label="Date of Birth"
        rules={[{ required: true, message: 'Please select date of birth!' }]}
      >
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="phoneNumber"
        label="Phone Number"
        rules={[{ required: true, message: 'Please input phone number!' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="gender"
        label="Gender"
        rules={[{ required: true, message: 'Please select gender!' }]}
      >
        <Select placeholder="Select gender">
          <Option value="NAM">NAM</Option>
          <Option value="NU">NU</Option>
          <Option value="OTHER">OTHER</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="active"
        label="Status"
        valuePropName="checked"
        initialValue={true}
      >
        <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
      </Form.Item>

      <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
        <Button type="primary" htmlType="submit" loading={createMutation.isPending || updateMutation.isPending}>
          Submit
        </Button>
        <Button style={{ marginLeft: 8 }} onClick={() =>{
            setIsModalOpen(false) 
            setEditingEmployee(null)
            form.resetFields() 
            }}>
          Cancel
        </Button>
      </Form.Item>
    </Form>
    </Modal>
    </Card>
  )
}