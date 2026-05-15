package com.deep.E_Commerce.Controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;


@RestController
public class HelloController {
    
    @GetMapping("hello")
    public String greet() {
        return "welcome to shopping";
    }
    
}
