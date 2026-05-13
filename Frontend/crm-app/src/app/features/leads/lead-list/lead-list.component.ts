import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent, ColumnDefinition } from '../../../shared/components/data-table/data-table.component';
import { LeadService } from '../../../core/services/crm.services';
import { Lead } from '../../../core/models/crm.models';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { LeadFormComponent } from '../lead-form/lead-form.component';
import { EntityDetailsComponent } from '../../../shared/components/entity-details/entity-details.component';
import { ActivityTimelineComponent } from '../../../shared/components/activity-timeline/activity-timeline.component';

@Component({
  selector: 'app-lead-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, ModalComponent, LeadFormComponent, EntityDetailsComponent, ActivityTimelineComponent],
  templateUrl: './lead-list.component.html'
})
export class LeadListComponent implements OnInit {
  private leadService = inject(LeadService);

  leadColumns: ColumnDefinition[] = [
    { key: 'firstName', header: 'First Name' },
    { key: 'lastName', header: 'Last Name' },
    { key: 'company', header: 'Company' },
    { key: 'email', header: 'Email' },
    { key: 'status', header: 'Status', type: 'badge' }
  ];

  leads: Lead[] = [];
  currentPage = 1;
  isCreateModalOpen = false;
  isEditModalOpen = false;
  isDetailsModalOpen = false;
  selectedLead: Lead | null = null;
  editLead: Partial<Lead> | undefined = undefined;
  leadFields: any[] = [];

  ngOnInit() {
    this.loadLeads();
  }

  loadLeads() {
    this.leadService.getLeads().subscribe({
      next: (data) => this.leads = data,
      error: (err) => console.error('Error loading leads', err)
    });
  }

  onPageChange(page: number) {
    this.currentPage = page;
  }

  openCreateModal() { this.isCreateModalOpen = true; }
  closeCreateModal() { this.isCreateModalOpen = false; }

  openEditModal(lead: Lead) {
    this.editLead = { ...lead };
    this.isEditModalOpen = true;
  }
  closeEditModal() {
    this.isEditModalOpen = false;
    this.editLead = undefined;
  }

  openDetailsModal(lead: Lead) {
    this.selectedLead = lead;
    this.leadFields = [
      { label: 'Full Name', value: `${lead.firstName} ${lead.lastName}` },
      { label: 'Email Address', value: lead.email },
      { label: 'Company', value: lead.company },
      { label: 'Phone', value: lead.phoneNumber || 'Not provided' },
      { label: 'Status', value: lead.status },
      { label: 'Created At', value: new Date(lead.createdAt).toLocaleDateString() }
    ];
    this.isDetailsModalOpen = true;
  }
  closeDetailsModal() { this.isDetailsModalOpen = false; }

  handleSave(leadData: Partial<Lead>) {
    this.leadService.createLead(leadData).subscribe({
      next: () => {
        this.loadLeads();
        this.closeCreateModal();
      }
    });
  }

  handleUpdate(leadData: Partial<Lead>) {
    if (this.editLead && (this.editLead as Lead).id) {
      const updatePayload = {
        id: (this.editLead as Lead).id,
        ...leadData,
        status: (this.editLead as Lead).status || 'New'
      };
      this.leadService.updateLead((this.editLead as Lead).id, updatePayload).subscribe({
        next: () => {
          this.loadLeads();
          this.closeEditModal();
          this.closeDetailsModal();
        },
        error: (err) => console.error('Error updating lead', err)
      });
    }
  }

  handleRowAction(row: Lead) {
    this.openDetailsModal(row);
  }

  onEditLead() {
    if (this.selectedLead) {
      this.closeDetailsModal();
      this.openEditModal(this.selectedLead);
    }
  }
}
