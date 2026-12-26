import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StaffBenefitEnrollmentPage } from './staff-benefit-enrollment.page';
import { ShareModule } from 'src/app/share.module';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: StaffBenefitEnrollmentPage }])],
	declarations: [StaffBenefitEnrollmentPage],
})
export class StaffBenefitEnrollmentPageModule {}
