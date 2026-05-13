export interface Lead {
    id: string;
    firstName: string;
    lastName: string;
    company: string;
    email: string;
    phoneNumber?: string;
    status: string;
    assignedToId?: string;
    createdAt: string;
}

export interface Account {
    id: string;
    name: string;
    industry?: string;
    website?: string;
    ownerId?: string;
    createdAt: string;
}

export interface Contact {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    accountId: string;
    accountName?: string;
    ownerId?: string;
    createdAt: string;
}

export interface Opportunity {
    id: string;
    name: string;
    amount: number;
    stage: string;
    closeDate?: string;
    probability: number;
    accountId: string;
    accountName?: string;
    ownerId?: string;
    createdAt: string;
}

export interface SearchResult {
    id: string;
    type: string;
    title: string;
    subtitle: string;
    link: string;
}
