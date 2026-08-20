import machine
import utime
import math
from ssd1306 import SSD1306_I2C

# 配置PWM：GP15输出，频率=6MHz载波
pwm_pin = machine.Pin(15, machine.Pin.OUT)
led_pin = machine.Pin(25, machine.Pin.OUT)  # 可选：LED指示灯
pwm = machine.PWM(pwm_pin)
carrier_freq = 6_000_000  # 6MHz载波频率
pwm.freq(carrier_freq)

# 音符频率定义 (Hz)
NOTE_C4 = 262
NOTE_D4 = 294
NOTE_E4 = 330
NOTE_F4 = 349
NOTE_G4 = 392
NOTE_A4 = 440
NOTE_B4 = 494
NOTE_C5 = 523
NOTE_G3 = 196
NOTE_A3 = 220
NOTE_B3 = 247
NOTE_C3 = 131
NOTE_D3 = 147

# 旋律序列 (音符, 持续时间ms)
MELODY = [
    (NOTE_C4, 500), (NOTE_C4, 500), (NOTE_G4, 500), (NOTE_G4, 500),
    (NOTE_A4, 500), (NOTE_A4, 500), (NOTE_G4, 1000),
    (NOTE_F4, 500), (NOTE_F4, 500), (NOTE_E4, 500), (NOTE_E4, 500),
    (NOTE_D4, 500), (NOTE_D4, 500), (NOTE_C4, 1000)
]

# OLED初始化
i2c = machine.I2C(0, sda=machine.Pin(4), scl=machine.Pin(5))
oled = SSD1306_I2C(128, 64, i2c)
display_buffer = ["", "", "", ""]  # 4行滚动显示缓冲

def update_display(new_text):
    """更新OLED显示，简单滚动效果"""
    # 将现有文本向上滚动
    for i in range(len(display_buffer)-1):
        display_buffer[i] = display_buffer[i+1]
    display_buffer[-1] = new_text
    
    # 直接更新显示
    oled.fill(0)
    oled.text(f"Freq: {carrier_freq/1000000:.1f}MHz", 0, 0)  # 固定显示频率
    for i, text in enumerate(display_buffer):
        oled.text(text, 0, (i+1)*12)  # 从第二行开始显示
    oled.show()

def play_note(note_freq, duration_ms):
    """播放单个音符"""
    if note_freq == 0:  # 休止符
        pwm.duty_u16(0)
        utime.sleep_ms(duration_ms)
        return
        
    half_period_us = int(500_000 / note_freq)  # 音频半周期(μs)
    duration_us = duration_ms * 1000
    start_time = utime.ticks_us()
    
    while utime.ticks_diff(utime.ticks_us(), start_time) < duration_us:
        # 开启载波（50%占空比）
        pwm.duty_u16(32768)
        utime.sleep_us(half_period_us)
        
        # 关闭载波
        pwm.duty_u16(0)
        utime.sleep_us(half_period_us)

# 主循环：持续播放旋律
n = 1
while True:
    led_pin.on()  # 开启LED指示灯
    status_text = f"{n}>:broadcasting."
    print(status_text)
    update_display(status_text)
    
    for note, duration in MELODY:
        play_note(note, duration)
    
    # 播放结束后暂停2秒
    pwm.duty_u16(0)
    led_pin.off()  # 关闭LED指示灯
    status_text = f"{n}>:finished."
    print(status_text)
    update_display(status_text)
    n += 1
    utime.sleep(2)