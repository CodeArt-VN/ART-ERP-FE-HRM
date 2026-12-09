import { Injectable } from '@angular/core';
import { HRM_StaffFamilyProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_StaffFamilyService extends HRM_StaffFamilyProvider {
	search(query: any) {
		return this.commonService.connect('GET', 'HRM/StaffFamily', query);
	}
}