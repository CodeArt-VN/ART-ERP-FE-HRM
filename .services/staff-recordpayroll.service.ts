import { Injectable } from '@angular/core';
import { HRM_StaffRecordPayrollProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_StaffRecordPayrollService extends HRM_StaffRecordPayrollProvider {
	importStaffRecordPayroll(fileToUpload: File, id) {
		return this.commonService.import(
			{
				postImport: {
					method: 'UPLOAD',
					url: () => 'HRM/StaffRecordPayroll/ImportRecord/' + id,
				},
			},
			fileToUpload
		);
	}

	importStaffRecordInput(fileToUpload: File, id) {
		return this.commonService.import(
			{
				postImport: {
					method: 'UPLOAD',
					url: () => 'HRM/StaffRecordPayroll/ImportRecordInput/' + id,
				},
			},
			fileToUpload
		);
	}

	exportStaffRecordPayroll(query) {
		return this.commonService.export(
			{
				getExport: {
					method: 'DOWNLOAD',
					url: () => 'HRM/StaffRecordPayroll/ExportRecord',
				},
			},
			query
		);
	}
}