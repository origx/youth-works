from machine import Pin
import utime

class LCD_4bit:
    def __init__(self, rs=0, e=1, d4=2, d5=3, d6=4, d7=5):
        # 初始化控制引脚
        self.rs = Pin(rs, Pin.OUT)
        self.e = Pin(e, Pin.OUT)
        self.data_pins = [Pin(p, Pin.OUT) for p in (d4, d5, d6, d7)]
        
        # 初始化序列
        self.cmd(0x33)  # 8位模式初始化
        self.cmd(0x32)  # 切换到4位模式
        self.cmd(0x28)  # 4位模式, 2行, 5x8字体
        self.cmd(0x0C)  # 开显示, 关光标
        self.cmd(0x06)  # 光标右移
        self.clear()
    
    def pulse_enable(self):
        self.e.value(1)
        utime.sleep_us(1)
        self.e.value(0)
        utime.sleep_us(100)
    
    def write_nibble(self, nibble):
        for i in range(4):
            self.data_pins[i].value((nibble >> i) & 1)
        self.pulse_enable()
    
    def write_byte(self, byte, mode):
        self.rs.value(mode)  # mode=0:命令, mode=1:数据
        self.write_nibble(byte >> 4)    # 高4位
        self.write_nibble(byte & 0x0F)  # 低4位
        utime.sleep_us(50)
    
    def cmd(self, command):
        self.write_byte(command, 0)
    
    def data(self, char):
        self.write_byte(char, 1)
    
    def clear(self):
        self.cmd(0x01)
        utime.sleep_ms(2)
    
    def write_str(self, text, line=0):
        addr = 0x80 + (0x40 * line)  # 首行0x80, 次行0xC0
        self.cmd(addr)
        for ch in text:
            self.data(ord(ch))

# 初始化LCD (RS=GP0, E=GP1, D4=GP2, D5=GP3, D6=GP4, D7=GP5)
lcd = LCD_4bit()

# 使用示例
lcd.write_str("Hello Pico!", 0)
lcd.write_str("LCD 4-bit mode", 1)