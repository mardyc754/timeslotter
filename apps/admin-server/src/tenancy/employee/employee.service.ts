import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';
import {
  type Employee,
  Status,
  VisitPart
} from '@timeslotter/db-reservation-app';
import {
  type BackendCreateEmployeeData,
  BackendEmployeeChangeData
} from '@timeslotter/validation-schemas/forms/employee';

type EmployeeReservationQueryOptions = {
  status: Status;
};

@Injectable()
export class EmployeeService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  public async getEmployeeById(
    id: Employee['id'],
    query?: Record<string, string>,
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `employees/${id}`,
      {
        includeRating: false,
        includeServices: true,
        includeVisits: true,
        ...query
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
      {
        includeRating: true,
        includeVisits: false,
        ...params
      },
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
