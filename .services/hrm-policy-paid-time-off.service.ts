import { Injectable } from '@angular/core';
import { HRM_PolicyPaidTimeOffProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_PolicyPaidTimeOffService extends HRM_PolicyPaidTimeOffProvider {
	generateMonthlyLeave(id: number) {
		return this.commonService.connect('POST', 'HRM/PolicyPaidTimeOff/GenerateMonthlyLeave', { Id: id }).toPromise();
	}

	generateAnnualLeave(id: number) {
		return this.commonService.connect('POST', 'HRM/PolicyPaidTimeOff/GenerateAnnualLeave', { Id: id }).toPromise();
	}
}