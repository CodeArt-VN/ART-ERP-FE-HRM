import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';
import { ShareModule } from 'src/app/share.module';
import { StaffContractDetailPage } from './staff-contract-detail.page';

const routes: Routes = [
	{
		path: '',
		component: StaffContractDetailPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicModule, ReactiveFormsModule, ShareModule, RouterModule.forChild(routes)],
	declarations: [StaffContractDetailPage],
})
export class StaffContractDetailPageModule {}
