import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { CasualLabourRegisterPage } from './casual-labour-register.page';

const routes: Routes = [
	{
		path: '',
		component: CasualLabourRegisterPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, ShareModule, RouterModule.forChild(routes)],
	declarations: [CasualLabourRegisterPage],
})
export class CasualLabourRegisterPageModule {}
