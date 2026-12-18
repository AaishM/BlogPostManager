
using BlogPostManager.API.DTOs;
using BlogPostManager.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BlogPostManager.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PostsController : ControllerBase
    {
        private readonly IBlogPostService _blogPostService;

        public PostsController(IBlogPostService blogPostService)
        {
            _blogPostService = blogPostService;
        }

        // GET: api/posts
        [HttpGet]
        public async Task<IActionResult> GetAllPosts()
        {
            var posts = await _blogPostService.GetAllPostsAsync();
            return Ok(posts);
        }

        // GET: api/posts/id
        [HttpGet("{id}")]
        public async Task<IActionResult> GetPostById(int id)
        {
            var post = await _blogPostService.GetPostByIdAsync(id);

            if (post == null)
                return NotFound(new { message = "Blog post not found." });

            return Ok(post);
        }

        // POST: api/posts
        [HttpPost]
        public async Task<IActionResult> CreatePost(CreatePostDto postDto)
        {
            var createdPost = await _blogPostService.CreatePostAsync(postDto);

            return CreatedAtAction(
                nameof(GetPostById),
                new { id = createdPost.Id },
                createdPost
            );
        }

        // PUT: api/posts/id
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePost(int id, UpdatePostDto postDto)
        {
            var updated = await _blogPostService.UpdatePostAsync(id, postDto);

            if (!updated)
                return NotFound(new { message = "Blog post not found." });

            return NoContent();
        }

        // DELETE: api/posts/id
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePost(int id)
        {
            var deleted = await _blogPostService.DeletePostAsync(id);

            if (!deleted)
                return NotFound(new { message = "Blog post not found." });

            return NoContent();
        }
    }
}
