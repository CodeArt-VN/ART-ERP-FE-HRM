import { Injectable } from '@angular/core';
import { HRM_TimesheetRecordProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class HRM_TimesheetRecordService extends HRM_TimesheetRecordProvider {
	importStaffTimesheetRecord(fileToUpload: File, id) {
		return this.commonService.import(
			{
				postImport: {
					method: 'UPLOAD',
					url: () => 'HRM/TimesheetRecord/ImportRecord/' + id,
				},
			},
			fileToUpload
		);
	}

	importStaffimesheetRecordInput(fileToUpload: File, id) {
		return this.commonService.import(
			{
				postImport: {
					method: 'UPLOAD',
					url: () => 'HRM/TimesheetRecord/ImportRecordInput/' + id,
				},
			},
			fileToUpload
		);
	}

	exportStaffimesheetRecord(query) {
		return this.commonService.export(
			{
				getExport: {
					method: 'DOWNLOAD',
					url: () => 'HRM/TimesheetRecord/ExportTimesheetRecordDetail',
				},
			},
			query
		);
	}

	exportTimesheetRecordSummary(query) {
		return this.commonService.export(
			{
				getExport: {
					method: 'DOWNLOAD',
					url: () => 'HRM/TimesheetRecord/ExportTimesheetRecordSummary',
				},
			},
			query
		);
	}

	getTimesheetRecordColumns(query) {
		return this.commonService.connect('GET', 'HRM/TimesheetRecord/Columns', query).toPromise();
	}

	getTimesheetRecordDetail(query) {
		return this.commonService.connect('GET', 'HRM/TimesheetRecord/Detail', query).toPromise();
	}

	getTimesheetRecordSummary(query) {
		return this.commonService.connect('GET', 'HRM/TimesheetRecord/Summary', query).toPromise();
	}

	exportStaffInsurance(query) {
		return this.commonService.export(
			{
				getExport: {
					method: 'DOWNLOAD',
					url: () => 'HRM/TimesheetRecord/ExportInsurance',
				},
			},
			query
		);
	}
}