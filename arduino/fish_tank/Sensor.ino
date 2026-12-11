//read and write sensor
std::string getDay() {
  switch (RTC.getWeek()) {
    case 1:
      return std::string("SUN");
    case 2:
      return std::string("MON");
    case 3:
      return std::string("TUE");
    case 4:
      return std::string("WED");
    case 5:
      return std::string("THU");
    case 6:
      return std::string("FRI");
    case 7:
      return std::string("SAT");
  }
}

void readTime() {
  NOW_RTC.year = RTC.getYear();
  NOW_RTC.month = RTC.getMonth();
  NOW_RTC.week = getDay().c_str();
  NOW_RTC.day = RTC.getDay();
  NOW_RTC.hh = RTC.getHours();
  NOW_RTC.mm = RTC.getMinutes();
  NOW_RTC.ss = RTC.getSeconds();
}

void readWaterTemp() {
  sensors.requestTemperatures();
  float temperatureC = sensors.getTempCByIndex(0);
  WATER_TEMP = temperatureC;
  Serial.print("Warning! Temperature is ");
  Serial.print(WATER_TEMP);
  Serial.println(" C");
}