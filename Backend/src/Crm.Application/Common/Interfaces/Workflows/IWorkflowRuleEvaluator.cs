using Crm.Domain.Entities.Workflows;

namespace Crm.Application.Common.Interfaces.Workflows;

public interface IWorkflowRuleEvaluator
{
    bool Evaluate(WorkflowRule rule, object entityInstance);
}
