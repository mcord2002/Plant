package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.BlogModel;
import backend.Repository.BlogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/blog")
public class BlogController {
    @Autowired
    private BlogRepository blogRepository;

    // Create blog post
    @PostMapping("/create")
    public BlogModel createBlog(@RequestBody BlogModel newBlog) {
        return blogRepository.save(newBlog);
    }

    // Get all blogs
    @GetMapping("/all")
    public List<BlogModel> getAllBlogs() {
        return blogRepository.findAll();
    }

    // Get blogs by category
    @GetMapping("/category/{category}")
    public List<BlogModel> getBlogsByCategory(@PathVariable String category) {
        return blogRepository.findByCategory(category);
    }

    // Get blog by ID
    @GetMapping("/{id}")
    public BlogModel getBlogById(@PathVariable Long id) {
        return blogRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Blog not found: " + id));
    }

    // Update blog
    @PutMapping("/{id}")
    public BlogModel updateBlog(@RequestBody BlogModel newBlog, @PathVariable Long id) {
        return blogRepository.findById(id)
                .map(blog -> {
                    blog.setTitle(newBlog.getTitle());
                    blog.setContent(newBlog.getContent());
                    blog.setAuthor(newBlog.getAuthor());
                    blog.setCategory(newBlog.getCategory());
                    if (newBlog.getImage() != null) {
                        blog.setImage(newBlog.getImage());
                    }
                    if (newBlog.getVideoUrl() != null) {
                        blog.setVideoUrl(newBlog.getVideoUrl());
                    }
                    return blogRepository.save(blog);
                }).orElseThrow(() -> new UserNotFoundException("Blog not found: " + id));
    }

    // Increment views
    @PutMapping("/{id}/view")
    public BlogModel incrementViews(@PathVariable Long id) {
        return blogRepository.findById(id)
                .map(blog -> {
                    blog.setViews(blog.getViews() + 1);
                    return blogRepository.save(blog);
                }).orElseThrow(() -> new UserNotFoundException("Blog not found: " + id));
    }

    // Like blog
    @PutMapping("/{id}/like")
    public BlogModel likeBlog(@PathVariable Long id) {
        return blogRepository.findById(id)
                .map(blog -> {
                    blog.setLikes(blog.getLikes() + 1);
                    return blogRepository.save(blog);
                }).orElseThrow(() -> new UserNotFoundException("Blog not found: " + id));
    }

    // Delete blog
    @DeleteMapping("/{id}")
    public String deleteBlog(@PathVariable Long id) {
        if (!blogRepository.existsById(id)) {
            throw new UserNotFoundException("Blog not found: " + id);
        }
        blogRepository.deleteById(id);
        return "Blog deleted";
    }
}
