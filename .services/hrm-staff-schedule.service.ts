import { Injectable } from '@angular/core';
import { HRM_StaffScheduleProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_StaffScheduleService extends HRM_StaffScheduleProvider {
	calculationTimeoff(postDTO: any) {
		return this.commonService.connect('POST', 'HRM/StaffSchedule/CalculationTimeoff', postDTO).toPromise();
	}

	deleteSchedule(idsPath: string) {
		return this.commonService.connect('PUT', 'HRM/StaffSchedule/DeleteSchedule/' + idsPath, null).toPromise();
	}
}