package com.cheera.enums;

public enum SportName {
    CRICKET("Cricket", SportType.TEAM),
    FOOTBALL("Football", SportType.TEAM),
    TENNIS("Tennis", SportType.INDIVIDUAL),
    PICKLEBALL("Pickleball", SportType.INDIVIDUAL),
    SQUASH("Squash", SportType.INDIVIDUAL),
    BADMINTON("Badminton", SportType.INDIVIDUAL),
    SWIMMING("Swimming", SportType.INDIVIDUAL),
    TABLE_TENNIS("Table Tennis", SportType.INDIVIDUAL),
    CHESS("Chess", SportType.INDIVIDUAL);

    private final String displayName;
    private final SportType sportType;

    SportName(String displayName, SportType sportType) {
        this.displayName = displayName;
        this.sportType = sportType;
    }

    public String getDisplayName() { return displayName; }
    public SportType getSportType() { return sportType; }
}
