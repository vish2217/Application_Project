using System;
using System.Text.Json;
using System.Reflection;
using Crm.Application.Common.Interfaces.Workflows;
using Crm.Domain.Entities.Workflows;

namespace Crm.Infrastructure.Workflows;

public class WorkflowRuleEvaluator : IWorkflowRuleEvaluator
{
    public bool Evaluate(WorkflowRule rule, object entityInstance)
    {
        if (string.IsNullOrWhiteSpace(rule.ConditionsJson))
            return true;

        try
        {
            using var doc = JsonDocument.Parse(rule.ConditionsJson);
            var expectedField = doc.RootElement.GetProperty("field").GetString();
            var op = doc.RootElement.GetProperty("operator").GetString();
            var expectedValueJson = doc.RootElement.GetProperty("value");

            if (string.IsNullOrEmpty(expectedField) || string.IsNullOrEmpty(op)) 
                return false;

            var property = entityInstance.GetType().GetProperty(expectedField, BindingFlags.Public | BindingFlags.Instance | BindingFlags.IgnoreCase);
            if (property == null) return false;

            var actualValue = property.GetValue(entityInstance);
            
            return CompareValues(actualValue, expectedValueJson, op);
        }
        catch
        {
            return false;
        }
    }

    private bool CompareValues(object? actualValue, JsonElement expectedValueJson, string op)
    {
        if (op == "is_null") return actualValue == null;
        if (op == "is_not_null") return actualValue != null;
        if (actualValue == null) return false;

        var actualStr = actualValue.ToString() ?? string.Empty;
        var expectedStr = expectedValueJson.ValueKind == JsonValueKind.String ? expectedValueJson.GetString() : expectedValueJson.GetRawText();

        switch (op)
        {
            case "equals":
                return string.Equals(actualStr, expectedStr, StringComparison.OrdinalIgnoreCase);
            case "contains":
                return actualStr.Contains(expectedStr ?? string.Empty, StringComparison.OrdinalIgnoreCase);
            case "not_equals":
                return !string.Equals(actualStr, expectedStr, StringComparison.OrdinalIgnoreCase);
        }

        // Numeric comparisons
        if (double.TryParse(actualStr, out double actualNum) && expectedValueJson.TryGetDouble(out double expectedNum))
        {
            return op switch
            {
                "greater_than" => actualNum > expectedNum,
                "less_than" => actualNum < expectedNum,
                "greater_than_or_equal" => actualNum >= expectedNum,
                "less_than_or_equal" => actualNum <= expectedNum,
                _ => false
            };
        }

        // Date comparisons
        if (DateTime.TryParse(actualStr, out DateTime actualDate) && DateTime.TryParse(expectedStr, out DateTime expectedDate))
        {
            return op switch
            {
                "after" => actualDate > expectedDate,
                "before" => actualDate < expectedDate,
                _ => false
            };
        }

        return false;
    }
}
