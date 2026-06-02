package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.DiseaseDetectionModel;
import backend.Repository.DiseaseDetectionRepository;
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
import java.util.Random;
import java.util.UUID;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/disease")
public class DiseaseDetectionController {
    @Autowired
    private DiseaseDetectionRepository diseaseRepository;

    private final String UPLOAD_DIR = "backend/src/main/Upload/disease/";

    // Upload and detect disease (Simplified AI simulation)
    @PostMapping("/detect")
    public DiseaseDetectionModel detectDisease(@RequestParam("file") MultipartFile file, 
                                               @RequestParam("userId") Long userId) {
        try {
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get(UPLOAD_DIR);
            
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            
            // Simulate AI detection (in real app, integrate with ML model)
            DiseaseDetectionModel detection = new DiseaseDetectionModel();
            detection.setUserId(userId);
            detection.setUploadedImage("/uploads/disease/" + fileName);
            
            // Randomly select a disease for simulation
            String[] diseases = {"Brown Spot", "Root Rot", "Fungus", "Pest Attack", "Healthy"};
            String[] severities = {"Low", "Medium", "High"};
            Random random = new Random();
            
            String detectedDisease = diseases[random.nextInt(diseases.length)];
            detection.setDetectedDisease(detectedDisease);
            detection.setSeverity(severities[random.nextInt(severities.length)]);
            
            // Set care instructions based on disease
            if (detectedDisease.equals("Healthy")) {
                detection.setCareInstructions("Your plant looks healthy! Continue regular care.");
                detection.setSuggestedProducts("General fertilizer");
            } else if (detectedDisease.equals("Brown Spot")) {
                detection.setCareInstructions("Remove affected leaves, improve air circulation, reduce overhead watering.");
                detection.setSuggestedProducts("Fungicide spray, Neem oil");
            } else if (detectedDisease.equals("Root Rot")) {
                detection.setCareInstructions("Reduce watering, improve drainage, repot in fresh soil.");
                detection.setSuggestedProducts("Well-draining soil mix, Root hormone");
            } else if (detectedDisease.equals("Fungus")) {
                detection.setCareInstructions("Apply fungicide, improve ventilation, avoid wetting leaves.");
                detection.setSuggestedProducts("Anti-fungal spray, Copper fungicide");
            } else {
                detection.setCareInstructions("Apply insecticide, inspect regularly, isolate plant.");
                detection.setSuggestedProducts("Insect spray, Sticky traps");
            }
            
            return diseaseRepository.save(detection);
            
        } catch (IOException e) {
            throw new RuntimeException("Failed to process image: " + e.getMessage());
        }
    }

    // Get all detections
    @GetMapping("/all")
    public List<DiseaseDetectionModel> getAllDetections() {
        return diseaseRepository.findAll();
    }

    // Get detections by user
    @GetMapping("/user/{userId}")
    public List<DiseaseDetectionModel> getDetectionsByUser(@PathVariable Long userId) {
        return diseaseRepository.findByUserId(userId);
    }

    // Get detection by ID
    @GetMapping("/{id}")
    public DiseaseDetectionModel getDetectionById(@PathVariable Long id) {
        return diseaseRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Detection record not found: " + id));
    }

    // Delete detection
    @DeleteMapping("/{id}")
    public String deleteDetection(@PathVariable Long id) {
        if (!diseaseRepository.existsById(id)) {
            throw new UserNotFoundException("Detection record not found: " + id);
        }
        diseaseRepository.deleteById(id);
        return "Detection record deleted";
    }
}
