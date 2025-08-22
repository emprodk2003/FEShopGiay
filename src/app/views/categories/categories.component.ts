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
  selector: 'app-categories',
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
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CategoriesComponent implements AfterViewInit, OnInit, OnDestroy {
  private ngUnsubscribe = new Subject<void>();
  loading = false;

  viewCategoryDialog: boolean = false;

  createCategorynDialog: boolean = false;

  editCategoryDialog: boolean = false;

  categories!: CategoryDto[];

  category!: CategoryDto;

  selectedCategories!: CategoryDto[] | null;

  submitted: boolean = false;

  statuses!: any[];

  first = 0;
  keySearch: string = '';
  pageIndex: number = 1;
  pageSize: number = 10;
  totalRecords: number = 0;

  createCategoryFormGroup: FormGroup;
  editCategoryDtoFormGroup: FormGroup;

  constructor(
    private fb: FormBuilder,
    private categoryService: AdminApiCategoryAdminApiClient,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private alertService: AlertService,
    private broadCastService: BroadcastService,
    private changeDetector: ChangeDetectorRef,
  ) {
    this.createCategoryFormGroup = this.fb.group({
      categoryName: ['', Validators.required],
      categoryDisplay: [true]
    });

    this.editCategoryDtoFormGroup = this.fb.group({
      categoryName: ['', Validators.required],
      categoryDisplay: [true]
    });
  }

  fetchCategoryPaging(
    keySearch: string = null,
    pageIndex: number = 1,
    pageSize: number = 10
  ) {
    this.categoryService
      .getCategoryNormalPaging(keySearch, pageIndex, pageSize)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.categories = res.data;
          this.totalRecords = res.totalCount;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  ngOnInit(): void {
    this.fetchCategoryPaging(null, this.pageIndex, this.pageSize);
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
    this.viewCategoryDialog = false;
    this.submitted = false;
  }

  ngAfterViewInit(): void {

  }

  showCreateCategoryDialog() {
    this.createCategoryFormGroup.controls['categoryName'].setValue('');
    this.createCategorynDialog = true;
  }


  viewCategory(CategoryDto: CategoryDto) {

    this.categoryService
      .getCategoryById(CategoryDto.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.category = CategoryDto;
          this.viewCategoryDialog = true;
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
  hideCreateCategoryDialog() {
    this.createCategorynDialog = false;

  }
  hideEditCategoryDialog() {
    this.editCategoryDialog = false;

  }
  createCategoryForm() {
    var request: CreateUpdateCategoryRequest = new CreateUpdateCategoryRequest({
      categoryName: this.createCategoryFormGroup.controls['categoryName'].value,

    });
    this.categoryService.createCategory(request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Create data success');
          this.fetchCategoryPaging(null, this.pageIndex, this.pageSize);
          this.hideCreateCategoryDialog();
          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }

  editCategory(CategoryDto: CategoryDto) {
    
    this.categoryService
      .getCategoryById(CategoryDto.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: CategoryDto) => {
          this.category = CategoryDto;
          this.editCategoryDialog = true;
          this.editCategoryDtoFormGroup.controls['categoryName'].setValue(res.categoryName);

        },
        error: (error: any) => {

        },
      });
  }
  editCategoryForm() {
    var request: CreateUpdateCategoryRequest = new CreateUpdateCategoryRequest({
      categoryName: this.editCategoryDtoFormGroup.controls['categoryName'].value,

    });
    this.categoryService.updateCategory(this.category.id, request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Edit data success');
          this.fetchCategoryPaging(null, this.pageIndex, this.pageSize);
          this.hideCreateCategoryDialog();
          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }

  hideCategory(CategoryDto: CategoryDto) {
    debugger;
    this.categoryService
      .updateCategoryDisplay(CategoryDto.id, false)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.fetchCategoryPaging(null, this.pageIndex, this.pageSize);
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });

  }

  showCategory(CategoryDto: CategoryDto) {
debugger;
    this.categoryService
      .updateCategoryDisplay(CategoryDto.id, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.fetchCategoryPaging(null, this.pageIndex, this.pageSize);
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }
  // Paging
  pageChange(event: PaginatorState) {
    this.pageIndex = event.page + 1;
    this.pageSize = event.rows;
    this.fetchCategoryPaging(null, this.pageIndex, this.pageSize);
  }
}
