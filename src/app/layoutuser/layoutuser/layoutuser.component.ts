import { AfterViewInit, Component, HostBinding, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import KTComponents from '../../../metronic/core';
import { HeaderuserComponent } from '../headeruser/headeruser.component';
import { FooterComponent } from '../footer/footer.component';



@Component({
  selector: 'app-layoutuser',
  standalone: true,
  imports: [RouterOutlet,HeaderuserComponent,FooterComponent],
  templateUrl: './layoutuser.component.html',
  styleUrl: './layoutuser.component.scss'
})
export class LayoutuserComponent implements AfterViewInit, OnInit {
  @HostBinding('class') hostClass = 'flex grow';
  ngAfterViewInit(): void {
    KTComponents.init();

  }

  ngOnInit(): void {}
}
