import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  KTDataTable,
  KTDataTableConfigInterface,
  KTDataTableDataInterface,
  KTDataTableInterface,
} from '../../../metronic/core/components/datatable';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgIf } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { AlertService } from '../../services/common/alert.service';
import { BroadcastService } from '../../services/common/boardcast.service';
import {
  AdminApiCategoryAdminApiClient,
  CategoryDto,
  CreateUpdateCategoryRequest,
} from '../../services/admin-api.service.generated';
import { TranslateModule, TranslateService } from '@ngx-translate/core';


import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { CommonModule } from '@angular/common';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { ChipModule } from 'primeng/chip';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';
import { FormatDateTimePipe } from '../../pipes/format-datetime.pipe';
import { TagModule } from 'primeng/tag';
const apiUrl: string =
  environment.API_URL + '/api/admin/CategoryAdmin/category-paging';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss'
})
export class NotificationsComponent {

}
