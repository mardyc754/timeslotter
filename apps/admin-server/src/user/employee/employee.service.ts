import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { type Employee, Status, VisitPart } from '@timeslotter/skeleton-db';
import * as bcrypt from 'bcrypt';
import { catchError, firstValueFrom } from 'rxjs';

import {
  EmployeeChangeData,
  type EmployeeCreationData,
  EmployeeWorkingHoursOptions
} from '@/schemas/employee';

type EmployeeReservationQueryOptions = {
  status: Status;
};

@Injectable()
export class EmployeeService {
  constructor(private readonly httpService: HttpService) {}

  public async getEmployeeById(id: Employee['id']) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/employees/${id}`)
        .pipe(
          catchError((error) => {
            console.error(`Error fetching employee by ID: ${error.message}`);
            throw new Error('Failed to fetch employee by ID');
          })
        )
    );
    return data;
  }

  public async getAllEmployees() {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/employees`)
        .pipe(
          catchError((error) => {
            console.error(`Error fetching all employees: ${error.message}`);
            throw new BadRequestException('Failed to fetch all employees');
          })
        )
    );
    return data;
  }

  public async getEmployeeVisitParts(
    employeeId: Employee['id'],
    status?: VisitPart['status']
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(
          `${process.env.SKELETON_BACKEND_URL}/employees/${employeeId}/visit-parts`,
          {
            params: { status }
          }
        )
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching visit parts for employee: ${error.message}`
            );
            throw new BadRequestException(
              'Failed to fetch visit parts for employee'
            );
          })
        )
    );
    return data;
  }

  public async getReservationsAssignedToEmployee(
    id: Employee['id'],
    options?: EmployeeReservationQueryOptions
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(
          `${process.env.SKELETON_BACKEND_URL}/employees/${id}/reservations`,
          {
            params: options
          }
        )
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching reservations for employee: ${error.message}`
            );
            throw new BadRequestException(
              'Failed to fetch reservations for employee'
            );
          })
        )
    );
    return data;
  }

  public async getEmployeeWithServices(employeeId: Employee['id']) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(
          `${process.env.SKELETON_BACKEND_URL}/employees/${employeeId}/services`
        )
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching employee with services: ${error.message}`
            );
            throw new BadRequestException(
              'Failed to fetch employee with services'
            );
          })
        )
    );
    return data;
  }

  // admin only
  public async createEmployee(
    data: Omit<EmployeeCreationData, 'confirmPassword'>
  ) {
    const { data: createdEmployeeData } = await firstValueFrom(
      this.httpService
        .post(`${process.env.SKELETON_BACKEND_URL}/employees`, {
          ...data,
          password: await bcrypt.hash(data.password, 10)
        })
        .pipe(
          catchError((error) => {
            console.error(`Error creating employee: ${error.message}`);
            throw new BadRequestException('Failed to create employee');
          })
        )
    );

    return createdEmployeeData;
  }

  public async changeEmployeeData(
    employeeId: Employee['id'],
    data: Partial<EmployeeChangeData>
  ) {
    const { data: changedEmployeeData } = await firstValueFrom(
      this.httpService
        .put(`${process.env.SKELETON_BACKEND_URL}/employees/${employeeId}`, {
          data
        })
        .pipe(
          catchError((error) => {
            console.error(`Error changing employee data: ${error.message}`);
            throw new BadRequestException('Failed to change employee data');
          })
        )
    );
    return changedEmployeeData;
  }

  public async getEmployeesBusyHoursForVisit(
    options?: EmployeeWorkingHoursOptions
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/employees/busy-hours`, {
          params: options
        })
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching employees busy hours: ${error.message}`
            );
            throw new BadRequestException(
              'Failed to fetch employees busy hours'
            );
          })
        )
    );

    return data;
  }
}
