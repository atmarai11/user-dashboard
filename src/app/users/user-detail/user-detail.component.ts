import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
   styleUrls: ['./user-detail.component.scss'],
})
export class UserDetailComponent implements OnInit {

  user: any;
  searchText: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.searchText = this.route.snapshot.queryParams['search'] || null;

    this.userService.getUserById(id).subscribe(res => {
      this.user = res;
    });
  }

  goBack() {
    this.router.navigate(['/'], {
      queryParams: { search: this.searchText }
    });
  }
}
