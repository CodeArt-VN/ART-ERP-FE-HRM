import { ChangeDetectorRef, Component, ChangeDetectionStrategy } from '@angular/core';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import { PageBase } from 'src/app/page-base';
import { Location } from '@angular/common';
import { FormBuilder } from '@angular/forms';
import { HRM_PayrollTemplateService } from '../.services/hrm-payroll-template.service';

@Component({
	selector: 'app-payroll-template',
	templateUrl: 'payroll-template.page.html',
	styleUrls: ['payroll-template.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class PayrollTemplatePage extends PageBase {
	constructor(
		public pageProvider: HRM_PayrollTemplateService,
		public modalController: ModalController,
		public formBuilder: FormBuilder,
		public popoverCtrl: PopoverController,
		public alertCtrl: AlertController,
		public loadingController: LoadingController,
		public env: EnvService,
		public navCtrl: NavController,
		public cdr: ChangeDetectorRef,
		public location: Location
	) {
		super();
	}

	async copy() {
		let ids = this.selectedItems.map((i) => i.Id);
		this.pageProvider.copyPayrollTemplate(ids).then((res) => {
			this.env.showMessage('Copy succesfully', 'success');
			super.refresh();
		});
	}
}
