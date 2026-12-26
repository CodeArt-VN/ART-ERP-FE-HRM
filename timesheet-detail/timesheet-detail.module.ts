import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicStandaloneModule } from '@app/ionic-standalone';

import { TimesheetDetailPageRoutingModule } from './timesheet-detail-routing.module';

import { TimesheetDetailPage } from './timesheet-detail.page';
import { ShareModule } from 'src/app/share.module';

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, ShareModule, TimesheetDetailPageRoutingModule],
	declarations: [TimesheetDetailPage],
})
export class TimesheetDetailPageModule {}
