import { AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { AdminApiHomeApiClient, AdminApiProductAdminApiClient, ProductBuyerDto } from '../../services/admin-api.service.generated';
import { NgFor, NgIf } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { BroadcastService } from '../../services/common/boardcast.service';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [NgIf,RouterLink,RouterModule,NgFor],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent implements AfterViewInit, OnInit, OnDestroy {
  options = ['list', 'grid'];
  layout: 'list' | 'grid' = 'grid';
  productbycategoryid!:ProductBuyerDto;
  constructor(
    private proudctService: AdminApiHomeApiClient,
    private route: ActivatedRoute,
    private router: Router,
     private changeDetector: ChangeDetectorRef,
     private broadCastService: BroadcastService,
  ) { }
  ngAfterViewInit(): void {  }
  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }
  private ngUnsubscribe = new Subject<void>();
  ngOnInit(): void {
    const categoryId = this.route.snapshot.paramMap.get('id');
    this.getproductbycategoryid(categoryId);
  }
  loading = false;

  getproductbycategoryid(categoryId :string)
  {
console.debug();
      this.proudctService
        .getProductBuyerByCategoryId(categoryId)
        .pipe(takeUntil(this.ngUnsubscribe))
        .subscribe({
          next: (res) => {
            this.productbycategoryid = res;
          },
          error: (error: any) => {
            console.log('Lỗi khi gọi API:', error);
          },
        });
    
  }
}
