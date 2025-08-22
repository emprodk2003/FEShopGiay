import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  KTDataTable,
  KTDataTableConfigInterface,
  KTDataTableDataInterface,
  KTDataTableInterface,
} from '../../../metronic/core/components/datatable';
import { TokenStorageService } from '../../services/common/token-storage.service';
import { environment } from '../../../environments/environment';
import {
  KTModal
} from '../../../metronic/core/components/modal';
import {
  AdminApiUserAdminApiClient,
  UpdateUserRequest,
  UserDto,
} from '../../services/admin-api.service.generated';
import { Subject, takeUntil } from 'rxjs';
import { AlertService } from '../../services/common/alert.service';
import { LoadingComponent } from '../../components/loading/loading.component';
import { BroadcastService } from '../../services/common/boardcast.service';
import { NgIf } from '@angular/common';
import {
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

const apiUrl: string = environment.API_URL + '/api/admin/UserAdmin/paging';

interface UserDataTable extends KTDataTableDataInterface {
  id: string;
  //status: string;
  //ipAddress: string;
  //lastSession: string;
  //label: string;
  //method: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    LoadingComponent,
    NgIf
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent implements AfterViewInit, OnInit, OnDestroy {
  private ngUnsubscribe = new Subject<void>();
  loading = false;

  currentSelectUserData: UserDataTable;

  elementDatatable: HTMLElement;
  dataTableOptions: KTDataTableConfigInterface = {
    apiEndpoint: apiUrl,
    requestHeaders: {},
    pageSize: 10,
    columns: {
      select: {
        render: (
          item: keyof KTDataTableDataInterface,
          data: UserDataTable,
          context: KTDataTableInterface
        ): string => {
          const checkbox = document.createElement('input');
          checkbox.className = 'checkbox checkbox-sm';
          checkbox.type = 'checkbox';
          checkbox.value = data.id.toString();
          checkbox.setAttribute('data-datatable-row-check', 'true');
          return checkbox.outerHTML.trim();
        },
      },
      userName: {
        title: 'userName',
      },
      roles: {
        title: 'roles',
        render: (item: keyof KTDataTableDataInterface): string => {
          return `<span class="badge badge-sm badge-light badge-outline">${item}</span>`;
        },
        createdCell(cell) {
          cell.classList.add('text-center');
        },
      },
      lockoutEnabled: {
        title: 'lockoutEnabled',
        render: (item: string): string => {
          return `<span class="badge badge-dot size-2.5 ${
            item == 'true' ? 'badge-dark' : 'badge-success'
          }"></span>`;
        },
        createdCell(cell) {
          cell.classList.add('text-center');
        },
      },
      action: {
        render: (
          item: keyof KTDataTableDataInterface,
          data: UserDataTable,
          context: KTDataTableInterface
        ): string => {
          return `<div class="menu" data-menu="true">
               <div class="menu-item" data-menu-item-offset="0, 10px" data-menu-item-placement="bottom-end" data-menu-item-toggle="dropdown" data-menu-item-trigger="click|lg:click">
                <button class="menu-toggle btn btn-sm btn-icon btn-light btn-clear">
                 <i class="ki-filled ki-dots-vertical">
                 </i>
                </button>
                <div class="menu-dropdown menu-default w-full max-w-[175px]" data-menu-dismiss="true">
                 <div class="menu-item">
                  <a class="menu-link modal-view" data-modal-toggle="#modalView">
                   <span class="menu-icon">
                    <i class="ki-filled ki-search-list">
                    </i>
                   </span>
                   <span class="menu-title">
                    View
                   </span>
                  </a>
                 </div>
                 <div class="menu-item">
                  <a class="menu-link modal-edit" data-modal-toggle="#modalEdit">
                   <span class="menu-icon">
                    <i class="ki-filled ki-pencil">
                    </i>
                   </span>
                   <span class="menu-title">
                    Edit
                   </span>
                  </a>
                 </div>
                 <div class="menu-item">
                  <a class="menu-link" href="#">
                   <span class="menu-icon">
                    <i class="ki-filled ki-trash">
                    </i>
                   </span>
                   <span class="menu-title">
                    Remove
                   </span>
                  </a>
                 </div>
                </div>
               </div>
              </div>`;
        },
        createdCell: (cell, cellData, rowData) => {
          cell.querySelector('.modal-view').addEventListener('click', () => {
            this.currentSelectUserData = {
              ...rowData,
              id: rowData['id'].toString(),
            };
          });

          cell.querySelector('.modal-edit').addEventListener('click', () => {
            this.currentSelectUserData = {
              ...rowData,
              id: rowData['id'].toString(),
            };
          });
        },
      },
    },
  };
  dataTable: KTDataTableInterface;

  elementViewModal: HTMLElement;
  modalView: KTModal;

  elementEditModal: HTMLElement;
  modalEdit: KTModal;

  editForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private tokenSerivce: TokenStorageService,
    private adminUserApiClient: AdminApiUserAdminApiClient,
    private alertService: AlertService,
    private broadCastService: BroadcastService,
    private changeDetector: ChangeDetectorRef
  ) {
    this.editForm = this.fb.group({
      userName: ['', Validators.required],
      email: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      isActive: [false],
      isAdmin: [false],
      isUser: [false]
    });
  }

  ngOnInit(): void {
    this.elementDatatable = document.querySelector(
      '#datatableUsers'
    ) as HTMLElement;
    this.elementViewModal = document.querySelector('#modalView') as HTMLElement;
    this.elementEditModal = document.querySelector('#modalEdit') as HTMLElement;

    this.broadCastService.httpError.asObservable().subscribe((values) => {
      this.loading = false;
      this.changeDetector.detectChanges();
    });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
  }

  ngAfterViewInit(): void {
    this.dataTableOptions.requestHeaders = {
      ...this.dataTableOptions.requestHeaders,
      Authorization: 'Bearer ' + this.tokenSerivce.getToken(),
    };

    this.dataTable = new KTDataTable(
      this.elementDatatable,
      this.dataTableOptions
    );
    this.modalView = new KTModal(this.elementViewModal);
    this.modalView.on('show', this.handlerViewModal.bind(this));

    this.modalEdit = new KTModal(this.elementEditModal);
    this.modalEdit.on('show', this.handlerEditModal.bind(this));
  }

  handlerViewModal() {
    this.loading = true;
    this.adminUserApiClient
      .getUserById(this.currentSelectUserData.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: UserDto) => {
          console.log(res);

          //Update form userinfo
          const formViewUserInfo = document.getElementById(
            'view_userinfo_form'
          ) as HTMLFormElement;

          // Get input fields inside the form and set the values
          const usernameInput =
            formViewUserInfo.querySelector<HTMLInputElement>(
              'input[type="text"]'
            );
          const emailInput = formViewUserInfo.querySelector<HTMLInputElement>(
            'input[type="email"]'
          );
          const phoneInput =
            formViewUserInfo.querySelector<HTMLInputElement>(
              'input[type="tel"]'
            );
          //const addressInput = form.querySelector<HTMLInputElement>('input[type="text"][id="address"]');

          if (usernameInput) usernameInput.value = res.userName;
          if (emailInput) emailInput.value = res.email;
          if (phoneInput) phoneInput.value = res.phoneNumber;
          //if (addressInput) addressInput.value = userData.address;

          //Update form userinfo
          const formViewUserRole = document.getElementById(
            'view_userrole_form'
          ) as HTMLFormElement;

          if (formViewUserRole) {
            const checkboxes = formViewUserRole.querySelectorAll(
              'input[type="checkbox"]'
            ) as NodeListOf<HTMLInputElement>;

            checkboxes.forEach((checkbox) => {
              if (res.roles.includes(checkbox.value)) {
                checkbox.checked = true;
              } else {
                checkbox.checked = false;
              }
            });
            this.changeDetector.detectChanges();
          }

          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Lấy thông tin user thất bại');
          this.loading = false;
        },
      });
  }

  handlerEditModal() {
    this.loading = true;
    this.adminUserApiClient
      .getUserById(this.currentSelectUserData.id)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe({
        next: (res: UserDto) => {
          //Update form userinfo
          this.editForm.controls['userName'].setValue(res.userName);
          this.editForm.controls['email'].setValue(res.email);
          this.editForm.controls['phoneNumber'].setValue(res.phoneNumber);
          this.editForm.controls['isActive'].setValue(!res.lockoutEnabled);

          if (res.roles.includes('Admin')) {
            this.editForm.controls['isAdmin'].setValue(true);
          } else {
            this.editForm.controls['isAdmin'].setValue(false);
          }

          if (res.roles.includes('User')) {
            this.editForm.controls['isUser'].setValue(true);
          } else {
            this.editForm.controls['isUser'].setValue(false);
          }

          this.loading = false;
          this.changeDetector.detectChanges();
        },
        error: (error: any) => {
          this.alertService.showError('Lấy thông tin user thất bại');
          this.loading = false;
        },
      });
  }

  editUserForm() {
    this.loading = true;
    var request: UpdateUserRequest = new UpdateUserRequest({
      name: "",
      phoneNumber: this.editForm.controls['phoneNumber'].value,
      //dob: "",
      avatar: "",
      isActive: !this.editForm.controls['isActive'].value
    });

    this.adminUserApiClient.updateUser(this.currentSelectUserData.id, request)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe({
      next: (res) => {
        this.alertService.showSuccess('Cập nhật data thành công');
        this.loading = false;
        this.changeDetector.detectChanges();
      },
      error: (error: any) => {
        this.alertService.showError('Cập nhật data thất bại');
        this.loading = false;
      },
    });
  }
}
