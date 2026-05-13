using System;

namespace Crm.Application.Search.Queries.GetGlobalSearch;

public class SearchResultDto
{
    public Guid Id { get; set; }
    public string Type { get; set; } = string.Empty; // Lead, Account, Contact, Opportunity
    public string Title { get; set; } = string.Empty;
    public string Subtitle { get; set; } = string.Empty;
    public string Link { get; set; } = string.Empty; // e.g. /leads/guid
}
