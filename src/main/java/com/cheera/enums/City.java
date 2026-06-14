package com.cheera.enums;

public enum City {
    MUMBAI("Mumbai", "Maharashtra"),
    DELHI("Delhi", "Delhi"),
    BENGALURU("Bengaluru", "Karnataka"),
    CHENNAI("Chennai", "Tamil Nadu"),
    KOLKATA("Kolkata", "West Bengal"),
    HYDERABAD("Hyderabad", "Telangana"),
    PUNE("Pune", "Maharashtra"),
    AHMEDABAD("Ahmedabad", "Gujarat"),
    JAIPUR("Jaipur", "Rajasthan"),
    SURAT("Surat", "Gujarat"),
    LUCKNOW("Lucknow", "Uttar Pradesh"),
    CHANDIGARH("Chandigarh", "Punjab");

    private final String displayName;
    private final String state;

    City(String displayName, String state) {
        this.displayName = displayName;
        this.state = state;
    }

    public String getDisplayName() { return displayName; }
    public String getState() { return state; }
}
