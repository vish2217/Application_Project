using System;
using System.Collections.Generic;

namespace Crm.Application.Analytics.Dtos;

public class MonthlyRevenueDto
{
    public string Month { get; set; } = string.Empty;
    public decimal Amount { get; set; }
}

public class MonthlyForecastDto
{
    public string Month { get; set; } = string.Empty;
    public decimal ForecastAmount { get; set; }
}

public class LeadConversionDto
{
    public string Status { get; set; } = string.Empty;
    public int Count { get; set; }
}

public class CustomerAcquisitionDto
{
    public string Month { get; set; } = string.Empty;
    public int NewCustomers { get; set; }
}

public class AnalyticsDashboardDto
{
    public List<MonthlyRevenueDto> RevenueByMonth { get; set; } = new();
    public List<MonthlyForecastDto> RevenueForecast { get; set; } = new();
    public List<LeadConversionDto> LeadConversion { get; set; } = new();
    public List<CustomerAcquisitionDto> CustomerAcquisition { get; set; } = new();
    
    // Summary metrics
    public decimal TotalRevenue { get; set; }
    public decimal TotalPipelineValue { get; set; }
    public int TotalLeads { get; set; }
    public double WinRate { get; set; }
}
