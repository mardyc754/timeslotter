import { Injectable } from '@nestjs/common';
import {
  type Employee,
  Status,
  VisitPart,
  includeVisitParts
} from '@timeslotter/skeleton-db';
import {
  type BackendCreateEmployeeData,
  BackendEmployeeChangeData
} from '@timeslotter/validation-schemas/forms/employee';

import { ApiService } from '../api/api.service';

type EmployeeReservationQueryOptions = {
  status: Status;
};

@Injectable()
export class EmployeeService {
  constructor(private readonly apiService: ApiService) {}

  public async getEmployeeById(
    id: Employee['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `employees/${id}`,
      {
        includeRating: false,
        includeServices: true
      },
      headers
    );

    return data;
  }

  public async getAllEmployees(
    params?: Record<string, string>,
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `employees`,
      { includeVisits: false },
      headers
    );

    return data;
  }

  public async getEmployeeVisitParts(
    employeeId: Employee['id'],
    status?: VisitPart['status'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `employees/${employeeId}/visit-parts`,
      {
        params: { status }
      },
      headers
    );
    return data;
  }

  public async getReservationsAssignedToEmployee(
    id: Employee['id'],
    options?: EmployeeReservationQueryOptions,
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `employees/${id}/reservations`,
      {
        params: options
      },
      headers
    );
    return data;
  }

  public async getEmployeeWithServices(
    employeeId: Employee['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `employees/${employeeId}`,
      {
        includeServices: true,
        includeRating: false
      },
      headers
    );

    return data;
  }

  // admin only
  public async createEmployee(
    data: Omit<BackendCreateEmployeeData, 'confirmPassword'>,
    headers?: Record<string, string>
  ) {
    const { data: createdEmployeeData } = await this.apiService.post(
      `employees`,
      data,
      headers
    );
    return createdEmployeeData;
  }

  public async changeEmployeeData(
    employeeId: Employee['id'],
    data: Partial<BackendEmployeeChangeData>,
    headers?: Record<string, string>
  ) {
    const { data: changedEmployeeData } = await this.apiService.put(
      `employees/${employeeId}`,
      data,
      headers
    );
    return changedEmployeeData;
  }
}
