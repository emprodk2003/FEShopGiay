import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { LoadingComponent } from '../../components/loading/loading.component';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TokenStorageService } from '../../services/common/token-storage.service';
import {
  //AccountViaDto,
  // AdminApiAccountViaAdminApiClient,
  AdminApiCategoryAdminApiClient,
  AdminApiColorAdminApiClient,
  AdminApiProductAdminApiClient,
  AdminApiSizeAdminApiClient,
  CategoryDto,
  ColorDto,
  CreateColorByProduct,
  CreateSizeRequest,
  CreateUpdateProductRequest,
  ProductDto,
  SizeDto,
} from '../../services/admin-api.service.generated';
import { AlertService } from '../../services/common/alert.service';
import { BroadcastService } from '../../services/common/boardcast.service';
//import { AccountViasComponent } from '../account-vias/account-vias.component';
import { TableModule } from 'primeng/table';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { InputTextModule } from 'primeng/inputtext';
import { RippleModule } from 'primeng/ripple';
import { TagModule } from 'primeng/tag';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';
import { FormatDateTimePipe } from '../../pipes/format-datetime.pipe';
import { environment } from '../../../environments/environment';
const apiUrl: string =
  environment.API_URL + '/api/admin/ProductAdmin/product-paging';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    LoadingComponent,
    NgIf,
    NgFor,
    TranslateModule,
    //AccountViasComponent,
    TableModule,
    CommonModule,
    IconFieldModule,
    InputIconModule,
    PaginatorModule,
    DialogModule,
    ButtonModule,
    ConfirmDialogModule,
    InputTextareaModule,
    InputTextModule,
    RippleModule,
    TagModule,
    CurrencyFormatPipe,
    FormatDateTimePipe,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements AfterViewInit, OnInit, OnDestroy {
  [x: string]: any;
  private ngUnsubscribe = new Subject<void>();
  loading = false;

  getCategory: CategoryDto[] = [];

  createProductDialog: boolean = false;
  editProductDialog: boolean = false;
  viewProductDialog: boolean = false;
  editManagerAccountsDialog: boolean = false;
  importColorDialog: boolean = false;
  importSizeDialog: boolean = false;
  editManagerSizesDialog: boolean = false;

  selectedSizes!: SizeDto[] | null;
  products!: ProductDto[];
  getproduct: ProductDto[] = [];
  product!: ProductDto;

  selectedProducts!: ProductDto[] | null;

  //accounts!: AccountViaDto[];
  selectedSize!: SizeDto[] | null;
  sizes!: SizeDto[];
  size!: SizeDto;
  getColor: ColorDto[] = [];
  selectedColors!: ColorDto[] | null;
  colors!: ColorDto[];

  first = 0;
  keySearch: string = '';
  pageIndex: number = 1;
  pageSize: number = 10;
  totalRecords: number = 0;

  keyAccountSearch: string = '';
  pageAccountIndex: number = 1;
  pageAccountSize: number = 10;
  totalAccountRecords: number = 0;

  keySizeSearch: string = '';
  pageSizeIndex: number = 1;
  pageSizeSize: number = 10;
  totalSizeRecords: number = 0;

  createProductFormGroup: FormGroup;
  editProductFormGroup: FormGroup;

  importSizeFrom: FormGroup;
  imageFile: File | null = null;
  constructor(
    private fb: FormBuilder,
    private tokenSerivce: TokenStorageService,
    private productService: AdminApiProductAdminApiClient,
    private categoryService: AdminApiCategoryAdminApiClient,
    // private accountService: AdminApiAccountViaAdminApiClient,
    private sizeService: AdminApiSizeAdminApiClient,
    private colorService: AdminApiColorAdminApiClient,
    private alertService: AlertService,
    private broadCastService: BroadcastService,
    private changeDetector: ChangeDetectorRef,
    private translate: TranslateService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {
    this.editProductFormGroup = this.fb.group({
      productName: ['', Validators.required],
      productCategory: ['', Validators.required],
      productDisplay: [true],
      productPrice: [''],
      productImage: [''],
      productQuantity: ['']
    });

    this.createProductFormGroup = this.fb.group({
      productName: ['', Validators.required],
      productCategory: ['', Validators.required],
      productDisplay: [true],
      productPrice: [''],
      productImage: [''],
      productQuantity: ['']
    });

    this.importSizeFrom = this.fb.group({
      sizeName: ['', Validators.required],
      sizeColor: ['', Validators.required],
      sizeQuantity: [''],
    });
  }

  fetchProductsPaging(
    keySearch: string = null,
    pageIndex: number = 1,
    pageSize: number = 10
  ) {
    this.productService
      .getProductPaging(keySearch, pageIndex, pageSize)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.products = res.data;
          this.totalRecords = res.totalCount;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  fetchColorsPaging(
    keySearch: string = null, input: string, pageIndex: number = 1, pageSize: number = 10) {
    this.colorService
      .getColorByProductIdPaging(
        keySearch,
        pageIndex,
        pageSize
      )
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.colors = res.data;
          this.totalAccountRecords = res.totalCount;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  fetchSizesPaging(
    productId: string = null,
    keySearch: string = null,
    pageIndex: number = 1,
    pageSize: number = 10
  ) {
    this.sizeService
      .getSizeByProductIdPaging(
        productId,
        keySearch,
        pageIndex,
        pageSize
      )
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.sizes = res.data;
          this.totalAccountRecords = res.totalCount;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  ngOnInit(): void {
    this.fetchProductsPaging(null, this.pageIndex, this.pageSize);

    this.categoryService
      .getCategory()
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: CategoryDto[]) => {
          this.getCategory = res;
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });

    this.colorService
      .getColor()
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: ColorDto[]) => {
          this.getColor = res;
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });


    this.broadCastService.httpError.asObservable().subscribe((values) => {
      this.loading = false;
      this.changeDetector.detectChanges();
    });
  }

  ngAfterViewInit(): void { }

  ngOnDestroy(): void {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
  }

  createProductForm() {
    
    var request: CreateUpdateProductRequest = new CreateUpdateProductRequest({
      productName: this.createProductFormGroup.controls['productName'].value,
      categoryId: this.createProductFormGroup.controls['productCategory'].value,
      displayProduct: true,
      price: +this.createProductFormGroup.controls['productPrice'].value,
      image: this.createProductFormGroup.controls['productImage'].value,
      quantity: this.createProductFormGroup.controls['productQuantity'].value
    });
   
    this.productService
      .createProduct(request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Create data success');
          this.fetchProductsPaging(null, this.pageIndex, this.pageSize);
          this.hideCreateProductDialog();
          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }
  onFileChange(event: any): void {
    if (event.target.files && event.target.files[0]) {
      this.imageFile = event.target.files[0];
    }
  }
  editProductForm() {
    var request: CreateUpdateProductRequest = new CreateUpdateProductRequest({
      productName: this.editProductFormGroup.controls['productName'].value,
      categoryId: this.editProductFormGroup.controls['productCategory'].value,
      displayProduct: true,
      price: +this.editProductFormGroup.controls['productPrice'].value,
      image: this.editProductFormGroup.controls['productImage'].value,
      quantity: this.editProductFormGroup.controls['productQuantity'].value
    });

    this.productService
      .updateProduct(this.product.id, request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Update data success');
          this.fetchProductsPaging(null, this.pageIndex, this.pageSize);
          this.hideEditProductDialog();
          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }

  searchProduct(event: Event) {
    const input = (event.target as HTMLInputElement).value.toLowerCase();
    this.fetchProductsPaging(input, this.pageIndex, this.pageSize);
  }

  searchAccounts(event: Event) {
    const input = (event.target as HTMLInputElement).value.toLowerCase();
    this.fetchColorsPaging(
      this.product.id,
      input,
      this.pageAccountIndex,
      this.pageAccountSize
    );
  }

  viewProduct(productDto: ProductDto) {

    this.productService
      .getProductById(productDto.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.product = productDto;
          this.viewProductDialog = true;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }
  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe({
          next: (res) => {
            this.alertService.showSuccess('Delete data success');
            this.fetchProductsPaging(null, this.pageIndex, this.pageSize);

            this.loading = false;
            this.changeDetector.detectChanges();
          },
          error: (error: any) => {
            this.alertService.showError('Failed create data');
            this.loading = false;
          },
        });
    }
  }
  editProduct(productDto: ProductDto) {
    this.productService
      .getProductById(productDto.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: ProductDto) => {
          this.product = productDto;
          this.editProductDialog = true;

          this.editProductFormGroup.controls['productName'].setValue(res.productName);
          this.editProductFormGroup.controls['productCategory'].setValue(
            res.category.id
          );
          this.editProductFormGroup.controls['productPrice'].setValue(
            res.price
          );
          this.editProductFormGroup.controls['productImage'].setValue(res.image);
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  hideProduct(productDto: ProductDto) {
    // this.productService
    //   .updateProductDisplay(productDto.id, false)
    //   .pipe(takeUntil(this.ngUnsubscribe))
    //   .subscribe({
    //     next: (res) => {
    //       this.fetchProductsPaging(null, this.pageIndex, this.pageSize);
    //     },
    //     error: (error: any) => {
    //       //this.alertService.showError('Lấy thông tin danh mục thất bại');
    //       //this.loading = false;
    //     },
    //   });
  }

  showProduct(productDto: ProductDto) {
    // this.productService
    //   .updateProductDisplay(productDto.id, true)
    //   .pipe(takeUntil(this.ngUnsubscribe))
    //   .subscribe({
    //     next: (res) => {
    //       this.fetchProductsPaging(null, this.pageIndex, this.pageSize);
    //     },
    //     error: (error: any) => {
    //       //this.alertService.showError('Lấy thông tin danh mục thất bại');
    //       //this.loading = false;
    //     },
    //   });
  }
  editManagerSize(productDto: ProductDto) {
    this.fetchSizesPaging(
      productDto.id,
      null,
      this.pageSizeIndex,
      this.pageSizeSize
    );
    this.editManagerSizesDialog = true;
  }

  editManagerAccounts(productDto: ProductDto) {
    this.fetchColorsPaging(
      productDto.id,
      null,
      this.pageAccountIndex,
      this.pageAccountSize
    );
    this.editManagerAccountsDialog = true;
  }
  importSize(productDto: ProductDto) {
    this.importSizeFrom.controls['sizeName'].setValue('');
    this.importSizeFrom.controls['sizeColor'].setValue('');
    this.importSizeFrom.controls['sizeQuantity'].setValue('');
    this.product = productDto;
    this.importSizeDialog = true;

  }

  importSizeFormSubmit() {
    var request: CreateSizeRequest = new CreateSizeRequest({
      sizeName: this.importSizeFrom.controls['sizeName'].value,
      colorId: this.importSizeFrom.controls['sizeColor'].value,
      quantity: this.importSizeFrom.controls['sizeQuantity'].value
    });
    this.sizeService
      .createSizeByProductId(this.product.id, request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Update data success');

          this.fetchSizesPaging(
            this.product.id,
            null,
            this.pageSizeIndex,
            this.pageSizeSize
          );
          this.hideImportSizeDialog();
          this.fetchProductsPaging(null, this.pageIndex, this.pageSize);

          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }


  hideViewProductDialog() {
    this.viewProductDialog = false;
  }

  showCreateProductDialog() {
    this.createProductFormGroup.controls['productName'].setValue('');
    this.createProductFormGroup.controls['productCategory'].setValue('');
    this.createProductFormGroup.controls['productPrice'].setValue('');
    this.createProductFormGroup.controls['productImage'].setValue('');
    this.createProductFormGroup.controls['productQuantity'].setValue('');

    this.createProductDialog = true;
  }

  hideCreateProductDialog() {
    this.createProductDialog = false;
  }

  hideEditProductDialog() {
    this.editProductDialog = false;
  }

  hideEditManagerAccountsDialog() {
    this.editManagerAccountsDialog = false;
  }
  hideEditManagerSizesDialog() {
    this.editManagerSizesDialog = false;
  }
  hideImportColorDialog() {
    this.importColorDialog = false;
  }
  hideImportSizeDialog() {
    this.importSizeDialog = false;
  }

  // Paging
  pageChange(event: PaginatorState) {
    this.pageIndex = event.page + 1;
    this.pageSize = event.rows;
    this.fetchProductsPaging(null, this.pageIndex, this.pageSize);
  }

  pageAccountChange(event: PaginatorState) {
    this.pageAccountIndex = event.page + 1;
    this.pageAccountSize = event.rows;
    this.fetchColorsPaging(
      this.product.id,
      null,
      this.pageAccountIndex,
      this.pageAccountSize
    );
  }

  pageSizeChange(event: PaginatorState) {
    this.pageSizeIndex = event.page + 1;
    this.pageSizeSize = event.rows;
    this.fetchSizesPaging(
      this.product.id,
      null,
      this.pageSizeIndex,
      this.pageSizeSize
    );
  }
}
