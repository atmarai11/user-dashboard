import { Component, OnInit, OnDestroy } from '@angular/core';
import { UserService } from '../../services/user.service';
import { FormControl, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit, OnDestroy {
  viewType: 'table' | 'card' = 'table';
  users: any[] = [];
  filteredUsers: any[] = [];
  page = 1;
  pageSize = 5;

  searchControl = new FormControl('');
  subscription = new Subscription();

  constructor(
    public userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.restoreView();
    this.loadUsers();
    this.restoreSearchFromUrl();
    this.listenToSearch();
  }

  restoreView() {
    const savedView = localStorage.getItem('viewType');
    if (savedView === 'card' || savedView === 'table') {
      this.viewType = savedView;
    }
  }

  changeView(view: 'table' | 'card') {
    this.viewType = view;
    localStorage.setItem('viewType', view);
  }


  loadUsers() {
    this.subscription.add(
      this.userService.getUsers().subscribe(users => {
        this.users = users;
        this.applyFilter();
        this.userService.loading$.next(false);
      })
    );
  }

  restoreSearchFromUrl() {
    const searchText = this.route.snapshot.queryParams['search'];
    if (searchText) {
      this.searchControl.setValue(searchText);
    }
  }

  listenToSearch() {
    this.subscription.add(
      this.searchControl.valueChanges.subscribe(value => {
        this.router.navigate([], {
          queryParams: { search: value || null },
          queryParamsHandling: 'merge'
        });
        this.applyFilter();
      })
    );
  }

  applyFilter() {
    const value = this.searchControl.value?.toLowerCase() || '';

    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(value) ||
      user.email.toLowerCase().includes(value)
    );

    this.page = 1; // reset pagination on search
  }


  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
