using BlogPostManager.API.DTOs;
using BlogPostManager.API.Models;

namespace BlogPostManager.API.Services.Interfaces
{
    public interface IBlogPostService
    {
        Task<IEnumerable<BlogPost>> GetAllPostsAsync();

        Task<BlogPost?> GetPostByIdAsync(int id);

        Task<BlogPost> CreatePostAsync(CreatePostDto postDto);

        Task<bool> UpdatePostAsync(int id, UpdatePostDto postDto);

        Task<bool> DeletePostAsync(int id);
    }
}