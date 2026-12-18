using BlogPostManager.API.Data;
using BlogPostManager.API.DTOs;
using BlogPostManager.API.Models;
using BlogPostManager.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BlogPostManager.API.Services
{
    public class BlogPostService : IBlogPostService
    {
        private readonly ApplicationDbContext _context;

        private readonly ILogger<BlogPostService> _logger;

        public BlogPostService(
    ApplicationDbContext context,
    ILogger<BlogPostService> logger)
        {
            _context = context;
            _logger = logger;
        }
        // Retrieve all blog posts
        public async Task<IEnumerable<BlogPost>> GetAllPostsAsync()
        {
            return await _context.BlogPosts
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        // Retrieve a blog post by ID
        public async Task<BlogPost?> GetPostByIdAsync(int id)
        {
            return await _context.BlogPosts
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        // Create a new blog post
        public async Task<BlogPost> CreatePostAsync(CreatePostDto postDto)
        {
            var post = new BlogPost
            {
                Title = postDto.Title,
                Content = postDto.Content,
                Author = postDto.Author,
                Category = postDto.Category,
                CreatedAt = DateTime.UtcNow
            };

            _context.BlogPosts.Add(post);
            await _context.SaveChangesAsync();
            _logger.LogInformation(
    "Blog post created successfully. Post ID: {PostId}",
    post.Id
);
            return post;
        }

        // Update an existing blog post
        public async Task<bool> UpdatePostAsync(int id, UpdatePostDto postDto)
        {
            var post = await _context.BlogPosts.FindAsync(id);

            if (post == null)
                return false;

            post.Title = postDto.Title;
            post.Content = postDto.Content;
            post.Author = postDto.Author;
            post.Category = postDto.Category;
            post.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            _logger.LogInformation(
    "Blog post updated successfully. Post ID: {PostId}",
    id
);

            return true;
        }

        // Delete a blog post
        public async Task<bool> DeletePostAsync(int id)
        {
            var post = await _context.BlogPosts.FindAsync(id);

            if (post == null)
                return false;

            _context.BlogPosts.Remove(post);
            await _context.SaveChangesAsync();

            _logger.LogInformation(
    "Blog post deleted successfully. Post ID: {PostId}",
    id
);

            return true;
        }
    }

}
