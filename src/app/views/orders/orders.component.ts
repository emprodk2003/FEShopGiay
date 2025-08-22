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
  OrderDto,
  CreateColorByProduct,
  CreateSizeRequest,
  CreateUpdateProductRequest,
  ProductDto,
  //OrderDetailDto,
  AdminApiOrderAdminApiClient,
  OrderDetailsDto,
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
  environment.API_URL + '/api/admin/OrderAdmin/order-paging';

@Component({
  selector: 'app-orders',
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
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent implements AfterViewInit, OnInit, OnDestroy {
  [x: string]: any;
  private ngUnsubscribe = new Subject<void>();
  loading = false;

  getOrder:OrderDto[]=[];
  getCategory: CategoryDto[] = [];
 getOrderDetail:OrderDetailsDto[]=[];
  //createProductDialog: boolean = false;
  //editProductDialog: boolean = false;
  viewOrderDetailsDialog: boolean = false;
  editManagerOrderDetailssDialog: boolean = false;
  importColorDialog: boolean = false;
  importSizeDialog: boolean = false;
  editManagerSizesDialog: boolean = false;
  order:OrderDetailsDto;
  orders!:OrderDetailsDto[];
  selectedOrders!: OrderDetailsDto[] | null;
  products!: ProductDto[];
  getproduct: ProductDto[] = [];
  product!: ProductDto;

  selectedProducts!: ProductDto[] | null;

  //accounts!: AccountViaDto[];
  //selectedSize!: SizeDto[] | null;
  // sizes!: SizeDto[];
  //size!: SizeDto;
  // getColor: ColorDto[] = [];
  //selectedColors!: ColorDto[] | null;
  //colors!: ColorDto[];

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

  //createProductFormGroup: FormGroup;
  //editProductFormGroup: FormGroup;
 
  //importSizeFrom: FormGroup;

  constructor(
    private fb: FormBuilder,
    private tokenSerivce: TokenStorageService,
    private productService: AdminApiProductAdminApiClient,
    //private categoryService: AdminApiCategoryAdminApiClient,
    // private accountService: AdminApiAccountViaAdminApiClient,
    private orderService:AdminApiOrderAdminApiClient,
    private sizeService: AdminApiSizeAdminApiClient,
    private colorService: AdminApiColorAdminApiClient,
    private alertService: AlertService,
    private broadCastService: BroadcastService,
    private changeDetector: ChangeDetectorRef,
    private translate: TranslateService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {
  }

  fetchOrdersPaging(
    keySearch: string = null,
    pageIndex: number = 1,
    pageSize: number = 10
  ) {
    this.orderService
      .getOrderPaging(keySearch, pageIndex, pageSize)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.orders = res.data;
          this.totalRecords = res.totalCount;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }

  
  

  ngOnInit(): void {
    this.fetchOrdersPaging(null, this.pageIndex, this.pageSize);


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

 

  searchProduct(event: Event) {
    const input = (event.target as HTMLInputElement).value.toLowerCase();
    this.fetchOrdersPaging(input, this.pageIndex, this.pageSize);
  }


  viewOrder(orderdetail: OrderDetailsDto) {

    this.orderService
      .getOrderDetailsByOrderId(orderdetail.orderId)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res) => {
          this.order = orderdetail;
          this.viewOrderDetailsDialog = true;
        },
        error: (error: any) => {
          //this.alertService.showError('Lấy thông tin danh mục thất bại');
          //this.loading = false;
        },
      });
  }
  hideViewOrderDetailsDialog(){
    this.viewOrderDetailsDialog=false;
  }
  // Paging
  pageChange(event: PaginatorState) {
    this.pageIndex = event.page + 1;
    this.pageSize = event.rows;
    this.fetchOrdersPaging(null, this.pageIndex, this.pageSize);
  }


}
