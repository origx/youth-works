from machine import UART, Pin
import time

class JDY31_Bluetooth:
    def __init__(self, tx_pin=12, rx_pin=13, baudrate=9600):
        """
        初始化JDY-31蓝牙模块
        :param tx_pin: Pico的TX引脚(连接模块RX)
        :param rx_pin: Pico的RX引脚(连接模块TX)
        :param baudrate: 波特率(JDY-31默认9600)
        """
        self.uart = UART(0, baudrate=baudrate, tx=Pin(tx_pin), rx=Pin(rx_pin))
        self.buffer = bytearray()
    
    def send(self, message, end='\n'):
        """
        发送消息
        :param message: 要发送的消息(字符串或字节)
        :param end: 结束符(默认换行)
        """
        if isinstance(message, str):
            message = message.encode('utf-8')
        if isinstance(end, str):
            end = end.encode('utf-8')
        self.uart.write(message + end)
        print(f"[Sent] {message.decode('utf-8')}")
    
    def receive(self, timeout=1000):
        """
        接收消息
        :param timeout: 超时时间(毫秒)
        :return: 接收到的消息或None
        """
        start = time.ticks_ms()
        while time.ticks_diff(time.ticks_ms(), start) < timeout:
            if self.uart.any():
                data = self.uart.read(self.uart.any())
                self.buffer.extend(data)
                
                # JDY-31通常以\r\n结尾
                while b'\r\n' in self.buffer:
                    line, self.buffer = self.buffer.split(b'\r\n', 1)
                    decoded = line.decode('utf-8').strip()
                    print(f"[Received] {decoded}")
                    return decoded
        return None
    
    def send_at_command(self, command, expected_response="OK", timeout=1000):
        """
        发送AT命令并等待响应
        :param command: AT命令(不带AT前缀)
        :param expected_response: 期望的响应
        :param timeout: 超时时间(毫秒)
        :return: 是否收到预期响应
        """
        self.send(f"AT+{command}")
        response = self.receive(timeout)
        return response and expected_response in response
    
    def config_module(self):
        """配置JDY-31模块"""
        print("配置JDY-31蓝牙模块...")
        
        # 1. 测试AT指令
        if not self.send_at_command("", "OK"):
            print("AT指令测试失败，请检查连接")
            return False
        
        # 2. 设置模块名称
        self.send_at_command("NAMEJDY-31-Pico", "OK")
        
        # 3. 设置配对码
        self.send_at_command("PIN1234", "OK")
        
        # 4. 查询模块信息
        self.send_at_command("VERSION", "JDY-31")
        
        print("配置完成")
        return True

def main():
    bluetooth = JDY31_Bluetooth()
    
    # 配置模块(可选，通常只需执行一次)
    bluetooth.config_module()
    
    print("等待蓝牙连接...")
    while True:
        # 发送数据示例
        bluetooth.send("Pico数据: " + str(time.ticks_ms()))
        
        # 接收处理数据
        received = bluetooth.receive()
        if received:
            if received == "LED ON":
                led = Pin(25, Pin.OUT)
                led.on()
                bluetooth.send("LED已打开")
            elif received == "LED OFF":
                led = Pin(25, Pin.OUT)
                led.off()
                bluetooth.send("LED已关闭")
            else:
                bluetooth.send("收到: " + received)
        
        time.sleep(1)

if __name__ == "__main__":
    main()