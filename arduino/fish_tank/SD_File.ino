//----------------------------------------------------user name pass----------------------------------------------------------------------
std::string LoadNotification() {
  File file = SD.open("/notification.json");
  if (!file) {
    Serial.println("notification.json Failed to open file for reading");
    return std::string("");
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return std::string("");
    }
  }
  file.close();
  Serial.println(json.c_str());
  return json;
}

void saveNotification(std::string *noti) {
  const char *cstr = noti->c_str();
  if (cstr == "") {
    deleteFile(SD, "/notification.json");
  } else {
    writeFile(SD, "/notification.json", cstr);
  }
}

void AddNewNotification(std::string *newNoti) {
  const char *cstr = newNoti->c_str();
  appendFile(SD, "/notification.json", cstr);
}
//----------------------------------------------------user name pass----------------------------------------------------------------------
bool initCheckUserPass(std::string user, std::string pass) {
  File file = SD.open("/userPass.json");
  if (!file) {
    Serial.println("userPass.json Failed to open file for reading");
    return false;
  }
  Serial.print("Read from file: ");
  std::string json_user_pass;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json_user_pass, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return false;
    }
  }
  file.close();
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, json_user_pass);
  if (error) {
    Serial.println("feed program deserail error");
  }
  std::string loginUser = doc["user"].as<std::string>();
  std::string loginPass = doc["pass"].as<std::string>();

  return loginUser == user && loginPass == pass;
}

void saveUserPass(std::string *newUserPassJson) {
  const char *cstr = newUserPassJson->c_str();
  writeFile(SD, "/userPass.json", cstr);
}
//----------------------------------------------------feed food-program----------------------------------------------------------------------
void initMechineName() {
  File file = SD.open("/mechineName.txt");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string name;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(name, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  MECHINE_NAME = name;
}

void saveMechineName(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/mechineName.txt", cstr);
}
//----------------------------------------------------feed food-program----------------------------------------------------------------------
void initChangeWaterProgram() {
  File file = SD.open("/changeWaterProgram.json");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();

  StaticJsonDocument<60> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("feed program deserail error");
  }
  ChangeWater.isOn = doc["isOn"];
  ChangeWater.everyDate = doc["everyDate"].as<u_int8_t>();
  ChangeWater.speed = doc["speed"].as<float>();
}

void saveChangeWaterProgram(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/changeWaterProgram.json", cstr);
}
//----------------------------------------------------feed food-program----------------------------------------------------------------------
void initFeedFoodProgram() {
  File file = SD.open("/feedfoodProgram.json");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();

  StaticJsonDocument<2048> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("feed program deserail error");
  }
  JsonArray dataArray = doc.as<JsonArray>();
  FeedTimerPrograms.clear();

  for (JsonObject obj : dataArray) {
    u_int8_t feedRound = obj["feedRound"];
    u_int8_t id = obj["id"];
    String name = obj["name"].as<String>();
    u_int8_t hour = obj["hour"];
    u_int8_t min = obj["min"];
    bool isOn = obj["isOn"];

    bool sun = obj["sun"];
    bool mon = obj["mon"];
    bool tue = obj["tue"];
    bool wed = obj["wed"];
    bool thu = obj["thu"];
    bool fri = obj["fri"];
    bool sat = obj["sat"];

    FeedTimerProgram p = { feedRound, id, name, hour, min, isOn, sun, mon, tue, wed, thu, fri, sat };
    FeedTimerPrograms.push_back(p);
  }
}

void saveFeedFoodProgram(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/feedfoodProgram.json", cstr);
}
//----------------------------------------------------fillter-program----------------------------------------------------------------------
void initCleanDateProgram() {
  File file = SD.open("/cleanDateProgram.json");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("error DeserializationError");
    return;
  }

  ChangeFilterDate.date = doc["date"].as<u_int8_t>();
  ChangeFilterDate.month = doc["month"].as<u_int8_t>();
  ChangeFilterDate.year = doc["year"].as<u_int16_t>();
}

void saveCleanDateProgram(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/cleanDateProgram.json", cstr);
}
//----------------------------------------------------fillter-program----------------------------------------------------------------------
void initFilterProgram() {
  File file = SD.open("/fillterProgram.json");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("error DeserializationError");
    return;
  }

  Filter.isOn = doc["isOn"];
  Filter.everyDate = doc["everyDate"].as<u_int16_t>();
  Filter.speed = doc["speed"].as<float>();
  Filter.dayLeft = doc["dayLeft"].as<u_int8_t>();
}
void saveFilterProgram(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/fillterProgram.json", cstr);
}
//----------------------------------------------------temp-program----------------------------------------------------------------------
void initTempProgram() {
  File file = SD.open("/tempProgram.json");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("error DeserializationError");
    return;
  }

  ControlTemp.isOn = doc["isOn"];
  ControlTemp.isPicking = doc["isPicking"];
  ControlTemp.pickingTempValue = doc["pickingTempValue"];

  ControlTemp.chooseByType.id = doc["chooseByType"]["id"].as<u_int8_t>();
  ControlTemp.chooseByType.name = doc["chooseByType"]["name"].as<String>();
  ControlTemp.chooseByType.tempValue = doc["chooseByType"]["tempValue"].as<float>();
  ControlTemp.chooseByType.min = doc["chooseByType"]["min"].as<float>();
  ControlTemp.chooseByType.max = doc["chooseByType"]["max"].as<float>();
}
void saveTempProgram(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/tempProgram.json", cstr);
}
//----------------------------------------------------light program-----------------------------------------------------------------------
void initLightProgram() {
  File file = SD.open("/lightProgram.json");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  StaticJsonDocument<2048> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("error DeserializationError");
    return;
  }

  JsonArray dataArray = doc.as<JsonArray>();
  LightPrograms.clear();
  for (JsonObject obj : dataArray) {
    u_int8_t id = obj["id"];
    bool isOpen = obj["isOpen"];
    String name = obj["name"].as<String>();
    u_int8_t hour = obj["hour"];
    u_int8_t min = obj["min"];

    bool isOn = obj["isOn"];

    bool sun = obj["sun"];
    bool mon = obj["mon"];
    bool tue = obj["tue"];
    bool wed = obj["wed"];
    bool thu = obj["thu"];
    bool fri = obj["fri"];
    bool sat = obj["sat"];
    LightProgram p = { id, isOpen, name, hour, min, isOn, sun, mon, tue, wed, thu, fri, sat };
    LightPrograms.push_back(p);
    Serial.println(p.id);
  }
}
void saveLightProgram(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/lightProgram.json", cstr);
}
//----------------------------------------------------light control-----------------------------------------------------------------------
void initLight() {
  File file = SD.open("/light.json");
  if (!file) {
    Serial.println("light.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  StaticJsonDocument<60> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("error DeserializationError");
    return;
  }
  LightControl.blue = doc["blue"].as<u_int8_t>();
  LightControl.green = doc["green"].as<u_int8_t>();
  LightControl.red = doc["red"].as<u_int8_t>();
  LightControl.brightness = doc["brightness"].as<float>();
}
void saveLight(std::string *lightJson) {
  const char *cstr = lightJson->c_str();
  writeFile(SD, "/light.json", cstr);
}
//----------------------------------------------------------server wifi---------------------------------------------------------------
void initServertWifiPassword() {
  File file = SD.open("/serverWifi.json");
  if (!file) {
    Serial.println("serverWifi.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("error DeserializationError");
    return;
  }
  ap_ssid = doc["name"].as<std::string>();
  ap_password = doc["pass"].as<std::string>();
}

void saveServerWifiPassword(std::string *wifiJson) {
  const char *cstr = wifiJson->c_str();
  writeFile(SD, "/serverWifi.json", cstr);
}
//--------------------------------------------------------------connectwifi------------------------------------------------------------------
void initConnectWifiPassword() {
  File file = SD.open("/connectWifi.json");
  if (!file) {
    Serial.println("connectWifi.json Failed to open file for reading");
    return;
  }
  Serial.print("Read from file: ");
  std::string json;
  unsigned long timeOut = millis();
  const int size = 200;
  while (file.available()) {
    char data[size];
    int byteRead = file.readBytes(data, size);
    append_chunk(json, (uint8_t *)data, byteRead);
    if (millis() - timeOut >= (1000 * 10)) {
      Serial.println("time out");
      file.close();
      return;
    }
  }
  file.close();
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, json);
  if (error) {
    Serial.println("error DeserializationError");
    return;
  }
  ssid = doc["name"].as<std::string>();
  password = doc["pass"].as<std::string>();
}

void saveConnectWifiPassword(std::string *wifiJson) {
  const char *cstr = wifiJson->c_str();
  writeFile(SD, "/connectWifi.json", cstr);
}
//---------------------------------------------------------------------------update---------------------------------------------------------------------------
// perform the actual update from a given stream
void performUpdate(Stream &updateSource, size_t updateSize) {
  if (Update.begin(updateSize)) {
    size_t written = Update.writeStream(updateSource);
    if (written == updateSize) {
      Serial.println("Written : " + String(written) + " successfully");
    } else {
      Serial.println("Written only : " + String(written) + "/" + String(updateSize) + ". Retry?");
    }
    if (Update.end()) {
      Serial.println("OTA done!");
      if (Update.isFinished()) {
        Serial.println("Update successfully completed. Rebooting.");
        ESP.restart();
      } else {
        Serial.println("Update not finished? Something went wrong!");
      }
    } else {
      Serial.println("Error Occurred. Error #: " + String(Update.getError()));
    }

  } else {
    Serial.println("Not enough space to begin OTA");
  }
}

// check given FS for valid update.bin and perform update if available
void updateFromFS(fs::FS &fs, String path) {
  File updateBin = fs.open(path);
  if (updateBin) {
    if (updateBin.isDirectory()) {
      Serial.println("Error, update.bin is not a file");
      updateBin.close();
      return;
    }

    size_t updateSize = updateBin.size();

    if (updateSize > 0) {
      Serial.println("Try to start update");
      performUpdate(updateBin, updateSize);
    } else {
      Serial.println("Error, file is empty");
    }

    updateBin.close();

    // whe finished remove the binary from sd card to indicate end of the process
    fs.remove("/update.bin");
  } else {
    Serial.println("Could not load update.bin from sd root");
  }
}

void listDir(fs::FS &fs, const char *dirname, uint8_t levels) {
  Serial.printf("Listing directory: %s\n", dirname);

  File root = fs.open(dirname);
  if (!root) {
    Serial.println("Failed to open directory");
    return;
  }
  if (!root.isDirectory()) {
    Serial.println("Not a directory");
    return;
  }

  File file = root.openNextFile();
  while (file) {
    if (file.isDirectory()) {
      Serial.print("  DIR : ");
      Serial.println(file.name());
      if (levels) {
        listDir(fs, file.path(), levels - 1);
      }
    } else {
      Serial.print("  FILE: ");
      Serial.print(file.name());
      Serial.print("  SIZE: ");
      Serial.println(file.size());
    }
    file = root.openNextFile();
  }
}

void createDir(fs::FS &fs, const char *path) {
  Serial.printf("Creating Dir: %s\n", path);
  if (fs.mkdir(path)) {
    Serial.println("Dir created");
  } else {
    Serial.println("mkdir failed");
  }
}

void removeDir(fs::FS &fs, const char *path) {
  Serial.printf("Removing Dir: %s\n", path);
  if (fs.rmdir(path)) {
    Serial.println("Dir removed");
  } else {
    Serial.println("rmdir failed");
  }
}

void readFile(fs::FS &fs, const char *path) {
  Serial.printf("Reading file: %s\n", path);

  File file = fs.open(path);
  if (!file) {
    Serial.println("Failed to open file for reading");
    return;
  }

  Serial.print("Read from file: ");
  while (file.available()) {
    Serial.write(file.read());
  }
  file.close();
}

void writeFile(fs::FS &fs, const char *path, const char *message) {
  Serial.printf("Writing file: %s\n", path);

  File file = fs.open(path, FILE_WRITE);
  if (!file) {
    Serial.println("Failed to open file for writing");
    return;
  }
  if (file.print(message)) {
    Serial.println("File written");
  } else {
    Serial.println("Write failed");
  }
  file.close();
}

void appendFile(fs::FS &fs, const char *path, const char *message) {
  Serial.printf("Appending to file: %s\n", path);

  File file = fs.open(path, FILE_APPEND);
  if (!file) {
    Serial.println("Failed to open file for appending");
    return;
  }
  if (file.print(message)) {
    Serial.println("Message appended");
  } else {
    Serial.println("Append failed");
  }
  file.close();
}

void renameFile(fs::FS &fs, const char *path1, const char *path2) {
  Serial.printf("Renaming file %s to %s\n", path1, path2);
  if (fs.rename(path1, path2)) {
    Serial.println("File renamed");
  } else {
    Serial.println("Rename failed");
  }
}

void deleteFile(fs::FS &fs, const char *path) {
  Serial.printf("Deleting file: %s\n", path);
  if (fs.remove(path)) {
    Serial.println("File deleted");
  } else {
    Serial.println("Delete failed");
  }
}

void testFileIO(fs::FS &fs, const char *path) {
  File file = fs.open(path);
  static uint8_t buf[512];
  size_t len = 0;
  uint32_t start = millis();
  uint32_t end = start;
  if (file) {
    len = file.size();
    size_t flen = len;
    start = millis();
    while (len) {
      size_t toRead = len;
      if (toRead > 512) {
        toRead = 512;
      }
      file.read(buf, toRead);
      len -= toRead;
    }
    end = millis() - start;
    Serial.printf("%u bytes read for %u ms\n", flen, end);
    file.close();
  } else {
    Serial.println("Failed to open file for reading");
  }


  file = fs.open(path, FILE_WRITE);
  if (!file) {
    Serial.println("Failed to open file for writing");
    return;
  }

  size_t i;
  start = millis();
  for (i = 0; i < 2048; i++) {
    file.write(buf, 512);
  }
  end = millis() - start;
  Serial.printf("%u bytes written for %u ms\n", 2048 * 512, end);
  file.close();
}
