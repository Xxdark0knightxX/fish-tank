#ifndef TYPECONTROL_H
#define TYPECONTROL_H
//--------------------------------------------------ควบคุมอุณภูมิ----------------------------------------------
//ประเภทปลาที่เลือกเอง
struct FishType {
  int id;
  String name;
  float tempValue;
  float min;
  float max;
};
//การคอบคุมอุณภูมิ
struct ControlTemp {
  bool isOn;               //เปิดปิดการควบคุม
  bool isPicking;          //เลือกเอง
  float pickingTempValue;  //ค่าอุณภูมิที่เลือกเอง
  FishType chooseByType;   //เลือกตามชนิดปลา
};
//----------------------------------------------------update temp not use---------------------------------------------
struct UpdateGraphTemp {
  String time;
  float temp;
};
//---------------------------------------------------time-----------------------------------------------------
struct Time {
  String day;  //?
  u_int8_t date;
  u_int8_t month;
  u_int16_t year;
  u_int8_t hour;
  u_int8_t min;
};
//----------------------------------------------------filterกรอง-----------------------------------------------
struct Filter {
  bool isOn;
  u_int16_t everyDate;
  float speed;
  u_int8_t dayLeft;
};
struct ChangeFilterDate {
  u_int8_t date;
  u_int8_t month;
  u_int16_t year;
};
//----------------------------------------------------feed timer------------------------------------------------
struct FeedTimerProgram {
  u_int8_t feedRound;

  u_int8_t id;
  String name;
  u_int8_t hour;
  u_int8_t min;
  bool isOn;

  bool sun;
  bool mon;
  bool tue;
  bool wed;
  bool thu;
  bool fri;
  bool sat;
};
//----------------------------------------------------feed update type----------------------------------------------
struct FeedUpdate {
  bool isFeeding;
  u_int8_t feedCount;
  u_int8_t totalCount;
};
//---------------------------------------------------change water every date---------------------------------------------------
struct ChangeWater {
  bool isOn;
  u_int8_t everyDate;
  float speed;
};

//----------------------------------------------------------lighting control ----------------------------------------
struct LightControl {
  u_int8_t red;
  u_int8_t green;
  u_int8_t blue;
  float brightness;
};
struct LightProgram {
  u_int8_t id;
  bool isOpen;  //onoff program
  String name;

  u_int8_t hour;
  u_int8_t min;
  bool isOn;  //onn or off light

  bool sun;
  bool mon;
  bool tue;
  bool wed;
  bool thu;
  bool fri;
  bool sat;
};
//-------------------------------------------------------------notification---------------------------------------------
struct Notification {
  bool isSolve;
  String type;   //"warn" | "question" | "danger" | "check"
  String title;  //"อุณภูมิสูงเกิน" | "อุณภูมิต่ำเกิน" | "ดูดน้ำไม่ออก" | "ดูน้ำไม่เข้า" | "อาหารเหลือน้อย" | "เปลี่ยนน้ำเรียบร้อย" |"ให้อาหารเรียบร้อย"
  String detail;
  u_int16_t year;
  u_int8_t month;
  u_int8_t day;
  u_int8_t hh;
  u_int8_t mm;
  u_int8_t ss;
};
//-------------------------------------------------------------current time------------------------------------------------
struct NOW_RTC {
  u_int16_t year;
  u_int8_t month;
  String week;
  u_int8_t day;
  u_int8_t hh;
  u_int8_t mm;
  u_int8_t ss;
};
#endif