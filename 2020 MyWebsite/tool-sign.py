
with open('dist/index.html', 'r+') as f:
    content = f.read()
    f.seek(0, 0)
    f.write('<!---\n   YUANYUBO Studio Official Website.\n   Powered by Fantastic Artwork Vue @ Evan You.\n   Author: YUANYUBO\n   Environment: production\n   Version: 1.x\n   ===\n   # Laugh and the world laughs with you, weep and you weep alone. #\n   # Carry Your World #\n-->\n'+content)