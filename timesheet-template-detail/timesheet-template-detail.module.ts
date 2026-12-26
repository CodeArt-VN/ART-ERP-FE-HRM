import { IonicStandaloneModule } from '@app/ionic-standalone';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ShareModule } from 'src/app/share.module';
import { TimesheetTemplateDetailPage } from './timesheet-template-detail.page';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ReactiveFormsModule, ShareModule],
	declarations: [TimesheetTemplateDetailPage],
	exports: [TimesheetTemplateDetailPage],
})
export class TimesheetTemplateDetailPageModule {}
