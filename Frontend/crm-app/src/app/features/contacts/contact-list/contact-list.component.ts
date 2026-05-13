import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent, ColumnDefinition } from '../../../shared/components/data-table/data-table.component';
import { ContactService } from '../../../core/services/crm.services';
import { Contact } from '../../../core/models/crm.models';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { EntityDetailsComponent } from '../../../shared/components/entity-details/entity-details.component';
import { ActivityTimelineComponent } from '../../../shared/components/activity-timeline/activity-timeline.component';
import { ContactFormComponent } from '../contact-form/contact-form';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, ModalComponent, EntityDetailsComponent, ActivityTimelineComponent, ContactFormComponent],
  templateUrl: './contact-list.component.html'
})
export class ContactListComponent implements OnInit {
  private contactService = inject(ContactService);

  contactColumns: ColumnDefinition[] = [
    { key: 'firstName', header: 'First Name' },
    { key: 'lastName', header: 'Last Name' },
    { key: 'email', header: 'Email' },
    { key: 'accountName', header: 'Account' }
  ];

  contacts: Contact[] = [];
  selectedContact: Contact | null = null;
  isDetailsModalOpen = false;
  isCreateModalOpen = false;
  contactFields: any[] = [];

  ngOnInit() {
    this.loadContacts();
  }

  loadContacts() {
    this.contactService.getContacts().subscribe({
      next: (data) => this.contacts = data,
      error: (err) => console.error('Error loading contacts', err)
    });
  }

  handleRowAction(row: Contact) {
    this.selectedContact = row;
    this.contactFields = [
      { label: 'Full Name', value: `${row.firstName} ${row.lastName}` },
      { label: 'Email Address', value: row.email },
      { label: 'Phone', value: row.phoneNumber || 'Not provided' },
      { label: 'Account', value: row.accountName },
      { label: 'Created At', value: new Date(row.createdAt).toLocaleDateString() }
    ];
    this.isDetailsModalOpen = true;
  }

  handleSave(contactData: Partial<Contact>) {
    this.contactService.createContact(contactData).subscribe({
      next: () => {
        this.loadContacts();
        this.isCreateModalOpen = false;
      }
    });
  }
}
