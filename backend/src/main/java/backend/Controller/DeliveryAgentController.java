package backend.Controller;

import backend.Model.DeliveryAgentModel;
import backend.Repository.DeliveryAgentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/delivery-agent")
public class DeliveryAgentController {
    @Autowired
    private DeliveryAgentRepository deliveryAgentRepository;

    // Add delivery agent
    @PostMapping("/add")
    public DeliveryAgentModel addAgent(@RequestBody DeliveryAgentModel agent) {
        return deliveryAgentRepository.save(agent);
    }

    // Get all agents
    @GetMapping("/all")
    public List<DeliveryAgentModel> getAllAgents() {
        return deliveryAgentRepository.findAll();
    }

    // Get available agents
    @GetMapping("/available")
    public List<DeliveryAgentModel> getAvailableAgents() {
        return deliveryAgentRepository.findByStatus("Available");
    }

    // Update agent
    @PutMapping("/{id}")
    public DeliveryAgentModel updateAgent(@PathVariable Long id, @RequestBody DeliveryAgentModel agentDetails) {
        return deliveryAgentRepository.findById(id)
            .map(agent -> {
                agent.setName(agentDetails.getName());
                agent.setEmail(agentDetails.getEmail());
                agent.setPhone(agentDetails.getPhone());
                agent.setVehicleType(agentDetails.getVehicleType());
                agent.setVehicleNumber(agentDetails.getVehicleNumber());
                agent.setCurrentLocation(agentDetails.getCurrentLocation());
                agent.setStatus(agentDetails.getStatus());
                agent.setTotalDeliveries(agentDetails.getTotalDeliveries());
                agent.setRating(agentDetails.getRating());
                return deliveryAgentRepository.save(agent);
            })
            .orElseThrow(() -> new RuntimeException("Agent not found"));
    }

    // Delete agent
    @DeleteMapping("/{id}")
    public String deleteAgent(@PathVariable Long id) {
        deliveryAgentRepository.deleteById(id);
        return "Delivery agent deleted successfully";
    }
}
