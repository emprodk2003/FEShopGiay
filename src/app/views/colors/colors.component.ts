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
  AdminApiColorAdminApiClient,
  CategoryDto,
  ColorDto,
  CreateUpdateCategoryRequest,
  CreateUpdateColorRequest,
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
  environment.API_URL + '/api/admin/ColorAdmin/';

@Component({
  selector: 'app-colors',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NgIf,
    TranslateModule,
    TableModule,
    DialogModule,
    RippleModule,
    ButtonModule,
    ToastModule,
    ToolbarModule,
    ConfirmDialogModule,
    InputTextareaModule,
    CommonModule,
    ChipModule,
    InputTextareaModule,
    //FileUploadModule,
    //SelectModule,
    TagModule,
    //RadioButtonModule,
    //RatingModule,
    PaginatorModule,
    InputTextModule,
    InputNumberModule,
    IconFieldModule,
    InputIconModule,
    CurrencyFormatPipe,
    FormatDateTimePipe
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './colors.component.html',
  styleUrl: './colors.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ColorsComponent implements AfterViewInit, OnInit, OnDestroy{
  private ngUnsubscribe = new Subject<void>();
  loading = false;

  viewColorDialog: boolean = false;

  createColorDialog: boolean = false;

  editColorDialog: boolean = false;

  colors!: ColorDto[];

  color!: ColorDto;

  selectedColors!: ColorDto[] | null;

  submitted: boolean = false;

  statuses!: any[];

  first = 0;
  keySearch: string = '';
  pageIndex: number = 1;
  pageSize: number = 10;
  totalRecords: number = 0;

  createColorFormGroup: FormGroup;
  editColorDtoFormGroup: FormGroup;

  constructor(
    private fb: FormBuilder,
    private colorService: AdminApiColorAdminApiClient,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private alertService: AlertService,
    private broadCastService: BroadcastService,
    private changeDetector: ChangeDetectorRef,
  ) {
    this.createColorFormGroup = this.fb.group({
      colorName: ['', Validators.required],
      
    });

    this.editColorDtoFormGroup = this.fb.group({
      colorName: ['', Validators.required],
      
    });
  }

  fetchColorPaging(
    keySearch: string = null,
    pageIndex: number = 1,
    pageSize: number = 10
  ) {
    this.colorService
      .getColorByProductIdPaging(keySearch, pageIndex, pageSize)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.colors = res.data;
          this.totalRecords = res.totalCount;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  ngOnInit(): void {
    this.fetchColorPaging(null, this.pageIndex, this.pageSize);
    this.broadCastService.httpError.asObservable().subscribe((values) => {
      this.loading = false;
      this.changeDetector.detectChanges();
    });
  };

  ngOnDestroy(): void {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
  }

  hideDialog() {
    this.viewColorDialog = false;
    this.submitted = false;
  }

  ngAfterViewInit(): void {

  }

  showCreateColorDialog() {
    this.createColorFormGroup.controls['colorName'].setValue('');
    this.createColorDialog = true;
  }


  viewColor(ColorDto: ColorDto) {

    this.colorService
      .getColorById(ColorDto.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.color = ColorDto;
          this.viewColorDialog = true;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  deleteSelectedOrders() {
    //this.confirmationService.confirm({
    //    message: 'Are you sure you want to delete the selected products?',
    //    header: 'Confirm',
    //    icon: 'pi pi-exclamation-triangle',
    //    accept: () => {
    //        this.products = this.products.filter((val) => !this.selectedProducts?.includes(val));
    //        this.selectedProducts = null;
    //        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
    //    }
    //});
  }
  hideCreateColorDialog() {
    this.createColorDialog = false;

  }
  hideEditColorDialog() {
    this.editColorDialog = false;

  }
  createColorForm() {
    var request: CreateUpdateColorRequest = new CreateUpdateColorRequest({
      colorName: this.createColorFormGroup.controls['colorName'].value,

    });
    this.colorService.createColor(request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Create data success');
          this.fetchColorPaging(null, this.pageIndex, this.pageSize);
          this.hideCreateColorDialog();
          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }

  editColor(ColorDto: ColorDto) {
    
    this.colorService
      .getColorById(ColorDto.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: ColorDto) => {
          this.color = ColorDto;
          this.editColorDialog = true;
          this.editColorDtoFormGroup.controls['colorName'].setValue(res.colorName);

        },
        error: (error: any) => {

        },
      });
  }
  editColorForm() {
    var request: CreateUpdateColorRequest = new CreateUpdateColorRequest({
      colorName: this.editColorDtoFormGroup.controls['colorName'].value,

    });
    this.colorService.updateColor(this.color.id, request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Edit data success');
          this.fetchColorPaging(null, this.pageIndex, this.pageSize);
          this.hideCreateColorDialog();
          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }

  // Paging
  pageChange(event: PaginatorState) {
    this.pageIndex = event.page + 1;
    this.pageSize = event.rows;
    this.fetchColorPaging(null, this.pageIndex, this.pageSize);
  }
}
