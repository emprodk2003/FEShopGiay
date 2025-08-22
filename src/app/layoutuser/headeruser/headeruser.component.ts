import { Component, HostBinding } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { AdminApiHomeApiClient, CategoryDto } from '../../services/admin-api.service.generated';
import { Observable, Subject, takeUntil } from 'rxjs';
import { NgFor } from '@angular/common';
@Component({
  selector: 'app-headeruser',
  standalone: true,
  imports: [RouterLink, RouterLinkActive,NgFor,RouterModule],
  templateUrl: './headeruser.component.html',
  styleUrl: './headeruser.component.scss'
})
export class HeaderuserComponent {
  [x: string]: any;
@HostBinding('class') hostClass =
    'header fixed top-0 z-10 left-0 right-0 flex items-stretch shrink-0 bg-[#fefefe] dark:bg-coal-500 shadow-sm dark:border-b dark:border-b-coal-100';
  @HostBinding('attr.role') hostRole = 'banner';
  @HostBinding('attr.data-sticky') dataSticky = 'true';
  @HostBinding('attr.data-sticky-name') dataStickyName = 'headeruser';
  @HostBinding('id') hostId = 'headeruser';
  loading = false;
   private ngUnsubscribe = new Subject<void>();

  categories!:CategoryDto[];
  constructor(private http: HttpClient,
    private categoryService:AdminApiHomeApiClient,
    private router:Router
  ) {
  }
  ngOnInit(): void {
    this.getcategory();
  }
  private apiUrl = 'https://localhost:7051/api/Home/';
  getProductById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}/products`);
  }
  navigateAndReload(categoryId: string, event: Event) {
    event.stopPropagation(); // Ngăn dropdown xử lý sự kiện click
    setTimeout(()=>{
      window.location.href = `/user/getproductbycategoryid/${categoryId}`;
    },150)
     
  }
  navigateImmediately(event: Event) {
    event.stopPropagation(); // Ngăn dropdown xử lý sự kiện click
    setTimeout(() => {
      window.location.href = "/user/usershomepage"; // Chuyển trang sau 1 giây
    }, 150); // Chuyển trang ngay lập tức
  }
 getcategory()
  {
    this.categoryService.getCategories()
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe({
      next: (res: CategoryDto[]) => {
        this.categories=res;
      },
      error: (error: any) => {
        //this.alertService.showError('Failed create data');
        this.loading = false;
      },
    });
  }
  logout() {
    //this.oidcSecurityService.logoff().subscribe((result) => console.log(result));
  }
}
