package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.PlantModel;
import backend.Repository.PlantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/plant")
public class PlantController {
    @Autowired
    private PlantRepository plantRepository;

    private final String UPLOAD_DIR = "backend/src/main/Upload/plants/";

    // Add new plant
    @PostMapping("/add")
    public PlantModel addPlant(@RequestBody PlantModel newPlant) {
        return plantRepository.save(newPlant);
    }

    // Upload plant image
    @PostMapping("/upload")
    public Map<String, String> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get(UPLOAD_DIR);
            
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            
            return Map.of("imageUrl", "/uploads/plants/" + fileName);
        } catch (IOException e) {
            return Map.of("error", "Failed to upload image: " + e.getMessage());
        }
    }

    // Get all plants
    @GetMapping("/all")
    public List<PlantModel> getAllPlants() {
        return plantRepository.findAll();
    }

    // Get approved plants only (for customers)
    @GetMapping("/approved")
    public List<PlantModel> getApprovedPlants() {
        return plantRepository.findByStatus("APPROVED");
    }

    // Get plants by category
    @GetMapping("/category/{category}")
    public List<PlantModel> getPlantsByCategory(@PathVariable String category) {
        return plantRepository.findByCategory(category);
    }

    // Get plants by seller
    @GetMapping("/seller/{sellerId}")
    public List<PlantModel> getPlantsBySeller(@PathVariable Long sellerId) {
        return plantRepository.findBySellerId(sellerId);
    }

    // Get plants by difficulty level
    @GetMapping("/difficulty/{level}")
    public List<PlantModel> getPlantsByDifficulty(@PathVariable String level) {
        return plantRepository.findByDifficultyLevel(level);
    }

    // Get plants by climate
    @GetMapping("/climate/{climate}")
    public List<PlantModel> getPlantsByClimate(@PathVariable String climate) {
        return plantRepository.findByClimate(climate);
    }

    // Search plants by name
    @GetMapping("/search/{name}")
    public List<PlantModel> searchPlants(@PathVariable String name) {
        return plantRepository.findByNameContainingIgnoreCase(name);
    }

    // Get plant by ID
    @GetMapping("/{id}")
    public PlantModel getPlantById(@PathVariable Long id) {
        return plantRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Plant not found: " + id));
    }

    // Update plant
    @PutMapping("/{id}")
    public PlantModel updatePlant(@RequestBody PlantModel newPlant, @PathVariable Long id) {
        return plantRepository.findById(id)
                .map(plant -> {
                    plant.setName(newPlant.getName());
                    plant.setScientificName(newPlant.getScientificName());
                    plant.setDescription(newPlant.getDescription());
                    plant.setPrice(newPlant.getPrice());
                    plant.setStockQuantity(newPlant.getStockQuantity());
                    plant.setCategory(newPlant.getCategory());
                    plant.setDifficultyLevel(newPlant.getDifficultyLevel());
                    plant.setSunlightNeeds(newPlant.getSunlightNeeds());
                    plant.setWateringNeeds(newPlant.getWateringNeeds());
                    plant.setCareInstructions(newPlant.getCareInstructions());
                    plant.setClimate(newPlant.getClimate());
                    if (newPlant.getImage() != null) {
                        plant.setImage(newPlant.getImage());
                    }
                    return plantRepository.save(plant);
                }).orElseThrow(() -> new UserNotFoundException("Plant not found: " + id));
    }

    // Update plant status (Admin approval)
    @PutMapping("/{id}/status")
    public PlantModel updatePlantStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        return plantRepository.findById(id)
                .map(plant -> {
                    plant.setStatus(statusUpdate.get("status"));
                    return plantRepository.save(plant);
                }).orElseThrow(() -> new UserNotFoundException("Plant not found: " + id));
    }

    // Update plant stock
    @PutMapping("/{id}/stock")
    public PlantModel updateStock(@PathVariable Long id, @RequestBody Map<String, Integer> stockUpdate) {
        return plantRepository.findById(id)
                .map(plant -> {
                    plant.setStockQuantity(stockUpdate.get("quantity"));
                    return plantRepository.save(plant);
                }).orElseThrow(() -> new UserNotFoundException("Plant not found: " + id));
    }

    // Update plant rating
    @PutMapping("/{id}/rating")
    public PlantModel updateRating(@PathVariable Long id, @RequestBody Map<String, Object> ratingUpdate) {
        return plantRepository.findById(id)
                .map(plant -> {
                    plant.setAverageRating((Double) ratingUpdate.get("averageRating"));
                    plant.setTotalReviews((Integer) ratingUpdate.get("totalReviews"));
                    return plantRepository.save(plant);
                }).orElseThrow(() -> new UserNotFoundException("Plant not found: " + id));
    }

    // Delete plant
    @DeleteMapping("/{id}")
    public String deletePlant(@PathVariable Long id) {
        if (!plantRepository.existsById(id)) {
            throw new UserNotFoundException("Plant not found: " + id);
        }
        plantRepository.deleteById(id);
        return "Plant with id " + id + " has been deleted";
    }
}
