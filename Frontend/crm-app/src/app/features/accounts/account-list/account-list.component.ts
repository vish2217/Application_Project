import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent, ColumnDefinition } from '../../../shared/components/data-table/data-table.component';
import { AccountService } from '../../../core/services/crm.services';
import { Account } from '../../../core/models/crm.models';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { EntityDetailsComponent } from '../../../shared/components/entity-details/entity-details.component';
import { ActivityTimelineComponent } from '../../../shared/components/activity-timeline/activity-timeline.component';
import { AccountFormComponent } from '../account-form/account-form';

@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, ModalComponent, EntityDetailsComponent, ActivityTimelineComponent, AccountFormComponent],
  templateUrl: './account-list.component.html'
})
export class AccountListComponent implements OnInit {
  private accountService = inject(AccountService);

  accountColumns: ColumnDefinition[] = [
    { key: 'name', header: 'Account Name' },
    { key: 'industry', header: 'Industry', type: 'text' },
    { key: 'website', header: 'Website', type: 'text' }
  ];

  accounts: Account[] = [];
  selectedAccount: Account | null = null;
  isDetailsModalOpen = false;
  isCreateModalOpen = false;
  accountFields: any[] = [];

  ngOnInit() {
    this.loadAccounts();
  }

  loadAccounts() {
    this.accountService.getAccounts().subscribe({
      next: (data) => this.accounts = data,
      error: (err) => console.error('Error loading accounts', err)
    });
  }

  handleRowAction(row: Account) {
    this.selectedAccount = row;
    this.accountFields = [
      { label: 'Name', value: row.name },
      { label: 'Industry', value: row.industry },
      { label: 'Website', value: row.website },
      { label: 'Created At', value: new Date(row.createdAt).toLocaleDateString() }
    ];
    this.isDetailsModalOpen = true;
  }

  handleSave(accountData: Partial<Account>) {
    this.accountService.createAccount(accountData).subscribe({
      next: () => {
        this.loadAccounts();
        this.isCreateModalOpen = false;
      }
    });
  }
}
