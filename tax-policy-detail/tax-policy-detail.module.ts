import { IonicModule } from '@ionic/angular/lazy';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShareModule } from 'src/app/share.module';
import { TaxPolicyDetailPage } from './tax-policy-detail.page';

@NgModule({
	imports: [IonicModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: TaxPolicyDetailPage }])],
	declarations: [TaxPolicyDetailPage],
})
export class TaxPolicyDetailPageModule {}
