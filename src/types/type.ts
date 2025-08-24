


export interface Employee {
    id?: number;
    fullName: string;
    email: string;
    dateOfBirth: string;
    gender: 'NAME' | 'NU' | 'KHAC';
    phoneNumber: string;
    active: boolean;
    createdAt?: string;
    updatedAt?: string;
}


export interface ApiResponse<T> {
    data: T;
    message: string;
    status: boolean;
}

export interface EmployeeRequest {
    fullName: string;
    email: string;
    password: string;
    dateOfBirth: string
    gender: 'NAM' | 'NU' | 'KHAC';
    phoneNumber: string;
    active: boolean;


}



export interface EmployeeUpdate {
    fullName: string;
    dateOfBirth: string;
    gender: 'NAM' | 'NU' | 'KHAC';
    phoneNumber: string;
    active: boolean;
}