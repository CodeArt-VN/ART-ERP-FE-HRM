import { Injectable } from '@angular/core';
import { HRM_StaffProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_StaffService extends HRM_StaffProvider {
	exportLeaveBalance(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'DOWNLOAD',
					url: () => 'HRM/Staff/ExportLeaveBalance/',
				},
			},
			query
		);
	}

	exportAdvance(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'DOWNLOAD',
					url: () => 'HRM/Staff/ExportAdvance',
				},
			},
			query
		);
	}

	getLeaveStatistics(query?: any) {
		return this.commonService.connect('GET', 'HRM/Staff/GetLeaveStatistics', query).toPromise();
	}
}