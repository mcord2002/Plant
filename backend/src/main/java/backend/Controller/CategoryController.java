package backend.Controller;

import backend.Model.CategoryModel;
import backend.Repository.CategoryRepository;
import backend.Exseption.UserNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/category")
public class CategoryController {
    @Autowired
    private CategoryRepository categoryRepository;

    // Create category
    @PostMapping("/create")
    public CategoryModel createCategory(@RequestBody CategoryModel newCategory) {
        return categoryRepository.save(newCategory);
    }

    // Get all categories
    @GetMapping("/all")
    public List<CategoryModel> getAllCategories() {
        return categoryRepository.findAll();
    }

    // Get category by ID
    @GetMapping("/{id}")
    public CategoryModel getCategoryById(@PathVariable Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Category not found: " + id));
    }

    // Update category
    @PutMapping("/{id}")
    public CategoryModel updateCategory(@RequestBody CategoryModel newCategory, @PathVariable Long id) {
        return categoryRepository.findById(id)
                .map(category -> {
                    category.setName(newCategory.getName());
                    category.setDescription(newCategory.getDescription());
                    if (newCategory.getImage() != null) {
                        category.setImage(newCategory.getImage());
                    }
                    return categoryRepository.save(category);
                }).orElseThrow(() -> new UserNotFoundException("Category not found: " + id));
    }

    // Delete category
    @DeleteMapping("/{id}")
    public String deleteCategory(@PathVariable Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new UserNotFoundException("Category not found: " + id);
        }
        categoryRepository.deleteById(id);
        return "Category deleted";
    }
}
