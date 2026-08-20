// handlers/label.go
package handlers

import (
	"QrTag/models"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// GetLabelByCode 根据二维码编号获取备忘录内容
func GetLabelByCode(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		code := c.Param("code")
		if code == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "code is required"})
			return
		}

		var label models.Label
		result := db.Where("code = ?", code).First(&label)
		if result.Error != nil {
			if result.Error == gorm.ErrRecordNotFound {
				c.JSON(http.StatusNotFound, gin.H{"error": "label not found"})
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "database error"})
			return
		}

		// 增加查看次数
		label.ViewCount++
		db.Save(&label)

		c.JSON(http.StatusOK, gin.H{
			"code":       label.Code,
			"content":    label.Content,
			"view_count": label.ViewCount,
			"created_at": label.CreatedAt,
			"updated_at": label.UpdatedAt,
		})
	}
}
