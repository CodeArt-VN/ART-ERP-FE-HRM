import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';

import { ShareModule } from 'src/app/share.module';
import { StaffTimeOffRequestPage } from './staff-time-off-request.page';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: StaffTimeOffRequestPage }])],
	declarations: [StaffTimeOffRequestPage],
})
export class StaffTimeOffRequestPageModule {}
