package com.drivex.server.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class UserRequest {
    @NotBlank
    @Size(max = 100)
    private String fullName;
    @NotBlank
    @Email
    @Size(max = 150)
    private String email;
    @NotBlank
    @Size(min = 8, max = 100, message = "Password must be at least 8 characters long.")
    private String password;
    @NotBlank
    @Pattern(regexp = "(?=.*\\d)[+0-9() .-]{7,20}", message = "Enter a valid phone number.")
    private String phoneNumber;
    @NotBlank
    @Pattern(regexp = "[A-Za-z0-9._]{3,30}", message = "Username must be 3-30 letters, numbers, dots, or underscores.")
    private String username;
    private String city;
    @NotBlank
    @Pattern(regexp = "\\d{4}-\\d{2}-\\d{2}", message = "Date of birth must use YYYY-MM-DD format.")
    @Size(max = 10)
    private String dob;
    @NotBlank
    @Pattern(regexp = "(?i)(Male|Female|Other)", message = "Select Male, Female, or Other.")
    private String gender;

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public String getDob() { return dob; }
    public void setDob(String dob) { this.dob = dob; }
}
