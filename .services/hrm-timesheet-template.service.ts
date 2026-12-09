import { Injectable } from '@angular/core';
import { HRM_TimesheetTemplateProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetTemplateService extends HRM_TimesheetTemplateProvider {
	addAllDetail(id: number) {
		return this.commonService.connect('GET', 'HRM/TimesheetTemplate/AddAllDetail/' + id, {}).toPromise();
	}

	copyTimesheetTemplate(ids: number[]) {
		return this.commonService.connect('POST', 'HRM/TimesheetTemplate/CopyTimesheetTemplate', ids).toPromise();
	}
}