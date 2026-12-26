import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShareModule } from 'src/app/share.module';
import { StaffPayrollDetailPage } from './staff-payroll-detail.page';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: StaffPayrollDetailPage }])],
	declarations: [StaffPayrollDetailPage],
})
export class StaffPayrollDetailPageModule {}
