using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Common.Interfaces;
using MediatR;

namespace Crm.Application.Search.Queries.GetGlobalSearch;

public class GetGlobalSearchQueryHandler : IRequestHandler<GetGlobalSearchQuery, List<SearchResultDto>>
{
    private readonly ISearchService _searchService;

    public GetGlobalSearchQueryHandler(ISearchService searchService)
    {
        _searchService = searchService;
    }

    public async Task<List<SearchResultDto>> Handle(GetGlobalSearchQuery request, CancellationToken cancellationToken)
    {
        return await _searchService.GlobalSearchAsync(
            request.SearchTerm, 
            request.Limit, 
            cancellationToken);
    }
}
