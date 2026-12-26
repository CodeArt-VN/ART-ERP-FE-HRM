import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { TimesheetCycleDetailPage } from './timesheet-cycle-detail.page';

import { FullCalendarModule } from '@fullcalendar/angular';

import { PointModalPageModule } from '../point-modal/point-modal.module';
import { StaffPayrollModalPage } from '../staff-payroll-modal/staff-payroll-modal.page';

const routes: Routes = [
	{
		path: '',
		component: TimesheetCycleDetailPage,
	},
];

@NgModule({
	imports: [
		CommonModule,
		FormsModule,
		IonicStandaloneModule,
		ReactiveFormsModule,
		ShareModule,
		FullCalendarModule,
		PointModalPageModule,
		RouterModule.forChild(routes),
	],
	declarations: [TimesheetCycleDetailPage, StaffPayrollModalPage],
})
export class TimesheetCycleDetailPageModule {}
