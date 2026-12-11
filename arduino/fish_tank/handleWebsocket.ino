std::string* setDateTime(std::string* dateJson) {
  //Serial.println(*dateJson.c_str());
  JsonDocument doc;
  DeserializationError error = deserializeJson(doc, *dateJson);
  if (error) {
    return dateJson;
  }
  u_int8_t dayOfWeek = doc["day"];
  u_int8_t date = doc["date"];
  u_int8_t month = doc["month"];
  u_int16_t year = doc["year"];

  u_int8_t hour = doc["hour"];
  u_int8_t min = doc["min"];

  RTC.setDate(date, month, (u_int8_t)(year - 2000));
  RTC.setTime(hour, min, 0);
  RTC.setWeek(dayOfWeek);

  return dateJson;
}

std::string setLightControl(std::string* lightJson) {
  JsonDocument doc, returnDoc;
  DeserializationError error = deserializeJson(doc, *lightJson);
  if (error) {
    Serial.println("light deserail error");
    return std::string("{\"event\":\"lightControl\",\"data\":[" + *lightJson + "]}");
  }
  LightControl.red = doc["red"];
  LightControl.green = doc["green"];
  LightControl.blue = doc["blue"];
  LightControl.brightness = doc["brightness"].as<float>();
  saveLight(lightJson);
  return LightJson();
}

std::string LightJson() {
  JsonDocument returnDoc;
  returnDoc["event"] = "lightControl";
  JsonArray dataArray = returnDoc.createNestedArray("data");

  // Add an object to the array
  JsonObject rgbData = dataArray.createNestedObject();
  rgbData["red"] = LightControl.red;
  rgbData["green"] = LightControl.green;
  rgbData["blue"] = LightControl.blue;
  rgbData["brightness"] = LightControl.brightness;

  // Serialize to std::string
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------light---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setLightPrograms(std::string* programJson) {
  StaticJsonDocument<2048> doc;
  DeserializationError error = deserializeJson(doc, *programJson);
  if (error) {
    Serial.println("lightprogram deserail error");
    return std::string("{\"event\":\"lightPrograms\",\"data\":[" + *programJson + "]}");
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
  Serial.println("***********setliight program*************");
  /*
  for (const LightProgram& p : LightPrograms) {
    Serial.println(p.name);
  }*/
  saveLightProgram(programJson);
  return LightProgramJson();
}

std::string LightProgramJson() {
  StaticJsonDocument<2048> returnDoc;
  returnDoc["event"] = "lightPrograms";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  JsonArray nesteddataArray = dataArray.createNestedArray();
  // Add an object to the array
  for (const LightProgram& prog : LightPrograms) {
    JsonObject programsData = nesteddataArray.createNestedObject();
    programsData["id"] = prog.id;
    programsData["isOpen"] = prog.isOpen;
    programsData["name"] = prog.name;
    programsData["hour"] = prog.hour;
    programsData["min"] = prog.min;
    programsData["isOn"] = prog.isOn;
    programsData["sun"] = prog.sun;
    programsData["mon"] = prog.mon;
    programsData["tue"] = prog.tue;
    programsData["wed"] = prog.wed;
    programsData["thu"] = prog.thu;
    programsData["fri"] = prog.fri;
    programsData["sat"] = prog.sat;
  }

  // Serialize to std::string
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------light program---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setTempControl(std::string* tempJson) {

  StaticJsonDocument<200> doc;
  DeserializationError error = deserializeJson(doc, *tempJson);

  if (error) {
    return std::string("{\"event\":\"tempControl\",\"data\":[" + *tempJson + "]}");
  }

  bool isOn = doc["isOn"];
  bool isPicking = doc["isPicking"];
  float pickingTempValue = doc["pickingTempValue"].as<float>();

  u_int8_t id = doc["chooseByType"]["id"];
  String name = doc["chooseByType"]["name"];
  float tempValue = doc["chooseByType"]["tempValue"].as<float>();
  float min = doc["chooseByType"]["min"].as<float>();
  float max = doc["chooseByType"]["max"].as<float>();

  ControlTemp.isOn = isOn;
  ControlTemp.isPicking = isPicking;
  ControlTemp.pickingTempValue = pickingTempValue;

  ControlTemp.chooseByType.id = id;
  ControlTemp.chooseByType.name = name;
  ControlTemp.chooseByType.tempValue = tempValue;
  ControlTemp.chooseByType.min = min;
  ControlTemp.chooseByType.max = max;
  Serial.println(".....name:.......");
  saveTempProgram(tempJson);
  Serial.println(ControlTemp.chooseByType.name);

  return TempControlJson();
}

std::string TempControlJson() {
  StaticJsonDocument<150> returnDoc;
  returnDoc["event"] = "tempControl";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  JsonObject programsData = dataArray.createNestedObject();
  JsonObject chooseByType = programsData.createNestedObject("chooseByType");

  programsData["isOn"] = ControlTemp.isOn;
  programsData["isPicking"] = ControlTemp.isPicking;
  programsData["pickingTempValue"] = ControlTemp.pickingTempValue;

  chooseByType["id"] = ControlTemp.chooseByType.id;
  chooseByType["name"] = ControlTemp.chooseByType.name;
  chooseByType["tempValue"] = ControlTemp.chooseByType.tempValue;
  chooseByType["min"] = ControlTemp.chooseByType.min;
  chooseByType["max"] = ControlTemp.chooseByType.max;
  // Serialize to std::string
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------temp program---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setToggleUV() {
  IS_ON_UV = !IS_ON_UV;
  return ToggleUVJson();
}

std::string ToggleUVJson() {
  StaticJsonDocument<60> returnDoc;
  returnDoc["event"] = "setUv";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  dataArray.add(IS_ON_UV);
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------uv program---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setCleanedDueDateFilter(std::string* cleanDueDateJson) {
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, *cleanDueDateJson);
  if (error) {
    Serial.println("clened deserail error");
    return std::string("{\"event\":\"cleanedFilter\",\"data\":[" + *cleanDueDateJson + "]}");
  }

  ChangeFilterDate.date = doc["date"].as<u_int8_t>();
  ChangeFilterDate.month = doc["month"].as<u_int8_t>();
  ChangeFilterDate.year = doc["year"].as<u_int16_t>();
  saveCleanDateProgram(cleanDueDateJson);
  return CleanDueDateJson();
}

std::string CleanDueDateJson() {
  StaticJsonDocument<100> returnDoc;
  returnDoc["event"] = "cleanedFilter";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  JsonObject dueDate = dataArray.createNestedObject();
  dueDate["date"] = ChangeFilterDate.date;
  dueDate["month"] = ChangeFilterDate.month;
  dueDate["year"] = ChangeFilterDate.year;
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------cleandate program---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setClean(std::string* cleanJson) {
  StaticJsonDocument<200> doc;
  DeserializationError error = deserializeJson(doc, *cleanJson);
  if (error) {
    return std::string("{\"event\":\"filterChange\",\"data\":[" + *cleanJson + "]}");
  }
  Filter.isOn = doc["isOn"];
  Filter.everyDate = doc["everyDate"];
  Filter.speed = doc["speed"];
  Filter.dayLeft = doc["dayLeft"];
  saveFilterProgram(cleanJson);
  return CleanJson();
}

std::string CleanJson() {
  StaticJsonDocument<100> returnDoc;
  returnDoc["event"] = "filterChange";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  JsonObject clean = dataArray.createNestedObject();
  clean["isOn"] = Filter.isOn;
  clean["everyDate"] = Filter.everyDate;
  clean["speed"] = Filter.speed;
  clean["dayLeft"] = Filter.dayLeft;
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------clean program---------");
  Serial.println(returnString.c_str());
  return returnString;
}

void FeedFood(std::string* turn) {
  String numTrun = turn->c_str();
  TOTAL_FEED_COUNT = numTrun.toInt();
}

std::string setFeedProgram(std::string* feedProgram) {
  StaticJsonDocument<2048> doc;
  DeserializationError error = deserializeJson(doc, *feedProgram);
  if (error) {
    Serial.println("feed program deserail error");
    return std::string("{\"event\":\"feedProgram\",\"data\":[" + *feedProgram + "]}");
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
  saveFeedFoodProgram(feedProgram);
  return FeedProgramJson();
}

std::string FeedProgramJson() {
  StaticJsonDocument<2048> returnDoc;
  returnDoc["event"] = "feedProgram";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  JsonArray progs = dataArray.createNestedArray();
  for (FeedTimerProgram program : FeedTimerPrograms) {
    JsonObject prog = progs.createNestedObject();
    prog["id"] = program.id;
    prog["feedRound"] = program.feedRound;
    prog["name"] = program.name;
    prog["hour"] = program.hour;
    prog["min"] = program.min;
    prog["isOn"] = program.isOn;

    prog["sun"] = program.sun;
    prog["mon"] = program.mon;
    prog["tue"] = program.tue;
    prog["wed"] = program.wed;
    prog["thu"] = program.thu;
    prog["fri"] = program.fri;
    prog["sat"] = program.sat;
  }

  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------feedtimer program---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setTogglePumpIn() {
  if (!IS_CHANGING_WATER) {
    IS_PUMP_WATER_IN_ON = !IS_PUMP_WATER_IN_ON;
  }
  return PumpInJson();
}

std::string PumpInJson() {
  StaticJsonDocument<50> returnDoc;
  returnDoc["event"] = "pumpWaterIn";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  dataArray.add(IS_PUMP_WATER_IN_ON);
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------pumpWaterIn ---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setTogglePumpOut() {
  if (!IS_CHANGING_WATER) {
    IS_PUMP_WATER_OUT_ON = !IS_PUMP_WATER_OUT_ON;
  }
  return PumpOutJson();
}

std::string PumpOutJson() {
  StaticJsonDocument<50> returnDoc;
  returnDoc["event"] = "pumpWaterOut";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  dataArray.add(IS_PUMP_WATER_OUT_ON);
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------pumpWaterOut ---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setToggleChangeWater() {
  IS_CHANGING_WATER = !IS_CHANGING_WATER;
  if (IS_CHANGING_WATER) {
    CHANGE_WATER_STEP = 1;
    CHNAGE_WATER_TIMEOUT = millis();
  } else {
    CHANGE_WATER_STEP = 0;
    CHNAGE_WATER_TIMEOUT = 0;
  }
  return ChangeWaterJson();
}

std::string ChangeWaterJson() {
  StaticJsonDocument<50> returnDoc;
  returnDoc["event"] = "changeWater";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  dataArray.add(IS_CHANGING_WATER);
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------IS_CHANGING_WATER ---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setChangeWater(std::string* changeWaterDate) {
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, *changeWaterDate);
  if (error) {
    Serial.println("setChangeWater deserail error");
    return std::string("{\"event\":\"setChangeWaterDate\",\"data\":[" + *changeWaterDate + "]}");
  }
  ChangeWater.isOn = doc["isOn"];
  ChangeWater.everyDate = doc["everyDate"].as<u_int8_t>();
  ChangeWater.speed = doc["speed"].as<float>();

  saveChangeWaterProgram(changeWaterDate);

  return ChangeWaterDateJson();
}

std::string ChangeWaterDateJson() {
  StaticJsonDocument<100> returnDoc;
  returnDoc["event"] = "setChangeWaterDate";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  JsonObject changeWater = dataArray.createNestedObject();
  changeWater["isOn"] = ChangeWater.isOn;
  changeWater["everyDate"] = ChangeWater.everyDate;
  changeWater["speed"] = ChangeWater.speed;
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------change water ---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string ListWifiJson() {
  StaticJsonDocument<800> returnDoc;
  returnDoc["event"] = "loadWifi";
  JsonArray data = returnDoc.createNestedArray("data");
  JsonObject connected = data.createNestedObject();
  JsonArray wifis = connected.createNestedArray("wifis");
  std::string returnString;
  std::string connectedSSID = "";
  if (WiFi.status() == WL_CONNECTED) {
    connected["connectedIp"] = WiFi.localIP();
    connected["connectedName"] = ssid;
    connectedSSID = ssid;
  } else {
    connected["connectedIp"] = "";
    connected["connectedName"] = "";
  }
  int n = WiFi.scanNetworks();
  for (int i = 0; i < n; ++i) {
    JsonObject wifi = wifis.createNestedObject();

    if (connectedSSID == WiFi.SSID(i).c_str()) {
      wifi["isConnected"] = true;
    } else {
      wifi["isConnected"] = false;
    }

    Serial.printf("%-32.32s", WiFi.SSID(i).c_str());
    wifi["name"] = WiFi.SSID(i);

    Serial.print(" | ");
    Serial.printf("%4d", WiFi.RSSI(i));
    wifi["db"] = WiFi.RSSI(i);

    Serial.print(" | ");
    Serial.printf("%2d", WiFi.channel(i));
    wifi["chanel"] = WiFi.channel(i);

    Serial.print(" | ");
    switch (WiFi.encryptionType(i)) {
      case WIFI_AUTH_OPEN:
        wifi["encrypt"] = "open";
        break;
      case WIFI_AUTH_WEP:
        wifi["encrypt"] = "WEP";
        break;
      case WIFI_AUTH_WPA_PSK:
        wifi["encrypt"] = "WPA";
        break;
      case WIFI_AUTH_WPA2_PSK:
        wifi["encrypt"] = "WPA2";
        break;
      case WIFI_AUTH_WPA_WPA2_PSK:
        wifi["encrypt"] = "WPA+WPA2";
        break;
      case WIFI_AUTH_WPA2_ENTERPRISE:
        wifi["encrypt"] = "WPA2-EAP";
        break;
      case WIFI_AUTH_WPA3_PSK:
        wifi["encrypt"] = "WPA3";
        break;
      case WIFI_AUTH_WPA2_WPA3_PSK:
        wifi["encrypt"] = "WPA2+WPA3";
        break;
      case WIFI_AUTH_WAPI_PSK:
        wifi["encrypt"] = "WAPI";
        break;
      default:
        wifi["encrypt"] = "unknown";
        break;
    }
    delay(10);
  }
  Serial.println("WiFi.scanDelete();");
  // Delete the scan result to free memory for code below.
  WiFi.scanDelete();
  Serial.println("serializeJson(returnDoc, returnString);");
  serializeJson(returnDoc, returnString);
  Serial.println(returnString.c_str());
  return returnString;
}

std::string connctWifi(std::string* connctJson) {
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, *connctJson);
  if (error) {
    Serial.println("feed program deserail error");
    std::string retListWifi = "{\"event\":\"connectWifi\",\"data\":[{\"isConnected\":false,\"conected\":" + ListWifiJson() + "}]}";
    return retListWifi;
  }

  String newSsid = doc["name"].as<String>();
  String newPassword = doc["pass"].as<String>();
  Serial.println(newSsid + ":" + newPassword);

  //WiFi.disconnect(true);
  delay(100);
  WiFi.begin(newSsid.c_str(), newPassword.c_str());
  delay(100);
  unsigned long connnectTimeOut = millis();

  Serial.println("begin");
  bool isConnected = false;
  if (newSsid != "" && newPassword != "") {
    while (true) {
      if (millis() - connnectTimeOut >= 3000) {
        WiFi.begin(ssid.c_str(), password.c_str());
        delay(100);
        break;
      }
      if (WiFi.status() == WL_CONNECTED) {
        ssid = newSsid.c_str();
        password = newPassword.c_str();
        //save ssid pass
        saveConnectWifiPassword(connctJson);
        isConnected = true;
        break;
      }
      delay(2);
    }
  }
  std::string connextResault = "{\"event\":\"connectWifi\",\"data\":[{\"isConnected\":" + std::string(isConnected ? "true" : "false") + ",\"conected\":" + ListWifiJson() + "}]}";
  return connextResault;
}

std::string setMechineName(std::string* mechineNameJson) {
  MECHINE_NAME = *mechineNameJson;
  saveMechineName(mechineNameJson);
  return MechineNameJson();
}

std::string MechineNameJson() {
  StaticJsonDocument<100> returnDoc;
  returnDoc["event"] = "mechineName";
  JsonArray data = returnDoc.createNestedArray("data");
  data.add(MECHINE_NAME);
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------mechine name ---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string setWifiServer(std::string* wifiJson) {
  StaticJsonDocument<100> doc;
  DeserializationError error = deserializeJson(doc, *wifiJson);
  if (error) {
    Serial.println("DeserializationError error");
    return WifiServerJson();
  }

  std::string newSsid = doc["name"].as<std::string>();
  std::string newPassword = doc["pass"].as<std::string>();
  Serial.print(newSsid.c_str());
  Serial.println(newPassword.c_str());
  if (newSsid != "" && newPassword != "") {
    WiFi.softAP(newSsid.c_str(), newPassword.c_str());
    saveServerWifiPassword(wifiJson);
    ap_ssid = newSsid;
    ap_password = newPassword;
  }
  return WifiServerJson();
}

std::string WifiServerJson() {
  StaticJsonDocument<100> returnDoc;
  returnDoc["event"] = "wifiServer";
  JsonArray dataArray = returnDoc.createNestedArray("data");
  JsonObject wifiMechine = dataArray.createNestedObject();
  wifiMechine["name"] = ap_ssid;
  wifiMechine["pass"] = ap_password;

  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------mechine name ---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string NewNotificationJson(Notification* newNoti) {
  StaticJsonDocument<300> returnDoc;
  returnDoc["event"] = "newNoti";
  JsonArray dataArray = returnDoc.createNestedArray("data");

  // Add an object to the array
  JsonObject rgbData = dataArray.createNestedObject();
  rgbData["type"] = newNoti->type;
  rgbData["dateTime"] = String(newNoti->day) + "/" + String(newNoti->month) + "/" + String(newNoti->year) + " " + String(newNoti->hh) + ":" + String(newNoti->mm);
  rgbData["title"] = newNoti->title;
  rgbData["detail"] = newNoti->detail;

  // Serialize to std::string
  std::string returnString;
  serializeJson(returnDoc, returnString);
  Serial.println("---------noti---------");
  Serial.println(returnString.c_str());
  return returnString;
}

std::string initNotificationJson() {
  std::string notis = LoadNotification();
  if (notis != "") {
    notis = notis.substr(0, notis.length() - 1);
  }
  std::string notiJson = "{\"event\":\"initNoti\",\"data\":[[" + notis + "]]}";
  Serial.println(notiJson.c_str());
  return notiJson;
}
// Finally, passing messages around. If we receive something, we send it to all
// other clients
void ChatHandler::onMessage(WebsocketInputStreambuf* inbuf) {
  // Get the input message
  std::ostringstream ss;
  std::string msg, action, data, seperate = ":";
  ss << inbuf;
  msg = ss.str();
  std::string returnMsg = "";
  size_t endActionIndex = msg.find(seperate);
  action = msg.substr(0, endActionIndex);  //path
  Serial.println(action.c_str());
  data = msg.substr(endActionIndex + 1, msg.length());  //data
  Serial.println(data.c_str());

  if (!IS_UPDATING) {
    if (action == "init") {
      sendMessageToAllClients(LightJson());
      sendMessageToAllClients(LightProgramJson());
      sendMessageToAllClients(TempControlJson());
      sendMessageToAllClients(CleanDueDateJson());
      sendMessageToAllClients(CleanJson());
      sendMessageToAllClients(FeedProgramJson());
      sendMessageToAllClients(PumpInJson());
      sendMessageToAllClients(PumpOutJson());
      sendMessageToAllClients(ChangeWaterJson());
      sendMessageToAllClients(ChangeWaterDateJson());
      sendMessageToAllClients(MechineNameJson());
      sendMessageToAllClients(WifiServerJson());

      sendMessageToAllClients(ListWifiJson());
      sendMessageToAllClients(initNotificationJson());

      return;
    } else if (action == "timeChange") {
      returnMsg = *setDateTime(&data);
    } else if (action == "lightControl") {
      returnMsg = setLightControl(&data);
    } else if (action == "lightPrograms") {
      returnMsg = setLightPrograms(&data);
    } else if (action == "tempControl") {
      returnMsg = setTempControl(&data);
    } else if (action == "setUv") {
      returnMsg = setToggleUV();
    } else if (action == "cleanedFilter") {  //วันที่ล้างกรอง
      returnMsg = setCleanedDueDateFilter(&data);
    } else if (action == "filterChange") {  //กรอง
      returnMsg = setClean(&data);
    } else if (action == "feedFood") {  //ให้ทันที
      FeedFood(&data);
    } else if (action == "feedProgram") {  //ตั้งโปรแกรมให้
      returnMsg = setFeedProgram(&data);
    } else if (action == "pumpWaterIn") {
      returnMsg = setTogglePumpIn();
    } else if (action == "pumpWaterOut") {
      returnMsg = setTogglePumpOut();
    } else if (action == "changeWater") {
      returnMsg = setToggleChangeWater();
    } else if (action == "setChangeWaterDate") {
      returnMsg = setChangeWater(&data);
    } else if (action == "loadWifi") {
      returnMsg = ListWifiJson();
    } else if (action == "connectWifi") {
      returnMsg = connctWifi(&data);
    } else if (action == "mechineName") {
      returnMsg = setMechineName(&data);
    } else if (action == "wifiServer") {
      returnMsg = setWifiServer(&data);
    } else if (action == "changeUserPass") {
      saveUserPass(&data);
      returnMsg = "{\"event\":\"changeUserPass\",\"data\":[" + data + "]}";
    } else if (action == "setNotification") {
      saveNotification(&data);  // [{data}] save to {data},{data1},
    } else if (action == "") {
    }
    // Send it back to every client
    for (int i = 0; i < MAX_CLIENTS; i++) {
      if (activeClients[i] != nullptr) {
        activeClients[i]->send(returnMsg, SEND_TYPE_TEXT);
      }
    }
  }
}

void sendAlertNotification(Notification* newNoti) {
  bool noted = false;  //ถ้าแจ้งไปแล้วไม่แจ้งแล้ว
  for (Notification noti : Notifications) {
    if (newNoti->title == noti.title && newNoti->day == noti.day && newNoti->month == noti.month && newNoti->year == noti.year) {
      noted = true;
    }
  }
  if (noted == false) {
    Notifications.push_back(*newNoti);
    std::string jsonNoti = "{\"type\":\"warn\",\"dateTime\":\"" + std::to_string(newNoti->day) + "/" + std::to_string(newNoti->month) + "/" + std::to_string(newNoti->year) + " " + std::to_string(newNoti->hh) + ":" + std::to_string(newNoti->mm) + ":" + std::to_string(newNoti->ss) + "\",\"title\":\"" + newNoti->title.c_str() + "\",\"detail\":\"" + newNoti->detail.c_str() + "\"},";
    //save to file
    AddNewNotification(&jsonNoti);
    //serialize
    std::string newNotiAlert = NewNotificationJson(newNoti);
    //send noti
    sendMessageToAllClients(newNotiAlert);
  } else {
    free(newNoti);
  }
}

void sendMessageToAllClients(const std::string& msg) {
  for (int i = 0; i < MAX_CLIENTS; i++) {
    if (activeClients[i] != nullptr) {
      activeClients[i]->send(msg, WebsocketHandler::SEND_TYPE_TEXT);
    }
  }
}

// of it using the activeClients array
WebsocketHandler* ChatHandler::create() {
  Serial.println("Creating new chat client!");
  ChatHandler* handler = new ChatHandler();
  for (int i = 0; i < MAX_CLIENTS; i++) {
    if (activeClients[i] == nullptr) {
      activeClients[i] = handler;
      break;
    }
  }
  return handler;
}

// When the websocket is closing, we remove the client from the array
void ChatHandler::onClose() {
  for (int i = 0; i < MAX_CLIENTS; i++) {
    if (activeClients[i] == this) {
      activeClients[i] = nullptr;
    }
  }
}
