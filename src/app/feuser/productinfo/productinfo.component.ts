import { Component, OnInit, ViewChild } from '@angular/core';
import { ContextMenu } from 'primeng/contextmenu';
import { MenuItem, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { CommonModule } from '@angular/common';
import { Tag } from 'primeng/tag';
import { UserDto } from '../../services/admin-api.service.generated';

@Component({
  selector: 'app-productinfo',
  standalone: true,
  imports: [ ToastModule, CommonModule],
  templateUrl: './productinfo.component.html',
  styleUrl: './productinfo.component.scss'
})
export class ProductinfoComponent {
  
}
