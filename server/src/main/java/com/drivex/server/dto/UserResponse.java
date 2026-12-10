package com.drivex.server.dto;

import com.drivex.server.entity.User;

public class UserResponse {
    private String id;
    private String name;
    private String email;
    private String username;
    private String phone;
    private String dob;
    private String gender;
    private String city;

    public UserResponse(User user) {
        id = user.getId().toString();
        name = user.getFullName();
        email = user.getEmail();
        username = user.getUsername();
        phone = user.getPhoneNumber();
        dob = user.getDob();
        gender = user.getGender();
        city = user.getCity();
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getUsername() { return username; }
    public String getPhone() { return phone; }
    public String getDob() { return dob; }
    public String getGender() { return gender; }
    public String getCity() { return city; }
}
