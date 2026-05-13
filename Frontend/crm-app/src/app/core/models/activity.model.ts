export enum ActivityType {
    Email = 1,
    Call = 2,
    Meeting = 3,
    Task = 4
}

export interface Activity {
    id: string;
    subject: string;
    description?: string;
    type: ActivityType;
    dueDate?: Date | string;
    isCompleted: boolean;

    leadId?: string;
    contactId?: string;
    accountId?: string;
    opportunityId?: string;

    createdAt: Date | string;
    createdBy?: string;
}

export interface CreateActivityPayload {
    subject: string;
    description?: string;
    type: ActivityType;
    dueDate?: Date | string;

    leadId?: string;
    contactId?: string;
    accountId?: string;
    opportunityId?: string;
}
