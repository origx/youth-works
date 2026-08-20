import machine
import sdcard
import os
import uos
import time


# ========== 硬件配置 ==========
SCK_PIN = 18
MOSI_PIN = 19
MISO_PIN = 16
CS_PIN = 17

# ========== 初始化SD卡 ==========
def init_sd_card():
    try:
        # 初始化SPI（低速启动）
        spi = machine.SPI(0,
                         sck=machine.Pin(SCK_PIN),
                         mosi=machine.Pin(MOSI_PIN),
                         miso=machine.Pin(MISO_PIN),
                         baudrate=400_000)  # 初始化时低速
        
        cs = machine.Pin(CS_PIN, machine.Pin.OUT)
        
        # 初始化SD卡对象
        sd = sdcard.SDCard(spi, cs)
        print("[√] SD卡硬件初始化成功")
        
        # 尝试挂载文件系统
        try:
            uos.mount(sd, "/sd")
            return sd, True, None
        except Exception as e:
            return None, False, "Mount"
            
    except Exception as e:
        return None, False, "Init"

# ========== 容量检测 ==========
def check_capacity(sd):
    try:
        # 计算总容量和剩余空间（单位：MB）
        total_blocks = sd.sectors
        block_size = 512  # 每扇区512字节
        total_mb = (total_blocks * block_size) / (1024 * 1024)
        
        # 获取剩余空间（通过创建临时文件计算）
        stat = uos.statvfs("/sd")
        free_mb = (stat[0] * stat[3]) / (1024 * 1024)  # 块大小 * 可用块数
        
        return True, total_mb, free_mb
        
    except Exception as e:
        return False, 0, 0

# ========== 可读可写性检测 ==========
def check_rw(sd):
    test_file = "/sd/rw_test.txt"
    try:
        # 测试写入
        with open(test_file, "w") as f:
            f.write("Test")
        
        # 测试读取
        with open(test_file, "r") as f:
            content = f.read()
        
        # 清理
        os.remove(test_file)
        return True, None
        
    except Exception as e:
        try:
            os.remove(test_file)  # 尝试清理残留文件
        except:
            pass
        return False, "RW"
    
# print("\n===== SD Scaner =====")
    
# # 初始化SD卡
# sd, init_status, init_msg = init_sd_card()
# print(init_msg)
# if not init_status:
#     print("SD卡初始化失败，请检查硬件！")
#     pass
    
# # 检查容量
# print("\n[1] 容量检测:")
# capacity_status, total_mb, free_mb = check_capacity(sd)
# if capacity_status:
#     print(f"总容量: {total_mb:.1f}MB, 剩余空间: {free_mb:.1f}MB")
# else:
#     print("容量检测失败")
    
# # 读写测试
# print("\n[2] 读写权限测试:")
# rw_status, rw_msg = check_rw(sd)
# if rw_status:
#     print("读写权限测试通过")
# else:
#     print("读写权限测试失败")

# print(os.listdir('/sd'))  # 列出SD卡根目录文件

# 卸载文件系统
uos.umount('/sd')