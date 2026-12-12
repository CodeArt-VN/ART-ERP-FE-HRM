import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AlertController, LoadingController, NavController, PopoverController } from '@ionic/angular/lazy';
import { PageBase } from 'src/app/page-base';
import { ApplicationUserService } from 'src/app/pages/ADMIN/.services/application-user.service';
import { CommonService } from 'src/app/services/core/common.service';
import { EnvService } from 'src/app/services/core/env.service';
import { CompareValidator } from 'src/app/services/util/validators';
import { ACCOUNT_ApplicationUserProvider, AddressService, DynamicScriptLoaderService } from 'src/app/services/custom/custom.service';
import { ApiSetting } from 'src/app/services/static/api-setting';
import { lib } from 'src/app/services/static/global-functions';
import {
	BRA_BranchProvider,
	HRM_Staff_ConcurrentPositionProvider,
	HRM_StaffFamilyProvider,
	HRM_StaffProvider,
	LIST_AddressSubdivisionProvider,
} from 'src/app/services/static/services.service';
import { thirdPartyLibs } from 'src/app/services/static/thirdPartyLibs';
import { environment } from 'src/environments/environment';

@Component({
	selector: 'app-staff-personnel-profile',
	templateUrl: './staff-personnel-profile.component.html',
	styleUrls: ['./staff-personnel-profile.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class StaffPersonnelProfileComponent extends PageBase {
	_item;
	isShowAddAddress = true;
	@Input() set data(value) {
		this._item = value;
	}
	@Input() hideBorder;
	avatarURL = 'assets/imgs/avartar-empty.jpg';
	hasBaseDropZoneOver = false;

	activePage = 'page-1';
	showLogout = false;
	loadingMap = false;

	passwordViewType = 'password';
	showRolesEdit = false;
	userAccount: any = {};
	changePasswordForm: FormGroup;
	//////////////////////
	roles = [];
	staffInRoles = [];
	staffInRole: any = {};
	openedFields = [];
	provinceDataSource: any;
	districtDataSource: any;

	minDOB = '';
	maxDOB = '';

	jobTitleList = [];
	departmentList = [];
	workAreaList = [];
	hrAddressTypeList = [];

	staffFamilyList: any = [];
	constructor(
		public pageProvider: HRM_StaffProvider,
		public staffConcurrentPositionProvider: HRM_Staff_ConcurrentPositionProvider,
		public branchProvider: BRA_BranchProvider,
		public addressSubdivisionProvider: LIST_AddressSubdivisionProvider,
		public staffFamily: HRM_StaffFamilyProvider,
		public urserProvider: ACCOUNT_ApplicationUserProvider,
		public popoverCtrl: PopoverController,
		public env: EnvService,
		public navCtrl: NavController,
		public route: ActivatedRoute,
		public httpClient: HttpClient,
		public dynamicScriptLoaderService: DynamicScriptLoaderService,

		public alertCtrl: AlertController,
		public formBuilder: FormBuilder,
		public cdr: ChangeDetectorRef,
		public loadingController: LoadingController,
		public commonService: CommonService,
		public applicationUserService: ApplicationUserService,
		public addressService: AddressService
	) {
		super();

		this.pageConfig.isDetailPage = true;
		this.pageConfig.isShowFeature = true;
		this.pageConfig.isFeatureAsMain = true;
		this.id = this.route.snapshot.paramMap.get('id');

		this.formGroup = formBuilder.group({
			IDBranch: new FormControl({ value: null, disabled: false }),
			Id: new FormControl({ value: '', disabled: true }),
			Code: new FormControl(),
			Name: new FormControl('', Validators.maxLength(512)),
			Remark: new FormControl(),
			CreatedBy: new FormControl({ value: '', disabled: true }),
			CreatedDate: new FormControl({ value: '', disabled: true }),
			ModifiedBy: new FormControl({ value: '', disabled: true }),
			ModifiedDate: new FormControl({ value: '', disabled: true }),

			IDDepartment: new FormControl('', Validators.required),
			IDJobTitle: new FormControl('', Validators.required),
			Company: [],
			Area: new FormControl(),

			Addresses: new FormArray([]),
			DeletedAddressFields: [[]],

			Families: new FormArray([]),
			DeletedFamilyFields: [[]],

			IsDisabled: new FormControl({ value: false, disabled: true }),
			LastName: new FormControl(),
			Title: new FormControl(),
			FirstName: new FormControl(),
			FullName: new FormControl('', Validators.required),
			ShortName: new FormControl(),
			Gender: new FormControl(),
			DOB: new FormControl(),
			PhoneNumber: new FormControl(),
			Email: new FormControl(),
			Address: new FormControl(),
			ImageURL: new FormControl(),
			IdentityCardNumber: new FormControl(),
			Domicile: new FormControl(),
			DateOfIssueID: new FormControl(),
			IssuedBy: new FormControl(),
			BackgroundColor: new FormControl(),
			Religion: new FormControl(),
			Ethnic: new FormControl(),
			MaritalStatus: new FormControl(),
			POD: new FormControl(),
			LeaveDaysAllocated: [],
			LeaveDaysUsed: [],
			LeaveDaysRemaining: [],
		});

		this.changePasswordForm = formBuilder.group({
			Email: ['', Validators.required],
			oldPassword: new FormControl(),
			newPassword: ['', Validators.compose([Validators.required, Validators.minLength(6)])],
			confirmPassword: ['', Validators.compose([Validators.required, CompareValidator.confirmPassword])],
		});
		this.changePasswordForm.controls['confirmPassword'].setParent(this.changePasswordForm);

		let cYear = new Date().getFullYear();
		this.minDOB = cYear - 70 + '-01-01';
		this.maxDOB = cYear - 16 + '-12-31';
	}

	preLoadData(event = null) {
		this.loadGGMap();
		Promise.all([this.env.getType('HRAddressType'), this.addressService.getAddressSubdivision(), this.staffFamily.read({ IDStaff: this.id })])
			.then((values: any) => {
				this.hrAddressTypeList = values[0];
				this.staffFamilyList = values[2].data;
				super.preLoadData(event);
			})
			.catch((err) => {
				super.preLoadData(event);
			});

		this.departmentList = [...this.env.branchList];
		this.refreshJobTitleList();
	}
	loadData(event) {
		this.item = this._item;
		this.loadedData(event);
	}
	async loadedData(event) {
		if (this.id && this.item) {
			this.avatarURL = environment.staffAvatarsServer + this.item.Code + '.jpg?t=' + new Date().getTime();
			this.item.DateOfIssueID = lib.dateFormat(this.item.DateOfIssueID, 'yyyy-mm-dd');
			this.urserProvider
				.getAnItem(this.item.Id, '')
				.then((ite) => {
					if (ite) {
						this.userAccount = ite;
						this.changePasswordForm.patchValue(this.userAccount);
						this.changePasswordForm.markAsPristine();
						this.cdr.detectChanges();
					} else {
						this.userAccount = {};
						this.userAccount.Id = '';
						this.changePasswordForm.reset();
					}
				})
				.catch((data) => {
					this.userAccount.Id = 0;
					this.changePasswordForm.reset();
				});
			// this.changeDepartment();
			setTimeout(() => {
				this.changeDepartment();
			}, 100);
			this.env.getBranch(this.item?.IDBranch).then((rs) => {
				console.log(rs);
			});

			if (this.item.Addresses?.length > 0) {
				this.item.Addresses = this.item.Addresses?.sort((a, b) => a.Sort - b.Sort);
				let groups = this.formGroup.get('Addresses') as FormArray;
				groups.clear();
				this.patchAddressesValue();
			}
			// if (this.staffFamilyList?.length > 0) {
			// 	let groups = this.formGroup.get('Families') as FormArray;
			// 	groups.clear();
			// 	this.patchFamilyValue();
			// }
		}

		//this.showRolesEdit = GlobalData.Profile.Roles.SYSRoles.indexOf('HOST') > -1;

		super.loadedData(event);

		// this.formGroup?.reset();
		// this.formGroup?.patchValue(this.item);
	}

	async saveChange() {
		this.saveChange2();
	}

	patchAddressesValue() {
		if (this.item.Addresses) {
			if (this.item.Addresses?.length) {
				for (let i of this.item.Addresses) {
					this.addAddress(i);
				}
			}

			if (!this.pageConfig.canEdit) {
				this.formGroup.controls.Addresses.disable();
			}
		}
	}

	patchFamilyValue() {
		for (let i of this.staffFamilyList) {
			this.addFamily(i);
		}

		if (!this.pageConfig.canEdit) {
			this.formGroup.controls.Families.disable();
		}
	}

	addAddress(address, markAsDirty = false) {
		// todo
		let groups = <FormArray>this.formGroup.controls.Addresses;
		let group = this.formBuilder.group({
			IDStaff: [this.formGroup.get('Id').value],
			Id: new FormControl(address?.Id),
			Type: [address?.Type],
			AddressLine1: [address?.AddressLine1, Validators.required],
			AddressLine2: [address?.AddressLine2],
			Country: [address?.Country],
			Province: [address?.Province],
			District: [address?.District],
			Ward: [address?.Ward],
			ZipCode: [address?.ZipCode],
			Lat: [address?.Lat],
			Long: [address?.Long],
			Contact: [address?.Contact],
			Phone1: [address?.Phone1],
			Phone2: [address?.Phone2],
			Remark: [address?.Remark],
			Sort: [address?.Sort],
		});
		groups.push(group);
		group.get('IDStaff').markAsDirty();
		group.get('Id').markAsDirty();
		if (groups.controls.find((d) => !d.get('Id').value)) {
			this.isShowAddAddress = false;
		} else this.isShowAddAddress = true;
	}

	addFamily(family, markAsDirty = false) {
		// todo
		let groups = <FormArray>this.formGroup.controls.Families;
		let group = this.formBuilder.group({
			Id: [family?.Id],
			Code: [family?.Code || ''],
			Name: [family?.Name || ''],
			Remark: [family?.Remark || ''],
			IDStaff: [this.formGroup.get('Id').value],
			Relative: [family?.Relative || ''],
			FirstName: [family?.FirstName || '', Validators.required],
			LastName: [family?.LastName || '', Validators.required],
			MiddleName: [family?.MiddleName || '', Validators.required],
			FullName: [family?.FullName || ''],
			ShortName: [family?.ShortName || ''],
			Gender: [family?.Gender || '', Validators.required],
			Age: [family?.Age || ''],
			DOB: [family?.DOB || '', Validators.required],
			IdentityCardNumber: [family?.IdentityCardNumber || '', Validators.required],
			DateOfIssueID: [family?.DateOfIssueID || '', Validators.required],
			PlaceOfIssueID: [family?.PlaceOfIssueID || '', Validators.required],
			DateOfExpiryID: [family?.DateOfExpiryID || '', Validators.required],
			PassportNumber: [family?.PassportNumber || ''],
			DateOfIssuePassport: [family?.DateOfIssuePassport || ''],
			DateOfExpiryPassport: [family?.DateOfExpiryPassport || ''],
			PlaceOfIssuePassport: [family?.PlaceOfIssuePassport || ''],
			TypeOfPassport: [family?.TypeOfPassport || ''],
			IDCountryOfIssuePassport: [family?.IDCountryOfIssuePassport || ''],
			IsDependent: [family?.IsDependent || ''],
			HomeAddress: [family?.HomeAddress || ''],
		});

		groups.push(group);
		group.get('IDStaff').markAsDirty();
		group.get('Id').markAsDirty();
	}

	bindName() {
		if (this.formGroup && this.formGroup.controls.FullName.value) {
			let names = this.formGroup.controls.FullName.value.split(' ');
			if (names.length > 1) {
				this.formGroup.controls.FirstName.setValue(names[names.length - 1]);
				this.formGroup.controls.LastName.setValue(names[0]);
				this.formGroup.controls.Name.setValue(names[names.length - 1] + ' ' + names[0]);
				this.formGroup.get('FirstName').markAsDirty();
				this.formGroup.get('LastName').markAsDirty();
				this.formGroup.get('Name').markAsDirty();
			}
			this.saveChange();
		}
	}

	changeAddress(e) {
		let groups = <FormArray>this.formGroup.controls.Addresses;
		let fg = groups.controls.find((d) => d.get('Id').value == e.Id) as FormGroup;
		if (fg) {
			Object.keys(fg.controls).forEach((key) => {
				if (fg.get(key) && fg.get(key).value !== e[key]) {
					fg.get(key).setValue(e[key]); // Update the value
					fg.get(key).markAsDirty(); // Mark the control as dirty if the value changed
				}
			});
			fg.get('Id').markAsDirty();
			this.saveChange();
		}
	}

	removeAddress(e) {
		let groups = <FormArray>this.formGroup.controls.Addresses;
		let fg = groups.controls.find((d) => d.get('Id').value == e.Id) as FormGroup;
		let index = groups.controls.indexOf(fg);
		if (e.Id > 0) {
			this.formGroup.get('DeletedAddressFields').setValue([e.Id]);
			this.formGroup.get('DeletedAddressFields').markAsDirty();
			this.saveChange();
		}
		groups.removeAt(index);
	}

	changeFamily(e) {
		let groups = <FormArray>this.formGroup.controls.Families;
		let fg = groups.controls.find((d) => d.get('Id').value == e.Id) as FormGroup;
		if (fg) {
			Object.keys(fg.controls).forEach((key) => {
				if (fg.get(key) && fg.get(key).value !== e[key]) {
					fg.get(key).setValue(e[key]); // Update the value
					fg.get(key).markAsDirty(); // Mark the control as dirty if the value changed
				}
			});
			fg.get('Id').markAsDirty();
			this.saveChange();
		}
	}

	removeFamily(e) {
		let groups = <FormArray>this.formGroup.controls.Families;
		let fg = groups.controls.find((d) => d.get('Id').value == e.Id) as FormGroup;
		let index = groups.controls.indexOf(fg);
		if (e.Id > 0) {
			this.formGroup.get('DeletedFamilyFields').setValue([e.Id]);
			this.formGroup.get('DeletedFamilyFields').markAsDirty();
			this.saveChange();
		}
		groups.removeAt(index);
	}

	changeDepartment(markAsDirty = false) {
		this.refreshJobTitleList();

		this.env.getType('WorkAreaType').then((result) => {
			this.workAreaList = [...result];
		});
		if (markAsDirty) {
			this.formGroup.get('IDJobTitle').setValue(null);
			this.formGroup.get('IDJobTitle').markAsDirty();
			this.saveChange();
		}
	}

	/** Full org tree for the job-title picker. Levels are rebuilt from IDParent so every ancestor stays visible. */
	refreshJobTitleList() {
		this.jobTitleList = (this.env.jobTitleList || []).map((item) => {
			const copy = { ...item };
			delete copy.levels;
			delete copy.level;
			return copy;
		});
	}

	markNestedNode(ls, Id) {
		ls.filter((d) => d.IDParent == Id).forEach((i) => {
			i.Flag = true;
			this.markNestedNode(ls, i.Id);
		});
	}

	changeLock() {
		this.userAccount.LockoutEnabled = !this.userAccount.LockoutEnabled;
		if (this.userAccount.LockoutEnabled) {
			this.env.showMessage('Account has been locked, cannot log in', 'warning');
		} else {
			this.env.showMessage('Account functions normally', 'warning');
		}
		this.urserProvider.save(this.userAccount).then(() => {
			this.env.publishEvent({ Code: 'changeAccount' });
		});
	}

	changeRole(role) {}

	checkRole(role) {
		return false;
	}

	//https://www.google.com/maps/dir/?api=1&origin=10.764310,106.764643&destination=10.764310,106.764643&waypoints=10.7830526,106.94224159999999|10.791549,107.07479179999996|10.7915375,107.0749568|10.7922551,107.0781187|10.725809,107.05181330000005|10.7897802,107.10178040000005
	//https://www.google.com/maps/dir/10.7830526,106.94224159999999/10.791549,107.07479179999996/10.7915375,107.0749568/10.7922551,107.0781187/10.725809,107.05181330000005/10.7897802,107.10178040000005

	onFileSelected() {}

	selectFile() {}

	fileOverBase(e) {}

	async createAccount() {
		if (this.submitAttempt) {
			return;
		}
		if (!this.changePasswordForm.valid) {
			this.env.showMessage('Please recheck information highlighted in red above', 'warning');
		} else {
			this.submitAttempt = true;
			const loading = await this.loadingController.create({
				cssClass: 'my-custom-class',
				message: 'Đang dữ liệu...',
			});
			await loading.present().then(() => {
				this.userAccount.Id = '';
				//this.userAccount.Email = this.item.Email;
				this.userAccount.FullName = this.item.FullName;
				this.userAccount.Avatar = 'Uploads/HRM/Staffs/Avatars/' + this.item.Id + '.jpg';
				this.userAccount.PhoneNumber = this.item.PhoneNumber;
				console.log(this.item);
				this.userAccount.Address = this.item.Address;
				this.userAccount.StaffID = this.item.Id;
				this.userAccount.PartnerID = this.item.IDPartner;
				this.userAccount.Password = this.changePasswordForm.controls.newPassword.value; //UserName => Password on server
				// this.userAccount.SYSRoles = ['Staff'];
				let userAccount = this.userAccount;
				this.urserProvider
					.save(userAccount)
					.then((newId: any) => {
						console.log(this);

						userAccount.Id = newId;
						if (userAccount.Email != this.item.Email) {
							this.item.Email = userAccount.Email;
						}

						this.env.showMessage('Account created {value}', 'success', userAccount.Email);
						if (loading) loading.dismiss();
						this.changePasswordForm.markAsPristine();
						this.cdr.detectChanges();
					})
					.catch((err) => {
						if (loading) loading.dismiss();
						// this.env.showErrorMessage(err);
						this.cdr.detectChanges();
					})
					.finally(() => (this.submitAttempt = false));
			});
		}
	}

	async resetPassword() {
		this.env.showMessage('Account created {value}', 'success', this.userAccount.Email);
		return;
		if (!this.changePasswordForm.valid) {
			this.env.showMessage('Please recheck information highlighted in red above', 'danger');
		} else {
			const loading = await this.loadingController.create({
				cssClass: 'my-custom-class',
				message: 'Đang dữ liệu...',
			});

			await loading.present().then(() => {
				this.urserProvider
					.resetPassword(this.userAccount.Id, this.changePasswordForm.controls.newPassword.value, this.changePasswordForm.controls.confirmPassword.value)
					.then((savedItem: any) => {
						this.env.showMessage('Password changed', 'success');

						this.cdr.detectChanges();
						this.changePasswordForm.markAsPristine();
						if (loading) loading.dismiss();
					})
					.catch((err) => {
						if (err._body.indexOf('confirmation password do not match') > -1) {
							this.env.showMessage('log-in password does not match', 'danger');
						} else if (err._body.indexOf('least 6 characters') > -1) {
							this.env.showMessage('Password must contain more than 6 characters', 'danger');
						} else {
							this.env.showMessage('Cannot save, please try again', 'danger');
						}
						if (loading) loading.dismiss();
						this.cdr.detectChanges();
					});
			});
		}
	}

	async changeEmail() {
		this.env.showPrompt('Changing the staff email will delete their account. Do you want to continue?', null, 'Delete').then((_) => {
			this.env
				.showLoading('Please wait for a few moments', this.applicationUserService.deleteAccount(this.userAccount.Id))
				.then((_) => {
					this.env.showMessage('Saved changed', 'success');
					this.refresh();
				})
				.catch((err) => {
					this.env.showMessage('Cannot save, please try again', 'danger');
				});
		});
	}

	loadGGMap() {
		if (!this.env.isMapLoaded) {
			this.dynamicScriptLoaderService
				.loadResources(thirdPartyLibs.ggMap.source)
				.then(() => {
					this.env.isMapLoaded = true;
				})
				.catch((error) => console.error('Error loading script', error));
		}
	}

	savedChange(savedItem = null, form = this.formGroup) {
		super.savedChange(savedItem, form);
		let groups = <FormArray>this.formGroup.controls.Addresses;
		let idsBeforeSaving = new Set(groups.controls.map((g) => g.get('Id').value));
		this.item = savedItem;
		if (this.item.Addresses?.length > 0) {
			let newIds = new Set(this.item.Addresses.map((i) => i.Id));
			const diff = [...newIds].filter((item) => !idsBeforeSaving.has(item));
			if (diff?.length > 0) {
				groups.controls
					.find((d) => d.get('Id').value == null)
					?.get('Id')
					.setValue(diff[0]);
			}
		}
		if (groups.controls.find((d) => !d.get('Id').value)) {
			this.isShowAddAddress = false;
		} else this.isShowAddAddress = true;
	}
}
