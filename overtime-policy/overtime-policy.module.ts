import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OvertimePolicyPage } from './overtime-policy.page';
import { ShareModule } from 'src/app/share.module';
// import { OvertimeRequestModalPage } from '../overtime-request-modal/overtime-request-modal.page';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: OvertimePolicyPage }])],
	declarations: [OvertimePolicyPage],
})
export class OvertimePolicyPageModule {}
