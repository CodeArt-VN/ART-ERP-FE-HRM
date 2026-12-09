import { Injectable } from '@angular/core';
import { HRM_PayrollTemplateProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_PayrollTemplateService extends HRM_PayrollTemplateProvider {
	copyPayrollTemplate(ids: number[]) {
		return this.commonService.connect('POST', 'HRM/PayrollTemplate/CopyPayrollTemplate', ids).toPromise();
	}
}