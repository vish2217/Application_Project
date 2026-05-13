using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Crm.Application.Search.Queries.GetGlobalSearch;

namespace Crm.Application.Common.Interfaces;

public interface ISearchService
{
    Task<List<SearchResultDto>> GlobalSearchAsync(string searchTerm, int limit, CancellationToken cancellationToken);
}
