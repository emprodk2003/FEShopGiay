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
  AdminApiOrderApiClient,
  AdminApiProductAdminApiClient,
  AdminApiSizeAdminApiClient,
  CategoryDto,
  ColorDto,
  OrderDto,
  OrderDetailsDto,
  CreateColorByProduct,
  CreateOrderBuyRequest,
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
  selector: 'app-orderbuyer',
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
  templateUrl: './orderbuyer.component.html',
  styleUrl: './orderbuyer.component.scss'
})
export class OrderbuyerComponent implements AfterViewInit, OnInit, OnDestroy {
    [x: string]: any;
    private ngUnsubscribe = new Subject<void>();
    loading = false;
  
    getCategory: CategoryDto[] = [];
    getSize: SizeDto[] = [];
  
    createProductDialog: boolean = false;
    createOrderBuyerDialog: boolean = false;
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
    orderbuyer!:OrderDetailsDto;
  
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

    createOrderBuyerFormGroup: FormGroup;

    constructor(
      private fb: FormBuilder,
      private tokenSerivce: TokenStorageService,
      private productService: AdminApiProductAdminApiClient,
      private categoryService: AdminApiCategoryAdminApiClient,
       private orderBuyerService: AdminApiOrderApiClient,
      private sizeService: AdminApiSizeAdminApiClient,
      private colorService: AdminApiColorAdminApiClient,
      private alertService: AlertService,
      private broadCastService: BroadcastService,
      private changeDetector: ChangeDetectorRef,
      private translate: TranslateService,
      private messageService: MessageService,
      private confirmationService: ConfirmationService
    ) {
     
  
      this.createOrderBuyerFormGroup = this.fb.group({
        productName: ['', Validators.required],
        sizeName: ['', Validators.required],
        colorName: [''],
        productQuantity:[{ value: null, disabled: true }],
        images: [''],
        amount: [''],
        price:[''],
        address: [''],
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

        this.sizeService
        .getSize()
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe({
          next: (res: SizeDto[]) => {
            this.getSize = res;
          },
          error: (error: any) => {
            this.alertService.showError('Failed create data');
            this.loading = false;
          },
        });

        this.productService
        .getProduct()
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe({
          next: (res: ProductDto[]) => {
            this.getproduct = res;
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
    showCreateOrderDialog() {
      this.createOrderBuyerFormGroup.controls['productName'].setValue('');
      this.createOrderBuyerFormGroup.controls['sizeName'].setValue('');
      this.createOrderBuyerFormGroup.controls['colorName'].setValue('');
     // this.createOrderBuyerFormGroup.controls['productQuantity'].setValue('');
      this.createOrderBuyerFormGroup.controls['amount'].setValue('');
      this.createOrderBuyerFormGroup.controls['address'].setValue('');
  
      this.createOrderBuyerDialog = true;
    }
  
    CreateOrderBuyerForm(){
      var request :CreateOrderBuyRequest =new CreateOrderBuyRequest({
        productId:this.createOrderBuyerFormGroup.controls['productName'].value,
        sizeId:this.createOrderBuyerFormGroup.controls['sizeName'].value,
        colorId:this.createOrderBuyerFormGroup.controls['colorName'].value,
        amount:this.createOrderBuyerFormGroup.controls['amount'].value,
        address:this.createOrderBuyerFormGroup.controls['address'].value
      })
      this.orderBuyerService.createOrderBuy(request)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.alertService.showSuccess('Update data success');
          this.fetchProductsPaging(null, this.pageIndex, this.pageSize);
          this.hideCreateOrderBuyerDialog();
          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
    }

    checkProductPrice(){
      const productId = this.createOrderBuyerFormGroup.controls['productName'].value;
     
        this.productService
          .getProductById(productId)
          .pipe(takeUntil(this.ngUnsubscribe))
          .subscribe({
            next: (res) => {
              // Hiển thị số lượng ở một nơi trong giao diện
                this.createOrderBuyerFormGroup.controls['price'].setValue(res.price);
               
                this.createOrderBuyerFormGroup.controls['images'].setValue(res.image);
            },
            error: () => {
              this.alertService.showError('Không lấy được số lượng sản phẩm');
            },
          });
    }
  
    checkProductQuantity() {
      const productId = this.createOrderBuyerFormGroup.controls['productName'].value;
      const sizeId = this.createOrderBuyerFormGroup.controls['sizeName'].value;
      const colorId = this.createOrderBuyerFormGroup.controls['colorName'].value;
    
      if (productId && sizeId && colorId) {
        this.sizeService
          .getAmountSize(productId, colorId,sizeId)
          .pipe(takeUntil(this.ngUnsubscribe))
          .subscribe({
            next: (quantity) => {
              // Hiển thị số lượng ở một nơi trong giao diện
              
                console.log('Setting quantity to:', quantity);
                this.createOrderBuyerFormGroup.controls['productQuantity'].setValue(quantity.quantity);
              
            },
            error: () => {
              this.alertService.showError('Không lấy được số lượng sản phẩm');
            },
          });
      }
    }

    hideViewProductDialog() {
      this.viewProductDialog = false;
    }

    hideCreateOrderBuyerDialog() {
      this.createOrderBuyerDialog = false;
    }
  
    searchProduct(event: Event) {
      const input = (event.target as HTMLInputElement).value.toLowerCase();
      this.fetchProductsPaging(input, this.pageIndex, this.pageSize);
    }
    // Paging
    pageChange(event: PaginatorState) {
      this.pageIndex = event.page + 1;
      this.pageSize = event.rows;
      this.fetchProductsPaging(null, this.pageIndex, this.pageSize);
    }

  }
  
