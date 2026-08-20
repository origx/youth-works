// handlers/manage.go
package handlers

import (
	"QrTag/models"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// ShowManagePage 显示管理编辑页面
func ShowManagePage(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		code := c.Param("code")

		var label models.Label
		result := db.Where("code = ?", code).First(&label)

		data := gin.H{
			"Title": "编辑 - " + code,
			"Code":  code,
		}

		if result.Error == nil {
			data["Content"] = label.Content
			data["Exists"] = true
		} else {
			data["Content"] = ""
			data["Exists"] = false
		}

		c.HTML(http.StatusOK, "manage.html", data)
	}
}

// HandleManageUpdate 处理管理编辑提交
func HandleManageUpdate(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		code := c.PostForm("code")
		content := c.PostForm("content")

		if code == "" {
			c.String(http.StatusBadRequest, "code is required")
			return
		}

		// 查找或创建
		var label models.Label
		result := db.Where("code = ?", code).First(&label)

		if result.Error == gorm.ErrRecordNotFound {
			// 创建新记录
			label = models.Label{
				Code:    code,
				Content: content,
			}
			db.Create(&label)
		} else {
			// 更新现有记录
			label.Content = content
			db.Save(&label)
		}

		c.Redirect(http.StatusFound, "/"+code)
	}
}
