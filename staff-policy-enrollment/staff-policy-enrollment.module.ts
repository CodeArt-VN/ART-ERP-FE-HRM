import { IonicModule } from '@ionic/angular/lazy';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StaffPolicyEnrollmentPage } from './staff-policy-enrollment.page';
import { ShareModule } from 'src/app/share.module';

@NgModule({
	imports: [IonicModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: StaffPolicyEnrollmentPage }])],
	declarations: [StaffPolicyEnrollmentPage],
})
export class StaffPolicyEnrollmentPageModule {}
