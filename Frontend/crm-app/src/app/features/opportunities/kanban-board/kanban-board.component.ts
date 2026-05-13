import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem, CdkDrag, CdkDropList, CdkDropListGroup, CdkDragPreview } from '@angular/cdk/drag-drop';
import { OpportunityService } from '../../../core/services/crm.services';
import { Opportunity } from '../../../core/models/crm.models';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { EntityDetailsComponent } from '../../../shared/components/entity-details/entity-details.component';
import { OpportunityFormComponent } from '../opportunity-form/opportunity-form';

interface BoardStage {
  id: string;
  name: string;
  items: Opportunity[];
}

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, DragDropModule, ModalComponent, OpportunityFormComponent],
  templateUrl: './kanban-board.component.html',
  styleUrls: ['./kanban-board.component.scss']
})
export class KanbanBoardComponent implements OnInit {
  private opportunityService = inject(OpportunityService);

  stages: BoardStage[] = [
    { id: 'Prospecting', name: 'Prospecting', items: [] },
    { id: 'Qualification', name: 'Qualification', items: [] },
    { id: 'Proposal', name: 'Proposal', items: [] },
    { id: 'Negotiation', name: 'Negotiation', items: [] },
    { id: 'Closed', name: 'Closed', items: [] }
  ];

  selectedOpportunity: Opportunity | null = null;
  isCreateModalOpen = false;

  ngOnInit() {
    this.loadOpportunities();
  }

  loadOpportunities() {
    this.opportunityService.getOpportunities().subscribe({
      next: (data) => {
        this.stages.forEach(s => s.items = []);
        data.forEach(item => {
          let stageId = item.stage;
          if (stageId === 'Closed Won' || stageId === 'Won') {
            stageId = 'Closed';
          }
          const stage = this.stages.find(s => s.id === stageId) || this.stages[0];
          stage.items.push(item);
        });
      }
    });
  }

  openDetails(opp: Opportunity) {
    this.selectedOpportunity = opp;
    this.isCreateModalOpen = true;
  }

  drop(event: CdkDragDrop<Opportunity[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const opportunity = event.previousContainer.data[event.previousIndex];
      const newStage = this.stages.find(s => s.items === event.container.data);

      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );

      if (newStage) {
        // Update the stage on the frontend object immediately so the details modal is accurate
        opportunity.stage = newStage.id;

        this.opportunityService.updateOpportunityStage(opportunity.id, newStage.id).subscribe({
          next: () => console.log(`Opportunity ${opportunity.id} moved to ${newStage.id}`),
          error: (err) => {
            console.error('Error updating stage', err);
            this.loadOpportunities();
          }
        });
      }
    }
  }

  openCreateModal() {
    this.selectedOpportunity = null;
    this.isCreateModalOpen = true;
  }

  handleSave(oppData: Partial<Opportunity>) {
    if (this.selectedOpportunity && this.selectedOpportunity.id) {
      // Keep existing id
      oppData.id = this.selectedOpportunity.id;
      this.opportunityService.updateOpportunity(this.selectedOpportunity.id, oppData).subscribe({
        next: () => {
          this.loadOpportunities();
          this.isCreateModalOpen = false;
        }
      });
    } else {
      this.opportunityService.createOpportunity(oppData).subscribe({
        next: () => {
          this.loadOpportunities();
          this.isCreateModalOpen = false;
        }
      });
    }
  }
}
