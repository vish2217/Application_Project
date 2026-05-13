using System.Threading;
using System.Threading.Tasks;

namespace Crm.Application.Common.Interfaces;

public interface IUnitOfWork
{
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
