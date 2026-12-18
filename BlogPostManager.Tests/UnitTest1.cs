
using BlogPostManager.API.Data;
using BlogPostManager.API.DTOs;
using BlogPostManager.API.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace BlogPostManager.Tests
{
    public class BlogPostServiceTests
    {
        private ApplicationDbContext CreateContext()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                .Options;

            return new ApplicationDbContext(options);
        }

        // Test retrieving all blog posts
        [Fact]
        public async Task GetAllPostsAsync_ReturnsAllPosts()
        {
            using var context = CreateContext();
            var service = new BlogPostService(
                context,
                NullLogger<BlogPostService>.Instance
            );

            context.BlogPosts.AddRange(
                new BlogPostManager.API.Models.BlogPost
                {
                    Title = "First Post",
                    Content = "First content",
                    Author = "Nusrat",
                    CreatedAt = DateTime.UtcNow
                },
                new BlogPostManager.API.Models.BlogPost
                {
                    Title = "Second Post",
                    Content = "Second content",
                    Author = "Nusrat",
                    CreatedAt = DateTime.UtcNow
                }
            );

            await context.SaveChangesAsync();

            var result = await service.GetAllPostsAsync();

            Assert.Equal(2, result.Count());
        }

        // Test retrieving a blog post by ID
        [Fact]
        public async Task GetPostByIdAsync_ReturnsPost_WhenPostExists()
        {
            using var context = CreateContext();
            var service = new BlogPostService(
                context,
                NullLogger<BlogPostService>.Instance
            );

            var post = new BlogPostManager.API.Models.BlogPost
            {
                Title = "Test Post",
                Content = "Test content",
                Author = "Nusrat",
                CreatedAt = DateTime.UtcNow
            };

            context.BlogPosts.Add(post);
            await context.SaveChangesAsync();

            var result = await service.GetPostByIdAsync(post.Id);

            Assert.NotNull(result);
            Assert.Equal("Test Post", result.Title);
        }

        // Test retrieving a post that does not exist
        [Fact]
        public async Task GetPostByIdAsync_ReturnsNull_WhenPostDoesNotExist()
        {
            using var context = CreateContext();
            var service = new BlogPostService(
                context,
                NullLogger<BlogPostService>.Instance
            );

            var result = await service.GetPostByIdAsync(999);

            Assert.Null(result);
        }

        // Test creating a new blog post
        [Fact]
        public async Task CreatePostAsync_CreatesNewPost()
        {
            using var context = CreateContext();
            var service = new BlogPostService(
                context,
                NullLogger<BlogPostService>.Instance
            );

            var postDto = new CreatePostDto
            {
                Title = "New Post",
                Content = "New content",
                Author = "Nusrat",
                Category = "Technology"
            };

            var result = await service.CreatePostAsync(postDto);

            Assert.NotEqual(0, result.Id);
            Assert.Equal("New Post", result.Title);
            Assert.Equal(1, await context.BlogPosts.CountAsync());
        }

        // Test updating an existing blog post
        [Fact]
        public async Task UpdatePostAsync_UpdatesPost_WhenPostExists()
        {
            using var context = CreateContext();
            var service = new BlogPostService(
                context,
                NullLogger<BlogPostService>.Instance
            );

            var post = new BlogPostManager.API.Models.BlogPost
            {
                Title = "Old Title",
                Content = "Old content",
                Author = "Nusrat",
                CreatedAt = DateTime.UtcNow
            };

            context.BlogPosts.Add(post);
            await context.SaveChangesAsync();

            var updateDto = new UpdatePostDto
            {
                Title = "Updated Title",
                Content = "Updated content",
                Author = "Nusrat",
                Category = "Technology"
            };

            var result = await service.UpdatePostAsync(post.Id, updateDto);

            Assert.True(result);
            Assert.Equal("Updated Title", post.Title);
        }

        // Test deleting an existing blog post
        [Fact]
        public async Task DeletePostAsync_DeletesPost_WhenPostExists()
        {
            using var context = CreateContext();
            var service = new BlogPostService(
                context,
                NullLogger<BlogPostService>.Instance
            );

            var post = new BlogPostManager.API.Models.BlogPost
            {
                Title = "Post to Delete",
                Content = "Content",
                Author = "Nusrat",
                CreatedAt = DateTime.UtcNow
            };

            context.BlogPosts.Add(post);
            await context.SaveChangesAsync();

            var result = await service.DeletePostAsync(post.Id);

            Assert.True(result);
            Assert.Equal(0, await context.BlogPosts.CountAsync());
        }

        // Test deleting a post that does not exist
        [Fact]
        public async Task DeletePostAsync_ReturnsFalse_WhenPostDoesNotExist()
        {
            using var context = CreateContext();
            var service = new BlogPostService(
                context,
                NullLogger<BlogPostService>.Instance
            );

            var result = await service.DeletePostAsync(999);

            Assert.False(result);
        }
    }
}
