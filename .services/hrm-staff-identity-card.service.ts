import { Injectable } from '@angular/core';
import { HRM_StaffIdentityCardAndPITProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_StaffIdentityCardAndPITService extends HRM_StaffIdentityCardAndPITProvider {
	activate(id: number) {
		return this.commonService.connect('PUT', 'HRM/StaffIdentityCardAndPIT/Activate/' + id, null).toPromise();
	}
}