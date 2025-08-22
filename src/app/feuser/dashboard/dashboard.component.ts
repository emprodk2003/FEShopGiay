import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, OnDestroy, OnInit, signal, Signal } from '@angular/core';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { DataViewModule } from 'primeng/dataview';
import { TabsModule } from 'primeng/tabs';
import { SelectButtonModule } from 'primeng/selectbutton';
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
import { CommonModule, NgIf } from '@angular/common';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { ChipModule } from 'primeng/chip';
import { TagModule } from 'primeng/tag';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AdminApiHomeApiClient, AdminApiProductAdminApiClient, CategoryDto, ProductBuyerDto, ProductDto } from '../../services/admin-api.service.generated';
import { Subject, takeUntil } from 'rxjs';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    PanelModule,
    CardModule,
    DataViewModule,
    TabsModule,
    TagModule,
    SelectButtonModule,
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
    InputIconModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DashboardComponent implements AfterViewInit, OnInit, OnDestroy {
  
  layout: 'list' | 'grid' = 'grid'; // Định nghĩa biến layout đúng kiểu

  [x: string]: any;
  private ngUnsubscribe = new Subject<void>();
  loading = false;

  getProductBuyer= signal<any>([]);
   options = ['list', 'grid'];
  products!: ProductDto[];
  categories!:CategoryDto[];
  constructor(
    private proudctService: AdminApiProductAdminApiClient,
    
  ) { }
  ngAfterViewInit(): void {  }
  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }
  ngOnInit(): void {
    this.getproducts();
  }
  getproducts() {
    this.proudctService
      .getProduct()
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: ProductDto[]) => {
          this.products=res;
        },
        error: (error: any) => {
          //this.alertService.showError('Failed create data');
          this.loading = false;
        },
      });
  }
 
  getSeverity(getProduct:ProductDto)
  {
    switch (getProduct['inventoryStatus']) {
      case 'INSTOCK':
          return 'success';

      case 'LOWSTOCK':
          return 'warn';

      case 'OUTOFSTOCK':
          return 'danger';

      default:
          return null;
  }
  }
}
