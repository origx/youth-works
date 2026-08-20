// handlers/scan.go
package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// ShowScanPage 显示扫描页面
func ShowScanPage(c *gin.Context) {
	c.HTML(http.StatusOK, "scan.html", gin.H{
		"Title": "扫码识别 - QrTag",
	})
}

// HandleScanSubmit 处理扫描提交
func HandleScanSubmit(db interface{}) gin.HandlerFunc {
	return func(c *gin.Context) {
		code := c.PostForm("code")
		mode := c.PostForm("mode")

		if code == "" {
			c.String(http.StatusBadRequest, "code is required")
			return
		}

		// 如果是扫描模式，跳转到结果页
		if mode == "scan" {
			c.Redirect(http.StatusFound, "/"+code)
			return
		}

		// 如果是管理模式，跳转到编辑页
		if mode == "manage" {
			c.Redirect(http.StatusFound, "/manage/"+code)
			return
		}

		c.Redirect(http.StatusFound, "/"+code)
	}
}
