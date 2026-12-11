//control moter or relay
void initControl() {
  const int freq = 5000;     // ความถี่ในการสร้างสัญญาณ PWM
  const int resolution = 8;  // ความละเอียด 0-16 bit

  ledcSetup(PUMP_WATER_IN_PWM_CH0, freq, resolution);
  ledcAttachPin(PIN_PUMP_WATER_IN_PWM, PUMP_WATER_IN_PWM_CH0);
  ledcWrite(PUMP_WATER_IN_PWM_CH0, 0);

  ledcSetup(PUMP_WATER_OUT_PWM_CH1, freq, resolution);
  ledcAttachPin(PIN_PUMP_WATER_OUT_PWM, PUMP_WATER_OUT_PWM_CH1);
  ledcWrite(PUMP_WATER_OUT_PWM_CH1, 0);

  ledcSetup(PUMP_WATER_HOT_CH2, freq, resolution);
  ledcAttachPin(PIN_PUMP_WATER_HOT_PWM, PUMP_WATER_HOT_CH2);
  ledcWrite(PUMP_WATER_HOT_CH2, 0);

  ledcSetup(PUMP_WATER_COOL_CH3, freq, resolution);
  ledcAttachPin(PIN_PUMP_WATER_COOL_PWM, PUMP_WATER_COOL_CH3);
  ledcWrite(PUMP_WATER_COOL_CH3, 0);

  ledcSetup(PUMP_PELTIRE_CH4, freq, resolution);
  ledcAttachPin(PIN_PUMP_PELTIRE_PWM, PUMP_PELTIRE_CH4);
  ledcWrite(PUMP_PELTIRE_CH4, 0);
}

//write all low
void initIOexpands() {
  IOexpanderWrite_PCF8574(FEED_PCF8574_ADDR, 0x00);
  IOexpanderWrite_PCF8574(OTHER_PCF8574_ADDR, 0x00);
  IOexpanderWrite_PCF8574(KEY_PAD_PCF8574_ADDR, 0x00);
}
//write all low
void stopEveryThingInIO() {
  IOexpanderWrite_PCF8574(FEED_PCF8574_ADDR, 0x00);
  IOexpanderWrite_PCF8574(OTHER_PCF8574_ADDR, 0x00);
  ledcWrite(PUMP_WATER_IN_PWM_CH0, 0);
  ledcWrite(PUMP_WATER_OUT_PWM_CH1, 0);
  ledcWrite(PUMP_WATER_HOT_CH2, 0);
  ledcWrite(PUMP_WATER_COOL_CH3, 0);
  ledcWrite(PUMP_PELTIRE_CH4, 0);
}
//------------------------------------------------------------control pump--------------------------------------------------------------
void pumpInOn() {
  if (ChangeWater.speed < 0.1) {
    ledcWrite(PUMP_WATER_IN_PWM_CH0, (int)(0.5 * 255));
  } else {
    ledcWrite(PUMP_WATER_IN_PWM_CH0, (int)(ChangeWater.speed * 255));
  }
}

void pumpInOff() {
  ledcWrite(PUMP_WATER_IN_PWM_CH0, 0);
}

void pumpOutOn() {
  if (ChangeWater.speed < 0.1) {
    ledcWrite(PUMP_WATER_OUT_PWM_CH1, (int)(0.5 * 255));
  } else {
    ledcWrite(PUMP_WATER_OUT_PWM_CH1, (int)(ChangeWater.speed * 255));
  }
}

void pumpOutOff() {
  ledcWrite(PUMP_WATER_OUT_PWM_CH1, 0);
}

//------------------------------------------------------------control pump--------------------------------------------------------------

//Write a byte to the IO expander 0=low 1=high
void IOexpanderWrite_PCF8574(byte address, byte _data) {
  Wire.beginTransmission(address);
  Wire.write(_data);
  Wire.endTransmission();
}

//Read a byte from the IO expander
byte IOexpanderRead_PCF8574(int address) {
  byte _data;
  Wire.requestFrom(address, 1);
  if (Wire.available()) {
    _data = Wire.read();
  }
  return _data;
}