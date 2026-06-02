package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.UserModel;
import backend.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@RestController
@CrossOrigin("http://localhost:3000")
public class UserController {
    @Autowired
     public UserRepository userRepository;

    @PostMapping("/user")
    public UserModel newUserModel(@RequestBody UserModel newUserModel){
        return userRepository.save(newUserModel);
    }

    //user Login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody UserModel loginDetails){
        UserModel user = userRepository.findAllByEmail(loginDetails.getEmail())
                .orElseThrow(()-> new UserNotFoundException("User not found:" +loginDetails.getEmail()));

        //Check the pw is matches
        if(user.getPassword().equals(loginDetails.getPassword())){
            Map<String, Object> response = new HashMap<>();
            response.put("message","login successful");
            response.put("id",user.getId());
            return ResponseEntity.ok(response);


        }else {
            return  ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Wrong Password"));
        }
    }
     //Display
        @GetMapping("/user")
        List<UserModel> getAllUsers(){
        return userRepository.findAll();
        }

        @GetMapping("/user/{id}")
       UserModel getUserById(@PathVariable Integer id){
        return  userRepository.findById(id)
                .orElseThrow(()-> new UserNotFoundException("User not found:" +id));
        }

    //Update

    @PutMapping("/user/{id}")
    public UserModel updateProfile(
            @RequestBody UserModel newuserModel,
            @PathVariable Long id
    ) {
        return userRepository.findById(Math.toIntExact(id))
                .map(userModel -> {
                    userModel.setName(newuserModel.getName());
                    userModel.setEmail(newuserModel.getEmail());

                    // only update password if provided
                    if (newuserModel.getPassword() != null &&
                            !newuserModel.getPassword().isEmpty()) {
                        userModel.setPassword(newuserModel.getPassword());
                    }

                    return userRepository.save(userModel);
                })
                .orElseThrow(() -> new UserNotFoundException(id));
    }

    //Delete
    @DeleteMapping("/user/{id}")
    String deleteProfile(@PathVariable Long id) {
        if (!userRepository.existsById(Math.toIntExact(id))){
            throw new UserNotFoundException(id);
        }
        userRepository.deleteById(Math.toIntExact(id));
        return "Deleted account" + id + "Delete";
    }

}