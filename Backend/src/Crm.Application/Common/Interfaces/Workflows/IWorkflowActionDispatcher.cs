using System.Threading;
using System.Threading.Tasks;
using Crm.Domain.Entities.Workflows;

namespace Crm.Application.Common.Interfaces.Workflows;

public interface IWorkflowActionDispatcher
{
    Task DispatchAsync(WorkflowAction action, object targetEntity, CancellationToken cancellationToken);
}
