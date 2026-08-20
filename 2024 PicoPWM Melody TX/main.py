import machine
import math
import time
import font
from ssd1306 import SSD1306_I2C
import sdcard_test

# 初始化I2C和屏幕
i2c0 = machine.I2C(1, scl=machine.Pin(15), sda=machine.Pin(14), freq=400_000)  # 400kHz I2C
oled = SSD1306_I2C(128, 64, i2c0)
oled.fill(0)

# Initialize SD card
sd, init_ok, error_type = sdcard_test.init_sd_card()
init_msg = "SD Card OK" if init_ok else f"{error_type} Failed"
font.text(oled, init_msg, 0, 0)

if sd:
    # Check capacity
    cap_ok, total_mb, free_mb = sdcard_test.check_capacity(sd)
    if cap_ok:
        font.text(oled, f"Total:{total_mb:.1f}MB", 0, 25)
        font.text(oled, f"Free:{free_mb:.1f}MB", 0, 30)
    else:
        font.text(oled, "Check Cap Failed", 0, 25)
    
    # Check R/W
    rw_ok, error_type = sdcard_test.check_rw(sd)
    rw_msg = "RW Test OK" if rw_ok else f"RW {error_type} Failed"
    font.text(oled, rw_msg, 0, 45)
    
    # Clean up
    sdcard_test.uos.umount('/sd')

oled.smart_update()


