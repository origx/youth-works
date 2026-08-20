// handlers/page.go
package handlers

import (
	"QrTag/models"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// ShowResultPage 显示二维码对应的内容页面
func ShowResultPage(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		code := c.Param("code")
		if code == "" {
			c.String(http.StatusBadRequest, "code is required")
			return
		}

		var label models.Label
		result := db.Where("code = ?", code).First(&label)
		if result.Error != nil {
			if result.Error == gorm.ErrRecordNotFound {
				c.String(http.StatusNotFound, "未找到该编号对应的内容")
				return
			}
			c.String(http.StatusInternalServerError, "数据库错误")
			return
		}

		// 增加查看次数
		label.ViewCount++
		db.Save(&label)

		// 准备模板数据
		data := gin.H{
			"Title":     "QrTag - " + label.Code,
			"Code":      label.Code,
			"ViewCount": label.ViewCount,
			"LastEdit":  label.UpdatedAt.Format("2006-01-02 15:04"),
			"Content":   label.Content,
		}

		c.HTML(http.StatusOK, "result.html", data)
	}
}
