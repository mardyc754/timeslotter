import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { VisitPart } from '@timeslotter/skeleton-db';
import { catchError, firstValueFrom } from 'rxjs';

import { SKELETON_BACKEND_BASE_URL } from '@/common/constants';

@Injectable()
export class VisitPartService {
  constructor(private readonly httpService: HttpService) {}

  public async getVisitPartById(id: VisitPart['id']) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${SKELETON_BACKEND_BASE_URL}/visit-parts/${id}`)
        .pipe(
          catchError((error) => {
            console.error(`Error fetching visit part by ID: ${error.message}`);
            throw new BadRequestException('Failed to fetch visit part by ID');
          })
        )
    );
    return data;
  }

  public async cancelVisitPart(id: VisitPart['id']) {
    const { data } = await firstValueFrom(
      this.httpService
        .put(`${SKELETON_BACKEND_BASE_URL}/visit-parts/${id}/cancel`)
        .pipe(
          catchError((error) => {
            console.error(`Error canceling visit part: ${error.message}`);
            throw new BadRequestException('Failed to cancel visit part');
          })
        )
    );
    return data;
  }
}
