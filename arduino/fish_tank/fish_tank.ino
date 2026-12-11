
//------------------------------------------------sd card---------------------------------------------------
/*
 * Connect the SD card to the following pins:
 *
 * SD Card | ESP32
 *    D2       -
 *    D5       SS
 *    CMD      MOSI
 *    VSS      GND
 *    VDD      3.3V
 *    CLK      SCK
 *    VSS      GND
 *    D0       MISO
 */
#include "FS.h"
#include "SD.h"
#include "SPI.h"
const u_int8_t SD_ss = 5;
//-----------------------------------------------------rtc---------------------------------------------------
#include <Wire.h>
#include <I2C_RTC.h>
static DS3231 RTC;
//----------------------------------------------------json---------------------------------------------------
#include <ArduinoJson.h>
//---------------------------------------------------update--------------------------------------------------
#include <Update.h>
//---------------------------------------------------wifi----------------------------------------------------
#include <WiFi.h>
#include <WiFiClient.h>
#include <WebServer.h>
#include <ESPmDNS.h>

// Your Wi-Fi credentials
std::string ssid = "";  //"DESKTOP Anpoong";
std::string password = "katana7999";

// Access Point credentials
std::string ap_ssid = "ESP32-AP";
std::string ap_password = "87654321";

IPAddress apIP(192, 168, 10, 1);     // Set your AP IP
IPAddress gateway(192, 168, 10, 1);  // Usually same as AP IP
IPAddress subnet(255, 255, 255, 0);  // Subnet mask
//-----------------------------------------------ssl server and nossl-----------------------------------------
// Includes for the server
#include <HTTPSServer.hpp>
#include <SSLCert.hpp>
#include <HTTPRequest.hpp>
#include <HTTPResponse.hpp>
#include <WebsocketHandler.hpp>
//form
#include <HTTPBodyParser.hpp>
#include <HTTPMultipartBodyParser.hpp>
#include <HTTPURLEncodedBodyParser.hpp>
// Max clients to be connected to the chat
#define MAX_CLIENTS 6
// We define two new HTTP-Header names. Those headers will be used internally
// to store the user name and group after authentication. If the client provides
// these headers, they will be ignored to prevent authentication bypass.
#define HEADER_USERNAME "X-USERNAME"
#define HEADER_GROUP "X-GROUP"
// Include certificate data (see note above)
#include "cert.h"
#include "private_key.h"
// The HTTPS Server comes in a separate namespace. For easier use, include it here.
using namespace httpsserver;

// Create an SSL certificate object from the files included above ...
SSLCert cert = SSLCert(
  example_crt_DER, example_crt_DER_len,
  example_key_DER, example_key_DER_len);
// ... and create a server based on this certificate.
// The constructor has some optional parameters like the TCP port that should be used
// and the max client count. For simplicity, we use a fixed amount of clients that is bound
// to the max client count.
HTTPSServer secureServer = HTTPSServer(&cert, 443, MAX_CLIENTS);
HTTPServer insecureServer = HTTPServer();

//-------------------------------------------------------------web socket------------------------------------------------------

// As websockets are more complex, they need a custom class that is derived from WebsocketHandler
class ChatHandler : public WebsocketHandler {
public:
  // This method is called by the webserver to instantiate a new handler for each
  // client that connects to the websocket endpoint
  static WebsocketHandler* create();

  // This method is called when a message arrives
  void onMessage(WebsocketInputStreambuf* input);

  // Handler function on connection close
  void onClose();
};

// Simple array to store the active clients:
ChatHandler* activeClients[MAX_CLIENTS];
//----------------------------------------------pin io and address-------------------------------------------------
const int PIN_PUMP_WATER_IN_PWM = 27;
const int PIN_PUMP_WATER_OUT_PWM = 26;
const int PIN_PUMP_WATER_HOT_PWM = 25;
const int PIN_PUMP_WATER_COOL_PWM = 33;
const int PIN_PUMP_PELTIRE_PWM = 32;

const int PUMP_WATER_IN_PWM_CH0 = 0;
const int PUMP_WATER_OUT_PWM_CH1 = 1;
const int PUMP_WATER_HOT_CH2 = 2;
const int PUMP_WATER_COOL_CH3 = 3;
const int PUMP_PELTIRE_CH4 = 4;
//#################pcf8574 0x01=0000.0001 hiegh=1######################
//keyoad address i2c
const byte KEY_PAD_PCF8574_ADDR = 0x20;
//feed food4 sensor food1 i2c
//step motor 0xF0
//sensor empty food 0x01
//sensor is open tank 0x02;
const byte FEED_PCF8574_ADDR = 0x21;
const byte STEP_MOTOR_VALUE[] = { 0xC0, 0x60, 0x30, 0x90 };  //full step
const byte EMPTY_FOOD_VALUE = 0x01;
const byte OPEN_TANK_FOOD_VALUE = 0x02;
//open mechine waterrank3  i2c
//water rank top=0x01 mid=0x02 BOTTOM=0x04
//beep=0x08
const byte OTHER_PCF8574_ADDR = 0x22;
const byte WATER_RANK_TOP_VALUE = 0x01;
const byte WATER_RANK_MID_VALUE = 0x02;
const byte WATER_RANK_BOTTOM_VALUE = 0x04;
const byte BEEP_VALUE = 0x08;
const byte UV_VALUE = 0x10;
//crystal lcd i2c
const byte LCD_ADDR = 0x27;
//---------------------------water temp--------------------------------
#include <OneWire.h>
#include <DallasTemperature.h>

// GPIO where the DS18B20 is connected to
const int oneWireBus = 35;

// Setup a oneWire instance to communicate with any OneWire devices
OneWire oneWire(oneWireBus);

// Pass our oneWire reference to Dallas Temperature sensor
DallasTemperature sensors(&oneWire);
static float WATER_TEMP = 0.00;
//--------------------------------------------------------type----------------------------------------------------
#include "TYPECONTROL.h"
#include <vector>

ControlTemp static ControlTemp;

Filter static Filter;
ChangeFilterDate static ChangeFilterDate;

std::vector<FeedTimerProgram> static FeedTimerPrograms;

LightControl static LightControl;
std::vector<LightProgram> static LightPrograms;
//change every date
ChangeWater static ChangeWater;

NOW_RTC static NOW_RTC;
std::vector<Notification> static Notifications;

std::string static MECHINE_NAME = "";

static bool IS_ON_UV = false;
static float PH_VALUE = 0.00;
static float TEMPERATURE = 0.00;
// 0=off/done,1=waterout to mid (test not empty water),2=waterin to top(test not empty water),3=water out to bottom,4=water in to top END
static int CHANGE_WATER_STEP = 0;
static bool IS_PUMP_WATER_IN_ON = false;
static bool IS_PUMP_WATER_OUT_ON = false;
static bool IS_CHANGING_WATER = false;
unsigned long CHNAGE_WATER_TIMEOUT = 0;

static bool IS_FEEDING = true;
static u_int8_t FEED_COUNT = 0;
static u_int8_t TOTAL_FEED_COUNT = 0;

static bool IS_UPDATING = false;

void setup(void) {

  Serial.begin(115200);
  if (!SD.begin(SD_ss)) {
    Serial.println("Card Mount Failed");
    return;
  }
  Wire.begin();  //i2c io expand
  initControl();
  initIOexpands();

  initMechineName();

  initLight();
  initLightProgram();
  initTempProgram();

  initFilterProgram();
  initCleanDateProgram();

  initFeedFoodProgram();
  initChangeWaterProgram();

  RTC.begin();
  RTC.setHourMode(CLOCK_H24);

  initServertWifiPassword();
  WiFi.mode(WIFI_STA);
  WiFi.softAPConfig(apIP, gateway, subnet);
  // Start Access Point
  WiFi.softAP(ap_ssid.c_str(), ap_password.c_str());
  Serial.println("Access Point Started.");
  Serial.print("AP IP address: ");
  Serial.println(WiFi.softAPIP());

  initConnectWifiPassword();
  // Start Station mode (connect to existing WiFi)
  if (ssid != "")
    WiFi.begin(ssid.c_str(), password.c_str());
  /*
  while(WiFi.status() != WL_CONNECTED){
     Serial.print(".");
  }*/
  //delay(5000);
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\nConnected to WiFi network.");
    Serial.print("STA IP address: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\nFailed to connect to WiFi. Continuing with AP mode only.");
  }

  xTaskCreatePinnedToCore(serverTask, "https443", 30000, NULL, 1, NULL, 0);
}

unsigned long lastSendTime = 0;

void loop(void) {
  //Serial.println("-------------loop ---------------");
  if (!IS_UPDATING) {
    readTime();
    readWaterTemp();
    unsigned long currentMillis = millis();
    if (currentMillis - lastSendTime >= 20000) {
      //Serial.println("-------------test: ---------------");

      std::string msg = "{\"event\":\"realTimeUpdate\",\"data\":[";
      msg += std::string(IS_ON_UV ? "true" : "false") + ",";
      msg += std::string(IS_PUMP_WATER_IN_ON ? "true" : "false") + ",";
      msg += std::string(IS_PUMP_WATER_OUT_ON ? "true" : "false") + ",";
      msg += std::string(IS_CHANGING_WATER ? "true" : "false") + ",";
      msg += std::string("{\"time\":\"" + std::to_string(NOW_RTC.hh) + ":" + std::to_string(NOW_RTC.mm) + ":" + std::to_string(NOW_RTC.ss) + "\",\"temp\":" + std::to_string(TEMPERATURE) + "}") + ",";
      msg += std::string("{\"day\":\"" + std::string(NOW_RTC.week.c_str()) + "\",\"date\":" + std::to_string(NOW_RTC.day) + ",\"month\":" + std::to_string(NOW_RTC.month) + ",\"year\":" + std::to_string(NOW_RTC.year) + ",\"hour\":" + std::to_string(NOW_RTC.hh) + ",\"min\":" + std::to_string(NOW_RTC.mm) + "}") + ",";
      msg += "{\"isFeeding\":" + std::string(IS_FEEDING ? "true" : "false") + ",\"feedCount\":" + std::to_string(FEED_COUNT) + ",\"totalCount\":" + std::to_string(TOTAL_FEED_COUNT) + "},";
      msg += "{\"ph\":"+std::to_string(PH_VALUE) + ",\"time\":\"" + std::to_string(NOW_RTC.hh) + ":" + std::to_string(NOW_RTC.mm) + ":" + std::to_string(NOW_RTC.ss) + "\"}";
      msg += "]}";

      //Serial.println(msg.c_str());
      sendMessageToAllClients(msg);
      Serial.println(esp_get_free_heap_size());
      //Serial.println("loop " + String(xPortGetCoreID()));
      //sendMessageToAllClients(LightJson());
      lastSendTime = currentMillis;
    }

    //เปลี่ยนน้ำทุกวันที่ ที่ตั้งไว้
    if (ChangeWater.isOn) {
      if (NOW_RTC.day % ChangeWater.everyDate == 0 && NOW_RTC.hh == 0 && NOW_RTC.mm == 0 && NOW_RTC.ss == 0) {
        CHANGE_WATER_STEP = 1;
      }
    }

    byte changeWater = IOexpanderRead_PCF8574(OTHER_PCF8574_ADDR);

    //open uv
    if (IS_ON_UV) {
      IOexpanderWrite_PCF8574(OTHER_PCF8574_ADDR, changeWater | UV_VALUE);
    } else {
      IOexpanderWrite_PCF8574(OTHER_PCF8574_ADDR, changeWater & (!UV_VALUE));
    }

    //กำลังเปลี่ยนน้ำ
    if (IS_CHANGING_WATER) {
      //เปลี่นนี้ำ
      switch (CHANGE_WATER_STEP) {
        case 1:
          //สูบน้ำออก
          IS_PUMP_WATER_OUT_ON = true;
          IS_PUMP_WATER_IN_ON = false;
          //จนถึง lavel mid
          if (changeWater & WATER_RANK_MID_VALUE == WATER_RANK_MID_VALUE) {
            CHANGE_WATER_STEP = 2;
            CHNAGE_WATER_TIMEOUT = millis();
          }
          if (CHNAGE_WATER_TIMEOUT - millis() >= (1000 * 60 * 10)) {  //> 10 minite
            Notification newNoti = { false, "warn", "ดูดน้ำไม่ออก", "ที่ระดับกึ่งกลาง ลำดับที่" + String(CHANGE_WATER_STEP), NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
            sendAlertNotification(&newNoti);
          }
          break;

        case 2:
          //สูบน้ำเข้า
          IS_PUMP_WATER_OUT_ON = false;
          IS_PUMP_WATER_IN_ON = true;
          //จนถึง lavel top
          if (changeWater & WATER_RANK_TOP_VALUE == WATER_RANK_TOP_VALUE) {
            CHANGE_WATER_STEP = 3;
            CHNAGE_WATER_TIMEOUT = millis();
          }
          if (CHNAGE_WATER_TIMEOUT - millis() >= (1000 * 60 * 10)) {  //> 10 minite
            Notification newNoti = { false, "warn", "ดูน้ำไม่เข้า", "ที่ระดับสูงสุด ลำดับที่" + String(CHANGE_WATER_STEP), NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
            sendAlertNotification(&newNoti);
          }
          break;

        case 3:
          //สูบน้ำออก
          IS_PUMP_WATER_OUT_ON = true;
          IS_PUMP_WATER_IN_ON = false;
          //จนถึง lavel low
          if (changeWater & WATER_RANK_BOTTOM_VALUE == WATER_RANK_BOTTOM_VALUE) {
            CHANGE_WATER_STEP = 4;
            CHNAGE_WATER_TIMEOUT = millis();
          }
          if (CHNAGE_WATER_TIMEOUT - millis() >= (1000 * 60 * 10)) {  //> 10 minite
            Notification newNoti = { false, "danger", "ดูดน้ำไม่ออก", "ที่ระดับต่ำสุด ลำดับที่" + String(CHANGE_WATER_STEP), NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
            sendAlertNotification(&newNoti);
          }
          break;

        case 4:
          //สูบน้ำเข้า
          IS_PUMP_WATER_OUT_ON = false;
          IS_PUMP_WATER_IN_ON = true;
          //จนถึง lavel top
          if (changeWater & WATER_RANK_TOP_VALUE == WATER_RANK_TOP_VALUE) {
            CHANGE_WATER_STEP = 0;  //stop
            IS_PUMP_WATER_OUT_ON = false;
            IS_PUMP_WATER_IN_ON = false;
            CHNAGE_WATER_TIMEOUT = 0;
            Notification newNoti = { false, "check", "เปลี่ยนน้ำเรียบร้อย", "เปลี่ยนน้ำสำเร็จ", NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
            sendAlertNotification(&newNoti);
          }
          if (CHNAGE_WATER_TIMEOUT - millis() >= (1000 * 60 * 10)) {  //> 10 minite
            Notification newNoti = { false, "warn", "ดูน้ำไม่เข้า", " ที่ระดับสูงสุด ลำดับที่" + String(CHANGE_WATER_STEP), NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
            sendAlertNotification(&newNoti);
          }
          break;
      }

      if (IS_PUMP_WATER_IN_ON) {
        pumpInOn();
      } else {
        pumpInOff();
      }
      if (IS_PUMP_WATER_OUT_ON) {
        pumpOutOn();
      } else {
        pumpOutOff();
      }
    } else {

      if (IS_PUMP_WATER_IN_ON) {
        //สูบน้ำเข้า
        pumpInOn();
        //จนถึง lavel top
        if (changeWater & WATER_RANK_TOP_VALUE == WATER_RANK_TOP_VALUE) {
          pumpInOff();
          IS_PUMP_WATER_IN_ON = false;  //stop
        }
      } else {
        //ปิด
        pumpInOff();
      }
      if (IS_PUMP_WATER_OUT_ON) {
        //สูบน้ำออก
        pumpOutOn();
        //จนถึง lavel low
        if (changeWater & WATER_RANK_BOTTOM_VALUE == WATER_RANK_BOTTOM_VALUE) {
          pumpOutOff();
          IS_PUMP_WATER_OUT_ON = false;  //stop
        }
      } else {
        //ปิด
        pumpOutOff();
      }
    }
    //control temp pid
    if (ControlTemp.isOn) {

      float controlTemp = 0.0;
      if (ControlTemp.isPicking) {  //ปรับเอง
        controlTemp = ControlTemp.pickingTempValue;
      } else {  //ตามที่เลือก
        controlTemp = ControlTemp.chooseByType.tempValue;
      }

      float diff = controlTemp - WATER_TEMP;  //set_point - temp

      if (diff >= 1) {  //to cold
        int error = 128 + (int)((1 - (controlTemp / diff)) * 128);
        ledcWrite(PUMP_PELTIRE_CH4, 255);  //เปิดตัวทำความร้อนเย็นเต็มที่
        ledcWrite(PUMP_WATER_HOT_CH2, error);
      } else if (diff <= -1) {  //to hot
        int error = 128 + (int)(((controlTemp / diff)) * 128);
        ledcWrite(PUMP_PELTIRE_CH4, 255);  //เปิดตัวทำความร้อนเย็นเต็มที่
        ledcWrite(PUMP_WATER_COOL_CH3, error);
      } else {
        //0 off control
        ledcWrite(PUMP_PELTIRE_CH4, 0);  //ปิดตัวทำความร้อนเย็นเต็มที่
        //เปิดมอเตอร์ทั้งสอง
        ledcWrite(PUMP_WATER_HOT_CH2, (int)(255 * Filter.speed));
        ledcWrite(PUMP_WATER_COOL_CH3, (int)(255 * Filter.speed));
      }

      //noti overtemp
      if (diff >= 4) {  //to cold
        Notification newNoti = { false, "danger", "อุณภูมิต่ำเกิน", "ขณะนี้อุณภูมิ " + String(WATER_TEMP) + " องศา", NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.mm, NOW_RTC.ss };
        sendAlertNotification(&newNoti);
      } else if (diff <= -4) {  //to hot
        Notification newNoti = { false, "danger", "อุณภูมิสูงเกิน", "ขณะนี้อุณภูมิ " + String(WATER_TEMP) + " องศา", NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
        sendAlertNotification(&newNoti);
      }

    } else {  //filter
      if (Filter.isOn) {
        //เปิดมอเตอร์ทั้งสอง
        ledcWrite(PUMP_WATER_HOT_CH2, (int)(255 * Filter.speed));
        ledcWrite(PUMP_WATER_COOL_CH3, (int)(255 * Filter.speed));
      } else {
        //0 off control
        ledcWrite(PUMP_PELTIRE_CH4, 0);  //ปิดตัวทำความร้อนเย็นเต็มที่
        //ปิดมอเตอร์ทั้งสอง
        ledcWrite(PUMP_WATER_HOT_CH2, 0);
        ledcWrite(PUMP_WATER_COOL_CH3, 0);
      }
    }

    //feed food
    if (TOTAL_FEED_COUNT > 0) {
      IS_FEEDING = true;
      //feed 1round per loop
      int rev = ((int)(180 / 0.7)) - 2;
      for (int angle = 0; angle < rev; angle++) {
        for (int i = 0; i < 4; i++) {
          IOexpanderWrite_PCF8574(FEED_PCF8574_ADDR, STEP_MOTOR_VALUE[i]);
        }
      }
      FEED_COUNT++;
      delay(1000);
    } else {
      IS_FEEDING = false;
    }
    if (TOTAL_FEED_COUNT == FEED_COUNT) {
      TOTAL_FEED_COUNT = 0;
      FEED_COUNT = 0;
      Notification newNoti = { false, "check", "ให้อาหารเรียบร้อย", "ให้อาหารเรียบร้อย "+String(TOTAL_FEED_COUNT)+" รอบ", NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
      sendAlertNotification(&newNoti);
    }

    byte feedfood = IOexpanderRead_PCF8574(FEED_PCF8574_ADDR); 
    //empty food
    if (feedfood & EMPTY_FOOD_VALUE == EMPTY_FOOD_VALUE) {
      Notification newNoti = { false, "warn", "อาหารเหลือน้อย", "ขณะนี้หาหารเหลือน้อย", NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
      sendAlertNotification(&newNoti);
    }
    //open tank
    if (feedfood & OPEN_TANK_FOOD_VALUE == OPEN_TANK_FOOD_VALUE) {
      Notification newNoti = { false, "danger", "ฝาเปิดอาหารอยู่", "กรุณาปิดฝาอาหาร", NOW_RTC.year, NOW_RTC.month, NOW_RTC.day, NOW_RTC.hh, NOW_RTC.ss, NOW_RTC.ss };
      sendAlertNotification(&newNoti);
    }
  } else {
    //stop everything
    stopEveryThingInIO();
  }
  vTaskDelay(100 / portTICK_PERIOD_MS);
}


void serverTask(void* params) {
  registerRoute();
  Serial.println("Starting server...");
  secureServer.start();
  insecureServer.start();

  if (secureServer.isRunning()) {
    Serial.print("Server ssl ready. Open the following URL in multiple browser windows to start chatting: https://");
    Serial.println(WiFi.localIP());
  }
  if (insecureServer.isRunning()) {
    Serial.print("Server no ssl ready. Open the following URL in multiple browser windows to start chatting: https://");
    Serial.println(WiFi.localIP());
  }
  while (true) {
    secureServer.loop();
    insecureServer.loop();
    delay(2);
  }
}