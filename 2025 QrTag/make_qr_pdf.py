#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
生成 A4 二维码矩阵 PDF
- 每个二维码只编码 6 位数字 ID（如 000001）
- 矩阵排版，带辅助裁剪虚线（贯穿整页网格，双线分割风格）
- 每个二维码下方标注 ID
- 使用 reportlab 内置 QR 绘制（无需外部 qrcode 库，无需联网）
- 字体从 ./TTF 文件夹加载，支持自动回退
"""

import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas
from reportlab.graphics.barcode import qr
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderPDF
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# ------------------ 可调参数 ------------------
START_ID = 24689
END_ID = 24758        # 生成 123456 - 123555 (100个)
ID_DIGITS = 5         # 编号位数

COLS = 7              # 每行个数
ROWS = 10              # 每页行数

PAGE_W, PAGE_H = A4
MARGIN_X = 12 * mm
MARGIN_Y = 15 * mm

QR_SIZE = 24 * mm     # 二维码边长
LABEL_GAP = -2 * mm  # 二维码与文字间距（可调，默认1.5mm）
FONT_SIZE = 8

# ---------- 字体配置（字体放在 ./TTF 文件夹下） ----------
FONT_REGULAR = "./ttf/JetBrainsMono-Bold-7.ttf"   # 替换为您的常规字体文件名
FONT_BOLD = "./ttf/JetBrainsMono-Bold-7.ttf"         # 替换为您的粗体文件名（如果不需要粗体可留空）
# ---------------------------------------------------------

OUTPUT_PATH = "./qrcodes_A4.pdf"
# ------------------------------------------------

# ==============================================================================
# 字体加载（带自动回退）
# ==============================================================================

def _find_fallback_font():
    """在系统里找一个可用的中文字体作为兜底"""
    candidates = [
        "C:\\Windows\\Fonts\\simsun.ttc",         # 宋体
        "C:\\Windows\\Fonts\\simhei.ttf",         # 黑体
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/System/Library/Fonts/PingFang.ttc",     # macOS
    ]
    return next((p for p in candidates if os.path.exists(p)), None)


def load_fonts(reg_path, bold_path=None):
    """
    注册字体，返回 (regular_font_name, bold_font_name)
    如果指定路径不存在，自动回退到系统字体或 Helvetica
    """
    # 常规字体
    fallback = _find_fallback_font()
    reg_font_name = "TagRegular"

    if reg_path and os.path.exists(reg_path):
        try:
            pdfmetrics.registerFont(TTFont(reg_font_name, reg_path))
            print(f"[字体] 已加载常规字体: {reg_path}")
        except Exception as e:
            print(f"[警告] 常规字体加载失败({e})，尝试回退...")
            reg_font_name = None
    else:
        reg_font_name = None

    if reg_font_name is None:
        if fallback:
            try:
                pdfmetrics.registerFont(TTFont("TagFallback", fallback))
                reg_font_name = "TagFallback"
                print(f"[字体] 已回退到系统字体: {fallback}")
            except:
                print("[字体] 回退失败，使用 Helvetica")
                reg_font_name = "Helvetica"
        else:
            print("[字体] 未找到任何字体，使用 Helvetica")
            reg_font_name = "Helvetica"

    # 粗体字体（如果提供了路径）
    bold_font_name = "TagBold"
    if bold_path and os.path.exists(bold_path):
        try:
            pdfmetrics.registerFont(TTFont(bold_font_name, bold_path))
            print(f"[字体] 已加载粗体字体: {bold_path}")
        except Exception as e:
            print(f"[警告] 粗体字体加载失败({e})，使用常规字体代替")
            bold_font_name = reg_font_name
    else:
        # 没有粗体文件，用常规字体代替
        bold_font_name = reg_font_name

    return reg_font_name, bold_font_name


# ==============================================================================
# 绘制函数（使用贯穿整页的网格剪切线，与第一版一致）
# ==============================================================================

def draw_cutting_guides(c, page_w, page_h, margin_x, margin_y, cell_w, cell_h, cols, rows):
    """
    在整个网格范围内画裁剪辅助虚线（贯穿整页网格区域）
    风格与第一版 generate_qr_tags.py 一致
    """
    c.saveState()
    c.setDash(2, 2)          # 虚线
    c.setLineWidth(0.4)
    c.setStrokeColorRGB(0.55, 0.55, 0.55)

    # 竖线（列分割线）
    for i in range(cols + 1):
        x = margin_x + i * cell_w
        c.line(x, margin_y, x, page_h - margin_y)

    # 横线（行分割线）
    for j in range(rows + 1):
        y = margin_y + j * cell_h
        c.line(margin_x, y, page_w - margin_x, y)

    c.restoreState()


def draw_qr_cell(c, cell_x, cell_y, cell_w, cell_h, code_id_str, reg_font):
    """在单个格子的中心绘制二维码 + 下方 ID 文本"""
    # 计算 QR 及文字整体的可用垂直空间，做居中排布
    text_h = FONT_SIZE
    block_h = QR_SIZE + LABEL_GAP + text_h - 6

    block_x = cell_x + (cell_w - QR_SIZE) / 2
    block_y = cell_y + (cell_h - block_h) / 2 + text_h + LABEL_GAP

    # 绘制二维码（使用 reportlab 内置 barcode.qr，纯本地生成）
    qr_widget = qr.QrCodeWidget(code_id_str)
    bounds = qr_widget.getBounds()
    qw = bounds[2] - bounds[0]
    qh = bounds[3] - bounds[1]
    scale_x = QR_SIZE / qw
    scale_y = QR_SIZE / qh

    d = Drawing(QR_SIZE, QR_SIZE, transform=[scale_x, 0, 0, scale_y, 0, 0])
    d.add(qr_widget)
    renderPDF.draw(d, c, block_x, block_y)

    # 绘制 ID 文本（使用常规字体）
    c.setFont(reg_font, FONT_SIZE)
    c.setFillColorRGB(0.1, 0.1, 0.1)
    text_y = cell_y + (cell_h - block_h) / 2 + (text_h - FONT_SIZE) / 2
    c.drawCentredString(cell_x + cell_w / 2, text_y + 1, "#"+code_id_str)


def build_pdf():
    # 加载字体
    reg_font, bold_font = load_fonts(FONT_REGULAR, FONT_BOLD)

    usable_w = PAGE_W - 2 * MARGIN_X
    usable_h = PAGE_H - 2 * MARGIN_Y
    cell_w = usable_w / COLS
    cell_h = usable_h / ROWS

    per_page = COLS * ROWS

    c = canvas.Canvas(OUTPUT_PATH, pagesize=A4)

    ids = list(range(START_ID, END_ID + 1))
    total = len(ids)
    pages = (total + per_page - 1) // per_page

    idx = 0
    for p in range(pages):
        # 绘制贯穿整页的网格裁剪线（与第一版一致）
        draw_cutting_guides(c, PAGE_W, PAGE_H, MARGIN_X, MARGIN_Y, cell_w, cell_h, COLS, ROWS)

        for r in range(ROWS):
            for col in range(COLS):
                if idx >= total:
                    break
                code_id = ids[idx]
                code_id_str = str(code_id).zfill(ID_DIGITS)

                # 行从上到下排列，reportlab 坐标原点在左下角，所以从顶部第一行开始
                row_from_top = r
                cell_x = MARGIN_X + col * cell_w
                cell_y = PAGE_H - MARGIN_Y - (row_from_top + 1) * cell_h

                draw_qr_cell(c, cell_x, cell_y, cell_w, cell_h, code_id_str, reg_font)
                idx += 1

        # 页脚信息
        c.setFont(reg_font, 8)
        c.setFillColorRGB(0.4, 0.4, 0.4)
        start_id = ids[p * per_page] if p * per_page < total else ids[-1]
        end_id = ids[min((p + 1) * per_page, total) - 1]
        c.drawString(MARGIN_X, MARGIN_Y - 8 * mm,
                      f"Page {p + 1} / {pages} | Range {str(start_id).zfill(ID_DIGITS)} - "
                      f"{str(end_id).zfill(ID_DIGITS)}")

        c.showPage()

    c.save()
    print(f"完成，共 {pages} 页，{total} 个二维码 -> {OUTPUT_PATH}")


if __name__ == "__main__":
    build_pdf()