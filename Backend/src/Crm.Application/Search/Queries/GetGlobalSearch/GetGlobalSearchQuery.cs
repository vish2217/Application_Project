using System.Collections.Generic;
using MediatR;

namespace Crm.Application.Search.Queries.GetGlobalSearch;

public record GetGlobalSearchQuery(string SearchTerm, int Limit = 20) : IRequest<List<SearchResultDto>>;
