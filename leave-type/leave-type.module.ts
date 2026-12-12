import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { ShareModule } from 'src/app/share.module';
import { LeaveTypePage } from './leave-type.page';

@NgModule({
	imports: [IonicModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: LeaveTypePage }])],
	declarations: [LeaveTypePage],
})
export class LeaveTypePageModule {}
