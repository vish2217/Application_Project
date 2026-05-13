import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseService } from './base.service';
import { Lead, Account, Contact, Opportunity, SearchResult } from '../models/crm.models';

@Injectable({ providedIn: 'root' })
export class SearchService extends BaseService {
    globalSearch(term: string): Observable<SearchResult[]> {
        return this.get<SearchResult[]>('search', { searchTerm: term });
    }
}

@Injectable({ providedIn: 'root' })
export class LeadService extends BaseService {
    getLeads(): Observable<Lead[]> { return this.get<Lead[]>('leads'); }
    getLead(id: string): Observable<Lead> { return this.get<Lead>(`leads/${id}`); }
    createLead(lead: Partial<Lead>): Observable<Lead> { return this.post<Lead>('leads', lead); }
    updateLead(id: string, lead: Partial<Lead>): Observable<any> { return this.put(`leads/${id}`, lead); }
    deleteLead(id: string): Observable<any> { return this.delete(`leads/${id}`); }
}

@Injectable({ providedIn: 'root' })
export class AccountService extends BaseService {
    getAccounts(): Observable<Account[]> { return this.get<Account[]>('accounts'); }
    getAccount(id: string): Observable<Account> { return this.get<Account>(`accounts/${id}`); }
    createAccount(account: Partial<Account>): Observable<Account> { return this.post<Account>('accounts', account); }
    updateAccount(id: string, account: Partial<Account>): Observable<any> { return this.put(`accounts/${id}`, account); }
}

@Injectable({ providedIn: 'root' })
export class ContactService extends BaseService {
    getContacts(): Observable<Contact[]> { return this.get<Contact[]>('contacts'); }
    getContact(id: string): Observable<Contact> { return this.get<Contact>(`contacts/${id}`); }
    createContact(contact: Partial<Contact>): Observable<Contact> { return this.post<Contact>('contacts', contact); }
}

@Injectable({ providedIn: 'root' })
export class OpportunityService extends BaseService {
    getOpportunities(): Observable<Opportunity[]> { return this.get<Opportunity[]>('opportunities'); }
    getOpportunity(id: string): Observable<Opportunity> { return this.get<Opportunity>(`opportunities/${id}`); }
    createOpportunity(opportunity: Partial<Opportunity>): Observable<Opportunity> { return this.post<Opportunity>('opportunities', opportunity); }
    updateOpportunity(id: string, opportunity: Partial<Opportunity>): Observable<any> { return this.put(`opportunities/${id}`, opportunity); }
    updateOpportunityStage(id: string, stage: string): Observable<any> { return this.put(`opportunities/${id}/stage`, { stage }); }
}
