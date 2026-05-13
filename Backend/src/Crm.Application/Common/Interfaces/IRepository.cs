using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Crm.Application.Common.Interfaces;

public interface IRepository<T> where T : class
{
    Task<T?> GetByIdAsync(Guid id);
    Task<IReadOnlyList<T>> GetAllAsync();
    Task<IReadOnlyList<T>> GetPagedAsync(int pageNumber, int pageSize);
    void Add(T entity);
    void Update(T entity);
    void Delete(T entity);
}
