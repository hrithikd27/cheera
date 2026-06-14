package com.cheera;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class CheeraApplication {

    public static void main(String[] args) {
        SpringApplication.run(CheeraApplication.class, args);
    }
}
