import { Injectable } from '@angular/core';
import { HRM_StaffAgreementProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_StaffAgreementService extends HRM_StaffAgreementProvider {
	changeStatus(postDTO: { Ids: number[]; Status: any }) {
		return this.runAction('POST', 'ChangeStatus/', postDTO);
	}
}