import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShareModule } from 'src/app/share.module';
import { OvertimeRequestPage } from '../overtime-request/overtime-request.page';

@NgModule({
    imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: OvertimeRequestPage }])],
    declarations: [OvertimeRequestPage],
})
export class OvertimeRequestPageModule {}
